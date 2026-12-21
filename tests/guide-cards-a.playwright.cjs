// 가이드 카드용 그림 A조: 상품통합분석기(3탭) · 법인영업 지원(3탭). 로컬 Playwright + Chrome.
//   NODE_PATH=<playwright·sharp 가 있는 node_modules> node tests/guide-cards-a.playwright.cjs [product] [b2b] [--debug]
// 가짜 로그인·가짜 응답 규칙은 tests/guide-shots-lib.cjs 에 있다(실제 서버로 나가는 요청 없음).
// 여기 나오는 보험사·회사·사람·공고 이름은 모두 지어낸 예시다. 실제 고객·설계사·시책 정보를 쓰지 않는다.
const fs = require('node:fs');
const path = require('node:path');
const { root, origin, UID, launch, newContext, watch, settle, saveCard, unmocked, blocked } = require('./guide-shots-lib.cjs');

const args = process.argv.slice(2);
const debug = args.includes('--debug');
const only = args.filter(a => !a.startsWith('--'));
const raw = path.join(root, '../shots/_raw');
const VIEW = { width: 1024, height: 640, dpr: 2 };
const pad = n => String(n).padStart(2, '0');
// 날짜는 찍는 날 기준으로 만든다(다시 찍어도 '마감됨'으로 바뀌지 않게). 한국 시간.
const kst = (addDays = 0) => new Date(Date.now() + 9 * 3600000 + addDays * 86400000);
const ymd = (addDays = 0) => kst(addDays).toISOString().slice(0, 10);
const md = (addDays = 0) => { const d = kst(addDays); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate(); };
const month = ymd().slice(0, 7);

async function peek(page, name) {          // --debug 일 때만: 지금 화면 전체를 ../shots/_raw 에 둔다(확인 뒤 지운다)
  if (!debug) return;
  fs.mkdirSync(raw, { recursive: true });
  await settle(page);
  await page.screenshot({ path: path.join(raw, name + '.png'), fullPage: true, animations: 'disabled' });
}
const calm = page => page.evaluate(() => { if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); window.getSelection()?.removeAllRanges(); })
  .then(() => page.mouse.move(2, 2));
// 위에 붙어 있는 상단바 바로 아래에 selector 가 오도록 화면을 내린다(선택된 탭은 상단바에 계속 보인다)
const under = (page, selector, gap = 14) => page.evaluate(([selector, gap]) => {
  const bar = document.elementsFromPoint(8, 4).find(el => ['fixed', 'sticky'].includes(getComputedStyle(el).position));
  const top = document.querySelector(selector).getBoundingClientRect().top + window.scrollY;
  window.scrollTo(0, Math.max(0, top - (bar ? bar.getBoundingClientRect().bottom : 0) - gap));
}, [selector, gap]);

// ── 상품통합분석기 ─────────────────────────────────────────
const INSURERS = [
  ['한빛생명', '암보험 가입 나이 범위 안내가 바뀌었습니다', ['개정', '상품']],
  ['새봄화재', '간편심사 고지 항목을 한 장으로 정리했습니다', ['인수 완화']],
  ['나래생명', '건강보험 갱신 주기 안내', ['상품']],
  ['가람화재', '운전자보험 특약 구성 안내', ['개정']],
  ['푸른생명', '어린이보험 가입 서류 안내', ['신상품']],
  ['누리손해보험', '치아보험 감액 기간 안내', ['상품']],
  ['다솜생명', '종신보험 납입 기간 선택 안내', ['개정']],
  ['온새미화재', '주택화재보험 가입 대상 안내', ['마감']]
];
const item = (insurer, text, page, extra) => ({ insurer, text, doc: month.slice(5) + '월 상품 안내서', page, quote: '화면 예시용 원문 발췌입니다.', ...extra });
const FAQ = [
  { insurer: '한빛생명', q: '이번 달 암보험 가입 조건이 어떻게 바뀌었나요?' },
  { insurer: '새봄화재', q: '간편심사 상품의 고지 항목을 알려 주세요.' },
  { insurer: '가람화재', q: '운전자보험의 주요 변경 사항은 무엇인가요?' },
  { insurer: '나래생명', q: '건강보험의 갱신 주기를 확인해 주세요.' }
];
const REPORT = {
  month, generatedAt: ymd(),
  mustKnow: [
    item('한빛생명', '암보험 가입 나이 범위가 넓어졌습니다. 안내서에서 바뀐 항목을 확인하세요.', 12),
    item('새봄화재', '간편심사 고지 항목이 3개로 정리됐습니다.', 8),
    item('온새미화재', '주택화재보험 기존 구성은 ' + md(9) + '까지 가입할 수 있습니다.', 5, { date: md(9), tag: '마감' }),
    item('가람화재', '운전자보험 특약 구성이 바뀌었습니다.', 3)
  ],
  flow: [item('', '이번 달은 간편심사 상품의 고지 항목을 줄이는 안내가 많습니다.', ''), item('', '갱신 주기와 납입 기간을 고르는 방식이 다양해졌습니다.', '')],
  faq: FAQ,
  sections: [
    { key: 'notable_products', items: [item('푸른생명', '어린이보험 새 상품 안내서가 나왔습니다.', 2), item('다솜생명', '종신보험 납입 기간 선택지가 늘었습니다.', 7)] },
    { key: 'underwriting_relaxed', items: [item('새봄화재', '간편심사 고지 항목 정리', 8), item('누리손해보험', '치아보험 가입 나이 안내 변경', 4)] },
    { key: 'deadlines', items: [item('온새미화재', '주택화재보험 기존 구성 가입 마감', 5, { date: md(9) })] }
  ],
  counts: { insurers: INSURERS.length, kakao: 0 }, field: []
};
function productGas(body) {
  const processor = { online: true };
  switch (body.action) {
    case 'meta': return { ok: true, processor, insurers: INSURERS.map(x => x[0]), categories: ['암보험', '건강보험', '운전자보험', '간편보험', '어린이보험'],
      examples: ['한빛생명과 새봄화재 암보험의 가입 조건과 주의점을 비교해줘', '간편심사 암보험의 가입 조건을 확인해줘', '가람화재 운전자보험 이번 달 변경점을 정리해줘', '나래생명 이번 달 소식지의 주력 상품을 정리해줘'] };
    case 'now': return { ok: true, processor, report: REPORT };
    case 'newsletter': return { ok: true, processor, month, insurers: INSURERS.map(([name, headline, tags]) => ({ name, headline, tags })) };
    default: return undefined;
  }
}
async function product(browser) {
  const context = await newContext(browser, { ...VIEW, gas: productGas });
  const page = await context.newPage(), errors = watch(page);
  await page.goto(origin + '/product/', { waitUntil: 'load' });
  await page.waitForSelector('#main:not([hidden])');
  await page.waitForFunction(() => /연결됨/.test(document.getElementById('processor-state').textContent)
    && document.querySelectorAll('#faq-chips button').length >= 4 && /한빛생명/.test(document.getElementById('examples').textContent));
  await page.fill('#question', '한빛생명과 새봄화재 암보험의 가입 조건과 주의할 점을 비교해 주세요.');
  await calm(page);
  await peek(page, 'product_ask');
  await saveCard(page, 'product_ask');

  await page.click('#tab-news');
  await page.waitForSelector('#nl-list .px-ins-card');
  await calm(page);
  await peek(page, 'product_news');
  await saveCard(page, 'product_news');

  await page.click('#tab-now');
  await page.waitForSelector('#now-body .px-must-card');
  await calm(page);
  await peek(page, 'product_now');
  await saveCard(page, 'product_now');
  console.log('상품통합분석기 콘솔 오류 ' + errors.length + (errors.length ? ' ' + JSON.stringify(errors.slice(0, 5)) : ''));
  await context.close();
  return errors.length;
}

// ── 법인영업 지원 ─────────────────────────────────────────
const dot = iso => iso.replaceAll('-', '.');
// 공고 한 건. cond.targets 가 비어 있으면 '신청 검토', '중소기업'처럼 기업 유형이 있으면 '한 가지 확인'으로 판정된다(assets/b2b.js judge).
const notice = (i, title, agency, field, region, days, cond = {}) => {
  const deadline = ymd(days);
  return { id: 'demo-notice-' + pad(i), active: true, is_latest: true, deadline, updated_at: ymd() + 'T06:00:00+09:00', data: {
    title, agency, executor: '', field, period: dot(ymd(-14)) + ' ~ ' + dot(deadline), reg_date: ymd(-14), url: 'https://example.com/notice/' + i,
    summary: '화면 예시용 공고입니다.', tags: [], regions: [region],
    cond: { confidence: 'high', regions: [region], region_basis: 'explicit', region_detail: '',
      evidence: [{ field: 'regions', quote: region === '전국' ? '전국 기업 신청 가능' : region + ' 소재 기업' }],
      support_types: ['자금'], targets: [], certs_required: [], ...cond } } };
};
const NOTICES = [
  notice(1, '[예시] 스마트공장 구축 지원사업 참여기업 모집', '예시산업진흥원', '기술', '경기', 5),
  notice(2, '[예시] 생산설비 교체 자금 지원', '예시경제진흥원', '금융', '경기', 16, { targets: ['중소기업'] }),
  notice(3, '[예시] 제조기업 판로 개척 지원사업', '예시판로지원센터', '수출', '전국', 23),
  notice(4, '[예시] 근로환경 개선 컨설팅 지원', '예시고용지원센터', '인력', '전국', 30, { employees_max: 30, support_types: ['컨설팅'] }),
  notice(5, '[예시] 현장 기술 교육 참여기업 모집', '예시산업진흥원', '기술', '경기', 12, { targets: ['중소기업'], support_types: ['교육'] }),
  notice(6, '[예시] 청년 채용 기업 인건비 지원', '예시고용지원센터', '인력', '전국', 37, { targets: ['중소기업'], other_required: ['고용보험 가입 사업장'], support_types: ['인건비'] }),
  notice(7, '[예시] 벤처기업 시제품 제작 지원', '예시테크노센터', '창업', '전국', 20, { certs_required: ['벤처기업'] }),
  notice(8, '[예시] 해외 전시회 참가 지원', '예시무역지원센터', '수출', '전국', 44),
  notice(9, '[예시] 제조기업 공정 개선 지원', '예시충북진흥원', '기술', '충북', 26)
];
const seenExcept = (...keep) => NOTICES.map(n => n.id).filter(id => !keep.includes(id));
const customer = (i, name, representative, region, status, employees, extra = {}) => ({
  id: 'demo-customer-' + i, owner: UID, name, business_no: null, corporate_no: null, corp_code: null, representative, opened_on: '2019-05-07',
  address: null, head_office_address: null, region, district: null, business_type: null, business_item: null, business_entity: '법인',
  industry: '제조업', products: null, employees, financial_year: null, revenue: null, operating_profit: null, net_profit: null,
  assets: null, liabilities: null, equity: null, certifications: [], representative_age: null, female: 'unknown',
  status, memo: null, next_contact_on: null, next_contact_reason: null, consent_on: null, confirmed_at: ymd(-20) + 'T00:00:00Z', seen_notice_ids: [],
  created_at: ymd(-30 + i) + 'T00:00:00Z', updated_at: ymd(-3) + 'T00:00:00Z', ...extra });
const CUSTOMERS = [
  customer(1, '㈜예시산업', '김예시', '경기', '상담 중', 18, { next_contact_on: ymd(0), next_contact_reason: '지원사업 안내', seen_notice_ids: seenExcept(NOTICES[7].id) }),
  customer(2, '예시정밀㈜', '이예시', '경기', '등록', 42, { next_contact_on: ymd(6), next_contact_reason: '첫 방문 약속', seen_notice_ids: seenExcept(NOTICES[2].id, NOTICES[7].id) }),
  customer(3, '예시기계㈜', '박예시', '충북', '등록', 9, { seen_notice_ids: seenExcept() })
];
const GUIDES = [
  ['first-visit', '법인 첫 방문 전에 준비할 것', '## 방문 전 확인\n\n- 회사 기본 정보와 업종을 확인합니다.\n- 지원사업 후보를 두세 건 골라 갑니다.'],
  ['support-basics', '정부 지원사업, 이렇게 안내하세요', '## 안내 순서\n\n1. 회사 조건 확인\n2. 맞는 공고 고르기\n3. 준비 서류 안내'],
  ['finance-check', '재무제표에서 먼저 볼 항목', '## 먼저 볼 항목\n\n- 매출과 영업이익의 흐름\n- 부채와 자본의 비율']
].map(([slug, title, body_md], i) => ({ slug, title, body_md, sort: i + 1, updated_at: ymd(-10) + 'T00:00:00Z' }));
const B2B_TABLES = {
  b2b_notices: NOTICES, b2b_saved: [{ notice_id: NOTICES[0].id, memo: '', created_at: ymd(-1) + 'T00:00:00Z' }], b2b_guides: GUIDES,
  b2b_customers: CUSTOMERS, b2b_customer_docs: [],
  // 대행 진행 한 건: 마감이 7일 안인 공고라 '대행 마감 1건'으로 잡힌다
  b2b_customer_notices: [{ id: 'demo-link-1', owner: UID, customer_id: CUSTOMERS[0].id, notice_id: NOTICES[0].id, stage: '서류 준비', memo: '', created_at: ymd(-2) + 'T00:00:00Z', updated_at: ymd(-1) + 'T00:00:00Z' }]
};
const B2B_RPC = { b2b_list_rrn_masks: [], b2b_corp_search: [] };
async function openB2b(browser) {
  const context = await newContext(browser, { ...VIEW, tables: B2B_TABLES, rpc: B2B_RPC });
  const page = await context.newPage(), errors = watch(page);
  await page.goto(origin + '/members/b2b/', { waitUntil: 'load' });
  await page.waitForSelector('#b2-app:not([hidden])');
  await page.waitForFunction(() => /공고 갱신/.test(document.getElementById('b2-data-info').textContent) && !!document.querySelector('#b2-tasks .b2-task-bar'));
  return { context, page, errors };
}
async function b2b(browser) {
  const { context, page, errors } = await openB2b(browser);
  // 지원사업 찾기: 저장해 둔 가짜 고객을 불러오면 그 회사 조건으로 공고 목록이 나온다
  await page.waitForSelector('#b2-customer-select option[value="' + CUSTOMERS[0].id + '"]', { state: 'attached' });
  await page.selectOption('#b2-customer-select', CUSTOMERS[0].id);
  await page.waitForSelector('#b2-result:not([hidden]) #b2-list .b2-item');
  await calm(page);
  await peek(page, 'b2b_find');
  await saveCard(page, 'b2b_find');

  await page.click('#b2-tab-customers');
  await page.waitForSelector('#bc-list table');
  await calm(page);
  await peek(page, 'b2b_customers');
  await saveCard(page, 'b2b_customers');

  await page.click('#b2-tab-resources');
  await page.waitForSelector('#b2-resources-area:not([hidden])');
  await under(page, '#b2-resources-area > .b2-view-tabs', 12);   // 머리글 대신 도구 탭과 방문 준비 목록이 보이게
  await calm(page);
  await peek(page, 'b2b_resources');
  await saveCard(page, 'b2b_resources');
  console.log('법인영업 지원 콘솔 오류 ' + errors.length + (errors.length ? ' ' + JSON.stringify(errors.slice(0, 5)) : ''));
  await context.close();
  return errors.length;
}

async function main() {
  const browser = await launch();
  const all = { product, b2b };
  let errors = 0;
  try {
    for (const name of (only.length ? only : Object.keys(all))) {
      if (!all[name]) throw new Error('모르는 작업: ' + name);
      errors += await all[name](browser);
    }
  } finally { await browser.close(); }
  console.log('콘솔 오류 합계 ' + errors);
  console.log('가짜 응답이 없어 빈 값으로 답한 요청: ' + ([...new Set(unmocked)].join(', ') || '없음'));
  console.log('막은 바깥 요청: ' + ([...new Set(blocked)].join(', ') || '없음'));
}
main().catch(error => { console.error('FAIL', error); process.exit(1); });
