// 로컬 Chrome + Playwright. 실제 인증/통신 스크립트, 서비스 워커와 시스템 클립보드는 쓰지 않는다.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const root = path.resolve(__dirname,'..');
const before = process.argv.includes('--before');
const phase = before ? 'before' : 'after';
const output = path.resolve(process.env.COACH_SHOTS || path.resolve(root,'../2_AI영업비서/shots'));
const origin = 'http://127.0.0.1';
const pageURL = origin + '/members/coach/';
const cache = new Map();
const mime = {html:'text/html; charset=utf-8',js:'application/javascript',css:'text/css',svg:'image/svg+xml',
  woff2:'font/woff2',webmanifest:'application/manifest+json',png:'image/png'};

function local(route) {
  const req=route.request(),url=new URL(req.url());
  assert.ok(req.method()==='GET' && url.origin===origin && !url.pathname.includes('..'));
  const file=url.pathname.slice(1).replace(/\/$/,'/index.html');
  if(file==='assets/signup-policy.js' && req.frame().url().endsWith('?mode=out'))
    return route.fulfill({contentType:mime.js,body:fs.readFileSync(path.join(root,file))});
  if (/^assets\/(auth-config|pa-client|tool-session|signup-policy|pwa)\.js$/.test(file))
    return route.fulfill({contentType:mime.js,body:''});
  assert.match(file,/^(members\/coach\/index\.html|assets\/((coach|site-nav)\.js|[\w./-]+\.(css|svg|woff2|png))|manifest.webmanifest)$/);
  if(!cache.has(file)) cache.set(file,before && /^(members\/coach|assets\/coach)/.test(file)
    ? execFileSync('git',['show','c05e916:'+file],{cwd:root}) : fs.readFileSync(path.join(root,file)));
  return route.fulfill({contentType:mime[file.split('.').pop()],body:cache.get(file)});
}

function simulate() {
  const mode=new URLSearchParams(location.search).get('mode');
  const session=mode==='out'?null:{user:{id:'demo'},access_token:'demo'};
  const profile={status:mode==='pending'?'pending':'active',profile_done:true,is_admin:mode==='admin'};
  const t=window.trial={calls:[],clicks:[],generation:1};
  // 예시 버튼은 같은 순서로 비교한다.
  let seed=22;
  Math.random=()=>((seed=seed*16807%2147483647)/2147483647);
  document.addEventListener('click',e=>{
    const target=e.target.closest('button,summary,a');
    if(target && e.isTrusted) t.clicks.push(target.id||target.textContent.trim());
  },true);
  window.PA_AUTH={url:location.origin,anonKey:true};
  localStorage.clear(); if(session) localStorage.setItem('sb-127-auth-token',JSON.stringify(session));
  window.PA_SIGNUP={resolveProfile:async()=>profile,complete:()=>true,guide:()=>document.createElement('div')};
  window.PA_SB={auth:{onAuthStateChange(){},getSession:async()=>({data:{session}})},rpc:async name=>{
    if(name==='my_profile')return {data:[profile]};
    if(name==='my_menu')return {data:[]};
    throw Error(name);
  }};
  window.paClient=async()=>window.PA_SB;
  Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{t.copied=text;}}});
  const first='보험료가 부담되시는군요. 매달 어느 정도가 편하실까요? 그 범위에서 꼭 필요한 보장부터 함께 살펴볼게요.';
  t.coach={
    scripts:[{len:'짧게',label:'예산 먼저 확인하기',text:first},
      {len:'자세히',label:'우선순위 정하기',text:'처음 계획하신 금액보다 높아 고민되실 것 같아요. 가장 걱정되는 부분을 하나만 짚어주시면, 기존 보장과 겹치는 부분부터 같이 확인해 볼까요?'}],
    recommended:first,summary:'보험료가 비싸다고 느끼는 고객에게 보낼 첫 답변입니다.',
    analysis:'가격 부담을 먼저 인정하면 고객이 편하게 대화를 이어갈 수 있습니다. 예상한 예산과 실제 제안 금액의 차이를 확인해 보세요.',
    coaching:'먼저 월 예산을 묻고, 고객이 중요하게 생각하는 보장을 확인합니다. 한 번에 한 가지씩 질문해 보세요.',
    expected_response:'한 달에 10만 원 정도 생각했어요.',follow_up:'말씀하신 예산 안에서 어떤 보장을 먼저 챙기고 싶으세요?',
    compliance:'보장 내용과 조건은 상품별로 확인해 주세요.'};
  t.customer={stage:'첫 상담',customer:'설명은 잘 들었는데, 생각보다 보험료가 비싸네요. 조금 더 고민해 볼게요.'};
  t.role={stage:'예산 확인',customer:'한 달에 10만 원 정도면 좋겠어요. 어떤 부분부터 줄일 수 있을까요?',
    feedback:{score:85,strengths:'고객의 부담에 공감하고 편하게 답할 수 있는 질문으로 대화를 이어갔어요.',
      weaknesses:'보장 중 꼭 필요한 부분도 함께 확인해 보세요.',breakdown:{공감:45,질문:40},
      model_script:[first,'지금 갖고 계신 보장과 겹치는 부분부터 같이 확인해 볼까요?'],compliance:'조건과 보장 범위가 달라질 수 있음을 설명해 주세요.'}};
  t.diag={score:80,grade:'우수',summary:'상담 후 약속을 구체적으로 잡아 보세요.',
    scores:[{name:'상담',score:42,max:50,reason:'고객이 원하는 것을 확인했습니다.'},{name:'후속 관리',score:38,max:50,reason:'다음 약속을 남기는 습관이 필요합니다.'}],
    strengths:['꾸준한 고객 연락'],gaps:['상담 후 일정 확인'],actions:['오늘 상담한 고객과 다음 약속을 정하세요.'],
    motivation:'작은 목표부터 시작해 보세요.',one_line:'다음 일정을 약속하세요.'};
  window.paToolSession=(_,clear)=>{
    t.logout=()=>{t.generation++;clear();};
    return {initialize:async()=>session,current:()=>t.generation,check(gen){if(gen!==t.generation)throw Object.assign(Error(),{code:'stale_session'});},
      request:async(_,action,payload)=>{
        t.calls.push(structuredClone({action,payload}));
        if(action==='whoami')return {user:{admin:profile.is_admin},ai:{ready:mode!=='offline'},limits:{perHour:30}};
        if(action==='adminData')return {model:'claude-sonnet-5-5',daily:[{date:'12/18',count:12}],cost:1,monthCost:1,budget:10};
        if(action==='adminSave')return {};
        if(action!=='callClaude')throw Error(action);
        if(t.hold)await new Promise(resolve=>{t.release=resolve;});
        if(t.failure){t.failure=false;throw Error('모의 연결 오류');}
        const {req}=payload;
        return {data:structuredClone(req.mode==='diagnostic'?t.diag:req.mode==='coach'?t.coach:req.messages.at(-1).content==='상담시작'?t.customer:t.role)};
      }};
  };
}

async function measure(page) {
  return page.evaluate(async()=>{
    await document.fonts.ready;
    const box=selector=>{
      const el=document.querySelector(selector); if(!el||!el.getClientRects().length)return null;
      const rect=el.getBoundingClientRect();
      return Object.fromEntries(['x','y','width','height','bottom'].map(k=>[k,Math.round(rect[k])]));
    };
    const visible=selector=>{
      const el=document.querySelector(selector),b=box(selector);
      return !!b && b.y>=0 && b.bottom<=innerHeight && el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));
    };
    return {overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,scrollY:Math.round(scrollY),
      logo:box('.g-logo'),main:box('#main'),title:box('h1'),body:box('#app'),tabs:box('#mCoach'),examples:box('#chips'),
      left:box('#left'),recent:box('#recent button'),again:box('#practiceAgain'),chat:box('#kchat'),
      history:box('#history'),side:box('#coach-side'),note:box('#data-note'),input:box('#input'),send:box('#send'),start:box('#startBtn'),panel:box('#right'),
      script:box('.kb.me span'),copy:box('.kb.me .kc'),recommended:box('.copyrec'),model:box('.suse'),analysis:box('.ptext'),
      columns:document.querySelector('.coach-main')?getComputedStyle(document.querySelector('.coach-main')).gridTemplateColumns.split(' ').length:0,
      againVisible:visible('#practiceAgain'),stageVisible:visible('#startBtn'),firstCopyVisible:visible('.kb.me .kc'),sendVisible:visible('#send'),chatScroll:Math.round(document.querySelector('#kchat').scrollTop),
      chipsOverflow:document.querySelector('#chips').scrollWidth-document.querySelector('#chips').clientWidth,
      buttonsSmall:[...document.querySelectorAll('button,a,textarea,select,input')].filter(el=>{
        const b=el.getBoundingClientRect();return b.width && b.height && (b.width<44||b.height<44)&&!el.classList.contains('g-skip');
      }).map(el=>el.id||el.textContent.trim()),clicks:window.trial.clicks.slice()};
  });
}

async function run(width,height) {
  const browser=await chromium.launch({channel:'chrome',headless:true,executablePath:process.env.CHROME_LOCAL,
    env:{PATH:process.env.PATH,HOME:process.env.TMPDIR,TMPDIR:process.env.TMPDIR,LANG:'ko_KR.UTF-8'},
    args:['--disable-background-networking','--disable-component-update','--disable-sync','--disable-extensions',
      '--disable-gpu','--disable-crash-reporter','--disable-crashpad','--no-zygote','--single-process','--no-pings',
      '--use-mock-keychain','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND']});
  try {
    const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:width<600,hasTouch:width<600,
      locale:'ko-KR',timezoneId:'Asia/Seoul',serviceWorkers:'block',reducedMotion:'reduce'});
    const errors=[];
    await context.route('**/*',async route=>{try{await local(route);}catch(e){errors.push(e.message);await route.abort();}});
    await context.addInitScript(simulate);
    const page=await context.newPage(), loc=selector=>page.locator(selector).first();
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(4000);
    const result={width,height};
    async function shot(name) {
      await page.evaluate(async()=>{
        await document.fonts.ready;
        await Promise.all([...document.images].map(i=>i.decode()));
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      });
      await page.mouse.move(0,0);
      await page.screenshot({path:path.join(output,phase+'-'+name+'-'+width+'.png'),animations:'disabled'});
      result[name]=await measure(page);
      if(!before) {
        checkLayout(result[name],width,name);
        result[name].minContrast=await page.evaluate(textContrast);
        assert.ok(result[name].minContrast.ratio>=4.5,JSON.stringify([width,name,result[name].minContrast]));
      }
    }
    const top=()=>page.evaluate(()=>scrollTo(0,0));
    const go=async (mode='')=>{
      await page.goto(pageURL+(mode?'?mode='+mode:''));
      await loc(mode==='out'||mode==='pending'?'#coach-gate a':'.chip').waitFor({state:'attached'});
      await top();
    };
    try {
      await go();
      await shot('home');
      await loc('#input').fill('보험료가 비싸다고 거절하는 고객에게 어떻게 답하면 좋을까요?');
      await loc('#send').click();
      await loc('.copyrec').waitFor();
      await shot('answer');
      if(!before){
        assert.equal(result.answer.firstCopyVisible,true);
        assert.equal(result.answer.sendVisible,true);
        assert.ok(result.answer.script.width<result.answer.analysis.width); // 카톡형 말풍선(12-21): 추천 답변은 말풍선 폭
        if(width===1440)assert.ok(result.answer.script.width<=640);
      }
      await loc('.kb.me .kc').click();
      assert.equal(await page.evaluate(()=>trial.copied===trial.coach.scripts[0].text),true);
      result.copyClicks=await page.evaluate(()=>trial.clicks.slice());
      await loc('#right').evaluate(el=>el.scrollIntoView({block:'start'}));
      await shot('analysis');
      await loc('.copyrec').click();
      assert.equal(await page.evaluate(()=>trial.copied===trial.coach.recommended),true);
      await loc('.copyfollow').click();
      assert.equal(await page.evaluate(()=>trial.copied===trial.coach.follow_up),true);
      await go();
      await loc('#mRole').click();
      await shot('role');
      await loc('#startBtn').click();
      await loc('.kb.you').waitFor();
      await shot('customer');
      await loc('#input').fill('보험료가 부담되시는군요. 매달 어느 정도가 편하실까요?');
      await loc('#send').click();
      await loc('.suse').waitFor();
      await shot('feedback');
      if(!before)assert.ok(result.feedback.againVisible);
      await loc('.scopy').click();
      assert.equal(await page.evaluate(()=>trial.copied===trial.role.feedback.model_script[0]),true);
      await loc('.copyall').click();
      assert.equal(await page.evaluate(()=>trial.copied===trial.role.feedback.model_script.join('\n\n')),true);
      await loc('.suse').click();
      assert.equal(await loc('#input').inputValue(),await page.evaluate(()=>trial.role.feedback.model_script[0]));
      await shot('reuse');
      if(!before){
        assert.ok(await loc('#reuseNote').isVisible());
        assert.ok(await loc('#toast.on').isHidden());
      }
      const count=await page.evaluate(()=>trial.clicks.length);
      if(before)await loc('#newChat').click();
      await loc(before?'#startBtn':'#practiceAgain').click();
      await page.waitForFunction(()=>document.querySelectorAll('.kb.you').length===1);
      result.freshClicks=await page.evaluate(n=>trial.clicks.slice(n),count);
      assert.equal(result.freshClicks.length,before?2:1);
      assert.equal(await loc('#input').inputValue(),'');
      assert.equal(await page.locator('#kchat .me,#rwrap .score').count(),0);
      const roles=await page.evaluate(()=>trial.calls.filter(c=>c.action==='callClaude').map(c=>c.payload.req));
      assert.equal(roles.length,3);
      assert.equal(roles[1].mode,'roleplay');
      assert.equal(roles[1].sessionId,roles[0].sessionId);
      assert.notEqual(roles[2].sessionId,roles[1].sessionId);
      assert.deepEqual(roles[2].messages,[{role:'user',content:'상담시작'}]);
      await shot('again');
      await go();
      await loc('#mDiag').click();
      await shot('diag');
      await loc('#diagSubmit').click();
      assert.equal(await page.evaluate(()=>document.activeElement.id),'diagAnswer1');
      assert.equal(await page.evaluate(()=>trial.calls.length),1);
      for(let i=1;i<=6;i++)await loc('#diagAnswer'+i).fill('한 달 동안 고객 30명에게 연락하고 주 3회 상담했습니다.');
      await loc('#diagSubmit').click();
      await loc('.score').waitFor();
      await shot('result');
      assert.equal(await loc('#diagCount').innerText(),'6 / 6');
      assert.equal(await loc('.suse').isVisible(),false);
      const diag=await page.evaluate(()=>trial.calls.at(-1).payload.req);
      assert.equal(diag.mode,'diagnostic');
      assert.equal(diag.messages[0].content.split('\n\n').length,6);
      await loc('.scopy').click();
      assert.equal(await page.evaluate(()=>trial.copied===trial.diag.actions[0]),true);
      await go('admin');
      await loc('#adminBtn').click();
      await loc('#cfgSave').waitFor();
      await shot('admin');
      await loc('#cfgBudget').fill('25');
      await loc('#cfgSave').click();
      assert.deepEqual(await page.evaluate(()=>trial.calls.at(-1)),{action:'adminSave',payload:{model:'claude-sonnet-5-5',budget:25}});
      await loc('#adC2').click();
      assert.equal(await page.evaluate(()=>document.activeElement.id),'adminBtn');
      await go('out');
      await loc('.pa-signup-guide').waitFor();
      await shot('gate');
      assert.ok(await loc('#app').isHidden());
      await go('offline');
      assert.ok(await loc('#coach-status').isVisible());
      await shot('offline');
      await go();
      const input=loc('#input'), file=loc('#fileInput');
      await input.fill('고객과 첫 상담을 준비하고 있습니다.');
      await loc('.chip').click();
      assert.equal(await input.inputValue(),'고객과 첫 상담을 준비하고 있습니다.\n'+await loc('.chip').textContent());
      assert.equal(await page.evaluate(()=>document.activeElement.id),'input');
      await file.setInputFiles({name:'상담 예시.txt',mimeType:'text/plain',buffer:Buffer.from('첨부 예시')});
      await loc('.achip').waitFor();
      await top();
      await shot('example');
      await loc('.achip .x').click();
      await page.evaluate(()=>{trial.failure=true;});
      await loc('#send').click();
      await loc('.retrybtn').waitFor();
      await shot('retry');
      await loc('.retrybtn').click();
      await loc('.copyrec').waitFor();
      const retries=await page.evaluate(()=>trial.calls.slice(1));
      assert.equal(retries.length,2);
      assert.deepEqual(retries[0],retries[1]);
      await input.fill('이어서 예산을 물어볼 때는 어떻게 말할까요?');
      await page.evaluate(()=>{trial.coach.scripts=['매달 어느 정도면 편하실까요?'];trial.coach.analysis='바로 답하기 쉬운 질문을 건넵니다.';});
      await loc('#send').click();
      await page.waitForFunction(()=>document.querySelectorAll('#kchat .me').length===3);
      await shot('recent');
      if(!before && width===390){
        await loc('#history').evaluate(el=>el.scrollIntoView({block:'start'}));
        await shot('history');
      }
      await go();
      await page.evaluate(()=>{
        trial.coach.scripts=[{label:'상담 예시',text:'연락 주셔서 감사합니다. 먼저 고객님께서 가장 중요하다고 생각하는 부분을 여쭤봐도 될까요? '.repeat(12)}];
        trial.coach.analysis='고객의 말을 먼저 듣고 한 가지씩 질문합니다. '.repeat(14);
      });
      await input.fill('상담을 시작하려고 합니다.');
      await input.press('Enter');
      await loc('.copyrec').waitFor();
      await shot('long');
      await loc('.ptext').evaluate(el=>el.scrollIntoView({block:'center'}));
      await shot('reading');
      if(!before)await checkActions({page,loc,go,width});
      assert.deepEqual(errors,[]);
    }catch(err){console.error(errors);throw err;}
    console.log(phase,width,'초기 전송',result.home.send.y,'첫 답변 복사',result.answer.copy.y,'새 연습',result.freshClicks);
    return result;
  } finally {await browser.close();}
}

(async()=>{
  fs.mkdirSync(output,{recursive:true});
  const results=[];
  for(const [width,height] of [[1440,900],[1024,768],[390,844]])results.push(await run(width,height));
  fs.writeFileSync(path.join(output,phase+'-metrics.json'),JSON.stringify(results,null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1;});

function checkLayout(m,width,name){
  const tag=width+'px '+name;
  assert.equal(m.overflow,0,tag);
  assert.equal(m.chipsOverflow,0,tag+' 예시');
  assert.equal(m.logo.x,m.main.x,tag);
  assert.equal(m.logo.x,m.title.x,tag);
  assert.equal(m.main.width,Math.min(1168,width-32),tag);
  assert.deepEqual(m.buttonsSmall,[],tag+' 터치 목표');
  if(!m.body)return;
  assert.equal(m.columns,width<860?1:2,tag);
  assert.equal(m.left.x,m.logo.x,tag);
  if(m.analysis)assert.ok(m.analysis.width<=640,tag);
  if(width===1440 && m.analysis)assert.equal(m.analysis.width,640,tag);
  if(m.script)assert.ok(m.script.width<=640,tag);
  if(m.side){
    if(width<860)assert.ok(m.side.y>=m.left.bottom,tag);
    else assert.ok(m.side.x>=m.left.x+m.left.width,tag);
  }
  if(width<860 && m.panel)assert.ok(m.panel.y>=m.left.bottom,tag);
  if(['home','customer','role','reuse','long','again'].includes(name))assert.equal(m.sendVisible,true,tag+' 전송');
  if(name==='long')assert.ok(m.firstCopyVisible,tag+' 긴 답 복사');
}


// 불투명 배경 위의 보이는 글자와 입력 예시를 브라우저가 적용한 색으로 검사한다.
function textContrast(){
  function luminance(color){
    const values=color.match(/[\d.]+/g).slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
    return values[0]*.2126+values[1]*.7152+values[2]*.0722;
  }
  let min={ratio:21};
  for(const el of document.querySelectorAll('body *')){
    if(!el.getClientRects().length || el.matches('svg *,svg,.sr,.sr-only,:disabled') ||
      el.closest('[hidden]') || getComputedStyle(el).opacity==='0')continue;
    const placeholder=el.matches('textarea:placeholder-shown');
    if(!placeholder&&![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
    let bg='rgba(0, 0, 0, 0)';
    for(let p=el;p&&bg==='rgba(0, 0, 0, 0)';p=p.parentElement)bg=getComputedStyle(p).backgroundColor;
    const fg=getComputedStyle(el,placeholder?'::placeholder':null).color;
    const [a,b]=[luminance(fg),luminance(bg)].sort((x,y)=>x-y);
    const ratio=(b+.05)/(a+.05);
    if(ratio<min.ratio)min={ratio,fg,bg,element:el.id||el.className||el.tagName};
  }
  return min;
}

async function checkActions({page,loc,go,width}){
  const query=loc('#input');
  const calls=()=>page.evaluate(()=>trial.calls.filter(c=>c.action==='callClaude').map(c=>c.payload.req));
  const textFile={name:'연습.txt',mimeType:'text/plain',buffer:Buffer.from('상황 설명')};
  await go('pending');
  assert.match(await loc('#coach-gate').innerText(),/승인 대기/);
  assert.equal((await calls()).length,0);
  await go();
  assert.equal(await loc('.g-nav').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 255, 255)');
  assert.equal(await loc('#adminBtn').isHidden(),true);
  assert.equal(await loc('#coach-legacy').isVisible(),true);
  assert.equal(await page.locator('.chip').count(),8);
  if(width>760){
    await loc('#modeBtn').click();
    assert.equal((await measure(page)).columns,1);
    await loc('#modeBtn').click();
    assert.equal((await measure(page)).columns,2);
  }else{
    assert.ok(await loc('#modeBtn').isHidden());
    await loc('#pa-nav-toggle').click();
    assert.ok(await loc('#pa-nav-menu [data-nav-key=intranet]').isVisible());
    assert.equal((await measure(page)).overflow,0);
    await page.keyboard.press('Escape');
  }
  await loc('#send').click();
  await query.fill('작성 중');
  await query.press('Shift+Enter');
  await query.dispatchEvent('keydown',{key:'Enter',isComposing:true});
  assert.equal(await query.inputValue(),'작성 중\n');
  assert.equal((await calls()).length,0);
  await loc('#fileInput').setInputFiles(textFile);
  await loc('.achip').waitFor();
  await loc('#mRole').click();
  assert.ok(await loc('#fileBtn').isHidden());
  await query.fill('연습 답변');
  await loc('#mCoach').click();
  assert.equal(await query.inputValue(),'작성 중\n');
  assert.equal(await loc('.achip .nm').innerText(),textFile.name);
  await query.fill('');
  await page.evaluate(()=>{trial.hold=true;});
  await loc('#send').click();
  assert.equal(await loc('#send').isDisabled(),true);
  assert.equal(await loc('.chip').isDisabled(),true);
  await loc('#mRole').click();
  assert.equal(await query.inputValue(),'연습 답변');
  await page.evaluate(()=>{trial.hold=false;trial.release();});
  await loc('#mCoach').click();
  await loc('#recent button').waitFor();
  const [first]=await calls();
  assert.deepEqual(Object.keys(first).sort(),['files','messages','mode','sessionId']);
  assert.equal(first.mode,'coach');
  assert.deepEqual(first.files,[{kind:'text',mime:'text/plain',name:textFile.name,data:'상황 설명'}]);
  assert.deepEqual(first.messages,[{role:'user',content:'첨부한 상담 내용을 분석해 주세요.'}]);

  // 실제 답변이 온 최근 다섯 건만 다시 보고, 선택해도 전송 내역은 그대로 둔다.
  for(let n=1;n<=5;n++){
    await page.evaluate(n=>{trial.coach.analysis='분석 '+n;trial.coach.scripts=['화법 '+n];},n);
    await query.fill('질문 '+n);
    await query.press('Enter');
    await page.waitForFunction(n=>document.querySelector('.ptext')?.textContent==='분석 '+n,n);
  }
  const history=page.locator('#recent button');
  assert.equal(await history.count(),5);
  await history.last().click();
  assert.equal(await loc('.ptext').textContent(),'분석 1');
  assert.equal(await loc('.req.current').textContent(),'요청 · 질문 1');
  const records=await calls();
  assert.equal(records.length,6);
  assert.equal(records[5].sessionId,first.sessionId);
  assert.equal(records[5].messages.length,11);
  await loc('#mRole').click();
  await loc('#mCoach').click();
  assert.equal(await loc('#recent button[aria-current=true]').textContent(),'요청 · 질문 1');
  await loc('#newChat').click();
  assert.equal(await history.count(),0);
  assert.equal(await loc('#right').isHidden(),true);
  assert.ok(await page.evaluate(()=>!Object.values(localStorage).join('').includes('질문 1')&&!sessionStorage.length));

  await page.evaluate(()=>{trial.coach.scripts=['<b>본문</b>'+'a'.repeat(350)];trial.coach.analysis='가'.repeat(400);});
  await query.fill('문의'.repeat(90));
  await query.press('Enter');
  await loc('#recent button').waitFor();
  assert.equal((await measure(page)).overflow,0);
  assert.equal(await page.locator('.kb.me b').count(),0);
  assert.notEqual((await calls()).at(-1).sessionId,first.sessionId);
  await page.evaluate(()=>{trial.hold=true;});
  await query.fill('대기 중 입력');
  await query.press('Enter');
  await loc('.typing').waitFor();
  await page.evaluate(()=>{trial.logout();trial.release();});
  await loc('#coach-gate').waitFor();
  assert.equal(await loc('#app').isHidden(),true);
  assert.equal(await loc('#coach-legacy').getAttribute('href'),null);
  assert.equal(await page.locator('#recent button,.req,.kb.me,#rwrap *').count(),0);
  assert.equal(await query.inputValue(),'');
  if(width===390){
    await go();
    for(const size of [320,360,412,760,761,859,860,1101,1920]){
      await page.setViewportSize({width:size,height:800});
      await page.waitForFunction(mobile=>document.querySelector('#app').classList.contains('mob')===mobile,size<860);
      for(const id of ['#mCoach','#mRole','#mDiag']){
        await loc(id).click();
        const check=await measure(page);
        assert.equal(check.overflow,0,size+id);
        assert.equal(check.columns,size<860?1:2,size+id);
        assert.equal(check.logo.x,check.left.x,size+id);
        assert.deepEqual(check.buttonsSmall,[],size+id);
      }
    }
  }
}
