/* 상담 자료 한 화면(2026-12-28): 공식 사이트와 용어 사전. 읽을 자료는 b2b.js가 그린다. 승인 확인 뒤 init()으로 시작한다. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let initialized = false;
  function init() {
    if (initialized || !$('b2-res-links')) return;
    initialized = true;
    buildLinks(); buildGlossary();
  }
  function safeURL(value) {
    if (typeof value !== 'string' || !/^https?:\/\//i.test(value) || /[\u0000-\u0020]/.test(value)) return '';
    try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol) && !u.username && !u.password ? u.href : ''; } catch (e) { return ''; }
  }
  function buildLinks() {
    const links = ((window.PA_B2B_CONTENT || {}).links || []).filter((x) => safeURL(x.url));
    $('b2-res-links').innerHTML = `<div class="b2-section-head"><h2 class="pa-h3">공식 사이트</h2></div><ul class="b2-official-list">${links.map((x) => `<li><a href="${esc(safeURL(x.url))}" target="_blank" rel="noopener noreferrer">${esc(x.title)} ↗</a><p>${esc(x.description)}</p></li>`).join('') || '<li>조회 주소를 불러오지 못했습니다. 새로고침해 주세요.</li>'}</ul>`;
  }
  function buildGlossary() {
    const entries = ((window.PA_B2B_CONTENT || {}).glossary || []).map((entry) => ({ ...entry, search: [entry.term, entry.description, ...(Array.isArray(entry.keywords) ? entry.keywords : [entry.keywords || ''])].join(' ').toLocaleLowerCase().replace(/\s+/g, '') }));
    $('b2-res-glossary').innerHTML = '<div class="b2-section-head"><h2 class="pa-h3">용어 사전</h2></div><label class="b2-f b2-glossary-search"><span>용어 찾기</span><input id="b2-glossary-q" class="pa-in" type="search" placeholder="예) 가지급금, 보증" autocomplete="off"></label><button type="button" id="b2-glossary-all" class="b2-text-button">전체 용어 보기</button><p id="b2-glossary-count" class="b2-summary" role="status"></p><dl id="b2-glossary-list" class="b2-glossary-list"></dl>';
    let all = false;
    const render = () => {
      const q = $('b2-glossary-q').value.trim().toLocaleLowerCase().replace(/\s+/g, ''), rows = entries.filter((entry) => !q || entry.search.includes(q));
      const show = !!q || all;
      $('b2-glossary-all').textContent = all ? '접기' : `전체 용어 보기 (${entries.length})`;
      $('b2-glossary-all').hidden = !!q || !entries.length;
      $('b2-glossary-list').hidden = !show;
      $('b2-glossary-count').textContent = entries.length ? (q ? `${rows.length}개 용어` : '') : '용어를 불러오지 못했습니다. 새로고침해 주세요.';
      $('b2-glossary-list').innerHTML = rows.map((entry) => `<div><dt>${esc(entry.term)}</dt><dd>${esc(entry.description)}</dd></div>`).join('');
      if (entries.length && !rows.length) $('b2-glossary-count').textContent = '검색 결과가 없습니다. 다른 말로 검색해 주세요.';
    };
    $('b2-glossary-q').addEventListener('input', render);
    $('b2-glossary-all').addEventListener('click', () => { all = !all; render(); });
    render();
  }
  window.paB2BTools = Object.freeze({ init });
})();
