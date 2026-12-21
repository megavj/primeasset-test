// 가이드 카드용 그림(B조): 보험보상답변기 · 전산답변기 · 상담코치(3개 모드) · 설계안요약 · 보험위키 · 빠른 창(연락망·전산접속) · AI 업무 질문.
//   node tests/guide-cards-b.playwright.cjs [작업 ...]     (작업을 안 적으면 전부)
//   작업: claim · it · coach · plan · wiki · quick · ask · thumbs      선택: --size=1200x750 · --with-banner · --debug(../shots/_raw 에 원본 PNG)
// 가짜 로그인·가짜 응답 규칙은 tests/guide-shots-lib.cjs 에 있다(실제 서버로 나가는 요청 없음).
// 화면에 보이는 사람·보험사·연락처는 모두 지어낸 예시다('김예시', '한빛생명', 02-0000-0000 …). '실전 화법 원문'(/members/wiki/)은 찍지 않는다.
const fs = require('node:fs');
const path = require('node:path');
const { root, origin, launch, newContext, watch, settle, saveCard, unmocked, blocked, IMG } = require('./guide-shots-lib.cjs');

// 화면 크기: 기본 1024×640(16:10). --size 1200x750 처럼 바꿀 수 있다(1100px 이하에서는 상단 메뉴가 '메뉴' 단추로 접힌다).
const sizeArg = (process.argv.find(a => /^--size=\d+x\d+$/.test(a)) || '').slice(7).split('x').map(Number);
const W = sizeArg[0] || 1024, H = sizeArg[1] || 640;
const raw = path.resolve(root, '../shots/_raw');
const debug = process.argv.includes('--debug');
const picked = process.argv.slice(2).filter(a => !a.startsWith('--'));
const homeBefore = !process.argv.includes('--with-banner');   // 홈 그림(ask·quick)은 기본으로 가이드 배너가 없는 모습(시안 전 파일)으로 찍는다
const summary = [];

// 답변기·코치가 처음에 묻는 '내 상태'(GAS whoami)의 가짜 답
const WHOAMI = { ok: true, user: { admin: false }, processor: { online: true }, ai: { ready: true }, limits: { perHour: 30 } };
// 상담코치 가짜 답(기존 화면 시험에 쓰던 예시 문장)
const FIRST = '보험료가 부담되시는군요. 매달 어느 정도가 편하실까요? 그 범위에서 꼭 필요한 보장부터 함께 살펴볼게요.';
const COACH = {
  scripts: [{ len: '짧게', label: '예산 먼저 확인하기', text: FIRST },
    { len: '자세히', label: '우선순위 정하기', text: '처음 계획하신 금액보다 높아 고민되실 것 같아요. 가장 걱정되는 부분을 하나만 짚어주시면, 기존 보장과 겹치는 부분부터 같이 확인해 볼까요?' }],
  recommended: FIRST, summary: '보험료가 비싸다고 느끼는 고객에게 보낼 첫 답변입니다.',
  analysis: '가격 부담을 먼저 인정하면 고객이 편하게 대화를 이어갈 수 있습니다. 예상한 예산과 실제 제안 금액의 차이를 확인해 보세요.',
  coaching: '먼저 월 예산을 묻고, 고객이 중요하게 생각하는 보장을 확인합니다. 한 번에 한 가지씩 질문해 보세요.',
  expected_response: '한 달에 10만 원 정도 생각했어요.', follow_up: '말씀하신 예산 안에서 어떤 보장을 먼저 챙기고 싶으세요?',
  compliance: '보장 내용과 조건은 상품별로 확인해 주세요.'
};
const CUSTOMER = { stage: '첫 상담', customer: '설명은 잘 들었는데, 생각보다 보험료가 비싸네요. 조금 더 고민해 볼게요.' };
const ROLE = { stage: '예산 확인', customer: '한 달에 10만 원 정도면 좋겠어요. 어떤 부분부터 줄일 수 있을까요?',
  feedback: { score: 85, strengths: '고객의 부담에 공감하고 편하게 답할 수 있는 질문으로 대화를 이어갔어요.',
    weaknesses: '보장 중 꼭 필요한 부분도 함께 확인해 보세요.', breakdown: { 공감: 45, 질문: 40 },
    model_script: [FIRST, '지금 갖고 계신 보장과 겹치는 부분부터 같이 확인해 볼까요?'], compliance: '조건과 보장 범위가 달라질 수 있음을 설명해 주세요.' } };
const toolGas = body => {
  if (body.action === 'whoami') return WHOAMI;
  if (body.action === 'callClaude') {
    const req = body.req || {}, last = (req.messages || []).at(-1) || {};
    return { ok: true, data: req.mode === 'coach' ? COACH : last.content === '상담시작' ? CUSTOMER : ROLE };
  }
  return undefined;
};
// 손생보 연락망의 가짜 문서(지어낸 보험사·사람·번호)
const CONTACTS = { asof: '2026-12-01', has_file: true, insurers: [
  { name: '한빛생명', kind: '생명', rows: [
    { label: '설계사 지원센터', value: '1500-0000' }, { label: '청약 팩스', value: '02-0000-1111' },
    { label: '매니저', value: '▼예시본부\n김예시 매니저 010-0000-0000\nhanbit@example.test' }] },
  { name: '새봄화재', kind: '손해', rows: [
    { label: '설계사 지원센터', value: '1600-0000' }, { label: '보상 접수 팩스', value: '02-0000-2222' },
    { label: '매니저', value: '▼예시본부\n이보기 매니저 010-0000-0001\nsaebom@example.test' }] },
  { name: '가람화재', kind: '손해', rows: [
    { label: '설계사 지원센터', value: '1700-0000' }, { label: '청약 팩스', value: '02-0000-3333' }] },
  { name: '나래생명', kind: '생명', rows: [
    { label: '설계사 지원센터', value: '1800-0000' }, { label: '청약 팩스', value: '02-0000-4444' }] }
] };

// 상담코치의 '상황 예시'는 화면을 열 때마다 무작위로 섞인다 → 다시 찍어도 같은 그림이 나오게 그 화면의 난수만 고정한다
const fixedRandom = seed => { let s = seed >>> 0; Math.random = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
// 빠른 창은 열리고 30ms 뒤에 찾기 칸으로 초점이 간다 → 그 뒤에 찍어야(keep 이 초점을 뺀다) 다시 찍어도 같은 그림이 나온다. 폰 폭에서는 초점이 안 가므로 잠깐만 기다린다.
const searchFocused = page => page.waitForFunction(() => document.activeElement?.matches('dialog.pa-qp .pa-qp-search'), null, { timeout: 1500 }).catch(() => {});

async function open(browser, url, options = {}) {
  const context = await newContext(browser, { width: W, height: H, dpr: 2, gas: toolGas, ...options });
  const page = await context.newPage(), errors = watch(page);
  page.setDefaultTimeout(12000);
  await page.goto(origin + url, { waitUntil: 'load' });
  return { context, page, errors };
}
async function keep(page, key, errors, note, { top = true } = {}) {
  await page.mouse.move(1, 1);
  await page.evaluate(toTop => { if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); if (toTop) window.scrollTo(0, 0); }, top);
  await saveCard(page, key);
  if (debug) { fs.mkdirSync(raw, { recursive: true }); await page.screenshot({ path: path.join(raw, 'b-' + key + '.png') }); }
  summary.push({ key, consoleErrors: errors.length, note, errors: errors.slice(0, 3) });
}

const tasks = {
  // 1. 보험보상답변기: 질문칸에 화면에 있는 예시 질문 하나를 넣은 첫 화면(서류 첨부 칸이 함께 보인다)
  async claim(browser) {
    const { context, page, errors } = await open(browser, '/members/claim/');
    await page.waitForSelector('#cl-app:not([disabled])');
    await page.waitForFunction(() => document.getElementById('cl-gate').hidden && /준비됨/.test(document.getElementById('cl-st-ai').textContent));
    const example = await page.locator('#cl-form [data-example]').first().getAttribute('data-example');
    await page.fill('#cl-q', example);
    await keep(page, 'claim', errors, '보험보상답변기 첫 화면(예시 질문 입력, 서류 첨부 칸)');
    await context.close();
  },
  // 2. 전산답변기: 보험사·업무 고르기와 질문칸이 보이는 첫 화면
  async it(browser) {
    // 고르기 칸까지 한 화면에 담으려고 이 화면만 조금 크게(1100×688, 같은 16:10 · 상단 메뉴가 접히는 폭 그대로) 찍는다
    const { context, page, errors } = await open(browser, '/members/it/', W === 1024 ? { width: 1100, height: 688 } : {});
    await page.waitForSelector('#it-app:not([hidden])');
    await page.waitForFunction(() => /준비됨/.test(document.getElementById('it-st-ai').textContent));
    // '보험사·업무 직접 선택'을 펼치고, 제목이 상단 메뉴 바로 아래에 오게 내려 질문칸과 고르기 칸을 한 화면에 담는다
    await page.evaluate(() => {
      document.getElementById('it-options').open = true;
      const nav = document.querySelector('.g-nav').getBoundingClientRect().bottom, title = document.querySelector('main h1').getBoundingClientRect().top;
      window.scrollTo(0, Math.max(0, title + scrollY - nav - 12));
    });
    await keep(page, 'it', errors, '전산답변기 첫 화면(질문칸 + 보험사·업무 직접 선택)', { top: false });
    await context.close();
  },
  // 3. 상담코치: 화법도우미(추천 멘트가 나온 대화) · 상담연습(가상 고객의 첫 카톡) · 영업능력 진단(6문항)
  async coach(browser) {
    const { context, page, errors } = await open(browser, '/members/coach/', { init: fixedRandom, initArg: 1 });
    await page.waitForSelector('#app:not([hidden])');
    await page.fill('#input', '설명은 잘 들었는데 보험료가 비싸다고 하는 고객에게 어떻게 답하면 좋을까요?');
    await page.click('#send');
    await page.waitForSelector('#rwrap .ptext, #rwrap .copyrec');
    await keep(page, 'coach_talk', errors, '상담코치 화법도우미(질문 → 추천 멘트 말풍선 + 분석·코칭)');
    await page.click('#mRole');
    await page.waitForSelector('#rolebar:not([hidden])');
    await page.click('#startBtn');
    await page.waitForFunction(() => /보험료가 비싸네요/.test(document.getElementById('kchat').textContent));
    await keep(page, 'coach_role', errors, '상담코치 상담연습(가상 고객의 첫 카톡)');
    await page.click('#mDiag');
    await page.waitForSelector('#diagform:not([hidden])');
    await keep(page, 'coach_diag', errors, '상담코치 영업능력 진단(6문항)');
    await context.close();
  },
  // 4. 설계안요약: 설계서 PDF 올리기 첫 화면
  async plan(browser) {
    const { context, page, errors } = await open(browser, '/members/plan/', { rpc: { plan_bro: false }, tables: { plan_jobs: [] } });
    await page.waitForSelector('#app:not([hidden])');
    await page.waitForSelector('#drop');
    // 그림 아래 끝에 반쯤 걸리는 바닥글 한 줄은 가린다(화면 내용은 그대로)
    await page.evaluate(() => { for (const foot of document.querySelectorAll('body > footer, footer.g-footer, .g-footer')) foot.style.visibility = 'hidden'; });
    await keep(page, 'plan', errors, '설계안요약 첫 화면(설계서 PDF 올리기)');
    await context.close();
  },
  // 5. 보험위키: 지식지도 첫 화면(회원 확인을 통과해야 본문이 붙는다 → 가짜 로그인). /members/wiki/(실전 화법 원문)는 찍지 않는다.
  async wiki(browser) {
    const { context, page, errors } = await open(browser, '/wiki/');
    await page.waitForFunction(() => { const gate = document.querySelector('body > section.wrap'); return gate && gate.hidden; });
    await keep(page, 'wiki', errors, '보험위키 첫 화면(지식지도)');
    await context.close();
  },
  // 6. 빠른 창: 원수사 전산접속(공개 보험사 목록) · 손생보 연락망(지어낸 연락처)
  async quick(browser) {
    const home = async extra => {
      const opened = await open(browser, '/members/', { before: homeBefore, ...extra });
      await opened.page.waitForSelector('body.nx-live .nx-quick .nx-q');
      await opened.page.waitForFunction(() => !document.querySelector('.nx-row-skel, .pa-skel') && /남음/.test(document.querySelector('.pa-ask-quota')?.textContent || ''));
      return opened;
    };
    const portals = await home();
    await portals.page.locator('.nx-quick .nx-q', { hasText: '원수사 전산접속' }).click();
    await portals.page.waitForSelector('dialog.pa-qp[open] .pa-qp-portal');
    await searchFocused(portals.page);
    await keep(portals.page, 'quick', portals.errors, '원수사 전산접속 창(보험사 전산 바로 열기 목록)');
    await portals.context.close();
    const contacts = await home({ rpc: { my_shared_doc: CONTACTS } });
    await contacts.page.locator('.nx-quick .nx-q', { hasText: '손생보 연락망' }).click();
    await contacts.page.waitForSelector('dialog.pa-qp[open] .pa-qp-card');
    await searchFocused(contacts.page);
    await keep(contacts.page, 'quick_contacts', contacts.errors, '손생보 연락망 창(지어낸 보험사·연락처)');
    await contacts.context.close();
  },
  // 7. AI 업무 질문: 인트라넷 홈 첫 화면(질문창)
  async ask(browser) {
    const { context, page, errors } = await open(browser, '/members/', { before: homeBefore });
    await page.waitForSelector('body.nx-live .pa-chat-welcome h2 .nx-hi-name');
    await page.waitForFunction(() => !document.querySelector('.nx-row-skel, .pa-skel') && /남음/.test(document.querySelector('.pa-ask-quota')?.textContent || ''));
    await keep(page, 'ask', errors, '인트라넷 홈 첫 화면(김예시님 · 질문창)');
    await context.close();
  },
  // 기존 그림에서 카드용 작은 그림만 만든다(위쪽 16:10, 400×250). 기존 jpg 는 그대로 둔다.
  async thumbs() {
    const sharp = require('sharp');
    for (const [key, file] of [['articles', '06_articles.jpg'], ['locker', '07_locker.jpg'], ['answer', '09_ask_answer.jpg']]) {
      const source = path.join(IMG, file), meta = await sharp(source).metadata();
      const height = Math.min(meta.height, Math.round(meta.width / 1.6));
      await sharp(source).extract({ left: 0, top: 0, width: meta.width, height }).resize(400, 250).webp({ quality: 78 }).toFile(path.join(IMG, 't_' + key + '.webp'));
      console.log('그림 ' + key + ': t ' + fs.statSync(path.join(IMG, 't_' + key + '.webp')).size + 'B ← ' + file);
      summary.push({ key: 't_' + key, consoleErrors: 0, note: file + ' 위쪽 16:10' });
    }
  }
};

async function main() {
  const names = picked.length ? picked : Object.keys(tasks);
  const browser = await launch();
  const failed = [];
  try {
    for (const name of names) {
      if (!tasks[name]) throw new Error('모르는 작업: ' + name);
      try { await tasks[name](browser); }
      catch (error) { failed.push(name); console.error('실패 ' + name + ': ' + String(error.message).split('\n')[0]); }
    }
  } finally { await browser.close(); }
  for (const row of summary) console.log(JSON.stringify(row));
  if (unmocked.length) console.log('가짜 응답이 없어 빈 값으로 답한 요청: ' + [...new Set(unmocked)].join(', '));
  if (blocked.length) console.log('막은 바깥 요청 ' + blocked.length + '건: ' + [...new Set(blocked)].slice(0, 8).join(', '));
  if (failed.length) { console.error('실패한 작업: ' + failed.join(', ')); process.exit(1); }
}
main().catch(error => { console.error('FAIL', error); process.exit(1); });
