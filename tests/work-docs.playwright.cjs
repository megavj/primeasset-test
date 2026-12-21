// 업무자료 찾기(/members/docs/) 시안 — 실제 브라우저 확인 + 화면 캡처(로컬 Playwright + Chrome).
//   NODE_PATH=<playwright 가 있는 node_modules> node tests/work-docs.playwright.cjs
//   자료: ../pipeline/out (docs_pipeline.py 가 만든 것, 환경변수 DOCS_OUT 로 바꿀 수 있다) · 캡처: ../shots (SHOTS)
// 로컬 사이트 파일을 그대로 띄우고 Supabase 요청은 전부 이 파일이 가짜로 답한다(버킷 work-docs = 로컬 out/).
// 실제 서버에는 아무것도 보내지 않는다(허용하지 않은 주소는 끊고 기록). 세션값·이름은 시험용 가짜 값이다.
// 캡처에 쓰는 쪽은 docs_pipeline 이 개인정보 표시 쪽을 뺀 뒤의 것뿐이다(뺀 쪽은 out/ 에 그림 자체가 없다).
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const OUT = path.resolve(process.env.DOCS_OUT || path.join(root, '..', 'pipeline', 'out'));
const SHOTS = path.resolve(process.env.SHOTS || path.join(root, '..', 'shots'));
const ORIGIN = 'http://127.0.0.1:8798';
const auth = fs.readFileSync(path.join(root, 'assets/auth-config.js'), 'utf8').match(/url:\s*"(https:\/\/([a-z0-9]+)\.supabase\.co)"/);
const SB = auth[1], STORAGE_KEY = 'sb-' + auth[2] + '-auth-token';
const BUCKET = 'work-docs';
const USER_ID = '00000000-0000-4000-8000-0000000000d1';
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp',
  '.json': 'application/json', '.ico': 'image/x-icon', '.pdf': 'application/pdf' };
// 캡처에 쓸 선택(자료가 바뀌면 환경변수로 바꾼다)
const PICK = {
  manualOrg: process.env.ORG_MANUAL || '메트라이프', manualQ: process.env.Q_MANUAL || '미성년자',
  esignQ: process.env.Q_ESIGN || '전자서명', silbiQ: process.env.Q_SILBI || '4세대',
  viewQ: process.env.Q_VIEW || '변천사', viewNth: Math.max(1, Number(process.env.VIEW_NTH) || 3)   // 크게 보기: 이 낱말 결과의 몇 번째 쪽
};

const b64 = value => Buffer.from(JSON.stringify(value)).toString('base64url');
function fakeSession() {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const token = b64({ alg: 'none', typ: 'JWT' }) + '.' + b64({ sub: USER_ID, role: 'authenticated', exp, email: 'member@fixture.test' }) + '.fixture';
  const user = { id: USER_ID, email: 'member@fixture.test', aud: 'authenticated', role: 'authenticated', app_metadata: { provider: 'email' }, user_metadata: {} };
  return { access_token: token, token_type: 'bearer', expires_in: 3600, expires_at: exp, refresh_token: 'fixture-refresh', user };
}
const launch = () => chromium.launch({ channel: 'chrome', headless: true, executablePath: process.env.CHROME_LOCAL || undefined,
  args: ['--disable-background-networking', '--disable-component-update', '--disable-sync', '--disable-extensions', '--no-pings',
    '--no-first-run', '--no-default-browser-check', '--host-resolver-rules=MAP * ~NOTFOUND'] });   // 가짜 응답이 없는 주소는 이름 풀이부터 실패한다

/* 지난 판 확인용: 받은 조각의 첫 자료를 '한 해 전 판'으로 한 벌 더 넣는다(그림은 같은 것을 쓴다).
   실제 자료에는 지난 판이 아직 없어서, 체크 칸이 열리는 경우는 이렇게 만들어 확인한다. */
function withOlder(part) {
  const first = part.docs && part.docs[0];
  const rows = first ? part.pages.filter(p => p.id.startsWith(first.key + '-')) : [];
  if (!rows.length) return part;
  const month = (Number(rows[0].month.slice(0, 4)) - 1) + rows[0].month.slice(4), key = 'f'.repeat(12);
  const older = rows.map(p => ({ ...p, id: key + '-' + p.page, month, pdf: '', nd: undefined }));
  return { ...part, docs: part.docs.concat({ ...first, key, month, dated: true }), pages: part.pages.concat(older) };
}

/* mode: 'member'(승인 회원) | 'out'(로그인 안 함) | 'pending'(승인 대기) | 'nobucket'(버킷·권한 없음) | 'past'(지난 판이 있는 자료) */
async function open(browser, { width = 1440, height = 900, mode = 'member' } = {}) {
  const phone = width < 500;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone,
    locale: 'ko-KR', timezoneId: 'Asia/Seoul', serviceWorkers: 'block', reducedMotion: 'reduce', acceptDownloads: false });
  const session = fakeSession();
  const log = { storage: [], blocked: [], errors: [], console: [] };
  if (mode !== 'out') await context.addInitScript(([key, value]) => { try { localStorage.setItem(key, value); } catch (_) {} },
    [STORAGE_KEY, JSON.stringify(session)]);
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': '*' };
  await context.route('**/*', async route => {
    const req = route.request(), url = new URL(req.url()), method = req.method();
    // 1) 로컬 사이트 파일
    if (url.origin === ORIGIN) {
      if (method !== 'GET') { log.blocked.push(method + ' ' + url.pathname); return route.abort(); }
      let rel = decodeURIComponent(url.pathname).replace(/^\/+/, '');
      if (rel === '' || rel.endsWith('/')) rel += 'index.html';
      const file = path.resolve(root, rel);
      if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile())
        return route.fulfill({ status: 404, contentType: 'text/plain', body: 'not found' });
      return route.fulfill({ status: 200, contentType: TYPES[path.extname(file)] || 'application/octet-stream', body: fs.readFileSync(file) });
    }
    // 2) Supabase(가짜)
    if (url.origin === SB) {
      const p = decodeURIComponent(url.pathname);
      const json = (body, status = 200) => route.fulfill({ status, contentType: 'application/json', headers: { ...cors, 'content-range': '0-0/*' }, body: JSON.stringify(body) });
      if (method === 'OPTIONS') return route.fulfill({ status: 200, headers: cors });
      const authed = (req.headers().authorization || '') === 'Bearer ' + session.access_token;
      if (p === '/auth/v1/logout') return route.fulfill({ status: 204, headers: cors });
      if (p === '/auth/v1/user') return json(session.user);
      if (p.startsWith('/auth/')) return json(session);
      const profile = { email: 'member@fixture.test', name: '시험 설계사', branch: '188본부', status: mode === 'pending' ? 'pending' : 'active', grade: '설계사', is_admin: false, profile_done: true };
      if (p === '/rest/v1/rpc/my_profile') return json([profile]);
      if (p.startsWith('/rest/v1/rpc/')) return json(null);
      if (p === '/rest/v1/members') return json({ name: profile.name, branch: profile.branch, phone: '01000000000', consent_at: '2026-11-01T00:00:00Z' });
      if (p === '/rest/v1/branches') return json([{ no: '188', sort: 1 }]);
      if (p.startsWith('/rest/v1/')) return json([]);
      // 저장소: 버킷 work-docs 만. 승인 회원의 로그인 토큰이 있어야 읽힌다(버킷 규칙 흉내).
      const sign = p.match(/^\/storage\/v1\/object\/sign\/work-docs\/(.+)$/);
      const direct = p.match(/^\/storage\/v1\/object\/work-docs\/(.+)$/);
      const rel = (sign || direct || [])[1];
      const denied = () => json({ statusCode: '404', error: 'not_found', message: 'Object not found' }, 400);
      if (!rel) { log.blocked.push(method + ' ' + p); return denied(); }
      const file = path.resolve(OUT, rel);
      const exists = file.startsWith(OUT + path.sep) && fs.existsSync(file) && fs.statSync(file).isFile();
      const allowed = mode !== 'nobucket' && authed && profile.status === 'active' && exists;
      if (sign && method === 'POST') {
        log.storage.push({ kind: 'sign', rel, authed });
        return allowed ? json({ signedURL: '/object/sign/' + BUCKET + '/' + rel + '?token=fixture-token' }) : denied();
      }
      if (direct && method === 'GET') {
        const kind = rel === 'catalog.json' ? 'catalog' : rel.startsWith('parts/') ? 'part' : /\/t\/\d+\.webp$/.test(rel) ? 'thumb' : /\/p\/\d+\.webp$/.test(rel) ? 'big' : 'other';
        log.storage.push({ kind, rel, authed });
        if (!allowed) return denied();
        const body = mode === 'past' && kind === 'part' ? JSON.stringify(withOlder(JSON.parse(fs.readFileSync(file, 'utf8')))) : fs.readFileSync(file);
        return route.fulfill({ status: 200, contentType: TYPES[path.extname(file)] || 'application/octet-stream', headers: cors, body });
      }
      log.blocked.push(method + ' ' + p);
      return denied();
    }
    // 3) 그 밖의 주소는 끊는다
    if (/^(data|blob|about|chrome):/.test(url.href)) return route.continue();
    log.blocked.push(method + ' ' + url.href.slice(0, 120));
    return route.abort();
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  page.on('pageerror', error => log.errors.push(error.message));
  page.on('console', msg => { if (msg.type() === 'error') log.console.push(msg.text().slice(0, 200)); });
  return { context, page, log };
}

// ── 확인 도구 ──────────────────────────────────────────────────────────────────
const results = [];
function check(name, ok, detail) {
  results.push({ name, ok: !!ok, detail: detail == null ? '' : String(detail) });
  if (!ok) console.log('  ✗ ' + name + (detail == null ? '' : ' — ' + detail));
}
/* 가로 넘침 · 가장 작은 글자 · (휴대폰) 44px 보다 작은 누르는 곳. 본문(#main)과 열려 있는 크게 보기만 잰다. */
const measure = page => page.evaluate(() => {
  const doc = document.documentElement;
  const scopes = [document.getElementById('main'), document.querySelector('#cmp-viewer[open]'), document.getElementById('px-gate')].filter(n => n && !n.hidden);
  const seen = node => { const r = node.getBoundingClientRect(), s = getComputedStyle(node); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  let minFont = 99, minFontText = '';
  const small = [];
  for (const scope of scopes) {
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.nodeValue.trim() || !seen(node.parentElement) || node.parentElement.closest('.sr,[hidden]')) continue;
      const size = parseFloat(getComputedStyle(node.parentElement).fontSize);
      if (size < minFont) { minFont = size; minFontText = node.nodeValue.trim().slice(0, 20); }
    }
    for (const node of scope.querySelectorAll('button, a[href], select, input')) {
      if (!seen(node) || node.closest('[hidden]')) continue;
      const r = node.getBoundingClientRect();
      if (r.height < 43.5 || r.width < 43.5) small.push((node.id || node.className || node.tagName) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
    }
  }
  return { overflow: doc.scrollWidth - doc.clientWidth, minFont, minFontText, small };
});
async function audit(page, label, phone) {
  const m = await measure(page);
  check(label + ': 가로 넘침 0', m.overflow <= 0, m.overflow + 'px');
  check(label + ': 글자 14px 이상', m.minFont >= 14, m.minFont + 'px ' + m.minFontText);
  if (phone) check(label + ': 누르는 곳 44px 이상', m.small.length === 0, m.small.slice(0, 4).join(' | '));
  return m;
}
/* 화면을 끝까지 내려 보며 작은 그림을 모두 받은 뒤 맨 위로 돌아온다(전체 캡처용). */
async function loadAllThumbs(page) {
  await page.evaluate(async () => {
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
    for (let y = 0; y < document.documentElement.scrollHeight; y += Math.round(innerHeight * 0.7)) { scrollTo(0, y); await wait(120); }
    scrollTo(0, 0);
  });
  await page.waitForFunction(() => [...document.querySelectorAll('#cmp-list img.cmp-thumb')].every(img => img.getAttribute('src') && img.complete && img.naturalWidth > 0), null, { timeout: 30000 });
  await page.waitForTimeout(150);
}
const shot = async (page, name, fullPage) => { await page.screenshot({ path: path.join(SHOTS, name), fullPage: !!fullPage }); return name; };
const cards = page => page.locator('#cmp-list button.cmp-card');
async function find(page, query) {
  await page.fill('#cmp-q', query);
  await page.click('#cmp-form button[type=submit]');
  await page.waitForFunction(q => document.getElementById('cmp-count').textContent.includes(q) && document.getElementById('cmp-list').getAttribute('aria-busy') !== 'true', query);
}
const kindButton = (page, name) => page.locator('#docs-kinds button', { hasText: name });
async function chooseKind(page, name) {
  await kindButton(page, name).click();
  await page.waitForFunction(n => [...document.querySelectorAll('#docs-kinds button')].some(b => b.textContent.includes(n) && b.getAttribute('aria-pressed') === 'true'), name);
}
const listReady = page => page.waitForFunction(() => !document.getElementById('docs-find').hidden
  && document.getElementById('cmp-list').getAttribute('aria-busy') === 'false' && document.querySelector('#cmp-list button.cmp-card, #cmp-list p'));

// ── 한 화면 크기에서 처음부터 끝까지 ───────────────────────────────────────────
async function tour(browser, catalog, width, height) {
  const phone = width < 500, tag = String(width), shots = [];
  const { context, page, log } = await open(browser, { width, height });
  const kinds = Object.fromEntries(catalog.kinds.map(k => [k.kind, k]));
  await page.goto(ORIGIN + '/members/docs/');
  await page.waitForSelector('#docs-kinds button[data-kind]');

  // 1) 처음 화면: 종류 세 개, 업무매뉴얼이 먼저. 쪽이 많은 종류는 보험사부터 고른다.
  check(tag + ' 처음: 회원 확인 뒤 본문이 보인다', await page.isHidden('#px-gate') && await page.isVisible('#main'));
  check(tag + ' 처음: 종류 버튼 = 목록의 종류 수', await page.locator('#docs-kinds button').count() === catalog.kinds.length);
  const first = catalog.kinds[0];
  check(tag + ' 처음: 첫 종류가 눌려 있다', await kindButton(page, first.kind).getAttribute('aria-pressed') === 'true');
  if (first.split) {
    check(tag + ' 처음: 보험사 고르기 = 보험사 수', await page.locator('#docs-orgs button').count() === first.orgs.length, first.orgs.length);
    check(tag + ' 처음: 찾기 칸은 보험사를 고른 뒤에 나온다', await page.isHidden('#docs-find'));
    check(tag + ' 처음: 조각 파일은 아직 받지 않는다', log.storage.every(s => s.kind === 'catalog'), log.storage.map(s => s.kind).join(','));
  }
  await audit(page, tag + ' 처음 화면', phone);
  shots.push(await shot(page, '01-처음화면-' + tag + '.png', true));

  // 2) 업무매뉴얼: 보험사 고르기 → 표지 목록 → 낱말로 찾기
  const manual = kinds['업무매뉴얼'];
  if (manual) {
    const org = manual.orgs.find(o => o.org === PICK.manualOrg) || manual.orgs[0];
    if (manual.split) await page.locator('#docs-orgs button', { hasText: org.org }).first().click(); else await page.selectOption('#docs-org', org.org);
    await listReady(page);
    check(tag + ' 업무매뉴얼: 보험사 칸에 고른 보험사', await page.inputValue('#docs-org') === org.org);
    check(tag + ' 업무매뉴얼: 표지 목록(자료 수만큼, 30건씩)', await cards(page).count() === Math.min(org.docs, org.docs - 30 <= 5 ? org.docs : 30), (await cards(page).count()) + '/' + org.docs);
    check(tag + ' 업무매뉴얼: 머리 꼬리표', (await page.textContent('#cmp-month')).includes(org.org), await page.textContent('#cmp-month'));
    check(tag + ' 업무매뉴얼: 받은 조각은 그 보험사 것 하나', log.storage.filter(s => s.kind === 'part').length === 1);
    await find(page, PICK.manualQ);
    const n = await cards(page).count();
    check(tag + ' 업무매뉴얼: ‘' + PICK.manualQ + '’ 결과 있음', n > 0, n);
    check(tag + ' 업무매뉴얼: 제목에 찾은 낱말 표시', await page.locator('#cmp-list .cmp-head mark').count() > 0);
    check(tag + ' 업무매뉴얼: 낱말 버튼', await page.locator('#cmp-chips button').count() === manual.chips.length, manual.chips.join('·'));
    await loadAllThumbs(page);
    await audit(page, tag + ' 업무매뉴얼 검색', phone);
    shots.push(await shot(page, '02-업무매뉴얼-검색-' + tag + '.png', true));
  }

  // 3) 전자청약 · 4) 실비: 한 조각이면 보험사 고르지 않고 바로 찾는다
  for (const [name, query, file] of [['전자청약', PICK.esignQ, '03-전자청약-검색-'], ['실비', PICK.silbiQ, '04-실비-검색-']]) {
    const kind = kinds[name];
    if (!kind) continue;
    await chooseKind(page, name);
    if (kind.split) await page.locator('#docs-orgs button').first().click();
    await listReady(page);
    check(tag + ' ' + name + ': 찾기 칸이 비워진다', await page.inputValue('#cmp-q') === '');
    check(tag + ' ' + name + ': 표지 목록이 나온다', await cards(page).count() > 0, await page.textContent('#cmp-count'));
    await find(page, query);
    const n = await cards(page).count();
    check(tag + ' ' + name + ': ‘' + query + '’ 결과 있음', n > 0, n);
    await loadAllThumbs(page);
    await audit(page, tag + ' ' + name + ' 검색', phone);
    shots.push(await shot(page, file + tag + '.png', true));
    if (!kind.split && kind.orgs.length > 1) {            // 보험사 고르기(화면에서 거른다: 조각을 다시 받지 않는다)
      const before = log.storage.filter(s => s.kind === 'part').length, org = kind.orgs[0].org;
      await page.fill('#cmp-q', ''); await page.dispatchEvent('#cmp-q', 'input');
      await page.selectOption('#docs-org', org);
      await page.waitForFunction(o => document.getElementById('cmp-month').textContent.includes(o), org);
      const metas = await page.locator('#cmp-list .cmp-meta').allTextContents();
      check(tag + ' ' + name + ': 보험사를 고르면 그 보험사 자료만', metas.length === Math.min(kind.orgs[0].docs, 30) || metas.length === kind.orgs[0].docs, metas.length + '/' + kind.orgs[0].docs);
      check(tag + ' ' + name + ': 보험사를 바꿔도 조각을 다시 받지 않는다', log.storage.filter(s => s.kind === 'part').length === before);
      await page.selectOption('#docs-org', '');
      await page.waitForFunction(o => !document.getElementById('cmp-month').textContent.includes(o), org);
    }
  }

  // 5) 크게 보기: 실비 자료에서 한 쪽을 연다 → 앞/다음 · 확대 · 원문 PDF · Esc
  const silbi = kinds['실비'];
  if (silbi) {
    await find(page, PICK.viewQ);
    if (!(await cards(page).count())) await find(page, PICK.silbiQ);          // 그 낱말이 없는 작은 묶음이면 실비 검색어로
    const card = cards(page).nth(Math.min(PICK.viewNth, await cards(page).count()) - 1), id = await card.getAttribute('data-id');
    await card.click();
    await page.waitForSelector('#cmp-viewer[open]');
    await page.waitForFunction(() => { const img = document.getElementById('cmp-img'); return /^blob:/.test(img.src) && img.complete && img.naturalWidth >= 900; });
    const title = await page.textContent('#cmp-viewer-title'), where = await page.textContent('#cmp-viewer-page');
    check(tag + ' 크게 보기: 제목(보험사 · 자료 — 쪽 제목)', / · .+ — /.test(title), title.slice(0, 60));
    check(tag + ' 크게 보기: 쪽 표시', /^\d+ \/ \d+쪽$/.test(where), where);
    check(tag + ' 크게 보기: 큰 그림은 열 때만 받는다', log.storage.filter(s => s.kind === 'big').length >= 1 && log.storage.filter(s => s.kind === 'big').length <= 2);
    const part = JSON.parse(fs.readFileSync(path.join(OUT, silbi.part || silbi.orgs[0].part), 'utf8'));
    const row = part.pages.find(p => p.id === id);
    if (row && row.pdf) {
      await page.waitForFunction(() => !document.getElementById('cmp-pdf').hidden);
      const href = await page.getAttribute('#cmp-pdf', 'href');
      check(tag + ' 크게 보기: 원문 PDF 는 기간 제한 주소 + 쪽 번호', href.includes('/object/sign/' + BUCKET + '/') && href.endsWith('#page=' + row.page), href.replace(/token=[^#]*/, 'token=…').slice(-60));
    } else check(tag + ' 크게 보기: 원문이 없는 자료는 PDF 버튼을 숨긴다', await page.isHidden('#cmp-pdf'));
    await audit(page, tag + ' 크게 보기', phone);
    shots.push(await shot(page, '05-크게보기-' + tag + '.png', false));
    if (await page.getAttribute('#cmp-next', 'aria-disabled') === 'false') {
      await page.click('#cmp-next');
      await page.waitForFunction(old => document.getElementById('cmp-viewer-page').textContent !== old, where);
      check(tag + ' 크게 보기: 다음 쪽', true, await page.textContent('#cmp-viewer-page'));
      await page.click('#cmp-prev');
      await page.waitForFunction(old => document.getElementById('cmp-viewer-page').textContent === old, where);
    }
    await page.click('#cmp-zoom');
    check(tag + ' 크게 보기: 그림을 누르면 확대', await page.getAttribute('#cmp-zoom', 'aria-pressed') === 'true');
    await page.click('#cmp-zoom');
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('#cmp-viewer[open]'));
    check(tag + ' 크게 보기: Esc 로 닫으면 보던 내용을 지운다', await page.textContent('#cmp-viewer-title') === '' && !(await page.getAttribute('#cmp-img', 'src')));
    // 개인정보 표시로 쪽을 뺀 자료: 원문 PDF 버튼이 없어야 한다
    const blind = part.pages.find(p => !p.pdf);
    if (blind) {
      await find(page, blind.doc.split(' ')[0]);
      const target = page.locator('#cmp-list button.cmp-card[data-id="' + blind.id + '"]');
      if (await target.count()) {
        await target.click();
        await page.waitForSelector('#cmp-viewer[open]');
        await page.waitForTimeout(400);
        check(tag + ' 크게 보기: 쪽을 뺀 자료는 원문 PDF 버튼이 없다', await page.isHidden('#cmp-pdf'));
        check(tag + ' 크게 보기: 쪽을 뺀 자료는 주소도 받지 않는다', log.storage.every(s => s.kind !== 'sign' || s.rel !== 'docs/' + blind.id.replace(/-\d+$/, '') + '/doc.pdf'));
        await page.keyboard.press('Escape');
      }
    }
  }
  // 지난 판 체크 칸: 지난 판이 없는 묶음에서는 잠겨 있다
  const past = await page.evaluate(() => ({ disabled: document.getElementById('cmp-all').disabled, label: document.getElementById('docs-past').textContent }));
  check(tag + ' 지난 판 체크 칸: 지난 판이 없으면 잠그고 그렇다고 적는다', past.disabled ? /없습니다/.test(past.label) : past.label === '지난 판도 보기', past.label);

  check(tag + ' 콘솔 오류 0', log.console.length === 0, log.console.slice(0, 3).join(' | '));
  check(tag + ' 화면 오류 0', log.errors.length === 0, log.errors.slice(0, 3).join(' | '));
  check(tag + ' 막힌 요청 0(바깥 서버로 나간 것 없음)', log.blocked.length === 0, log.blocked.slice(0, 3).join(' | '));
  check(tag + ' 저장소 요청은 모두 로그인 토큰과 함께', log.storage.every(s => s.authed !== false));
  await context.close();
  return { shots, storage: log.storage.length };
}

// ── 로그인 안 함 · 승인 대기 · 버킷 없음 ──────────────────────────────────────
async function gates(browser) {
  for (const [mode, words] of [['out', '로그인한 설계사만'], ['pending', '가입 승인된 설계사만']]) {
    const { context, page, log } = await open(browser, { mode });
    await page.goto(ORIGIN + '/members/docs/');
    await page.waitForFunction(w => document.getElementById('px-gate-msg').textContent.includes(w), words);
    check(mode + ': 안내만 보이고 본문은 숨긴다', await page.isVisible('#px-gate') && await page.isHidden('#main'), await page.textContent('#px-gate-msg'));
    check(mode + ': 자료를 아예 받지 않는다', log.storage.length === 0, log.storage.length);
    check(mode + ': 안내 줄에 갈 곳 링크', await page.locator('#px-gate-msg a[href]').count() === 1);
    await audit(page, mode + ' 안내', false);
    check(mode + ': 콘솔·화면 오류 0', log.console.length + log.errors.length === 0, log.console.concat(log.errors).slice(0, 2).join(' | '));
    await context.close();
  }
  const { context, page, log } = await open(browser, { mode: 'nobucket' });
  await page.goto(ORIGIN + '/members/docs/');
  await page.waitForFunction(() => document.getElementById('docs-note').textContent.includes('불러오지 못했습니다'));
  check('버킷 없음: 안내와 다시 불러오기', await page.locator('#docs-note button').count() === 1 && await page.isHidden('#docs-body'));
  await audit(page, '버킷 없음 안내', false);
  await page.click('#docs-note button');
  await page.waitForFunction(() => document.getElementById('docs-note').textContent.includes('불러오지 못했습니다'));
  check('버킷 없음: 다시 불러오기를 누르면 한 번 더 받아 본다', log.storage.filter(s => s.kind === 'catalog').length === 2);
  await context.close();
}

// ── 지난 판이 있는 자료: 기본은 최신 판만, 체크하면 지난 판까지 ───────────────────
async function past(browser, catalog) {
  const kind = catalog.kinds.find(k => !k.split);            // 한 조각인 종류에서 본다
  if (!kind) return;
  const { context, page, log } = await open(browser, { mode: 'past' });
  await page.goto(ORIGIN + '/members/docs/');
  await page.waitForSelector('#docs-kinds button[data-kind]');
  await chooseKind(page, kind.kind);
  await listReady(page);
  const state = () => page.evaluate(() => ({ disabled: document.getElementById('cmp-all').disabled, checked: document.getElementById('cmp-all').checked,
    label: document.getElementById('docs-past').textContent, count: document.getElementById('cmp-count').textContent }));
  const before = await state();
  check('지난 판 있음: 체크 칸이 열려 있고 꺼져 있다', !before.disabled && !before.checked && before.label === '지난 판도 보기', before.label);
  check('지난 판 있음: 기본은 최신 판만', before.count === '자료 ' + kind.docs + '건', before.count);
  await page.check('#cmp-all');
  await page.waitForFunction(old => document.getElementById('cmp-count').textContent !== old, before.count);
  const after = await state();
  check('지난 판 있음: 체크하면 지난 판까지 나온다', after.checked && after.count === '자료 ' + (kind.docs + 1) + '건', after.count);
  await page.uncheck('#cmp-all');
  await page.waitForFunction(old => document.getElementById('cmp-count').textContent !== old, after.count);
  check('지난 판 있음: 체크를 풀면 다시 최신 판만', (await state()).count === before.count, (await state()).count);
  await audit(page, '지난 판 있음', false);
  check('지난 판 있음: 콘솔·화면 오류 0', log.console.length + log.errors.length === 0, log.console.concat(log.errors).slice(0, 2).join(' | '));
  await context.close();
}

(async () => {
  if (!fs.existsSync(path.join(OUT, 'catalog.json'))) { console.error('자료가 없습니다: ' + OUT + ' (먼저 python3 -B pipeline/docs_pipeline.py)'); process.exit(2); }
  fs.mkdirSync(SHOTS, { recursive: true });
  const catalog = JSON.parse(fs.readFileSync(path.join(OUT, 'catalog.json'), 'utf8'));
  const browser = await launch();
  const made = [];
  try {
    for (const [width, height] of [[1440, 900], [390, 844]]) made.push(...(await tour(browser, catalog, width, height)).shots);
    await gates(browser);
    await past(browser, catalog);
  } finally { await browser.close(); }
  const failed = results.filter(r => !r.ok);
  fs.writeFileSync(path.join(SHOTS, '확인결과.json'), JSON.stringify({ made: new Date().toISOString(), checks: results.length, failed: failed.length, shots: made, results }, null, 1));
  console.log('확인 ' + results.length + '개 · 통과 ' + (results.length - failed.length) + ' · 실패 ' + failed.length + ' · 캡처 ' + made.length + '장 → ' + SHOTS);
  process.exit(failed.length ? 1 : 0);
})().catch(error => { console.error('중단: ' + (error && error.stack || error)); process.exit(2); });
