/* 설계사 인트라넷 홈 — 메인 개편 시안 A "밝은 에디토리얼"의 화면 연결부 (2026-12-13).
   기존 스크립트(members-chat.js · ask-home.js · glass-members.js …)는 한 글자도 바꾸지 않고, 그 스크립트가 만든 화면에 새 배치만 입힌다.
   - 서버를 부르지 않는다. 저장값(localStorage·sessionStorage)을 읽지도 쓰지도 않는다. 권한·질문·고정 같은 동작은 모두 기존 단추를 대신 눌러 준다.
   - 하는 일: 상단 '찾기' 단추와 명령창(⌘K / Ctrl+K), 날짜 머리글, 업무 도구 벤토 격자, 보험자료·최근 질문 목록, 답변 화면으로 넘어가는 전환.
   - 이 파일이 없어도(또는 새 배치를 입히다 실패해도) 질문·답변·도구 목록은 기본 모양으로 계속 쓸 수 있다
     (body 에 nx-live 가 없을 때의 home-next-a.css 규칙. nx-live 는 새 배치를 다 입힌 뒤에만 붙인다).
   원복: members/index.html 을 되돌리고 이 파일과 home-next-a.css 를 지운다. */
(function () {
  'use strict';
  const body = document.body, root = document.documentElement;
  if (!body || !body.classList.contains('nx-a')) return;

  const NS = 'http://www.w3.org/2000/svg';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 760px)'); // members-chat.js 가 휴대폰으로 보는 폭과 같은 값
  const mac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent || '');
  const el = (tag, attrs, ...kids) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value == null || value === false) continue;
      if (key === 'class') node.className = value;
      else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? '' : value);
    }
    for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) node.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return node;
  };
  const icon = (path, cls) => {
    const svg = document.createElementNS(NS, 'svg');
    const attrs = { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' };
    for (const [key, value] of Object.entries(attrs)) svg.setAttribute(key, value);
    if (cls) svg.setAttribute('class', cls);
    const shape = document.createElementNS(NS, 'path'); shape.setAttribute('d', path); svg.append(shape);
    return svg;
  };
  const PATH = {
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', go: 'M5 12h14M13 6l6 6-6 6', close: 'M6 6l12 12M18 6L6 18',
    pin: 'M9 3h6l-1 6 4 3v2h-5v7l-1 1-1-1v-7H6v-2l4-3z', lock: 'M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5z',
    tool: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', keys: 'M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14h8'
  };
  const quote = value => String(value).replace(/["\\]/g, '\\$&');
  const slug = value => String(value).replace(/[^a-zA-Z0-9_-]/g, '-');

  // 미리 보기용: 주소에 ?theme=dark 를 붙이면 어두운 화면 값을 켠다(저장하지 않음).
  try { if (new URLSearchParams(location.search).get('theme') === 'dark') root.dataset.nxTheme = 'dark'; } catch (_) { /* 주소를 읽지 못하면 밝은 화면 */ }

  // 첫 화면이 그려진 뒤부터만 '화면이 바뀔 때 떠오르는 움직임'을 켠다(첫 그림은 움직임 없이 바로).
  const app = document.getElementById('pa-app');
  if (app) {
    const settle = () => {
      if (app.hasAttribute('aria-busy')) return false;
      requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('nx-settled')));
      return true;
    };
    if (!settle()) {
      const watch = new MutationObserver(() => { if (settle()) watch.disconnect(); });
      watch.observe(app, { attributes: true, attributeFilter: ['aria-busy'] });
    }
  }

  // 화면 전환(View Transition). 지원하지 않거나 움직임 줄이기를 켠 기기에서는 바로 바꾼다.
  let running = null;
  function morph(kind, apply) {
    if (reduce.matches || typeof document.startViewTransition !== 'function' || running || document.hidden) { apply(); return null; }
    let transition;
    root.dataset.nxVt = kind;
    try { transition = document.startViewTransition(apply); } catch (_) { delete root.dataset.nxVt; apply(); return null; }
    running = transition;
    const done = () => { if (running === transition) { running = null; delete root.dataset.nxVt; } };
    transition.finished.then(done, done);
    return transition;
  }

  function decorate(layout, options) {
    const ask = options.ask, tools = Array.isArray(options.tools) ? options.tools : [], profile = options.profile || {};
    const shell = layout.node, askNode = ask.node;
    let effects = null;
    const refreshEffects = () => {
      try { effects?.refresh({ card: null }); } catch (_) { /* Decorative only. */ }
    };
    const need = selector => { const node = shell.querySelector(selector); if (!node) throw new Error('홈 구성 요소 없음: ' + selector); return node; };
    const sidebar = need('.pa-chat-sidebar'), query = need('.pa-side-search'), sideTop = need('.pa-side-top');
    const legacyOpen = need('.pa-side-open'), legacyClose = need('.pa-side-close');
    const pinMenu = need('.pa-pin-menu'), pinBody = need('#pa-pinned .pa-side-items'), toolsBody = need('#pa-side-tools');
    const postSection = need('#news'), historySection = need('#pa-chat-history');
    const postBody = need('#news .pa-side-items'), historyBody = need('#pa-chat-history .pa-side-items');
    const quickTools = need('.pa-home-tools'), quickList = need('.pa-home-tools-list');
    const welcome = need('.pa-chat-welcome'), thread = need('.pa-chat-thread'), newsLine = need('.pa-home-news'), controls = need('.pa-ask-controls');
    const latest = shell.querySelector('.pa-home-latest'), shortcuts = shell.querySelector('.pa-home-short');

    /* 1. 머리글 한 줄: 날짜 · 새 소식 · 내 이름 */
    const dateFormat = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
    const dateNode = el('time', { class: 'nx-date' });
    const drawDate = () => {
      const now = new Date();
      dateNode.dateTime = new Date(now.getTime() + 9 * 3600000).toISOString().slice(0, 10);
      dateNode.textContent = dateFormat.format(now);
    };
    drawDate();
    const account = sidebar.querySelector('.pa-side-me a[href]');
    const me = account ? el('a', { class: 'nx-me', href: account.getAttribute('href'), title: '내 정보' }, account.textContent) : null;
    askNode.prepend(el('div', { class: 'nx-dateline' }, dateNode, newsLine, me));
    const greeting = welcome.querySelector('h2');
    if (greeting && profile.name) greeting.replaceChildren(el('span', { class: 'nx-hi-name' }, profile.name + '님'), ' ', el('span', { class: 'nx-hi-ask' }, '무엇을 도와드릴까요?'));

    /* 2. 단축키 안내(팝오버). 팝오버를 지원하는 브라우저에서만 단추를 만든다. */
    if ('popover' in HTMLElement.prototype) {
      const mod = mac ? '⌘' : 'Ctrl';
      const keys = [[['/'], 'AI 질문 칸으로 이동'], [[mod, 'K'], '도구·자료 통합검색'], [[mod, 'Enter'], '질문 보내기'], [['Esc'], '열린 창 닫기']];
      const pop = el('div', { class: 'nx-pop', id: 'nx-keys-pop', popover: 'auto' }, el('h4', {}, '단축키'),
        el('dl', {}, keys.map(([combo, text]) => [el('dt', {}, combo.map(key => el('kbd', {}, key))), el('dd', {}, text)])));
      controls.prepend(el('button', { type: 'button', class: 'nx-keys', popovertarget: 'nx-keys-pop', 'aria-label': '단축키 안내' }, icon(PATH.keys), '단축키'));
      askNode.append(pop);
    }

    /* 3. 업무 도구 벤토 격자. 자주 쓰는 순서(고정 → 자주 쓰는 도구 → 메뉴 순서)는 기존 '바로 가기' 목록이 정한 것을 그대로 따른다. */
    const splitName = name => { const m = String(name).match(/^(.+?)\s*\(([^()]+)\)$/); return m ? [m[1], m[2]] : [String(name), '']; };
    const workOf = tool => tool.work || '그 밖의 도구';
    const glyphs = new Map();
    const rememberGlyphs = () => toolsBody.querySelectorAll('.pa-side-row[data-item-key]').forEach(row => {
      const glyph = row.querySelector('.pa-side-link > svg');
      if (glyph && !glyphs.has(row.dataset.itemKey)) glyphs.set(row.dataset.itemKey, glyph);
    });
    const glyphFor = key => glyphs.has(key) ? glyphs.get(key).cloneNode(true) : icon(PATH.tool);
    const pinnedKeys = () => new Set([...pinBody.querySelectorAll('[data-item-key]')].map(row => row.dataset.itemKey));
    // 큰 칸에 올릴 도구: 기존 '바로 가기'(최대 8개) 가운데 격자가 반듯하게 떨어지는 수만큼(8개 · 5개 · 그보다 적으면 있는 만큼)
    const featuredKeys = () => {
      const keys = [...quickList.querySelectorAll('a[data-resource-key]')].map(link => link.dataset.resourceKey);
      return keys.slice(0, keys.length >= 8 ? 8 : Math.min(keys.length, 5));
    };
    let naming = false, pendingPin = false, pinMorphing = false;
    // 고정/해제는 기존 '… → 상단 고정' 메뉴를 그대로 눌러 처리한다(저장·알림·목록 갱신 모두 기존 코드).
    function togglePin(key) {
      const more = sidebar.querySelector('.pa-side-more[data-more-key="' + quote(key) + '"]');
      if (!more) return;
      pendingPin = true;
      more.click();
      const action = pinMenu.querySelector('[role="menuitem"]');
      if (!pinMenu.hidden && action) action.click(); else pendingPin = false;
    }
    const pinButton = (key, title, pinned) => el('button', { type: 'button', class: 'nx-pin', 'data-pin': key, 'aria-pressed': String(pinned),
      'aria-label': title + (pinned ? ' 고정 해제' : ' 상단 고정'), title: pinned ? '고정 해제' : '상단 고정', onclick: () => togglePin(key) }, icon(PATH.pin));
    function cell(tool, kind, pins) {
      const [main, sub] = splitName(tool.name), usable = tool.unlocked && tool.url;
      const text = el('span', { class: 'nx-tile-text' },
        el('span', { class: 'nx-tile-title' }, el('b', { class: 'nx-tile-name' }, main), sub ? el('small', { class: 'nx-tile-sub' }, sub) : null),
        kind === 'tile' ? el('span', { class: 'nx-tile-desc' }, tool.description || '') : null,
        usable ? null : el('span', { class: 'nx-tile-lock' }, icon(PATH.lock), tool.unlocked ? '주소 준비 중' : '잠김'),
        usable && tool.newTab ? el('span', { class: 'sr' }, '(새 창)') : null);
      const inner = kind === 'tile'
        ? [el('span', { class: 'nx-tile-ico' }, glyphFor(tool.key)), text]
        : [glyphFor(tool.key), text];
      const cls = (kind === 'tile' ? 'nx-tile' : 'nx-chip') + (usable ? '' : ' is-locked');
      const face = usable
        ? el('a', { class: cls, href: tool.url, ...(tool.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}), ...(kind === 'chip' && tool.description ? { title: tool.description } : {}) }, inner)
        : el('div', { class: cls, title: tool.unlocked ? '주소 준비 중입니다' : '현재 등급에서는 잠김' }, inner);
      const item = el('li', { class: 'nx-cell', 'data-key': tool.key }, face, pinButton(tool.key, main, pins.has(tool.key)));
      if (naming) item.style.viewTransitionName = 'nx-t-' + slug(tool.key);
      return item;
    }
    const toolsCount = el('span', { class: 'nx-count' });
    const toolsTitle = el('h3', { id: 'nx-tools-title', tabindex: '-1' }, '업무 도구', toolsCount);
    const bento = el('ul', { class: 'nx-bento' }), groups = el('div', { class: 'nx-groups' });
    const quick = el('ul', { class: 'nx-quick' });
    const quickHint = ['보험사 전화·팩스·메일', '보험사 전산 바로 열기'];
    [...sidebar.querySelectorAll('#pa-quick button.pa-side-link')].forEach((source, index) => {
      const glyph = source.querySelector('svg');
      quick.append(el('li', { class: source.closest('.pa-pc-only') ? 'pa-pc-only' : null }, el('button', { type: 'button', class: 'nx-q', 'aria-haspopup': 'dialog', onclick: () => source.click() },
        el('span', { class: 'nx-q-ico' }, glyph ? glyph.cloneNode(true) : icon(PATH.tool)),
        el('span', { class: 'nx-q-text' }, el('b', {}, source.textContent.trim()), quickHint[index] ? el('span', {}, quickHint[index]) : null))));
    });
    const guide = sidebar.querySelector('#pa-quick a.pa-side-guide');
    if (guide) {
      const glyph = guide.querySelector('svg');
      quick.append(el('li', {}, el('a', { class: 'nx-q', href: guide.getAttribute('href'), target: '_blank', rel: 'noopener' },
        el('span', { class: 'nx-q-ico' }, glyph ? glyph.cloneNode(true) : icon(PATH.tool)),
        el('span', { class: 'nx-q-text' }, el('b', {}, guide.textContent.trim()), el('span', {}, '이용 방법 안내')), el('span', { class: 'sr' }, '(새 창)'))));
    }
    // 2026-12-21 기능검수 19번: 숫자는 이 구역에 실제로 보이는 칸 수로 센다(업무 도구 + 연락망·전산접속·가이드 같은 빠른 칸).
    // 2026-12-23: 768px 이하에서 숨기는 PC 전용 칸(원수사 전산접속)은 개수에서도 뺀다. home-next-a.css 의 .pa-pc-only 와 같은 폭.
    const phone = matchMedia('(max-width: 768px)');
    const drawCount = () => {
      const hidden = phone.matches ? quick.querySelectorAll(':scope > .pa-pc-only').length : 0;
      toolsCount.textContent = (tools.length + quick.childElementCount - hidden) + '개';
    };
    drawCount();
    const toolsSection = el('section', { class: 'nx-tools', id: 'nx-tools', 'aria-labelledby': 'nx-tools-title' },
      el('div', { class: 'nx-sec-head' }, toolsTitle,
        el('button', { type: 'button', class: 'nx-sec-act', 'aria-haspopup': 'dialog', onclick: () => openPalette(true) }, icon(PATH.search), '도구만 찾기')),
      quick.childElementCount ? quick : null, bento, groups);
    quickTools.after(toolsSection);
    let toolsKey = '';
    function drawTools() {
      rememberGlyphs();
      const pins = pinnedKeys();
      const top = featuredKeys().map(key => tools.find(tool => tool.key === key)).filter(Boolean);
      const key = JSON.stringify([top.map(tool => tool.key), [...pins]]);
      if (key === toolsKey) return;
      toolsKey = key;
      const focused = document.activeElement && toolsSection.contains(document.activeElement) ? document.activeElement.dataset.pin : null;
      bento.replaceChildren(...top.map(tool => cell(tool, 'tile', pins)));
      bento.dataset.n = String(top.length); bento.hidden = !top.length;
      const rest = tools.filter(tool => !top.includes(tool));
      const works = [...new Set([...tools].sort((a, b) => (a.workRank ?? 99) - (b.workRank ?? 99)).map(workOf))]; // 다섯 업무 분류 순서(glass-members.js)
      groups.replaceChildren(...works.map(work => {
        const items = rest.filter(tool => workOf(tool) === work);
        const same = work === '업무 도구'; // 묶음 이름이 구역 제목과 같으면 화면에서는 숨긴다(낭독용 이름표는 유지 — 기존 규칙)
        return items.length ? el('section', { class: 'nx-group' + (same ? ' is-same' : ''), 'aria-label': work }, el('h4', same ? { class: 'sr' } : {}, work), el('ul', {}, items.map(tool => cell(tool, 'chip', pins)))) : null;
      }).filter(Boolean));
      if (!tools.length) groups.replaceChildren(el('p', { class: 'nx-empty' }, '등록된 업무 도구가 없습니다.')); // 기존 안내 문구
      groups.hidden = !groups.childElementCount;
      refreshEffects();
      if (focused) { const again = toolsSection.querySelector('.nx-pin[data-pin="' + quote(focused) + '"]'); if (again) again.focus({ preventScroll: true }); }
    }

    /* 4. 새 작성글(기존 목록) 옆에 보험자료 · 최근 질문 · 고정한 자료를 같은 모양으로 비춰 보여 준다. 누르면 기존 줄을 대신 누른다. */
    function makeList(id, title, more) {
      const rows = el('ul', { class: 'nx-rows' });
      const node = el('section', { class: 'nx-list', id, 'aria-labelledby': id + '-title' },
        el('div', { class: 'nx-list-head' }, el('h3', { id: id + '-title', tabindex: '-1' }, title),
          more ? el('a', { class: 'nx-list-all', href: more.getAttribute('href') }, more.textContent) : null), rows);
      return { node, rows };
    }
    const pinnedList = makeList('nx-pinned', '고정한 자료·질문', null);
    const postList = makeList('nx-news', '최근 등록 보험자료', postSection.querySelector('a.pa-side-all'));
    const historyList = makeList('nx-history', '최근 AI 질문', historySection.querySelector('a.pa-side-all'));
    function mirror(target, source, accept) {
      const pins = pinnedKeys(), out = [];
      for (const child of source.children) {
        if (child.classList.contains('pa-side-row')) {
          const key = child.dataset.itemKey || '', link = child.querySelector('.pa-side-link');
          if (!link || (accept && !accept(key))) continue;
          const label = (link.querySelector('.pa-side-label') || link).textContent;
          const face = link.tagName === 'A'
            ? el('a', { class: 'nx-row-link', href: link.getAttribute('href') }, el('span', {}, label))
            : el('button', { type: 'button', class: 'nx-row-link', onclick: () => { const live = sidebar.querySelector('[data-item-key="' + quote(key) + '"] button.pa-side-link'); if (live) live.click(); } }, el('span', {}, label));
          out.push(el('li', { class: 'nx-row', 'data-key': key }, face, pinButton(key, label, pins.has(key))));
        } else if (child.classList.contains('pa-skel-label')) out.push(el('li', { class: 'sr' }, child.textContent));
        else if (child.classList.contains('pa-skel')) out.push(el('li', { class: 'nx-row-skel', 'aria-hidden': 'true' }));
        else if (child.tagName === 'BUTTON') out.push(el('li', { class: 'nx-row-note' }, el('button', { type: 'button', class: 'nx-retry', onclick: () => child.click() }, child.textContent)));
        else out.push(el('li', { class: 'nx-row-note' }, child.textContent));
      }
      const focused = document.activeElement && target.contains(document.activeElement) ? document.activeElement.dataset.pin : null;
      target.replaceChildren(...out);
      if (focused) { const again = target.querySelector('.nx-pin[data-pin="' + quote(focused) + '"]'); if (again) again.focus({ preventScroll: true }); }
      return out.length;
    }
    const searching = () => query.value.trim() !== ''; // 찾는 동안에는 걸러진 목록을 홈에 비추지 않는다
    const drawPosts = () => { if (!searching()) mirror(postList.rows, postBody); };
    const drawHistory = () => { if (!searching()) mirror(historyList.rows, historyBody); };
    const drawPinned = () => { pinnedList.node.hidden = !mirror(pinnedList.rows, pinBody, key => /^(qa|ask):/.test(key)); };
    const desk = el('section', { class: 'nx-desk', 'aria-label': '새 작성글과 최근 기록' },
      latest ? el('div', { class: 'nx-desk-main' }, latest, shortcuts) : null,
      el('div', { class: 'nx-desk-side' }, pinnedList.node, postList.node, historyList.node));
    toolsSection.after(desk);
    function onPins() {
      const redraw = () => { drawTools(); drawPinned(); drawPosts(); drawHistory(); };
      const animate = pendingPin && !reduce.matches && typeof document.startViewTransition === 'function' && !running;
      pendingPin = false;
      if (!animate) { redraw(); return; }
      const name = on => toolsSection.querySelectorAll('.nx-cell').forEach(item => { item.style.viewTransitionName = on ? 'nx-t-' + slug(item.dataset.key) : ''; });
      name(true); naming = true; pinMorphing = true; // 전환이 옛 모습을 찍기 전에는 다른 관찰자가 먼저 다시 그리지 않게 한다
      const transition = morph('pin', () => { pinMorphing = false; redraw(); });
      const clear = () => { pinMorphing = false; naming = false; name(false); };
      if (transition) transition.finished.then(clear, clear); else clear();
    }

    /* 5. 명령창: 예전 왼쪽 메뉴(찾기 칸 · 고정 · 도구 · 자료 · 질문 · 내 정보)를 통째로 옮겨 담는다. 찾기·고정·이전 질문 열기는 기존 코드가 한다. */
    const modal = typeof HTMLDialogElement === 'function' && typeof HTMLDialogElement.prototype.showModal === 'function';
    const palette = el(modal ? 'dialog' : 'div', { class: 'nx-palette', id: 'nx-palette', 'aria-label': '도구·자료 통합검색', ...(modal ? {} : { role: 'dialog', 'aria-modal': 'true' }) });
    const closeButton = el('button', { type: 'button', class: 'nx-palette-close', 'aria-label': '찾기 창 닫기', onclick: () => closePalette() }, icon(PATH.close));
    sideTop.append(closeButton); sidebar.prepend(sideTop);
    const kbd = (key, text) => el('span', {}, el('kbd', {}, key), text);
    const hints = el('p', { class: 'nx-palette-keys', 'aria-hidden': 'true' }, kbd('↑↓', '이동'), kbd('Enter', '열기'), kbd('Esc', '닫기'));
    const accountBar = sidebar.querySelector('.pa-side-account');
    if (accountBar) accountBar.after(hints); else sidebar.append(hints);
    const announcement = shell.querySelector(':scope > p.sr[role="status"]');
    // 상단 통합검색은 도구·자료(최근 질문 포함), 업무 도구의 '도구만 찾기'는 도구 목록만 보여 준다. 찾는 방식은 기존 코드 그대로.
    const directory = need('#directory');
    const allPlaceholder = query.placeholder, allLabel = query.getAttribute('aria-label');
    const TOOLS_EMPTY = '맞는 업무 도구가 없습니다. 다른 이름으로 찾아 보세요.';
    const toolsEmpty = el('p', { class: 'pa-side-note nx-tools-empty', hidden: true }, TOOLS_EMPTY);
    need('.pa-side-scroll').prepend(toolsEmpty);
    let toolsOnly = false;
    const syncToolsEmpty = () => {
      const empty = toolsOnly && searching() && directory.hidden;
      if (toolsEmpty.hidden === !empty) return;
      toolsEmpty.hidden = !empty;
      if (announcement) announcement.textContent = empty ? TOOLS_EMPTY : '';
    };
    query.addEventListener('input', syncToolsEmpty);
    function setScope(only) {
      toolsOnly = only;
      palette.classList.toggle('is-tools-only', only);
      palette.setAttribute('aria-label', only ? '업무 도구만 찾기' : '도구·자료 통합검색');
      query.placeholder = only ? '업무 도구 이름 찾기' : allPlaceholder;
      query.setAttribute('aria-label', only ? '업무 도구 이름 찾기' : allLabel);
      syncToolsEmpty();
    }
    let returnFocus = null;
    const isOpen = () => modal ? palette.open : palette.classList.contains('is-open');
    const unlock = () => { sidebar.inert = false; sidebar.setAttribute('aria-hidden', 'false'); };
    function openPalette(only = false) {
      if (isOpen() || !shell.isConnected) return;
      setScope(only);
      const header = document.querySelector('.g-nav'), toggle = document.getElementById('pa-nav-toggle');
      if (header && toggle && header.classList.contains('is-open')) toggle.click(); // 휴대폰 메뉴가 열려 있으면 먼저 닫는다
      returnFocus = document.activeElement;
      if (modal) palette.showModal(); else palette.classList.add('is-open');
      // 모달 밖의 알림은 낭독 대상에서 빠지므로 기존 고정 알림을 창 안에 둔다.
      if (announcement) sidebar.append(announcement);
      body.classList.add('nx-palette-open');
      if (narrow.matches) {
        if (!shell.classList.contains('is-drawer-open')) legacyOpen.click(); // 기존 코드의 '서랍 열림' 상태로(초점 가두기·Esc·목록 조작 가능)
        if (document.activeElement === query || !palette.contains(document.activeElement)) closeButton.focus({ preventScroll: true }); // 휴대폰에서는 자판이 바로 뜨지 않게
      } else { unlock(); query.focus({ preventScroll: true }); }
    }
    function clearSearch() {
      if (query.value) { query.value = ''; query.dispatchEvent(new Event('input', { bubbles: true })); }
    }
    function afterClose() {
      if (announcement) shell.append(announcement);
      body.classList.remove('nx-palette-open');
      if (!pinMenu.hidden) pinMenu.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); // 열린 고정 메뉴는 기존 코드로 닫는다
      setScope(false); clearSearch(); // 다음에 열 때 전체 목록부터
      if (shell.classList.contains('is-drawer-open')) legacyClose.click();
      if (returnFocus && returnFocus.isConnected && (!modal || document.activeElement === body || !document.activeElement)) returnFocus.focus({ preventScroll: true });
      returnFocus = null;
      drawPosts(); drawHistory();
    }
    function closePalette() {
      if (!isOpen()) return;
      // 휴대폰: 기존 '서랍'을 먼저 닫아 상단 바의 조작 잠금(inert)을 풀어야, 창이 닫힐 때 초점이 찾기 단추로 돌아갈 수 있다.
      if (shell.classList.contains('is-drawer-open')) legacyClose.click();
      if (modal) palette.close(); else { palette.classList.remove('is-open'); afterClose(); }
    }
    if (modal) palette.addEventListener('close', afterClose);
    palette.addEventListener('click', event => { if (event.target === palette) closePalette(); });
    sidebar.addEventListener('click', event => {
      const hit = event.target.closest('.pa-side-link, .pa-side-new, a.pa-side-all, .pa-side-account a');
      if (hit && !hit.classList.contains('is-locked')) closePalette(); // 고른 뒤에는 창을 닫는다(이동·질문 열기·연락망 열기는 기존 동작)
    });
    palette.addEventListener('keydown', event => {
      if (event.isComposing || event.keyCode === 229) return;
      if (event.key === 'Tab' && !modal && !narrow.matches) {
        // 휴대폰은 기존 서랍에서 처리한다. 대화상자 기능이 없는 PC에서도 초점을 창 안에 둔다.
        const stops = [...sidebar.querySelectorAll('a[href], button, input')].filter(n => !n.disabled && n.getClientRects().length);
        const first = stops[0], last = stops[stops.length - 1];
        if (first && document.activeElement === (event.shiftKey ? first : last)) {
          event.preventDefault(); (event.shiftKey ? last : first).focus();
        }
        return;
      }
      const items = () => [...sidebar.querySelectorAll('a.pa-side-link, button.pa-side-link')].filter(node => node.getClientRects().length);
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        if (!pinMenu.hidden || event.target.closest('.pa-side-more, .pa-pin-menu')) return; // 고정 메뉴 안의 화살표는 기존 동작
        const list = items(), at = list.indexOf(document.activeElement);
        if (event.target !== query && at < 0) return;
        event.preventDefault();
        const next = event.key === 'ArrowDown' ? list[at + 1] : at <= 0 ? query : list[at - 1];
        if (next) next.focus();
      } else if (event.key === 'Enter' && event.target === query && searching()) {
        // 고정 목록은 검색어로 걸러지지 않는다. 실제 검색 결과에서만 첫 항목을 연다.
        const first = items().find(node => node.closest('#pa-side-tools, #news, #pa-chat-history'));
        if (first) { event.preventDefault(); first.click(); }
      } else if (event.key === 'Escape' && pinMenu.hidden) { event.preventDefault(); closePalette(); } // 찾기 칸에 글자가 있어도 한 번에 닫는다
    });

    /* 6. 상단 바의 찾기 단추 */
    const findButton = el('button', { type: 'button', class: 'nx-find', id: 'nx-find', 'aria-haspopup': 'dialog', 'aria-controls': 'nx-palette',
      'aria-keyshortcuts': mac ? 'Meta+K' : 'Control+K', 'aria-label': '도구·자료 통합검색', onclick: () => openPalette() },
      icon(PATH.search), el('span', { class: 'nx-find-label' }, '도구·자료 통합검색'), el('kbd', { class: 'nx-kbd', 'aria-hidden': 'true' }, mac ? '⌘K' : 'Ctrl K'));
    const placeFind = () => {
      const toggle = document.getElementById('pa-nav-toggle');
      if (toggle && toggle.parentNode && shell.isConnected && !findButton.isConnected) toggle.parentNode.insertBefore(findButton, toggle);
    };

    /* 7. 답변 화면으로 넘어가기 · 답변 펼침 */
    const syncTalk = () => {
      const talking = askNode.classList.contains('has-turn');
      if (talking === body.classList.contains('nx-talk')) return;
      morph(talking ? 'talk' : 'home', () => { body.classList.toggle('nx-talk', talking); window.scrollTo(0, 0); syncDock(); });
    };
    // 답변 화면에서는 질문창이 화면 아래에 붙는다 → 그 높이만큼 스크롤 여백을 두어, Tab으로 옮긴 초점이 질문창 뒤에 가리지 않게 한다.
    const composer = shell.querySelector('.pa-ask-form');
    const syncDock = () => {
      if (!composer || !body.classList.contains('nx-talk')) { root.style.removeProperty('--nx-dock'); return; }
      const gap = parseFloat(getComputedStyle(composer).bottom) || 0;
      root.style.setProperty('--nx-dock', Math.ceil(composer.offsetHeight + gap + 20) + 'px');
    };
    const dockWatch = composer && typeof ResizeObserver === 'function' ? new ResizeObserver(syncDock) : null;
    function reveal(answer) {
      const turn = answer.closest('.pa-chat-turn'), progress = turn && turn.querySelector('.pa-ask-progress');
      if (!turn || !progress || !body.classList.contains('nx-talk') || reduce.matches || typeof document.startViewTransition !== 'function' || running || document.hidden) {
        answer.classList.add('nx-in'); return;
      }
      // 기존 코드가 이미 답변으로 바꿔 놓은 것을 한 박자만 붙잡아(진행 줄이 보이는 모양) 진행 줄 → 답변으로 펼친다.
      turn.classList.add('nx-hold'); progress.style.viewTransitionName = 'nx-answer';
      const transition = morph('answer', () => { turn.classList.remove('nx-hold'); progress.style.viewTransitionName = ''; answer.style.viewTransitionName = 'nx-answer'; });
      const clear = () => { turn.classList.remove('nx-hold'); progress.style.viewTransitionName = ''; answer.style.viewTransitionName = ''; };
      if (transition) transition.finished.then(clear, clear); else clear();
    }
    const follow = turn => requestAnimationFrame(() => { // 이어서 한 질문은 그 질문이 맨 위에 오게, 지난 질문을 새로 열면 맨 위로
      if (!turn.isConnected) return;
      if (turn.previousElementSibling) turn.scrollIntoView({ block: 'start', behavior: reduce.matches ? 'auto' : 'smooth' });
      else window.scrollTo(0, 0);
    });

    /* 8. 기존 화면의 변화를 지켜보고 새 화면에 반영 */
    const watchers = [];
    const watch = (node, config, callback) => { const observer = new MutationObserver(callback); observer.observe(node, config); watchers.push(observer); };
    const onSection = event => { // 주소의 #directory · #news: 예전에는 왼쪽 메뉴를 열었다 → 이제 홈의 그 구역으로 간다
      event.stopImmediatePropagation();
      if (body.classList.contains('nx-talk')) {
        openPalette(); clearSearch();
        const heading = sidebar.querySelector(event.detail === 'directory' ? '#directory-title' : '#news-title');
        if (heading) { heading.scrollIntoView({ block: 'start' }); heading.focus({ preventScroll: true }); }
        return;
      }
      const target = event.detail === 'directory' ? toolsTitle : postList.node.querySelector('h3');
      const go = () => target.scrollIntoView({ block: 'start', behavior: 'auto' });
      go(); target.focus({ preventScroll: true });
      // 처음 열 때는 주소(#…) 처리·늦게 오는 목록·글꼴 때문에 자리와 초점이 바뀔 수 있다 → 사용자가 손대기 전까지만 다시 맞춘다
      let touched = false;
      const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
      const touch = () => { touched = true; };
      inputs.forEach(type => window.addEventListener(type, touch, { capture: true, passive: true }));
      const again = () => {
        if (touched || !target.isConnected) return;
        go();
        if (!document.activeElement || document.activeElement === body) target.focus({ preventScroll: true });
      };
      if (document.readyState !== 'complete') window.addEventListener('load', () => setTimeout(again, 0), { once: true });
      ((document.fonts && document.fonts.ready) || Promise.resolve()).then(() => setTimeout(again, 60));
      setTimeout(() => { again(); inputs.forEach(type => window.removeEventListener(type, touch, { capture: true })); touched = true; }, 600);
    };
    const onKey = event => {
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey || event.code !== 'KeyK') return;
      if (!isOpen() && document.querySelector('dialog[open]')) return; // 다른 창(연락망 등)이 떠 있을 때는 건드리지 않는다
      event.preventDefault();
      if (isOpen()) closePalette(); else openPalette();
    };
    const onSidebarState = () => {
      if (isOpen() && !narrow.matches && sidebar.getAttribute('aria-hidden') === 'true') unlock();
    };
    const onBreakpoint = () => closePalette();
    const onVisible = () => { if (!document.hidden) drawDate(); };

    return {
      before() { window.addEventListener('pa:chat-section', onSection, true); }, // 기존 코드보다 먼저 받아야 한다
      mount() {
        drawTools(); drawPinned(); drawPosts(); drawHistory();
        watch(pinBody, { childList: true }, onPins);
        watch(quickList, { childList: true }, () => { if (!pendingPin && !pinMorphing) drawTools(); });
        watch(postBody, { childList: true }, drawPosts);
        watch(historyBody, { childList: true }, drawHistory);
        watch(askNode, { attributes: true, attributeFilter: ['class'] }, syncTalk);
        watch(thread, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] }, records => {
          for (const record of records) {
            if (record.type === 'childList') record.addedNodes.forEach(node => { if (node.nodeType === 1 && node.classList.contains('pa-chat-turn') && body.classList.contains('nx-talk')) follow(node); });
            else if (record.target.classList.contains('pa-ask-answer') && !record.target.hidden) reveal(record.target);
          }
        });
        watch(shell, { attributes: true, attributeFilter: ['class'] }, () => { // 기존 '서랍' 상태와 명령창을 맞춘다
          const drawer = shell.classList.contains('is-drawer-open');
          if (drawer && !isOpen()) openPalette();
          else if (!drawer && isOpen() && narrow.matches) closePalette();
        });
        if (document.getElementById('pa-nav-toggle')) placeFind(); else document.addEventListener('DOMContentLoaded', placeFind, { once: true });
        document.addEventListener('keydown', onKey);
        // 기존 PC 사이드바 접기 설정이 화면 크기 변경 때 열린 찾기 창을 다시 잠그지 않게 한다.
        watch(sidebar, { attributes: true, attributeFilter: ['aria-hidden'] }, onSidebarState);
        if (narrow.addEventListener) narrow.addEventListener('change', onBreakpoint); else if (narrow.addListener) narrow.addListener(onBreakpoint);
        document.addEventListener('visibilitychange', onVisible); window.addEventListener('focus', onVisible);
        phone.addEventListener?.('change', drawCount); drawCount();
        palette.append(sidebar); shell.append(palette);
        body.classList.add('nx-live', 'nx-ready');
        syncTalk();
        if (dockWatch) dockWatch.observe(composer);
        try { effects = window.PA_THREEUI_HOME?.mount({ shell, ask: askNode, form: composer, card: null }); } catch (_) { /* Keep the home usable without effects. */ }
      },
      dispose() {
        try { effects?.dispose(); } catch (_) { /* Decorative only. */ }
        effects = null;
        watchers.forEach(observer => observer.disconnect());
        if (dockWatch) dockWatch.disconnect();
        root.style.removeProperty('--nx-dock');
        window.removeEventListener('pa:chat-section', onSection, true);
        document.removeEventListener('DOMContentLoaded', placeFind);
        document.removeEventListener('keydown', onKey);
        if (narrow.removeEventListener) narrow.removeEventListener('change', onBreakpoint); else if (narrow.removeListener) narrow.removeListener(onBreakpoint);
        document.removeEventListener('visibilitychange', onVisible); window.removeEventListener('focus', onVisible);
        phone.removeEventListener?.('change', drawCount);
        if (isOpen()) { if (modal) { palette.removeEventListener('close', afterClose); palette.close(); } else palette.classList.remove('is-open'); }
        findButton.remove();
        body.classList.remove('nx-live', 'nx-ready', 'nx-talk', 'nx-palette-open');
      }
    };
  }

  // 기존 승인 회원 홈(PA_MEMBERS_CHAT)을 감싼다: 같은 인자로 그대로 만들게 한 뒤, 만들어진 화면에 새 배치를 입힌다.
  const origin = window.PA_MEMBERS_CHAT;
  if (!origin || typeof origin.create !== 'function') return;
  window.PA_MEMBERS_CHAT = Object.freeze({
    create(options) {
      const layout = origin.create(options);
      let view = null;
      try { view = decorate(layout, options); } catch (error) { console.debug('[home-next-a] 새 배치를 입히지 못해 기본 모양으로 엽니다.', error); }
      const guard = work => { try { work(); } catch (error) { console.debug('[home-next-a]', error); } };
      return {
        node: layout.node,
        refreshHistory: () => layout.refreshHistory(),
        mount() { if (view) guard(view.before); layout.mount(); if (view) guard(view.mount); },
        dispose() { if (view) guard(view.dispose); layout.dispose(); }
      };
    }
  });
})();
