// 새 PDF는 한 번에 한 파일씩 검사·접수한다. 암호 창은 한 개만 열고,
// 먼저 맡긴 건의 상태 확인은 다음 파일 준비와 병행한다.
import {ACTIVE, MAX_BYTES, MAX_PAGES} from './ai.mjs?v=design3-20261218';

const delay = signal => new Promise(resolve => {
  const timer = setTimeout(done, globalThis.document?.hidden ? 5000 : 2000);
  function done() {
    clearTimeout(timer);
    signal.removeEventListener('abort', done);
    resolve();
  }
  signal.addEventListener('abort', done, {once:true});
});

export async function runBatch(entries, {jobs, signal, inspect, report, wait = delay}) {
  if (entries.length < 2 || entries.length > 4) throw new RangeError('설계안을 2~4개 골라 주세요.');
  const completed = new Map(), running = new Set();
  const change = (entry, status, detail = '') => {
    if (!signal.aborted) report(entry, status, detail);
  };
  const fail = (entry, code, message) => change(entry, 'error', {code, message});
  const check = () => signal.throwIfAborted();

  async function follow(entry, id) {
    let failures = 0;
    while (!signal.aborted) {
      let job;
      try { job = await jobs.read(id); failures = 0; }
      catch {
        if (signal.aborted) return;
        if (++failures >= 3) change(entry, 'offline');
        await wait(signal);
        continue;
      }
      if (signal.aborted) return;
      if (!job) return fail(entry, 'gone');
      if (job.status === 'done' && job.result) {
        completed.set(entry, job);
        return change(entry, 'done', job.quick?.product);
      }
      if (!ACTIVE.includes(job.status)) {
        return fail(entry, job.status === 'canceled' ? 'canceled' : job.quick?.error,
          job.error_text || '결과를 찾지 못했어요. 최근 요약에서 이 설계서를 확인해 주세요.');
      }
      change(entry, job.status);
      await wait(signal);
    }
  }

  const watch = (entry, id) => {
    const pending = follow(entry, id).finally(() => running.delete(pending));
    running.add(pending);
  };
  // 다른 창에서 먼저 맡긴 작업도 자리를 차지한다. 기존 최근 목록 조회만 사용한다.
  const submitted = new Set();
  let others = 0, dayFull = false;
  async function refreshSlots() {
    const recent = await jobs.recent();
    check();
    others = recent.filter(row => ACTIVE.includes(row.status) && !submitted.has(row.id)).length;
  }
  check();
  if (entries.some(entry => entry.file)) await refreshSlots();
  for (const entry of entries) {
    check();
    if (entry.id) { watch(entry, entry.id); continue; } // 최근 요약은 읽기만
    const {file} = entry;
    if (dayFull) { fail(entry, 'PLAN_LIMIT_DAY'); continue; }
    if (file.size > MAX_BYTES) { fail(entry, 'too_big'); continue; }
    while (running.size + others >= 3) {
      change(entry, 'waiting');
      if (others) {
        await wait(signal);
        check();
        try { await refreshSlots(); } catch { change(entry, 'retry'); }
      } else await Promise.race(running);
      check();
    }
    try {
      change(entry, 'checking');
      const info = await inspect(file);
      check();
      if (info.pages > MAX_PAGES) {
        fail(entry, 'pages', MAX_PAGES + '쪽까지 비교할 수 있어요. 이 파일은 한 개만 열어 주세요.');
        continue;
      }
      if (!info.hasText) {
        fail(entry, 'scan', '글자가 없는 스캔본이에요. 이 파일은 한 개만 열어 쪽을 직접 골라 주세요.');
        continue;
      }
      const id = jobs.newId();
      change(entry, 'uploading', 0);
      await jobs.upload(file, id, n => change(entry, 'uploading', Math.round(n * 100)), signal);
      check();
      change(entry, 'creating');
      await jobs.create({id, file, pages:info.pages, password:info.password, mailMe:false});
      check();
      submitted.add(id);
      change(entry, 'queued');
      watch(entry, id);
    } catch (error) {
      check();
      if (error.code === 'PLAN_LIMIT_DAY') dayFull = true;
      fail(entry, error.code, error.code && error.message || 'PDF를 열거나 맡기지 못했어요. 파일과 암호를 확인해 주세요.');
    }
  }
  await Promise.all(running);
  check();
  // 완료 순서와 관계없이 선정 순서를 유지한다. 실패한 건을 합계에 섞지 않는다.
  return entries.filter(entry => completed.has(entry)).map(entry => ({entry, job:completed.get(entry)}));
}
