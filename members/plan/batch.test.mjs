import test from 'node:test';
import assert from 'node:assert/strict';
import {runBatch} from './batch.mjs';

const files = n => Array.from({length:n}, (_,i) => ({file:{name:`가상${i+1}.pdf`, size:1024}}));
const done = id => ({id,status:'done',quick:{product:'가상 상품 ' + id},result:{cover:{}}});
const info = {pages:3,hasText:true,password:null};
const error = code => Object.assign(new Error(code),{code});
const tick = () => new Promise(resolve => setImmediate(resolve));

// 타이머나 외부 서비스 없이 각 작업의 접수, 조회, 완료 순서를 시험에서 제어한다.
function setup() {
  const controller = new AbortController(), {signal} = controller;
  const uploaded = [], created = [], inspected = [], events = [], reads = [];
  let sequence = 0;
  const jobs = {
    newId:() => 'job' + ++sequence,
    recent:async () => [],
    async upload(file,id,progress,signal) {
      uploaded.push({file,id,signal});
      progress(.423);
      progress(1);
    },
    async create(input) { created.push(input); },
    async read(id) { reads.push(id); return done(id); }
  };
  const options = {
    jobs, signal, wait:async () => {},
    report(entry,status,detail) { events.push({entry,status,detail}); },
    async inspect(file) { inspected.push(file); return info; }
  };
  const states = entry => events.filter(e => e.entry === entry).map(e => e.status);
  const codes = () => events.filter(e => e.status === 'error').map(e => e.detail.code);
  return {run:entries => runBatch(entries,options), controller, jobs, options, uploaded, created, inspected, events, reads, states, codes};
}

test('두 건 미만이거나 네 건을 넘으면 파일을 보내기 전에 멈춘다', async () => {
  const h = setup();
  for (const count of [0,1,5]) await assert.rejects(h.run(files(count)), RangeError);
  assert.deepEqual(h.uploaded,[]);
});

test('먼저 접수한 세 건 중 하나가 끝나야 네 번째를 보내고, 완료 순서와 관계없이 선택 순서를 유지한다', async () => {
  const h = setup(), entries = files(4), pending = new Map();
  h.jobs.read = id => new Promise(resolve => pending.set(id, () => resolve(done(id))));
  const results = h.run(entries);
  await tick();
  assert.deepEqual(h.created.map(c => c.id), ['job1','job2','job3']);
  assert.deepEqual(h.inspected, entries.slice(0,3).map(e => e.file));
  assert.deepEqual(h.states(entries[3]), ['waiting']);
  pending.get('job2')();
  await tick();
  assert.deepEqual(h.created.map(c => c.file), entries.map(e => e.file));
  assert.ok(h.states(entries[3]).includes('queued'));
  for (const id of ['job4','job3','job1']) pending.get(id)();
  const finished = await results;
  assert.deepEqual(finished.map(r => r.entry),entries);
  assert.deepEqual(finished.map(r => r.job.id),['job1','job2','job3','job4']);
  assert.deepEqual(h.events.filter(e => e.status === 'done').map(e => e.entry),[entries[1],entries[3],entries[2],entries[0]]);
});

test('다른 창의 진행 건을 포함해 세 자리를 지키고, 최근 목록에 보이는 자기 작업은 두 번 세지 않는다', async () => {
  const h = setup(), entries = files(2), pending = [];
  const active = ['queued','reading','analyzing'].map((status,i) => ({id:'old'+i,status}));
  const counts = [];
  h.jobs.recent = async () => {
    counts.push(h.created.length);
    if (counts.length === 1) return [...active,done('old3')];
    if (counts.length === 2) throw error('network');
    if (counts.length === 3) return active.slice(1);
    return [active[2],{id:'job1',status:'quick'}];
  };
  h.options.wait = async () => { if (counts.length > 4) throw error('unexpected_wait'); };
  h.jobs.read = id => new Promise(resolve => pending.push(() => resolve(done(id))));
  const results = h.run(entries);
  await tick();
  assert.deepEqual(counts, [0,0,0,1]);
  assert.equal(pending.length, 2);
  assert.ok(h.states(entries[0]).includes('retry'));
  assert.ok(h.states(entries[1]).includes('waiting'));
  pending.forEach(release => release());
  assert.equal((await results).length,2);
});

test('하루 한도에 닿으면 나머지 파일 업로드를 멈추고 접수된 결과만 남긴다', async () => {
  const h = setup(), entries = files(4);
  h.jobs.create = async input => {
    if (input.id === 'job2') throw error('PLAN_LIMIT_DAY');
    h.created.push(input);
  };
  const results = await h.run(entries);
  assert.deepEqual(results.map(r => r.entry),[entries[0]]);
  assert.equal(h.uploaded.length,2);
  assert.equal(h.inspected.length,2);
  assert.deepEqual(h.codes(),Array(3).fill('PLAN_LIMIT_DAY'));
});

test('PDF 암호는 해당 파일 접수에만 쓰고 진행률과 완료 결과에 남기지 않는다', async () => {
  const h = setup(), entries = files(2);
  const secret = '가상암호';
  h.options.inspect = async file => ({...info,password:file === entries[0].file ? secret : null});
  const results = await h.run(entries);
  assert.deepEqual(h.created, entries.map((entry,i) => ({
    id:'job'+(i+1),file:entry.file,pages:3,password:i ? null : secret,mailMe:false
  })));
  assert.deepEqual(h.uploaded.map(u => u.id),['job1','job2']);
  assert.ok(h.uploaded.every(u => u.signal === h.controller.signal));
  assert.deepEqual(h.events.filter(e => e.status === 'uploading').map(e => e.detail), [0,42,100,0,42,100]);
  assert.ok(!JSON.stringify([results,h.events,entries]).includes(secret));
});

test('30MB·60쪽 초과와 글자 없는 스캔은 제외하고 상한과 같은 파일은 처리한다', async () => {
  const h = setup(), entries = files(4);
  entries[0].file.size = 30*1024*1024 + 1;
  entries[3].file.size = 30*1024*1024;
  h.options.inspect = async file => {
    if (file === entries[1].file) return {...info,pages:61};
    if (file === entries[2].file) return {...info,hasText:false};
    return {...info,pages:60};
  };
  const results = await h.run(entries);
  assert.deepEqual(h.codes(),['too_big','pages','scan']);
  assert.deepEqual(h.uploaded.map(u => u.file),[entries[3].file]);
  assert.equal(h.created[0].pages,60);
  assert.deepEqual(results.map(r => r.entry),[entries[3]]);
});

test('파일 오류와 업로드 중 연결 오류가 이미 완료한 작업이나 다음 파일을 막지 않는다', async () => {
  const h = setup(), entries = files(4);
  h.options.inspect = async file => {
    if (file === entries[1].file) throw error('invalid');
    return info;
  };
  h.jobs.upload = async file => { if (file === entries[2].file) throw error('network'); };
  const results = await h.run(entries);
  assert.deepEqual(results.map(r => r.entry),[entries[0],entries[3]]);
  assert.deepEqual(h.codes(),['invalid','network']);
  assert.deepEqual(h.created.map(c => c.file),[entries[0].file,entries[3].file]);
});

test('최근 요약은 읽기만 하고 원문이 사라졌거나 취소된 작업은 결과에서 뺀다', async () => {
  const h = setup(), entries = ['X','Y','Z','W'].map(id => ({id}));
  h.jobs.recent = () => assert.fail('최근 요약에서 다시 고른 작업은 빈자리 조회가 필요 없습니다.');
  h.jobs.read = async id => {
    h.reads.push(id);
    if (id === 'Y') return null;
    if (id === 'Z') return {status:'canceled'};
    return done(id);
  };
  const results = await h.run(entries);
  assert.deepEqual(h.reads,['X','Y','Z','W']);
  assert.deepEqual(results.map(r => r.job.id),['X','W']);
  assert.deepEqual(h.codes(),['gone','canceled']);
  assert.deepEqual([h.inspected,h.created,h.uploaded],[[],[],[]]);
});

test('상태 조회가 연속으로 실패해도 재접수 없이 같은 작업을 조회해 완료한다', async () => {
  const h = setup(), entries = files(2);
  let count = 0;
  h.jobs.read = async id => {
    if (id === 'job2') return done(id);
    if (++count <= 3) throw error('network');
    const status = ['reading','quick','analyzing'][count-4];
    return status ? {id,status} : done(id);
  };
  const results = await h.run(entries);
  assert.deepEqual(h.states(entries[0]).slice(-5),['offline','reading','quick','analyzing','done']);
  assert.equal(results.length,2);
  assert.equal(h.uploaded.length,2);
  assert.equal(h.created.length,2);
});

test('서버가 실패 처리한 작업과 결과가 없는 완료 작업은 합계에 쓰지 않는다', async () => {
  const h = setup();
  h.jobs.read = async id => id === 'job1' ? {status:'error',quick:{error:'password'},error_text:'암호 확인 필요'} : {status:'done'};
  assert.deepEqual(await h.run(files(2)), []);
  assert.deepEqual(h.codes(), ['password',undefined]);
  assert.ok(h.events.some(e => e.detail?.message === '암호 확인 필요'));
});

test('중단된 상태로 시작하면 최근 목록이나 파일에 접근하지 않는다', async () => {
  const h = setup();
  let refreshed = false;
  h.jobs.recent = async () => { refreshed = true; return []; };
  h.controller.abort();
  await assert.rejects(h.run(files(2)), {name:'AbortError'});
  assert.equal(refreshed,false);
  assert.deepEqual([h.events,h.uploaded,h.created],[[],[],[]]);
});

test('업로드 도중 중단하면 해당 파일과 뒤 파일을 접수하지 않는다', async () => {
  const h = setup();
  h.jobs.upload = async () => h.controller.abort();
  await assert.rejects(h.run(files(2)), {name:'AbortError'});
  assert.equal(h.inspected.length,1);
  assert.deepEqual(h.created,[]);
});

test('네 번째 대기 중 창을 닫으면 접수된 세 건은 취소하지 않고 이후 진행 표시만 멈춘다', async () => {
  const h = setup(), entries = files(4);
  let canceled = false;
  h.jobs.cancel = () => { canceled = true; };
  h.jobs.read = async id => ({id,status:'reading'});
  delete h.options.wait; // 실제 상태 확인 대기 타이머가 abort로 즉시 해제되는지 확인
  const results = h.run(entries);
  await tick();
  assert.deepEqual(h.states(entries[3]), ['waiting']);
  const length = h.events.length;
  h.controller.abort();
  await assert.rejects(results, {name:'AbortError'});
  assert.equal(h.events.length,length);
  assert.equal(h.created.length,3);
  assert.equal(canceled,false);
});

test('다른 창과 접수가 겹쳐 동시 한도에 걸린 파일은 자동으로 다시 올리지 않는다', async () => {
  const h = setup(), entries = files(3);
  h.jobs.create = async input => {
    h.created.push(input);
    if (input.id === 'job2') throw error('PLAN_LIMIT_ACTIVE');
  };
  const results = await h.run(entries);
  assert.deepEqual(h.codes(), ['PLAN_LIMIT_ACTIVE']);
  assert.deepEqual(h.uploaded.map(u => u.file), entries.map(e => e.file));
  assert.deepEqual(h.created.map(c => c.id), ['job1','job2','job3']);
  assert.deepEqual(h.reads,['job1','job3']);
  assert.deepEqual(results.map(r => r.entry), [entries[0],entries[2]]);
});
