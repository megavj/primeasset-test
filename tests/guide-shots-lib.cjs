// 가이드 핵심요약 시안의 화면 캡처 공용 도구(로컬 Playwright + Chrome). tests/guide-*.playwright.cjs 가 함께 쓴다.
// 로그인 화면은 이 파일이 만든 가짜 세션과 가짜 응답으로만 띄운다.
//   - *.supabase.co · script.google.com · script.googleusercontent.com 요청은 모두 가짜 응답으로 돌려준다(실제 서버로 나가지 않는다).
//   - 그 밖의 바깥 주소는 모두 막는다(allow 로 허용한 주소만 통과: 운영 가이드 before 한 장을 읽을 때만 쓴다).
//   - 이름·회사·글 제목은 모두 지어낸 예시다. 실제 고객·설계사·시책 정보를 쓰지 않는다.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const origin = 'http://127.0.0.1';
const BASE = '64cef766';                      // 시안 전 기준(before 화면은 이 커밋의 파일로 띄운다)
const CHANGED = ['members/index.html', 'assets/members-chat.js', 'assets/home-next-a.css', 'guide/intranet/index.html', 'guide/intranet/guide.css'];
const mime = { html: 'text/html; charset=utf-8', js: 'application/javascript', mjs: 'application/javascript', css: 'text/css', json: 'application/json',
  svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', ico: 'image/x-icon', woff2: 'font/woff2', webmanifest: 'application/manifest+json', pdf: 'application/pdf' };

// ── 가짜 로그인 · 가짜 자료 ─────────────────────────────────────────
const authUrl = fs.readFileSync(path.join(root, 'assets/auth-config.js'), 'utf8').match(/url:\s*"(https:\/\/([a-z0-9]+)\.supabase\.co)"/);
const SB = authUrl[1], storageKey = 'sb-' + authUrl[2] + '-auth-token';
const UID = '00000000-0000-4000-8000-00000000e001';
const b64 = value => Buffer.from(JSON.stringify(value)).toString('base64url');
function fakeSession() {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const user = { id: UID, email: 'demo@example.test', aud: 'authenticated', role: 'authenticated', app_metadata: { provider: 'email' }, user_metadata: {} };
  const token = b64({ alg: 'none', typ: 'JWT' }) + '.' + b64({ sub: UID, role: 'authenticated', exp, email: user.email }) + '.fake';
  return { access_token: token, token_type: 'bearer', expires_in: 3600, expires_at: exp, refresh_token: 'fake-refresh', user };
}
const PROFILE = { email: 'demo@example.test', name: '김예시', branch: '예시본부', phone: '01000000000', status: 'active', grade: '설계사', is_admin: false, profile_done: true, consent_at: '2026-11-01T00:00:00Z' };
const menu = (id, name, description, url, category, extra) => ({ id, name, description, url, category, unlocked: true, active: true, open_new_tab: false, ...extra });
const out = { open_new_tab: true };
const MENU = [
  menu(1, '설계안요약', '설계서 핵심 쪽을 골라 카톡용 이미지로', '/members/plan/', '업무 도구'),
  menu(2, '보험보상답변기', '보상 기준과 청구 서류 확인', '/members/claim/', '업무 도구'),
  menu(3, '전산답변기', '보험사 전산 업무 절차 확인', '/members/it/', '업무 도구'),
  menu(4, 'AI영업비서(화법·상담연습)', '', '/members/coach/', '업무 도구'),
  menu(5, '작성글모음', '블로그·홈페이지용 보험 정보 글 보관하기(하루 3개)', '/members/articles/', '업무 도구'),
  menu(6, '상품통합분석기', '상품 보장과 조건 비교', '/product/', '업무 도구'),
  menu(7, '법인영업 지원', '기업 정보로 정부 지원사업 찾기·법인영업 자료실', '/members/b2b/', '업무 도구'),
  menu(8, '최신보험뉴스', '보험업계 최신 소식', '/news/', '업무 도구'),
  menu(9, '보험노트', '', 'https://example.com/note', '고객 확보·활동', out),
  menu(10, '예시 보험비교 카페', '', 'https://example.com/cafe-1', '고객 확보·활동', out),
  menu(11, '예시 정보공유 카페', '', 'https://example.com/cafe-2', '자료 카페', out),
  menu(12, '예시 상품저장소 카페', '', 'https://example.com/cafe-3', '자료 카페', out),
  menu(13, '보험위키', '보장·용어·청구 가이드', '/wiki/', '그 밖의 도구', out),
  menu(14, '예시 자료검색기', '', 'https://example.com/search', '그 밖의 도구', out)
];
const day = n => new Date(Date.UTC(2026, 11, 21 - n, 1, 30)).toISOString();
const POSTS = ['실손보험 통원 청구 서류는 금액별로 어떻게 달라지나요?', '계약 전 알릴 의무는 어디까지 알려야 하나요?', '갱신형과 비갱신형은 어떤 기준으로 비교하나요?',
  '보험금 청구는 언제까지 할 수 있나요?', '어린이보험 상담 전에 확인할 내용은 무엇인가요?'].map((question, i) =>
  ({ slug: 'demo-post-' + (i + 1), question, meta: { datePublished: day(i).slice(0, 10) } }));
const ARTICLES = ['실손보험 청구 전, 병원에서 챙길 서류 세 가지', '운전자보험과 자동차보험, 무엇이 다를까요?', '건강검진을 앞두고 확인할 보장 내용'].map((title, i) =>
  ({ id: '00000000-0000-4000-8000-0000000000a' + i, title, created_at: day(i), summary: '화면 예시용 요약입니다. 글을 열어 전체 내용을 확인하세요.', thumb: null, chars: 1500 + i * 120, tags: {} }));
const RECENT = ['실손의료비 청구에 필요한 서류는 무엇인가요?', '계약 전 알릴 의무를 설명해 주세요.', '보험금 청구 절차를 알려 주세요.'].map((question, i) =>
  ({ id: 'demo-ask-' + i, question, status: 'done', createdAt: day(i), userId: UID }));
const BASE_RPC = { my_profile: [PROFILE], my_menu: MENU, my_ask_policy: [{ allowed: true, daily_limit: 10 }], art_list: ARTICLES, art_my_quota: [{ remaining: 3, daily_limit: 3 }] };
const BASE_TABLES = { qa_member_posts: POSTS, branches: [{ no: '188', sort: 1 }], site_notice: [{ text: '', updated_at: day(3), until: null, auto_on: true, auto_kinds: {} }] };
const BASE_GAS = { askQuota: { ok: true, quota: { allowed: true, limit: 10, remaining: 10 } }, askMyStats: { ok: true, stats: { recent: RECENT } } };

const blocked = [], unmocked = [];
const pick = (value, ...input) => typeof value === 'function' ? value(...input) : value;
// rpc: { 이름: 값 | (요청 본문) => 값 } · tables: { 표: 줄 목록 | (url, method, 본문) => 줄 목록 } — 없는 이름은 빈 값으로 답하고 unmocked 에 적는다
function supabase(route, mocks) {
  const req = route.request(), url = new URL(req.url()), p = url.pathname, method = req.method();
  const single = /vnd\.pgrst\.object/.test(req.headers().accept || '');
  const json = (body, status = 200) => route.fulfill({ status, contentType: 'application/json',
    headers: { 'access-control-allow-origin': '*', 'access-control-expose-headers': 'content-range', 'content-range': '0-0/*' }, body: JSON.stringify(body) });
  if (method === 'OPTIONS') return route.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
  const session = fakeSession();
  let body = null; try { body = JSON.parse(req.postData() || 'null'); } catch (_) { /* 본문 없음 */ }
  if (p === '/auth/v1/user') return json(session.user);
  if (p.startsWith('/auth/')) return json(session);
  if (p.startsWith('/storage/')) return json(pick(mocks.storage, url, method, body) ?? []);
  if (p.startsWith('/rest/v1/rpc/')) {
    const name = p.split('/').pop(), table = { ...BASE_RPC, ...mocks.rpc };
    if (!(name in table)) { unmocked.push('rpc ' + name); return json(null); }
    return json(pick(table[name], body, url));
  }
  const name = p.replace('/rest/v1/', ''), table = { ...BASE_TABLES, ...mocks.tables };
  if (!(name in table)) { unmocked.push(method + ' ' + name); return json(single ? null : []); }
  const rows = pick(table[name], url, method, body) || [];
  if (method !== 'GET') return json(single ? (rows[0] || null) : rows);
  return json(single ? (Array.isArray(rows) ? rows[0] || null : rows) : rows);
}
// gas: (요청 본문, url) => 답 | undefined(기본 답으로)
function gasReply(route, mocks) {
  const req = route.request();
  let body = {}; try { body = JSON.parse(req.postData() || '{}'); } catch (_) { /* 빈 요청 */ }
  let reply = mocks.gas ? mocks.gas(body, new URL(req.url())) : undefined;
  if (reply === undefined) reply = BASE_GAS[body.action];
  if (reply === undefined) { unmocked.push('gas ' + (body.action || req.method())); reply = { ok: false, code: 'server' }; }
  return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(reply) });
}
const cache = new Map();
function local(route, before) {
  const url = new URL(route.request().url());
  let file = decodeURIComponent(url.pathname).slice(1);
  if (file === '' || file.endsWith('/')) file += 'index.html';
  if (file.includes('..')) return route.abort();
  const key = (before ? 'b:' : 'a:') + file;
  if (!cache.has(key)) {
    let body = null;
    try { body = before && CHANGED.includes(file) ? execFileSync('git', ['show', BASE + ':' + file], { cwd: root, maxBuffer: 64 << 20 }) : fs.readFileSync(path.join(root, file)); } catch (_) { body = null; }
    cache.set(key, body);
  }
  const body = cache.get(key);
  if (body == null) return route.fulfill({ status: 404, contentType: 'text/plain', body: 'not found' });
  return route.fulfill({ contentType: mime[file.split('.').pop().toLowerCase()] || 'application/octet-stream', body });
}

// ── 공통 도구 ─────────────────────────────────────────
const launch = () => chromium.launch({ channel: 'chrome', headless: true, executablePath: process.env.CHROME_LOCAL || undefined,
  args: ['--disable-background-networking', '--disable-component-update', '--no-first-run', '--no-default-browser-check'] });
// before: 시안 전 파일로 · login: 가짜 로그인 · storage: 미리 넣을 localStorage 값 · allow: 통과시킬 바깥 주소 · rpc/tables/gas/storageApi: 가짜 응답 덮어쓰기 · init: 화면 스크립트보다 먼저 돌릴 함수
async function newContext(browser, { width, height, before = false, login = true, storage = {}, allow = null, rpc = {}, tables = {}, gas = null, storageApi = null, dpr = 1, init = null, initArg = null } = {}) {
  const phone = width < 600, mocks = { rpc, tables, gas, storage: storageApi };
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: dpr, isMobile: phone, hasTouch: phone,
    locale: 'ko-KR', timezoneId: 'Asia/Seoul', serviceWorkers: 'block', reducedMotion: 'reduce', acceptDownloads: false });
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin === origin) return local(route, before);
    if (url.hostname.endsWith('.supabase.co')) return supabase(route, mocks);
    if (/^script\.google(usercontent)?\.com$/.test(url.hostname)) return gasReply(route, mocks);
    if (allow && allow(url)) return route.continue();
    blocked.push(url.origin + url.pathname.slice(0, 40));
    return route.abort();
  });
  if (typeof context.routeWebSocket === 'function') await context.routeWebSocket('**/*', ws => ws.close());
  await context.addInitScript(([key, session, extra]) => {
    try {
      if (session) localStorage.setItem(key, JSON.stringify(session));
      for (const [k, v] of Object.entries(extra)) localStorage.setItem(k, v);
    } catch (_) { /* 저장소를 못 쓰는 화면은 그대로 */ }
  }, [storageKey, login ? fakeSession() : null, storage]);
  if (init) await context.addInitScript(init, initArg);
  return context;
}
function watch(page) {
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 200)); });
  page.on('pageerror', e => errors.push('pageerror: ' + String(e.message).slice(0, 200)));
  return errors;
}
async function settle(page, ms = 250) {
  await page.evaluate(async () => { await document.fonts.ready; await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); });
  await page.waitForTimeout(ms);
}
const metrics = page => page.evaluate(() => ({ overflow: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth), height: document.documentElement.scrollHeight }));

// 가이드 카드용 그림: 지금 화면(1024×640 권장, dpr 2)을 찍어 guide/intranet/img/ 에 두 장으로 저장한다.
//   s_<key>.webp = 크게 보기(1280×800) · t_<key>.webp = 카드 작은 그림(400×250). clip 을 주면 그 부분만(16:10 로 맞춰서) 쓴다.
const IMG = path.join(root, 'guide/intranet/img');
async function saveCard(page, key, { clip = null } = {}) {
  const sharp = require('sharp');
  await settle(page);
  const raw = await page.screenshot({ animations: 'disabled', ...(clip ? { clip } : {}) });
  const meta = await sharp(raw).metadata();
  const want = 16 / 10, w = meta.width, h = Math.min(meta.height, Math.round(w / want));
  const base = () => sharp(raw).extract({ left: 0, top: 0, width: w, height: h });
  await base().resize(1280, 800, { fit: 'cover', position: 'top' }).webp({ quality: 80 }).toFile(path.join(IMG, 's_' + key + '.webp'));
  await base().resize(400, 250, { fit: 'cover', position: 'top' }).webp({ quality: 78 }).toFile(path.join(IMG, 't_' + key + '.webp'));
  const size = name => fs.statSync(path.join(IMG, name)).size;
  console.log('그림 ' + key + ': s ' + size('s_' + key + '.webp') + 'B · t ' + size('t_' + key + '.webp') + 'B');
}

module.exports = { root, origin, BASE, CHANGED, SB, UID, storageKey, fakeSession, PROFILE, MENU, POSTS, ARTICLES, RECENT, day,
  blocked, unmocked, launch, newContext, watch, settle, metrics, saveCard, IMG };
