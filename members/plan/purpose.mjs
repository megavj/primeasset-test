// 설계 목적 → 핵심 분류 대응표와, AI가 정리한 '전체 담보 분류'로 표지·핵심 쪽·형광펜을 짜는 계산.
// 화면에서 설계사가 목적을 바꾸면 AI를 다시 부르지 않고 이 계산만 다시 한다(화면과 Mac 메일 렌더가 같은 코드를 쓴다).
// 여기서는 숫자를 만들지 않는다. 금액·보험료·환급률은 처리기가 원문과 대조해 준 글자를 그대로 쓰고,
// 순서를 정할 때만 크기를 비교한다(비교에 쓴 값은 어디에도 표시하지 않는다).

export const CATS = ['3대진단비','수술비','입원·치료','간병','실손','사망·후유장해','배상책임','운전자',
  '태아·산모·신생아','화재·재물','납입면제','기본계약(의무)','적립·환급','기타 특약'];
const LABELS = {'3대진단비':'3대 진단비', '기본계약(의무)':'기본계약', '적립·환급':'적립·환급'};
export const catLabel = cat => LABELS[cat] || cat;

// 목적 → 핵심 분류(앞에 둔 분류부터 크게 보여 준다). 처리기(worker/planqueue.py)의 PURPOSE_CATS와 같아야 한다(qa/purpose/parity.cjs가 확인).
export const PURPOSES = [
  {name:'3대진단 중심', line:'3대 진단비 중심 설계', cats:['3대진단비']},
  {name:'수술·입원 중심', line:'수술비·입원비 중심 설계', cats:['수술비','입원·치료']},
  {name:'간병 중심', line:'간병 보장 중심 설계', cats:['간병']},
  {name:'종합 건강', line:'종합 건강 보장 설계', cats:['3대진단비','수술비','입원·치료']},
  {name:'어린이·태아', line:'어린이·태아 보장 설계', cats:['태아·산모·신생아','3대진단비','수술비','입원·치료']},
  {name:'운전자', line:'운전자 보장 설계', cats:['운전자']},
  {name:'화재', line:'화재·재물 보장 설계', cats:['화재·재물','배상책임']},
  {name:'환급형', line:'환급률 중심 설계', cats:['적립·환급','사망·후유장해']},
  {name:'실손', line:'실손의료비 보장 설계', cats:['실손']}
];
const BY_NAME = new Map(PURPOSES.map(p => [p.name, p]));
export const MAX_MARKS = 8;     // 한 쪽의 형광펜
export const MAX_NOTES = 4;     // 한 쪽의 메모
export const MAX_PAGES = 4;     // 표지와 함께 보내는 핵심 쪽

/** 목적 판단이 들어 있는 결과인가(예전 결과에는 purpose·coverages가 없다). */
export const hasPurpose = result => Boolean(result && result.v >= 2 && result.purpose && BY_NAME.has(result.purpose.name)
  && Array.isArray(result.coverages) && result.coverages.length);
/** 지금 적용할 목적: 설계사가 고른 것 → 결과에 저장된 것 → AI 판단. */
export function purposeName(result, pick) {
  for (const name of [pick, result?.purpose?.pick, result?.purpose?.name]) if (BY_NAME.has(name)) return name;
  return '종합 건강';
}

// ── 크기 비교(순서 정하기 전용) ──
const BIG = {'조':1e12, '억':1e8, '만':1e4}, SMALL = {'천':1e3, '백':1e2, '십':10};
/** '4,000만원'·'1억원'·'1천2백만원'·'3,889천원' 같은 원문 표기를 견줄 수 있는 값으로. 표시에는 쓰지 않는다. */
export function wonValue(text) {
  const head = String(text ?? '').replace(/[\s,]/g,'').match(/^[\d.조억만천백십]+/);
  if (!head) return 0;
  let total = 0, section = 0, digits = '';
  const take = () => { const v = digits === '' ? null : Number(digits); digits = ''; return Number.isFinite(v) ? v : null; };
  for (const ch of head[0]) {
    if (/[\d.]/.test(ch)) { digits += ch; continue; }
    const v = take();
    if (SMALL[ch]) section += (v ?? 1) * SMALL[ch];
    else { section += v ?? 0; total += (section || 1) * BIG[ch]; section = 0; }
  }
  return total + section + (take() ?? 0);
}
const premiumOf = c => wonValue(c.premium_display || c.premium || '');
const amountOf = c => wonValue(c.display || c.amount || '');
// 기본계약·주계약은 그 상품의 뼈대라 같은 분류 안에서 맨 앞에 둔다(예: 화재보험의 건물 화재, 종신보험의 사망보험금).
const isBase = c => /기본계약|주계약|주보험/.test(c.name || '');
/** 기본계약·주계약 먼저, 그다음 보험료가 큰 순(보험료가 없는 표는 가입금액이 큰 순), 같으면 원문 순서. */
export function ranked(list) {
  const byPremium = list.filter(c => premiumOf(c) > 0).length * 2 >= list.length;
  return list.map((c,i) => ({c,i})).sort((a,b) => Number(isBase(b.c)) - Number(isBase(a.c))
    || (byPremium ? premiumOf(b.c) - premiumOf(a.c) : 0) || amountOf(b.c) - amountOf(a.c) || a.i - b.i).map(x => x.c);
}
// 분류마다 대표 하나씩 먼저(한 분류가 자리를 다 차지하지 않게), 남는 자리는 분류를 가리지 않고 순위대로.
function pickKey(lists, max) {
  const heads = lists.map(list => list[0]).filter(Boolean);
  return [...heads, ...ranked(lists.flatMap(list => list.slice(1)))].slice(0, Math.max(0, max));
}
const inCat = (result, cat) => (result.coverages || []).filter(c => c.cat === cat);

/** 그 목적의 핵심 분류 가운데 이 설계서에 실제로 담보가 있는 것. */
export function keyCats(result, name) {
  const purpose = BY_NAME.get(purposeName(result, name));
  return purpose.cats.filter(cat => inCat(result, cat).length);
}
/** 핵심 담보(메일 본문·결과 화면 목록용). 처리기의 key_items와 같은 규칙. */
export function keyItems(result, name, max = 8) {
  return pickKey(keyCats(result, name).map(cat => ranked(inCat(result, cat))), max);
}
/** 목적 선택 목록: 그 목적에 해당하는 담보(또는 환급률 표)가 있는지와 함께. */
export function purposeChoices(result) {
  return PURPOSES.map(p => {
    const count = p.cats.reduce((n, cat) => n + inCat(result, cat).length, 0);
    const refund = p.name === '환급형' && Boolean(refundView(result));
    return {name:p.name, line:p.line, count, available:count > 0 || refund || p.name === result.purpose?.name};
  });
}

// ── 환급률(환급형) ──
function refundTables(result) {
  return (result?.refund_points?.tables || []).filter(t => (t.points || []).length);
}
const whenText = p => p.when_label || p.when || '';
// 기준(이율)이 여럿일 때 앞에 둘 순서: 현재·적용 이율 → 공시이율 → 평균공시이율 → 그 밖(최저보증이율 등). 같은 순위면 원문에 먼저 나온 표.
const basisRank = basis => /최저/.test(basis || '') ? 3 : /현재|적용/.test(basis || '') ? 0 : /공시/.test(basis || '') ? (/평균/.test(basis) ? 2 : 1) : 3;
/** 표지와 환급금 쪽에 쓸 환급률 시점. 기준(이율)이 여럿이면 현재(공시)이율 표를 앞에 두고, 다른 기준은 이름표를 붙여 따로 적는다. */
export function refundView(result) {
  const tables = refundTables(result);
  if (!tables.length) return null;
  const main = tables.reduce((best, t) => basisRank(t.basis) < basisRank(best.basis) ? t : best);
  const point = (table, kind) => table.points.find(p => p.kind === kind);
  const head = point(main,'100%초과') || point(main,'납입완료') || point(main,'최고');
  if (!head) return null;
  const pay = String(result.cover?.pay_period || '').replace(/\s+/g,'');
  const lead = /^\d+년납$/.test(pay) ? pay.replace(/납$/,' 납입') : pay;
  // 예: '7년 납입 · 10년 시점 환급률'. 납입이 끝나는 시점이 대표 값이면 '납입 완료 20년 시점 환급률'(같은 말을 두 번 쓰지 않는다).
  const line = head.kind === '납입완료' ? '납입 완료 ' + whenText(head) + ' 시점 환급률' : [lead, whenText(head) + ' 시점 환급률'].filter(Boolean).join(' · ');
  const subs = [];
  for (const [kind, label] of [['납입완료','납입 완료'],['100%초과','처음 100%를 넘는'],['최고','가장 높은']]) {
    const p = point(main, kind);
    if (p && p !== head && !(p.when === head.when && p.rate === head.rate)) subs.push(label + ' ' + whenText(p) + ' 시점 ' + p.rate_display);
  }
  for (const table of tables) {
    if (table === main) continue;
    const p = point(table, head.kind) || table.points[0];
    subs.push((table.basis || '다른 기준') + ' ' + whenText(p) + ' 시점 ' + p.rate_display);
  }
  // 기준이 여럿인데 이 표의 기준 이름을 원문에서 확인하지 못했으면, 섞이지 않게 '기준 확인 필요'라고 적는다.
  const basis = main.basis || (tables.length > 1 ? '기준 확인 필요' : '');
  return {line, rate:head.rate_display, basis, subs, main, head, pages:[...new Set(main.points.map(p => p.page))].sort((a,b) => a - b)};
}

// ── 표지 ──
/** 표지에 담을 내용(줄이기 전의 전체). groups: 핵심 분류, extras: 함께 넣은 보장, others: 기타 특약 수. */
export function coverModel(result, name) {
  const applied = purposeName(result, name), purpose = BY_NAME.get(applied);
  const all = result.coverages || [], cats = keyCats(result, applied);
  const groups = cats.map(cat => ({cat, label:catLabel(cat), items:ranked(inCat(result, cat))}));
  const sum = list => list.reduce((n, c) => n + premiumOf(c), 0);
  const rest = CATS.filter(cat => !cats.includes(cat) && cat !== '기타 특약' && inCat(result, cat).length)
    .map(cat => ({cat, label:catLabel(cat), items:ranked(inCat(result, cat))}))
    // 기본계약(의무)을 먼저, 그다음은 보험료가 많이 들어간 분류부터
    .sort((a,b) => Number(b.cat === '기본계약(의무)') - Number(a.cat === '기본계약(의무)') || sum(b.items) - sum(a.items) || b.items.length - a.items.length);
  const shown = new Set([...groups, ...rest].flatMap(g => g.items));
  const ai = result.purpose || {};
  const headline = applied === ai.name && ai.headline ? ai.headline : purpose.line;
  const refund = applied === '환급형' ? refundView(result) : null;
  return {name:applied, headline, groups, extras:rest, others:all.filter(c => !shown.has(c)).length, refund};
}
/** 표지 그림 상태. 자리가 모자라면 caps를 줄여 다시 만든다(분류별 대표 담보 수 → 함께 넣은 보장 수). */
export function coverState(model, base, {perGroup = 3, extras = 3, subs = 3} = {}) {
  const row = c => ({name:c.short || c.name, amount:c.display, renewal:Boolean(c.renewal)});
  const kept = model.extras.slice(0, extras), cut = model.extras.slice(extras);
  const rows = i => Array.isArray(perGroup) ? perGroup[i] ?? 1 : perGroup;   // 분류마다 줄 수를 따로 줄 수도 있다
  return {...base, layout:'purpose', purpose:model.headline,
    groups:model.groups.map((g,i) => ({label:g.label, items:g.items.slice(0, rows(i)).map(row), more:Math.max(0, g.items.length - rows(i))})),
    extras:kept.map(g => ({label:g.label, items:g.items.slice(0, 1).map(row), more:g.items.length - 1})),
    others:model.others + cut.reduce((n, g) => n + g.items.length, 0),
    refund:model.refund ? {line:model.refund.line, rate:model.refund.rate, basis:model.refund.basis, subs:model.refund.subs.slice(0, subs)} : null};
}
/** 한 분류에 보여 줄 대표 담보 수의 상한: 핵심 분류가 하나면 5줄, 둘이면 3줄씩, 셋 이상이면 2줄씩. */
export const coverMost = model => model.groups.length <= 1 ? 5 : model.groups.length === 2 ? 3 : 2;
/** 표지의 숫자를 가져온 원문 쪽(나란히 보기에서 표지 옆에 보여 준다). */
export function coverSources(result, state) {
  const pages = new Set();
  const add = n => { if (Number.isInteger(n) && n > 0) pages.add(n); };
  add(result.cover?.premium?.page);
  const names = new Set([...(state?.groups || []), ...(state?.extras || [])].flatMap(g => g.items.map(i => i.name + '|' + i.amount)));
  for (const c of result.coverages || []) if (names.has((c.short || c.name) + '|' + c.display)) add(c.page);
  if (state?.refund) for (const n of refundView(result)?.pages || []) add(n);
  if (!pages.size) for (const o of result.output_pages || []) add(o.page);
  return [...pages].sort((a,b) => a - b);
}

// ── 핵심 쪽과 형광펜 ──
const overlap = (a, b) => a && b && Math.abs(a.y + a.h / 2 - (b.y + b.h / 2)) < Math.max(a.h, b.h) * .8 && a.x < b.x + b.w && b.x < a.x + a.w;
const ROLE_TITLE = {'가입담보':'가입담보', '환급금':'해약환급금', '보장설명':'보장 내용', '계약사항':'계약사항'};
/** 그 목적에 맞는 핵심 쪽(최대 4)과 쪽마다의 표시. 표시: {amount, quote, box, memo, lead} — memo가 빈 표시는 형광펜만 칠한다. */
export function pagePlan(result, name) {
  const applied = purposeName(result, name), cats = keyCats(result, applied), all = result.coverages || [];
  const picks = result.picks || [], roles = new Map((result.page_roles || []).map(r => [r.page, r]));
  const refund = refundView(result), wantRefund = applied === '환급형' && refund;
  // 핵심 담보가 많이 적힌 쪽부터
  const count = new Map();
  for (const c of all) if (cats.includes(c.cat)) count.set(c.page, (count.get(c.page) || 0) + 1);
  const covPages = [...count.keys()].sort((a,b) => count.get(b) - count.get(a) || a - b);
  const own = applied === result.purpose?.name;
  const relevant = picks.filter(p => own || p.role === '환급금' || (p.cats || []).some(cat => cats.includes(cat))).map(p => p.page);
  const refundFirst = wantRefund ? refund.pages.slice(0, 1) : [];
  // AI가 본 목적 그대로면 AI가 고른 쪽이 먼저다(핵심 담보가 적힌 쪽을 하나도 고르지 않았을 때만 그런 쪽을 맨 앞에 넣는다).
  // 설계사가 목적을 바꿨으면 그 목적의 핵심 담보가 많이 적힌 쪽 둘을 먼저 놓고, AI가 고른 쪽 가운데 관련 있는 쪽을 잇는다.
  const lead = own ? (relevant.some(n => count.has(n)) ? relevant.slice(0, 1) : covPages.slice(0, 1)) : covPages.slice(0, 1);
  const order = (own ? [...lead, ...refundFirst, ...relevant, ...covPages] : [...lead, ...refundFirst, ...covPages.slice(1, 2), ...relevant, ...covPages])
    .concat(wantRefund ? refund.pages : []).filter(n => Number.isInteger(n) && n >= 1 && n <= (result.pages || Infinity));
  let candidates = [...new Set(order)];
  if (!candidates.length) candidates = picks.map(p => p.page);   // 해당 담보가 없는 목적: AI가 고른 쪽 그대로
  const plans = candidates.map(page => {
    const pick = picks.find(p => p.page === page), role = pick?.role || roles.get(page)?.role || '';
    const marks = [];
    // ① 환급률 표의 핵심 시점(행): 환급형이면 반드시. 다른 목적에서는 AI가 그 쪽에서 따로 고른 값이 없을 때만 쓴다.
    const points = refund && (wantRefund || (role === '환급금' && !(pick?.highlights || []).length)) ? refund.main.points.filter(p => p.page === page) : [];
    const seen = new Set();
    for (const p of points) {
      if (seen.has(p.when + '|' + p.rate) || marks.length >= MAX_NOTES) continue;
      seen.add(p.when + '|' + p.rate);
      const tag = points.filter(q => q.when === p.when && q.rate === p.rate).map(q => ({'납입완료':'납입 완료', '100%초과':'100% 넘는 때', '최고':'가장 높은 때'})[q.kind]).filter(Boolean)[0];
      marks.push({amount:p.rate, quote:p.quote, box:p.box, row:p.row || null, lead:true,
        memo:whenText(p) + ' 환급률 ' + p.rate_display + (tag ? '\n' + tag : '')});
    }
    // ② AI가 그 쪽에서 따로 고른 값(지급 조건·감액 기간 등, 최대 3개). 그 쪽에 핵심 담보도 있으면 담보 메모 자리 하나는 남긴다.
    const onCoveragePage = count.has(page);
    const onPage = pickKey(cats.map(cat => ranked(all.filter(c => c.cat === cat && c.page === page && c.box))), MAX_MARKS)
      .filter(c => !marks.some(m => overlap(m.box, c.box)));
    // 환급률 시점을 표시한 쪽에는 AI가 따로 고른 값을 더하지 않는다(그 값이 다른 기준(이율)의 칸일 수 있어, 한 쪽에 기준이 섞이지 않게).
    const extra = points.length ? [] : (pick?.highlights || []).slice(0, Math.max(0, Math.min(3, MAX_NOTES - marks.length - (onPage.length ? 1 : 0))))
      .map(h => ({amount:h.amount, quote:h.quote, box:h.box, memo:h.memo, lead:true}));
    // ③ 그 쪽에 적힌 핵심 담보 전부(많으면 8개까지), 메모는 대표 담보에만
    const rows = onPage.slice(0, Math.max(0, MAX_MARKS - marks.length - extra.length));
    const leads = rows.slice(0, Math.max(0, MAX_NOTES - marks.length - extra.length));
    const followers = rows.slice(leads.length);
    for (const c of leads) {
      const more = followers.filter(f => (leads.findLast(l => l.cat === f.cat) || leads.at(-1)) === c).length;
      marks.push({amount:c.amount, quote:c.quote, box:c.box, lead:true, cat:c.cat,
        memo:(c.short || c.name) + ' ' + c.display + (c.renewal ? ' (갱신)' : '') + (more ? '\n외 ' + more + '개' : '')});
    }
    for (const c of followers) marks.push({amount:c.amount, quote:c.quote, box:c.box, lead:false, cat:c.cat, memo:'',
      of:marks.indexOf(marks.findLast(m => m.lead && m.cat === c.cat) || marks.findLast(m => m.lead && m.cat))});
    for (const h of extra) if (!marks.some(m => overlap(m.box, h.box))) marks.push(h);
    const basis = points.length && refund.basis ? ' (' + refund.basis + ')' : '';
    const title = pick?.title || ROLE_TITLE[role] || (onCoveragePage ? '가입담보' : '보장 내용');
    return {page, role, picked:Boolean(pick), title:(title + basis).slice(0, 40), reason:pick?.reason || (onCoveragePage ? '이 목적의 핵심 담보가 적힌 표' : ''), marks};
  });
  // 표시할 것이 하나도 없는 쪽(이 목적의 핵심 담보가 없는 담보 표 등)은 보내지 않는다. 앞에서부터 4쪽까지.
  const marked = plans.filter(p => p.marks.length);
  return (marked.length ? marked : plans).slice(0, MAX_PAGES).sort((a,b) => a.page - b.page);
}

// ── 표지 편집창에서 쓰는 글자 형식: '[분류]' 줄 아래에 '이름 | 금액 | 갱신' ──
export function groupsToText(groups) {
  return (groups || []).map(g => ['[' + g.label + ']' + (g.more ? ' 외 ' + g.more + '개' : ''),
    ...g.items.map(i => [i.name, i.amount, i.renewal ? '갱신' : ''].filter(Boolean).join(' | '))].join('\n')).join('\n');
}
export function textToGroups(text) {
  const groups = [];
  for (const raw of String(text || '').split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const head = line.match(/^\[(.+?)\]\s*(?:외\s*(\d+)\s*개)?\s*$/);
    if (head) { groups.push({label:head[1].trim(), items:[], more:Number(head[2]) || 0}); continue; }
    if (!groups.length) groups.push({label:'핵심 보장', items:[], more:0});
    const [name, amount = '', flag = ''] = line.split('|').map(s => s.trim());
    if (name) groups.at(-1).items.push({name, amount, renewal:/갱신/.test(flag)});
  }
  return groups.filter(g => g.items.length || g.label);
}
