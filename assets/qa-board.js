/* 보험자료 게시판 — 로그인 승인 회원 전용 (2026-11-07).
   글 내용은 공개 파일에 없고, Supabase qa_member_posts(RLS: 승인 회원만)에서 읽어 옵니다.
   주소: /qa/ (목록) · /qa/?field=분야 · /qa/?q=검색어 · /qa/?p=글주소 · /qa/?page=2 */
(function () {
  const app = document.getElementById('qa-app');
  if (!app) return;
  const form = document.querySelector('[data-qa-search]');
  const input = document.getElementById('qa-q');
  const FIELDS = ['전체', '약관', '판례', '분쟁사례', '보상', '사업방법서', '요약서', '상품·비교'];
  const PER = 20;
  let rows = [];
  let canDelete = false, ready = false;
  let sbRef = null, tokenRef = '', meId = '';
  // 2026-12-31 속도: 목록에는 본문을 받지 않는다. 글을 열면 그 글만, 검색하면 전체 본문을 한 번 받는다.
  const bodies = new Map();
  let allBodies = null, view = 0;
  const hero = document.querySelector('main > .qa-hero');
  const showHero = on => { if (hero) hero.style.display = on ? '' : 'none'; };

  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const link = (href, text, cls) => { const a = el('a', cls, text); a.href = href; return a; };
  const fmt = d => (d || '').slice(0, 10).replace(/-/g, '.');
  const field = r => (r.meta && r.meta.field) || '';
  const date = r => (r.meta && r.meta.date) || (r.updated_at || '').slice(0, 10);
  const url = params => { const u = new URLSearchParams(); Object.entries(params).forEach(([k, v]) => { if (v && !(k === 'field' && v === '전체') && !(k === 'page' && v === 1)) u.set(k, v); }); const s = u.toString(); return '/qa/' + (s ? '?' + s : ''); };

  function gate(text, href, label) {
    const box = el('div', 'qa-gate');
    box.append(el('p', '', text));
    if (href) {
      const action = link(href, label, 'g-btn g-btn--gold');
      if (href === '/members/#login' || href === '/members/#signup') action.addEventListener('click', window.PA_SIGNUP.rememberReturn);
      box.append(action);
    }
    app.replaceChildren(box);
    if (form) form.hidden = true;
  }

  // 2026-12-21 기능검수 21번: 주제가 겹치는 글 묶음(글 주소). 글을 지우거나 합치지 않고, 글 끝에 '같은 주제 다른 글'로 서로 잇는다.
  //   새로 겹치는 글이 생기면 여기에 한 줄을 더한다. 글 자료의 meta.related(글 주소 목록)에 적어도 같은 구역에 나온다(발행 쪽에서 넣을 때).
  const RELATED = [
    ['indemnity-medical-claim-documents-by-amount', 'indemnity-medical-claim-required-documents', 'indemnity-medical-claim-required-documents-09e9', 'indemnity-insurance-claim-documents-guide'], // 실손 청구 서류
    ['health-insurance-80-vs-100-maturity-choice', 'health-insurance-maturity-80-vs-100'], // 건강보험 80세·100세 만기
    ['dental-insurance-implant-waiting-reduction-by-insurer', 'dental-implant-waiting-reduction-by-insurer'], // 치아보험 임플란트 면책·감액
    ['pre-contract-disclosure-duty-written-notice', 'pre-contract-disclosure-duty-written-notice-termination'], // 계약 전 알릴 의무를 말로 알리면
    ['claim-documents-by-coverage-type', 'insurance-claim-documents-by-type'], // 청구서류 종류별
    ['ischemic-heart-disease-diagnosis-claim-documents', 'ischemic-heart-diagnosis-claim-documents'] // 허혈성 심장질환 진단비 청구 서류
  ];
  function relatedPosts(r) {
    const slugs = new Set();
    RELATED.forEach(group => { if (group.includes(r.slug)) group.forEach(s => slugs.add(s)); });
    const mine = r.meta && r.meta.related;
    if (Array.isArray(mine)) mine.forEach(s => { if (typeof s === 'string') slugs.add(s); });
    rows.forEach(x => { if (x.meta && Array.isArray(x.meta.related) && x.meta.related.includes(r.slug)) slugs.add(x.slug); }); // 다른 글이 이 글을 가리키면 서로 잇는다
    slugs.delete(r.slug);
    return rows.filter(x => slugs.has(x.slug)); // 지금 있는 글만, 목록과 같은 최신순
  }

  const clean = html => window.PA_SIGNUP.cleanArticle(html);
  const plain = r => { const d = document.createElement('div'); d.append(clean(bodies.get(r.slug) || '')); return d.textContent; };
  async function readBodies(slug) {
    const owner = meId;
    const cur = await sbRef.auth.getSession();
    const s = cur.data && cur.data.session;
    if (cur.error || !owner || !s || s.user.id !== owner) throw new Error('session changed');
    let query = sbRef.from('qa_member_posts').select('slug,body_html').setHeader('Authorization', 'Bearer ' + s.access_token);
    if (slug) query = query.eq('slug', slug).limit(1);
    const res = await query;
    if (res.error) throw res.error;
    if (owner !== meId) throw new Error('session changed');
    (res.data || []).forEach(x => bodies.set(x.slug, x.body_html));
  }
  function loadAllBodies() {
    if (!allBodies) { const job = allBodies = readBodies(); job.catch(() => { if (allBodies === job) allBodies = null; }); }
    return allBodies;
  }

  function renderList(params) {
    showHero(true);
    const f = FIELDS.includes(params.field) ? params.field : '전체';
    const q = (params.q || '').trim().toLowerCase();
    let list = rows.filter(r => f === '전체' || field(r) === f || (f === '상품·비교' && field(r) === '상품·비교'));
    if (q) list = list.filter(r => (r.question + ' ' + ((r.meta && (r.meta.tags || []).join(' ')) || '') + ' ' + plain(r)).toLowerCase().includes(q));
    const pages = Math.max(1, Math.ceil(list.length / PER));
    const page = Math.min(pages, Math.max(1, parseInt(params.page, 10) || 1));
    const frag = document.createDocumentFragment();

    const nav = el('nav'); nav.setAttribute('aria-label', '보험자료 분야');
    const ul = el('ul', 'qa-filters');
    FIELDS.forEach(name => { const li = el('li'); const a = link(url({ field: name, q: params.q }), name); if (name === f) a.setAttribute('aria-current', 'page'); li.append(a); ul.append(li); });
    nav.append(ul); frag.append(nav);

    const top = el('div', 'qa-board-top');
    top.append(el('p', '', q ? `‘${params.q}’ 검색 결과 ${list.length}건` : `전체 ${list.length}건`));
    frag.append(top);

    if (!list.length) {
      frag.append(el('p', 'qa-empty', q ? '검색 결과가 없습니다. 다른 낱말로 찾아 보세요.' : f === '전체' ? '아직 등록된 보험자료가 없습니다.' : '아직 이 분야의 글이 없습니다.'));
    } else {
      const table = el('table', 'qa-board');
      const cap = el('caption', 'qa-sr', '보험자료 게시글 목록'); table.append(cap);
      const thead = el('thead'); const hr = el('tr');
      [['분야', 'qa-col-field'], ['제목', 'qa-col-title'], ['등록일', 'qa-col-date']].concat(canDelete ? [['관리', 'qa-col-del']] : []).forEach(([t, c]) => { const th = el('th', c, t); th.scope = 'col'; hr.append(th); });
      thead.append(hr); table.append(thead);
      const tb = el('tbody');
      list.slice((page - 1) * PER, page * PER).forEach((r, i) => {
        const tr = el('tr');
        tr.append(el('td', 'qa-col-field', field(r)));
        const td = el('td', 'qa-col-title'); td.append(link(url({ field: f, q: params.q, page, p: r.slug }), r.question, 'qa-board-link'));
        const sub = el('span', 'qa-board-sub', [field(r), fmt(date(r))].filter(Boolean).join(' · ')); td.append(sub);
        tr.append(td);
        const tdd = el('td', 'qa-col-date'); const t = el('time', '', fmt(date(r))); t.dateTime = date(r); tdd.append(t); tr.append(tdd);
        if (canDelete) {
          const tdx = el('td', 'qa-col-del'); const b = el('button', 'qa-del-btn', '삭제'); b.type = 'button';
          b.addEventListener('click', () => removePost(r, b)); tdx.append(b); tr.append(tdx);
        }
        tb.append(tr);
      });
      table.append(tb); frag.append(table);
      if (pages > 1) {
        const pg = el('nav', 'qa-pager'); pg.setAttribute('aria-label', '페이지');
        /* 12-20 검수: 휴대폰에서 누르기 쉽게 — 현재 쪽 주변 번호만 + 이전·다음, 누르는 자리 44px 이상 */
        const go = (n, text, label) => { const a = link(url({ field: f, q: params.q, page: n }), text, 'qa-pg'); if (label) a.setAttribute('aria-label', label); return a; };
        if (page > 1) pg.append(go(page - 1, '‹ 이전', '이전 쪽'));
        const show = new Set([1, pages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pages));
        let last = 0;
        [...show].sort((x, y) => x - y).forEach((n) => { if (n - last > 1) pg.append(el('span', 'qa-pg-gap', '…')); const a = go(n, String(n), n + '쪽'); if (n === page) a.setAttribute('aria-current', 'page'); else if (Math.abs(n - page) === 1 && n !== 1 && n !== pages) a.classList.add('qa-pg-near'); pg.append(a); last = n; });
        if (page < pages) pg.append(go(page + 1, '다음 ›', '다음 쪽'));
        frag.append(pg);
      }
    }
    app.replaceChildren(frag);
    document.title = (q ? '검색: ' + params.q + ' · ' : f !== '전체' ? f + ' · ' : '') + '보험자료 | 프라임에셋 프리미엄';
  }

  function showBody(slug, box) {
    if (bodies.has(slug)) { box.append(clean(bodies.get(slug))); return; }
    const mine = view;
    box.append(el('p', '', '본문을 불러오는 중…'));
    readBodies(slug).then(() => { if (!bodies.has(slug)) throw new Error('missing'); if (mine === view) box.replaceChildren(clean(bodies.get(slug))); })
      .catch(() => { if (mine === view) box.replaceChildren(el('p', '', '자료를 불러오지 못했습니다. 잠시 후 다시 열어 주세요.')); });
  }

  function renderPost(params) {
    const { p: slug, field: category, q, page } = params;
    const listParams = { field: category, q, page };
    const back = url(listParams);
    showHero(false);
    const idx = rows.findIndex(r => r.slug === slug);
    if (idx < 0) { app.replaceChildren(el('p', 'qa-empty', '글을 찾을 수 없습니다.'), link(back, '← 목록으로', 'qa-back')); return; }
    const r = rows[idx], m = r.meta || {};
    const art = el('article', 'qa-article'); art.id = 'qa-article';
    art.append(link(back, '← 보험자료 목록', 'qa-back'));
    const hd = el('header', 'qa-hero');
    hd.append(el('p', 'qa-eyebrow', '보험자료'));
    hd.append(el('h1', '', r.question));
    const meta = el('div', 'qa-meta'); meta.append(el('span', 'qa-field', field(r))); const t = el('time', '', fmt(date(r))); t.dateTime = date(r); meta.append(t); hd.append(meta);
    art.append(hd);
    art.append(el('p', 'qa-member-note', '회원 전용 자료입니다. 외부 공유 금지.'));
    if (Array.isArray(m.summary3) && m.summary3.length) {
      const s = el('section', 'qa-summary'); s.append(el('h2', '', '핵심 답변')); const ol = el('ol'); m.summary3.forEach(x => ol.append(el('li', '', x))); s.append(ol); art.append(s);
    }
    const sec = el('section', 'qa-section'); sec.append(el('h2', '', '자세한 설명')); const body = el('div', 'qa-article-body'); sec.append(body); showBody(r.slug, body); art.append(sec);
    if (Array.isArray(m.practice_points) && m.practice_points.length) {
      const s = el('section', 'qa-section'); s.append(el('h2', '', '설계사 실무 포인트')); const ul = el('ul', 'qa-practice'); m.practice_points.forEach(x => ul.append(el('li', '', x))); s.append(ul);
      if (Array.isArray(m.tags) && m.tags.length) { const tg = el('div', 'qa-tags'); m.tags.forEach(x => tg.append(el('span', '', '#' + x))); s.append(tg); }
      art.append(s);
    }
    const related = relatedPosts(r);
    if (related.length) {
      const s = el('section', 'qa-section qa-related'); s.append(el('h2', '', '같은 주제 다른 글'));
      const ul = el('ul', 'qa-related-list');
      related.forEach(x => { const li = el('li'); const a = link(url({ ...listParams, p: x.slug }), x.question); a.append(el('span', '', fmt(date(x)))); li.append(a); ul.append(li); });
      s.append(ul); art.append(s);
    }
    const nav = el('nav', 'qa-post-nav'); nav.setAttribute('aria-label', '이전 글과 다음 글');
    const older = rows[idx + 1], newer = rows[idx - 1];
    if (older) { const a = link(url({ ...listParams, p: older.slug }), ''); a.append(el('span', '', '← 이전 글'), document.createTextNode(older.question)); nav.append(a); }
    if (newer) { const a = link(url({ ...listParams, p: newer.slug }), '', 'qa-next'); a.append(el('span', '', '다음 글 →'), document.createTextNode(newer.question)); nav.append(a); }
    art.append(nav);
    const all = el('div', 'qa-all-link'); all.append(link(back, '목록 보기', 'g-btn g-btn--ghost')); art.append(all);
    app.replaceChildren(art);
    document.title = r.question + ' | 보험자료';
    window.scrollTo(0, 0);
  }

  // 2026-12-17 이사님 승인: 조회수 집계(익명 합계, 쿠키·회원정보 없음). 목록 /qa/ 는 페이지당 1회, 글은 열 때마다 1회.
  let listCounted = false;
  function countView(page) {
    try {
      const C = window.PA_AUTH || {};
      if (!C.url || !C.anonKey || location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
      fetch(String(C.url).replace(/\/$/, '') + '/rest/v1/rpc/track_hit', { method: 'POST', keepalive: true, credentials: 'omit', cache: 'no-store',
        headers: { 'Content-Type': 'application/json', apikey: C.anonKey, Authorization: 'Bearer ' + C.anonKey },
        body: JSON.stringify({ p_page: page, p_kind: 'view' }) }).catch(() => {});
    } catch (e) {}
  }

  function route() {
    if (!ready) return;
    const mine = ++view;
    const p = Object.fromEntries(new URLSearchParams(location.search));
    if (input) input.value = p.q || '';
    if (p.p) {
      renderPost(p);
      if (/^[a-z0-9-]{1,70}$/.test(p.p) && rows.some(r => r.slug === p.p)) countView('/qa/p/' + p.p + '/');
    } else {
      if ((p.q || '').trim() && !bodies.complete) {
        showHero(true);
        app.replaceChildren(el('p', 'qa-empty', '검색하는 중…'));
        loadAllBodies().then(() => { bodies.complete = true; if (mine === view) renderList(p); })
          .catch(() => { if (mine === view) app.replaceChildren(el('p', 'qa-empty', '자료를 불러오지 못했습니다. 잠시 후 다시 열어 주세요.')); });
      } else renderList(p);
      if (!listCounted) { listCounted = true; countView('/qa/'); }
    }
  }

  async function removePost(r, btn) {
    if (!confirm('이 자료글을 삭제할까요?\n\n' + r.question + '\n\n삭제하면 다시 올라오지 않습니다.')) return;
    btn.disabled = true; btn.textContent = '삭제 중';
    // 2026-12-04 검수: 오래 열어 둔 창도 지금 로그인 정보로 삭제(자동 갱신된 정보 사용)
    let tok = tokenRef;
    try { const cur = await sbRef.auth.getSession(); const ss = cur.data && cur.data.session; if (ss && ss.user && ss.user.id === meId) tok = tokenRef = ss.access_token; } catch (_) {}
    const res = await sbRef.rpc('qa_delete_post', { p_slug: r.slug }).setHeader('Authorization', 'Bearer ' + tok);
    if (res.error) { btn.disabled = false; btn.textContent = '삭제'; alert('삭제하지 못했습니다. 관리자 계정으로 다시 로그인해 주세요.'); return; }
    rows = rows.filter(x => x.slug !== r.slug); route();
  }

  async function start() {
    let sb;
    try { sb = await window.paClient(); } catch (_) { gate('로그인 기능을 불러오지 못했습니다. 잠시 후 다시 열어 주세요.'); return; }
    const { data, error } = await sb.auth.getSession();
    if (error) throw error;
    const session = data && data.session;
    if (!session) { gate('보험자료는 로그인한 회원만 볼 수 있습니다.', '/members/#login', '로그인'); return; }
    const policy = window.PA_SIGNUP;
    const me = await policy.readProfile(sb, session);
    if (me.error) throw me.error;
    const profile = await policy.resolveProfile(sb, me.data?.[0], session);
    if (!policy.complete(profile)) { gate('가입 정보를 먼저 입력해 주세요.', '/members/#signup', '가입 정보 입력'); return; }
    if (profile.status !== 'active') { gate('보험자료는 가입 승인 후 볼 수 있습니다.', '/members/#home', '승인 상태 확인'); return; }
    sbRef = sb; tokenRef = session.access_token; meId = (session.user && session.user.id) || '';
    const posts = () => sb.from('qa_member_posts').select('slug,question,meta,updated_at')
      .setHeader('Authorization', 'Bearer ' + session.access_token);
    const [cd, res] = await Promise.all([sb.rpc('qa_can_delete').setHeader('Authorization', 'Bearer ' + session.access_token), posts()]);
    canDelete = !cd.error && cd.data === true;
    if (res.error) { gate('자료를 불러오지 못했습니다. 잠시 후 다시 열어 주세요.'); return; }
    // 전체 조회의 반환 상한 밖에 있는 직접 주소도 같은 회원 권한으로 확인한다.
    const slug = new URLSearchParams(location.search).get('p');
    const dataRows = res.data || [];
    if (slug && /^[a-z0-9가-힣-]{1,128}$/.test(slug) && !dataRows.some(r => r.slug === slug)) {
      const single = await posts().eq('slug', slug).limit(1);
      if (single.error) { gate('자료를 불러오지 못했습니다. 잠시 후 다시 열어 주세요.'); return; }
      if (single.data?.[0]?.slug === slug) dataRows.push(single.data[0]);
    }
    const current = await sb.auth.getSession();
    if (current.error || current.data?.session?.user?.id !== meId || !meId) throw new Error('session changed');
    rows = dataRows.filter(r => date(r)).sort((a, b) => (date(b) + (b.meta?.slot === 'pm' ? '2' : '1')).localeCompare(date(a) + (a.meta?.slot === 'pm' ? '2' : '1')));
    if (form) {
      form.hidden = false;
      if (input) input.addEventListener('focus', () => { if (ready) loadAllBodies().catch(() => {}); }); // 검색어를 적는 동안 미리 받는다
      form.addEventListener('submit', e => { e.preventDefault(); history.pushState(null, '', url({ field: new URLSearchParams(location.search).get('field'), q: input.value.trim() })); route(); });
    }
    app.addEventListener('click', e => {
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a'); if (!a || a.target || !a.href.startsWith(location.origin + '/qa/')) return;
      e.preventDefault(); history.pushState(null, '', a.href); route();
      if (a.closest('.qa-pager')) window.scrollTo(0, 0); /* 12-20: 쪽을 바꾸면 새 목록 첫 글부터 */
    });
    window.addEventListener('popstate', route);
    // 2026-12-04 검수: 로그아웃·다른 계정으로 바뀌면 이전 회원의 자료·삭제 권한을 바로 지운다
    sb.auth.onAuthStateChange((ev, s) => {
      const uid = s && s.user && s.user.id;
      if (uid && uid === meId) { tokenRef = s.access_token || tokenRef; return; }
      ready = false; view++; rows = []; bodies.clear(); bodies.complete = false; allBodies = null; canDelete = false; tokenRef = ''; meId = '';
      if (!s) gate('로그아웃되었습니다.', '/members/#login', '다시 로그인');
      else gate('다른 계정으로 로그인되었습니다. 새로 불러와 주세요.', location.pathname + location.search, '새로 불러오기');
    });
    ready = true; route();
  }
  gate('로그인 상태를 확인하는 중…');
  start().catch(() => gate('회원 정보를 확인하지 못했습니다. 잠시 후 다시 열어 주세요.', location.pathname + location.search, '다시 시도'));
})();
