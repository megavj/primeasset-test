/* 모바일(768px 이하) 설계사 공통 하단바 · 상단 메뉴의 손생보 연락망.
   로그인·승인 판정은 site-nav.js가 정한 header[data-auth]를 그대로 따르고, 연락망은 기존 PA_QUICK.openContacts로 엽니다.
   site-nav.js와 quick-panels.js 다음에 defer로 연결합니다. */
(function () {
  'use strict';
  const body = document.body, root = document.documentElement;
  const header = document.querySelector('[data-site-nav]');
  const menu = document.getElementById('pa-nav-menu');
  const toggle = document.getElementById('pa-nav-toggle');
  const path = location.pathname.replace('index.html', '').replace(/[/]$/, '');
  const TOOLS = ['/members/plan', '/members/claim', '/members/it', '/members/coach', '/members/articles', '/members/b2b', '/product'];
  const isHome = path === '/members';
  if (!header || !menu || !toggle || document.getElementById('mt56-tabs')) return;
  if (!isHome && path !== '/qa' && !TOOLS.includes(path)) return;

  const narrow = window.matchMedia('(max-width: 768px)');
  const CONTACTS = '손생보 연락망', PORTALS = '원수사 전산접속';

  /* 1. 하단바 */
  const ITEMS = [
    ['home', '/', '홈', 'M4 11l8-7 8 7v9h-5v-6H9v6H4z'],
    ['intranet', '/members/#home', '인트라넷', 'M4 5h16v14H4zM4 10h16M10 10v9'],
    ['tools', '/members/?tools=1#home', '업무도구', 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'],
    ['me', '/members/me/', '내 정보', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c.6-3.4 3.500-5 7.500-5s6.900 1.600 7.500 5']
  ];
  const nav = document.createElement('nav');
  nav.id = 'mt56-tabs';
  nav.className = 'mt56-tabs';
  nav.hidden = true;
  nav.setAttribute('aria-label', '회원 하단 메뉴');
  nav.innerHTML = ITEMS.map(([key, href, label, icon]) =>
    `<a data-tab='${key}' href='${href}'><svg viewBox='0 0 24 24' width='21' height='21' fill='none' stroke='currentColor' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' focusable='false'><path d='${icon}'/></svg><span>${label}</span></a>`).join('');
  body.append(nav);

  function markCurrent() {
    const current = isHome ? (location.hash === '#me' ? 'me' : 'intranet') : TOOLS.includes(path) ? 'tools' : '';
    nav.querySelectorAll('a').forEach(link => {
      if (link.dataset.tab === current) link.setAttribute('aria-current', isHome ? 'page' : 'true');
      else link.removeAttribute('aria-current');
    });
  }

  /* 2. 하단바 자리: 본문 끝 여백, 화면 아래에 붙는 입력·저장 줄, 화면 자판 */
  const DOCKS = '.pa-ask-form, .save-bar, .tool-submit, .cl-actions, .px-submit-row, .b2-actions, #toast, #art-toast';
  let lifted = [], padWidth = -1, ownPad = 0, viewWidth = 0, viewHeight = 0;

  function lift(height) {
    lifted.forEach(node => node.style.removeProperty('bottom'));
    lifted = [];
    if (!height) return;
    document.querySelectorAll(DOCKS).forEach(node => {
      if (lifted.some(parent => parent.contains(node))) return;
      const style = getComputedStyle(node);
      if (style.position !== 'fixed' && style.position !== 'sticky') return;
      const bottom = parseFloat(style.bottom);
      if (!(bottom < height)) return; // 위쪽에 붙었거나 이미 하단바만큼 띄운 요소는 그대로 둔다
      node.style.setProperty('bottom', height + Math.min(Math.max(bottom, 0), 12) + 'px', 'important');
      lifted.push(node);
    });
  }

  function editing() {
    const node = document.activeElement;
    if (!node || node === body) return false;
    if (node.isContentEditable || node.tagName === 'TEXTAREA') return true;
    return node.tagName === 'INPUT' && !['checkbox', 'radio', 'button', 'submit', 'reset', 'file', 'range', 'color'].includes(node.type);
  }
  // 초점만으로는 숨기지 않는다. 같은 화면 폭에서 보이는 높이가 크게 줄었을 때만 자판이 열린 것으로 본다.
  function keyboardOpen() {
    const view = window.visualViewport;
    const height = view ? view.height * view.scale : window.innerHeight;
    if (root.clientWidth !== viewWidth) { viewWidth = root.clientWidth; viewHeight = 0; }
    viewHeight = Math.max(viewHeight, height);
    return editing() && viewHeight - height > 120;
  }

  function place() {
    const on = body.classList.contains('mt56-on');
    const typing = keyboardOpen() && on;
    body.classList.toggle('mt56-kb', typing);
    const height = on ? nav.offsetHeight : 0;
    if (!height) {
      padWidth = -1;
      body.style.removeProperty('padding-bottom');
      root.style.removeProperty('--mt56-h');
      lift(0);
      return;
    }
    if (padWidth !== root.clientWidth) { // 화면이 원래 가진 아래 여백은 폭이 바뀔 때만 다시 잰다
      body.style.removeProperty('padding-bottom');
      ownPad = parseFloat(getComputedStyle(body).paddingBottom) || 0;
      padWidth = root.clientWidth;
    }
    if (ownPad < height) body.style.setProperty('padding-bottom', height + 'px', 'important');
    else body.style.removeProperty('padding-bottom');
    root.style.setProperty('--mt56-h', height + 'px');
    lift(typing ? 0 : height);
  }

  /* 3. 상단 메뉴: 손생보 연락망 */
  const contacts = document.createElement('button');
  contacts.type = 'button';
  contacts.className = 'mt56-contacts';
  contacts.textContent = CONTACTS;
  contacts.setAttribute('aria-haspopup', 'dialog');
  let opening = false, clientScript = null;

  function say(text) {
    const status = document.getElementById('pa-nav-status');
    if (!status) return;
    status.textContent = text;
    status.hidden = !text;
  }
  async function client() {
    if (window.PA_SB) return window.PA_SB;
    if (!window.paClient) { // 작성글모음처럼 공용 연결 파일을 넣지 않은 화면
      if (!clientScript) clientScript = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = '/assets/pa-client.js';
        script.onload = resolve;
        script.onerror = () => { script.remove(); clientScript = null; reject(new Error('client unavailable')); };
        document.head.append(script);
      });
      await clientScript;
    }
    return window.paClient();
  }
  function contactsFailed() { say('연락망을 열지 못했습니다. 로그인 상태와 연결을 확인한 뒤 다시 시도해 주세요.'); }
  async function openContacts() {
    if (opening) return;
    opening = true;
    contacts.setAttribute('aria-busy', 'true');
    say('');
    try {
      if (!window.PA_QUICK) throw new Error('quick panels unavailable');
      const sb = await client();
      const current = await sb.auth.getSession();
      const session = current.data && current.data.session;
      if (current.error || !session) throw new Error('session unavailable');
      const signup = window.PA_SIGNUP;
      const reply = signup && signup.readProfile ? await signup.readProfile(sb, session) : await sb.rpc('my_profile');
      const profile = reply.data && reply.data[0];
      if (reply.error || !profile || profile.status !== 'active') throw new Error('profile unavailable');
      window.PA_QUICK.openContacts(sb, profile).catch(contactsFailed);
    } catch (_) {
      contactsFailed();
    } finally {
      opening = false;
      contacts.removeAttribute('aria-busy');
    }
  }
  contacts.addEventListener('click', openContacts); // 메뉴 닫기와 초점 복귀는 site-nav.js가 처리한다

  function syncMenu(on) {
    // 인트라넷 홈은 members-chat.js가 같은 단추를 직접 넣는다. 연락망은 중복하지 않고 전산접속만 모바일에서 숨긴다.
    const homeItems = [...menu.querySelectorAll('.pa-quick-mobile')];
    homeItems.forEach(item => item.classList.toggle('mt56-off', item.textContent.trim() === PORTALS));
    const exists = homeItems.some(item => item.textContent.trim() === CONTACTS && getComputedStyle(item).display !== 'none');
    const wanted = on && !exists;
    if (wanted && !contacts.isConnected) {
      const sample = menu.querySelector('[data-nav-key=intranet]');
      if (sample) { // 같은 메뉴의 다른 줄과 글자·여백을 맞춘다
        const style = getComputedStyle(sample);
        ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'fontSize', 'fontWeight'].forEach(key => { contacts.style[key] = style[key]; });
      }
      menu.prepend(contacts);
    } else if (!wanted && contacts.isConnected) contacts.remove();
  }

  /* 4. 로그인 상태에 맞춰 표시 */
  let member = false, leaving = 0;
  function sync() {
    const on = member && narrow.matches;
    nav.hidden = !on;
    body.classList.toggle('mt56-on', on);
    root.classList.toggle('mt56-root', on && !body.classList.contains('nx-a')); // 홈은 자체 스크롤 여백을 쓴다
    syncMenu(on);
    markCurrent();
    place();
  }
  function readAuth() {
    const inside = ['member', 'admin'].includes(header.dataset.auth);
    if (inside) {
      clearTimeout(leaving); leaving = 0;
      if (!member) { member = true; sync(); }
    } else if (member && !leaving) {
      // site-nav.js가 회원 상태를 다시 확인하는 짧은 동안 하단바가 깜빡이지 않게 기다린다. 실제 로그아웃이면 사라진다.
      leaving = setTimeout(() => { leaving = 0; member = false; sync(); }, 3000);
    }
  }

  /* 5. 업무도구: 홈이 준비되면 기존 '업무 도구' 구역 이동을 사용한다 */
  const TOOL_LINK = /[?&]tools=1(&|#|$)|#nx-tools$/;
  function toolsRequested() {
    if (TOOL_LINK.test(location.href)) return true;
    try { // 홈 스크립트가 주소를 먼저 정리한 경우
      const entry = performance.getEntriesByType('navigation')[0];
      return !!entry && TOOL_LINK.test(entry.name);
    } catch (_) { return false; }
  }
  let toolsPending = isHome && toolsRequested();
  const homeReady = () => isHome && body.classList.contains('pa-chat-layout');
  function showTools() { window.dispatchEvent(new CustomEvent('pa:chat-section', { detail: 'directory' })); }
  function flushTools() {
    if (!toolsPending || !homeReady()) return;
    toolsPending = false;
    setTimeout(() => {
      if (!homeReady()) return;
      const query = new URLSearchParams(location.search);
      if (query.has('tools') || location.hash === '#nx-tools') {
        query.delete('tools');
        const rest = query.toString();
        const hash = location.hash === '#nx-tools' ? '#home' : location.hash;
        history.replaceState(history.state, '', location.pathname + (rest ? '?' + rest : '') + hash);
      }
      showTools();
    }, 0);
  }
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || link.dataset.tab !== 'tools' || !homeReady()) return;
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); // 이미 홈이면 작성 중인 질문을 지키도록 새로 읽지 않고 이동한다
    showTools();
  });

  /* 6. 페이지·탭을 옮기면 열린 공통 메뉴 닫기 */
  function closeMenu() {
    if (!narrow.matches || !header.classList.contains('is-open')) return;
    const inside = menu.contains(document.activeElement);
    toggle.click();
    if (inside) toggle.focus({ preventScroll: true });
  }
  function onMove() {
    closeMenu();
    if (narrow.matches) document.querySelectorAll('dialog.pa-qp[open]').forEach(dialog => dialog.close());
  }
  window.addEventListener('hashchange', () => {
    onMove();
    markCurrent();
    if (isHome && location.hash === '#nx-tools') { toolsPending = true; flushTools(); }
  });
  window.addEventListener('popstate', onMove);
  window.addEventListener('pagehide', onMove);
  document.addEventListener('click', event => {
    if (event.target.closest && event.target.closest('[role=tab]')) closeMenu();
  }, true);
  // 방향키로 탭을 바꾸거나 Tab 키로 메뉴 밖으로 나간 경우
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) closeMenu();
    place();
  });
  document.addEventListener('focusout', () => setTimeout(place, 0));

  /* 7. 화면 변화 */
  new MutationObserver(readAuth).observe(header, { attributes: true, attributeFilter: ['data-auth'] });
  new MutationObserver(() => syncMenu(member && narrow.matches)).observe(menu, { childList: true });
  new MutationObserver(() => { flushTools(); place(); }).observe(body, { attributes: true, attributeFilter: ['class'] });
  if (narrow.addEventListener) narrow.addEventListener('change', sync); else narrow.addListener(sync);
  window.addEventListener('resize', place);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', place);
  if (typeof ResizeObserver === 'function') new ResizeObserver(place).observe(nav);
  window.addEventListener('pageshow', event => { if (event.persisted) { readAuth(); sync(); } });
  window.addEventListener('beforeprint', () => { lift(0); body.style.removeProperty('padding-bottom'); });
  window.addEventListener('afterprint', place);

  readAuth();
  sync();
  flushTools();
})();
