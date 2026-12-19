// Loaded only after the worker allows this signed-in owner. No PDF, HTML, or model text in this API.
import {jpgName} from './zip.mjs?v=996f184ac2';

const $ = id => document.getElementById(id);
const styles = {A:'보고서형', B:'손글씨형', C:'혼합형'};
const modes = {single:'설계안 요약', compare:'견적비교', combine:'조합견적'};
const reasons = {
  privacy:'개인정보를 확실히 가릴 수 없어요.', validation:'내용이나 그림 점검을 통과하지 못했어요.',
  timeout:'제작 시간이 초과됐어요.', limit:'AI 사용 한도에 도달했어요.',
  changed:'원본이나 요청이 바뀌었어요.', canceled:'AI 핵심요약 제작을 취소했어요.',
  restart:'처리기 재시작으로 제작이 중단됐어요.', render:'그림을 점검하지 못했어요.',
  error:'AI 핵심요약을 만들지 못했어요.'
};
const waiting = 'AI 핵심요약 한 장을 만들고 있어요. 몇 분 걸릴 수 있어요.';
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;
function element(tag, text, cls) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  return el;
}
function button(label, click, cls='pl-btn') {
  const b = element('button',label,cls);
  b.type = 'button';
  b.onclick = click;
  return b;
}

export function matches(task, key) {
  return Boolean(task && key && Object.hasOwn(modes,key.mode) && Object.hasOwn(styles,task.style)
    && task.mode === key.mode && (!key.style || task.style === key.style)
    && uuid.test(task.version) && (!key.version || task.version === key.version)
    && Array.isArray(task.ids) && Array.isArray(key.ids) && task.ids.length === key.ids.length
    && (key.mode === 'single' ? key.ids.length === 1 : [2,3].includes(key.ids.length))
    && new Set(task.ids).size === task.ids.length && task.ids.every((id,i) => uuid.test(id) && id === key.ids[i]));
}

async function decode(blob) {
  const img = new Image();
  const url = URL.createObjectURL(blob);
  try {
    img.src = url;
    await img.decode();
    if (img.naturalWidth !== 1080 || img.naturalHeight !== 1440) throw Error();
    return url;
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
}
const release = list => list.forEach(page => URL.revokeObjectURL(page.url));

// Only the current, verified 1080 × 1440 JPEG may enter the viewer or attachments.
export async function verifiedPages(task, key, load=decode) {
  if (!matches(task,key) || !key.version || !key.style || task.state !== 'passed' || task.reason
      || !Array.isArray(task.images) || task.images.length !== 1) throw Error();
  const [im] = task.images;
  if (im?.n !== 1 || typeof im.b64 !== 'string' || im.b64.length > 12*1024**2) throw Error();
  const data = Uint8Array.from(atob(im.b64), ch => ch.charCodeAt(0));
  if (data[0] !== 255 || data[1] !== 216 || data[2] !== 255 || data.at(-2) !== 255 || data.at(-1) !== 217) throw Error();
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  if (Array.from(digest, n => n.toString(16).padStart(2,'0')).join('') !== im.sha256) throw Error();
  const blob = new Blob([data], {type:'image/jpeg'});
  const url = await load(blob);
  const title = modes[key.mode] + ' · ' + styles[key.style] + ' 핵심요약';
  return [Object.freeze({number:-1001, title, blob, url, brochure:key.version})];
}

export function filesFor(pages, selection) {
  if (pages.length !== 1 || selection.length !== 1 || selection[0] !== pages[0] || !pages[0].brochure) return [];
  return [{name:jpgName(pages[0],1),blob:pages[0].blob}];
}

export function createBrochure(sb, {busy, changed, view, disabled}) {
  let follow = null, timer, shown = false, pages = [], picking, disposed = false;
  const panel = element('section', '', 'bro-panel');
  panel.id = 'bro-panel';
  panel.hidden = true;
  const status = element('p');
  status.setAttribute('role','status');
  status.setAttribute('aria-live','polite');
  const controls = element('div','','action-group');
  const gallery = element('div','','bro-gallery');
  const hint = element('p','이미지를 누르면 크게 볼 수 있어요. 문구는 기본 요약에서 수정하세요.','bro-hint');
  const body = element('div');
  body.hidden = true;
  body.append(hint,gallery);
  panel.append(status,controls,body);
  $('next-steps').before(panel);
  const dialog = element('dialog','','pl-dialog bro-choose');
  dialog.id = 'bro-choose';
  dialog.setAttribute('aria-labelledby','bro-title');
  document.body.append(dialog);

  async function api(action, key={}) {
    if (disposed) throw Error();
    const args = {p_action:action,p_ids:key.ids,p_mode:key.mode,p_style:key.style,p_version:key.version};
    const req = sb.rpc('plan_bro',args);
    const {data,error} = await (req.abortSignal && AbortSignal.timeout ? req.abortSignal(AbortSignal.timeout(15000)) : req);
    if (error || disposed) throw Error();
    return data;
  }
  const permission = disabled && setInterval(async () => {
    try {
      if (!disposed && await api('access') !== true && !disposed) disabled();
    } catch { /* A failed read cannot authorize a submission or fetch. */ }
  },30000);

  async function recent(rows, open) {
    const list = element('div','','bro-recent');
    try {
      const tasks = await api('recent');
      if (!Array.isArray(tasks)) return list;
      for (const task of tasks) {
        if (!matches(task,task) || task.mode === 'single') continue;
        const entries = task.ids.map(id => rows.find(row => row.id === id && row.status === 'done'));
        if (!entries.every(Boolean)) continue;
        const state = {passed:'완료',running:'제작 중',queued:'대기',fallback:'기본 요약',canceled:'취소'}[task.state];
        const label = modes[task.mode]+' · '+styles[task.style]+' · '+state+'  /  '+entries.map(r=>r.file_name).join(' + ');
        list.append(button(label, () => open(entries,task),'pl-link'));
      }
    } catch { /* The original recent list stays usable. */ }
    return list;
  }

  function choose(mode, ids) {
    if (disposed || dialog.open || busy()) return Promise.resolve(null);
    const heading = element('h2',modes[mode] + ' · AI 핵심요약 디자인 선택');
    heading.id = 'bro-title';
    const help = element('p','기본 요약이 먼저 나와요. 몇 분 뒤 AI 핵심요약 한 장이 점검을 통과하면 자동으로 보여 드려요.');
    const note = element('p','그림은 가상 예시입니다. 추가 제작 시 회사 Mac에서 개인정보를 가린 뒤 AI에 보내요.','bro-hint');
    const row = element('div','','bro-options');
    const previous = ids ? api('lookup',{mode,ids}).catch(() => null) : null;
    return new Promise(resolve => {
      const close = async style => {
        if (picking !== close) return;
        picking = null;
        dialog.oncancel = null;
        dialog.close();
        if (!style) return resolve(null);
        const old = await previous;
        resolve(disposed ? null : {style,version:matches(old,{mode,ids}) ? old.version : null});
      };
      picking = close;
      for (const [style,name] of Object.entries(styles)) {
        const tile = button('',() => close(style),'bro-tile');
        tile.dataset.style = style;
        const img = element('img');
        img.src = new URL('./brochure/'+style+'.svg?v=bro3-20261218', import.meta.url).href;
        img.alt = '';
        tile.append(img,element('strong',name+' '+style));
        row.append(tile);
      }
      dialog.replaceChildren(heading,help,row,note,button('취소',() => close(null),'pl-link'));
      dialog.oncancel = event => { event.preventDefault(); close(null); };
      dialog.showModal();
    });
  }

  // Submit immediately after the original single upload, even if the user leaves the waiting view.
  async function submit(ids, mode, pick) {
    const request = {ids,mode,...pick};
    try {
      const task = await api('submit',request);
      if (matches(task,{ids,mode,style:pick.style})) return task;
    } catch { /* lookup below also handles a lost reply */ }
    try {
      const task = await api('lookup',{ids,mode});
      if (matches(task,{ids,mode,style:pick.style})) return task;
    } catch { /* retain template */ }
    return null;
  }
  async function cancel(task) {
    if (task?.version) return api('cancel',task);
  }

  function draw() {
    const [page] = pages;
    const card = element('article','','plan-card');
    const open = button('',() => view(pages,page),'sheet');
    open.setAttribute('aria-label',page.title + ' 크게 보기');
    const image = element('img');
    image.src = page.url;
    image.alt = page.title;
    open.append(image);
    card.append(open);
    gallery.replaceChildren(card);
  }

  function show(value, force=false) {
    if (shown === value || (!force && busy()) || (value && !pages.length)) return;
    shown = value;
    body.hidden = !shown;
    $('app').toggleAttribute('data-bro-active',shown);
    for (const b of controls.querySelectorAll('[data-ai]')) b.setAttribute('aria-pressed',String((b.dataset.ai==='yes') === shown));
    changed();
  }
  function clear() {
    clearTimeout(timer);
    follow = null;
    if (shown && $('viewer').open) $('viewer').close();
    show(false,true);
    release(pages);
    pages = [];
    panel.hidden = true;
    status.textContent = '';
    controls.replaceChildren();
    gallery.replaceChildren();
  }
  function fallback(reason) {
    clear();
    panel.hidden = false;
    status.textContent = (Object.hasOwn(reasons,reason) ? reasons[reason] : reasons.error)+' 기본 요약을 유지합니다.';
  }
  function announce() {
    status.textContent = 'AI 핵심요약 한 장이 완성됐어요. 원문과 금액을 확인하세요.';
    if (document.hidden && globalThis.Notification?.permission === 'granted') {
      try { new Notification('AI 핵심요약 한 장이 완성됐어요.',{tag:'plan-brochure'}); } catch { /* live region remains */ }
    }
  }
  async function display(key, fresh) {
    if (follow !== key) return;
    if (busy()) {
      status.textContent = 'AI 핵심요약 완성 · 진행 중인 작업이 끝나면 보여 드려요.';
      timer = setTimeout(() => display(key,fresh),500);
      return;
    }
    // Decoding, editing or a modal can take time. Recheck after that delay, before switching.
    let latest;
    try { latest = await api('lookup',key); } catch { /* fail closed */ }
    if (follow !== key) return;
    if (!matches(latest,key) || latest.state !== 'passed' || latest.reason) return fallback('changed');
    if (busy()) { timer = setTimeout(() => display(key,fresh),500); return; }
    draw();
    const ai = button('AI 핵심요약 · '+styles[key.style],() => show(true));
    const template = button('기본 요약',() => show(false));
    ai.dataset.ai = 'yes';
    template.dataset.ai = 'no';
    controls.replaceChildren(ai,template);
    show(true);
    if (fresh) announce();
    else status.textContent = '점검을 통과한 AI 핵심요약입니다.';
    timer = setTimeout(() => poll(key),30000);
  }
  async function poll(key) {
    if (follow !== key) return;
    try {
      const task = await api('lookup',key);
      if (follow !== key) return;
      if (!matches(task,key)) return fallback('changed');
      if (task.state === 'passed' && !task.reason) {
        if (pages.length) {
          timer = setTimeout(() => poll(key),30000);
          return;
        }
        controls.replaceChildren();
        const result = await api('fetch',key);
        if (follow !== key) return;
        const loaded = await verifiedPages(result,key).catch(() => null);
        if (follow !== key) { if (loaded) release(loaded); return; }
        if (!loaded) return fallback('validation');
        pages = loaded;
        await display(key,key.pending);
        return;
      }
      if (!['queued','running'].includes(task.state)) return fallback(task.reason);
      key.pending = true;
      status.textContent = waiting;
      const stop = button('AI 핵심요약만 취소',async () => {
        stop.disabled = true;
        clearTimeout(timer);
        try {
          const reply = await cancel(key);
          if (follow !== key) return;
          if (matches(reply,key) && reply.state === 'canceled') return fallback('canceled');
        } catch { if (follow === key) status.textContent = '취소 여부를 확인하고 있어요.'; }
        if (follow === key) void poll(key);
      },'pl-link');
      controls.replaceChildren(stop);
      timer = setTimeout(() => poll(key),document.hidden ? 12000 : 5000);
    } catch {
      if (follow !== key) return;
      if (pages.length) return fallback('error');
      status.textContent = '연결을 다시 확인하고 있어요. 기본 요약을 계속 쓸 수 있어요.';
      timer = setTimeout(() => poll(key),8000);
    }
  }
  async function watch(ids, mode, submission, resume) {
    if (disposed) return;
    clear();
    const key = follow = {ids,mode,version:resume?.version,style:resume?.style};
    if (submission) { panel.hidden = false; status.textContent = waiting; }
    let task;
    try { task = await (submission || api('lookup',key)); } catch { /* Old jobs have no follow-up. */ }
    if (follow !== key) return;
    if (!matches(task,key)) return submission || resume ? fallback('changed') : clear();
    Object.assign(key,{version:task.version,style:task.style,pending:!!submission && task.state !== 'passed'});
    panel.hidden = false;
    await poll(key);
  }

  function dispose() {
    clearInterval(permission);
    disposed = true;
    picking?.(null);
    clear();
    panel.remove();
    dialog.remove();
  }
  return {choose,submit,cancel,watch,clear,dispose,recent,
    get enabled() { return !disposed; },
    get showing() { return shown; },
    get selection() { return shown ? pages.slice() : []; },
    contains(p) { return shown && pages.includes(p); },
    files(list) { return shown ? filesFor(pages,list) : []; }
  };
}
