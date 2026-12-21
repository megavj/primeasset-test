// 인트라넷 가이드 핵심요약 + 홈 배너 시안: 화면 캡처(로컬 Playwright + Chrome).
//   node tests/guide-summary.playwright.cjs <작업> [...작업] [--shots <폴더>]
//   작업: prod-before(운영 가이드, 읽기만) · home-before · home-after · home-check(배너를 실제로 눌러 본다, 캡처 없음) · home-fit(화면 크기 18가지, 캡처 없음) · guide-after
// 가짜 로그인·가짜 응답 규칙은 tests/guide-shots-lib.cjs 에 있다(실제 서버로 나가는 요청 없음, prod-before 만 운영 가이드 한 장을 읽는다).
const fs = require('node:fs');
const path = require('node:path');
const { root, origin, blocked, unmocked, launch, newContext, watch, settle, metrics } = require('./guide-shots-lib.cjs');

const args = process.argv.slice(2);
const flag = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
const shots = path.resolve(flag('--shots') || path.join(root, '../shots'));
const tasks = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--shots');
const PROD_GUIDE = 'https://www.primeasset.info/guide/intranet/';
const SIZES = [[1440, 900], [390, 844]];
const DAY = 86400000;

const report = [];
async function shoot(page, name, errors, { fullPage = true, note = '' } = {}) {
  await settle(page);
  const m = await metrics(page);
  await page.screenshot({ path: path.join(shots, name + '.png'), fullPage, animations: 'disabled' });
  const row = { file: name + '.png', width: page.viewportSize().width, pageHeight: m.height, overflowX: m.overflow, consoleErrors: errors.length, note };
  report.push(row);
  console.log(JSON.stringify(row) + (errors.length ? ' ' + JSON.stringify(errors.slice(0, 3)) : ''));
  return row;
}

// ── 운영 가이드(읽기만) ─────────────────────────────────────────
async function prodBefore(browser) {
  for (const [width, height] of SIZES) {
    const context = await newContext(browser, { width, height, login: false, allow: url => url.origin === 'https://www.primeasset.info' });
    const page = await context.newPage(), errors = watch(page);
    await page.goto(PROD_GUIDE, { waitUntil: 'networkidle' });
    await eager(page);
    await shoot(page, 'before-guide-' + width, errors, { note: '운영 ' + PROD_GUIDE });
    await context.close();
  }
}
// 늦게 읽는 그림(loading=lazy)까지 받아야 전체 길이가 맞다
const eager = page => page.evaluate(async () => {
  for (const img of document.images) img.loading = 'eager';
  await Promise.all([...document.images].map(img => img.decode().catch(() => {})));
});

// ── 인트라넷 홈(가짜 로그인) ─────────────────────────────────────────
async function openHome(browser, { width, height, before, storage }) {
  const context = await newContext(browser, { width, height, before, storage });
  const page = await context.newPage(), errors = watch(page);
  await page.goto(origin + '/members/', { waitUntil: 'load' });
  await page.waitForSelector('body.nx-live .pa-chat-welcome h2 .nx-hi-name');
  await page.waitForSelector('.nx-bento .nx-cell');
  await page.waitForFunction(() => !document.querySelector('.nx-row-skel, .pa-skel') && /남음/.test(document.querySelector('.pa-ask-quota')?.textContent || ''));
  return { context, page, errors };
}
// 질문창이 첫 화면(스크롤 전) 안에 다 들어오는지: 질문 상자 아래 끝이 화면 높이보다 위에 있어야 한다
const fold = page => page.evaluate(() => {
  const form = document.querySelector('.pa-ask-form').getBoundingClientRect(), hi = document.querySelector('.pa-chat-welcome h2').getBoundingClientRect();
  const banner = document.querySelector('.pa-guide-banner');
  const b = banner && banner.getClientRects().length ? banner.getBoundingClientRect() : null;
  // 글자가 놓인 줄 수: 글자 조각들의 세로 가운데가 서로 8px 넘게 떨어지면 다른 줄로 센다
  const lines = node => {
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT), mids = [];
    for (let t = walker.nextNode(); t; t = walker.nextNode()) { if (!t.data.trim()) continue; const r = document.createRange(); r.selectNodeContents(t); for (const x of r.getClientRects()) if (x.width > 1) mids.push((x.top + x.bottom) / 2); }
    return mids.sort((a, b) => a - b).filter((m, i, list) => i === 0 || m - list[i - 1] > 8).length;
  };
  return { viewport: innerHeight, greetingTop: Math.round(hi.top), formTop: Math.round(form.top), formBottom: Math.round(form.bottom), formInFirstScreen: form.bottom <= innerHeight,
    banner: b ? { top: Math.round(b.top), height: Math.round(b.height), mode: banner.dataset.mode, textLines: lines(banner.querySelector('.pa-guide-banner-text')),
      aboveGreeting: b.bottom <= hi.top + 1, minFont: Math.min(...[...banner.querySelectorAll('*')].filter(n => n.childElementCount === 0 && n.textContent.trim()).map(n => parseFloat(getComputedStyle(n).fontSize))),
      linkHeight: Math.round(banner.querySelector('a').getBoundingClientRect().height), closeSize: (c => c ? Math.round(c.width) + 'x' + Math.round(c.height) : null)(banner.querySelector('button')?.getBoundingClientRect()) } : null };
});
async function homeBefore(browser) {
  for (const [width, height] of SIZES) {
    const { context, page, errors } = await openHome(browser, { width, height, before: true });
    const f = await fold(page);
    await shoot(page, 'before-home-' + width, errors, { note: '가짜 로그인 · 질문창 아래 끝 ' + f.formBottom + 'px / 화면 ' + f.viewport + 'px' });
    await shoot(page, 'before-home-' + width + '-first', errors, { fullPage: false, note: '첫 화면만' });
    await context.close();
  }
}
// 배너: 카드형(처음 7일) · 한 줄형(7일 뒤 또는 가이드를 연 뒤) · 숨김(X)
async function homeAfter(browser) {
  const state = value => ({ 'pa_guide_banner_v1': JSON.stringify(value) });
  for (const [width, height] of SIZES) {
    const card = await openHome(browser, { width, height });
    await card.page.waitForSelector('.pa-guide-banner[data-mode="card"]');
    const f = await fold(card.page);
    console.log('홈 ' + width + ' 카드형 ' + JSON.stringify(f));
    await shoot(card.page, 'after-home-' + width + '-card', card.errors, { note: '배너 카드형(처음 7일) · 배너 ' + f.banner.height + 'px · 질문창 아래 끝 ' + f.formBottom + 'px / 화면 ' + f.viewport + 'px' });
    await shoot(card.page, 'after-home-' + width + '-card-first', card.errors, { fullPage: false, note: '첫 화면만' });
    await card.context.close();

    const slim = await openHome(browser, { width, height, storage: state({ first: Date.now() - 8 * DAY }) });
    await slim.page.waitForSelector('.pa-guide-banner[data-mode="slim"]');
    const g = await fold(slim.page);
    console.log('홈 ' + width + ' 한 줄형 ' + JSON.stringify(g));
    await shoot(slim.page, 'after-home-' + width + '-slim-first', slim.errors, { fullPage: false, note: '배너 한 줄형(8일째) · 배너 ' + g.banner.height + 'px · 질문창 아래 끝 ' + g.formBottom + 'px / 화면 ' + g.viewport + 'px' });
    await slim.context.close();
  }
}

// 화면 크기를 바꿔 가며: 배너가 없을 때 첫 화면에 들어오던 질문창은 배너가 있어도 첫 화면에 들어와야 한다(휴대폰 가로·낮은 창 포함).
//   배너 글자는 두 줄 이내, 인사말 위, 가로 넘침 0, 콘솔 오류 0. 세로 560px 보다 낮은 화면에서는 배너를 숨긴다.
const FIT_SIZES = [[1440, 900], [1280, 560], [1280, 559], [1093, 520], [1024, 600], [932, 430], [844, 390], [740, 360], [667, 375],
  [768, 1024], [600, 960], [412, 915], [390, 844], [390, 664], [360, 640], [360, 560], [320, 568], [320, 460]];
async function homeFit(browser) {
  const assert = require('node:assert/strict');
  const slimState = { 'pa_guide_banner_v1': JSON.stringify({ first: Date.now() - 8 * DAY }) };
  for (const [width, height] of FIT_SIZES) {
    const seen = {};
    for (const [label, options] of [['before', { before: true }], ['card', {}], ['slim', { storage: slimState }]]) {
      const { context, page, errors } = await openHome(browser, { width, height, ...options });
      await settle(page);
      const f = await fold(page), m = await metrics(page);
      seen[label] = f;
      assert.equal(m.overflow, 0, width + 'x' + height + ' ' + label + ' 가로 넘침');
      assert.equal(errors.length, 0, width + 'x' + height + ' ' + label + ' 콘솔 오류 ' + JSON.stringify(errors.slice(0, 2)));
      if (label !== 'before') {
        assert.equal(!!f.banner, height >= 560, width + 'x' + height + ' ' + label + ' 배너 보임 여부');
        if (f.banner) {
          assert.equal(f.banner.mode, label);
          assert.ok(f.banner.textLines <= 2 && f.banner.aboveGreeting && f.banner.minFont >= 14 && f.banner.linkHeight >= 44, width + 'x' + height + ' ' + label + ' ' + JSON.stringify(f.banner));
        }
        if (seen.before.formInFirstScreen) assert.ok(f.formInFirstScreen, width + 'x' + height + ' ' + label + ': 질문창이 첫 화면 밖으로 밀림(' + f.formBottom + ' > ' + height + ')');
      }
      await context.close();
    }
    const show = f => f.formBottom + (f.banner ? '(배너 ' + f.banner.height + 'px·' + f.banner.textLines + '줄)' : '(배너 없음)');
    console.log('홈 ' + width + 'x' + height + ' 질문창 아래 끝: 전 ' + seen.before.formBottom + ' → 카드형 ' + show(seen.card) + ' · 한 줄형 ' + show(seen.slim));
  }
  console.log('홈 화면 크기 ' + FIT_SIZES.length + '가지: 질문창이 첫 화면 밖으로 밀린 곳 없음 · 배너 두 줄 이내 · 가로 넘침 0 · 콘솔 오류 0');
}

// 배너를 실제로 눌러 본다: 누르면 가이드(#tools)가 새 창으로 열리고 한 줄로 바뀜 → 새로 열어도 한 줄 → X 로 숨김 → 새로 열어도 없음 → 자판으로 X
async function homeCheck(browser) {
  const assert = require('node:assert/strict');
  const mode = page => page.evaluate(() => document.querySelector('.pa-guide-banner')?.dataset.mode || null);
  const saved = page => page.evaluate(() => JSON.parse(localStorage.getItem('pa_guide_banner_v1')));
  const ready = page => page.waitForFunction(() => document.body.classList.contains('nx-live') && !document.querySelector('.nx-row-skel, .pa-skel') && /남음/.test(document.querySelector('.pa-ask-quota')?.textContent || ''));
  for (const [width, height] of SIZES) {
    const { context, page, errors } = await openHome(browser, { width, height });
    assert.equal(await mode(page), 'card');
    assert.deepEqual(Object.keys(await saved(page)), ['first']);
    // 1) 배너를 누르면 가이드가 새 창으로, 도구 목록(#tools)부터 보인다
    const [guide] = await Promise.all([context.waitForEvent('page'), page.locator('.pa-guide-banner-link').click()]);
    const guideErrors = watch(guide);
    await guide.waitForLoadState('load');
    assert.equal(guide.url(), origin + '/guide/intranet/#tools');
    await guide.waitForFunction(() => { const top = document.getElementById('tools').getBoundingClientRect().top; return top >= 0 && top < 40; });
    await guide.close();
    assert.equal(await mode(page), 'slim', '누른 뒤에는 바로 한 줄');
    assert.deepEqual(Object.keys(await saved(page)).sort(), ['first', 'opened']);
    await page.reload({ waitUntil: 'load' }); await ready(page);
    assert.equal(await mode(page), 'slim', '다시 열어도 한 줄');
    // 2) X 를 누르면 사라지고, 다시 열어도 없다. 질문창은 그대로 쓸 수 있다
    const before = await fold(page);
    await page.locator('.pa-guide-banner-close').click();
    assert.equal(await page.locator('.pa-guide-banner').count(), 0);
    assert.match(await page.locator('.pa-chat-shell > p.sr[role="status"]').textContent(), /인트라넷 가이드 안내를 숨겼습니다/);
    const after = await fold(page);
    assert.ok(after.formTop <= before.formTop && after.banner === null);
    await page.reload({ waitUntil: 'load' }); await ready(page);
    assert.equal(await page.locator('.pa-guide-banner').count(), 0, '숨긴 뒤에는 다시 열어도 없다');
    assert.deepEqual(Object.keys(await saved(page)).sort(), ['first', 'hidden', 'opened']);
    assert.ok(await page.locator('.pa-home-tools a[href^="/guide/intranet/"], a[href^="/guide/intranet/"]').count() > 0, '숨겨도 업무 도구의 인트라넷 가이드 링크는 남는다');
    await context.close();
    // 3) 자판: Tab 으로 배너 링크 → X 순서로 닿고, X 를 Enter 로 누르면 초점이 질문창으로 간다
    const key = await openHome(browser, { width, height });
    await key.page.locator('.pa-guide-banner-link').focus();
    await key.page.keyboard.press('Tab');
    assert.equal(await key.page.evaluate(() => document.activeElement.className), 'pa-guide-banner-close');
    await key.page.keyboard.press('Enter');
    assert.equal(await key.page.locator('.pa-guide-banner').count(), 0);
    assert.equal(await key.page.evaluate(() => document.activeElement.id), 'pa-q');
    await key.context.close();
    const all = [...errors, ...guideErrors, ...key.errors];
    assert.equal(all.length, 0, '콘솔 오류 ' + JSON.stringify(all.slice(0, 3)));
    console.log('홈 ' + width + ' 배너 동작 확인: 누르면 가이드 #tools 새 창 + 한 줄 · 새로 열어도 한 줄 · X 숨김 유지 · 자판 X 뒤 초점 질문창 · 콘솔 오류 0');
  }
}

// ── 새 가이드(로컬) ─────────────────────────────────────────
// 화면에서 재는 것: 가장 작은 글자, 가장 작은 누름 칸, 안 뜬 그림, 화면 밖으로 나간 칸, 갈 곳 없는 #링크
const audit = page => page.evaluate(() => {
  const shown = n => n.getClientRects().length > 0 && getComputedStyle(n).visibility !== 'hidden';
  const texts = [...document.querySelectorAll('body *')].filter(n => shown(n) && !n.closest('.sr, .skip') && [...n.childNodes].some(c => c.nodeType === 3 && c.data.trim()));
  const pseudo = [...document.querySelectorAll('body *')].filter(shown).flatMap(n => ['::before', '::after'].map(p => getComputedStyle(n, p)).filter(c => c.content && !['none', 'normal', '""'].includes(c.content)).map(c => parseFloat(c.fontSize)));
  const fonts = [...texts.map(n => parseFloat(getComputedStyle(n).fontSize)), ...pseudo];
  // 누름 칸: 글 속 링크(문장 안 밑줄 링크)는 줄 높이를 따르므로 따로 센다
  const hits = [...document.querySelectorAll('a[href], summary, button')].filter(n => shown(n) && !n.closest('.skip'));
  const size = n => { const r = n.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; };
  const inline = n => getComputedStyle(n).display === 'inline';
  const blocks = hits.filter(n => !inline(n)).map(n => ({ ...size(n), text: n.textContent.trim().replace(/\s+/g, ' ').slice(0, 24) }));
  const small = blocks.filter(b => b.h < 44 || b.w < 44);
  const images = [...document.images].filter(shown);
  const broken = images.filter(i => !i.complete || !i.naturalWidth).map(i => i.getAttribute('src'));
  const out = [...document.querySelectorAll('body *')].filter(n => shown(n) && !n.closest('.sr, .skip')).filter(n => { const r = n.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1; }).map(n => n.className || n.tagName).slice(0, 5);
  const dead = [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.getElementById(h.slice(1)));
  return { minFont: Math.min(...fonts), minHit: blocks.length ? Math.min(...blocks.map(b => b.h)) : null, smallHits: small, inlineLinks: hits.filter(inline).map(n => n.textContent.trim() + ' ' + size(n).h + 'px'), images: images.length, broken, out, dead };
});
// '이럴 땐 이 도구' 칸을 누르면 그 도구 카드가 화면 안으로 온다
async function jumpCheck(page) {
  const links = await page.locator('.when a').evaluateAll(list => list.map(a => a.getAttribute('href')));
  const missed = [];
  for (const href of links) {
    await page.locator('.when a[href="' + href + '"]').click();
    const ok = await page.evaluate(id => { const r = document.getElementById(id).getBoundingClientRect(); return location.hash === '#' + id && r.top >= -1 && r.top < innerHeight - 40; }, href.slice(1));
    if (!ok) missed.push(href);
  }
  await page.evaluate(() => { history.replaceState(null, '', location.pathname); scrollTo(0, 0); });
  return { links: links.length, missed };
}
async function guideAfter(browser) {
  for (const [width, height] of SIZES) {
    const context = await newContext(browser, { width, height, login: false });
    const page = await context.newPage(), errors = watch(page);
    await page.goto(origin + '/guide/intranet/', { waitUntil: 'load' });
    await eager(page);
    const a = await audit(page);
    const row = await shoot(page, 'after-guide-' + width, errors, { note: '접은 상태 전체' });
    console.log('가이드 ' + width + ': 높이 ' + row.pageHeight + 'px = 화면 ' + (row.pageHeight / height).toFixed(2) + '장');
    console.log('가이드 ' + width + ' 접은 상태 점검 ' + JSON.stringify(a));
    await page.locator('#tool-product details > summary').click();
    await eager(page);
    await shoot(page, 'after-guide-' + width + '-open', errors, { note: '상품통합분석기 카드를 펼친 상태' + (width < 600 ? '(휴대폰)' : '') });
    // 모든 카드를 펼친 상태에서도 같은 점검(캡처는 남기지 않는다)
    await page.locator('.tool details:not([open]) > summary').evaluateAll(list => list.forEach(s => s.click()));
    await eager(page);
    await settle(page);
    const b = await audit(page), all = await metrics(page);
    console.log('가이드 ' + width + ' 모두 펼친 상태 점검 ' + JSON.stringify(b) + ' · 높이 ' + all.height + 'px · 가로 넘침 ' + all.overflow + ' · 콘솔 오류 ' + errors.length);
    // 이동 점검은 캡처 뒤에(누른 칸·도착한 카드 표시가 캡처에 남지 않게), 새로 연 화면에서
    await page.goto(origin + '/guide/intranet/', { waitUntil: 'load' });
    console.log('가이드 ' + width + ' 이동 점검 ' + JSON.stringify(await jumpCheck(page)) + ' · 콘솔 오류 ' + errors.length);
    await context.close();
  }
}

async function main() {
  fs.mkdirSync(shots, { recursive: true });
  const browser = await launch();
  try {
    const all = { 'prod-before': prodBefore, 'home-before': homeBefore, 'home-after': homeAfter, 'home-check': homeCheck, 'home-fit': homeFit, 'guide-after': guideAfter };
    for (const task of tasks) {
      if (!all[task]) throw new Error('모르는 작업: ' + task);
      await all[task](browser);
    }
  } finally { await browser.close(); }
  if (report.length) {
    const file = path.join(shots, 'shots.json');
    const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : [];
    const merged = [...old.filter(row => !report.some(r => r.file === row.file)), ...report].sort((a, b) => a.file.localeCompare(b.file));
    fs.writeFileSync(file, JSON.stringify(merged, null, 1) + '\n');
  }
  if (unmocked.length) console.log('가짜 응답이 없어 빈 값으로 답한 요청: ' + [...new Set(unmocked)].join(', '));
  if (blocked.length) console.log('막은 바깥 요청 ' + blocked.length + '건: ' + [...new Set(blocked)].slice(0, 8).join(', '));
}
main().catch(error => { console.error('FAIL', error); process.exit(1); });
