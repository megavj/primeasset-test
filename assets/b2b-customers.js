/* 내 법인고객. 서류 해석은 Mac 처리기에서만, 판정은 기존 화면의 judge로만 수행한다. */
(function () {
  'use strict';
  const R = typeof window !== 'undefined' && window.B2BReview;
  const M = typeof window !== 'undefined' ? window.B2BConsult : require('./b2b-consult.js');
  let C, root, timer, viewVersion = 0;
  const state = {
    ready: false, loadError: false, hasReason: false, work: null, task: '', taskLimit: 10, marking: new Set(),
    detailRows: null, customers: [], links: [], docs: [], selected: null, rrn: '', rrnLoaded: true, masks: new Map(), notices: new Map(), candidates: {}, touched: new Set(), search: '', filter: '', loading: false, busy: false, pollBusy: false, detailTab: 'support', editing: false, registration: '', progressId: null, matchLimit: 10, draft: null };
  const statuses = ['등록', '상담 중', '보류', '종료'];
  const stages = ['검토', '서류 준비', '신청 완료', '결과 대기', '선정', '탈락', '포기'];
  const fields = [
    ['name', '상호', 'text'], ['business_no', '사업자번호', 'text'], ['corporate_no', '법인등록번호', 'text'],
    ['representative', '대표자', 'text'], ['rrn', '대표 주민번호', 'text'], ['opened_on', '개업일', 'date'],
    ['address', '사업장 주소', 'text'], ['head_office_address', '본점 주소', 'text'], ['region', '시도', 'region'], ['district', '시군구', 'text'],
    ['business_type', '업태', 'text'], ['business_item', '종목', 'text'], ['business_entity', '사업자 형태', 'entity'],
    ['industry', '지원사업 비교용 업종', 'industry'], ['products', '주요 제품·서비스', 'text'], ['employees', '근로자 수', 'number'],
    ['financial_year', '재무 기준연도', 'number'], ['revenue', '매출 (원)', 'money'], ['operating_profit', '영업이익 (원)', 'money'],
    ['net_profit', '당기순이익 (원)', 'money'], ['assets', '자산 (원)', 'money'], ['liabilities', '부채 (원)', 'money'], ['equity', '자본 (원)', 'money'],
    ['certifications', '인증 (쉼표로 구분)', 'text'], ['representative_age', '대표 나이 (만)', 'number'], ['female', '여성 대표', 'female']
  ];
  const columns = ['id', 'owner', ...fields.map(f => f[0]).filter(k => k !== 'rrn'), 'status', 'memo', 'next_contact_on', 'consent_on', 'confirmed_at', 'seen_notice_ids', 'created_at', 'updated_at'].join(',');
  const $ = id => document.getElementById(id);
  const esc = value => C.esc(value);
  const val = value => Array.isArray(value) ? value.join(', ') : value == null ? '' : String(value);
  const button = (label, data, extra = '', primary = false) => `<button type="button" class="g-btn ${primary ? 'g-btn--pri' : 'g-btn--ghost'}" ${data} ${extra}>${label}</button>`;
  const pending = () => state.docs.some(d => ['queued', 'working'].includes(d.status));
  const docColumns = 'id,customer_id,owner,kind,file_name,size,storage_path,status,extracted,rrn_found,created_at,updated_at';
  const readDocs = id => rows('b2b_customer_docs', docColumns, q => q.eq('customer_id', id).eq('owner', C.S.uid).order('created_at').order('id'));
  let docsVersion = 0;
  const progressSaving = new Set();
  const mask = rrn => rrn ? rrn.replace(/\D/g, '').slice(0, 6) + '-*******' : '';
  const formatRRN = rrn => rrn ? String(rrn).replace(/^(\d{6})(\d{7})$/, '$1-$2') : '';
  const safeSource = source => String(source || ''); // 2026-12-22 이사님 지시: 개인정보를 이유로 막거나 가리지 않는다
  // 2026-12-21 검수 17-①: 번호 칸은 붙임표·띄어쓰기를 빼고 숫자만 비교한다(저장값 1234567890 과 서류값 123-45-67890 은 같은 값).
  const numberKeys = ['business_no', 'corporate_no', 'rrn'];
  const moneyKeys = fields.filter(f => f[2] === 'money').map(f => f[0]);
  const comma = value => { const n = M.integer(val(value)); return n == null ? val(value) : n.toLocaleString('ko-KR'); };
  const shown = (k, value) => moneyKeys.includes(k) ? comma(value) : val(value);
  const compareValue = (k, value) => numberKeys.includes(k) ? val(value).replace(/\D/g, '') : moneyKeys.includes(k) ? val(value).replaceAll(',', '') : val(value);
  // 서류에서 읽은 값을 표기 하나씩만 남긴다. 번호 칸은 숫자가 같으면 같은 값으로 본다.
  function uniqueValues(k, candidates) {
    const seen = new Map();
    for (const c of candidates) { const key = compareValue(k, c.value); if (!seen.has(key)) seen.set(key, val(c.value)); }
    return [...seen.values()];
  }
  const differs = (k, unique, current) => unique.length > 1 || !!(unique.length && current && !unique.some(u => compareValue(k, u) === compareValue(k, current)));
  // 2026-12-21 검수 17-③: 예전에 읽어 둔 서류의 경고에는 영어 항목 이름이 남아 있다. 화면에서는 한글로 바꾸고 같은 안내는 한 줄로 모은다.
  const financeNames = { assets: '자산', liabilities: '부채', equity: '자본', revenue: '매출', operating_profit: '영업이익', net_profit: '순이익' };
  function noteText(notes) {
    const lead = '당기 열과 금액 단위를 확인해 주세요: ', items = [], rest = [];
    for (const raw of notes) {
      const text = safeSource(raw).replace(/\b(?:assets|liabilities|equity|revenue|operating_profit|net_profit)\b/g, w => financeNames[w]);
      if (text.startsWith(lead)) items.push(...text.slice(lead.length).split(/[·,]\s*/).map(x => x.trim()).filter(Boolean));
      else rest.push(text);
    }
    if (items.length) rest.unshift(lead + [...new Set(items)].join('·'));
    return [...new Set(rest)].join(' · ');
  }
  // 서류끼리(저장한 고객 정보 포함) 번호가 다르면 다른 회사 서류로 본다. 법인번호가 같으면 사업장만 다른 같은 회사다.
  function mixedCompany(docs, saved) {
    const digits = (v, size) => { const s = val(v).replace(/\D/g, ''); return s.length === size ? s : ''; };
    const list = docs.filter(d => d.status === 'done').map(d => { const f = d.extracted?.fields || {};
      return { name: d.file_name, label: val(f.name?.value), biz: digits(f.business_no?.value, 10), corp: digits(f.corporate_no?.value, 13) }; });
    if (saved?.confirmed_at) list.unshift({ name: '저장한 고객 정보', label: val(saved.name), biz: digits(saved.business_no, 10), corp: digits(saved.corporate_no, 13) });
    const other = (a, b) => a.corp && b.corp ? a.corp !== b.corp : !!(a.biz && b.biz && a.biz !== b.biz);
    const hit = list.filter(a => list.some(b => b !== a && other(a, b)));
    return hit.map(x => x.name + (x.label ? '(' + x.label + ')' : ''));
  }
  // 글자 인식 오타를 찾기 위한 비교. 띄어쓰기·문장 부호를 빼고 한두 글자만 다르면 true.
  function nearlySame(a, b) {
    const clean = s => [...val(s).replace(/[\s,.()·-]/g, '')], x = clean(a), y = clean(b);
    if (Math.min(x.length, y.length) < 8 || Math.abs(x.length - y.length) > 2) return false;
    let row = y.map((_, i) => i + 1); row.unshift(0);
    for (let i = 1; i <= x.length; i++) {
      const next = [i];
      for (let j = 1; j <= y.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
      row = next;
    }
    return row[y.length] > 0 && row[y.length] <= 2;
  }
  function docAlerts(docs, saved, form = {}) {
    const alerts = [], mixed = mixedCompany(docs, saved);
    if (mixed.length) alerts.push('다른 회사 서류가 섞인 것 같아요. 사업자번호나 법인등록번호가 서로 달라 자동으로 채우지 않았어요: ' + mixed.join(' · '));
    const pairs = [[form.address, form.head_office_address], ...docs.filter(d => d.status === 'done').map(d => [d.extracted?.fields?.address?.value, d.extracted?.fields?.head_office_address?.value])];
    const pair = pairs.find(([a, b]) => a && b && nearlySame(a, b));
    if (pair) alerts.push('사업장 주소와 본점 주소가 한두 글자만 달라요. 잘못 읽은 글자가 없는지 확인해 주세요: ' + pair.join(' / '));
    return alerts;
  }
  const fileTypes = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', heic: 'image/heic', heif: 'image/heic', webp: 'image/webp' };
  const extension = name => (String(name).match(/\.([a-z0-9]+)$/i) || [])[1]?.toLowerCase() || '';
  function fileProblem(file) {
    if (!Object.hasOwn(fileTypes, extension(file.name))) return 'PDF·JPG·PNG·HEIC·WEBP만 올릴 수 있어요.';
    if (!file.size) return '빈 파일이에요.';
    if (file.size > 20 * 1024 * 1024) return (Math.ceil(file.size / 1024 / 1024 * 10) / 10) + 'MB라서 20MB를 넘어요.';
    return '';
  }
  // 읽기는 보통 30초 안에 끝난다. 2분이 넘으면 늦어지고 있다고 알린다.
  const isSlow = (docs, now) => docs.some(d => ['queued', 'working'].includes(d.status) && now - Date.parse(d.created_at) > 120000);
  const publishCustomers = () => window.dispatchEvent(new CustomEvent('b2b:customers-updated'));
  const contactReason = c => state.hasReason && c.next_contact_on && typeof c.next_contact_reason === 'string'
    && !M.sensitive(c.next_contact_reason) ? c.next_contact_reason : '';
  function message(text, bad = false) { const el = $('bc-message'); if (el) { el.removeAttribute('tabindex'); el.textContent = text; el.classList.toggle('is-error', bad); } }
  function friendly(error) {
    const code = [error && error.code, error && error.message].filter(Boolean).join(' ');
    if (/23505|duplicate/.test(code)) return '같은 사업자번호로 등록한 고객이 있어요. 목록에서 먼저 확인해 주세요.';
    if (/quota|100|limit/i.test(code)) return '오늘은 서류를 100개까지 올릴 수 있어요. 내일 다시 올려 주세요.';
    if (/vault|key|secret|보관 키/i.test(code)) return '주민번호 저장 준비가 필요해요. 운영 담당자에게 알려 주세요.';
    return '처리하지 못했어요. 입력한 내용을 확인하고 다시 시도해 주세요.';
  }
  async function checked(query) { const result = await query; if (result.error) throw result.error; return result.data; }
  async function removeOwned(table, id) {
    const removed = await checked(C.S.sb.from(table).delete().eq('id', id).eq('owner', C.S.uid).select('id').single());
    if (removed?.id !== id) throw new Error('delete not confirmed');
  }
  async function rows(table, select, customize) {
    let all = [];
    for (let from = 0; ; from += 1000) {
      let q = C.S.sb.from(table).select(select); if (customize) q = customize(q);
      const part = await checked(q.range(from, from + 999)); all.push(...(part || []));
      if (!part || part.length < 1000) return all;
    }
  }
  function profile(c) {
    return { name: c.name || '', region: c.region || '', district: c.district || '', ind: c.industry || '', products: c.products || '', type: c.business_entity || '', est: c.opened_on || '',
      emp: c.employees, rev: c.revenue == null ? null : c.revenue / 100000000, assets: c.assets == null ? null : c.assets / 100000000, ceo: c.representative_age, female: c.female || 'unknown', certs: c.certifications || [], want: [] };
  }
  const cleanNumber = (value, size) => {
    const digits = typeof value === 'string' ? value.replace(/[-\s]/g, '') : '';
    return digits.length === size && /^\d+$/.test(digits) ? digits : '';
  };
  // 더 확실한 식별자가 서로 다르면 이름이 같아도 같은 고객으로 연결하지 않는다.
  function matchCustomers(seed, customers, uid) {
    const code = cleanNumber(seed.corp_code, 8);
    const biz = cleanNumber(seed.business_no, 10), corp = cleanNumber(seed.corporate_no, 13);
    const codes = [], numbers = [], names = [];
    for (const c of customers) {
      if (!uid || c.owner !== uid || !c.confirmed_at || !c.id) continue;
      const row = { id: c.id, name: c.name, representative: c.representative, region: c.region };
      const other = cleanNumber(c.corp_code, 8);
      if (code && other) {
        if (code === other) codes.push({ ...row, by: '공시 회사코드' });
        continue;
      }
      const b = cleanNumber(c.business_no, 10), n = cleanNumber(c.corporate_no, 13);
      if ((biz && b) || (corp && n)) {
        if ((biz && b === biz) || (corp && n === corp)) {
          const conflict = !!((biz && b && b !== biz) || (corp && n && n !== corp));
          numbers.push({ ...row, by: biz && b === biz ? '사업자번호' : '법인등록번호', conflict });
        }
        continue;
      }
      if (seed.name && c.name === seed.name) names.push({ ...row, by: '회사명' });
    }
    const rows = codes.length ? codes : numbers.length ? numbers : names;
    return { rows, direct: rows.length === 1 && rows !== names && !rows[0].conflict };
  }
  // 회사코드 열이 없는 버전에서도 기존 고객 조회와 연락 사유 호환 처리를 유지한다.
  async function readCustomers(read) {
    try {
      return { ...await M.loadCustomers(read, columns + ',corp_code'), hasCode: true };
    } catch (e) {
      if (!['42703', 'PGRST204'].includes(e?.code) || !String(e.message).includes('corp_code')) throw e;
      return { ...await M.loadCustomers(read, columns), hasCode: false };
    }
  }
  // 고객 저장 또는 공고 갱신 때만 다시 비교한다. 검색·읽음·대행 단계 변경은 기존 판정을 쓴다.
  const matchCache = new WeakMap();
  function matches(c) {
    if (!c.confirmed_at || !C.S.loaded) return [];
    const cached = matchCache.get(c);
    if (cached?.notices === C.S.notices) return cached.rows;
    const company = profile(c);
    const rows = C.S.notices.map(n => ({ n, j: C.judge(n, company) }))
      .filter(r => r.j.bucket === 'ok' || R.group(r.j) === 'near').sort(R.compare('review'));
    matchCache.set(c, { notices: C.S.notices, rows });
    return rows;
  }
  // 새 공고는 원문 확인이 남은 것까지 세므로 따로 판정한다. 최근 7일 등록분만 보아 고객이 많아도 가볍다.
  const newsCache = new WeakMap();
  function news(c) {
    if (!c.confirmed_at || !C.S.loaded) return [];
    const cached = newsCache.get(c), day = C.today();
    if (cached?.notices === C.S.notices && cached.day === day) return cached.rows;
    const company = profile(c), words = C.fitProfile(company, { item: c.business_item });
    const rows = R.newsRows(C.S.notices.filter(n => R.isNews(n, day)).map(n => { const j = C.judge(n, company); return { n, j, fit: C.fit(n, j, words) }; }), day);
    newsCache.set(c, { notices: C.S.notices, day, rows });
    return rows;
  }
  const notice = id => C.S.byId?.get(id) || state.notices.get(id);
  const countFor = (key, c) => state.work?.[key].filter(item => item.c.id === c.id).length;
  const taskText = {
    contact: ['오늘 연락', '오늘까지 연락할 고객', '곳'],
    fresh: ['새 공고', '최근 7일 안에 올라온 공고 중 고객 조건과 어긋나지 않는 공고', '건'],
    due: ['대행 마감', '오늘부터 7일 이내 마감하는 대행 공고', '건']
  };
  function updateWork() {
    state.work = state.ready && C.S.loaded && !state.loading && !state.loadError
      ? R.tasks(state.customers, state.links, news, notice, C.today()) : null;
    renderTasks(); renderList(); renderSummary(); syncReadActions();
  }
  function closeTasks() {
    if (!root || !state.task) return;
    state.task = '';
    renderTasks();
  }
  function renderTasks() {
    const bar = $('b2-tasks'), panel = $('b2-task-list');
    panel.hidden = true; panel.replaceChildren();
    if (state.loadError || C.S.noticeError) {
      bar.innerHTML = `<span>${[state.loadError && '고객', C.S.noticeError && '공고'].filter(Boolean).join('과 ')} 정보를 불러오지 못했어요.</span>
        <button type="button" class="work-button" data-start="retry">다시 시도</button>`;
      return;
    }
    if (!state.work) { bar.textContent = '오늘 할 일을 불러오는 중…'; return; }
    if (!state.customers.length) {
      state.task = '';
      bar.innerHTML = `<div class="b2-task-bar">
        <button type="button" data-start="find">직접 입력</button>
        <button type="button" data-start="new">고객 등록</button>
        <button type="button" data-start="catalog">전체 공고</button></div>`;
      return;
    }
    bar.innerHTML = `<div class="b2-task-bar">${Object.entries(taskText).map(([key, [label, title, unit]]) => {
      const count = state.work[key].length;
      return `<button type="button" data-task="${key}" aria-controls="b2-task-list" aria-expanded="${state.task === key}" title="${title}">
        <span>${label}${key === 'due' ? '<small> 7일 이내</small>' : key === 'fresh' ? '<small> 최근 7일</small>' : ''}</span>
        <b class="${key === 'due' && count ? 'is-soon' : ''}">${count.toLocaleString()}<small>${unit}</small></b></button>`;
    }).join('')}</div>`;
    if (!state.task) return;
    const items = state.work[state.task], heading = taskText[state.task][1];
    panel.hidden = false;
    panel.innerHTML = `<div class="b2-task-heading"><h2 tabindex="-1">${heading}</h2>
      <button type="button" class="bc-text-action" data-start="close">닫기</button></div>
      <ul>${items.slice(0, state.taskLimit).map(({ c, n, j, link }, i) => `<li>
        <button type="button" data-task-row="${i}">
          <span>${esc(c.name || '새 법인고객')}</span>
          ${n ? `<strong>${esc(n.data.title)}</strong><span class="b2-task-date">${link ? esc(link.stage) + ' · ' : j ? R.labels[R.group(j)] + ' · ' : ''}${esc(n.schedule.label)}</span>` :
            `<strong>${esc([c.status, contactReason(c)].filter(Boolean).join(' · '))}</strong><time datetime="${esc(c.next_contact_on)}">${esc(c.next_contact_on)}</time>`}
        </button>${state.task === 'fresh' ? readAction(c, n.id) : ''}
      </li>`).join('') || '<li class="b2-empty">해당하는 항목이 없습니다.</li>'}</ul>
      ${items.length > state.taskLimit ? button('더 보기', 'data-start="more"') : ''}`;
  }
  async function taskAction(e) {
    const b = e.target.closest('button');
    if (!b || state.busy) return;
    if (b.dataset.task) {
      const key = b.dataset.task;
      state.task = state.task === key ? '' : key; state.taskLimit = 10;
      renderTasks();
      $('b2-tasks').querySelector(`[data-task="${key}"]`).focus({ preventScroll: true });
      return;
    }
    if (b.dataset.seen) return markSeen(b);
    if (b.dataset.taskRow != null) {
      const item = state.work?.[state.task]?.[Number(b.dataset.taskRow)];
      if (!item) return;
      if (!canLeave()) return;
      await openCustomer(item.c.id, item);
      return;
    }
    switch (b.dataset.start) {
      case 'more': {
        const first = state.taskLimit; state.taskLimit += 10; renderTasks();
        $('b2-task-list').querySelectorAll('[data-task-row]')[first]?.focus(); break;
      }
      case 'close': {
        const key = state.task; closeTasks();
        $('b2-tasks').querySelector(`[data-task="${key}"]`)?.focus(); break;
      }
      case 'retry':
        if (C.S.noticeError) C.loadNotices();
        if (state.loadError) load();
        break;
      case 'find': $('b2-tab-find').click(); C.showConditions(true); $('f-region').focus(); break;
      case 'catalog': $('b2-tab-catalog').click(); $('c-q').focus(); break;
      case 'new': newCustomer(); break;
    }
  }

  const icon = path => `<svg class="work-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  const industries = new Map([
    ['제조업', 'M2.5 21V11l6-3.7V12l6-4v4l2-1.3.6-8h3l1.4 18.3H2.5ZM6 16v1.5m4-1.5v1.5m4-1.5v1.5m4-1.5v1.5'],
    ['정보통신(IT·SW)', 'M4 16V6q0-2 2-2h12q2 0 2 2v10M1.5 16h21l-1.5 3.5H3zM10 8l-2 2 2 2m4-4 2 2-2 2'],
    ['운수·물류', 'M2 17V5h12v12H8m6-9h4l4 5v4h-2m-6 0h2m0-5h5m-18 6a2.4 2.4 0 1 0 4.8 0A2.4 2.4 0 1 0 3 18Zm12.8 0a2.4 2.4 0 1 0 4.8 0 2.4 2.4 0 1 0-4.8 0Z'],
    ['음식·숙박업', 'M4 3v5q0 4 3.5 4T11 8V3M7.5 3v18M19.5 21V3q-5 3-5 11h5'],
    ['전문·과학·기술서비스', 'M8 3h8m-6 0v7L4 20h16L14 10V3M8 14h8M10 17h.3m3 1h.3'],
    ['도·소매업', 'M4 12v9h16v-9M2 9l2-6h16l2 6M2 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0M7 9l1-6m4 6V3m5 6-1-6M9 21v-6h6v6']
  ]);
  function shell() {
    root.innerHTML = `<p id="bc-message" class="bc-message" role="status" aria-live="polite"></p>
      <div id="bc-list-view" class="work-panel">
        <div id="bc-list-heading">
          <h2>내 법인고객</h2>
          <input class="pa-in work-search" id="bc-search" type="search" aria-label="고객 검색" placeholder="상호·대표자·사업자번호" value="${esc(state.search)}">
          <select class="pa-in" id="bc-filter" aria-label="상담 상태"><option value="">전체 상태</option>${statuses.map(s => `<option ${state.filter === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
          ${button(icon('M21 4v6h-6M3 20v-6h6M20.8 9.4a9 9 0 0 0-16.6-2M3.2 14.6a9 9 0 0 0 16.6 2') + '<span>새로고침</span>', 'data-action="reload" aria-label="새로고침"')}
          ${button(icon('M5 12h14M12 5v14') + '법인고객 등록', 'id="bc-new" data-action="new"', '', true)}
        </div>
        <div id="bc-list"></div>
      </div><div id="bc-detail" class="work-panel" hidden></div>`;
    $('bc-search').addEventListener('input', e => { state.search = e.target.value; renderList(); });
    $('bc-filter').addEventListener('change', e => { state.filter = e.target.value; renderList(); });
  }
  function renderList() {
    const list = $('bc-list'); if (!list) return;
    if (state.loadError) { list.innerHTML = '<p class="b2-empty">고객 정보를 불러오지 못했어요. 위에서 다시 시도해 주세요.</p>'; return; }
    const q = state.search.trim().toLocaleLowerCase();
    const customers = state.customers.filter(c => (!state.filter || state.filter === c.status) && (!q || [c.name, c.business_no, c.representative].join(' ').toLocaleLowerCase().includes(q)));
    if (!customers.length) {
      list.innerHTML = `<p class="b2-empty" role="status">${state.loading ? '고객을 불러오는 중…' : q || state.filter ? '찾는 고객이 없어요.' : '아직 등록한 고객이 없어요. 서류를 올리거나 직접 입력해 주세요.'}</p>`;
      return;
    }
    const body = customers.map(c => {
      const result = matches(c), fresh = countFor('fresh', c), urgent = countFor('due', c);
      const ok = result.filter(r => r.j.bucket === 'ok').length, near = result.length - ok;
      const id = esc(c.id), name = esc(c.name || '새 법인고객'), masked = state.masks.get(c.id);
      const badge = c.status === '상담 중' ? 'work-badge--green' : c.status === '등록' ? 'work-badge--blue' : '';
      const sector = industries.get(c.industry) || 'M3 21h18M5 21V4l10-2v19m0-13 5 1v12M9 7h2M9 11h2M9 15h2M9 21v-3h2v3';
      return `<tr>
        <th scope="row" class="bc-company" aria-label="${name}">
          <div class="bc-card-head"><button type="button" data-customer="${id}">
            <span class="bc-sector">${icon(sector)}</span>
            <span><span class="bc-name">${name}</span><span class="qa-sr"> 상세 보기 </span><small><span class="bc-location">${c.region ? esc(c.region) + ' · ' : ''}</span>${esc(c.industry || '업종 미입력')}</small></span>
          </button></div>
          ${masked ? `<small class="bc-mask">대표 주민번호 <span>${esc(masked)}</span></small>` : ''}
        </th>
        <td class="bc-region">${esc(c.region || '—')}</td>
        <td class="bc-state"><span class="work-badge ${badge}">${esc(c.status)}</span></td>
        <td class="bc-contact"><span class="bc-label" aria-hidden="true">다음 연락일</span>${c.next_contact_on ? `<time datetime="${esc(c.next_contact_on)}">${esc(c.next_contact_on).replace(/-/g, '.')}</time>` : '미정'}
          ${contactReason(c) ? `<span class="bc-reason">${esc(contactReason(c))}</span>` : ''}</td>
        <td class="bc-ok"><span class="bc-label" aria-hidden="true">신청 검토</span>${state.work && c.confirmed_at ? ok + '건' : '—'}</td>
        <td class="bc-near"><span class="bc-label" aria-hidden="true">한 가지 확인</span>${state.work && c.confirmed_at ? near + '건' : '—'}</td>
        <td class="bc-news">${fresh ? `<span>새 공고 ${fresh}</span>` : ''}${urgent ? `<span class="bc-urgent">대행 마감 ${urgent}</span>` : ''}${!fresh && !urgent ? '<span class="bc-none">—</span>' : ''}</td>
        <td class="bc-verify">${c.confirmed_at ? '<span class="bc-complete">저장 완료</span>' : `<span class="bc-label" aria-hidden="true">회사 정보</span><button type="button" data-customer="${id}" aria-label="${name} 정보 확인 후 저장">정보 확인 후 저장</button>`}</td>
      </tr>`;
    }).join('');
    list.innerHTML = `<table class="work-table" role="table" aria-label="내 법인고객 목록">
      <thead><tr><th scope="col">기업명</th><th scope="col">지역</th><th scope="col">상담 상태</th><th scope="col">다음 연락일</th>
        <th scope="col">신청 검토</th><th scope="col">한 가지 확인</th><th scope="col">공고 소식</th><th scope="col">회사 정보</th></tr></thead>
      <tbody>${body}</tbody></table>`;
  }
  async function load() {
    if (state.loading) return;
    state.loading = true; state.loadError = false; updateWork(); publishCustomers();
    try {
      const read = select => rows('b2b_customers', select, q => q.eq('owner', C.S.uid).order('created_at', { ascending: false }).order('id'));
      const [{ customers, supported, hasCode }, links] = await Promise.all([readCustomers(read),
        rows('b2b_customer_notices', '*', q => q.eq('owner', C.S.uid).order('id'))]);
      state.hasReason = supported; state.hasCode = hasCode;
      state.notices.clear();
      const missing = [...new Set(links.map(l => l.notice_id))].filter(id => !notice(id));
      for (let i = 0; i < missing.length; i += 100) {
        const ns = await checked(C.S.sb.from('b2b_notices').select('id,deadline,data,active').in('id', missing.slice(i, i + 100)));
        (ns || []).forEach(n => state.notices.set(n.id, C.prepareNotice(n)));
      }
      // 2026-12-19: '고객 추가'만 누르고 아무것도 입력하지 않은 빈 고객은 10분 뒤 목록을 열 때 정리한다.
      const stale = Date.now() - 10 * 60 * 1000;
      const blanks = customers.filter(c => isBlank(c, links) && Date.parse(c.created_at) < stale);
      blanks.forEach(c => discardBlank(c));
      state.customers = customers.filter(c => !blanks.includes(c)); state.links = links;
      state.ready = true; message('');
      loadMasks(state.customers);
    } catch (e) {
      state.loadError = true;
      message('고객을 불러오지 못했어요. 다시 시도해 주세요.', true);
    } finally { state.loading = false; updateWork(); publishCustomers(); }
  }
  const BLANK_NAME = '새 법인고객';
  function isBlank(c, links = state.links) {
    if (!c || (c.name || BLANK_NAME) !== BLANK_NAME || c.confirmed_at || c.memo || c.next_contact_on || c.consent_on) return false;
    if (c.status && c.status !== '등록') return false;
    if (links.some(l => l.customer_id === c.id)) return false;
    if (state.selected?.id === c.id && state.docs.length) return false;
    return fields.every(([k]) => k === 'rrn' || k === 'name' || c[k] == null || c[k] === '' || (Array.isArray(c[k]) && !c[k].length) || (k === 'female' && c[k] === 'unknown'));
  }
  async function discardBlank(c) {
    // 서류가 하나라도 있으면 지우지 않는다. 서버에서도 이름·확인일·메모가 비어 있을 때만 지운다.
    try {
      const { count, error } = await C.S.sb.from('b2b_customer_docs').select('id', { count: 'exact', head: true }).eq('customer_id', c.id);
      if (error || count) return;
      await C.S.sb.from('b2b_customers').delete().eq('id', c.id).eq('owner', C.S.uid).eq('name', BLANK_NAME)
        .is('confirmed_at', null).is('memo', null).is('next_contact_on', null).is('industry', null).is('rrn_enc', null);
    } catch (e) { /* 다음에 목록을 열 때 다시 정리한다 */ }
  }
  async function loadMasks(customers) {
    // 목록에서 전체 번호를 요청하지 않는다. 마스킹 전용 함수가 없으면 상세에서만 확인한다.
    state.masks.clear();
    if (!customers.length) return;
    try {
      for (let start = 0; start < customers.length; start += 100) {
        const ids = customers.slice(start, start + 100).map(c => c.id);
        const result = await checked(C.S.sb.rpc('b2b_list_rrn_masks', { customer_ids: ids }));
        if (state.customers !== customers) return;
        for (const row of result || []) {
          if (ids.includes(row.id) && /^\d{6}-\*{7}$/.test(row.masked)) state.masks.set(row.id, row.masked);
        }
      }
      renderList();
    } catch (_) { /* 전체 번호 조회로 대체하지 않음 */ }
  }
  function options(values, current, blank = '모름') { return `<option value="">${blank}</option>` + values.map(x => `<option value="${esc(x)}" ${x === current ? 'selected' : ''}>${esc(x === '예비' ? '사업자 없음(예비창업)' : x)}</option>`).join(''); }
  function control(key, label, type, value) {
    const attrs = `id="bc-f-${key}" name="${key}" class="pa-in" ${key === 'name' ? 'required' : ''}`;
    let input;
    if (['region', 'industry', 'entity'].includes(type)) input = `<select ${attrs}>${options(type === 'region' ? C.REGIONS : type === 'industry' ? Object.keys(C.INDS) : ['법인', '개인'], value)}</select>`;
    else if (type === 'female') input = `<select ${attrs}>${[['unknown', '모름'], ['yes', '예'], ['no', '아니오']].map(([v, t]) => `<option value="${v}" ${value === v ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
    else if (type === 'money') input = `<input ${attrs} type="text" autocomplete="off" maxlength="25" inputmode="${['revenue', 'assets', 'liabilities'].includes(key) ? 'numeric' : 'text'}" data-money value="${esc(comma(value))}"><small class="bc-approx" data-approx="${key}">${M.approx(M.integer(val(value)))}</small>`;
    else input = `<input ${attrs} type="${type}" value="${esc(val(value))}" ${type === 'number' ? `step="1" ${key === 'financial_year' ? 'min="1900" max="2200"' : key === 'representative_age' ? 'min="0" max="150"' : key === 'employees' ? 'min="0"' : ''}` : key === 'name' ? 'maxlength="200"' : key === 'opened_on' ? 'max="' + C.today() + '"' : 'maxlength="2000"' } ${key === 'rrn' ? 'inputmode="numeric" autocomplete="off" placeholder="000000-0000000"' : ''}>`;
    return `<div class="bc-field"><label class="b2-f" for="bc-f-${key}">${label}${input}</label><div class="bc-evidence" data-evidence="${key}"></div></div>`;
  }
  // 두 화면에서 같은 입력칸을 이동해 쓴다. 회사 정보 수정 중에도 약속만 따로 저장할 수 있다.
  function closeMeeting() {
    const host = $('bc-panel-meeting');
    if (!host?.firstElementChild) return;
    $('bc-company-appointment').append($('bc-appointment'));
    window.B2BMeeting.clear(host);
  }
  function showMeeting(refresh = false) {
    const host = $('bc-panel-meeting'), c = state.selected;
    if (!host || !c || state.detailTab !== 'meeting' || $('b2-pane-customers').hidden || C.S.invalidated) return;
    if (refresh) closeMeeting();
    if (host.firstElementChild) return;
    const ready = !!(C.S.loaded && !C.S.loading && c.confirmed_at);
    window.B2BMeeting.meeting(host, c, state.docs, state.detailRows || [], ready ? matches(c) : [], profile(c), ready);
    $('bc-appointment-slot').append($('bc-appointment'));
    host.querySelector('[data-action="appointment"]').disabled = state.busy;
  }
  const appointmentInput = () => [$('bc-f-next_contact_on').value, $('bc-f-next_contact_reason')?.value,
    $('bc-f-status').value, state.hasReason];
  async function saveAppointment() {
    const c = state.selected, info = $('bc-appointment-info');
    if (state.busy || !c || !info) return;
    const input = appointmentInput();
    let invalid = false;
    state.busy = true; setBusy(true); info.textContent = '저장 중…';
    try {
      const result = await M.saveAppointment(C.S.sb, C.S.uid, c.id, ...input);
      if (result.error) { info.textContent = result.error; invalid = true; return; }
      if (state.selected !== c) return;
      Object.assign(c, result.fields, { updated_at: result.updated_at });
      Object.keys(result.fields).forEach(k => state.touched.delete(k));
      if (!state.touched.size) $('bc-unsaved').textContent = '';
      updateWork(); renderCopy();
      const text = '약속을 저장했어요.' + (c.status === '종료' ? ' 종료한 고객은 오늘 연락에서 빠져요.' : '');
      if ($('bc-appointment-info')) $('bc-appointment-info').textContent = text;
      else message(text);
    } catch (_) {
      const text = '약속을 저장하지 못했어요. 고객 목록을 새로고침하고 다시 시도해 주세요.';
      if ($('bc-appointment-info')) $('bc-appointment-info').textContent = text;
      else message(text, true);
    } finally {
      state.busy = false; setBusy(false);
      if (invalid) ($('bc-f-next_contact_reason') || $('bc-f-next_contact_on')).focus();
    }
  }
  function setDetailView(tab, editing = state.editing) {
    state.detailTab = tab; state.editing = editing;
    root.querySelectorAll('[data-customer-panel]').forEach(el => { el.hidden = el.dataset.customerPanel !== tab; });
    root.querySelectorAll('[data-customer-tab]').forEach(el => { const active = el.dataset.customerTab === tab; el.setAttribute('aria-selected', String(active)); el.tabIndex = active ? 0 : -1; });
    $('bc-form').hidden = !editing;
    $('bc-copy').hidden = editing;
    $('bc-registration').hidden = state.registration !== 'choice';
    if (state.registration === 'choice') root.querySelectorAll('[data-customer-panel]').forEach(el => { el.hidden = true; });
    $('bc-edit-cancel').hidden = !state.selected.confirmed_at;
    if (tab === 'meeting') showMeeting();
    else closeMeeting();
  }
  function revealField(field) {
    if (!field) return;
    if ($('b2-fields').hidden && $('b2-fields').contains(field)) $('b2-fold').click();
    for (let parent = field.parentElement; parent; parent = parent.parentElement) if (parent.tagName === 'DETAILS') parent.open = true;
    const input = field.matches('fieldset') ? field.querySelector('input') : field;
    if (input) { input.focus(); input.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); }
  }
  function renderSummary() {
    if (!$('bc-summary') || !state.selected) return;
    const c = state.selected;
    const contact = c.next_contact_on ? `<time datetime="${esc(c.next_contact_on)}">${esc(c.next_contact_on)}</time>` : '미정';
    const stats = state.work ? `<span>새 공고 ${countFor('fresh', c)}건</span><span>대행 마감 7일 이내 ${countFor('due', c)}건</span>` : '';
    $('bc-summary').innerHTML = `<span>${esc(c.status || '등록')}</span><span>다음 연락 ${contact}</span>${stats}`;
  }
  function renderDetail() {
    const c = state.selected; if (!c) return;
    const drafts = progressDrafts();
    $('bc-list-view').hidden = true; $('bc-list-heading').hidden = true; $('bc-detail').hidden = false; $('bc-new').hidden = true;
    $('bc-detail').innerHTML = `<div class="bc-detail-heading"><button type="button" class="bc-back" data-action="back">← 고객 목록</button><div class="bc-detail-title"><h3>${esc(c.name || '새 법인고객')}</h3><span class="bc-status work-badge">${c.confirmed_at ? '저장된 고객' : '확인 전'}</span></div><p id="bc-summary" class="bc-summary"></p><p id="bc-biz" role="status" hidden></p></div>
      <div id="bc-registration" class="bc-registration-choice"><h3>고객을 어떻게 등록할까요?</h3><div>${button('<strong>서류 올리기</strong><span>추천 · 사업자등록증으로 시작</span>', 'data-action="register-docs"', '', true)}${button('<strong>직접 입력</strong><span>아는 항목부터 입력</span>', 'data-action="register-manual"')}</div></div>
      <div class="bc-detail-tabs work-tabs" role="tablist" aria-label="고객 상세" ${state.registration === 'choice' ? 'hidden' : ''}>${[['support', '지원사업'], ['progress', '대행 진행'], ['company', '회사 정보'], ['docs', '서류'], ['meeting', '미팅 준비']].map(([key,label]) => `<button type="button" id="bc-tab-${key}" role="tab" data-customer-tab="${key}" aria-controls="bc-panel-${key}" aria-selected="false">${label}</button>`).join('')}</div>
      <section id="bc-panel-support" class="bc-section bc-detail-panel" data-customer-panel="support" role="tabpanel" aria-labelledby="bc-tab-support"><div class="bc-heading bc-match-heading"><h3>지원사업 검토</h3><select id="bc-match-sort" class="pa-in" aria-label="고객 공고 정렬"><option value="fit">우리 회사와 맞는 순</option><option value="review">판정별 마감순</option><option value="deadline">전체 마감순</option></select><button type="button" class="bc-text-action" data-action="import" ${c.confirmed_at ? '' : 'disabled'}>이 고객으로 더 찾아보기</button></div><p id="bc-match-info" class="b2-hint"></p>${!c.confirmed_at ? button('회사 정보 확인하기', 'data-action="edit"', '', true) : ''}<ul id="bc-matches" class="b2-list"></ul><button type="button" id="bc-matches-more" class="g-btn g-btn--ghost b2-more" data-action="more-matches" hidden>더 보기</button></section>
      <section id="bc-panel-meeting" class="bm bc-section bc-detail-panel" data-customer-panel="meeting" role="tabpanel" aria-labelledby="bc-tab-meeting" hidden></section>
      <section id="bc-panel-progress" class="bc-section bc-detail-panel" data-customer-panel="progress" role="tabpanel" aria-labelledby="bc-tab-progress"><h3>대행 진행</h3><div id="bc-progress"></div></section>
      <section id="bc-panel-company" class="bc-section bc-detail-panel" data-customer-panel="company" role="tabpanel" aria-labelledby="bc-tab-company"><div id="bc-copy" class="bc-company-view"></div>
      <form id="bc-form" autocomplete="off" class="bc-company-editor"><div class="bc-heading"><h3>${state.draft ? '고객 등록' : c.confirmed_at ? '회사 정보 고치기' : '읽은 값 확인 · 직접 입력'}</h3>${button('취소', 'id="bc-edit-cancel" data-action="cancel-edit"')}</div><p class="b2-hint">${state.draft ? '확인한 값만 남겨 주세요. 비운 항목은 등록되지 않습니다.' : '아는 항목만 입력하세요. 금액은 같은 연도 기준으로 확인하세요.'}</p><div class="bc-alerts" data-doc-alerts role="status" hidden></div><div id="bc-review-needed" class="bc-review-needed"><h4 id="bc-review-title">먼저 확인할 항목</h4><div id="bc-priority-fields" class="bc-fields"></div></div><details id="bc-review-rest" class="bc-review-rest"><summary>나머지 회사 정보</summary><div id="bc-other-fields" class="bc-fields">${fields.map(([k, l, t]) => control(k, l, t, k === 'rrn' ? state.rrn : k === 'name' && !c.confirmed_at && c.name === '새 법인고객' ? '' : c[k])).join('')}</div></details>
      <details class="bc-management"><summary>고객 관리 · 연락일</summary>
        <div id="bc-company-appointment"><div id="bc-appointment" class="bc-fields">
          <label class="b2-f">상담 상태<select id="bc-f-status" autocomplete="off" class="pa-in">${statuses.map(s => `<option ${c.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
          <label class="b2-f">다음 연락일<input id="bc-f-next_contact_on" autocomplete="off" class="pa-in" type="date" value="${esc(c.next_contact_on || '')}"></label>
          ${state.hasReason ? `<label class="b2-f">연락 사유 (선택)<input type="text" autocomplete="off" class="pa-in" id="bc-f-next_contact_reason" maxlength="80" placeholder="예) 자금 공백 계산 결과 설명" value="${esc(contactReason(c))}"></label>`
            : '<p class="b2-hint">사유 저장을 준비 중이에요. 연락일과 상태는 저장할 수 있어요.</p>'}
        </div></div>
        <div class="bc-fields"><label class="b2-f">동의받은 날짜 (선택)<input id="bc-f-consent_on" class="pa-in" type="date" value="${esc(c.consent_on || '')}"></label><label class="b2-f bc-wide">메모<textarea id="bc-f-memo" class="pa-in" rows="3" maxlength="5000">${esc(c.memo || '')}</textarea></label></div></details><div class="bc-actions bc-save-actions"><button id="bc-save" class="g-btn g-btn--pri" type="submit">확인하고 저장</button><span id="bc-unsaved" class="b2-hint"></span></div></form>
      <div class="bc-delete-area"><button type="button" class="bc-text-action" data-action="delete-customer">고객 삭제</button></div></section>
      <section id="bc-panel-docs" class="bc-section bc-detail-panel" data-customer-panel="docs" role="tabpanel" aria-labelledby="bc-tab-docs"><div class="bc-heading"><h3>서류</h3>${button('읽은 값 확인하기', 'data-action="review"')}</div><p class="b2-hint">원본 내려받기 가능 · 한 개 20MB, 하루 100개까지</p><div id="bc-drop" class="bc-drop"><label class="g-btn g-btn--pri">서류 고르기<input id="bc-upload" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.heic,.heif,.webp,application/pdf,image/*"></label><label class="g-btn g-btn--ghost">사진 촬영<input id="bc-camera" type="file" accept="image/*" capture="environment"></label><span>서류를 여기로 끌어 놓아도 돼요.</span></div><div id="bc-upload-result" class="bc-alerts" role="status" hidden></div><div class="bc-alerts" data-doc-alerts role="status" hidden></div><div class="bc-doc-list"><ul id="bc-docs" class="bc-docs"></ul><p id="bc-doc-status" role="status"></p></div></section>`;
    $('bc-appointment').addEventListener('input', e => {
      state.touched.add(e.target.id.slice(5));
      if ($('bc-appointment-info')) $('bc-appointment-info').textContent = '아직 저장하지 않은 약속이에요.';
    });
    $('bc-form').addEventListener('input', e => { if (e.target.dataset.money != null) showApprox(e.target); });
    $('bc-form').addEventListener('focusin', e => { if (e.target.dataset.money != null) e.target.value = e.target.value.replaceAll(',', ''); });
    $('bc-form').addEventListener('focusout', e => { if (e.target.dataset.money != null) e.target.value = comma(e.target.value); if (['bc-f-address', 'bc-f-head_office_address'].includes(e.target.id)) renderAlerts(); });
    $('bc-form').addEventListener('submit', e => { e.preventDefault(); save(); });
    $('bc-form').addEventListener('invalid', e => { for (let parent = e.target.parentElement; parent; parent = parent.parentElement) if (parent.tagName === 'DETAILS') parent.open = true; }, true);
    $('bc-form').addEventListener('input', e => { if (e.target.id.startsWith('bc-f-')) { state.touched.add(e.target.id.slice(5)); $('bc-unsaved').textContent = '아직 저장하지 않은 변경이 있어요.'; } });
    $('bc-form').addEventListener('change', e => { if (e.target.id.startsWith('bc-f-')) { state.touched.add(e.target.id.slice(5)); } });
    root.querySelectorAll('[data-customer-tab]').forEach((tab, i, tabs) => tab.addEventListener('keydown', e => {
      const next = e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i + tabs.length - 1) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (next !== null) { e.preventDefault(); tabs[next].click(); tabs[next].focus(); }
    }));
    ['bc-upload', 'bc-camera'].forEach(id => $(id).addEventListener('change', e => { upload(e.target.files); e.target.value = ''; }));
    const drop = $('bc-drop'); drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('is-dragging'); }); drop.addEventListener('dragleave', () => drop.classList.remove('is-dragging')); drop.addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('is-dragging'); upload(e.dataTransfer.files); });
    $('bc-match-sort').addEventListener('change', () => { state.matchLimit = 10; state.pinned = ''; renderMatches(); });
    C.bindStars($('bc-matches'));
    C.bindCardQuestions($('bc-matches'), () => ({ company: profile(c), id: c.id }));
    renderDocs(); renderEvidence(); renderCopy(); renderMatches(); renderProgress(drafts); renderSummary(); setDetailView(state.detailTab); setBusy(state.busy);
    if (!state.rrnLoaded) $('bc-f-rrn').disabled = true;
    window.B2BBiz?.show($('bc-biz'), c);
  }
  function enterCustomer(id) {
    if (id && C.S.imported?.id === id) window.B2BCorpInfo?.reset();
    else if (!C.beginChange()) return false;
    if ($('b2-pane-customers').hidden) $('b2-tab-customers').click();
    return true;
  }
  async function openCustomer(id, item) {
    const c = state.customers.find(x => x.id === id);
    if (!c || !enterCustomer(id)) return;
    const version = ++viewVersion;
    clearDetail();
    message('고객을 불러오는 중…');
    try {
      const [docs, secret] = await Promise.all([readDocs(id), C.S.sb.rpc('b2b_get_rrn', { customer_id: id }).then(r => r, () => ({ error: true }))]);
      if (version !== viewVersion) return;
      state.selected = c; state.docs = docs; state.detailRows = null; state.matchLimit = 10; state.pinned = item?.j ? item.n.id : ''; state.detailTab = c.confirmed_at ? 'support' : docs.some(d => ['queued', 'working'].includes(d.status)) ? 'docs' : docs.length ? 'company' : 'support'; state.editing = !c.confirmed_at; state.registration = !c.confirmed_at && !docs.length ? 'choice' : ''; state.progressId = null; state.rrnLoaded = !secret.error; state.rrn = secret.error ? '' : formatRRN(secret.data);
      if (item?.link) { state.detailTab = 'progress'; state.progressId = item.link.id; state.registration = ''; }
      else if (item?.n) state.matchLimit = Math.max(10, matches(c).findIndex(r => r.n.id === item.n.id) + 1);
      renderDetail();
      if (!item) {
        const heading = $('bc-detail').querySelector('h3');
        heading.tabIndex = -1; heading.focus();
      } else {
        const target = item.link ? [...root.querySelectorAll('[data-progress-open]')].find(b => b.dataset.progressOpen === item.link.id) :
          item.n ? [...$('bc-matches').children].find(row => row.dataset.id === item.n.id) : null;
        const focus = target || $('bc-detail').querySelector('h3');
        if (!focus.matches('button')) focus.tabIndex = -1;
        focus.focus(); focus.scrollIntoView({ block: 'start' });
      }
      message(secret.error ? '주민번호를 읽지 못했어요. 서류는 이용할 수 있어요. 저장하려면 고객을 다시 열어 주세요.' : '', !!secret.error);
      await collectCandidates(version);
      if (version === viewVersion) startPolling();
    } catch (e) { if (version === viewVersion) message(friendly(e), true); }
  }
  function startPolling() { clearInterval(timer); if (state.selected) timer = setInterval(poll, 2500); }
  async function poll() {
    if (!state.selected || !pending() || state.pollBusy) return;
    if (state.busy) return;
    state.pollBusy = true; const version = viewVersion, revision = docsVersion, id = state.selected.id;
    try {
      const docs = await readDocs(id);
      if (version !== viewVersion || revision !== docsVersion || state.busy) return;
      const changed = JSON.stringify(state.docs.map(d => [d.id, d.status, d.updated_at])) !== JSON.stringify(docs.map(d => [d.id, d.status, d.updated_at]));
      if (changed) { state.docs = docs; renderDocs(); showMeeting(true); await collectCandidates(version); } else renderDocStatus();
    } catch (_) { if (version === viewVersion) message('서류 상태를 확인하지 못했어요. 연결되면 다시 확인할게요.', true); }
    finally { state.pollBusy = false; }
  }
  async function collectCandidates(version) {
    const revision = ++docsVersion;
    const found = {};
    const add = (k, candidate) => { if (!found[k]) found[k] = []; found[k].push(candidate); };
    for (const d of state.docs.filter(x => x.status === 'done')) {
      if (version !== viewVersion || revision !== docsVersion) return;
      // 이미 검토해 빈칸으로 저장한 정보는 후보로만 보여 주고 다음 저장 때 되살리지 않는다.
      const confirmed = Date.parse(state.selected.confirmed_at), processed = Date.parse(d.updated_at);
      const reviewed = Number.isFinite(confirmed) && processed <= confirmed;
      const extracted = (d.extracted || {}).fields || {};
      for (const [k] of fields) {
        if (k === 'rrn') continue;
        const f = extracted[k]; if (!f || f.value == null || f.value === '') continue;
        add(k, { reviewed, value: f.value, source: safeSource(f.source || f.source_line), confidence: f.confidence, doc: d.file_name });
      }
      if (d.rrn_found) {
        try { const rrn = await checked(C.S.sb.rpc('b2b_doc_get_rrn', { doc_id: d.id })); if (rrn) add('rrn', { reviewed, value: formatRRN(rrn), source: '서류에서 읽은 주민번호', confidence: 0.8, doc: d.file_name }); }
        catch (_) { if (version === viewVersion) message('서류의 주민번호를 읽지 못했어요. 다시 열거나 직접 입력해 주세요.', true); }
      }
    }
    if (version !== viewVersion || revision !== docsVersion) return; state.candidates = found; renderEvidence();
  }
  function renderEvidence() {
    if (!state.selected) return;
    const mixed = mixedCompany(state.docs, state.selected).length > 0;
    for (const [k] of fields) {
      const target = root.querySelector(`[data-evidence="${k}"]`), input = $('bc-f-' + k); if (!target || !input) continue;
      if (k === 'rrn' && !state.rrnLoaded) { target.textContent = '번호를 읽지 못했어요. 고객을 다시 열어 주세요.'; continue; }
      const candidates = state.candidates[k] || [], unique = uniqueValues(k, candidates);
      // 원본 삭제·교체·두 번째 서류 도착 시 자동으로 채웠던 값만 다시 계산한다.
      if (!state.touched.has(k)) {
        if (input.dataset.autofill) { input.value = ''; delete input.dataset.autofill; }
        // 2026-12-21 검수 2번: 대표 주민번호는 자동으로 채우지 않는다(법인등록번호가 잘못 들어가던 문제). 후보만 보여 주고 사람이 고른다.
        if (k !== 'rrn' && !mixed && unique.length === 1 && !input.value && candidates.some(c => !c.reviewed)) {
          input.value = shown(k, unique[0]); input.dataset.autofill = 'true';
        }
      }
      if (moneyKeys.includes(k)) showApprox(input);
      const conflict = differs(k, unique, input.value);
      const hint = k === 'rrn' ? '<p class="bc-low bc-pick-note">자동으로 넣지 않아요. 원본에서 대표자 주민번호가 맞는지 확인한 뒤 골라 주세요.</p>' : '';
      input.closest('.bc-field').classList.toggle('needs-review', !!(conflict || candidates.some(c => c.confidence == null || c.confidence < 0.85)));
      target.innerHTML = candidates.length ? `<details class="bc-compare"><summary><span class="bc-compare-label">서류에서 읽은 값 ${candidates.length}개</span>${conflict ? '<span class="bc-conflict">값 다름</span>' : candidates.some(c => c.confidence == null || c.confidence < 0.85) ? '<span class="bc-low">신뢰 낮음</span>' : ''}</summary><div class="bc-compare-body">${hint}${conflict ? '<p class="bc-conflict">값이 달라요. 맞는 값을 골라 주세요.</p>' : ''}${candidates.map((c, i) => `<div class="bc-source">${button(esc(shown(k, c.value)), `data-pick="${k}" data-index="${i}"`)}${c.confidence == null || c.confidence < 0.85 ? '<span class="bc-low">신뢰 낮음</span>' : ''}<span>${esc(c.doc)}</span><blockquote>${esc(c.source || '원문 위치를 찾지 못했어요.')}</blockquote></div>`).join('')}</div></details>` : '';
    }
    const notes = state.docs.filter(d => d.status === 'done').flatMap(d => (d.extracted || {}).warnings || []);
    if (notes.length) message('서류에 확인할 내용이 있어요: ' + noteText(notes));
    if (Object.values(state.candidates).some(items => items.some(c => !c.reviewed)) && $('bc-unsaved')) $('bc-unsaved').textContent = '읽은 값을 확인한 뒤 저장해 주세요.';
    if (state.draft) renderDraftReview(state.draft);
    renderAlerts();
    organizeReview();
  }
  function renderDraftReview(seed) {
    const { dart } = seed;
    const note = (key, text, optional = false) => {
      const target = root.querySelector(`[data-evidence="${key}"]`);
      target.innerHTML = `<div class="bc-draft-note"><span>${esc(text)}</span>${optional ? button('비우기', `data-omit="${key}"`) : ''}</div>`;
    };
    if (seed.est) {
      const source = dart?.est === seed.est ? '공시 설립월' : '입력한 개업월';
      note('opened_on', `${source} ${seed.est} · 실제 개업일 확인 필요`);
    }
    if (seed.emp != null) {
      const staff = dart?.emp;
      note('employees', staff == null ? '회사 조건에서 입력한 상시 근로자 수' :
        staff === seed.emp ? `공시 직원 ${staff}명 · 상시 근로자 수와 다르면 고쳐 주세요.` :
        `공시 직원 ${staff}명 · 입력한 상시 근로자 ${seed.emp}명`, true);
    }
    if (seed.type === '예비') note('business_entity', '예비창업을 선택했어요. 아직 사업자가 없으면 모름으로 두세요.');
    if (seed.certs.length || seed.absentCerts.length) {
      const missing = seed.absentCerts.length ? '미보유로 답한 항목은 제외됩니다 (' + seed.absentCerts.join(', ') + '). ' : '';
      note('certifications', missing + '실제 보유한 인증·실적만 남겨 주세요.', !!seed.certs.length);
    }
    if (dart) {
      for (const [key, field] of [['region','region'], ['industry','ind'], ['business_entity','type']]) {
        if (dart[field] && dart[field] !== seed[field]) note(key, '공시 기준 ' + dart[field] + ' · 검색에서 바꾼 값입니다.');
      }
    }
    if (seed.want.length) {
      const hint = document.createElement('p');
      hint.className = 'b2-hint';
      hint.textContent = '검색에만 쓰는 관심 분야 · ' + seed.want.join(', ');
      $('bc-review-title').after(hint);
    }
  }
  function organizeReview() {
    const priority = $('bc-priority-fields'), rest = $('bc-other-fields'); if (!priority || !rest) return;
    const needs = fields.filter(([k]) => $('bc-f-' + k).closest('.bc-field').classList.contains('needs-review'));
    const keys = new Set(needs.length ? needs.map(([k]) => k) : ['name', 'region', 'industry', 'opened_on']);
    if (state.draft) {
      // 공시 기본정보와 이번에 입력한 값은 접힌 영역 속에 숨기지 않는다.
      for (const [key] of fields) {
        const input = $('bc-f-' + key);
        if ((input.value && input.value !== 'unknown') || root.querySelector(`[data-evidence="${key}"]`).textContent) keys.add(key);
      }
    }
    if (!$('bc-f-name').value || $('bc-f-name').value === '새 법인고객') keys.add('name');
    fields.forEach(([k]) => { const field = $('bc-f-' + k).closest('.bc-field'); (keys.has(k) ? priority : rest).appendChild(field); });
    $('bc-review-title').textContent = state.draft ? (state.draft.dart ? '공시 기본정보와 회사 조건' : '입력한 회사 조건') : needs.length ? `확인이 필요한 항목 ${needs.length}개` : '기본 정보';
    $('bc-review-needed').classList.toggle('has-questions', needs.length > 0);
  }
  function showApprox(input) {
    const el = input && root.querySelector(`[data-approx="${input.name}"]`);
    if (el) el.textContent = M.approx(M.integer(input.value));
  }
  function renderAlerts() {
    if (!state.selected || !$('bc-form')) return;
    const list = docAlerts(state.docs, state.selected, { address: $('bc-f-address').value, head_office_address: $('bc-f-head_office_address').value });
    root.querySelectorAll('[data-doc-alerts]').forEach(el => { el.hidden = !list.length; el.innerHTML = list.map(x => `<p>${esc(x)}</p>`).join(''); });
  }
  function renderDocStatus() {
    if (!$('bc-doc-status')) return;
    const failed = state.docs.filter(d => d.status === 'failed').length;
    $('bc-doc-status').textContent = isSlow(state.docs, Date.now()) ? '평소보다 오래 걸리고 있어요. 다시 올리지 않아도 순서대로 처리해요. 급하면 직접 입력해 주세요.' :
      pending() ? '읽는 중… 화면을 떠나도 계속 처리해요.' :
      failed ? '서류 ' + failed + '개를 읽지 못했어요. 다시 올리거나 직접 입력해 주세요.' :
      state.docs.length ? '처리가 끝났어요. 읽은 값을 확인하고 저장해 주세요.' : '서류 없이 직접 입력해도 돼요.';
  }
  function renderDocs() {
    if (!$('bc-docs')) return;
    renderDocStatus();
    $('bc-docs').innerHTML = state.docs.map(d => `<li><div><strong>${esc(d.file_name)}</strong><span class="b2-hint">${esc(d.kind || '종류 확인 중')} · ${({'queued': '읽기 대기', 'working': '읽는 중', 'done': '읽기 완료', 'failed': '읽기 실패'})[d.status] || '확인 중'} · ${(d.size / 1024 / 1024).toFixed(1)}MB</span>${d.status === 'failed' ? '<p class="bc-low">읽지 못한 서류예요. 다른 파일로 다시 올리거나 직접 입력해 주세요.</p>' : ''}</div><div class="bc-actions">${button('내려받기', `data-download="${esc(d.id)}"`)}${button('삭제', `data-doc-delete="${esc(d.id)}"`)}</div></li>`).join('');
  }
  const digest = async blob => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await blob.arrayBuffer()))].join(',');
  // 크기가 같은 서류만 내려받아 내용까지 같을 때 중복으로 본다. 확인하지 못하면 그대로 올린다.
  async function duplicateOf(file, hashes) {
    let hash;
    for (const d of state.docs.filter(d => d.size === file.size)) {
      try {
        hash ||= await digest(file);
        if (!hashes.has(d.id)) hashes.set(d.id, await digest(await checked(C.S.sb.storage.from('b2b-docs').download(d.storage_path))));
        if (hashes.get(d.id) === hash) return d;
      } catch (_) { /* 비교 실패는 올리기를 막지 않는다. */ }
    }
    return null;
  }
  async function uploadOne(file, id, version) {
    const ext = extension(file.name), docId = crypto.randomUUID(), path = `${C.S.uid}/${id}/${docId}.${ext === 'heif' ? 'heic' : ext}`;
    await checked(C.S.sb.storage.from('b2b-docs').upload(path, file, { contentType: fileTypes[ext], upsert: false }));
    let data;
    try {
      data = await checked(C.S.sb.from('b2b_customer_docs').insert({ id: docId, customer_id: id, owner: C.S.uid, file_name: file.name, size: file.size, storage_path: path, kind: '기타' }).select(docColumns).single());
      if (data?.id !== docId) throw new Error('insert not confirmed');
    } catch (e) {
      // 응답이 끊겨도 서버에는 행이 생겼을 수 있다. 원본을 임의로 지우지 않는다.
      // 행 없는 파일은 DB의 고아 파일 정리 대상이다.
      const docs = await readDocs(id);
      data = docs.find(d => d.id === docId && d.storage_path === path);
      if (!data) throw e;
    }
    if (version === viewVersion && !state.docs.some(d => d.id === docId)) state.docs.push(data);
  }
  // 2026-12-25: 한 파일이 불량이어도 나머지는 계속 올리고, 파일마다 이유를 따로 알린다.
  async function upload(files) {
    if (!files || !files.length || !state.selected || state.busy) return;
    const id = state.selected.id, version = viewVersion, batch = Array.from(files), problems = [], hashes = new Map();
    let added = 0, failures = 0;
    state.busy = true; setBusy(true);
    try {
      for (const file of batch) {
        if (version !== viewVersion) return;
        if (failures >= 2) { problems.push([file.name, '연결 문제로 아직 올리지 않았어요. 다시 골라 주세요.']); continue; }
        const problem = R.containsRRN(file.name) ? '파일 이름에서 주민번호를 지워 주세요.' : fileProblem(file);
        if (problem) { problems.push([file.name, problem]); continue; }
        message(file.name + ' 올리는 중…');
        const same = await duplicateOf(file, hashes);
        if (version !== viewVersion) return;
        if (same) { problems.push([file.name, '이미 올린 서류와 내용이 같아 건너뛰었어요(' + same.file_name + ').']); continue; }
        try { await uploadOne(file, id, version); added++; failures = 0; }
        catch (e) { failures++; problems.push([file.name, friendly(e)]); }
      }
    } finally {
      try {
        if (version === viewVersion) {
          renderDocs();
          if (added) { await collectCandidates(version); startPolling(); }
        }
        if (version === viewVersion) {
          const box = $('bc-upload-result');
          if (box) { box.hidden = !problems.length; box.innerHTML = problems.map(([name, why]) => `<p><strong>${esc(name)}</strong> ${esc(why)}</p>`).join(''); }
          message(problems.length ? `${batch.length}개 중 ${added}개를 올렸어요. 올리지 않은 ${problems.length}개의 이유는 서류 목록 위에 적었어요.` : '서류를 올렸어요. 읽기가 끝나면 아래에 표시해요.', problems.length > 0);
        }
      } finally { state.busy = false; setBusy(false); }
    }
  }
  function setBusy(busy) { root.querySelectorAll('[data-action="appointment"],#bc-appointment input,#bc-appointment select,#bc-save,#bc-upload,#bc-camera,#bc-new,#bc-edit-cancel,[data-pick],[data-action="delete-customer"],[data-doc-delete],[data-action="back"],[data-action="reload"]').forEach(el => { el.disabled = busy; }); root.querySelectorAll('#bc-form input,#bc-form select,#bc-form textarea').forEach(el => { el.disabled = busy; }); if ($('bc-save')) $('bc-save').disabled = busy || !state.rrnLoaded; if ($('bc-f-rrn')) $('bc-f-rrn').disabled = busy || !state.rrnLoaded; }
  // 조회·조건·공고에서 같은 초안을 연다. 설립월이나 월 단위 답으로 실제 개업일을 만들지 않는다.
  function registrationFields(seed) {
    const dart = seed.dart;
    return {
      name: seed.name, business_no: dart?.business_no, corporate_no: dart?.corporate_no,
      representative: dart?.representative, address: dart?.address,
      industry: seed.ind, region: seed.region, products: seed.products,
      business_entity: ['법인', '개인'].includes(seed.type) ? seed.type : '', opened_on: '',
      employees: seed.emp, revenue: seed.rev == null ? null : Math.round(seed.rev * 100000000),
      representative_age: seed.ceo, female: seed.female, certifications: seed.certs, status: '등록'
    };
  }
  function registerProfile(seed) {
    if (!root || state.busy || state.loading || C.S.invalidated) return false;
    if (!canLeave()) return;
    ++viewVersion; clearDetail();
    state.draft = seed;
    state.selected = registrationFields(seed);
    state.registration = 'draft'; state.detailTab = 'company'; state.editing = true;
    state.rrnLoaded = true; state.progressId = null;
    renderDetail();
    root.querySelector('.bc-detail-tabs').hidden = true;
    root.querySelector('.bc-delete-area').hidden = true;
    $('bc-summary').hidden = true;
    $('bc-unsaved').textContent = '아직 등록되지 않았어요. 확인하고 저장하면 고객 목록에 추가됩니다.';
    $('b2-tab-customers').click();
    const heading = root.querySelector('.bc-detail-title h3');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true }); heading.scrollIntoView({ block: 'start' });
    return true;
  }
  async function insertBlank(code) {
    const fields = { owner: C.S.uid, name: '새 법인고객', status: '등록' };
    if (code && state.hasCode) fields.corp_code = code;
    const c = await checked(C.S.sb.from('b2b_customers').insert(fields).select(columns).single());
    if (!c?.id || c.owner !== C.S.uid) throw new Error('insert_response');
    state.customers.unshift(c);
    return c;
  }
  async function newCustomer() {
    if (state.busy || state.loading || !canLeave() || !enterCustomer()) return;
    ++viewVersion; state.busy = true; setBusy(true);
    try {
      const c = await insertBlank();
      updateWork(); await openCustomer(c.id);
    } catch (e) { message(friendly(e), true); } finally { state.busy = false; setBusy(false); }
  }
  function completedSave(response, id, uid, registering) {
    const c = Array.isArray(response) ? response[0] : response;
    if (!id || c?.id !== id || c.owner !== uid || !c.confirmed_at || !c.name) throw new Error('save_response');
    return { customer: c, tab: registering ? 'support' : 'company', text: c.name + (registering ? ' 등록 완료' : ' 저장 완료') };
  }
  async function save() {
    if (state.busy || !state.selected || !state.rrnLoaded || !$('bc-form').reportValidity()) return;
    const data = {}, rrn = $('bc-f-rrn').value.trim();
    if (rrn && !/^\d{6}-?\d{7}$/.test(rrn)) { message('주민번호는 숫자 13자리로 입력해 주세요.', true); revealField($('bc-f-rrn')); return; }
    for (const [k, , type] of fields) {
      if (k === 'rrn') continue; const v = $('bc-f-' + k).value.trim();
      data[k] = k === 'certifications' ? v.split(/[,，]/).map(x => x.trim()).filter(Boolean) : type === 'number' ? (v === '' ? null : Number(v)) : type === 'money' ? M.integer(v) : v || null;
      if (type === 'money' && v && (data[k] == null || (['assets', 'liabilities'].includes(k) && data[k] < 0))) {
        message(financeNames[k] + ' 금액을 원 단위 숫자로 입력해 주세요.', true); revealField($('bc-f-' + k)); return;
      }
    }
    if (!data.name) { message('상호를 입력해 주세요.', true); revealField($('bc-f-name')); return; }
    if (data.business_no) { data.business_no = data.business_no.replace(/\D/g, ''); if (data.business_no.length !== 10) { message('사업자번호는 숫자 10자리로 입력해 주세요.', true); revealField($('bc-f-business_no')); return; } }
    if (data.corporate_no) { data.corporate_no = data.corporate_no.replace(/\D/g, ''); if (data.corporate_no.length !== 13) { message('법인등록번호는 숫자 13자리로 입력해 주세요.', true); revealField($('bc-f-corporate_no')); return; } }
    const contact = M.appointment(...appointmentInput());
    if (contact.error) { message(contact.error, true); revealField($('bc-f-next_contact_reason') || $('bc-f-next_contact_on')); return; }
    Object.assign(data, contact.fields);
    ['memo', 'consent_on'].forEach(k => { data[k] = $('bc-f-' + k).value.trim() || null; });
    const misplaced = Object.keys(data).find(k => k !== 'corporate_no' && typeof data[k] !== 'number' && R.containsRRN(val(data[k])));
    if (misplaced) { message('주민번호는 대표 주민번호 칸에만 입력해 주세요.', true); revealField($('bc-f-' + misplaced)); return; }
    const registering = !state.selected.confirmed_at;
    data.confirmed_at = new Date().toISOString(); state.busy = true; setBusy(true); message('저장 중…');
    try {
      const dart = state.draft?.dart;
      const code = dart && data.name === dart.name && (data.business_no || '') === dart.business_no &&
        (data.corporate_no || '') === dart.corporate_no ? cleanNumber(dart.corp_code, 8) : '';
      if (state.draft && !state.selected.id) state.selected.id = (await insertBlank(code)).id;
      const id = state.selected.id;
      // 주민번호는 JSON이나 고객 열에 넣지 않고 소유자 전용 암호화 함수로만 전달한다.
      const response = await checked(C.S.sb.rpc('b2b_save_customer', { customer_id: id, fields: data, rrn: rrn || null }));
      if (C.S.invalidated) return;
      const { customer: c, tab, text } = completedSave(response, id, C.S.uid, registering);
      // 기존 스키마에서는 이번 화면에서 직접 등록한 고객에 한해 메모리로만 코드 대조.
      c.corp_code ||= code || state.selected.corp_code;
      // 같은 시점에 다른 화면에서 성공한 확인 기록을 늦은 저장 응답이 덮지 않는다.
      c.seen_notice_ids = [...new Set([...(state.selected.seen_notice_ids || []), ...(c.seen_notice_ids || [])])];
      state.customers = state.customers.map(x => x.id === id ? c : x); state.selected = c; state.rrn = formatRRN(rrn.replace(/-/g, '')); state.masks.set(id, mask(rrn)); state.touched.clear();
      for (const items of Object.values(state.candidates)) items.forEach(candidate => { candidate.reviewed = true; });
      if (state.draft && (C.S.dart || null) === state.draft.dart && C.company().name === state.draft.name) C.S.edited = false;
      state.editing = false; state.registration = ''; state.draft = null;
      state.detailTab = tab; state.detailRows = null;
      updateWork(); renderDetail(); publishCustomers();
      message(text);
      const done = $('bc-message');
      done.tabIndex = -1;
      done.focus({ preventScroll: true });
      done.scrollIntoView({ block: 'start' });
    } catch (e) {
      message(friendly(e), true);
      $('bc-unsaved').textContent = friendly(e);
    } finally { state.busy = false; setBusy(false); }
  }
  function copyValues(all = false, c = state.selected, rrn = state.rrn) {
    const year = c.financial_year ? c.financial_year + '년 · ' : '';
    const money = ['revenue', 'operating_profit', 'net_profit', 'assets', 'liabilities', 'equity'];
    const values = fields.filter(([k]) => !all || k !== 'rrn').map(([k, label]) => {
      const v = k === 'rrn' ? rrn : c[k];
      return [label, v == null || v === '' ? '' : k === 'female' ? ({yes:'예',no:'아니오',unknown:'모름'})[v] || '모름' : money.includes(k) ? year + Number(v).toLocaleString('ko-KR') + '원' : val(v)];
    }).concat([['상태', c.status || '등록'], ['다음 연락일', c.next_contact_on || ''], ['동의받은 날짜', c.consent_on || '']]);
    if (!all) values.push(['메모', c.memo || '']);
    return values;
  }
  function renderCopy() {
    const c = state.selected;
    $('bc-copy').innerHTML = `<div class="bc-heading"><h3>회사 정보</h3><div class="bc-actions">${button('전체 복사', 'data-action="copy-all"', c.confirmed_at ? '' : 'disabled')}${button('고치기', 'data-action="edit"', '', true)}</div></div>${c.confirmed_at ? `<p class="b2-hint">전체 복사에서 대표 주민번호와 메모는 제외됩니다.</p><dl class="bc-copy-grid">${copyValues().map(([label, value], i) => `<div><dt>${esc(label)}</dt><dd><span>${esc(value || '미입력')}</span>${button('복사', `data-copy="${i}" aria-label="${esc(label)} 복사"`, value ? '' : 'disabled')}</dd></div>`).join('')}</dl>` : '<p class="b2-hint">정보를 확인하고 저장하면 복사할 수 있어요.</p>'}`;
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); message('복사했어요.'); }
    catch (_) { message('복사하지 못했어요. 표시된 값을 직접 선택해 복사해 주세요.', true); }
  }
  function readAction(c, id) {
    if (!c?.confirmed_at || (c.seen_notice_ids || []).includes(id)) return '';
    return `<button type="button" class="b2-seen" aria-label="${esc(c.name)} · ${esc(notice(id)?.data?.title)} 확인했어요" data-owner-customer="${esc(c.id)}" data-seen="${esc(id)}"
      ${state.marking.has(c.id) ? 'disabled' : ''}>확인했어요</button>`;
  }
  function syncReadActions(container = $('b2-find-area')) {
    const id = $('b2-customer-select').value;
    const fresh = new Map();
    for (const item of state.work?.fresh || []) {
      if (!fresh.has(item.c.id)) fresh.set(item.c.id, new Map());
      fresh.get(item.c.id).set(item.n.id, item.c);
    }
    container.querySelectorAll('.b2-read-slot').forEach(slot => {
      const item = slot.closest('.b2-item'), key = item.dataset.id;
      const customer = item.querySelector('[data-saved-customer]')?.value || id;
      // 임시 답으로만 '신청 검토'가 된 공고에는 저장 고객의 확인 버튼을 만들지 않는다.
      slot.innerHTML = readAction(fresh.get(customer)?.get(key), key);
    });
  }
  function renderMatches() {
    if (!$('bc-matches') || !state.selected) return;
    const c = state.selected, linked = new Set(state.links.filter(l => l.customer_id === c.id).map(l => l.notice_id));
    const info = $('bc-match-info'), list = $('bc-matches'), more = $('bc-matches-more');
    if (!c.confirmed_at || !C.S.loaded) {
      info.textContent = !c.confirmed_at ? '회사 정보를 확인하고 저장하면 지원사업을 비교해요.' :
        C.S.noticeError ? '공고를 불러오지 못했어요. 위에서 다시 시도해 주세요.' : '공고를 불러오는 중이에요.';
      list.replaceChildren(); more.hidden = true;
      return;
    }
    // 전체 고객의 원문 확인 후보를 보관하지 않고 현재 상세에서만 추가로 계산한다.
    if (!state.detailRows) {
      // 판정은 그대로 두고, '우리 회사와 맞는 순' 정렬에 쓸 값(지역·종목 낱말 겹침)만 함께 계산한다.
      const company = profile(c), words = C.fitProfile(company, { item: c.business_item });
      state.detailRows = C.S.notices.map(n => { const j = C.judge(n, company); return { n, j, fit: C.fit(n, j, words) }; });
    }
    const sort = $('bc-match-sort').value;
    const { counts, list: result } = R.results(state.detailRows, '', 'all', sort);
    // '새 공고'에서 고른 공고는 원문 확인 묶음 뒤쪽에 있어도 바로 보이게 맨 위에 둔다.
    const pinned = result.findIndex(r => r.n.id === state.pinned);
    if (pinned > 0) result.unshift(...result.splice(pinned, 1));
    info.textContent = `신청 검토 ${counts.ok}건 · 한 가지 확인 ${counts.near}건 · 원문 확인 ${counts.source}건`;
    const fresh = new Set((state.work?.fresh || []).filter(x => x.c.id === c.id).map(x => x.n.id));
    list.innerHTML = result.slice(0, state.matchLimit).map((r, i) => {
      const id = r.n.id, key = R.group(r.j);
      const heading = R.heading(result[i - 1], r, sort);
      const seen = fresh.has(id) ? readAction(c, id) : '';
      const action = linked.has(id) ? `<button type="button" class="bc-text-action" data-progress-notice="${esc(id)}">대행 진행 보기</button>` :
        button('대행 연결', `data-link="${esc(id)}"`, '', true);
      return C.card(r, { customer: true, heading, seen, action });
    }).join('') || '<li class="b2-empty">검토할 공고가 없습니다.</li>';
    more.hidden = result.length <= state.matchLimit;
    more.textContent = `더 보기 (${Math.min(state.matchLimit, result.length)}/${result.length})`;
  }
  async function markSeen(b) {
    const id = b.dataset.seen, cid = b.dataset.ownerCustomer;
    const c = state.customers.find(x => x.id === cid);
    if (!c || state.marking.has(cid) || !state.work?.fresh.some(x => x.c.id === cid && x.n.id === id)) return;
    const buttons = () => [...document.querySelectorAll('[data-seen]')].filter(x => x.dataset.ownerCustomer === cid);
    state.marking.add(cid); buttons().forEach(x => { x.disabled = true; });
    try {
      const ids = await R.acknowledge(C.S.sb, C.S.uid, c.id, id);
      const current = state.customers.find(x => x.id === cid);
      if (!current) return;
      current.seen_notice_ids = [...new Set([...(current.seen_notice_ids || []), ...ids])];
      buttons().filter(x => ids.includes(x.dataset.seen)).forEach(x => x.replaceWith('확인 완료'));
      updateWork();
    } catch (_) {
      b.textContent = '저장 실패 · 다시 시도'; b.setAttribute('aria-label', b.textContent);
    } finally {
      state.marking.delete(cid); buttons().forEach(x => { x.disabled = false; });
    }
  }
  function renderProgress(drafts = new Map()) {
    if (!$('bc-progress')) return;
    const links = state.links.filter(l => l.customer_id === state.selected.id);
    if (!links.some(l => l.id === state.progressId)) state.progressId = links[0]?.id || null;
    $('bc-progress').innerHTML = links.map(l => {
      const n = notice(l.notice_id), urgent = R.inProgress(l, n), active = l.id === state.progressId;
      return `<article class="bc-progress-item"><button type="button" class="bc-progress-heading" data-progress-open="${esc(l.id)}" aria-expanded="${active}" aria-controls="bc-progress-${esc(l.id)}"><strong>${esc(n?.data?.title || '공고 정보를 확인할 수 없어요.')}</strong><span>${esc(l.stage)} · ${n ? C.deadlineLabel(n) : '원문 일정 확인'} ${urgent ? '<span class="work-badge is-urgent">마감 임박</span>' : ''}</span></button><form id="bc-progress-${esc(l.id)}" class="bc-progress-row" data-progress="${esc(l.id)}" ${active ? '' : 'hidden'}><label class="b2-f">진행 단계<select class="pa-in" name="stage">${stages.map(s => `<option ${s === l.stage ? 'selected' : ''}>${s}</option>`).join('')}</select></label><label class="b2-f">대행 메모<textarea class="pa-in" name="memo" maxlength="5000" rows="2">${esc(l.memo || '')}</textarea></label><div class="bc-actions"><button type="submit" class="g-btn g-btn--pri">진행 저장</button><button type="button" class="bc-text-action" data-unlink="${esc(l.id)}">연결 해제</button></div></form></article>`;
    }).join('') || '<p class="b2-hint">지원사업에서 ‘대행 연결’을 눌러 시작하세요.</p>';
    root.querySelectorAll('[data-progress]').forEach(form => {
      const id = form.dataset.progress, draft = drafts.get(id);
      if (draft) { form.elements.stage.value = draft.stage; form.elements.memo.value = draft.memo; }
      form.querySelector('[type="submit"]').disabled = progressSaving.has(id);
      form.addEventListener('submit', async e => {
        e.preventDefault();
        if (progressSaving.has(id)) return;
        progressSaving.add(id);
        form.querySelector('[type="submit"]').disabled = true;
        try {
          const data = { stage: form.elements.stage.value, memo: form.elements.memo.value };
          if (R.containsRRN(data.memo)) { message('대행 메모에서 주민번호를 지워 주세요.', true); form.elements.memo.focus(); return; }
          const saved = await checked(C.S.sb.from('b2b_customer_notices').update(data).eq('id', id).eq('owner', C.S.uid).select('*').single());
          if (saved?.id !== id || saved.owner !== C.S.uid) throw new Error('progress mismatch');
          state.links = state.links.map(l => l.id === saved.id ? saved : l);
          if (state.selected?.id === saved.customer_id) { refreshProgress(); message('진행 상황을 저장했어요.'); }
          updateWork();
        } catch (err) { message(friendly(err), true); } finally {
          progressSaving.delete(id);
          for (const current of root.querySelectorAll('[data-progress]')) {
            if (current.dataset.progress === id) current.querySelector('[type="submit"]').disabled = false;
          }
        }
      });
    });
  }
  function progressDrafts() {
    return new Map([...root.querySelectorAll('[data-progress]')].map(form => [form.dataset.progress, {
      stage: form.elements.stage.value, memo: form.elements.memo.value
    }]));
  }
  function refreshProgress() { renderProgress(progressDrafts()); }
  function canLeave() {
    if (!state.selected) return true;
    const changed = [...progressDrafts()].some(([id, draft]) => {
      const row = state.links.find(l => l.id === id);
      return row && (draft.stage !== row.stage || draft.memo !== (row.memo || ''));
    });
    return (!state.touched.size && !changed) || confirm('저장하지 않은 회사 정보나 대행 기록이 있어요. 변경을 버리고 이동할까요?');
  }
  function clearDetail() {
    // 아무것도 입력·저장하지 않고 빠져나온 새 고객은 바로 지운다.
    const leaving = state.selected && state.customers.find(x => x.id === state.selected.id);
    if (leaving && !state.touched.size && isBlank(leaving)) {
      state.customers = state.customers.filter(x => x !== leaving); discardBlank(leaving); updateWork(); publishCustomers();
    }
    clearInterval(timer); ++docsVersion;
    closeMeeting();
    state.selected = null; state.rrn = ''; state.docs = []; state.candidates = {};
    state.touched.clear(); state.draft = null; state.detailRows = null;
    $('bc-detail').replaceChildren(); $('bc-detail').hidden = true;
    $('bc-list-view').hidden = false; $('bc-list-heading').hidden = false; $('bc-new').hidden = false;
    message('');
  }
  const linkFor = (cid, id) => state.links.find(l => l.customer_id === cid && l.notice_id === id);
  const connecting = new Map();
  function customerStatus() {
    return state.loadError ? 'error' : !state.ready || state.loading ? 'loading' : 'ready';
  }
  // 고객 상세와 관심 공고가 같은 저장 경로와 중복 방지를 쓴다. 선택한 화면이 바뀌어도 저장 대상은 고정한다.
  async function linkNotice(cid, n) {
    const existing = linkFor(cid, n.id);
    if (existing) return existing;
    const key = JSON.stringify([cid, n.id]);
    if (connecting.has(key)) return connecting.get(key);
    if (customerStatus() !== 'ready' || !state.customers.some(c => c.id === cid && c.confirmed_at)
        || R.schedule(n, C.today()).kind === 'closed') {
      throw new Error('unavailable');
    }
    const job = R.saveLink(C.S.sb, C.S.uid, cid, n.id).then(row => {
      if (!state.customers.some(c => c.id === cid)) return;
      if (!notice(n.id)) state.notices.set(n.id, n);
      if (!linkFor(cid, n.id)) state.links.push(row);
      if (state.selected?.id === cid) { renderMatches(); refreshProgress(); }
      updateWork();
      return row;
    });
    connecting.set(key, job);
    try { return await job; } finally { connecting.delete(key); }
  }
  function openProgress(cid, id) {
    const link = linkFor(cid, id);
    if (!link || state.busy || !state.customers.some(c => c.id === cid && c.confirmed_at)) return;
    if (state.selected?.id === cid) {
      if ($('b2-pane-customers').hidden && !enterCustomer(cid)) return;
      state.progressId = link.id; refreshProgress(); setDetailView('progress');
      [...root.querySelectorAll('[data-progress-open]')].find(b => b.dataset.progressOpen === link.id)?.focus();
      return;
    }
    if (!canLeave()) return;
    return openCustomer(cid, { link });
  }
  function startRegistration(tab) {
    state.registration = ''; root.querySelector('.bc-detail-tabs').hidden = false;
    setDetailView(tab, true);
  }
  async function action(e) {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    try {
      if (b.dataset.seen) return markSeen(b);
      if (b.dataset.customer && !state.busy && !state.loading) return openCustomer(b.dataset.customer);
      if (b.dataset.omit && state.draft && !state.busy) {
        const input = $('bc-f-' + b.dataset.omit);
        input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true }));
        input.focus(); return;
      }
      if (b.dataset.customerTab) { setDetailView(b.dataset.customerTab); return; }
      if (b.dataset.action === 'appointment') return saveAppointment();
      if (b.dataset.progressNotice) return openProgress(state.selected.id, b.dataset.progressNotice);
      if (b.dataset.progressOpen) { state.progressId = b.dataset.progressOpen; root.querySelectorAll('[data-progress]').forEach(form => { form.hidden = form.dataset.progress !== state.progressId; }); root.querySelectorAll('[data-progress-open]').forEach(button => button.setAttribute('aria-expanded', String(button.dataset.progressOpen === state.progressId))); return; }
      if (b.dataset.pick) { const item = state.candidates[b.dataset.pick][Number(b.dataset.index)]; $('bc-f-' + b.dataset.pick).value = shown(b.dataset.pick, item.value); showApprox($('bc-f-' + b.dataset.pick)); renderAlerts(); state.touched.add(b.dataset.pick); const field = $('bc-f-' + b.dataset.pick).closest('.bc-field'); field.classList.add('is-reviewed'); const label = field.querySelector('.bc-compare-label'); if (label) label.textContent = '값 선택 완료 · 저장 전'; $('bc-unsaved').textContent = '고른 값을 저장해 주세요.'; return; }
      if (b.dataset.copy != null) return copy(copyValues()[Number(b.dataset.copy)][1]);
      if (b.dataset.download) {
        const d = state.docs.find(d => d.id === b.dataset.download); b.disabled = true;
        const blob = await checked(C.S.sb.storage.from('b2b-docs').download(d.storage_path)); const url = URL.createObjectURL(blob), a = document.createElement('a');
        a.href = url; a.download = d.file_name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); b.disabled = false; return;
      }
      if (b.dataset.docDelete) {
        if (state.busy || !confirm('이 서류 원본을 삭제할까요? 이미 저장한 회사 정보는 유지됩니다.')) return;
        ++docsVersion; state.busy = true; setBusy(true);
        try {
          await removeOwned('b2b_customer_docs', b.dataset.docDelete);
          state.docs = state.docs.filter(d => d.id !== b.dataset.docDelete);
          await collectCandidates(viewVersion); renderDocs();
          message('서류를 삭제했어요. 원본 파일 삭제도 자동으로 진행해요.');
        } finally { state.busy = false; setBusy(false); }
        return;
      }
      if (b.dataset.link) {
        b.disabled = true;
        const cid = state.selected.id;
        await linkNotice(cid, notice(b.dataset.link));
        if (state.selected?.id === cid) message('대행 공고로 연결했어요.');
        return;
      }
      if (b.dataset.unlink) {
        if (progressSaving.has(b.dataset.unlink) || !confirm('이 공고의 대행 단계와 메모도 함께 지울까요?')) return;
        b.disabled = true;
        await removeOwned('b2b_customer_notices', b.dataset.unlink);
        state.links = state.links.filter(l => l.id !== b.dataset.unlink);
        renderMatches(); refreshProgress(); updateWork(); publishCustomers(); return;
      }
      switch (b.dataset.action) {
        case 'new': return newCustomer();
        case 'more-matches': { const shown = state.matchLimit; state.matchLimit += 10; renderMatches(); const next = $('bc-matches').children[shown]; if (next) { next.tabIndex = -1; next.focus({ preventScroll: true }); } return; }
        case 'register-docs': return startRegistration('docs');
        case 'register-manual': startRegistration('company'); $('bc-f-name').focus(); return;
        case 'edit': case 'review': startRegistration('company'); organizeReview(); return;
        case 'cancel-edit': state.editing = false; state.touched.clear(); renderDetail(); return;
        case 'reload': return load();
        case 'back': if (!canLeave()) return; ++viewVersion; clearDetail(); renderList(); $('bc-search').focus(); break;
        case 'import': if (state.selected.confirmed_at) C.importCompany(profile(state.selected), state.selected.id); break;
        case 'copy-all': return copy(copyValues(true).map(([label, value]) => label + ': ' + (value || '미입력')).join('\n'));
        case 'delete-customer': {
          if (!confirm('고객정보와 원본 서류, 연결한 공고 기록을 모두 삭제할까요?')) return;
          const id = state.selected.id;
          state.busy = true; setBusy(true);
          try {
            await removeOwned('b2b_customers', id);
            ++viewVersion; clearDetail();
            state.customers = state.customers.filter(c => c.id !== id);
            state.links = state.links.filter(l => l.customer_id !== id);
            state.masks.delete(id); updateWork(); publishCustomers();
            message('고객을 삭제했어요. 원본 파일 삭제도 자동으로 진행해요.');
          } finally { state.busy = false; setBusy(false); }
          break;
        }
      }
    } catch (err) { b.disabled = false; message(friendly(err), true); }
  }
  if (typeof module === 'object' && module.exports) {
    module.exports = { registrationFields, completedSave, copyValues, matchCustomers, readCustomers, uniqueValues, differs, noteText, mixedCompany, nearlySame, docAlerts, fileProblem, isSlow };
    return;
  }
  window.B2BCustomers = {
    init(core) {
      if (root) return;
      C = core; root = $('b2b-customers'); if (!root) return;
      shell(); root.addEventListener('click', action);
      $('b2-today').addEventListener('click', taskAction);
      $('b2-find-area').addEventListener('click', e => {
        const b = e.target.closest('[data-seen]');
        if (b) markSeen(b);
      });
      load();
    },
    open() {
      if (!root) return;
      if (state.selected) { startPolling(); poll(); renderMatches(); renderSummary(); showMeeting(); }
      else if (!state.ready && !state.loadError) load();
      else renderList();
    },
    closeTasks, closeMeeting, syncReadActions, customerStatus, linkNotice, openProgress,
    matchCompany(seed) {
      if (C.S.invalidated || customerStatus() !== 'ready') return null;
      return matchCustomers(seed, state.customers, C.S.uid);
    },
    isLinked(cid, id) { return !!linkFor(cid, id); },
    refreshNotices() {
      if (!root) return;
      state.detailRows = null;
      const day = C.today();
      state.notices.forEach(n => C.prepareNotice(n, day));
      updateWork();
      if (state.selected) { renderMatches(); refreshProgress(); showMeeting(true); }
    },
    getSaved() { return state.customers.filter(c => c.confirmed_at).map(c => ({ id: c.id, name: c.name || '법인고객', confirmedAt: c.confirmed_at, profile: profile(c) })); },
    importSaved(id) { const c = state.customers.find(c => c.id === id && c.confirmed_at); return !!c && C.importCompany(profile(c), c.id); },
    // 상담 자료 > 재무 간이 점검의 '저장된 고객 불러오기'가 쓰는 읽기 전용 값.
    // 저장한 숫자와 서류에서 읽은 숫자만 돌려준다(이름·메모·식별번호는 넘기지 않는다). 아무것도 저장하지 않는다.
    async financeOf(id) {
      const c = state.customers.find(x => x.id === id && x.confirmed_at);
      if (!c) return null;
      let docs = [];
      try { docs = state.selected?.id === id ? state.docs : await readDocs(id); } catch (_) { /* 서류를 못 읽으면 저장한 값만 쓴다 */ }
      return M.finances(c, docs);
    },
    openSaved(id) {
      if (!root || state.busy || state.loading || !state.customers.some(c => c.id === id && c.confirmed_at)) return;
      if (state.selected?.id === id) {
        if (!enterCustomer(id)) return;
        root.querySelector('.bc-detail-title h3')?.scrollIntoView({ block: 'start' });
        return;
      }
      if (!canLeave()) return;
      return openCustomer(id);
    },
    registerProfile,
    profile
  };
})();
