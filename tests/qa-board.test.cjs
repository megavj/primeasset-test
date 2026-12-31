'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createHash } = require('node:crypto');
const file = name => path.join(__dirname, '..', name);
const read = name => fs.readFileSync(file(name), 'utf8');
const js = read('assets/qa-board.js');

class Element {
  children = [];
  style = {};
  append(...nodes) { this.children.push(...nodes); }
  replaceChildren(...nodes) { this.children = nodes; }
  setAttribute() {}
  addEventListener() {}
  get textContent() { return this.children.map(n => typeof n === 'string' ? n : n.textContent).join(' '); }
  set textContent(s) { this.replaceChildren(s); }
}

const fresh = { slug: 'only-in-database', question: '새 글 제목', body_html: '<p>회원 본문</p>',
  meta: { date: '2026-12-19', field: '약관', summary3: ['요약'] } };

async function visit(query, { status = 'active', listed = [fresh], exact = [], changed = false, complete = true } = {}) {
  const app = new Element(), calls = [], clean = [];
  const document = { getElementById: id => id === 'qa-app' ? app : null, querySelector: () => null,
    createElement: () => new Element(), createDocumentFragment: () => new Element(), createTextNode: s => s };
  let reads = 0, onAuth;
  const sb = {
    auth: {
      getSession: async () => ({data: {session: !status ? null : {user: {id: ++reads > 1 && changed ? 'other' : 'me'}, access_token: 'sample'}}}),
      onAuthStateChange: fn => { onAuth = fn; }
    },
    rpc(name) { assert.equal(name, 'qa_can_delete'); return {setHeader: () => ({data: false})}; },
    from(table) {
      const call = {table};
      calls.push(call);
      return {
        select(fields) { call.fields = fields; return this; },
        setHeader(k, v) { call[k] = v; return this; },
        eq(k, v) { call[k] = v; return this; },
        limit(n) { call.limit = n; return this; },
        then(resolve) {
          const from = call.slug ? [...exact, ...listed].filter(r => r.slug === call.slug) : listed;
          resolve({data: from.map(r => Object.fromEntries(call.fields.split(',').map(k => [k, r[k]])))});
        }
      };
    }
  };
  const window = { paClient: async () => sb, addEventListener() {}, scrollTo() {},
    PA_SIGNUP: { readProfile: async () => ({data: [{status}]}), resolveProfile: async (_, p) => p,
      complete: () => complete, cleanArticle(html) { clean.push(html); return html.replace(/<[^>]+>/g, ''); } } };
  vm.runInNewContext(js, { window, document, location: new URL('/qa/' + query, 'https://local.invalid'), URLSearchParams });
  await new Promise(resolve => setImmediate(resolve));
  return {app, calls, clean, logout: () => onAuth('SIGNED_OUT', null)};
}

test('승인 회원이 주소 파일 없는 새 글을 본문 정리 절차를 거쳐 연다', async () => {
  const hash = createHash('sha256').update(js).digest('hex').slice(0, 10);
  assert.ok(read('qa/index.html').includes('/assets/qa-board.js?v=' + hash));
  assert.equal(fs.existsSync(file('qa/2026-12-19-' + fresh.slug)), false);
  const {app, calls, clean, logout} = await visit('?p=' + fresh.slug);
  assert.match(app.textContent, /새 글 제목.*요약.*회원 본문/);
  assert.deepEqual(clean, [fresh.body_html]);
  assert.deepEqual(calls.map(c => [c.fields, c.slug]), [['slug,question,meta,updated_at', undefined], ['slug,body_html', fresh.slug]]);
  logout();
  assert.doesNotMatch(app.textContent, /회원 본문|새 글 제목/);
});

test('첫 조회 범위 밖이면 같은 권한으로 해당 주소 한 건만 확인한다', async () => {
  const {app, calls} = await visit('?p=' + fresh.slug, {listed: [], exact: [fresh]});
  assert.match(app.textContent, /회원 본문/);
  assert.equal(calls.length, 3);
  for (const c of calls) {
    assert.equal(c.table, 'qa_member_posts');
    assert.equal(c.Authorization, 'Bearer sample');
  }
  assert.equal(calls[1].slug, fresh.slug);
  assert.equal(calls[1].limit, 1);
  assert.deepEqual([calls[2].fields, calls[2].slug, calls[2].limit], ['slug,body_html', fresh.slug, 1]);
});

test('목록은 본문을 받지 않고, 검색하면 본문까지 찾는다', async () => {
  const list = await visit('');
  assert.deepEqual(list.calls.map(c => c.fields), ['slug,question,meta,updated_at']);
  assert.deepEqual(list.clean, []);
  const found = await visit('?q=' + encodeURIComponent('회원 본문'));
  assert.match(found.app.textContent, /검색 결과 1건.*새 글 제목/);
  assert.deepEqual(found.calls.map(c => c.fields), ['slug,question,meta,updated_at', 'slug,body_html']);
  assert.match((await visit('?q=' + encodeURIComponent('없는말'))).app.textContent, /검색 결과가 없습니다/);
});

test('비로그인·정보 미입력·승인 대기·정지·계정 교체와 숨긴 글에서 본문 노출 없음', async () => {
  for (const opt of [{status: null}, {complete: false}, {status: 'pending'}, {status: 'suspended'}]) {
    const {calls, clean} = await visit('?p=' + fresh.slug, opt);
    assert.deepEqual(calls, []); assert.deepEqual(clean, []);
  }
  const changed = await visit('?p=' + fresh.slug, {listed: [], exact: [fresh], changed: true});
  assert.deepEqual(changed.clean, []);
  const hidden = await visit('?p=' + fresh.slug, {listed: []});
  assert.match(hidden.app.textContent, /글을 찾을 수 없습니다/);
  assert.deepEqual(hidden.clean, []);
});

test('기존 날짜 주소 267개와 분야 주소 7개의 모든 이동 대상과 파일 유지', async () => {
  const fields = {'business-method':'사업방법서', 'case-law':'판례', compensation:'보상', disputes:'분쟁사례',
    products:'상품·비교', summary:'요약서', terms:'약관'};
  const dated = fs.readdirSync(file('qa')).filter(n => /^\d{4}-\d\d-\d\d-/.test(n));
  assert.equal(dated.length, 267);
  assert.deepEqual(fs.readdirSync(file('qa/field')).sort(), Object.keys(fields).sort());
  const digest = createHash('sha256');
  const check = (dir, target) => {
    const name = 'qa/' + dir + '/index.html', html = read(name);
    digest.update(name).update('\0').update(html);
    assert.ok(html.includes('content="0;url=' + target + '"'));
    assert.ok(html.includes('href="' + target + '"'));
    assert.equal(JSON.parse(html.match(/location\.replace\((.+)\)/)[1]), target);
  };
  // 2026-12-21 기능검수 10번: 글이 지워져 '글을 찾을 수 없습니다'로 가던 옛 주소 7개는 같은 주제의 지금 글(없으면 검색 목록)로 보낸다.
  const moved = {
    'db-insurance-occupation-change-endorsement': '/qa/?q=' + encodeURIComponent('직업 변경'),
    'nh-nonghyup-mobile-e-signature-process': '/qa/?p=nh-nonghyup-mobile-esignature-steps',
    'nh-children-insurance-esign-payment': '/qa/?p=nh-nonghyup-mobile-esignature-steps',
    'nh-imom-children-insurance-riders-surrender-value': '/qa/?p=nh-imom-children-insurance-key-summary',
    'nh-nonghyup-child-insurance-summary-substitute': '/qa/?p=nh-imom-children-insurance-key-summary',
    'nh-nonghyup-children-insurance-key-features': '/qa/?p=nh-imom-children-insurance-key-summary',
    'nh-nonghyup-children-insurance-summary-check': '/qa/?p=nh-imom-children-insurance-key-summary'
  };
  const slugs = new Set(dated.map(dir => dir.slice(11)));
  assert.equal(Object.keys(moved).filter(slug => slugs.has(slug)).length, 7);
  for (const target of Object.values(moved)) {                 // 넘겨 받는 글의 옛 주소는 자기 글을 그대로 가리킨다
    const to = new URLSearchParams(target.split('?')[1]).get('p');
    if (to) assert.ok(slugs.has(to) && !moved[to], to);
  }
  for (const dir of dated.sort()) check(dir, moved[dir.slice(11)] || '/qa/?p=' + dir.slice(11));
  for (const key of Object.keys(fields).sort()) check('field/' + key, '/qa/?field=' + fields[key]);
  // 옛 주소 파일 내용 전체의 지문. 2026-12-21 에 위 7개 주소의 이동 대상을 바꾸면서 새로 계산했다(나머지 260개·분야 7개는 그대로).
  assert.equal(digest.digest('hex'), 'd79de458bb11040b93bd21f11091c57303e79747e1f6b4ecd0e0f2e57eb6aaf7');
  const slug = dated[0].slice(11);
  assert.match((await visit('?p=' + slug, {listed:[{...fresh, slug}]})).app.textContent, /회원 본문/);
  assert.match((await visit('?field=약관')).app.textContent, /새 글 제목/);
});
