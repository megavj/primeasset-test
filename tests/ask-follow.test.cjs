// AI 업무 질문 '이어 묻기' 회귀 시험(2026-12-30). 실제 질문창 스크립트(assets/ask-home.js)를 메모리 안의 가짜 화면·가짜 서버로만 돌린다.
//   node --test tests/ask-follow.test.cjs
// 지키는 약속: 이어 물을 때 화면은 앞 질문 '번호'만 보낸다(글은 보내지 않는다) · 첫 질문과 [새로운 질문하기] 뒤에는 아무것도 붙이지 않는다 ·
//             기록에서 다시 연 질문에 이어 물으면 그 질문 하나만 · 이어받은 답변에만 '… 기준' 한 줄.
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const hash = name => createHash('sha256').update(fs.readFileSync(path.join(root, name))).digest('hex').slice(0, 10);
const source = read('assets/ask-home.js');
const flush = async () => { for (let i = 0; i < 40; i++) await Promise.resolve(); };

// answers: 질문 순서대로 돌려줄 답(result). 가짜 서버는 접수 번호를 q1, q2 … 로 주고, 상태를 물으면 곧바로 '완료'로 답한다.
async function fixture(answers = []) {
  class Target {
    constructor() { this.listeners = new Map(); }
    addEventListener(type, fn) { if (!this.listeners.has(type)) this.listeners.set(type, new Set()); this.listeners.get(type).add(fn); }
    removeEventListener(type, fn) { this.listeners.get(type)?.delete(fn); }
    dispatchEvent(event) { event.preventDefault ||= () => {}; for (const fn of this.listeners.get(event.type) || []) fn(event); }
  }
  class Node extends Target {
    constructor(tag, text = '') {
      super(); this.tagName = this.nodeName = tag.toUpperCase(); this.nodeType = tag === '#text' ? 3 : 1;
      this.childNodes = []; this.parentNode = null; this.attributes = new Map(); this.dataset = {}; this.value = ''; this.text = text;
      this.hidden = false; this.offsetTop = this.offsetWidth = this.scrollTop = this.scrollHeight = this.clientHeight = 0;
      const names = new Set();
      this.classList = { add: (...values) => values.forEach(v => names.add(v)), remove: (...values) => values.forEach(v => names.delete(v)), contains: v => names.has(v),
        toggle(v, force) { const on = force === undefined ? !names.has(v) : Boolean(force); if (on) names.add(v); else names.delete(v); return on; } };
      Object.defineProperty(this, 'className', { get: () => [...names].join(' '), set: v => { names.clear(); String(v).split(/\s+/).filter(Boolean).forEach(n => names.add(n)); } });
    }
    get children() { return this.childNodes.filter(n => n.nodeType === 1); }
    get firstChild() { return this.childNodes[0]; }
    get nextSibling() { const all = this.parentNode ? this.parentNode.childNodes : []; return all[all.indexOf(this) + 1] || null; }
    get isConnected() { return Boolean(this.parentNode); }
    get id() { return this.getAttribute('id'); }
    get textContent() { return this.text + this.childNodes.map(n => n.textContent).join(''); }
    set textContent(value) { this.replaceChildren(); this.text = String(value); }
    setAttribute(name, value) {
      this.attributes.set(name, String(value));
      if (name === 'hidden') this.hidden = true;
      if (name === 'class') this.className = value;
      if (name === 'placeholder') this.placeholder = String(value);
    }
    getAttribute(name) { return this.attributes.get(name) ?? null; }
    append(...nodes) { for (const node of nodes) { node.remove(); node.parentNode = this; this.childNodes.push(node); } }
    prepend(node) { node.remove(); node.parentNode = this; this.childNodes.unshift(node); }
    replaceChildren(...nodes) { this.childNodes.forEach(n => { n.parentNode = null; }); this.childNodes = []; this.text = ''; this.append(...nodes); }
    insertBefore(node, before) { node.remove(); const index = this.childNodes.indexOf(before); this.childNodes.splice(index < 0 ? this.childNodes.length : index, 0, node); node.parentNode = this; }
    replaceWith(node) { const parent = this.parentNode; if (parent) { parent.insertBefore(node, this); this.remove(); } }
    remove() { if (this.parentNode) { this.parentNode.childNodes = this.parentNode.childNodes.filter(n => n !== this); this.parentNode = null; } }
    matches(selector) { return selector.startsWith('.') ? this.classList.contains(selector.slice(1)) : this.tagName === selector.toUpperCase(); }
    querySelectorAll(selector) { const result = []; for (const child of this.children) { if (child.matches(selector)) result.push(child); result.push(...child.querySelectorAll(selector)); } return result; }
    querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
    focus() {}
  }
  const document = new Target(); document.visibilityState = 'visible'; document.body = new Node('body');
  document.createElement = tag => new Node(tag); document.createElementNS = (_, tag) => new Node(tag); document.createTextNode = text => new Node('#text', text);
  const window = new Target(), submits = [], results = new Map(), timers = new Map();
  let nextTimer = 1, count = 0;
  const api = {
    async request(kind, args) {
      const sent = args && JSON.parse(JSON.stringify(args));
      if (kind === 'askQuota') return { quota: { allowed: true, remaining: 9, limit: 10 } };
      if (kind === 'askSubmit') { submits.push(sent); const id = 'q' + (++count); results.set(id, answers[count - 1] || { answer: '답변 ' + count, sources: [] }); return { id, quota: { allowed: true, remaining: 9, limit: 10 } }; }
      if (kind === 'askStatus') return { status: 'done', result: results.get(sent.id) || { answer: '저장된 답변', sources: [] } };
      throw new Error('가짜 서버가 모르는 요청: ' + kind);
    },
    dispose() {}
  };
  window.PA_ASK = { create: () => api, maskResidentId: value => value };
  window.PA_ASK_FORMAT = { fragment: raw => { const node = new Node('fragment'); node.append(document.createTextNode(raw)); return node; }, text: raw => raw };
  const schedule = (fn, ms) => { const id = nextTimer++; timers.set(id, { fn, ms }); return id; };
  const sb = { rpc: async () => ({ data: [{ allowed: true, daily_limit: 10 }] }), auth: { getSession: async () => ({ data: { session: { user: { id: 'fixture-user' } } } }) } };
  let uuid = 0;
  vm.runInNewContext(source, { window, document, CSS: { supports: () => true }, crypto: { randomUUID: () => 'request-' + (++uuid) },
    setTimeout: schedule, clearTimeout: id => timers.delete(id), setInterval: schedule, clearInterval: id => timers.delete(id), URL, console });
  const panel = window.PA_ASK_HOME.create({ sb, approved: true, tools: [], choRx: value => new RegExp(value), owner: 'fixture-user', chat: true });
  document.body.append(panel.node); await flush();
  const find = selector => panel.node.querySelector(selector), all = selector => panel.node.querySelectorAll(selector), input = find('.pa-ask-input');
  const ask = async text => { input.value = text; find('.pa-ask-form').dispatchEvent({ type: 'submit' }); await flush(); };
  return { panel, input, find, all, submits, ask, fresh: () => find('.pa-ask-fresh'), row: () => find('.pa-ask-fresh-row') };
}

test('첫 질문에는 아무것도 붙이지 않고, 이어 물으면 앞 질문 번호만 보낸다(글은 보내지 않는다)', async () => {
  const e = await fixture();
  await e.ask('위암 수술 2년 지난 고객 암보험'); await e.ask('다른 회사는?'); await e.ask('보험료는?');
  assert.deepEqual(e.submits[0], { question: '위암 수술 2년 지난 고객 암보험', length: 'normal', requestId: 'request-1' });
  assert.deepEqual(e.submits[1], { question: '다른 회사는?', length: 'normal', requestId: 'request-2', convId: 'q1', prevIds: ['q1'] });
  assert.deepEqual(e.submits[2], { question: '보험료는?', length: 'normal', requestId: 'request-3', convId: 'q1', prevIds: ['q1', 'q2'] });
  for (const sent of e.submits) assert.ok(!JSON.stringify(sent).includes('답변'), '앞 답변 글을 보내지 않는다');
  assert.ok(!JSON.stringify(e.submits[2]).includes('위암'), '앞 질문 글을 보내지 않는다');
  e.panel.dispose();
});

test('앞 질문 번호는 가장 가까운 6개까지만 보낸다', async () => {
  const e = await fixture();
  for (let i = 1; i <= 8; i++) await e.ask('질문 ' + i);
  assert.equal(e.submits[7].convId, 'q1'); assert.deepEqual(e.submits[7].prevIds, ['q2', 'q3', 'q4', 'q5', 'q6', 'q7']);
  e.panel.dispose();
});

test('[새로운 질문하기]: 대화가 없으면 숨고, 답변 뒤에 나오며, 누르면 대화를 비우고 다음 질문에 아무것도 붙이지 않는다', async () => {
  const e = await fixture();
  assert.equal(e.fresh().textContent, '새로운 질문하기'); assert.equal(e.row().hidden, true, '첫 화면에는 없다');
  assert.equal(e.row().parentNode, e.find('.pa-ask-form'), '입력창 묶음 안'); assert.equal(e.row().nextSibling, e.input, '입력창 바로 앞(위)');
  const first = e.input.placeholder;
  await e.ask('위암 수술 2년 지난 고객 암보험');
  assert.equal(e.row().hidden, false, '답변이 끝나면 나온다'); assert.equal(e.input.placeholder, '위 내용에 이어서 질문하세요'); assert.equal(e.all('.pa-chat-turn').length, 1);
  e.fresh().dispatchEvent({ type: 'click' });
  assert.equal(e.row().hidden, true); assert.equal(e.all('.pa-chat-turn').length, 0); assert.equal(e.input.placeholder, first); assert.equal(e.find('.pa-chat-welcome').hidden, false);
  await e.ask('실손 통원 청구 서류');
  assert.deepEqual(e.submits[1], { question: '실손 통원 청구 서류', length: 'normal', requestId: 'request-2' });
  await e.ask('10만 원 넘으면?');
  assert.deepEqual([e.submits[2].convId, e.submits[2].prevIds], ['q2', ['q2']], '새 대화의 첫 질문부터 다시 센다');
  e.panel.dispose();
});

test('답변을 받는 동안에는 [새로운 질문하기]가 보이지 않는다', async () => {
  const e = await fixture();
  await e.ask('첫 질문입니다'); assert.equal(e.row().hidden, false);
  e.input.value = '이어 묻는 질문'; e.find('.pa-ask-form').dispatchEvent({ type: 'submit' });
  assert.equal(e.panel.busy, true); assert.equal(e.row().hidden, true);
  await flush(); assert.equal(e.panel.busy, false); assert.equal(e.row().hidden, false);
  e.panel.dispose();
});

test('기록에서 다시 연 질문에 이어 물으면 화면에 보이는 그 질문 하나만 앞 내용이 된다', async () => {
  const e = await fixture();
  await e.ask('앞서 하던 다른 대화'); await e.ask('그 대화의 둘째 질문');
  assert.equal(await e.panel.openHistory({ id: 'old-7', question: '지난주 질문' }), true); await flush();
  assert.equal(e.all('.pa-chat-turn').length, 1); assert.equal(e.row().hidden, false);
  await e.ask('그럼 그건?');
  assert.deepEqual([e.submits[2].convId, e.submits[2].prevIds], ['old-7', ['old-7']]);
  e.panel.dispose();
});

test("이어받은 답변에만 맨 위에 '… 기준' 한 줄이 붙는다", async () => {
  const e = await fixture([{ answer: '첫 답변', sources: [] }, { answer: '둘째 답변', sources: [], contextNote: '위암 수술 2년 지난 고객 기준' }, { answer: '셋째 답변', sources: [], contextNote: '   ' }]);
  await e.ask('위암 수술 2년 지난 고객 암보험'); assert.equal(e.all('.pa-ask-basis').length, 0);
  await e.ask('다른 회사는?');
  const basis = e.all('.pa-ask-basis'); assert.equal(basis.length, 1); assert.equal(basis[0].textContent, '이어받은 앞 내용: 위암 수술 2년 지난 고객 기준');
  assert.equal(basis[0].nextSibling.className, 'pa-ask-answer-text', '답변 글 바로 위');
  await e.ask('전혀 다른 새 질문'); assert.equal(e.all('.pa-ask-basis').length, 1, '표시가 비어 있으면 붙이지 않는다');
  e.panel.dispose();
});

test("화면 모양: 위쪽 '새 대화' 단추는 없고, 새 단추는 테두리 1px·누르는 높이 44px, 바뀐 파일의 ?v= 를 갱신했다", () => {
  const chat = read('assets/members-chat.js'), css = read('assets/home-next-a.css'), html = read('members/index.html');
  assert.ok(!chat.includes('pa-chat-newtop') && !css.includes('pa-chat-newtop'));
  const rule = css.slice(css.indexOf('.nx-a .pa-ask-fresh {'), css.indexOf('}', css.indexOf('.nx-a .pa-ask-fresh {')));
  assert.match(rule, /min-height: 44px/); assert.match(rule, /border: 1px solid var\(--nx-line\)/); assert.match(rule, /background: var\(--nx-card\)/);
  assert.match(css, /\.nx-a \.pa-ask-basis \{[^}]*overflow-wrap: anywhere/);
  for (const name of ['ask-home.js', 'members-chat.js', 'home-next-a.css', 'home-next-a.js']) assert.ok(html.includes(`assets/${name}?v=${hash('assets/' + name)}`), name + ' ?v=');
});
