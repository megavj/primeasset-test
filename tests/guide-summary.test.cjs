// 인트라넷 가이드 핵심요약 + 홈 가이드 배너(2026-12-21 시안) 회귀 시험. 별도 패키지 없이 실행한다.
//   node --test tests/guide-summary.test.cjs
// 화면에서 재는 것(가로 넘침·콘솔 오류·실제 글자 크기·누름 칸 크기)은 tests/guide-summary.playwright.cjs 가 맡는다.
'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const exists = name => fs.existsSync(path.join(root, name));
const hash = name => createHash('sha256').update(fs.readFileSync(path.join(root, name))).digest('hex').slice(0, 10);
const cut = (source, from, to) => {
  const a = source.indexOf(from), b = to == null ? source.length : source.indexOf(to, a + from.length);
  assert.ok(a >= 0 && b > a, '소스에서 구간을 찾지 못함: ' + from);
  return source.slice(a, b);
};
const DAY = 86400000;
const GUIDE = 'guide/intranet/index.html';
const guide = read(GUIDE), guideCss = read('guide/intranet/guide.css');
const chat = read('assets/members-chat.js');
const text = html => html.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');

// ── 홈 배너: 실제 스크립트의 배너 부분을 작은 흉내 화면에서 실행한다 ──
const KEY = 'pa_guide_banner_v1';
const helpers = chat.match(/^ *const read = .*\n *const write = .*\n/m)[0];
const modeSource = chat.match(/^ *const GUIDE_BANNER_KEY = .*\n *const guideBannerMode = .*\n/m)[0];
const bannerSource = cut(chat, 'let guideState = null, guideBanner = null;', '// 2026-12-10: 첫 화면 순서');
const guideBannerMode = new Function(modeSource + 'return guideBannerMode;')();
// store: 기기 저장소(창을 새로 열어도 남는다) · now: 지금 시각 · blocked: 저장소를 쓸 수 없는 브라우저
function openHome({ store = new Map(), now = Date.UTC(2026, 11, 21), blocked = false, greeting = true } = {}) {
  const clock = { now }, placed = [], focused = [], announce = { textContent: '' };
  const localStorage = {
    getItem(k) { if (blocked) throw new Error('blocked'); return store.has(k) ? store.get(k) : null; },
    setItem(k, v) { if (blocked) throw new Error('blocked'); store.set(k, String(v)); }
  };
  const el = (tag, attrs = {}, ...children) => {
    const node = { tag, attrs, children, dataset: {}, removed: false, remove() { node.removed = true; } };
    return node;
  };
  const hi = greeting ? { before(node) { placed.push(node); } } : null;
  const ask = { node: { querySelector: sel => sel === '#pa-q' ? { focus() { focused.push(sel); } } : null } };
  const api = new Function('localStorage', 'Date', 'el', 'icon', 'hi', 'announce', 'ask',
    helpers + modeSource + bannerSource + '\nreturn { banner: () => guideBanner, state: () => guideState, hideGuideBanner, onGuideOpen, loadGuideState, syncGuideBanner };'
  )(localStorage, { now: () => clock.now }, el, type => ({ tag: 'svg', icon: type, children: [] }), hi, announce, ask);
  const click = href => api.onGuideOpen({ target: { closest: sel => href && sel === 'a[href^="/guide/intranet/"]' && href.startsWith('/guide/intranet/') ? {} : null } });
  return { ...api, store, clock, placed, focused, announce, click, saved: () => store.has(KEY) ? JSON.parse(store.get(KEY)) : null,
    mode: () => api.banner() && !api.banner().removed ? api.banner().dataset.mode : null };
}
const flat = node => !node || typeof node === 'string' ? [] : [node, ...node.children.flatMap(flat)];
const words = node => typeof node === 'string' ? node : node && node.children ? node.children.map(words).join('') : '';

test('배너 모양 규칙: 처음 7일은 카드, 7일이 지나거나 가이드를 열면 한 줄, X 를 누르면 없음', () => {
  const first = 1000;
  assert.equal(guideBannerMode({ first }, first), 'card');
  assert.equal(guideBannerMode({ first }, first + 7 * DAY - 1), 'card');
  assert.equal(guideBannerMode({ first }, first + 7 * DAY), 'slim');
  assert.equal(guideBannerMode({ first, opened: first + 5 }, first + 10), 'slim');
  assert.equal(guideBannerMode({ first, hidden: first + 5 }, first + 10), null);
  assert.equal(guideBannerMode({ first, opened: 1, hidden: 2 }, first + 30 * DAY), null);
  assert.equal(guideBannerMode({ first: first + DAY }, first), 'card', '기기 시계가 뒤로 가도 카드로 남는다');
  assert.equal(guideBannerMode({}, first), 'slim', '처음 본 날을 모르면 큰 카드로 되돌리지 않는다');
});

test('처음 연 홈: 인사말 바로 위에 두 줄 카드, 누르면 가이드의 도구 목록(#tools)으로', () => {
  const home = openHome();
  assert.equal(home.placed.length, 1, '인사말 앞에 한 번만 넣는다');
  const banner = home.placed[0];
  assert.equal(banner, home.banner());
  assert.equal(banner.attrs.class, 'pa-guide-banner');
  assert.equal(home.mode(), 'card');
  const [link, close] = banner.children;
  assert.deepEqual([link.tag, link.attrs.href, link.attrs.target, link.attrs.rel], ['a', '/guide/intranet/#tools', '_blank', 'noopener']);
  assert.equal(words(link).replace(/\s+/g, ' '), '인트라넷 가이드 어떤 도구를 언제 쓰는지 한눈에›(새 창)');
  assert.deepEqual([close.tag, close.attrs.type, close.attrs['aria-label']], ['button', 'button', '인트라넷 가이드 안내 숨기기']);
  // 글자와 작은 아이콘만: 그림(img)·배경 그림 없음, 아이콘은 기존 책 모양 선 아이콘
  assert.ok(!flat(banner).some(node => node.tag === 'img'));
  assert.deepEqual(flat(banner).filter(node => node.tag === 'svg').map(node => node.icon), ['guide', 'close']);
  // 기기에 남기는 것은 처음 본 시각 하나뿐(이름·계정 정보 없음)
  assert.deepEqual(home.saved(), { first: home.clock.now });
  assert.deepEqual([...home.store.keys()], [KEY]);
});

test('같은 기기에서 6일 뒤는 카드, 7일 뒤부터는 얇은 한 줄', () => {
  const start = Date.UTC(2026, 11, 21, 9), store = new Map();
  assert.equal(openHome({ store, now: start }).mode(), 'card');
  assert.equal(openHome({ store, now: start + 6 * DAY + 23 * 3600000 }).mode(), 'card');
  assert.equal(openHome({ store, now: start + 7 * DAY }).mode(), 'slim');
  assert.equal(openHome({ store, now: start + 90 * DAY }).mode(), 'slim');
  assert.deepEqual(JSON.parse(store.get(KEY)), { first: start }, '처음 본 날은 다시 쓰지 않는다');
});

test('가이드를 한 번 열면(배너·업무 도구 어느 쪽이든) 바로 한 줄이 되고 다음에도 한 줄', () => {
  const store = new Map(), home = openHome({ store });
  home.click('/members/claim/');
  home.click(null);
  assert.equal(home.mode(), 'card', '다른 링크·빈 곳을 눌러서는 바뀌지 않는다');
  home.click('/guide/intranet/#tools');
  assert.equal(home.mode(), 'slim');
  const opened = home.saved().opened;
  assert.equal(opened, home.clock.now);
  home.clock.now += 5000;
  home.click('/guide/intranet/');
  assert.equal(home.saved().opened, opened, '두 번째부터는 다시 적지 않는다');
  assert.equal(openHome({ store, now: home.clock.now + DAY }).mode(), 'slim');
  // 업무 도구의 '인트라넷 가이드'로 열어도 같다
  const other = openHome();
  other.click('/guide/intranet/');
  assert.equal(other.mode(), 'slim');
  assert.match(chat, /node\.addEventListener\('click', onGuideOpen\); node\.addEventListener\('auxclick', onGuideOpen\);/);
});

test('X 를 누르면 그 기기에서 숨긴다: 바로 사라지고, 다시 열어도 넣지 않는다', () => {
  const store = new Map(), home = openHome({ store });
  home.hideGuideBanner({ detail: 1 });
  assert.equal(home.banner(), null);
  assert.equal(home.placed[0].removed, true);
  assert.equal(home.saved().hidden, home.clock.now);
  assert.match(home.announce.textContent, /^인트라넷 가이드 안내를 숨겼습니다\. 가이드는 업무 도구의 ‘인트라넷 가이드’에서 다시 열 수 있습니다\.$/);
  assert.deepEqual(home.focused, [], '마우스·손가락으로 누르면 초점을 옮기지 않는다');
  const again = openHome({ store, now: home.clock.now + 30 * DAY });
  assert.deepEqual(again.placed, []);
  assert.equal(again.banner(), null);
  // 자판으로 눌렀을 때는 사라진 단추 대신 질문창으로 초점을 옮긴다
  const keyboard = openHome();
  keyboard.hideGuideBanner({ detail: 0 });
  assert.deepEqual(keyboard.focused, ['#pa-q']);
});

test('저장소를 쓸 수 없는 브라우저: 배너는 보이고, X 는 이번 화면에서만 숨기며 그 사실을 알린다', () => {
  const home = openHome({ blocked: true });
  assert.equal(home.mode(), 'card');
  home.click('/guide/intranet/#tools');
  assert.equal(home.mode(), 'slim');
  home.hideGuideBanner({ detail: 1 });
  assert.equal(home.banner(), null);
  assert.match(home.announce.textContent, /저장 공간을 사용할 수 없어 이번 화면에서만 유지됩니다\.$/);
});

test('저장된 값이 깨져 있으면 처음 본 것으로 다시 시작한다', () => {
  for (const broken of ['not json', '[1,2]', '"text"', '12', 'null', '{"first":"yesterday"}', '{"first":null}']) {
    const store = new Map([[KEY, broken]]), home = openHome({ store });
    assert.equal(home.mode(), 'card', broken);
    assert.equal(home.saved().first, home.clock.now, broken);
  }
  // 숨김·열어 봄 표시는 처음 본 날이 깨져 있어도 지킨다
  assert.equal(openHome({ store: new Map([[KEY, '{"hidden":5}']]) }).banner(), null);
  assert.equal(openHome({ store: new Map([[KEY, '{"opened":5}']]) }).mode(), 'slim');
});

test('인사말이 없는 화면에는 배너를 넣지 않고, 다른 창에서 바뀐 상태를 따라간다', () => {
  const none = openHome({ greeting: false });
  assert.equal(none.banner(), null);
  none.hideGuideBanner({ detail: 1 });   // 배너가 없어도 오류 없이 지나간다
  // 다른 창에서 가이드를 열었다 → 이 창도 한 줄, 다른 창에서 숨겼다 → 이 창도 사라진다
  const store = new Map(), home = openHome({ store });
  store.set(KEY, JSON.stringify({ first: home.clock.now, opened: home.clock.now }));
  home.loadGuideState(); home.syncGuideBanner();
  assert.equal(home.mode(), 'slim');
  store.set(KEY, JSON.stringify({ first: home.clock.now, hidden: home.clock.now }));
  home.loadGuideState(); home.syncGuideBanner();
  assert.equal(home.banner(), null);
  assert.match(chat, /if \(e\.key === GUIDE_BANNER_KEY \|\| e\.key === null\) \{ loadGuideState\(\); syncGuideBanner\(\); \}/);
});

test('배너는 인사말 칸 안, 인사말(h2) 바로 앞에 넣는다 · 배너 모양은 14px 이상 글자와 44px 이상 누름 칸', () => {
  assert.match(chat, /const hi = ask\.node\.querySelector\('\.pa-chat-welcome h2'\);/);
  assert.match(bannerSource, /hi\.before\(guideBanner\);/);
  const css = read('assets/home-next-a.css');
  const section = cut(css, '16. 인트라넷 가이드 배너');
  const token = name => { const m = css.match(new RegExp(name + ':\\s*([^;]+);')); assert.ok(m, name); return m[1].trim(); };
  const px = value => { value = value.trim(); if (/^var\(/.test(value)) value = token(value.slice(4, -1)); const m = value.match(/^(\d*\.?\d+)(rem|px)$/); return m ? +m[1] * (m[2] === 'rem' ? 16 : 1) : value === 'inherit' ? Infinity : NaN; };
  const sizes = [...section.matchAll(/font-size:\s*([^;}]+)/g)].map(m => px(m[1]));
  assert.ok(sizes.length >= 4 && sizes.every(size => size >= 14), '배너 글자 크기 ' + sizes.join(', '));
  assert.match(section, /\.pa-guide-banner-link \{[^}]*min-height: 44px;/);
  assert.match(section, /\.pa-guide-banner-close \{[^}]*width: 44px; height: 44px;/);
  assert.doesNotMatch(section, /@keyframes|animation:|background-image|url\(/, '그림·움직이는 효과를 쓰지 않는다');
  // 세로가 낮은 화면(휴대폰 가로 등)에서는 질문창이 첫 화면 밖으로 밀리지 않게 배너를 숨긴다 · 320px 폭에서도 두 줄을 넘지 않게 줄인다
  assert.match(section, /@media \(max-height: 559px\) \{ \.nx-a \.pa-guide-banner \{ display: none; \} \}/);
  assert.match(section, /@media \(max-width: 359px\) \{[^@]*\.pa-guide-banner-ico \{ width: 20px; height: 20px; background: none; \}/);
  assert.doesNotMatch(section.replace(/\/\*[\s\S]*?\*\//g, ''), /:has\(/, '배너 자리는 :has() 없이 잡는다(옛 브라우저에서도 같은 모양)');
});

// ── 가이드 페이지 ─────────────────────────────────────────
const TOOLS = [   // 순서 = 화면 순서. open 은 '바로 열기'가 가는 곳
  ['claim', '보험보상답변기', '/members/claim/'], ['it', '전산답변기', '/members/it/'], ['product', '상품통합분석기', '/product/'],
  ['plan', '설계안요약', '/members/plan/'], ['b2b', '법인영업 지원', '/members/b2b/'], ['coach', '상담코치', '/members/coach/'],
  ['articles', '작성글모음', '/members/articles/'], ['ask', 'AI 업무 질문', '/members/'], ['wiki', '보험위키', '/wiki/'], ['quick', '연락망 · 전산접속', '/members/#directory']
];
const cards = [...guide.matchAll(/<article class="tool" id="tool-([\w-]+)">([\s\S]*?)<\/article>/g)].map(m => ({ key: m[1], html: m[2] }));
const card = key => cards.find(c => c.key === key).html;

test('가이드는 스크립트 없이, 검색 제외·보안 정책을 그대로 지킨다', () => {
  assert.match(guide, /<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; base-uri 'self'; form-action 'none'; object-src 'none'">/);
  assert.match(guide, /<meta name="robots" content="noindex, nofollow">/);
  assert.doesNotMatch(guide, /<script|<style|\sstyle=|\son[a-z]+=|javascript:/i, '인라인 script/style 금지');
  assert.doesNotMatch(guideCss, /@import|url\(\s*["']?https?:/i);
  assert.match(guide, /<meta property="og:url" content="https:\/\/www\.primeasset\.info\/guide\/intranet\/">/);
  assert.ok(guide.includes('href="guide.css?v=' + hash('guide/intranet/guide.css') + '"'), '가이드 ← guide.css ?v=');
  const home = read('members/index.html');
  for (const file of ['home-next-a.css', 'members-chat.js']) assert.ok(home.includes('assets/' + file + '?v=' + hash('assets/' + file) + '"'), '홈 ← ' + file);
});

test('맨 위 "이럴 땐 이 도구": 이사님 예시 7가지가 있고, 누르면 그 도구 카드로 간다', () => {
  const when = cut(guide, '<ul class="when">', '</ul>');
  const links = [...when.matchAll(/<li><a href="#(tool-[\w-]+)"><span>([^<]+)<\/span><b>([^<]+)<\/b><\/a><\/li>/g)].map(m => [m[1], m[2], m[3]]);
  assert.equal(links.length, (when.match(/<li>/g) || []).length, '모든 칸이 같은 모양');
  const brief = { '보험금 거절': '보험보상답변기', '전산': '전산답변기', '상품': '상품통합분석기', '설계안 정리': '설계안요약', '법인 고객': '법인영업 지원', '상담 연습': '상담코치', '블로그 글': '작성글모음' };
  for (const [situation, tool] of Object.entries(brief))
    assert.ok(links.some(([, when, name]) => when.includes(situation) && name === tool), situation + ' → ' + tool);
  // 모든 칸은 실제 카드로 가고, 칸에 적힌 이름은 그 카드 이름과 같다. 카드마다 가는 칸이 하나씩 있다
  for (const [id, , name] of links) {
    const tool = TOOLS.find(t => 'tool-' + t[0] === id);
    assert.ok(tool && guide.includes('id="' + id + '"'), id);
    assert.equal(name, tool[1]);
  }
  assert.deepEqual(links.map(l => l[0]).sort(), TOOLS.map(t => 'tool-' + t[0]).sort());
  assert.match(guide, /<section id="tools"[^>]*>\s*<h2 id="when-title">이럴 땐 이 도구<\/h2>/, '홈 배너가 오는 곳(#tools)이 맨 위 묶음');
  for (const id of [...guide.matchAll(/href="#([\w-]+)"/g)].map(m => m[1])) assert.ok(guide.includes('id="' + id + '"'), '#' + id);
});

test('도구 카드 10개: 작은 그림 1장 + 한 줄 역할 + 바로 열기, 펼치는 내용은 details 안에', () => {
  assert.deepEqual(cards.map(c => c.key), TOOLS.map(t => t[0]));
  assert.ok(cards.length >= 8 && cards.length <= 10);
  for (const [key, name, open] of TOOLS) {
    const html = card(key);
    assert.equal((html.match(/<details>/g) || []).length, 1, key);
    const summary = cut(html, '<summary>', '</summary>');
    assert.equal((summary.match(/<img /g) || []).length + (summary.match(/class="tool-pic ph"/g) || []).length, 1, key + ' 그림 1장');
    assert.match(summary, new RegExp('<span class="tool-name" role="heading" aria-level="3">' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?: <small>[^<]+</small>)?</span>'), key);
    const role = summary.match(/<span class="tool-role">([^<]+)<\/span>/);
    assert.ok(role && role[1].length <= 46, key + ' 역할은 한 줄(46자 이하): ' + (role && role[1].length));
    assert.doesNotMatch(summary, /<a /, key + ' 펼치는 머리 안에는 링크를 넣지 않는다');
    const act = html.slice(html.indexOf('</details>'));
    assert.match(act, new RegExp('<a class="btn btn-open" href="' + open.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '">바로 열기<span class="sr"> — [^<]+</span></a>'), key);
    const file = open.replace(/#.*$/, '').replace(/^\//, '') + 'index.html';
    assert.ok(exists(file), key + ' 가는 곳 ' + file);
    assert.match(html, /<div class="tool-more">/);
  }
});

test('그림: 가이드가 쓰는 파일이 모두 있고, 크기가 적혀 있으며, 실전 화법 원문 화면은 싣지 않는다', () => {
  const used = [...guide.matchAll(/(?:src|href)="(img\/[^"]+)"/g)].map(m => m[1]);
  assert.ok(used.length >= 20);
  for (const file of new Set(used)) assert.ok(exists('guide/intranet/' + file), file);
  for (const img of guide.match(/<img [^>]*>/g)) {
    assert.match(img, / width="\d+" height="\d+" /, img);
    assert.match(img, / alt="" /, '그림 옆 글이 설명을 맡는다: ' + img);
    assert.match(img, / loading="lazy" /, img);
  }
  // 작은 그림(t_)은 가볍게: 한 장 30KB 이하, 가이드를 처음 열 때 받는 카드 그림 10장 합계 150KB 이하
  const thumbs = [...new Set(used.filter(file => /^img\/t_/.test(file)))];
  for (const file of thumbs) assert.ok(fs.statSync(path.join(root, 'guide/intranet', file)).size <= 30000, file);
  const firstPaint = cards.map(c => (cut(c.html, '<summary>', '</summary>').match(/src="(img\/[^"]+)"/) || [])[1]).filter(Boolean);
  assert.ok(firstPaint.reduce((sum, file) => sum + fs.statSync(path.join(root, 'guide/intranet', file)).size, 0) <= 150000);
  // 회원 전용 '실전 화법 원문'(/members/wiki/)은 한 줄 소개와 링크만
  const wiki = card('wiki');
  assert.match(wiki, /<b>실전 화법 원문<\/b>\(회원 전용\)/);
  assert.deepEqual([...wiki.matchAll(/(?:src|href)="(img\/[^"]+)"/g)].map(m => m[1]).sort(), ['img/s_wiki.webp', 'img/t_wiki.webp']);
  assert.doesNotMatch(guide, /img\/[^"]*(?:talk_source|members_wiki|wiki_member)/);
});

test('탭이 있는 도구는 실제 화면의 탭 이름을 한 줄로 적는다 · 상품비교자료는 준비 중', () => {
  const tabsOf = key => { const m = card(key).match(/<span class="tool-tabs"><span class="tag">([^<]+)<\/span>([\s\S]*?)<\/span>\s*<\/span>\s*<\/span><\/summary>/); assert.ok(m, key); return [m[1], [...m[2].matchAll(/<span class="t">([^<]+)/g)].map(x => x[1])]; };
  const real = (file, pattern) => [...read(file).matchAll(pattern)].map(m => m[1].trim());
  // 상품통합분석기: 화면에 있는 탭 3개 + 아직 없는 '상품비교자료'(준비 중)
  const product = real('product/index.html', /<button[^>]*id="tab-[a-z]+"[^>]*role="tab"[^>]*>([^<]+)</g);
  assert.deepEqual(product, ['상품 질문', '보험사 소식지', '지금 중요한 내용']);
  assert.deepEqual(tabsOf('product'), ['탭', ['상품 질문', '보험사 소식지', '상품비교자료', '지금 중요한 내용']]);
  assert.match(card('product'), /<span class="t">상품비교자료<span class="soon">준비 중<\/span><\/span>/);
  assert.match(card('product'), /<span class="tab-pic ph" role="img" aria-label="상품비교자료 화면은 준비 중입니다">준비 중<\/span>\s*<p><b>상품비교자료 <span class="soon">준비 중<\/span><\/b>/);
  assert.ok(!read('product/index.html').includes('상품비교자료'), "상품비교자료 탭이 생겼으면 가이드의 '준비 중' 표시와 회색 자리표시를 실제 그림으로 바꿔 주세요");
  // 법인영업 지원 · 상담코치: 소스의 탭 이름과 같다
  assert.deepEqual(tabsOf('b2b'), ['탭', real('members/b2b/index.html', /role="tab" id="b2-tab-(?:find|customers|resources)"[^>]*>([^<]+)</g)]);
  assert.deepEqual(tabsOf('b2b')[1], ['지원사업 찾기', '내 법인고객', '상담 자료']);
  const coach = real('members/coach/index.html', /<button id="m(?:Coach|Role|Diag)"[^>]*>([^<]+)</g);
  assert.deepEqual(tabsOf('coach'), ['탭', coach]);
  assert.deepEqual(coach, ['화법도우미', '상담연습', '영업능력 진단']);
  // 펼치면 탭마다 작은 그림 + 한 줄 설명
  for (const key of ['product', 'b2b', 'coach']) {
    const rows = [...cut(card(key), '<ul class="tabs">', '</ul>').matchAll(/<li>([\s\S]*?)<\/li>/g)].map(m => m[1]);
    assert.deepEqual(rows.map(row => row.match(/<p><b>([^<]+?)\s*(?:<span|<\/b>)/)[1]), tabsOf(key)[1], key);
    for (const row of rows) assert.match(row, /class="tab-pic(?: ph)?"/, key);
  }
});

test('짧은 핵심요약: 가입·로그인·승인 설명과 긴 사용법·자주 묻는 질문을 뺐다', () => {
  const body = text(cut(guide, '<body>', '</body>'));
  for (const gone of ['가입 신청', '가입 방법', '구글 로그인', '이메일로 로그인', '승인을 기다', '승인하면', '자주 묻는 질문', '다른 브라우저로 열기'])
    assert.ok(!body.includes(gone), '빠져야 하는 설명: ' + gone);
  assert.doesNotMatch(guide, /img\/0[1-3]_|class="(?:steps|faq|toc|hero)\b/);
  assert.ok(body.length < 3000, '펼친 내용까지 모두 합쳐도 짧게(지금 ' + body.length + '자 · 줄이기 전 가이드는 3,857자에 큰 그림 10장)');
  // 3줄 안내
  const start = cut(guide, '<ol class="start">', '</ol>');
  assert.deepEqual([...start.matchAll(/<li><b>([^<]+)<\/b><span>[^<]+<\/span><\/li>/g)].map(m => m[1]), ['질문하기', '찾기', '휴대폰 메뉴']);
  // 지켜야 하는 것: 금소법 빨간 문구 1곳, 잠긴 도구 안내, 이용 문의
  assert.equal((guide.match(/금소법\(금융소비자보호법\) 심의를 받은 뒤 게시하세요\./g) || []).length, 1);
  assert.match(guide, /<p class="geumso" role="note">블로그·카페·SNS처럼 불특정 다수에게 공개하는 자료는 반드시 금소법/);
  assert.match(guide, /<section id="contact"[\s\S]*href="tel:[\d-]+"[\s\S]*href="https:\/\/open\.kakao\.com\/o\/[\w]+"/);
  assert.match(guide, /AI 답변은 참고용입니다\. 고객에게 안내하기 전에 약관·원문을 꼭 확인해 주세요\./);
});

test('가이드 모양: 글자 14px 이상, 누르는 곳 44px 이상, 낱말 중간에서 넘치지 않게', () => {
  const sizes = [...guideCss.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/font-size:\s*([^;}]+)/g)].map(m => m[1].trim());
  const px = value => { const clamp = value.match(/^clamp\((\d*\.?\d+)(rem|px),/); const m = clamp || value.match(/^(\d*\.?\d+)(rem|px)$/); assert.ok(m, '글자 크기 ' + value); return +m[1] * (m[2] === 'rem' ? 16 : 1); };
  assert.ok(sizes.length >= 15 && sizes.every(value => px(value) >= 14), sizes.join(' '));
  assert.match(guideCss, /\.btn\{[^}]*min-height:44px/);
  assert.match(guideCss, /\.when a\{[^}]*min-height:62px/);
  assert.match(guideCss, /\.more-link a\{[^}]*min-height:44px/);
  assert.match(guideCss, /\.contact a\{[^}]*min-height:44px/);
  assert.match(guideCss, /body\{[^}]*word-break:keep-all;overflow-wrap:anywhere/);
  assert.doesNotMatch(guideCss, /@keyframes|animation:|linear-gradient|box-shadow:[^;]*\d+px \d+px \d{2,}px/, '조잡한 효과 금지: 움직임·그라데이션·큰 그림자 없음');
  // 쓰는 class 는 모두 guide.css 에 있다(이름을 잘못 적어 모양이 빠지는 일 방지)
  const used = new Set([...guide.matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/)));
  for (const name of used) assert.ok(new RegExp('\\.' + name + '(?![\\w-])').test(guideCss), 'guide.css 에 없는 class: ' + name);
});
