// 로컬 Playwright + Chrome 전용. node tests/product-upgrade.playwright.cjs [--before]
// 모든 요청을 메모리에서 처리한다. 인증 설정·SDK·서비스워커·실제 클립보드를 사용하지 않는다.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {chromium} = require('playwright');

const root = path.resolve(__dirname, '..');
const before = process.argv.includes('--before');
const phase = before ? 'before' : 'after';
const shots = path.resolve(root, '../shots');
const origin = 'http://127.0.0.1';
const sizes = [[1440,900],[1024,768],[390,844]];
const cache = new Map();
async function serve(route) {
  const req = route.request(), url = new URL(req.url());
  assert.ok(req.method() === 'GET' && url.origin === origin, '허용하지 않은 요청');
  const file = url.pathname === '/product/' ? 'product/index.html' : url.pathname.slice(1);
  if (/^assets\/(auth-config|signup-policy|pa-client|pwa)\.js$/.test(file))
    return route.fulfill({contentType:'application/javascript',body:'/* offline */'});
  assert.match(file,/^(product\/index\.html|assets\/(product(-library|-compare)?\.js|site-nav\.js|[\w./-]+\.(css|svg|woff2))|manifest.webmanifest)$/);
  assert.ok(!file.includes('..'));
  if (!cache.has(file)) cache.set(file,before && /^(product\/|assets\/product)/.test(file)
    ? execFileSync('git',['show','1942eda:'+file],{cwd:root}) : fs.readFileSync(path.join(root,file)));
  const contentType = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript',
    '.svg':'image/svg+xml','.woff2':'font/woff2','.webmanifest':'application/manifest+json'}[path.extname(file)];
  await route.fulfill({contentType,body:cache.get(file)});
}

const question = '한빛생명과 새봄화재의 암보험을 비교할 때 어떤 항목을 확인해야 하나요?';
const month = '2026-12';
const faq = [
  {insurer:'한빛생명',q:'이번 달 암보험 가입 조건이 어떻게 바뀌었나요?'},
  {insurer:'새봄화재',q:'간편심사 상품의 고지 항목을 알려 주세요.'},
  {insurer:'우리손해보험',q:'운전자보험의 주요 변경 사항은 무엇인가요?'},
  {insurer:'나래생명',q:'건강보험의 갱신 주기를 확인해 주세요.'}
];
const answer = {
  headline:'가입 조건과 보장 시작일을 같은 기준으로 비교하세요.',
  basisMonth:month,
  comparison:{columns:['확인 항목','한빛생명','새봄화재'],rows:[
    ['가입 조건','가입 나이와 심사 유형','가입 나이와 고지 항목'],
    ['보장 시작일','상품 안내서 12쪽','가입 안내서 8쪽'],
    ['추가 확인','일반심사 기준','간편심사 기준']
  ]},
  summary:['먼저 두 상품의 가입 나이와 심사 유형을 맞춰 주세요. 같은 상품명이라도 가입 시점이나 선택한 특약에 따라 확인할 내용이 달라질 수 있습니다. 비교표에서 차이가 있는 부분은 해당 안내서의 쪽번호를 따라가 원문에서 다시 확인하세요.',
    '주계약과 특약의 보장 시작일도 각각 확인하세요. [1] [2]'],
  conditions:['가입 안내서에서 고지 항목과 심사 유형이 일치하는지 확인하세요. [2]'],
  thisMonth:['12월 개정 안내와 이전 자료의 기준월을 구분하세요. [3]'],
  pros:['두 안내서에서 심사 유형별 조건을 따로 확인할 수 있습니다.'],
  cons:['상품 안내서에 없는 조건은 설계 전산에서 다시 확인하세요.'],
  talk:'두 상품의 가입 조건을 먼저 맞추고, 보장이 언제부터 시작되는지 함께 살펴볼게요. [1]',
  gaps:['선택한 특약의 세부 조건은 추가 확인이 필요합니다.'],
  followup:'가입할 때 선택할 심사 유형을 확인하세요.',
  sources:[{n:1,insurer:'한빛생명',doc:'암보험 상품 안내서',page:12,month,docType:'상품 안내'},
    {n:2,insurer:'새봄화재',doc:'간편심사 가입 안내서',page:8,month,docType:'가입 기준'},
    {n:3,insurer:'한빛생명',doc:'12월 상품 개정 소식지',month}]
};
function simulate({faq,month,answer}) {
  const mode = new URLSearchParams(location.search).get('mode');
  const session = mode === 'out' ? null : {user:{id:'example'},access_token:'offline'};
  const callbacks = [];
  const profile = {status:mode === 'pending' ? 'pending' : 'active',profile_done:true,is_admin:false};
  const t = window.trial = {calls:[],status:'처리중',answer,copy:'',share:'',clicks:[],
    logout(){ callbacks.forEach(fn=>fn('SIGNED_OUT',null)); }};
  document.addEventListener('click',e=>{
    const b=e.target.closest('button,summary,a');
    if(b && e.isTrusted) t.clicks.push(b.id || b.className || b.tagName);
  },true);
  if(!session) localStorage.clear();
  if(session) localStorage.setItem('sb-127-auth-token',JSON.stringify(session));
  window.PA_AUTH = {url:location.origin,anonKey:true};
  const client = {auth:{getSession:async()=>({data:{session}}),onAuthStateChange:fn=>callbacks.push(fn)},
    rpc:async()=>({data:[profile]})};
  window.PA_SB = client;
  window.paClient = async()=>client;
  window.PA_SIGNUP = {within:fn=>fn(),readProfile:async()=>({data:[profile]}),complete:()=>true,
    resolveProfile:async()=>profile,rememberReturn(){}};
  Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{if(t.failCopy) throw Error(); t.copy=text;}}});
  Object.defineProperty(navigator,'share',{value:async data=>{t.share=data.text;}});
  const insurers = faq.map(({insurer:name},i)=>({name,headline:['암보험 가입 조건 안내','간편심사 고지 항목 개정','운전자보험 안내','건강보험 갱신 안내'][i],tags:['개정','상품']}));
  const item = {text:'신규 가입 전 안내서에서 변경된 항목을 확인하세요.',insurer:faq[0].insurer,
    doc:'12월 상품 안내서',page:12,quote:'화면 시험용 원문 발췌입니다.'};
  function response(b) {
    const processor = {online:!t.offline};
    if (t.expired) return {ok:false,code:'expired'};
    switch (b.action) {
      case 'meta': return {ok:true,processor,insurers:insurers.map(x=>x.name),categories:['암보험','건강보험','운전자보험','간편보험']};
      case 'now': return {ok:true,report:{month,faq:mode==='empty'?[]:faq,mustKnow:[item],flow:[item],
        sections:[{key:'notable_products',items:[item]},{key:'underwriting_relaxed',items:[item]}],
        counts:{insurers:4,kakao:1},field:[{kind:'field',text:'검토 중인 현장 소식'}]}};
      case 'newsletter': return {ok:true,month,insurers};
      case 'newsletterInsurer': return {ok:true,insurer:b.insurer,month,pages:24,lines:18,
        summary:{concept:item,docs:[item.doc,'가입 안내서'],
          products:['가입 조건 비교표','일반심사 상품','간편심사 상품','특약 구성','보장 시작일','관련 서류','자주 묻는 질문','신청 방법'].map(
            (text,index)=>({...item,text,page:index+1})),faq:[{q:faq[0].q,a:'가입 안내서를 확인하세요.'}],agentTalk:[item]}};
      case 'submit': return t.reject?{ok:false}:{ok:true,id:'job-'+t.calls.length,processor};
      case 'page': return {ok:true,id:'page',processor};
      case 'status': return b.id === 'page'
        ? {ok:true,status:'완료',answer:{items:[{...item,text:'화면 시험용 원문입니다.',month}]}}
        : {ok:true,status:t.status,answer:t.answer,ahead:2,giveUp:t.giveUp};
      default: t.unknown=true; throw Error('알 수 없는 요청');
    }
  }
  window.fetch = async(url,options)=>{
    const body = JSON.parse(options.body);
    t.calls.push({body,method:options.method,contentType:options.headers['Content-Type'],credentials:options.credentials,
      referrerPolicy:options.referrerPolicy,endpoint:/^https:\/\/script\.google\.com\/macros\/s\/[^/?]+\/exec$/.test(url)});
    return new Response(JSON.stringify(response(body)));
  };
}
async function settle(page) {
  await page.evaluate(async()=>{
    await document.fonts.ready;
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  });
  if(!before) assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0,'페이지 가로 넘침');
}
async function box(locator) {
  return locator.evaluate(node=>{
    const {left,top,width,height,bottom} = node.getBoundingClientRect();
    return {left:Math.round(left),top:Math.round(top),width:Math.round(width),height:Math.round(height),bottom:Math.round(bottom)};
  });
}
async function run(browser,width,height) {
  const context = await browser.newContext({viewport:{width,height},isMobile:width===390,hasTouch:width===390,
    deviceScaleFactor:1,locale:'ko-KR',timezoneId:'Asia/Seoul',serviceWorkers:'block',reducedMotion:'reduce',acceptDownloads:false});
  const errors=[];
  await context.route('**/*',async route=>{
    try{await serve(route);} catch(e){errors.push(e.message);await route.abort();}
  });
  await context.addInitScript(simulate,{faq,month,answer});
  const page = await context.newPage();
  page.setDefaultTimeout(8500);
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message);});
  const loc = s=>page.locator(s).first();
  const snap = async (state,fullPage=false)=>{
    await page.mouse.move(1,1);
    await settle(page);
    if(!before) await targets(page,state);
    await page.screenshot({path:path.join(shots,phase+'-'+state+'-'+width+'.png'),fullPage,scale:'css',animations:'disabled'});
  };
  try {
    await page.goto(origin+'/product/');
    await loc('.g-nav[data-auth=member]').waitFor({state:'attached'});
    await loc('#faq-chips button').waitFor({state:'attached'});
    await snap('question');
    const report = {width,height,logo:await box(loc('.g-logo')),heading:await box(loc('h1')),
      body:await box(loc('.px-layout')),input:await box(loc('#question')),ask:await box(loc('#ask-button')),
      faq:await box(loc('#faq-chips button')),exampleVisible:await loc('#examples button').isVisible()};
    if(!before) {
      report.side=await box(loc('.px-sidebar'));
      report.composer=await box(loc('.px-composer'));
      await checkNav(page,loc,width);
      await page.evaluate(()=>trial.clicks.length=0);
    }
    await loc('#question').fill(question);
    await loc('#ask-button').click();
    await loc('#step-2[aria-current]').waitFor();
    await page.waitForFunction(()=>document.getElementById('progress-time').textContent!=='0초');
    await snap('wait');
    report.wait=await box(loc('#progress'));
    report.submitClicks=await page.evaluate(()=>trial.clicks.splice(0));
    assert.ok(await loc('#ask-button').isDisabled());
    assert.equal(await page.evaluate(()=>document.activeElement.id),'progress-title');
    await page.evaluate(()=>trial.status='완료');
    await loc('#answer-title').waitFor();
    await loc('#toast').waitFor({state:'hidden'});
    await snap('answer');
    report.answer=await box(loc('#answer'));
    report.title=await box(loc('#answer-title'));
    report.text=await box(loc('#answer .px-list'));
    report.table=await box(loc('.px-table-wrap'));
    report.cite=await box(loc('.px-cite'));
    report.source=await box(loc('#answer-sources'));
    report.sourceVisible=await loc('#source-1').isVisible();
    assert.equal(await page.evaluate(()=>document.activeElement.id),'answer-title');
    assert.equal((await calls(page,'page')).length,0);
    if(!before) {
      report.sourceControl=await box(loc(width>=1152?'#answer-sources summary':'#source-jump'));
      report.tableOverflow=await loc('.px-table-wrap').evaluate(e=>e.scrollWidth-e.clientWidth);
      await snap('full',true);
    }
    if(before) await loc('#answer-sources summary').click();
    else if(await loc('#source-jump').isVisible()) await loc('#source-jump').click();
    await settle(page);
    report.firstSource=await box(loc('#source-1'));
    await loc('#source-1 button').click();
    await loc('#source-1 .px-excerpt-text').waitFor();
    report.openClicks=await page.evaluate(()=>trial.clicks.splice(0));
    if(!before) {
      await snap('source');
      await verify(page,report,loc);
    }
    await resetFilters(page,loc,report);
    if(!before) {
      await verifyComposer(page,loc,report);
      await verifyLibrary(page,loc,snap);
      await verifyRequests(page);
      if(width===1440) await resizeTests(page,loc);
      await accessTests(page,loc,width);
    }
    assert.deepEqual(errors,[]);
    console.log(phase,width,report.body.width,report.ask.bottom,report.text.width,report.source.top,report.openClicks);
    return report;
  } catch (error) { console.error(phase,width,error.message); throw error; }
  finally { await context.close(); }
}
async function main() {
  fs.mkdirSync(shots,{recursive:true});
  const reports=await Promise.all(sizes.map(async ([width,height])=>{
    const browser = await chromium.launch({
      channel:'chrome',executablePath:process.env.CHROME_LOCAL,headless:true,
      env:{PATH:process.env.PATH,HOME:process.env.TMPDIR,TMPDIR:process.env.TMPDIR,LANG:'ko_KR.UTF-8'},
      args:['--disable-background-networking','--disable-component-update','--disable-sync','--disable-extensions',
        '--disable-gpu','--disable-crash-reporter','--disable-crashpad','--no-zygote','--single-process','--no-pings',
        '--use-mock-keychain','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND']
    });
    try {return await run(browser,width,height);} finally {await browser.close();}
  }));
  fs.writeFileSync(path.join(shots,phase+'-measurements.json'),JSON.stringify(reports,null,2)+'\n');
}

const calls = (page,action)=>page.evaluate(action=>trial.calls.map(x=>x.body).filter(b=>b.action===action),action);
const active = page=>page.evaluate(()=>document.activeElement.id);
async function targets(page,state) {
  const violations=await page.locator('button,summary,a,input,select,textarea').evaluateAll(nodes=>
    nodes.filter(el=>el.checkVisibility() && (el.offsetHeight<44 || el.offsetWidth<44))
      .map(el=>[el.id||el.className,el.offsetWidth,el.offsetHeight]));
  assert.deepEqual(violations,[],state+' 44px 조작 영역 '+JSON.stringify(violations));
}
async function checkNav(page,loc,width) {
  assert.equal(await loc('.g-nav').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 255, 255)');
  assert.equal(await loc('#tab-product').evaluate(el=>getComputedStyle(el,'::after').backgroundColor),'rgb(154, 121, 58)');
  assert.equal(await loc('#ask-button').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(36, 99, 73)');
  const toggle=loc('#pa-nav-toggle');
  if(width<=1100) await toggle.click();
  const link=loc('[data-nav-key=intranet]');
  assert.ok(await link.isVisible());
  assert.equal(await link.evaluate(node=>getComputedStyle(node).color),'rgb(9, 37, 65)');
  await targets(page,'회원 메뉴');
  if(width<=1100) {
    await page.keyboard.press('Escape');
    assert.ok(await link.isHidden());
  }
}
async function verify(page,r,loc) {
  const wide=r.width>=1152, phone=r.width===390;
  const nav=(await box(loc('.g-nav'))).bottom;
  assert.equal(r.body.width,Math.min(r.width-32,1168));
  for(const node of [r.heading,r.body,r.composer,r.answer]) assert.equal(node.left,r.logo.left);
  assert.equal(r.answer.width,r.body.width);
  assert.equal(r.composer.width,wide?848:r.body.width);
  assert.equal(r.side.width,wide?300:r.body.width);
  assert.equal(r.side.top===r.composer.top,wide);
  assert.equal(r.input.width,r.table.width);
  assert.equal(r.text.width,phone?324:640);
  assert.equal(r.ask.width,phone?324:144);
  assert.ok(r.ask.bottom<=r.height && r.ask.top>nav);
  assert.ok(r.wait.top>nav && r.wait.bottom<=r.height);
  assert.ok(r.answer.top>nav && r.title.bottom<r.height);
  assert.ok(r.sourceVisible && r.sourceControl.top>nav && r.sourceControl.bottom<r.height);
  assert.ok(r.firstSource.top>nav && r.firstSource.bottom<=r.height);
  assert.deepEqual(r.submitClicks,['ask-button']);
  assert.deepEqual(r.openClicks,wide?['px-row-main']:['source-jump','px-row-main']);
  assert.equal(r.tableOverflow,0);
  if(wide) {
    assert.equal(r.side.left-r.composer.left-r.composer.width,20);
    assert.equal(r.source.left,r.side.left);
    assert.equal(r.source.top,r.answer.top);
    assert.equal(r.source.width,300);
  } else {
    assert.ok(r.source.top>r.title.bottom && r.side.top>=r.composer.bottom);
    assert.equal(r.source.width,r.body.width);
  }
  assert.deepEqual(await calls(page,'submit'),[{api:'pq',action:'submit',q:question,insurer:'',product:'',
    screen:phone?'mobile':'desktop',token:'offline'}]);
  assert.deepEqual(await calls(page,'page'),[{api:'pq',action:'page',insurer:'한빛생명',month,page:'12',doc:answer.sources[0].doc,token:'offline'}]);
  assert.equal(await page.locator('#source-3 button').count(),0);
  assert.equal(await loc('#source-1 button').getAttribute('aria-expanded'),'true');
  await loc('#source-1 .px-excerpt-tools button').click();
  assert.equal(await loc('#source-1 button').getAttribute('aria-expanded'),'false');
  assert.equal(await loc('#source-1 button').getAttribute('aria-controls'),null);
  await loc('#answer-sources summary').click();
  assert.ok(await loc('#source-1').isHidden());
  await loc('.px-cite[aria-label="근거 2 보기"]').click();
  assert.equal(await page.evaluate(()=>document.activeElement.parentElement.id),'source-2');
  assert.equal((await calls(page,'page')).length,1);
  if(!wide) {
    await loc('.px-return').click();
    assert.equal(await active(page),'answer-title');
    await settle(page);
    assert.ok((await box(loc('#source-jump'))).top>nav);
  }
  const action = name=>page.getByRole('button',{name,exact:true});
  await action('답변 복사').click();
  const copy=await page.evaluate(()=>trial.copy);
  for(const value of [question,answer.headline,answer.conditions[0],answer.talk,'p.12','가입 나이와 심사 유형','실제 설계·고지 전']) assert.ok(copy.includes(value),value);
  await action('공유').click();
  assert.equal(await page.evaluate(()=>trial.share),copy);
  await action('화법 복사').click();
  assert.equal(await page.evaluate(()=>trial.copy),answer.talk.split(' [')[0]);
  await page.evaluate(()=>trial.failCopy=true);
  await action('답변 복사').click();
  assert.equal(await loc('#copy-content').inputValue(),copy);
  await action('닫기').click();
  await page.evaluate(()=>trial.failCopy=false);
  await action('새 질문').click();
  assert.equal(await active(page),'question');
  assert.equal(await loc('#question').inputValue(),'');
  if(!wide) {
    await loc('#history-jump').click();
    assert.equal(await active(page),'history-title');
  }
  const previous=(await calls(page,'status')).length;
  await loc('.px-recent').click();
  assert.equal(await loc('#question').inputValue(),question);
  assert.equal(await active(page),'answer-title');
  assert.equal((await calls(page,'status')).length,previous);
  assert.ok((await loc('.px-eyebrow').textContent()).includes('최근 답변'));
}
async function resetFilters(page,loc,r) {
  const select=(name,value)=>loc('#'+name).selectOption(value);
  await select('insurer','한빛생명');
  await select('category','건강보험');
  await page.evaluate(()=>{
    trial.resets=[];
    document.getElementById('filters').addEventListener('change',e=>trial.resets.push(e.target.id));
    document.getElementById('reset-filters')?.addEventListener('click',e=>trial.resets.push(e.target.id));
  });
  if(before) {
    await select('insurer','');
    await select('category','');
  } else {
    assert.equal(await loc('#filter-summary').textContent(),'한빛생명 · 건강보험');
    await loc('#reset-filters').click();
  }
  r.resetActions=await page.evaluate(()=>trial.resets.slice());
  assert.deepEqual(r.resetActions,before?['insurer','category']:['reset-filters']);
  assert.equal(await loc('#question').inputValue(),question);
  for(const name of ['insurer','category']) assert.equal(await loc('#'+name).inputValue(),'');
}
async function verifyComposer(page,loc,r) {
  const field=loc('#question'),ask=loc('#ask-button');
  await field.focus();
  for(const id of ['insurer','category','ask-button']) {
    await page.keyboard.press('Tab');
    assert.equal(await active(page),id);
  }
  await field.fill('한');
  await ask.click();
  assert.equal(await active(page),'question');
  assert.equal(await field.getAttribute('aria-invalid'),'true');
  await field.fill('가'.repeat(600));
  await loc('#category').selectOption('암보험');
  await ask.click();
  assert.match(await loc('#question-error').textContent(),/600자/);
  assert.equal((await calls(page,'submit')).length,1);
  await loc('#faq-chips .px-chip').click();
  assert.equal(await field.inputValue(),faq[0].q);
  assert.equal(await active(page),'question');
  assert.equal(await loc('#insurer').inputValue(),faq[0].insurer);
  assert.equal(await loc('#category').inputValue(),'');
  await loc('.px-example').click();
  assert.equal(await field.inputValue(),await loc('.px-example').textContent());
  assert.equal(await loc('#insurer').inputValue(),'');
  assert.equal((await calls(page,'submit')).length,1);
  await field.fill('가입 조건을 알려 주세요.');
  await field.press('End');
  await field.press('Enter');
  assert.ok((await field.inputValue()).endsWith('\n'));
  await loc('#insurer').selectOption('한빛생명');
  await loc('#category').selectOption('건강보험');
  await page.evaluate(()=>trial.status='대기');
  await field.press(r.width===1440?'Meta+Enter':'Control+Enter');
  await loc('#step-1[aria-current]').waitFor();
  await page.waitForFunction(()=>document.getElementById('progress-message').textContent.includes('2건'));
  await field.press('Control+Enter');
  assert.ok(await ask.isDisabled());
  const sent=await calls(page,'submit');
  assert.equal(sent.length,2);
  assert.equal(sent[1].q,'한빛생명 가입 조건을 알려 주세요. (건강보험)');
  assert.equal(sent[1].insurer,'한빛생명');
  assert.equal(sent[1].product,'건강보험');
  const job=(await calls(page,'status')).at(-1).id;
  await loc('#stop-waiting').click();
  assert.equal(await active(page),'resume-waiting');
  await page.evaluate(()=>trial.status='근거완료');
  await loc('#resume-waiting').click();
  await loc('#step-3[aria-current]').waitFor();
  await loc('#stop-waiting').click();
  await page.evaluate(()=>trial.status='완료');
  await loc('#resume-waiting').click();
  await loc('#answer-title').waitFor();
  assert.equal((await calls(page,'submit')).length,2);
  assert.equal((await calls(page,'status')).at(-1).id,job);
  assert.equal(await page.locator('.px-recent').count(),2);
  await loc('#clear-history').click();
  assert.equal(await active(page),'history-title');
  assert.equal(await page.locator('.px-recent').count(),0);
  assert.equal(await page.evaluate(()=>sessionStorage.getItem('pa-product-questions-v1:example')),'[]');
  await page.evaluate(()=>trial.offline=true);
  await loc('#connection-retry').click();
  await loc('#connection-notice').waitFor();
  await page.evaluate(()=>trial.offline=false);
  await loc('#connection-retry').click();
  await loc('#connection-notice').waitFor({state:'hidden'});
}

async function verifyLibrary(page,loc,snap) {
  const start=(await calls(page,'submit')).length;
  const key=async (tab,key,to)=>{
    await loc('#tab-'+tab).press(key);
    assert.equal(await active(page),'tab-'+to);
    assert.equal(await loc('#tab-'+to).getAttribute('aria-selected'),'true');
  };
  await key('product','ArrowRight','news');
  const card=loc('.px-ins-card');
  await card.waitFor();
  assert.ok(await loc('#toast').isHidden());
  await snap('news');
  await loc('[data-kind=life]').click();
  assert.equal(await page.locator('.px-ins-card').count(),2);
  await loc('#nl-search').fill('없는 회사');
  await loc('#nl-list .px-empty').waitFor();
  await loc('#nl-search').fill('한 빛');
  assert.equal(await page.locator('.px-ins-card').count(),1);
  await card.click();
  await loc('.px-detail-title').waitFor();
  await snap('detail');
  const count=(await calls(page,'page')).length;
  await loc('.px-row--lead button').click();
  assert.match(await loc('.px-excerpt-text').textContent(),/발췌/);
  assert.equal((await calls(page,'page')).length,count);
  await loc('.px-excerpt-full').click();
  await loc('.px-excerpt-status').waitFor();
  assert.equal((await calls(page,'page')).length,count+1);
  await loc('.px-row--lead button').click();
  await loc('.px-viewer-toggle').click();
  assert.ok(await loc('.px-viewer').isVisible());
  await targets(page,'쪽 이동');
  await page.locator('.px-viewer-nav button').last().click();
  assert.equal(await loc('.px-viewer-page').textContent(),'2쪽');
  await loc('.px-viewer-nav button').click();
  await page.locator('.px-viewer-docs button').last().click();
  assert.equal((await calls(page,'page')).at(-1).doc,'가입 안내서');
  await loc('.px-viewer-toggle').click();
  await loc('.px-more').click();
  assert.equal(await page.locator('#nl-detail .px-rows .px-row:visible').count(),8);
  await loc('.px-qa summary').click();
  await loc('.px-qa .px-text-btn').click();
  assert.equal(await active(page),'question');
  assert.equal(await loc('#question').inputValue(),faq[0].q);
  assert.equal(await loc('#insurer').inputValue(),faq[0].insurer);
  await loc('#tab-news').click();
  await loc('.px-back').click();
  assert.equal(await page.locator('.px-ins-card').count(),1);
  await loc('#news-retry').click();
  await card.waitFor();
  await key('news','End','now');
  await loc('.px-must-card').waitFor();
  await snap('now');
  assert.equal((await calls(page,'now')).length,1);
  await loc('[data-key=underwriting_relaxed]').click();
  assert.equal(await page.locator('.px-topic:visible').count(),1);
  await loc('.px-field summary').click();
  assert.ok(await loc('.px-field .px-notice').isVisible());
  assert.equal(await page.locator('.px-field button.px-row-main').count(),0);
  await loc('#now-retry').click();
  await loc('.px-must-card').waitFor();
  assert.equal((await calls(page,'now')).length,2);
  await page.locator('#now-body .px-chip').last().click();
  assert.equal(await active(page),'question');
  assert.equal(await loc('#question').inputValue(),faq.at(-1).q);
  assert.equal((await calls(page,'submit')).length,start);
  await key('product','ArrowLeft','now');
  await key('now','Home','product');
}
async function verifyRequests(page) {
  const log=await page.evaluate(()=>trial.calls);
  assert.deepEqual(new Set(log.map(c=>c.body.action)),new Set(['meta','submit','status','page','now','newsletter','newsletterInsurer']));
  for(const c of log) {
    assert.ok(c.endpoint);
    assert.equal(c.method,'POST');
    assert.equal(c.contentType,'text/plain;charset=utf-8');
    assert.equal(c.credentials,'omit');
    assert.equal(c.referrerPolicy,'no-referrer');
    assert.equal(c.body.api,'pq');
    assert.equal(c.body.token,'offline');
    assert.ok(Object.values(c.body).every(v=>typeof v==='string'));
  }
  assert.ok(!await page.evaluate(()=>trial.unknown));
  assert.deepEqual((await calls(page,'newsletterInsurer'))[0],{api:'pq',action:'newsletterInsurer',insurer:'한빛생명',month,token:'offline'});
  for (const a of ['newsletter','now']) assert.equal((await calls(page,a))[0].month,'');
}
async function resizeTests(page,loc) {
  await loc('#source-1 .px-row-text').evaluate(e=>e.textContent='가'.repeat(180));
  await loc('.px-table-wrap thead th:last-child').evaluate(e=>e.textContent='W'.repeat(150));
  await loc('#answer-title').evaluate(e=>e.textContent='A'.repeat(250));
  await loc('.px-chip-q').evaluate(e=>e.textContent='B'.repeat(200));
  const table=loc('.px-table-wrap');
  await table.focus();
  await table.press('ArrowRight');
  await page.waitForFunction(()=>document.activeElement.scrollLeft>0);
  for(const width of [320,360,390,480,620,640,720,721,768,820,940,1024,1100,1101,1151,1152,1153,1200,1920]) {
    await page.setViewportSize({width,height:844});
    await settle(page);
    await targets(page,width+'px');
    const layout=await box(loc('.px-layout'));
    assert.equal(layout.width,Math.min(width-32,1168));
    assert.equal(layout.left,(await box(loc('.g-logo'))).left);
    assert.equal(layout.left,(await box(loc('h1'))).left);
    assert.equal((await box(loc('#answer-sources'))).width,width>=1152?300:layout.width);
    assert.equal(await loc('#source-jump').isVisible(),width<1152);
    assert.ok(await table.evaluate(e=>e.scrollWidth>e.clientWidth));
    assert.ok(await loc('.px-table-hint').isVisible());
    if(width===320) {
      for (const name of ['now','news','product']) {
        await loc('#tab-'+name).click();
        await settle(page);
        await targets(page,'320px '+name);
      }
    }
  }
  await page.setViewportSize({width:1440,height:900});
}
async function accessTests(page,loc,width) {
  const go=async mode=>page.goto(origin+'/product/?mode='+mode);
  if(width===1440) {
    for (const mode of ['out','pending']) {
      await go(mode);
      await page.waitForFunction(()=>document.querySelector('#px-gate a'));
      assert.ok(await loc('#main').isHidden());
      assert.equal(await page.evaluate(()=>trial.calls.length),0);
      await targets(page,mode);
    }
    await go('empty');
    await loc('.px-connection[data-state=online]').waitFor();
    assert.ok(await loc('#faq-box').isHidden());
    await loc('#question').fill('접수 오류');
    await page.evaluate(()=>trial.reject=true);
    await loc('#ask-button').click();
    await page.waitForFunction(()=>document.querySelector('#progress-title').textContent.includes('접수하지 못'));
    assert.ok(await loc('#ask-button').isEnabled());
    assert.equal((await calls(page,'submit')).length,1);
    await page.evaluate(()=>{trial.reject=false;trial.status='오류';});
    await loc('#ask-button').click();
    await page.waitForFunction(()=>document.querySelector('#progress-title').textContent.includes('완료하지 못'));
    await page.evaluate(()=>trial.expired=true);
    await loc('#connection-retry').click();
    await loc('#px-gate').waitFor();
    assert.ok(await loc('#main').isHidden());
    return;
  }
  await page.evaluate(()=>{
    trial.answer={headline:'자료 부족 [9]',noData:true,sources:[null,'잘못된 값'],gaps:['<em>추가 확인</em>']};
    trial.status='완료';
  });
  await loc('#question').fill('긴 질문'.repeat(60));
  await loc('#ask-button').click();
  await loc('.px-full-question summary').waitFor();
  await loc('.px-full-question summary').click();
  assert.ok(await loc('.px-answer-question').isVisible());
  assert.equal(await page.locator('#source-jump,#answer-sources,.px-cite,#answer em').count(),0);
  assert.match(await loc('#answer .px-notice').textContent(),/제공된 근거가 없습니다/);
  await page.reload();
  await loc('.px-recent').click();
  await loc('#resume-waiting').click();
  await loc('#step-2[aria-current]').waitFor();
  assert.equal((await calls(page,'submit')).length,0);
  await page.evaluate(()=>trial.logout());
  await loc('#px-gate').waitFor();
  assert.ok(await loc('#main').isHidden());
  assert.equal(await page.locator('.px-recent').count(),0);
}

main().catch(e=>{console.error(e);process.exitCode=1;});
