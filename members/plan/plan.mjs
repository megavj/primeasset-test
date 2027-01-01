import {normalizeTheme} from './theme.mjs?v=design3-20261218';
import {createComparison} from './compare-view.mjs?v=bro4-20261218';
import {storeZip, jpgName} from './zip.mjs?v=996f184ac2';
import {createPlanMail} from './mail.mjs?v=6b48b56bec';
import {recordTiming} from './timing.mjs?v=5a180e4035';
import {createJobs, buildSummary, factsOf, feedOf, rolesOf, itemsOf, issuesOf, stepOf, etaText, tallyOf, livePurposeOf, liveKindOf,
  ACTIVE, INSURERS, MAX_BYTES, MAX_PAGES} from './ai.mjs?v=design3-20261218';
import {hasPurpose, purposeChoices, keyItems, secList, view, listNoteOf, syncListAmounts} from './purpose.mjs?v=0e1ecdf23f';

const $ = id => document.getElementById(id);
const startTitle = $('page-title').textContent, startIntro = $('page-intro').textContent;
function setTitle(text) {
  if ($('page-title').textContent !== text) $('page-title').textContent = text;
}
// AI 진행 단계(화면 표시용 이름, 2026-12-10). 칸 수·순서는 ai.mjs의 stepOf와 같다: 파일 전달(올리기) → 글자 읽기(대기 포함) → 먼저 확인(빠른 안내) → 전체 분석 → 완성.
const STEP_NAMES = ['파일 전달','글자 읽기','먼저 확인','전체 분석','완성'];
const make = (tag, text, cls) => {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (cls) el.className = cls;
  return el;
};
let pdf, editor, doc, original, cover, saving, jobs;
let brochure = null, checkingBrochure = null;
// lists: 우리가 그린 '전체 보장 목록' 장(표지 다음 장). 원문 쪽이 아니어서 쪽 번호를 음수(-1, -2)로 둔다(0 = 요약 표지, 양수 = 원문 쪽).
let lists = [];
let active = false, editing = false, viewList = [], viewIndex = 0, passwordReply;
// run: 지금 열고 있는 설계서(이 기기의 쪽 이미지 변환 + Mac의 AI 작업). 끝나면 null.
let run = null, batch = null, pickRevision = 0;
// autoView: 완성된 요약(표지 + 핵심 쪽)만 보여 준다. '모든 쪽 보며 고치기'로 전체 쪽을 연다.
let autoView = false, autoNote = '';
// ai: 결과 화면에 보여 줄 AI 판단({job, result, built, purpose}). 규칙 방식이나 직접 고르기면 null.
// purpose는 지금 요약에 적용한 목적(설계사가 바꿀 수 있다. AI를 다시 부르지 않고 이 기기에서 다시 만든다).
let ai = null, mailWatch = 0, viewRaw = false;
// PC(폭 1024px 이상)에서만: 완성 이미지마다 왼쪽에 원문 쪽을 나란히 놓고 비교한다. 휴대폰·태블릿은 지금 그대로.
const wideScreen = matchMedia('(min-width:1024px)');
const remember = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key,value); } catch { /* 저장 공간을 못 쓰는 기기 */ } }
};
const THEME_KEY = 'plan-design-theme';
let designTheme = normalizeTheme(remember.get(THEME_KEY)), changingTheme = false;
const compareOn = () => wideScreen.matches && autoView && remember.get('plan-view') !== 'grid';
// 설계사가 고른 목적을 이 기기에도 기억한다(DB에 저장 칸이 아직 없을 때와, 다시 열 때 바로 보여 주기 위해). 8일 지나면 지운다.
const PICKS = 'plan-purpose-picks';
function localPicks() { try { return JSON.parse(remember.get(PICKS) || '{}') || {}; } catch { return {}; } }
function rememberPick(id, name) {
  const all = localPicks(), now = Date.now();
  for (const key of Object.keys(all)) if (!(now - all[key]?.[1] < 8 * 86400e3)) delete all[key];
  if (name) all[id] = [name, now]; else delete all[id];
  remember.set(PICKS, JSON.stringify(all));
}
const choices = new Set(), designs = new Map();
// noteSync: 표지의 '전체 목록 N장' 안내를 지금 고른 장에 맞춰 다시 그리는 일(차례로 하나씩). syncing: 그 일이 끝나지 않은 수(끝날 때까지 내려받기·메일·보기를 잠깐 막는다).
let noteSync = Promise.resolve(), syncing = 0;
const pages = () => batch ? lists : doc ? [...(cover ? [cover] : []), ...lists, ...doc.pages] : [];
// 카드·보기 창에 쓰는 이름: 원문 쪽은 'N쪽', 표지는 '요약 표지', 목록 장은 제목 그대로
const sheetName = p => p.number > 0 ? p.number + '쪽' : p.number ? p.title : '요약 표지';
const selected = () => pages().filter(p => choices.has(p.number));
const output = p => designs.get(p.number) || p;
const isDecorated = p => Boolean(p.brochure) || designs.has(p.number);
function imageFiles(list) {
  if (brochure?.showing || list.some(p => p.brochure)) return brochure?.files(list) || [];
  return list.map((p,i) => {
    const {title, blob} = output(p);
    return {name:jpgName({number:p.number,title},i+1), blob};
  });
}
const mail = createPlanMail({getSelection() {
  if (batch) return {images:[], reviewed:false};
  if (brochure?.showing) return {images:imageFiles(brochure.selection), reviewed:$('review').checked};
  const chosen = selected();
  return {images:imageFiles(chosen), pdf:original, reviewed:!syncing && (!chosen.some(isDecorated) || $('review').checked)};
}});
const button = (label, action) => {
  const b = make('button',label,'card-edit');
  b.type = 'button'; b.dataset.action = action;
  return b;
};
const sleep = (ms, signal) => new Promise(resolve => {
  const timer = setTimeout(done, ms);
  function done() { clearTimeout(timer); signal?.removeEventListener('abort',done); if (run) run.wake = null; resolve(); }
  signal?.addEventListener('abort',done,{once:true});
  if (run) run.wake = done;
});
const sizeText = bytes => bytes < 104858 ? Math.ceil(bytes / 1024) + ' KB' : (bytes / 1048576).toFixed(1) + ' MB';

function feedback(text = '', kind = 'info') {
  $('feedback').hidden = !text;
  $('feedback').textContent = text;
  $('feedback').dataset.kind = kind;
}
// AI 없이(이 기기에서) 만든 결과의 까닭: 제목 한 줄 + 까닭과 다음에 할 일
function setAiNote(text = '') {
  if (!text) return $('ai-note').replaceChildren();
  $('ai-note').replaceChildren(make('strong','AI 없이 이 기기에서 만든 요약이에요'),make('span',text));
}
// AI에 맡기지 못했거나 AI가 끝내지 못한 까닭을 쉬운 말과 다음 행동으로(모르는 까닭은 받은 문장 그대로)
const AI_FAIL = {
  PLAN_LIMIT_DAY:'오늘 요약 50건을 모두 썼어요. 내일 다시 올려 주세요.',
  PLAN_LIMIT_ACTIVE:'한 번에 3건까지 맡길 수 있어요. 최근 요약에서 진행 중인 작업이 끝나면 다시 올려 주세요.',
  ai_limit:'지금은 AI 사용 한도에 도달했어요. 잠시 뒤 다시 올리면 요약을 새로 받을 수 있어요.',
  ai_busy:'요약 서비스 연결이 불안정해요. 잠시 뒤 다시 올려 주세요.',
  timeout:'분석이 15분을 넘겨 멈췄어요. 다시 올리면 처음부터 읽어요.',
  restart:'회사 Mac이 다시 시작되어 분석이 멈췄어요. 다시 올려 주세요.',
  upload:'설계서를 올리지 못했어요. 인터넷 연결을 확인하고 다시 올려 주세요.',
  network:'인터넷 연결이 끊겼어요. 연결을 확인하고 다시 올려 주세요.',
  too_big:'30MB보다 큰 파일은 맡길 수 없어요. 한 개씩 직접 열어 주세요.',
  gone:'보관 기간이 지나 결과를 찾지 못했어요. 다시 올려 주세요.',
  canceled:'취소한 요약입니다. 필요하면 다시 올려 주세요.'
};
const failText = outcome => AI_FAIL[outcome.code] || outcome.message || '요약을 맡기지 못했어요.';
function releaseDesign(design) {
  URL.revokeObjectURL(design.url);
  URL.revokeObjectURL(design.thumbUrl);
}
function setDesign(n, result) {
  const old = designs.get(n);
  designs.set(n,{...result,url:URL.createObjectURL(result.blob),thumbUrl:URL.createObjectURL(result.thumbBlob)});
  if (old) releaseDesign(old);
}
function discardDocument() {
  pickRevision++;
  brochure?.clear();
  batch?.destroy();
  batch = null;
  $('batch').hidden = true;
  $('recommended').hidden = $('cover').hidden = false;
  saving?.abort(); saving = null;
  mail.reset();
  for (const design of designs.values()) releaseDesign(design);
  designs.clear(); choices.clear();
  pdf?.releasePdf(doc);
  doc = original = cover = ai = null; lists = [];
  autoView = false; autoNote = ''; mailWatch++;
  viewList = []; $('view-image').removeAttribute('src'); $('view-image').alt = '';
  for (const id of ['cards','file-name','page-count','summary','view-title','count','brief-facts','brief-items','brief-cautions','brief-issues','brief-cats','purpose-select','missing-list','missing-notes']) $(id).replaceChildren();
  $('ai-note').hidden = $('brief').hidden = $('todo').hidden = $('purpose-bar').hidden = $('missing-box').hidden = $('mac-mail').hidden = true; setAiNote(); $('mac-mail').textContent = '';
  $('missing-box').open = true;   // 이사님 원칙: 정보는 펼친 채로(설계사가 접을 수는 있다)
  $('review').checked = $('single-review').checked = false;
  $('file').value = '';
}
function gate(message, href, label) {
  active = false; $('app').hidden = true; $('gate').hidden = false;
  $('file-actions').hidden = $('file-meta').hidden = true;
  $('guide-link').hidden = $('flow').hidden = $('next-steps').hidden = true;
  setTitle(startTitle);
  $('page-intro').textContent = startIntro;
  $('gate').textContent = message + ' ';
  if (href) {
    const a = make('a',label); a.href = href;
    if (href.startsWith('/members/#')) a.onclick = () => window.PA_SIGNUP.rememberReturn();
    $('gate').append(a);
  }
}
function lock() {
  // 로그인 정보가 바뀌면 열어 둔 설계서와 진행 확인을 모두 닫는다(Mac의 작업은 그대로 진행된다).
  run?.controller.abort(); run = null; jobs = null;
  brochure?.dispose(); brochure = null;
  $('recent').querySelector('.bro-recent')?.remove();
  mail.setSession(null,null);
  for (const dlg of document.querySelectorAll('dialog[open]')) dlg.close();
  discardDocument(); feedback(); $('recent-compare').onclick = null; $('recent-list').replaceChildren(); $('recent').hidden = true;
  gate('로그인 정보가 바뀌어 이 설계서를 닫았어요.',location.pathname,'다시 열기');
}
// The worker exposes a short-lived, owner-only capability. Neither the allowlist nor
// a second copy of it is shipped to the page. Missing SQL or a failed probe is off.
async function enableBrochure(sb, owner) {
  try {
    const query = sb.rpc('plan_bro',{p_action:'access'});
    const {data,error} = await (query.abortSignal && AbortSignal.timeout ? query.abortSignal(AbortSignal.timeout(3000)) : query);
    if (data !== true || error || jobs !== owner) return;
    const {createBrochure} = await import('./brochure.mjs?v=bro4-20261218');
    if (jobs !== owner) return;
    const css = make('link');
    css.rel = 'stylesheet'; css.href = './brochure.css?v=bro3-20261218';
    await new Promise((ok,no) => { css.onload = ok; css.onerror = no; document.head.append(css); });
    if (jobs !== owner) return;
    const help = $('drop').querySelector('.upload-help'), originalHelp = help.textContent;
    brochure = createBrochure(sb, {
      disabled() {
        brochure?.dispose();
        brochure = null;
        css.remove();
        help.textContent = originalHelp;
        $('recent').querySelector('.bro-recent')?.remove();
        recentChanged();
      },
      busy:() => !active || Boolean(run || editing || saving || syncing || mail.busy || document.querySelector('dialog[open]')),
      changed() {
        $('review').checked = false;
        mail.reset();
        if (active && (doc || batch)) { showWorkspace(); updateSelection(); }
      },
      view:openView
    });
    help.textContent = '설계서 1개는 요약, 2~3개는 견적비교나 조합견적으로 만들어요. PDF를 선택하거나 여기에 끌어다 놓으세요.';
    recentChanged();
    if ($('recent-list').children.length) void loadRecent();
  } catch { /* The template and its API stay available. */ }
}
async function boot() {
  try {
    const sb = await window.paClient();
    const guard = window.paToolSession(sb, lock);
    const session = await guard.initialize();
    if (!session) return gate('승인된 설계사 계정으로 로그인해 주세요.','/members/#login','로그인하기');
    const generation = guard.current(), policy = window.PA_SIGNUP;
    const profile = await policy.within(async () => {
      const result = await policy.readProfile(sb, session);
      if (result.error) throw result.error;
      return policy.resolveProfile(sb, result.data?.[0], session);
    });
    guard.check(generation);
    if (!policy.complete(profile)) return gate('가입 정보를 확인해 주세요.','/members/#signup','가입 정보 입력');
    if (profile.status !== 'active') return gate('가입 승인 후 도구를 사용할 수 있어요.','/members/#home','회원 상태 확인');
    mail.setSession(sb,session);
    jobs = createJobs(sb,session);
    checkingBrochure = enableBrochure(sb,jobs).finally(() => { checkingBrochure = null; });
    active = true; $('gate').hidden = true; $('app').hidden = false;
    $('guide-link').hidden = false;
    showWorkspace();
    const wanted = new URLSearchParams(location.search).get('job');
    if (wanted && /^[0-9a-f-]{36}$/.test(wanted)) void openJobById(wanted);
    void loadRecent();
  } catch {
    gate('회원 정보를 확인하지 못했어요.',location.pathname,'다시 시도');
  }
}
function askPassword(incorrect, controller, name) {
  if (controller.signal.aborted || !active) return null;
  $('pass-help').textContent = (name ? name + ' · ' : '') + (incorrect ? '암호가 맞지 않아요. 다시 입력해 주세요.' : '암호로 보호된 설계서입니다.');
  $('password').value = ''; $('pass-dialog').showModal(); $('password').focus();
  return new Promise(resolve => { passwordReply = resolve; });
}
function answerPassword(value) {
  const reply = passwordReply; passwordReply = null;
  $('password').value = ''; $('pass-help').textContent = '';
  if ($('pass-dialog').open) $('pass-dialog').close();
  reply?.(value);
}
$('pass-form').onsubmit = e => { e.preventDefault(); answerPassword($('password').value); };
$('pass-cancel').onclick = () => { run?.controller.abort(); answerPassword(null); };
$('pass-dialog').addEventListener('close', () => {
  if (!$('pass-dialog').open && passwordReply) { run?.controller.abort(); answerPassword(null); }
});

function syncPanels() {
  renderThemeSelection();
  // 확인할 것이 없으면 '확인 필요' 상자는 통째로 숨긴다(보험사를 고른 뒤 빈 상자가 남지 않게).
  $('brief').hidden = $('library').hidden || !ai || !autoView;
  $('purpose-bar').hidden = $('brief').hidden || !hasPurpose(ai.result);
  // 설계사 화면 전용 점검(이 설계에 없는 대표 보장). 고객에게 보내는 이미지·ZIP·메일에는 들어가지 않는다.
  $('missing-box').hidden = $('purpose-bar').hidden || !ai.result.missing_common;
  $('compare-toggle').hidden = $('library').hidden || !autoView || !wideScreen.matches;
  $('todo').hidden = $('brief').hidden || ($('insurer-pick').hidden && !$('brief-issues').children.length);
  $('ai-note').hidden = $('library').hidden || !$('ai-note').textContent;
  $('mac-mail').hidden = $('brief').hidden || !$('mac-mail').textContent;
}
function showWorkspace() {
  const idle = !batch && !doc && !run;
  $('batch').hidden = !batch;
  $('waiting').hidden = !run;
  $('drop').hidden = $('privacy').hidden = !idle;
  $('recent').hidden = !idle || !$('recent-list').children.length;
  $('guide-link').hidden = !idle || !active;
  $('library').hidden = batch ? !lists.length : !doc || Boolean(run);
  $('file-actions').hidden = $('file-meta').hidden = Boolean(batch) || $('library').hidden || !active;
  $('save-bar').hidden = $('library').hidden;
  syncPanels();
  if (active) {
    setTitle(batch || $('library').hidden ? startTitle : autoView ? '요약 이미지 완성' : '전달할 이미지 선택');
    $('page-intro').textContent = brochure?.showing ? 'AI 핵심요약의 보장 내용과 금액을 원문과 확인한 뒤 저장하세요.'
      : batch ? '설계서별로 원문을 확인한 뒤 고객에게 보낼 이미지를 내려받으세요.'
      : run ? '설계서를 읽는 동안 진행 상황을 보여 드려요. 다 되면 이 화면에 요약 이미지가 나와요.'
      : $('library').hidden ? startIntro
      : autoView ? '아래 순서대로 요약과 원문을 확인한 뒤 보내세요.'
      : '고객에게 보낼 쪽을 직접 고르는 화면이에요. 아래 순서대로 하면 돼요.';
  }
  renderFlow();
}
// 작업 순서 표시: 1 올리기 → 2 기다리기 → 3 확인·고치기 → 4 보내기(확인 체크를 마쳐 내려받기·메일이 열리면 4)
function renderFlow() {
  $('flow').hidden = !active;
  if (!active) { $('next-steps').hidden = true; return; }
  const chosen = brochure?.showing ? brochure.selection : doc || batch ? selected() : [];
  const ready = Boolean(doc || batch) && !run && chosen.length > 0 && !syncing && (!chosen.some(isDecorated) || $('review').checked);
  const waiting = run || (batch && !batch.ready);
  const now = waiting ? 2 : ready ? 4 : (doc || batch) ? 3 : 1;
  for (const li of $('flow').children) {
    const step = Number(li.dataset.step), state = step < now ? 'done' : step === now ? 'now' : 'todo';
    if (li.dataset.state !== state) li.dataset.state = state;
    if (state === 'now') li.setAttribute('aria-current','step'); else li.removeAttribute('aria-current');
    li.querySelector('.flow-done').textContent = state === 'done' ? ' (끝남)' : '';
  }
  renderNextSteps();
}
// 결과 화면 위: 보내기 전에 할 일(무엇을 확인하고 무엇을 누르는지)
function renderNextSteps() {
  const show = active && Boolean(doc) && !run && !$('library').hidden;
  $('next-steps').hidden = !show;
  if (!show) return;
  const todoCount = $('todo').hidden ? 0 : ($('insurer-pick').hidden ? 0 : 1) + $('brief-issues').children.length;
  const count = selected().length;
  const lines = autoView ? [
    todoCount ? '아래 ‘확인 필요’ ' + todoCount + '건부터 원문과 맞춰 보세요.' : '',
    '요약 이미지 ' + count + '장의 담보명·금액이 원문과 같은지 보세요. ' + (compareOn() ? '왼쪽에 원문 쪽을 나란히 보여 드려요.' : '이미지를 누르면 크게 볼 수 있어요.'),
    '틀린 곳은 이미지 아래 ‘표지 수정’·‘표시 수정’으로 고치세요.',
    '아래 ‘보내기’에서 ‘설계서 원문과 숫자를 확인했어요’에 체크하고, 내려받거나 내 메일로 받으세요.'
  ] : [
    '고객에게 보낼 쪽을 체크하세요. 체크한 쪽만 내려받기와 메일에 들어가요.',
    '설명이 필요한 쪽은 ‘표시·메모 추가’로 형광펜과 메모를 넣을 수 있어요.',
    '아래 ‘보내기’에서 내려받거나 내 메일로 받으세요.'
  ];
  const text = lines.filter(Boolean);
  if ([...$('next-steps').children].map(li => li.textContent).join('\n') !== text.join('\n')) $('next-steps').replaceChildren(...text.map(line => make('li',line)));
}

// ───────────────────────── 대기 화면 ─────────────────────────
const FACTS = [['insurer','보험사'],['product','상품'],['premium','보험료'],['pay','납입'],['maturity','만기']];
function factList(target, facts, {waiting = false} = {}) {
  // 값이 확인되면 그 칸만 바꾼다(다시 그리며 깜빡이지 않게).
  for (const [key,label] of FACTS) {
    let row = target.querySelector('[data-key="'+key+'"]');
    if (!row) {
      row = make('div',undefined,'fact'); row.dataset.key = key;
      row.append(make('dt',label),make('dd'));
      target.append(row);
    }
    const value = facts[key] || '', cell = row.lastChild;
    const text = value || (waiting && !(key === 'insurer' && facts.hint) ? '' : '확인 필요');
    if (cell.textContent !== text || row.dataset.state === undefined) {
      cell.textContent = text;
      row.dataset.state = value ? 'filled' : text ? 'check' : 'wait';
    }
  }
}
function resetWaiting(current) {
  const {file, mode} = current;
  $('wait-name').textContent = file.name;
  $('wait-meta').textContent = sizeText(file.size);
  $('wait-image').hidden = true; $('wait-image').removeAttribute('src'); $('wait-blank').hidden = false;
  $('local-progress').textContent = '';
  $('stage-text').textContent = 'PDF를 열고 있어요.';
  $('eta').textContent = ''; $('progress').removeAttribute('value');
  $('ai-live').hidden = mode !== 'ai'; $('steps').hidden = mode !== 'ai';
  $('steps').replaceChildren(...STEP_NAMES.map(name => make('li',name)));
  $('facts').replaceChildren(); factList($('facts'),{}, {waiting:true});
  $('feed').replaceChildren(); $('roles').replaceChildren(); $('items').replaceChildren();
  $('roles-box').hidden = $('items-box').hidden = true; $('feed-wait').hidden = false;
  $('tally').hidden = $('live-purpose').hidden = true; $('tally').textContent = $('live-purpose-name').textContent = $('live-kind').textContent = '';
  $('wait-note').hidden = true; $('wait-note').textContent = '';
  $('go-local').hidden = $('later').hidden = true;
  $('cancel').textContent = '취소';
  const {maskedEmail, reason} = mail.eligibility();
  $('mail-me').checked = false; $('mail-me').disabled = Boolean(reason);
  $('mail-me-text').textContent = reason ? '끝나면 내 메일로 받기' : '끝나면 가입 메일(' + maskedEmail + ')로 받기';
  $('mail-me-reason').hidden = !reason; $('mail-me-reason').textContent = reason;
  setStep(current,'uploading');
}
function setStep(current, status) {
  if (current !== run) return;
  const at = stepOf(status);
  [...$('steps').children].forEach((li,i) => {
    li.dataset.state = i < at ? 'done' : i === at ? 'now' : 'todo';
    if (i === at) li.setAttribute('aria-current','step'); else li.removeAttribute('aria-current');
  });
}
function waitNote(text = '') {
  $('wait-note').hidden = !text;
  if ($('wait-note').textContent !== text) $('wait-note').textContent = text;
}
function stage(text) {
  if ($('stage-text').textContent !== text) $('stage-text').textContent = text;
}
function showPreview(current, page) {
  if (current !== run) return;
  $('wait-image').src = page.url;
  $('wait-image').alt = '올린 설계서 첫 쪽';
  $('wait-image').hidden = false; $('wait-blank').hidden = true;
}
// 한 줄씩 차분히: 밀린 줄이 많을수록 조금 빨리 보여 준다.
function revealFeed(current) {
  current.feedSeen ||= new Set();
  const waitingLines = feedOf(current.job).filter(line => !current.feedSeen.has(line.kind + line.text));
  if (!waitingLines.length) return;
  const writing = (current.job?.story || []).some(item => item.k === 'story' || item.k === 'role');
  const backlog = waitingLines.length, gap = backlog > 10 ? 900 : !writing ? 6500 : backlog > 5 ? 2000 : 3600;
  const now = performance.now();
  if (current.feedSeen.size && now - (current.revealedAt || 0) < gap) return;
  current.revealedAt = now;
  const line = waitingLines[0], li = make('li',line.text,'feed-line');
  current.feedSeen.add(line.kind + line.text);
  li.dataset.kind = line.kind;
  $('feed').append(li);
  $('feed-wait').hidden = true;
}
function renderWaiting(current) {
  if (current !== run) return;
  const job = current.job;
  if (current.mode !== 'ai' || current.ai.settled) return;
  if (!job) return;
  setStep(current, job.status);
  if (ACTIVE.includes(job.status)) {
    stage(job.status === 'queued' ? '차례를 기다리고 있어요. 회사 Mac이 곧 읽기 시작해요.' : job.stage_text || '설계서를 읽고 있어요.');
    $('go-local').hidden = $('later').hidden = false;
    $('cancel').textContent = '요약 취소';
  }
  factList($('facts'), factsOf(job.quick), {waiting:true});
  // 목적 판단 방식: 지금까지 원문에서 확인한 담보 수(분류별)와 AI가 본 목적
  const tally = tallyOf(job), purposeNow = livePurposeOf(job);
  $('tally').hidden = !tally;
  if ($('tally').textContent !== tally) $('tally').textContent = tally;
  $('live-purpose').hidden = !purposeNow;
  if ($('live-purpose-name').textContent !== purposeNow) $('live-purpose-name').textContent = purposeNow;
  const kindNow = liveKindOf(job) ? '보종 ' + liveKindOf(job) : '';
  if ($('live-kind').textContent !== kindNow) $('live-kind').textContent = kindNow;
  const roles = rolesOf(job), items = itemsOf(job);
  for (const role of roles.slice($('roles').children.length)) {
    const li = make('li'); li.append(make('b',role.p + '쪽'),make('span',role.r || '기타'));
    if (role.t) li.append(make('span',role.t,'role-note'));
    $('roles').append(li);
  }
  $('roles-box').hidden = !roles.length;
  for (const item of items.slice($('items').children.length)) $('items').append(make('li',item.t));
  $('items-box').hidden = !items.length;
  if (job.mail_me !== undefined && document.activeElement !== $('mail-me') && !current.mailSaving) $('mail-me').checked = Boolean(job.mail_me);
}
function tick() {
  const current = run;
  if (!current || current.mode !== 'ai' || current.ai.settled) return;
  revealFeed(current);
  if (current.readFailures >= 3) {
    waitNote('연결이 불안정해요. 다시 연결되면 이어서 보여 드려요.');
    return;
  }
  const job = current.job, now = performance.now();
  if (job && job.status !== 'queued' && ACTIVE.includes(job.status)) {
    current.aiStartedAt ||= now;
    const elapsed = (now - current.aiStartedAt) / 1000, eta = Number(job.quick?.eta_sec) || 150;
    $('eta').textContent = etaText(elapsed,eta);
    $('progress').value = Math.min(.96, elapsed / eta);
    waitNote();
  } else if (job?.status === 'queued') {
    const waited = (now - (current.queuedAt || now)) / 1000;
    $('eta').textContent = '요약은 보통 1~3분 걸려요. 담보가 많으면 더 걸릴 수 있어요.';
    waitNote(waited > 25 ? '회사 Mac이 아직 읽기 시작하지 않았어요. 조금 더 기다리거나, ‘AI 없이 바로 만들기’를 누르면 이 기기에서 바로 만들어요(이때 AI 요약은 취소돼요).' : '');
  }
}
setInterval(tick,450);
document.addEventListener('visibilitychange', () => { if (!document.hidden) run?.wake?.(); });

$('mail-me').onchange = async () => {
  const current = run, on = $('mail-me').checked;
  if (!current?.jobId) return;       // 아직 올리는 중이면 작업을 만들 때 함께 저장된다
  current.mailSaving = true;
  try { await jobs.setMail(current.jobId,on); }
  catch (error) { if (current === run) { $('mail-me').checked = !on; waitNote(error.message); } }
  finally { current.mailSaving = false; }
};
$('cancel').onclick = () => {
  const current = run;
  if (!current) return;
  if (current.jobId) void jobs?.cancel(current.jobId).then(loadRecent);   // 이미 끝난 작업이면 아무 일도 일어나지 않는다
  if (current.follow) void current.follow.then(t => brochure?.cancel(t)).catch(() => {});
  current.canceled = true;
  current.controller.abort();
};
$('later').onclick = () => { if (run) { run.canceled = 'later'; run.controller.abort(); } };
$('go-local').onclick = () => {
  const current = run;
  if (!current || current.ai.settled) return;
  if (current.jobId) void jobs?.cancel(current.jobId).then(loadRecent);
  if (current.follow) void current.follow.then(t => brochure?.cancel(t)).catch(() => {});
  current.ai.resolve({kind:'skipped', message:'‘AI 없이 바로 만들기’를 눌러 AI 요약은 취소했어요.'});
};

// ───────────────────────── 열기: 이 기기의 변환 + Mac의 AI ─────────────────────────
function deferred() {
  const d = {settled:false};
  d.promise = new Promise(resolve => { d.resolve = value => { if (!d.settled) { d.settled = true; resolve(value); } }; });
  return d;
}
async function watchJob(current) {
  const signal = current.controller.signal;
  let failures = 0;
  while (!signal.aborted && !current.ai.settled) {
    let job;
    try { job = await jobs.read(current.jobId); failures = 0; }
    catch { if (++failures >= 3) waitNote('연결이 불안정해요. 다시 연결되면 이어서 보여 드려요.'); }
    current.readFailures = failures;
    if (signal.aborted || current.ai.settled) return;
    if (job) {
      current.job = job;
      renderWaiting(current);
      if (job.status === 'done') return current.ai.resolve({kind:'done', job});
      if (job.status === 'error') return current.ai.resolve({kind:'failed', code:job.quick?.error, message:job.error_text || '분석을 마치지 못했어요.'});
      if (job.status === 'canceled') return current.ai.resolve({kind:'failed', code:'canceled', message:'취소한 요약이에요.'});
    } else if (job === null) {
      return current.ai.resolve({kind:'failed', code:'gone', message:'보관 기간이 지나 결과를 찾지 못했어요.'});
    }
    await sleep(document.hidden ? 5000 : 2000, signal);
  }
}
async function startAi(current) {
  const {file, controller:{signal}} = current;
  if (current.mode !== 'ai') return current.ai.resolve({kind:'local'});
  if (current.jobId) return watchJob(current);          // 최근 요약에서 연 작업: 올리지 않고 결과·진행만 확인
  if (!current.hasText) return current.ai.resolve({kind:'local'});   // 스캔본: 올리지 않는다(자동 요약 안내는 아래 규칙 방식이 한다)
  if (file.size > MAX_BYTES) return current.ai.resolve({kind:'skipped', message:'30MB보다 큰 파일은 맡길 수 없어요.'});
  if (current.pages > MAX_PAGES) return current.ai.resolve({kind:'skipped', message:MAX_PAGES + '쪽보다 많은 문서(' + current.pages + '쪽)는 맡길 수 없어요.'});
  try {
    const id = jobs.newId();
    stage('PDF를 올리고 있어요.');
    await jobs.upload(file,id,fraction => {
      if (current !== run || current.ai.settled) return;
      $('progress').value = fraction * .08; stage('PDF를 올리고 있어요 · ' + Math.round(fraction * 100) + '%');
    },signal);
    await jobs.create({id, file, pages:current.pages, mailMe:$('mail-me').checked, password:current.password});
    current.jobId = id; current.queuedAt = performance.now();
    if (current.ai.settled) return void jobs.cancel(id);   // 올리는 사이 'AI 없이'를 누른 경우
    if (current.broPick && brochure && !signal.aborted) current.follow = brochure.submit([id],'single',current.broPick);
    setStep(current,'queued'); stage('차례를 기다리고 있어요. 회사 Mac이 곧 읽기 시작해요.');
    void loadRecent();
    await watchJob(current);
  } catch (error) {
    if (signal.aborted) return;
    // 우리가 만든 안내(code 있음)만 그대로 보여 주고, 그 밖의 오류는 쉬운 말로 바꾼다.
    current.ai.resolve({kind:'failed', code:error.code, message:error.code && error.message || '요약을 맡기지 못했어요.'});
  }
}
async function openFile(file, {mode = 'ai', job = null, broPick = null} = {}) {
  if (!active || !file || run || batch || saving || mail.busy) return;
  if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') return feedback('PDF 파일만 올릴 수 있어요. 설계서를 PDF로 저장한 뒤 다시 골라 주세요.','error');
  const controller = new AbortController();
  const current = run = {controller, file, mode, job, jobId:job?.id || null, opened:Boolean(job), queuedAt:performance.now(), password:null, ai:deferred()};
  current.broPick = broPick;
  feedback(); resetWaiting(current); showWorkspace();
  if (broPick && !$('mail-me').disabled) $('mail-me-text').textContent = '먼저 완성된 기본 요약을 가입 메일로 받기';
  if (job) renderWaiting(current);
  $('stage-text').focus({preventScroll:true});
  const startedAt = performance.now();
  const stopped = () => new DOMException('멈췄습니다.','AbortError');
  let result = null;
  try {
    pdf ||= await import('./pdf.mjs?v=779deaaafb');
    controller.signal.throwIfAborted();
    result = await pdf.convertPdf(file, {
      signal:controller.signal,
      onPassword:async incorrect => (current.password = await askPassword(incorrect,controller)),
      onReady:(total,info) => {
        current.pages = total; current.hasText = info?.hasText !== false;
        $('wait-meta').textContent = total + '쪽 · ' + sizeText(file.size);
        void startAi(current);
      },
      onPage:page => { if (page.number === 1) showPreview(current,page); },
      onProgress:(done,total) => {
        if (current !== run) return;
        if (current.mode === 'ai' && !current.ai.settled) $('local-progress').textContent = done < total ? '쪽 이미지 준비 중 · ' + done + ' / ' + total + '쪽' : '쪽 이미지 준비 완료';
        else { stage('쪽별 이미지를 만들고 있어요 · ' + done + ' / ' + total + '쪽'); $('progress').max = 1; $('progress').value = total ? done / total : 0; }
      }
    });
    if (controller.signal.aborted || !active) throw stopped();
    recordTiming(result.pages.length, performance.now() - startedAt);
    // 쪽 이미지는 준비됐고, AI 판단을 기다린다. 기다리는 동안 누른 취소·나중에 보기도 아래 catch에서 같은 안내로 끝낸다.
    const outcome = await Promise.race([current.ai.promise, new Promise(resolve => controller.signal.addEventListener('abort',() => resolve(null),{once:true}))]);
    if (!outcome || controller.signal.aborted || !active) throw stopped();
    discardDocument(); doc = result; original = file;
    doc.pages.filter(p=>p.recommended).forEach(p=>choices.add(p.number));
    $('file-name').textContent = file.name;
    $('page-count').textContent = doc.pages.length + '쪽';
    $('progress').removeAttribute('value'); $('eta').textContent = '';
    stage('요약 표지와 핵심 쪽 이미지를 만들고 있어요.');
    let made = false, note = '';
    if (outcome.kind === 'done') {
      made = await applyAi(outcome.job,controller.signal).catch(error => { if (controller.signal.aborted) throw error; return false; });
      if (!made) note = '요약 이미지를 만들지 못했어요. 다시 올리면 처음부터 읽어요.';
    } else if (outcome.kind === 'failed') {
      note = failText(outcome);
    } else if (outcome.kind === 'skipped') note = outcome.message;
    if (controller.signal.aborted || doc !== result) throw stopped();
    if (!made) {
      made = await autoSummary(controller.signal);
      if (made && note) setAiNote(note);
      else if (!made && outcome.kind === 'failed' && outcome.code !== 'scan') autoNote = failText(outcome) + ' ' + autoNote;
    }
    if (controller.signal.aborted || !active || doc !== result) throw stopped();
    drawLibrary();
  } catch (error) {
    // 멈추거나 실패하면 만들던 쪽 이미지를 버린다. 결과를 그리기 전에 멈췄다면(그리다 만 화면 대신) 시작 화면으로 돌아간다.
    if (result && doc === result) discardDocument(); else if (result) pdf.releasePdf(result);
    if (active) feedback(current.canceled === 'later' ? '창을 닫아도 Mac이 계속 처리해요. 끝나면 ‘최근 요약’에서 열 수 있어요.'
      : controller.signal.aborted ? '취소했어요.' : 'PDF를 열지 못했어요. 파일이 손상되지 않았는지, 암호가 맞는지 확인한 뒤 다시 올려 주세요.',
      current.canceled || controller.signal.aborted ? 'info' : 'error');
  } finally {
    if (run === current) run = null;
    current.ai.resolve({kind:'canceled'});
    if ($('pass-dialog').open) answerPassword(null);
    showWorkspace();
    if (doc && active && !controller.signal.aborted) $('library-title').focus({preventScroll:true});
    if (ai && ai.job.id === current.jobId && doc === result && active && !controller.signal.aborted) {
      const opened = ai;
      const follow = () => { if (ai === opened && !run) void brochure?.watch([opened.job.id],'single',current.follow); };
      if (checkingBrochure) void checkingBrochure.then(follow); else follow();
    }
    void loadRecent();
  }
}
$('pick').onclick = $('replace').onclick = $('pick-local').onclick = e => {
  if (syncing) return feedback('이미지 준비가 끝나면 다른 파일을 열 수 있어요.');
  if (mail.busy) return feedback('메일 전송이 끝나면 다른 파일을 열 수 있어요.');
  $('file').dataset.mode = e.currentTarget.id === 'pick-local' ? 'local' : 'ai';
  $('file').multiple = $('file').dataset.mode !== 'local';
  $('file').value = ''; $('file').click();
};
$('file').onchange = () => {
  // 고른 파일을 받으면 입력칸은 바로 비운다(취소한 뒤 같은 파일을 다시 골라도 열리도록).
  const files = [...$('file').files], mode = $('file').dataset.mode === 'local' ? 'local' : 'ai';
  $('file').value = '';
  openFiles(files,mode);
};
// In protected drag mode only the type is visible. On drop Safari can supply
// a file even when the types list is empty.
for (const event of ['dragover','drop']) document.addEventListener(event, e => {
  const transfer = e.dataTransfer;
  if (!transfer || (!transfer.files?.length && !Array.from(transfer.types || []).includes('Files'))) return;
  e.preventDefault();
  if (event === 'dragover') {
    if (!doc && !run && !batch && active) $('drop').classList.add('drag');
  } else {
    $('drop').classList.remove('drag');
    if (!document.querySelector('dialog[open]') && !doc) openFiles([...transfer.files]);
  }
});
$('drop').ondragleave = () => $('drop').classList.remove('drag');

async function duplicatePair(files, revision) {
  // Size is only a prefilter. Compare complete, uploadable files on-device, one at a time.
  const seen = new Map();
  for (const [i,file] of files.entries()) {
    if (file.size > MAX_BYTES || !files.some((other,j) => i !== j && other.size === file.size)) continue;
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', await file.arrayBuffer()));
    if (revision !== pickRevision) return;
    const key = digest.join(':');
    if (seen.has(key)) return [seen.get(key), i];
    seen.set(key, i);
  }
}

async function openFiles(files, mode = 'ai') {
  if (!files.length || !active || run || batch || saving || syncing || mail.busy) return;
  const revision = ++pickRevision;
  if (mode === 'ai' && checkingBrochure) {
    await checkingBrochure;
    if (revision !== pickRevision || !active || run || batch || saving || syncing || mail.busy) return;
  }
  if (mode === 'ai' && brochure) {
    if (files.length > 3) return feedback('견적비교·조합견적은 설계서 2~3개를 선택해 주세요.','error');
    if (files.length === 1) return brochure.choose('single').then(broPick => {
      if (broPick) return openFile(files[0],{mode,broPick});
    });
  }
  if (files.length === 1) return openFile(files[0], {mode});
  if (mode === 'local') return feedback('직접 고르기는 한 번에 PDF 한 개만 열 수 있어요.','error');
  if (files.length > 4) return feedback('설계서는 한 번에 최대 4개까지 선택할 수 있어요.','error');
  if (files.some(file => !/\.pdf$/i.test(file.name) && file.type !== 'application/pdf')) {
    return feedback('PDF가 아닌 파일이 있어요. 설계서 PDF만 골라 주세요.','error');
  }
  const session = jobs;
  const current = () => revision === pickRevision && jobs === session && active && !run && !batch && !saving && !editing && !syncing && !mail.busy;
  let pair;
  try { pair = await duplicatePair(files, revision); }
  catch {
    if (current()) feedback('파일 내용을 확인하지 못했습니다. PDF를 다시 선택해 주세요.','error');
    return;
  }
  if (!current()) return;
  if (pair) {
    const [a,b] = pair;
    feedback(`${a+1}번째와 ${b+1}번째가 같은 설계서입니다. 서로 다른 PDF를 다시 선택해 주세요.`,'error');
    $('feedback').scrollIntoView({block:'nearest'});
    return;
  }
  startComparison(files.map(file => ({file})));
}

async function inspectBatchFile(file, controller) {
  pdf ||= await import('./pdf.mjs?v=779deaaafb');
  controller.signal.throwIfAborted();
  let password = null;
  const info = await pdf.convertPdf(file, {
    signal:controller.signal, inspectOnly:true,
    onPassword:async incorrect => (password = await askPassword(incorrect,controller,file.name))
  });
  return {...info,password};
}
async function showBatchSource(file, sourcePage, label, controller) {
  pdf ||= await import('./pdf.mjs?v=779deaaafb');
  controller.signal.throwIfAborted();
  const result = await pdf.convertPdf(file, {
    signal:controller.signal, sourcePage,
    onPassword:incorrect => askPassword(incorrect,controller,file.name)
  });
  if (controller.signal.aborted || $('viewer').open) return pdf.releasePdf(result);
  const page = result.pages[0];
  page.sourceLabel = label;
  $('viewer').addEventListener('close', () => pdf.releasePdf(result), {once:true});
  openView([page],page,{raw:true});
}

// 비교 이미지는 기존 목록 장과 같은 음수 번호로 관리한다.
// 공용 선택·확인·한 장 저장·ZIP 흐름을 그대로 쓰고, 편집과 메일은 열지 않는다.
function showBatchImages(sheets) {
  const kept = changingTheme ? new Set(choices) : null;
  for (const design of designs.values()) releaseDesign(design);
  designs.clear(); choices.clear(); $('review').checked = false;
  lists = sheets.map((sheet,i) => {
    const number = -(i + 1);
    setDesign(number,sheet); if (!kept || kept.has(number)) choices.add(number);
    return {number, title:sheet.title, reason:(i + 1) + ' / ' + sheets.length + '장'};
  });
  $('cards').classList.remove('compare');
  $('library').classList.remove('auto-view');
  $('cards').replaceChildren(...lists.map(makeCard));
  $('recommended').hidden = $('fix-all').hidden = $('cover').hidden = true;
  $('library-title').textContent = '고객용 이미지 ' + lists.length + '장';
  $('summary').textContent = (batch.mode === 'compare' ? '‘차이만 보기’와 관계없이 전체 항목이 담깁니다. ' : '')
    + '보낼 장을 고르고 원문과 숫자를 확인한 뒤 내려받으세요.';
  showWorkspace();
  updateSelection();
}
function startComparison(entries, resume) {
  if (!active || !jobs || run || batch || saving || editing || syncing || mail.busy || entries.length < 2 || entries.length > 4) return;
  if (checkingBrochure) return checkingBrochure.then(() => startComparison(entries,resume));
  if (brochure && entries.length>3) return feedback('설계서 2~3개를 골라 주세요.','error');
  discardDocument(); feedback();
  batch = createComparison(entries, {
    jobs, inspect:inspectBatchFile, source:showBatchSource, failText, getTheme:() => designTheme,
    brochure, resume,
    onImages:showBatchImages, onState:renderFlow,
    onClose() {
      if (saving) return;
      discardDocument(); feedback(); showWorkspace();
      $('pick').focus();
      void loadRecent(true);
    }
  });
  $('batch').inert = false;
  showWorkspace();
  void batch.start();
}

// ───────────────────────── 최근 요약(7일) ─────────────────────────
const STATUS_TEXT = {queued:'대기 중', reading:'읽는 중', quick:'분석 중', analyzing:'분석 중', done:'완료', error:'완료하지 못함', canceled:'취소함'};
function whenText(iso) {
  const d = new Date(iso), today = new Date();
  const time = String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');
  return (d.toDateString() === today.toDateString() ? '오늘 ' : (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ') + time;
}
function recentSelection() {
  return [...$('recent-list').querySelectorAll('input:checked')].map(input => input.value);
}
function recentChanged() {
  const count = recentSelection().length;
  if (brochure) {
    $('recent-count').textContent = count ? count+'개 선택 (최대 3개)' : '완료된 설계안을 2~3개 선택하세요.';
    $('recent-compare').disabled = count < 2 || count > 3;
    for (const input of $('recent-list').querySelectorAll('input')) input.disabled = !input.checked && count >= 3;
    return;
  }
  $('recent-count').textContent = count ? count + '개 선택 (최대 4개)' + (count < 2 ? ' · 한 개 더 골라 주세요.' : '') : '완료된 설계안을 2~4개 선택하세요.';
  $('recent-compare').disabled = count < 2 || count > 4;
  for (const input of $('recent-list').querySelectorAll('input')) input.disabled = !input.checked && count >= 4;
}
$('recent-list').onchange = recentChanged;
$('recent-refresh').onclick = () => loadRecent(true);
let recentVersion = 0;
async function loadRecent(manual = false) {
  if (!jobs || !active) return;
  const version = ++recentVersion;
  let rows;
  try { rows = await jobs.recent(); }
  catch { if (manual && active) feedback('최근 요약을 읽지 못했어요. 잠시 뒤 새로고침을 눌러 주세요.','error'); return; }
  if (!jobs || !active || version !== recentVersion) return;
  if (manual && !run && !batch && !doc) feedback();
  const picked = new Set(recentSelection());
  $('recent-list').replaceChildren(...rows.filter(row => row.status !== 'canceled').map(row => {
    const li = make('li',undefined,'recent-item'), open = make('button',undefined,'recent-open');
    open.type = 'button'; open.dataset.id = row.id;
    const title = make('span',undefined,'recent-title');
    const about = [row.quick?.product ? row.file_name : (row.pages ? row.pages + '쪽' : ''), row.quick?.purpose?.name].filter(Boolean).join(' · ');
    title.append(make('strong',row.quick?.product || row.file_name),make('span',about));
    if (row.status === 'error') title.append(make('span','열면 이 기기에서 직접 만들 수 있어요.','recent-hint'));
    const state = make('span',STATUS_TEXT[row.status] || row.status,'recent-state'); state.dataset.state = ACTIVE.includes(row.status) ? 'active' : row.status;
    open.append(title,make('span',whenText(row.created_at),'recent-when'),state);
    open.setAttribute('aria-label',(row.quick?.product || row.file_name) + ' · ' + whenText(row.created_at) + ' · ' + (STATUS_TEXT[row.status] || '') + (row.status === 'error' ? ' · 열면 이 기기에서 직접 만들 수 있어요' : '') + ' · 열기');
    open.onclick = () => openJob(row);
    if (row.status === 'done') {
      const label = make('label',undefined,'recent-check'), input = make('input');
      input.type = 'checkbox'; input.value = row.id; input.checked = picked.has(row.id);
      input.setAttribute('aria-label', [row.quick?.product,row.file_name,whenText(row.created_at),'비교·조합 선택'].filter(Boolean).join(' · '));
      label.append(input); li.append(label);
    }
    li.append(open);
    return li;
  }));
  recentChanged();
  if (brochure) {
    $('recent').querySelector('.bro-recent')?.remove();
    void brochure.recent(rows,startComparison).then(list => {
      if (active && brochure && version === recentVersion && list.children.length) $('recent-list').before(list);
    });
  }
  $('recent-compare').onclick = () => {
    const ids = new Set(recentSelection());
    startComparison(rows.filter(row => row.status === 'done' && ids.has(row.id)));
  };
  showWorkspace();
}
async function openJob(row) {
  if (!active || run || batch || saving || mail.busy || !jobs) return;
  feedback('보관된 PDF를 받고 있어요.');
  try {
    const file = await jobs.download(row);
    if (!active || run || batch) return;
    feedback();
    await openFile(file,{mode:'ai', job:row});
  } catch (error) { if (active) feedback(error.message || '보관된 PDF를 받지 못했어요.','error'); }
}
async function openJobById(id) {
  try {
    const row = await jobs.read(id);
    if (row) await openJob(row);
    else feedback('메일의 요약을 찾지 못했어요. 올린 지 7일이 지났거나 다른 계정으로 올린 설계서예요. 설계서 PDF를 다시 올려 주세요.','error');
  } catch { feedback('요약을 불러오지 못했어요. 인터넷 연결을 확인하고 잠시 뒤 다시 열어 주세요.','error'); }
}

$('layout-toggle').onclick = () => {
  const single = $('cards').classList.toggle('one-column');
  $('layout-toggle').textContent = single ? '두 열로 보기' : '한 열로 보기';
};
for (const [id, mode] of [['view-compare','compare'],['view-grid','grid']]) $(id).onclick = () => {
  remember.set('plan-view',mode);
  if (doc && !run) { drawLibrary(); showWorkspace(); }
};
wideScreen.addEventListener('change', () => { if (doc && !run && !saving) { drawLibrary(); showWorkspace(); } });
new ResizeObserver(() => {
  const height = $('save-bar').getBoundingClientRect().height;
  document.body.style.setProperty('--save-bar-height',height + 'px');
}).observe($('save-bar'));

// 같은 편집 상태를 새 디자인으로만 다시 그린다. 전부 성공한 다음 한꺼번에 바꿔
// 미리보기·한 장 저장·ZIP·수동 메일이 항상 같은 이미지 모음을 사용하게 한다.

function renderThemeSelection() {
  renderThemeSelection.pending ??= '';
  $('design-theme').disabled = Boolean(saving) || syncing > 0;
  const shown = renderThemeSelection.pending || designTheme; // 바꾸는 중엔 고른 칸을 유지(되튐 방지)
  for (const input of $('design-theme').querySelectorAll('input')) input.checked = input.value === shown;
}
$('design-theme').onchange = async event => {
  if (brochure?.showing) return;
  if (!event.target.matches('input[name=design-theme]')) return;
  const next = normalizeTheme(event.target.value), owner = doc, comparison = batch;
  if (next === designTheme) return;
  if (!active || run || saving || editing || syncing || mail.busy || (!doc && !batch)) {
    renderThemeSelection();
    feedback('진행 중인 작업이 끝난 뒤 디자인을 골라 주세요.');
    return;
  }
  changingTheme = true; renderThemeSelection.pending = next; syncing++; updateSelection();
  $('theme-status').textContent = '선택한 디자인으로 이미지를 만들고 있어요.';
  try {
    if (comparison) {
      await comparison.setTheme(next);
      if (batch !== comparison || !active) return;
    } else {
      editor ||= await import('./editor.mjs?v=design3-20261218');
      const updates = [];
      for (const [number, design] of designs) {
        const page = number > 0 ? doc.pages.find(page => page.number === number) : null;
        const result = await editor.retheme(page,design.state,next);
        if (doc !== owner || !active) return;
        if (!result) throw new Error('theme');
        updates.push([number,{...result,auto:design.auto}]);
      }
      for (const [number, result] of updates) setDesign(number,result);
    }
    designTheme = next; remember.set(THEME_KEY,next);
    $('review').checked = false;
    if (!comparison) drawLibrary();
    $('theme-status').textContent = '디자인을 적용했어요. 미리보기와 저장할 이미지를 확인해 주세요.';
    feedback();
  } catch {
    if (doc === owner && batch === comparison && active) $('theme-status').textContent = '디자인을 바꾸지 못했어요. 이전 디자인을 유지합니다. 다시 골라 주세요.';
  } finally {
    changingTheme = false; renderThemeSelection.pending = ''; syncing--;
    if (doc === owner && batch === comparison) {
      updateSelection();
      $('design-theme').querySelector('input[value="' + designTheme + '"]')?.focus({preventScroll:true});
    }
  }
};
renderThemeSelection();

// ───────────────────────── AI 판단 → 요약 이미지·요약 글 ─────────────────────────
// 만든 요약(표지 + 핵심 쪽)을 화면의 쪽 목록에 반영한다. previous가 있으면(목적을 바꿔 다시 만든 경우) 앞서 만든 것을 먼저 걷어 낸다.
function adoptBuilt(built, previous = null) {
  for (const p of previous?.pages || []) {
    const old = designs.get(p.number), page = doc.pages[p.number - 1];
    if (old) { releaseDesign(old); designs.delete(p.number); }
    if (page) { page.reason = page.plainReason ?? page.reason; page.byPurpose = false; }
  }
  for (const sheet of lists) { const old = designs.get(sheet.number); if (old) { releaseDesign(old); designs.delete(sheet.number); } }
  lists = (built.lists || []).map((sheet,i) => ({number:-(i + 1), title:sheet.title, reason:'표지에 다 싣지 못한 담보까지 모두 적은 목록(고객에게 함께 보내요)'}));
  (built.lists || []).forEach((sheet,i) => setDesign(-(i + 1),sheet));
  for (const p of built.pages) {
    setDesign(p.number,p.design);
    const page = doc.pages[p.number - 1];
    page.plainReason ??= page.reason;
    // AI가 고른 쪽이면 그 이유를, 목적에 맞춰 이 기기에서 고른 쪽이면 그 까닭을 적는다.
    page.reason = !p.picked ? (p.reason || '이 목적의 핵심 담보가 적힌 쪽') : p.reason ? '선정 이유 · ' + p.reason : '핵심 쪽';
    page.byPurpose = !p.picked;
    page.excluded = false;
  }
  if (built.cover) {
    setDesign(0,built.cover);
    cover = {number:0,title:'요약 표지',reason:'원문에서 확인한 값으로 만든 표지'};
  }
  choices.clear();
  if (built.cover) choices.add(0);
  for (const sheet of lists) choices.add(sheet.number);
  for (const p of built.pages) choices.add(p.number);
}
async function applyAi(job, signal) {
  const owner = doc, result = job.result;
  if (!result?.output_pages?.length) return false;
  editor ||= await import('./editor.mjs?v=design3-20261218');
  // 설계사가 전에 고른 목적이 있으면 그 목적으로 만든다(DB의 저장 칸 → 이 기기의 기억 순).
  const picked = hasPurpose(result) ? (await jobs?.readPurpose(job.id)) || localPicks()[job.id]?.[0] || null : null;
  signal?.throwIfAborted();
  const built = await buildSummary(doc,result,editor,{signal, purpose:picked, theme:designTheme});
  if (doc !== owner || !built.pages.length) return false;
  adoptBuilt(built);
  ai = {job, result, built, purpose:built.purpose};
  autoView = true;
  return true;
}
// 목적 표시줄: AI가 본 목적과, 설계사가 바꿀 수 있는 선택
function renderPurpose() {
  if (!ai || !hasPurpose(ai.result)) return;
  const judged = ai.result.purpose;
  $('purpose-ai').textContent = judged.name;
  $('purpose-reason').textContent = judged.reason || '';
  $('purpose-reason').hidden = !judged.reason;
  // 보종: 표지의 칸 순서와 쉬운 한 줄, 설계사 전용 점검 목록이 이 보종의 기준을 따른다.
  const kind = ai.result.kind;
  $('purpose-kind').hidden = !kind?.name;
  $('purpose-kind').textContent = kind?.name ? '보종 ' + kind.name + (kind.reason ? ' — ' + kind.reason : '') : '';
  $('purpose-select').replaceChildren(...purposeChoices(ai.result).map(choice => {
    const option = new Option(choice.name + (choice.name === judged.name ? ' (기본)' : choice.available ? '' : ' · 해당 담보 없음'), choice.name);
    option.disabled = !choice.available;
    return option;
  }));
  $('purpose-select').value = ai.purpose;
  $('purpose-select').disabled = false;
  $('purpose-note').textContent = ai.purpose === judged.name ? '바꾸면 이 기기에서 표지·전체 보장 목록·핵심 쪽을 다시 만들어요.'
    : '지금 요약은 ‘' + ai.purpose + '’ 기준으로 다시 만든 것이에요.';
}
$('purpose-select').onchange = async () => {
  if (brochure?.showing) return;
  const current = ai, owner = doc, name = $('purpose-select').value;
  if (!current || !doc || name === current.purpose) return;
  if (editing || saving || syncing || mail.busy) { $('purpose-select').value = current.purpose; return; }
  editing = true;
  $('purpose-select').disabled = true;
  $('purpose-note').textContent = '‘' + name + '’ 기준으로 표지와 핵심 쪽을 다시 만들고 있어요.';
  try {
    editor ||= await import('./editor.mjs?v=design3-20261218');
    // 설계사가 고른 보험사는 그대로 둔다. AI를 다시 부르지 않고, 이미 받은 '전체 담보 분류'로 이 기기에서 다시 만든다.
    const insurer = designs.get(0)?.state?.insurer || undefined;
    const built = await buildSummary(doc,current.result,editor,{purpose:name, insurer, theme:designTheme});
    if (doc !== owner || ai !== current) return;
    if (!built.pages.length) { feedback('이 목적으로는 요약을 만들지 못했어요. 다른 목적을 골라 주세요.','error'); return; }
    adoptBuilt(built,current.built);
    current.built = built; current.purpose = built.purpose;
    autoView = true;
    const pick = built.purpose === current.result.purpose.name ? null : built.purpose;
    rememberPick(current.job.id,pick);
    // 결과에 저장: 다시 열 때와 Mac이 보내는 메일 이미지도 이 목적을 따른다(저장 칸이 없으면 이 기기에만 기억).
    void jobs?.setPurpose(current.job.id,pick);
    $('review').checked = false; feedback();
    drawLibrary(); showWorkspace();
  } catch { if (doc === owner) feedback('목적을 바꿔 다시 만들지 못했어요. 다시 시도해 주세요.','error'); }
  finally {
    editing = false;
    if (ai === current && doc === owner) renderPurpose();
    $('purpose-select').focus({preventScroll:true});
  }
};
function renderBrief() {
  if (!ai) return;
  const {result, built, job} = ai, coverInfo = result.cover || {}, premium = coverInfo.premium, check = result.check || {};
  const insurer = designs.get(0)?.state?.insurer || coverInfo.insurer || '';
  $('brief-sub').textContent = '설계서 ' + result.pages + '쪽에서 확인한 내용입니다.';
  $('brief-facts').replaceChildren();
  const steps = coverInfo.premium_steps || [];
  factList($('brief-facts'),{insurer, product:coverInfo.product || '',
    premium:steps.length >= 2 ? steps.map(s => s.label + ' ' + s.display).join(' → ') : premium ? [premium.label,premium.display].join(' ') : '',
    pay:[coverInfo.pay_cycle,coverInfo.pay_period].filter(Boolean).join(' · '), maturity:coverInfo.maturity || '', hint:coverInfo.insurer_hint});
  const extra = [...(coverInfo.premium_extra || []).map(x => x.label + ' ' + x.display), premium?.note, coverInfo.term_note,
    result.refund ? [result.refund.when,'해약환급금',result.refund.display].filter(Boolean).join(' ') + (result.refund.unit_note ? ' · ' + result.refund.unit_note : '') : ''].filter(Boolean);
  for (const text of extra) { const row = make('div',undefined,'fact wide'); row.append(make('dt','참고'),make('dd',text)); $('brief-facts').append(row); }
  // 고객이 알아둘 조건(면책·감액·자기부담·갱신 등): 근거 원문이 확인된 것만
  for (const fact of result.facts || []) { const row = make('div',undefined,'fact wide'); row.append(make('dt','조건'),make('dd',fact.text + (fact.ref ? '' : ' (' + fact.page + '쪽)'))); $('brief-facts').append(row); }
  // 보험사: 원문에서 확인되지 않으면 설계사가 고른다(추측해서 넣지 않는다).
  $('insurer-pick').hidden = Boolean(insurer);
  if (!insurer && !$('insurer-select').options.length) {
    $('insurer-select').append(new Option('보험사 고르기',''),...INSURERS.map(name => new Option(name,name)),new Option('직접 입력','*'));
  }
  const hint = coverInfo.insurer_hint;
  $('insurer-hint').hidden = !hint || Boolean(insurer);
  if (hint && !insurer) {
    $('insurer-hint').textContent = hint.basis + '로 보면 ' + hint.name + '일 수 있어요. 맞는지 확인하고 골라 주세요.';
    if (!$('insurer-select').value) $('insurer-select').value = INSURERS.includes(hint.name) ? hint.name : '';
  }
  const planned = hasPurpose(result);
  // 핵심 담보: 목적 판단이 있으면 지금 적용한 목적의 핵심 담보(설계사가 목적을 바꾸면 함께 바뀐다)
  const core = planned ? keyItems(result,ai.purpose,8).map(c => ({name:c.short, display:c.display + (c.renewal ? ' · 갱신' : ''), why:c.name}))
    : result.key_items || [];
  $('brief-items-title').textContent = planned ? '핵심 담보 · ' + ai.purpose : '핵심 담보';
  $('brief-items').replaceChildren(...core.map(item => {
    const li = make('li'); li.append(make('span',item.name),make('b',item.display));
    if (item.why && item.why !== item.name) li.append(make('span','원문 이름: ' + item.why,'full-name'));
    return li;
  }));
  $('brief-items-box').hidden = !core.length;
  renderCats(planned ? result : null);
  renderMissing(planned ? result : null);
  renderPurpose();
  $('brief-cautions').replaceChildren(...(result.cautions || []).map(text => make('li',text)));
  $('brief-cautions-box').hidden = !result.cautions?.length;
  $('brief-issues').replaceChildren(...issuesOf(result,built).map(text => make('li',text)));
  const todoCount = (insurer ? 0 : 1) + $('brief-issues').children.length;
  $('todo-title').textContent = '확인 필요' + (todoCount ? ' ' + todoCount + '건' : '');
  // 담보별 만기·받는 횟수 표기(이름 옆 작은 표시): 그 담보의 줄에서 확인한 것만 쓴다. 확인하지 못한 것은 표시를 넣지 않을 뿐이라 '확인 필요'에는 올리지 않는다.
  const attrs = check.attrs || 0, attrsPass = check.attrs_pass || 0;
  $('brief-check').textContent = '숫자 ' + (check.total || 0) + '개 중 ' + (check.pass || 0) + '개를 그 쪽 원문에서 그대로 확인했어요.'
    + (check.total > check.pass ? ' 확인하지 못한 ' + (check.total - check.pass) + '개는 쓰지 않았어요.' : '')
    + (attrs ? ' 담보별 만기·받는 횟수 표기는 ' + attrs + '개 중 ' + attrsPass + '개를 확인했' + (attrs > attrsPass ? '고, 나머지 ' + (attrs - attrsPass) + '개는 표시하지 않았어요.' : '어요.') : '');
  renderMacMail(job);
}
// 전체 담보 분류: AI가 원문에서 빠짐없이 옮겨 적고 처리기가 대조한 목록을 보종 기준의 칸별로. 칸을 누르면 그 칸의 담보가 펼쳐진다.
function renderCats(result) {
  $('brief-cats-box').hidden = !result;
  if (!result) return;
  const count = result.coverage_count || {}, shown = view(result), all = shown.coverages, services = shown.services;
  const kept = all.length + services.length;
  $('brief-count').textContent = (count.source && count.source !== kept ? '원문 담보 ' + count.source + '개 가운데 ' + kept + '개를 정리했어요.'
    : '담보 ' + all.length + '개' + (services.length ? '와 서비스 특약 ' + services.length + '개' : '') + '를 원문에서 옮겨 분류했어요.')
    + (count.sum === 'match' ? ' 담보 보험료를 모두 더한 값이 원문 합계(' + count.sum_display + ')와 같아요.' : '');
  const boxes = secList(result,ai.purpose).map(group => {
    const box = make('details',undefined,'cat'), head = make('summary'), name = make('span',undefined,'cat-name');
    box.open = true;   // 이사님 원칙: 담보·금액은 펼친 채로 보인다(누르면 접을 수 있음)
    name.append(make('b',group.label),make('span',group.list.length + '개'));
    if (group.core) name.append(make('i','핵심'));
    // 보험료가 이 칸에 얼마나 몰렸는지는 막대 길이로만 보여 준다(계산한 숫자는 적지 않는다).
    const bar = make('span',undefined,'cat-bar'), fill = make('span');
    fill.style.width = Math.round(group.share * 100) + '%'; bar.append(fill); bar.setAttribute('aria-hidden','true');
    head.append(name,bar);
    const rows = make('ul',undefined,'cat-rows');
    for (const c of group.list) {
      const li = make('li'), title = make('span',c.name + (c.renewal ? ' (갱신)' : ''));
      // 이름 옆 작은 표시: 보장이 끝나는 시점, 받는 횟수 조건, 두 번째 피보험자
      for (const tag of [c.end_note, c.pay_rule, ...(c.tags || []), c.other ? '다른 피보험자' + (c.who ? ' ' + c.who : '') : ''].filter(Boolean)) title.append(' ',make('em',tag));
      li.append(title,make('b',c.display),make('span',c.premium_display || ''),make('span',c.page + '쪽'));
      rows.append(li);
    }
    box.append(head,rows);
    return box;
  });
  if (services.length) {
    // 금액 없는 서비스 특약: 담보 개수에는 따로 센다(빠진 담보로 치지 않는다).
    const box = make('details',undefined,'cat'), head = make('summary'), name = make('span',undefined,'cat-name'), rows = make('ul',undefined,'cat-rows');
    box.open = true;
    name.append(make('b','서비스 특약'),make('span',services.length + '개'));
    head.append(name,make('span'));
    for (const s of services) { const li = make('li'); li.append(make('span',s.name),make('b','금액 없음'),make('span',''),make('span',s.page + '쪽')); rows.append(li); }
    box.append(head,rows); boxes.push(box);
  }
  $('brief-cats').replaceChildren(...boxes);
}
// 설계사 화면 전용: 이 설계에 없는 대표 보장(보종별 점검 목록에서 원문 담보 목록에 없는 것). 고객용 이미지·ZIP·메일에는 넣지 않는다.
function renderMissing(result) {
  const missing = result?.missing_common;
  if (!missing) return;
  const items = missing.items || [], notes = missing.notes || [];
  $('missing-title').textContent = !items.length && notes.length ? '설계사 점검' : '이 설계에 없는 대표 보장';
  $('missing-count').textContent = items.length ? items.length + '개' : notes.length ? notes.length + '가지' : '없음';
  $('missing-note').textContent = items.length ? '‘' + missing.kind + '’ 설계에서 흔히 함께 넣는 보장 ' + missing.checked + '가지 가운데, 이 설계서의 담보 목록에서 찾지 못한 것이에요. 필요한 보장인지 고객과 상의해 보세요.'
    : notes.length ? '' : '‘' + missing.kind + '’ 설계에서 흔히 함께 넣는 보장 ' + missing.checked + '가지가 모두 들어 있어요.';
  $('missing-note').hidden = !$('missing-note').textContent;
  $('missing-list').replaceChildren(...items.map(item => {
    const li = make('li'), name = make('b',item.name);
    if (item.hint) name.append(make('em',item.hint));
    li.append(name,make('span',item.basis || ''));
    return li;
  }));
  $('missing-notes').replaceChildren(...notes.map(text => make('li',text)));
}
const MAIL_TEXT = {rendering:'가입 메일로 보낼 이미지를 Mac이 만들고 있어요.', sending:'가입 메일로 보내는 중이에요.',
  sent:'가입 메일로 이미지를 보냈어요. 도착까지 몇 분 걸릴 수 있어요.', sent_text:'가입 메일로 요약 글을 보냈어요(이미지는 이 화면에서 받아 주세요).',
  // 용량 때문에 이미지를 다 붙이지 못한 메일(몇 장을 붙였는지는 메일 본문에 적혀 있다)
  sent_partial:'가입 메일로 보냈지만, 용량 때문에 이미지 일부만 붙였어요. 빠진 이미지는 이 화면에서 받아 주세요.',
  skip_unverified:'가입 메일 인증이 끝나지 않아 메일은 보내지 않았어요.', skip_member:'메일은 보내지 않았어요.'};
function renderMacMail(job) {
  const status = job.mail_status, text = !job.mail_me ? '' : !status ? 'Mac이 가입 메일로 보낼 준비를 하고 있어요.'
    : MAIL_TEXT[status] || '메일을 보내지 못했어요. 아래 ‘내 메일로 받기’를 이용해 주세요.';
  $('mac-mail').hidden = !text; $('mac-mail').textContent = text;
  $('mac-mail').dataset.state = !status || ['rendering','sending'].includes(status) ? 'progress' : status === 'sent' ? 'sent'
    : ['sent_partial','sent_text','skip_unverified','skip_member'].includes(status) ? 'wait' : 'error';
  if (!job.mail_me || (status && !['rendering','sending'].includes(status))) return;
  // 메일 발송이 끝날 때까지만 잠깐 더 확인한다.
  const watch = ++mailWatch, owner = ai;
  (async () => {
    for (let i = 0; i < 40 && watch === mailWatch && ai === owner && jobs; i++) {
      await new Promise(resolve => setTimeout(resolve,3000));
      if (watch !== mailWatch || ai !== owner || !jobs) return;
      let fresh;
      try { fresh = await jobs.read(job.id); } catch { continue; }
      if (!fresh || watch !== mailWatch) return;
      if (fresh.mail_status && !['rendering','sending'].includes(fresh.mail_status)) { owner.job = fresh; return renderMacMail(fresh); }
    }
    if (watch === mailWatch && ai === owner && jobs) {
      $('mac-mail').textContent = '메일 진행 확인 시간이 지났어요. 발송은 계속될 수 있어요. 최근 요약에서 다시 열거나, 다시 보내기 전에 메일함을 확인해 주세요.';
      $('mac-mail').dataset.state = 'wait';
    }
  })();
}
$('insurer-select').onchange = () => {
  const custom = $('insurer-select').value === '*';
  $('insurer-text').hidden = !custom;
  if (custom) $('insurer-text').focus();
};
$('insurer-apply').onclick = async () => {
  if (brochure?.showing) return;
  const name = ($('insurer-select').value === '*' ? $('insurer-text').value : $('insurer-select').value).trim();
  const design = designs.get(0), owner = doc;
  if (!name) return $('insurer-select').focus();
  if (!design || !doc || editing || syncing) return;
  editing = true;
  try {
    editor ||= await import('./editor.mjs?v=design3-20261218');
    const next = await editor.redrawCover({...design.state, insurer:name});
    if (doc !== owner) return;
    if (!next) return feedback('보험사 이름이 길어 표지에 넣지 못했어요. 표지 수정에서 줄여 주세요.','error');
    setDesign(0,next); $('review').checked = false; feedback();
    // 전체 보장 목록 장의 머리에도 보험사가 들어간다
    for (const sheet of lists) {
      const old = designs.get(sheet.number), again = old?.state ? await editor.redrawList({...old.state, insurer:name}) : null;
      if (doc !== owner) return;
      if (again) setDesign(sheet.number,again);
    }
    drawLibrary();
    $('cards').querySelector('[data-page="0"] [data-action="edit"]')?.focus({preventScroll:true});
  } catch { if (doc === owner) feedback('표지를 다시 그리지 못했어요. 표지 수정에서 입력해 주세요.','error'); }
  finally { editing = false; }
};

// ───────────────────────── 기존 자동(규칙) 방식 ─────────────────────────
const AUTO_PAGES = 3;
async function autoSummary(signal) {
  // Cover + up to three key pages, drawn with the same rules as the manual editor.
  const owner = doc;
  if (!doc.text.trim()) { autoNote = '글자를 읽을 수 없는 PDF라 자동 요약을 만들지 못했어요. 전달할 쪽을 직접 골라 주세요.'; return false; }
  // One page per topic, most useful topic first: coverage list, benefit details, refunds, contract terms.
  const weight = {'가입담보 요약':40,'보장내용':30,'환급금':20,'가입조건':10};
  const ranked = doc.pages.filter(p=>!p.excluded && p.score>0 && (p.recommended || weight[p.category]))
    .sort((a,b)=>(weight[b.category]||0)-(weight[a.category]||0) || b.score-a.score || a.number-b.number);
  const topics = new Set();
  const first = ranked.filter(p=>!topics.has(p.category) && topics.add(p.category));
  const picks = [...new Set([...first,...ranked])].slice(0,AUTO_PAGES).sort((a,b)=>a.number-b.number);
  if (!picks.length) { autoNote = '핵심 쪽을 찾지 못해 자동 요약을 만들지 못했어요. 전달할 쪽을 직접 골라 주세요.'; return false; }
  try {
    editor ||= await import('./editor.mjs?v=design3-20261218');
    const made = [], used = new Set();
    for (const p of picks) {
      signal.throwIfAborted();
      const result = await editor.autoPage(p,{payment:doc.coverFields?.payment,used,theme:designTheme});
      if (doc !== owner) return false;
      if (result) { setDesign(p.number,result); made.push(p); }
    }
    const coverResult = made.length ? await editor.autoCover(doc.coverFields,made,{theme:designTheme}) : null;
    signal.throwIfAborted();
    if (doc !== owner) return false;
    if (coverResult) {
      setDesign(0,coverResult);
      cover = {number:0,title:'요약 표지',reason:'자동으로 만든 요약 표지'};
    }
    if (!made.length) { autoNote = '요약 이미지를 만들지 못했어요. 전달할 쪽을 직접 골라 주세요.'; return false; }
    choices.clear();
    if (coverResult) choices.add(0);
    for (const p of made) { choices.add(p.number); p.reason = '자동 요약 · ' + p.reason; }
    autoView = true;
    return true;
  } catch (error) {
    if (signal.aborted) throw error;
    autoNote = '자동 요약을 만들지 못했어요. 전달할 쪽을 직접 골라 주세요.';
    return false;
  }
}
function makeCard(p) {
  const design = designs.get(p.number);
  const el = make('article',undefined,'plan-card'); el.dataset.page = p.number;
  const check = make('label',undefined,'card-check');
  const input = make('input'); input.type = 'checkbox';
  input.setAttribute('aria-label',sheetName(p) + ' 선택');
  input.disabled = p.excluded; check.append(input); el.append(check);
  const sheet = button('','view'); sheet.className = 'sheet'; sheet.setAttribute('aria-label',sheetName(p) + ' 크게 보기');
  const img = make('img'); img.alt = ''; img.loading = autoView || p.number <= 4 ? 'eager' : 'lazy'; img.src = design?.thumbUrl || p.thumbUrl;
  sheet.append(img); el.append(sheet);
  const info = make('div',undefined,'card-info'), tags = make('div',undefined,'tags');
  tags.append(make('span', p.number > 0 ? p.number + '쪽' : p.number ? '목록' : '표지','page-no'),make('span',p.excluded ? '제외됨' : design ? '꾸민 요약' : '원문',design ? 'styled':''));
  if (ai && autoView && p.number > 0 && design?.auto) tags.append(make('span',p.byPurpose ? '목적 기준' : '핵심 쪽','rec'));
  else if (p.recommended) tags.append(make('span','추천','rec'));
  if (!batch) info.append(tags);
  info.append(make('strong',design?.title || p.title),make('p',p.reason)); el.append(info);
  if (design && compareOn()) compareCard(el,p,design,sheet,img);
  const actions = make('div',undefined,'card-actions');
  if (p.excluded) actions.append(button('이 쪽 되살리기','restore'));
  else if (p.number < 0) { /* 전체 보장 목록 장: 담보 목록에서 그대로 그린 장이라 손으로 고치지 않는다(빼려면 선택을 푼다) */ }
  else {
    actions.append(button(p.number ? (design ? '표시 수정' : '표시·메모 추가') : '표지 수정','edit'));
    if (design) {const clear = button(p.number ? '원문으로' : '표지 삭제','clear'); clear.classList.add('restore-original'); actions.append(clear);}
  }
  el.append(actions);
  return el;
}
// 나란히 보기(PC): 왼쪽에 형광펜 없는 원문 쪽, 오른쪽에 요약 이미지. 표지는 숫자를 가져온 원문 쪽들을 넘겨 본다.
function coverSources() {
  const fromAi = ai?.built?.sources?.filter(n => doc.pages[n - 1]) || [];
  return fromAi.length ? fromAi : selected().filter(p => p.number).map(p => p.number);
}
function listSourcePages() {
  const fromAi = ai?.built?.listSources?.filter(n => doc.pages[n - 1]) || [];
  return fromAi.length ? fromAi : coverSources();
}
const sourcesOf = n => n > 0 ? [n] : n ? listSourcePages() : coverSources();
function compareCard(el, p, design, sheet, img) {
  const sources = sourcesOf(p.number);
  if (!sources.length) return;
  el.classList.add('compare');
  img.src = design.url; img.loading = 'lazy';     // 비교하려면 큰 이미지가 필요하다
  const panes = make('div',undefined,'compare-panes'), left = make('figure',undefined,'pane'), right = make('figure',undefined,'pane');
  const caption = make('figcaption'), label = make('span'), source = button('','source'), original = make('img');
  source.className = 'source-sheet'; original.alt = ''; original.loading = 'lazy';
  let at = 0;
  const show = () => {
    const n = sources[at];
    original.src = doc.pages[n - 1].url; source.dataset.source = n;
    label.textContent = '원문 ' + n + '쪽' + (p.number > 0 ? ' · 표시 없는 원본' : p.number ? ' · 목록의 담보가 적힌 쪽' : ' · 표지의 숫자를 가져온 쪽');
    source.setAttribute('aria-label','원문 ' + n + '쪽 크게 보기');
  };
  caption.append(label);
  if (sources.length > 1) {
    const pager = make('span',undefined,'pane-pager'), position = make('span');
    const step = (text, by, name) => { const b = make('button',text); b.type = 'button'; b.setAttribute('aria-label',name);
      b.onclick = () => { at = (at + by + sources.length) % sources.length; position.textContent = (at + 1) + ' / ' + sources.length; show(); }; return b; };
    position.textContent = '1 / ' + sources.length; position.setAttribute('role','status');
    pager.append(step('‹',-1,'앞의 원문 쪽'),position,step('›',1,'다음 원문 쪽'));
    caption.append(pager);
  }
  show();
  source.append(original); left.append(caption,source);
  right.append(make('figcaption','요약 이미지'),sheet);
  panes.append(left,right); el.append(panes);
}
function drawLibrary() {
  $('cards').classList.toggle('compare',compareOn());
  $('view-compare').setAttribute('aria-pressed',String(compareOn()));
  $('view-grid').setAttribute('aria-pressed',String(!compareOn()));
  $('cards').replaceChildren(...(autoView ? selected() : pages()).map(makeCard));
  $('cards').dataset.count = autoView ? $('cards').children.length : '';
  const excluded = doc.pages.filter(p=>p.excluded).length;
  const rec = doc.pages.filter(p=>p.recommended).length;
  $('recommended').textContent = '추천 ' + rec + '장만 선택'; $('recommended').disabled = !rec;
  $('library').classList.toggle('auto-view',autoView);
  $('library-title').textContent = autoView ? '완성된 요약 ' + selected().length + '장' : '쪽별 이미지';
  const keyCount = selected().filter(p => p.number > 0).length, listCount = selected().filter(p => p.number < 0).length;
  $('fix-all').textContent = autoView ? '모든 쪽 보며 고치기' : '완성본만 보기';
  $('fix-all').hidden = !autoView && !designs.size;
  $('summary').textContent = autoView
    ? '원문 ' + doc.pages.length + '쪽에서 표지' + (listCount ? '·전체 보장 목록' : '') + '과 핵심 ' + keyCount + '쪽을 만들고 형광펜과 메모를 넣었어요.'
    : '원문 ' + doc.pages.length + '쪽 · 추천 ' + rec + '장 · 제외 ' + excluded + '쪽';
  if (!autoView && autoNote) $('summary').append(' · ' + autoNote);
  else if (!doc.text.trim()) $('summary').append(' · 글자층이 없어 전달할 쪽을 직접 선택해 주세요.');
  $('cover').textContent = cover ? '요약 표지 수정' : '요약 표지 만들기';
  renderBrief();
  syncPanels();
  updateSelection();
}
function updateSelection() {
  const chosen = brochure?.showing ? brochure.selection : selected();
  const working = Boolean(saving) || syncing > 0;
  $('review-box').hidden = !chosen.some(isDecorated);
  $('review-hint').hidden = $('review-box').hidden || $('review').checked;
  $('count').textContent = chosen.length + '장 선택';
  $('preview').textContent = '선택한 ' + chosen.length + '장 보기';
  $('preview').disabled = !chosen.length || working;
  $('zip').disabled = working || !chosen.length || (!$('review-box').hidden && !$('review').checked);
  $('zip').textContent = brochure?.showing ? '핵심요약 한 장 저장' : saving ? 'ZIP 만드는 중…' : '선택한 이미지 다운로드';
  $('review').disabled = working;
  $('library').inert = Boolean(saving) || changingTheme; $('file-actions').inert = Boolean(saving) || changingTheme; $('todo').inert = Boolean(saving) || changingTheme;
  $('purpose-bar').inert = changingTheme;
  $('batch').inert = Boolean(saving) || changingTheme;
  renderThemeSelection();
  $('review-hint').textContent = batch ? '원문과 숫자를 확인한 뒤 체크하면 이미지를 내려받을 수 있어요.'
    : '원문과 숫자를 확인한 뒤 체크하면 내려받기와 메일 받기를 누를 수 있어요.';
  if (batch) $('mail-actions').hidden = $('mail-reason').hidden = true;
  else mail.update();
  const available = pages().filter(p=>!p.excluded);
  $('all').setAttribute('aria-pressed',String(chosen.length > 0 && chosen.length === available.length));
  $('recommended').setAttribute('aria-pressed',String(chosen.length > 0 && available.every(p=>Boolean(p.recommended) === choices.has(p.number))));
  $('none').setAttribute('aria-pressed',String(!chosen.length));
  for (const card of $('cards').children) {
    const checked = choices.has(Number(card.dataset.page));
    card.classList.toggle('checked',checked); card.querySelector('input').checked = checked;
  }
  renderFlow();
}
function selectionChanged() {
  $('review').checked = false; feedback(); updateSelection();
  queueNoteSync();
}
// ── 표지의 '전체 목록 N장' 안내를 내보낼 장에 맞추기(3차 수정) ──
// 표지에는 '외 N개 · 전체 목록 2장'처럼 전체 보장 목록 장을 가리키는 말이 있다. 설계사가 목록 장을 빼고 내보내면(선택 해제 → ZIP·메일) 그 말이 없는 장을 가리키게 되므로,
// 고른 장이 바뀔 때마다 표지를 그 구성에 맞게 다시 그린다: 목록 장이 없으면 '외 N개'만, 일부만 있으면 그 장 번호로. 표지에 담긴 내용(금액·조건)은 그대로다.
// 설계사가 표지 수정에서 '목록 안내'를 직접 다른 말로 적은 표지는 건드리지 않는다.
const AUTO_NOTE = /^(?:전체 목록 [\d·]+장)?$/;
async function syncCoverNote() {
  const design = designs.get(0), state = design?.state;
  if (!doc || !state || state.layout !== 'purpose' || !choices.has(0) || !lists.length) return false;
  const now = state.listNote || '', want = listNoteOf(lists.filter(sheet => choices.has(sheet.number)).length);
  if (now === want || !AUTO_NOTE.test(now)) return false;
  editor ||= await import('./editor.mjs?v=design3-20261218');
  const next = await editor.redrawCover({...state, listNote:want});
  if (!next || designs.get(0) !== design) return false;
  setDesign(0,{...next, auto:design.auto});
  return true;
}
function refreshCoverCard() {
  const old = $('cards').querySelector('[data-page="0"]');
  if (!old || !cover) return;
  const focused = old.contains(document.activeElement) ? document.activeElement.dataset.action || (document.activeElement.matches('input') ? 'check' : '') : '';
  const fresh = makeCard(cover);
  old.replaceWith(fresh);
  updateSelection();
  if (focused) (focused === 'check' ? fresh.querySelector('input') : fresh.querySelector('[data-action="' + focused + '"]'))?.focus({preventScroll:true});
}
function queueNoteSync() {
  const owner = doc;
  if (!owner || !lists.length || !designs.get(0)?.state) return noteSync;
  syncing++; updateSelection();
  noteSync = noteSync.then(async () => {
    try { if (doc === owner && await syncCoverNote() && doc === owner) refreshCoverCard(); }
    catch { /* 다시 그리지 못하면 표지는 그대로 둔다 */ }
    finally { syncing--; if (doc === owner) updateSelection(); }
  });
  return noteSync;
}
$('cards').onchange = e => {
  if (!e.target.matches('input[type=checkbox]')) return;
  const n = Number(e.target.closest('article').dataset.page);
  if (e.target.checked) choices.add(n); else choices.delete(n);
  selectionChanged();
};
for (const id of ['all','recommended','none']) $(id).onclick = () => {
  choices.clear();
  for (const p of pages()) if (!p.excluded && (id === 'all' || (id === 'recommended' && p.recommended))) choices.add(p.number);
  selectionChanged();
};
$('review').onchange = updateSelection;

async function edit(p) {
  if (brochure?.showing) return;
  if (editing || syncing || !doc || !active) return;
  editing = true;
  const owner = doc;
  try {
    editor ||= await import('./editor.mjs?v=design3-20261218');
    if (!owner || doc !== owner || !active) return;
    let result;
    if (p?.number < 0) return;      // 전체 보장 목록 장은 손으로 고치지 않는다
    if (p?.number) {
      result = await editor.editPage(p,doc.text,designs.get(p.number)?.state,{theme:designTheme});
    } else {
      const contents = doc.pages.map(page=>({
        number:page.number, title:designs.get(page.number)?.title || page.title,
        selected:choices.has(page.number), recommended:page.recommended
      }));
      result = await editor.editCover(doc.coverFields,contents,doc.text,designs.get(0)?.state,{insurers:INSURERS, verified:verifiedText(ai?.result), theme:designTheme});
    }
    if (!result || doc !== owner || !active) return;
    const n = p?.number || 0, before = n ? null : designs.get(0)?.state;
    setDesign(n,result);
    if (!n) cover = {number:0,title:'요약 표지',reason:'선택한 핵심 내용과 꼭 볼 쪽'};
    choices.add(n); $('review').checked = false;
    // 표지에서 담보 금액(이나 보험사·상품 이름)을 고쳤으면 전체 보장 목록 장도 같은 값으로 다시 그린다(목록 장은 손으로 고치지 않는다)
    const synced = n ? [] : await syncListsToCover(before,result.state).catch(() => []);
    if (doc !== owner || !active) return;
    drawLibrary(); showWorkspace();
    feedback(synced.length ? '표지에서 고친 금액을 전체 보장 목록에도 같은 값으로 고쳤어요(' + synced.join(', ') + '). 핵심 쪽의 메모는 ‘표시 수정’에서 확인해 주세요.' : '');
    if (!n) await queueNoteSync();
    $('cards').querySelector('[data-page="'+n+'"] [data-action="edit"]')?.focus({preventScroll:true});
  } catch { if (doc === owner && active) feedback('이미지를 꾸미지 못했어요. 이 쪽에서 다시 시도해 주세요.','error'); }
  finally { editing = false; }
}
// 처리기가 설계서 원문과 대조해 준 값들을 한 글로(표지 수정의 숫자 확인이 근거로 쓴다). 쪽 번호·좌표 같은 값은 넣지 않는다.
function verifiedText(result) {
  if (!result) return '';
  const c = result.cover || {}, out = [c.product, c.pay_period, c.maturity, c.premium?.label, c.premium?.display];
  for (const x of [...(c.premium_extra || []), ...(c.premium_steps || [])]) out.push(x.label, x.display, x.why);
  for (const x of result.coverages || []) out.push(x.name, x.short, x.display, x.premium_display, x.term, x.end_note, x.pay_rule, x.who, ...(x.tags || []));
  for (const x of result.groups || []) out.push(x.name);
  for (const x of result.facts || []) out.push(x.text);
  for (const t of result.refund_points?.tables || []) { out.push(t.basis); for (const point of t.points || []) out.push(point.when, point.when_label, point.rate_display, point.amount_display); }
  for (const x of result.key_items || []) out.push(x.name, x.display);
  if (result.refund) out.push(result.refund.when, result.refund.display);
  return out.filter(Boolean).join('\n');
}
// 표지 편집 전후를 견줘 전체 보장 목록 장을 다시 그린다: 같은 담보의 금액이 달라졌거나, 머리에 적는 보험사·상품 이름이 달라졌을 때. 바뀐 담보 이름들을 돌려준다.
async function syncListsToCover(before, after) {
  const first = lists.length ? designs.get(lists[0].number)?.state : null;
  if (!first?.model || !before || !after) return [];
  const model = JSON.parse(JSON.stringify(first.model));
  const changed = after.layout === 'purpose' && before.layout === 'purpose' ? syncListAmounts(model,before,after) : [];
  // 머리의 보험사·상품 이름은 표지 수정에서 실제로 바꿨을 때만 따라간다(자동 표지는 긴 상품 이름을 줄여 적기도 하므로, 손대지 않은 이름은 목록의 것을 그대로 둔다)
  const insurer = before.insurer !== after.insurer ? after.insurer || '' : first.insurer || '';
  const product = before.product !== after.product && after.product ? after.product : first.product || '';
  if (!changed.length && insurer === (first.insurer || '') && product === (first.product || '')) return [];
  const sheets = await editor.autoList(model,{insurer, product, theme:designTheme});
  if (!sheets.length) return [];          // 다시 그리지 못하면 목록 장은 그대로 둔다
  const all = lists.every(sheet => choices.has(sheet.number)), kept = new Set(lists.filter(sheet => choices.has(sheet.number)).map(sheet => sheet.number));
  for (const sheet of lists) { const old = designs.get(sheet.number); if (old) { releaseDesign(old); designs.delete(sheet.number); } choices.delete(sheet.number); }
  lists = sheets.map((sheet,i) => ({number:-(i + 1), title:sheet.title, reason:lists[i]?.reason || lists[0].reason}));
  sheets.forEach((sheet,i) => { setDesign(-(i + 1),sheet); if (all || kept.has(-(i + 1))) choices.add(-(i + 1)); });
  return changed;
}
$('cover').onclick = () => edit(cover);
$('fix-all').onclick = () => {
  if (!doc || saving) return;
  autoView = !autoView; drawLibrary(); showWorkspace();
  $('library-title').focus({preventScroll:true});
};
$('cards').onclick = e => {
  const action = e.target.closest('[data-action]')?.dataset.action || (e.target.closest('.card-info') && 'view');
  if (!action || !active || saving || syncing) return;
  const n = Number(e.target.closest('article').dataset.page);
  const p = pages().find(item=>item.number === n);
  if (action === 'source') {
    // 원문 쪽 크게 보기(형광펜 없는 원본). 표지는 숫자를 가져온 쪽들을 넘겨 볼 수 있다.
    const list = sourcesOf(n).map(number => doc.pages[number - 1]).filter(Boolean);
    return openView(list,doc.pages[Number(e.target.closest('[data-source]')?.dataset.source) - 1],{raw:true});
  }
  if (action === 'view') return openView(autoView ? selected() : pages(),p);
  if (action === 'edit') return edit(p);
  if (action === 'restore') {
    p.excluded = false; p.reason = '설계사가 되살린 원문'; choices.add(n);
  }
  if (action === 'clear') {
    if (!n && !confirm('표지를 지울까요?\n이 표지에 고친 내용은 되돌릴 수 없습니다.')) return;
    releaseDesign(designs.get(n)); designs.delete(n);
    if (!n) {cover = null; choices.delete(0);}
  }
  $('review').checked = false; drawLibrary(); showWorkspace();
  ($('cards').querySelector('[data-page="'+n+'"] [data-action="edit"]') || $('cover')).focus({preventScroll:true});
};

function setZoom(on) {
  const well = $('view-image').parentElement;
  well.classList.toggle('native-size',on);
  well.scrollTo(0,0);
  $('zoom').setAttribute('aria-pressed',String(on));
  $('zoom').textContent = on ? '화면 맞춤' : '원본 크기';
}
$('zoom').onclick = () => setZoom($('zoom').getAttribute('aria-pressed') !== 'true');
function viewPage() {
  // viewRaw: 나란히 보기에서 연 원문 쪽(꾸미기 전 원본 그대로)
  const p = viewList[viewIndex], out = viewRaw ? p : output(p), decorated = !viewRaw && isDecorated(p);
  const title = viewRaw ? (p.sourceLabel ? p.sourceLabel + ' · ' : '') + '원문 ' + p.number + '쪽' : (p.number > 0 ? p.number + '쪽 · ' : '') + out.title;
  $('view-title').textContent = title; $('view-image').alt = title; $('view-image').src = out.url;
  $('viewer').toggleAttribute('data-bro-single', Boolean(p.brochure) && viewList.length === 1);
  $('view-pos').textContent = (viewIndex+1) + ' / ' + viewList.length;
  $('prev').disabled = !viewIndex; $('next').disabled = viewIndex === viewList.length - 1;
  $('single-review-box').hidden = !decorated; $('single-review').checked = $('review').checked &&
    (p.brochure ? brochure?.selection.includes(p) : choices.has(p.number));
  $('one').disabled = decorated && !$('single-review').checked;
  setZoom(false);
}
function openView(list,page=list[0],{raw = false} = {}) {
  if (syncing || !list.length || $('viewer').open) return;
  viewRaw = raw;
  viewList = list; viewIndex = Math.max(0,list.indexOf(page)); viewPage(); $('viewer').showModal();
}
$('preview').onclick = () => openView(brochure?.showing ? brochure.selection : selected());
$('prev').onclick = () => { if (viewIndex) {viewIndex--; viewPage();} };
$('next').onclick = () => { if (viewIndex+1 < viewList.length) {viewIndex++; viewPage();} };
$('single-review').onchange = () => { $('one').disabled = !$('single-review').checked; };
$('view-close').onclick = () => $('viewer').close();
$('viewer').onclose = () => {viewList = []; viewRaw = false; $('view-image').removeAttribute('src');};
function download(blob,name) {
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
$('original').onclick = () => { if (active && original) download(original,original.name); };
$('one').onclick = async () => {
  const p = viewList[viewIndex];
  if (!active || syncing || !p || (!viewRaw && isDecorated(p) && !$('single-review').checked)) return;
  if (p.brochure && !brochure?.contains(p)) return;
  const shown = viewRaw ? p : output(p);
  const blob = shown.blob, name = jpgName({number:p.number,title:viewRaw ? '원문' : shown.title},viewIndex+1);
  const file = new File([blob],name,{type:'image/jpeg'});
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({files:[file]})) {
    try { await navigator.share({files:[file]}); return; }
    catch (error) { if (error.name === 'AbortError' || !active || p !== viewList[viewIndex]) return; }
  }
  download(blob,name);
};
$('zip').onclick = async () => {
  const bro = brochure?.showing ? brochure.selection : null;
  const checked = bro || selected();
  if (!active || saving || syncing || !checked.length || (checked.some(isDecorated) && !$('review').checked)) return;
  if (bro) {
    const [file] = imageFiles(bro);
    if (file) download(file.blob,file.name);
    return;
  }
  const controller = new AbortController();
  saving = controller; feedback(); updateSelection();
  try {
    await noteSync;                 // 표지의 목록 안내를 고른 장에 맞춘 뒤의 이미지를 담는다
    const chosen = selected();
    const files = imageFiles(chosen);
    if (!files.length) return;
    const blob = await storeZip(files,controller.signal);
    if (active && !controller.signal.aborted) download(blob,batch ? (batch.mode === 'combine' ? '조합견적.zip' : '견적비교.zip') : '설계안_선택이미지.zip');
  } catch (error) {
    if (active) feedback(error.message || '이미지를 저장하지 못했어요. 다시 눌러 주세요.','error');
  } finally {
    if (saving === controller) saving = null;
    if (doc || batch) updateSelection();
  }
};
window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
boot();
