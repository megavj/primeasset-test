// 기능·정보 검수 후속 3+4 (2026-12-21) 회귀 시험. 별도 패키지 없이 실제 화면 스크립트를 작은 흉내 화면에서 실행한다.
// 탭 뒤로가기(11번)는 me-upgrade·talk-upgrade 시험, 옛 주소 7개(10번)는 qa-board 시험, 메인비즈 주소(8번)는 b2b-consult 시험에 있다.
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const tick = () => new Promise(resolve => setImmediate(resolve));

// ── 흉내 화면: 이 시험들이 쓰는 만큼만(노드·속성·이벤트·간단한 선택자) ──
class Node {
  constructor(tag = 'div') { this.tagName = String(tag).toUpperCase(); this.children = []; this.attrs = {}; this.events = {}; this.dataset = {}; this.style = {}; this.className = ''; this.hidden = false; this.value = ''; this._text = null; this.nodeType = 1; this.parent = null; }
  set textContent(v) { this.children = []; this._text = String(v); }
  get textContent() { return this._text != null && !this.children.length ? this._text : this.children.map(c => typeof c === 'string' ? c : c.textContent).join(''); }
  get innerText() { return this.textContent; }
  get childElementCount() { return this.children.filter(c => c instanceof Node).length; }
  get firstElementChild() { return this.children.find(c => c instanceof Node) || null; }
  get isConnected() { return true; }
  setAttribute(k, v) { v = String(v); this.attrs[k] = v; if (k === 'class') this.className = v; else if (k === 'id') this.id = v; else if (k === 'hidden') this.hidden = true; else if (k === 'href') this.href = v; else if (k.startsWith('data-')) this.dataset[k.slice(5).replace(/-(\w)/g, (_, c) => c.toUpperCase())] = v; }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  removeAttribute(k) { delete this.attrs[k]; if (k === 'hidden') this.hidden = false; }
  hasAttribute(k) { return k in this.attrs; }
  addEventListener(type, fn) { (this.events[type] = this.events[type] || []).push(fn); }
  removeEventListener() {}
  fire(type, event = {}) { for (const fn of this.events[type] || []) fn(Object.assign({ preventDefault() {}, stopPropagation() {}, target: this, currentTarget: this }, event)); }
  click() { this.fire('click'); }
  _adopt(items) { return items.flat(Infinity).filter(x => x != null && x !== false).map(x => { if (x instanceof Node) x.parent = this; return x; }); }
  append(...items) { this._text = null; this.children.push(...this._adopt(items)); }
  prepend(...items) { this._text = null; this.children.unshift(...this._adopt(items)); }
  replaceChildren(...items) { this._text = null; this.children = this._adopt(items); }
  after(...items) { const list = this.parent ? this.parent.children : null; if (list) list.splice(list.indexOf(this) + 1, 0, ...this.parent._adopt(items)); else this.siblingsAfter = (this.siblingsAfter || []).concat(items); }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter(c => c !== this); }
  contains(node) { return node === this || this.all().includes(node); }
  all() { return this.children.filter(c => c instanceof Node).flatMap(c => [c, ...c.all()]); }
  matches(sel) { return sel.split(',').some(one => { one = one.trim(); const m = one.match(/^([a-z0-9]*)(?:#([\w-]+))?((?:\.[\w-]+)*)(?:\[([\w-]+)(?:=["']?([^"'\]]*)["']?)?\])?$/i); if (!m) return false; const [, tag, id, cls, attr, val] = m; return (!tag || this.tagName === tag.toUpperCase()) && (!id || this.id === id) && (!cls || cls.slice(1).split('.').every(c => this.className.split(/\s+/).includes(c))) && (!attr || (attr in this.attrs && (val === undefined || this.attrs[attr] === val))); }); }
  querySelectorAll(sel) { const last = sel.trim().split(/\s+/).pop(); return this.all().filter(n => n.matches(last)); }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  closest(sel) { for (let n = this; n; n = n.parent) if (n.matches(sel)) return n; return null; }
  focus() { Node.focused = this; }
  getBoundingClientRect() { return { top: 0, bottom: 0, left: 0, right: 0, width: 10, height: 10 }; }
  get classList() { const self = this; const list = () => self.className.split(/\s+/).filter(Boolean); return { add(...c) { self.className = [...new Set([...list(), ...c])].join(' '); }, remove(...c) { self.className = list().filter(x => !c.includes(x)).join(' '); }, contains: c => list().includes(c), toggle(c, on) { const has = list().includes(c); if (on === undefined ? !has : on) this.add(c); else this.remove(c); } }; }
}
const makeDocument = (extra = {}) => {
  const body = new Node('body'), byId = new Map(), listeners = {};
  const document = {
    body, readyState: 'complete', activeElement: null,
    createElement: tag => new Node(tag), createTextNode: String,
    createDocumentFragment: () => new Node('fragment'),
    getElementById(id) { if (!byId.has(id)) { const n = new Node('div'); n.id = id; n.attrs.id = id; byId.set(id, n); body.append(n); } return byId.get(id); },
    querySelector: sel => body.querySelector(sel), querySelectorAll: sel => body.querySelectorAll(sel),
    addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); }, removeEventListener() {},
    fire(type, event = {}) { for (const fn of listeners[type] || []) fn(Object.assign({ preventDefault() {}, target: body }, event)); },
    ...extra
  };
  return document;
};
const media = matches => ({ matches, addEventListener() {}, addListener() {} });

// ── 27번: 보험나이 ──────────────────────────────────────────
function newsPage(payload) {
  const document = makeDocument();
  const state = { payload, fetched: 0 };
  const window = { matchMedia: () => media(false), addEventListener() {}, crypto: {} };
  const fetch = async () => { state.fetched++; return { ok: true, json: async () => JSON.parse(JSON.stringify(state.payload)) }; };
  vm.runInNewContext(read('assets/news.js'), { window, document, fetch, URL, AbortController, setTimeout, clearTimeout, location: { hostname: 'local.invalid', origin: 'https://local.invalid', pathname: '/news/' }, navigator: {}, localStorage: {}, getComputedStyle: () => ({}) });
  return { window, document, state, $: id => document.getElementById(id) };
}
const emptyNews = { ok: true, news: [], insurers: { 손해보험: [], 생명보험: [] } };
const ymd = s => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
const daysIn = (y, m) => new Date(y, m, 0).getDate();
// 따로 적은 검산식: 기준일 − 생년월일을 ○년 ○개월 ○일로 빼기(일이 모자라면 한 달, 달이 모자라면 한 해를 빌린다)
function diffYMD(b, r) {
  let y = r.getFullYear() - b.getFullYear(), m = r.getMonth() - b.getMonth(), d = r.getDate() - b.getDate();
  if (d < 0) { m -= 1; d += daysIn(r.getFullYear(), r.getMonth() === 0 ? 12 : r.getMonth()); }
  if (m < 0) { y -= 1; m += 12; }
  return { y, m, d };
}

test('27 보험나이: 2월 29일생·31일생·8월 31일생·평범한 날의 경계가 날짜 차이로 센 6개월과 같다', () => {
  const { window } = newsPage(emptyNews);
  const age = (birth, ref) => { const r = window.PA_INSURANCE_AGE.compute(ymd(birth), ymd(ref)); return [r.age, r.insuranceAge, r.daysToHalf]; };
  // [생년월일, 기준일, 만 나이, 보험나이, 6개월이 차는 날까지 남은 날(지났으면 0 이하)]
  const cases = [
    // 평범한 날: 3월 15일생은 9월 15일에 올라간다
    ['1980-03-15', '2026-03-14', 45, 46], ['1980-03-15', '2026-03-15', 46, 46], ['1980-03-15', '2026-09-14', 46, 46, 1], ['1980-03-15', '2026-09-15', 46, 47, 0],
    // 2월 29일생: 평년에도 8월 29일에 6개월이 찬다(예전에는 9월 1일). 만 나이는 평년 3월 1일에 오른다
    ['1980-02-29', '2026-02-28', 45, 46], ['1980-02-29', '2026-03-01', 46, 46], ['1980-02-29', '2026-08-28', 46, 46, 1], ['1980-02-29', '2026-08-29', 46, 47, 0], ['1980-02-29', '2026-08-31', 46, 47], ['1980-02-29', '2026-09-01', 46, 47],
    ['1980-02-29', '2028-02-28', 47, 48], ['1980-02-29', '2028-02-29', 48, 48], ['1980-02-29', '2028-08-29', 48, 49, 0],
    // 31일생: 6개월 뒤 달에 31일이 없으면 그 달 말일이 아니라 다음 달 1일(예전에는 말일)
    ['1980-10-31', '2027-04-29', 46, 46, 2], ['1980-10-31', '2027-04-30', 46, 46, 1], ['1980-10-31', '2027-05-01', 46, 47, 0],
    ['1980-12-31', '2027-06-30', 46, 46, 1], ['1980-12-31', '2027-07-01', 46, 47, 0],
    ['1980-03-31', '2026-09-30', 46, 46, 1], ['1980-03-31', '2026-10-01', 46, 47, 0],
    ['1980-05-31', '2026-11-30', 46, 46, 1], ['1980-05-31', '2026-12-01', 46, 47, 0],
    // 31일생이어도 6개월 뒤 달에 31일이 있으면 그날
    ['1980-01-31', '2026-07-30', 46, 46, 1], ['1980-01-31', '2026-07-31', 46, 47, 0], ['1980-07-31', '2027-01-30', 46, 46, 1], ['1980-07-31', '2027-01-31', 46, 47, 0],
    // 8월 31일생: 2월 말일이 아니라 3월 1일(평년·윤년 모두)
    ['1980-08-31', '2027-02-27', 46, 46, 2], ['1980-08-31', '2027-02-28', 46, 46, 1], ['1980-08-31', '2027-03-01', 46, 47, 0],
    ['1980-08-31', '2028-02-29', 47, 47, 1], ['1980-08-31', '2028-03-01', 47, 48, 0],
    // 8월 29·30일생: 2월 29일이 있는 해에는 29일생만 그날, 없으면 3월 1일
    ['1980-08-29', '2027-02-28', 46, 46, 1], ['1980-08-29', '2027-03-01', 46, 47, 0], ['1980-08-29', '2028-02-28', 47, 47, 1], ['1980-08-29', '2028-02-29', 47, 48, 0],
    ['1980-08-30', '2028-02-29', 47, 47, 1], ['1980-08-30', '2028-03-01', 47, 48, 0],
    // 연말·연초를 넘는 경우와 태어난 날
    ['1980-07-15', '2027-01-14', 46, 46, 1], ['1980-07-15', '2027-01-15', 46, 47, 0], ['2026-12-21', '2026-12-21', 0, 0], ['2026-06-21', '2026-12-21', 0, 1, 0]
  ];
  for (const [birth, ref, manAge, insAge, left] of cases) {
    const got = age(birth, ref);
    assert.deepEqual(got.slice(0, 2), [manAge, insAge], `${birth} 생, 기준일 ${ref}`);
    if (left !== undefined) assert.equal(got[2], left, `${birth} 생, 기준일 ${ref} 남은 날`);
  }
  // 전수 검산: 1980~1981년의 모든 생일 × 2026~2028년의 매 3일 → 따로 적은 날짜 빼기와 결과가 같고, '6개월이 차는 날'이 정확히 그 경계다
  let checked = 0;
  for (let b = ymd('1980-01-01'); b <= ymd('1981-12-31'); b = new Date(b.getFullYear(), b.getMonth(), b.getDate() + 1)) {
    for (let r = ymd('2026-01-01'); r <= ymd('2028-12-31'); r = new Date(r.getFullYear(), r.getMonth(), r.getDate() + 3)) {
      const got = window.PA_INSURANCE_AGE.compute(b, r), want = diffYMD(b, r);
      if (got.age !== want.y || got.insuranceAge !== want.y + (want.m >= 6 ? 1 : 0) || (r >= got.halfPoint) !== (want.m >= 6)) assert.fail(`${b.toDateString()} / ${r.toDateString()}: ${JSON.stringify([got.age, got.insuranceAge])} ≠ ${JSON.stringify(want)}`);
      checked++;
    }
    const mark = window.PA_INSURANCE_AGE.compute(b, ymd('2026-12-21')).halfPoint, dayBefore = new Date(mark.getFullYear(), mark.getMonth(), mark.getDate() - 1);
    assert.equal(diffYMD(b, mark).m, 6, '6개월이 차는 날 ' + b.toDateString()); assert.equal(diffYMD(b, mark).d < 3, true);
    assert.equal(diffYMD(b, dayBefore).m, 5, '그 전날은 5개월 ' + b.toDateString());
  }
  assert.ok(checked > 200000);
});

test('27 보험나이 화면: 결과 문장과 참고용 안내 문구 유지', () => {
  const { $ } = newsPage(emptyNews);
  const run = (birth, ref) => { $('birth-date').value = birth; $('reference-date').value = ref; $('age-form').fire('submit'); return [$('age-main').textContent, $('age-tip').textContent]; };
  assert.deepEqual(run('19800229', '20260829'), ['만 46세 → 보험나이 47세', '생일 6개월 이후 — 현재 보험나이 47세 적용 중']);
  assert.deepEqual(run('19800229', '20260828'), ['만 46세 → 보험나이 46세', '생일 6개월 이전 — 1일 후 47세로 올라갑니다']);
  assert.deepEqual(run('19801031', '20270430'), ['만 46세 → 보험나이 46세', '생일 6개월 이전 — 1일 후 47세로 올라갑니다']);
  assert.deepEqual(run('800315', '20260915'), ['만 46세 → 보험나이 47세', '생일 6개월 이후 — 현재 보험나이 47세 적용 중']);
  $('age-result').hidden = true; $('birth-date').value = '20270101'; $('reference-date').value = '20260101'; $('age-form').fire('submit');
  assert.equal($('age-result').hidden, true); assert.match($('age-error').textContent, /기준일보다 이전/);
  assert.match(read('news/index.html'), /계산 결과는 참고용이며 실제 청약 시 해당 상품의 약관과 보험사 전산을 확인하세요\./);
});

// ── 25번·17번: 보험뉴스 분류 단추와 원수사정보 보험사 수 ──────────────
test('25 글이 0건인 분류 단추는 숨기고, 글이 생기면 다시 보인다 · 17 원수사정보는 무엇을 센 숫자인지 적는다', async () => {
  const item = (category, more = {}) => ({ title: category + ' 소식', source: '출처', category, date: '2026-12-20', link: 'https://example.invalid/a', ...more });
  const payload = { ok: true, news: [item('금융당국'), item('금융당국'), item('상품·약관'), item('보험금·보상', { isPromo: true }), item(undefined)],
    insurers: { 손해보험: [{ name: '가나손해' }, { name: '다라화재' }], 생명보험: [{ name: '마바생명' }] } };
  const { $, state } = newsPage(payload);
  const buttons = () => $('news-filters').children, shown = () => buttons().filter(b => !b.hidden).map(b => b.textContent);
  assert.deepEqual(buttons().map(b => b.textContent), ['전체', '뉴스포트', '금융당국', '협회자료', '설계사·GA', '상품·약관', '보험금·보상', '판례·분쟁', '질병·의학', '기타']);
  assert.equal(shown().length, 10);                                  // 자료를 받기 전에는 모두 보인다
  await tick(); await tick();
  assert.deepEqual(shown(), ['전체', '금융당국', '상품·약관', '보험금·보상', '기타']); // 추천글만 있는 분류와 분류가 빈 글('기타')도 센다
  buttons().find(b => b.textContent === '상품·약관').click();
  assert.equal($('news-count').textContent, '1건 · 최신순');
  state.payload = { ...payload, news: [item('판례·분쟁'), item('뉴스포트 기사', { category: '협회자료', newsSource: 'newsport' })] };
  $('refresh-data').click(); await tick(); await tick();
  assert.deepEqual(shown(), ['전체', '뉴스포트', '협회자료', '상품·약관', '판례·분쟁']); // 새로 생긴 분류는 다시 보이고, 지금 고른 분류는 0건이어도 남는다
  assert.equal($('news-count').textContent, '0건 · 최신순');
  buttons()[0].click();
  assert.deepEqual(shown(), ['전체', '뉴스포트', '협회자료', '판례·분쟁']);
  assert.equal($('insurer-count').textContent, '연락처가 등록된 보험사 3개 중 3개 표시');
  $('insurer-search').value = '가나'; $('insurer-search').fire('input');
  assert.equal($('insurer-count').textContent, '연락처가 등록된 보험사 3개 중 1개 표시');
});

// ── 17번: 나머지 화면의 보험사 수 ──────────────────────────────
test('17 첫 화면 31곳은 실적 있는 제휴 보험사 수, 전산접속 창은 등록된 목록 개수', () => {
  const home = read('index.html');
  const data = JSON.parse(home.match(/<script type="application\/json" id="perf-data">([\s\S]*?)<\/script>/)[1]);
  const withResult = Object.values(data.carriers).filter(c => c.prem.reduce((a, b) => a + b, 0) > 0).length;
  const kpi = home.match(/<span class="pb-kpi__label">([^<]+)<\/span><p class="pb-kpi__value"><b data-pb-stat="carriers" data-pb-count>(\d+)<\/b><small>곳<\/small>/);
  assert.equal(kpi[1], '실적 있는 제휴 보험사');
  assert.equal(Number(kpi[2]), withResult);
  assert.equal(withResult, 31); assert.equal(Object.keys(data.carriers).length, 33);
  const portals = {}; vm.runInNewContext(read('assets/insurer-portals.js'), { window: portals });
  assert.equal(portals.PA_PORTALS.length, 33);
  assert.match(read('assets/quick-panels.js'), /'전산접속 주소가 등록된 보험사 ' \+ all\.length \+ '곳'/);
});

// ── 23번: 프리미엄본부 창 ─────────────────────────────────────
test('23 홈페이지 있는 본부는 링크 칸, 준비 중 본부는 이름만 한 줄로 묶는다(이름은 모두 남김)', () => {
  const document = makeDocument();
  const rootNode = new Node('div'); rootNode.setAttribute('data-premium-branches', ''); document.body.append(rootNode);
  const make = (tag, cls, attr) => { const n = new Node(tag); n.setAttribute('class', cls); if (attr) n.setAttribute(attr, ''); return n; };
  const toggle = make('button', 'premium-branches__toggle'), panel = make('nav', 'premium-branches__panel'), list = make('ul', 'premium-branches__list'), count = make('span', 'x', 'data-premium-branch-count');
  panel.append(count, list); rootNode.append(toggle, panel);
  let render;
  const branches = [{ no: '188', url: 'https://188.primeasset.info/' }, { no: '227', url: '' }, { no: '236', url: '' }, { no: '255', url: 'https://prime255.com/' }, { no: '384', url: '' }];
  const window = { matchMedia: () => media(true), PA_BRANCHES: { subscribe(fn) { render = fn; fn(branches); } } };
  vm.runInNewContext(read('assets/premium-branches.js'), { window, document });
  const items = () => list.querySelectorAll('.premium-branches__item'), line = () => panel.querySelector('.premium-branches__pending');
  assert.deepEqual(items().map(a => [a.tagName, a.href, a.textContent]), [['A', 'https://188.primeasset.info/', '188본부홈페이지 ↗'], ['A', 'https://prime255.com/', '255본부홈페이지 ↗']]);
  assert.ok(items().every(a => a.target === '_blank' && /noopener/.test(a.rel)));
  assert.equal(line().textContent, '홈페이지 준비 중: 227본부 · 236본부 · 384본부');
  assert.equal(line().hidden, false);
  assert.equal(panel.textContent.match(/준비 중/g).length, 1);        // '준비 중'은 한 번만
  assert.equal(count.textContent, '5');
  for (const b of branches) assert.ok(panel.textContent.includes(b.no + '본부'), b.no);   // 본부 이름은 하나도 빠지지 않는다
  render(branches.filter(b => b.url));                                  // 모두 홈페이지가 생기면 묶음 줄이 사라진다
  assert.equal(line().hidden, true); assert.equal(line().textContent, ''); assert.equal(items().length, 2);
  render([]);
  assert.match(list.textContent, /공개된 본부가 없습니다/);
  const fallback = {}; vm.runInNewContext(read('assets/branches.js'), { window: fallback, URL, document: { readyState: 'loading', addEventListener() {}, querySelectorAll: () => [], getElementById: () => null } });
  let first; fallback.PA_BRANCHES.subscribe(listed => { first = listed; });
  assert.equal(first.length, 19); assert.deepEqual([...first].filter(b => b.url).map(b => b.no), ['188', '255']);
});

// ── 7번: 관리자 'AI 질문·비용' 화면 ─────────────────────────────
test('7 관리자 메뉴는 권한 확인 뒤에만 그린다(로그인 전·권한 없음에는 펼침 단추·메뉴 이름·메뉴 찾기 없음)', () => {
  const document = makeDocument();
  const slot = new Node('div'); slot.setAttribute('data-admin-navigation', 'ask'); document.body.append(slot);
  const window = { matchMedia: () => media(true) };
  vm.runInNewContext(read('assets/admin-navigation.js'), { window, document });
  document.fire('DOMContentLoaded');
  assert.equal(slot.childElementCount, 0);                              // 화면이 열려도 저절로 채우지 않는다
  let prevented = 0;
  document.fire('keydown', { metaKey: true, key: 'k', preventDefault() { prevented++; } });
  assert.equal(prevented, 0);                                           // 메뉴가 없으면 ⌘/Ctrl K 도 열리지 않는다
  window.PA_ADMIN_NAV.mount();
  assert.equal(slot.childElementCount, 1);
  assert.equal(slot.querySelectorAll('a').length, 14);
  assert.match(slot.textContent, /관리자 메뉴.*가입 승인.*메뉴 권한/);
  window.PA_ADMIN_NAV.unmount();
  assert.equal(slot.childElementCount, 0); assert.doesNotMatch(slot.textContent, /가입 승인|메뉴 권한|관리자 메뉴/);
  const admin = read('assets/ask-admin.js');
  assert.match(admin, /async function boot\(\) \{\s*if \(ctx\) ctx\.dispose\(\);\s*hideNav\(\);/);
  assert.match(admin, /ctx = await U\.connect\(root, true, \(\) => \{ sequence\+\+; closeDialog\(\); hideNav\(\); \}\); if \(!ctx\) return;\s*window\.PA_ADMIN_NAV\?\.mount\(\);/);
  assert.match(admin, /hideNav\(\);\s*U\.gate\(root, '관리자 권한을 확인해 주세요'/);
  assert.equal((read('assets/admin.js').match(/PA_ADMIN_NAV\.create\(/g) || []).length, 1); // 관리자 첫 화면은 예전처럼 권한 확인 뒤 직접 그린다
});

test('7 안내 문구: 관리자 화면의 로그인 안 됨·권한 없음에는 화면에 맞는 짧은 안내만(가입 3단계 안내 없음)', async () => {
  async function open(admin, session, profile) {
    const document = makeDocument(); let guides = 0;
    const sb = { auth: { onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }), getSession: async () => ({ data: { session } }) }, rpc: async () => ({ data: [profile] }) };
    const guide = () => { guides++; const n = new Node('section'); n.textContent = '가입부터 이용까지 3단계'; return n; };
    const window = { PA_AUTH: { url: 'https://db.invalid', anonKey: 'k' }, supabase: {}, PA_SB: sb, PA_ASK: { create: () => ({ dispose() {} }) },
      PA_SIGNUP: { guide, readProfile: async () => ({ data: [profile] }), loadBranches: async () => {}, resolveProfile: async (_, p) => p, complete: () => true } };
    vm.runInNewContext(read('assets/ask-account.js'), { window, document });
    const app = new Node('div');
    const ctx = await window.PA_ASK_ACCOUNT.connect(app, admin);
    return { text: app.textContent, guides, ctx, link: (app.querySelector('a') || {}).href };
  }
  const member = { status: 'active', is_admin: false }, session = { user: { id: 'u' }, access_token: 't' };
  const out = await open(true, null);
  assert.equal(out.text, '로그인이 필요합니다관리자만 이용할 수 있는 화면입니다. 관리자 계정으로 로그인해 주세요.로그인하기');
  assert.equal(out.guides, 0); assert.equal(out.link, '/members/#login'); assert.equal(out.ctx, null);
  const denied = await open(true, session, member);
  assert.equal(denied.text, '관리자만 볼 수 있습니다AI 질문 전체 통계는 승인된 관리자 계정에서만 확인할 수 있습니다.인트라넷으로');
  assert.equal(denied.guides, 0); assert.equal(denied.ctx, null);
  const pending = await open(true, session, { status: 'pending', is_admin: false });
  assert.match(pending.text, /^가입 승인 대기 중/); assert.equal(pending.guides, 1);   // 승인 대기에는 가입 안내가 그대로 나온다
  const me = await open(false, null);                                                     // '내 정보' 화면의 안내는 예전 그대로
  assert.match(me.text, /^로그인이 필요합니다설계사 인트라넷에 로그인하면 내 정보와 AI 질문 기록을 확인할 수 있습니다\./); assert.equal(me.guides, 1);
  assert.ok((await open(true, session, { status: 'active', is_admin: true })).ctx);       // 관리자는 통과
});

// ── 9번: 작성글모음 글 번호 ───────────────────────────────────
test('9 글 번호 형식이 틀리면 서버에 묻지 않고 안내한다', () => {
  const js = read('assets/articles.js');
  const defs = js.match(/  const isUuid = [^\n]+\n  const routeId = [^\n]+\n(?:  \/\/[^\n]*\n)*  const badRouteId = [^\n]+\n/)[0];
  const probe = hash => vm.runInNewContext(defs + '; [routeId(), badRouteId()]', { location: { hash } });
  const id = '0f8fad5b-d9cb-469f-a165-70867728950e';
  assert.deepEqual([...probe('#a=' + id)], [id, false]);
  assert.deepEqual([...probe('')], [null, false]);
  assert.deepEqual([...probe('#guide')], [null, false]);
  for (const bad of ['#a=', '#a=12345', '#a=' + id.slice(1), '#a=' + id + '0', '#a=zzzzzzzz-zzzz-zzzz-zzzz-zzzzzzzzzzzz', '#a=' + id.replace(/-/g, ''), '#A=x'])
    assert.deepEqual([...probe(bad)], [null, true], bad);
  // 글 보기(art_get)는 형식이 맞는 번호에서만 부르고, 틀린 번호는 권한 확인 뒤 바로 안내한다
  const route = js.slice(js.indexOf('async function route('), js.indexOf('// 글을 보고 목록으로 돌아오면'));
  assert.match(route, /if \(id\) \{[\s\S]*?return viewArticle\(id, epoch\);\s*\}\s*if \(!q \|\| !q\.allowed\) return failed\(\{ message: 'art_forbidden' \}\);\s*if \(badRouteId\(\)\) return gate\('글을 찾을 수 없습니다', '주소의 글 번호가 올바르지 않습니다\. 목록에서 다시 열어 주세요\.'/);
  assert.equal((js.match(/rpc\('art_get'/g) || []).length, 1);
});

// ── 12번: 법인영업 조건 없이 찾기 ────────────────────────────────
test('12 조건을 하나도 고르지 않으면 찾지 않고 안내한다(회사 이름만으로는 조건이 아님)', () => {
  const nodes = new Map();
  const get = id => { if (!nodes.has(id)) nodes.set(id, { value: '', hidden: false, textContent: '', boxes: [], querySelectorAll(sel) { return this.boxes.filter(b => sel === 'input' || b.checked); }, append() {}, replaceChildren() {}, setAttribute() {}, click() {}, reset() {}, checkValidity: () => true, reportValidity: () => true }); return nodes.get(id); };
  const window = { B2BReview: require('../assets/b2b-review.js'), matchMedia: () => media(false) };
  const code = read('assets/b2b.js');
  vm.runInNewContext(code, { window, URL, setTimeout() {}, confirm: () => true, document: { readyState: 'loading', getElementById: get, addEventListener() {}, querySelectorAll: () => [] } });
  const core = window.B2BCore, chosen = () => core.hasCondition(core.company());
  get('f-female').value = 'unknown';
  assert.equal(chosen(), false);
  get('f-name').value = '가상상사'; assert.equal(chosen(), false);
  for (const [id, value] of [['f-region', '서울'], ['f-ind', '제조업'], ['f-est', '2020-01'], ['f-emp', '0'], ['f-rev', '12'], ['f-type', '법인'], ['f-ceo', '45'], ['f-female', 'no'], ['f-products', '김치']]) {
    const before = get(id).value; get(id).value = value; assert.equal(chosen(), true, id); get(id).value = before;
  }
  get('f-certs').boxes = [{ checked: true, value: '벤처기업' }]; assert.equal(chosen(), true); get('f-certs').boxes = [];
  get('f-want').boxes = [{ checked: true, value: '자금' }]; assert.equal(chosen(), true); get('f-want').boxes = [{ checked: false, value: '자금' }];
  assert.equal(chosen(), false);
  const submit = code.slice(code.indexOf("$('b2-form').addEventListener('submit'"), code.indexOf("$('b2-form').addEventListener('invalid'"));
  assert.match(submit, /if \(!hasCondition\(company\(\)\)\) \{[\s\S]*?'조건을 하나 이상 골라 주세요\. 전체 목록은 ‘전체 공고’에서 볼 수 있습니다\.';[\s\S]*?return;\s*\}[\s\S]*run\(true\);/);
  assert.match(code, /fillCompany\(c\); S\.pendingSearch = hasCondition\(company\(\)\);/);          // 조건 없이 저장된 옛 입력은 자동으로 찾지 않는다
  const html = read('members/b2b/index.html');
  assert.match(html, /<p id="b2-form-status" role="status" aria-live="polite"><\/p>\s*<\/form>/);
  assert.match(html, /id="b2-tab-catalog"[^>]*>전체 공고<\/button>/);                                // 전체 목록 보기는 그대로
});

// ── 13번: 시안 화면 ─────────────────────────────────────────
test('13 시안 26쪽은 지우지 않고 검색 제외를 유지하며, 깨진 링크 2종이 없다', () => {
  const pages = [];
  (function walk(dir) { for (const name of fs.readdirSync(path.join(root, dir))) { const rel = dir + '/' + name; if (fs.statSync(path.join(root, rel)).isDirectory()) walk(rel); else if (name === 'index.html') pages.push(rel); } })('lab');
  assert.equal(pages.length, 26);
  const sitemap = read('sitemap.xml');
  assert.doesNotMatch(sitemap, /\/lab\//);
  assert.doesNotMatch(read('robots.txt'), /Disallow:\s*\/lab/);   // 막아 두면 검색 로봇이 페이지 안의 '검색 제외' 표시를 읽지 못한다
  for (const page of pages) {
    const html = read(page);
    assert.match(html, /<meta name="robots" content="noindex(?:,\s*nofollow)?">/, page);
    assert.doesNotMatch(html, /__fixture\//, page);
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
      if (!/^(?:\.\.?\/|\/(?!\/))/.test(href)) continue;          // 사이트 안 주소만 본다
      const target = path.posix.normalize(href.startsWith('/') ? href : path.posix.join('/' + path.posix.dirname(page), href)).split(/[?#]/)[0];
      const file = path.join(root, target.endsWith('/') ? target + 'index.html' : target);
      assert.ok(fs.existsSync(file), page + ' → ' + href);
    }
  }
  for (const page of ['lab/intranet-home/index.html', 'lab/intranet-sidebar/index.html']) {
    const html = read(page);
    assert.match(html, /<a data-nav-key="join" href="https:\/\/open\.kakao\.com\/o\/sFMF26y"/);
    assert.match(html, /<a class="pa-side-link" href="https:\/\/bohumnote\.com\/" title="보험노트 공식 홈페이지"/);
    assert.match(html, /<a href="\/privacy\/">개인정보처리방침<\/a>/);
  }
});

// ── 4번·19번: 인트라넷 찾기 창과 업무 도구 개수 ─────────────────────
test('4 찾기 결과 0건 안내는 불러오지 못한 목록이 있어도 나오고 낭독 칸으로 알린다 · 19 업무 도구 개수는 보이는 칸 수', () => {
  const chat = read('assets/members-chat.js');
  assert.match(chat, /const SEARCH_EMPTY = '맞는 도구·자료·질문이 없습니다\. 다른 말로 찾아 보세요\.';/);
  const sync = chat.slice(chat.indexOf('function syncSearchEmpty()'), chat.indexOf('function drawTools()'));
  // 판정식만 떼어 내 경우별로 확인한다
  const decide = vm.runInNewContext('(' + `function (terms, tools, posts, history) {
    const toolsSection = { hidden: tools }, postSection = { hidden: posts.hidden }, historySection = { hidden: history.hidden };
    const postsLoaded = posts.loaded, postsFailed = posts.failed, historyLoaded = history.loaded, historyFailed = history.failed;
    ${sync.match(/const none = [^\n]+/)[0]}
    ${sync.match(/const empty = [^\n]+/)[0]}
    return empty;
  }` + ')');
  const ok = { loaded: true, failed: false, hidden: true }, hit = { loaded: true, failed: false, hidden: false }, loading = { loaded: false, failed: false, hidden: false }, failed = { loaded: false, failed: true, hidden: false };
  assert.equal(decide([/x/], true, ok, ok), true);              // 셋 다 맞는 것이 없음
  assert.equal(decide([/x/], true, ok, failed), true);          // 질문 내역을 불러오지 못했어도 안내(예전에는 나오지 않았다)
  assert.equal(decide([/x/], true, failed, failed), true);
  assert.equal(decide([/x/], true, ok, loading), false);        // 아직 불러오는 중이면 기다린다
  assert.equal(decide([/x/], false, ok, ok), false);            // 맞는 도구가 있음
  assert.equal(decide([/x/], true, hit, ok), false);            // 맞는 자료가 있음
  assert.equal(decide([], true, ok, ok), false);                // 찾는 말이 없으면 안내하지 않는다
  assert.match(sync, /if \(empty\) announce\.textContent = SEARCH_EMPTY;\s*else if \(announce\.textContent === SEARCH_EMPTY\) announce\.textContent = '';/);
  assert.match(chat, /const announce = el\('p', \{ class: 'sr', role: 'status', 'aria-live': 'polite' \}\);/);
  assert.match(chat, /historyFailed = true; syncSearchEmpty\(\);/); assert.match(chat, /postsFailed = true; syncSearchEmpty\(\);/);
  assert.match(chat, /historyFailed = false;\s*drawHistory\(\); syncSearchEmpty\(\);/); assert.match(chat, /postsFailed = false;\s*drawPosts\(\); syncSearchEmpty\(\);/);
  const home = read('assets/home-next-a.js');
  assert.match(home, /toolsCount\.textContent = \(tools\.length \+ quick\.childElementCount\) \+ '개';/);
  assert.doesNotMatch(home, /'nx-count' \}, tools\.length \+ '개'/);
  assert.ok(home.indexOf('toolsCount.textContent =') > home.indexOf("quick.append(el('li', {}, el('a', { class: 'nx-q'"), '빠른 칸을 다 만든 뒤에 센다');
});

// ── 21번: 보험자료 같은 주제 글 연결 ─────────────────────────────
test("21 겹치는 글은 글 끝 '같은 주제 다른 글'로 서로 잇는다(지금 있는 글만, 다른 글에는 없음)", async () => {
  class El { constructor(tag) { this.tag = tag; this.children = []; this.style = {}; this.className = ''; }
    append(...n) { this.children.push(...n); } replaceChildren(...n) { this.children = n; } setAttribute() {} addEventListener() {}
    get textContent() { return this.children.map(n => typeof n === 'string' ? n : n.textContent).join(' '); } set textContent(s) { this.replaceChildren(s); }
    find(cls) { const out = []; (function walk(n) { for (const c of n.children) if (c instanceof El) { if (c.className.split(' ').includes(cls)) out.push(c); walk(c); } })(this); return out; } }
  const post = (slug, date, question, meta = {}) => ({ slug, question, body_html: '<p>본문</p>', meta: { date, field: '보상', ...meta } });
  async function visit(slug, rows) {
    const app = new El('div');
    const document = { getElementById: id => id === 'qa-app' ? app : null, querySelector: () => null, createElement: tag => new El(tag), createDocumentFragment: () => new El('f'), createTextNode: s => s };
    const sb = { auth: { getSession: async () => ({ data: { session: { user: { id: 'me' }, access_token: 't' } } }), onAuthStateChange() {} },
      rpc: () => ({ setHeader: () => ({ data: false }) }),
      from: () => ({ select() { return this; }, setHeader() { return this; }, eq() { return this; }, limit() { return this; }, then(resolve) { resolve({ data: rows.map(r => ({ ...r })) }); } }) };
    const window = { paClient: async () => sb, addEventListener() {}, scrollTo() {}, PA_SIGNUP: { readProfile: async () => ({ data: [{ status: 'active' }] }), resolveProfile: async (_, p) => p, complete: () => true, cleanArticle: html => html.replace(/<[^>]+>/g, '') } };
    vm.runInNewContext(read('assets/qa-board.js'), { window, document, location: new URL('/qa/?p=' + slug + '&field=보상', 'https://local.invalid'), URLSearchParams });
    await tick(); await tick();
    const section = app.find('qa-related')[0];
    return section ? { title: section.children[0].textContent, links: section.find('qa-related-list')[0].children.map(li => [li.children[0].href, li.children[0].textContent]) } : null;
  }
  const rows = [post('indemnity-insurance-claim-documents-guide', '2026-12-20', '실손 공통서류'), post('indemnity-medical-claim-required-documents-09e9', '2026-12-13', '실손 통원 금액별'),
    post('indemnity-medical-claim-required-documents', '2026-12-01', '실손 입원·통원'), post('other-post', '2026-11-30', '다른 글'),
    post('ischemic-heart-diagnosis-claim-documents', '2026-12-08', '허혈 초진기록지')];
  const first = await visit('indemnity-medical-claim-required-documents', rows);
  assert.equal(first.title, '같은 주제 다른 글');
  assert.deepEqual(first.links, [                                 // 자기 글은 빼고 최신순, 목록으로 돌아갈 조건(분야)을 주소에 그대로 둔다. 묶음의 넷째 글은 지금 없어서 빠진다
    ['/qa/?field=' + encodeURIComponent('보상') + '&p=indemnity-insurance-claim-documents-guide', '실손 공통서류 2026.12.20'],
    ['/qa/?field=' + encodeURIComponent('보상') + '&p=indemnity-medical-claim-required-documents-09e9', '실손 통원 금액별 2026.12.13']]);
  assert.equal((await visit('indemnity-insurance-claim-documents-guide', rows)).links.length, 2);  // 서로 가리킨다
  assert.equal(await visit('other-post', rows), null);                                               // 묶음에 없는 글에는 구역이 없다
  assert.equal(await visit('ischemic-heart-diagnosis-claim-documents', rows), null);                 // 짝이 되는 글이 지금 없으면 구역도 없다
  // 발행 쪽에서 글 자료에 meta.related 를 넣으면 같은 구역에 나오고, 가리킴을 받은 글에서도 보인다
  const more = [post('a-post', '2026-12-02', '가 글', { related: ['b-post', 'missing-post'] }), post('b-post', '2026-12-01', '나 글')];
  assert.deepEqual((await visit('a-post', more)).links.map(l => l[1]), ['나 글 2026.12.01']);
  assert.deepEqual((await visit('b-post', more)).links.map(l => l[1]), ['가 글 2026.12.02']);
  const js = read('assets/qa-board.js'), groups = vm.runInNewContext(js.match(/const RELATED = (\[[\s\S]*?\n  \]);/)[1]);
  assert.equal(groups.length, 6); assert.equal(groups.flat().length, 14); assert.equal(new Set(groups.flat()).size, 14);
  assert.match(read('assets/qa.css'), /\.qa-related-list a\{[^}]*font-size:16px/);
});

// ── 22번·26번: 문구 ────────────────────────────────────────
test("22 보험위키 실손 유지조건: 재가입 조건은 '2013년 4월부터', 그 전은 '2013년 3월 이전'으로 같은 글 세 주소 모두 통일", () => {
  const pages = ['wiki/articles/silson/03/index.html', 'wiki/category/medical/silson/by-period/maintain/01/index.html', 'wiki/category/medical/silson/by-period/maintain/index.html'];
  const bodies = pages.map(page => { const html = read(page); return html.slice(html.indexOf('<article class="article"'), html.indexOf('</article>')); });
  for (const body of bodies) {
    assert.match(body, /2013년 4월부터 2021년 6월까지 판매된 계약은 15년이며, 2013년 3월 이전에 가입한 초기 계약에는 재가입 조건이 없습니다\./);
    assert.match(body, /2013년 3월 이전에 가입해 재가입 조건이 없는 계약을 대상으로/);
    // 공식 자료로 확인한 예외 한 줄: 2013년 1월에 나온 단독형 실손은 그때부터 재가입 조건이 있다(감독규정 부칙, 금융위·금감원 2012.12.21)
    assert.match(body, /다만 2013년 1~3월에 가입한 단독형 실손에는 재가입 조건\(최대 15년\)이 있으므로 증권으로 확인합니다\./);
    assert.doesNotMatch(body, /2013년부터/);
    assert.deepEqual([...new Set(body.match(/2013년[^<.,(]{0,8}/g).map(s => s.match(/2013년(?: \d+(?:~\d+)?월(?:부터| 이전|에))?/)[0]))].sort(), ['2013년 1~3월에', '2013년 3월 이전', '2013년 4월부터']);
  }
  assert.equal(new Set(bodies.map(b => b.replace(/ class="on" aria-current="page"/g, ''))).size, 1);   // 세 주소의 글 내용은 같다
});

test("26 성장 스토리 '숫자로 보는 성장': '현재' 대신 기준 시점을 적는다(첫 화면 2025년 1~12월 숫자는 그대로)", () => {
  const story = read('story/index.html');
  const about = story.slice(story.indexOf('id="about"'), story.indexOf('id="difference"'));
  assert.match(about, /<li class="g-tile">설계사 <b>1,200명<\/b>, 전국 사무실 <b>62개<\/b> \(2026년 3월 CY'25 연도대상 기준\)<\/li>/);
  assert.doesNotMatch(about, /현재/);
  assert.match(story, /<li><b>2026\.03<\/b> CY'25 프리미엄 연도대상/);     // 연혁의 같은 행사
  assert.match(about, /2025년 1~12월 장기 인보장성보험 합계: 월납보험료 <b>50억 2,332만 원<\/b>/);
  assert.match(read('index.html'), /2025년 1~12월/);
});

// ── 자원 버전 ─────────────────────────────────────────────
test('바뀐 css·js 를 쓰는 화면의 ?v= 와 서비스워커 캐시 이름을 갱신했다', () => {
  const { createHash } = require('node:crypto');
  const hash = file => createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex').slice(0, 10);
  const uses = { 'index.html': ['premium-branches.js', 'premium-branches.css'], 'news/index.html': ['news.js'], 'qa/index.html': ['qa-board.js', 'qa.css'],
    'members/index.html': ['members-chat.js', 'home-next-a.js', 'quick-panels.js'], 'members/admin/ask/index.html': ['admin-navigation.js', 'ask-account.js', 'ask-admin.js'],
    'members/admin/index.html': ['admin-navigation.js'], 'members/me/index.html': ['ask-account.js', 'ask-profile.js'], 'members/articles/index.html': ['articles.js'],
    'members/wiki/index.html': ['wiki-member.js', 'qa.css'] };
  for (const [page, files] of Object.entries(uses)) for (const file of files)
    assert.ok(read(page).includes('assets/' + file + '?v=' + hash('assets/' + file) + '"'), page + ' ← ' + file);
  const b2b = read('members/b2b/index.html');
  assert.equal((b2b.match(/\/assets\/b2b[\w-]*\.(?:js|css)\?v=20261221-4"/g) || []).length, 10);
  assert.doesNotMatch(b2b, /\?v=20261221-[123]"/);
  assert.match(read('sw.js'), /^var VERSION = 'pa-static-v(6[6-9]|[7-9][0-9])-[a-z0-9-]+';/m);
});
