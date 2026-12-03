/* 2026-12-03 인트라넷 사이드바 시험 화면 동작. 실제 서버·로그인·메뉴 설정에 연결하지 않음(링크는 눌러도 이동 안 함). */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const body = document.body;
  const NS = 'http://www.w3.org/2000/svg';
  const mqMobile = matchMedia('(max-width: 760px)');

  // 실제 메뉴 이름·현재 순서(2026-12-03 메뉴 설정 읽기 + 고정 바로가기 2개). out = 다른 사이트로 나감(시험용 표시)
  const TOOLS = [
    { name: 'AI영업비서(화법·상담연습)', old: 'tool' },
    { name: '상품통합분석기', old: 'tool' },
    { name: '다보이는 보험비교 카페', old: 'tool', out: 1 },
    { name: '보험보상답변기', old: 'ask' },
    { name: 'N대·종수술 답변기', old: 'tool' },
    { name: '전산답변기', old: 'ask' },
    { name: '팜스(Pams.kr)', old: 'tool', out: 1 },
    { name: '프리미엄 자료검색기', old: 'tool' },
    { name: '최신보험뉴스', old: 'tool' },
    { name: '보험정보공유카페', old: 'tool', out: 1 },
    { name: '프리미엄 상품저장소카페', old: 'tool', out: 1 },
    { name: '프리미엄 디비영업저장소 카페', old: 'tool', out: 1 },
    { name: '보험설계사끼리 카페', old: 'tool', out: 1 },
    { name: '작성글모음', old: 'article' },
    { name: '보험위키', old: 'guide' },
    { name: '보험노트', old: 'tool', out: 1 }
  ];
  const PINNED = ['작성글모음'];
  // 이사님 지정 기본 순서(2026-12-03). 목록에 없는 도구는 '그 밖의 도구' 맨 아래로 자동.
  const GROUPS = [
    { title: '자주 쓰는 도구', names: ['AI영업비서', '상품통합분석기', '보험보상답변기', '전산답변기'] },
    // 2026-12-03 이사님: 보험노트·다보이는 보험비교는 목적이 같은 설계사 활동 공간 → 한 묶음. 카페는 숨기지 않음.
    { title: '고객 확보·활동', names: ['작성글모음', '보험노트', '다보이는 보험비교 카페'] },
    { title: '자료 카페', names: ['보험정보공유카페', '프리미엄 상품저장소카페', '프리미엄 디비영업저장소 카페', '보험설계사끼리 카페'], cafe: true },
    { title: '그 밖의 도구', names: ['최신보험뉴스'], rest: true }
  ];

  const PATHS = {
    tool: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    ask: 'M4 4h16v12H9l-5 4z',
    article: 'M5 4h14v16H5zM9 8h6M9 12h6M9 16h3',
    guide: 'M12 6.5C10.3 5 7.8 4.5 4 4.5v14c3.8 0 6.3.5 8 2 1.7-1.5 4.2-2 8-2v-14c-3.8 0-6.3.5-8 2zM12 6.5v14',
    spark: 'M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8zM18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z',
    chart: 'M3 20h18M6 20v-6M11 20V8M16 20v-9M20 20V5',
    bubble: 'M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 3.5V16H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 9.5h8M8 12.5h5',
    note: 'M6 3h12v18H6zM9 3v18M12 8h3M12 12h3',
    people: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 20c.4-3 2.6-4.8 5.5-4.8s5.1 1.8 5.5 4.8M15.5 5.3a3 3 0 0 1 0 5.4M17 15.4c2 .5 3.2 2 3.5 4.6',
    news: 'M4 5h12v14H6a2 2 0 0 1-2-2zM16 9h4v8a2 2 0 0 1-2 2M7 9h6M7 12.5h6M7 16h4',
    globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.4 2.5 3.5 5.5 3.5 9s-1.1 6.5-3.5 9c-2.4-2.5-3.5-5.5-3.5-9S9.6 5.5 12 3z',
    search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
    out: 'M9 5h10v10M19 5L6 18',
    pin: 'M9 3h6l-1 6 4 3v2h-5v7l-1 1-1-1v-7H6v-2l4-3z',
    chev: 'M6 9l6 6 6-6'
  };
  const svg = (key, cls, size) => {
    const s = document.createElementNS(NS, 'svg');
    Object.entries({ viewBox: '0 0 24 24', width: size || 20, height: size || 20, fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' })
      .forEach(([k, v]) => s.setAttribute(k, v));
    if (cls) s.setAttribute('class', cls);
    const p = document.createElementNS(NS, 'path'); p.setAttribute('d', PATHS[key]); s.append(p); return s;
  };
  const h = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v));
    kids.flat().forEach(k => k != null && n.append(k));
    return n;
  };
  // 새 아이콘: 이름 속 낱말로 고름(같은 종류 = 같은 아이콘)
  const newIcon = t => /카페/.test(t.name) ? 'people' : /답변기/.test(t.name) ? 'bubble' : /뉴스/.test(t.name) ? 'news'
    : /검색/.test(t.name) ? 'search' : /분석/.test(t.name) ? 'chart' : /위키/.test(t.name) ? 'guide' : /노트/.test(t.name) ? 'note'
    : /작성글/.test(t.name) ? 'article' : /AI|비서/.test(t.name) ? 'spark' : t.out ? 'globe' : 'tool';
  const split = name => { const m = name.match(/^(.+?)\s*\(([^()]+)\)$/); return m ? [m[1], m[2]] : [name, '']; };
  const short = name => split(name)[0];

  function rowOld(t) {
    return h('div', { class: 'pa-side-row' },
      h('a', { class: 'pa-side-link', href: '#', title: t.name }, svg(t.old), h('span', { class: 'pa-side-label' }, t.name)),
      h('button', { type: 'button', class: 'pa-side-more', 'aria-label': t.name + ' 더 보기' }, h('span', { 'aria-hidden': 'true' }, '…')));
  }
  function rowNew(t, inCafe) {
    let [main, sub] = split(t.name);
    // 카페 묶음 안에서는 끝의 '카페'를 생략(묶음 제목이 이미 카페) → 긴 이름이 잘리지 않게
    if (inCafe) main = main.replace(/\s*카페$/, '');
    const link = h('a', { class: 'pa-side-link', href: '#', title: t.name + (t.out ? ' (다른 사이트, 새 창)' : '') },
      svg(newIcon(t)), h('span', { class: 'pa-side-label lab-label' }, h('b', {}, main), sub ? h('small', {}, sub) : null),
      t.out ? svg('out', 'lab-out', 14) : null, PINNED.includes(t.name) ? svg('pin', 'lab-pin', 14) : null);
    if (PINNED.includes(t.name)) link.setAttribute('aria-label', t.name + ', 위에 고정됨');
    return h('div', { class: 'pa-side-row' }, link,
      h('button', { type: 'button', class: 'pa-side-more', 'aria-label': t.name + ' 더 보기' }, h('span', { 'aria-hidden': 'true' }, '…')));
  }

  // 초성 검색(운영과 같은 방식: 'ㅂㅎ' → 보험)
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const cho = s => [...s].map(c => { const k = c.charCodeAt(0) - 0xac00; return k >= 0 && k < 11172 ? CHO[Math.floor(k / 588)] : c; }).join('');
  const match = (t, q) => { const n = t.name.toLowerCase().replace(/\s/g, ''); const w = q.toLowerCase().replace(/\s/g, ''); return n.includes(w) || cho(n).includes(w); };

  const toolsBody = $('#pa-side-tools');
  const search = $('.pa-side-search');
  let foldOpen = false;
  try { foldOpen = localStorage.getItem('lab-side-cafe-open') === '1'; } catch (_) {}

  function groups() {
    const byName = new Map(TOOLS.map(t => [short(t.name), t]));
    const used = new Set();
    const out = GROUPS.map(g => {
      const items = g.names.map(n => byName.get(n)).filter(Boolean);
      items.forEach(t => used.add(t));
      return { ...g, items };
    });
    const rest = out.find(g => g.rest);
    rest.items.push(...TOOLS.filter(t => !used.has(t)));
    return out;
  }
  function draw() {
    const q = search.value.trim();
    const lab = body.classList.contains('lab-on');
    if (q) {
      const found = TOOLS.filter(t => match(t, q));
      toolsBody.replaceChildren(...(found.length ? found.map(t => lab ? rowNew(t) : rowOld(t)) : [h('p', { class: 'pa-side-note', role: 'status' }, '맞는 도구가 없습니다.')]));
      return;
    }
    if (!lab) { toolsBody.replaceChildren(...TOOLS.map(rowOld)); return; }
    toolsBody.replaceChildren(...groups().map((g, i) => {
      const id = 'lab-g' + i;
      const count = h('span', { class: 'lab-group__count' }, String(g.items.length));
      const head = g.fold
        ? h('button', { type: 'button', class: 'lab-group__head', 'aria-expanded': String(foldOpen), 'aria-controls': id }, g.title, count, svg('chev', 'lab-group__chev', 14))
        : h('h3', { class: 'lab-group__head' }, g.title);
      if (g.fold) head.addEventListener('click', () => {
        foldOpen = head.getAttribute('aria-expanded') !== 'true';
        head.setAttribute('aria-expanded', String(foldOpen));
        try { localStorage.setItem('lab-side-cafe-open', foldOpen ? '1' : '0'); } catch (_) {}
      });
      return h('section', { class: 'lab-group', 'aria-label': g.title }, head, h('div', { class: 'lab-group__body', id }, h('div', {}, ...g.items.map(t => rowNew(t, !!g.cafe)))));
    }));
  }
  search.addEventListener('input', draw);
  toolsBody.addEventListener('click', e => { if (e.target.closest('a[href="#"]')) e.preventDefault(); });

  // 고정됨: 작성글모음(이사님 화면과 같게)
  const pinSec = $('#pa-pinned');
  const pinBody = $('.pa-side-items', pinSec);
  const drawPins = () => {
    const lab = body.classList.contains('lab-on');
    pinBody.replaceChildren(...TOOLS.filter(t => PINNED.includes(t.name)).map(t => {
      const r = lab ? rowNew(t) : rowOld(t);
      r.querySelector('.lab-pin')?.remove();
      return r;
    }));
    pinSec.hidden = false;
  };
  pinBody.addEventListener('click', e => { if (e.target.closest('a[href="#"]')) e.preventDefault(); });

  // 휴대폰: 업무 도구 서랍을 열어 둔 채로 보여 줌
  const shell = $('.pa-chat-shell'), side = $('#pa-chat-sidebar'), backdrop = $('.pa-side-backdrop');
  const setDrawer = v => { shell.classList.toggle('is-drawer-open', v); if (backdrop) backdrop.hidden = !v; side.inert = mqMobile.matches && !v; };
  $('.pa-side-open')?.addEventListener('click', () => setDrawer(true));
  $('.pa-side-close')?.addEventListener('click', () => { if (mqMobile.matches) setDrawer(false); else shell.classList.toggle('is-collapsed'); });
  backdrop?.addEventListener('click', () => setDrawer(false));
  if (mqMobile.matches) setDrawer(true);
  const fit = () => { const vv = window.visualViewport; shell.style.height = Math.max(240, (vv ? vv.height + vv.offsetTop : innerHeight) - shell.getBoundingClientRect().top - 8) + 'px'; };
  addEventListener('resize', fit); fit();

  // 조작 막대
  const btn = (label, attrs) => h('button', Object.assign({ type: 'button' }, attrs), label);
  const vOld = btn('현재 화면', { 'aria-pressed': 'false' }), vNew = btn('새 시안', { 'aria-pressed': 'true' });
  const hide = btn('접기', { class: 'lab-hide', 'aria-expanded': 'true' });
  const bar = h('div', { class: 'lab-bar', role: 'toolbar', 'aria-label': '시험 화면 조작' },
    h('span', { class: 'lab-bar__tag' }, '사이드바 시험 화면'), h('div', { class: 'lab-bar__group' }, vOld, vNew), hide);
  body.append(bar);
  hide.addEventListener('click', () => { const min = bar.classList.toggle('is-min'); hide.textContent = min ? '시험 막대 펼치기' : '접기'; hide.setAttribute('aria-expanded', String(!min)); });
  const setView = on => {
    body.classList.toggle('lab-on', on);
    vNew.setAttribute('aria-pressed', String(on)); vOld.setAttribute('aria-pressed', String(!on));
    draw(); drawPins();
  };
  vOld.addEventListener('click', () => setView(false));
  vNew.addEventListener('click', () => setView(true));
  setView(new URLSearchParams(location.search).get('view') !== 'old');
})();
