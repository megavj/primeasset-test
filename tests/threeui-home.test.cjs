/* Offline lifecycle checks. No browser, credentials, packages or network needed. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function environment(options = {}) {
  const eventTargets = [], ios = [], ros = [], mos = [], contexts = [], media = new Map();
  const frames = new Map(), timers = new Map(), idle = new Map();
  let nextId = 1, now = 0, document;
  class Target {
    constructor() { this.listeners = new Map(); eventTargets.push(this); }
    addEventListener(type, handler, options) {
      if (!this.listeners.has(type)) this.listeners.set(type, new Map());
      this.listeners.get(type).set(handler, options);
    }
    removeEventListener(type, handler) { this.listeners.get(type)?.delete(handler); }
    dispatchEvent(event) {
      event.target ||= this; event.preventDefault ||= () => { event.defaultPrevented = true; };
      for (const [handler, options] of [...(this.listeners.get(event.type) || [])]) {
        handler.call(this, event);
        if (options?.once) this.removeEventListener(event.type, handler);
      }
      return !event.defaultPrevented;
    }
  }
  const mutate = (target, type, attributeName) => {
    for (const observer of mos) for (const [node, config] of observer.targets) {
      if (target !== node && !(config.subtree && node.contains(target))) continue;
      if (!config[type === 'attributes' ? 'attributes' : 'childList']) continue;
      if (type === 'attributes' && config.attributeFilter && !config.attributeFilter.includes(attributeName)) continue;
      observer.records.push({ target, type, attributeName });
    }
  };
  class Classes {
    constructor(node) { this.node = node; this.values = new Set(); }
    contains(name) { return this.values.has(name); }
    add(...names) { const before = this.toString(); names.forEach(name => this.values.add(name)); if (before !== this.toString()) mutate(this.node, 'attributes', 'class'); }
    remove(...names) { const before = this.toString(); names.forEach(name => this.values.delete(name)); if (before !== this.toString()) mutate(this.node, 'attributes', 'class'); }
    toggle(name, force) { const on = force === undefined ? !this.contains(name) : force; this[on ? 'add' : 'remove'](name); return on; }
    toString() { return [...this.values].join(' '); }
  }
  class Node extends Target {
    constructor(tag) {
      super(); this.tagName = tag.toUpperCase(); this.nodeType = 1; this.children = []; this.parentNode = null;
      this.classList = new Classes(this); this.attributes = new Map(); this.dataset = {}; this.hidden = false;
      this.rect = { x: 0, y: 0, top: 0, left: 0, right: 640, bottom: 160, width: 640, height: 160 };
      this.style = { setProperty(name, value) { this[name] = String(value); }, removeProperty(name) { delete this[name]; }, getPropertyValue(name) { return this[name] || ''; } };
    }
    get className() { return this.classList.toString(); }
    set className(value) { this.classList.values = new Set(String(value).split(/\s+/).filter(Boolean)); mutate(this, 'attributes', 'class'); }
    get parentElement() { return this.parentNode; }
    get ownerDocument() { return document; }
    get firstElementChild() { return this.children[0] || null; }
    get nextElementSibling() { return this.parentNode?.children[this.parentNode.children.indexOf(this) + 1] || null; }
    get isConnected() { return this === document?.documentElement || Boolean(this.parentNode?.isConnected); }
    get offsetWidth() { return this.getBoundingClientRect().width; }
    get offsetHeight() { return this.getBoundingClientRect().height; }
    get clientWidth() { return this.offsetWidth; }
    get clientHeight() { return this.offsetHeight; }
    set textContent(value) { this.children.forEach(child => { child.parentNode = null; }); this.children = []; this.text = value; mutate(this, 'childList'); }
    get textContent() { return this.text || ''; }
    append(...nodes) { for (const node of nodes) { node.remove(); this.children.push(node); node.parentNode = this; } mutate(this, 'childList'); }
    appendChild(node) { this.append(node); return node; }
    prepend(...nodes) { for (const node of [...nodes].reverse()) { node.remove(); this.children.unshift(node); node.parentNode = this; } mutate(this, 'childList'); }
    insertBefore(node, before) { node.remove(); const i = this.children.indexOf(before); this.children.splice(i < 0 ? this.children.length : i, 0, node); node.parentNode = this; mutate(this, 'childList'); return node; }
    replaceChildren(...nodes) { this.children.forEach(node => { node.parentNode = null; }); this.children = []; this.append(...nodes); }
    removeChild(node) { node.remove(); return node; }
    remove() { if (this.parentNode) { const parent = this.parentNode; parent.children.splice(parent.children.indexOf(this), 1); this.parentNode = null; mutate(parent, 'childList'); } }
    contains(node) { return node === this || this.children.some(child => child.contains(node)); }
    setAttribute(name, value) {
      if (name === 'class') this.className = value;
      else { this.attributes.set(name, String(value)); if (name === 'hidden') this.hidden = true; }
      if (name.startsWith('data-')) this.dataset[name.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = String(value);
      mutate(this, 'attributes', name);
    }
    getAttribute(name) { return name === 'class' ? this.className : this.attributes.get(name) ?? null; }
    hasAttribute(name) { return name === 'hidden' ? this.hidden : this.attributes.has(name); }
    toggleAttribute(name, force) { const on = force === undefined ? !this.hasAttribute(name) : force; if (on) this.setAttribute(name, ''); else this.removeAttribute(name); return on; }
    removeAttribute(name) { this.attributes.delete(name); if (name === 'hidden') this.hidden = false; mutate(this, 'attributes', name); }
    getBoundingClientRect() {
      for (let node = this; node; node = node.parentNode) if (node.hidden) return { top: 0, left: 0, bottom: 0, right: 0, width: 0, height: 0 };
      return { ...this.rect };
    }
    getClientRects() { return this.getBoundingClientRect().width ? [this.getBoundingClientRect()] : []; }
    matches(selector) {
      if (selector.includes(',')) return selector.split(',').some(s => this.matches(s.trim()));
      const not = [...selector.matchAll(/:not\(([^)]+)\)/g)];
      if (not.some(match => this.matches(match[1]))) return false;
      selector = selector.replace(/:not\([^)]+\)/g, '');
      if (selector.includes(':first-child') && this.parentNode?.firstElementChild !== this) return false;
      selector = selector.replace(/:first-child/g, '');
      const attrs = [...selector.matchAll(/\[([^=\]]+)(?:=["']?([^"'\]]+)["']?)?\]/g)];
      if (attrs.some(([, name, value]) => value === undefined ? !this.hasAttribute(name) : this.getAttribute(name) !== value)) return false;
      selector = selector.replace(/\[[^\]]+\]/g, '');
      const tag = selector.match(/^[a-z][\w-]*/i)?.[0];
      if (tag && this.tagName !== tag.toUpperCase()) return false;
      return [...selector.matchAll(/([.#])([\w-]+)/g)].every(([, kind, name]) => kind === '.' ? this.classList.contains(name) : this.getAttribute('id') === name);
    }
    closest(selector) { for (let node = this; node; node = node.parentNode) if (node.matches(selector)) return node; return null; }
    querySelectorAll(selector) {
      const found = [], selectors = selector.split(',').map(s => s.trim());
      const matchesChain = (node, query) => {
        const parts = query.replace(/\s*>\s*/g, ' > ').trim().split(/\s+/);
        if (!node.matches(parts.pop())) return false;
        while (parts.length) {
          const part = parts.pop();
          if (part === '>') { node = node.parentNode; if (!node?.matches(parts.pop())) return false; }
          else { node = node.parentNode; while (node && !node.matches(part)) node = node.parentNode; if (!node) return false; }
        }
        return true;
      };
      const walk = node => { for (const child of node.children) { if (selectors.some(query => matchesChain(child, query))) found.push(child); walk(child); } };
      walk(this); return found;
    }
    querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
    getContext(kind) { if (!/webgl/.test(kind) || options.noWebGL) return null; return this.gl ||= makeGL(this); }
  }
  function makeGL(canvas) {
    const resources = new Set(), draws = [];
    const gl = { canvas, resources, draws, lost: false, VERTEX_SHADER: 1, FRAGMENT_SHADER: 2, HIGH_FLOAT: 3, COMPILE_STATUS: 4, LINK_STATUS: 5, ARRAY_BUFFER: 6, STATIC_DRAW: 7, FLOAT: 8, TRIANGLES: 9, COLOR_BUFFER_BIT: 10,
      getShaderPrecisionFormat: () => ({ precision: options.lowPrecision ? 0 : 23 }), getShaderParameter: () => !options.shaderFailure, getProgramParameter: () => true,
      getAttribLocation: () => 0, getUniformLocation: () => ({}), getParameter: () => 4096, isContextLost: () => gl.lost,
      getExtension: name => name === 'WEBGL_lose_context' ? { loseContext() { gl.lost = true; } } : null,
      drawArrays() { if (options.drawFailure) throw new Error('simulated GPU error'); draws.push(now); }
    };
    for (const kind of ['Shader', 'Program', 'Buffer']) { gl['create' + kind] = () => { const resource = {}; resources.add(resource); return resource; }; gl['delete' + kind] = resource => resources.delete(resource); }
    for (const name of ['shaderSource', 'compileShader', 'attachShader', 'linkProgram', 'useProgram', 'bindBuffer', 'bufferData', 'enableVertexAttribArray', 'vertexAttribPointer', 'uniform1f', 'uniform2f', 'viewport', 'clearColor', 'clear', 'disable', 'enable', 'blendFunc']) gl[name] = () => {};
    contexts.push(gl); return gl;
  }
  document = new Target(); document.documentElement = new Node('html'); document.body = new Node('body'); document.documentElement.append(document.body);
  document.body.className = 'nx-a nx-live'; document.hidden = false; document.readyState = 'complete'; document.visibilityState = 'visible';
  document.createElement = tag => new Node(tag); document.querySelector = s => document.documentElement.querySelector(s); document.querySelectorAll = s => document.documentElement.querySelectorAll(s);
  document.getElementById = id => document.querySelector('#' + id);
  const window = new Target();
  const matchMedia = query => {
    if (!media.has(query)) { const item = new Target(); item.media = query; item.matches = /reduced-motion/.test(query) ? Boolean(options.reduced) : /max-width/.test(query) ? Boolean(options.mobile) : /forced-colors/.test(query) ? Boolean(options.forcedColors) : false; item.addListener = fn => item.addEventListener('change', fn); item.removeListener = fn => item.removeEventListener('change', fn); media.set(query, item); }
    return media.get(query);
  };
  class Observer {
    constructor(callback, list) { this.callback = callback; this.targets = new Map(); this.records = []; list.push(this); }
    observe(node, config) { this.targets.set(node, config); }
    unobserve(node) { this.targets.delete(node); }
    disconnect() { this.targets.clear(); this.records = []; }
  }
  class IntersectionObserver extends Observer { constructor(callback) { super(callback, ios); } }
  class ResizeObserver extends Observer { constructor(callback) { super(callback, ros); } }
  class MutationObserver extends Observer { constructor(callback) { super(callback, mos); } }
  const env = { window, document, location: { pathname: options.pathname || '/members/' }, matchMedia, IntersectionObserver, ResizeObserver, MutationObserver,
    innerWidth: options.mobile ? 390 : 1440, innerHeight: 900, devicePixelRatio: options.mobile ? 3 : 2,
    HTMLElement: Node, HTMLCanvasElement: Node, Element: Node, performance: { now: () => now }, Float32Array, WeakMap, Map, Set, console,
    getComputedStyle: node => ({ display: node.hidden ? 'none' : 'block', visibility: 'visible', opacity: '1' }),
    requestAnimationFrame: fn => { const id = nextId++; frames.set(id, fn); return id; }, cancelAnimationFrame: id => frames.delete(id),
    setTimeout: (fn, delay = 0) => { const id = nextId++; timers.set(id, { fn, at: now + delay }); return id; }, clearTimeout: id => timers.delete(id),
    requestIdleCallback: fn => { const id = nextId++; idle.set(id, fn); return id; }, cancelIdleCallback: id => idle.delete(id)
  };
  if (options.noIntersectionObserver) delete env.IntersectionObserver;
  Object.assign(window, env); window.window = window;
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../assets/threeui-home.js'), 'utf8'), env);
  const node = (tag, classes, parent) => { const value = new Node(tag); value.className = classes || ''; parent?.append(value); return value; };
  const shell = node('div', 'pa-chat-layout', document.body), ask = node('section', 'pa-ask pa-chat', shell), form = node('form', 'pa-ask-form', ask);
  const controls = node('div', 'pa-ask-controls', form), submit = node('button', 'g-btn g-btn--pri', controls); submit.setAttribute('type', 'submit');
  const bento = node('ul', 'nx-bento', ask), cell = node('li', 'nx-cell', bento), card = node('a', 'nx-tile', cell);
  const flushMutations = () => { for (let rounds = 0; rounds < 20; rounds++) { const pending = mos.filter(m => m.records.length); if (!pending.length) return; pending.forEach(m => { const records = m.records.splice(0); m.callback(records); }); } throw new Error('Mutation loop'); };
  const flushDeferred = () => { for (let rounds = 0; rounds < 20 && (timers.size || idle.size); rounds++) { const due = [...timers.entries()].sort((a, b) => a[1].at - b[1].at); if (due.length) { const [id, task] = due[0]; timers.delete(id); now = Math.max(now, task.at); task.fn(); } for (const [id, fn] of [...idle]) { idle.delete(id); fn({ timeRemaining: () => 20, didTimeout: false }); } flushMutations(); } };
  const frame = (delta = 34) => { now += delta; const callbacks = [...frames.values()]; frames.clear(); callbacks.forEach(fn => fn(now)); flushMutations(); };
  const visible = value => { document.hidden = !value; document.visibilityState = value ? 'visible' : 'hidden'; document.dispatchEvent({ type: 'visibilitychange' }); flushMutations(); };
  const intersect = value => { for (const io of ios) { const entries = [...io.targets.keys()].map(target => ({ target, isIntersecting: value, intersectionRatio: value ? 1 : 0 })); io.callback(entries); } flushMutations(); };
  const motion = value => { const m = matchMedia('(prefers-reduced-motion: reduce)'); m.matches = value; m.dispatchEvent({ type: 'change' }); flushMutations(); };
  const listeners = () => eventTargets.reduce((sum, target) => sum + [...target.listeners.values()].reduce((n, handlers) => n + handlers.size, 0), 0);
  return { ...env, api: window.PA_THREEUI_HOME, shell, ask, form, card, submit, bento, node, contexts, frames, timers, idle, ios, ros, mos, flushDeferred, flushMutations, frame, visible, intersect, motion, listeners,
    mount: () => window.PA_THREEUI_HOME.mount({ shell, ask, form, card }),
    canvases: () => document.querySelectorAll('canvas'), drawCount: () => contexts.reduce((sum, gl) => sum + gl.draws.length, 0),
    observers: () => [...ios, ...ros, ...mos].reduce((sum, observer) => sum + observer.targets.size, 0)
  };
}

test('member home initializes after first paint and duplicate mounts share one owner', () => {
  const e = environment(), controller = e.mount();
  assert.ok(controller); assert.equal(e.canvases().length, 0, 'GPU setup is deferred');
  e.flushDeferred(); e.intersect(true); e.frame();
  assert.equal(e.canvases().length, 2); assert.equal(e.mount(), controller);
  const before = e.listeners(); e.mount(); e.mount(); e.flushDeferred();
  assert.equal(e.canvases().length, 2); assert.equal(e.listeners(), before); assert.ok(e.frames.size <= 1);
  controller.dispose();
  assert.equal(e.canvases().length, 0); assert.equal(e.frames.size, 0); assert.equal(e.timers.size, 0); assert.equal(e.idle.size, 0); assert.equal(e.observers(), 0); assert.equal(e.listeners(), 0);
  assert.ok(e.contexts.every(gl => gl.resources.size === 0));
});

test('dispose before idle cancels setup and another home replaces the old instance', () => {
  const e = environment(), first = e.mount(); first.dispose(); e.flushDeferred();
  assert.equal(e.canvases().length, 0); assert.equal(e.listeners(), 0);
  const pending = e.mount();
  for (const [id, task] of [...e.timers]) { e.timers.delete(id); task.fn(); }
  assert.equal(e.idle.size, 1); pending.dispose(); assert.equal(e.idle.size, 0);
  e.flushDeferred(); assert.equal(e.canvases().length, 0); assert.equal(e.observers(), 0);
  const next = e.mount(); e.flushDeferred();
  const shell = e.node('div', 'pa-chat-layout', e.document.body), ask = e.node('section', 'pa-chat', shell), form = e.node('form', 'pa-ask-form', ask);
  const controller = e.api.mount({ shell, ask, form, card: null }); e.flushDeferred();
  assert.notEqual(controller, next); assert.equal(e.shell.querySelectorAll('canvas').length, 0);
  assert.ok(e.canvases().length <= 1); controller.dispose(); assert.equal(e.listeners(), 0);
});

test('login, signup, other pages and detached homes never start effects', () => {
  for (const pathname of ['/join/', '/members/me/', '/']) { const e = environment({ pathname }); e.mount(); e.flushDeferred(); assert.equal(e.canvases().length, 0); assert.equal(e.listeners(), 0); }
  const e = environment(); e.document.body.classList.remove('nx-live'); e.mount(); e.flushDeferred(); assert.equal(e.canvases().length, 0);
  e.document.body.classList.add('nx-live'); e.ask.classList.remove('pa-chat'); e.mount(); e.flushDeferred(); assert.equal(e.canvases().length, 0);
  e.ask.classList.add('pa-chat'); e.shell.remove(); e.mount(); e.flushDeferred(); assert.equal(e.canvases().length, 0);
});

test('card replacement keeps only the current first card and a single scheduler', () => {
  const e = environment(), c = e.mount(); e.flushDeferred();
  for (let i = 0; i < 8; i++) {
    const cell = e.node('li', 'nx-cell'), card = e.node('a', 'nx-tile', cell); e.bento.replaceChildren(cell);
    c.refresh({ card }); e.flushDeferred();
    assert.equal(e.canvases().length, 2); assert.equal(e.card.querySelectorAll('canvas').length, 0); assert.ok(e.frames.size <= 1);
  }
  c.refresh({ card: null }); assert.equal(e.canvases().length, 1); c.dispose(); assert.equal(e.observers(), 0);
});

test('hidden tabs, offscreen surfaces and reduced motion stop animation', () => {
  const e = environment(), c = e.mount(); e.flushDeferred(); e.intersect(true); e.frame(); e.frame();
  assert.ok(e.drawCount() > 0);
  for (const [pause, resume] of [[() => e.visible(false), () => e.visible(true)], [() => e.intersect(false), () => e.intersect(true)], [() => e.motion(true), () => e.motion(false)]]) {
    pause(); const count = e.drawCount(); for (let i = 0; i < 6; i++) e.frame();
    assert.equal(e.drawCount(), count); assert.equal(e.frames.size, 0);
    resume(); e.frame(); e.frame(); assert.ok(e.drawCount() > count);
  }
  c.dispose();
});

test('rendering stays at or below 30 fps and phone buffers are undersampled', () => {
  const e = environment({ mobile: true }), c = e.mount(); e.flushDeferred(); e.intersect(true);
  const before = e.drawCount(); for (let i = 0; i < 120; i++) e.frame(1000 / 120);
  assert.ok(e.drawCount() - before <= 60, 'two surfaces draw no more than 30 times each per second');
  for (const canvas of e.canvases()) assert.ok(canvas.width < canvas.parentNode.getBoundingClientRect().width);
  c.dispose();
});

test('rapid pause and resume cannot bypass the 30 fps draw interval', () => {
  const e = environment(), c = e.mount(); e.flushDeferred(); e.frame();
  const count = e.drawCount(); assert.equal(count, 2);
  e.visible(false); e.frame(5); e.visible(true); e.frame(5);
  assert.equal(e.drawCount(), count, 'resuming 10 ms after a draw does not redraw');
  e.intersect(false); e.frame(5); e.intersect(true); e.frame(5);
  assert.equal(e.drawCount(), count, 'intersection toggles do not reset the frame budget');
  e.frame(14); assert.equal(e.drawCount(), count + 2);
  for (const gl of e.contexts) for (let i = 1; i < gl.draws.length; i++) assert.ok(gl.draws[i] - gl.draws[i - 1] >= 1000 / 30);
  c.dispose();
});

test('WebGL unavailable, shader failure and context loss preserve CSS and isolate failures', () => {
  for (const options of [{ noWebGL: true }, { lowPrecision: true }, { shaderFailure: true }, { drawFailure: true }]) {
    const e = environment(options); let c;
    assert.doesNotThrow(() => { c = e.mount(); e.flushDeferred(); e.intersect(true); e.frame(); e.frame(); });
    assert.ok(e.form.classList.contains('threeui-form')); assert.ok(e.card.classList.contains('threeui-card'));
    c.dispose(); assert.equal(e.canvases().length, 0); assert.equal(e.frames.size, 0); assert.equal(e.listeners(), 0);
  }
  const e = environment(), c = e.mount(); e.flushDeferred();
  for (const canvas of e.canvases()) canvas.dispatchEvent({ type: 'webglcontextlost' });
  const count = e.drawCount(); e.frame(); e.frame(); assert.equal(e.drawCount(), count); assert.equal(e.frames.size, 0);
  assert.ok(e.form.classList.contains('threeui-form')); c.dispose();
});

test('busy is the real supplied state, survives button text updates and stops on completion', () => {
  const e = environment({ noWebGL: true });
  e.submit.textContent = '답변 받는 중…'; e.submit.setAttribute('aria-label', '질문하기');
  e.api.setBusy(e.ask, true); const c = e.mount(); e.flushDeferred();
  assert.equal(e.submit.hasAttribute('data-threeui-busy'), true); assert.equal(e.submit.textContent, '답변 받는 중…');
  const other = e.node('section', 'pa-chat'); e.api.setBusy(other, false);
  assert.equal(e.submit.hasAttribute('data-threeui-busy'), true);
  e.frame(); e.frame(); assert.ok(e.submit.style.getPropertyValue('--threeui-phase'));
  e.submit.textContent = '불러오는 중…'; e.api.setBusy(e.ask, true); e.frame();
  assert.equal(e.submit.hasAttribute('data-threeui-busy'), true);
  e.visible(false); assert.equal(e.frames.size, 0); assert.equal(e.submit.style.getPropertyValue('--threeui-phase'), '');
  e.visible(true); e.frame(); assert.equal(e.frames.size, 1);
  // Intersection can be false despite an on-screen rect (an ancestor clips it).
  e.intersect(false); assert.equal(e.frames.size, 0); e.frame();
  e.intersect(true); e.frame(); assert.equal(e.frames.size, 1);
  e.api.setBusy(e.ask, false); assert.equal(e.submit.hasAttribute('data-threeui-busy'), false); assert.equal(e.frames.size, 0);
  assert.equal(e.submit.getAttribute('aria-label'), '질문하기'); assert.equal(e.submit.hasAttribute('aria-busy'), false);
  c.dispose(); assert.equal(e.submit.classList.contains('threeui-submit'), false);
});

test('initial reduced motion, forced colors and missing IntersectionObserver stay static', () => {
  for (const options of [{ reduced: true }, { forcedColors: true }, { noIntersectionObserver: true }]) {
    const e = environment(options), c = e.mount(); e.api.setBusy(e.ask, true); e.flushDeferred();
    assert.equal(e.contexts.length, 0); assert.equal(e.frames.size, 0);
    assert.ok(e.form.classList.contains('threeui-form')); assert.ok(e.card.classList.contains('threeui-card'));
    assert.equal(e.submit.hasAttribute('data-threeui-busy'), true); c.dispose();
  }
});

test('search overlays, page suspension and answer transition pause the affected planes', () => {
  const e = environment(), c = e.mount(); e.flushDeferred(); e.frame();
  e.document.body.classList.add('nx-palette-open'); e.flushMutations(); const count = e.drawCount(); e.frame();
  assert.equal(e.frames.size, 0); assert.equal(e.drawCount(), count);
  e.document.body.classList.remove('nx-palette-open'); e.flushMutations(); e.frame(); assert.ok(e.drawCount() > count);
  e.window.dispatchEvent({ type: 'pagehide' }); assert.equal(e.frames.size, 0);
  e.window.dispatchEvent({ type: 'pageshow' }); e.frame(); assert.equal(e.frames.size, 1);
  const ambient = e.form.querySelector('canvas').gl;
  e.ask.classList.add('has-turn'); e.flushMutations(); const ambientCount = ambient.draws.length; e.frame(); e.frame();
  assert.equal(ambient.draws.length, ambientCount);
  e.ask.classList.remove('has-turn'); e.flushMutations(); e.frame(); assert.ok(ambient.draws.length > ambientCount);
  c.dispose();
});
