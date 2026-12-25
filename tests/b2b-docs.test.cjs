// 2026-12-25 법인영업 업그레이드 5~8: 서류 섞임·주소 오타, 업로드 이유, 금액 표시, 한 장 자료
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const M = require('../assets/b2b-consult.js'), R = require('../assets/b2b-review.js'), B = require('../assets/b2b-customers.js');
const window = { B2BReview: R, B2BConsult: M, matchMedia: () => ({ matches: false }), addEventListener() {} };
const env = vm.createContext({ window, URL, document: { readyState: 'loading', addEventListener() {} }, setTimeout() {} });
for (const f of ['b2b.js', 'b2b-meeting.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '../assets', f), 'utf8'), env);
const doc = (file_name, values, status = 'done') => ({ file_name, status, extracted: { fields: Object.fromEntries(Object.entries(values).map(([k, value]) => [k, { value }])) } });

test('다른 회사 서류 섞임: 번호가 다르면 알리고, 법인번호가 같은 다른 사업장·번호 없는 서류는 알리지 않는다', () => {
  const a = doc('a.pdf', { name: '가상상사', business_no: '111-11-11111' }), b = doc('b.pdf', { business_no: '2222222222' });
  assert.deepEqual(B.mixedCompany([a, b]), ['a.pdf(가상상사)', 'b.pdf']);
  assert.deepEqual(B.mixedCompany([a, doc('c.pdf', { business_no: '1111111111' }), doc('d.pdf', {})]), []);
  const corp = '1101111234567';
  assert.deepEqual(B.mixedCompany([doc('a', { business_no: '1111111111', corporate_no: corp }), doc('b', { business_no: '2222222222', corporate_no: '110111-1234567' })]), []);
  assert.equal(B.mixedCompany([b], { confirmed_at: 'x', name: '저장', business_no: '1111111111' }).length, 2);
  assert.deepEqual(B.mixedCompany([a, { ...b, status: 'failed' }]), []);
});
test('주소 오타: 한두 글자만 다를 때만 알린다', () => {
  const x = '경기도 용인시 처인구 양지면 주북로 1';
  assert.equal(B.nearlySame(x, x.replace('용인시', '용인서')), true);
  assert.equal(B.nearlySame(x, x.replaceAll(' ', '')), false);
  assert.equal(B.nearlySame(x, '서울특별시 강서구 수명로 68'), false);
  assert.match(B.docAlerts([], null, { address: x, head_office_address: x.replace('시 ', '서 ') })[0], /한두 글자/);
});
test('업로드: 형식·빈 파일·크기 이유를 따로 말하고, 2분 넘은 대기만 지연으로 본다', () => {
  assert.match(B.fileProblem({ name: 'a.txt', size: 1 }), /PDF/);
  assert.match(B.fileProblem({ name: 'a.pdf', size: 0 }), /빈 파일/);
  assert.match(B.fileProblem({ name: 'a.pdf', size: 20 * 1048576 + 1 }), /20\.1MB/);
  assert.equal(B.fileProblem({ name: 'A.PDF', size: 20 * 1048576 }), '');
  const at = '2026-12-25T00:00:00Z', now = Date.parse(at);
  assert.equal(B.isSlow([{ status: 'queued', created_at: at }], now + 60000), false);
  assert.equal(B.isSlow([{ status: 'working', created_at: at }], now + 121000), true);
  assert.equal(B.isSlow([{ status: 'done', created_at: at }], now + 999999), false);
});
test('금액: 억·만 보조 표시, 쉼표가 있어도 같은 금액', () => {
  assert.equal(M.approx(5842258839), '약 58.4억 원'); assert.equal(M.approx(-25980000), '약 -2,598만 원');
  assert.equal(M.approx(99999999), '약 1억 원'); assert.equal(M.approx(9999), ''); assert.equal(M.approx(null), '');
  assert.equal(B.differs('revenue', B.uniqueValues('revenue', [{ value: 5842258839 }]), '5,842,258,839'), false);
  assert.equal(B.differs('revenue', B.uniqueValues('revenue', [{ value: 5842258839 }]), '5,842,258,838'), true);
});
test('한 장 자료: 회사 이름은 고를 때만, 부채비율은 둘 다 확인했을 때만, 고른 공고와 일정만 넣는다', () => {
  const facts = M.finances({ financial_year: 2025, liabilities: 1135379013, equity: 732384893 }, []);
  const row = (id, schedule) => ({ n: { id, data: { title: '공고 ' + id }, schedule }, j: { bucket: 'ok' } });
  const rows = [row('a', { deadline: '2027-01-05', kind: 'open' }), row('b', { kind: 'budget', label: '예산 소진 시까지' }), row('c', { kind: 'unknown', label: '원문 일정 확인' })];
  const sheet = o => window.B2BMeeting.sheetHTML({ facts, confirmed: new Set(['liabilities', 'equity']), rows, today: '2026-12-25', tasks: [0, 0], ready: true, ...o });
  const html = sheet({ company: '<b>가상' });
  for (const p of [/&lt;b&gt;가상/, /부채비율 155%/, /약 11\.4억 원/, /마감 2027-01-05/, /예산 소진 시까지/, /일정 확인/]) assert.match(html, p);
  assert.doesNotMatch(sheet({ confirmed: new Set(['equity']) }), /부채비율/);
  assert.doesNotMatch(sheet({ picked: new Set(['b']) }), /공고 a|공고 c/);
  assert.match(sheet({ picked: new Set() }), /공고를 넣지 않았습니다/);
});
