/* 2026-12-03 인트라넷 홈 시험 화면 동작. 실제 서버·로그인·DB에 연결하지 않음(보내기·저장 없음). */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const body = document.body;
  const mqMobile = matchMedia('(max-width: 760px)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const h = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => { if (k === 'class') n.className = v; else if (k === 'html') n.innerHTML = v; else n.setAttribute(k, v); });
    kids.flat().forEach(k => k != null && n.append(k.nodeType ? k : document.createTextNode(k)));
    return n;
  };

  // 시험용 예시 미리보기 문장(가짜 데이터)
  const previews = [
    '상담이 끝난 뒤 고객 상황, 확인한 보장, 다음 연락 날짜를 한 장에 정리하는 양식입니다. 항목 순서대로 적기만 하면 다음 상담 때 바로 이어서 이야기할 수 있습니다.',
    '하루 업무를 짧게 남기는 메모 예시입니다. 누구와 어떤 이야기를 했는지, 무엇을 약속했는지만 적어 두어도 놓치는 일이 줄어듭니다.',
    '자료실에서 원하는 자료를 빨리 찾는 방법을 정리했습니다. 보험사·상품 이름으로 찾고, 자주 쓰는 자료는 내 보관함에 넣어 두세요.'
  ];
  const fullQ = {
    '실손 청구 서류': '실손의료비 청구에 필요한 서류는 무엇인가요?',
    '계약 전 알릴 의무': '계약 전 알릴 의무를 설명해 주세요.',
    '보험금 청구 절차': '보험금 청구 절차를 알려 주세요.'
  };
  const icons = [
    '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',
    '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',
    '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h6a4 4 0 0 1 0 8h-4a4 4 0 0 0 0 8h6"/>'
  ];
  const svg = d => h('span', { class: 'lab-only', html: '<svg class="lab-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>' });

  // ── 추천 질문: 아이콘 + 누르면 질문창에 채워짐(보내지는 않음 — 운영과 같음) ──
  const q = $('#pa-q');
  const form = $('.pa-ask-form');
  $$('.pa-chat-examples button').forEach((b, i) => {
    b.prepend(svg(icons[i % icons.length]).firstChild);
    b.firstChild.classList.add('lab-only');
    b.addEventListener('click', () => {
      $$('.pa-chat-examples button').forEach(x => x.classList.remove('is-picked'));
      void b.offsetWidth; b.classList.add('is-picked');
      q.value = fullQ[b.textContent.trim()] || b.textContent.trim();
      form.classList.remove('is-filled'); void form.offsetWidth; form.classList.add('is-filled');
      q.focus(); q.setSelectionRange(q.value.length, q.value.length);
    });
  });

  // ── 질문 보내기(시험): 대화 첫 줄로 올라가는 장면만 보여 줌 ──
  const thread = $('.pa-chat-thread');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = q.value.trim();
    if (!text || !body.classList.contains('lab-on')) return;
    thread.replaceChildren(h('div', { class: 'lab-turn lab-only' },
      h('div', { class: 'lab-q' }, text),
      h('div', { class: 'lab-a' }, h('span', { class: 'lab-dots', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')), '시험 화면이라 실제 답변은 나오지 않습니다')));
    q.value = '';
    $('.pa-chat').classList.add('has-turn');
    $$('.pa-chat-examples button').forEach(x => x.classList.remove('is-picked'));
  });

  // ── 새 작성글: PC 미리보기 / 휴대폰 펼침 ──
  const latest = $('.pa-home-latest');
  const list = $('.pa-latest-list', latest);
  const cards = $$('.pa-latest-card', list);
  const wrap = h('div', { class: 'lab-latest' });
  list.replaceWith(wrap);
  const skelWrap = h('div', { class: 'lab-skel-wrap' }, list);
  wrap.append(skelWrap);
  const pin = h('div', { class: 'lab-preview__in' });
  const preview = h('aside', { class: 'lab-preview lab-only lab-rise', 'aria-live': 'polite', 'aria-label': '글 미리보기' }, pin);
  wrap.append(preview);
  cards.forEach((c, i) => {
    if (i === 0) c.querySelector('.pa-latest-title').append(h('span', { class: 'lab-new lab-only' }, 'NEW'));
    c.parentElement.append(h('div', { class: 'lab-inline lab-only' }, h('div', {}, h('p', {}, previews[i] || ''), h('a', { href: c.getAttribute('href') }, '글 열기 →'))));
    c.addEventListener('click', e => {
      if (!body.classList.contains('lab-on')) return;
      e.preventDefault();
      if (mqMobile.matches) { const open = c.getAttribute('aria-expanded') === 'true'; cards.forEach(x => x.setAttribute('aria-expanded', 'false')); c.setAttribute('aria-expanded', String(!open)); }
      else select(i);
    });
    c.addEventListener('mouseenter', () => { if (!mqMobile.matches && body.classList.contains('lab-on')) select(i); });
    c.addEventListener('focus', () => { if (!mqMobile.matches && body.classList.contains('lab-on')) select(i); });
  });
  let current = -1;
  function select(i, instant) {
    if (i === current) return; current = i;
    cards.forEach((c, k) => c.setAttribute('aria-current', String(k === i)));
    const c = cards[i];
    const fill = () => {
      pin.replaceChildren(
        h('time', { class: 'lab-preview__date' }, c.querySelector('.pa-latest-date')?.textContent || ''),
        h('h4', { class: 'lab-preview__title' }, c.querySelector('.pa-latest-title')?.firstChild?.textContent || ''),
        h('p', { class: 'lab-preview__body' }, previews[i] || ''),
        h('a', { class: 'lab-preview__go', href: c.getAttribute('href') }, '글 열기 →'));
      pin.classList.remove('is-out');
    };
    if (instant || reduce.matches) return fill();
    pin.classList.add('is-out'); setTimeout(fill, 160);
  }
  select(0, true);

  // ── 휴대폰 업무 도구 서랍(운영 동작 흉내) ──
  const shell = $('.pa-chat-shell'), side = $('#pa-chat-sidebar'), backdrop = $('.pa-side-backdrop');
  const setDrawer = v => { shell.classList.toggle('is-drawer-open', v); backdrop.hidden = !v; side.inert = mqMobile.matches && !v; };
  $('.pa-side-open')?.addEventListener('click', () => setDrawer(true));
  $('.pa-side-close')?.addEventListener('click', () => setDrawer(false));
  backdrop?.addEventListener('click', () => setDrawer(false));
  const syncMobile = () => { side.inert = mqMobile.matches && !shell.classList.contains('is-drawer-open'); };
  mqMobile.addEventListener('change', syncMobile); syncMobile();
  // 운영과 같이 홈 영역을 화면 높이에 맞춤(운영 members-chat.js와 같은 계산)
  const fit = () => { const vv = window.visualViewport; shell.style.height = Math.max(240, (vv ? vv.height + vv.offsetTop : innerHeight) - shell.getBoundingClientRect().top - 8) + 'px'; };
  addEventListener('resize', fit); fit();

  // ── 등장 순서 표시 ──
  const order = [
    $('.pa-ask-heading'), $('.pa-chat-welcome'), form,
    ...$$('.pa-chat-examples button'), $('.pa-latest-head'), ...$$('.pa-latest-list > li'), $('.pa-home-short')
  ].filter(Boolean);
  order.forEach((n, i) => { n.classList.add('lab-rise'); n.style.setProperty('--lab-i', i); });
  preview.style.setProperty('--lab-i', 8);

  function enter(withSkeleton) {
    if (!body.classList.contains('lab-on') || reduce.matches) return;
    body.classList.remove('lab-enter-go'); body.classList.add('lab-enter');
    void body.offsetWidth;
    requestAnimationFrame(() => requestAnimationFrame(() => { body.classList.add('lab-enter-go'); body.classList.remove('lab-enter'); }));
    if (withSkeleton) {
      const sk = h('div', { class: 'lab-skel lab-only', 'aria-hidden': 'true' }, h('span'), h('span'), h('span'));
      $$('.pa-latest-list > li').forEach(li => { li.style.visibility = 'hidden'; });
      skelWrap.append(sk);
      setTimeout(() => {
        $$('.pa-latest-list > li').forEach(li => { li.style.visibility = ''; });
        sk.classList.add('is-gone'); setTimeout(() => sk.remove(), 400);
      }, 900);
    }
  }

  // ── 시험 화면 조작 막대 ──
  const btn = (label, attrs) => h('button', Object.assign({ type: 'button' }, attrs), label);
  const vOld = btn('현재 화면', { 'aria-pressed': 'false' }), vNew = btn('새 시안', { 'aria-pressed': 'true' });
  const mQuiet = btn('조용히', { 'aria-pressed': 'false' }), mSeq = btn('차례로', { 'aria-pressed': 'true' });
  const replay = btn('↻ 다시 보기', { class: 'lab-replay' });
  const bar = h('div', { class: 'lab-bar', role: 'toolbar', 'aria-label': '시험 화면 조작' },
    h('span', { class: 'lab-bar__tag' }, '시험 화면'),
    h('div', { class: 'lab-bar__group' }, vOld, vNew),
    h('div', { class: 'lab-bar__group' }, mQuiet, mSeq), replay,
    btn('접기', { class: 'lab-hide', 'aria-expanded': 'true' }));
  document.body.append(bar);
  const hide = bar.querySelector('.lab-hide');
  hide.addEventListener('click', () => { const min = bar.classList.toggle('is-min'); hide.textContent = min ? '시험 막대 펼치기' : '접기'; hide.setAttribute('aria-expanded', String(!min)); });
  const setView = on => {
    if (!on) { $('.pa-chat').classList.remove('has-turn'); thread.replaceChildren(); }
    body.classList.toggle('lab-on', on); vNew.setAttribute('aria-pressed', String(on)); vOld.setAttribute('aria-pressed', String(!on));
    mQuiet.disabled = mSeq.disabled = replay.disabled = !on;
    if (on) enter(true);
  };
  const setMotion = m => { body.dataset.motion = m; mQuiet.setAttribute('aria-pressed', String(m === 'quiet')); mSeq.setAttribute('aria-pressed', String(m === 'seq')); enter(true); };
  vOld.addEventListener('click', () => setView(false));
  vNew.addEventListener('click', () => setView(true));
  mQuiet.addEventListener('click', () => setMotion('quiet'));
  mSeq.addEventListener('click', () => setMotion('seq'));
  replay.addEventListener('click', () => enter(true));
  const qs = new URLSearchParams(location.search);
  body.dataset.motion = qs.get('motion') === 'quiet' ? 'quiet' : 'seq';
  if (body.dataset.motion === 'quiet') { mQuiet.setAttribute('aria-pressed', 'true'); mSeq.setAttribute('aria-pressed', 'false'); }
  setView(qs.get('view') !== 'old');
})();
