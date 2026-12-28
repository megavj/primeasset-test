/* 상담 자료 한 화면(2026-12-28 개편): 통합 검색 → 상황 6개 → 1분 요약 → 용어·공식 사이트.
   글 원문은 b2b.js가 읽어 setGuides()로 넘긴다. 요약·답변 예시·업종 질문은 b2b-talk.js에 있다. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = window.B2BTalk, content = () => window.PA_B2B_CONTENT || {};
  const norm = (s) => String(s || '').toLocaleLowerCase().replace(/\s+/g, '');
  const list = (rows, tag = 'ul') => `<${tag}>${rows.map((x) => `<li>${esc(x)}</li>`).join('')}</${tag}>`;
  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  let initialized = false, guides = [], md = null, failed = false, topicId = 'first', sector = '제조업';

  function init() {
    if (initialized || !$('b2-res-links')) return;
    initialized = true;
    buildLinks(); buildGlossary();
    $('b2-res-q').addEventListener('input', search);
    $('b2-topics').innerHTML = T.topics.map((t) => `<button type="button" data-topic="${t.id}">${esc(t.title)}</button>`).join('');
    $('b2-resources-area').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.topic) { clearSearch(); topicId = b.dataset.topic; go('#resources'); showTopic(true); }
      else if (b.dataset.guide) { const q = $('b2-res-q').value; go('#guide=' + encodeURIComponent(b.dataset.guide)); clearSearch(); showGuide(b.dataset.guide, b.dataset.body ? q : ''); }
      else if (b.dataset.sector) { sector = b.dataset.sector; drawSector(); }
      else if (b.dataset.back != null) { go('#resources'); showTopic(true); }
    });
    showTopic();
  }
  // 글을 열면 방문 기록에 남겨 휴대폰 '뒤로'로 상황 화면에 돌아온다.
  function go(hash) { if (location.hash !== hash) history.pushState(null, '', hash); }
  function safeURL(value) {
    if (typeof value !== 'string' || !/^https?:\/\//i.test(value) || /[\u0000-\u0020]/.test(value)) return '';
    try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol) && !u.username && !u.password ? u.href : ''; } catch (e) { return ''; }
  }
  const linkRow = (x) => `<li><a href="${esc(safeURL(x.url))}" target="_blank" rel="noopener noreferrer">${esc(x.title)} ↗</a><p>${esc(x.description)}</p></li>`;
  function buildLinks() {
    const links = (content().links || []).filter((x) => safeURL(x.url)), groups = [...new Set(links.map((x) => x.group))];
    $('b2-res-links').innerHTML = `<h2 class="pa-h3">공식 사이트</h2>${groups.map((g) => `<h3 class="b2-res-label">${esc(g)}</h3><ul class="b2-official-list">${links.filter((x) => x.group === g).map(linkRow).join('')}</ul>`).join('') || '<p>조회 주소를 불러오지 못했습니다. 새로고침해 주세요.</p>'}`;
  }
  const termRow = (x) => `<div><dt>${esc(x.term)}</dt><dd>${esc(x.description)}</dd></div>`;
  function buildGlossary() {
    const terms = content().glossary || [];
    $('b2-res-glossary').innerHTML = `<details><summary><h2 class="pa-h3">용어 사전 <small>${terms.length}개</small></h2></summary><dl id="b2-glossary-list" class="b2-glossary-list">${terms.map(termRow).join('')}</dl></details>`;
  }

  /* ---------- 1분 요약 ---------- */
  const briefHTML = (b) => `<div class="b2-brief">
      <section><h3>대표에게 할 질문</h3>${list(b.ask, 'ol')}</section>
      <section><h3>확인할 서류</h3>${list(b.docs)}</section>
      <section class="b2-say"><h3>이 말은 피하고, 이렇게 말합니다</h3><ul>${b.avoid.map(([no, yes]) => `<li><p><span class="b2-res-label">피할 말</span>“${esc(no)}”</p><p><span class="b2-res-label">대신</span><b>“${esc(yes)}”</b></p></li>`).join('')}</ul></section>
    </div>`;
  const titleOf = (slug) => (guides.find((g) => g.slug === slug) || {}).title;
  function guideButtons(slugs) {
    if (failed) return '<p class="b2-hint">글을 불러오지 못했습니다. 상담 자료를 다시 눌러 주세요.</p>';
    if (!guides.length) return '<p class="b2-hint">글을 불러오는 중입니다.</p>';
    return `<ul class="b2-guide-links">${slugs.filter(titleOf).map((s) => `<li><button type="button" data-guide="${esc(s)}">${esc(titleOf(s))}</button></li>`).join('')}</ul>`;
  }
  function drawSector() {
    const s = T.sectors[sector];
    $('b2-sector').innerHTML = `<div class="b2-sector-tabs" role="group" aria-label="업종">${Object.keys(T.sectors).map((k) => `<button type="button" data-sector="${esc(k)}" aria-pressed="${k === sector}">${esc(k)}</button>`).join('')}</div>${list(s.ask, 'ol')}<p class="b2-hint">살펴볼 위험: ${esc(s.risk)}</p>`;
  }
  function showTopic(move) {
    if (!initialized) return;
    const t = T.topics.find((x) => x.id === topicId);
    // 새로 생긴 글이 상황 목록에 없으면 첫 방문 아래에 붙여 사라지지 않게 한다.
    const known = new Set(T.topics.flatMap((x) => x.guides)), extra = t.id === 'first' ? guides.map((g) => g.slug).filter((s) => !known.has(s)) : [];
    mark(t.id);
    $('b2-doc').innerHTML = `<h2 class="b2-doc-title">${esc(t.title)} <small>1분 요약</small></h2>${briefHTML(T.briefs[t.lead])}
      <section class="b2-replies"><h3>대표가 이렇게 말하면</h3>${t.replies.map(([say, answer]) => `<details><summary>“${esc(say)}”</summary><p>${esc(answer)}</p></details>`).join('')}</section>
      ${t.id === 'first' ? '<section class="b2-sector"><h3>업종별 질문</h3><div id="b2-sector"></div></section>' : ''}
      <section><h3>자세히 읽기</h3>${guideButtons([...t.guides, ...extra])}</section>`;
    if (t.id === 'first') drawSector();
    if (move) reveal();
  }
  function mark(id) { $('b2-topics').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.topic === id))); }
  function reveal() { $('b2-doc').focus({ preventScroll: true }); $('b2-topics').scrollIntoView({ block: 'start', behavior: calm() }); }
  function showGuide(slug, found) {
    const g = guides.find((x) => x.slug === slug); if (!g || !initialized) return;
    const t = T.topics.find((x) => x.guides.includes(slug)), brief = T.briefs[slug];
    if (t) topicId = t.id;
    mark(topicId);
    const body = md(String(g.body_md || '').replace(/^\s*# .*\n/, ''));
    $('b2-doc').innerHTML = `<button type="button" class="b2-text-button" data-back>← ${esc(T.topics.find((x) => x.id === topicId).title)}</button><h2 class="b2-doc-title">${esc(g.title)}</h2>${brief ? briefHTML(brief) : ''}
      <details class="b2-full" ${found || !brief ? 'open' : ''}><summary>전체 글 읽기</summary>${body}</details>`;
    reveal();
    if (found) {   // 본문에서 찾은 글은 그 낱말이 있는 곳까지 내려 준다.
      const hit = [...$('b2-doc').querySelectorAll('.b2-full :is(p,li,h3,td)')].find((x) => norm(x.textContent).includes(norm(found)));
      if (hit) { hit.classList.add('is-found'); hit.scrollIntoView({ block: 'center', behavior: calm() }); }
    }
  }
  function setGuides(rows, render) {
    guides = rows; md = render; failed = false;
    if (!initialized) return;
    if (!$('b2-doc').querySelector('[data-back]')) showTopic();
    if ($('b2-res-q').value.trim()) search();
  }
  function setFailed() { failed = true; showTopic(); }

  /* ---------- 통합 검색 ---------- */
  function clearSearch() { $('b2-res-q').value = ''; search(); }
  function search() {
    const q = norm($('b2-res-q').value), box = $('b2-res-found');
    $('b2-res-guide').hidden = !!q; box.hidden = !q;
    if (!q) { box.innerHTML = ''; $('b2-res-count').textContent = ''; return; }
    const has = (...xs) => xs.some((x) => norm(x).includes(q));
    const terms = (content().glossary || []).filter((x) => has(x.term, x.keywords, x.description))
      .sort((a, b) => has(b.term) - has(a.term));
    const replies = T.topics.flatMap((t) => t.replies).filter((r) => has(...r));
    const inBrief = (s) => { const b = T.briefs[s]; return !!b && has(...b.ask, ...b.docs, ...b.avoid.flat()); };
    const rows = guides.map((g) => ({ g, title: has(g.title), brief: inBrief(g.slug), body: has(g.body_md) })).filter((x) => x.title || x.brief || x.body)
      .sort((a, b) => b.title - a.title || b.brief - a.brief);
    const asks = Object.entries(T.sectors).filter(([k, s]) => has(k, s.risk, ...s.ask));
    const links = (content().links || []).filter((x) => safeURL(x.url) && has(x.title, x.description));
    const part = (title, n, html) => n ? `<section><h3>${title} <small>${n}건</small></h3>${html}</section>` : '';
    const few = (items, draw, wrap) => wrap(items.slice(0, 3).map(draw).join('')) + (items.length > 3 ? `<details class="b2-more-found"><summary>${items.length - 3}건 더 보기</summary>${wrap(items.slice(3).map(draw).join(''))}</details>` : '');
    const total = terms.length + replies.length + rows.length + asks.length + links.length;
    $('b2-res-count').textContent = total ? `${total}건을 찾았습니다.` : failed || !guides.length ? '용어와 요약에서는 찾지 못했습니다. 글은 아직 불러오지 못했습니다.' : '찾는 내용이 없습니다. 더 짧은 낱말로 찾아보세요.';
    box.innerHTML = part('용어', terms.length, few(terms, termRow, (h) => `<dl class="b2-glossary-list">${h}</dl>`))
      + part('대표가 이렇게 말하면', replies.length, few(replies, ([s, a]) => `<details class="b2-reply"><summary>“${esc(s)}”</summary><p>${esc(a)}</p></details>`, (h) => `<div class="b2-replies">${h}</div>`))
      + part('업종별 질문', asks.length, few(asks, ([k, s]) => `<details class="b2-reply"><summary>${esc(k)}</summary>${list(s.ask, 'ol')}</details>`, (h) => `<div class="b2-replies">${h}</div>`))
      + part('글', rows.length, few(rows, (x) => `<li><button type="button" data-guide="${esc(x.g.slug)}"${!x.title && !x.brief ? ' data-body="1"' : ''}>${esc(x.g.title)}</button></li>`, (h) => `<ul class="b2-guide-links">${h}</ul>`))
      + part('공식 사이트', links.length, `<ul class="b2-official-list">${links.map(linkRow).join('')}</ul>`);
  }
  window.paB2BTools = Object.freeze({ init, setGuides, setFailed, showGuide, showTopic });
})();
