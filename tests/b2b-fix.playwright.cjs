// NODE_PATH=$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules node tests/b2b-fix.playwright.cjs [--baseline]
// 2026-12-21 법인영업 검수 후속(pa-static-v68-b2b-fix)을 실제 브라우저(390·1440)에서 확인한다.
// 테스트 전용. 모든 요청은 오프라인 브라우저 안에서 처리하며 인증 설정·SDK·서비스워커를 읽지 않는다. 회사·사람·번호는 모두 가상이다.
// --baseline: 고치기 전 코드(61b7859f)로 같은 장면을 돌려 차이만 기록한다(검증 없음).
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const shots = path.resolve(process.env.B2B_FIX_SHOTS || path.join(root, '../shots'));
const origin = 'http://127.0.0.1';
const url = origin + '/members/b2b/';
const day = '2026-12-21T09:12:00+09:00';
const baseline = process.argv.includes('--baseline');
const phase = baseline ? 'before' : 'after';
function asset(file) {
  // 고치기 전 파일은 git에서 꺼낸다(작업 폴더는 건드리지 않는다).
  if (baseline) return require('node:child_process').execFileSync('git', ['show', '61b7859f:' + file], { cwd: path.dirname(fs.realpathSync(__dirname)) });
  return fs.readFileSync(path.join(root, file));
}

function mock() {
  const owner = 'mock-owner';
  const base = { owner, business_entity: '법인', status: '등록', certifications: [], female: 'unknown', seen_notice_ids: [], employees: null,
    created_at: '2026-12-01T00:00:00Z', updated_at: '2026-12-01T00:00:00Z', memo: null, next_contact_on: null, consent_on: null };
  const customers = [
    // 재무 숫자를 손으로 넣어 저장한 고객(서류에서는 재무를 못 읽은 상태)
    { ...base, id: 'c0', name: '가상화장품(주)', business_no: '1238145672', corporate_no: '1101110000001', representative: '김가상',
      region: '서울', district: '강서구', industry: '도·소매업', business_type: '도매 및 소매업', business_item: '화장품 · 전자상거래업', products: '화장품 · 전자상거래업',
      opened_on: '2016-06-27', financial_year: 2025, revenue: 2400500000, operating_profit: -360250000, net_profit: -480000000,
      assets: 12000000000, liabilities: 9600000000, equity: 2400000000, confirmed_at: '2026-12-10T00:00:00Z' },
    // 새 처리기가 읽은 서류가 있는 고객(재무 숫자는 서류에만 있음)
    { ...base, id: 'c1', name: '가상식품(주)', business_no: '1238145673', corporate_no: '1345110000002', representative: '이가상',
      region: '경기', district: '용인시', industry: '제조업', business_type: '제조업', business_item: '김치 · 식품제조가공업', products: '김치 · 식품제조가공업',
      opened_on: '2021-10-01', financial_year: 2025, revenue: null, operating_profit: null, net_profit: null, assets: null, liabilities: null, equity: null,
      confirmed_at: '2026-12-10T00:00:00Z' },
    // 서류만 올리고 아직 확인하지 않은 고객('읽은 값 확인' 화면)
    { ...base, id: 'c2', name: '새 법인고객', business_no: null, corporate_no: null, representative: null, region: null, district: null, industry: null,
      business_type: null, business_item: null, products: null, opened_on: null, financial_year: null, revenue: null, operating_profit: null, net_profit: null,
      assets: null, liabilities: null, equity: null, confirmed_at: null, created_at: '2026-12-21T00:00:00Z' }
  ];
  const field = (value, confidence = 0.95, source = '서류 원문') => ({ value, source, confidence });
  const doc = (id, customer_id, kind, fields, more = {}) => ({ id, customer_id, owner, kind, file_name: more.file || kind + '.pdf', size: 1000, storage_path: 'mock/' + id,
    status: 'done', rrn_found: !!more.rrn, created_at: '2026-12-20T00:00:00Z', updated_at: '2026-12-20T00:00:00Z',
    extracted: { version: 1, fields, warnings: more.warnings || [] } });
  const registration = { name: field('가상신규(주)'), business_no: field('123-81-45674'), corporate_no: field('110111-0000003'), representative: field('박가상'),
    opened_on: field('2020-03-02'), address: field('서울특별시 강서구 가상로 1'), region: field('서울'), district: field('강서구'),
    business_type: field('도매 및 소매업 · 제조업', 0.85), business_item: field('화장품 · 전자상거래 소매업', 0.85), products: field('화장품 · 전자상거래 소매업', 0.75),
    business_entity: field('법인', 0.9), industry: field('도·소매업', 0.65) };
  // 새 처리기의 표준재무제표증명 결과: 화면이 모르는 새 항목(유동자산 등)이 섞여 있어도 문제없어야 한다.
  const statement = { name: field('가상신규(주)'), business_no: field('123-81-45674'), corporate_no: field('110111-0000003'), financial_year: field(2025, 0.9),
    revenue: field(5400251234, 0.9), operating_profit: field(300130567, 0.9), net_profit: field(250070891, 0.9),
    assets: field(1800900123, 0.9), liabilities: field(1100600045, 0.9), equity: field(700300078, 0.9),
    current_assets: field(1500400000, 0.9), current_liabilities: field(600200000, 0.9), interest_expense: field(30100000, 0.9),
    main_business_type: field('도매 및 소매업', 0.85), main_business_item: field('화장품', 0.85) };
  const docs = [
    doc('d0', 'c0', '사업자등록증', { name: field('가상화장품(주)'), business_no: field('123-81-45672'), corporate_no: field('110111-0000001') }, { rrn: true }),
    // 예전 처리기가 남긴 영어 경고
    doc('d1', 'c0', '재무제표', { name: field('가상화장품(주)') }, { warnings: ['당기 열과 금액 단위를 확인해 주세요: liabilities', '당기 열과 금액 단위를 확인해 주세요: equity'] }),
    doc('d2', 'c1', '재무제표', { financial_year: field(2025, 0.9), revenue: field(1200000000, 0.9), operating_profit: field(120000000, 0.9), net_profit: field(90000000, 0.9),
      assets: field(900000000, 0.9), liabilities: field(500000000, 0.9), equity: field(400000000, 0.9),
      current_assets: field(300000000, 0.9), current_liabilities: field(400000000, 0.9), interest_expense: field(16000000, 0.9) }),
    doc('d3', 'c2', '사업자등록증', registration, { rrn: true }), doc('d4', 'c2', '재무제표', statement)
  ];
  const quote = regions => regions.includes('전국') ? '전국 기업 신청 가능' : regions[0] + ' 소재 기업';
  const notices = [
    // [제목, 마감, 지역, 더 넣을 조건]
    ['[부산] 서구 2026년 수산식품 가공설비 지원사업 사업자 모집 공고', '2026-12-21', ['부산'], { cond: { region_basis: 'implied' }, agency: '부산광역시 서구' }],
    ['[충남] 보령시 2027년 청년어촌정착지원사업 사업대상자 모집 공고', '2026-12-21', ['충남'], { targets: ['농어업인', '예비창업자'], agency: '충청남도 보령시', quote: '보령시에 주민등록상 주소를 둔 자' }],
    ['미래자동차 부품 전문기업 지정 신청 공고', '2026-12-21', ['전국'], { include: ['미래자동차 부품'] }],
    ['[서울] 서초구 2026년 하반기 중소기업육성기금 융자지원 공고', '2026-12-22', ['서울'], { agency: '서울특별시 서초구' }],
    ['2026년 경영 상담 지원사업 공고', '2026-12-23', ['전국'], {}],
    ['[경기] 용인시 2026년 중소기업 특례보증 지원계획 공고', '2026-12-24', ['경기'], { agency: '경기도 용인시' }],
    ['[서울] 2026년 직장 내 성희롱 예방 컨설팅 참여기업 모집 공고', '2026-12-31', ['서울'], { single: true }],
    ['[서울] 2026년 중소기업육성자금 융자지원 계획 공고', '2026-12-30', ['서울'], {}],
    ['[서울] 강서구 2026년 소상공인 경영개선 지원 공고', '2026-12-31', ['서울'], { agency: '서울특별시 강서구' }],
    ['2026년 소상공인 온라인판로 지원사업 참여기업 모집공고', '2027-01-15', ['전국'], {}],
    ['2027년 기능성표시식품 개발 기술지원사업 모집 공고', '2027-01-08', ['전국'], { include: ['식품'] }],
    ['2026년 중소기업 K-뷰티론 정책자금 지원계획 공고', '2027-01-31', ['전국'], { include: ['화장품'] }],
    ['2027년 청년농업인 창업 지원사업 공고', '2026-12-22', ['전국'], { targets: ['개인', '농어업인'] }]
  ].map(([title, deadline, regions, o], i) => ({ id: 'n' + String(i).padStart(2, '0'), active: true, is_latest: true, deadline, updated_at: '2026-12-21T09:00:00+09:00', data: {
    title, agency: o.agency || '예시기관', executor: '', field: '경영', summary: '', tags: [], regions, period: '2026.12.01 ~ ' + deadline.replaceAll('-', '.'),
    url: 'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_00000' + i,
    cond: { confidence: 'high', regions, targets: o.targets || ['중소기업'], industries_include: o.include || [], region_detail: '',
      other_required: o.single ? [] : ['대표자 교육 이수'], evidence: [{ field: 'regions', quote: o.quote || quote(regions) }], ...o.cond } } }));
  const trial = window.trial = { calls: [], writes: [], customers };
  const client = {
    auth: { getSession: async () => ({ data: { session: { user: { id: owner } } } }), onAuthStateChange() {} },
    from(table) {
      const q = { filters: {},
        select(s) { this.columns = s; return this; }, order() { return table === 'b2b_guides' ? Promise.resolve({ data: window.B2BTalk.topics.flatMap(t => t.guides).sort().map(slug => ({ slug, title: slug.slice(3), body_md: '# ' + slug.slice(3) + '\n\n## 쉽게 이해하는 개념\n\n모의 본문입니다.\n\n- 모의낱말' + slug.slice(0, 2) + ' 설명' })) }) : this; }, in() { return this; },
        eq(k, v) { this.filters[k] = v; return this; },
        range: async function () {
          const data = table === 'b2b_notices' ? notices : table === 'b2b_customers' ? customers :
            table === 'b2b_customer_docs' ? docs.filter(d => d.customer_id === this.filters.customer_id) : [];
          return { data };
        },
        insert(row) { trial.writes.push({ table, row }); return this; }, update(row) { trial.writes.push({ table, row }); return this; },
        delete() { trial.writes.push({ table, remove: true }); return this; }, async single() { const w = trial.writes.at(-1)?.row; return { data: table === 'b2b_customer_notices' && w ? { stage: '검토', memo: null, updated_at: '2026-12-21T00:00:00Z', ...w, id: 'link1' } : null }; } };
      return q;
    },
    async rpc(name, args) {
      trial.calls.push(name);
      if (name === 'b2b_get_rrn') return { data: null };
      if (name === 'b2b_list_rrn_masks') return { data: [] };
      if (name === 'b2b_doc_get_rrn') return { data: '9001011234567' };   // 서류에서 읽힌 번호(가상의 예시 번호). 예전에는 이 값이 주민번호 칸에 자동으로 들어갔다.
      if (name === 'b2b_biz_check') return { data: null };   // 휴업·폐업 자동 조회(읽기)
      if (name === 'b2b_draft_latest') return { data: trial.draft || null };
      trial.writes.push({ rpc: name, args });
      if (name === 'b2b_draft_request') { trial.draft = { status: 'done', result: { text: '가상 소개 글\n1. 회사 소개\n시험용 글입니다.' } }; return { data: 'draft1' }; }
      return { data: null };
    }
  };
  window.paClient = async () => client;
  window.PA_SIGNUP = { readProfile: async () => ({ data: [{ status: 'active' }] }), loadBranches: async () => [], resolveProfile: async (_, p) => p, complete: () => true };
}

async function run(width, dir) {
  const phone = width === 390, height = phone ? 844 : 960;
  const browser = await chromium.launch({ channel: 'chrome', headless: true, executablePath: process.env.CHROME_PATH || undefined,
    env: { ...process.env, HOME: dir, TMPDIR: dir }, args: ['--disable-background-networking', '--disable-component-update',
      '--disable-sync', '--no-pings', '--disable-extensions', '--no-default-browser-check', '--disable-gpu', '--disable-crash-reporter',
      '--no-zygote', '--single-process', '--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND'] });
  const stats = { width, phase, chrome: browser.version(), external: 0, controls: 0, small: 0 };
  try {
    const ctx = await browser.newContext({ viewport: { width, height }, isMobile: phone, hasTouch: phone, deviceScaleFactor: 1,
      offline: true, serviceWorkers: 'block', locale: 'ko-KR', timezoneId: 'Asia/Seoul', reducedMotion: 'reduce' });
    await ctx.addInitScript(mock);
    await ctx.route('**/*', route => {
      const u = new URL(route.request().url());
      if (u.origin !== origin) { stats.external++; return route.abort(); }
      if (u.pathname === '/members/b2b/') {
        const body = asset('members/b2b/index.html').toString()
          .replace(/<script src="\/assets\/(?!b2b|site-nav)[^"]+" defer><\/script>/g, '')
          .replace(/<link rel="manifest"[^>]+>/, '').replace(/connect-src [^;]+;/, "connect-src 'none';");
        return route.fulfill({ body, contentType: 'text/html; charset=utf-8' });
      }
      if (!/^\/assets\/(?:b2b[\w.-]*\.js|site-nav\.js|[\w.-]+\.(?:css|svg)|fonts\/[\w/.-]+\.(?:css|woff2?))$/.test(u.pathname)) return route.abort();
      if (u.pathname.startsWith('/assets/b2b')) return route.fulfill({ body: asset(u.pathname.slice(1)),
        contentType: u.pathname.endsWith('.css') ? 'text/css' : 'application/javascript' });
      return route.fulfill({ path: path.join(root, u.pathname) });
    });
    const errors = [];
    const page = await ctx.newPage();
    page.setDefaultTimeout(6000);
    page.on('pageerror', e => { errors.push(e.message); console.error(width, e.message); });
    await page.clock.install({ time: new Date(day) });
    const $ = q => page.locator(q).first();
    const click = q => $(q)[phone ? 'tap' : 'click']();
    const start = async () => {
      await page.goto(url + '?fix=' + Date.now());
      await page.waitForFunction(() => window.B2BCore?.S.loaded && window.B2BCustomers?.customerStatus() === 'ready');
      await page.evaluate(() => document.fonts.ready);
    };
    // 새로 넣은 조작부의 누르는 크기(44px)·글자 크기(14px)와 가로 넘침을 잰다.
    const shot = async (name, focus) => {
      await page.evaluate(() => document.fonts.ready);
      const layout = await page.evaluate(() => {
        const issues = []; let total = 0;
        for (const el of document.querySelectorAll('#b2-app :is(button,summary,input,select,textarea,a,[role="option"])')) {
          if (el.disabled || el.closest('[hidden],.qa-sr')) continue;
          const hit = el.matches('input[type=checkbox],input[type=file]') ? el.closest('label') || el : el;
          const r = hit.getBoundingClientRect();
          if (!r.width || !r.height || !el.checkVisibility()) continue;
          total++;
          if (Math.min(r.width, r.height) < 43.99) issues.push([el.id || el.outerHTML.slice(0, 70), r.width, r.height]);
        }
        return { issues, total, overflow: document.documentElement.scrollWidth - innerWidth };
      });
      stats.controls += layout.total; stats.small += layout.issues.length;
      if (focus) await $(focus).evaluate(el => el.scrollIntoView({ block: 'start' }));
      await page.screenshot({ path: path.join(shots, phase + '-' + name + '-' + width + '.png'), animations: 'disabled' });
      if (!baseline) {
        assert.equal(layout.overflow, 0, name + ' overflow');
        assert.deepEqual(layout.issues, [], name + ' touch sizes ' + JSON.stringify(layout.issues.slice(0, 5)));
      }
    };
    const fontSize = q => $(q).evaluate(el => parseFloat(getComputedStyle(el).fontSize));
    const open = async id => {
      await click('#b2-tab-customers');
      if (await $('#bc-detail [data-action="back"]').isVisible().catch(() => false)) await click('#bc-detail [data-action="back"]');
      await click(`#bc-list [data-customer="${id}"]`);
    };
    // 카드 목록을 [묶음 제목, 공고 제목]으로 읽는다. 기대값은 제목 앞부분만 적고, 그 길이만큼만 견준다.
    const cards = (list = '#bc-matches') => page.evaluate(q => [...document.querySelectorAll(q + ' > li.b2-item')].map(li =>
      [li.querySelector('.b2-group-heading')?.textContent || '', li.querySelector('.b2-title').textContent.trim()]), list);
    const head = (rows, expected) => rows.slice(0, expected.length).map(([h, t], i) => [h, t.slice(0, expected[i][1].length)]);
    const titles = (rows, expected) => rows.slice(0, expected.length).map(([, t], i) => t.slice(0, expected[i].length));

    // ── 1. 고객 화면 '지원사업 검토': 기본 순서 ─────────────────────────
    await start();
    await open('c0'); await $('#bc-matches li.b2-item').waitFor();
    stats.sort = await $('#bc-match-sort').inputValue();
    stats.sortOptions = await $('#bc-match-sort').evaluate(el => [...el.options].map(o => o.text));
    stats.info = await $('#bc-match-info').textContent();
    stats.top = await cards();
    await shot('1-지원사업검토-가상화장품', '.bc-detail-title');
    if (!baseline) {
      assert.equal(stats.sort, 'fit');
      assert.deepEqual(stats.sortOptions, ['우리 회사와 맞는 순', '판정별 마감순', '전체 마감순']);
      // 묶음(신청 검토 → 한 가지 확인 → 원문 확인)은 그대로, 그 안에서 낱말이 겹치는 공고 → 우리 시·군·구 → 우리 시·도 → 전국 순.
      const order = [
        ['신청 검토', '[서울] 2026년 직장 내 성희롱 예방'],
        ['한 가지 확인', '2026년 소상공인 온라인판로'],
        ['', '[서울] 강서구 2026년 소상공인'],
        ['', '[서울] 2026년 중소기업육성자금'],
        ['', '2026년 경영 상담 지원사업'],
        ['한 가지 확인 · 다른 지역·대상으로 보이는 공고', '[서울] 서초구 2026년 하반기'],
        ['원문 확인', '2026년 중소기업 K-뷰티론'],
        ['', '미래자동차 부품 전문기업'],
        ['', '2027년 기능성표시식품'],
        ['원문 확인 · 다른 지역·대상으로 보이는 공고', '[부산] 서구 2026년 수산식품']];
      assert.deepEqual(head(stats.top, order), order);
      assert.match(stats.info, /신청 검토 1건 · 한 가지 확인 5건 · 원문 확인 4건/);
      assert.ok(await fontSize('#bc-match-sort') >= 14);
      assert.equal((await cards()).length, 10);
      // 기존 순서 두 가지는 그대로 고를 수 있다.
      await $('#bc-match-sort').selectOption('review');
      assert.deepEqual((await cards()).map(x => x[0]).filter(Boolean), ['신청 검토', '한 가지 확인', '원문 확인']);
      await $('#bc-match-sort').selectOption('deadline');
      assert.deepEqual((await cards()).map(x => x[0]).filter(Boolean), []);
      await $('#bc-match-sort').selectOption('fit');
      assert.deepEqual(head(await cards(), order), order);
    }

    // ── 2. 고치기: 주민번호 후보만, 번호 칸 숫자만 비교, 경고 한글 ─────────────
    await click('#bc-tab-company'); await click('#bc-copy [data-action="edit"]'); await $('#bc-f-rrn').waitFor();
    await page.waitForFunction(() => document.querySelector('[data-evidence="rrn"] .bc-source'));
    const editState = () => page.evaluate(() => {
      const of = k => { const input = document.getElementById('bc-f-' + k), box = input.closest('.bc-field');
        return { value: input.value, conflict: !!box.querySelector('.bc-conflict'), review: box.classList.contains('needs-review'), summary: (box.querySelector('.bc-compare summary')?.innerText || '').replace(/\s+/g, ' ').trim() }; };
      return { rrn: of('rrn'), business_no: of('business_no'), corporate_no: of('corporate_no'), message: document.getElementById('bc-message').textContent,
        review: document.getElementById('bc-review-title')?.textContent || '' };
    });
    stats.edit = await editState();
    await shot('2-고치기-가상화장품', '#bc-form');
    if (!baseline) {
      assert.equal(stats.edit.rrn.value, '', '주민번호 칸은 자동으로 채우지 않는다');
      assert.match(stats.edit.rrn.summary, /서류에서 읽은 값 1개/);
      assert.deepEqual([stats.edit.business_no.value, stats.edit.business_no.conflict, stats.edit.corporate_no.conflict], ['1238145672', false, false]);
      assert.equal(stats.edit.message, '서류에 확인할 내용이 있어요: 당기 열과 금액 단위를 확인해 주세요: 부채·자본');
      // 후보를 펼치면 안내가 보이고, 직접 골라야만 칸에 들어간다. 저장은 하지 않는다.
      await click('[data-evidence="rrn"] summary');
      assert.match(await $('[data-evidence="rrn"] .bc-compare-body').innerText(), /자동으로 넣지 않아요/);
      assert.ok(await fontSize('[data-evidence="rrn"] .bc-compare-body p') >= 14);
      await shot('2-고치기-주민번호후보', '[data-evidence="rrn"]');
      await click('[data-evidence="rrn"] [data-pick="rrn"]');
      assert.equal(await $('#bc-f-rrn').inputValue(), '900101-1234567');
    }
    page.once('dialog', d => d.accept());
    await click('#bc-edit-cancel');

    // ── 3. 읽은 값 확인(새 고객): 새 처리기 결과를 받아도 주민번호만 비워 둔다 ───────
    await open('c2'); await $('#bc-form').waitFor();
    await page.waitForFunction(() => document.querySelector('[data-evidence="rrn"] .bc-source') && document.getElementById('bc-f-name').value);
    stats.freshTitle = await $('#bc-review-title').textContent();
    if (!await $('#bc-review-rest').evaluate(el => el.open)) await click('#bc-review-rest > summary');   // 자동으로 채운 나머지 칸도 펼쳐서 본다
    stats.fresh = await page.evaluate(() => Object.fromEntries(['name', 'business_no', 'corporate_no', 'rrn', 'business_item', 'financial_year', 'revenue', 'operating_profit', 'assets', 'liabilities', 'equity']
      .map(k => [k, document.getElementById('bc-f-' + k).value])));
    await shot('3-읽은값확인-새고객', '#bc-form');
    if (!baseline) {
      assert.deepEqual(stats.fresh, { name: '가상신규(주)', business_no: '123-81-45674', corporate_no: '110111-0000003', rrn: '', business_item: '화장품 · 전자상거래 소매업',
        financial_year: '2025', revenue: '5,400,251,234', operating_profit: '300,130,567', assets: '1,800,900,123', liabilities: '1,100,600,045', equity: '700,300,078' });
      // 화면이 모르는 새 항목(유동자산·대표 업태 등)은 칸을 만들지 않고 넘어간다.
      assert.equal(await page.locator('#bc-f-current_assets, #bc-f-main_business_type').count(), 0);
    }
    page.once('dialog', d => d.accept());
    await click('#bc-edit-cancel').catch(() => {});

    // ── 4. 2026-12-28 간소화: 탭 2개, 고객에게 줄 한 장, 대행 중 표시, 상담 자료 한 화면 ─────────
    await open('c0'); await $('#bc-matches li.b2-item').waitFor();
    assert.deepEqual(await page.locator('[data-customer-tab]').allTextContents(), ['맞는 공고', '회사 정보·서류']);
    assert.doesNotMatch(await $('#b2-app').innerText(), /다음 약속|연락일|상담 상태|자금 공백|동의받은|미팅 준비|오늘 연락/);
    assert.match(await $('.bc-talk summary').innerText(), /물어볼 질문 \d개/); assert.ok(await $('.bc-talk li').isHidden());
    await click('.bc-talk summary'); await shot('4-업종질문', '.bc-detail-title'); await click('.bc-talk summary');
    const calls = () => page.evaluate(() => window.trial.writes.length);
    await click('#bc-matches [data-link]'); await $('#bc-progress [data-unlink]').waitFor();
    assert.match(await $('#bc-progress').innerText(), /신청 진행 중 1건/);
    assert.equal(await calls(), 1);
    await shot('4-대행중', '.bc-detail-title');
    await click('[data-action="sheet"]'); await $('#b2-sheet [data-print]').waitFor();
    assert.equal(await page.locator('#b2-sheet [data-pick]:checked').count(), 3);
    assert.ok(await $('#b2-sheet [data-pick="5"]').isDisabled());
    assert.equal(await calls(), 1, '창을 여는 것만으로 글을 요청하지 않는다');
    await shot('4-한장고르기');
    await click('#b2-sheet [data-draft]'); await page.clock.fastForward(4100);
    await $('#b2-sheet [data-text]').waitFor();
    assert.match(await $('#b2-sheet [data-text]').inputValue(), /가상 소개 글/);
    await shot('4-한장소개글');
    await page.evaluate(() => { window.print = () => { window.trial.printed = document.getElementById('b2-report').innerText || document.getElementById('b2-report').textContent; }; });
    await click('#b2-sheet [data-print]');
    const printed = await page.evaluate(() => window.trial.printed);
    assert.match(printed, /가상화장품\(주\) 지원사업 안내/); assert.match(printed, /가상 소개 글/);
    assert.doesNotMatch(printed, /대표 주민번호|1238145672|원문 확인 \d/);
    await page.emulateMedia({ media: 'print' });
    await page.screenshot({ path: path.join(shots, 'after-4-인쇄물-' + width + '.png'), fullPage: true });
    if (!phone) await page.pdf({ path: path.join(shots, 'after-4-인쇄물.pdf'), preferCSSPageSize: true });
    await page.emulateMedia({ media: 'screen' });
    await click('#b2-sheet .bs-head button');
    assert.ok(await $('#b2-sheet').isHidden());
    await click('#bc-tab-company'); await shot('4-회사정보서류', '.bc-detail-title');

    // ── 5. 상담 자료 한 화면. 예전 주소도 같은 화면으로 연다 ──────────────
    await click('#b2-tab-resources'); await $('#b2-res-links a').waitFor();
    for (const id of ['search', 'guide', 'glossary', 'links']) assert.ok(await $('#b2-res-' + id).isVisible());
    assert.equal(await page.locator('#b2-topics button').count(), 6);
    assert.equal(await $('#b2-topics [aria-pressed=true]').innerText(), '첫 방문');
    assert.ok(await $('#b2-glossary-list').isHidden());
    await shot('5-상담자료', '#b2-res-search');
    await click('[data-sector="음식점"]'); assert.match(await $('#b2-sector').innerText(), /덕트 점검/);
    await click('[data-topic=fund]'); assert.match(await $('#b2-doc').innerText(), /보증서만 있으면/);
    await click('.b2-replies summary'); await shot('5-상황', '#b2-topics');
    await click('[data-guide="02_정부지원사업의이해"]');
    assert.ok(await $('.b2-full li').isHidden()); assert.match(decodeURIComponent(page.url()), /#guide=02_/);
    await shot('5-글', '#b2-topics');
    await page.goBack(); await $('#b2-doc [data-back]').waitFor({ state: 'detached' });
    assert.equal(await $('#b2-topics [aria-pressed=true]').innerText(), '정책자금·지원사업');
    await $('#b2-res-q').fill('가 지급금'); assert.ok(await $('#b2-res-guide').isHidden());
    assert.match(await $('#b2-res-found').innerText(), /용어[\s\S]*가지급금[\s\S]*대표가 이렇게 말하면/);
    await shot('5-검색', '#b2-res-search');
    await $('#b2-res-q').fill('모의낱말13'); await click('#b2-res-found [data-guide]');
    assert.ok(await $('.b2-full .is-found').isVisible()); assert.equal(await $('#b2-res-q').inputValue(), '');
    await $('#b2-res-q').fill('<img src=x>'); assert.match(await $('#b2-res-count').innerText(), /찾는 내용이 없습니다/);
    await $('#b2-res-q').fill('');
    for (const old of ['prep', 'finance', 'glossary', 'guide']) {
      await click('#b2-tab-find'); await page.evaluate(h => { location.hash = h; }, old);
      await page.waitForFunction(() => !document.getElementById('b2-res-links').closest('[hidden]'));
    }

    // ── 6. 지원사업 찾기: 저장된 고객을 불러오면 같은 순서 ────────────────────
    await click('#b2-tab-find');
    if (phone && await $('#b2-fold').isVisible()) await click('#b2-fold');
    await $('#b2-customer-select').selectOption('c1'); await $('#b2-list li.b2-item').waitFor();
    stats.find = { sort: await $('#b2-sort').inputValue(), rows: await cards('#b2-list') };
    await shot('6-지원사업찾기-가상식품', '#b2-result');
    if (!baseline) {
      assert.equal(stats.find.sort, 'fit');
      // 경기 용인시 식품 제조업체: 낱말(식품)이 겹치는 전국 공고 → 우리 시(용인시) 공고 → 나머지 전국 공고는 마감순.
      // '미래자동차 부품'은 제조업 공고라 뒤로 보내지 않는다(도·소매업 회사였던 장면 1에서는 맨 뒤쪽이었다).
      const found = ['2027년 기능성표시식품', '[경기] 용인시 2026년 중소기업', '미래자동차 부품 전문기업', '2026년 경영 상담 지원사업'];
      assert.deepEqual(titles(stats.find.rows, found), found);
      assert.ok(stats.find.rows.some(x => x[0].includes('다른 지역·대상으로 보이는 공고')));
    }

    // 누른 두 가지 외에는 저장·삭제 요청을 보내지 않았고, 페이지 오류와 바깥 요청이 없다.
    stats.writes = await page.evaluate(() => window.trial.writes.length);
    assert.equal(stats.writes, 2);   // 대행 중 표시 1번, AI 글 요청 1번뿐
    assert.deepEqual(errors, []); assert.equal(stats.external, 0);
    return stats;
  } finally { await browser.close(); }
}

(async () => {
  fs.mkdirSync(shots, { recursive: true });
  const dir = fs.mkdtempSync(path.join(shots, '.trial-'));
  const results = [];
  try { for (const width of [390, 1440]) results.push(await run(width, dir)); }
  finally { fs.rmSync(dir, { recursive: true, force: true }); }
  fs.writeFileSync(path.join(shots, phase + '-b2b-fix.json'), JSON.stringify(results, null, 1));
  for (const r of results) console.log(JSON.stringify({ width: r.width, phase: r.phase, controls: r.controls, small: r.small, sort: r.sort, rrn: r.edit.rrn.value ? '자동 입력됨' : '빈칸', 값다름: r.edit.business_no.conflict, writes: r.writes }));
})().catch(e => { console.error(e); process.exit(1); });
