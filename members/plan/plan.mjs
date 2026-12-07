import {storeZip, jpgName} from './zip.mjs?v=89b96392b1';
import {createPlanMail} from './mail.mjs?v=6b48b56bec';
import {estimateTime, recordTiming} from './timing.mjs?v=5a180e4035';

const $ = id => document.getElementById(id);
const startTitle = $('page-title').textContent;
const make = (tag, text, cls) => {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (cls) el.className = cls;
  return el;
};
let pdf, editor, doc, original, cover, conversion, saving;
let active = false, editing = false, viewList = [], viewIndex = 0, passwordReply;
// autoView: show only the automatic summary (cover + key pages) until the planner opens every page.
let autoView = false, autoNote = '';
const choices = new Set(), designs = new Map();
const pages = () => doc ? (cover ? [cover,...doc.pages] : doc.pages) : [];
const selected = () => pages().filter(p => choices.has(p.number));
const output = p => designs.get(p.number) || p;
const isDecorated = p => designs.has(p.number);
function imageFiles(list) {
  return list.map((p,i) => {
    const {title, blob} = output(p);
    return {name:jpgName({number:p.number,title},i+1), blob};
  });
}
const mail = createPlanMail({getSelection() {
  const chosen = selected();
  return {images:imageFiles(chosen), pdf:original, reviewed:!chosen.some(isDecorated) || $('review').checked};
}});
const button = (label, action) => {
  const b = make('button',label,'card-edit');
  b.type = 'button'; b.dataset.action = action;
  return b;
};

function feedback(text = '') {
  $('feedback').hidden = !text;
  $('feedback').textContent = text;
}
function releaseDesign(design) {
  URL.revokeObjectURL(design.url);
  URL.revokeObjectURL(design.thumbUrl);
}
function discardDocument() {
  saving?.abort(); saving = null;
  mail.reset();
  for (const design of designs.values()) releaseDesign(design);
  designs.clear(); choices.clear();
  pdf?.releasePdf(doc);
  doc = original = cover = null;
  autoView = false; autoNote = '';
  viewList = []; $('view-image').removeAttribute('src'); $('view-image').alt = '';
  for (const id of ['cards','file-name','page-count','summary','view-title','count']) $(id).replaceChildren();
  $('review').checked = $('single-review').checked = false;
  $('file').value = '';
}
function gate(message, href, label) {
  active = false; $('app').hidden = true; $('gate').hidden = false;
  $('file-actions').hidden = $('file-meta').hidden = true;
  $('guide-link').hidden = true;
  $('page-title').textContent = startTitle;
  $('page-intro').textContent = 'PDF를 올리면 요약 표지와 핵심 쪽 이미지를 자동으로 만들어 드려요.';
  $('gate').textContent = message + ' ';
  if (href) {
    const a = make('a',label); a.href = href;
    if (href.startsWith('/members/#')) a.onclick = () => window.PA_SIGNUP.rememberReturn();
    $('gate').append(a);
  }
}
function lock() {
  conversion?.abort(); conversion = null;
  mail.setSession(null,null);
  for (const dlg of document.querySelectorAll('dialog[open]')) dlg.close();
  discardDocument(); feedback();
  gate('로그인 정보가 바뀌어 이 설계서를 닫았어요.',location.pathname,'다시 열기');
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
    active = true; $('gate').hidden = true; $('app').hidden = false;
    $('guide-link').hidden = false;
  } catch {
    gate('회원 정보를 확인하지 못했어요.',location.pathname,'다시 시도');
  }
}
function askPassword(incorrect, controller) {
  if (controller.signal.aborted || !active) return null;
  $('pass-help').textContent = incorrect ? '암호가 맞지 않아요. 다시 입력해 주세요.' : '암호로 보호된 설계서입니다.';
  $('password').value = ''; $('pass-dialog').showModal(); $('password').focus();
  return new Promise(resolve => { passwordReply = resolve; });
}
function answerPassword(value) {
  const reply = passwordReply; passwordReply = null;
  $('password').value = '';
  if ($('pass-dialog').open) $('pass-dialog').close();
  reply?.(value);
}
$('pass-form').onsubmit = e => { e.preventDefault(); answerPassword($('password').value); };
$('pass-cancel').onclick = () => { conversion?.abort(); answerPassword(null); };
$('pass-dialog').addEventListener('close', () => {
  if (!$('pass-dialog').open && passwordReply) { conversion?.abort(); answerPassword(null); }
});

function showWorkspace() {
  $('converting').hidden = !conversion;
  $('drop').hidden = Boolean(doc || conversion);
  $('guide-link').hidden = $('drop').hidden || !active;
  $('privacy').hidden = Boolean(doc || conversion);
  $('library').hidden = !doc || Boolean(conversion);
  $('file-actions').hidden = $('file-meta').hidden = $('library').hidden || !active;
  $('save-bar').hidden = $('library').hidden;
  if (active) {
    $('page-title').textContent = $('library').hidden ? startTitle : autoView ? '요약 이미지 완성' : '전달할 이미지 선택';
    $('page-intro').textContent = $('library').hidden
      ? 'PDF를 올리면 요약 표지와 핵심 쪽 이미지를 자동으로 만들어 드려요.'
      : autoView ? '자동으로 만든 요약입니다. 숫자를 원문과 한 번 확인한 뒤 내려받으세요.'
      : '전달할 쪽을 체크하세요. 설명이 필요한 곳에는 표시와 메모를 더할 수 있어요.';
  }
}
$('auto-mail').onchange = () => {
  $('auto-details').hidden = !$('auto-mail').checked;
  if (!$('auto-mail').checked) $('auto-pdf').checked = false;
};
function clearConversionOptions() {
  $('start-conversion').onclick = null;
  $('start-conversion').hidden = $('conversion-options').hidden = $('auto-details').hidden = true;
  $('auto-mail').checked = $('auto-pdf').checked = false;
  $('conversion-meta').textContent = $('auto-recipient').textContent = $('estimate').textContent = '';
}
function prepareConversion(file, total) {
  const {maskedEmail, reason} = mail.eligibility();
  $('progress-text').textContent = '이미지 변환 준비';
  $('progress').hidden = true;
  const size = file.size < 104858 ? Math.ceil(file.size / 1024) + ' KB' : (file.size / 1048576).toFixed(1) + ' MB';
  $('conversion-meta').textContent = file.name + ' · ' + total + '쪽 · ' + size;
  $('estimate').textContent = estimateTime(total,file.size);
  $('auto-mail-label').hidden = Boolean(reason);
  $('auto-reason').hidden = !reason;
  $('auto-reason').textContent = reason;
  $('auto-recipient').textContent = reason ? '' : '끝나면 가입하신 메일(' + maskedEmail + ')로도 받기';
  $('conversion-options').hidden = $('start-conversion').hidden = false;
  $('start-conversion').focus();
  return new Promise(resolve => {
    $('start-conversion').onclick = () => {
      const auto = !reason && $('auto-mail').checked;
      resolve({auto, includePdf:auto && $('auto-pdf').checked});
      clearConversionOptions();
      $('progress').hidden = false;
      $('cancel').focus({preventScroll:true});
    };
  });
}
async function loadFile(file) {
  if (!active || !file || conversion || saving || mail.busy) return;
  if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') return feedback('PDF 파일을 선택해 주세요.');
  const controller = new AbortController();
  conversion = controller; feedback(); showWorkspace();
  clearConversionOptions(); $('progress').hidden = false;
  $('progress-text').textContent = 'PDF를 열고 있어요.'; $('progress').removeAttribute('value');
  let delivery, startedAt;
  try {
    pdf ||= await import('./pdf.mjs?v=738694066b');
    controller.signal.throwIfAborted();
    const result = await pdf.convertPdf(file, {
      signal:controller.signal,
      onPassword:incorrect => askPassword(incorrect,controller),
      onReady:async total => {
        controller.signal.throwIfAborted();
        delivery = await prepareConversion(file,total);
        startedAt = performance.now();
      },
      onProgress:(done,total) => {
        $('progress-text').textContent = '쪽별 이미지 변환 중 · ' + done + ' / ' + total + '쪽';
        $('progress').max = total; $('progress').value = done;
      }
    });
    if (controller.signal.aborted || !active) { pdf.releasePdf(result); return; }
    recordTiming(result.pages.length, performance.now() - startedAt);
    discardDocument(); doc = result; original = file;
    doc.pages.filter(p=>p.recommended).forEach(p=>choices.add(p.number));
    $('file-name').textContent = file.name;
    $('page-count').textContent = doc.pages.length + '쪽';
    $('progress').removeAttribute('value');
    $('progress-text').textContent = '요약 표지와 핵심 쪽을 만들고 있어요.';
    const made = await autoSummary(controller.signal);
    if (controller.signal.aborted || !active || doc !== result) return;
    drawLibrary();
    if (delivery.auto) {
      const send = made ? selected() : doc.pages.filter(p=>p.recommended && !p.excluded);
      void mail.autoSend({images:imageFiles(send), pdf:delivery.includePdf ? file : null});
    }
  } catch (error) {
    if (active) feedback(controller.signal.aborted ? '변환을 취소했어요.' : 'PDF를 열지 못했어요. 파일과 암호를 확인해 주세요.');
  } finally {
    if (conversion === controller) conversion = null;
    clearConversionOptions();
    if ($('pass-dialog').open) answerPassword(null);
    showWorkspace();
    if (doc && active) $('library-title').focus({preventScroll:true});
  }
}
$('pick').onclick = $('replace').onclick = () => {
  if (mail.busy) return feedback('메일 전송이 끝나면 다른 파일을 열 수 있어요.');
  $('file').value = ''; $('file').click();
};
$('file').onchange = () => loadFile($('file').files[0]);
$('cancel').onclick = () => conversion?.abort();
// In protected drag mode only the type is visible. On drop Safari can supply
// a file even when the types list is empty.
for (const event of ['dragover','drop']) document.addEventListener(event, e => {
  const transfer = e.dataTransfer;
  if (!transfer || (!transfer.files?.length && !Array.from(transfer.types || []).includes('Files'))) return;
  e.preventDefault();
  if (event === 'dragover') {
    if (!doc && active) $('drop').classList.add('drag');
  } else {
    $('drop').classList.remove('drag');
    if (!document.querySelector('dialog[open]') && !doc) loadFile(transfer.files[0]);
  }
});
$('drop').ondragleave = () => $('drop').classList.remove('drag');

$('layout-toggle').onclick = () => {
  const single = $('cards').classList.toggle('one-column');
  $('layout-toggle').textContent = single ? '두 열로 보기' : '한 열로 보기';
};
new ResizeObserver(() => {
  const height = $('save-bar').getBoundingClientRect().height;
  document.body.style.setProperty('--save-bar-height',height + 'px');
}).observe($('save-bar'));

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
    editor ||= await import('./editor.mjs?v=e33535a732');
    const made = [], used = new Set();
    for (const p of picks) {
      signal.throwIfAborted();
      const result = await editor.autoPage(p,{payment:doc.coverFields?.payment,used});
      if (doc !== owner) return false;
      if (result) { designs.set(p.number,{...result,url:URL.createObjectURL(result.blob),thumbUrl:URL.createObjectURL(result.thumbBlob)}); made.push(p); }
    }
    const coverResult = made.length ? await editor.autoCover(doc.coverFields,made) : null;
    signal.throwIfAborted();
    if (doc !== owner) return false;
    if (coverResult) {
      designs.set(0,{...coverResult,url:URL.createObjectURL(coverResult.blob),thumbUrl:URL.createObjectURL(coverResult.thumbBlob)});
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
  input.setAttribute('aria-label',(p.number ? p.number + '쪽' : '요약 표지') + ' 선택');
  input.disabled = p.excluded; check.append(input); el.append(check);
  const sheet = button('','view'); sheet.className = 'sheet'; sheet.setAttribute('aria-label',(p.number ? p.number + '쪽' : '요약 표지') + ' 크게 보기');
  const img = make('img'); img.alt = ''; img.loading = p.number <= 4 ? 'eager' : 'lazy'; img.src = design?.thumbUrl || p.thumbUrl;
  sheet.append(img); el.append(sheet);
  const info = make('div',undefined,'card-info'), tags = make('div',undefined,'tags');
  tags.append(make('span', p.number ? p.number + '쪽' : '표지','page-no'),make('span',p.excluded ? '제외됨' : design ? '꾸민 요약' : '원문',design ? 'styled':''));
  if (p.recommended) tags.append(make('span','추천','rec'));
  info.append(tags,make('strong',design?.title || p.title),make('p',p.reason)); el.append(info);
  const actions = make('div',undefined,'card-actions');
  if (p.excluded) actions.append(button('이 쪽 되살리기','restore'));
  else {
    actions.append(button(p.number ? (design ? '표시 수정' : '표시·메모 추가') : '표지 수정','edit'));
    if (design) {const clear = button(p.number ? '원문으로' : '표지 삭제','clear'); clear.classList.add('restore-original'); actions.append(clear);}
  }
  el.append(actions);
  return el;
}
function drawLibrary() {
  $('cards').replaceChildren(...(autoView ? selected() : pages()).map(makeCard));
  const excluded = doc.pages.filter(p=>p.excluded).length;
  const rec = doc.pages.filter(p=>p.recommended).length;
  $('recommended').textContent = '추천 ' + rec + '장만 선택'; $('recommended').disabled = !rec;
  $('library').classList.toggle('auto-view',autoView);
  $('library-title').textContent = autoView ? '완성된 요약 ' + selected().length + '장' : '쪽별 이미지';
  $('fix-all').textContent = autoView ? '모든 쪽 보며 고치기' : '완성본만 보기';
  $('fix-all').hidden = !autoView && !designs.size;
  $('summary').textContent = autoView
    ? '원문 ' + doc.pages.length + '쪽에서 표지와 핵심 ' + selected().filter(p=>p.number).length + '쪽을 골라 형광펜과 메모를 넣었어요.'
    : '원문 ' + doc.pages.length + '쪽 · 추천 ' + rec + '장 · 제외 ' + excluded + '쪽';
  if (!autoView && autoNote) $('summary').append(' · ' + autoNote);
  else if (!doc.text.trim()) $('summary').append(' · 글자층이 없어 전달할 쪽을 직접 선택해 주세요.');
  $('cover').textContent = cover ? '요약 표지 수정' : '요약 표지 만들기';
  updateSelection();
}
function updateSelection() {
  const chosen = selected();
  const working = Boolean(saving);
  $('review-box').hidden = !chosen.some(isDecorated);
  $('count').textContent = chosen.length + '장 선택';
  $('preview').textContent = '선택한 ' + chosen.length + '장 보기';
  $('preview').disabled = !chosen.length || working;
  $('zip').disabled = working || !chosen.length || (!$('review-box').hidden && !$('review').checked);
  $('zip').textContent = working ? 'ZIP 만드는 중…' : '선택한 이미지 다운로드';
  $('review').disabled = working;
  $('library').inert = working; $('file-actions').inert = working;
  mail.update();
  const available = pages().filter(p=>!p.excluded);
  $('all').setAttribute('aria-pressed',String(chosen.length > 0 && chosen.length === available.length));
  $('recommended').setAttribute('aria-pressed',String(chosen.length > 0 && available.every(p=>Boolean(p.recommended) === choices.has(p.number))));
  $('none').setAttribute('aria-pressed',String(!chosen.length));
  for (const card of $('cards').children) {
    const checked = choices.has(Number(card.dataset.page));
    card.classList.toggle('checked',checked); card.querySelector('input').checked = checked;
  }
}
function selectionChanged() {
  $('review').checked = false; feedback(); updateSelection();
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
  if (editing || !doc || !active) return;
  editing = true;
  const owner = doc;
  try {
    editor ||= await import('./editor.mjs?v=e33535a732');
    if (!owner || doc !== owner || !active) return;
    let result;
    if (p?.number) {
      result = await editor.editPage(p,doc.text,designs.get(p.number)?.state);
    } else {
      const contents = doc.pages.map(page=>({
        number:page.number, title:designs.get(page.number)?.title || page.title,
        selected:choices.has(page.number), recommended:page.recommended
      }));
      result = await editor.editCover(doc.coverFields,contents,doc.text,designs.get(0)?.state);
    }
    if (!result || doc !== owner || !active) return;
    const n = p?.number || 0;
    const old = designs.get(n);
    const design = {...result,url:URL.createObjectURL(result.blob),thumbUrl:URL.createObjectURL(result.thumbBlob)};
    designs.set(n,design);
    if (old) releaseDesign(old);
    if (!n) cover = {number:0,title:'요약 표지',reason:'선택한 핵심 내용과 꼭 볼 쪽'};
    choices.add(n); $('review').checked = false; drawLibrary(); feedback();
    $('cards').querySelector('[data-page="'+n+'"] [data-action="edit"]')?.focus({preventScroll:true});
  } catch { if (doc === owner && active) feedback('이미지를 꾸미지 못했어요. 이 쪽에서 다시 시도해 주세요.'); }
  finally { editing = false; }
}
$('cover').onclick = () => edit(cover);
$('fix-all').onclick = () => {
  if (!doc || saving) return;
  autoView = !autoView; drawLibrary(); showWorkspace();
  $('library-title').focus({preventScroll:true});
};
$('cards').onclick = e => {
  const action = e.target.closest('[data-action]')?.dataset.action || (e.target.closest('.card-info') && 'view');
  if (!action || !active || saving) return;
  const n = Number(e.target.closest('article').dataset.page);
  const p = pages().find(item=>item.number === n);
  if (action === 'view') return openView(pages(),p);
  if (action === 'edit') return edit(p);
  if (action === 'restore') {
    p.excluded = false; p.reason = '설계사가 되살린 원문'; choices.add(n);
  }
  if (action === 'clear') {
    releaseDesign(designs.get(n)); designs.delete(n);
    if (!n) {cover = null; choices.delete(0);}
  }
  $('review').checked = false; drawLibrary();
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
  const p = viewList[viewIndex], out = output(p);
  const title = (p.number ? p.number + '쪽 · ' : '') + out.title;
  $('view-title').textContent = title; $('view-image').alt = title; $('view-image').src = out.url;
  $('view-pos').textContent = (viewIndex+1) + ' / ' + viewList.length;
  $('prev').disabled = !viewIndex; $('next').disabled = viewIndex === viewList.length - 1;
  $('single-review-box').hidden = !isDecorated(p); $('single-review').checked = $('review').checked && choices.has(p.number);
  $('one').disabled = isDecorated(p) && !$('single-review').checked;
  setZoom(false);
}
function openView(list,page=list[0]) {
  if (!list.length) return;
  viewList = list; viewIndex = list.indexOf(page); viewPage(); $('viewer').showModal();
}
$('preview').onclick = () => openView(selected());
$('prev').onclick = () => { if (viewIndex) {viewIndex--; viewPage();} };
$('next').onclick = () => { if (viewIndex+1 < viewList.length) {viewIndex++; viewPage();} };
$('single-review').onchange = () => { $('one').disabled = !$('single-review').checked; };
$('view-close').onclick = () => $('viewer').close();
$('viewer').onclose = () => {viewList = []; $('view-image').removeAttribute('src');};
function download(blob,name) {
  const url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url; a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
$('original').onclick = () => { if (active && original) download(original,original.name); };
$('one').onclick = async () => {
  const p = viewList[viewIndex];
  if (!active || !p || (isDecorated(p) && !$('single-review').checked)) return;
  const blob = output(p).blob, name = jpgName({number:p.number,title:output(p).title},viewIndex+1);
  const file = new File([blob],name,{type:'image/jpeg'});
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({files:[file]})) {
    try { await navigator.share({files:[file]}); return; }
    catch (error) { if (error.name === 'AbortError' || !active || p !== viewList[viewIndex]) return; }
  }
  download(blob,name);
};
$('zip').onclick = async () => {
  const chosen = selected();
  if (!active || saving || !chosen.length || (chosen.some(isDecorated) && !$('review').checked)) return;
  const controller = new AbortController();
  saving = controller; feedback(); updateSelection();
  try {
    const blob = await storeZip(imageFiles(chosen),controller.signal);
    if (active && !controller.signal.aborted) download(blob,'설계안_선택이미지.zip');
  } catch (error) {
    if (active) feedback(error.message || '이미지를 저장하지 못했어요.');
  } finally {
    if (saving === controller) saving = null;
    if (doc) updateSelection();
  }
};
window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
boot();
