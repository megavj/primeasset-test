/* 2026-12-03 p23(이사님 승인 '추천대로 진행'): 회원 홈 새 디자인의 화면 동작.
   members-chat.js·ask-home.js가 만든 화면에 모양·움직임만 더한다. 서버 호출·저장·보내기 동작은 바꾸지 않는다.
   2026-12-10 홈 정리: 장식 아이콘·들어올 때 움직임을 빼고 새 작성글 미리보기만 남김.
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
  function mount(shell) {
    const cleanup = [];

    // 2026-12-10 홈 정리: 추천 질문 아이콘·누를 때 튀는 반응·질문 상자 빛남은 뺌(장식 움직임 금지). 채우기 동작은 ask-home.js 그대로.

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

    // 2026-12-10 홈 정리: 들어올 때 차례로 떠오르는 움직임은 뺌(움직임은 진행 상태처럼 목적이 있는 곳에만).
    //   저장 값은 그대로: '이번 접속에서 홈을 봤음' 표시(sessionStorage pa-home-seen)는 전과 같은 조건으로 남긴다.
    if (!reduce.matches) { try { sessionStorage.setItem('pa-home-seen', '1'); } catch (_) {} }
    return () => cleanup.forEach(fn => fn());
  }
  window.PA_HOME_REFRESH = Object.freeze({ mount });
})();
