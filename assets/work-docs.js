/* 업무자료 찾기(/members/docs/) — 시안(2026-12-22, 이사님 "1 ㄱ").
   업무매뉴얼·전자청약·실비 자료를 상품비교자료와 같은 방식으로 찾는다:
   종류(·보험사) 고르기 → 낱말로 찾기 → 쪽 카드(그림·제목·키워드) → 크게 보기 → 원문 PDF.
   찾기·카드·크게 보기는 product-compare.js 부품을 그대로 쓰고, 여기서는 회원 확인·종류/보험사 고르기·글귀만 맡는다.
   자료는 Supabase 비공개 버킷 work-docs 에 있고 승인 회원만 읽는다(막는 것은 버킷 규칙이고, 이 화면의 확인은 안내용이다).
   innerHTML 과 인라인 스타일을 쓰지 않고, 받은 자료를 기기에 남기지 않는다. */
(function () {
  'use strict';
  const BUCKET = 'work-docs';
  const PART = /^parts\/[a-z0-9-]{1,60}\.json$/;
  const text = value => value == null ? '' : String(value);
  const whole = value => Number.isInteger(value) && value >= 0 ? value : 0;
  const byOrder = (a, b) => a < b ? -1 : a > b ? 1 : 0;

  /* ── 규칙(화면 없이도 쓸 수 있는 순수 함수) ───────────────────────────────── */
  /* catalog.json → 종류 목록. 모양이 틀린 줄과 정해진 모양이 아닌 조각 파일 이름은 버린다. */
  function cleanCatalog(json) {
    const kinds = [];
    for (const item of (json && Array.isArray(json.kinds) ? json.kinds : [])) {
      if (!item || typeof item !== 'object') continue;
      const kind = text(item.kind).trim().slice(0, 20), slug = text(item.slug);
      if (!kind || !/^[a-z]{1,20}$/.test(slug) || kinds.some(known => known.slug === slug)) continue;
      const split = item.split === true, part = PART.test(text(item.part)) ? text(item.part) : '';
      const orgs = [];
      for (const row of (Array.isArray(item.orgs) ? item.orgs : []).slice(0, 120)) {
        if (!row || typeof row !== 'object') continue;
        const org = text(row.org).trim().slice(0, 30), file = PART.test(text(row.part)) ? text(row.part) : '';
        if (!org || orgs.some(known => known.org === org) || (split && !file)) continue;
        orgs.push({ org, docs: whole(row.docs), pages: whole(row.pages), part: file });
      }
      if (split ? !orgs.length : !part) continue;      // 보험사별로 나뉜 종류는 보험사가, 한 조각인 종류는 조각 파일이 있어야 한다
      const chips = (Array.isArray(item.chips) ? item.chips : []).map(word => text(word).trim())
        .filter(word => word && word.length <= 20).slice(0, 8);
      kinds.push({ kind, slug, split, part, orgs, chips, docs: whole(item.docs), pages: whole(item.pages) });
    }
    return kinds;
  }
  /* 조각 파일의 자료 줄: 보험사, 실린 쪽 수, 개인정보가 보여 싣지 않은 쪽 수 */
  function cleanDocs(json) {
    return (json && Array.isArray(json.docs) ? json.docs : []).filter(row => row && typeof row === 'object')
      .map(row => ({ co: text(row.co).trim(), shown: whole(row.shown), hidden: whole(row.hidden) }));
  }
  const yearMonth = month => Number(month.slice(0, 4)) + '년 ' + Number(month.slice(5, 7)) + '월';
  /* 쪽 목록: 부품의 prepare 를 쓴 뒤 달 표시만 바꾼다. 파일 이름에 날짜가 없는 자료(nd)는 달을 적지 않는다. */
  function prepare(json, base) {
    const undated = new Set();
    for (const item of (json && Array.isArray(json.pages) ? json.pages : [])) if (item && item.nd) undated.add(text(item.id));
    const pages = base.prepare(json);
    for (const page of pages) page.when = undated.has(page.id) ? '' : yearMonth(page.month);
    return pages;
  }
  /* 낱말이 없을 때: 자료마다 실린 첫 쪽(대개 표지). 1쪽이 빠진 자료도 목록에 나온다. 기본은 최신 판만. */
  function covers(pages, all, base) {
    const latest = base.latestByDoc(pages), first = new Map();
    for (const page of pages) {
      if (!all && latest.get(page.group) !== page.month) continue;
      const hit = first.get(page.key);
      if (!hit || page.page < hit.page) first.set(page.key, page);
    }
    return [...first.values()].sort((a, b) => byOrder(a.co, b.co) || byOrder(a.doc, b.doc) || byOrder(b.month, a.month));
  }
  /* 찾기: 보험사를 골랐으면 그 보험사 자료 안에서만. 점수·순서는 상품비교자료와 같다. */
  function search(pages, query, all, org, base) {
    const list = org ? pages.filter(page => page.co === org) : pages;
    const result = base.search(list, query, all);
    return result.words.length ? result : { words: [], items: covers(list, all, base).map(page => ({ page, score: 0 })) };
  }
  const metaLine = (page, withOrg) => (withOrg ? page.co + ' · ' : '') + page.doc + (page.when ? ' · ' + page.when : '')
    + ' · ' + page.page + '/' + page.pages + '쪽';
  const viewerTitle = page => page.co + ' · ' + page.doc + (page.when ? ' (' + page.when + ')' : '') + ' — ' + page.head;
  const countLabel = (query, found, hasWords) => hasWords ? '‘' + text(query).trim() + '’ 관련 ' + found + '쪽' : '자료 ' + found + '건';
  /* 지난 판(같은 보험사·같은 이름 자료의 예전 달)이 하나라도 있는가 */
  function hasOlder(pages, base) {
    const latest = base.latestByDoc(pages);
    return pages.some(page => latest.get(page.group) !== page.month);
  }
  /* 출처 줄: 지금 보는 묶음의 자료 수·쪽 수와, 개인정보가 보여 싣지 않은 쪽 수 */
  function sourceLine(docs, org, name) {
    const list = org ? docs.filter(row => row.co === org) : docs;
    if (!list.length) return '';
    const shown = list.reduce((sum, row) => sum + row.shown, 0), hidden = list.reduce((sum, row) => sum + row.hidden, 0);
    return '자료: ' + name + ' ' + list.length + '건 · ' + shown + '쪽'
      + (hidden ? ' · 개인정보가 보여 싣지 않은 쪽 ' + hidden + '쪽(그런 자료는 원문 PDF도 열지 않습니다)' : '');
  }
  const core = { cleanCatalog, cleanDocs, prepare, covers, search, metaLine, viewerTitle, countLabel, hasOlder, sourceLine };
  window.WorkDocs = { core };

  /* ── 화면 ─────────────────────────────────────────────────────────────────── */
  const view = window.ProductCompare;
  if (typeof document === 'undefined' || !view || !document.getElementById('docs-kinds')) return;
  const base = view.core;
  const byId = id => document.getElementById(id);
  function el(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value != null && value !== '') node.textContent = text(value);
    return node;
  }
  let SB = null, gated = true, turn = 0;
  let catalog = [], kind = null, org = '', docs = [];
  let loaded = '', started = false;      // 지금 받아 둔 조각 파일, 부품을 한 번이라도 열었는가

  const orgFilter = () => kind && !kind.split ? org : '';       // 한 조각인 종류에서만 화면 쪽에서 보험사를 거른다
  function tagText() {
    if (!kind) return '';
    const row = kind.orgs.find(item => item.org === org);
    return row ? row.org + ' ' + row.docs + '건' : kind.kind + ' ' + kind.docs + '건';
  }
  /* 지난 판이 없으면 체크 칸을 잠그고 그렇다고 적는다(눌러도 달라지는 것이 없어서). */
  function syncPast(pages) {
    const box = byId('cmp-all'), any = hasOlder(pages, base);
    box.disabled = !any;
    if (!any) box.checked = false;
    byId('docs-past').textContent = any ? '지난 판도 보기' : '지난 판도 보기(지금은 지난 판이 없습니다)';
  }
  /* 조각을 받을 때마다 부품이 prepare → (늦게 온 응답이 아니면) tag 순서로 부른다.
     화면을 바꾸는 일(자료 줄·지난 판 체크 칸)은 tag 에서만 한다: 늦게 도착한 예전 조각이 지금 화면을 덮어쓰지 않게. */
  const docsOf = new WeakMap();
  view.setup({
    bucket: BUCKET, index: 'parts/none.json', panel: 'panel-docs',
    prepare: json => { const pages = prepare(json, base); docsOf.set(pages, cleanDocs(json)); return pages; },
    search: (pages, query, all) => search(pages, query, all, orgFilter(), base),
    tag: pages => { docs = docsOf.get(pages) || []; syncPast(pages); return tagText(); },
    source: () => kind ? sourceLine(docs, orgFilter(), org || kind.kind + ' 전체') : '',
    meta: page => metaLine(page, !org),
    title: viewerTitle,
    count: countLabel,
    loading: '업무자료를 불러오는 중입니다.',
    failed: '업무자료를 불러오지 못했습니다. 연결 상태를 확인한 뒤 잠시 후 다시 시도해 주세요.',
    none: '저장된 업무자료가 아직 없습니다.'
  });

  function drawKinds() {
    byId('docs-kinds').replaceChildren(...catalog.map(item => {
      const button = el('button', 'px-seg-btn', item.kind);
      button.type = 'button'; button.dataset.kind = item.slug;
      button.setAttribute('aria-pressed', String(item === kind));
      button.append(el('span', 'px-count', item.docs));
      return button;
    }));
  }
  function drawOrgs() {
    const first = el('option', '', kind.split ? '보험사 선택' : '전체 보험사');
    first.value = '';
    byId('docs-org').replaceChildren(first, ...kind.orgs.map(row => {
      const option = el('option', '', row.org + ' (' + row.docs + ')');
      option.value = row.org;
      return option;
    }));
    byId('docs-orgs').replaceChildren(...(kind.split ? kind.orgs : []).map(row => {
      const button = el('button', 'px-jump-btn', row.org);
      button.type = 'button'; button.dataset.org = row.org;
      button.append(el('span', 'px-count', row.docs + '건'));
      return button;
    }));
  }
  function drawChips() {
    byId('cmp-chips').replaceChildren(...kind.chips.map(word => {
      const chip = el('button', 'px-jump-btn', word);
      chip.type = 'button'; chip.dataset.q = word; chip.setAttribute('aria-pressed', 'false');
      return chip;
    }));
  }
  /* 고른 종류·보험사대로 화면을 맞춘다. 쪽이 많아 보험사별로 나뉜 종류는 보험사를 먼저 고르게 한다. */
  function apply() {
    const pick = kind.split && !org;
    byId('docs-kinds').querySelectorAll('button[data-kind]').forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.kind === kind.slug)));
    byId('docs-org').value = org;
    byId('docs-pick').hidden = !pick;
    byId('docs-find').hidden = pick;
    byId('cmp-month').textContent = tagText();
    if (pick) return;
    const row = kind.orgs.find(item => item.org === org);
    const part = kind.split ? row.part : kind.part;
    if (part === loaded) { view.refresh(); return; }
    loaded = part;
    view.setup({ index: part });
    if (started) view.reload(); else { started = true; view.show(); }
  }
  function setKind(item) {
    if (!item || item === kind) return;
    kind = item; org = '';
    byId('cmp-q').value = ''; byId('cmp-all').checked = false;
    drawOrgs(); drawChips(); apply();
  }
  function setOrg(name) {
    if (!kind) return;
    org = kind.orgs.some(row => row.org === name) ? name : '';
    apply();
  }

  /* 종류·보험사 목록(catalog.json)은 작은 파일이라 화면을 열 때 한 번 받는다. */
  async function loadCatalog() {
    const mine = ++turn, note = byId('docs-note');
    note.className = 'px-empty'; note.hidden = false;
    note.replaceChildren('업무자료 목록을 불러오는 중입니다.');
    try {
      const res = await SB.storage.from(BUCKET).download('catalog.json');
      if (res.error || !res.data) throw res.error || new Error('no data');
      const kinds = cleanCatalog(JSON.parse(await res.data.text()));
      if (mine !== turn || gated) return;
      if (!kinds.length) { note.replaceChildren('저장된 업무자료가 아직 없습니다.'); return; }
      catalog = kinds;
      note.hidden = true; byId('docs-body').hidden = false;
      drawKinds(); setKind(catalog[0]);
    } catch (_) {
      if (mine !== turn || gated) return;
      const retry = el('button', 'px-btn', '다시 불러오기');
      retry.type = 'button';
      retry.addEventListener('click', loadCatalog);
      note.className = 'px-notice';
      note.replaceChildren('업무자료 목록을 불러오지 못했습니다. 연결 상태를 확인한 뒤 잠시 후 다시 시도해 주세요. ', retry);
    }
  }

  /* 로그인·승인 확인이 안 되면 안내만 보여 주고, 받아 둔 자료와 그림을 모두 버린다. */
  function gate(message, href, label) {
    gated = true; turn++;
    const box = byId('px-gate-msg'), link = el('a', '', label);
    link.setAttribute('href', href);
    if (/#(?:login|signup)$/.test(href)) link.addEventListener('click', window.PA_SIGNUP.rememberReturn);
    box.replaceChildren(message + ' ', link);
    byId('px-gate').hidden = false; byId('main').hidden = true;
    byId('docs-body').hidden = true;
    catalog = []; kind = null; org = ''; docs = []; loaded = ''; started = false;
    view.reset();
  }

  byId('docs-kinds').addEventListener('click', event => {
    const button = event.target.closest('button[data-kind]');
    if (button) setKind(catalog.find(item => item.slug === button.dataset.kind));
  });
  byId('docs-org').addEventListener('change', event => setOrg(event.target.value));
  byId('docs-orgs').addEventListener('click', event => {
    const button = event.target.closest('button[data-org]');
    if (!button) return;
    setOrg(button.dataset.org);
    byId('docs-org').focus({ preventScroll: true });      // 누른 단추가 사라지므로 초점을 보험사 칸으로 옮긴다
  });

  (async function boot() {
    const policy = window.PA_SIGNUP;
    let session, profile;
    try {
      SB = await policy.within(() => window.paClient());
      const current = await policy.within(() => SB.auth.getSession());
      if (current.error) throw current.error;
      session = current.data && current.data.session;
      if (session && session.user) {
        const read = await policy.within(() => policy.readProfile(SB, session));
        if (read.error) throw read.error;
        profile = await policy.within(() => policy.resolveProfile(SB, read.data && read.data[0], session));
        const latest = await policy.within(() => SB.auth.getSession());
        const now = latest.data && latest.data.session;
        if (latest.error || !now || !now.user || now.user.id !== session.user.id) throw new Error('session changed');
      }
    } catch (_) { return gate('회원 정보를 확인하지 못했어요.', '', '새로고침'); }
    if (!session || !session.user) return gate('업무자료 찾기는 로그인한 설계사만 쓸 수 있어요.', '/members/#login', '로그인하기');
    if (!policy.complete(profile)) return gate('가입 정보를 먼저 입력해 주세요.', '/members/#signup', '가입 정보 입력');
    if (profile.status !== 'active') return gate('가입 승인된 설계사만 쓸 수 있어요.', '/members/#home', '회원 상태 확인');
    const owner = session.user.id;
    if (SB.auth.onAuthStateChange) SB.auth.onAuthStateChange((event, next) => {
      const now = next && next.user ? next.user.id : '';
      if (event === 'INITIAL_SESSION' || now === owner) return;
      if (now) gate('다른 계정으로 로그인되었어요.', '', '새로고침'); else gate('로그아웃되었어요.', '/members/#login', '로그인하기');
    });
    gated = false;
    byId('px-gate').hidden = true; byId('main').hidden = false;
    loadCatalog();
  })();
})();
