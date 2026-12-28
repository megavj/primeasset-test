/* 법인영업 지원(/members/b2b/) — 승인 회원 전용 (2026-12-17 4차 개선)
   - 공고·조건표: Supabase b2b_notices(RLS: 승인 회원만 읽기). Mac 수집기가 기업마당에서 하루 2번 갱신.
   - 회사 조건: 직접 입력한 검색만 계정별로 기기에 저장. 저장 고객의 조건은 메모리에서 판정한다.
   - 관심 공고: b2b_saved(본인 것만). 자료실: b2b_guides. */
(function () {
  'use strict';
  const R = window.B2BReview, catalog = window.B2BCatalog;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const REGIONS = ['서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];
  /* 업종 → 공고 조건의 업종 키워드와 맞춰볼 말들 */
  const INDS = {
    '제조업': ['제조', '공장', '생산', '소재', '부품', '장비', '뿌리'],
    '건설업': ['건설', '건축', '시공', '토목', '인테리어'],
    '도·소매업': ['도소매', '도매', '소매', '유통', '판매', '쇼핑', '상점'],
    '음식·숙박업': ['음식', '외식', '식당', '숙박', '관광', '카페', '요식'],
    '정보통신(IT·SW)': ['정보통신', 'IT', 'SW', '소프트웨어', 'ICT', '디지털', '플랫폼', 'AI', '인공지능', '데이터', '클라우드'],
    '전문·과학·기술서비스': ['전문', '과학', '기술서비스', '연구', '엔지니어링', '디자인', '컨설팅'],
    '운수·물류': ['운수', '운송', '물류', '창고', '택배', '화물'],
    '보건·의료': ['보건', '의료', '병원', '의원', '바이오', '헬스케어', '제약'],
    '교육서비스': ['교육', '학원', '에듀'],
    '농림·어업·식품': ['농업', '농림', '어업', '수산', '축산', '식품', '농식품', '스마트팜'],
    '문화·콘텐츠·관광': ['문화', '콘텐츠', '관광', '공연', '영상', '게임', '출판', '방송', '예술'],
    '환경·에너지': ['환경', '에너지', '탄소', '친환경', '재생', '수소', '전기차'],
    '기타 서비스': ['서비스']
  };
  const CERTS = ['벤처기업', '이노비즈', '메인비즈', '기업부설연구소', '여성기업', '장애인기업', '사회적기업', '수출실적'];
  const CERT_HELP = { '벤처기업': '기술·성장 가능성을 인정받은 기업', '이노비즈': '기술혁신 중소기업 인증', '메인비즈': '경영혁신 중소기업 인증', '기업부설연구소': '인정받은 사내 연구소', '여성기업': '여성기업 확인서를 받은 기업', '장애인기업': '장애인기업 확인서를 받은 기업', '사회적기업': '사회적기업 인증을 받은 기업', '수출실적': '해외에 판매한 실적' };
  const easyLabel = (x) => ({ '정보통신(IT·SW)': '정보통신·소프트웨어', '전문·과학·기술서비스': '전문·과학·기술 서비스', 'R&D': '연구개발', '마케팅·홍보': '판매·홍보', '교육·컨설팅': '교육·경영 상담' })[x] || x;
  // 제품 60개 → 상위 분야. 역방향·형제 제품 확장은 하지 않는다.
  const PRODUCT_FAMILIES = [
    [['김치', '소스', '장류', '된장', '고추장', '간장', '두부', '반찬', '과자', '빵', '떡', '면류', '음료', '제과'], ['식품', '가공식품']],
    [['한식당', '중식당', '일식당', '양식당', '분식점', '식당'], ['음식점', '외식업']],
    [['앱개발', '모바일앱개발', '웹개발', '웹사이트개발', '쇼핑몰솔루션', '업무솔루션', '소프트웨어', 'SaaS'], ['소프트웨어', 'SW']],
    [['웹툰', '애니메이션', '영상제작', '영화제작', '방송제작', '게임개발', '음원제작'], ['콘텐츠', '문화콘텐츠']],
    [['자동차부품', '차량용센서', '자동차브레이크', '자동차전장부품', '전기차부품'], ['자동차부품', '모빌리티']],
    [['주조', '금형', '용접', '열처리', '소성가공', '표면처리'], ['뿌리산업']],
    [['반도체', '반도체설계', '반도체장비'], ['반도체']],
    [['디스플레이'], ['디스플레이']],
    [['의료기기'], ['의료기기', '바이오헬스']],
    [['의약품', '제약'], ['의약품', '제약', '바이오헬스']],
    [['화장품'], ['화장품', '뷰티']],
    [['산업용로봇', '서비스로봇'], ['로봇']],
    [['이차전지'], ['이차전지']],
    [['태양광', '풍력', '수소연료전지'], ['에너지']]
  ];
  const WANTS = ['자금(보조금)', '융자·보증', 'R&D', '인력·고용', '수출·판로', '마케팅·홍보', '교육·컨설팅', '시설·공간', '인증·특허'];
  const LEGACY_LS = 'pa-b2b-company-v1';
  let LS = LEGACY_LS;
  const S = { sb: null, uid: null, notices: [], saved: new Map(), guides: [], res: null, bucket: 'all', visible: [], shown: 0, PAGE: 10,
    loaded: false, noticeError: false, savedReady: false, saving: new Set(), memoDrafts: new Map(), comparisons: new Map(),
    catalog: [], catalogShown: 0, savedRows: [], savedShown: 0, savedVersion: 0 };
  const koreaDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' });
  const today = () => koreaDate.format(new Date());
  const printDate = () => new Date().toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul' });
  const rules = new WeakMap();
  function prepareNotice(n, day = today()) {
    n.schedule = R.schedule(n, day);
    n.search = searchText(n);
    rules.delete(n);
    return n;
  }
  const typesOf = (n) => (n.data && n.data.cond && n.data.cond.support_types) || [];
  const searchText = (n) => [n.data.title, n.data.agency, n.data.executor, n.data.summary, n.data.tags, (n.data.cond || {}).summary].flat().filter(Boolean).join(' ').toLocaleLowerCase();
  function safeURL(value) {
    if (typeof value !== 'string' || !/^https?:\/\//i.test(value) || /[\u0000-\u0020]/.test(value)) return '';
    try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol) && !u.username && !u.password ? u.href : ''; } catch (e) { return ''; }
  }
  function noticeURL(value) {
    const href = safeURL(value);
    if (!href) return '';
    const url = new URL(href);
    // 기업마당 상세 페이지의 공개 식별자 외에는 쿼리나 화면 위치를 전달하지 않는다.
    if (/^(www\.)?bizinfo\.go\.kr$/.test(url.hostname)) {
      const id = url.searchParams.get('pblancId');
      url.search = /^PBLN_\d+$/.test(id) ? '?pblancId=' + id : '';
      url.hash = '';
    }
    return url.href;
  }
  function link(url, title) { const href = safeURL(url); return href ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>` : ''; }
  const starIcon = '<svg class="work-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.3 7 1-5 4.9 1.2 7-6.2-3.3-6.2 3.3 1.2-7-5-4.9 7-1Z"/></svg>';
  function syncStars() {
    document.querySelectorAll('[data-star]').forEach((b) => {
      const on = S.saved.has(b.dataset.star);
      b.innerHTML = b.hasAttribute('data-star-label') ? (on ? '관심 해제' : '관심 저장') : starIcon; b.disabled = !S.savedReady || S.saving.has(b.dataset.star);
      b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', '관심 공고 ' + (on ? '해제' : '저장'));
    });
    $('b2-saved-n').textContent = S.saved.size ? String(S.saved.size) : '';
  }

  function gate(html) {
    $('b2-app').hidden = true;
    const p = $('b2-gate'); p.hidden = false; $('b2-gate-msg').innerHTML = html;
    if (window.PA_SIGNUP && !p.querySelector('.pa-signup-guide') && /가입|로그인/.test(html)) { try { p.append(window.PA_SIGNUP.guide()); } catch (e) { /* 안내 없이 */ } }
  }

  function clearMeeting() {
    window.B2BCorpInfo?.reset();
    window.B2BCustomers?.closeMeeting();
    window.paB2BTools?.showGap(false);
    $('b2-report').replaceChildren();
  }

  /* ---------- 시작 ---------- */
  async function boot() {
    try { S.sb = await window.paClient(); } catch (e) { return gate('화면을 불러오지 못했습니다. 잠시 후 다시 열어 주세요.'); }
    let session;
    try {
      const r = await S.sb.auth.getSession();
      if (r.error) throw r.error;
      session = r.data?.session;
    } catch (_) { return gate('로그인 상태를 확인하지 못했어요. <a href="">다시 불러오기</a>'); }
    if (!session) {
      window.B2BCorpInfo?.forgetRecent();
      return gate('설계사 로그인 후 쓸 수 있어요. <a href="/members/#login">로그인하기</a>');
    }
    S.uid = session.user.id;
    S.signedInAt = session.user.last_sign_in_at;
    S.sb.auth.onAuthStateChange((_ev, s) => {
      if (!s || s.user.id !== S.uid) {
        S.invalidated = true; $('b2-app').hidden = true; window.B2BCorpInfo?.forgetRecent(); clearMeeting();
        location.reload();
      }
    });
    window.addEventListener('pagehide', clearMeeting);
    window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
    let prof = null;
    try {
      const [p] = await Promise.all([window.PA_SIGNUP.readProfile(S.sb, session), window.PA_SIGNUP.loadBranches(S.sb)]);
      if (p.error) throw p.error;
      prof = await window.PA_SIGNUP.resolveProfile(S.sb, p.data && p.data[0], session);
    } catch (e) { return gate('회원 정보를 확인하지 못했어요. 잠시 후 다시 시도해 주세요.'); }
    if (S.invalidated) return;
    if (!window.PA_SIGNUP.complete(prof)) return gate('가입 정보를 먼저 입력해 주세요. <a href="/members/#signup">가입 정보 입력</a>');
    if (!prof || prof.status !== 'active') return gate(prof && prof.status === 'pending' ? '가입 승인 대기 중이에요. 관리자가 승인하면 쓸 수 있어요.' : '가입 승인된 설계사만 쓸 수 있어요.');
    $('b2-load-error').hidden = true;
    $('b2-gate').hidden = true; $('b2-app').hidden = false;
    window.paToolReady = window.paToolReady || {}; window.paToolReady.b2b = true;
    scopeDeviceStorage(); buildForm(); bindTabs(); loadCompany();
    if (window.B2BCustomers) window.B2BCustomers.init(window.B2BCore);
    window.B2BCorpInfo?.init(window.B2BCore);
    loadNotices(); loadSaved();
    document.addEventListener('visibilitychange', checkDay);
    window.addEventListener('focus', checkDay);
    setInterval(checkDay, 60000);
  }

  /* ---------- 입력 화면 ---------- */
  const narrowFind = window.matchMedia('(max-width: 940px)');
  function showConditions(expanded) {
    const fold = $('b2-fold'), fields = $('b2-fields');
    const canFold = narrowFind.matches && !$('b2-result').hidden;
    fields.hidden = canFold && !expanded;
    if (!canFold && document.activeElement === fold) $('b2-customer-select').focus();
    fold.hidden = !canFold;
    fold.setAttribute('aria-expanded', String(!fields.hidden));
  }
  function buildForm() {
    $('b2-fold').addEventListener('click', () => showConditions($('b2-fields').hidden));
    const resizeFields = () => showConditions($('b2-fields').contains(document.activeElement));
    if (narrowFind.addEventListener) narrowFind.addEventListener('change', resizeFields);
    else narrowFind.addListener(resizeFields);
    $('f-region').insertAdjacentHTML('beforeend', REGIONS.map((x) => `<option>${x}</option>`).join(''));
    $('f-ind').insertAdjacentHTML('beforeend', Object.keys(INDS).map((x) => `<option value="${esc(x)}">${esc(easyLabel(x))}</option>`).join(''));
    $('f-certs').insertAdjacentHTML('beforeend', CERTS.map((x) => `<label><input type="checkbox" value="${esc(x)}"><span>${esc(x)}<small>${esc(CERT_HELP[x])}</small></span></label>`).join(''));
    $('f-want').insertAdjacentHTML('beforeend', WANTS.map((x) => `<label><input type="checkbox" value="${esc(x)}"> ${esc(easyLabel(x))}</label>`).join(''));
    $('b2-form').addEventListener('input', e => {
      window.B2BCorpInfo?.cancelPending();
      if (e.target.closest('#f-certs')) S.absentCerts?.delete(e.target.value);
      S.edited = true;
      $('b2-form-status').textContent = '';
    });
    $('f-name').addEventListener('change', e => {
      const old = S.dart?.name ?? S.imported?.name;
      const name = e.target.value.trim();
      if (old == null || old === name) return;
      if (!confirm('회사 이름을 바꾸면 이전 회사 정보와 답변이 지워집니다. 새 조건으로 시작할까요?')) {
        e.target.value = old;
        return;
      }
      clearCompany();
      e.target.value = name; S.edited = true;
      $('b2-advanced').open = true;
    });
    $('b2-form').addEventListener('submit', e => {
      e.preventDefault();
      if (!$('b2-form').reportValidity()) return;
      window.B2BCorpInfo?.cancelPending();
      // 2026-12-21 기능검수 12번: 조건을 하나도 고르지 않았으면 찾지 않고 안내한다(예전에는 안내 없이 전체 공고가 '원문 확인'으로 나왔다).
      //   전체 목록은 '전체 공고' 탭에서 그대로 볼 수 있다. 앞서 찾은 결과가 있으면 건드리지 않는다.
      if (!hasCondition(company())) {
        showConditions(true);
        $('b2-form-status').textContent = '조건을 하나 이상 골라 주세요. 전체 목록은 ‘전체 공고’에서 볼 수 있습니다.';
        $('f-region').focus();
        return;
      }
      $('b2-form-status').textContent = '';
      S.skippedQuestions = new Set(); $('b2-question-status').textContent = '';
      run(true);
    });
    $('b2-form').addEventListener('invalid', (e) => {
      showConditions(true);
      for (let parent = e.target.parentElement; parent; parent = parent.parentElement) if (parent.matches('details')) parent.open = true;
    }, true);
    $('f-est').max = today().slice(0, 7);
    $('b2-reset').addEventListener('click', () => {
      // 이 계정이 기기에 저장한 직접 입력 조건만 지운다. 불러온 고객의 화면 조건과 다른 저장값은 건드리지 않는다.
      const keepCustomer = !!S.imported;
      if (!confirm(keepCustomer ?
        '이 기기에 저장된 직접 입력 조건을 초기화할까요? 지금 불러온 고객의 조건과 등록한 고객 정보는 그대로 둡니다.' :
        '직접 입력한 검색 조건을 초기화할까요? 다시 방문해도 빈 상태로 시작합니다. 등록한 고객 정보는 그대로 둡니다.')) return;
      let removed = true;
      try { localStorage.removeItem(LS); } catch (e) { removed = false; }
      if (!keepCustomer) clearCompany();
      $('b2-form-status').textContent = !removed ? '이 기기에 저장된 조건을 지우지 못했습니다. 브라우저의 저장 설정을 확인해 주세요.' :
        keepCustomer ? '이 기기에 저장된 직접 입력 조건을 초기화했습니다. 불러온 고객의 조건은 그대로입니다.' :
        '직접 입력한 검색 조건을 초기화했습니다. 다시 방문해도 빈 상태로 시작합니다.';
    });
    $('b2-q').addEventListener('input', () => renderList());
    $('b2-sort').addEventListener('change', () => renderList());
    $('b2-more').addEventListener('click', () => renderList(true));
    $('b2-print').addEventListener('click', () => { if (prepareReport()) window.print(); });
    window.addEventListener('beforeprint', () => {
      if (!$('b2-pane-customers').hidden && $('bc-panel-meeting')?.hidden === false &&
          $('b2-report').firstElementChild?.classList.contains('bm-sheet')) return;
      if (!$('b2-find-area').hidden && !$('b2-pane-find').hidden) prepareReport();
      else if ($('b2-resources-area').hidden || $('b2-pane-prep').hidden) $('b2-report').replaceChildren();
    });
    window.addEventListener('afterprint', () => $('b2-report').replaceChildren());
    document.querySelectorAll('.b2-buckets [data-bucket]').forEach((b) => b.addEventListener('click', () => {
      S.bucket = b.dataset.bucket; S.shown = 0;
      document.querySelectorAll('.b2-buckets [data-bucket]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      renderList();
    }));
    document.querySelectorAll('.b2-list').forEach(list => bindCardQuestions(list));
    $('b2-customer-select').addEventListener('change', e => {
      const id = e.target.value;
      if (id ? !window.B2BCustomers?.importSaved(id) : !beginChange()) {
        e.target.value = S.imported?.id || '';
        syncCustomerAction();
      }
    });
    $('b2-save-customer').addEventListener('click', registerCompany);
    window.addEventListener('b2b:customers-updated', refreshCustomerSelect);
    bindQuestions();
    buildCatalog(); buildPrep();
    if (window.paB2BTools) window.paB2BTools.init();
    const toolNames = { checklist: '방문 준비', finance: '재무 점검', links: '공식 조회', glossary: '쉬운 용어' };
    Object.entries(toolNames).forEach(([key, label]) => { const b = $('b2-tool-tab-' + key); if (b) b.textContent = label; });
    ['b2-list', 'b2-catalog-list', 'b2-saved-list'].forEach((id) => bindStars($(id)));
    bindComparisons($('b2-saved-list'));
    $('b2-saved-more').addEventListener('click', () => paintSaved(true));
  }
  function syncCustomerAction() {
    // 조건이 접혀도 같은 버튼을 계속 쓸 수 있게 결과 제목 옆으로 옮긴다.
    const button = $('b2-save-customer'), slot = $('b2-result-register');
    const besideResults = !!S.res && !S.imported;
    const target = besideResults ? slot : $('b2-condition-actions');
    if (button.parentElement !== target) target.append(button);
    slot.hidden = !besideResults;
    button.className = besideResults ? 'g-btn g-btn--ghost' : 'b2-text-button';
    button.textContent = S.imported ? '불러온 고객 보기' : '고객 등록';
    $('b2-device-note').textContent = $('b2-customer-select').value ?
      '불러온 고객의 조건 변경은 이번 검색에만 반영됩니다.' :
      S.dart ? '공시 조건은 이번 화면에서만 비교합니다. 실제 개업월과 업종을 확인하세요.' :
      S.fromDart ? '회사 이름과 조건은 이번 화면에서만 비교합니다.' :
      '직접 입력한 조건은 검색할 때 이 기기에 저장됩니다.';
  }
  // 카드·조건·공고 모두 현재 입력값을 한 번만 읽는다. 저장된 고객의 임시 답은 별도로 둔다.
  function registerCompany() {
    const api = window.B2BCustomers;
    if (!api || S.invalidated) return false;
    if (S.imported) return api.openSaved(S.imported.id);
    window.B2BCorpInfo?.cancelPending();
    if (!$('b2-form').checkValidity()) {
      $('b2-tab-find').click(); $('b2-form').reportValidity(); return;
    }
    const current = company();
    const dart = current.name === S.dart?.name ? S.dart : null;
    const opened = api.registerProfile({ ...current, dart, absentCerts: [...(S.absentCerts || [])] });
    if (opened === false) {
      $('b2-device-note').textContent = '고객 정보를 불러오고 있어요. 잠시 후 다시 눌러 주세요.';
      showConditions(true);
    }
    return opened;
  }
  // 새 이름을 입력하는 동안은 이전 조건을 유지하고, 다른 회사를 선택한 시점에만 전환한다.
  function beginChange(keepLookup = false) {
    if (S.edited && !confirm('이번에 고친 조건과 답변을 지우고 회사를 바꿀까요? 취소하면 그대로 유지합니다.')) return false;
    clearCompany(keepLookup);
    return true;
  }
  function clearCompany(keepLookup = false) {
    if (!keepLookup) window.B2BCorpInfo?.reset();
    S.imported = null; S.dart = null; S.fromDart = false;
    S.company = null; S.res = null; S.visible = []; S.pendingSearch = S.pendingScroll = false;
    S.questions = []; S.bucket = 'all'; S.shown = 0;
    fillCompany({}); $('b2-customer-select').value = ''; syncCustomerAction();
    $('b2-result').hidden = true; $('b2-company-name').textContent = $('b2-company-summary').textContent = '';
    $('b2-advanced').open = false;
    $('b2-q').value = ''; $('b2-sort').value = 'fit';
    $('b2-answered').textContent = $('b2-summary').textContent = $('b2-result-count').textContent = '';
    $('b2-result-label').textContent = '찾은 결과';
    $('b2-print').disabled = true; $('b2-print').title = '';
    $('b2-more').hidden = true; $('b2-more').textContent = '';
    document.querySelectorAll('.b2-buckets [data-bucket]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bucket === 'all')));
    for (const key of ['ok', 'near', 'source', 'no', 'check']) $('n-' + key).textContent = '0';
    for (const id of ['b2-questions', 'b2-list', 'b2-report']) $(id).replaceChildren();
    showConditions(true); renderCatalog();
    if (S.savedRows.length) paintSaved();
  }
  function refreshCustomerSelect() {
    const select = $('b2-customer-select'), current = select.value;
    const customers = window.B2BCustomers ? window.B2BCustomers.getSaved() : [];
    select.innerHTML = '<option value="">' + (customers.length ? '선택 없이 직접 입력' : '저장된 고객이 없습니다') + '</option>' + customers.map((c) => `<option value="${esc(c.id)}">${esc(c.name || '이름 없는 고객')}</option>`).join('');
    if (customers.some((c) => c.id === current)) select.value = current;
    syncCustomerAction();
    if (window.B2BCustomers?.customerStatus() === 'ready') {
      for (const [id, choice] of S.comparisons) {
        const customer = customers.find(c => c.id === choice.id);
        if (!customer) S.comparisons.delete(id);
        else if (choice.confirmedAt !== customer.confirmedAt) S.comparisons.set(id, { id: choice.id, confirmedAt: customer.confirmedAt });
      }
      if (S.imported) {
        const saved = customers.find(c => c.id === S.imported.id);
        if (!saved) clearCompany();
        else if (S.imported.profile !== JSON.stringify(saved.profile)) {
          // 임시로 고친 조건을 덮어쓰지 않는다. 변경이 없을 때만 최신 고객 정보로 다시 판정한다.
          if (S.imported.initial === JSON.stringify(company())) {
            useProfile(saved.profile, saved.id); run(false, true);
          } else $('b2-device-note').textContent = '저장된 고객 정보가 바뀌었어요. 이번 검색은 직접 고친 조건을 유지합니다.';
        }
      }
    }
    if (!$('b2-pane-saved').hidden) {
      for (const item of $('b2-saved-list').querySelectorAll('.b2-item')) refreshSavedCard(item);
    }
  }
  function company() {
    const v = (id) => $(id).value.trim();
    const num = (id) => (v(id) === '' ? null : Number(v(id)));
    return {
      name: v('f-name'), region: v('f-region'), ind: v('f-ind'), products: v('f-products').slice(0, 200), type: v('f-type'),
      est: S.imported?.est?.slice(0, 7) === v('f-est') ? S.imported.est : v('f-est'),
      emp: num('f-emp'), rev: num('f-rev'), ceo: num('f-ceo'), female: v('f-female'),
      certs: [...$('f-certs').querySelectorAll('input:checked')].map((x) => x.value),
      want: [...$('f-want').querySelectorAll('input:checked')].map((x) => x.value)
    };
  }
  function loadCompany() {
    try {
      const c = JSON.parse(localStorage.getItem(LS) || 'null'); if (!c) return;
      fillCompany(c); S.pendingSearch = hasCondition(company()); // 조건 없이 저장된 옛 입력은 자동으로 찾지 않는다
    } catch (e) { /* 기기 저장 불가 */ }
  }
  function fillCompany(c) {
      $('b2-form').reset(); S.skippedQuestions = new Set(); S.absentCerts = new Set(); S.edited = false;
      $('b2-question-status').textContent = $('b2-form-status').textContent = '';
      const set = (id, val) => { if (val != null && $(id)) $(id).value = val; };
      set('f-name', c.name); set('f-region', c.region); set('f-ind', c.ind); set('f-type', c.type || ''); set('f-est', c.est?.slice(0, 7));
      set('f-products', typeof c.products === 'string' ? c.products.slice(0, 200) : '');
      set('f-emp', c.emp); set('f-rev', c.rev); set('f-ceo', c.ceo); set('f-female', c.female === true ? 'yes' : ['yes', 'no', 'unknown'].includes(c.female) ? c.female : 'unknown');
      $('f-certs').querySelectorAll('input').forEach((x) => { x.checked = (c.certs || []).includes(x.value); });
      $('f-want').querySelectorAll('input').forEach((x) => { x.checked = (c.want || []).includes(x.value); });
  }
  function useProfile(c, id) {
    S.fromDart = c.source === 'dart';
    S.dart = S.fromDart ? c : null;
    S.imported = id ? { id, name: c.name, est: c.est, profile: JSON.stringify(c) } : null;
    fillCompany(c); $('b2-customer-select').value = id;
    if (S.imported) S.imported.initial = JSON.stringify(company());
    syncCustomerAction();
  }
  function importCompany(c, customerId = '') {
    if (customerId && !beginChange()) return false;
    $('b2-tab-find').click();
    if (S.dart && c.source === 'dart') {
      if (!$('b2-form').reportValidity()) return false;
    } else useProfile(c, customerId);
    $('b2-q').value = ''; run(true);
    return true;
  }
  function prepareCard(seed) {
    useProfile(seed, '');
  }
  function enterConditions(name) {
    clearCompany();
    // 공시 조회를 중단하고 넘긴 이름은 이번 화면에만 둔다.
    S.fromDart = true;
    $('f-name').value = name.slice(0, 200);
    $('b2-tab-find').click(); showConditions(true);
    $('b2-advanced').open = true;
    $('b2-device-note').textContent = '회사 이름만 가져왔어요. 이번 화면에서만 조건을 비교합니다.';
    $('f-region').focus();
  }
  function scopeDeviceStorage() {
    LS = LEGACY_LS + ':' + S.uid;
    PREP_KEY = 'pa-b2b-prep-v1:' + S.uid;
    // 계정이 적혀 있지 않은 옛 기기 자료의 소유자는 확인할 수 없다.
  }

  /* ---------- 자료 읽기 ---------- */
  function applyDay(notices, day) {
    S.day = day;
    // 원래의 최신본·기한 경과 제외 범위를 유지한다. 대행에 연결했던 지난 건도 제목은 남긴다.
    S.byId = new Map(notices.map(n => [n.id, prepareNotice(n, day)]));
    S.notices = [...S.byId.values()].filter(n => n.schedule.kind !== 'closed');
    S.catalogIndex = catalog.index(S.notices, REGIONS);
    $('f-est').max = day.slice(0, 7);
  }
  // 화면을 밤새 열어 둔 경우에도 내려받은 자료로만 날짜와 집계를 갱신한다.
  function checkDay() {
    if (!S.loaded || document.hidden) return;
    const day = today();
    if (day === S.day) return;
    applyDay([...S.byId.values()], day);
    if (S.company) {
      S.res = evaluate(S.company);
      renderQuestions(); renderList();
    }
    renderCatalog();
    if (S.savedRows.length) { sortSaved(S.savedRows); paintSaved(); }
    window.B2BCustomers?.refreshNotices();
  }

  async function loadNotices() {
    if (S.loading) return;
    S.loading = true; S.noticeError = false;
    $('b2-catalog-info').textContent = $('b2-data-info').textContent = '공고를 불러오는 중…';
    window.B2BCustomers?.refreshNotices();
    try {
      let all = [], from = 0;
      for (;;) {
        const r = await S.sb.from('b2b_notices').select('id,deadline,data,updated_at').eq('active', true).eq('is_latest', true).order('id', { ascending: false }).range(from, from + 999);
        if (r.error) throw r.error;
        all = all.concat(r.data || []);
        if (!r.data || r.data.length < 1000) break;
        from += 1000;
      }
      applyDay(all, today());
      S.loaded = true;
      renderCatalog();
      const last = all.reduce((m, n) => (n.updated_at > m ? n.updated_at : m), '');
      $('b2-data-info').textContent = `공고 갱신 ${last ? new Date(last).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Seoul' }) : '-'}`;
      if ((S.pendingSearch || S.imported) && $('b2-form').checkValidity()) run(!!S.pendingScroll && !$('b2-find-area').hidden);
    } catch (e) {
      S.loaded = false; S.noticeError = true;
      $('b2-data-info').textContent = $('b2-catalog-info').textContent = '공고를 불러오지 못했습니다.';
    } finally {
      S.loading = false;
      window.B2BCustomers?.refreshNotices();
    }
  }

  /* ---------- 판정 ---------- */
  function ageRange(est, day) {
    if (!/^\d{4}-\d{2}(-\d{2})?$/.test(est) || est > day) return null;
    const [y, m, d] = est.split('-').map(Number);
    const end = new Date(Date.UTC(y, m, 0)).getUTCDate();
    if (!y || m < 1 || m > 12 || (d != null && (d < 1 || d > end))) return null;
    const [yy, mm, dd] = day.split('-').map(Number);
    const months = 12 * (yy - y) + mm - m;
    // 일자를 모르면 가능한 가장 늦은 개업일과 가장 빠른 개업일을 모두 대조한다.
    return [months + Math.sign(dd - (d || end)) / 2, months + Math.sign(dd - (d || 1)) / 2];
  }
  const proofText = (k, pattern) => (k.evidence || []).filter(e => pattern.test(e.field)).map(e => e.quote).join(' ');
  function ageTerms(k) {
    const proof = proofText(k, /^biz_age/);
    const min = k.biz_age_min_years, max = k.biz_age_max_years;
    const strict = /년\s*미만/.test(proofText(k, /^biz_age_max_years$/));
    const limits = new Set([...proof.matchAll(/(\d+)\s*년\s*(?:미만|이내|이하)/g)].map(m => m[1]));
    const note = /(?:어업|양식업|수산업)\s*경력/.test(proof) ? '개업일과 별개인 경력 조건' :
      limits.size > 1 ? '분야별 업력 조건' :
      /공고일|접수\s*마감일|기준일|법인\s*등기일|초과하여도|예외|사업자등록이?\s*(?:되어 있지|없)/.test(proof) ||
      [min, max].some(x => x != null && !Number.isInteger(12 * x)) ? '업력 기준일과 적용 조건' : '';
    const label = [min != null && min + '년 이상', max != null && max + (strict ? '년 미만' : '년 이내')].filter(Boolean).join(' ');
    return { min, max, strict, note, label, proof };
  }
  function revenueTerms(k) {
    const proof = proofText(k, /^revenue_/);
    const min = k.revenue_min_eok, max = k.revenue_max_eok;
    const strict = /(?:억|만|원)\s*(?:미만|이상인?\s*기업\s*제외)/.test(proofText(k, /^revenue_max_eok$/));
    const aboveZero = /(?:^|[^\d,.])0\s*원\s*초과/.test(proof);
    const label = [min != null && min + '억 원 이상', aboveZero && !min && '0원 초과',
      max != null && max + (strict ? '억 원 미만' : '억 원 이하')].filter(Boolean).join(' ');
    return { min, max, strict, aboveZero, label, proof };
  }
  const REGION_ALIASES = { 서울: '서울특별시', 부산: '부산광역시', 대구: '대구광역시', 인천: '인천광역시', 광주: '광주광역시', 대전: '대전광역시', 울산: '울산광역시', 세종: '세종특별자치시', 경기: '경기도', 강원: '강원특별자치도|강원도', 충북: '충청북도', 충남: '충청남도', 전북: '전북특별자치도|전라북도', 전남: '전라남도', 경북: '경상북도', 경남: '경상남도', 제주: '제주특별자치도|제주도' };
  function regionNames(value) {
    const text = String(value || '');
    return REGIONS.filter((r) => !(r === '광주' && /경기도?\s*광주시/.test(text) && !/광주광역시/.test(text)) && new RegExp(r + '|' + REGION_ALIASES[r]).test(text));
  }
  function regionRule(n) {
    const d = n.data || {}, k = d.cond || {};
    const tagged = regionNames((d.regions || []).join(' ')), extracted = regionNames((k.regions || []).join(' '));
    const heading = regionNames((String(d.title || '').match(/^\[([^\]]+)\]/) || [])[1]);
    const operator = regionNames([d.executor, d.agency].join(' '));
    const quotes = (k.evidence || []).filter((e) => /^(regions|region_detail)$/.test(e.field) && !/tags:|태그|메타데이터|본문.*(없|미확인)/i.test(e.quote)).map((e) => e.quote);
    const detail = k.region_detail || '', text = quotes.join(' ');
    // 심층 확인에서 접수처·예산 주체 등 간접 근거로 정한 관내 공고: 같은 지역은 세부 확인 1개, 다른 지역도 탈락시키지 않고 확인으로 둔다.
    // 공고문에 소재지 문구가 없고 기업마당이 전 시·도로 분류한 공고(주로 국비): 전국으로 보되 확인 1개를 남긴다(이사님 결정 2026-12-17).
    if (k.region_assumed || (k.region_basis === 'implied' && !extracted.length && k.regions?.includes('전국'))) return { regions: [], issue: '전국 추정 — 공고문에 소재지 문구가 없어 수행기관 담당 지역을 문의처로 확인', detail: '', open: true, conditional: false, evidence: [], conflict: false, assumed: true };
    if (k.region_basis === 'implied' && extracted.length) return { regions: extracted, issue: '', detail: detail || '관내 기업 대상(간접 근거)', open: false, conditional: false, evidence: [], conflict: true, implied: true };
    if (k.region_basis === 'unknown' || !d.cond || (!extracted.length && !quotes.length && !k.regions?.includes('전국'))) {
      return { regions: [], issue: '대상 지역을 원문에서 확인' + (detail ? ' — ' + detail : '') };
    }
    if (/주민등록상?\s*주소|실제\s*거주|거주지\s*[:：]/.test(text)) {
      return { regions: [], issue: '사업장과 별개인 거주지 조건 확인 — ' + (detail || text) };
    }
    const anySite = /(?:본사|본점|지사|공장|사업장|연구소)\s*(?:또는|혹은|이나|나|및\/또는)\s*(?:본사|본점|지사|공장|사업장|(?:기업)?(?:부설)?\s*연구소)|(?:본사|본점|지사|공장|사업장)[^.!?]{0,24}(?:지사|공장|연구소|사업장)\s*(?:등\s*)?(?:중\s*(?:1|하나)|택\s*1|1개\s*이상)/;
    if ([detail, ...quotes].some(q => anySite.test(q))) {
      return { regions: [], issue: '여러 사업장 중 소재지 조건을 충족하는 곳이 있는지 확인 — ' + (detail || text) };
    }
    // 지원 장소·기관 소재지와 신청 기업의 소재지를 혼동하지 않는다.
    const open = /전국.{0,20}(기업|업체|사업자|여행)|(?:소재지|지역)\s*(?:제한\s*없|무관)|(?:지역|관|도)\s*내[·ㆍ⋅.\s]*외|이외\s*지역도\s*지원\s*가능/.test(text + ' ' + detail);
    const conditional = /(?:이전|입주|신설).{0,12}(?:예정|계획|확약|의향|희망)|(?:예정|계획|확약|의향|희망).{0,12}(?:이전|입주)|조건부|권역.{0,30}(?:명시 없음|미확인)|프리미엄|베이직|소재지.{0,12}무관.{0,15}선정 후|신설\s*시\s*지원|이전\s*시\s*(?:지원|신청)\s*가능/.test((detail + ' ' + text).replace(/기술\s*이전/g, '기술양도'));
    const applicant = '(?:기업|업체|사업자)(?=\\s|[,.)·ㆍ]|$|으로|만|을|에\\s|이\\s)';
    const locationClaim = new RegExp('(?:소재|관내|본사|사업장|등록).{0,30}' + applicant + '|' + applicant + '.{0,30}(?:소재|본사|사업장)');
    const negative = quotes.some((q) => /소재\s*(?:기업|업체|사업자)(?:은|는|을|를)?\s*제외|(?:관내|도내|지역)(?:은|는|을|를)?\s*제외|다른\s*지역/.test(q));
    const residence = quotes.filter((q) => !/센터|진흥원|설명회|개최|접수처|문의처|관광지|촬영|숙박|제외|외\s*지역|다른\s*지역/.test(q) && locationClaim.test(q));
    const evidenceRegions = regionNames(residence.join(' '));
    // data.regions는 수집기가 cond에서 복사하므로 독립 근거가 아니다. 제목/기관은 소재지 원문 보조 단서일 뿐이다.
    const corroborated = evidenceRegions.length && evidenceRegions.every((r) => [...tagged, ...extracted, ...heading, ...operator].includes(r));
    const claims = [tagged, extracted, heading].filter((a) => a.length);
    const conflict = negative || claims.some((a) => claims.some((b) => !a.some((r) => b.includes(r)))) || (tagged.length > 0 && (k.regions || []).includes('전국')) || (extracted.length > 0 && (d.regions || []).includes('전국'));
    let regions = tagged.length ? tagged : extracted;
    let issue = Array.isArray(k.regions) && !k.regions.length ? '대상 지역을 원문에서 확인' : '';
    if (open || conditional) {
      if (conditional) issue = '지역별 세부 조건 — ' + (detail || text);
      if (open) regions = []; // 전국 또는 권역 밖도 허용: 지역 불일치로 단정하지 않음
    } else if (corroborated) {
      const declared = [...new Set([...tagged, ...extracted])];
      if (declared.some((r) => !evidenceRegions.includes(r))) {
        regions = declared; issue = '복수 소재지 조건 — ' + (detail || '본사·사업장별 지역 조건을 원문에서 확인');
      } else regions = evidenceRegions;
      if (conflict) issue = '지역 정보가 서로 다름 — 원문 신청자 소재지 확인';
    } else if (conflict) issue = '지역 정보가 서로 다름 — 원문 신청자 소재지 확인';
    else if (!regions.length && heading.length) issue = '신청자 소재지 제한 확인 — 제목 지역 ' + heading.join('·');
    else if (!regions.length) issue = '대상 지역을 원문에서 확인';
    return { regions, issue, detail, open, conditional, evidence: residence, conflict };
  }
  function provinceOnly(detail, region, rule) {
    if (!detail || !region || rule.conditional || rule.conflict || !rule.evidence.length) return false;
    let rest = detail.replace(new RegExp('(?:' + REGION_ALIASES[region] + '|' + region + ')', 'g'), '');
    // 시·군·구, 이전, 거주지, 비율 등 추가 조건이 조금이라도 남으면 원문 확인 유지.
    rest = rest.replace(/중소기업|소상공인|사업자|기업|사업장|본사|공장|소재지|소재|관내|지역|등록|위치|주된|내|에|의|및|또는|둔|있는|한|등|\s|[()·ㆍ,]/g, '');
    return !rest && regionNames(rule.evidence.join(' ')).includes(region);
  }
  function reviewGroup(j, k) {
    return j.bucket === 'check' && j.ask.length === 1 && k && k.confidence !== 'low' && !/불확실|정리하지|기관·전문가|정보가 서로|원문에서 확인/.test(j.ask[0]) ? 'near' : 'source';
  }
  const prompts = {
    'f-products': '주요 제품이나 서비스는 무엇인가요?', 'f-region': '사업장이 어느 시도에 있나요?',
    'f-est': '개업한 달이 언제인가요?', 'f-emp': '상시 근로자는 몇 명인가요?',
    'f-rev': '연매출은 몇 억 원인가요?', 'f-female': '대표자가 여성인가요?',
    'f-ceo': '대표자의 만 나이는 몇 세인가요?', 'f-ind': '어떤 업종인가요?', 'f-type': '사업자 형태가 어떻게 되나요?'
  };
  function questionFor(ask) {
    if (/^필수 인증/.test(ask)) {
      const required = ask.replace(/^필수 인증\s*—\s*/, '').replace(/\s/g, '');
      const cert = CERTS.find(x => x.replace(/\s/g, '') === required);
      return cert && { key: 'cert:' + cert, field: 'f-certs', cert,
        label: cert + (cert === '수출실적' ? '이 있나요?' : ' 인증이 있나요?') };
    }
    const rule = [
      [/주요 제품·서비스 입력 시 판정 가능/, 'f-products'], [/^소재지\(/, 'f-region'],
      [/^설립일\(/, 'f-est'], [/^상시 근로자 수|^소상공인 해당 여부\(상시 근로자/, 'f-emp'],
      [/^연매출\(/, 'f-rev'], [/^여성 대표 여부/, 'f-female'], [/^대표자 나이\(/, 'f-ceo'],
      [/^업종\(/, 'f-ind'], [/^사업자 형태 확인/, 'f-type']
    ].find(([pattern]) => pattern.test(ask));
    if (rule) return { key: rule[1], field: rule[1], label: prompts[rule[1]] };
  }

  const productText = (s) => String(s || '').normalize('NFKC').toLocaleLowerCase().replace(/[\s-]+/g, '');
  const vocabulary = new Set(PRODUCT_FAMILIES.flat(2).map(productText));
  const normalizedFamilies = PRODUCT_FAMILIES.map(([terms, parents]) => [new Set(terms.map(productText)), parents]);
  const productList = (c) => typeof c.products === 'string' ? c.products.slice(0, 200).split(/[,，\n]/).map((x) => x.trim()).filter(Boolean) : [];
  const PRODUCT_GENERIC = /^(?:제품|서비스|기술|개발|제조|생산|판매|유통|운영|부품|소재|장비|플랫폼|솔루션|기업|업체|사업)$/;
  function productCore(s) {
    return productText(s).replace(/(?:제조|생산|가공|개발|제작|운영|판매)$/, '');
  }
  function productClause(raw, c) {
    let target = productText(raw).replace(/소프트웨어\(sw\)/g, '소프트웨어');
    // 숫자 코드·괄호·조건문·전문 수식어를 잘라서 넓은 업종으로 만들지 않는다.
    if (!target || /[()\d]|및|동시|모두|제외|아닌|비대상|단,|기반|활용|인증|등록|보유|관련|전문|특화|해당|위주/.test(target)) return null;
    if (broadMatch(target, c.ind)) return { target: raw, product: c.ind };
    const manufacturing = /제조|생산|가공/.test(target) || target === '뿌리산업';
    target = target.replace(/(?:기업|업체|업종|분야)$/, '').replace(/(?:제조가공업|제조업|가공업|제조|생산|가공)$/, '');
    if (PRODUCT_GENERIC.test(target) || !target) return null;
    if (!vocabulary.has(target) && vocabulary.has(target.replace(/(?:산업|업)$/, ''))) target = target.replace(/(?:산업|업)$/, '');
    const known = vocabulary.has(target);
    for (const product of productList(c)) {
      const text = productText(product), core = productCore(product);
      if (manufacturing && (c.ind !== '제조업' && !/제조|생산|가공/.test(text))) continue;
      if (manufacturing && /판매|유통|쇼핑몰|소매|도매/.test(text) && !/제조|생산|가공/.test(text)) continue;
      if (manufacturing && /장비|설계/.test(text) && !/장비|설계/.test(target)) continue;
      const expanded = [text, core];
      normalizedFamilies.forEach(([terms, parents]) => {
        if (parents.includes('식품') && !['제조업', '농림·어업·식품', '음식·숙박업', '도·소매업'].includes(c.ind)) return;
        if (parents.includes('음식점') && c.ind !== '음식·숙박업') return;
        if (parents.includes('소프트웨어') && c.ind !== '정보통신(IT·SW)' && !/개발|솔루션|saas/.test(text)) return;
        if (terms.has(text) || terms.has(core)) expanded.push(...parents.map(productText));
      });
      // 사전 밖은 단어 경계가 있는 전체 표현만 비교한다. 고객 분야를 SW 제공자의 업종으로 읽지 않는다.
      const serviceRole = /소프트웨어|솔루션|플랫폼|시스템|앱|웹|예약|관리|교육|컨설팅|디자인|설계/;
      const roleConflict = serviceRole.test(text) && !serviceRole.test(target);
      const escaped = [...target].map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s*');
      const literal = !known && !roleConflict && target.length >= 2 && !PRODUCT_GENERIC.test(core)
        && new RegExp('(?:^|\\s)' + escaped + '(?:$|\\s|(?:제조|생산|가공|개발|제작|운영|판매)(?:$|\\s))').test(String(product).normalize('NFKC').toLocaleLowerCase());
      if (expanded.includes(target) || literal) return { target: raw, product };
    }
    return null;
  }
  function industryEvidenceExtra(k, field) {
    const clauses = (k[field] || []).flatMap((x) => String(x).split(/[,·ㆍ/]|또는|혹은/)).map(productText).filter(Boolean).sort((a, b) => b.length - a.length);
    return (k.evidence || []).filter((e) => e.field === field && e.quote).map((e) => String(e.quote)).filter((quote) => {
      let rest = productText(quote);
      clauses.forEach((x) => { rest = rest.split(x).join(''); });
      rest = rest.replace(/지원대상|신청대상|모집대상|중소기업|중견기업|소상공인|예비창업자|창업기업|기업|업체|업종|분야|산업|국내|전국|대상|관련|영위|제조|생산|개발|하는|하고|있는|참여|가능|해당|또는|혹은|중하나|중어느하나|인경우|포함|등|및|의|을|를|은|는|에|한함|지원/g, '');
      return /[가-힣a-z0-9]/.test(rest);
    });
  }
  function productIndustry(k, c, field) {
    const raw = k[field] || [];
    const unresolved = [];
    const matches = raw.flatMap((x) => {
      // '/·' 뒤의 한정 조건을 버리고 앞 업종만 제외하지 않는다.
      if (/[()\d]|및|동시|모두|제외|아닌|기반|활용|인증|등록|보유|관련|전문|특화|해당|위주|한정|조건|경우|휴업|폐업|중\s/.test(String(x).replace(/소프트웨어\s*\(SW\)/gi, '소프트웨어'))) { unresolved.push(String(x)); return [null]; }
      return String(x).split(/[,·ㆍ/]|또는|혹은/).map((p) => p.trim()).filter(Boolean).map((p) => productClause(p, c));
    });
    const evidence = (k.evidence || []).filter((e) => e.field === field).map((e) => e.quote).join(' ');
    const explicitOr = /또는|혹은|중\s*(?:하나|어느\s*하나|1개)/.test(raw.join(' ') + ' ' + evidence) && !/및|모두|동시|각각|필수/.test(raw.join(' ') + ' ' + evidence);
    // include 배열을 임의의 OR로 간주하지 않는다. exclude는 명시된 제외 항목의 일치만 본다.
    const matched = matches.some(Boolean) && (field === 'industries_exclude' || matches.every(Boolean) || explicitOr);
    const proofs = matches.filter(Boolean);
    // 목록 끝 또는 근거에만 적힌 제조/개발 역할도 앞쪽 선택 항목에 적용될 수 있다.
    [...raw, evidence].filter(Boolean).forEach((scope) => {
      const manufacturing = /제조|생산|가공/.test(scope), software = /개발/.test(scope) && /소프트웨어|SW|앱|프로그램/i.test(scope);
      if (proofs.some(({ product }) => {
        const p = productText(product), selling = /판매|유통|쇼핑몰운영|소매|도매/.test(p);
        if (manufacturing && /장비|설계/.test(p) && !/장비|설계/.test(scope)) return true;
        if (manufacturing && ((c.ind !== '제조업' || selling) && !/제조|생산|가공/.test(p))) return true;
        return software && ((c.ind !== '정보통신(IT·SW)' || selling) && !/개발|솔루션|saas/.test(p));
      })) unresolved.push(String(scope));
    });
    return { matched, proofs, extra: [...new Set([...unresolved, ...industryEvidenceExtra(k, field)])] };
  }

  // 복합 선택지의 첫 단어(농업·음식 등)는 선택한 업종 전체와 같지 않다.
  function broadMatch(term, ind) {
    const broad = { '제조업': '제조', '건설업': '건설', '도·소매업': '도·?소매',
      '정보통신(IT·SW)': '정보통신', '운수·물류': '운수', '교육서비스': '교육서비스' }[ind];
    return broad && new RegExp('^' + broad + '(업|기업|업체|분야|업종)?$').test(productText(term));
  }
  /* ---------- 2026-12-25 중소기업 사전 판단·안내 문구 분리·안 맞는 공고 제외 ----------
     기준: 중소기업기본법 시행령 제3조·별표 1(2025.10.1. 개정). 화면의 넓은 업종에는 여러 세부 업종이 섞이므로
     [가장 낮은 기준, 가장 높은 기준](억 원)을 둔다. 낮은 기준 이하면 어느 세부 업종이어도 매출 기준 안이다. */
  const SME_CAPS = { '제조업': [600, 1800], '건설업': [1200, 1200], '도·소매업': [1200, 1200], '음식·숙박업': [400, 400],
    '정보통신(IT·SW)': [1000, 1000], '전문·과학·기술서비스': [600, 600], '운수·물류': [1000, 1000], '보건·의료': [600, 1200],
    '교육서비스': [400, 400], '농림·어업·식품': [800, 1200], '문화·콘텐츠·관광': [400, 1000], '환경·에너지': [600, 1800] };
  const SME_ASSETS = 5000;
  function smeSize(c) {
    if (c.assets != null && c.assets >= SME_ASSETS) return { state: 'over', text: '자산총액 5,000억 원 이상' };
    if (c.rev == null) return { state: 'unknown' };
    const [low, high] = SME_CAPS[c.ind] || [400, 1800];
    if (c.rev <= low) return { state: 'ok', text: '연매출 ' + low.toLocaleString('ko-KR') + '억 원 이하' };
    return { state: c.rev > high ? 'over' : 'edge', text: '연매출 ' + (c.rev > high ? high : low).toLocaleString('ko-KR') + '억 원 초과' };
  }
  const SME_NOTE = '중소기업 여부는 한 해 매출로 본 추정입니다. 3년 평균 매출·계열사 관계는 중소기업확인서로 확인하세요.';
  // 공고의 '추가 신청 자격' 칸에는 안내 문구도 섞여 있다. 아는 낱말을 모두 뺀 뒤 남는 말이 없을 때만 자격에서 분리한다.
  const leftover = (text, known) => /[가-힣a-z0-9]/i.test(String(text).normalize('NFKC').replace(known, ''));
  const COMMON_WORDS = /국세|지방세|관세|세금|4대\s*보험료?|체납처분|체납자?|미납|완납|휴\s*[·ㆍ,/]?\s*폐업|휴업|폐업|부도|채무불이행자?|신용불량자?|파산|개인회생|회생|절차|개시|신청일?|공고일|접수일|마감일|접수|현재|기준|정부|지자체|공공기관|중앙부처|지원\s*사업|지원사업|국가연구개발사업|사업|참여\s*제한|제재|부정당업자|부정\s*수급|동일|유사|중복\s*(?:지원|수혜|참여|신청)?|지원|수혜|제외|불가|없을\s*것|없어야\s*함|없음|아닐\s*것|아니어야\s*함|기업|업체|사업자|대표자|상태|진행|등록|조치|중인|중이면|중이|중|인\s*경우|경우|대상|또는|혹은|및|등|그|이|가|을|를|은|는|의|에|과|와|로|인|자|함|된|한/g;
  const COMMON_CORE = /체납|휴\s*[·ㆍ,/]?\s*폐업|휴업|폐업|부도|채무불이행|파산|회생|참여\s*제한|제재|부정\s*수급|중복/;
  const SME_WORDS = /중소기업기본법|시행령|중소기업\s*(?:확인서|확인증)|중소기업|제\s*\d+\s*조(?:의\d+)?|제\s*\d+\s*항|제\s*\d+\s*호|따른|의한|규정|해당하는|해당해야|해당|유효한|제출|필수|확인|국내|소재|상의|상|기업|이어야|여야|일\s*것|및|에|의|함|인|로|을|를/g;
  const LIMIT = /체납|일\s*것|않을|제외|불가|한함|한정|한하|여야|어야|이상|이하|미만|초과|해당|자격|대상|필수|보유|등록|소재|제한|없을|가능|만\s/;
  // 2026-12-28: 선정 절차·접수 방법·흔한 서류·자부담·사후 정산은 신청 자격이 아니라 안내다.
  // 회사가 갖춰야 할 조건을 뜻하는 말이 하나라도 섞이면 안내로 보지 않고 그대로 확인시킨다.
  const NOTICE = /선착순|고득점|(?:서류|서면|발표|대면|선정|종합|현장|내부|적격)\s*(?:평가|심사|심의)|(?:심의|평가)\s*위원회|조기\s*(?:마감|종료)|예산\s*(?:소진|범위)|모집\s*규모|(?:온라인|홈페이지|누리집|이메일|우편|방문)[^.]{0,30}(?:신청|접수|제출|예약)|사전\s*예약|(?:사업자등록증(?:명원|명)?|(?:납세|완납|납부)\s*(?:증명서?|확인서))[^.]{0,40}제출|개인정보[^.]{0,30}동의|자부담|(?:자기|기업|민간)\s*부담|분담금|결과\s*보고서?|만족도\s*조사|(?:은행|금융기관|금융회사|보증기관|재단)[^.]{0,25}(?:심사|평가)/;
  const QUALIFY = /소재|사업장|주소|거주|주민등록|업종|업태|업력|창업|설립|개업|신규|근로자|종업원|직원|인력|인턴|고용|채용|매출|수출|수입|특허|지식\s*재산|인증|보유|영위|제조|공장|(?<!사업자)등록|여성|청년|장애|예비|희망|예정|미만|이하|초과|중소|중견|대기업|기업집단|소상공|소공인|프랜차이즈|개인사업자|법인|한함|한정|한하|에게만|만\s*(?:신청|지원|가능|인정)|실적|가입|입점|기존|이력|이미|중복|타\s*(?:기관|사업|지자체|지원)|해당|자격|요건|컨소시엄|공동|단체|협회|조합|농|어업|임업|축산|여행|관광|숙박|음식점|업소|영업\s*신고|제품|상품|작품|과제|콘텐츠|기술(?!보증)|면허|허가|지정|지위|임대|임차|입주|이전|투자|재무|부채|등급\s*이상|거래\s*가능|하청|신용\s*등급|체납|제재|불이행|파산|회생|폐업|제외|배제|불가|제한|예외|단\s*,|다만|또는|관련\s*기업|전문|수행할\s*수|확보|부담할\s*수|가능\s*업체|컨설팅을\s*받|수료|착수|의무|미확인|불명|원문|미기재|상이|확인\s*필요|기관\s*모집/;
  function requirement(x) {
    const text = String(x);
    if (/중소기업기본법|중소기업\s*확인/.test(text) && !leftover(text, SME_WORDS)) return 'sme';
    if (COMMON_CORE.test(text) && /제외|불가|없|아닐|아니어야|제한/.test(text) && !/예외|가능|단\s*,|다만|제한\s*없/.test(text) && !leftover(text, COMMON_WORDS)) return 'common';
    if (/^[\s(\[<「·\-]*(?:우대|가점)/.test(text) && !/제외|불가|필수|한함|한정/.test(text)) return 'info';
    if (/^[\s(\[<「·\-]*(?:제출\s*서류|구비\s*서류|필수\s*제출\s*(?:서류|자료))\s*[:：]/.test(text)
      && !/소상공인|실적|인증|특허|공장|수출|임대차|창업|여성|장애|제외|불가|가능|단\s*,|한함|이상|이하|미만|필증|신고증|허가|면허|지정서|(?<!사업자)등록증/.test(text)) return 'info';
    if (/자부담|분담금|결과\s*보고서?|만족도\s*조사|사후\s*정산|부가(?:가치)?세/.test(text) && !LIMIT.test(text) && !/특허|인증|증명|실적|확보|기술성/.test(text)) return 'info';
    if (NOTICE.test(text) && !QUALIFY.test(text)) return 'info';
    return 'ask';
  }
  // 넓은 업종만으로도 다른 일이라고 볼 수 있는 대상 업종만 적는다. 표에 없는 말이 하나라도 있으면 제외하지 않는다.
  const TARGET_INDS = [
    [/^(?:종합|국내외?|국내)?여행업$|^관광(?:유람선업|숙박업|사업체?)$|^호텔업$/, ['음식·숙박업', '문화·콘텐츠·관광', '운수·물류']],
    [/^(?:일반|휴게)?음식점업?$|^외식업$|^숙박업$|^제과점$/, ['음식·숙박업']],
    [/^(?:건설업|전기공사업|정보통신공사업|소방시설업|종합건설업|전문건설업)$/, ['건설업']],
    [/^(?:운수업|운송업|물류업|화물운송업)$/, ['운수·물류']],
    [/^(?:농업|어업|임업|축산업|수산업)$/, ['농림·어업·식품']],
    [/^(?:반도체|반도체설계|팹리스|디스플레이|이차전지|자동차부품|자동차부품제조|자동차전장부품|철강|조선|의료기기|의료기기제조|의약품|신약|합성의약품|바이오의약품|천연물의약품|방산)$/,
      ['제조업', '전문·과학·기술서비스', '정보통신(IT·SW)', '보건·의료', '환경·에너지']],
    [/^(?:게임|애니메이션|웹툰|만화|음악|출판|캐릭터|방송)$/, ['문화·콘텐츠·관광', '정보통신(IT·SW)', '제조업', '전문·과학·기술서비스']]
  ];
  function otherIndustry(k, c, title) {
    const raw = k.industries_include || [];
    if (!raw.length || !c.ind || c.ind === '기타 서비스' || !productList(c).length || k.confidence === 'low') return false;
    const proof = (k.evidence || []).filter((e) => e.field === 'industries_include').map((e) => e.quote).join(' ');
    if (/우대|가점|우선|전\s*업종|모든\s*업종|업종\s*(?:무관|제한\s*없)|희망|예정|진출/.test(proof + ' ' + raw.join(' '))) return false;
    const words = fitTerms(c.products), seen = productText([title, ...raw].join(' '));
    if (words.some((w) => seen.includes(w))) return false;
    return raw.every((x) => { const row = TARGET_INDS.find(([p]) => p.test(productText(x))); return !!row && !row[1].includes(c.ind); });
  }
  // 대상이 개인·농어업인·예비창업자뿐이고, 이 회사가 그중 어느 것도 될 수 없을 때(기관·단체는 회사도 해당할 수 있어 제외하지 않는다)
  function otherTarget(k, c) {
    const t = k.targets || [], known = ['개인', '농어업인', '예비창업자'];
    if (!t.length || !c.type || !t.every((x) => known.includes(x)) || k.confidence === 'low') return false;
    if (t.some((x) => x === '개인' ? c.type !== '법인' : x === '농어업인' ? !c.ind || c.ind === '농림·어업·식품' : false)) return false;
    const proof = [...(k.other_required || []), ...(k.evidence || []).filter((e) => e.field === 'targets').map((e) => e.quote)].join(' ');
    return !/기업|법인|사업자|업체|회사/.test(proof);
  }
  function judge(n, c) {
    const d = n.data || {}, k = d.cond;
    const pass = [], fail = [], ask = [], note = [], size = smeSize(c);
    const extras = (k && k.other_required || []).filter((x) => {
      const kind = requirement(x);
      if (kind === 'sme') { if (size.state !== 'ok') return true; note.push(SME_NOTE); return false; }
      if (kind === 'common') note.push('신청 전 확인 — ' + x);
      else if (kind === 'info') note.push('안내 — ' + x);
      return kind === 'ask';
    });
    // 지역: 전국 태그보다 명시적인 신청자 소재지 근거를 확인한다.
    if (!rules.has(n)) rules.set(n, regionRule(n));
    const rr = rules.get(n), regs = rr.regions;
    if (rr.issue) ask.push(rr.issue);
    if (!regs.length) { if (!rr.issue) pass.push('지역: 전국 대상'); }
    else if (!c.region) ask.push('소재지(대상 지역: ' + regs.join('·') + ')');
    else if (regs.includes(c.region)) {
      pass.push('지역: ' + c.region);
      if (rr.detail && !rr.issue) {
        if (k && k.confidence !== 'low' && provinceOnly(rr.detail, c.region, rr)) {
          // 시도 조건은 입력으로 해결해도, 남은 신청 자격을 통과로 간주하지 않는다.
          extras.forEach((x) => ask.push('추가 신청 자격 — ' + x));
        } else ask.push('세부 지역 — ' + rr.detail);
      }
    } else if (!rr.conflict && !rr.conditional) fail.push('지역: ' + regs.join('·') + ' 기업 대상');
    else if (!rr.issue) ask.push('신청자 소재지 조건을 원문에서 확인');
    if (!k) { ask.push('공고 조건을 아직 정리하지 못했습니다. 원문을 확인하세요.'); return { pass, fail, ask, note, bucket: fail.length ? 'no' : 'check', checkGroup: 'source' }; }
    // 대상 유형
    const t = k.targets || [];
    const biz = ['중소기업', '소상공인', '중견기업', '창업기업', '사회적경제기업'];
    if (t.length) {
      if (!c.type && t.length === 1 && t[0] === '예비창업자') ask.push('사업자 형태 확인 — 예비창업자만');
      else if (c.type === '예비') { if (t.includes('예비창업자')) pass.push('대상: 예비창업자 가능'); else if (t.includes('개인')) ask.push('개인 대상 공고의 예비창업자 신청 가능 여부'); else fail.push('대상: ' + t.join('·')); }
      else if (t.includes('중소기업') && size.state === 'ok') { pass.push('대상: 중소기업(추정 — ' + size.text + ')'); note.push(SME_NOTE); }
      else if (t.includes('중소기업') && size.state === 'unknown') ask.push('연매출(중소기업 여부 확인)');
      else if (t.includes('중소기업')) ask.push('기업 유형 확인 — ' + t.join('·') + ' · ' + size.text + '라 중소기업확인서 확인 필요');
      else if (t.some((x) => biz.includes(x) && x !== '소상공인')) ask.push('기업 유형 확인 — ' + t.join('·'));
      else if (t.includes('소상공인')) {
        const lim = /제조|건설|운수/.test(c.ind) ? 10 : 5;
        if (!c.ind) ask.push('업종(소상공인 근로자 수 기준 확인)');
        else if (t.length > 1) ask.push('대상 유형 — ' + t.join('·'));
        else if (c.emp == null) ask.push('소상공인 해당 여부(상시 근로자 ' + lim + '명 미만 등 — 원문 확인)');
        else if (c.emp >= lim) fail.push('대상: 소상공인(상시 근로자 ' + lim + '명 미만)');
        else ask.push('소상공인 해당 여부(매출·업종 등 원문 기준 확인)');
      }
      else if (t.every((x) => ['기관·대학', '단체·협회'].includes(x))) fail.push('대상: 기관·단체만 신청');
      else if (t.length === 1 && t[0] === '예비창업자') fail.push('대상: 예비창업자만');
      else if (t.length === 1 && t.includes('농어업인') && c.ind && c.ind !== '농림·어업·식품') fail.push('대상: 농어업인');
      else if (otherTarget(k, c)) fail.push('대상: ' + t.join('·') + '만');
      else ask.push('대상 유형 — ' + t.join('·'));
    }
    // 업력
    if (k.biz_age_max_years != null || k.biz_age_min_years != null) {
      const { min, max, strict, note, proof, label: rng } = ageTerms(k);
      const age = ageRange(c.est, S.day || today());
      const meets = months => (min == null || months >= 12 * min) && (max == null || (strict ? months < 12 * max : months <= 12 * max));
      if (note) ask.push(note + '을 원문에서 확인 — ' + (proof || rng));
      else if (c.type === '예비') { ask.push('예비창업자의 업력 조건 확인 — ' + rng); }
      else if (age == null) ask.push('설립일(업력 ' + rng + ')');
      else if (meets(age[0]) !== meets(age[1])) ask.push('업력 경계에 해당합니다. 정확한 개업일 확인 — ' + rng);
      else if (!meets(age[0])) fail.push('업력: ' + rng);
      else pass.push('업력: ' + rng);
    }
    // 근로자 수
    if (k.employees_min != null || k.employees_max != null) {
      const rng = (k.employees_min != null ? k.employees_min + '명 이상 ' : '') + (k.employees_max != null ? k.employees_max + '명 이하' : '');
      if (c.emp == null) ask.push('상시 근로자 수(' + rng + ')');
      else if ((k.employees_min != null && c.emp < k.employees_min) || (k.employees_max != null && c.emp > k.employees_max)) fail.push('근로자 수: ' + rng);
      else pass.push('근로자 수: ' + rng);
    }
    // 매출
    if (k.revenue_min_eok != null || k.revenue_max_eok != null) {
      const { min, max, strict, aboveZero, proof, label: rng } = revenueTerms(k);
      if (/평균|심사\s*생략|예외|이상\s*초과/.test(proof)) ask.push('매출 산정 방식과 예외를 원문에서 확인 — ' + proof);
      else if (c.rev == null) ask.push('연매출(' + rng + ')');
      else if ((aboveZero && c.rev <= 0) || (min != null && c.rev < min) || (max != null && (strict ? c.rev >= max : c.rev > max))) fail.push('매출: ' + rng);
      else pass.push('매출: ' + rng);
    }
    // 대표자
    if (k.ceo_age_max != null) {
      if (c.ceo == null) ask.push('대표자 나이(만 ' + k.ceo_age_max + '세 이하)');
      else if (c.ceo > k.ceo_age_max) fail.push('대표자 나이: 만 ' + k.ceo_age_max + '세 이하');
      else pass.push('대표자 나이 조건 충족');
    }
    if (k.ceo_female_only) {
      if (c.female === 'yes' || c.female === true) pass.push('여성 대표');
      else if (c.female === 'no') fail.push('여성 대표 기업만');
      else ask.push('여성 대표 여부 확인');
    }
    // 인증
    (k.certs_required || []).forEach((x) => { if ((c.certs || []).some((y) => String(x).replace(/\s/g, '') === String(y).replace(/\s/g, ''))) pass.push('인증: ' + x); else ask.push('필수 인증 — ' + x); });
    // 업종
    const words = INDS[c.ind] || [];
    const hit = (arr) => (arr || []).filter((x) => words.some((w) => String(x).includes(w)));
    const products = productList(c);
    const oldExcluded = c.ind ? hit(k.industries_exclude) : [];
    if (!products.length && oldExcluded.length) {
      const broad = oldExcluded.filter(x => broadMatch(x, c.ind));
      if (broad.length && !industryEvidenceExtra(k, 'industries_exclude').length) fail.push('제외 업종: ' + broad.join('·'));
      else ask.push('제외 업종의 실제 영위 여부 — ' + oldExcluded.join('·'));
    }
    if (products.length && (k.industries_exclude || []).length) {
      const excluded = productIndustry(k, c, 'industries_exclude');
      if (excluded.matched) {
        if (excluded.extra.length) ask.push('제외 업종의 세부 범위 확인 — ' + excluded.extra.join(' / '));
        else fail.push('제외 업종: ' + excluded.proofs.map((p) => p.target + ' ↔ ' + p.product).join(' · '));
      } else ask.push('제외 업종의 실제 영위 여부 — ' + k.industries_exclude.join('·'));
    }
    if (!products.length && (k.industries_exclude || []).length && !oldExcluded.length) ask.push('제외 업종 해당 여부 확인 — ' + k.industries_exclude.join('·'));
    if ((k.industries_include || []).length) {
      if (!c.ind) ask.push('업종(대상: ' + k.industries_include.slice(0, 4).join('·') + ')');
      else {
        /* 넓은 업종(예: '제조업')과 맞을 때만 통과. 세부 품목·기술 조건은 설계사가 확인하도록 '확인 필요'로 둔다. */
        const broad = k.industries_include.filter(x => broadMatch(x, c.ind));
        const exact = { '제조업': '제조업', '건설업': '건설업', '도소매업': '도·소매업', '도·소매업': '도·소매업', '정보통신업': '정보통신(IT·SW)', '운수업': '운수·물류', '교육서비스업': '교육서비스' };
        const onlyBroad = k.industries_include.map((x) => exact[String(x).trim()]);
        if (c.ind && onlyBroad.length && onlyBroad.every(Boolean) && !onlyBroad.includes(c.ind)) fail.push('업종: ' + k.industries_include.join('·') + ' 대상');
        else if (otherIndustry(k, c, d.title)) fail.push('업종: ' + k.industries_include.slice(0, 4).join('·') + ' 대상');
        else if (broad.length === k.industries_include.length && !industryEvidenceExtra(k, 'industries_include').length) pass.push('업종: ' + broad.join('·'));
        else {
          const detail = products.length ? productIndustry(k, c, 'industries_include') : null;
          if (detail && detail.matched) {
            pass.push('업종: ' + detail.proofs.map((p) => p.target + ' ↔ ' + p.product).join(' · '));
            detail.extra.forEach((x) => ask.push('업종 근거의 추가 조건 — ' + x));
            extras.forEach((x) => ask.push('추가 신청 자격 — ' + x));
          } else ask.push('업종 해당 여부 — 대상: ' + k.industries_include.slice(0, 4).join('·') + (products.length ? '' : ' · 주요 제품·서비스 입력 시 판정 가능'));
        }
      }
    }
    if (/(운영|수행|전문|주관|멘토|협력|위탁|보육)\s*기관|기관\s*모집|(심사|평가|자문)\s*위원|(멘토|강사|전문가|컨설턴트)\s*(모집|풀|위촉)/.test(d.title || '')) ask.push('기관·전문가를 모집하는 공고일 수 있음 — 일반 기업 지원인지 원문 확인');
    const formClauses = [...(k.other_required || []), ...(k.evidence || []).filter((e) => e.field === 'targets').map((e) => e.quote)]
      .filter((x) => /(?:지원|신청|모집)\s*대상|대상\s*[:：]|만\s*(?:신청|지원|모집)|(?:지원|신청)\s*(?:불가|가능|자격)|사업자(?:이어야|여야)/.test(x)
        && !/모바일|온라인|방문|접수|서류|제출|등기부|등록증|인증서|협회|협·단체|협ㆍ단체|단체|비영리|우대|가점|컨소시엄|전환|예정|또는|법인.{0,20}(?:및|[·ㆍ,/]).{0,20}개인|개인.{0,20}(?:및|[·ㆍ,/]).{0,20}법인/.test(x));
    if (!['법인', '개인', '예비'].includes(c.type) && formClauses.some((x) => /법인|개인사업자/.test(x))) ask.push('사업자 형태 확인');
    if (c.type === '법인' && formClauses.some((x) => /개인사업자(?:만|에 한함|에 한정)/.test(x))) fail.push('사업자 형태: 개인사업자만 신청');
    if (c.type === '개인' && formClauses.some((x) => /법인(?:사업자|기업)?(?:만|에 한함|에 한정)|국내\s*법인사업자|개인사업자.{0,8}지원\s*불가/.test(x))) fail.push('사업자 형태: 법인만 신청');
    extras.forEach((x) => ask.push('추가 신청 자격 — ' + x));
    if (!(k.evidence || []).some((e) => e.quote)) ask.push('신청 자격의 원문 근거 확인');
    if (k.confidence === 'low') ask.push('공고 조건 정리가 불확실합니다. 원문을 꼭 확인하세요.');
    const result = { pass, fail, ask: [...new Set(ask)], note: [...new Set(note)], bucket: fail.length ? 'no' : (ask.length ? 'check' : 'ok') };
    result.checkGroup = reviewGroup(result, k); return result;
  }
  /* ---------- '우리 회사와 맞는 순' 재료 (2026-12-21 법인영업 검수 제안 8) ----------
     판정(judge)과 묶음은 바꾸지 않는다. 같은 묶음 안에서 보여 주는 순서만 정하고, 공고를 지우거나 빼지 않는다. */
  // 어느 회사·어느 공고에나 붙는 말. 판정기가 '흔한 말'로 보는 낱말(PRODUCT_GENERIC)도 함께 뺀다.
  const FIT_STOP = /^(?:제조|가공|생산|도매|소매|도소매|판매|유통|서비스|기타|일반|사업|관련|전문|제품|상품|용품|운영|그외|지원|관리|공급|산업|분야|각종)$/;
  // 정렬에만 쓰는 낱말 묶음: 사업자등록증의 종목 낱말 → 공고가 흔히 쓰는 말. 판정에는 쓰지 않는다.
  const FIT_FAMILIES = [...PRODUCT_FAMILIES,
    [['겉옷', '속옷', '의복', '의류', '봉제', '셔츠', '정장', '한복', '니트', '패션', '섬유'], ['의류', '패션', '섬유', '봉제']],
    [['전자상거래', '통신판매', '쇼핑몰', '온라인쇼핑'], ['전자상거래', '쇼핑몰', '이커머스', '온라인판로', '온라인판매', '온라인쇼핑', '온라인마케팅', '라이브커머스']],
    [['식육', '식료품', '식자재', '즉석', '농산물', '수산물', '축산물'], ['식품']],
    [['화장품'], ['코스메틱']]
  ].map(([terms, parents]) => [new Set(terms.map(productText)), parents.map(productText)]);
  // 종목·제품 글에서 낱말만 고른다. 쉼표뿐 아니라 ' · ', '/', 괄호로 나뉜 값(서류에서 읽은 종목)도 받는다.
  function fitTerms(...parts) {
    const out = new Set();
    const text = parts.filter((x) => typeof x === 'string').join(' ').slice(0, 600).normalize('NFKC').toLocaleLowerCase();
    for (const raw of text.split(/[^0-9a-z가-힣]+/)) {
      let w = raw.replace(/(?:사업|업)$/, '');
      for (let i = 0; i < 3; i++) w = w.replace(/(?:제조|가공|생산|판매|도매|소매|도소매|유통)$/, '');
      // 한 글자, 숫자, 짧은 영문(it·ai 등은 다른 낱말 속에 섞여 나온다), 어느 회사에나 붙는 말은 버린다.
      if (w.length < 2 || FIT_STOP.test(w) || PRODUCT_GENERIC.test(w) || /^\d+$/.test(w) || (/^[0-9a-z]+$/.test(w) && w.length < 4)) continue;
      out.add(w);
      FIT_FAMILIES.forEach(([terms, parents]) => { if (terms.has(w)) parents.forEach((p) => out.add(p)); });
    }
    return [...out];
  }
  // c: 판정에 쓰는 회사 조건 그대로. more.item: 고객 정보의 종목(있을 때만).
  function fitProfile(c, more = {}) {
    return { region: c.region || '', type: c.type || '', ind: c.ind || '',
      district: String(c.district || '').split(/\s+/).filter((x) => /[시군구]$/.test(x)),
      words: fitTerms(c.products, more.item) };
  }
  const PERSONAL_TARGETS = ['개인', '농어업인', '예비창업자'];
  const PROVINCE_WORD = new RegExp('^(?:' + REGIONS.map((r) => r + '(?:특별시|광역시|특별자치시|특별자치도|시|도)?|' + REGION_ALIASES[r]).join('|') + ')$');
  const TOWN_STOP = /^(?:도시|상시|수시|전시|임시|연구|가구|기구|완구|도구|인구)$/;
  const fitTexts = new WeakMap();
  function fit(n, j, w) {
    const d = n.data || {}, k = d.cond || {};
    if (!rules.has(n)) rules.set(n, regionRule(n));
    const rr = rules.get(n), declared = rr.regions || [];
    const head = String(d.title || '').match(/^\[([^\]]+)\]\s*(\S*)/);
    const heading = regionNames(head && head[1]);
    const tags = [...(d.regions || []), ...(k.regions || [])];
    // 판정기가 정한 대상 지역이 있으면 그것을, 없으면 제목 머리와 수집 태그의 지역을 본다.
    const named = declared.length ? declared : [...new Set([...heading, ...regionNames(tags.join(' '))])];
    const national = tags.includes('전국');
    let far = false, tier = 0, local = 2; // local: 0 우리 시·군·구, 1 우리 시·도, 2 전국
    if (named.length) {
      if (!w.region) tier = 1;
      else if (named.includes(w.region)) {
        local = 1;
        // 제목이 '[경기] 부천시 …'처럼 시·군·구 이름으로 시작하고 기관·세부지역에도 그 이름이 있으면 그 시·군·구의 공고로 본다.
        const place = [d.agency, d.executor, k.region_detail].join(' ');
        const towns = head && heading.includes(w.region) && /^[가-힣ㆍ·]+[시군구]$/.test(head[2]) && !PROVINCE_WORD.test(head[2])
          ? head[2].split(/[ㆍ·]/).map((t) => t.replace(/특례시$/, '시')) : [];
        const real = towns.length && towns.every((t) => !TOWN_STOP.test(t) && place.includes(t.length > 2 ? t.slice(0, -1) : t));
        if (real && w.district.length) {
          if (towns.some((t) => w.district.includes(t))) local = 0;
          else far = true;
        }
      } else if (!declared.length && (national || rr.open)) tier = 1; // 제목은 다른 지역인데 태그·근거는 전국: 어느 쪽인지 몰라 중간에 둔다
      else far = true;
    } else if (rr.issue && !rr.assumed && !national) tier = 1; // 지역을 알 수 없는 공고
    // 대상이 개인·농어업인·예비창업자뿐이고 이 회사가 그중 어느 것도 될 수 없을 때.
    const t = k.targets || [];
    const possible = (x) => x === '개인' ? w.type !== '법인' : x === '예비창업자' ? (!w.type || w.type === '예비') : (!w.ind || w.ind === '농림·어업·식품');
    if (t.length && t.every((x) => PERSONAL_TARGETS.includes(x)) && !t.some(possible)) far = true;
    // 낱말 겹침: 3 제목 · 2 대상 업종 칸이나 요약 · 1 업종이 맞음 · 0 업종 조건 없음 · -1 다른 업종만 적힘
    // 기관 이름과 태그는 보지 않는다('대한무역투자진흥공사'의 무역, '농림축산식품부'의 식품처럼 회사와 무관하게 걸린다).
    // 두 글자 낱말은 다른 말 속에 섞여 나오기 쉬워(임대차·탄소섬유) 요약에서는 세지 않는다.
    const include = k.industries_include || [];
    if (!fitTexts.has(n)) fitTexts.set(n, [d.title, include.join(' '), [d.summary, k.summary].join(' ')].map(productText));
    const [title, target, summary] = fitTexts.get(n);
    let match = 0;
    if (w.words.some((x) => title.includes(x))) match = 3;
    else if (w.words.some((x) => target.includes(x) || (x.length > 2 && summary.includes(x)))) match = 2;
    else if ((j && j.pass.some((x) => /^업종:/.test(x))) || include.some((x) => broadMatch(x, w.ind))) match = 1;
    else if (include.length && w.ind && !include.some((x) => (INDS[w.ind] || []).some((word) => String(x).includes(word)))) match = -1;
    return { far, tier, match, local };
  }
  function evaluate(c) {
    const want = new Set(c.want);
    // 불러온 고객의 시·군·구는 시·도를 그대로 둔 동안에만 정렬에 쓴다.
    let district = '';
    try { const saved = S.imported && JSON.parse(S.imported.profile); if (saved && saved.region === c.region) district = saved.district; } catch (_) { /* 시·군·구 없이 정렬 */ }
    const words = fitProfile({ ...c, district });
    return S.notices.map((n) => {
      const j = judge(n, c);
      const types = (n.data.cond && n.data.cond.support_types) || [];
      const score = (types.some((x) => want.has(x)) ? 2 : 0) + (j.pass.length * 0.1) - (j.ask.length * 0.05);
      return { n, j, score, types, fit: fit(n, j, words) };
    });
  }
  function run(scroll, keepFilter = false) {
    const c = company();
    if (R.containsRRN(c.name) || R.containsRRN(c.products)) {
      $('b2-device-note').textContent = '회사 이름과 제품·서비스에서 주민번호를 지워 주세요.';
      showConditions(true); $('b2-advanced').open = true;
      $(R.containsRRN(c.name) ? 'f-name' : 'f-products').focus();
      return;
    }
    S.pendingSearch = !S.loaded;
    S.pendingScroll = S.pendingSearch && scroll;
    if (S.loaded) { S.res = evaluate(c); S.company = c; }
    syncCustomerAction();
    if (!S.imported && !S.fromDart) {
      try { localStorage.setItem(LS, JSON.stringify(c)); }
      catch (_) { $('b2-device-note').textContent = '기기에 저장하지 못했어요. 이번 화면에서만 유지됩니다.'; }
    }
    if (!S.loaded) { if (S.loading) $('b2-data-info').textContent = '공고를 불러온 뒤 검색합니다.'; return; }
    if (!keepFilter) S.bucket = 'all';
    document.querySelectorAll('.b2-buckets [data-bucket]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.bucket === S.bucket)));
    $('b2-company-name').textContent = c.name || '직접 입력한 회사';
    $('b2-company-summary').textContent = [c.region, easyLabel(c.ind), c.est && c.est.replace(/-/g, '.') + (c.est === S.dart?.est ? ' 설립' : ' 개업'), c.emp != null && c.emp + '명'].filter(Boolean).join(' · ');
    const keepOpen = !scroll && (!$('b2-result').hidden || $('b2-fields').contains(document.activeElement)) && !$('b2-fields').hidden;
    $('b2-result').hidden = false; showConditions(keepOpen);
    renderQuestions(); renderList(); renderCatalog();
    if (scroll) {
      if (S.dart) window.B2BCorpInfo?.collapse();
      const title = $('b2-result-title'), fold = $('b2-fold'), first = $('b2-list').firstElementChild;
      const fits = !fold.hidden && first && first.getBoundingClientRect().bottom - fold.getBoundingClientRect().top
        + parseFloat(getComputedStyle(fold).scrollMarginTop) <= window.innerHeight;
      title.focus({ preventScroll: true });
      (fits ? fold : title).scrollIntoView({ block: 'start' });
    }
  }

  function renderQuestions() {
    const groups = new Map(), skipped = S.skippedQuestions || new Set();
    (S.res || []).filter(r => r.j.bucket === 'check').forEach(r => r.j.ask.forEach(ask => {
      const q = questionFor(ask);
      if (!q || skipped.has(q.key)) return;
      if (!groups.has(q.key)) groups.set(q.key, { ...q, notices: new Set() });
      groups.get(q.key).notices.add(r.n.id);
    }));
    S.questions = [...groups.values()].sort((a, b) => b.notices.size - a.notices.size).slice(0, 3);
    $('b2-questions').innerHTML = S.questions.length ? S.questions.map((q, index) => {
      const choices = q.cert || q.field === 'f-female';
      return `<section class="b2-question" data-question="${index}"><div><strong>${esc(q.label)}</strong><span class="b2-hint">답하면 ${q.notices.size.toLocaleString()}건 다시 판정</span>${q.cert ? `<span class="b2-hint">${esc(CERT_HELP[q.cert])}</span>` : ''}</div><div class="b2-answer-buttons" role="group" aria-label="${esc(q.label)}">${choices ? '<button type="button" class="work-button" data-answer="yes">예</button><button type="button" class="work-button" data-answer="no">아니오</button>' : `<button type="button" class="work-button" data-answer="input">답 입력</button>`}<button type="button" class="work-button" data-answer="unknown">모름</button></div><div class="b2-question-value" hidden></div></section>`;
    }).join('') : '';
  }
  function applyAnswer(q, value) {
    S.edited = true;
    if (q.cert) {
      const input = [...$('f-certs').querySelectorAll('input')].find(x => x.value === q.cert);
      input.checked = value === 'yes';
      S.absentCerts ||= new Set();
      if (input.checked) S.absentCerts.delete(q.cert);
      else S.absentCerts.add(q.cert);
    } else $(q.field).value = value;
    (S.skippedQuestions ||= new Set()).add(q.key);
  }

  function answerForm(box, q, submitText, apply) {
    const form = document.createElement('form'), label = document.createElement('label');
    const original = $(q.field);
    const control = q.cert ? document.createElement('select') : original.cloneNode(true);
    control.removeAttribute('id'); control.removeAttribute('aria-describedby');
    control.className = 'pa-in'; control.required = true;
    if (q.cert || q.field === 'f-female') {
      control.innerHTML = '<option value="">고르기</option><option value="yes">예</option><option value="no">아니오</option>';
    } else control.value = '';
    label.className = 'b2-f';
    label.textContent = q.cert ? q.cert : ({ 'f-rev': '연매출 (억 원)', 'f-emp': '근로자 수 (명)', 'f-ceo': '대표자 나이 (세)' })[q.field] || original.closest('label').querySelector('span').firstChild.textContent.trim(); // '(생략 가능)' 표시는 빼고 항목 이름만 쓴다
    label.append(control);
    const submit = document.createElement('button');
    submit.type = 'submit'; submit.className = 'g-btn g-btn--pri'; submit.textContent = submitText;
    form.append(label, submit); box.replaceChildren(form); box.hidden = false;
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      if (form.reportValidity() && control.value.trim()) apply(control.value.trim());
    });
    control.focus();
  }

  function bindQuestions() {
    $('b2-questions').addEventListener('click', e => {
      const button = e.target.closest('[data-answer]'); if (!button) return;
      const row = button.closest('[data-question]'), q = S.questions[Number(row.dataset.question)];
      function apply(value) {
        const before = new Map(S.res.map(r => [r.n.id, r.j]));
        if (value === 'unknown') (S.skippedQuestions ||= new Set()).add(q.key);
        else applyAnswer(q, value);
        run(false);
        const reduced = S.res.reduce((sum, r) => sum + Math.max(0, before.get(r.n.id).ask.length - r.j.ask.length), 0);
        const changed = S.res.filter(r => before.get(r.n.id).bucket !== r.j.bucket).length;
        $('b2-question-status').textContent = value === 'unknown' ? '나중에 확인할 수 있도록 조건을 그대로 두었습니다.' :
          q.cert && value === 'no' ? '인증·실적이 없으면 원문 확인이 남습니다.' :
          `답을 반영했습니다. 확인 항목 ${reduced}개 감소 · 판정 변경 ${changed}건`;
        $('b2-question-status').tabIndex = -1; $('b2-question-status').focus({ preventScroll: true });
      }
      if (button.dataset.answer === 'input') answerForm(row.querySelector('.b2-question-value'), q, '답 반영하기', apply);
      else apply(button.dataset.answer);
    });
  }

  function bindCardQuestions(list, getCustomer) {
    list.addEventListener('click', e => {
      if (e.target.closest('[data-register-company]')) return registerCompany();
      const share = e.target.closest('[data-public-link]');
      if (share) return shareNotice(share);
      const button = e.target.closest('[data-question-field],[data-proof]');
      if (!button) return;
      const item = button.closest('.b2-item');
      if (button.hasAttribute('data-proof')) {
        item.querySelector('.b2-more-info').open = true;
        const evidence = item.querySelector('.b2-evidence');
        evidence.open = true;
        evidence.querySelector('summary').focus();
        return;
      }
      const box = item.querySelector('.b2-question-value');
      button.setAttribute('aria-expanded', String(box.hidden));
      if (!box.hidden) { box.hidden = true; return; }
      const field = button.dataset.questionField, cert = button.dataset.cert;
      const q = { field, cert, key: cert ? 'cert:' + cert : field };
      answerForm(box, q, getCustomer ? '찾기에서 다시 판정' : '다시 판정', value => {
        if (item.querySelector('[data-saved-customer]')?.value) return answerComparison(item, q, value);
        if (!S.loaded) {
          box.textContent = S.noticeError ? '공고를 불러오지 못했어요. 위에서 다시 시도해 주세요.' : '공고를 불러오는 중입니다. 잠시 후 다시 입력해 주세요.';
          return;
        }
        if (getCustomer) {
          const customer = getCustomer();
          if (S.imported?.id !== customer.id) {
            if (!beginChange()) return;
            useProfile(customer.company, customer.id);
          } else window.B2BCorpInfo?.reset();
        }
        const sameView = list.id === 'b2-list';
        if (!sameView) { $('b2-q').value = ''; $('b2-tab-find').click(); }
        applyAnswer(q, value);
        run(false, sameView);
        const result = S.res.find(r => r.n.id === item.dataset.id);
        const feedback = $('b2-answered');
        feedback.textContent = (result ? `${result.n.data.title} · ${R.labels[R.group(result.j)]}` : '현재 목록에 없는 공고입니다.') +
          ($('b2-customer-select').value ? ' · 이번 검색에만 반영했습니다. 저장된 고객 정보는 그대로입니다.' : '');
        feedback.focus();
      });
    });
  }

  /* ---------- 결과 그리기 ---------- */
  function qualifications(k) {
    const age = ageTerms(k), revenue = revenueTerms(k);
    const range = (min, max, unit) => [min != null ? min + unit + ' 이상' : '', max != null ? max + unit + ' 이하' : ''].filter(Boolean).join(' · ');
    const rows = [
      ['신청 대상', (k.targets || []).join(' · ')], ['세부 지역', k.region_detail],
      ['업력·경력', age.note && age.proof || age.label],
      ['상시 근로자', range(k.employees_min, k.employees_max, '명')],
      ['연매출', /평균|이상\s*초과/.test(revenue.proof) ? revenue.proof : revenue.label],
      ['대상 업종', (k.industries_include || []).join(' · ')], ['제외 업종', (k.industries_exclude || []).join(' · ')],
      ['대표자 조건', [k.ceo_age_max != null ? '만 ' + k.ceo_age_max + '세 이하' : '', k.ceo_female_only ? '여성 대표' : ''].filter(Boolean).join(' · ')],
      ['필수 인증', (k.certs_required || []).join(' · ')], ['추가 자격', (k.other_required || []).join(' / ')]
    ].filter((r) => r[1]);
    return rows.length ? `<dl class="b2-qualification">${rows.map(([title, value]) => `<dt>${esc(title)}</dt><dd>${esc(value)}</dd>`).join('')}</dl>` : '<p class="b2-hint">신청 자격은 공고 원문에서 확인하세요.</p>';
  }
  function hasCompany(c) {
    return !!(c && (c.region || c.ind || productList(c).length || c.type || c.est || c.emp != null || c.rev != null || c.ceo != null || c.female === 'yes' || c.female === 'no' || (c.certs || []).length));
  }
  // '지원사업 찾기'에 쓸 조건을 하나라도 골랐는지. 회사 이름만으로는 공고를 가릴 수 없고, 관심 분야는 순서에 반영되므로 조건으로 센다.
  function hasCondition(c) {
    return hasCompany(c) || !!(c && (c.want || []).length);
  }
  function deadlineLabel(n) {
    const { label, deadline } = n.schedule;
    return `<span>${esc(label)}</span>${deadline ? `<time datetime="${esc(deadline)}">${esc(deadline.replace(/-/g, '.'))} 마감</time>` : ''}`;
  }
  function checkpoints(j, customer) {
    const q = j.ask.map(questionFor).find(Boolean);
    let prompt;
    if (q) prompt = q.label;
    else {
      const ask = j.ask[0];
      if (/^기업 유형 확인|^대상 유형/.test(ask)) prompt = `지원 대상(${ask.split(' — ')[1]})에 해당하나요?`;
      else if (/^세부 지역|^지역별 세부 조건/.test(ask)) prompt = '사업장이 공고의 세부 지역 조건을 충족하나요?';
      else if (/^소상공인 해당/.test(ask)) prompt = '매출과 업종도 소상공인 기준에 맞나요?';
      else if (/^기관·전문가/.test(ask)) prompt = '일반 기업도 신청할 수 있는 공고인가요?';
      else if (/^추가 신청 자격/.test(ask)) prompt = '다음 자격을 갖췄나요? ' + ask.replace(/^추가 신청 자격 — /, '');
      else prompt = ask;
    }
    return `<div class="b2-checkpoints"><span>${esc(prompt)}</span>
      ${q ? `<button type="button" data-question-field="${q.field}" data-cert="${esc(q.cert)}" aria-expanded="false">답 입력</button>` :
        '<button type="button" data-proof>원문 근거</button>'}
      ${q && customer ? '<small class="b2-hint">저장한 고객 정보는 유지됩니다.</small>' : ''}
      ${q ? '<div class="b2-question-value" hidden></div>' : ''}</div>`;
  }
  // 파일별 다운로드 주소는 받지 않는다. 복사·공유도 공고의 공개 원문 주소만 사용한다.
  function noticeFiles(d) {
    const groups = { body: [], attach: [] };
    for (const file of Array.isArray(d.files) ? d.files : []) {
      if (!['body', 'attach'].includes(file?.kind) || typeof file.name !== 'string') continue;
      const name = file.name.trim();
      if (!name || /[/\\?\x00]/.test(name)) continue;
      const ext = name.match(/\.([a-z0-9]{1,8})$/i)?.[1].toUpperCase() || '형식 미상';
      groups[file.kind].push(`<li><span>${ext}</span><bdi>${esc(name)}</bdi></li>`);
    }
    const files = [['body', '공고문'], ['attach', '첨부']].map(([kind, title]) =>
      groups[kind].length ? `<p class="b2-sub">${title}</p><ul class="b2-files">${groups[kind].join('')}</ul>` : '').join('');
    const url = noticeURL(d.url);
    const original = link(url, files ? '기업마당 원문에서 내려받기 ↗' : '원문에서 첨부 확인 ↗');
    const controls = url ? `<button type="button" class="b2-text-button" data-public-link="copy">원문 링크 복사</button>
      ${typeof window.navigator?.share === 'function' ? '<button type="button" class="b2-text-button" data-public-link="share">원문 공유</button>' : ''}
      <span class="b2-hint" role="status"></span>` : '';
    return `${files}<div class="b2-links" data-original="${esc(url)}">${original}${link(d.apply_url, '신청 사이트 ↗')}${controls}</div>`;
  }
  async function shareNotice(button) {
    const box = button.closest('.b2-links'), status = box.querySelector('[role="status"]');
    const url = noticeURL(box.dataset.original);
    if (!url) return;
    status.textContent = '';
    try {
      if (button.dataset.publicLink === 'share') await navigator.share({ url });
      else { await navigator.clipboard.writeText(url); status.textContent = '원문 주소를 복사했습니다.'; }
    } catch (e) {
      if (e.name !== 'AbortError') status.textContent = '원문 링크를 길게 누르거나 오른쪽 클릭해 주소를 복사하세요.';
    }
  }
  function card(r, opts = {}) {
    const n = r.n, d = n.data || {}, k = d.cond || {}, j = r.j;
    const saved = S.saved.has(n.id), closed = n.schedule.kind === 'closed';
    const area = catalog.areas(d).join('·');
    const meta = [R.agency(d), k.region_assumed || (k.region_basis === 'implied' && area === '전국') ? '전국 추정' : k.region_basis === 'implied' ? area + ' 관내 추정' : area, d.field,
      opts.catalog && catalog.targets(k)[0] === catalog.unknown && '대상 확인 필요'].filter(Boolean).join(' · ');
    const ev = (k.evidence || []).map((e) => `<li><span class="b2-ev-f">${esc(fieldName(e.field))}</span> “${esc(e.quote)}”</li>`).join('');
    const reasons = j ? [...j.fail.map((x) => `<li class="is-no">${esc(x)}</li>`), ...j.ask.map((x) => `<li class="is-ask">${esc(x)}</li>`), ...j.pass.map((x) => `<li class="is-ok">${esc(x)}</li>`), ...(j.note || []).map((x) => `<li>${esc(x)}</li>`)].join('') : '';
    const memo = S.memoDrafts.has(n.id) ? S.memoDrafts.get(n.id) : ((S.saved.get(n.id) || {}).memo || '');
    return `<li class="b2-item${opts.customer ? ' b2-item--customer' : ''}" data-id="${esc(n.id)}">
      ${opts.heading ? `<div class="b2-group-heading">${esc(opts.heading)}</div>` : ''}
      <div class="b2-row-main">
        <h3 class="b2-title">${link(noticeURL(d.url), d.title) || esc(d.title)}</h3>
        <p class="b2-meta">${esc(meta)}</p>
        ${opts.comparison || ''}
        <div class="b2-row-context">
          ${j ? `<span class="b2-verdict work-badge ${j.bucket === 'ok' ? 'work-badge--green' : R.group(j) === 'near' ? 'work-badge--blue' : ''}" title="회사 조건을 비교한 사전 검토 결과">${R.labels[R.group(j)]}</span>` : ''}
          <p class="b2-deadline${n.schedule.soon ? ' is-soon' : ''}">${deadlineLabel(n)}</p>
          ${opts.seen || (!opts.customer && j?.bucket === 'ok' && !closed ? '<span class="b2-read-slot"></span>' : '')}
        </div>
        ${!closed && j?.bucket === 'check' ? checkpoints(j, opts.customer || opts.comparing) : ''}
        ${!closed && j?.bucket === 'ok' && j.note?.length ? `<p class="b2-hint">신청 전 확인할 것 ${j.note.length}가지가 '자세히'에 있어요.</p>` : ''}
        ${opts.comparing && j?.bucket === 'no' ? `<p class="b2-checkpoints">${esc(j.fail[0])}</p>` : ''}
        <div class="b2-save-action"><button type="button" class="${opts.customer ? 'b2-star-text' : 'b2-star'}" ${opts.customer ? 'data-star-label' : ''} data-star="${esc(n.id)}" aria-pressed="${saved}" aria-label="관심 공고 ${saved ? '해제' : '저장'}" ${!S.savedReady || S.saving.has(n.id) ? 'disabled' : ''}>${opts.customer ? (saved ? '관심 해제' : '관심 저장') : starIcon}</button></div>
      </div>
      ${opts.action ? `<div class="bc-link-action">${opts.action}</div>` : ''}
      <details class="b2-more-info"><summary>자세히<span class="qa-sr"> · ${esc(d.title)}</span></summary>
        <h4 class="b2-full-title">${esc(d.title)}</h4><p class="b2-detail-meta">${esc(meta)}</p><p class="b2-facts">${typesOf(n).map((x) => `<span class="b2-tag">${esc(x)}</span>`).join('')}</p>
        ${!opts.customer && !opts.comparing && !S.imported ? `<div class="b2-notice-register"><strong>${esc(S.company?.name || S.dart?.name || '회사 조건')}</strong><button type="button" class="work-button" data-register-company>고객 등록</button></div>` : ''}
        <p class="b2-sub">지원 규모</p><p>${esc(k.support_amount || '원문 확인')}</p>
        <p class="b2-sub">신청기간과 접수 안내</p>
        <p>${esc(d.period || '원문 일정 확인')}${k.deadline_note && k.deadline_note !== d.period ? `<br>${esc(k.deadline_note)}` : ''}</p>
        ${reasons ? `<p class="b2-sub">기업 정보 기준 사전 검토</p><ul class="b2-reasons">${reasons}</ul>` : ''}
        <p class="b2-sub">신청 자격</p>${qualifications(k)}
        <details class="b2-evidence"><summary>공고 원문 근거</summary>${ev ? `<ul class="b2-ev">${ev}</ul>` : '<p class="b2-hint">정리된 근거 문장이 없습니다. 원문을 확인하세요.</p>'}</details>
        ${k.summary || d.summary ? `<p class="b2-sub">공고 요약</p><p>${esc(k.summary || d.summary)}</p>` : ''}
        ${d.apply_how ? `<p class="b2-sub">접수 방법</p><p>${esc(d.apply_how)}</p>` : ''}
        ${d.contact ? `<p class="b2-sub">문의처</p><p>${esc(d.contact)}</p>` : ''}
        ${noticeFiles(d)}
      </details>
      ${opts.memo ? `<div class="b2-memo"><label>공고 메모 <span class="b2-hint">내 계정에 저장 · 개인정보 제외</span><textarea class="pa-in" data-memo="${esc(n.id)}" maxlength="500" rows="2" placeholder="예) 세부 업종 확인 후 다음 상담에서 검토">${esc(memo)}</textarea></label><div class="b2-memo-actions"><button type="button" class="g-btn g-btn--ghost" data-memo-save="${esc(n.id)}">메모 저장</button><span data-memo-status role="status">${memo.length}/500자${S.memoDrafts.has(n.id) ? ' · 저장 전' : ''}</span></div></div>` : ''}
    </li>`;
  }
  function fieldName(f) {
    return ({ regions: '지역', region_detail: '세부지역', targets: '대상', biz_age_max_years: '업력', biz_age_min_years: '업력', employees_min: '근로자', employees_max: '근로자', revenue_min_eok: '매출', revenue_max_eok: '매출', industries_include: '업종', industries_exclude: '제외업종', ceo_age_max: '대표나이', ceo_female_only: '여성대표', certs_required: '인증', other_required: '기타자격', support_types: '지원내용', support_amount: '지원규모', deadline: '마감' })[f] || '근거';
  }
  function paintPage(id, rows, start) {
    const sort = id === 'b2-list' ? $('b2-sort').value : 'deadline';
    const html = rows.slice(start, start + S.PAGE).map((r, offset) => {
      const heading = R.heading(rows[start + offset - 1], r, sort, S.bucket === 'all');
      return card(r, { heading, catalog: id === 'b2-catalog-list' });
    }).join('');
    if (start) $(id).insertAdjacentHTML('beforeend', html);
    else $(id).innerHTML = html || '<li class="b2-empty">조건에 맞는 공고가 없습니다.</li>';
    window.B2BCustomers?.syncReadActions($(id));
  }
  function renderList(more) {
    if (!more) $('b2-answered').textContent = '';
    const q = $('b2-q').value.trim().toLocaleLowerCase(), start = more ? S.shown : 0;
    const { counts, list, visible } = R.results(S.res || [], q, S.bucket, $('b2-sort').value, start + S.PAGE);
    const check = counts.near + counts.source;
    Object.entries({ ...counts, check }).forEach(([key, value]) => { $('n-' + key).textContent = value.toLocaleString(); });
    $('b2-summary').textContent = Object.keys(counts).map(key => R.labels[key] + ' ' + counts[key] + '건').join(' · ');
    $('b2-result-label').textContent = [S.company?.name, R.labels[S.bucket] || (S.company?.name ? '지원사업' : '찾은 결과')].filter(Boolean).join(' ');
    $('b2-result-count').textContent = list.length.toLocaleString() + '건';
    paintPage('b2-list', visible, start);
    S.shown = visible.length;
    S.visible = visible;
    $('b2-print').disabled = !S.shown;
    $('b2-print').title = `화면에 표시한 ${S.shown}건만 인쇄합니다.`;
    $('b2-more').hidden = list.length <= S.shown;
    $('b2-more').textContent = `더 보기 (${S.shown}/${list.length})`;
  }

  /* ---------- 입력 없이 보는 지원사업 목록 ---------- */
  const facetKeys = Object.keys(catalog?.labels || {});
  const filterLabel = (k, v) => k === 'deadline' ? v + '일 이내' : k === 'region' && v === '전국' ? '전국 대상' : v;
  function buildCatalog() {
    const narrow = window.matchMedia('(max-width: 720px)');
    const toggle = $('c-toggle'), options = $('c-options');
    let timer;
    const show = open => {
      if (!open && options.contains(document.activeElement)) toggle.focus();
      options.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => show(options.hidden));
    const adapt = () => show(!narrow.matches);
    if (narrow.addEventListener) narrow.addEventListener('change', adapt);
    else narrow.addListener(adapt);
    adapt();
    $('c-q').addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(renderCatalog, 160); });
    const refresh = () => { clearTimeout(timer); renderCatalog(); };
    options.addEventListener('change', refresh);
    $('c-sort').addEventListener('change', refresh);
    $('c-applied').addEventListener('click', e => {
      const key = e.target.closest('[data-clear]')?.dataset.clear;
      if (!key) return;
      $('c-' + key).value = '';
      refresh();
      (key === 'q' || !options.hidden ? $('c-' + key) : toggle).focus({ preventScroll: true });
    });
    $('c-reset').addEventListener('click', () => {
      ['q', ...facetKeys].forEach(key => { $('c-' + key).value = ''; });
      $('c-sort').value = 'deadline';
      refresh(); $('c-q').focus();
    });
    $('b2-catalog-more').addEventListener('click', () => renderCatalog(true));
    $('b2-catalog-info').textContent = '공고를 불러오는 중…';
  }
  function filterCatalog() {
    const filters = { q: $('c-q').value.trim(), sort: $('c-sort').value };
    for (const k of facetKeys) filters[k] = $('c-' + k).value;
    const local = filters.region && !['전국', '지역 확인 필요'].includes(filters.region);
    const specific = filters.target && filters.target !== catalog.unknown;
    for (const [key, visible] of [['national', local], ['uncertain', specific]]) {
      const input = $('c-' + key);
      input.parentElement.hidden = !visible;
      if (!visible) input.checked = true;
      filters[key] = input.checked;
    }
    const { list, counts, withoutQuery } = catalog.search(S.catalogIndex, filters, R.byDeadline);
    const total = n => n.toLocaleString('ko-KR') + '건';
    $('c-national-count').textContent = total(counts.region.get('전국'));
    $('c-uncertain-count').textContent = total(counts.target.get(catalog.unknown) || 0);
    for (const k of facetKeys) {
      const select = $('c-' + k);
      select.dataset.all ||= select.options[0].text;
      // 자정 이후 마지막 한 건이 사라져도 선택을 풀지 않는다.
      if (filters[k] && !counts[k].has(filters[k])) counts[k].set(filters[k], 0);
      let i = 0;
      for (const [v, count] of counts[k]) {
        const label = (v ? filterLabel(k, v) : select.dataset.all) + ' (' + total(count) + ')';
        const option = select.options[i++];
        if (!option) select.add(new Option(label, v));
        else {
          if (option.value !== v) option.value = v;
          if (option.text !== label) option.text = label;
        }
      }
      select.length = i;
      select.value = filters[k];
      select.title = select.selectedOptions[0].text;
    }
    const active = facetKeys.filter(k => filters[k]);
    $('c-active-count').textContent = active.length + '개';
    if (filters.q && !list.length) active.unshift('q');
    $('b2-catalog-info').textContent = total(list.length) + (!list.length && active.length ? ' · 아래 조건을 하나씩 해제해 보세요.' : '');
    $('c-applied').innerHTML = active.map(k => {
      let label = k === 'q' ? '검색어' : catalog.labels[k] + ' ' + filterLabel(k, filters[k]);
      if (k === 'region' && local) label += filters.national ? ' · 전국 포함' : ' · 전국 제외';
      if (k === 'target' && specific) label += filters.uncertain ? ' · 확인 필요 포함' : ' · 확인 필요 제외';
      const hint = !list.length ? '해제 시 ' + total(k === 'q' ? withoutQuery : counts[k].get('')) : '';
      return `<button type="button" data-clear="${k}" aria-label="${esc(label)} ${hint || '해제'}"><span>${esc(label)}${hint ? ' · ' + hint : ''}</span><span aria-hidden="true">×</span></button>`;
    }).join('');
    return list;
  }
  function renderCatalog(more = false) {
    if (!S.loaded) return;
    if (!more) S.catalog = filterCatalog();
    const start = more ? S.catalogShown : 0;
    const rows = S.catalog.map((n) => ({ n, j: null }));
    // 이번에 표시할 공고만 판정한다.
    if (hasCompany(S.company)) rows.slice(start, start + S.PAGE).forEach((r) => { r.j = judge(r.n, S.company); });
    paintPage('b2-catalog-list', rows, start);
    S.catalogShown = Math.min(start + S.PAGE, rows.length);
    if (!rows.length) $('b2-catalog-list').replaceChildren();
    $('b2-catalog-more').hidden = S.catalogShown >= rows.length;
    $('b2-catalog-more').textContent = `더 보기 (${S.catalogShown}/${rows.length})`;
  }

  /* ---------- 관심 공고·메모(본인 계정만) ---------- */
  async function loadSaved() {
    if (S.savedLoading) return;
    S.savedLoading = true;
    $('b2-saved-status').textContent = '';
    $('b2-saved-info').textContent = '관심 공고를 불러오는 중…';
    try {
      let all = [], from = 0;
      for (;;) {
        const r = await S.sb.from('b2b_saved').select('notice_id,memo,created_at').eq('user_id', S.uid).order('notice_id').range(from, from + 999);
        if (r.error) throw r.error;
        all = all.concat(r.data || []); if (!r.data || r.data.length < 1000) break; from += 1000;
      }
      S.saved = new Map(all.map((x) => [x.notice_id, x])); S.savedReady = true;
      $('b2-saved-status').textContent = '';
    } catch (e) {
      $('b2-saved-status').innerHTML = '관심 공고를 불러오지 못했습니다. <button type="button" class="g-btn g-btn--ghost" id="b2-saved-retry">다시 불러오기</button>';
      $('b2-saved-retry').addEventListener('click', loadSaved);
    }
    S.savedLoading = false;
    syncStars(); if (!$('b2-pane-saved').hidden) renderSaved();
  }
  function bindStars(root) {
    root.addEventListener('input', (e) => {
      if (!e.target.matches('[data-memo]')) return;
      const id = e.target.dataset.memo; S.memoDrafts.set(id, e.target.value);
      e.target.closest('.b2-memo').querySelector('[data-memo-status]').textContent = `${e.target.value.length}/500자 · 저장 전`;
    });
    root.addEventListener('click', async (e) => {
      const memoButton = e.target.closest('[data-memo-save]');
      if (memoButton) return saveMemo(memoButton);
      const b = e.target.closest('[data-star]'); if (!b || !S.savedReady) return;
      const id = b.dataset.star; if (S.saving.has(id)) return;
      const on = !S.saved.has(id);
      if (!on && ((S.saved.get(id) || {}).memo || S.memoDrafts.get(id)) && !confirm('관심 공고를 해제하면 이 공고의 메모도 삭제됩니다. 해제할까요?')) return;
      S.saving.add(id); syncStars();
      try {
        const r = await (on ? S.sb.from('b2b_saved').insert({ user_id: S.uid, notice_id: id, memo: '' }) :
          S.sb.from('b2b_saved').delete().eq('user_id', S.uid).eq('notice_id', id)).select('notice_id,memo').single();
        if (r.error || r.data?.notice_id !== id) throw new Error('saved row missing');
        if (on) S.saved.set(id, r.data); else {
          S.saved.delete(id); S.memoDrafts.delete(id); S.comparisons.delete(id);
          S.savedRows = S.savedRows.filter(row => row.id !== id);
          paintSaved();
        }
        ++S.savedVersion;
        if (!$('b2-pane-saved').hidden) await renderSaved();
      } catch (err) { alert('관심 공고를 변경하지 못했습니다. 잠시 후 다시 시도해 주세요.'); }
      finally { S.saving.delete(id); syncStars(); }
    });
  }
  async function saveMemo(button) {
    const id = button.dataset.memoSave, box = button.closest('.b2-memo'), input = box.querySelector('[data-memo]'), status = box.querySelector('[data-memo-status]'), memo = input.value;
    if (memo.length > 500) { status.textContent = '메모는 500자까지 입력하세요.'; return; }
    if (R.containsRRN(memo)) { status.textContent = '공고 메모에서 주민번호를 지워 주세요.'; input.focus(); return; }
    if (S.saving.has(id) || !S.saved.has(id)) return;
    S.saving.add(id); syncStars(); button.disabled = true; status.textContent = '저장 중…';
    try {
      const r = await S.sb.from('b2b_saved').update({ memo }).eq('user_id', S.uid).eq('notice_id', id).select('notice_id,memo');
      if (r.error || !(r.data || []).some((x) => x.notice_id === id && x.memo === memo)) throw new Error('memo update failed');
      S.saved.set(id, { ...S.saved.get(id), memo });
      // 탭 전환 중 새로 입력한 초안은 이전 저장 응답이 지우지 않는다.
      if (!S.memoDrafts.has(id) || S.memoDrafts.get(id) === memo) S.memoDrafts.delete(id);
      document.querySelectorAll('[data-memo]').forEach((current) => {
        if (current.dataset.memo !== id) return;
        current.closest('.b2-memo').querySelector('[data-memo-status]').textContent = `${current.value.length}/500자 · ${current.value === memo ? '저장됨' : '저장 전'}`;
      });
    } catch (e) {
      for (const el of document.querySelectorAll('[data-memo]')) {
        if (el.dataset.memo === id) el.closest('.b2-memo').querySelector('[data-memo-status]').textContent = '저장하지 못했습니다. 다시 저장해 주세요.';
      }
    }
    finally { S.saving.delete(id); syncStars(); button.disabled = false; }
  }
  async function renderSaved() {
    const version = ++S.savedVersion;
    $('b2-saved-more').hidden = true;
    if (!S.savedReady) { $('b2-saved-info').textContent = S.savedLoading ? '관심 공고를 불러오는 중…' : ''; return; }
    const ids = [...S.saved.keys()];
    if (!ids.length) { S.savedRows = []; paintSaved(); return; }
    $('b2-saved-info').textContent = '관심 공고를 불러오는 중…';
    try {
      let rows = [];
      for (let i = 0; i < ids.length; i += 100) {
        const r = await S.sb.from('b2b_notices').select('id,deadline,data,active').in('id', ids.slice(i, i + 100));
        if (r.error) throw r.error; rows.push(...(r.data || []));
      }
      if (version !== S.savedVersion) return;
      const known = new Set(rows.map((n) => n.id));
      ids.filter((id) => !known.has(id)).forEach((id) => rows.push({ id, active: false, data: { title: '현재 조회할 수 없는 공고', cond: {} } }));
      sortSaved(rows);
      S.savedRows = rows; paintSaved();
    } catch (e) { if (version === S.savedVersion) $('b2-saved-info').textContent = '공고를 불러오지 못했습니다. 관심 공고 탭을 다시 선택해 주세요.'; }
  }
  function sortSaved(rows) {
    const day = today();
    rows.forEach(n => prepareNotice(n, day));
    const closed = n => n.schedule.kind === 'closed';
    rows.sort((a, b) => Number(closed(a)) - Number(closed(b)) || R.byDeadline(a, b));
  }
  // 고객을 선택한 카드에만 임시 답을 더한다. 찾기 화면, 저장된 고객과 공고 메모는 바꾸지 않는다.
  function savedCard(n, customers) {
    const api = window.B2BCustomers, status = api?.customerStatus();
    const choice = S.comparisons.get(n.id);
    const customer = status === 'ready' && choice && customers.find(c => c.id === choice.id);
    const fallback = !choice && hasCompany(S.company);
    const j = customer ? judge(n, { ...customer.profile, ...choice.answers }) : fallback ? judge(n, S.company) : null;
    const linked = customer && api.isLinked(customer.id, n.id);
    const closed = n.schedule.kind === 'closed';
    let action = '';
    if (linked) action = '<button type="button" class="work-button" data-saved-progress>진행 보기</button>';
    else if (customer && !closed) action = `<button type="button" class="g-btn g-btn--pri" data-saved-link ${choice.pending ? 'disabled' : ''}>${choice.pending ? '연결 중…' : '대행 연결'}</button>`;
    const prompt = status === 'error' ? '고객 조회 실패 · 위에서 다시 시도' : status !== 'ready' ? '고객을 불러오는 중…' :
      !customers.length ? '확인·저장한 고객이 없습니다' : '고객 선택';
    const picker = status === 'ready' && customers.length ? `<label>내 고객
      <select class="pa-in" data-saved-customer aria-label="${esc(n.data.title)} 판정 고객">
        <option value="">${hasCompany(S.company) ? '찾기 화면의 회사 조건' : prompt}</option>
        ${customers.map(c => `<option value="${esc(c.id)}" ${customer === c ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
      </select></label>` : `<span class="b2-hint">${prompt}</span>`;
    const comparison = `<div class="b2-compare">
      ${picker}${action}
      ${fallback && !customers.length ? '<span class="b2-hint">찾기 화면 조건으로 판정</span>' : ''}
      ${customer && choice.answers ? '<button type="button" class="b2-text-button" data-saved-reset>임시 답 지우기</button>' : ''}
      <span role="status" class="b2-hint" data-link-status>${customer && choice.answers ? '이 카드에만 답을 반영했습니다.' : ''}</span>
    </div>`;
    return card({ n, j }, { memo: true, comparison, comparing: !!customer });
  }

  function refreshSavedCard(item, focus, message) {
    const n = S.savedRows.find(n => n.id === item.dataset.id);
    if (!n || !item.isConnected) return;
    const template = document.createElement('template');
    template.innerHTML = savedCard(n, window.B2BCustomers?.getSaved() || []);
    const next = template.content.firstElementChild;
    for (const selector of ['.b2-more-info', '.b2-evidence']) {
      next.querySelector(selector).open = item.querySelector(selector).open;
    }
    // 진행 중인 메모 저장의 응답과 작성 중인 내용은 같은 입력칸에 남긴다.
    next.querySelector('.b2-memo').replaceWith(item.querySelector('.b2-memo'));
    if (message) next.querySelector('[data-link-status]').textContent = message;
    item.replaceWith(next);
    window.B2BCustomers?.syncReadActions(next);
    if (focus) next.querySelector(focus)?.focus({ preventScroll: true });
  }

  function answerComparison(item, q, value) {
    const choice = S.comparisons.get(item.dataset.id);
    const customer = window.B2BCustomers.getSaved().find(c => c.id === choice?.id);
    if (!customer || !item.isConnected) return;
    const answers = choice.answers ||= {};
    if (q.cert) {
      const certs = new Set(answers.certs || customer.profile.certs);
      if (value === 'yes') certs.add(q.cert); else certs.delete(q.cert);
      answers.certs = [...certs];
    } else {
      const key = q.field.slice(2);
      answers[key] = $(q.field).type === 'number' ? Number(value) : value;
    }
    refreshSavedCard(item, '[data-saved-reset]', q.cert && value === 'no' ? '인증·실적이 없으면 원문 확인이 남습니다.' : '');
  }

  function bindComparisons(list) {
    list.addEventListener('change', e => {
      if (!e.target.matches('[data-saved-customer]')) return;
      const item = e.target.closest('.b2-item'), id = item.dataset.id;
      const customer = window.B2BCustomers.getSaved().find(c => c.id === e.target.value);
      if (customer) S.comparisons.set(id, { id: customer.id, confirmedAt: customer.confirmedAt });
      else S.comparisons.delete(id);
      refreshSavedCard(item, '[data-saved-customer]');
    });
    list.addEventListener('click', async e => {
      const b = e.target.closest('[data-saved-reset],[data-saved-progress],[data-saved-link]');
      if (!b || b.disabled) return;
      const item = b.closest('.b2-item'), id = item.dataset.id, choice = S.comparisons.get(id);
      if (!choice || choice.id !== item.querySelector('[data-saved-customer]').value) return;
      if (b.hasAttribute('data-saved-reset')) {
        delete choice.answers;
        return refreshSavedCard(item, '[data-saved-customer]');
      }
      const api = window.B2BCustomers;
      if (b.hasAttribute('data-saved-progress')) return api.openProgress(choice.id, id);
      if (choice.pending || !S.saved.has(id)) return;
      choice.pending = true; b.disabled = true; b.textContent = '연결 중…';
      let message;
      try {
        await api.linkNotice(choice.id, S.savedRows.find(n => n.id === id));
        message = '대행 공고로 연결했습니다.';
      } catch (_) { message = '연결하지 못했습니다. 다시 시도해 주세요.'; }
      finally { choice.pending = false; }
      if (S.comparisons.get(id)?.id !== choice.id) return;
      const current = [...list.children].find(el => el.dataset.id === id);
      if (current) refreshSavedCard(current, '[data-saved-progress],[data-saved-link]', message);
    });
  }
  function paintSaved(more = false) {
    const rows = S.savedRows, start = more ? S.savedShown : 0;
    const customers = window.B2BCustomers?.getSaved() || [];
    const list = $('b2-saved-list');
    if (!start) list.replaceChildren();
    list.insertAdjacentHTML('beforeend', rows.slice(start, start + S.PAGE).map(n => savedCard(n, customers)).join(''));
    window.B2BCustomers?.syncReadActions(list);
    S.savedShown = Math.min(start + S.PAGE, rows.length);
    if (!rows.length) list.innerHTML = '<li class="b2-empty">저장한 공고가 없습니다. 목록에서 관심 저장을 눌러 주세요.</li>';
    $('b2-saved-info').textContent = `${rows.length}건`;
    $('b2-saved-more').hidden = S.savedShown >= rows.length;
    $('b2-saved-more').textContent = `더 보기 (${S.savedShown}/${rows.length})`;
  }

  /* ---------- 자료실 ---------- */
  async function loadGuides() {
    if (S.guides.length || S.guidesLoading) return;
    S.guidesLoading = true;
    $('b2-toc').innerHTML = '<li class="b2-hint">불러오는 중…</li>';
    try {
      const r = await S.sb.from('b2b_guides').select('slug,title,body_md,sort,updated_at').order('sort');
      if (r.error) throw r.error;
      S.guides = r.data || [];
      $('b2-toc').innerHTML = S.guides.map((g) => `<li><button type="button" data-guide="${esc(g.slug)}">${esc(g.title)}</button></li>`).join('') || '<li class="b2-hint">자료를 준비 중입니다.</li>';
      $('b2-toc').querySelectorAll('[data-guide]').forEach((b) => b.addEventListener('click', () => openGuide(b.dataset.guide)));
      const want = (location.hash.match(/^#guide=(.+)$/) || [])[1];
      if (want) { try { openGuide(decodeURIComponent(want)); } catch (e) { /* 잘못된 링크는 목록 표시 */ } }
    } catch (e) {
      $('b2-toc').innerHTML = '<li class="b2-hint">자료를 불러오지 못했습니다. 읽어볼 자료 탭을 다시 선택해 주세요.</li>';
    } finally { S.guidesLoading = false; }
  }
  function openGuide(slug) {
    const g = S.guides.find((x) => x.slug === slug); if (!g) return;
    $('b2-toc').querySelectorAll('[data-guide]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.guide === slug)));
    $('b2-doc').innerHTML = md(g.body_md);
    history.replaceState(null, '', '#guide=' + encodeURIComponent(slug));
    $('b2-doc').focus(); $('b2-doc').scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  /* 작은 마크다운 변환기(우리 자료 전용): 먼저 전부 이스케이프한 뒤 허용 문법만 태그로 바꾼다. */
  function md(src) {
    // [이름](<주소>) 꺾쇠 링크 표기(마크다운 표준)도 이름에 링크를 건다(2026-12-21 기능검수 1번).
    const inline = (s) => esc(s).replace(/`([^`]+)`|\[([^\]]+)\]\(&lt;(https?:\/\/[^\s]+?)&gt;\)|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|https?:\/\/[^\s<)]+|\*\*(.+?)\*\*/g, (m, code, atitle, aurl, ptitle, purl, bold) => {
      const title = atitle || ptitle; const url = aurl || purl;
      if (code != null) return `<code>${code}</code>`;
      if (bold != null) return `<b>${bold}</b>`;
      const raw = (url || m).replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
      const href = safeURL(raw);
      return href ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${title || esc(raw)}</a>` : m;
    });
    const lines = String(src || '').replace(/\r/g, '').split('\n');
    let out = '', list = null, table = null;
    const close = () => { if (list) { out += `</${list}>`; list = null; } if (table) { out += '</tbody></table></div>'; table = null; } };
    for (const raw of lines) {
      const l = raw.replace(/\s+$/, '');
      let m;
      if (/^\|.*\|$/.test(l)) {
        const cells = l.slice(1, -1).split('|').map((x) => x.trim());
        if (cells.every((x) => /^:?-{2,}:?$/.test(x))) continue;
        if (!table) { close(); out += '<div class="b2-table"><table class="work-table"><thead><tr>' + cells.map((x) => `<th>${inline(x)}</th>`).join('') + '</tr></thead><tbody>'; table = 1; continue; }
        out += '<tr>' + cells.map((x) => `<td>${inline(x)}</td>`).join('') + '</tr>'; continue;
      }
      if ((m = l.match(/^(#{1,4})\s+(.*)$/))) { close(); const h = Math.min(4, m[1].length + 1); out += `<h${h}>${inline(m[2])}</h${h}>`; continue; }
      if ((m = l.match(/^\s*[-*]\s+(?:\[( |x)\]\s+)?(.*)$/))) { if (list !== 'ul') { close(); out += '<ul>'; list = 'ul'; } out += `<li>${m[1] != null ? (m[1] === 'x' ? '☑ ' : '☐ ') : ''}${inline(m[2])}</li>`; continue; }
      if ((m = l.match(/^\s*\d+[.)]\s+(.*)$/))) { if (list !== 'ol') { close(); out += '<ol>'; list = 'ol'; } out += `<li>${inline(m[1])}</li>`; continue; }
      if ((m = l.match(/^>\s?(.*)$/))) { close(); out += `<blockquote>${inline(m[1])}</blockquote>`; continue; }
      if (/^---+$/.test(l)) { close(); out += '<hr>'; continue; }
      if (!l.trim()) { close(); continue; }
      close(); out += `<p>${inline(l)}</p>`;
    }
    close();
    return out;
  }

  /* ---------- 탭 ---------- */
  function bindTabs() {
    // 승인된 화면의 기존 탭만 공통 메뉴 옆으로 이동한다.
    const brand = document.querySelector('[data-site-nav] .g-logo'), toggle = $('pa-nav-toggle');
    if (brand) {
      brand.after(document.querySelector('.b2-tabs'), $('b2-account'));
      if (toggle) $('b2-account').append(toggle);
    }
    const main = ['find', 'customers', 'resources'];
    const findViews = ['find', 'catalog', 'saved'], resourceViews = ['prep', 'guide'];
    const findButton = (n) => $(n === 'find' ? 'b2-view-find' : 'b2-tab-' + n);
    // 2026-12-21 기능검수 11번: 탭을 바꾸면 방문 기록에 남겨(pushState) '뒤로가기'로 앞 탭에 돌아온다.
    //   처음 열 때와 같은 탭을 다시 누를 때는 기록을 늘리지 않고 주소만 맞춘다(replaceState).
    let current = 'find'; // 지금 열린 탭. 처음 화면은 '회사 조건으로 찾기'
    function open(name, updateHash = true) {
      const area = findViews.includes(name) ? 'find' : resourceViews.includes(name) || name === 'resources' ? 'resources' : 'customers';
      main.forEach((n) => {
        const active = n === area, tab = $('b2-tab-' + n);
        tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1;
        $(n === 'customers' ? 'b2-pane-customers' : 'b2-' + n + '-area').hidden = !active;
      });
      if (area === 'find') findViews.forEach((n) => { const active = n === name, tab = findButton(n); tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1; $('b2-pane-' + n).hidden = !active; });
      if (area === 'resources') {
        if (name === 'resources') name = 'prep';
        resourceViews.forEach((n) => { const active = n === name, tab = $('b2-tab-' + n); tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1; $('b2-pane-' + n).hidden = !active; });
      }
      if (updateHash) history[name !== current ? 'pushState' : 'replaceState'](null, '', '#' + name);
      current = name;
      window.B2BCustomers?.closeTasks();
      if (name !== 'customers') window.B2BCustomers?.closeMeeting();
      window.paB2BTools?.showGap(name === 'prep');
      if (name === 'customers' && window.B2BCustomers) window.B2BCustomers.open();
      if (name === 'saved') renderSaved();
      if (name === 'guide') loadGuides();
    }
    main.forEach((n) => $('b2-tab-' + n).addEventListener('click', () => open(n)));
    findViews.forEach((n) => findButton(n).addEventListener('click', () => open(n)));
    resourceViews.forEach((n) => $('b2-tab-' + n).addEventListener('click', () => open(n)));
    document.querySelectorAll('.b2-tabs, .b2-view-tabs').forEach((rail) => {
      const buttons = [...rail.querySelectorAll('[role="tab"]')];
      buttons.forEach((button, i) => button.addEventListener('keydown', (e) => {
        const next = e.key === 'ArrowRight' ? (i + 1) % buttons.length : e.key === 'ArrowLeft' ? (i - 1 + buttons.length) % buttons.length : e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1 : null;
        if (next != null) { e.preventDefault(); buttons[next].click(); buttons[next].focus(); }
      }));
    });
    // 주소(#탭)에 맞춰 탭을 연다. 기록은 늘리지 않는다. 이미 그 탭이면 다시 열지 않는다(뒤로가기 때 popstate·hashchange 가 함께 와도 한 번만 처리).
    const fromHash = () => {
      const hash = location.hash.slice(1), name = hash.split('=')[0].replace(/^b2-(?:tab|pane)-/, '');
      if (['finance', 'glossary', 'links', 'checklist', 'gap', 'experts'].includes(name)) { if (current !== 'prep') open('prep', false); const tab = $('b2-tool-tab-' + name); if (tab) tab.click(); }
      else if ([...main, ...findViews, ...resourceViews].includes(name)) {
        if ((name === 'resources' ? 'prep' : name) !== current) open(name, false);
        if (name === 'guide' && hash.includes('=') && S.guides.length) { try { openGuide(decodeURIComponent(hash.slice(hash.indexOf('=') + 1))); } catch (e) { /* 잘못된 주소 */ } }
      }
      else if (!hash && current !== 'find') open('find', false); // 뒤로가기로 탭 표시가 없는 처음 주소에 돌아온 경우
    };
    window.addEventListener('hashchange', fromHash); window.addEventListener('popstate', fromHash); fromHash();
  }

  /* ---------- 업종별 첫 방문 준비(이 기기만) ---------- */
  let PREP_KEY = 'pa-b2b-prep-v1';
  const PREP_COMMON = [
    ['목적 확인', '이번 상담에서 확인할 경영 과제와 원하는 지원 분야를 정했나요?'],
    ['기본 현황', '소재지·설립월·주요 업종·상시 근로자·매출의 기준 시점을 확인했나요?'],
    ['자료 준비', '사업자등록증·최근 재무제표·인증서의 보유 여부를 확인했나요?'],
    ['공고 검토', '신청 대상·세부 지역·접수 시각·자부담·중복지원 제한을 원문에서 확인했나요?'],
    ['다음 상담', '확인할 업무와 다음 상담 일정을 정했나요?'],
    ['전문가 확인', '세무·법률·노무 질문을 해당 전문가에게 확인할 항목으로 구분했나요?']
  ];
  const PREP_INDUSTRY = {
    '제조업': ['생산 설비의 교체·증설 계획과 중단 시 영향을 확인했나요?', '주요 납품처·수출 여부·기술 인증 현황을 확인했나요?'],
    '건설업': ['진행 현장과 예정 공사의 일정·대금 회수 계획을 확인했나요?', '현장별 근로자 구성과 안전관리 담당 업무를 확인했나요?'],
    '도·소매업': ['판매 채널별 매출과 재고·외상대금 회수 흐름을 확인했나요?', '온라인 판로·물류·매장 개선 계획을 확인했나요?'],
    '음식·숙박업': ['성수기·비수기 매출과 임차료 등 고정비 부담을 확인했나요?', '시설 개선·위생 관리·인력 운영 계획을 확인했나요?'],
    '정보통신(IT·SW)': ['제품 개발 단계와 매출·투자 계획을 확인했나요?', '핵심 개발인력·지식재산·서비스 중단 대응을 확인했나요?'],
    '전문·과학·기술서비스': ['진행 프로젝트와 핵심 인력의 업무 분담을 확인했나요?', '연구개발·인증·지식재산 관련 계획을 확인했나요?'],
    '운수·물류': ['차량·창고 운영 현황과 대체 운송 계획을 확인했나요?', '물동량 변동·운전자 구성·안전관리 업무를 확인했나요?'],
    '보건·의료': ['시설·장비 교체와 운영 중단 시 대응을 확인했나요?', '핵심 인력·정보 관리·전문 자격 확인 업무를 파악했나요?'],
    '교육서비스': ['수강생 수의 계절 변화와 강사 운영 계획을 확인했나요?', '교육 공간·온라인 서비스·시설 안전관리 계획을 확인했나요?'],
    '농림·어업·식품': ['계절별 생산·원재료 조달·유통 계획을 확인했나요?', '시설·가공·보관 설비와 관련 인증 현황을 확인했나요?'],
    '문화·콘텐츠·관광': ['작품·행사·관광상품의 제작과 판매 일정을 확인했나요?', '계약·저작권·핵심 인력·행사 중단 대응을 확인했나요?'],
    '환경·에너지': ['기술 실증·사업화 단계와 설비 투자 계획을 확인했나요?', '인증·인허가 확인 담당자와 일정이 정해져 있나요?'],
    '기타 서비스': ['주요 고객·계약 갱신 주기와 인력 운영 계획을 확인했나요?', '서비스 중단 시 업무를 이어갈 방법을 확인했나요?']
  };
  let prep = { industry: '', checked: {} }, prepStored = true;
  function prepRows() {
    const ind = $('b2-prep-ind').value;
    return PREP_COMMON.map(([title, text], i) => ({ id: 'common-' + i, title, text }))
      .concat((PREP_INDUSTRY[ind] || []).map((text, i) => ({ id: ind + '-' + i, title: ind, text })));
  }
  function savePrep() {
    prep.industry = $('b2-prep-ind').value;
    try { localStorage.setItem(PREP_KEY, JSON.stringify(prep)); prepStored = true; } catch (e) { prepStored = false; }
  }
  function prepProgress() {
    const rows = prepRows(), done = rows.filter((r) => prep.checked[r.id]).length;
    $('b2-prep-progress').textContent = `${done}/${rows.length}개 확인${prepStored ? '' : ' · 기기 저장 불가 (현재 화면에서만 유지)'}`;
  }
  function renderPrep() {
    $('b2-prep-list').innerHTML = prepRows().map((r) => `<label class="b2-checklist-row"><input type="checkbox" data-prep="${esc(r.id)}" ${prep.checked[r.id] ? 'checked' : ''}><span><strong>${esc(r.title)}</strong>${esc(r.text)}</span></label>`).join('');
    prepProgress();
  }
  function buildPrep() {
    $('b2-prep-ind').insertAdjacentHTML('beforeend', Object.keys(INDS).map((x) => `<option value="${esc(x)}">${esc(easyLabel(x))}</option>`).join(''));
    try { const old = JSON.parse(localStorage.getItem(PREP_KEY)); if (old && old.checked && typeof old.checked === 'object' && !Array.isArray(old.checked)) prep = { industry: old.industry || '', checked: old.checked }; } catch (e) { /* 초기 상태 */ }
    $('b2-prep-ind').value = PREP_INDUSTRY[prep.industry] ? prep.industry : '';
    $('b2-prep-ind').addEventListener('change', () => { savePrep(); renderPrep(); });
    $('b2-prep-list').addEventListener('change', (e) => {
      if (!e.target.matches('[data-prep]')) return;
      prep.checked[e.target.dataset.prep] = e.target.checked; savePrep(); prepProgress();
    });
    $('b2-prep-reset').addEventListener('click', () => {
      if (!confirm('현재 업종의 체크 표시를 초기화할까요?')) return;
      prepRows().forEach((r) => { delete prep.checked[r.id]; }); savePrep(); renderPrep();
    });
    $('b2-prep-print').addEventListener('click', () => {
      $('b2-report').innerHTML = `<h1>첫 방문 체크리스트</h1><p>${esc($('b2-prep-ind').value || '공통 질문')} · ${printDate()}</p><table><thead><tr><th>확인</th><th>항목</th><th>질문</th></tr></thead><tbody>${prepRows().map((r) => `<tr><td>${prep.checked[r.id] ? '완료' : '미확인'}</td><td>${esc(r.title)}</td><td>${esc(r.text)}</td></tr>`).join('')}</tbody></table><h2>다음 상담에서 확인할 업무</h2><div class="b2-print-notes"></div><p class="b2-foot">사전 검토용 · 보험계약과 무관 · 공고 원문 확인</p>`;
      window.print();
    });
    renderPrep();
  }

  /* ---------- 인쇄용 상담 준비 보고서(내부용) ---------- */
  function prepareReport() {
    $('b2-report').replaceChildren();
    if (!S.res || !S.visible.length) return false;
    const c = S.company, rows = S.visible, asks = new Map();
    rows.forEach(r => new Set(r.j.ask.map(a => a.split(/[(—]/)[0].trim())).forEach(key => {
      asks.set(key, (asks.get(key) || 0) + 1);
    }));
    const row = ({ n, j }) => `<tr><td>${esc(n.data.title)}<br><strong>${R.labels[R.group(j)]}</strong></td><td>${esc(R.agency(n.data))}</td><td>${deadlineLabel(n)}</td><td>${esc(n.data.cond?.support_amount || '')}</td><td class="b2-url">${esc(noticeURL(n.data.url))}</td></tr>`;
    $('b2-report').innerHTML = `<h1>상담 준비 보고서 <small>(설계사 내부용 · 고객 제출용 아님)</small></h1>
      <p>작성일 ${printDate()} · 출처: 기업마당 공고 · 이 보고서는 사전 검토 자료이며 선정·지원을 보장하지 않습니다.</p>
      <h2>기업 정보</h2><p>${esc(c.name || '(이름 미입력)')} · ${esc(c.region || '-')} · ${esc(c.ind || '-')} · 제품·서비스 ${esc(c.products || '-')} · ${esc(c.type)} · 설립 ${esc(c.est || '-')} · 근로자 ${c.emp ?? '-'}명 · 매출 ${c.rev == null ? '-' : c.rev.toLocaleString('ko-KR', { maximumFractionDigits: 2 })}억 · 인증 ${esc(c.certs.join(', ') || '없음')}</p>
      <h2>화면에 표시된 공고 (${rows.length}건)</h2><table><thead><tr><th>공고와 판정</th><th>기관</th><th>접수 일정</th><th>지원</th><th>원문</th></tr></thead><tbody>${rows.map(row).join('')}</tbody></table>
      <h2>대표자에게 확인할 것</h2><ul>${[...asks].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([k, v]) => `<li>${esc(k)} <small>(공고 ${v}건 관련)</small></li>`).join('') || '<li>없음</li>'}</ul>
      <p class="b2-foot">지원사업 안내는 보험계약 체결과 무관합니다. 신청 대행·선정 보장 안내 금지. 신청 전 원문 확인. 세무·법률·노무는 전문가 확인.</p>`;
    return true;
  }

  window.B2BCore = { S, judge, requirement, smeSize, fit, fitProfile, card, savedCard, esc, REGIONS, INDS, CERTS, today, prepareNotice, loadNotices, showConditions, deadlineLabel, bindCardQuestions, bindStars, syncStars, importCompany, company, hasCondition, beginChange, prepareCard, enterConditions, registerCompany, scopeDeviceStorage };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setTimeout(() => { if (!(window.paToolReady || {}).b2b && $('b2-gate') && !$('b2-gate').hidden && /확인하는 중/.test($('b2-gate-msg').textContent)) $('b2-load-error').hidden = false; }, 15000);
})();
