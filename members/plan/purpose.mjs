// 보종별 기준(2026-12-08): 보종·칸·목적 대응표와, AI가 원문에서 옮겨 적은 '전체 담보 분류'로 표지·전체 보장 목록·핵심 쪽·형광펜을 짜는 계산.
// 2차 수정(같은 날): 실행마다 결과가 흔들리지 않게, 칸 순서·칸 대표·핵심 쪽·쉬운 한 줄·표지 맨 위 한 줄은 AI 판단이 아니라 아래 규칙과 고정 문구표로 정한다.
// 화면에서 설계사가 목적을 바꾸면 AI를 다시 부르지 않고 이 계산만 다시 한다(화면과 Mac 메일 렌더가 같은 코드를 쓴다).
// 여기서는 숫자를 만들지 않는다. 금액·보험료·환급률은 처리기가 원문과 대조해 준 글자를 그대로 쓰고,
// 순서를 정할 때만 크기를 비교한다(비교에 쓴 값은 어디에도 표시하지 않는다). 지급 여부·예상 보험금은 계산하지 않는다.

export const KINDS = ['태아·어린이','건강','운전자','화재·재물','간병','환급형','실손'];
// 예전 분류(14개 바구니). 예전 결과(v2)를 새 칸 체계로 옮길 때만 쓴다.
export const CATS = ['3대진단비','수술비','입원·치료','간병','실손','사망·후유장해','배상책임','운전자',
  '태아·산모·신생아','화재·재물','납입면제','기본계약(의무)','적립·환급','기타 특약'];
// 칸(고객 표지의 칸) → 예전 분류. 처리기(worker/planqueue.py)의 SEC_CAT과 같아야 한다(qa/purpose/parity.cjs가 확인).
export const SEC_CAT = {
  '태아·선천이상':'태아·산모·신생아', '산모·출산':'태아·산모·신생아', '어린이 특정질병':'입원·치료',
  '암진단':'3대진단비', '뇌진단':'3대진단비', '심장진단':'3대진단비',
  '수술비':'수술비', '입원·치료':'입원·치료', '상해':'입원·치료', '후유장해':'사망·후유장해', '사망':'사망·후유장해',
  '간병인 사용일당':'간병', '간병인 지원일당':'간병', '요양병원 간병':'간병', '간병·요양':'간병',
  '실손 급여':'실손', '실손 비급여':'실손', '배상책임':'배상책임',
  '교통사고처리지원금':'운전자', '변호사선임비용':'운전자', '벌금':'운전자', '자동차부상치료비':'운전자', '면허·기타 운전자':'운전자',
  '건물':'화재·재물', '가재도구':'화재·재물', '누수':'화재·재물', '임시거주·풍수재·도난':'화재·재물', '비용손해':'화재·재물',
  '납입면제':'납입면제', '기본계약(의무)':'기본계약(의무)', '적립·환급':'적립·환급', '기타 특약':'기타 특약'
};
export const SECS = Object.keys(SEC_CAT);
const LABELS = {'암진단':'암 진단비', '뇌진단':'뇌 진단비', '심장진단':'심장 진단비', '기본계약(의무)':'기본계약', '임시거주·풍수재·도난':'임시거주비·풍수재·도난 등',
  '면허·기타 운전자':'면허·그 밖의 운전자 보장', '간병·요양':'간호·간병·요양'};
export const secLabel = sec => LABELS[sec] || sec;
export const catLabel = secLabel;

// 목적 → 보종, 표지에 보여 줄 칸(순서), 핵심 칸 수(앞에서부터). 한 묶음에 칸이 여럿이면 표지에서 한 칸으로 합쳐 보여 준다(어린이의 3대 진단비).
// 처리기의 PURPOSES와 같아야 한다(qa/purpose/parity.cjs가 확인).
export const PURPOSES = [
  {name:'3대진단 중심', kind:'건강', line:'3대 진단비 중심 설계', core:3, secs:[['암진단'],['뇌진단'],['심장진단'],['수술비'],['입원·치료'],['후유장해']]},
  {name:'수술·입원 중심', kind:'건강', line:'수술비·입원비 중심 설계', core:2, secs:[['수술비'],['입원·치료'],['암진단'],['뇌진단'],['심장진단'],['후유장해']]},
  {name:'간병 중심', kind:'간병', line:'간병 보장 중심 설계', core:4, secs:[['간병인 사용일당'],['간병인 지원일당'],['요양병원 간병'],['간병·요양']]},
  {name:'종합 건강', kind:'건강', line:'종합 건강 보장 설계', core:5, secs:[['암진단'],['뇌진단'],['심장진단'],['수술비'],['입원·치료'],['후유장해']]},
  {name:'어린이·태아', kind:'태아·어린이', line:'어린이·태아 보장 설계', core:4, secs:[['태아·선천이상'],['산모·출산'],['어린이 특정질병'],['암진단','뇌진단','심장진단'],
    ['수술비'],['입원·치료'],['상해'],['배상책임']]},
  {name:'운전자', kind:'운전자', line:'운전자 보장 설계', core:4, secs:[['교통사고처리지원금'],['변호사선임비용'],['벌금'],['자동차부상치료비'],['면허·기타 운전자']]},
  {name:'화재', kind:'화재·재물', line:'화재·재물 보장 설계', core:4, secs:[['건물'],['가재도구'],['배상책임'],['누수'],['임시거주·풍수재·도난'],['비용손해']]},
  {name:'환급형', kind:'환급형', line:'환급률 중심 설계', core:2, secs:[['적립·환급'],['사망']]},
  {name:'실손', kind:'실손', line:'실손의료비 보장 설계', core:2, secs:[['실손 급여'],['실손 비급여']]}
];
const BY_NAME = new Map(PURPOSES.map(p => [p.name, p]));
export const MAX_MARKS = 8;     // 한 쪽의 형광펜
export const MAX_NOTES = 4;     // 한 쪽의 메모
export const MAX_PAGES = 4;     // 표지와 함께 보내는 핵심 쪽
const sectionLabel = section => section.length > 1 ? '3대 진단비' : secLabel(section[0]);

// 칸마다 고객에게 보여 주는 쉬운 한 줄 — 고정 문구표(보종·칸별). AI가 쓴 줄은 쓰지 않는다(실행마다 달라졌다).
// 무엇에 대비한 보장인지만 말한다. 금액의 크기나 지급을 단정하는 말('받아요', '더 많이', '같은 금액', '물어 줘요')과 숫자는 쓰지 않는다
// (qa/purpose/parity.cjs가 모든 문구를 점검한다). 수술비 칸의 '1~5종'은 그 설계서의 종 구성에서 가져온 표기다.
export const EASY = {
  '태아·선천이상':'태어날 때 생길 수 있는 문제를 보장해요(태아 때만 가입 가능)',
  '산모·출산':'임신·출산 과정에서 엄마에게 생기는 일에 대비한 보장이에요',
  '어린이 특정질병':'아이에게 생기기 쉬운 큰 병과 감염병 진단에 대비한 보장이에요',
  '3대 진단비':'암·뇌·심장 질환 진단에 대비한 보장이에요(금액은 담보마다 달라요)',
  '암진단':'암 진단에 대비한 보장이에요(범위와 금액은 담보마다 달라요)',
  '뇌진단':'뇌 질환 진단에 대비한 보장이에요(범위는 담보 이름대로)',
  '심장진단':'심장 질환 진단에 대비한 보장이에요(범위는 담보 이름대로)',
  '수술비':'수술에 대비한 보장이에요(조건과 금액은 담보마다 달라요)',
  '입원·치료':'입원이나 치료에 대비한 보장이에요(조건은 담보마다 달라요)',
  '상해':'다쳐서 생긴 골절·화상·입원·수술에 대비한 보장이에요',
  '후유장해':'다치거나 아파서 장해가 남았을 때에 대비한 보장이에요',
  '사망':'사망했을 때 유족을 위한 보장이에요',
  '배상책임':'남(아래층 등)에게 피해를 줬을 때의 배상 책임에 대비해요',
  '간병인 사용일당':'간병인을 직접 쓴 날을 기준으로 하는 일당 보장이에요',
  '간병인 지원일당':'보험사가 간병인을 보내 주는 방식의 보장이에요',
  '요양병원 간병':'요양병원에 입원해 간병을 받을 때에 대비한 보장이에요',
  '간병·요양':'간호·간병 서비스나 오랜 요양이 필요할 때에 대비해요',
  '실손 급여':'건강보험이 되는 병원비 가운데 내가 낸 부분에 대한 보장이에요',
  '실손 비급여':'건강보험이 안 되는 병원비(비급여)에 대한 보장이에요',
  '교통사고처리지원금':'사고로 형사 합의가 필요할 때에 대비한 보장이에요',
  '변호사선임비용':'사고로 변호사가 필요할 때의 선임 비용에 대비해요',
  '벌금':'사고로 벌금이 나왔을 때에 대비한 보장이에요',
  '자동차부상치료비':'자동차 사고로 다쳤을 때 부상 등급에 따라 금액이 달라요',
  '면허·기타 운전자':'면허 정지·취소 같은 그 밖의 운전 관련 보장이에요',
  '건물':'집(건물)이 불에 타거나 부서진 피해에 대비한 보장이에요',
  '가재도구':'집 안 살림(가구·가전)의 피해에 대비한 보장이에요',
  '누수':'우리 집 배관이 새서 생긴 우리 집 수리비에 대비해요',
  '임시거주·풍수재·도난':'임시 거주비, 태풍·홍수, 도난 같은 생활 피해에 대비해요',
  '비용손해':'사고 뒤처리에 드는 비용에 대비한 보장이에요',
  '적립·환급':'만기·해지 때를 위해 따로 쌓는 적립 부분이에요'
};
// 보종에 따라 달리 쓰는 문구(없으면 위의 문구)
export const EASY_KIND = {
  '환급형':{'사망':'사망했을 때 유족을 위한 보장이에요(이 설계의 중심 보장)'},
  '화재·재물':{'배상책임':'남(아래층 등)에게 준 피해의 배상 책임에 대비해요'}
};
// 수술비 칸은 담보 구성에 따라: 종수술비(1~N종 묶음)가 있으면 종 범위를, N대·특정 수술비뿐이면 그 문구를 쓴다.
const EASY_SURGERY_SPECIAL = '정해진 질병·방법의 수술에 대비한 보장이에요';
// 보종 전체를 한마디로(표지의 '핵심 보장' 옆에 작게). 기준표에 문장이 있는 보종만.
export const KIND_LINE = {'운전자':'사고로 형사 문제가 생겼을 때의 합의금·변호사·벌금에 대비해요', '실손':'실제로 쓴 병원비를 정해진 기준에 따라 보장해요'};
/** 칸의 쉬운 한 줄(고정 문구표). key: 칸 이름 또는 '3대 진단비', units: 그 칸의 줄(수술비 칸의 종 범위를 읽는 데만 쓴다). */
export function easyOf(kind, key, units = []) {
  if (key === '수술비') {
    const ladder = units.find(u => u.kind === 'ladder' && u.items[0].grade?.endsWith('종'));
    if (ladder) return '수술 종류(' + ladder.low + '~' + ladder.top + '종)에 따라 금액이 달라요';
    if (units.length && units.every(u => surgeryKind(u) === '특정')) return EASY_SURGERY_SPECIAL;
  }
  return EASY_KIND[kind]?.[key] || EASY[key] || '';
}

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
const squeeze = value => String(value ?? '').replace(/\s+/g,'');
const nfkcSq = value => squeeze(String(value ?? '').normalize('NFKC'));

// ── 예전 분류(14개)와 담보명으로 칸 정하기: 예전 결과(v2)를 새 칸 체계로 옮길 때. 처리기의 refine_sec과 같은 규칙 ──
export function refineSec(cat, name, kind) {
  const n = nfkcSq(name), child = kind === '태아·어린이', has = (pattern, text = n) => new RegExp(pattern).test(text);
  if (cat === '3대진단비') {
    if (child && has('소아|어린이')) return '어린이 특정질병';
    if (has('뇌') && !has('종양|암')) return '뇌진단';
    if (has('심장|심근|허혈|심혈관|부정맥|심부전')) return '심장진단';
    return '암진단';
  }
  if (cat === '수술비') {
    if (child && has('선천이상|선천성')) return '태아·선천이상';
    if (child && has('^(?:일반)?상해|흉터')) return '상해';
    return '수술비';
  }
  if (cat === '입원·치료') {
    if (child) {
      if (has('신생아|저체중|미숙아|선천|주산기|인큐베이터')) return '태아·선천이상';
      if (has('^(?:일반)?상해|골절|화상|부식|깁스|부목|치아파절|스쿨존|교통')) return '상해';
      if (has('뇌성마비|장애|감염|수족구|로타|바이러스|ADHD|아토피|성조숙|소아|어린이|틱|언어|말더듬|성장|수막염|재생불량|가와사키|결핵|폐렴|천식|백일해|홍역|성홍열|중이염|뇌전증|자폐|발달')) return '어린이 특정질병';
      // 그 밖의 질병 진단비(양성뇌종양 등)도 어린이 설계에서는 어린이 특정질병 칸이다. 입원·통원·치료비·수술과 암·뇌혈관·심장 진단은 그대로 둔다.
      if (has('진단') && !has('입원|통원|치료|수술|일당|암|뇌혈관|뇌졸중|뇌출혈|심근|허혈|심혈관')) return '어린이 특정질병';
    }
    return '입원·치료';
  }
  if (cat === '태아·산모·신생아')
    return has('산모|임신|출산|유산|모성|분만|자궁|임산부|태반|양수') && !has('신생아|저체중|선천|출생|태아|다운') ? '산모·출산' : '태아·선천이상';
  if (cat === '간병') {
    const plain = n.replace(/\([^()]*제외\)/g,'');       // '(요양병원제외)'는 요양병원 담보가 아니다
    if (has('요양병원', plain)) return '요양병원 간병';
    if (has('간병인') && has('지원')) return '간병인 지원일당';
    if (has('간병인')) return '간병인 사용일당';
    return '간병·요양';
  }
  if (cat === '실손') return has('비급여') ? '실손 비급여' : '실손 급여';
  if (cat === '사망·후유장해') return has('후유|장해') ? '후유장해' : '사망';
  if (cat === '운전자') {
    if (child) return '상해';
    if (has('처리지원금|형사합의|합의금')) return '교통사고처리지원금';
    if (has('변호사')) return '변호사선임비용';
    if (has('벌금')) return '벌금';
    if (has('부상|상해등급')) return '자동차부상치료비';
    return '면허·기타 운전자';
  }
  if (cat === '화재·재물') {
    if (has('임시거주|풍수|지진|대설|태풍|도난|가전|유리')) return '임시거주·풍수재·도난';
    if (has('누수|급배수|누출|스프링클러')) return '누수';
    if (has('벌금|복구비|비용|잔존물|소방|위로금')) return '비용손해';
    if (has('가재|집기|동산')) return '가재도구';
    return '건물';
  }
  return SEC_CAT[cat] ? cat : '기타 특약';
}
// 받는 횟수 조건(예전 결과용: 담보명에 적힌 것만). 처리기의 RULE_MAP과 같은 규칙.
const RULES = [[/최초1회/, '최초 1회'], [/연간1회|연1회|매년1회|1년1회/, '1년 1회'], [/동일질병|동일한질병|하나의질병|1질병당/, '같은 병 1회'],
  [/1사고당|동일사고|동일한사고|하나의사고|매사고/, '같은 사고 1회'], [/매회|회당|시마다|때마다/, '매회']];
export function ruleLabel(text) {
  const t = squeeze(text);
  for (const [rx, label] of RULES) if (rx.test(t)) return label;
  return '';
}
// 받는 횟수 조건을 붙이지 않는 칸: 실손(통원 1회당 공제 같은 말은 '매회 지급'이 아니다)·납입면제·적립.
// '매회'·'같은 병 1회'·'같은 사고 1회'는 수술 담보에만 붙인다(다른 담보의 '1사고당'은 한도를 가리키는 말일 수 있다). 처리기의 name_rule과 같다.
export const NO_RULE_SECS = ['납입면제','실손 급여','실손 비급여','적립·환급'];
const SURGERY_RULES = ['매회','같은 병 1회','같은 사고 1회'];
export function nameRule(sec, name) {
  const label = ruleLabel(name);
  return NO_RULE_SECS.includes(sec) || (SURGERY_RULES.includes(label) && !(sec === '수술비' || squeeze(name).includes('수술'))) ? '' : label;
}

// ── 1종·2종…(1급·2급…)으로 나뉜 담보 묶음. 처리기의 ladder_groups와 같은 규칙 ──
const RANGE = /[([]?\s*(\d{1,2})\s*[-~∼～]\s*(\d{1,2})\s*(종|급)\s*[)\]]?/g;
/** 담보명의 종·급 표기('(1종)', '[14급]') → {n, unit, start, end}. '1-5종' 같은 범위 표기는 종 표기가 아니다. */
export function gradeOf(name) {
  const t = String(name ?? '');
  let found = null;
  for (const m of t.matchAll(/(\d{1,2})\s*(종|급)/g)) {
    const before = t.slice(0, m.index).trimEnd(), after = t.slice(m.index + m[0].length).trimStart();
    if (/[-~∼～\d]$/.test(before) || /^[-~∼～]\s*\d/.test(after)) continue;
    found = {n:Number(m[1]), unit:m[2], start:m.index, end:m.index + m[0].length};
  }
  return found;
}
function stripGrade(text, grade) {
  let t = String(text ?? '');
  const g = grade || gradeOf(t);
  if (g) {
    let a = g.start, b = g.end;
    if (a > 0 && '(['.includes(t[a - 1]) && b < t.length && ')]'.includes(t[b])) { a--; b++; }
    t = t.slice(0, a) + t.slice(b);
  }
  return t.replace(RANGE, '');
}
const familyKey = (name, grade) => stripGrade(name, grade).normalize('NFKC').replace(/[\s┗└ㄴ]+/g,'');
const bareAmount = display => { const d = String(display ?? ''); return d.length > 1 && d.endsWith('원') ? d.slice(0, -1) : d; };
const groupBase = short => stripGrade(short).replace(/\(\s*\)|\[\s*\]/g,'').trim().replace(/\s+/g,' ');
function autoShort(name) {
  let t = String(name ?? '').replace(/^\s*[\d.\-]+\s*/, '').replace(/\((?:건강고지|건강체할인형|보통약관|무배당|무)\)/g, '').trim().replace(/(?:담보|특별약관|특약)\s*$/, '');
  const head = t.split(/[(（[]/)[0].trim();
  if (head.length >= 3) t = head;
  return t.replace(/\s+/g,' ').trim().slice(0, 24);
}
/** 묶음 목록을 만들고 담보에 group·grade를 적는다. 종 번호가 둘 이상 서로 달라야 묶음이다. */
export function ladderGroups(coverages) {
  const fam = new Map();
  for (const c of coverages) {
    c.group = null; c.grade = null;
    const g = gradeOf(c.name);
    if (!g) continue;
    const key = [c.sec, Boolean(c.other), g.unit, familyKey(c.name, g)].join('|');
    if (!fam.has(key)) fam.set(key, {sec:c.sec, unit:g.unit, rows:[]});
    fam.get(key).rows.push({n:g.n, c});
  }
  const groups = [];
  for (const {sec, unit, rows} of fam.values()) {
    const numbers = [...new Set(rows.map(r => r.n))].sort((a,b) => a - b);
    if (numbers.length < 2) continue;
    rows.sort((a,b) => a.n - b.n || a.c.i - b.c.i);
    let span = null;
    for (const {c} of rows) {
      const m = [...String(c.name).matchAll(RANGE)].find(x => x[3] === unit);
      if (m) { span = [Number(m[1]), Number(m[2])]; break; }
    }
    const from = span && span[0] <= span[1] ? span : [numbers[0], numbers.at(-1)];
    const want = Array.from({length:from[1] - from[0] + 1}, (_,k) => from[0] + k);
    const ok = numbers.join() === want.join() && rows.length === numbers.length;
    let base = '';
    for (const {c} of rows) { const s = groupBase(c.short); if (squeeze(s).length >= 2) { base = s; break; } }
    base ||= autoShort(stripGrade(rows[0].c.name)) || rows[0].c.short;
    const rules = new Set(rows.map(r => r.c.pay_rule || ''));
    groups.push({id:'', sec, unit, name:base + ' ' + numbers[0] + '~' + numbers.at(-1) + unit, grades:rows.map(r => r.n), range:span, ok,
      items:rows.map(r => r.c.i), rule:rules.size === 1 ? [...rules][0] : '', rows});
  }
  groups.sort((a,b) => Math.min(...a.items) - Math.min(...b.items));
  groups.forEach((g,k) => {
    g.id = 'g' + (k + 1);
    for (const {n, c} of g.rows) { c.group = g.id; c.grade = n + g.unit; }
    delete g.rows;
  });
  return groups;
}
const ladderSteps = (rows, unit) => rows.map(r => r.n + unit + ' ' + bareAmount(r.c.display));
const ladderText = (rows, unit, rule, short) => {
  const steps = ladderSteps(rows, unit);
  return ((short || steps.length > 6) && steps.length > 1 ? steps[0] + ' ~ ' + steps.at(-1) : steps.join(' · ')) + (rule ? ' · ' + rule : '');
};

// ── 결과를 새 칸 체계로 본 모습(v3는 처리기가 정한 칸 그대로, v2는 분류와 담보명으로 칸을 정한다) ──
const views = new WeakMap();
export function view(result) {
  let v = views.get(result);
  if (v) return v;
  const kind = KINDS.includes(result.kind?.name) ? result.kind.name : BY_NAME.get(result.purpose?.name)?.kind || '건강';
  const legacy = !(result.v >= 3);
  const coverages = (result.coverages || []).map((c,i) => {
    const sec = SEC_CAT[c.sec] ? c.sec : refineSec(CATS.includes(c.cat) ? c.cat : '기타 특약', c.name, kind);
    // early: 상품 만기보다 일찍 끝나는 담보(처리기가 정한다. 그 값이 없는 예전 결과는 만기 표시가 있는 주피보험자 담보) · twin: 이름이 비슷한데 가르는 조건이 없는 담보
    return {...c, i, sec, other:Boolean(c.other), pay_rule:c.pay_rule ?? nameRule(sec, c.name), end_note:c.end_note || '', tags:c.tags || [],
      early:c.early ?? Boolean(c.end_note && !c.other), twin:Boolean(c.twin)};
  });
  v = {kind, legacy, coverages, groups:ladderGroups(coverages), services:result.services || []};
  views.set(result, v);
  return v;
}

// ── 표지·핵심 담보의 한 줄 단위 ──
const isBase = c => /기본계약|주계약|주보험/.test(c.name || '');
/** 묶음(1종~N종)은 한 줄, 그 밖에는 담보 하나가 한 줄. 두 번째 피보험자의 담보는 넣지 않는다. */
function coverUnits(v, secs, list = v.coverages) {
  const byId = new Map(), units = [];
  for (const c of list) {
    if (!secs.includes(c.sec) || c.other) continue;
    if (c.group) {
      if (!byId.has(c.group)) { byId.set(c.group, {kind:'ladder', sec:c.sec, i:c.i, items:[], group:c.group}); units.push(byId.get(c.group)); }
      byId.get(c.group).items.push(c);
    } else units.push({kind:'one', sec:c.sec, i:c.i, items:[c], group:null});
  }
  for (const u of units) {
    u.premium = u.items.reduce((n,c) => n + premiumOf(c), 0);
    u.value = Math.max(...u.items.map(amountOf));
    u.base = u.items.some(isBase);
    u.renewal = u.items.some(c => c.renewal);
    const ends = new Set(u.items.map(c => c.end_note || ''));
    u.end = ends.size === 1 ? [...ends][0] : '';
    u.early = Boolean(u.end) && u.items.every(c => c.early);
    u.twin = u.items.some(c => c.twin);
    if (u.kind === 'ladder') {
      const group = v.groups.find(g => g.id === u.group), unit = (u.items[0].grade || '').slice(-1) || '종';
      const rows = u.items.map(c => ({n:Number(String(c.grade || '0').replace(/\D/g,'')) || 0, c})).sort((a,b) => a.n - b.n || a.c.i - b.c.i);
      const rules = new Set(u.items.map(c => c.pay_rule || ''));
      u.rule = rules.size === 1 ? [...rules][0] : '';
      u.name = group?.name || groupBase(u.items[0].short) + ' ' + rows[0].n + '~' + rows.at(-1).n + unit;
      u.amount = ladderText(rows, unit, u.rule, false);
      u.brief = ladderText(rows, unit, u.rule, true);
      u.full = ladderSteps(rows, unit).join(' · ') + (u.rule ? ' · ' + u.rule : '');     // 전체 보장 목록에는 종(급)을 줄이지 않고 모두 적는다
      u.steps = ladderSteps(rows, unit);
      u.low = rows[0].n; u.top = rows.at(-1).n;
      u.tags = [u.end, ...new Set(u.items.flatMap(c => c.tags || []))].filter(Boolean);
    } else {
      const c = u.items[0];
      u.rule = c.pay_rule || '';
      u.name = c.short || c.name;
      u.amount = u.brief = u.full = c.display;
      u.tags = [c.end_note, c.pay_rule, ...(c.tags || [])].filter(Boolean);
    }
  }
  return units;
}
// 수술비 칸의 하위 구분(기준표 2번): 종수술비(1~N종 묶음) / 일반 수술비 / N대·특정 수술비. 이름의 '○○제외'는 빼고 본다. 처리기의 surgery_kind와 같다.
const SURGERY_SPECIAL = /\d+대|N대|특정|로봇|다빈치|인공관절|이식|개흉|개두|심장|관상동맥|탈장|충수|치핵|제왕절개|백내장|인공와우/;
// 일반 수술비: 질병·상해 수술이면 받는 담보의 이름('질병수술비', '상해수술', '수술비'). 그 밖의 말이 앞에 붙으면('호흡기관련질병수술', '암수술비') 특정 수술비로 본다.
const SURGERY_PLAIN = /^[\d.]*(?:갱신형|비갱신형|간편|무배당|일반)*(?:질병|상해|재해|질병상해|상해질병|질병및상해|상해및질병|일반상해|교통상해)?(?:입원|통원|외래)?수술(?:비|급여금|위로금|보험금)?[IVX0-9]*(?:담보|특약)*$/;   // 판 번호(Ⅱ → II)는 이름 끝이나 '담보' 앞에 붙는다
// 뜻을 좁히지 않는 괄호 설명(제외·포함·받는 횟수·종/급·갱신 등). 이런 말이 없는 괄호 설명('(백내장)')은 대상을 좁히는 말로 본다.
const NEUTRAL_PIECE = /제외|포함|매회|회당|회한|\d|지급|한도|갱신|기본|무배당|만기|납$|고지|가입|할인|표준|실속|일반형|선택형|체증|체감|약관|plus|플러스|^(?:질병|상해|재해|질병상해|상해질병|무)$/i;
export function surgeryKind(unit) {
  if (unit.kind === 'ladder') return '종';
  const name = squeeze(String(unit.items[0].name ?? '').normalize('NFKC'));
  if (SURGERY_SPECIAL.test(name.replace(/[([][^()[\]]*제외[)\]]/g, ''))) return '특정';
  if ([...name.matchAll(/[([]([^()[\]]*)[)\]]/g)].some(m => m[1] && !NEUTRAL_PIECE.test(m[1]))) return '특정';
  return SURGERY_PLAIN.test(name.replace(/[([][^()[\]]*[)\]]/g, '')) ? '일반' : '특정';
}
/** 한 칸 안의 순서(프로그램 규칙): 가입금액이 큰 순, 같으면 원문 순서. 보험료나 AI 판단은 쓰지 않는다(실행마다 같은 순서가 나오게).
 *  수술비 칸만 하위 구분이 보이게: 종수술비 사다리(가입금액 큰 순) → 일반 수술비의 대표 → N대·특정 수술비의 대표 → 나머지(가입금액 큰 순). 처리기의 rank_units와 같다. */
function rankUnits(units, sec) {
  const order = [...units].sort((a,b) => b.value - a.value || a.i - b.i);
  if (sec === '수술비') {
    const ladders = order.filter(u => u.kind === 'ladder'), rest = order.filter(u => u.kind !== 'ladder');
    const heads = ['일반','특정'].map(kind => rest.find(u => surgeryKind(u) === kind)).filter(Boolean);
    return [...ladders, ...heads, ...rest.filter(u => !heads.includes(u))];
  }
  return order;
}
// 칸마다 대표 하나씩 먼저(한 칸이 자리를 다 차지하지 않게), 남는 자리는 칸을 가리지 않고 순위대로.
function pickKey(lists, max) {
  const heads = lists.map(list => list[0]).filter(Boolean);
  return [...heads, ...rankUnits(lists.flatMap(list => list.slice(1)))].slice(0, Math.max(0, max));
}
function sectionUnits(v, section, list) {
  const lists = section.map(sec => rankUnits(coverUnits(v, [sec], list), sec)).filter(l => l.length);
  return lists.length <= 1 ? lists[0] || [] : pickKey(lists, 1e6);
}
/** 그 목적의 표지 칸 가운데 이 설계서에 담보가 있는 것(순서대로). coreOnly면 핵심 칸만. */
function purposeSections(result, name, coreOnly = false) {
  const v = view(result), purpose = BY_NAME.get(purposeName(result, name));
  return purpose.secs.map((section,k) => ({section, core:k < purpose.core, label:sectionLabel(section), units:sectionUnits(v, section)}))
    .filter(s => s.units.length && (!coreOnly || s.core));
}
/** 그 목적의 핵심 칸 이름(이 설계서에 담보가 있는 것만). 처리기의 core_secs와 같다. */
export function keyCats(result, name) {
  const v = view(result), purpose = BY_NAME.get(purposeName(result, name));
  const have = new Set(v.coverages.filter(c => !c.other).map(c => c.sec));
  return purpose.secs.slice(0, purpose.core).flat().filter(sec => have.has(sec));
}
/** 핵심 담보(메일 본문·결과 화면 목록용): 핵심 칸마다 대표 하나씩 먼저, 그다음은 순위대로. 처리기의 key_units와 같은 규칙. */
export function keyItems(result, name, max = 8) {
  return pickKey(purposeSections(result, name, true).map(s => s.units), max)
    .map(u => ({short:u.name, display:u.brief, renewal:u.renewal, name:u.items.map(c => c.name).join(', '), tags:u.tags}));
}
/** 목적 선택 목록: 그 목적의 핵심 칸에 담보(또는 환급률 표)가 있는지와 함께. */
export function purposeChoices(result) {
  const v = view(result);
  return PURPOSES.map(p => {
    const core = p.secs.slice(0, p.core).flat();
    const count = v.coverages.filter(c => !c.other && core.includes(c.sec)).length;
    const refund = p.name === '환급형' && Boolean(refundView(result));
    return {name:p.name, line:p.line, count, available:count > 0 || refund || p.name === result.purpose?.name};
  });
}
/** 전체 담보를 칸별로(설계사 화면의 목록). 칸 순서는 칸 목록 순서, 핵심 칸 표시와 보험료 비중(막대 길이 전용)을 함께. */
export function secList(result, name) {
  const v = view(result), core = keyCats(result, name);
  const total = v.coverages.reduce((n,c) => n + premiumOf(c), 0);
  return SECS.filter(sec => v.coverages.some(c => c.sec === sec)).map(sec => {
    const list = v.coverages.filter(c => c.sec === sec);
    return {sec, label:secLabel(sec), core:core.includes(sec), share:total ? list.reduce((n,c) => n + premiumOf(c), 0) / total : 0, list};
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

// ── 이름 줄이기(표지처럼 자리가 좁은 곳): 괄호 조각을 통째로 뗀다. 처리기의 fit_name과 같은 규칙 ──
const PIECE = /[([][^()[\]]*[)\]]/g, KEEP_PIECE = /제외|체증|요양병원|\d\s*[종급]/;
/** 이름을 limit자 안으로. 괄호 중간에서 자르지 않고, 뜻을 바꾸지 않는 괄호 조각을 뒤에서부터 통째로 뗀다('○○제외'·체증·요양병원·종/급 표기는 끝까지 남긴다).
 *  cut이 false면 조각을 떼는 데서 멈춘다(그래도 길면 긴 채로 둔다 — 글자를 잘라 뜻이 달라지는 일이 없게, 그리는 쪽이 글자 크기로 맞춘다). */
export function fitName(text, limit = 40, cut = true) {
  let t = String(text ?? '').replace(/\s+/g,' ').trim();
  if (t.length <= limit) return t;
  for (const m of [...t.matchAll(PIECE)].reverse()) {
    if (t.length <= limit) break;
    if (!KEEP_PIECE.test(m[0])) t = (t.slice(0, m.index) + t.slice(m.index + m[0].length)).replace(/\s+/g,' ').trim();
  }
  if (t.length <= limit || !cut) return t;
  const keep = [...t.matchAll(PIECE)].map(m => m[0]).filter(x => KEEP_PIECE.test(x));
  let rest = t;
  for (const piece of keep) rest = rest.replace(piece, '');
  rest = rest.replace(/\s+/g,' ').trim();
  let cutText = rest.slice(0, Math.max(8, limit - keep.reduce((n,x) => n + x.length, 0)));
  const open = Math.max(cutText.lastIndexOf('('), cutText.lastIndexOf('['));
  if (open > Math.max(cutText.lastIndexOf(')'), cutText.lastIndexOf(']'))) cutText = cutText.slice(0, open);
  return (cutText.trim() + keep.join('')).slice(0, limit + 20);
}

// ── 표지 ──
const COVER_NAME = 26;      // 표지의 담보 이름은 덜 중요한 괄호 설명을 떼어 이 글자 수 안팎으로(금액과 한 줄에 놓인다)
// 괄호 설명만 떼고 글자는 자르지 않는다. 그래도 아주 길 때(44자 초과)만 마지막 수단으로 자른다(제외·체증 같은 조각은 그때도 남는다).
const coverName = (name, limit = COVER_NAME) => { const t = fitName(name, limit, false); return t.length > 44 ? fitName(name, 44) : t; };
/** 표지에 적힌 담보 이름(shown)이 이 담보(전체 이름 full)를 가리키는가. 표지의 이름은 괄호 설명을 덜어 낸 이름일 수 있다. */
export const sameCoverName = (full, shown) => full === shown || [COVER_NAME, 18].some(limit => coverName(full, limit) === shown);
/** 표지에 적는, 전체 보장 목록 장을 가리키는 말. count: 함께 내보내는 목록 장 수(표지가 1장이므로 2장부터). 목록 장이 없으면 빈 글. */
export const listNoteOf = count => count > 0 ? '전체 목록 ' + Array.from({length:count}, (_,i) => i + 2).join('·') + '장' : '';
const unitItem = (u, compact) => ({name:coverName(u.name, compact ? 18 : COVER_NAME), amount:compact ? u.brief : u.amount, renewal:u.renewal,
  tags:compact ? u.tags.slice(0, 1) : u.tags, ladder:!compact && u.kind === 'ladder'});
/** 상품 만기보다 일찍 끝나는 보장을 끝나는 때별로 묶은 조각들('저체중아입원일당 외 2개 1년', '뇌성마비진단 6세까지' …).
 *  대표가 아닌 담보도 모두 센다. 기간(○년)이 짧은 것부터, 그다음 나이(○세)가 이른 것부터. */
export function earlyParts(result) {
  const v = view(result), byEnd = new Map();
  for (const u of coverUnits(v, SECS)) if (u.early) (byEnd.get(u.end) || byEnd.set(u.end, []).get(u.end)).push(u);
  const rank = label => { const n = Number((label.match(/\d+/) || [0])[0]); return [/년/.test(label) ? 0 : 1, n]; };
  return [...byEnd.entries()].sort((a,b) => rank(a[0])[0] - rank(b[0])[0] || rank(a[0])[1] - rank(b[0])[1])
    .map(([end, units]) => coverName(units[0].name, 16) + (units.length > 1 ? ' 외 ' + (units.length - 1) + '개' : '') + ' ' + end);
}
/** 표지에 담을 내용(줄이기 전의 전체).
 *  sections: 보종 기준의 칸(순서대로, 핵심 칸 표시) · extras: 함께 넣은 보장(납입면제·부모 담보는 앞에 고정) · others: 기타 특약 수
 *  steps: 보험료 단계(바뀌는 이유는 원문 글자가 확인된 것만) · early: 일찍 끝나는 보장 조각들 · facts: 알아둘 조건
 *  refund: 환급률 줄 · caution: 환급형의 해지 주의 한 줄(원문 근거가 있을 때만) */
export function coverModel(result, name) {
  const v = view(result), applied = purposeName(result, name), purpose = BY_NAME.get(applied);
  const sections = purposeSections(result, applied).map(s => ({...s, easy:easyOf(v.kind, s.section.length > 1 ? '3대 진단비' : s.section[0], s.units)}));
  const inPurpose = new Set(purpose.secs.flat());
  const line = (label, units, extra = {}) => ({label, items:units.map(u => unitItem(u, true)), count:units.length, ...extra});
  const extras = [];
  // 납입면제는 금액 대신 '있음'으로 이름을 보여 준다(납입지원은 이름 그대로).
  const waiver = coverUnits(v, ['납입면제']);
  if (waiver.length) {
    const has = waiver.some(u => /면제/.test(u.items[0].name)), support = waiver.filter(u => !/면제/.test(u.items[0].name));
    extras.push({label:'납입면제', pin:true, count:waiver.length, show:9,
      items:[...(has ? [{name:'보험료 납입면제 있음', amount:'', renewal:false, tags:[]}] : []), ...support.map(u => ({name:coverName(u.name, 18), amount:'', renewal:false, tags:[]}))]});
  }
  // 두 번째 피보험자의 담보는 따로(어린이·태아 설계에서는 '부모 담보')
  const other = v.coverages.filter(c => c.other);
  if (other.length) {
    const units = rankUnits(coverUnits({...v, coverages:other.map(c => ({...c, other:false}))}, SECS));
    extras.push(line(v.kind === '태아·어린이' ? '부모 담보' : '다른 피보험자 담보', units, {pin:true, show:2}));
  }
  // 그 밖의 칸: 기본계약(의무)을 먼저, 그다음은 칸 목록 순서(보험료 비중처럼 흔들릴 수 있는 값으로 줄을 세우지 않는다)
  const rest = SECS.filter(sec => !inPurpose.has(sec) && !['납입면제','기타 특약'].includes(sec)).map(sec => ({sec, units:rankUnits(coverUnits(v, [sec]), sec)})).filter(g => g.units.length)
    .sort((a,b) => Number(b.sec === '기본계약(의무)') - Number(a.sec === '기본계약(의무)'));
  for (const g of rest) extras.push(line(secLabel(g.sec), g.units));
  // 금액 없는 서비스·제도성 특약(대리청구인지정, 보험료자동납입 등)은 보장이 아니어서 고객 표지에는 넣지 않는다(전체 보장 목록의 맨 끝 한 줄에만 적는다).
  const refund = applied === '환급형' ? refundView(result) : null;
  const steps = (result.cover?.premium_steps || []).map(s => ({label:s.label, amount:s.display, why:s.why || ''}));
  // 환급형의 해지 주의 한 줄은 원문에 그 근거(무·저해지 표기 등)가 있을 때만 쓴다. 쓰면 같은 뜻의 '알아둘 조건'(해지)은 겹쳐 적지 않는다.
  const caution = refund && result.lapse ? '납입 중 해지하면 돌려받는 돈이 적어요' : '';
  return {name:applied, kind:v.kind, headline:purpose.line, lead:KIND_LINE[purpose.kind] || '', sections, extras, others:coverUnits(v, ['기타 특약']).length,
    steps:steps.length >= 2 ? steps : [], early:earlyParts(result),
    facts:(result.facts || []).filter(f => f.text && !(caution && f.kind === '해지')).map(f => f.text), refund, caution};
}
/** 표지 그림 상태. 자리가 모자라면 caps를 줄여 다시 만든다.
 *  rows: 칸마다 보여 줄 줄 수 · folded: 뒤에서부터 접어 '함께 넣은 보장'의 한 줄로 내릴 칸 수 · extras: 함께 넣은 보장 줄 수 · facts: 알아둘 조건 줄 수
 *  early: '일찍 끝나는 보장' 한 줄에 적을 조각 수(모자라면 끝에 '등') · dense: 줄을 촘촘하게 · tight: 머리(목적·보험료)를 낮게 · toc: '함께 펼쳐 볼 쪽' 줄
 *  skipFacts: 표지에 온전히 들어가지 않아 싣지 않을 조건(글)
 *  base.listNote: 전체 보장 목록 장을 가리키는 말('전체 목록 2장'). 줄인 담보가 있는 칸의 '외 N개' 옆에 적는다. */
export function coverState(model, base, {rows = 2, folded = 0, extras = 4, facts = 2, subs = 3, early = 99, dense = false, tight = false, toc = true, skipFacts = []} = {}) {
  const open = model.sections.slice(0, model.sections.length - folded), shut = model.sections.slice(model.sections.length - folded);
  const count = i => Array.isArray(rows) ? rows[i] ?? 1 : rows;
  const pinned = model.extras.filter(g => g.pin), loose = model.extras.filter(g => !g.pin);
  // 접은 칸도 두 개까지는 이름과 금액을 보여 준다(대표 하나만 보이면 그 칸 전체의 금액처럼 읽힌다)
  const lines = [...pinned, ...shut.map(s => ({label:s.label, items:s.units.map(u => unitItem(u, true)), count:s.units.length, show:2})), ...loose];
  const kept = lines.slice(0, extras), cutLines = lines.slice(extras);
  const parts = (model.early || []).slice(0, Math.max(0, early));
  const earlyLine = parts.length ? '일찍 끝나는 보장: ' + parts.join(' · ') + (parts.length < (model.early || []).length ? ' 등' : '') : '';
  // 알아둘 조건: 앞에서부터 facts개. 표지의 두 줄에 온전히 들어가지 않는 조건(skipFacts)은 건너뛴다(말줄임표로 줄여 싣지 않는다).
  // 싣지 못한 조건의 수(factsMore)는 '외 N개 · 전체 목록 2장'으로 알린다 — 전체 보장 목록 장에는 모든 조건이 온전히 적혀 있다.
  const shownFacts = model.facts.filter(text => !skipFacts.includes(text)).slice(0, facts);
  return {...base, toc:toc ? base.toc || [] : [], layout:'purpose', purpose:model.headline, lead:model.lead, steps:model.steps, dense, tight,
    groups:open.map((s,i) => ({label:s.label, easy:s.easy, items:s.units.slice(0, count(i)).map(u => unitItem(u, false)), more:Math.max(0, s.units.length - count(i))})),
    early:earlyLine,
    facts:shownFacts, factsMore:model.facts.length - shownFacts.length,
    extras:kept.map(g => ({label:g.label, items:g.items.slice(0, g.show || 1), more:Math.max(0, g.items.length - (g.show || 1))})),
    others:model.others + cutLines.reduce((n,g) => n + g.count, 0),
    refund:model.refund ? {line:model.refund.line, rate:model.refund.rate, basis:model.refund.basis, subs:model.refund.subs.slice(0, subs)} : null,
    caution:model.caution};
}
/** 한 칸에 보여 줄 줄 수의 범위. 대표 하나만 크게 보이면 그 칸 전체의 금액처럼 읽히므로, 담보가 둘 이상인 칸은 적어도 둘을 보인다.
 *  상한은 칸 수가 적을수록 많이: 핵심 칸은 1~2칸 5줄·3~4칸 4줄·그보다 많으면 3줄, 핵심이 아닌 칸은 3줄(칸이 여섯 이상이면 2줄). */
export function coverLeast(model, i) {
  const s = model.sections[i];
  // 칸을 합쳐 보여 주는 묶음(암·뇌·심장 = 3대 진단비)은 칸마다 하나씩 보이게 셋까지
  return Math.min(s.section.length > 1 ? new Set(s.units.map(u => u.sec)).size : 2, s.units.length);
}
export function coverMost(model, i) {
  const n = model.sections.length, s = model.sections[i];
  const most = s.core ? (n <= 2 ? 5 : n <= 4 ? 4 : 3) : n <= 5 ? 3 : 2;
  return Math.min(most, s.units.length);
}
/** 표지의 숫자를 가져온 원문 쪽(나란히 보기에서 표지 옆에 보여 준다). */
export function coverSources(result, state, name) {
  const pages = new Set();
  const add = n => { if (Number.isInteger(n) && n > 0) pages.add(n); };
  add(result.cover?.premium?.page);
  if (state?.steps?.length) for (const s of result.cover?.premium_steps || []) add(s.page);
  const shown = new Set([...(state?.groups || []), ...(state?.extras || [])].flatMap(g => g.items.map(i => i.name + '|' + i.amount)));
  const v = view(result);
  for (const u of [...coverUnits(v, SECS), ...coverUnits({...v, coverages:v.coverages.filter(c => c.other).map(c => ({...c, other:false}))}, SECS)])
    if ([COVER_NAME, 18].some(limit => shown.has(coverName(u.name, limit) + '|' + u.amount) || shown.has(coverName(u.name, limit) + '|' + u.brief))) for (const c of u.items) add(c.page);
  if (state?.refund) for (const n of refundView(result)?.pages || []) add(n);
  if (!pages.size) for (const o of result.output_pages || []) add(o.page);
  return [...pages].sort((a,b) => a - b);
}

// ── 전체 보장 목록(표지 다음 장) ──
/** 고객에게 보내는 '전체 보장 목록' 장에 담을 내용. 표지의 '외 N개'에 가려진 담보까지 하나도 빼지 않고 칸별로 적는다.
 *  sections: [{label, count(원문 담보 수), rows:[{name, amount, tags, renewal, ladder, twin, count}]}] — 그 목적의 표지 칸 순서 → 나머지 칸 → 부모 담보 → 납입면제.
 *  1종~N종 묶음은 사다리 한 줄(종을 줄이지 않고 모두 적는다). 납입면제는 금액 대신 '있음'. 서비스 특약은 맨 끝 한 줄(개수만).
 *  total: 줄에 담긴 원문 담보 수의 합 = 결과의 담보 수. twins: 이름이 비슷한데 가르는 조건이 원문에 없는 담보가 있는가(주석 한 번). */
export function listModel(result, name) {
  const v = view(result), applied = purposeName(result, name), purpose = BY_NAME.get(applied);
  // 알아둘 조건(3차 수정): 표지에는 두 줄에 들어가는 조건 몇 개만 실리므로, 이 장에 모든 조건을 줄을 바꿔 온전히 적는다.
  // 한 담보에 걸린 조건(cov — 처리기가 붙인 담보 번호)은 그 담보의 줄 아래에(담보 이름을 뺀 글 note), 나머지는 목록 끝 '알아둘 조건'에.
  // 예전 결과(cov·note 없음)의 조건은 모두 목록 끝에 적는다.
  const notesOf = new Map(), loose = [];
  for (const f of (result.facts || []).filter(f => f && f.text)) {
    if (Number.isInteger(f.cov) && v.coverages[f.cov]) (notesOf.get(f.cov) || notesOf.set(f.cov, []).get(f.cov)).push(f.note || f.text);
    else loose.push(f.text);
  }
  const row = (u, {waiver = false} = {}) => ({name:u.name, amount:waiver && /면제/.test(u.items[0].name) ? '있음' : u.full, renewal:u.renewal,
    tags:u.tags, ladder:u.kind === 'ladder', twin:u.twin, count:u.items.length, notes:u.items.flatMap(c => notesOf.get(c.i) || [])});
  const order = [...new Set([...purpose.secs.flat(), ...SECS])].filter(sec => sec !== '납입면제');
  const sections = [];
  for (const sec of order) {
    const units = rankUnits(coverUnits(v, [sec]), sec);
    if (units.length) sections.push({label:secLabel(sec), sec, rows:units.map(u => row(u))});
  }
  const other = v.coverages.filter(c => c.other);
  if (other.length) {
    const units = rankUnits(coverUnits({...v, coverages:other.map(c => ({...c, other:false}))}, SECS));
    sections.push({label:v.kind === '태아·어린이' ? '부모 담보' : '다른 피보험자 담보', sec:'', rows:units.map(u => row(u))});
  }
  const waiver = coverUnits(v, ['납입면제']);
  if (waiver.length) sections.push({label:'납입면제', sec:'납입면제', rows:waiver.map(u => row(u, {waiver:true}))});
  for (const s of sections) s.count = s.rows.reduce((n,r) => n + r.count, 0);
  const cover = result.cover || {}, total = sections.reduce((n,s) => n + s.count, 0);
  // 대조에 실패해 목록에서 뺀 담보가 있으면 그 수를 목록에 적는다(고객이 '전부'라고 읽지 않게). 처리기가 실제로 뺀 행의 수만 쓴다:
  // AI가 센 '원문 담보 수'는 틀릴 수 있어 고객용 글에는 쓰지 않는다(그 차이는 설계사 화면의 '담보 개수 확인 필요'로만 알린다).
  const dropped = (result.check?.failed || []).filter(f => f.kind === '담보').length;
  const short = dropped > 0 ? {missing:dropped} : null;
  // 보험료가 바뀌는 이유(원문 글자가 확인된 것): 표지에는 한 줄에 들어갈 때만 실리므로 여기에도 온전히 적는다.
  const reasons = (cover.premium_steps || []).filter(step => step.why).map(step => '보험료 ' + step.label + ': ' + step.why);
  return {name:applied, kind:v.kind, product:cover.product || '', sections, services:v.services.length, total, short, facts:loose, reasons,
    grouped:sections.some(s => s.rows.some(r => r.ladder)), twins:sections.some(s => s.rows.some(r => r.twin))};
}
// ── 표지 편집에서 고친 담보 금액을 전체 보장 목록에도 ──
const STEP = /^(\d+)\s*(종|급)\s+(.+)$/;
const stepsOf = text => new Map(String(text ?? '').split(/ · | ~ /).map(piece => piece.trim().match(STEP)).filter(Boolean).map(m => [m[1] + m[2], m[3].trim()]));
/** 사다리 글('1종 20만 · 2종 50만 · … · 매회')에서, 표지에서 고친 종(급)의 금액만 같은 값으로 바꾼다. 바뀐 것이 없으면 null. */
function ladderSync(full, from, to) {
  const before = stepsOf(from), after = stepsOf(to);
  let any = false;
  const out = String(full ?? '').split(' · ').map(piece => {
    const m = piece.trim().match(STEP), key = m && m[1] + m[2];
    if (!m || !before.has(key) || !after.has(key) || before.get(key) === after.get(key) || m[3].trim() !== before.get(key)) return piece;
    any = true;
    return key + ' ' + after.get(key);
  }).join(' · ');
  return any ? out : null;
}
/** 표지 편집 전후(before·after: 표지 상태의 groups·extras)를 견줘, 같은 이름의 담보인데 금액 글자가 달라진 것을 전체 보장 목록(model)의 같은 담보에도 옮긴다.
 *  목록 장은 손으로 고치지 않으므로, 표지에서 고친 값이 목록과 어긋나지 않게 하려는 것이다. 표지의 금액은 저장할 때 원문에 있는 숫자인지 확인한 값이다.
 *  model은 그 자리에서 고치고, 바뀐 담보 이름들을 돌려준다(없으면 빈 배열). */
export function syncListAmounts(model, before, after) {
  const items = state => [...(state?.groups || []), ...(state?.extras || [])].flatMap(g => g.items || []);
  const old = new Map();
  for (const item of items(before)) if (item.name && !old.has(item.name)) old.set(item.name, item.amount || '');
  const changed = [];
  for (const item of items(after)) {
    const from = old.get(item.name), to = item.amount || '';
    if (from === undefined || from === to || !to) continue;
    for (const sec of model.sections || []) for (const row of sec.rows) {
      if (!sameCoverName(row.name, item.name)) continue;
      const next = row.ladder ? ladderSync(row.amount, from, to) : row.amount === from ? to : null;
      if (next && next !== row.amount) { row.amount = next; changed.push(row.name); }
    }
  }
  return changed;
}
/** 전체 보장 목록의 숫자를 가져온 원문 쪽(나란히 보기에서 목록 장 옆에 보여 준다): 담보가 적힌 쪽 모두. */
export function listSources(result) {
  return [...new Set(view(result).coverages.map(c => c.page).filter(n => Number.isInteger(n) && n > 0))].sort((a,b) => a - b);
}

// ── 핵심 쪽과 형광펜 ──
const overlap = (a, b) => a && b && Math.abs(a.y + a.h / 2 - (b.y + b.h / 2)) < Math.max(a.h, b.h) * .8 && a.x < b.x + b.w && b.x < a.x + a.w;
const ROLE_TITLE = {'가입담보':'가입담보', '환급금':'해약환급금', '보장설명':'보장 내용', '계약사항':'계약사항'};
// 메모: 담보 이름과 금액(끝나는 시점이 다르면 함께). 묶음은 첫 종과 끝 종의 금액을 줄을 나눠 적는다(메모 칸이 좁아 낱말이 갈리지 않게).
const memoOf = u => u.kind === 'ladder' ? u.name + '\n' + (u.steps.length > 1 ? u.steps[0] + ' ~\n' + u.steps.at(-1) : u.steps[0]) + (u.end ? ' (' + u.end + ')' : '')
  : coverName(u.name) + ' ' + u.amount + (u.renewal ? ' (갱신)' : '') + (u.end ? ' (' + u.end + ')' : '');
/** 핵심 쪽 고르기(프로그램 규칙) = 칸 우선순위 + 담보 쪽 번호. AI가 고른 쪽은 쓰지 않는다(실행마다 달라졌다).
 *  그 목적의 표지 칸을 순서대로 돌며, 그 칸의 담보가 가장 많이 적힌 쪽(같으면 앞쪽)을 하나씩 고른다. 자리가 남으면 칸마다 그다음으로 많은 쪽을 같은 순서로 더한다.
 *  환급형은 환급률 표의 쪽이 맨 먼저다. 반환: [{page, section}]. 처리기의 rule_pages와 같은 규칙. */
export function rulePages(result, name, limit = MAX_PAGES) {
  const v = view(result), applied = purposeName(result, name), purpose = BY_NAME.get(applied), last = result.pages || Infinity;
  const refund = applied === '환급형' ? refundView(result)?.pages || [] : [], chosen = [];
  const add = (page, section) => { if (Number.isInteger(page) && page >= 1 && page <= last && chosen.length < limit && !chosen.some(x => x.page === page)) chosen.push({page, section}); };
  for (const page of refund.slice(0, 1)) add(page, null);
  const ranked = purpose.secs.map(section => {
    const count = new Map();
    for (const c of v.coverages) if (section.includes(c.sec) && !c.other) count.set(c.page, (count.get(c.page) || 0) + 1);
    return {section, pages:[...count.keys()].sort((a,b) => count.get(b) - count.get(a) || a - b)};
  });
  for (let depth = 0; chosen.length < limit && ranked.some(r => r.pages.length > depth); depth++)
    for (const r of ranked) if (r.pages.length > depth) add(r.pages[depth], r.section);
  for (const page of refund.slice(1)) add(page, null);
  return chosen;
}
/** 핵심 쪽의 제목(프로그램 규칙): 그 쪽을 고르게 한 칸의 이름. 그 칸의 담보가 그 쪽에 적힌 이 목적의 담보의 절반이 안 되면 '○○ 등 가입담보'. 처리기의 page_title과 같다. */
function pageTitle(v, purpose, page, section) {
  const shown = new Set(purpose.secs.flat());
  const onPage = v.coverages.filter(c => c.page === page && !c.other && shown.has(c.sec));
  if (!section || !onPage.length) return '';
  return sectionLabel(section) + (onPage.filter(c => section.includes(c.sec)).length * 2 >= onPage.length ? ' 담보' : ' 등 가입담보');
}
/** 그 목적에 맞는 핵심 쪽(최대 4)과 쪽마다의 표시. 표시: {amount, quote, box, memo, lead} — memo가 빈 표시는 형광펜만 칠한다.
 *  caps = {쪽 번호: 메모 수}를 주면 그 쪽은 메모를 그 수까지만 쓴다
 *  (메모가 길어 여백에 다 들어가지 않을 때 화면이 한 개씩 줄여 다시 짠다. 메모를 못 받은 담보는 같은 칸 메모의 '외 N개'로 묶인다). */
export function pagePlan(result, name, caps = {}) {
  const v = view(result), applied = purposeName(result, name), purpose = BY_NAME.get(applied);
  const have = new Set(v.coverages.filter(c => !c.other).map(c => c.sec));
  const core = purpose.secs.slice(0, purpose.core).flat().filter(sec => have.has(sec)), shown = purpose.secs.flat().filter(sec => have.has(sec));
  const roles = new Map((result.page_roles || []).map(r => [r.page, r]));
  const refund = refundView(result), wantRefund = applied === '환급형' && refund;
  let chosen = rulePages(result, applied);
  if (!chosen.length) {       // 이 목적의 칸에 담보가 하나도 없을 때: 담보가 많이 적힌 쪽부터
    const count = new Map();
    for (const c of v.coverages) if (!c.other) count.set(c.page, (count.get(c.page) || 0) + 1);
    chosen = [...count.keys()].sort((a,b) => count.get(b) - count.get(a) || a - b).filter(n => n >= 1 && n <= (result.pages || Infinity)).slice(0, MAX_PAGES).map(page => ({page, section:null}));
  }
  const plans = chosen.map(({page, section}) => {
    const role = roles.get(page)?.role || '';
    const marks = [], maxNotes = Math.max(1, Math.min(MAX_NOTES, caps[page] ?? MAX_NOTES));
    // ① 환급률 표의 핵심 시점(행): 환급형이면 그 표의 쪽에 반드시.
    const points = wantRefund ? refund.main.points.filter(p => p.page === page) : [];
    const seen = new Set();
    for (const p of points) {
      if (seen.has(p.when + '|' + p.rate) || marks.length >= maxNotes) continue;
      seen.add(p.when + '|' + p.rate);
      const tag = points.filter(q => q.when === p.when && q.rate === p.rate).map(q => ({'납입완료':'납입 완료', '100%초과':'100% 넘는 때', '최고':'가장 높은 때'})[q.kind]).filter(Boolean)[0];
      marks.push({amount:p.rate, quote:p.quote, box:p.box, row:p.row || null, lead:true,
        memo:whenText(p) + ' 환급률 ' + p.rate_display + (tag ? '\n' + tag : '')});
    }
    // ② 그 쪽에 적힌 이 목적의 담보: 그 쪽을 고르게 한 칸과 핵심 칸 먼저(칸마다 대표 하나씩 → 나머지), 그다음 표지의 다른 칸.
    const list = v.coverages.filter(c => c.page === page && c.box && !c.other && !marks.some(m => overlap(m.box, c.box)));
    const lists = sec => rankUnits(coverUnits(v, [sec], list), sec);
    const first = [...new Set([...(section || []).filter(sec => have.has(sec)), ...core])];
    const units = [...pickKey(first.map(lists).filter(l => l.length), 99), ...pickKey(shown.filter(sec => !first.includes(sec)).map(lists).filter(l => l.length), 99)];
    // ③ 메모는 앞에서부터(쪽당 4개까지), 묶음(1종~N종)은 종마다 형광펜을 칠하고 메모는 하나. 메모 자리가 없으면 같은 칸의 메모에 '외 N개'로 딸린다.
    let notes = Math.max(0, maxNotes - marks.length), room = Math.max(0, MAX_MARKS - marks.length);
    const leads = [];
    // 묶음(1종~N종)은 종마다 칠하되, 종이 많거나(6개 초과) 자리가 모자라면 처음과 끝만 칠한다(메모의 '1급 3천만 ~ 14급 30만'과 같게. 앞에서부터 몇 개만 칠하면 뜻이 없다).
    const gradeNo = c => Number(String(c.grade || '0').replace(/\D/g,'')) || 0;
    const rowsOf = (u, room) => {
      if (u.kind !== 'ladder') return u.items.slice(0, room);
      const sorted = [...u.items].sort((a,b) => gradeNo(a) - gradeNo(b) || a.i - b.i);
      if (sorted.length <= Math.min(6, room)) return sorted;
      return room >= 2 && sorted.length >= 2 ? [sorted[0], sorted.at(-1)] : sorted.slice(0, 1);
    };
    for (const u of units) {
      if (room <= 0) break;
      if (notes > 0) {
        const rows = rowsOf(u, room), at = marks.length;
        marks.push({amount:rows[0].amount, quote:rows[0].quote, box:rows[0].box, lead:true, cat:u.sec, memo:memoOf(u)});
        for (const c of rows.slice(1)) marks.push({amount:c.amount, quote:c.quote, box:c.box, lead:false, cat:u.sec, memo:'', of:at});
        leads.push({unit:u, at, more:0});
        notes--; room -= rows.length;
      } else {
        const owner = leads.findLast(l => l.unit.sec === u.sec), rows = u.kind === 'ladder' ? rowsOf(u, room) : u.items;
        if (!owner || rows.length > room) continue;          // 같은 칸의 메모가 없으면 칠하지 않는다(딸린 메모 없이 색만 칠하면 오해를 산다)
        for (const c of rows) marks.push({amount:c.amount, quote:c.quote, box:c.box, lead:false, cat:u.sec, memo:'', of:owner.at});
        owner.more++; room -= rows.length;
      }
    }
    for (const l of leads) if (l.more) marks[l.at].memo += '\n외 ' + l.more + '개';
    const basis = points.length && refund.basis ? ' (' + refund.basis + ')' : '';
    const title = (points.length ? '해약환급금' : '') || pageTitle(v, purpose, page, section) || ROLE_TITLE[role] || '보장 내용';
    const any = marks.length || v.coverages.some(c => c.page === page && c.box && !c.other && shown.includes(c.sec));
    return {page, role, picked:false, title:(title + basis).slice(0, 40), reason:points.length ? '환급률의 핵심 시점이 적힌 표' : '이 목적의 핵심 담보가 적힌 표', marks, any};
  });
  // 표시할 것이 하나도 없는 쪽(이 목적의 담보가 없는 담보 표 등)은 보내지 않는다. 앞에서부터 4쪽까지.
  const marked = plans.filter(p => p.any);
  return (marked.length ? marked : plans).slice(0, MAX_PAGES).sort((a,b) => a.page - b.page);
}

// ── 표지 편집창에서 쓰는 글자 형식 ──
// '[칸 이름] 외 N개' 줄 아래에 '~ 쉬운 한 줄'(선택)과 '이름 | 금액 | 갱신 | 작은 표시…'를 한 줄씩. 사다리(1종 20만 · 2종 50만 …)는 금액 자리에 그대로 적는다.
export function groupsToText(groups) {
  return (groups || []).map(g => ['[' + g.label + ']' + (g.more ? ' 외 ' + g.more + '개' : ''), ...(g.easy ? ['~ ' + g.easy] : []),
    ...g.items.map(i => [i.name, i.amount, i.renewal ? '갱신' : '', ...(i.tags || [])].filter((t,k) => k < 2 || t).join(' | ').replace(/(?: \| )+$/, ''))].join('\n')).join('\n');
}
const isLadder = amount => /\d\s*(?:종|급)\s/.test(amount) && /[·~]/.test(amount);
export function textToGroups(text) {
  const groups = [];
  for (const raw of String(text || '').split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const head = line.match(/^\[(.+?)\]\s*(?:외\s*(\d+)\s*개)?\s*$/);
    if (head) { groups.push({label:head[1].trim(), easy:'', items:[], more:Number(head[2]) || 0}); continue; }
    if (!groups.length) groups.push({label:'핵심 보장', easy:'', items:[], more:0});
    if (line.startsWith('~')) { groups.at(-1).easy = line.slice(1).trim(); continue; }
    const [name, amount = '', ...flags] = line.split('|').map(s => s.trim());
    if (name) groups.at(-1).items.push({name, amount, renewal:flags.includes('갱신'), tags:flags.filter(f => f && f !== '갱신'), ladder:isLadder(amount)});
  }
  return groups.filter(g => g.items.length || g.label);
}
// 보험료 단계: '이름 | 금액 | 바뀌는 이유(선택)'
export const stepsToText = steps => (steps || []).map(s => [s.label, s.amount, ...(s.why ? [s.why] : [])].join(' | ')).join('\n');
export const textToSteps = text => String(text || '').split('\n').map(line => line.split('|').map(s => s.trim())).filter(p => p[0] && p[1]).map(([label, amount, why = '']) => ({label, amount, why}));
