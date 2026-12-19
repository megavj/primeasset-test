// 로컬 전용. CHROME_LOCAL=... node tests/claim-it-wide.playwright.cjs [--before]
// 인증 설정과 SDK는 로드하지 않는다. 실제 서버, 계정, 파일, 클립보드를 쓰지 않는다.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const before = process.argv.includes('--before');
const shots = path.resolve(root, '../shots', before ? 'before' : '.');
const origin = 'http://127.0.0.1';
const viewports = [[1440,900], [1280,800], [1024,768], [390,844]];
const sample = '보상 질문을 정리할 때는 먼저 가입일과 진단일, 치료일을 시간순으로 적습니다. 그다음 보험사에서 보낸 안내문을 살펴보고 어떤 부분에 대해 설명을 요청했는지 한두 문장으로 적습니다. 날짜가 분명하지 않으면 확인이 필요한 항목으로 남겨 두세요. 서류에 같은 내용이 여러 번 나오면 문서 이름과 해당 쪽을 표시해 두면 나중에 원문을 다시 찾기 쉽습니다. 마지막으로 처음 작성한 질문과 자료에 적힌 날짜가 일치하는지 확인해 주세요.';
const answers = {
  claim: {
    answer: ['## 날짜와 안내문을 함께 확인하세요', sample, '## 자료별 확인 항목',
      '| 자료 | 확인할 내용 | 질문에 적을 내용 |', '| --- | --- | --- |',
      '| 계약서 | 가입일과 보장 시작일 | 계약이 시작된 시점 |', '| 진료 기록 | 진단일과 치료일 | 날짜별 경과 |',
      '| 안내문 | 보험사에서 요청한 항목 | 추가로 확인할 사항 |', '## 빠진 내용',
      '- 날짜를 확인할 수 있는 자료가 있는지 살펴보세요.', '- 보험사 안내문에서 다시 물어볼 부분을 표시하세요.'].join('\n'),
    caseSearch:{ok:true, count:2, searchSec:1},
    cases:[
      { title:'날짜가 서로 다른 자료의 대조', caseNo:'예시 01', page:2, summary:'두 자료에 적힌 날짜가 달라서 각각 어떤 날짜를 가리키는지 원문에서 다시 확인하는 상황입니다.' },
      { title:'추가 서류를 요청한 이유', caseNo:'예시 02', page:4, summary:'안내문의 요청 사항과 이미 준비한 문서 목록을 나란히 비교하는 상황입니다.' }
    ]
  },
  it: {
    insurer:'삼성화재', task:'모바일청약',
    summary:'저장한 설계를 불러온 뒤 모바일청약을 선택하세요.',
    steps:[
      { title:'저장한 설계 찾기', menuPath:'가입설계 → 설계 조회', body:'저장 날짜로 설계를 찾아 상품과 설계 내용을 확인합니다.' },
      { title:'모바일청약 선택', menuPath:'설계 상세 → 청약 방법', body:'모바일청약을 선택한 뒤 발송 전 안내를 확인합니다.' }
    ],
    details:['## 발송 상태 확인', '상태가 바뀌지 않으면 발송 이력을 먼저 확인하세요.',
      '| 상태 | 확인할 내용 | 다음 단계 |', '| --- | --- | --- |', '| 발송 대기 | 요청 시간 | 이력 조회 |',
      '| 발송 완료 | 수신 여부 | 진행 상태 확인 |'].join('\n'),
    manualSearch:{ok:true, count:2, searchSec:1},
    manuals:[
      {title:'가입설계 저장과 조회', insurer:'삼성화재', page:8, summary:'가입설계 목록에서 기존 설계를 확인하는 방법을 설명합니다.'},
      {title:'모바일청약 진행 순서', insurer:'삼성화재', page:12, summary:'발송 전 확인 항목과 발송 이력을 조회하는 방법을 안내합니다.'}
    ],
    cautions:['실제 전산 안내를 먼저 확인하세요.'], followups:['발송 이력은 어디서 보나요?']
  }
};
const assets = new Map();
async function serve(route) {
  const req = route.request(), url = new URL(req.url());
  if (req.method() !== 'GET' || url.origin !== origin) throw Error('외부 요청 차단');
  let file = url.pathname.slice(1);
  if (/^members\/(claim|it)\/$/.test(file)) file += 'index.html';
  if (/^assets\/(auth-config|signup-policy|pa-client|tool-session|pwa|vendor\/supabase-[^/]+)\.js$/.test(file)) {
    return route.fulfill({ contentType:'application/javascript', body:'/* offline */' });
  }
  assert.match(file, /^(members\/(claim|it)\/index.html|assets\/[\w./-]+\.(css|js|svg|woff2)|manifest.webmanifest)$/);
  assert.ok(!file.includes('..'));
  if (!assets.has(file)) {
    const body = before && /^(members\/|assets\/(claim|it)\.)/.test(file)
      ? execFileSync('git',['show','cd2e11d:'+file], {cwd:root}) : fs.readFileSync(path.join(root,file));
    assets.set(file, body);
  }
  const contentType = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2',
    '.svg':'image/svg+xml','.webmanifest':'application/manifest+json'}[path.extname(file)];
  await route.fulfill({contentType, body:assets.get(file)});
}

function simulate({answer}) {
  const session = {user:{id:'example'},access_token:'offline'};
  const mode = new URLSearchParams(location.search).get('mode');
  const profile = {status:mode==='pending'?'pending':'active',profile_done:true,is_admin:false};
  const mock = window.trial = {calls:[],copy:'',answer,profile,ready:mode!=='no-ai'};
  localStorage.setItem('sb-127-auth-token', JSON.stringify(session));
  window.PA_AUTH = {url:location.origin,anonKey:true};
  const client = {
    auth:{getSession:async()=>({data:{session}}),onAuthStateChange:()=>({})},
    rpc:async name=>({data:name==='my_profile' ? [profile] : [{name:'보상답변기',url:'/members/claim/',unlocked:true}]})
  };
  window.PA_SB = client;
  window.paClient = async()=>client;
  window.PA_SIGNUP = {within:fn=>fn(),readProfile:async()=>({data:[profile]}),loadBranches:async()=>[],
    complete:()=>true,resolveProfile:async()=>profile,guide:()=>document.createElement('div')};
  window.paToolSession = (_,clear)=>{
    let generation = 1;
    mock.logout = ()=>{ generation++; clear(); };
    return {
      initialize:async()=>mode==='signed-out'?null:session, current:()=>generation,
      check:n=>{ if(n!==generation) throw Error('stale'); },
      request:async(_,action,payload)=>{
        mock.calls.push({action,payload});
        switch(action) {
          case 'whoami': return {user:{admin:mode==='admin'},processor:{online:true},ai:{ready:mock.ready}};
          case 'submit': return {id:'offline',processor:{online:true}};
          case 'status': return {status:'근거완료',evidenceCount:2,searchSec:1};
          case 'upStart': return {jobId:'local'};
          case 'upChunk': case 'upFinish': return {};
          case 'answer': case 'docAnswer': return mock.answer;
          default: throw Error('예상하지 않은 요청');
        }
      }
    };
  };
  Object.defineProperty(navigator, 'clipboard', {value:{async writeText(value){mock.copy=value;}}});
  window.fetch = async()=>{throw Error('외부 연결 금지');};
}
async function settle(page) {
  await page.evaluate(async()=>{
    await document.fonts.ready;
    await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
  });
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0, '페이지 가로 넘침');
}
function measureText(el, text) {
  // 같은 문단으로 양쪽의 일반 본문 행 길이를 측정한 후 원래 노드를 그대로 복구한다.
  const children = Array.from(el.childNodes);
  el.textContent = text;
  const range = document.createRange(), lines = new Map();
  for (let i=0;i<text.length;i++) {
    range.setStart(el.firstChild,i); range.setEnd(el.firstChild,i+1);
    const r=range.getBoundingClientRect();
    if (r.width) lines.set(r.y,(lines.get(r.y)||'')+text[i]);
  }
  const width=el.getBoundingClientRect().width;
  el.replaceChildren(...children);
  return {width,lines:[...lines.values()].map(line=>line.trim().length)};
}
function exampleFiles() {
  return Array.from({length:10},(_,i)=>({
    name: '진료기록_'+String(i+1).padStart(2,'0')+(i?'':'_긴파일명_원본과_날짜를_다시_확인하는_예시_최종본')+'.txt',
    mimeType:'text/plain',buffer:Buffer.alloc(1024,65)
  }));
}
async function run(tool, width, height) {
  const browser = await chromium.launch({
    channel:'chrome', executablePath:process.env.CHROME_LOCAL, headless:true,
    env:{PATH:process.env.PATH,HOME:process.env.HOME,TMPDIR:process.env.TMPDIR,LANG:'ko_KR.UTF-8'},
    args:['--disable-background-networking','--disable-component-update','--disable-sync','--disable-extensions',
      '--disable-gpu','--disable-crash-reporter','--disable-crashpad','--no-zygote','--single-process','--no-pings',
      '--use-mock-keychain','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']
  });
  try {
    const context = await browser.newContext({viewport:{width,height},deviceScaleFactor:1,locale:'ko-KR',
      isMobile:width===390,hasTouch:width===390,serviceWorkers:'block',reducedMotion:'reduce',acceptDownloads:false});
    const errors = [];
    await context.route('**/*', async route=>{
      try { await serve(route); } catch(e) { errors.push(e.message); await route.abort(); }
    });
    await context.addInitScript(simulate,{answer:{...answers[tool],notice:'화면 비교용 가상 답변입니다. 사례와 수치는 모두 예시입니다.',
      sources:[{title:'화면 검토용 문서 A'},{title:'화면 검토용 문서 B'}]}});
    const page = await context.newPage();
    page.setDefaultTimeout(7000);
    page.on('pageerror',e=>errors.push(e.message));
    const claim=tool==='claim', prefix=claim?'cl':'it', id=name=>page.locator('#'+prefix+'-'+name);
    const snap=async (state,fullPage=false)=>{
      if (fullPage) {
        await page.mouse.move(1,1);
        await page.evaluate(()=>{document.activeElement.blur();window.scrollTo({top:0,behavior:'instant'});});
      }
      await settle(page);
      if (fullPage) assert.equal(await page.evaluate(()=>scrollY),0);
      assert.deepEqual(errors,[]);
      await page.screenshot({path:path.join(shots,tool+'-'+state+'-'+width+'.png'),fullPage,scale:'css',animations:'disabled'});
    };
    await page.goto(origin+'/members/'+tool+'/');
    await page.locator('.g-nav[data-auth=member]').waitFor({state:'attached'});
    await page.locator('#'+prefix+'-app:not([disabled])').waitFor();
    await snap('question');
    const box=async loc=>{const b=await loc.boundingBox(); return {left:b.x,top:Math.round(b.y),width:b.width,bottom:Math.round(b.y+b.height)};};
    const report={tool,width,height,logo:(await box(page.locator('.g-logo'))).left,
      form:await box(id('form')),input:await box(id('q')),ask:await box(id('ask'))};
    if (!before) {
      const side=page.locator('.tool-side');
      report.side=await box(side);
      assert.ok(report.ask.bottom<=height);
      if (!claim) {
        assert.equal(await page.locator('input[type="file"],.tool-upload,.cl-drop').count(),0);
        assert.equal(await side.locator('#it-insurer,#it-task').count(),2);
        assert.equal(await side.locator('[data-example]').count(),12);
        assert.equal(await side.locator('[data-example]:visible').count(),width===390?0:3);
        assert.equal(await id('options').evaluate(el=>el.open),width>=1152);
        assert.ok(!await side.locator('.tool-examples').evaluate(el=>el.open));
        if (width===390) {
          assert.ok(report.ask.bottom<712 && report.side.top>report.ask.bottom);
          assert.equal(await side.locator('.tool-examples summary').textContent(),'질문 예시 12개');
        }
      }
    }
    const question=claim?'보상 질문에 필요한 날짜와 자료를 어떻게 정리하면 좋을까요?':'삼성화재 가입설계를 저장한 뒤 모바일청약으로 보내는 방법을 알려 주세요.';
    assert.ok(await id('legacy-wrap').isVisible());
    assert.ok(await id('admin').isHidden());
    await id('q').fill(question);
    await id('ask').click();
    await page.locator('[data-step="1"][aria-current]').waitFor();
    if (claim) assert.ok(await id('file').isDisabled());
    else {
      assert.ok(await id('insurer').isDisabled() && await id('task').isDisabled());
      assert.equal(await page.locator('[data-example]:enabled').count(),0);
    }
    assert.ok(await id('ask').isDisabled());
    assert.equal(await page.locator('[data-step]').count(),4);
    await page.evaluate(()=>window.scrollTo(0,0));
    if (!before) await page.waitForFunction(()=>document.querySelector('.tool-progress h2 span span').textContent!=='00:00');
    await snap('wait');
    report.wait=await box(id('progress-text'));
    await id('result').waitFor();
    await snap('answer');
    report.evidence=await box(page.locator(claim?'.cl-case-title':'.it-manual-title').first());
    const paragraph=id('answer').locator(':scope > p:not(.it-summary)').first();
    report.text=await paragraph.evaluate(measureText,sample);
    report.table=await box(page.locator('.'+prefix+'-table'));
    if (before && claim) {
      await id('file').setInputFiles(exampleFiles());
      await page.evaluate(()=>window.scrollTo(0,0));
      await snap('ten',true);
      report.ten=await box(id('ask'));
    }
    if (!before) {
      await verify(page,report,id,box,snap,question);
      if (width===1440) await verifyAccess(page,tool,id);
    }
    assert.deepEqual(errors,[]);
    console.log(tool,width,report.form.width,report.ask.bottom,report.wait.top,report.evidence.top,report.text.lines);
    return report;
  } finally { await browser.close(); }
}

async function verify(page,report,id,box,snap,question) {
  const {tool,width,height}=report, claim=tool==='claim', wide=width>=1152, phone=width===390;
  const entry=page.locator('.tool-entry'), side=page.locator('.tool-side'), refs=page.locator('.tool-references');
  const ask=id('ask'), field=id('q');
  const active=()=>page.evaluate(()=>document.activeElement.id);
  const visible=async loc=>assert.ok(await loc.isVisible(),String(loc));
  assert.equal(report.form.width,Math.min(1168,width-32));
  assert.equal(report.form.left,report.logo);
  assert.equal((await box(page.locator('h1'))).left,report.logo);
  assert.equal(Math.round(report.ask.width),phone?182:144);
  assert.ok(report.wait.bottom<=height && report.wait.top>report.ask.bottom);
  assert.equal(report.text.width,phone?324:640);
  assert.equal(report.table.width,report.input.width);
  assert.equal((await box(id('result'))).left,report.logo);
  assert.equal((await active()),await id('result-title').getAttribute('id'));
  const answer=await box(page.locator('.tool-answer')), evidence=await box(refs);
  const left=await box(entry), right=await box(side);
  if (wide) {
    assert.equal(left.width,848);
    assert.equal(left.top,right.top);
    assert.equal(right.width,300);
    assert.equal(right.left-left.left-left.width,20);
    assert.equal(evidence.left,right.left);
    assert.equal(evidence.width,right.width);
    assert.equal(answer.top,evidence.top);
    assert.ok(report.evidence.bottom<height);
    assert.ok(await id('jump').isHidden());
    if (claim) await visible(page.locator('.tool-drag'));
    else {
      await visible(id('insurer'));
      await visible(id('task'));
      assert.equal((await box(page.locator('.tool-submit'))).bottom,right.bottom);
    }
  } else {
    assert.ok(right.top>=left.bottom && evidence.top>=answer.bottom);
    assert.equal(right.width,left.width);
    await visible(id('jump'));
    await id('jump').click();
    await settle(page);
    assert.equal(await active(),await id('evidence').getAttribute('id'));
    report.jump=await box(page.locator(claim?'.cl-case-title':'.it-manual-title').first());
    assert.ok(report.jump.top>57 && report.jump.bottom<height);
    if (phone) await snap('evidence');
  }

  const shortTargets=await page.locator('.tool-app :is(a, button, summary, .cl-picker, select)').evaluateAll(nodes=>
    nodes.filter(node=>node.checkVisibility() && (node.offsetWidth<44 || node.offsetHeight<44)).map(node=>node.id||node.className));
  assert.deepEqual(shortTargets,[]);
  if (claim) {
    const helper=await id('file-types').evaluate(node=>{
      const style=getComputedStyle(node);
      return [style.fontSize,style.color,...[...node.children].map(span=>span.getBoundingClientRect().height)];
    });
    assert.equal(helper[0],'14px');
    assert.equal(helper[1],'rgb(98, 103, 96)');
    assert.ok(helper.slice(2).every(n=>n<=22),'첨부 안내가 중간에 끊김');
  }
  assert.equal(await field.getAttribute('maxlength'),claim?'6000':'800');
  assert.ok((await box(id('caution'))).width<=640);
  await id('sources-box').locator('summary').click();
  await visible(id('sources'));
  if (phone || width===1440) await snap('full',true);
  await id('copy').click();
  const copy=await page.evaluate(()=>trial.copy);
  if (claim) assert.equal(copy,answers.claim.answer);
  else {
    assert.ok(copy.startsWith(answers.it.summary) && copy.includes(answers.it.details));
    await page.locator('.it-step-check').first().click();
    assert.ok(await page.locator('.it-step-check input').first().isChecked());
  }
  assert.ok(!copy.includes('실무 검토용'));
  const payload=await page.evaluate(()=>trial.calls.find(x=>x.action==='submit').payload);
  if (claim) assert.equal(payload.question,question);
  else assert.deepEqual(payload,{question,insurer:'',task:''});

  // 긴 제목·번호와 표의 가로 넘침은 해당 칸에만 남는다.
  await page.locator(claim?'.cl-case-title':'.it-manual-title').first().evaluate(node=>node.textContent='임의의긴제목'.repeat(45));
  await refs.locator('ol li div span').first().evaluate(node=>node.textContent='A'.repeat(150));
  const table=page.locator('[role=region][tabindex="0"]').first();
  await table.locator('th').first().evaluate(node=>node.textContent='W'.repeat(180));
  assert.ok(await table.evaluate(node=>node.scrollWidth>node.clientWidth));
  await table.focus();
  await table.press('ArrowRight');
  await page.waitForFunction(()=>document.activeElement.scrollLeft>0);
  await settle(page);
  await id('clear').click();
  await id('clear-cancel').click();
  assert.equal(await field.inputValue(),question);
  await id('clear').click();
  await id('clear-confirm').click();
  assert.ok(await id('result').isHidden());
  assert.equal(await field.inputValue(),'');

  // Tab 진행 순서 및 예시 추가. 예시는 화면 너비를 바꿔도 중복되지 않아야 한다.
  await field.focus();
  if (claim) {
    for (let i=0;i<(phone?0:3);i++) {
      await page.keyboard.press('Tab');
      assert.ok(await page.evaluate(()=>document.activeElement.hasAttribute('data-example')));
    }
    await page.keyboard.press('Tab');
    assert.equal(await active(),'cl-file');
  }
  await page.keyboard.press('Tab');
  assert.equal(await active(),await ask.getAttribute('id'));
  await field.fill('작성한 질문');
  const examples=page.locator('.tool-examples');
  if (phone) {
    assert.ok(!await examples.evaluate(el=>el.open));
    await examples.locator('summary').click();
  }
  const example=page.locator('[data-example]').first();
  await example.click();
  assert.equal(await field.inputValue(),'작성한 질문\n'+await example.getAttribute('data-example'));
  await field.fill('');
  await ask.click();
  await visible(id('form-msg'));
  await field.fill(question);

  if (claim) await verifyDocuments(page,report,id,box,snap);
  else await verifyOptions(page,id,snap,width,question);
  if (width===1440) await extraChecks(page,id,claim);
  if (width===390) {
    // 전송을 기다리는 도중에 세션이 바뀌어도 이전 답변을 다시 표시하지 않는다.
    await id('clear').click();
    await id('clear-confirm').click();
    await field.fill(question);
    await ask.click();
    await id('progress').waitFor();
  }
  await page.evaluate(()=>trial.logout());
  assert.ok(await id('app').isHidden());
  assert.ok(await id('result').isHidden());
  assert.equal(await field.inputValue(),'');
  if (claim) assert.equal(await id('files').locator('li').count(),0);
  else {
    assert.equal(await id('insurer').inputValue(),'');
    assert.equal(await id('task').inputValue(),'');
    assert.match(await id('selected').textContent(),/자동으로/);
  }
  assert.ok(await id('admin').isHidden());
}

async function verifyDocuments(page,report,id,box,snap) {
  const {width,height}=report, phone=width===390, wide=width>=1152;
  const file=id('file'), picked=id('picked'), ask=id('ask');
  const files=exampleFiles();
  await file.setInputFiles(files.slice(0,1));
  assert.ok(await picked.evaluate(node=>node.open));
  const remove=page.locator('[data-remove]').first();
  assert.equal(await remove.getAttribute('aria-label'),files[0].name+' 첨부 빼기');
  assert.equal(await remove.evaluate(b=>getComputedStyle(b).whiteSpace),'nowrap');
  assert.ok(await remove.evaluate(b=>b.offsetWidth>=44 && b.offsetHeight>=44));
  await id('drop').evaluate((node,names)=>{
    const dt=new DataTransfer();
    for (const name of names) dt.items.add(new File([new Uint8Array(1024)],name,{type:'text/plain'}));
    node.dispatchEvent(new DragEvent('drop',{bubbles:true,dataTransfer:dt}));
  },files.slice(1).map(f=>f.name));
  assert.equal(await id('file-usage').textContent(),'10개 · 10KB');
  assert.equal(await picked.evaluate(node=>node.open),!phone);
  assert.equal(await id('files').locator('li').count(),10);
  await page.mouse.move(1,1);
  await page.evaluate(()=>{document.activeElement.blur(); window.scrollTo(0,0);});
  report.ten=await box(ask);
  if (phone) assert.ok(report.ten.bottom<height);
  if (wide) assert.equal(report.ten.bottom,report.ask.bottom);
  if (width===1024) await page.evaluate(()=>window.scrollTo(0,380));
  await snap('ten');
  const toggle=picked.locator('summary');
  if (phone) await toggle.click();
  await snap('ten-open',true);
  report.tenOpenBottom=await ask.evaluate(b=>Math.round(b.getBoundingClientRect().bottom+scrollY));
  await toggle.click();
  report.tenFoldedBottom=await ask.evaluate(b=>Math.round(b.getBoundingClientRect().bottom+scrollY));
  assert.ok(report.tenFoldedBottom<=height);
  if (width===1024) {
    await page.evaluate(()=>window.scrollTo(0,0));
    await snap('ten-folded');
  }
  await file.setInputFiles(files[0]);
  assert.ok((await id('file-error').textContent()).includes('10개'));
  assert.ok(!await picked.evaluate(node=>node.open));
  await toggle.click();
  await remove.click();
  assert.equal(await id('file-usage').textContent(),'9개 · 9KB');
  assert.equal(await id('file-error').textContent(),'');
  await toggle.click();
  await file.setInputFiles({name:'test.exe',mimeType:'application/octet-stream',buffer:Buffer.alloc(1)});
  assert.ok(await id('file-error').isVisible());
  assert.ok(!await picked.evaluate(node=>node.open));
}

async function verifyOptions(page,id,snap,width,question) {
  const side=page.locator('.tool-side'), examples=side.locator('.tool-examples');
  const toggle=id('options').locator('summary');
  assert.equal(await id('form-msg').textContent(),'');
  await id('clear').focus();
  await page.keyboard.press('Tab');
  assert.ok(await toggle.evaluate(el=>el===document.activeElement));
  if (width<1152) await toggle.press('Enter');
  for (const name of ['insurer','task']) {
    await page.keyboard.press('Tab');
    assert.ok(await id(name).evaluate(el=>el===document.activeElement && el.offsetHeight>=44));
  }
  await id('insurer').selectOption({label:'삼성화재'});
  assert.equal(await id('selected').textContent(),'삼성화재 · 업무 자동판별');
  await id('task').selectOption({label:'모바일청약'});
  assert.equal(await id('selected').textContent(),'삼성화재 · 모바일청약');
  await settle(page);
  if (width<1152) await snap('options',true);
  await toggle.click();
  assert.equal(await id('selected').textContent(),'삼성화재 · 모바일청약');
  if (width>=1152) await toggle.click();
  await examples.locator('summary').click();
  const buttons=side.locator('[data-example]');
  assert.equal(await side.locator('[data-example]:visible').count(),12);
  assert.ok(await buttons.evaluateAll(nodes=>nodes.every(n=>n.offsetWidth>=44 && n.offsetHeight>=44)));
  if (width===1440 || width===390) await snap('examples',true);
  const text=await buttons.last().getAttribute('data-example');
  await buttons.last().click();
  assert.equal(await id('q').inputValue(),question+'\n'+text);
  assert.equal(await page.evaluate(()=>document.activeElement.id),'it-q');
  assert.ok(!await examples.evaluate(el=>el.open));
  await id('q').fill('전산 질문');
  await id('q').press('End');
  await id('q').press('Shift+Enter');
  assert.equal(await id('q').inputValue(),'전산 질문\n');
  await id('q').press('Enter');
  await id('result').waitFor();
  const sent=await page.evaluate(()=>trial.calls.filter(c=>c.action==='submit').at(-1).payload);
  assert.deepEqual(sent,{question:'전산 질문',insurer:'삼성화재',task:'모바일청약'});
  assert.ok(!await page.evaluate(()=>trial.calls.some(c=>/^up|docAnswer/.test(c.action))));
}

async function verifyAccess(page,tool,id) {
  const load=async mode=>page.goto(origin+'/members/'+tool+'/?mode='+mode);
  for (const mode of ['signed-out','pending']) {
    await load(mode);
    await id('gate').waitFor();
    assert.match(await id('gate-msg').textContent(),mode==='signed-out'?/로그인 후/:/승인 대기/);
    assert.ok(await id('app').isHidden());
    assert.ok(await id('legacy-wrap').isHidden());
    assert.ok(await id('admin').isHidden());
  }
  if (tool==='claim') {
    await load('no-ai');
    await id('file').setInputFiles({name:'예시.pdf',mimeType:'application/pdf',buffer:Buffer.alloc(1)});
    await id('ask').click();
    assert.match(await id('form-msg').textContent(),/첨부를 빼고 질문만/);
    assert.deepEqual(await page.evaluate(()=>trial.calls.map(c=>c.action)),['whoami']);
    await page.locator('[data-remove]').click();
    await page.evaluate(()=>{trial.answer={noKey:true,answer:'',caseSearch:{ok:false}};});
    await id('q').fill('근거 검색 실패 시험');
    await id('ask').click();
    await id('result').waitFor();
    assert.match(await id('cases').textContent(),/검색이 되지 않았습니다/);
    assert.ok(await id('copy').isHidden());
    assert.ok(await id('jump').evaluate(a=>a.hidden));
  }
  await load('admin');
  await id('admin').waitFor();
  await page.evaluate(()=>trial.logout());
  assert.ok(await id('admin').isHidden());
}

async function extraChecks(page,id,claim) {
  if (claim) {
    await id('clear').click();
    await id('clear-confirm').click();
    await id('file').setInputFiles(exampleFiles()[0]);
    await page.evaluate(()=>{ trial.answer={answer:'**서류 요약**\n## 상세분석\n상세 본문',caseSearch:{ok:true,count:1}}; });
    await id('ask').click();
    await id('result').waitFor();
    assert.ok(await id('picked').isHidden());
    assert.deepEqual(await page.evaluate(()=>trial.calls.slice(-4).map(c=>c.action)),['upStart','upChunk','upFinish','docAnswer']);
    assert.equal(await page.evaluate(()=>trial.calls.at(-1).payload.question),'');
    assert.ok(await id('answer').locator('details').evaluate(node=>node.open));
    assert.match(await id('cases').textContent(),/비공개/);
  } else {
    await page.evaluate(()=>{trial.answer={needsClarification:true,clarification:{options:['삼성화재']}};});
    await id('followups').locator('button').first().click();
    await id('clarification').locator('button').waitFor();
    assert.equal(await id('q').inputValue(),answers.it.followups[0]);
    assert.ok(await id('copy').isHidden());
  }
  assert.ok(await id('jump').evaluate(node=>node.hidden));
  for (const width of [320,360,390,640,641,768,782,800,960,1024,1151,1152,1153,1199,1200,1920]) {
    await page.setViewportSize({width,height:844});
    await settle(page);
    const form=await id('form').boundingBox();
    const side=await page.locator('.tool-side').boundingBox();
    assert.equal(form.width,Math.min(1168,width-32));
    assert.equal(await page.locator('[data-example]').count(),claim?3:12);
    assert.equal((await page.locator('.tool-suggestions [data-example]').count()),width<=640?0:3);
    if (!claim) {
      assert.equal(await id('options').evaluate(el=>el.open),width>=1152);
      assert.equal(await id('selected').textContent(),'삼성화재 · 모바일청약');
      assert.equal(await page.locator('.tool-side [data-example]').count(),12);
    }
    assert.equal(side.width===300,width>=1152);
    assert.ok(await id('jump').isHidden());
  }
}

(async()=>{
  fs.mkdirSync(shots,{recursive:true});
  const reports=[];
  for (const dimensions of viewports) {
    const pair=await Promise.all(['claim','it'].map(name=>run(name,...dimensions)));
    if (!before) {
      const [cl,it]=pair;
      assert.equal(cl.logo,it.logo);
      assert.deepEqual(cl.text,it.text);
      for (const key of ['form','input','ask','side']) {
        assert.equal(cl[key].left,it[key].left,key);
        assert.equal(cl[key].width,it[key].width,key);
      }
      if (it.width>=1152) {
        for (const key of ['form','input','ask','side','wait']) assert.deepEqual(cl[key],it[key],key);
      } else {
        assert.ok(it.ask.bottom<cl.ask.bottom);
        if (it.width===1024) assert.deepEqual(cl.form,it.form);
      }
    }
    reports.push(...pair);
  }
  fs.writeFileSync(path.join(shots,'measurements.json'), JSON.stringify(reports,null,2)+'\n');
})().catch(e=>{console.error(e); process.exitCode=1;});
