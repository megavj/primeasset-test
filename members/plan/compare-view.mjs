import {normalizeTheme} from './theme.mjs?v=design3-20261218';
import {runBatch} from './batch.mjs?v=design3-20261218';
import {comparisonForDisplay} from './compare.mjs?v=474b1a8b08';

const $ = id => document.getElementById(id);
function node(tag, text, cls) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  return el;
}
function heading(label, scope) {
  const th = node('th', label);
  th.scope = scope;
  return th;
}

function sourceButton(row, index, plan, openSource, showPlan = false) {
  const page = row.cells[index].page, label = plan.label + '안';
  const link = node('button', (showPlan ? label + ' ' : '') + page + '쪽', 'pl-link');
  link.type = 'button';
  const name = row.cells[index].originalName || row.label;
  link.setAttribute('aria-label', label + ' ' + name + ' 원문 ' + page + '쪽 보기');
  link.setAttribute('aria-haspopup','dialog');
  link.onclick = () => openSource(index, page, link);
  return link;
}

function sourceList(row, plans, openSource) {
  const links = node('span', '', 'estimate-refs');
  row.cells.forEach((cell, i) => {
    if (cell?.page) links.append(sourceButton(row, i, plans[i], openSource, true));
  });
  return links;
}

// 좁은 화면에서는 한 항목 안에서 설계안별 금액을 세로로 놓는다.
function showRows(model, mode, openSource) {
  const combine = mode === 'combine', diff = !combine && $('diff-only').checked;
  const table = node('table', '', 'estimate-grid');
  table.setAttribute('role','table');
  table.append(node('caption', diff ? '차이가 있는 항목' : '계약 정보와 보장별 가입금액', 'sr-only'));
  const head = table.createTHead().insertRow();
  head.append(heading('비교 항목', 'col'));
  for (const plan of model.plans) head.append(heading(plan.label + '안', 'col'));
  if (combine) head.append(heading('합계', 'col'));
  let section, group;
  for (const row of model.rows) {
    if (diff && !row.different) continue;
    if (section !== row.section) {
      section = row.section;
      group = table.createTBody();
      const label = heading(section, 'rowgroup');
      label.colSpan = head.cells.length;
      group.insertRow().append(label);
    }
    const tr = group.insertRow();
    if (row.different && !combine) tr.className = 'is-different';
    const name = heading(row.label, 'row');
    if (row.only) name.append(node('span', row.only, 'estimate-fact'));
    else if (row.different && !combine) name.append(node('span', '차이 있음', 'estimate-fact'));
    if (row.caution) name.append(node('span', row.caution, 'estimate-caution'));
    tr.append(name);
    row.cells.forEach((cell, index) => {
      const td = tr.insertCell(), label = model.plans[index].label + '안';
      const mobile = node('span', label, 'mobile-label');
      mobile.setAttribute('aria-hidden','true');
      const value = node('div', cell?.text || '미기재', cell ? 'estimate-value' : 'estimate-absent');
      if (cell?.originalName) value.append(node('span', cell.originalName, 'estimate-note'));
      if (cell?.note) value.append(node('span', cell.note, 'estimate-note'));
      if (cell?.lowest && !combine) value.append(node('span', '가장 낮은 월 보험료', 'estimate-fact'));
      td.append(mobile, value);
      if (cell?.page) td.append(sourceButton(row, index, model.plans[index], openSource));
    });
    if (combine) {
      const td = tr.insertCell();
      td.className = 'estimate-total';
      const mobile = node('span', '합계', 'mobile-label');
      mobile.setAttribute('aria-hidden','true');
      td.append(mobile, node('strong', row.total || (row.section === '계약 정보' ? '—' : '따로 확인')));
      if (row.total) td.append(sourceList(row, model.plans, openSource));
    }
  }
  // 표를 세로로 배치해도 낭독기가 각 칸의 제목을 찾을 수 있게 한다.
  for (const tr of table.querySelectorAll('tr')) {
    tr.setAttribute('role','row');
    for (const cell of tr.cells) cell.setAttribute('role', cell.scope ? (cell.scope === 'col' ? 'columnheader' : 'rowheader') : 'cell');
  }
  const empty = node('p','표에서 차이 나는 항목을 찾지 못했어요.','estimate-empty');
  empty.setAttribute('role','status');
  $('estimate-table').replaceChildren(group ? table : empty);
}

const states = {
  waiting:'접수 대기', checking:'PDF 확인 중', creating:'접수 중', queued:'접수 완료 · 순서 대기',
  reading:'글자 읽는 중', quick:'계약 정보 확인 중', analyzing:'보장 확인 중',
  offline:'접수 완료 · 연결을 다시 확인하고 있어요.', retry:'연결 확인 중 · 아직 접수되지 않았어요.',
  loading:'저장된 결과 여는 중', done:'완료'
};
const pending = new Set(['waiting','checking','uploading','creating','retry']);

export function createComparison(entries, {jobs, inspect, source, failText, onImages, onState, onClose, brochure, resume, getTheme=()=> 'classic'}) {
  const controller = new AbortController(), {signal} = controller;
  let results, model, rendering, mode, opening = false;
  let selection = 0;
  let theme=normalizeTheme(getTheme());
  const lines = new Map(), files = new Map();
  const waiting = () => [...lines.values()].some(line => pending.has(line.status));
  const listen = (el, event, fn) => el.addEventListener(event,fn,{signal});

  function report(entry, status, detail) {
    if (signal.aborted) return;
    const line = lines.get(entry);
    line.status = status;
    const label = status === 'uploading' ? '올리는 중 ' + detail + '%'
      : status === 'error' ? failText(detail)
      : status === 'done' && detail ? '완료 · ' + detail : states[status];
    line.text.dataset.status = status;
    if (line.text.textContent !== label) line.text.textContent = label;
    if (status === 'error') line.letter.textContent = '제외';
    const info = waiting()
      ? '한 번에 3건까지 맡길 수 있어요. 접수 대기 중인 파일이 모두 접수될 때까지 이 창을 열어 두세요.'
      : '접수된 설계서는 창을 닫아도 계속 처리됩니다. 나중에 최근 요약에서 다시 선택할 수 있어요.';
    if ($('batch-status').textContent !== info) $('batch-status').textContent = info;
  }

  async function openSource(index, page, link) {
    if (opening || signal.aborted) return;
    opening = true;
    const original = link.textContent;
    link.setAttribute('aria-busy','true');
    link.textContent = '여는 중';
    link.parentNode.querySelector('.source-error')?.remove();
    try {
      const {entry, job} = results[index];
      const file = entry.file || files.get(index) || await jobs.download(job);
      signal.throwIfAborted();
      if (!entry.file) files.set(index, file);
      await source(file, page, model.plans[index].label + '안', controller);
    } catch (error) {
      if (!signal.aborted && link.isConnected) {
        const message = node('span', error.code === 'download' ? error.message
          : '원문을 열지 못했어요. 암호와 쪽 번호를 확인해 주세요.', 'source-error');
        message.setAttribute('role','alert');
        link.after(message);
      }
    } finally {
      opening = false;
      link.textContent = original;
      link.removeAttribute('aria-busy');
    }
  }

  async function select(next, saved) {
    const turn = ++selection;
    const ids = results.map(({job}) => job.id);
    const eligible = brochure?.enabled && results.length === entries.length && ids.length >= 2 && ids.length <= 3;
    const pick = eligible && !saved ? await brochure.choose(next,ids) : null;
    if (signal.aborted || turn !== selection || (eligible && !pick && !saved)) return;
    brochure?.clear();
    rendering?.abort();
    rendering = new AbortController();
    const drawSignal = rendering.signal;
    mode = next;
    const combine = mode === 'combine';
    onImages([]);
    for (const button of $('mode-choice').querySelectorAll('[data-mode]')) {
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    }
    $('diff-only').checked = false;
    $('diff-label').hidden = combine;
    $('total-premium').hidden = !combine;
    $('total-premium').replaceChildren();
    if (combine) $('total-premium').append(node('span','월 보험료 합계'),node('strong',model.premiumTotal),
      sourceList(model.rows.find(row => row.key === 'premium'), model.plans, openSource));
    $('estimate-title').textContent = combine ? '조합견적' : '견적비교';
    const notes = [...model.warnings];
    if (combine) notes.push('합계는 설계서에 적힌 금액의 합입니다. 지급 조건은 보장마다 다를 수 있어요.');
    $('estimate-warnings').replaceChildren(...notes.map(text => node('li',text)));
    $('estimate').hidden = false;
    showRows(model, mode, openSource);
    $('estimate-title').focus();
    $('image-retry').hidden = $('jump-images').hidden = true;
    $('image-progress').textContent = '고객에게 보낼 이미지를 만들고 있어요.';
    try {
      const {drawComparison} = await import('./compare-art.mjs?v=design3-20261218');
      drawSignal.throwIfAborted();
      const sheets = await drawComparison(model, {mode,signal:drawSignal,theme});
      if (drawSignal.aborted) return;
      $('image-progress').textContent = '';
      onImages(sheets);
      if (pick) void brochure.watch(ids,mode,brochure.submit(ids,mode,pick));
      if (saved && eligible) void brochure.watch(ids,mode,null,saved);
      $('jump-images').hidden = false;
    } catch {
      if (drawSignal.aborted) return;
      $('image-progress').textContent = '이미지를 만들지 못했어요. 기기 메모리를 확보한 뒤 다시 시도해 주세요.';
      $('image-retry').hidden = false;
    }
  }

  async function start() {
    $('mode-choice').hidden = $('estimate').hidden = true;
    for (const b of $('mode-choice').querySelectorAll('[data-mode]')) {
      b.setAttribute('aria-pressed','false');
      listen(b, 'click', () => { if (mode !== b.dataset.mode) void select(b.dataset.mode); });
    }
    listen($('jump-images'), 'click', () => (brochure?.showing ? $('bro-panel').querySelector('button') : $('library-title')).focus());
    listen($('jump-mode'), 'click', () => $('mode-title').focus());
    listen($('image-retry'), 'click', () => select(mode));
    listen($('diff-only'), 'change', () => showRows(model, mode, openSource));
    listen($('batch-close'), 'click', () => {
      if (waiting() && !confirm('접수 전인 파일은 처리되지 않습니다. 이미 접수된 작업은 계속 진행됩니다. 목록으로 돌아갈까요?')) return;
      onClose();
    });
    listen(window, 'beforeunload', event => {
      if (waiting()) { event.preventDefault(); event.returnValue = true; }
    });
    $('batch-list').replaceChildren(...entries.map((entry,i) => {
      const li = node('li'), letter = node('strong','ABCD'[i] + '안');
      const text = node('span','','batch-state');
      text.setAttribute('role','status');
      li.append(letter, node('span', entry.file?.name || entry.file_name), text);
      lines.set(entry, {letter,text});
      report(entry, entry.id ? 'loading' : 'waiting');
      return li;
    }));
    $('batch-title').focus();
    try {
      results = await runBatch(entries, {jobs, signal, inspect:file => inspect(file,controller), report});
      if (signal.aborted) return;
      if (results.length < 2) {
        $('batch-status').textContent = '비교하려면 완료된 설계안이 2개 이상 필요해요. 목록으로 돌아가 최근 요약에서 다시 골라 주세요.';
        return;
      }
      model = comparisonForDisplay(results.map(x => x.job));
      results.forEach(({entry},i) => { lines.get(entry).letter.textContent = model.plans[i].label + '안'; });
      const count = results.length;
      $('batch-status').textContent = (count < entries.length ? '제외된 파일을 빼고 완료된 ' + count + '건만 사용합니다. ' : '')
        + '피보험자가 같은 분인지 원문에서 확인하세요. 비교용 이미지는 내려받기만 가능합니다.';
      if (brochure && count < entries.length) $('batch-status').textContent += ' 일부 설계서가 빠져 AI 핵심요약은 생략해요.';
      $('mode-choice').hidden = false;
      onState();
      $('mode-title').focus();
      if (resume && count === entries.length) void select(resume.mode,resume);
    } catch {
      if (signal.aborted) return;
      for (const line of lines.values()) {
        if (pending.has(line.status)) { line.status = 'error'; line.text.textContent = '미접수'; }
      }
      $('batch-status').textContent = '작업 정보를 확인하지 못했어요. 목록으로 돌아가 최근 요약을 확인한 뒤 다시 시도해 주세요.';
    }
  }
  async function setTheme(value) {
    const next=normalizeTheme(value);
    if(!model || !mode) {theme=next; return;}
    // Keep the current images usable until every replacement has finished.
    rendering?.abort();
    rendering=new AbortController();
    const drawSignal=rendering.signal;
    const {drawComparison}=await import('./compare-art.mjs?v=design3-20261218');
    drawSignal.throwIfAborted();
    const sheets=await drawComparison(model,{mode,signal:drawSignal,theme:next});
    drawSignal.throwIfAborted();
    signal.throwIfAborted();
    theme=next;
    onImages(sheets);
  }
  function destroy() {
    controller.abort();
    rendering?.abort();
    files.clear();
    for (const id of ['batch-list','batch-status','estimate-table','estimate-warnings','total-premium','image-progress']) $(id).replaceChildren();
    $('mode-choice').hidden = $('estimate').hidden = true;
  }
  return {start, destroy, setTheme, get ready() { return Boolean(model); }, get mode() { return mode; }};
}
