/* 승인 회원의 회사 이름 검색. 공시 원문은 사용자가 링크를 누를 때만 연다. */
(function () {
  'use strict';
  const text = v => typeof v === 'string' ? v.trim() : '';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const codeOK = value => /^\d{8}$/.test(text(value));
  const listed = row => /^[0-9A-Z]{6}$/.test(text(row.stock_code));
  const normalize = s => text(s).normalize('NFKC').replace(/\s+/gu, '')
    .replace(/주식회사|\(주\)/g, '').replace(/[A-Z]/g, ch => ch.toLowerCase());

  function candidates(rows, query) {
    const q = normalize(query);
    if (!Array.isArray(rows) || [...q].length < 2) return [];
    // 동순위는 서버가 정한 이름 길이·이름·고유번호 순으로 유지한다.
    const rank = row => {
      const name = normalize(row.corp_name);
      return (name === q ? 0 : name.startsWith(q) ? 2 : 4) + (listed(row) ? 0 : 1);
    };
    return rows.filter(r => codeOK(r?.corp_code) && normalize(r.corp_name).includes(q))
      .sort((a, b) => rank(a) - rank(b)).slice(0, 20);
  }

  function industry(code) {
    // 산업분류 중분류 중 조건 선택지에 대응하는 경우만 제안한다.
    if (!/^\d{2,5}$/.test(text(code))) return '';
    const n = Number(code.slice(0, 2));
    if (n >= 1 && n <= 3) return '농림·어업·식품';
    if (n >= 10 && n <= 34) return '제조업';
    if (n >= 35 && n <= 39) return '환경·에너지';
    if (n === 41 || n === 42) return '건설업';
    if (n >= 45 && n <= 47) return '도·소매업';
    if (n >= 49 && n <= 52) return '운수·물류';
    if (n === 55 || n === 56) return '음식·숙박업';
    if (n >= 58 && n <= 63) return '정보통신(IT·SW)';
    if (n >= 70 && n <= 73) return '전문·과학·기술서비스';
    if (n === 85) return '교육서비스';
    if (n === 86) return '보건·의료';
    if (n === 90 || n === 91) return '문화·콘텐츠·관광';
    if ([74, 75, 95, 96].includes(n)) return '기타 서비스';
    return '';
  }

  function region(address) {
    const first = text(address).replace(/^\(?\d{5}\)?\s*/, '').split(/\s+/)[0];
    const short = first.replace(/(특별자치도|특별자치시|특별시|광역시|도)$/, '').replace(/^([충전경])[청라상]([남북])$/, '$1$2');
    return ['서울','부산','대구','인천','광주','대전','울산','세종','경기','강원','충북','충남','전북','전남','경북','경남','제주'].includes(short) ? short : '';
  }

  function isoDate(s) {
    if (!/^\d{8}$/.test(text(s))) return '';
    const iso = s.slice(0, 4) + '-' + s.slice(4, 6) + '-' + s.slice(6);
    const value = new Date(iso);
    return Number.isFinite(+value) && value.toISOString().slice(0, 10) === iso ? iso : '';
  }
  function profile(row, data, today) {
    const c = data.company || {}, count = data.employees?.count, est = isoDate(c.est_dt);
    const biz = text(c.bizr_no).replace(/[-\s]/g, '');
    return {
      source: 'dart', type: '법인', name: (text(c.corp_name) || text(row.corp_name)).slice(0, 200),
      ind: industry(c.induty_code), region: region(c.adres),
      est: est && est <= today ? est.slice(0, 7) : '',
      emp: Number.isInteger(count) && count >= 0 && count <= 100000 ? count : null,
      business_no: /^\d{10}$/.test(biz) ? biz : '', address: text(c.adres), representative: text(c.ceo_nm)
    };
  }
  function useCard(action, seed, core, customers) {
    if (action === 'find') {
      const { source, type, name, ind, region, est, emp } = seed;
      core.importCompany({ source, type, name: name.slice(0, 40), ind, region, est, emp });
      return true;
    }
    if (action === 'register' && customers?.registerProfile) {
      return customers.registerProfile(seed) !== false;
    }
    return false;
  }

  const dash = '<span aria-hidden="true">—</span><span class="qa-sr">자료 없음</span>';
  const empty = '<p class="b2-hint">공시 자료가 없습니다.</p>';
  const linkAttrs = 'target="_blank" rel="noopener noreferrer"';
  const external = '<svg class="work-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11"/></svg><span class="qa-sr">새 창</span>';
  const section = (title, detail, html, cls = '') => `<section class="b2-corp-part ${cls}"><div class="b2-corp-heading"><h4>${esc(title)}</h4><span>${esc(detail)}</span></div>${html}</section>`;
  const format = n => n.toLocaleString('ko-KR', { maximumFractionDigits: 2 });
  const metric = (n, suffix) => Number.isFinite(n) ? format(n) + suffix : dash;
  const yearLabel = n => Number.isInteger(n) ? n + '년' : '';

  function homepage(value) {
    const s = text(value);
    if (!s || /[\s<>"'\\\u0000-\u001f]/u.test(s) || !/^(?:https?:\/\/)?[^/:?#@]+\.[^/:?#@]+/i.test(s)) return '';
    try {
      const url = new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s);
      if (url.username || url.password || !['http:', 'https:'].includes(url.protocol)) return '';
      return `<a href="${esc(url.href)}" ${linkAttrs}>${esc(url.host)}${external}</a>`;
    } catch (_) { return ''; }
  }

  function basic(c, seed) {
    if (!Object.values(c).some(text)) return section('기본 정보', '', empty);
    const month = /^(0?[1-9]|1[0-2])$/.test(text(c.acc_mt)) ? Number(c.acc_mt) + '월' : '';
    const sector = [seed.ind, text(c.induty_code)].filter(Boolean).join(' · ');
    const details = [
      ['대표자', c.ceo_nm], ['사업자번호', c.bizr_no], ['법인등록번호', c.jurir_no],
      ['업종 · 코드', sector], ['설립일', isoDate(c.est_dt)], ['결산월', month],
      ['주소', c.adres], ['전화', c.phn_no], ['홈페이지', c.hm_url]
    ];
    const dl = details.map(([key, value]) => {
      const html = key === '홈페이지' ? homepage(value) : esc(text(value));
      return `<div><dt>${key}</dt><dd>${html || dash}</dd></div>`;
    }).join('');
    return section('기본 정보', '', `<dl class="b2-corp-facts">${dl}</dl>`);
  }

  function finance(fin) {
    const periods = Array.isArray(fin?.years) ? fin.years.filter(p => Number.isInteger(p?.year)).slice(0, 3) : [];
    if (!periods.length) return section('재무 3개년', '', empty);
    const basis = fin.basis === 'CFS' ? '연결' : fin.basis === 'OFS' ? '개별' : '';
    const items = [['매출액', 'revenue'], ['영업이익', 'operating_profit'], ['당기순이익', 'net_profit'],
      ['자산총계', 'assets'], ['부채총계', 'liabilities'], ['자본총계', 'equity'], ['부채비율', 'debt_ratio']];
    const body = items.map(([label, key]) => {
      const cells = periods.map((p, i) => {
        const v = p[key], before = periods[i + 1]?.[key];
        if (!Number.isFinite(v)) return `<td>${dash}</td>`;
        const trend = !Number.isFinite(before) || v === before ? '' :
          `<span class="b2-corp-${v > before ? 'up' : 'down'}"><span aria-hidden="true">${v > before ? '↑' : '↓'}</span><span class="qa-sr">전년 대비 ${v > before ? '증가' : '감소'} </span></span>`;
        const amount = key === 'debt_ratio' ? format(v) + '%' :
          v !== 0 && Math.abs(v) < 1000000 ? (v < 0 ? '&gt;−0.01' : '&lt;0.01') : format(v / 100000000);
        return `<td>${trend}${amount}</td>`;
      }).join('');
      return `<tr><th scope="row">${label}</th>${cells}</tr>`;
    }).join('');
    return section('재무 3개년', [basis, '억 원'].filter(Boolean).join(' · '),
      `<table class="b2-corp-table"><caption class="qa-sr">사업연도별 재무 금액(억 원)과 부채비율. 화살표는 전년 대비 증감입니다.</caption>
        <thead><tr><th scope="col">항목</th>${periods.map(p => `<th scope="col">${yearLabel(p.year)}</th>`).join('')}</tr></thead>
        <tbody>${body}</tbody></table>`);
  }

  function staff(emp) {
    const pay = Number.isFinite(emp?.salary) ? emp.salary / 10000 : null;
    return section('직원·평균 급여', yearLabel(emp?.year), emp ?
      `<dl class="b2-corp-staff"><div><dt>직원 수</dt><dd>${metric(emp.count, '명')}</dd></div>
        <div><dt>평균 근속</dt><dd>${metric(emp.tenure, '년')}</dd></div>
        <div><dt>1인 평균 급여</dt><dd>${metric(pay, '만 원')}</dd></div></dl>` : empty);
  }

  function holders(h) {
    const people = Array.isArray(h?.items) ? h.items.filter(Boolean).slice(0, 5) : [];
    const rows = people.map(p => `<li><strong>${esc(text(p.name))}</strong>
      <span>${esc([text(p.relation), text(p.kind)].filter(Boolean).join(' · '))}</span>
      <b>${metric(p.share, '%')}</b></li>`).join('');
    return section('최대주주', h ? yearLabel(h.year) + ' 기말 지분율' : '',
      rows ? `<ol class="b2-corp-owners">${rows}</ol>` : empty);
  }

  function disclosures(items) {
    const reports = Array.isArray(items) ? items.filter(r => /^\d{14}$/.test(text(r?.rcept_no)) && text(r.title) && isoDate(r.date)).slice(0, 10) : [];
    const rows = reports.map(r => `<li><a href="https://dart.fss.or.kr/dsaf001/main.do?rcpNo=${esc(text(r.rcept_no))}" ${linkAttrs}>
      <span>${esc(text(r.title))}</span><time>${esc(isoDate(r.date))}</time>${external}</a></li>`).join('');
    return section('최근 공시', '최근 1년 · ' + reports.length + '건',
      rows ? `<ul class="b2-corp-reports">${rows}</ul>` : empty, 'b2-corp-wide');
  }

  function renderCard(row, response, seed) {
    const data = response.data, c = data.company || {};
    const markets = new Map([['Y', '코스피'], ['K', '코스닥'], ['N', '코넥스'], ['E', '기타법인']]);
    const label = markets.get(c.corp_cls) || (listed(row) ? '상장' : '비상장');
    const stock = listed(c) ? c.stock_code : listed(row) ? row.stock_code : '';
    const date = Date.parse(response.fetched_at);
    const fetched = Number.isFinite(date) ? new Date(date).toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' }) + ' 조회' : '';
    const receipt = text(data.financials?.rcept_no);
    const original = /^\d{14}$/.test(receipt)
      ? 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=' + receipt
      : 'https://dart.fss.or.kr/dsae001/selectPopup.ax?selectKey=' + encodeURIComponent(row.corp_code);
    const notes = [seed.est ? '설립월을 개업월로 사용합니다. 실제 개업월과 업종을 확인해 주세요.' :
      '공시에서 확인한 조건만 채웁니다. 개업월과 업종을 확인해 주세요.'];
    if (data.employees?.count > 100000) notes.push('직원 수가 10만 명을 넘어 검색 조건에서 제외됩니다.');
    return `<header class="b2-corp-head">
      <div><div class="b2-corp-identity"><h3 id="b2-corp-name" tabindex="-1">${esc(seed.name)}</h3>
        <span class="work-badge work-badge--blue">${esc([label, stock].filter(Boolean).join(' · '))}</span></div>
        <p class="b2-hint">${esc([text(c.corp_name_eng), fetched].filter(Boolean).join(' · '))}</p>
      </div>
      <div class="b2-corp-links">
        <a href="${esc(original)}" ${linkAttrs}>DART에서 원문 보기${external}</a>
        <button class="b2-text-button" type="button" aria-expanded="true" aria-controls="b2-corp-body" data-corp="toggle">카드 접기</button>
      </div>
    </header>
    <div id="b2-corp-body">
    <div class="b2-corp-grid">${basic(c, seed)}${finance(data.financials)}${staff(data.employees)}${holders(data.holders)}${disclosures(data.disclosures)}</div>
    <div class="b2-corp-foot"><p class="b2-hint">${notes.join(' ')}</p>
      <div><button type="button" class="g-btn g-btn--pri" data-corp="find">이 회사로 지원사업 찾기</button>
      <button type="button" class="g-btn g-btn--ghost" data-corp="register">내 법인고객으로 등록</button></div>
    </div></div>`;
  }

  function options(rows) {
    return rows.map((row, i) =>
      `<li id="b2-corp-opt-${i}" role="option" aria-selected="false" data-index="${i}">
        <strong>${esc(row.corp_name)}</strong>
        <span class="work-badge${listed(row) ? ' work-badge--blue' : ''}">${listed(row) ?
          '상장 · ' + esc(row.stock_code) : '비상장 · ' + esc(row.corp_code)}</span></li>`).join('');
  }

  let reset = () => {};
  function init(core) {
    const $ = id => document.getElementById('b2-corp-' + id);
    const root = document.getElementById('b2-corp');
    if (!root || !root.hidden || !core.S.uid || core.S.invalidated) return;
    const input = $('q'), list = $('list'), card = $('card'), live = $('live');
    const clear = $('clear'), retry = $('retry');
    let revision = 0, tick, deadline, controller, searching = false;
    let rows = [], active = -1, selected = null, seed = null;

    function announce(message, sr = false) {
      live.classList.toggle('qa-sr', sr);
      live.textContent = message;
    }
    function stop() {
      ++revision;
      clearTimeout(tick); clearTimeout(deadline);
      controller?.abort(); controller = null;
      searching = false;
      retry.hidden = true;
    }
    const current = id => id === revision && !core.S.invalidated;
    async function rpc(name, params) {
      const query = core.S.sb.rpc(name, params);
      controller = new AbortController();
      const { data, error } = await (query.abortSignal ? query.abortSignal(controller.signal) : query);
      if (error) throw error;
      return data;
    }
    function closeList() {
      list.hidden = true; active = -1;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      list.replaceChildren();
      rows = [];
    }
    function dismiss() {
      if (!list.hidden || searching) {
        stop(); closeList(); announce('');
      }
    }
    function fail(id, message) {
      if (!current(id)) return;
      stop(); announce(message); retry.hidden = false;
    }
    function select(row) {
      stop(); closeList();
      selected = row; input.value = row.corp_name; clear.hidden = false;
      input.blur();
      const id = revision, end = Date.now() + 40000;
      const timeout = () => fail(id, '40초 안에 정보를 받지 못했습니다. 잠시 후 다시 시도해 주세요.');
      announce('회사 정보를 불러오는 중…');
      deadline = setTimeout(timeout, 40000);
      async function read(method) {
        if (!current(id)) return;
        if (Date.now() >= end) return timeout();
        try {
          const response = await rpc(method, { p_corp_code: row.corp_code });
          if (!current(id)) return;
          if (Date.now() >= end) return timeout();
          if (response?.status === 'queued' || response?.status === 'running') {
            tick = setTimeout(() => read('b2b_corp_poll'), 1500);
            return;
          }
          if (response?.status !== 'ready' || !response.data || typeof response.data !== 'object') {
            return fail(id, response?.error === 'quota' ? '오늘의 공시 조회 한도에 도달했습니다. 내일 다시 시도해 주세요.' :
              '회사 정보를 불러오지 못했습니다.');
          }
          seed = profile(row, response.data, core.today());
          card.innerHTML = renderCard(row, response, seed);
          card.hidden = false;
          stop(); announce(seed.name + ' 회사 정보를 불러왔습니다.', true);
          if (document.activeElement === document.body && !document.getElementById('b2-find-area').hidden) $('name').focus();
        } catch (err) {
          fail(id, err?.code === 'P0020' ? '1분에 20개 회사까지 열 수 있습니다. 잠시 후 다시 시도해 주세요.' :
            '회사 정보를 불러오지 못했습니다.');
        }
      }
      read('b2b_corp_get');
    }

    async function search(id, query) {
      if (!current(id)) return;
      announce('회사를 찾는 중…');
      deadline = setTimeout(() => fail(id, '회사 검색이 지연되고 있습니다.'), 12000);
      try {
        const result = await rpc('b2b_corp_search', { q: query });
        if (!current(id)) return;
        rows = candidates(result, query);
        stop();
        if (!rows.length) return announce('검색 결과가 없습니다. 다른 회사 이름으로 찾아보세요.');
        list.innerHTML = options(rows); list.hidden = false; list.scrollTop = 0;
        input.setAttribute('aria-expanded', 'true');
        announce(`회사 ${rows.length}개. 위아래 방향키로 이동하고 Enter로 선택하세요.`, true);
      } catch (_) {
        fail(id, '회사 이름을 검색하지 못했습니다.');
      }
    }
    function changed() {
      stop(); closeList();
      selected = seed = null;
      card.hidden = true; card.replaceChildren();
      clear.hidden = !input.value;
      const query = input.value.trim();
      announce('');
      if (!query) return;
      if ([...normalize(query)].length < 2) return announce('회사 이름을 두 글자 이상 입력해 주세요.');
      searching = true;
      const id = revision;
      tick = setTimeout(() => search(id, query), 300);
    }
    function move(index) {
      active = (index + rows.length) % rows.length;
      [...list.children].forEach((el, i) => el.setAttribute('aria-selected', String(i === active)));
      const el = list.children[active];
      input.setAttribute('aria-activedescendant', el.id);
      el.scrollIntoView({ block: 'nearest' });
    }
    reset = () => { input.value = ''; changed(); };
    clear.addEventListener('click', () => { reset(); input.focus(); });
    retry.addEventListener('click', () => {
      if (selected) select(selected);
      else { input.focus(); changed(); }
    });
    input.addEventListener('input', changed);
    input.addEventListener('keydown', e => {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Escape' || e.key === 'Tab') { dismiss(); return; }
      if (list.hidden) {
        if (['ArrowDown', 'Enter'].includes(e.key) && input.value && !searching) {
          e.preventDefault(); changed();
        }
        return;
      }
      if (!['Enter', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      if (e.key === 'Enter') return select(rows[Math.max(0, active)]);
      move(e.key === 'Home' ? 0 : e.key === 'End' ? rows.length - 1 :
        e.key === 'ArrowDown' ? active + 1 : active < 0 ? rows.length - 1 : active - 1);
    });
    list.addEventListener('mousedown', e => e.preventDefault());
    list.addEventListener('click', e => {
      const item = e.target.closest('[role="option"]');
      if (item && rows[item.dataset.index]) select(rows[item.dataset.index]);
    });
    function outside(e) {
      if (e.target !== input && !list.contains(e.target)) dismiss();
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    card.addEventListener('click', e => {
      const button = e.target.closest('button[data-corp]');
      if (!seed || !button || core.S.invalidated) return;
      if (button.dataset.corp === 'toggle') {
        const body = $('body');
        body.hidden = !body.hidden;
        button.setAttribute('aria-expanded', String(!body.hidden));
        button.textContent = body.hidden ? '카드 펼치기' : '카드 접기';
        return;
      }
      if (!useCard(button.dataset.corp, seed, core, window.B2BCustomers)) {
        announce('고객 등록 화면을 준비 중입니다. 잠시 후 다시 눌러 주세요.');
      }
    });
    root.hidden = false;
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = { normalize, candidates, profile, options, renderCard, useCard, init, reset: () => reset() };
  } else window.B2BCorpInfo = { init, reset: () => reset() };
})();
