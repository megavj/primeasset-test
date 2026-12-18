// AI 요약 작업(올리기·진행 확인·취소·메일 받기·최근 요약)과, AI 판단 결과를 요약 이미지로 바꾸는 공용 코드.
// 화면(plan.mjs)과 Mac의 메일 첨부 렌더(render.mjs)가 같은 buildSummary()를 쓰므로 두 결과가 같다.
import {jpgName} from './zip.mjs?v=996f184ac2';
import {hasPurpose, purposeName, coverModel, coverSources, pagePlan, view, MAX_NOTES, listModel, listSources, listNoteOf} from './purpose.mjs?v=0e1ecdf23f';

export const MAX_BYTES = 30 * 1024 * 1024;   // 저장소 버킷 상한과 같다
export const MAX_PAGES = 60;                 // 처리기 상한과 같다
export const ACTIVE = ['queued','reading','quick','analyzing'];
export const INSURERS = [
  'KB손해보험','DB손해보험','삼성화재','현대해상','메리츠화재','한화손해보험','롯데손해보험','흥국화재','하나손해보험',
  'NH농협손해보험','라이나손해보험','AIG손해보험','MG손해보험','AXA손해보험','캐롯손해보험',
  '삼성생명','한화생명','교보생명','신한라이프','동양생명','미래에셋생명','NH농협생명','흥국생명','라이나생명',
  '메트라이프생명','KDB생명','ABL생명','AIA생명','KB라이프','iM라이프','푸본현대생명','DB생명','하나생명','처브라이프'
];
const BUCKET = 'plan-pdfs';
const COLUMNS = 'id,created_at,file_name,file_size,pages,storage_path,status,stage_text,quick,story,result,mail_me,mail_status,error_text,started_at,finished_at';
const LIST_COLUMNS = 'id,created_at,file_name,pages,storage_path,status,quick,mail_me,mail_status,error_text,finished_at';
const squeeze = value => String(value ?? '').replace(/\s+/g,'');

// 작업 id(저장 경로에도 쓰는 uuid). 오래된 브라우저에는 randomUUID가 없어 같은 형식으로 직접 만든다.
function uuid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
  const h = Array.from(b, x => x.toString(16).padStart(2,'0')).join('');
  return [h.slice(0,8), h.slice(8,12), h.slice(12,16), h.slice(16,20), h.slice(20)].join('-');
}
function failure(message, code) {
  const error = new Error(message);
  error.code = code || 'request';
  return error;
}

// ── 작업 큐(Supabase). 권한은 DB 정책이 정한다: 자기 행 넣기·읽기, 취소와 메일 받기만 수정. ──
export function createJobs(sb, session) {
  const config = window.PA_AUTH, uid = session.user.id;
  const pathOf = id => uid + '/' + id + '.pdf';

  async function token() {
    const {data} = await sb.auth.getSession();
    if (!data?.session || data.session.user.id !== uid) throw failure('로그인 정보가 바뀌었어요. 화면을 다시 열어 주세요.','login');
    return data.session.access_token;
  }
  // 올리기는 진행률을 보여 주려고 XHR을 쓴다(저장소 API에 PDF 바이트를 그대로 보냄).
  async function upload(file, id, onProgress, signal) {
    const bearer = await token();
    signal?.throwIfAborted();
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      const abort = () => xhr.abort();
      xhr.open('POST', config.url + '/storage/v1/object/' + BUCKET + '/' + pathOf(id));
      xhr.timeout = 120000;
      xhr.setRequestHeader('Authorization','Bearer ' + bearer);
      xhr.setRequestHeader('apikey',config.anonKey);
      xhr.setRequestHeader('x-upsert','false');
      xhr.setRequestHeader('Content-Type','application/pdf');
      xhr.upload.onprogress = e => { if (e.lengthComputable) onProgress?.(e.loaded / e.total); };
      xhr.onload = () => {
        signal?.removeEventListener('abort',abort);
        if (xhr.status >= 200 && xhr.status < 300) { onProgress?.(1); resolve(); }
        else reject(failure(xhr.status === 413 ? '30MB보다 큰 파일은 올릴 수 없어요.' : 'PDF를 올리지 못했어요.', xhr.status === 413 ? 'too_big' : 'upload'));
      };
      xhr.onerror = () => { signal?.removeEventListener('abort',abort); reject(failure('연결이 끊겨 PDF를 올리지 못했어요.','network')); };
      xhr.ontimeout = () => { signal?.removeEventListener('abort',abort); reject(failure('PDF를 올리는 데 2분이 지나 멈췄어요. 인터넷 연결을 확인하고 다시 올려 주세요.','upload_timeout')); };
      xhr.onabort = () => reject(new DOMException('올리기를 취소했습니다.','AbortError'));
      signal?.addEventListener('abort',abort,{once:true});
      xhr.send(file);
    });
  }
  async function create({id, file, pages, mailMe, password}) {
    if (password) {
      // 암호 PDF: Mac이 여는 데만 쓰는 암호. 화면에서 다시 읽을 수 없고 처리 뒤 지워진다.
      const key = await sb.from('plan_job_keys').insert({job_id:id, pdf_key:password});
      if (key.error) throw failure('암호를 전달하지 못했어요.','key');
    }
    const {error} = await sb.from('plan_jobs').insert({
      id, file_name:file.name.normalize('NFC').slice(0,200), file_size:file.size, pages, storage_path:pathOf(id), mail_me:Boolean(mailMe)
    });
    if (error) throw failure(/^PLAN_LIMIT/.test(error.details || '') ? error.message : 'AI 요약을 맡기지 못했어요.', error.details || 'insert');
  }
  async function read(id) {
    const {data, error} = await sb.from('plan_jobs').select(COLUMNS).eq('id',id).maybeSingle();
    if (error) throw failure('진행 상황을 읽지 못했어요.','read');
    return data;
  }
  async function recent() {
    const {data, error} = await sb.from('plan_jobs').select(LIST_COLUMNS).order('created_at',{ascending:false}).limit(12);
    if (error) throw failure('최근 요약을 읽지 못했어요.','read');
    return data || [];
  }
  async function cancel(id) {
    // 이미 끝난 작업이면 DB가 거절한다. 어느 쪽이든 화면은 계속 진행한다.
    await sb.from('plan_jobs').update({status:'canceled'}).eq('id',id).in('status',ACTIVE);
  }
  async function setMail(id, on) {
    const {error} = await sb.from('plan_jobs').update({mail_me:Boolean(on)}).eq('id',id);
    if (error) throw failure('메일 받기 설정을 저장하지 못했어요.','mail');
  }
  // 설계사가 고른 목적(sql/002의 purpose_pick 칸). 칸이 아직 없는 DB에서도 화면이 멈추지 않게, 실패하면 조용히 넘어간다.
  async function readPurpose(id) {
    try {
      const {data, error} = await sb.from('plan_jobs').select('purpose_pick').eq('id',id).maybeSingle();
      return error ? null : data?.purpose_pick || null;
    } catch { return null; }
  }
  async function setPurpose(id, name) {
    try {
      const {error} = await sb.from('plan_jobs').update({purpose_pick:name || null}).eq('id',id);
      return !error;
    } catch { return false; }
  }
  async function download(row) {
    const {data, error} = await sb.storage.from(BUCKET).download(row.storage_path);
    if (error || !data) throw failure('보관된 PDF를 받지 못했어요. 7일이 지났다면 다시 올려 주세요.','download');
    return new File([data], row.file_name || '설계서.pdf', {type:'application/pdf'});
  }
  return {upload, create, read, recent, cancel, setMail, readPurpose, setPurpose, download, newId:uuid};
}

// ── 대기 화면에 보여 줄 값 ──
export const STEPS = ['올리기','글자 읽기','빠른 안내','전체 분석','완성'];
export function stepOf(status) {
  return {uploading:0, queued:1, reading:1, quick:2, analyzing:3, done:4}[status] ?? 0;
}
export function etaText(elapsed, eta) {
  const left = eta - elapsed;
  if (left > 90) return '약 ' + Math.ceil(left / 60) + '분 남았어요';
  if (left > 20) return '약 ' + Math.ceil(left / 10) * 10 + '초 남았어요';
  if (left > -45) return '거의 다 됐어요';
  return '평소보다 조금 더 걸리고 있어요';
}
// 카드에 넣을 값. 대조를 통과한 값만 처리기가 보낸다.
export function factsOf(quick) {
  const q = quick || {};
  return {
    insurer: q.insurer || '', product: q.product || '',
    premium: q.premium?.display ? [q.premium.label, q.premium.display].filter(Boolean).join(' ') : '',
    pay: q.pay_period || '', maturity: q.maturity || '', kind: q.kind || '', insured: q.insured || '',
    hint: !q.insurer && q.insurer_hint ? q.insurer_hint : null
  };
}
// '지금 파악한 내용'에 순서대로 띄울 줄(빠른 안내 → 진행 문장·고른 쪽)
export function feedOf(job) {
  const lines = [];
  for (const text of job?.quick?.guide || []) lines.push({kind:'guide', text});
  for (const item of job?.story || []) {
    if (item.k === 'story' || item.k === 'note') lines.push({kind:item.k, text:item.t});
    else if (item.k === 'pick') lines.push({kind:'pick', text:item.p + '쪽을 보여 줄 쪽으로 골랐어요' + (item.t ? ' — ' + item.t : '')});
  }
  return lines.filter(line => line.text);
}
// 지금까지 원문에서 확인한 담보 수(칸별)와 AI가 본 보종·목적. 예전 처리기의 작업에는 없다.
export function tallyOf(job) {
  const cov = job?.quick?.cov;
  if (!cov?.n) return '';
  return '담보 ' + cov.n + '개 확인 · ' + (cov.cats || []).map(([cat,n]) => cat + ' ' + n).join(' · ');
}
export const livePurposeOf = job => job?.quick?.purpose?.name || '';
export const liveKindOf = job => job?.quick?.kind || '';
export const rolesOf = job => (job?.story || []).filter(item => item.k === 'role');
export const itemsOf = job => (job?.story || []).filter(item => item.k === 'item');

// ── AI 판단 결과 → 요약 이미지 ──
function colorOf(memo) {
  if (/보험료|납입/.test(memo)) return 'pink';
  if (/환급|해지|해약|만기/.test(memo)) return 'purple';
  if (/진단/.test(memo)) return 'green';
  return 'yellow';
}
// 처리기가 찾은 자리(poppler 낱말 상자)를 이 기기의 PDF 글자 자리(pdf.js)에 맞춘다. 맞는 글자가 없으면 처리기 값을 그대로 쓴다.
function placeMark(page, h) {
  const amount = squeeze(h.amount);
  const fits = s => { const t = squeeze(s.text); return t === amount || t.startsWith(amount) || amount.startsWith(t) && t.length >= amount.length - 1; };
  const all = (page.suggestions || []).filter(s => amount && fits(s));
  let box = h.box && h.box.w > 0 && h.box.h > 0 ? h.box : null;
  if (box) {
    const cx = box.x + box.w / 2, cy = box.y + box.h / 2;
    // 위아래 줄에 같은 금액이 있을 때(4종·5종이 모두 1천만원 등) 옆줄로 붙지 않게, 세로로 가장 가까운 글자를 먼저 고른다.
    const far = s => Math.abs(s.y + s.h / 2 - cy) / Math.max(box.h, s.h) + Math.abs(s.x + s.w / 2 - cx) / Math.max(box.w, s.w);
    const near = all.filter(s => Math.abs(s.y + s.h / 2 - cy) <= Math.max(box.h, s.h) * .8 && s.x <= cx + box.w * .6 && s.x + s.w >= cx - box.w * .6)
      .sort((a,b) => far(a) - far(b))[0];
    // 같은 줄에서 겹치는 글자를 찾았으면 그 자리로(금액이 글자의 앞부분이면 너비는 처리기 값).
    // 표의 가운데 칸은 글자 조각 뒤에 빈칸이 붙어 조각이 옆 칸까지 넓게 잡히는 설계서가 있다. 그때 가로 자리는 처리기가 낱말 단위로 잰 값을 쓴다.
    if (near) box = squeeze(near.text) !== amount ? {x:near.x, y:near.y, w:Math.min(near.w, box.w), h:near.h}
      : near.w > box.w * 1.1 ? {x:box.x, y:near.y, w:box.w, h:near.h} : {x:near.x, y:near.y, w:near.w, h:near.h};
  } else if (all.length === 1) {
    box = {x:all[0].x, y:all[0].y, w:all[0].w, h:all[0].h};
  } else if (all.length > 1) {
    const words = String(h.quote || '').split(/\s+/).map(squeeze).filter(w => w.length > 1);
    const scored = all.map(s => ({s, n:words.filter(w => squeeze([s.line, ...(s.rowLabels || [])].join(' ')).includes(w)).length})).sort((a,b) => b.n - a.n);
    if (scored[0].n > (scored[1]?.n ?? -1)) box = {x:scored[0].s.x, y:scored[0].s.y, w:scored[0].s.w, h:scored[0].s.h};
  }
  if (!box) return {memo:h.memo, color:colorOf(h.memo)};
  // 환급률 표처럼 행 전체를 칠하는 표시: 높이는 방금 맞춘 글자 자리를 따르고, 왼쪽 끝만 그 행의 첫 칸(경과기간)까지 넓힌다.
  // 환급률 표의 행: 경과기간 칸부터 그 환급률 칸까지. 같은 값이 여러 기준 칸에 반복되는 행은 처리기가 마지막 칸까지 잡아 준다(row가 더 길다).
  if (h.row && h.row.x < box.x) box = {x:h.row.x, y:box.y, w:Math.max(box.x + box.w, h.row.x + h.row.w) - h.row.x, h:box.h};
  const pad = box.h * .18;   // 형광펜이 글자를 살짝 넘치게
  return {x:Math.max(0, box.x - pad), y:Math.max(0, box.y - pad * .6), w:box.w + pad * 2, h:box.h + pad * 1.2, memo:h.memo, color:colorOf(h.memo)};
}
// 표지에 넣을 값. 보험사는 원문에서 확인된 이름이나 설계사가 고른 이름만 쓴다.
export function coverPrefill(result, insurer) {
  const cover = result?.cover || {}, premium = cover.premium;
  const monthly = /월/.test(cover.pay_cycle || '');
  return {
    insurer: insurer ?? cover.insurer ?? '', product: cover.product || '',
    premium: premium?.display || '',
    premiumLabel: premium?.label && premium.label !== '보험료' ? premium.label : monthly ? '' : premium ? '납입보험료' : '',
    // 보험료가 시점에 따라 달라지는 설계(출생 전·후 등)는 단계마다 이름이 붙으므로 머리글은 '월 보험료'로만 쓴다.
    stepsLabel: monthly ? '월 보험료' : '보험료',
    payment: cover.pay_period || '', maturity: cover.maturity || ''
  };
}
/** 결과의 쪽마다 형광펜·메모를 넣은 이미지와 요약 표지, 전체 보장 목록 장을 만든다.
 *  반환: {pages:[{number,title,reason,design,missing}], cover, lists:[목록 장], purpose, sources, listSources}
 *  목적 판단이 들어 있는 결과(v2~)는 '전체 담보 분류'로 그 목적의 핵심 쪽·표시·표지·목록을 짠다. purpose를 주면 그 목적으로(설계사가 바꾼 경우),
 *  없으면 결과에 저장된 목적 → 처리기가 정한 목적 순으로 따른다. AI는 다시 부르지 않는다. 예전 결과(v1)는 AI가 고른 쪽·표시를 그대로 쓴다(목록 장 없음). */
export async function buildSummary(doc, result, editor, {insurer, signal, purpose, theme} = {}) {
  const planned = hasPurpose(result), name = planned ? purposeName(result,purpose) : null;
  const outs = planned ? pagePlan(result,name).map(p => ({page:p.page, title:p.title, reason:p.reason, role:p.role, picked:p.picked, highlights:p.marks}))
    : result?.output_pages || [];
  const pages = [];
  for (const out of outs) {
    signal?.throwIfAborted();
    const page = doc.pages[out.page - 1];
    if (!page || page.excluded && !page.url) continue;
    let source = out.highlights || [], marks, drawn, design;
    for (let cap = MAX_NOTES; ; cap--) {
      marks = source.map(h => placeMark(page,h));
      // 한 쪽 안에서는 메모마다 다른 색(형광펜과 메모가 같은 색이라 짝이 보인다). 뜻에 맞는 색을 먼저 쓰고 겹치면 다음 색.
      // 메모 없이 형광펜만 칠하는 담보는 자기 묶음의 대표 메모와 같은 색으로 칠한다.
      const taken = new Set(), from = source;
      marks.forEach((mark,i) => {
        if (from[i].lead === false) return;
        if (taken.has(mark.color)) mark.color = ['yellow','green','purple','pink'].find(c => !taken.has(c)) || mark.color;
        taken.add(mark.color);
      });
      marks.forEach((mark,i) => {
        if (from[i].lead === false) { mark.memo = ''; mark.color = marks[from[i].of]?.color || marks.find(m => m.memo)?.color || 'yellow'; }
      });
      drawn = marks.filter(m => m.memo || m.w > 0);
      design = await editor.aiPage(page,{title:out.title, marks:drawn, theme});
      // 메모가 길어 여백에 다 들어가지 않으면 그리는 쪽에서 메모를 덜어 낸다(색칠만 남는다). 그럴 때는 메모 수를 하나 줄여 그 쪽을 다시 짠다:
      // 메모를 못 받은 담보는 같은 칸 메모의 '외 N개'로 묶여, 주인 없는 색칠이 남지 않는다.
      if (!planned || !design || design.marks >= drawn.length || cap <= 2) break;
      const again = pagePlan(result,name,{[out.page]:cap - 1}).find(p => p.page === out.page);
      if (!again) break;
      source = again.marks;
    }
    if (design) pages.push({number:page.number, title:design.title, reason:out.reason || '', role:out.role || '', picked:out.picked !== false, design,
      missing:marks.filter(m => m.memo && !(m.w > 0)).length, dropped:drawn.length - design.marks});
  }
  signal?.throwIfAborted();
  const toc = pages.map(p => ({number:p.number, title:p.title}));
  // 전체 보장 목록(표지 다음 장): 표지의 '외 N개'에 가려진 담보까지 모두 적는다. 고객에게 보내는 이미지(화면·ZIP·메일 첨부)에 함께 들어간다.
  const prefill = coverPrefill(result,insurer);
  const lists = planned && pages.length ? await editor.autoList(listModel(result,name), {insurer:prefill.insurer, product:prefill.product, theme}) : [];
  signal?.throwIfAborted();
  // 표지에는 목록 장이 몇째 장인지 적는다(표지가 1장이므로 2장부터).
  const listNote = listNoteOf(lists.length);
  const cover = pages.length ? await editor.autoCover(prefill, toc, planned ? {model:coverModel(result,name), listNote, theme} : {theme}) : null;
  // 표지의 숫자를 가져온 원문 쪽(나란히 보기에서 표지 옆에 보여 준다)
  const sources = !cover ? [] : planned && cover.state.layout === 'purpose' ? coverSources(result,cover.state,name)
    : [...new Set([result?.cover?.premium?.page, ...pages.map(p => p.number)].filter(n => Number.isInteger(n) && n > 0))].sort((a,b) => a - b);
  return {pages, cover, lists:cover ? lists : [], purpose:name, sources, listSources:planned ? listSources(result) : []};
}
/** 내려받기·메일 첨부에 쓰는 파일 이름과 순서(표지 → 전체 보장 목록 → 쪽 번호 순). 화면과 Mac 렌더가 함께 쓴다. */
export function summaryFiles(built) {
  const list = [];
  if (built.cover) list.push({number:0, title:built.cover.title, blob:built.cover.blob});
  (built.lists || []).forEach((sheet,i) => list.push({number:-(i + 1), title:sheet.title, blob:sheet.blob}));
  for (const p of built.pages) list.push({number:p.number, title:p.title, blob:p.design.blob});
  return list.map((p,i) => ({name:jpgName({number:p.number, title:p.title}, i + 1), blob:p.blob}));
}
// 결과 화면의 '확인 필요' 문장
export function issuesOf(result, built) {
  const lines = [];
  const failed = result?.check?.failed || [];
  const by = kind => failed.filter(f => f.kind === kind);
  const marks = by('표시');
  if (by('보험료').length) lines.push('보험료를 원문에서 확인하지 못했어요. 표지 수정에서 직접 입력해 주세요.');
  for (const kind of ['상품명','납입기간','만기']) if (by(kind).length) lines.push(kind + '을(를) 원문에서 확인하지 못해 비워 두었어요.');
  if (by('서비스 특약').length) lines.push('서비스 특약 ' + by('서비스 특약').length + '개는 원문에서 이름을 확인하지 못해 뺐어요: ' + by('서비스 특약').map(f => f.label).join(', '));
  if (by('핵심 담보').length) lines.push('핵심 담보 ' + by('핵심 담보').length + '개는 원문에서 확인하지 못해 뺐어요: ' + by('핵심 담보').map(f => f.label).join(', '));
  // 목적 판단 방식: 전체 담보 목록·환급률의 대조 결과
  for (const note of result?.check?.notes || []) lines.push(note);
  if (by('담보').length) lines.push('담보 ' + by('담보').length + '개는 원문에서 확인하지 못해 목록에서 뺐어요: ' + by('담보').map(f => f.label).join(', '));
  if (by('담보 보험료').length) lines.push('담보 ' + by('담보 보험료').length + '개는 보험료를 원문에서 확인하지 못해 보험료 없이 두었어요: ' + by('담보 보험료').map(f => f.label).join(', '));
  if (by('환급률').length) lines.push('환급률 시점 ' + by('환급률').length + '개는 원문에서 확인하지 못해 뺐어요.');
  if (result?.purpose?.note) lines.push(result.purpose.note);
  if (by('해약환급금').length) lines.push('해약환급금 값을 원문에서 확인하지 못해 뺐어요.');
  if (marks.length) lines.push([...new Set(marks.map(f => f.page))].filter(Boolean).join('·') + '쪽의 표시 ' + marks.length + '개는 원문에서 확인하지 못해 넣지 않았어요.');
  const missing = (built?.pages || []).filter(p => p.missing || p.dropped);
  if (missing.length) lines.push(missing.map(p => p.number).join('·') + '쪽은 표시 자리를 다 찾지 못했어요. 표시 수정에서 자리를 확인해 주세요.');
  const units = (hasPurpose(result) ? view(result).coverages : [...(result?.key_items || []), ...(result?.output_pages || []).flatMap(o => o.highlights || [])]).filter(x => x.unit_check).length;
  if (units) lines.push('단위를 확인하지 못한 금액이 ' + units + '개 있어요. 표 머리의 단위(만원·천원)를 확인해 주세요.');
  return lines;
}
