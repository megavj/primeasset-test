const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const R = require('../assets/b2b-review.js');
const F = require('../assets/b2b-catalog.js');
const source = fs.readFileSync(path.join(__dirname, '../assets/b2b.js'), 'utf8');
const url = 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000128463';
function screen(links = []) {
  const window = {
    matchMedia: () => ({ matches: false }), B2BReview: R, B2BCatalog: F,
    B2BCustomers: {
      customerStatus: () => 'ready',
      isLinked: (cid, nid) => links.some(l => l.customer_id === cid && l.notice_id === nid)
    }
  };
  vm.runInNewContext(source, { window, URL, document: { readyState: 'loading', addEventListener() {} }, setTimeout() {} });
  const core = window.B2BCore;
  const n = core.prepareNotice({ id: 'N', active: true, data: {
    title: '공고', url, period: '상시 접수', regions: ['전국'],
    cond: { employees_min: 5, regions: ['전국'], evidence: [{ field: 'regions', quote: '전국 기업 신청 가능' }] }
  } });
  core.S.saved.set('N', { memo: '공고 공통 메모' });
  return { core, n };
}
const people = [{ id: 'A', name: '가상 A', profile: { emp: null } }, { id: 'B', name: '가상 B', profile: { emp: 3 } }];
function db(response, existing) {
  const inserts = [], reads = [];
  const sb = {
    from(table) {
      assert.equal(table, 'b2b_customer_notices');
      const query = {};
      let inserting = false;
      return {
        insert(row) { inserting = true; inserts.push(row); return this; },
        select() { return this; },
        eq(key, value) { query[key] = value; return this; },
        single() {
          if (inserting) return response || { data: { id: 'link', ...inserts.at(-1) } };
          reads.push(query); return { data: existing };
        }
      };
    }
  };
  return { sb, inserts, reads };
}

test('관심 공고에서 고객별로 다시 판정하고 한 고객만 대행 연결하면 그 고객에게만 진행 보기가 나온다', async () => {
  const links = [], { core, n } = screen(links);
  const choice = id => core.S.comparisons.set(n.id, { id });
  const html = () => core.savedCard(n, people);
  assert.doesNotMatch(html(), /data-saved-link|data-saved-progress|b2-verdict/);
  choice('A');
  assert.match(html(), /한 가지 확인/);
  assert.match(html(), /data-question-field="f-emp"/);
  core.S.comparisons.get('N').answers = { emp: 8 };
  assert.match(html(), /신청 검토/);
  assert.match(html(), /data-saved-link/);
  assert.equal(people[0].profile.emp, null);
  const { sb, inserts } = db();
  links.push(await R.saveLink(sb, 'me', 'A', n.id));
  assert.deepEqual(inserts, [{ owner: 'me', customer_id: 'A', notice_id: 'N', stage: '검토', memo: '' }]);
  assert.match(html(), /data-saved-progress>신청 진행 중 · 고객 열기/);
  assert.doesNotMatch(html(), /data-saved-link/);
  choice('B');
  assert.match(html(), /해당 없음/);
  assert.doesNotMatch(html(), /data-saved-progress|data-saved-reset/);
  assert.match(html(), /공고 공통 메모/);
  assert.equal(core.S.company, undefined);
});

test('고객이 없거나 종료된 관심 공고에는 새 연결 버튼을 만들지 않는다', () => {
  const { core, n } = screen();
  assert.match(core.savedCard(n, []), /확인·저장한 고객이 없습니다/);
  core.S.comparisons.set(n.id, { id: 'A' });
  assert.doesNotMatch(core.savedCard(n, []), /data-saved-link/);
  n.active = false; core.prepareNotice(n);
  assert.doesNotMatch(core.savedCard(n, people), /data-saved-link/);
});

test('동시에 연결한 행은 소유자·고객·공고를 모두 확인해 읽고 기존 메모와 단계를 유지한다', async () => {
  const row = { id: 'link', customer_id: 'B', notice_id: 'N', owner: 'me', stage: '신청 완료', memo: '가상 진행 기록' };
  const { sb, inserts, reads } = db({ error: { code: '23505' } }, row);
  assert.deepEqual(await R.saveLink(sb, 'me', 'B', 'N'), row);
  assert.deepEqual(reads, [{ owner: 'me', customer_id: 'B', notice_id: 'N' }]);
  assert.equal(inserts.length, 1);
  assert.equal(row.stage, '신청 완료');
  assert.equal(row.memo, '가상 진행 기록');
});

test('저장 실패와 다른 고객의 응답은 연결 성공으로 보지 않는다', async () => {
  for (const response of [{ error: { code: 'denied' } }, { data: null },
    { data: { id: 'old', customer_id: 'A', notice_id: 'N', owner: 'me' } }]) {
    const { sb, reads } = db(response);
    await assert.rejects(R.saveLink(sb, 'me', 'B', 'N'));
    assert.deepEqual(reads, []);
  }
});

test('공고문과 첨부 파일명·형식을 나누고 원문 외 파일 링크나 태그는 만들지 않는다', () => {
  const { core, n } = screen();
  n.data.url = url + '&memo=private#private';
  n.data.files = [
    { kind: 'attach', name: '<신청서> & 양식.HwPx', url: 'https://private.invalid' },
    { kind: 'body', name: '공고문.pdf', _dl: 'token' },
    { kind: 'attach', name: '별지' }, { kind: 'other', name: '미표시.doc' }
  ];
  const html = core.card({ n });
  assert.match(html, /공고문<.*PDF.*공고문.pdf.*첨부<.*HWPX.*&lt;신청서&gt; &amp; 양식.HwPx.*형식 미상.*별지/s);
  assert.ok(html.includes('href="' + url + '" target="_blank" rel="noopener noreferrer">기업마당 원문에서 내려받기'));
  assert.doesNotMatch(html, /private|token|<신청서>|미표시| download=/);
});

test('이전 자료나 빈 파일명은 원문에서 첨부 확인으로 대체하고 잘못된 주소는 링크하지 않는다', () => {
  const { core, n } = screen();
  for (const files of [undefined, null, {}, [], [null, { kind: 'body', name: ' ' }, { kind: 'attach', name: 'https://private.invalid/?token' }]]) {
    n.data.files = files;
    const html = core.card({ n });
    assert.match(html, /원문에서 첨부 확인/);
    assert.doesNotMatch(html, /b2-files|token/);
  }
  n.data.url = 'javascript:alert(1)';
  assert.doesNotMatch(core.card({ n }), /javascript:|data-public-link|href=/);
});
