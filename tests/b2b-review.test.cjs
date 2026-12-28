const { test } = require('node:test');
const assert = require('node:assert/strict');
const R = require('../assets/b2b-review.js');
const today = '2026-12-19';
const raw = (period, deadline, note, cond = {}) => ({
  deadline, data: { period, cond: { deadline_note: note, ...cond } }
});
const fixed = end => raw('2026.12.01 ~\n' + end, end);
const venture = raw('차수별 상이', '2027-12-07',
  '월별 차수 온라인신청(1월 01.04.~01.08., 2월 02.01.~02.05., 3월 03.02.~03.08., … 12월 12.01.~12.07.). 신청 종료일 18시 마감. 기관추천은 추천기관 자체 일정에 따름');
venture.id = 'PBLN_000000000128463';
venture.data.title = '2027년 벤처나라제품 지정 신청 공고';

test('128463 월별 온라인 접수는 명시된 회차만 안내하고 마지막 마감일로 계산하지 않는다', () => {
  for (const [day, label] of [
    [today, '다음 회차 1월 4일~8일'], ['2027-01-05', '이번 회차 1월 4일~8일'],
    ['2027-01-09', '다음 회차 2월 1일~5일'], ['2027-03-09', '차수별 일정 확인'],
    ['2027-12-05', '이번 회차 12월 1일~7일']
  ]) {
    const s = R.schedule(venture, day);
    assert.equal(s.label, label);
    assert.equal(s.deadline, null); assert.equal(s.days, null); assert.equal(s.soon, false);
  }
});

test('128425 회차별 접수와 128439 단독 2차 모집을 구분한다', () => {
  const n = raw('2027.01.04 ~\n2027.09.17', '2027-09-17',
    '회차별 접수: 제1회 2027. 01. 04. ∼ 2027. 01. 22. / 제2회 2027. 05. 04. ∼ 2027. 05. 21. / 제3회 2027. 09. 01. ∼ 2027. 09. 17.');
  assert.equal(R.schedule(n, '2027-02-01').label, '다음 회차 5월 4일~21일');
  assert.equal(R.schedule(n, '2027-09-15').soon, false);
  const one = raw('2026.12.16 ~\n2026.12.23', '2026-12-23', '2026. 12. 16(수) ~ 12. 23(수) 18:00 까지',
    { other_required: ['베트남시장 1차 기 신청기업은 2차 모집 접수 제외'] });
  assert.equal(R.schedule(one, today).label, '접수 중 · D-4');
});

test('128321 회차별 지원액과 신청자격은 여러 접수 구간의 근거가 아니다', () => {
  const n = raw('2026.12.21 ~ 2026.12.23', '2026-12-23',
    '2026. 12. 21.(월) ~ 2026. 12. 23.(수), 09:00 ~ 18:00 / 군·구 방문접수(우편접수 불가)',
    { other_required: ['회차별 신청자격이 다름'], summary: '회차별 사업비 5천만원/3천만원/2천만원. 회차별 상이' });
  assert.equal(R.schedule(n, today).label, '12월 21일 접수 시작');
  assert.equal(R.schedule(n, today).soon, true);
});

test('128442 접수 전과 128444 단일 마감, 오늘 및 7일 양쪽 경계', () => {
  const n = raw('2026.12.28 ~\n2027.01.15', '2027-01-15', '2026. 12. 28.(월) ~ 2027. 1. 15.(금)');
  assert.equal(R.schedule(n, today).label, '12월 28일 접수 시작');
  assert.equal(R.schedule(n, '2026-12-28').label, '접수 중 · D-18');
  const one = raw('2026.12.16 ~\n2026.12.22', '2026-12-22', '2026. 12. 16.(수) ~ 2026. 12. 22.(화) 23:59까지');
  assert.equal(R.schedule(one, today).label, '접수 중 · D-3');
  assert.match(R.schedule(one, '2026-12-22').label, /오늘 마감/);
  for (const [day, soon] of [[18, false], [19, true], [26, true], [27, false]]) {
    assert.equal(R.schedule(fixed('2026-12-' + day), today).soon, soon);
  }
});

test('128451 예산 소진, 128443 상시, 128336 선착순, 조건·근거에만 있는 예외도 임박 제외', () => {
  for (const [n, label] of [
    [raw('예산 소진시까지', null, '공고일로부터 예산 소진 시까지(사업기간 내)'), '예산 소진 시까지'],
    [raw('상시 접수', null, '상시'), '상시'],
    [raw('2026.12.09 ~ 2026.12.23', '2026-12-23', '선착순 접수로 조기마감될 수 있음'), '선착순 접수'],
    [raw('모집 완료시까지', today), '모집 완료 시까지'],
    [raw('2026.10.01 ~ 2026.12.19', today, '', { other_required: ['사업비 소진 시 조기 마감'] }), '예산 소진 시까지'],
    [raw('2026.10.01 ~ 2026.12.19', today, '', { evidence: [{ field: 'deadline', quote: '차수별 상이' }] }), '차수별 일정 확인'],
    [raw('2026.10.01 ~ 2026.12.19', today, '', { summary: '접수 기간은 차수별로 정해집니다.' }), '차수별 일정 확인']
  ]) {
    const s = R.schedule(n, today);
    assert.equal(s.label, label); assert.equal(s.days, null); assert.equal(s.soon, false);
  }
});

test('불명확·불일치·잘못된 날짜·중지 공고는 추측하지 않는다', () => {
  for (const n of [
    raw('추후 공지', today), raw('사업별 상이', today), raw('', today),
    raw('2026.02.30 ~ 2026.12.19', today), raw('2026.12.20 ~ 2026.12.19', today),
    raw('2026.12.01 ~ 2026.12.22', today), raw('2026.12.01 ~ 2026.12.19', today, '~ 12. 25.'),
    raw('2026.12.01 ~ 2026.12.19', today, '마감은 2026년 12월 21일'),
    raw('2026.12.01 ~ 2026.12.19', today, '12월 24일까지'),
    raw('2026.12.01 ~ 2026.12.19', today, '', { deadline: '2026-12-26' }),
    raw('2026.12.11 ~ 2026.12.24', '2026-12-24', '상시 접수(예산 소진 시까지) / 기본정보 접수기간: 2026.12.11 ~ 2026.12.24 (두 정보가 서로 다름)')
  ]) assert.equal(R.schedule(n, today).label, '원문 일정 확인');
  assert.equal(R.schedule({ ...fixed(today), active: false }, today).soon, false);
});

test('소관·수행 기관을 순서대로 한 번씩 표시한다', () => {
  assert.equal(R.agency({ agency: '조달청', executor: '직접수행' }), '조달청 · 직접수행');
  assert.equal(R.agency({ agency: '조달청', executor: '조달청' }), '조달청');
  assert.equal(R.agency({ executor: '수행기관' }), '수행기관');
  assert.equal(R.agency({}), '');
});

function row(id, key, n, search = '제조') {
  return {
    n: { id, search, schedule: R.schedule(n, today) },
    j: ['near', 'source'].includes(key) ? { bucket: 'check', checkGroup: key } : { bucket: key }
  };
}
const rows = [
  row('round', 'ok', venture), row('near', 'near', fixed('2026-12-22')),
  row('no', 'no', fixed(today)), row('source', 'source', fixed(today)),
  row('late', 'ok', fixed('2026-12-26')), row('early', 'ok', fixed('2026-12-24'), '관광'),
  row('budget', 'near', raw('예산 소진시까지', today))
];
const ids = a => a.map(r => r.n.id);

test('판정별로 묶고 확실한 마감부터, 전체 마감순은 판정과 무관하게 정렬한다', () => {
  assert.deepEqual(ids(R.results(rows, '', 'all', 'review').list), ['early', 'late', 'round', 'near', 'budget', 'source']);
  assert.deepEqual(ids(R.results(rows, '', 'all', 'deadline').list), ['source', 'near', 'early', 'late', 'round', 'budget']);
});

test('검색 후 모든 분류의 건수와 화면·인쇄용 범위가 함께 바뀐다', () => {
  const view = (bucket, limit) => R.results(rows, '제조', bucket, 'review', limit);
  assert.deepEqual(view('near', 10).counts, { ok: 2, near: 2, source: 1, no: 1 });
  assert.deepEqual(ids(view('near', 1).visible), ['near']);
  assert.deepEqual(ids(view('near', 2).visible), ['near', 'budget']);
  assert.deepEqual(ids(view('no', 10).visible), ['no']);
  assert.deepEqual(ids(view('all', 3).visible), ['late', 'round', 'near']);
  assert.deepEqual(R.results(rows, '없는 조건', 'all', 'review', 10).visible, []);
});

test('오늘 연락은 미룬 연락 포함, 새 공고는 고객별, 대행은 단일 마감의 진행 건만 센다', () => {
  const customers = [
    { id: 'A', confirmed_at: today, next_contact_on: today, seen_notice_ids: ['late'] },
    { id: 'B', confirmed_at: today, next_contact_on: '2026-12-12' },
    { id: 'C', next_contact_on: '2026-12-25' }, { id: 'D' }
  ];
  const links = [['A','late','검토'], ['A','round','검토'], ['B','budget','신청 완료'], ['B','early','탈락'],
    ['B','late','선정'], ['B','near','포기'], ['B','source','서류 준비'], ['A','missing','검토']];
  const news = rows.filter(r => ['round', 'late', 'early', 'near', 'source'].includes(r.n.id));
  const calculate = () => R.tasks(customers, links.map(([customer_id, notice_id, stage]) => ({ customer_id, notice_id, stage })),
    () => news, id => rows.find(x => x.n.id === id)?.n, today);
  const work = calculate();
  assert.deepEqual(work.contact.map(x => x.c.id), ['B', 'A']);
  assert.deepEqual(ids(work.due), ['source', 'late']);
  assert.equal(work.fresh.length, 9);
  assert.equal(calculate().fresh.length, 9);
  customers[0].seen_notice_ids.push('round');
  assert.equal(calculate().fresh.length, 8);
  assert.deepEqual(calculate().fresh.filter(x => x.n.id === 'round').map(x => x.c.id), ['B']);
});

test('새 공고는 최근 7일 등록분 중 안 맞는 공고와 다른 지역·대상 공고를 뺀다', () => {
  const at = (id, group, reg_date, extra = {}) => { const r = row(id, group, fixed('2027-01-20')); r.n.data = { ...r.n.data, reg_date }; return { ...r, ...extra }; };
  const day = '2026-12-28';
  const list = [at('source', 'source', '2026-12-24'), at('ok', 'ok', '2026-12-21'), at('old', 'ok', '2026-12-20'), at('no', 'no', '2026-12-24'),
    at('future', 'ok', '2026-12-29'), at('blank', 'ok', ''), at('far', 'source', '2026-12-24', { fit: { far: true, tier: 0, match: 0, local: 0 } })];
  assert.deepEqual(ids(R.newsRows(list, day)), ['ok', 'source']);
});

test('확인했어요는 소유자·고객을 제한하고 동시 변경을 합치며 같은 공고는 중복 저장하지 않는다', async () => {
  let ids = ['old'], version = 1, writes = 0;
  const sb = { from(table) {
    assert.equal(table, 'b2b_customers');
    const filters = {};
    const match = () => { assert.equal(filters.id, 'A'); assert.equal(filters.owner, 'me'); };
    const record = () => ({ seen_notice_ids: ids.slice(), updated_at: version });
    let patch;
    return {
      eq(key, value) { filters[key] = value; return this; },
      single() { match(); return { data: record() }; },
      update(value) { patch = value; return this; },
      select() {
        if (!patch) return this;
        match(); assert.equal(filters.updated_at, version);
        assert.deepEqual(Object.keys(patch), ['seen_notice_ids']);
        if (!writes++) { version++; ids.push('other'); return { data: [] }; }
        ids = patch.seen_notice_ids; return { data: [record()] };
      }
    };
  } };
  await R.acknowledge(sb, 'me', 'A', 'current');
  await R.acknowledge(sb, 'me', 'A', 'current');
  assert.equal(writes, 2);
  assert.deepEqual(ids, ['old', 'other', 'current']);
});
