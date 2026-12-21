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
    const corp = text(c.jurir_no).replace(/[-\s]/g, '');
    return {
      source: 'dart', type: '법인', name: (text(c.corp_name) || text(row.corp_name)).slice(0, 200),
      corp_code: codeOK(row.corp_code) ? text(row.corp_code) : '', corporate_no: /^\d{13}$/.test(corp) ? corp : '',
      ind: industry(c.induty_code), region: region(c.adres),
      est: est && est <= today ? est.slice(0, 7) : '',
      emp: Number.isInteger(count) && count >= 0 && count <= 100000 ? count : null,
      business_no: /^\d{10}$/.test(biz) ? biz : '', address: text(c.adres), representative: text(c.ceo_nm)
    };
  }
  function useCard(action, seed, core) {
    if (action === 'find') {
      const { source, type, name, ind, region, est, emp } = seed;
      core.importCompany({ source, type, name: name.slice(0, 40), ind, region, est, emp });
      return true;
    }
    if (action === 'register') return core.registerCompany() !== false;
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
    const notes = [seed.est ? '설립월로 임시 비교 · 실제 개업월 확인 필요' : '개업월과 업종을 확인해 주세요.'];
    if (data.employees?.count > 100000) notes.push('직원 수가 10만 명을 넘어 검색 조건에서 제외됩니다.');
    return `<header class="b2-corp-head">
      <div class="b2-corp-main"><div class="b2-corp-identity"><h3 id="b2-corp-name" tabindex="-1">${esc(seed.name)}</h3>
        <span class="work-badge work-badge--blue">${esc([label, stock].filter(Boolean).join(' · '))}</span></div>
        <div class="b2-corp-actions">
          <button type="button" class="g-btn g-btn--pri" data-corp="find">지원사업 찾기</button>
          <button type="button" class="g-btn g-btn--ghost" data-corp="register">고객 등록</button>
        </div>
        <p class="b2-hint">${notes.join(' ')}</p>
      </div>
      <div class="b2-corp-meta">
        <p class="b2-hint">${esc([text(c.corp_name_eng), fetched].filter(Boolean).join(' · '))}</p>
        <div class="b2-corp-links">
          <a href="${esc(original)}" ${linkAttrs}>DART에서 원문 보기${external}</a>
          <button id="b2-corp-toggle" class="b2-text-button" type="button" aria-expanded="true" aria-controls="b2-corp-body" data-corp="toggle">카드 접기</button>
        </div>
      </div>
    </header>
    <div id="b2-corp-match" role="status" hidden></div>
    <div id="b2-corp-body" class="b2-corp-grid">${basic(c, seed)}${finance(data.financials)}${staff(data.employees)}${holders(data.holders)}${disclosures(data.disclosures)}</div>`;
  }
  function matchPanel(match) {
    if (!match?.rows.length) return '';
    const describe = r => esc([r.name, r.representative && '대표 ' + r.representative, r.region].filter(Boolean).join(' · '));
    const row = match.rows[0];
    if (match.direct) return `<div class="b2-match-row"><div><strong>${esc(row.by)} 일치</strong>
      <p>${describe(row)}</p></div><button type="button" class="work-button" data-corp="open" data-match="${esc(row.id)}">내 고객 열기</button></div>`;
    return `<details><summary>내 고객 후보 ${match.rows.length}곳 · ${row.by === '회사명' ? '같은 이름' : '번호 확인 필요'}</summary>
      <p>같은 회사인지 고객 목록에서 확인해 주세요.</p>
      <ul>${match.rows.map(r => `<li>${describe(r)}${r.conflict ? ' · 다른 번호 불일치' : ''}</li>`).join('')}</ul></details>`;
  }

  function options(rows, recent = false) {
    return rows.map((row, i) =>
      `<li id="b2-corp-opt-${i}" role="option" aria-selected="false" data-index="${i}">
        <strong>${esc(row.corp_name)}</strong>
        <span class="work-badge${listed(row) ? ' work-badge--blue' : ''}">${recent ? '공시 ' + esc(row.corp_code) : listed(row) ?
          '상장 · ' + esc(row.stock_code) : '비상장 · ' + esc(row.corp_code)}</span></li>`).join('');
  }

  const recentKey = 'pa-b2b-recent-v1';
  function forgetRecent() {
    try { sessionStorage.removeItem(recentKey); } catch (_) { /* 저장 차단 */ }
  }
  function recentCompanies(uid) {
    try {
      const saved = JSON.parse(sessionStorage.getItem(recentKey) || 'null');
      if (!saved) return [];
      if (saved.uid !== uid || !Array.isArray(saved.rows)) { forgetRecent(); return []; }
      return saved.rows.filter(r => codeOK(r?.corp_code) && text(r.corp_name)).slice(0, 3)
        .map(r => ({ corp_name: text(r.corp_name).slice(0, 200), corp_code: text(r.corp_code) }));
    } catch (_) { forgetRecent(); return []; }
  }
  function remember(uid, code, name) {
    const rows = recentCompanies(uid).filter(r => r.corp_code !== code);
    rows.unshift({ corp_name: name, corp_code: code });
    try { sessionStorage.setItem(recentKey, JSON.stringify({ uid, rows: rows.slice(0, 3) })); }
    catch (_) { /* 저장을 허용하지 않은 창에서도 카드 조회는 가능하다. */ }
  }

  let reset = () => {}, cancelPending = () => {}, collapse = () => {};
  function init(core) {
    const $ = id => document.getElementById('b2-corp-' + id);
    const root = document.getElementById('b2-corp');
    if (!root || !root.hidden || !core.S.uid || core.S.invalidated) return;
    const input = $('q'), list = $('list'), card = $('card'), live = $('live');
    const clear = $('clear'), retry = $('retry'), elapsed = $('elapsed'), manual = $('manual');
    const recent = $('recent'), forget = $('forget'), uid = core.S.uid;
    // 다른 페이지에서 로그아웃 후 같은 회원이 다시 로그인한 경우도 구분한다.
    const scope = core.S.signedInAt ? uid + ':' + core.S.signedInAt : uid;
    // 새 창에 복제된 세션 저장소와 다른 회원의 목록은 표시 전에 비운다.
    if (window.opener && window.performance?.getEntriesByType('navigation')[0]?.type !== 'reload') forgetRecent();
    recentCompanies(scope);
    let revision = 0, tick, deadline, clock, controller, searching = false;
    let rows = [], active = -1, selected = null, seed = null;

    function announce(message, sr = false) {
      live.classList.toggle('qa-sr', sr);
      live.textContent = message;
    }
    function showMatch() {
      if (!seed || core.S.invalidated) return;
      const panel = $('match');
      const api = window.B2BCustomers;
      panel.innerHTML = api?.customerStatus() === 'error' ? '내 고객과 대조하지 못했어요. 위에서 다시 시도해 주세요.' :
        api?.customerStatus() === 'loading' ? '내 고객과 대조 중…' : matchPanel(api?.matchCompany(seed));
      panel.hidden = !panel.innerHTML;
    }
    window.addEventListener?.('b2b:customers-updated', showMatch);
    function stop() {
      ++revision;
      clearTimeout(tick); clearTimeout(deadline); clearTimeout(clock);
      elapsed.hidden = manual.hidden = true; elapsed.textContent = '';
      controller?.abort(); controller = null;
      searching = false;
      retry.hidden = true;
    }
    const current = id => id === revision && !core.S.invalidated && uid === core.S.uid;
    async function rpc(name, params) {
      const query = core.S.sb.rpc(name, params);
      controller = new AbortController();
      const { data, error } = await (query.abortSignal ? query.abortSignal(controller.signal) : query);
      if (error) throw error;
      return data;
    }
    function closeList() {
      recent.hidden = list.hidden = true; active = -1;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      list.replaceChildren();
      rows = [];
    }
    function showList(items, fromRecent = false) {
      rows = items;
      recent.hidden = !fromRecent;
      list.setAttribute('aria-label', fromRecent ? '최근 본 회사' : '회사 검색 결과');
      list.innerHTML = options(rows, fromRecent); list.hidden = false; list.scrollTop = 0;
      input.setAttribute('aria-expanded', 'true');
      announce(`${fromRecent ? '최근 본 ' : ''}회사 ${rows.length}개. 위아래 방향키로 이동하고 Enter로 선택하세요.`, true);
    }
    function showRecent() {
      if (!current(revision) || !list.hidden || searching || (selected && !seed) || !retry.hidden) return;
      const items = recentCompanies(scope);
      if (items.length) showList(items, true);
    }
    function dismiss() {
      if (!list.hidden || searching) {
        stop(); closeList(); announce('');
      }
    }
    function fail(id, message) {
      if (!current(id)) return;
      stop(); announce(message); retry.hidden = false;
      manual.hidden = !selected;
    }
    function select(row) {
      if (!row || core.S.invalidated) return;
      if (seed && seed.corp_code === row.corp_code) {
        dismiss(); input.value = row.corp_name; clear.hidden = false; input.blur();
        fold(false); $('name').focus(); return;
      }
      if (core.beginChange?.(true) === false) {
        dismiss(); input.value = seed?.name || ''; clear.hidden = !input.value;
        return;
      }
      stop(); closeList();
      seed = null; card.hidden = true; card.replaceChildren();
      selected = row; input.value = row.corp_name; clear.hidden = false;
      input.blur();
      const id = revision, start = Date.now(), end = start + 40000;
      const timeout = () => fail(id, '40초 안에 정보를 받지 못했습니다. 잠시 후 다시 시도해 주세요.');
      announce(row.corp_name + ' 공시를 불러오는 중입니다. 처음엔 약 10초 걸릴 수 있어요.');
      function updateTime() {
        if (!current(id)) return;
        const seconds = Math.floor((Date.now() - start) / 1000);
        elapsed.hidden = false;
        elapsed.textContent = seconds + '초 경과';
        manual.hidden = seconds < 10;
        clock = setTimeout(updateTime, 1000);
      }
      updateTime();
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
          core.prepareCard?.(seed);
          card.hidden = false;
          showMatch();
          remember(scope, seed.corp_code, seed.name);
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
        if (!rows.length) return announce('검색 결과가 없습니다. 이 검색은 DART에 공시하는 회사만 나와요. 작은 비상장 법인은 ‘내 법인 고객’에서 사업자등록증을 올리거나 직접 입력해 주세요.');
        showList(rows);
      } catch (_) {
        fail(id, '회사 이름을 검색하지 못했습니다.');
      }
    }
    function changed() {
      stop(); closeList();
      selected = null;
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
    reset = () => {
      if (core.S.invalidated) forgetRecent();
      input.value = ''; changed();
      seed = null; card.hidden = true; card.replaceChildren();
    };
    cancelPending = () => { if (selected && !seed) reset(); };
    manual.addEventListener('click', () => {
      if (manual.hidden || !selected || core.S.invalidated) return;
      const name = selected.corp_name;
      reset(); core.enterConditions(name);
    });
    clear.addEventListener('click', () => {
      if (seed && core.beginChange?.(true) === false) return;
      reset(); input.focus(); dismiss();
    });
    forget.addEventListener('click', () => { forgetRecent(); dismiss(); input.focus(); });
    retry.addEventListener('click', () => {
      if (selected) select(selected);
      else { input.focus(); changed(); }
    });
    input.addEventListener('input', changed);
    input.addEventListener('click', showRecent);
    input.addEventListener('focus', showRecent);
    input.addEventListener('keydown', e => {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Escape' || (e.key === 'Tab' && (recent.hidden || e.shiftKey))) { dismiss(); return; }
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
      if (e.target !== input && e.target !== forget && !(e.target === clear && !recent.hidden) && !list.contains(e.target)) dismiss();
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    function fold(closed) {
      if (!seed) return;
      $('body').hidden = closed;
      $('toggle').setAttribute('aria-expanded', String(!closed));
      $('toggle').textContent = closed ? '카드 펼치기' : '카드 접기';
    }
    collapse = () => fold(true);
    card.addEventListener('click', e => {
      const button = e.target.closest('button[data-corp]');
      if (!seed || !button || core.S.invalidated) return;
      if (button.dataset.corp === 'toggle') return fold(!$('body').hidden);
      if (button.dataset.corp === 'open') {
        const api = window.B2BCustomers, match = api?.matchCompany(seed);
        if (match?.direct && button.dataset.match === match.rows[0].id) api.openSaved(match.rows[0].id);
        else showMatch();
        return;
      }
      if (!useCard(button.dataset.corp, seed, core)) {
        announce('고객 등록 화면을 준비 중입니다. 잠시 후 다시 눌러 주세요.');
      }
    });
    root.hidden = false;
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = { normalize, candidates, profile, options, renderCard, matchPanel, useCard, init, reset: () => reset() };
  } else window.B2BCorpInfo = { init, reset: () => reset(), cancelPending: () => cancelPending(), collapse: () => collapse(), forgetRecent };
})();
