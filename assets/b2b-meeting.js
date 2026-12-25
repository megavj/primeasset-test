/* 상담 자료와 고객 상세에서 같은 계산기를 쓴다. 임시 입력은 현재 열린 화면에만 둔다. */
(function () {
  'use strict';
  const M = window.B2BConsult;
  const esc = x => window.B2BCore.esc(x);
  const specialists = [
    ['정관', '현행 정관, 최근 개정 내역, 주주총회 의사록', '변호사', '지금의 결재 방식과 정관이 맞나요? 바꿀 때 어떤 의결이 필요한가요?'],
    ['임원 퇴직금', '임원 퇴직 규정, 보수 승인 기록, 퇴임 예정일', '변호사·세무사', '지급 근거를 어느 문서에서 확인하고, 비용 처리는 무엇을 따로 검토해야 하나요?'],
    ['세무', '최근 결산서, 자금이 오간 이유와 증빙, 배당 결의 기록', '세무사', '가지급금이나 배당 관련 항목을 확인하려면 어떤 증빙이 더 필요한가요?'],
    ['노무', '근로계약서 양식, 근무 일정, 임금·휴가 운영 기준', '공인노무사', '실제 근무 방식과 계약 내용이 맞나요? 근로시간과 임금을 어떻게 확인하면 될까요?'],
    ['가업승계', '정관, 지분 변동 내역, 경영권과 지분을 넘길 희망 시기', '변호사·세무사', '경영을 넘길 때와 지분 대금을 지급할 때를 나눠 어떤 사항을 검토해야 하나요?']
  ];
  function expertHTML() {
    return `<div class="b2-section-head"><h2 class="pa-h3">전문가에게 물을 질문</h2><strong class="bm-tag">전문가 확인 필요</strong></div>
      <p class="bm-note">자료가 있는지 먼저 물어보세요. 이름과 개인별 기록은 받지 않고, 필요한 서류는 대표가 전문가에게 직접 전달합니다.</p>
      <div class="bm-experts">${specialists.map(([topic, docs, who, ask]) => `<section>
        <div><h3>${topic}</h3><span>${who}</span></div>
        <div><p>${ask}</p><p class="bm-note"><strong>준비할 자료</strong> ${docs}</p></div>
      </section>`).join('')}</div>`;
  }

  function clear(host) {
    for (const input of host.querySelectorAll('input')) {
      if (input.type === 'checkbox') input.checked = false;
      else input.value = '';
    }
    host.querySelector('.bm-balance')?.replaceChildren();
    host.replaceChildren();
  }
  function calculator(host, start = {}, changed = () => {}) {
    const fields = Object.keys(M.gapFields);
    const entries = fields.map(k => `<label class="b2-f"><span>${M.gapFields[k]}</span>
      <input class="pa-in" type="text" inputmode="numeric" autocomplete="off" placeholder="모르면 빈칸" data-gap="${k}">
      <small data-origin="${k}"></small></label>`);
    host.innerHTML = `<div class="bm-heading"><h3>대표·핵심 직원이 자리를 비운다면</h3><button type="button" class="bc-text-action" data-erase>입력 지우기</button></div>
      <p class="bm-note">모두 원 단위입니다. 없는 금액은 0, 모르는 금액은 빈칸으로 두세요. 화면을 닫으면 입력이 지워져요.</p>
      <div class="bm-gap-grid">${entries.slice(0, 3).join('')}</div>
      <div class="bm-gap-grid bm-once">${entries.slice(3).join('')}
        <p class="bm-note">3달 합계에는 첫 달 지출도 넣으세요. 원리금은 월 지출과 일시 지출 중 한 곳에만 넣으세요.</p>
      </div>
      <div class="bm-estimate" hidden><label class="bm-check"><input type="checkbox" autocomplete="off" data-estimate-ok><span>추정 시작값을 실제 지출·회수 일정과 대조했어요.</span></label>
        <p>연간 숫자를 나눈 값은 현금 흐름과 다릅니다. 부재 중에도 꼭 쓸 돈과 실제 받을 돈으로 고쳐 주세요.</p></div>
      <p class="bm-note bm-cash-rule">보유 보험은 지급 사유·수익자·지급 시점을 확인하기 전에는 당장 쓸 현금에 넣지 마세요.</p>
      <div role="status" class="bm-balance" aria-live="polite"></div>
      <div class="bm-follow" hidden><p>대체 결재와 예비비, 대금 회수일 조정을 먼저 확인하세요. 업무 중단과 사망 시의 부담은 따로 봅니다.</p>
        <p>대표가 사망 시 남을 부담을 걱정하면 → 기존 보장 확인 → 본사 절차로 CEO플랜·핵심인력 보장 검토</p></div>
      <p class="bm-note bm-formula">(월 필수 지출 − 월 회수 가능액) × 개월 수 + 기간 중 일시 지출 − 당장 쓸 현금</p>
      <p class="bm-note">월별 변동과 실제 지급일 차이를 반영하지 않은 단순 추정입니다.</p>`;
    const inputs = [...host.querySelectorAll('[data-gap]')];
    const estimate = host.querySelector('.bm-estimate'), consent = host.querySelector('[data-estimate-ok]');
    const output = host.querySelector('.bm-balance'), follow = host.querySelector('.bm-follow');
    function read() {
      const raw = {}, origins = {};
      for (const input of inputs) {
        const k = input.dataset.gap;
        raw[k] = input.value;
        if (input.dataset.estimate) origins[k] = input.dataset.estimate === '저장' ? '저장값 기반 추정' : '서류 기반 추정';
      }
      return { ...M.gap(raw), origins, pending: Object.keys(origins).length > 0 && !consent.checked };
    }
    function update() {
      const r = read();
      estimate.hidden = !Object.keys(r.origins).length;
      for (const input of inputs) input.setAttribute('aria-invalid', String(!!r.invalid?.includes(input.dataset.gap)));
      const issue = r.error || (r.invalid?.length ? '금액은 0 이상의 정수로 입력해 주세요.' :
        r.missing?.length ? '계산 대기 · ' + r.missing.map(k => M.gapFields[k]).join(', ') + ' 확인 필요' :
        r.pending ? '계산 대기 · 추정 시작값을 확인하거나 고쳐 주세요.' : '');
      follow.hidden = !!issue;
      output.classList.toggle('is-ready', !issue);
      if (issue) output.textContent = issue;
      else output.innerHTML = [[1, r.one], [3, r.three]].map(([m, value]) =>
        `<div><span>${m}달 뒤</span><strong class="${value > 0 ? 'is-short' : ''}">${M.balance(value)}</strong></div>`).join('');
      changed();
    }
    function erase() {
      consent.checked = false;
      for (const input of inputs) {
        input.value = ''; delete input.dataset.estimate;
        input.nextElementSibling.textContent = '';
      }
      update();
    }
    for (const input of inputs) {
      const seed = start[input.dataset.gap];
      if (seed) {
        input.value = seed[0].toLocaleString('ko-KR');
        input.dataset.estimate = seed[2] === '저장' ? '저장' : '서류';
        input.nextElementSibling.textContent = '추정 시작값 · ' + seed[1];
      }
      input.addEventListener('input', () => {
        if (input.dataset.estimate) {
          delete input.dataset.estimate;
          input.nextElementSibling.textContent = '';
          consent.checked = false;
        }
        update();
      });
      input.addEventListener('blur', () => {
        const value = M.amount(input.value);
        if (value != null) input.value = value.toLocaleString('ko-KR');
      });
      input.addEventListener('focus', () => {
        if (M.amount(input.value) != null) {
          input.value = input.value.replaceAll(',', '');
          input.select();
        }
      });
    }
    host.querySelector('[data-erase]').addEventListener('click', () => { erase(); inputs[0].focus(); });
    consent.addEventListener('change', update);
    update();
    return { read, erase };
  }

  const actions = [
    ['입금일과 필수 지출일 확인', '대체 결재 담당자 확인', '최근 결산서의 연도·단위 대조', '인증서 유효기간 확인'],
    ['공고 원문과 필요 서류 확인', '자금 공백 다시 계산', '전문가에게 물을 사항 정리', '인증 신청 일정 확인']
  ];
  const dateOr = (date, fallback) => M.validDate(date) ? date : fallback;
  function publicTitle(title) {
    if (typeof title !== 'string') return '공고명은 원문에서 확인';
    const s = title.normalize('NFKC').replace(/[\p{Cc}\p{Cf}]/gu, '').trim();
    // 공고 제목도 외부 입력이다. 식별번호·상품 권유·태그가 의심되면 문장 전체를 제외한다.
    if (!s || M.sensitive(s) || /[<>@]|\d{6}\s*[-‐‑–—]?\s*\d?[*●]{6}/.test(s) ||
        /주민|메모|내부|판정근거|보험|보장|ceo|플랜|가입|절세|권유|청약|모집인|키맨|종신/i.test(s.replace(/[^가-힣a-z0-9]/gi, ''))) {
      return '공고명은 원문에서 확인';
    }
    return [...s].length > 46 ? [...s].slice(0, 45).join('') + '…' : s;
  }
  const canVerify = (facts, k) => facts.items[k].value != null && !facts.items[k].conflict &&
    !(facts.mismatch && ['assets', 'liabilities', 'equity'].includes(k));
  const source = item => item.document ? '서류' : '직접 입력';
  // 출력 경계. 고객 객체·자유 입력문·판정 근거를 복제하지 않는다.
  const eligible = rows => rows.filter(({ j }) => j.bucket === 'ok' || (j.bucket === 'check' && j.checkGroup === 'near'));
  const wonText = n => M.won(n) + (M.approx(n) ? ` <small>(${M.approx(n)})</small>` : '');
  function scheduleText(s) {
    if (M.validDate(s?.deadline)) return (s.kind === 'before' && M.validDate(s.start) ? '접수 ' + s.start + '부터 · ' : '') + '마감 ' + s.deadline;
    return s?.window || ['budget', 'first', 'quota', 'rolling', 'rounds'].includes(s?.kind) ? esc(s.label) : '일정 확인';
  }
  function debtRatio(facts, confirmed) {
    if (!['liabilities', 'equity'].every(k => confirmed.has(k) && canVerify(facts, k))) return '';
    const debt = facts.items.liabilities.value, equity = facts.items.equity.value;
    if (equity <= 0) return '<p>자본이 0원 이하라 부채비율은 계산하지 않았습니다. 결산서 원문을 함께 확인합니다.</p>';
    const ratio = Math.round(debt / equity * 100).toLocaleString('ko-KR');
    return `<p>부채비율 ${ratio}% · 자본 100원에 부채 ${ratio}원</p>`;
  }
  function sheetHTML({ facts, confirmed, rows, gap, today, date, tasks, ready, company, picked }) {
    const known = [], unknown = [];
    for (const [k, label] of Object.entries(M.finance)) {
      const item = facts.items[k];
      if (!confirmed.has(k) || !canVerify(facts, k) || !Number.isSafeInteger(item.value)) { unknown.push(label); continue; }
      known.push(`<div><dt>${label} · ${source(item)}</dt><dd>${wonText(item.value)}</dd></div>`);
    }
    const year = known.length && Number.isInteger(facts.year) ? ' · ' + facts.year + '년' : '';
    if (!facts.year) unknown.unshift('재무 기준연도');
    const comparison = gap?.values && !gap.pending ? M.gap(gap.values) : null;
    const amounts = comparison?.values ? `<h2>부재 시 자금 추정</h2><div class="bm-print-amounts">${Object.entries(M.gapFields).map(([k, label]) =>
      `<span>${label} ${M.won(comparison.values[k])} (${gap.origins[k] === '저장값 기반 추정' ? '저장값 기반 추정' : gap.origins[k] ? '서류 기반 추정' : '직접 입력'})</span>`).join('')}</div>
      <p class="bm-print-balance">1달 뒤 ${M.balance(comparison.one)}　·　3달 뒤 ${M.balance(comparison.three)}</p>
      <p>월별 변동과 실제 지급일에 따라 달라질 수 있습니다.</p>` : '';
    if (!amounts) unknown.push('부재 중 지출과 회수 가능액');
    const top = ready ? eligible(rows).filter(({ n }) => !picked || picked.has(n.id)).slice(0, 3) : [];
    const notices = top.map(({ n, j }) => `<li><span>${esc(publicTitle(n.data.title))}</span>
      <span>${j.bucket === 'ok' ? '신청 검토' : '한 가지 확인'} · ${scheduleText(n.schedule)}</span></li>`).join('');
    return `<article class="bm-sheet">
      <div class="bm-sheet-head"><h1>대표와 보는 한 장${company ? `<small>${esc(company)}</small>` : ''}</h1><span>상담일 ${dateOr(today, '미정')}</span></div>
      <h2>함께 확인한 숫자${year}</h2>${known.length ? `<dl>${known.join('')}</dl>${debtRatio(facts, confirmed)}` : '<p>아직 확인한 결산 금액이 없습니다.</p>'}
      ${amounts}
      <h2>아직 모르는 점</h2><p>${unknown.length ? unknown.join(' · ') : '입금일과 지급일이 바뀌는지 확인합니다.'}</p>
      <h2>함께 살펴볼 공고</h2>${notices ? `<ol>${notices}</ol>` : `<p>${ready ? picked && eligible(rows).length ? '이번 자료에는 공고를 넣지 않았습니다.' : '현재 조건에 맞는 상위 공고가 없습니다.' : '회사 정보와 최신 공고를 확인해야 합니다.'}</p>`}
      <h2>다음 할 일과 약속</h2>
      <p>대표　${actions[0][tasks[0]] || actions[0][0]}<br>담당자　${actions[1][tasks[1]] || actions[1][0]}</p>
      <p class="bm-print-balance">다음 약속　${dateOr(date, '날짜 미정')}</p>
      <p class="b2-foot">보험 가입과 무관 · 선정 보장 없음 · 신청 전 원문 확인</p></article>`;
  }

  function prepareSheet(host, facts, getReport, name) {
    const start = getReport(), choices = start.ready ? eligible(start.rows).slice(0, 10) : [];
    const warning = facts.mismatch ? '자산과 부채·자본 합계가 다릅니다. 원문 대조가 필요해요.' :
      facts.mixed ? '서류 연도가 다릅니다. 저장한 기준연도와 일치하는지 확인하세요.' : '';
    const boxes = Object.entries(M.finance).map(([k, label]) => {
      const item = facts.items[k], show = canVerify(facts, k);
      const line = show ? [M.won(item.value), M.approx(item.value), source(item)].filter(Boolean).join(' · ') : item.value == null && !item.conflict ? '미입력' : '원문 재확인';
      return `<label class="bm-check"><input autocomplete="off" type="checkbox" data-fact="${k}" ${show ? '' : 'disabled'}>
        <span><b>${label}</b><span>${line}</span></span></label>`;
    });
    host.innerHTML = `<p class="bm-note">${facts.year ? facts.year + '년 결산' : '재무 기준연도 미확인'} · 연도와 금액을 대조한 항목만 선택하세요. 나머지는 확인할 점으로 남습니다.</p>
      ${warning ? `<p class="bc-low">${warning}</p>` : ''}
      <div class="bm-facts">${boxes.join('')}</div>
      <label class="bm-check"><input type="checkbox" autocomplete="off" data-include-gap disabled><span>이번에 확인한 자금 공백 입력과 결과도 포함</span></label>
      ${name ? `<label class="bm-check"><input type="checkbox" autocomplete="off" data-include-name checked><span>회사 이름 표시 · ${esc(name)}</span></label>` : ''}
      ${choices.length ? `<fieldset class="bm-picks"><legend>넣을 공고 (3건까지)</legend>${choices.map(({ n, j }, i) => `<label class="bm-check"><input type="checkbox" autocomplete="off" data-pick-notice="${esc(n.id)}" ${i < 3 ? 'checked' : ''}><span>${esc(n.data.title)}<span>${j.bucket === 'ok' ? '신청 검토' : '한 가지 확인'} · ${scheduleText(n.schedule)}</span></span></label>`).join('')}</fieldset>` : ''}
      <div class="bm-tasks">${actions.map((options, i) => `<label class="b2-f">${i ? '담당자' : '대표'}가 할 일<select class="pa-in" data-todo autocomplete="off">${options.map(t => `<option>${t}</option>`).join('')}</select></label>`).join('')}</div>
      <div class="bm-print-row"><button type="button" class="g-btn g-btn--pri" data-rep-print>대표와 보는 한 장 인쇄</button>
        <p class="bm-note">A4 한 장 · 저장된 약속일만 표시합니다. 사유와 고객 메모는 빠집니다.</p></div>`;
    const picks = [...host.querySelectorAll('[data-pick-notice]')];
    const limit = () => { const full = picks.filter(el => el.checked).length >= 3; picks.forEach(el => { el.disabled = full && !el.checked; }); };
    picks.forEach(el => el.addEventListener('change', limit)); limit();
    host.querySelector('[data-rep-print]').addEventListener('click', () => {
      const report = document.getElementById('b2-report');
      const confirmed = new Set([...host.querySelectorAll('[data-fact]:checked')].map(el => el.dataset.fact));
      const tasks = [...host.querySelectorAll('[data-todo]')].map(el => el.selectedIndex);
      const data = getReport();
      const gap = host.querySelector('[data-include-gap]').checked ? data.gap : null;
      report.innerHTML = sheetHTML({ ...data, facts, confirmed, tasks, gap,
        company: host.querySelector('[data-include-name]')?.checked ? name : '',
        picked: picks.length ? new Set(picks.filter(el => el.checked).map(el => el.dataset.pickNotice)) : null });
      try { window.print(); } finally { report.replaceChildren(); }
    });
  }

  const guideLink = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
  function certGuides(host, rows, profile, ready, judge, today) {
    const cards = M.certifications.map(cert => {
      const r = M.additions(ready ? rows : [], profile, cert.name, judge);
      const total = !ready ? '공고 비교 대기' : r.owned ? '이미 보유 · 추가 0건' : r.ok ? `신청 검토 +${r.ok}건` : r.near ? `한 가지 확인 +${r.near}건` : '지금은 추가 공고 없음';
      const other = ready && !r.owned && (r.ok || r.newMatches) ? `<p class="bm-note">한 가지 확인 +${r.near}건 · 목록에 새로 들어온 공고 ${r.newMatches}건</p>` : '';
      const changed = r.extra.slice(0, 3).map(({ n, ok }) =>
        `<li>${esc(n.data.title)}<br><span>${ok ? '신청 검토' : '한 가지 확인'} · ${esc(n.schedule?.deadline || n.schedule?.label || '일정 확인')}</span></li>`).join('');
      return `<section class="bm-cert">
        <div class="bm-heading"><h4>${cert.name}</h4><strong>${total}</strong></div>${other}
        ${changed ? `<ul>${changed}</ul>` : ''}
        <p class="bm-cost">${cert.cost}</p><p class="bm-note">${cert.step}</p>
        <p class="bm-note">${cert.period || '신규 소요 기간은 기관 확인 필요'}</p>
        <div class="bm-links">${guideLink(cert.url, '기관 안내')}${cert.renewal ? guideLink(cert.renewal, '연장 신청') : ''}</div>
        ${cert.renewal ? '<p class="bm-note">만료 다음 날부터 이어서 연장하려면 만료 90~35일 전 신청 구간을 확인하세요.</p>' : ''}
      </section>`;
    });
    host.innerHTML = `<p class="bm-note">${ready ? '현재 공고에 인증을 하나씩 추가해 비교해요. ‘한 가지 확인’에서 ‘신청 검토’로 바뀐 건은 새 공고 수에 넣지 않아요.' : '회사 정보 저장과 공고 조회가 끝나면 추가 건수를 비교해요.'} 선정 여부는 원문과 기관 심사에 따라 달라집니다.</p>
      <p class="bm-note">기관 안내 확인일 2026-12-19 · 신청 유형과 최신 비용을 원문에서 확인하세요.</p>
      <div class="bm-cert-grid">${cards.join('')}</div>
      <h4>공고 기준일과 비교하기</h4><p class="bm-note">접수 마감일과 인증 보유 기준일은 다를 수 있습니다. 공고와 기관에서 확인한 날짜를 넣어 보세요. 입력은 저장하지 않습니다.</p>
      <div class="bm-dates">
        <label class="b2-f">인증 선택<select class="pa-in" autocomplete="off" data-trial-cert>${M.certifications.map(c => `<option>${c.name}</option>`).join('')}</select></label>
        <label class="b2-f">공고의 인증 기준일<input type="date" class="pa-in" data-required autocomplete="off"></label>
        <label class="b2-f">예상 소요 일수 (달력일)<input type="number" class="pa-in" min="1" max="3650" step="1" placeholder="기관 확인 후 입력" data-days autocomplete="off"></label>
        <label class="b2-f">보유 인증 만료일<input type="date" class="pa-in" data-expiry autocomplete="off"></label>
      </div>
      <p class="bm-note" data-schedule role="status"></p>`;
    const required = host.querySelector('[data-required]'), days = host.querySelector('[data-days]');
    const expiry = host.querySelector('[data-expiry]'), type = host.querySelector('[data-trial-cert]');
    function compare(e) {
      if (e.target === type) { expiry.value = ''; days.value = ''; }
      const info = [], cert = M.certifications[type.selectedIndex];
      if (M.validDate(required.value)) {
        const diff = (Date.parse(required.value) - Date.parse(today)) / 86400000;
        info.push(diff < 0 ? '기준일 지남' : '기준일까지 ' + diff + '일');
        if (days.value && days.validity.valid) info.push('예상 준비 시작일 ' + M.before(required.value, days.valueAsNumber));
        else if (days.value || days.validity.badInput) info.push('소요 일수를 양의 정수로 확인하세요.');
        if (expiry.value) info.push(expiry.value < required.value ? '기준일 전에 만료돼요. 갱신 일정을 확인하세요.' : '만료일이 기준일과 같거나 뒤예요. 원문 요건을 다시 보세요.');
      }
      if (cert.renewal && M.validDate(expiry.value)) info.push('이노비즈 연장 신청 ' + M.before(expiry.value, 90) + ' ~ ' + M.before(expiry.value, 35));
      host.querySelector('[data-schedule]').textContent = info.join(' · ');
    }
    host.querySelector('.bm-dates').addEventListener('input', compare);
  }

  function meeting(host, customer, docs, rows, matches, profile, ready) {
    const facts = M.finances(customer, docs), C = window.B2BCore;
    const questions = M.firstThree(customer, facts, matches, C.today());
    host.innerHTML = `<div class="bm-intro">
        <section><div class="bm-heading"><h3>첫 상담 질문 3개</h3><span class="bm-tag">대표 미팅 준비</span></div>
          ${questions.map((q, i) => `<section class="b2-question"><div><strong>${i + 1}. ${esc(q.text)}</strong><span class="b2-hint">${esc(q.why)}</span></div></section>`).join('')}
        </section>
        <aside class="bm-appointment"><h3>다음 약속</h3><div id="bc-appointment-slot"></div>
          <button type="button" class="g-btn g-btn--pri" data-action="appointment">약속만 저장</button>
          <p role="status" class="bm-note" id="bc-appointment-info"></p>
        </aside>
      </div>
      <div class="bm-tools">
        <details data-section="gap"><summary>부재 시 자금 공백 계산<span>1달·3달 비교</span></summary><div class="bm-body"></div></details>
        <details data-section="sheet"><summary>대표와 보는 한 장<span>A4 인쇄</span></summary><div class="bm-body"></div></details>
        <details data-section="draft"><summary>제안서 초안<span>AI 작성 · 직접 고치기</span></summary><div class="bm-body"></div></details>
        <details data-section="cert"><summary>인증·공고 준비 일정<span>추가 공고 수</span></summary><div class="bm-body"></div></details>
      </div>
      <button type="button" data-expert-link class="bc-text-action">전문가에게 물을 질문 보기 →</button>`;
    const gapBox = host.querySelector('[data-section="gap"]'), gapHost = gapBox.querySelector('.bm-body');
    const sheet = host.querySelector('[data-section="sheet"] .bm-body');
    let calc;
    function syncInclude() {
      const option = sheet.querySelector('[data-include-gap]'), r = calc?.read();
      option.checked = false;
      option.disabled = !gapBox.open || !r?.values || r.pending;
    }
    prepareSheet(sheet, facts, () => ({ rows: matches, ready, today: C.today(),
      date: customer.status === '종료' ? null : customer.next_contact_on, gap: gapBox.open ? calc?.read() : null }), customer.name === '새 법인고객' ? '' : customer.name);
    gapBox.addEventListener('toggle', () => {
      if (gapBox.open) calc = calculator(gapHost, M.startValues(facts), syncInclude);
      else { calc?.erase(); calc = null; gapHost.replaceChildren(); }
      syncInclude();
    });
    const draftBox = host.querySelector('[data-section="draft"]');
    draftBox.addEventListener('toggle', () => {
      const body = draftBox.querySelector('.bm-body');
      if (draftBox.open) window.B2BDraft.open(body, customer, ready ? eligible(matches).slice(0, 10) : [], scheduleText);
      else body.replaceChildren();
    });
    const certBox = host.querySelector('[data-section="cert"]');
    certBox.addEventListener('toggle', () => {
      const body = certBox.querySelector('.bm-body');
      if (certBox.open) certGuides(body, rows, profile, ready, C.judge, C.today());
      else clear(body);
    });
    host.querySelector('[data-expert-link]').addEventListener('click', () => {
      document.getElementById('b2-tab-resources').click();
      const tab = document.getElementById('b2-tool-tab-experts');
      tab.click(); tab.focus();
    });
  }

  window.B2BMeeting = { meeting, calculator, expertHTML, sheetHTML, clear };
})();
