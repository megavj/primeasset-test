/* 상담 도구 — 승인 확인 뒤 paB2BTools.init()으로 시작. 재무 입력은 전송·저장하지 않는다.
   '저장된 고객 불러오기'(2026-12-21 법인영업 검수 제안 11)는 이미 저장된 숫자를 읽어 와 화면에만 넣는다.
   산식 확인: 한국은행 「계정과목 및 분석지표 해설」(2020년 제주지역 기업경영분석 첨부),
   「2021년 강원지역 기업경영분석」 분석지표 해설. 확인일 2026-12-17.
   출처: https://www.bok.or.kr/portal/bbs/P0000797/view.do?menuNo=201088&nttId=10068131
   https://www.bok.or.kr/portal/bbs/P0000800/view.do?depth=200560&menuNo=200560&nttId=10075049&oldMenuNo=201150&programType=newsData&relate=Y
   이자보상비율(%)을 100으로 나눈 이자보상배율(배)로 표시한다. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SECTIONS = [['checklist', '첫 방문 체크리스트'], ['finance', '재무제표 간이 점검'], ['gap', '자금 공백 계산'], ['experts', '전문가 질문'], ['links', '공식 조회'], ['glossary', '용어 사전']];
  const FIELDS = [
    { key: 'assets', label: '자산', group: 'balance' },
    { key: 'liabilities', label: '부채', group: 'balance' },
    { key: 'equity', label: '자본', group: 'balance', negative: true },
    { key: 'current-assets', label: '유동자산', group: 'balance' },
    { key: 'current-liabilities', label: '유동부채', group: 'balance' },
    { key: 'revenue', label: '매출', group: 'income' },
    { key: 'operating-profit', label: '영업이익', group: 'income', negative: true },
    { key: 'net-profit', label: '당기순이익', group: 'income', negative: true },
    { key: 'interest', label: '이자비용', group: 'income' }
  ];
  const RATIOS = [
    { key: 'debt', label: '부채비율', numerator: 'liabilities', denominator: 'equity', formula: '부채 ÷ 자본 × 100', unit: '%', direction: '낮을수록 자기자본 대비 부채 부담이 작음' },
    { key: 'current', label: '유동비율', numerator: 'current-assets', denominator: 'current-liabilities', formula: '유동자산 ÷ 유동부채 × 100', unit: '%', direction: '높을수록 단기 채무 대응 여력이 큼' },
    { key: 'equity', label: '자기자본비율', numerator: 'equity', denominator: 'assets', formula: '자본 ÷ 자산 × 100', unit: '%', direction: '높을수록 자산 중 자기자본 비중이 큼' },
    { key: 'operating', label: '영업이익률', numerator: 'operating-profit', denominator: 'revenue', formula: '영업이익 ÷ 매출 × 100', unit: '%', direction: '높을수록 매출 대비 영업 수익성이 높음' },
    { key: 'net', label: '순이익률', numerator: 'net-profit', denominator: 'revenue', formula: '당기순이익 ÷ 매출 × 100', unit: '%', direction: '높을수록 매출 대비 최종 수익성이 높음' },
    { key: 'interest', label: '이자보상배율', numerator: 'operating-profit', denominator: 'interest', formula: '영업이익 ÷ 이자비용', unit: '배', direction: '높을수록 영업이익으로 이자를 감당할 여력이 큼' }
  ];
  const labelOf = (key) => FIELDS.find((f) => f.key === key).label;
  let initialized = false;
  // 이 화면의 칸 → 고객 정보·서류의 항목 이름. 고객 정보는 원 단위, 이 화면은 백만 원 단위다.
  const SAVED_KEYS = { assets: 'assets', liabilities: 'liabilities', equity: 'equity', 'current-assets': 'current_assets', 'current-liabilities': 'current_liabilities',
    revenue: 'revenue', 'operating-profit': 'operating_profit', 'net-profit': 'net_profit', interest: 'interest_expense' };
  const toMillion = (won) => String(won / 1000000);
  // facts: B2BConsult.finances()의 결과(저장한 값이 먼저, 없으면 서류에서 읽은 값). 넣은 칸과 비운 칸을 돌려준다.
  function savedFinance(facts) {
    const values = {}, empty = [];
    let differ = false;
    FIELDS.forEach((f) => {
      const key = SAVED_KEYS[f.key], item = facts.items[key];
      const value = item ? item.value : facts.extracted[key];
      if (Number.isSafeInteger(value) && (f.negative || value >= 0)) {
        values[f.key] = toMillion(value);
        if (item && item.conflict) differ = true; // 서류와 다른데 저장한 값을 넣은 칸이 있을 때만 알린다
      } else empty.push(f.label);
    });
    return { values, empty, differ, year: facts.year };
  }
  const topic = (word) => ((word.charCodeAt(word.length - 1) - 0xAC00) % 28 ? '은' : '는'); // 받침에 맞춘 조사
  function loadedText({ values, empty, differ, year }) {
    const count = Object.keys(values).length;
    if (!count) return '저장된 재무 숫자가 없어요. 고객 정보에 먼저 저장하거나 아래에 직접 입력해 주세요.';
    return (year ? year + '년 결산 ' : '') + '숫자 ' + count + '개를 백만 원으로 바꿔 넣었어요.' +
      (empty.length ? ' ' + empty.join('·') + topic(empty[empty.length - 1]) + ' 저장된 값이 없어 비워 뒀어요.' : '') +
      (differ ? ' 서류와 저장한 값이 다른 항목은 저장한 값을 넣었어요.' : '');
  }

  function showGap(active) {
    const host = $('b2-tool-gap');
    if (!host) return;
    if (!active) window.B2BMeeting.clear(host);
    else if (!host.hidden && !host.firstElementChild) window.B2BMeeting.calculator(host);
  }

  function init() {
    if (initialized || !$('b2-tool-nav')) return;
    initialized = true;
    $('b2-tool-nav').innerHTML = SECTIONS.map(([key, label], i) => `<button type="button" role="tab" id="b2-tool-tab-${key}" data-tool="${key}" aria-controls="b2-tool-${key}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${label}</button>`).join('');
    const buttons = [...$('b2-tool-nav').querySelectorAll('[data-tool]')];
    const activate = (index) => {
      buttons.forEach((button, i) => {
        const active = i === index, panel = $('b2-tool-' + button.dataset.tool);
        button.setAttribute('aria-selected', String(active)); button.tabIndex = active ? 0 : -1;
        panel.hidden = !active;
      });
      showGap(buttons[index].dataset.tool === 'gap');
      const button = buttons[index], nav = $('b2-tool-nav');
      if (nav.scrollWidth > nav.clientWidth && nav.scrollTo) {
        const left = button.getBoundingClientRect().left - nav.getBoundingClientRect().left + nav.scrollLeft;
        nav.scrollTo({ left: Math.max(0, left - (nav.clientWidth - button.offsetWidth) / 2), behavior: 'auto' });
      }
    };
    buttons.forEach((button, index) => {
      const panel = $('b2-tool-' + button.dataset.tool);
      panel.setAttribute('aria-labelledby', button.id); panel.setAttribute('role', 'tabpanel');
      button.addEventListener('click', () => activate(index));
      button.addEventListener('keydown', (e) => {
        const next = e.key === 'ArrowRight' ? (index + 1) % buttons.length : e.key === 'ArrowLeft' ? (index - 1 + buttons.length) % buttons.length : e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1 : null;
        if (next != null) { e.preventDefault(); activate(next); buttons[next].focus(); }
      });
    });
    $('b2-tool-experts').innerHTML = window.B2BMeeting.expertHTML();
    activate(0); buildFinance(); buildLinks(); buildGlossary();
  }

  function buildFinance() {
    const field = (f) => `<label class="b2-f"><span>${f.label}</span><input class="pa-in" id="fin-${f.key}" type="number" inputmode="${f.negative ? 'text' : 'decimal'}" step="any" ${f.negative ? '' : 'min="0"'} autocomplete="off" aria-describedby="b2-finance-unit" placeholder="백만 원"></label>`;
    $('b2-tool-finance').innerHTML = `<div class="b2-section-head"><h2 class="pa-h3">재무제표 간이 점검</h2><span class="b2-hint">입력값 저장 안 함</span></div>
      <p class="b2-hint" id="b2-finance-unit">단위: 모두 백만 원 · 같은 결산기의 재무제표 기준</p>
      <label class="b2-f b2-finance-loader"><span>저장된 고객 불러오기</span><select id="b2-finance-customer" class="pa-in" autocomplete="off" aria-describedby="b2-finance-loaded"></select></label>
      <p id="b2-finance-loaded" class="b2-hint" role="status"></p>
      <form id="b2-finance-form" autocomplete="off">
        <fieldset class="b2-finance-group"><legend>재무상태표</legend><div class="b2-finance-grid">${FIELDS.filter((f) => f.group === 'balance').map(field).join('')}</div></fieldset>
        <fieldset class="b2-finance-group"><legend>손익계산서</legend><div class="b2-finance-grid">${FIELDS.filter((f) => f.group === 'income').map(field).join('')}</div></fieldset>
        <div class="b2-actions"><button type="submit" class="g-btn g-btn--pri">비율 계산</button><button type="button" id="b2-finance-reset" class="g-btn g-btn--ghost">입력 지우기</button></div>
      </form>
      <p id="b2-finance-status" class="b2-hint" role="status"></p>
      <div id="b2-finance-results" class="b2-finance-results"><h3 id="b2-finance-title" tabindex="-1">재무비율</h3><p class="b2-hint">일반적으로 보는 방향이며, 업종·사업 단계마다 비교 기준이 다릅니다.</p><dl class="b2-ratio-list">${RATIOS.map((r) => `<div class="b2-ratio-row"><dt>${r.label}</dt><dd class="b2-ratio-value" id="ratio-${r.key}">—</dd><dd class="b2-ratio-formula">${r.formula}</dd><dd class="b2-ratio-direction">${r.direction}</dd></div>`).join('')}</dl></div>`;
    const form = $('b2-finance-form');
    form.addEventListener('submit', (e) => { e.preventDefault(); updateFinance(); if (form.reportValidity()) $('b2-finance-title').focus(); });
    form.addEventListener('input', updateFinance);
    $('b2-finance-reset').addEventListener('click', () => { form.reset(); picker.value = ''; $('b2-finance-loaded').textContent = ''; updateFinance(); $('fin-assets').focus(); });
    const picker = $('b2-finance-customer');
    let loading = 0;
    const listCustomers = () => {
      const customers = window.B2BCustomers ? window.B2BCustomers.getSaved() : [], current = picker.value;
      picker.innerHTML = '<option value="">' + (customers.length ? '선택 없이 직접 입력' : '저장된 고객이 없습니다') + '</option>' +
        customers.map((c) => `<option value="${esc(c.id)}">${esc(c.name || '이름 없는 고객')}</option>`).join('');
      if (customers.some((c) => c.id === current)) picker.value = current;
    };
    picker.addEventListener('change', async () => {
      const id = picker.value, turn = ++loading, note = $('b2-finance-loaded');
      note.textContent = id ? '불러오는 중…' : '';
      if (!id) return;
      let facts = null;
      try { facts = await window.B2BCustomers.financeOf(id); } catch (_) { /* 아래에서 안내 */ }
      if (turn !== loading) return;
      if (!facts) { note.textContent = '고객 정보를 불러오지 못했어요. 다시 골라 주세요.'; picker.value = ''; return; }
      const loaded = savedFinance(facts);
      form.reset();
      Object.entries(loaded.values).forEach(([key, value]) => { $('fin-' + key).value = value; });
      updateFinance();
      note.textContent = loadedText(loaded);
    });
    window.addEventListener('b2b:customers-updated', listCustomers);
    listCustomers();
    updateFinance();
  }
  function updateFinance() {
    const values = {}, invalid = [];
    FIELDS.forEach((f) => {
      const input = $('fin-' + f.key), raw = input.value.trim();
      input.removeAttribute('aria-invalid');
      if (input.validity.badInput || (raw !== '' && (!Number.isFinite(input.valueAsNumber) || (!f.negative && input.valueAsNumber < 0)))) {
        values[f.key] = NaN; invalid.push(f.label); input.setAttribute('aria-invalid', 'true');
      } else values[f.key] = raw === '' ? null : input.valueAsNumber;
    });
    let computed = 0;
    RATIOS.forEach((r) => {
      const a = values[r.numerator], b = values[r.denominator]; let text;
      if (Number.isNaN(a) || Number.isNaN(b)) text = '입력값 확인';
      else if (a == null || b == null) text = '— (입력 필요)';
      else if (b <= 0) text = `${labelOf(r.denominator)} ${b === 0 ? '0' : '0 이하'} · 산출 불가`;
      else {
        const value = (a / b) * (r.unit === '%' ? 100 : 1);
        if (!Number.isFinite(value)) text = '계산 범위 초과';
        else { text = value.toLocaleString('ko-KR', { maximumFractionDigits: 2 }) + r.unit; computed++; }
      }
      $('ratio-' + r.key).textContent = text;
    });
    const hasInput = Object.values(values).some((v) => v != null);
    let status = invalid.length ? `${invalid.join('·')} 입력값을 확인하세요.` : hasInput ? `6개 중 ${computed}개 지표 계산` : '';
    // 같은 결산기의 재무상태표를 옮겼는지 확인할 수 있도록 입력 불일치만 알린다.
    if (['assets', 'liabilities', 'equity'].every((k) => Number.isFinite(values[k])) && Math.abs(values.assets - values.liabilities - values.equity) > 0.01) status += ' · 자산과 부채+자본 합계가 다릅니다.';
    $('b2-finance-status').textContent = status;
  }

  function safeURL(value) {
    if (typeof value !== 'string' || !/^https?:\/\//i.test(value) || /[\u0000-\u0020]/.test(value)) return '';
    try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol) && !u.username && !u.password ? u.href : ''; } catch (e) { return ''; }
  }
  function buildLinks() {
    const links = ((window.PA_B2B_CONTENT || {}).links || []).filter((x) => safeURL(x.url));
    $('b2-tool-links').innerHTML = `<div class="b2-section-head"><h2 class="pa-h3">공식 조회 바로가기</h2></div><ul class="b2-official-list">${links.map((x) => `<li><a href="${esc(safeURL(x.url))}" target="_blank" rel="noopener noreferrer">${esc(x.title)} ↗</a><p>${esc(x.description)}</p></li>`).join('') || '<li>조회 주소를 불러오지 못했습니다. 새로고침해 주세요.</li>'}</ul>`;
  }
  function buildGlossary() {
    const entries = ((window.PA_B2B_CONTENT || {}).glossary || []).map((entry) => ({ ...entry, search: [entry.term, entry.description, ...(Array.isArray(entry.keywords) ? entry.keywords : [entry.keywords || ''])].join(' ').toLocaleLowerCase().replace(/\s+/g, '') }));
    $('b2-tool-glossary').innerHTML = '<div class="b2-section-head"><h2 class="pa-h3">법인영업 용어 사전</h2></div><label class="b2-f b2-glossary-search"><span>용어 찾기</span><input id="b2-glossary-q" class="pa-in" type="search" placeholder="용어 또는 뜻 검색" autocomplete="off"></label><p id="b2-glossary-count" class="b2-summary" role="status"></p><dl id="b2-glossary-list" class="b2-glossary-list"></dl>';
    const render = () => {
      const q = $('b2-glossary-q').value.trim().toLocaleLowerCase().replace(/\s+/g, ''), rows = entries.filter((entry) => !q || entry.search.includes(q));
      $('b2-glossary-count').textContent = entries.length ? `${rows.length}개 용어` : '용어를 불러오지 못했습니다. 새로고침해 주세요.';
      $('b2-glossary-list').innerHTML = rows.map((entry) => `<div><dt>${esc(entry.term)}</dt><dd>${esc(entry.description)}</dd></div>`).join('');
      if (entries.length && !rows.length) $('b2-glossary-count').textContent = '검색 결과가 없습니다. 다른 말로 검색해 주세요.';
    };
    $('b2-glossary-q').addEventListener('input', render); render();
  }
  window.paB2BTools = Object.freeze({ init, showGap, savedFinance, loadedText });
})();
