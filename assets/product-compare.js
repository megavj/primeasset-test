/* 상품비교자료 탭 (2026-12-21 이사님 승인 시안2).
   자료는 Supabase 비공개 버킷 compare-docs 에 있고 승인 회원만 읽는다.
   - 목록(index.json)은 탭을 처음 열 때 한 번 받는다.
   - 쪽 그림은 화면에 보일 때만 로그인 세션으로 받아 그 자리에서만 쓴다(그림 주소에 토큰을 싣지 않는다).
   - 원문 PDF 는 크게 보기를 열 때 1시간짜리 주소를 받아 새 창으로 연다.
   innerHTML 과 인라인 스타일을 쓰지 않는다. 화면 요소가 없으면(다른 화면·시험 환경) 아무 일도 하지 않는다. */
(function () {
  'use strict';
  const BUCKET = 'compare-docs';
  const BATCH = 30;          // 한 번에 보여 주는 쪽 수
  const PARALLEL = 6;        // 그림을 동시에 받는 수
  const KEEP = { thumb: 240, big: 10 };
  const PDF_SECONDS = 3600;

  /* ── 찾기 규칙(화면 없이도 쓸 수 있는 순수 함수) ───────────────────────────── */
  const text = value => value == null ? '' : String(value);
  /* 띄어쓰기·전각·대소문자 차이를 없앤 비교용 글자 */
  const norm = value => text(value).normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  function queryWords(query) {
    const seen = new Set();
    return text(query).normalize('NFKC').trim().split(/\s+/).map(norm)
      .filter(word => word && !seen.has(word) && seen.add(word)).slice(0, 8);
  }
  const safePath = value => /^(?!\/)(?!.*\.\.)[\w.\/-]{1,200}$/.test(text(value)) ? text(value) : '';
  const monthLabel = month => Number(text(month).slice(5, 7)) + '월';
  const byOrder = (a, b) => a < b ? -1 : a > b ? 1 : 0;

  /* index.json → 화면이 쓰는 쪽 목록. 모양이 맞지 않는 줄은 버린다. */
  function prepare(index) {
    const pages = [];
    for (const item of (index && Array.isArray(index.pages) ? index.pages : [])) {
      if (!item || typeof item !== 'object') continue;
      const id = text(item.id), page = Number(item.page), total = Number(item.pages), month = text(item.month);
      if (!/^[\w-]{1,80}-\d{1,4}$/.test(id) || !Number.isInteger(page) || page < 1 || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) continue;
      const kw = (Array.isArray(item.kw) ? item.kw : []).map(text).filter(Boolean).slice(0, 12);
      const head = text(item.head).trim() || page + '쪽';
      const co = text(item.co).trim() || '기타', name = text(item.doc).trim();
      pages.push({
        id, key: id.replace(/-\d+$/, ''), co, month, doc: name, group: co + '\n' + norm(name),
        page, pages: Number.isInteger(total) && total >= page ? total : page,
        img: safePath(item.img), thumb: safePath(item.thumb) || safePath(item.img), pdf: safePath(item.pdf),
        head, kw, n: { head: norm(head), kw: kw.map(norm), text: norm(item.text) }
      });
    }
    return pages;
  }
  /* 회사·자료마다 가장 최근 달. 같은 회사라도 자료 이름이 다르면 따로 본다(2026-12-21 이사님 변경2).
     예: A+에셋 '생명보험 라인업'은 12월이 최신, 12월 것이 아직 없는 A+에셋 '손해보험 라인업'은 11월이 최신. */
  function latestByDoc(pages) {
    const latest = new Map();
    for (const page of pages) if (!latest.has(page.group) || latest.get(page.group) < page.month) latest.set(page.group, page.month);
    return latest;
  }
  /* 점수: 낱말마다 쪽 제목 +10(제목이 그 낱말로 시작하면 +2 더), 키워드 +4, 본문 +1.
     낱말 하나라도 어디에도 없으면 0(결과에서 뺀다). */
  function score(page, words) {
    let total = 0;
    for (const word of words) {
      let hit = 0;
      if (page.n.head.includes(word)) hit += page.n.head.startsWith(word) ? 12 : 10;
      if (page.n.kw.some(k => k === word || k.includes(word) || (k.length >= 2 && word.includes(k)))) hit += 4;
      if (page.n.text.includes(word)) hit += 1;
      if (!hit) return 0;
      total += hit;
    }
    return total;
  }
  /* 기본은 회사·자료별 최신 달만. 낱말이 없으면 자료의 표지(1쪽)만 보여 준다. */
  function search(pages, query, all) {
    const words = queryWords(query), latest = latestByDoc(pages), items = [];
    for (const page of pages) {
      if (!all && latest.get(page.group) !== page.month) continue;
      if (!words.length) { if (page.page === 1) items.push({ page, score: 0 }); continue; }
      const points = score(page, words);
      if (points > 0) items.push({ page, score: points });
    }
    items.sort((a, b) => b.score - a.score || byOrder(b.page.month, a.page.month) || byOrder(a.page.co, b.page.co)
      || byOrder(a.page.doc, b.page.doc) || a.page.page - b.page.page);
    return { words, items };
  }
  /* 제목에서 찾은 낱말 자리 표시: [{t, hit}] */
  function markParts(head, words) {
    const raw = text(head).normalize('NFC');
    if (!raw || !words.length) return [{ t: raw, hit: false }];
    let flat = ''; const start = [], end = [];
    let at = 0;
    for (const ch of raw) {
      const plain = norm(ch);
      for (let i = 0; i < plain.length; i++) { flat += plain[i]; start.push(at); end.push(at + ch.length); }
      at += ch.length;
    }
    const hit = new Array(raw.length).fill(false);
    for (const word of words) {
      let from = 0, found;
      while (word && (found = flat.indexOf(word, from)) !== -1) {
        for (let k = start[found]; k < end[found + word.length - 1]; k++) hit[k] = true;
        from = found + word.length;
      }
    }
    const parts = [];
    for (let i = 0; i < raw.length;) {
      let j = i;
      while (j < raw.length && hit[j] === hit[i]) j++;
      parts.push({ t: raw.slice(i, j), hit: hit[i] });
      i = j;
    }
    return parts;
  }
  function latestTag(pages) {
    let top = '';
    for (const page of pages) if (page.month > top) top = page.month;
    return top ? '최신 ' + Number(top.slice(0, 4)) + '년 ' + monthLabel(top) : '';
  }
  /* 출처 줄: 지금 보여 주는 자료의 회사·월을 목록에서 그대로 만든다. */
  function sourceLine(pages, all) {
    const latest = latestByDoc(pages), months = new Map();
    for (const page of pages) {
      if (!all && latest.get(page.group) !== page.month) continue;
      if (!months.has(page.co)) months.set(page.co, new Set());
      months.get(page.co).add(page.month);
    }
    const rows = [...months].map(([co, set]) => { const list = [...set].sort(); return { co, list, top: list[list.length - 1] }; });
    rows.sort((a, b) => byOrder(b.top, a.top) || byOrder(a.co, b.co));
    return rows.length ? '자료: ' + rows.map(row => row.co + ' ' + row.list.map(monthLabel).join('·')).join(' · ') : '';
  }
  const metaLine = page => page.co + ' · ' + monthLabel(page.month) + ' · ' + page.page + '/' + page.pages + '쪽';
  const viewerTitle = page => page.co + ' · ' + page.doc + ' (' + monthLabel(page.month) + ') — ' + page.head;
  function countLabel(query, count, hasWords, all) {
    if (hasWords) return '‘' + text(query).trim() + '’ 관련 ' + count + '쪽';
    return all ? '전체 자료 표지' : '최신 자료 표지';
  }
  const core = { norm, queryWords, prepare, latestByDoc, score, search, markParts, latestTag, sourceLine, metaLine, viewerTitle, countLabel, monthLabel };

  /* ── 화면 ─────────────────────────────────────────────────────────────────── */
  const byId = id => document.getElementById(id);
  function el(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value != null && value !== '') node.textContent = text(value);
    return node;
  }
  const setText = (id, value) => { const node = byId(id); if (node) node.textContent = text(value); };
  const message = (host, value, error) => host.replaceChildren(el('p', error ? 'px-notice' : 'px-empty', value));

  let client = null, data = null, loading = null, bound = false;
  let epoch = 0;          // 로그아웃·계정 바뀜마다 올라간다(늦게 도착한 응답을 버린다)
  let listTurn = 0;       // 결과 목록을 새로 그릴 때마다 올라간다
  let viewTurn = 0;       // 크게 보기의 쪽이 바뀔 때마다 올라간다
  let found = [], drawn = 0, words = [];
  let current = null, returnTo = null, pushed = false, skipPop = false;

  /* 쪽 그림: 로그인 세션으로 받아 blob 주소로 만든다. 같은 그림은 한 번만 받는다. */
  const blobs = new Map();    // 경로 → { kind, url, promise, wants[], used }
  const pdfUrls = new Map();  // PDF 경로 → { url, until }
  const waiting = [];
  let running = 0, clock = 0, watcher = null;
  function pump() {
    while (running < PARALLEL && waiting.length) {
      const job = waiting.shift();
      if (!job.entry.wants.some(want => !want || want())) {                              // 검색이 바뀌어 더는 필요 없는 그림
        if (blobs.get(job.path) === job.entry) blobs.delete(job.path);
        job.done(''); continue;
      }
      running++;
      job.run().then(job.done, job.fail).finally(() => { running--; pump(); });
    }
  }
  function blobUrl(path, kind, want, first) {
    const hit = blobs.get(path);
    if (hit) { hit.used = ++clock; if (!hit.url) hit.wants.push(want); return hit.promise; }
    const entry = { kind, url: '', wants: [want], used: ++clock }, mine = epoch, from = client;
    entry.promise = new Promise((done, fail) => {
      const job = { entry, path, done, fail, run: async () => {
        const res = await from.storage.from(BUCKET).download(path);
        if (res.error || !res.data) throw res.error || new Error('no data');
        if (mine !== epoch) return '';
        entry.url = URL.createObjectURL(res.data);
        return entry.url;
      } };
      if (first) waiting.unshift(job); else waiting.push(job);
    }).then(url => { if (url) trim(kind); else if (blobs.get(path) === entry) blobs.delete(path); return url; },
      error => { if (blobs.get(path) === entry) blobs.delete(path); throw error; });
    blobs.set(path, entry);
    pump();
    return entry.promise;
  }
  /* 오래 안 쓴 그림부터 놓아 준다(지금 화면에 있는 그림은 그대로 둔다). */
  function trim(kind) {
    const list = [...blobs].filter(([, entry]) => entry.kind === kind && entry.url);
    let over = list.length - KEEP[kind];
    if (over <= 0) return;
    const onScreen = new Set(Array.from(document.querySelectorAll('#cmp-list img[src], #cmp-img[src]')).map(img => img.src));
    list.sort((a, b) => a[1].used - b[1].used);
    for (const [path, entry] of list) {
      if (over <= 0) break;
      if (onScreen.has(entry.url)) continue;
      URL.revokeObjectURL(entry.url); blobs.delete(path); over--;
    }
  }
  function fill(img, path, turn) {
    blobUrl(path, 'thumb', () => turn === listTurn && img.isConnected)
      .then(url => { if (url && img.isConnected) img.src = url; })
      .catch(() => { img.classList.add('is-missing'); });
  }
  /* 화면에 가까이 왔을 때만 그림을 받는다. */
  function watch(img, path, turn) {
    if (!path) { img.classList.add('is-missing'); return; }
    /* 오래된 브라우저: 카드가 화면에 붙은 다음(바로 뒤)에 받는다. */
    if (!('IntersectionObserver' in window)) { Promise.resolve().then(() => fill(img, path, turn)); return; }
    if (!watcher) watcher = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      watcher.unobserve(entry.target);
      fill(entry.target, entry.target.dataset.path, Number(entry.target.dataset.turn));
    }), { rootMargin: '400px 0px' });
    img.dataset.path = path; img.dataset.turn = turn;
    watcher.observe(img);
  }

  /* 목록 받기 */
  function load() {
    const host = byId('cmp-list'), mine = ++epoch;
    data = null; found = []; drawn = 0;
    host.setAttribute('aria-busy', 'true');
    setText('cmp-month', ''); setText('cmp-count', ''); setText('cmp-source', '');
    message(host, '상품비교자료를 불러오는 중입니다.');
    loading = (async () => {
      try {
        const sb = await window.paClient();
        const res = await sb.storage.from(BUCKET).download('index.json');
        if (res.error || !res.data) throw res.error || new Error('no data');
        const pages = prepare(JSON.parse(await res.data.text()));
        if (mine !== epoch) return;
        client = sb;
        data = { pages, byId: new Map(pages.map(page => [page.id, page])) };
        setText('cmp-month', latestTag(pages));
        run();
      } catch (_) {
        if (mine !== epoch) return;
        data = null;
        setText('cmp-month', '불러오기 실패');
        message(host, '상품비교자료를 불러오지 못했습니다. 연결 상태를 확인한 뒤 잠시 후 다시 시도해 주세요.', true);
        const retry = el('button', 'px-btn', '다시 불러오기');
        retry.type = 'button';
        retry.addEventListener('click', load);
        host.append(retry);
      } finally {
        if (mine === epoch) { loading = null; host.setAttribute('aria-busy', 'false'); }
      }
    })();
    return loading;
  }

  /* 찾기 → 결과 그리기 */
  function run() {
    if (!data) { if (!loading) load(); return; }
    const input = byId('cmp-q'), all = byId('cmp-all').checked, host = byId('cmp-list');
    const result = search(data.pages, input.value, all);
    words = result.words; found = result.items.map(item => item.page); drawn = 0; listTurn++;
    syncChips();
    setText('cmp-source', sourceLine(data.pages, all));
    if (!data.pages.length) { setText('cmp-count', ''); message(host, '저장된 상품비교자료가 아직 없습니다.'); return; }
    setText('cmp-count', countLabel(input.value, found.length, words.length > 0, all));
    if (!found.length) { message(host, '찾는 쪽이 없습니다. 다른 낱말로 찾아보세요.'); return; }
    host.replaceChildren();
    more();
  }
  function more() {
    const host = byId('cmp-list'), turn = listTurn;
    const old = host.querySelector('.px-more');
    if (old) old.remove();
    let take = BATCH;
    if (found.length - drawn - take <= 5) take = found.length - drawn;    // 몇 쪽 안 남으면 한꺼번에
    const cards = found.slice(drawn, drawn + take).map(page => card(page, turn));
    host.append(...cards);
    drawn += cards.length;
    if (drawn < found.length) {
      const button = el('button', 'px-more', '나머지 ' + (found.length - drawn) + '쪽 더 보기');
      button.type = 'button';
      button.addEventListener('click', () => { const first = more(); if (first) first.focus({ preventScroll: true }); });
      host.append(button);
    }
    return cards[0];
  }
  function card(page, turn) {
    const button = el('button', 'cmp-card'), img = el('img', 'cmp-thumb'), body = el('span', 'cmp-card-body'), title = el('strong', 'cmp-head');
    button.type = 'button'; button.dataset.id = page.id;
    img.alt = ''; img.decoding = 'async';                     // 제목이 바로 옆에 있어 그림 설명은 비운다
    markParts(page.head, words).forEach(part => title.append(part.hit ? el('mark', '', part.t) : document.createTextNode(part.t)));
    body.append(title, el('span', 'cmp-meta', metaLine(page)));
    if (page.kw.length) {
      const tags = el('span', 'cmp-kw');
      page.kw.slice(0, 4).forEach(word => tags.append(el('span', 'px-badge px-badge--gold', word)));
      body.append(tags);
    }
    button.append(img, body);
    watch(img, page.thumb, turn);
    return button;
  }
  function syncChips() {
    const now = norm(byId('cmp-q').value);
    byId('cmp-chips').querySelectorAll('button[data-q]').forEach(chip => chip.setAttribute('aria-pressed', String(norm(chip.dataset.q) === now)));
  }

  /* ── 크게 보기 ─────────────────────────────────────────────────────────────── */
  const isOpen = dialog => !!dialog && (dialog.open || dialog.hasAttribute('open'));
  const sibling = (page, step) => data ? data.byId.get(page.key + '-' + (page.page + step)) : null;
  function openViewer(id, opener) {
    const page = data && data.byId.get(id), dialog = byId('cmp-viewer');
    if (!page || !dialog) return;
    if (!isOpen(dialog)) {
      returnTo = opener || null;
      if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      document.documentElement.classList.add('cmp-lock');
      /* 휴대폰의 '뒤로'가 화면을 떠나지 않고 크게 보기만 닫게 한다. */
      try { window.history.pushState({ cmpViewer: 1 }, ''); pushed = true; } catch (_) { pushed = false; }
    }
    paint(page);
    byId('cmp-viewer-title').focus({ preventScroll: true });
  }
  function paint(page) {
    const img = byId('cmp-img'), note = byId('cmp-viewer-note'), body = byId('cmp-viewer-body'), turn = ++viewTurn;
    current = page;
    setText('cmp-viewer-title', viewerTitle(page));
    setText('cmp-viewer-page', page.page + ' / ' + page.pages + '쪽');
    byId('cmp-prev').setAttribute('aria-disabled', String(!sibling(page, -1)));
    byId('cmp-next').setAttribute('aria-disabled', String(!sibling(page, 1)));
    zoom(false);
    body.scrollTop = 0; body.scrollLeft = 0;
    note.hidden = true;
    img.alt = page.co + ' ' + page.doc + ' ' + page.page + '쪽';
    const big = blobs.get(page.img), small = blobs.get(page.thumb);
    if (big && big.url) img.src = big.url;
    else if (small && small.url) img.src = small.url;          // 큰 그림이 오기 전까지 작은 그림을 먼저 보여 준다
    else img.removeAttribute('src');
    const failed = () => {
      if (turn !== viewTurn) return;
      note.textContent = '그림을 불러오지 못했습니다. 연결 상태를 확인한 뒤 잠시 후 다시 시도해 주세요.';
      note.hidden = false;
    };
    if (!page.img) failed();
    else blobUrl(page.img, 'big', null, true).then(url => {
      if (turn !== viewTurn || !url) return;
      img.src = url;
      const next = sibling(page, 1);                            // 다음 쪽은 미리 받아 둔다
      if (next && next.img) blobUrl(next.img, 'big', () => turn === viewTurn, false).catch(() => {});
    }).catch(failed);
    pdfLink(page, turn);
  }
  async function pdfLink(page, turn) {
    const link = byId('cmp-pdf');
    link.hidden = true; link.removeAttribute('href');
    if (!page.pdf || !client) return;
    try {
      let hit = pdfUrls.get(page.pdf);
      if (!hit || hit.until < Date.now()) {
        const mine = epoch, res = await client.storage.from(BUCKET).createSignedUrl(page.pdf, PDF_SECONDS);
        const url = res && res.data && res.data.signedUrl;
        if (res.error || !/^https:\/\//.test(text(url)) || mine !== epoch) return;
        hit = { url, until: Date.now() + (PDF_SECONDS - 600) * 1000 };
        pdfUrls.set(page.pdf, hit);
      }
      if (turn !== viewTurn) return;
      link.href = hit.url + '#page=' + page.page;
      link.hidden = false;
    } catch (_) { /* 주소를 못 받으면 버튼을 숨긴 채 둔다 */ }
  }
  function step(by) {
    const next = current && sibling(current, by);
    if (next) paint(next);
  }
  /* 그림을 누르면 원래 크기로(다시 누르면 화면 맞춤). 누른 자리가 그대로 보이게 움직인다. */
  function zoom(on, event) {
    const button = byId('cmp-zoom'), body = byId('cmp-viewer-body'), img = byId('cmp-img');
    const was = button.getAttribute('aria-pressed') === 'true';
    if (on === was) return;
    let fx = 0.5, fy = 0, px = body.clientWidth / 2, py = 0;
    if (event && event.clientX != null && img.offsetWidth && img.offsetHeight && (event.clientX || event.clientY)) {
      const box = img.getBoundingClientRect(), frame = body.getBoundingClientRect();
      fx = (event.clientX - box.left) / box.width; fy = (event.clientY - box.top) / box.height;
      px = event.clientX - frame.left; py = event.clientY - frame.top;
    }
    button.setAttribute('aria-pressed', String(on));
    button.setAttribute('aria-label', on ? '그림 화면에 맞추기' : '그림 확대');
    body.classList.toggle('is-zoomed', on);
    if (on) { body.scrollLeft = Math.max(0, img.offsetLeft + fx * img.offsetWidth - px); body.scrollTop = Math.max(0, img.offsetTop + fy * img.offsetHeight - py); }
    else { body.scrollLeft = 0; body.scrollTop = Math.max(0, img.offsetTop + fy * img.offsetHeight - py); }
  }
  function closeViewer(fromBack) {
    const dialog = byId('cmp-viewer');
    if (!isOpen(dialog) && !current) return;
    if (typeof dialog.close === 'function' && dialog.open) dialog.close(); else dialog.removeAttribute('open');
    document.documentElement.classList.remove('cmp-lock');
    viewTurn++; current = null;
    byId('cmp-img').removeAttribute('src');
    byId('cmp-pdf').hidden = true; byId('cmp-pdf').removeAttribute('href');
    if (pushed) {
      pushed = false;
      const state = window.history.state;
      if (!fromBack && state && state.cmpViewer === 1) { skipPop = true; try { window.history.back(); } catch (_) { skipPop = false; } }
    }
    const back = returnTo && returnTo.isConnected ? returnTo : byId('cmp-q');
    returnTo = null;
    if (back && !byId('panel-compare').hidden) back.focus({ preventScroll: true });
  }
  function viewerKeys(event) {
    const dialog = byId('cmp-viewer');
    if (event.key === 'Escape') { event.preventDefault(); closeViewer(); return; }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const body = byId('cmp-viewer-body');
      if (body.scrollWidth > body.clientWidth + 1) return;       // 확대해서 좌우로 넘칠 때는 화면을 움직이게 둔다
      event.preventDefault(); step(event.key === 'ArrowLeft' ? -1 : 1); return;
    }
    if (event.key !== 'Tab') return;
    /* 초점이 크게 보기 밖으로 나가지 않게 처음과 끝을 잇는다. */
    const stops = Array.from(dialog.querySelectorAll('a[href], button')).filter(node => !node.hidden && !node.disabled && node.offsetParent !== null);
    if (!stops.length) { event.preventDefault(); return; }
    const first = stops[0], last = stops[stops.length - 1], now = document.activeElement;
    if (event.shiftKey && (now === first || !stops.includes(now))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (now === last || !stops.includes(now))) { event.preventDefault(); first.focus(); }
  }

  /* 화면 요소에 한 번만 연결한다. 요소가 없으면 false. */
  function bind() {
    if (bound) return true;
    if (typeof document === 'undefined' || !byId('cmp-list') || !byId('cmp-form') || !byId('cmp-viewer')) return false;
    bound = true;
    byId('cmp-form').addEventListener('submit', event => { event.preventDefault(); run(); });
    byId('cmp-q').addEventListener('input', () => { if (!byId('cmp-q').value.trim()) run(); else syncChips(); });
    byId('cmp-all').addEventListener('change', run);
    byId('cmp-chips').addEventListener('click', event => {
      const chip = event.target.closest('button[data-q]');
      if (!chip) return;
      byId('cmp-q').value = chip.dataset.q;
      run();
    });
    byId('cmp-list').addEventListener('click', event => {
      const button = event.target.closest('button[data-id]');
      if (button) openViewer(button.dataset.id, button);
    });
    const dialog = byId('cmp-viewer');
    dialog.addEventListener('keydown', viewerKeys);
    dialog.addEventListener('cancel', event => { event.preventDefault(); closeViewer(); });
    dialog.addEventListener('close', () => { if (!isOpen(dialog)) closeViewer(); });   // 브라우저가 직접 닫았을 때의 뒤처리
    byId('cmp-close').addEventListener('click', () => closeViewer());
    byId('cmp-prev').addEventListener('click', () => step(-1));
    byId('cmp-next').addEventListener('click', () => step(1));
    byId('cmp-zoom').addEventListener('click', event => zoom(byId('cmp-zoom').getAttribute('aria-pressed') !== 'true', event));
    window.addEventListener('popstate', () => {
      if (skipPop) { skipPop = false; return; }
      if (pushed) closeViewer(true);
    });
    return true;
  }
  /* 탭을 열 때 부른다. */
  function show() {
    if (!bind()) return;
    if (!data && !loading) load();
  }
  /* 로그아웃·계정 바뀜: 받은 자료와 그림을 모두 버린다. */
  function reset() {
    epoch++; listTurn++; viewTurn++;
    client = null; data = null; loading = null; found = []; drawn = 0; words = [];
    waiting.splice(0).forEach(job => job.done(''));
    blobs.forEach(entry => { if (entry.url) URL.revokeObjectURL(entry.url); });
    blobs.clear(); pdfUrls.clear();
    if (!bound) return;
    closeViewer();
    byId('cmp-list').replaceChildren();
    byId('cmp-q').value = ''; byId('cmp-all').checked = false;
    setText('cmp-month', ''); setText('cmp-count', ''); setText('cmp-source', '');
    syncChips();
  }

  window.ProductCompare = { show, reset, core };
})();
