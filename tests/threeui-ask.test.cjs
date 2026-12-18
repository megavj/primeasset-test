/* Runs the real question controller with in-memory DOM/API doubles only.
 * No browser, credentials, real timers, external packages or network access. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../assets/ask-home.js'), 'utf8');
const flush = async () => { for (let i = 0; i < 30; i++) await Promise.resolve(); };
const deferred = () => { let resolve, reject; const promise = new Promise((yes, no) => { resolve = yes; reject = no; }); return { promise, resolve, reject }; };

async function fixture(options = {}) {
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
    get isConnected() { return Boolean(this.parentNode); }
    get id() { return this.getAttribute('id'); }
    get textContent() { return this.text + this.childNodes.map(n => n.textContent).join(''); }
    set textContent(value) { this.replaceChildren(); this.text = String(value); }
    setAttribute(name, value) {
      this.attributes.set(name, String(value));
      if (name === 'hidden') this.hidden = true;
      if (name === 'maxlength') this.maxLength = Number(value);
      if (name === 'class') this.className = value;
      if (name.startsWith('data-')) this.dataset[name.slice(5)] = String(value);
    }
    getAttribute(name) { return this.attributes.get(name) ?? null; }
    append(...nodes) { for (const node of nodes) { node.remove(); node.parentNode = this; this.childNodes.push(node); } }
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
  const window = new Target(), requests = [], effects = [], timers = new Map();
  let nextTimer = 1, disposed = 0, authFailures = 0, sessionValid = true;
  const status = deferred();
  const api = {
    async request(kind, args) {
      requests.push({ kind, args: args && JSON.parse(JSON.stringify(args)) });
      if (kind === 'askQuota') return { quota: { allowed: true, remaining: 4, limit: 5 } };
      if (kind === 'askSubmit') return { id: 'fixture-question', quota: { allowed: true, remaining: 3, limit: 5 } };
      if (kind === 'askStatus') return status.promise;
      throw new Error('Unexpected fixture request: ' + kind);
    },
    dispose() { disposed++; }
  };
  window.PA_ASK = { create: () => api, maskResidentId: value => value };
  window.PA_ASK_FORMAT = { fragment: raw => { const node = new Node('fragment'); node.append(document.createTextNode(raw)); return node; }, text: raw => raw };
  if (!options.noEffects) window.PA_THREEUI_HOME = { setBusy(node, busy) { effects.push({ node, busy, label: node.querySelector('.g-btn--pri').textContent }); if (options.brokenEffects) throw new Error('Simulated decoration failure'); } };
  const schedule = (fn, ms) => { const id = nextTimer++; timers.set(id, { fn, ms }); return id; };
  const sb = { rpc: async () => ({ data: [{ allowed: true, daily_limit: 5 }] }), auth: { getSession: async () => ({ data: { session: sessionValid ? { user: { id: 'fixture-user' } } : null } }) } };
  vm.runInNewContext(source, { window, document, CSS: { supports: () => true }, crypto: { randomUUID: () => 'fixture-request' },
    setTimeout: schedule, clearTimeout: id => timers.delete(id), setInterval: schedule, clearInterval: id => timers.delete(id), URL, console });
  const panel = window.PA_ASK_HOME.create({ sb, approved: true, tools: [], choRx: value => new RegExp(value), owner: 'fixture-user', chat: true, onAuthFailure: () => { authFailures++; } });
  document.body.append(panel.node); await flush();
  const find = selector => panel.node.querySelector(selector), input = find('.pa-ask-input'), button = find('.g-btn--pri');
  effects.length = 0; requests.length = 0;
  const send = () => { input.value = '실손 청구 서류'; find('.pa-ask-form').dispatchEvent({ type: 'submit' }); };
  return { panel, input, button, find, requests, effects, status, timers, send,
    expire: () => { sessionValid = false; }, authFailures: () => authFailures, disposed: () => disposed,
    states: () => effects.map(item => item.busy).filter((busy, index, all) => index === 0 || all[index - 1] !== busy)
  };
}

test('actual request remains busy until its result, then preserves answer, request arguments and accessible status', async () => {
  const e = await fixture(); e.send();
  assert.equal(e.panel.busy, true); assert.equal(e.button.disabled, true); assert.equal(e.input.disabled, true);
  assert.equal(e.button.textContent, '답변 받는 중…'); assert.equal(e.effects[0].label, '답변 받는 중…');
  assert.equal(e.find('.pa-ask-live-text').getAttribute('role'), 'status');
  assert.equal(e.find('.pa-ask-status').getAttribute('aria-live'), 'polite');
  assert.equal(e.find('.pa-ask-elapsed').getAttribute('aria-live'), 'off');
  assert.equal(e.find('.pa-ask-message').getAttribute('role'), 'alert');
  assert.equal(e.input.getAttribute('aria-describedby'), 'pa-ask-message');
  await flush(); assert.equal(e.panel.busy, true); assert.deepEqual(e.states(), [true]);
  assert.deepEqual(e.requests, [
    { kind: 'askSubmit', args: { question: '실손 청구 서류', length: 'normal', requestId: 'fixture-request' } },
    { kind: 'askStatus', args: { id: 'fixture-question' } }
  ]);
  e.status.resolve({ status: 'done', result: { answer: '테스트 완료 답변', sources: [] } }); await flush();
  assert.deepEqual(e.states(), [true, false]); assert.equal(e.panel.busy, false); assert.equal(e.button.textContent, '질문하기');
  assert.equal(e.button.disabled, false); assert.equal(e.input.disabled, false); assert.equal(e.find('.pa-ask-progress').hidden, true);
  assert.equal(e.find('.pa-ask-answer').hidden, false); assert.match(e.find('.pa-ask-answer').textContent, /테스트 완료 답변/);
  assert.ok(e.effects.every(item => item.node === e.panel.node)); e.panel.dispose(); assert.equal(e.timers.size, 0);
});

test('failed answer clears real busy state and keeps the existing error and retry guidance', async () => {
  const e = await fixture(); e.send(); await flush();
  e.status.resolve({ status: 'failed', message: '테스트 실패 안내' }); await flush();
  assert.deepEqual(e.states(), [true, false]); assert.equal(e.panel.busy, false);
  assert.equal(e.find('.pa-ask-message').textContent, '테스트 실패 안내'); assert.equal(e.find('.pa-ask-progress').hidden, true);
  assert.equal(e.find('.g-btn--ghost').textContent, '새 질문으로 다시 보내기'); e.panel.dispose();
});

test('rejected request clears decoration and retains the existing resume action', async () => {
  const e = await fixture(); e.send(); await flush();
  e.status.reject(Object.assign(new Error('테스트 응답 오류'), { code: 'fixture_error' })); await flush();
  assert.deepEqual(e.states(), [true, false]); assert.equal(e.find('.pa-ask-message').textContent, '테스트 응답 오류');
  assert.equal(e.find('.g-btn--ghost').textContent, '기존 결과 확인'); e.panel.dispose();
});

test('dispose clears decoration immediately while an actual response is still pending', async () => {
  const e = await fixture(); e.send(); await flush();
  e.panel.dispose(); assert.deepEqual(e.states(), [true, false]); assert.equal(e.disposed(), 1); assert.equal(e.timers.size, 0);
  e.status.resolve({ status: 'done', result: { answer: '늦은 답변' } }); await flush();
  assert.deepEqual(e.states(), [true, false]); assert.equal(e.find('.pa-ask-answer').hidden, true);
  assert.deepEqual(e.requests.map(r => r.kind), ['askSubmit', 'askStatus']);
});

test('session invalidation clears decoration despite skipping the normal alive controls path', async () => {
  const e = await fixture(); e.expire(); e.send(); await flush();
  assert.deepEqual(e.states(), [true, false]); assert.equal(e.authFailures(), 1); assert.equal(e.disposed(), 1);
  assert.equal(e.requests.length, 0); assert.equal(e.button.disabled, true); assert.equal(e.input.disabled, true);
  assert.equal(e.find('.pa-ask-message').textContent, '이전 질문과 답변을 비웠습니다. 로그인·이용 권한을 확인한 뒤 다시 열어 주세요.');
  assert.equal(e.timers.size, 0); e.panel.dispose();
});

test('stored answer loading uses its actual completion and never submits a new question', async () => {
  const e = await fixture(), loaded = e.panel.openHistory({ id: 'fixture-history', question: '저장된 질문' });
  assert.equal(e.button.textContent, '불러오는 중…'); await flush();
  assert.deepEqual(e.requests, [{ kind: 'askStatus', args: { id: 'fixture-history' } }]);
  assert.equal(e.find('.pa-ask-status').textContent, '저장된 답변을 불러오는 중…');
  e.status.resolve({ status: 'completed', result: { answer: '저장된 답변' } }); assert.equal(await loaded, true); await flush();
  assert.deepEqual(e.states(), [true, false]); assert.match(e.find('.pa-ask-answer').textContent, /저장된 답변/); e.panel.dispose();
});

test('stored answer request errors clear decoration and preserve the alert', async () => {
  const e = await fixture(), loaded = e.panel.openHistory({ id: 'fixture-history', question: '저장된 질문' }); await flush();
  e.status.reject(new Error('기록 조회 오류')); assert.equal(await loaded, false);
  assert.deepEqual(e.states(), [true, false]); assert.equal(e.find('.pa-ask-message').textContent, '기록 조회 오류'); e.panel.dispose();
});

test('missing or throwing decoration APIs cannot interrupt question submission or answer completion', async () => {
  for (const options of [{ noEffects: true }, { brokenEffects: true }]) {
    const e = await fixture(options); assert.doesNotThrow(e.send); await flush();
    assert.equal(e.requests[0].kind, 'askSubmit');
    e.status.resolve({ status: 'done', result: { answer: '효과 없이 완료' } }); await flush();
    assert.equal(e.panel.busy, false); assert.equal(e.button.disabled, false); assert.match(e.find('.pa-ask-answer').textContent, /효과 없이 완료/);
    assert.doesNotThrow(() => e.panel.dispose());
  }
});
