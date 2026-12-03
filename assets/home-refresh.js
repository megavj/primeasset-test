/* 2026-12-03 p23(이사님 승인 '추천대로 진행'): 회원 홈 새 디자인의 화면 동작.
   members-chat.js·ask-home.js가 만든 화면에 모양·움직임만 더한다. 서버 호출·저장·보내기 동작은 바꾸지 않는다.
   원복: members/index.html에서 이 파일과 home-refresh.css 연결 제거. */
(function () {
  'use strict';
  const body = document.body;
  if (!body || !body.classList.contains('member-home')) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 760px)');
  const h = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v));
    kids.forEach(k => k != null && n.append(k));
    return n;
  };
  const NS = 'http://www.w3.org/2000/svg';
  const ICONS = [
    ['M7 3h7l5 5v13H7z', 'M14 3v5h5M10 13h6M10 17h4'],
    ['M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z', 'M9 12l2 2 4-4'],
    ['M8 6h6a4 4 0 0 1 0 8h-4a4 4 0 0 0 0 8h6', 'M4 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0']
  ];
  const icon = paths => {
    const s = document.createElementNS(NS, 'svg');
    [['class', 'pa-ex-ico'], ['viewBox', '0 0 24 24'], ['fill', 'none'], ['stroke', 'currentColor'], ['stroke-width', '1.7'],
      ['stroke-linecap', 'round'], ['stroke-linejoin', 'round'], ['aria-hidden', 'true'], ['focusable', 'false']].forEach(([k, v]) => s.setAttribute(k, v));
    paths.forEach(d => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); s.append(p); });
    return s;
  };

  function mount(shell) {
    const cleanup = [];
    const form = shell.querySelector('.pa-ask-form');
    const q = shell.querySelector('#pa-q');

    // 4. 추천 질문 아이콘 + 고를 때 반응(채우기 동작은 기존 그대로)
    shell.querySelectorAll('.pa-chat-examples button').forEach((b, i) => {
      if (!b.querySelector('.pa-ex-ico')) b.prepend(icon(ICONS[i % ICONS.length]));
      b.addEventListener('click', () => {
        shell.querySelectorAll('.pa-chat-examples button').forEach(x => x.classList.remove('is-picked'));
        void b.offsetWidth; b.classList.add('is-picked');
        if (form) { form.classList.remove('is-filled'); void form.offsetWidth; form.classList.add('is-filled'); }
      });
    });
    if (form) form.addEventListener('submit', () => shell.querySelectorAll('.pa-chat-examples button').forEach(x => x.classList.remove('is-picked')));
    if (q) q.addEventListener('input', () => { if (!q.value) shell.querySelectorAll('.pa-chat-examples button').forEach(x => x.classList.remove('is-picked')); });

    // 5. 새 작성글 미리보기
    const list = shell.querySelector('.pa-home-latest .pa-latest-list');
    if (list) {
      const wrap = h('div', { class: 'pa-latest-wrap' });
      list.replaceWith(wrap); wrap.append(list);
      const inner = h('div', { class: 'pa-latest-preview__in' });
      const preview = h('aside', { class: 'pa-latest-preview', 'aria-label': '글 미리보기', hidden: '' }, inner);
      wrap.append(preview);
      let current = null, previewTimer;
      const select = (card, instant) => {
        if (!card || card === current || mobile.matches) return;
        clearTimeout(previewTimer);
        current = card;
        list.querySelectorAll('.pa-latest-card').forEach(c => c.setAttribute('aria-current', String(c === card)));
        const fill = () => {
          const title = card.querySelector('.pa-latest-title');
          const date = card.querySelector('.pa-latest-date');
          inner.replaceChildren(
            date ? h('time', { class: 'pa-latest-preview__date', datetime: date.getAttribute('datetime') || '' }, date.textContent) : '',
            h('h4', { class: 'pa-latest-preview__title' }, title ? title.firstChild.textContent : ''),
            h('p', { class: 'pa-latest-preview__body' }, card.dataset.summary || ''),
            h('a', { class: 'pa-latest-go', href: card.getAttribute('href') }, '글 열기 →'));
          inner.classList.remove('is-out');
        };
        if (instant || reduce.matches) fill(); else { inner.classList.add('is-out'); previewTimer = setTimeout(fill, 160); }
      };
      const decorate = () => {
        clearTimeout(previewTimer);
        inner.classList.remove('is-out');
        const cards = [...list.querySelectorAll('.pa-latest-card')];
        const withSummary = cards.some(c => c.dataset.summary);
        wrap.classList.toggle('has-preview', withSummary);
        preview.hidden = !withSummary;
        current = null;
        cards.forEach((c, i) => {
          if (c.dataset.paDone) return; c.dataset.paDone = '1';
          c.parentElement.classList.add('is-arrived');
          if (i === 0 && !c.querySelector('.pa-latest-new')) c.querySelector('.pa-latest-title')?.append(h('span', { class: 'pa-latest-new', 'aria-hidden': 'true' }, 'NEW'));
          if (c.dataset.summary) {
            c.after(h('div', { class: 'pa-latest-inline', inert: '' }, h('div', {}, h('p', {}, c.dataset.summary), h('a', { href: c.getAttribute('href') }, '글 열기 →'))));
            c.setAttribute('aria-expanded', 'false');
          }
          c.addEventListener('mouseenter', () => select(c));
          c.addEventListener('focus', () => select(c));
          c.addEventListener('click', e => {
            // 휴대폰: 요약이 있으면 첫 번째 누름은 그 자리에서 펼치기, '글 열기'로 이동
            if (!mobile.matches || !c.dataset.summary) return;
            e.preventDefault();
            const open = c.getAttribute('aria-expanded') === 'true';
            list.querySelectorAll('.pa-latest-card[aria-expanded]').forEach(x => {
              const expanded = x === c && !open;
              x.setAttribute('aria-expanded', String(expanded));
              x.nextElementSibling.inert = !expanded;
            });
          });
        });
        if (withSummary) select(cards.find(c => c.dataset.summary), true);
      };
      const mo = new MutationObserver(decorate);
      mo.observe(list, { childList: true });
      const onMode = () => decorate();
      mobile.addEventListener('change', onMode);
      cleanup.push(() => { mo.disconnect(); mobile.removeEventListener('change', onMode); clearTimeout(previewTimer); });
      decorate();
    }

    // 들어올 때 움직임: 이번 접속 첫 홈 = 차례로, 그 뒤 = 조용히
    const dispose = () => cleanup.forEach(fn => fn());
    if (reduce.matches) return dispose;
    let seen = false;
    try { seen = sessionStorage.getItem('pa-home-seen') === '1'; sessionStorage.setItem('pa-home-seen', '1'); } catch (_) {}
    body.dataset.paMotion = seen ? 'quiet' : 'seq';
    const order = [shell.querySelector('.pa-ask-heading'), shell.querySelector('.pa-chat-welcome'), form,
      ...shell.querySelectorAll('.pa-chat-examples button'), shell.querySelector('.pa-home-latest'), shell.querySelector('.pa-home-short')].filter(Boolean);
    order.forEach((n, i) => { n.classList.add('pa-rise'); n.style.setProperty('--pa-i', String(i)); });
    body.classList.add('pa-enter');
    let frame, timer;
    const reset = () => { body.classList.remove('pa-enter', 'pa-enter-go'); order.forEach(n => n.classList.remove('pa-rise')); };
    frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => {
      body.classList.add('pa-enter-go'); body.classList.remove('pa-enter');
      timer = setTimeout(reset, 1600);
    }); });
    cleanup.push(() => { cancelAnimationFrame(frame); clearTimeout(timer); reset(); });
    return dispose;
  }
  window.PA_HOME_REFRESH = Object.freeze({ mount });
})();
