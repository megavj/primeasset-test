// 2026-12-21 법인영업 검수 후속(이사님 선택 "2", pa-static-v68-b2b-fix)
// 제안 8 '우리 회사와 맞는 순' · 제안 2 주민번호 후보만 · 제안 17-① 숫자만 비교 · 17-③ 경고 한글 · 제안 11 저장한 재무 숫자 연결
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const M = require('../assets/b2b-consult.js'), R = require('../assets/b2b-review.js'), customers = require('../assets/b2b-customers.js');
const source = name => fs.readFileSync(path.join(__dirname, '../assets/', name), 'utf8');
const page = fs.readFileSync(path.join(__dirname, '../members/b2b/index.html'), 'utf8');
const window = { B2BReview: R, B2BConsult: M, matchMedia: () => ({ matches: false }), addEventListener() {} };
const env = vm.createContext({ window, URL, document: { readyState: 'loading', addEventListener() {} }, setTimeout() {} });
for (const name of ['b2b.js', 'b2b-meeting.js', 'b2b-tools.js']) vm.runInContext(source(name), env);
const core = window.B2BCore, meeting = window.B2BMeeting, tools = window.paB2BTools, today = core.S.day = '2026-12-21';

let seq = 0;
// 가상 공고. regions: 수집 태그의 지역, quote: 소재지 근거 문장.
function notice(title, o = {}) {
  const regions = o.regions || ['전국'], deadline = o.deadline || '2026-12-31';
  return core.prepareNotice({ id: 'n' + (++seq), active: true, deadline, data: {
    title, agency: o.agency || '예시기관', executor: o.executor || '', summary: o.summary || '', tags: o.tags || [], regions,
    period: '2026.12.01 ~ ' + deadline.replaceAll('-', '.'),
    cond: { regions, confidence: 'high', targets: o.targets || ['중소기업'], industries_include: o.include || [], region_detail: o.detail || '',
      other_required: ['대표자 교육 이수'],
      evidence: [{ field: 'regions', quote: o.quote || (regions.includes('전국') ? '전국 기업 신청 가능' : regions[0] + ' 소재 기업') }], ...o.cond } } }, today);
}
const plain = x => JSON.parse(JSON.stringify(x)); // vm 안에서 만든 값을 이쪽 값으로
const seoul = { name: '가상상사', type: '법인', region: '서울', district: '강서구', ind: '도·소매업', products: '화장품 · 전자상거래업', emp: null, certs: [], want: [] };
const rowsFor = (c, list, more) => { const w = core.fitProfile(c, more); return list.map(n => { const j = core.judge(n, c); return { n, j, fit: plain(core.fit(n, j, w)) }; }); };
const fitOf = (n, c = seoul, more) => rowsFor(c, [n], more)[0].fit;

test('맞는 순 재료: 종목·제품 글에서 낱말만 고르고, 어느 회사에나 붙는 말·한 글자·숫자·짧은 영문은 버린다', () => {
  const words = c => plain(core.fitProfile(c).words);
  assert.deepEqual(words({ products: '전자상거래 소매업, 남자용 겉옷 제조업' }).slice(0, 3), ['전자상거래', '쇼핑몰', '이커머스']);
  const clothes = words({ products: '남자용 겉옷 제조업' });
  for (const w of ['겉옷', '의류', '패션', '섬유', '봉제']) assert.ok(clothes.includes(w), w);
  // 처리기가 읽은 종목은 ' · '로 이어져 있다. 쉼표가 없어도 낱말로 나뉜다.
  const food = words({ products: '즉석판매제조,가공업 · 식육가공업 · 식품제조가공업 · 식료품, 식자재 도소매 · 프랜차이즈사업' });
  for (const w of ['즉석', '식육', '식품', '식료품', '식자재', '프랜차이즈']) assert.ok(food.includes(w), w);
  for (const w of ['제조', '가공', '도소매', '도매', '소매', '사업', '업']) assert.ok(!food.includes(w), w);
  assert.deepEqual(words({ products: '] 화장품' }), ['화장품', '뷰티', '코스메틱']);
  assert.deepEqual(words({ products: 'IT, AI, 3, 가, 2026, 서비스, 제품 판매' }), []);
  // 거의 모든 공고에 나오는 말(지원·개발·기술 등)은 낱말 겹침으로 세지 않는다. 뜻이 있는 말만 남는다.
  // ('sw'는 판정기가 원래 쓰는 낱말 묶음이 소프트웨어에 붙여 주는 말이다.)
  assert.deepEqual(words({ products: '소프트웨어 개발 및 공급, 사업 지원 서비스, 시설 관리, 전자 부품, 기술 서비스' }), ['소프트웨어', 'sw', '시설', '전자']);
  assert.deepEqual(words({}), []);
  // 고객 정보의 종목은 정렬에만 더해 쓰고, 판정에 쓰는 회사 조건(products)은 그대로 둔다.
  const c = { ...seoul, products: '무역' };
  const before = JSON.stringify(c);
  assert.ok(core.fitProfile(c, { item: '화장품' }).words.includes('화장품'));
  assert.equal(JSON.stringify(c), before);
  assert.deepEqual(plain(core.fitProfile({ district: '용인시 처인구' }).district), ['용인시', '처인구']);
});

test('맞는 순 지역: 우리 지역과 전국은 앞, 다른 지역으로 보이는 공고는 뒤로 미룬다', () => {
  assert.deepEqual(fitOf(notice('2026년 중소기업 지원사업 공고')), { far: false, tier: 0, match: 0, local: 2 });
  assert.equal(fitOf(notice('[서울] 2026년 중소기업 육성자금 공고', { regions: ['서울'] })).local, 1);
  // 판정기는 간접 근거의 다른 지역 공고를 '확인'으로 남긴다. 판정은 그대로 두고 순서만 뒤로 보낸다.
  const other = notice('[부산] 서구 2026년 수산식품 가공설비 지원사업', { regions: ['부산'], cond: { region_basis: 'implied' } });
  const [row] = rowsFor(seoul, [other]);
  assert.equal(row.j.bucket, 'check'); assert.equal(row.fit.far, true);
  // 거주지 조건처럼 판정기가 지역을 정하지 못한 공고도 제목 머리와 태그가 다른 지역이면 뒤로.
  assert.equal(fitOf(notice('[충남] 보령시 2027년 청년어촌정착지원사업', { regions: ['충남'], quote: '보령시에 주민등록상 주소를 둔 자' })).far, true);
  // 제목은 다른 지역인데 수집 태그는 전국: 어느 쪽인지 몰라 가운데에 둔다.
  assert.deepEqual(fitOf(notice('[경북] 2026년 제조업 AI 랩 활용기업 모집', { regions: ['전국'], quote: '참여 대상은 원문 확인' })), { far: false, tier: 1, match: 0, local: 2 });
  // 여러 시·도를 묶은 공고에 우리 지역이 들어 있으면 우리 지역 공고.
  assert.equal(fitOf(notice('[서울ㆍ경기ㆍ인천] 2026년 AI 훈련 참여기업 모집', { regions: ['서울', '경기', '인천'] })).far, false);
  // 회사 지역을 모르면 지역으로 미루지 않는다.
  assert.equal(fitOf(other, { ...seoul, region: '' }).far, false);
  assert.equal(fitOf(other, { ...seoul, region: '' }).tier, 1);
});

test('맞는 순 시·군·구: 제목이 다른 시·군·구로 시작하면 뒤로, 우리 시·군·구면 가장 앞', () => {
  const town = (name, o = {}) => notice(`[서울] ${name} 2026년 중소기업육성기금 융자지원 공고`, { regions: ['서울'], agency: '서울특별시 ' + name, ...o });
  assert.equal(fitOf(town('서초구')).far, true);
  assert.deepEqual(fitOf(town('강서구')), { far: false, tier: 0, match: 0, local: 0 });
  assert.equal(fitOf(notice('[서울] 중구ㆍ종로구ㆍ강서구 2026년 청년일자리도약장려금', { regions: ['서울'], agency: '서울특별시', detail: '중구, 종로구, 강서구 소재 기업' })).local, 0);
  // 회사의 시·군·구를 모르면 미루지 않는다.
  assert.equal(fitOf(town('서초구'), { ...seoul, district: '' }).far, false);
  // 시·도 이름(서울시)이나 '상시' 같은 보통 낱말, 기관·세부지역에 근거가 없는 낱말은 시·군·구로 보지 않는다.
  for (const word of ['서울시', '서울특별시', '상시', '연구', '가구']) assert.equal(fitOf(town(word, { agency: '서울특별시' })).far, false, word);
  assert.equal(fitOf(town('마포구', { agency: '서울특별시' })).far, false);
  // '용인특례시'는 '용인시'와 같은 곳이다.
  const yongin = { ...seoul, region: '경기', district: '용인시' };
  const special = notice('[경기] 용인특례시 반도체기업 기술보호 지원사업', { regions: ['경기'], agency: '경기도', detail: '경기도 용인특례시에 본사를 둔 기업' });
  assert.equal(fitOf(special, yongin).local, 0);
  assert.equal(fitOf(notice('[경기] 부천시 2027년 전시회 참가기업 모집', { regions: ['경기'], agency: '경기도 부천시' }), yongin).far, true);
});

test('맞는 순 대상: 개인·농어업인·예비창업자뿐인 공고는 그 회사가 될 수 없을 때만 뒤로 미룬다', () => {
  const personal = t => notice('2027년 청년 지원사업 공고', { targets: t });
  for (const t of [['개인'], ['농어업인'], ['예비창업자', '개인'], ['농어업인', '예비창업자']]) assert.equal(fitOf(personal(t)).far, true, t.join());
  assert.equal(fitOf(personal(['개인', '중소기업'])).far, false);
  assert.equal(fitOf(personal(['농어업인']), { ...seoul, ind: '농림·어업·식품' }).far, false);
  assert.equal(fitOf(personal(['예비창업자']), { ...seoul, type: '예비' }).far, false);
  assert.equal(fitOf(personal(['개인']), { ...seoul, type: '개인' }).far, false);
  assert.equal(fitOf(personal(['농어업인', '예비창업자']), { ...seoul, type: '', ind: '' }).far, false);
  // 2026-12-25: 회사가 될 수 없는 대상뿐이면 '해당 없음'. 원문에 기업·법인이 함께 적혀 있으면 확인으로 남긴다.
  const [row] = rowsFor(seoul, [personal(['개인', '농어업인'])]);
  assert.equal(row.j.bucket, 'no'); assert.ok(row.j.fail.some(x => x.startsWith('대상:')));
  const [mixed] = rowsFor(seoul, [notice('농업 지원', { targets: ['개인', '농어업인'], cond: { other_required: ['농업법인도 신청'] } })]);
  assert.equal(mixed.j.bucket, 'check'); assert.ok(mixed.j.ask.some(x => x.startsWith('대상 유형')));
});

test('맞는 순 낱말: 제목 3 · 대상 업종이나 요약 2 · 업종이 맞음 1 · 조건 없음 0 · 다른 업종만 적힘 -1', () => {
  assert.equal(fitOf(notice('2026년 중소기업 K-뷰티론 정책자금 지원계획 공고')).match, 3);
  assert.equal(fitOf(notice('2026년 전용판매장 참여기업 모집', { include: ['화장품', '생활용품'] })).match, 2);
  assert.equal(fitOf(notice('2026년 입점 지원 사업', { summary: '화장품과 식품을 파는 중소기업의 해외 입점을 돕습니다.' })).match, 2);
  assert.equal(fitOf(notice('2026년 소상공인 안전검사 지원사업', { include: ['도소매업', '제조업'] })).match, 1);
  assert.equal(fitOf(notice('2026년 경영 상담 지원사업')).match, 0);
  assert.equal(fitOf(notice('미래자동차 부품 전문기업 지정', { include: ['미래자동차 부품'] })).match, -1);
  // 업종 낱말(판매·유통)이 겹치면 '다른 업종'으로 보지 않는다. 전자상거래 종목이 있는 회사에는 낱말이 겹친다.
  assert.equal(fitOf(notice('2026년 상세페이지 제작지원', { include: ['온라인 판매가 가능한 B2C 상품 보유'] }), { ...seoul, products: '화장품' }).match, 0);
  assert.equal(fitOf(notice('2026년 상세페이지 제작지원', { include: ['온라인 판매가 가능한 B2C 상품 보유'] })).match, 2);
  // 기관 이름과 태그는 세지 않는다. 두 글자 낱말은 요약에서 세지 않는다.
  const trade = { ...seoul, products: '무역, 임대' };
  assert.equal(fitOf(notice('2027년 자동차부품 전시회 한국관 참가', { agency: '산업통상부', executor: '대한무역투자진흥공사', tags: ['대한무역투자진흥공사', '무역'] }), trade).match, 0);
  assert.equal(fitOf(notice('2026년 불공정거래 피해구제 지원', { summary: '임대차 분쟁과 무역 분쟁을 상담합니다.' }), trade).match, 0);
  assert.equal(fitOf(notice('2027년 상반기 무역상담회 참가업체 모집'), trade).match, 3);
  // 고객 정보의 종목도 함께 본다.
  assert.equal(fitOf(notice('2027년 서울패션위크 트레이드쇼'), { ...seoul, products: '' }, { item: '남자용 겉옷 제조업' }).match, 3);
  // 회사 낱말이 없으면 낱말로는 순서가 갈리지 않는다.
  assert.equal(fitOf(notice('2026년 중소기업 K-뷰티론 정책자금 지원계획 공고'), { ...seoul, products: '', ind: '' }).match, 0);
});

const list = [
  notice('[부산] 2026년 수산식품 가공설비 지원', { regions: ['부산'], deadline: '2026-12-21', cond: { region_basis: 'implied' } }),
  notice('미래자동차 부품 전문기업 지정', { include: ['미래자동차 부품'], deadline: '2026-12-22' }),
  notice('2026년 경영 상담 지원사업', { deadline: '2026-12-23' }),
  notice('[서울] 2026년 중소기업 육성자금', { regions: ['서울'], deadline: '2026-12-30' }),
  notice('2026년 전용판매장 참여기업 모집', { include: ['화장품'], deadline: '2026-12-29' }),
  notice('2026년 중소기업 K-뷰티론 정책자금', { deadline: '2026-12-31' }),
  notice('[서울] 2026년 화장품 수출 상담회', { regions: ['서울'], deadline: '2026-12-31' }),
  notice('2027년 청년농 지원', { targets: ['개인', '농어업인'], deadline: '2026-12-22', cond: { other_required: ['대표자 교육 이수', '농업법인 포함'] } })
];
const titles = (rows, sort) => R.results(rows, '', 'all', sort).list.map(r => r.n.data.title);

test('맞는 순 정렬: 묶음 순서는 그대로, 같은 묶음 안에서 지역 → 낱말 → 우리 지역 먼저 → 마감순', () => {
  const rows = rowsFor(seoul, list);
  assert.ok(rows.every(r => R.group(r.j) === 'source'));
  assert.deepEqual(titles(rows, 'fit'), [
    '[서울] 2026년 화장품 수출 상담회', '2026년 중소기업 K-뷰티론 정책자금', '2026년 전용판매장 참여기업 모집',
    '[서울] 2026년 중소기업 육성자금', '2026년 경영 상담 지원사업', '미래자동차 부품 전문기업 지정',
    '[부산] 2026년 수산식품 가공설비 지원', '2027년 청년농 지원']);
  // 기존 두 순서는 그대로다(맞는 순 값이 붙어 있어도 쓰지 않는다).
  const old = list.map(n => ({ n, j: core.judge(n, seoul) }));
  for (const sort of ['review', 'deadline']) assert.deepEqual(titles(rows, sort), titles(old, sort));
  assert.equal(titles(rows, 'review')[0], '[부산] 2026년 수산식품 가공설비 지원');
  // 맞는 순 값이 없는 줄(옛 호출)은 판정별 마감순과 같다.
  assert.deepEqual(titles(old, 'fit'), titles(old, 'review'));
});

test('맞는 순은 판정 묶음과 건수를 바꾸지 않고, 뒤로 미룬 공고도 목록에서 빠지지 않는다', () => {
  const rows = rowsFor(seoul, list), plain = list.map(n => ({ n, j: core.judge(n, seoul) }));
  assert.deepEqual(rows.map(r => r.j), plain.map(r => r.j));
  const fit = R.results(rows, '', 'all', 'fit'), review = R.results(rows, '', 'all', 'review');
  assert.deepEqual(fit.counts, review.counts);
  assert.deepEqual(fit.list.map(r => r.n.id).sort(), review.list.map(r => r.n.id).sort());
  assert.equal(fit.list.filter(r => r.fit.far).length, 2);
  // '신청 검토' → '한 가지 확인' → '원문 확인' 순서가 낱말 겹침보다 먼저다.
  const j = bucket => ({ bucket: bucket === 'ok' ? 'ok' : 'check', checkGroup: bucket === 'ok' ? undefined : bucket, pass: [], ask: [], fail: [] });
  const mixed = [
    { n: list[5], j: j('source'), fit: { far: false, tier: 0, match: 3, local: 2 } },
    { n: list[0], j: j('near'), fit: { far: true, tier: 0, match: 0, local: 2 } },
    { n: list[2], j: j('ok'), fit: { far: false, tier: 1, match: -1, local: 2 } }];
  assert.deepEqual(R.results(mixed, '', 'all', 'fit').list.map(r => R.group(r.j)), ['ok', 'near', 'source']);
});

test('목록 머리말: 묶음이 바뀔 때와 뒤로 미룬 공고가 시작될 때 한 번씩. 기존 순서의 머리말은 그대로', () => {
  const rows = R.results(rowsFor(seoul, list), '', 'all', 'fit').list;
  const heads = rows.map((r, i) => R.heading(rows[i - 1], r, 'fit'));
  assert.deepEqual(heads, ['원문 확인', '', '', '', '', '', '원문 확인 · ' + R.farLabel, '']);
  const review = R.results(rowsFor(seoul, list), '', 'all', 'review').list;
  assert.deepEqual(review.map((r, i) => R.heading(review[i - 1], r, 'review')), ['원문 확인', '', '', '', '', '', '', '']);
  assert.ok(review.every((r, i) => R.heading(review[i - 1], r, 'deadline') === ''));
  // 한 묶음만 골라 볼 때(머리말 없음)에도 뒤로 미룬 공고가 시작되는 곳은 알려 준다.
  assert.deepEqual(rows.map((r, i) => R.heading(rows[i - 1], r, 'fit', false)).filter(Boolean), ['원문 확인 · ' + R.farLabel]);
  assert.deepEqual(review.map((r, i) => R.heading(review[i - 1], r, 'review', false)).filter(Boolean), []);
});

test('화면: 두 목록 모두 맞는 순이 기본이고 기존 마감순 두 가지가 남아 있다', () => {
  const options = html => [...html.matchAll(/<option value="([^"]+)">([^<]+)<\/option>/g)].map(m => m.slice(1));
  const expected = [['fit', '우리 회사와 맞는 순'], ['review', '판정별 마감순'], ['deadline', '전체 마감순']];
  assert.deepEqual(options(page.match(/<select id="b2-sort"[\s\S]*?<\/select>/)[0]), expected);
  assert.deepEqual(options(source('b2b-customers.js').match(/<select id="bc-match-sort"[\s\S]*?<\/select>/)[0]), expected);
  assert.match(source('b2b.js'), /\$\('b2-sort'\)\.value = 'fit'/);
  assert.match(source('b2b-customers.js'), /C\.fit\(n, j, words\)/);
  assert.match(source('b2b-customers.js'), /R\.heading\(result\[i - 1\], r, sort\)/);
});

test('고치기: 사업자번호·법인등록번호는 숫자만 비교해 가짜 값 다름을 내지 않는다', () => {
  const { uniqueValues, differs } = customers;
  assert.equal(differs('business_no', uniqueValues('business_no', [{ value: '123-81-45672' }]), '1238145672'), false);
  assert.equal(differs('corporate_no', uniqueValues('corporate_no', [{ value: '110111-0000001' }]), '1101110000001'), false);
  assert.deepEqual(uniqueValues('business_no', [{ value: '123-81-45672' }, { value: '1238145672' }, { value: '123 81 45672' }]), ['123-81-45672']);
  // 숫자가 실제로 다르면 그대로 값 다름.
  assert.equal(differs('business_no', ['123-81-45672'], '1238145673'), true);
  assert.equal(differs('business_no', uniqueValues('business_no', [{ value: '123-81-45672' }, { value: '123-81-45673' }]), ''), true);
  // 다른 칸은 예전처럼 글자 그대로 비교한다.
  assert.equal(differs('name', ['주식회사 가상'], '주식회사가상'), true);
  assert.equal(differs('name', ['주식회사 가상'], '주식회사 가상'), false);
  assert.equal(differs('name', [], '주식회사 가상'), false);
  assert.equal(differs('name', ['주식회사 가상'], ''), false);
  assert.deepEqual(uniqueValues('certifications', [{ value: ['벤처기업', '이노비즈'] }, { value: ['벤처기업', '이노비즈'] }]), ['벤처기업, 이노비즈']);
});

test('고치기: 대표 주민번호 칸은 자동으로 채우지 않고 후보만 보여 준다', () => {
  const code = source('b2b-customers.js');
  const auto = code.match(/if \((.*?)unique\.length === 1 && !input\.value && candidates\.some\(c => !c\.reviewed\)\)/);
  assert.ok(auto, '자동 입력 조건을 찾지 못함');
  assert.equal(auto[1].trim(), "k !== 'rrn' && !mixed &&");
  assert.match(code, /자동으로 넣지 않아요\. 원본에서 대표자 주민번호가 맞는지 확인한 뒤 골라 주세요\./);
  // 후보를 고르는 버튼과 저장 경로(암호화 함수)는 그대로다.
  assert.match(code, /data-pick="\$\{k\}" data-index="\$\{i\}"/);
  assert.match(code, /rpc\('b2b_save_customer', \{ customer_id: id, fields: data, rrn: rrn \|\| null \}\)/);
});

test('서류 경고: 예전에 읽은 서류의 영어 항목 이름을 한글로 바꾸고 같은 안내는 한 줄로 모은다', () => {
  const { noteText } = customers;
  assert.equal(noteText(['당기 열과 금액 단위를 확인해 주세요: liabilities', '당기 열과 금액 단위를 확인해 주세요: equity', '당기 열과 금액 단위를 확인해 주세요: assets']),
    '당기 열과 금액 단위를 확인해 주세요: 부채·자본·자산');
  assert.equal(noteText(['당기 열과 금액 단위를 확인해 주세요: revenue', '당기 열과 금액 단위를 확인해 주세요: operating_profit', '당기 열과 금액 단위를 확인해 주세요: net_profit']),
    '당기 열과 금액 단위를 확인해 주세요: 매출·영업이익·순이익');
  // 새 처리기의 한글 문구는 그대로 두고, 두 서류에서 같은 안내가 오면 한 번만 보여 준다.
  const korean = '자산 = 부채 + 자본이 맞지 않아 자산·부채·자본을 채우지 않았어요. 원본을 보고 직접 입력해 주세요.';
  assert.equal(noteText([korean, korean, '당기 열과 금액 단위를 확인해 주세요: 자산·부채']), '당기 열과 금액 단위를 확인해 주세요: 자산·부채 · ' + korean);
  assert.doesNotMatch(noteText(['당기 열과 금액 단위를 확인해 주세요: liabilities', '사업자번호 확인 숫자가 맞지 않습니다. 원본과 대조해 주세요.']), /[a-z_]{4,}/);
  // 2026-12-22: 경고 안의 번호도 가리지 않는다.
  assert.equal(noteText(['확인: 000000-1000000']), '확인: 000000-1000000');
  assert.equal(noteText([]), '');
});

const doc = values => ({ status: 'done', extracted: { fields: Object.fromEntries(Object.entries(values).map(([k, value]) => [k, { value, source: '근거원문' }])) } });
const saved = { financial_year: 2025, revenue: 5400251234, operating_profit: 300130567, net_profit: 250070891, assets: 1800900123, liabilities: 1100600045, equity: 700300078 };

test('자금 계산 시작값: 저장한 재무 숫자(손으로 넣은 값 포함)를 쓰고 출처를 밝힌다', () => {
  const start = M.startValues(M.finances(saved, []));
  assert.deepEqual(start.spend, [Math.round((5400251234 - 300130567) / 12), '저장한 (연매출 − 영업이익) ÷ 12', '저장']);
  assert.deepEqual(start.collect, [Math.round(5400251234 / 12), '저장한 연매출 ÷ 12', '저장']);
  assert.equal(start.cash, undefined);
  // 영업손실인 회사도 (매출 − 영업이익)으로 계산한다.
  const loss = M.startValues(M.finances({ revenue: 2400500000, operating_profit: -360250000 }, []));
  assert.equal(loss.spend[0], Math.round((2400500000 + 360250000) / 12));
  // 서류에서 읽은 값이 있으면 서류가 먼저이고 표시는 예전과 같다.
  const both = M.startValues(M.finances(saved, [doc({ financial_year: 2025, revenue: 5400251234, operating_profit: 300130567 })]));
  assert.deepEqual([both.spend[1], both.spend[2], both.collect[1], both.collect[2]], ['(연매출 − 영업이익) ÷ 12', '서류', '연매출 ÷ 12', '서류']);
  // 한쪽만 서류에 있으면 섞어 쓴 것이므로 '저장'으로 밝힌다.
  const half = M.startValues(M.finances(saved, [doc({ financial_year: 2025, revenue: 5400251234 })]));
  assert.deepEqual([half.spend[2], half.collect[2]], ['저장', '서류']);
  // 서류와 저장한 값이 다르면 그 항목은 쓰지 않는다.
  assert.deepEqual(M.startValues(M.finances(saved, [doc({ financial_year: 2025, revenue: 1 })])), {});
  // 매출만 저장돼 있으면 회수 가능액만 채운다. 아무것도 없으면 빈칸.
  assert.deepEqual(Object.keys(M.startValues(M.finances({ revenue: 1200 }, []))), ['collect']);
  assert.deepEqual(M.startValues(M.finances({}, [])), {});
  assert.deepEqual(M.startValues(M.finances({ revenue: '모름', operating_profit: null }, [])), {});
  // 예전 호출 형식(extracted만)도 그대로 동작한다.
  assert.deepEqual(M.startValues({ extracted: { revenue: 1200 } }), { collect: [100, '연매출 ÷ 12', '서류'] });
});

test('대표와 보는 한 장: 저장한 값에서 나온 추정은 저장값 기반 추정으로 적고 임의 글자는 찍지 않는다', () => {
  const judged = n => ({ n, j: core.judge(n, seoul) });
  const sheet = origins => meeting.sheetHTML({ facts: M.finances(saved, []), confirmed: new Set(['revenue']), rows: [judged(list[2])], today, date: '2027-01-05', tasks: [0, 0], ready: true,
    gap: { values: { spend: 40000000, collect: 20000000, cash: 30000000, once1: 0, once3: 0 }, pending: false, origins } });
  const html = sheet({ spend: '저장값 기반 추정', collect: '서류 기반 추정' });
  assert.match(html, /월 필수 지출 40,000,000원 \(저장값 기반 추정\)/);
  assert.match(html, /월 회수 가능액 20,000,000원 \(서류 기반 추정\)/);
  assert.match(html, /당장 쓸 현금 30,000,000원 \(직접 입력\)/);
  assert.match(html, /매출 · 직접 입력/);
  assert.doesNotMatch(sheet({ spend: '<img src=x>' }), /<img/);
  assert.match(source('b2b-meeting.js'), /input\.dataset\.estimate = seed\[2\] === '저장' \? '저장' : '서류'/);
});

test('미팅 질문: 새 처리기가 읽어 두는 유동자산·유동부채로 유동비율을 계산한다', () => {
  const facts = M.finances({ financial_year: 2025 }, [doc({ financial_year: 2025, current_assets: 2000, current_liabilities: 8000, liabilities: 300, equity: 200 })]);
  const q = M.firstThree({ industry: '제조업', opened_on: '2019-05-16' }, facts, [], today);
  assert.ok(q.some(x => x.key === 'liquid' && /유동비율 25%/.test(x.why)));
});

test('재무 간이 점검의 저장된 고객 불러오기: 원을 백만 원으로 정확히 바꾸고 없는 칸은 비워 둔다', () => {
  const savedFinance = facts => plain(tools.savedFinance(facts));
  const only = savedFinance(M.finances(saved, []));
  assert.deepEqual(only.values, { assets: '1800.900123', liabilities: '1100.600045', equity: '700.300078',
    revenue: '5400.251234', 'operating-profit': '300.130567', 'net-profit': '250.070891' });
  assert.deepEqual(only.empty, ['유동자산', '유동부채', '이자비용']);
  assert.equal(only.year, 2025); assert.equal(only.differ, false);
  // 바꾼 값으로도 자산 = 부채 + 자본이 그대로 맞는다(반올림하지 않는다).
  assert.ok(Math.abs(only.values.assets - only.values.liabilities - only.values.equity) < 1e-6);
  assert.equal(tools.loadedText(only), '2025년 결산 숫자 6개를 백만 원으로 바꿔 넣었어요. 유동자산·유동부채·이자비용은 저장된 값이 없어 비워 뒀어요.');
  // 새 처리기로 읽은 서류가 있으면 유동자산·유동부채·이자비용도 채운다. 손실은 음수 그대로.
  const full = savedFinance(M.finances({ ...saved, operating_profit: -360250000 },
    [doc({ financial_year: 2025, current_assets: 1500400000, current_liabilities: 600200000, interest_expense: 30100000 })]));
  assert.deepEqual([full.values['current-assets'], full.values['current-liabilities'], full.values.interest, full.values['operating-profit']],
    ['1500.4', '600.2', '30.1', '-360.25']);
  assert.deepEqual(full.empty, []);
  assert.equal(tools.loadedText(full), '2025년 결산 숫자 9개를 백만 원으로 바꿔 넣었어요.');
  // 서류와 저장한 값이 다르면 저장한 값을 넣고 알려 준다.
  const differ = savedFinance(M.finances(saved, [doc({ financial_year: 2025, revenue: 1 })]));
  assert.equal(differ.values.revenue, '5400.251234'); assert.equal(differ.differ, true);
  assert.match(tools.loadedText(differ), /서류와 저장한 값이 다른 항목은 저장한 값을 넣었어요\.$/);
  // 저장한 값 없이 서류끼리만 다르면 그 칸은 비워 두고, '저장한 값을 넣었다'고 말하지 않는다.
  const apart = savedFinance(M.finances({ financial_year: 2025 }, [doc({ financial_year: 2025, revenue: 1000000, assets: 5000000 }), doc({ financial_year: 2025, revenue: 2000000 })]));
  assert.deepEqual(apart.values, { assets: '5' }); assert.equal(apart.differ, false);
  assert.ok(apart.empty.includes('매출'));
  assert.doesNotMatch(tools.loadedText(apart), /저장한 값을 넣었어요/);
  // 저장된 숫자가 하나도 없을 때.
  const none = savedFinance(M.finances({}, []));
  assert.deepEqual(none.values, {}); assert.match(tools.loadedText(none), /저장된 재무 숫자가 없어요/);
  // 조사: 받침이 없는 말로 끝나면 '는'.
  assert.match(tools.loadedText({ values: { assets: '1' }, empty: ['부채'], differ: false, year: null }), /^숫자 1개를 백만 원으로 바꿔 넣었어요\. 부채는 저장된 값이 없어/);
});

test('재무 간이 점검 불러오기는 읽기만 한다: 저장·전송 경로가 없고 이름·메모·식별번호를 넘기지 않는다', () => {
  const toolsCode = source('b2b-tools.js'), customerCode = source('b2b-customers.js');
  assert.doesNotMatch(toolsCode, /localStorage|sessionStorage|indexedDB|navigator\.sendBeacon|fetch\(|XMLHttpRequest|\.rpc\(|\.insert\(|\.update\(|\.delete\(/);
  assert.match(toolsCode, /<span>저장된 고객 불러오기<\/span><select id="b2-finance-customer"/);
  const api = customerCode.match(/async financeOf\(id\) \{[\s\S]*?\n    \},/)[0];
  assert.match(api, /return M\.finances\(c, docs\);/);
  assert.doesNotMatch(api, /\.rpc\(|\.insert\(|\.update\(|\.delete\(|memo|rrn/);
  const facts = M.finances({ ...saved, name: '내부정보', representative: '표시금지', memo: '기밀', business_no: '0000000000' }, []);
  assert.doesNotMatch(JSON.stringify(facts), /내부정보|표시금지|기밀|0000000000/);
});
