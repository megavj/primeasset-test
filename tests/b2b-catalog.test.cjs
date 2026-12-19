const { test } = require('node:test');
const assert = require('node:assert/strict');
const F = require('../assets/b2b-catalog.js');
const R = require('../assets/b2b-review.js');

function row(id, regions, field, agency, executor, types, targets, days, reg_date = '2026-12-01') {
  return {
    id, search: [id, agency, executor].join(' ').toLowerCase(),
    schedule: { days, deadline: days == null ? null : String(days).padStart(2, '0') },
    data: { regions, field, agency, executor, reg_date, cond: { support_types: types, targets } }
  };
}
const notices = [
  row('A', ['전국'], '내수', '조달청', '직접수행', ['수출·판로', '인증·특허'], ['중소기업', '창업기업'], null, '2026-12-18'),
  row('B', ['경기', '서울'], '내수', '경기도', '경기진흥원', ['수출·판로','수출·판로'], ['중소기업', '중소기업'], 7),
  row('C', ['경기'], '금융', '경기도', '직접수행', ['융자·보증'], ['소상공인'], 30),
  row('D', ['부산'], '내수', '부산광역시', '부산진흥원', ['수출·판로'], [], 0),
  row('E', ['전국', '경기'], '기타', '중소벤처기업부', '직접수행', ['기타'], ['개인'], 31),
  row('F', ['경기'], '기술', '경기도', '경기진흥원', ['기타'], null, 8)
];
const index = F.index(notices, ['서울', '경기', '부산', '강원']);
const search = filters => F.search(index, filters, R.byDeadline);
const ids = filters => search(filters).list.map(n => n.id);

test('분야와 지원 방식은 별도이며 소관·수행기관, 검색어, 복수 지원 대상을 함께 적용한다', () => {
  assert.deepEqual(ids({ field: '수출·판로' }), []);
  assert.deepEqual(ids({ type: '내수' }), []);
  assert.deepEqual(ids({ field: '기타' }), ['E']);
  assert.deepEqual(ids({ type: '기타' }), ['F', 'E']);
  const f = { region: '서울', field: '내수', type: '수출·판로', target: '창업기업',
    agency: '조달청', executor: '직접수행', q: ' A ' };
  assert.deepEqual(ids(f), ['A']);
  assert.deepEqual(ids({ ...f, executor: '조달청' }), []);
  assert.deepEqual(ids({ ...f, agency: '직접수행' }), []);
  assert.deepEqual(ids({ ...f, q: '경기' }), []);
});

test('각 건수는 나머지 조건을 유지하고 해당 값만 바꾼 실제 결과 수와 같다', () => {
  for (const f of [
    {}, { region: '경기', type: '수출·판로' }, { region: '서울', national: false, field: '내수' },
    { q: '진흥원', target: '중소기업', uncertain: false }, { region: '경기', field: '금융', executor: '부산진흥원' }
  ]) {
    const { counts } = search(f);
    for (const k of Object.keys(F.labels)) {
      for (const [v, count] of counts[k]) assert.equal(count, ids({ ...f, [k]: v }).length, k + '=' + v);
    }
  }
  assert.equal(search({}).counts.type.get('수출·판로'), 3);
  assert.equal(search({ uncertain: false }).counts.target.get('중소기업'), 2);
  assert.equal(search({ field: '내수', q: '없는검색어' }).withoutQuery, 3);
});

test('전국 포함·제외, 전국 전용, 여러 시도가 함께 있는 공고를 중복 없이 센다', () => {
  assert.deepEqual(ids({ region: '경기' }), ['B', 'F', 'C', 'E', 'A']);
  assert.deepEqual(ids({ region: '경기', national: false }), ['B', 'F', 'C']);
  assert.deepEqual(ids({ region: '전국', national: false }), ['E', 'A']);
  assert.equal(search({ region: '경기' }).counts.region.get('전국'), 2);
  assert.equal(search({ national: false }).counts.region.get('강원'), 0);
});

test('대상 누락과 불확실한 조건은 확인 필요로 남기고 따로 보거나 제외할 수 있다', () => {
  for (const k of [null, {}, { targets: [] }, { targets: [' ', null] }, { targets: ['미상'] },
    { targets: ['중소기업'], confidence: 'low' }]) assert.deepEqual(F.targets(k), ['확인 필요']);
  assert.deepEqual(ids({ target: '확인 필요' }), ['D', 'F']);
  assert.deepEqual(ids({ target: '중소기업' }), ['D', 'B', 'F', 'A']);
  assert.deepEqual(ids({ target: '중소기업', uncertain: false }), ['B', 'A']);
});

test('0건에서 조건 하나씩 풀기, 마감 경계, 최신 정렬과 원래 순서 보존', () => {
  const zero = search({ region: '부산', national: false, type: '융자·보증' });
  assert.equal(zero.list.length, 0);
  assert.equal(zero.counts.region.get(''), 1);
  assert.equal(zero.counts.type.get(''), 1);
  assert.deepEqual(ids({ deadline: '7' }), ['D', 'B']);
  assert.deepEqual(ids({ deadline: '30' }), ['D', 'B', 'F', 'C']);
  assert.deepEqual(ids({ sort: 'latest', field: '내수' }), ['A', 'D', 'B']);
  assert.deepEqual(notices.map(n => n.id), ['A', 'B', 'C', 'D', 'E', 'F']);
});
