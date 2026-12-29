/* 승인 회원 홈 전용 배치. 서버·권한·질문 저장 방식은 기존 기능을 사용합니다. */
(function () {
  'use strict';
  const el = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === 'class') n.className = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    });
    kids.forEach(k => { if (k != null) n.append(k.nodeType ? k : document.createTextNode(String(k))); });
    return n;
  };
  const icon = type => {
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    Object.entries({ viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' }).forEach(([k,v]) => svg.setAttribute(k,v));
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', ({ analyze: 'M10.5 3.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20.5 20.5l-5-5M8 12.5v-2M10.5 12.5v-5M13 12.5v-3.5', compare: 'M3.5 5h7v14h-7zM13.5 5h7v14h-7zM6 9h2M6 12h2M6 15h2M16 9h2M16 12h2M16 15h2', now: 'M4 6h16v14H4zM4 10h16M8 3.5V7M16 3.5V7M12 12.5v3M12 17.6h.01', plan: 'M8 7V3h11v14h-4M5 7h10v14H5zM8 11h4M8 14h4M8 17h2', coach: 'M4 4h11v8H9l-3 3v-3H4zM18 9h2v8h-2v3l-3-3h-5v-2', claim: 'M12 3l7.5 3v5.5c0 4.6-3 7.9-7.5 9.5-4.5-1.6-7.5-4.9-7.5-9.5V6zM9 12l2.2 2.2 4-4.2', system: 'M3.5 5h17v14h-17zM3.5 9h17M7 12.5l2.2 2-2.2 2M12 16.5h4.5', corp: 'M5 21V4h9v17M14 9h5v12M3 21h18M8 8h3M8 12h3M8 16h3M16.5 13h.01M16.5 17h.01', write: 'M15.5 4.5l4 4L9 19H5v-4zM13 7l4 4M13 20h7', wiki: 'M7 3.5h12v17H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM5 18.5a2 2 0 0 1 2-2h12M10 3.5v6l2-1.5 2 1.5v-6', library: 'M3.5 6h6l2 2.5h9V19h-17zM7.5 12.5h9M7.5 15.5h6', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c.6-4 3.5-6 7.5-6s6.9 2 7.5 6', legacy: 'M4 5v5h5M4.6 10a8 8 0 1 1-.4 4M12 8v4.5l3 1.5', tool: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', guide: 'M12 6.5C10.3 5 7.8 4.5 4 4.5v14c3.8 0 6.3.5 8 2 1.7-1.5 4.2-2 8-2v-14c-3.8 0-6.3.5-8 2zM12 6.5v14', qa: 'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7', ask: 'M4 4h16v12H9l-5 4z', phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2', portal: 'M4 5h16v11H4zM8 20h8M12 16v4', menu: 'M4 6h16M4 12h16M4 18h16', collapse: 'M15 5l-7 7 7 7', plus: 'M12 5v14M5 12h14', close: 'M6 6l12 12M18 6L6 18', lock: 'M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5z', article: 'M5 4h14v16H5zM9 8h6M9 12h6M9 16h3', keep: 'M7 3h10v18l-5-4-5 4z', spark: 'M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8zM18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z', chart: 'M3 20h18M6 20v-6M11 20V8M16 20v-9M20 20V5', bubble: 'M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 3.5V16H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 9.5h8M8 12.5h5', note: 'M6 3h12v18H6zM9 3v18M12 8h3M12 12h3', people: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 20c.4-3 2.6-4.8 5.5-4.8s5.1 1.8 5.5 4.8M15.5 5.3a3 3 0 0 1 0 5.4M17 15.4c2 .5 3.2 2 3.5 4.6', news: 'M4 5h12v14H6a2 2 0 0 1-2-2zM16 9h4v8a2 2 0 0 1-2 2M7 9h6M7 12.5h6M7 16h4', globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.4 2.5 3.5 5.5 3.5 9s-1.1 6.5-3.5 9c-2.4-2.5-3.5-5.5-3.5-9S9.6 5.5 12 3z', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4', out: 'M9 5h10v10M19 5L6 18', pin: 'M9 3h6l-1 6 4 3v2h-5v7l-1 1-1-1v-7H6v-2l4-3z', panel: 'M4 5h16v14H4zM9.5 5v14M15.5 10l-2 2 2 2' })[type] || 'M4 4h16v16H4z');
    svg.append(path); return svg;
  };
  // 2026-12-03 사이드바 정리: 같은 종류는 같은 아이콘(이름 속 낱말로 고름), 괄호 설명은 작은 글씨로
  // 2026-12-23 이사님 승인(16): 주요 도구는 저마다 다른 전용 선 아이콘을 쓴다(위에서부터 먼저 맞는 것).
  const TOOL_GLYPHS = [
    [/구버전/, 'legacy'], [/상담\s*코치/, 'coach'], [/보상.*답변/, 'claim'], [/전산.*답변/, 'system'], [/법인|지원\s*사업/, 'corp'],
    [/설계안/, 'plan'], [/비교/, 'compare'], [/중요한\s*내용/, 'now'], [/실적/, 'chart'], [/위키/, 'wiki'], [/보험자료/, 'library'], [/작성글/, 'write']
  ];
  const kindIcon = t => { const n = t.name || '', own = TOOL_GLYPHS.find(([rx]) => rx.test(n));
    return own ? own[1] : /카페|저장소|설계사끼리|보험라이브/.test(n) ? 'people' : /답변기/.test(n) ? 'bubble' : /뉴스/.test(n) ? 'news' : /검색/.test(n) ? 'search' : /분석/.test(n) ? 'analyze'
      : /노트/.test(n) ? 'note' : /AI|비서/.test(n) ? 'spark' : null; };
  const splitName = n => { const m = String(n).match(/^(.+?)\s*\(([^()]+)\)$/); return m ? [m[1], m[2]] : [String(n), '']; };
  const read = (k, fallback) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? fallback : v; } catch (_) { return fallback; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (_) { return false; } };
  // 2026-12-21 가이드 배너(이사님 "1"): 인사말 바로 위 '인트라넷 가이드' 가로 버튼의 모양을 정한다. 이 기기에만 저장(localStorage 한 칸), 서버 호출 없음.
  //   숨김(X 를 누름) → null · 가이드를 한 번 열었거나 처음 본 지 7일이 지남 → 'slim'(얇은 한 줄) · 그 전 → 'card'(두 줄 카드)
  const GUIDE_BANNER_KEY = 'pa_guide_banner_v1', GUIDE_BANNER_DAYS = 7;
  const guideBannerMode = (state, now) => state.hidden ? null : state.opened || !(now - state.first < GUIDE_BANNER_DAYS * 86400000) ? 'slim' : 'card';
  window.PA_MEMBERS_CHAT = Object.freeze({
    create({ sb, ask, tools, choRx, owner, profile, banner, onAuthFailure }) {
      const api = window.PA_ASK.create(sb, owner), mask = window.PA_ASK.maskResidentId;
      const pinKey = 'pa_pinned_tools_v1:' + owner, labelKey = 'pa_pin_labels_v1:' + owner, collapseKey = 'pa_chat_sidebar_v1:' + owner;
      const saved = read(pinKey, []);
      let pins = [...new Set((Array.isArray(saved) ? saved : []).filter(k => typeof k === 'string'))];
      // 같은 계정별 저장 위치를 그대로 사용합니다. 옛 page:product·사라진 메뉴 키도 임의로 지우지 않습니다.
      let labels;
      function loadLabels() {
        const saved = read(labelKey, {});
        const entries = saved && typeof saved === 'object' && !Array.isArray(saved) ? Object.entries(saved) : [];
        const clean = entries.filter(([key, value]) => pins.includes(key) && typeof value?.title === 'string').map(([key, value]) => [key, { title: mask(value.title) }]);
        labels = Object.assign(Object.create(null), Object.fromEntries(clean));
        if (JSON.stringify(entries) !== JSON.stringify(clean)) write(labelKey, labels);
      }
      loadLabels();
      let alive = true, drawer = false, collapsed = read(collapseKey, false) === true, historyEpoch = 0, menuTrigger = null, menuItem = null;
      let menuAnchorTop = 0;
      let recent = [], posts = [];
      const announce = el('p', { class: 'sr', role: 'status', 'aria-live': 'polite' });
      const moreMenu = el('div', { class: 'pa-pin-menu', id: 'pa-pin-menu', role: 'menu', hidden: '', 'aria-label': '항목 고정' });
      function closeMenu(focus = false) {
        moreMenu.hidden = true;
        if (menuTrigger) { menuTrigger.setAttribute('aria-expanded', 'false'); if (focus && menuTrigger.isConnected) menuTrigger.focus({ preventScroll: true }); }
        menuTrigger = null;
      }
      function togglePin(item) {
        const was = pins.includes(item.key);
        pins = was ? pins.filter(k => k !== item.key) : [...pins, item.key];
        if (was) delete labels[item.key];
        else if (item.type !== 'tool') labels[item.key] = { title: mask(item.title) };
        write(labelKey, labels); const persisted = write(pinKey, pins);
        const originKey = item.key;
        closeMenu(); drawPins(); drawTools();
        announce.textContent = item.title + (was ? ' 고정을 해제했습니다.' : ' 상단에 고정했습니다.') + (persisted ? '' : ' 저장 공간을 사용할 수 없어 이번 화면에서만 유지됩니다.');
        const candidates = [...sidebar.querySelectorAll('[data-more-key]')];
        const target = candidates.find(n => n.dataset.moreKey === originKey && !n.closest('[hidden]'));
        if (target) target.focus();
      }
      const pinAction = el('button', { type: 'button', role: 'menuitem', onclick: () => { if (menuItem) togglePin(menuItem); } });
      moreMenu.append(pinAction);
      moreMenu.addEventListener('keydown', e => {
        if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) { e.preventDefault(); pinAction.focus(); }
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeMenu(true); }
        if (e.key === 'Tab') closeMenu(true);
      });
      function openMenu(trigger, item) {
        const same = menuTrigger === trigger && !moreMenu.hidden;
        closeMenu(); if (same) return;
        menuTrigger = trigger; menuItem = item;
        trigger.setAttribute('aria-expanded', 'true');
        pinAction.textContent = pins.includes(item.key) ? '고정 해제' : '상단 고정';
        moreMenu.hidden = false;
        const r = trigger.getBoundingClientRect(), m = moreMenu.getBoundingClientRect();
        menuAnchorTop = r.top;
        moreMenu.style.left = Math.max(8, Math.min(innerWidth - m.width - 8, r.right - m.width)) + 'px';
        moreMenu.style.top = (r.bottom + m.height + 8 > innerHeight ? Math.max(8, r.top - m.height - 4) : r.bottom + 4) + 'px';
        pinAction.focus({ preventScroll: true });
      }
      const isMobile = () => matchMedia('(max-width: 760px)').matches;
      const toolsBody = el('div', { class: 'pa-side-items' });
      const pinBody = el('div', { class: 'pa-side-items' });
      // 2026-12-03 p22(이사님 승인): 불러오는 동안 글자 대신 목록 모양의 옅은 자리 표시. 읽어주기 프로그램에는 기존 문구를 그대로 전달.
      // 2026-12-10: 막대 길이는 style 속성 대신 CSSOM으로 넣는다(style 속성은 CSP style-src 'self'에 막혀 콘솔 오류 18건이 나던 것).
      const skeleton = (count, kind, label) => [
        ...(label ? [el(kind === 'latest' ? 'li' : 'p', { class: 'pa-skel-label' }, label)] : []),
        ...Array.from({ length: count }, (_, i) => {
          const n = el(kind === 'latest' ? 'li' : 'div', { class: 'pa-skel pa-skel--' + kind, 'aria-hidden': 'true' },
            el('span', { class: 'pa-skel-bar' }), kind === 'latest' ? el('span', { class: 'pa-skel-bar pa-skel-bar--sub' }) : null);
          n.style.setProperty('--pa-skel-w', [78, 64, 70][i % 3] + '%');
          return n;
        })];
      const postBody = el('div', { class: 'pa-side-items' }, ...skeleton(3, 'side', '보험자료를 불러오는 중…'));
      const historyBody = el('div', { class: 'pa-side-items' }, ...skeleton(3, 'side', '질문 내역을 불러오는 중…'));
      function section(id, title, body, link) {
        return el('section', { class: 'pa-side-section', id, 'aria-labelledby': id + '-title' }, el('h2', { id: id + '-title', tabindex: '-1' }, title), body, link);
      }
      const pinSection = section('pa-pinned', '고정됨', pinBody); pinSection.hidden = true;
      // 2026-12-03 p25 이사님 지시: 검색 범위를 업무 도구 + 최근 등록 보험자료 + 최근 AI 질문으로 넓힘
      const query = el('input', { class: 'pa-side-search pa-in', type: 'search', placeholder: '도구·자료 통합검색', 'aria-label': '도구·자료 통합검색 (최근 AI 질문 포함)', 'aria-controls': 'pa-side-tools news pa-chat-history', autocomplete: 'off', oninput: () => drawSearch() });
      toolsBody.id = 'pa-side-tools';
      const toolsSection = section('directory', '업무 도구', toolsBody);
      const close = el('button', { type: 'button', class: 'pa-side-close pa-chat-icon', 'aria-label': '사이드바 접기', title: '사이드바 접기', onclick: () => {
        if (isMobile()) setDrawer(false); else { collapsed = true; write(collapseKey, true); syncSidebar(); opener.focus(); }
      } }, icon('panel'), icon('close'));
      // 2026-11-12 이사님 승인: 빠른 확인 창 두 개(손생보 연락망 · 원수사 전산접속)
      const quickActions = [
        { label: '손생보 연락망', glyph: 'phone', open: () => window.PA_QUICK.openContacts(sb, profile) },
        { label: '원수사 전산접속', glyph: 'portal', pcOnly: true, // 768px 이하에서는 숨김(home-next-a.css .pa-pc-only)
          open: () => window.PA_QUICK.openPortals(sb) }
      ];
      const quickBtn = ({ label, glyph, open, pcOnly }) => el('div', { class: 'pa-side-row' + (pcOnly ? ' pa-pc-only' : '') },
        el('button', { type: 'button', class: 'pa-side-link', onclick: () => {
          if (!window.PA_QUICK) return;
          if (isMobile()) setDrawer(false);
          open();
        } }, icon(glyph), el('span', { class: 'pa-side-label' }, label)));
      const mobileMenuActions = quickActions.map(({ label, glyph, open, pcOnly }) =>
        el('button', { type: 'button', class: 'pa-quick-mobile' + (pcOnly ? ' pa-pc-only' : ''), 'aria-haspopup': 'dialog', onclick: () => {
          if (!window.PA_QUICK) return;
          document.getElementById('pa-nav-toggle').focus({ preventScroll: true });
          open();
        } }, icon(glyph), label));
      const addMobileMenuActions = () => document.getElementById('pa-nav-menu')?.prepend(...mobileMenuActions);
      // 2026-11-12 이사님 지시: 빠른 확인 두 개를 '새 대화' 위로(맨 위 고정)
      const quickSection = el('div', { class: 'pa-side-items pa-side-quick pa-side-quicktop', id: 'pa-quick' },
        // 2026-11-24 이사님 지시: 손생보 연락망 위에 '인트라넷 가이드' 강조 버튼(안내 페이지 새 탭)
        // 2026-12-03 p25: 사이드바 접기(PC)·닫기(휴대폰) 버튼을 이 줄 오른쪽 끝으로 옮김
        el('div', { class: 'pa-side-row pa-side-guiderow' }, el('a', { class: 'pa-side-link pa-side-guide', href: '/guide/intranet/', target: '_blank', rel: 'noopener' }, icon('guide'), el('span', { class: 'pa-side-label' }, '인트라넷 가이드')), close),
        ...quickActions.map(quickBtn));
      // 작성글 입구는 관리자가 연 메뉴에서만 제공한다.
      const pathOf = url => { try { return new URL(url, location.origin).pathname; } catch (_) { return ''; } };
      const toolIcons = { '/members/articles/': 'write', '/wiki/': 'wiki', '/members/it/': 'system', '/members/claim/': 'claim', '/members/coach/': 'coach', '/members/plan/': 'plan', '/members/b2b/': 'corp', '/members/me/': 'user', '/product/': 'analyze', '/news/': 'news', '/performance/': 'chart', '/members/': 'ask', '/qa/': 'library' };
      const artTool = tools.find(t => t.unlocked && t.url && t.internal && pathOf(t.url) === '/members/articles/');
      const shortcuts = artTool ? el('nav', { class: 'pa-home-short', 'aria-label': '바로가기' },
        el('a', { class: 'pa-home-short-item', href: artTool.url }, icon('write'), '작성글모음'),
        el('a', { class: 'pa-home-short-item', href: '/members/me/#art-locker' }, icon('keep'), '내 보관함')) : null;
      // Reuse the same authenticated list as 작성글모음. It never includes other members' saved articles.
      const latestList = el('ul', { class: 'pa-latest-list' });
      const latest = artTool ? el('section', { class: 'pa-home-latest', hidden: '', 'aria-labelledby': 'pa-home-latest-title' },
        el('div', { class: 'pa-latest-head' }, el('h3', { id: 'pa-home-latest-title' }, '새 작성글'),
          el('a', { class: 'pa-latest-all', href: artTool.url }, '전체 보기', el('span', { 'aria-hidden': 'true' }, '→'))), latestList) : null;
      // 2026-12-10 홈 정리(이사님 승인 '1'): 첫 화면 '바로 가기'. 이 회원이 지금 열 수 있는 도구만(권한·주소가 있는 메뉴, 등급 규칙 그대로)
      //   사이드바와 같은 주소·같은 창/새 창으로 보여 준다. 순서 = 내가 고정한 도구 → 자주 쓰는 인트라넷 도구 → 메뉴 관리 순서. 바깥 사이트는 고정했을 때만.
      //   메뉴를 숨기거나 새로 만들지 않는다(전체 목록·잠긴 메뉴는 사이드바 '업무 도구'에 그대로).
      const OFTEN = ['/members/plan/', '/members/claim/', '/members/it/', '/members/coach/', '/members/articles/'];
      const quickList = el('ul', { class: 'pa-home-tools-list' });
      const quickAll = el('button', { type: 'button', class: 'pa-home-tools-all', onclick: () => window.dispatchEvent(new CustomEvent('pa:chat-section', { detail: 'directory' })) },
        '업무 도구 전체 ' + tools.length + '개');
      const quickTools = el('section', { class: 'pa-home-tools', 'aria-labelledby': 'pa-home-tools-title', hidden: '' },
        el('div', { class: 'pa-home-tools-head' }, el('h3', { id: 'pa-home-tools-title' }, '바로 가기'), quickAll), quickList);
      let quickKey = '';
      function drawQuick() {
        const rank = t => { const p = pins.indexOf(t.key); if (p >= 0) return p; const o = OFTEN.indexOf(pathOf(t.url)); return pins.length + (o >= 0 ? o : OFTEN.length); };
        const list = tools.map((t, i) => ({ t, i })).filter(({ t }) => t.unlocked && t.url && (t.internal || pins.includes(t.key)))
          .sort((a, b) => rank(a.t) - rank(b.t) || a.i - b.i).slice(0, 8).map(({ t }) => t);
        const key = list.map(t => t.key).join('|');
        if (key === quickKey && quickList.childElementCount) return; // 같은 목록이면 다시 그리지 않음(누르던 칸의 초점 유지)
        quickKey = key;
        quickList.replaceChildren(...list.map(t => {
          const [main, sub] = splitName(t.name);
          const note = sub || t.description || '';
          return el('li', {}, el('a', { class: 'pa-home-tool', href: t.url, 'data-resource-key': t.key, ...(t.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}) },
            el('b', {}, main), note ? el('span', {}, note) : null, t.newTab ? el('span', { class: 'sr' }, '(새 창)') : null));
        }));
        quickTools.hidden = !list.length;
      }
      const articleStore = 'https://ztypllzgjivutzorhayz.supabase.co/storage/v1/object/public/articles/';
      const displayDay = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', month: 'long', day: 'numeric' });
      function articleCard(row, timestamp) {
        const koreanDay = Number.isFinite(timestamp) ? new Date(timestamp + 9 * 3600000).toISOString().slice(0, 10) : '';
        const link = el('a', { class: 'pa-latest-card', href: '/members/articles/#a=' + row.id },
          el('span', { class: 'pa-latest-copy' }, el('span', { class: 'pa-latest-title' }, row.title.trim()),
            koreanDay ? el('time', { class: 'pa-latest-date', datetime: koreanDay }, displayDay.format(timestamp)) : null));
        // 2026-12-03 p23: 홈 미리보기용 요약(art_list가 이미 주는 summary만, 글자로만 표시)
        if (typeof row.summary === 'string' && row.summary.trim()) link.dataset.summary = row.summary.trim().slice(0, 400);
        // Only the existing article bucket; do not fetch arbitrary image URLs from metadata.
        if (typeof row.thumb === 'string' && row.thumb.startsWith(articleStore) && !/[\\\s"'<>]/.test(row.thumb)) {
          try {
            const src = new URL(row.thumb);
            if (src.href.startsWith(articleStore) && /\.(?:png|webp|jpe?g|avif)$/i.test(src.pathname)) {
              const img = el('img', { class: 'pa-latest-thumb', width: '72', height: '48', alt: '', decoding: 'async', referrerpolicy: 'no-referrer' });
              img.addEventListener('load', () => link.prepend(img), { once: true });
              img.addEventListener('error', () => { img.src = src.href; }, { once: true });   // 작은 그림이 없으면 원본
              img.src = src.href.replace(/\/([^/]+)\.\w+$/, '/s400-$1.jpg');
            }
          } catch (_) { /* 유효한 표지가 없으면 제목으로 시작한다. */ }
        }
        return el('li', {}, link);
      }
      async function loadLatest() {
        if (!latest) return;
        latestList.replaceChildren(...skeleton(3, 'latest', '새 작성글을 불러오는 중…'));
        latest.hidden = false;
        try {
          const reply = await sb.rpc('art_list');
          if (!alive || reply.error || !Array.isArray(reply.data)) { if (alive) { latestList.replaceChildren(); latest.hidden = true; } return; }
          const rows = reply.data.filter(row => row && typeof row.title === 'string' && row.title.trim() &&
            typeof row.id === 'string' && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(row.id));
          const time = row => Date.parse(row.created_at);
          rows.sort((a, b) => (time(b) || 0) - (time(a) || 0));
          latestList.replaceChildren(...rows.slice(0, 3).map(row => articleCard(row, time(row))));
          latest.hidden = !latestList.childElementCount;
        } catch (_) { /* A failed optional list must never block the composer. */ if (alive) { latestList.replaceChildren(); latest.hidden = true; } }
      }
      const onPageShow = event => { if (event.persisted) loadLatest(); };
      // 2026-12-21 기능검수 4번: 찾는 말에 맞는 것이 하나도 없을 때의 안내. 보이는 문장은 이 줄이고, 낭독은 늘 화면에 있는 알림 칸(announce)으로 한 번 전한다
      //   (숨겨 둔 칸을 보이게만 하면 화면 읽기 프로그램이 읽지 않을 수 있다).
      const SEARCH_EMPTY = '맞는 도구·자료·질문이 없습니다. 다른 말로 찾아 보세요.';
      const searchEmpty = el('p', { class: 'pa-side-note pa-side-searchempty', hidden: '' }, SEARCH_EMPTY);
      const postSection = section('news', '최근 등록 보험자료', postBody, el('a', { class: 'pa-side-all', href: '/qa/' }, '전체 보기'));
      const historySection = section('pa-chat-history', '최근 AI 질문', historyBody, el('a', { class: 'pa-side-all', href: '/members/me/#ask-history' }, '최근 질문 10개'));
      const newChat = el('button', { type: 'button', class: 'pa-side-new', onclick: () => {
        if (ask.resetChat()) { if (isMobile()) setDrawer(false); }
        else announce.textContent = '답변을 확인한 뒤 새 대화를 시작해 주세요.';
      } }, icon('plus'), '새 대화');
      const sidebar = el('aside', { class: 'pa-chat-sidebar', id: 'pa-chat-sidebar', 'aria-label': '업무 바로가기' },
        quickSection,
        el('div', { class: 'pa-side-top' }, newChat, query),
        el('div', { class: 'pa-side-scroll' }, searchEmpty, pinSection, toolsSection, postSection, historySection),
        el('div', { class: 'pa-side-account' },
          el('div', { class: 'pa-side-me' }, el('a', { href: '/members/me/', title: '내 정보' }, [profile.name, profile.branch].filter(Boolean).join(' · ') || '내 정보'),
            artTool ? el('a', { class: 'pa-side-keep', href: '/members/me/#art-locker' }, '내 보관함') : null),
          el('a', { class: 'pa-side-privacy', href: '/privacy/' }, '개인정보처리방침')));
      const opener = el('button', { type: 'button', class: 'pa-chat-icon pa-side-open', 'aria-label': '사이드바 펼치기', 'aria-controls': sidebar.id, 'aria-expanded': 'false', onclick: () => {
        if (isMobile()) setDrawer(true); else { collapsed = false; write(collapseKey, false); syncSidebar(); close.focus(); }
      } }, icon('tool'), el('span', { class: 'pa-side-open-label' }, '업무 도구'));
      const backdrop = el('button', { type: 'button', class: 'pa-side-backdrop', tabindex: '-1', hidden: '', 'aria-label': '사이드바 닫기', onclick: () => setDrawer(false) });
      // 2026-12-03 이사님 지시: 관리자 '새 소식'을 홈 맨 위 한 줄로. 직접 쓴 소식(보이는 기간 안)이 먼저, 없으면 날짜에 맞춘 자동 문구(notice-auto.js).
      // 둘 다 없거나(자동 문구 꺼짐) 못 읽으면 줄 자체를 숨긴다.
      const newsLabel = el('span', { class: 'pa-home-news-label' }, '새 소식');
      const newsText = el('span', { class: 'pa-home-news-text' }), newsDate = el('time', { class: 'pa-home-news-date' });
      const newsLine = el('p', { class: 'pa-home-news', role: 'note', hidden: '' }, newsLabel, newsText, newsDate);
      let noticeRow, noticeTimer, noticeKey, noticeFxDispose, refreshDispose;
      async function loadNotice() {
        try {
          const res = await sb.from('site_notice').select('text,updated_at,until,auto_on,auto_kinds').eq('id', 1).maybeSingle();
          if (!alive || res.error || !res.data) return;
          noticeRow = res.data;
          renderNotice();
        } catch (_) { /* 설정을 확인하지 못했으면 새 소식을 띄우지 않는다 */ }
      }
      function renderNotice() {
        clearTimeout(noticeTimer);
        if (!alive || !noticeRow) return;
        const now = Date.now(), day = 86400000, offset = 9 * 3600000;
        const midnight = (Math.floor((now + offset) / day) + 1) * day - offset;
        const until = Date.parse(noticeRow.until);
        noticeTimer = setTimeout(renderNotice, Math.min(midnight, until > now ? until : Infinity) - now);
        const N = window.PANotice;
        const manual = String(noticeRow.text || '').trim();
        const item = N ? N.current(noticeRow, new Date(now)) : manual && (!noticeRow.until || until > now) ? { source: 'manual', label: '새 소식', text: manual, date: noticeRow.updated_at } : null;
        const key = JSON.stringify(item);
        if (key === noticeKey) return;
        noticeKey = key; noticeFxDispose?.(); noticeFxDispose = null;
        if (!item) { newsLine.hidden = true; newsLine.replaceChildren(); return; }
          const d = new Date(item.date), hasDate = item.source === 'manual' && !isNaN(d);
          if (hasDate) { newsDate.dateTime = d.toISOString(); newsDate.textContent = d.toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric' }); }
          newsLine.hidden = false;   // 크기를 잴 수 있게 먼저 보이고 꾸민다
          if (window.PANoticeFx) { try { noticeFxDispose = window.PANoticeFx.render(newsLine, item, hasDate ? newsDate : null); return; } catch (_) { /* 꾸미기 실패 시 아래 기본 줄 */ } }
          newsLine.replaceChildren(newsLabel, newsText, ...(hasDate ? [newsDate] : []));
          newsLabel.textContent = item.label;
          newsText.textContent = item.text;
          newsLine.dataset.source = item.source;
      }
      const onVisible = () => { if (!document.hidden) renderNotice(); };
      const newChatTop = el('button', { type: 'button', class: 'pa-chat-newtop', onclick: () => {
        if (!ask.resetChat()) announce.textContent = '답변을 확인한 뒤 새 대화를 시작해 주세요.';
      } }, icon('plus'), '새 대화');
      const center = el('div', { class: 'pa-chat-center' }, el('div', { class: 'pa-chat-toolbar' }, opener, newChatTop), ask.node);
      ask.node.prepend(newsLine);   // 질문 상자와 같은 폭·왼쪽 선에 맞춤
      // 2026-11-11 대표 지시: 환영 문구에 이름 ('김상현님 무엇을 도와드릴까요?'), 빈 열을 만들던 '설계사 인트라넷' 글자 제거
      const hi = ask.node.querySelector('.pa-chat-welcome h2');
      // 12-05 디자인 다듬기: 머리글 로고와 반복되던 인사말 옆 금색 로고 제거
      if (hi) hi.replaceChildren(el('span', {}, profile.name ? profile.name + '님 무엇을 도와드릴까요?' : hi.textContent));
      // 2026-12-21 가이드 배너: 인사말 바로 위. 인사말 칸 안에 두어, 질문을 시작해 인사말이 사라질 때 함께 사라진다.
      //   글자와 작은 아이콘만(그림 배너 아님). 누르면 가이드의 도구 목록(#tools)이 새 창으로 열리고, 그 뒤로는 얇은 한 줄이 된다.
      let guideState = null, guideBanner = null;
      const loadGuideState = () => {
        const saved = read(GUIDE_BANNER_KEY, null);
        guideState = saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
        if (!Number.isFinite(guideState.first)) { guideState.first = Date.now(); write(GUIDE_BANNER_KEY, guideState); }
      };
      const syncGuideBanner = () => {
        if (!guideBanner) return;
        const mode = guideBannerMode(guideState, Date.now());
        if (mode) guideBanner.dataset.mode = mode; else { guideBanner.remove(); guideBanner = null; }
      };
      const hideGuideBanner = event => {
        guideState.hidden = Date.now();
        const persisted = write(GUIDE_BANNER_KEY, guideState);
        syncGuideBanner();
        announce.textContent = '인트라넷 가이드 안내를 숨겼습니다. 가이드는 업무 도구의 ‘인트라넷 가이드’에서 다시 열 수 있습니다.' + (persisted ? '' : ' 저장 공간을 사용할 수 없어 이번 화면에서만 유지됩니다.');
        if (event.detail === 0) ask.node.querySelector('#pa-q')?.focus({ preventScroll: true }); // 자판으로 눌렀을 때만 초점을 다음 칸(질문창)으로
      };
      // 배너든 업무 도구의 '인트라넷 가이드'든 가이드를 한 번 열면 '열어 봄'으로 적는다(가이드 페이지는 스크립트가 없어 스스로 적지 못한다).
      const onGuideOpen = e => {
        if (!e.target.closest?.('a[href^="/guide/intranet/"]') || guideState.opened) return;
        guideState.opened = Date.now(); write(GUIDE_BANNER_KEY, guideState); syncGuideBanner();
      };
      loadGuideState();
      if (hi && guideBannerMode(guideState, Date.now())) {
        guideBanner = el('div', { class: 'pa-guide-banner' },
          el('a', { class: 'pa-guide-banner-link', href: '/guide/intranet/#tools', target: '_blank', rel: 'noopener' },
            el('span', { class: 'pa-guide-banner-ico' }, icon('guide')),
            el('span', { class: 'pa-guide-banner-text' }, el('b', {}, '인트라넷 가이드'), ' ', el('span', { class: 'pa-guide-banner-sub' }, '어떤 도구를 언제 쓰는지 한눈에')),
            el('span', { class: 'pa-guide-banner-go', 'aria-hidden': 'true' }, '›'), el('span', { class: 'sr' }, '(새 창)')),
          el('button', { type: 'button', class: 'pa-guide-banner-close', 'aria-label': '인트라넷 가이드 안내 숨기기', title: '이 기기에서 숨기기', onclick: hideGuideBanner }, icon('close')));
        syncGuideBanner();
        hi.before(guideBanner);
      }
      // 2026-12-10: 첫 화면 순서 = (등급 안내) → 인사말 → 질문 상자 → 예시 질문 → 바로 가기 → 새 작성글 → 작성글 바로가기
      if (banner) { banner.classList.add('pa-home-state'); newsLine.after(banner); }
      ask.node.append(quickTools);
      if (latest) ask.node.append(latest, shortcuts);
      const node = el('section', { class: 'pa-chat-shell', id: 'home', 'aria-label': '설계사 인트라넷' }, backdrop, sidebar, center, announce);
      node.addEventListener('click', onGuideOpen); node.addEventListener('auxclick', onGuideOpen); // 가운데 단추(새 탭)로 열어도 같다
      sidebar.append(moreMenu);
      function syncSidebar() {
        const mobile = isMobile(), shown = mobile ? drawer : !collapsed;
        node.classList.toggle('is-collapsed', !mobile && collapsed); node.classList.toggle('is-drawer-open', mobile && drawer);
        sidebar.inert = !shown; sidebar.setAttribute('aria-hidden', String(!shown));
        if (mobile && drawer) { sidebar.setAttribute('role', 'dialog'); sidebar.setAttribute('aria-modal', 'true'); }
        else { sidebar.removeAttribute('role'); sidebar.removeAttribute('aria-modal'); }
        center.inert = mobile && drawer;
        // 모바일 서랍이 열리면 공통 상단 메뉴도 키보드 이동에서 제외합니다.
        const header = document.querySelector('.g-nav'); if (header) header.inert = mobile && drawer;
        backdrop.hidden = !(mobile && drawer); opener.setAttribute('aria-expanded', String(shown));
        opener.setAttribute('aria-label', mobile ? '업무 사이드바 열기' : '사이드바 펼치기');
        close.setAttribute('aria-label', mobile ? '사이드바 닫기' : '사이드바 접기'); close.title = mobile ? '메뉴 닫기' : '사이드바 접기';
      }
      function setDrawer(value) {
        drawer = value; closeMenu(); syncSidebar();
        if (value) newChat.focus(); else opener.focus();
      }
      function asTool(tool, key = tool.key) { return { key, type: 'tool', title: tool.name, tool }; }
      const asPost = x => ({ key: 'qa:' + x.slug, type: 'qa', title: x.question, slug: x.slug });
      const asQuestion = x => ({ key: 'ask:' + x.id, type: 'ask', title: x.question, id: x.id });
      function resolvePin(key) {
        const tool = key === 'page:product' ? tools.find(r => r.name === '상품통합분석기') : tools.find(r => r.key === key);
        if (tool) return asTool(tool, key);
        if (key.startsWith('qa:')) return asPost(posts.find(r => 'qa:' + r.slug === key) || { slug: key.slice(3), question: labels[key]?.title || '고정한 보험자료' });
        if (key.startsWith('ask:')) return asQuestion(recent.find(r => 'ask:' + r.id === key) || { id: key.slice(4), question: labels[key]?.title || '고정한 AI 질문' });
        return null;
      }
      function row(item, opts = {}) {
        const title = mask(item.title || '제목 없음').split(/\r?\n/)[0];
        let name = el('span', { class: 'pa-side-label' }, title);
        const glyph = icon((item.tool && kindIcon(item.tool)) || (item.tool?.internal ? toolIcons[pathOf(item.tool.url)] || 'tool' : item.tool && item.tool.url && !item.tool.internal ? 'globe' : item.type));
        let primary;
        if (item.type === 'tool') {
          const tool = item.tool;
          let [main, sub] = splitName(title);
          if (opts.cafe) main = main.replace(/\s*카페$/, '') || main; // '카페' 묶음 안에서는 끝의 '카페' 생략
          name = el('span', { class: 'pa-side-label pa-side-label2' }, el('b', {}, main), sub ? el('small', {}, sub) : null);
          const outMark = null; // 2026-12-03 p25 이사님 지시: ↗ 표시·'외부' 글씨 없음
          const pinMark = opts.list && pins.includes(item.key) ? icon('pin') : null; if (pinMark) pinMark.setAttribute('class', 'pa-side-pinmark');
          const extra = [outMark, pinMark, (tool.url && tool.newTab ? el('span', { class: 'sr' }, '(새 창)') : null), (pinMark ? el('span', { class: 'sr' }, '(위에 고정됨)') : null)];
          primary = tool.unlocked && tool.url
            ? el('a', { class: 'pa-side-link', href: tool.url, title: tool.description || title, ...(tool.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }, glyph, name, ...extra)
            : el('span', { class: 'pa-side-link is-locked', 'aria-disabled': 'true', title: tool.unlocked ? '주소 준비 중입니다' : '현재 등급에서는 잠김' }, glyph, name, icon('lock'), el('span', { class: 'sr' }, tool.unlocked ? '주소 준비 중' : '잠김'));
        } else if (item.type === 'qa') primary = el('a', { class: 'pa-side-link', href: '/qa/?p=' + encodeURIComponent(item.slug), title }, glyph, name);
        else primary = el('button', { type: 'button', class: 'pa-side-link', title, onclick: () => {
          if (ask.busy) { announce.textContent = '진행 중인 답변을 확인한 뒤 이전 질문을 열어 주세요.'; return; }
          if (isMobile()) setDrawer(false);
          ask.openHistory({ id: item.id, question: item.title });
        } }, glyph, name);
        const more = el('button', { type: 'button', class: 'pa-side-more', 'data-more-key': item.key, 'aria-label': title + ' 더 보기', 'aria-haspopup': 'menu', 'aria-expanded': 'false', 'aria-controls': moreMenu.id, onclick: e => openMenu(e.currentTarget, item), onkeydown: e => {
          if (['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); openMenu(e.currentTarget, item); }
        } }, el('span', { 'aria-hidden': 'true' }, '…'));
        return el('div', { class: 'pa-side-row', 'data-item-key': item.key }, primary, more);
      }
      function drawPins() {
        const items = pins.map(resolvePin).filter(Boolean);
        pinSection.hidden = !items.length; pinBody.replaceChildren(...items.map(row));
        drawQuick();
      }
      const searchTerms = () => query.value.trim().toLowerCase().split(/\s+/).filter(Boolean).map(choRx);
      const hits = (text, terms) => { const t = String(text || '').toLowerCase(); return terms.every(rx => rx.test(t) || rx.test(t.replace(/\s/g, ''))); };
      let postsLoaded = false, historyLoaded = false, postsFailed = false, historyFailed = false;
      function drawPosts() {
        postsLoaded = true;
        const terms = searchTerms();
        const list = terms.length ? posts.filter(x => hits(x.question, terms)).slice(0, 10) : posts.slice(0, 5);
        postSection.hidden = terms.length > 0 && !list.length;
        postBody.replaceChildren(...(list.length ? list.map(x => row(asPost(x))) : [el('p', { class: 'pa-side-note' }, '등록된 보험자료가 없습니다.')]));
      }
      function drawHistory() {
        historyLoaded = true;
        const terms = searchTerms();
        const list = terms.length ? recent.filter(x => hits(mask(x.question || ''), terms)) : recent;
        historySection.hidden = terms.length > 0 && !list.length;
        historyBody.replaceChildren(...(list.length ? list.map(x => row(asQuestion(x))) : [el('p', { class: 'pa-side-note' }, '아직 질문 내역이 없습니다.')]));
      }
      function drawSearch() {
        drawTools();
        if (postsLoaded) drawPosts();
        if (historyLoaded) drawHistory();
        syncSearchEmpty();
      }
      function syncSearchEmpty() {
        const terms = searchTerms();
        // 아직 불러오는 중인 목록은 기다린다. 불러오지 못한 목록('다시 시도'가 보이는 칸)은 맞는 것이 없는 것으로 센다
        // — 예전에는 그 칸이 보인다는 이유로 '없음' 안내가 나오지 않았다.
        const none = (loaded, failed, section) => loaded ? section.hidden : failed;
        const empty = terms.length > 0 && toolsSection.hidden && none(postsLoaded, postsFailed, postSection) && none(historyLoaded, historyFailed, historySection);
        if (searchEmpty.hidden === !empty) return;
        searchEmpty.hidden = !empty;
        if (empty) announce.textContent = SEARCH_EMPTY;
        else if (announce.textContent === SEARCH_EMPTY) announce.textContent = '';
      }
      function drawTools() {
        const terms = searchTerms();
        const found = tools.filter(t => hits([t.name, ...(t.aliases || [])].join(' | '), terms)); // 예전 이름(AI영업비서 등)으로도 찾는다
        toolsSection.hidden = terms.length > 0 && !found.length;
        if (!found.length) { toolsBody.replaceChildren(el('p', { class: 'pa-side-note', role: 'status' }, '맞는 도구가 없습니다.')); return; }
        if (terms.length) { toolsBody.replaceChildren(...found.map(t => row(asTool(t), { list: true }))); return; }
        // 2026-12-23: 검색어가 없으면 업무 분류로 나눠 보여 줍니다(분류 안 순서는 메뉴 관리 그대로, 도구가 없는 분류는 나오지 않음).
        const works = [...new Set([...found].sort((a, b) => (a.workRank ?? 99) - (b.workRank ?? 99)).map(t => t.work || '그 밖의 도구'))];
        toolsBody.replaceChildren(...works.map(w => {
          const items = found.filter(t => (t.work || '그 밖의 도구') === w);
          // 2026-12-10: 묶음 이름이 구역 제목('업무 도구')과 같으면 묶음 제목을 화면에서만 숨김(낭독용 이름표는 유지)
          return el('section', { class: 'pa-side-group', 'aria-label': w }, el('h3', { class: 'pa-side-group-head' + (w === '업무 도구' ? ' sr' : '') }, w),
            ...items.map(t => row(asTool(t), { list: true, cafe: /카페/.test(w) })));
        }));
      }
      function authError(error) {
        if (!['unauthorized', 'forbidden', 'login_required', 'invalid_token', 'expired', 'not_active', 'stale_session'].includes(error.code)) return false;
        if (alive && onAuthFailure) onAuthFailure(); return true;
      }
      async function refreshHistory() {
        const generation = ++historyEpoch;
        try {
          const response = await api.request('askMyStats', {});
          if (!alive || generation !== historyEpoch) return;
          const rows = Array.isArray(response.stats?.recent) ? response.stats.recent : [];
          recent = rows.filter(item => item && (!item.userId || item.userId === owner)).slice(0, 10);
          ask.setRecentHistory(recent);
          historyFailed = false;
          drawHistory(); syncSearchEmpty();
          drawPins();
        } catch (error) {
          if (!alive || generation !== historyEpoch) return;
          ask.setRecentHistory([]);
          if (authError(error)) return;
          historyBody.replaceChildren(el('p', { class: 'pa-side-note' }, '질문 내역을 불러오지 못했습니다.'), el('button', { class: 'pa-side-all', type: 'button', onclick: refreshHistory }, '다시 시도'));
          historyFailed = true; syncSearchEmpty();
        }
      }
      async function loadPosts() {
        try {
          const response = await sb.from('qa_member_posts').select('slug,question,meta');
          if (response.error) throw response.error;
          if (!alive) return;
          posts = (response.data || []).filter(x => x.slug && x.question).sort((a,b) => (Date.parse(b.meta?.datePublished || b.meta?.date) || 0) - (Date.parse(a.meta?.datePublished || a.meta?.date) || 0));
          postsFailed = false;
          drawPosts(); syncSearchEmpty();
          drawPins();
        } catch (_) {
          if (alive) { postBody.replaceChildren(el('p', { class: 'pa-side-note' }, '보험자료를 불러오지 못했습니다.'), el('button', { class: 'pa-side-all', type: 'button', onclick: loadPosts }, '다시 시도')); postsFailed = true; syncSearchEmpty(); }
        }
      }
      function onKey(e) {
        if (e.key === 'Escape' && !moreMenu.hidden) { e.preventDefault(); closeMenu(true); return; }
        if (!drawer || !isMobile()) return;
        if (e.key === 'Escape') { e.preventDefault(); setDrawer(false); }
        if (e.key === 'Tab') {
          const focusable = [...sidebar.querySelectorAll('a[href],button,input')].filter(n => !n.disabled && n.getClientRects().length && !n.closest('[hidden]'));
          const first = focusable[0], last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
      const outside = e => { if (!moreMenu.hidden && !moreMenu.contains(e.target) && e.target !== menuTrigger && !menuTrigger?.contains(e.target)) closeMenu(); };
      const onScroll = () => {
        // 이미 화면 안에 들어온 항목의 늦은 스크롤 알림은 열린 메뉴를 닫지 않는다.
        if (menuTrigger && menuTrigger.getBoundingClientRect().top !== menuAnchorTop) closeMenu();
      };
      const onResize = () => {
        closeMenu(); if (!isMobile()) drawer = false;
        syncSidebar();
        const top = node.getBoundingClientRect().top;
        const viewport = window.visualViewport;
        node.style.height = Math.max(240, (viewport ? viewport.height + viewport.offsetTop : innerHeight) - top - 8) + 'px';
      };
      const onSection = e => {
        if (isMobile()) setDrawer(true); else { collapsed = false; write(collapseKey, false); syncSidebar(); }
        const target = e.detail === 'directory' ? toolsSection : postSection;
        const scroll = sidebar.querySelector('.pa-side-scroll');
        scroll.scrollTop = target.offsetTop - scroll.offsetTop; target.querySelector('h2').focus({ preventScroll: true });
      };
      const onStorage = e => {
        if (e.key === pinKey || e.key === labelKey || e.key === null) {
          const value = read(pinKey, []);
          pins = [...new Set((Array.isArray(value) ? value : []).filter(k => typeof k === 'string'))];
          loadLabels(); drawPins(); drawTools();
        }
        // 다른 창에서 가이드를 열었거나 배너를 숨겼으면 이 창의 배너도 같은 모양으로 맞춘다.
        if (e.key === GUIDE_BANNER_KEY || e.key === null) { loadGuideState(); syncGuideBanner(); }
      };
      let observer;
      drawTools(); drawPins();
      return { node, refreshHistory,
        mount() {
          document.body.classList.add('pa-chat-layout');
          // 회원 홈이 먼저 준비되면 뒤이어 실행되는 공통 상단 메뉴를 기다린다.
          if (document.getElementById('pa-nav-menu')) addMobileMenuActions();
          else document.addEventListener('DOMContentLoaded', addMobileMenuActions, { once: true });
          document.addEventListener('keydown', onKey); document.addEventListener('pointerdown', outside);
          window.addEventListener('resize', onResize); window.addEventListener('pa:chat-section', onSection); window.addEventListener('storage', onStorage);
          window.visualViewport?.addEventListener('resize', onResize);
          sidebar.querySelector('.pa-side-scroll').addEventListener('scroll', onScroll);
          observer = new ResizeObserver(onResize); observer.observe(document.querySelector('.g-nav'));
          window.addEventListener('pageshow', onPageShow);
          window.addEventListener('focus', onVisible); document.addEventListener('visibilitychange', onVisible);
          refreshDispose = window.PA_HOME_REFRESH?.mount(node); loadNotice();
          onResize(); loadPosts(); refreshHistory(); loadLatest();
        },
        dispose() {
          alive = false; historyEpoch++; api.dispose(); observer?.disconnect();
          clearTimeout(noticeTimer); noticeFxDispose?.(); refreshDispose?.();
          window.removeEventListener('focus', onVisible); document.removeEventListener('visibilitychange', onVisible);
          document.removeEventListener('DOMContentLoaded', addMobileMenuActions);
          mobileMenuActions.forEach(button => button.remove());
          document.body.classList.remove('pa-chat-layout');
          const header = document.querySelector('.g-nav'); if (header) header.inert = false;
          document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', outside);
          window.removeEventListener('pageshow', onPageShow);
          window.removeEventListener('resize', onResize); window.removeEventListener('pa:chat-section', onSection); window.removeEventListener('storage', onStorage);
          window.visualViewport?.removeEventListener('resize', onResize);
        }
      };
    }
  });
})();
