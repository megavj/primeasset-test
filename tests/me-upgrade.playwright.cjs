// 로컬 Playwright + Chrome. 문서와 정적 자산만 메모리에서 제공하고 인증·글·질문·클립보드는 가상 값으로 대체한다.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {chromium} = require('playwright');
const root = path.resolve(__dirname, '..');
const output = path.resolve(process.env.ME_SHOTS || path.resolve(root, '../3_내정보/shots'));
const before = process.argv.includes('--before');
const phase = before ? 'before' : 'after';
const origin = 'http://127.0.0.1', url = origin + '/members/me/';
const cache = new Map();
const mime = {html:'text/html; charset=utf-8',js:'application/javascript',css:'text/css',woff2:'font/woff2',
  svg:'image/svg+xml',png:'image/png',webmanifest:'application/manifest+json'};
function local(route) {
  const req = route.request(), u = new URL(req.url());
  assert.ok(req.method() === 'GET' && u.origin === origin && !u.pathname.includes('..'));
  const file = u.pathname.slice(1).replace(/\/$/, '/index.html');
  if (file === 'members/index.html') return route.fulfill({contentType:mime.html,body:'<!doctype html><title>모의 로그인</title>'});
  if (/^assets\/(auth-config|ask-config|ask-client|members-pwa|vendor\/supabase-[\d.]+)\.js$/.test(file))
    return route.fulfill({contentType:mime.js,body:''});
  assert.match(file,/^(members\/me\/index\.html|assets\/((ask-(account|profile|format)|signup-policy|articles-(core|locker)|site-nav)\.js|[\w./-]+\.(css|svg|woff2|png))|manifest.webmanifest)$/);
  if (!cache.has(file)) cache.set(file, before && /^(members\/me\/|assets\/(me-refresh|ask-profile|articles-locker))/.test(file)
    ? execFileSync('git',['show','6d97c62:'+file],{cwd:root}) : fs.readFileSync(path.join(root,file)));
  return route.fulfill({contentType:mime[file.split('.').pop()],body:cache.get(file)});
}

function simulate() {
  const mode = new URLSearchParams(location.search).get('mode');
  const time = i => new Date(Date.UTC(2026,11,20-i,1,28)).toISOString();
  const session = mode === 'out' ? null : {user:{id:'demo'},access_token:'demo'};
  const profile = {status:['pending','suspended','incomplete'].includes(mode) ? mode : 'active',
    name:'김예시',email:'demo@example.test',phone:'01000000000',branch:'188본부',grade:'설계사',
    profile_done:mode !== 'incomplete',is_admin:mode === 'admin',consent_at:time(90)};
  const q = [
    ['실손보험을 청구할 때 어떤 서류를 준비해야 하나요?', '실손보험','done'],
    ['운전자보험과 자동차보험의 차이를 설명해 주세요.', '운전자보험','completed'],
    ['보험료 납입이 끝나면 보장 기간도 끝나나요?', '계약 관리','processing'],
    ['어린이보험 상담 전에 확인할 사항을 정리해 주세요.', '어린이보험','failed'],
    ['치아보험 감액 기간은 어떻게 확인할 수 있나요?', '치아보험','done'],
    ['갱신 전 안내는 언제 받을 수 있나요?', '계약 관리','done'],
    ['종신보험과 정기보험은 어떻게 다른가요?', '사망보험','done'],
    ['건강검진을 앞두고 확인할 내용을 알려 주세요.', '건강보험','done'],
    ['여행자보험에 가입할 때 필요한 정보는 무엇인가요?', '여행자보험','done'],
    ['암보험 보장 개시일은 어디에서 찾나요?', '암보험','done']
  ];
  const recent = mode === 'empty' ? [] : q.map(([question,category,status],i) =>
    ({id:'q'+i,question,category,status,noEvidence:i===4,createdAt:time(i)}));
  const articles = [
    ['실손보험 청구 전, 병원에서 챙길 서류는 무엇일까요?', '실손보험','체크리스트'],
    ['자동차보험과 운전자보험, 차이점 알아보기', '운전자보험','비교 안내'],
    ['건강검진을 앞두고 확인할 세 가지', '건강보험','문답'],
    ['여행 전 꼭 확인할 여행자보험 보장 기간', '여행자보험','체크리스트'],
    ['갱신형과 비갱신형, 어떻게 비교할까요?', '건강보험','비교 안내'],
    ['치아보험 상담 전 살펴볼 내용', '치아보험','문답']
  ];
  const thumb = i => 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 96"><rect width="144" height="96" fill="'+
    ['#e0eef6','#f3e9da','#e4f2ea'][i%3]+'"/><rect x="42" y="12" width="60" height="72" rx="6" fill="white"/><path d="M54 36l5 5 9-11m-14 27 5 5 9-11M76 36h14M76 57h14" stroke="#325974" stroke-linecap="round" stroke-width="4" fill="none"/></svg>');
  const rows = Array.from({length:mode==='empty'||mode==='denied'?0:mode==='few'?3:14},(_,i)=>{
    const [title,insurance,format] = articles[i%6];
    return {id:'a'+i,title:title+(i<6?'':' ('+(Math.floor(i/6)+1)+'편)'),chars:1380+i*13,
      tags:{insurance,format,hashtags:['#보험상담','#가입준비','#'+insurance]},claimed_at:time(i),created_at:time(i+1),
      thumb:i%4===2?null:thumb(i)};
  });
  if(mode==='long'){
    profile.email='demo'.repeat(30)+'@example.test'; profile.name='테스트'.repeat(20);
    recent[0].question='질문'.repeat(120); recent[0].category='분류'.repeat(30);
    rows[0].title='제목'.repeat(100);
    rows[0].tags.hashtags.push('#'+'검색'.repeat(25),'#확인사항','#안내문');
    rows[0].tags.series={name:'시리즈'.repeat(40),number:1,total:2};
  }
  const uploaded = rows.slice(11).map(x=>({article_id:x.id,uploaded_at:time(2),upload_url:null}));
  const listeners = new Set();
  const t = window.trial = {calls:[],clicks:[],fail:mode==='error',expire(){for (const fn of listeners) fn('SIGNED_OUT',null);}};
  document.addEventListener('click',e=>{
    const b=e.target.closest('button,a,summary');
    if(b && e.isTrusted)t.clicks.push(b.id||b.textContent.trim());
  },true);
  window.PA_AUTH={url:location.origin,anonKey:true};
  window.supabase={};
  localStorage.clear();
  if(session)localStorage.setItem('sb-127-auth-token',JSON.stringify(session));
  const data = (...data)=>({data});
  const reply = async (name,args)=>{
    t.calls.push([name,args]);
    if(t.hold===name)await new Promise(resolve=>{t.release=resolve;});
    if(t.fail===name || t.fail===true && name!=='my_profile')return {error:{message:'offline'}};
    switch(name) {
      case 'my_profile':return data(profile);
      case 'complete_profile':return data({ok:true});
      case 'art_my_locker':return data(...rows);
      case 'art_my_uploads':return mode==='legacy'?{error:{}}:data(...uploaded);
      case 'art_my_quota':return data({allowed:mode!=='denied'&&mode!=='readonly',daily_limit:3,
        remaining:mode==='full'?0:2,used:mode==='full'?3:1});
      case 'art_get':return data({...rows.find(x=>x.id===args.p_id),body_html:'<p>가상 보관 글 본문</p>'});
      case 'art_set_uploaded':return data({ok:true,uploaded_at:time(0),upload_url:args.p_url});
      case 'art_unclaim':rows.splice(rows.findIndex(x=>x.id===args.p_id),1);return data({ok:true});
      default:throw Error(name);
    }
  };
  window.PA_SB={
    auth:{getSession:async()=>({data:{session}}),onAuthStateChange(fn){
      listeners.add(fn);return {data:{subscription:{unsubscribe(){listeners.delete(fn);}}}};
    },signOut:async()=>{t.signedOut=true;return {error:!t.logoutOK};}},
    from(table){
      if(table!=='branches')throw Error(table);
      return {select(){return this;},eq(){return this;},order:()=>data({no:188},{no:227})};
    },
    rpc(name,args){
      if(['my_profile','complete_profile'].includes(name))return {setHeader(k,v){
        if(k!=='Authorization'||v!=='Bearer demo')throw Error('헤더 불일치');
        return reply(name,args);
      }};
      return reply(name,args);
    }
  };
  const quota={allowed:mode!=='denied',limit:5,remaining:mode==='full'?0:3,exempt:mode==='admin'};
  window.PA_ASK={
    maskResidentId:value=>String(value).replace(/(\d{6})-\d{7}/g,'$1-*******'),
    create:()=>({dispose(){},async request(name,args){
      t.calls.push([name,args]);
      if(t.hold===name)await new Promise(resolve=>{t.release=resolve;});
      if(t.fail===true||t.fail===name)throw Error('offline');
      if(name==='askMyStats')return {quota:mode==='fallback'?null:quota,stats:{recent,total:recent.length,month:recent.length,
        responseSampleCount:8,avgResponseMs:5400,resultCounts:{processing:1,answered:7,noEvidence:1,failed:1},
        byCategory:[{category:'계약 관리',count:2},{category:'실손보험',count:1}]}};
      if(name==='askQuota')return {quota};
      if(name==='askStatus'){
        if(args.id==='q2'&&!t.finished)return {status:'processing'};
        if(args.id==='q2')return {status:'done',result:{answer:'<p>예시 계약서에서 <strong>보험료 납입 기간</strong>과 <strong>보험 기간</strong>을 각각 확인해 보세요. 두 항목에 적힌 종료일을 비교하면 됩니다.</p>',sources:[{title:'계약서 예시',page:1}]}};
        if(args.id==='q3')return {status:'error'};
        return {status:'done',result:{answer:'<p><strong>진료비 영수증과 세부내역서</strong>를 구분해 확인하세요. 병원에 방문하기 전, 가입한 상품의 안내문에서 필요한 서류를 먼저 확인해 두면 좋습니다.</p><p>통원과 입원에 따라 서류가 다를 수 있습니다. 보험사 안내문에서 해당 항목을 찾고, 필요한 서류의 발급 방법을 병원에 문의하세요.</p>',
          sources:[{title:'보험금 청구 안내 예시',page:3,url:location.origin+'/sample'},{title:'서류 목록 예시'}]}};
      }
      throw Error(name);
    }})
  };
  document.execCommand=()=>false;
  Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>{t.copied=v;},write:async ([item])=>{
    t.copied=await (await item.getType('text/plain')).text();t.rich=item.types.includes('text/html');
  }}});
}

async function measure(page) {
  return page.evaluate(()=>{
    const box = s=>{
      const el = document.querySelector(s); if(!el||!el.getClientRects().length)return null;
      const r = el.getBoundingClientRect();
      return Object.fromEntries(['x','y','width','height','bottom'].map(k=>[k,Math.round(r[k])]));
    };
    const fields={logo:'.g-logo',title:'h1',main:'#main',tabs:'.me-tabs',pane:'[role=tabpanel]:not([hidden])',
      edit:'.me-group--profile .me-group-head button',save:'#ask-profile-form [type=submit]',logout:'.me-group--account button',
      ask:'.me-history a.g-btn--pri',firstQuestion:'.ask-profile-question',answer:'.pa-answer-rich',show:'.ask-account-questions .me-toggle',
      find:'.me-history-bar input',details:'.me-stats-toggle, .ask-profile-details summary',pick:'.art-locker-pick',search:'.art-locker-search',item:'.art-locker h3 a',
      copy:'.art-actions button',upload:'.art-upload',address:'.art-upload-url',back:'.intranet-back a'};
    const edge = box('.pa-site-tabs')?.y ?? innerHeight;
    const visible=s=>[...document.querySelectorAll(s)].filter(el=>{
      const b=el.getBoundingClientRect();
      return b.width && b.y>=0 && b.bottom<=edge && el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));
    }).length;
    const small = [...document.querySelectorAll('button,summary,a,input,select')].filter(el=>!el.matches('.g-skip'))
      .map(el=>el.type==='checkbox'?el.labels[0]:el).filter(el=>{
        const r=el.getBoundingClientRect();return r.width && r.height && (r.width<44||r.height<44);
      }).map(el=>el.id||el.className);
    return {overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,scrollY:Math.round(scrollY),
      visibleEnd:edge,small,visibleCopy:visible('.art-actions button'),visibleShow:visible('.ask-account-questions .me-toggle'),
      ...Object.fromEntries(Object.entries(fields).map(([k,s])=>[k,box(s)]).filter(([,v])=>v)),clicks:trial.clicks.slice()};
  });
}

async function run(width,height) {
  const browser=await chromium.launch({channel:'chrome',headless:true,executablePath:process.env.CHROME_LOCAL,
    env:{PATH:process.env.PATH,HOME:process.env.TMPDIR,TMPDIR:process.env.TMPDIR,LANG:'ko_KR.UTF-8'},
    args:['--disable-background-networking','--disable-component-update','--disable-sync','--disable-extensions',
      '--disable-gpu','--disable-crash-reporter','--disable-crashpad','--no-zygote','--single-process','--no-pings',
      '--use-mock-keychain','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND']});
  try {
    const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:width<600,
      hasTouch:width<600,locale:'ko-KR',timezoneId:'Asia/Seoul',serviceWorkers:'block',reducedMotion:'reduce'});
    const errors=[];
    await context.route('**/*',async route=>{try {await local(route);} catch(e){errors.push(e.message);await route.abort();}});
    await context.addInitScript(simulate);
    const page=await context.newPage(), loc=s=>page.locator(s).first();
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(4500);
    await page.clock.setFixedTime(new Date('2026-12-20T04:00:00Z'));
    const result={width,height};
    async function shot(name) {
      await page.evaluate(async()=>{
        await document.fonts.ready;
        await Promise.all([...document.images].filter(i=>i.getClientRects().length && i.getBoundingClientRect().top<innerHeight).map(i=>i.decode()));
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      });
      await page.screenshot({path:path.join(output,phase+'-'+name+'-'+width+'.png'),animations:'disabled'});
      result[name]=await measure(page);
      if(!before)await layout(page,result[name],width,name);
    }
    let sequence=0;
    const go=async(mode='',hash='')=>{
      await page.goto(url+(mode?'?mode='+mode+'&n='+(++sequence):'')+hash);
      await page.waitForSelector('#ask-profile-app:not([aria-busy])');
    };
    const top=()=>page.evaluate(()=>{scrollTo(0,0);trial.clicks=[];});
    await go();
    await loc('#account-info').waitFor();
    await shot('account');
    await loc('.me-group--profile button:not([hidden])').click();
    await shot('edit');
    await loc('#ask-profile-form button[type=submit]').click();
    await shot('validation');
    await loc('#ask-profile-form button[type=button]').click();
    await top();
    await loc('#me-tab-ask-history').click();
    await loc('.ask-account-questions .me-toggle').waitFor();
    await shot('history');
    await loc('.ask-account-questions .me-toggle').click();
    await loc('.pa-answer-rich').waitFor();
    await shot('answer');
    await loc('.ask-account-questions .me-toggle').click();
    await loc('.me-stats-toggle, .ask-profile-details summary').click();
    if(before)await loc('.ask-profile-details').evaluate(n=>n.scrollIntoView({block:'center'}));
    await shot('stats');
    await loc('.me-stats-toggle, .ask-profile-details summary').click();
    await top();
    const processing=page.locator('.ask-account-questions > li').nth(2);
    await page.evaluate(()=>trial.finished=true);
    await processing.locator('.me-toggle').click();
    await processing.locator('.pa-answer-rich').waitFor();
    await processing.evaluate(n=>n.scrollIntoView({block:'center'}));
    await shot('completed');
    await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));
    await shot('history-end');
    await top();
    await loc('#me-tab-art-locker').click();
    await loc('.art-locker-search').waitFor();
    await shot('locker');
    await loc('.art-locker-search').fill('운전자');
    await shot('search');
    await loc('.art-locker-search').fill('3편');
    await shot('other-tab');
    await loc('.art-locker-search').fill('');
    await top();
    await loc('#art-locker-tab-done').click();
    await shot('uploaded');
    await loc('.art-locker-search').fill('건강검진');
    await shot('other-tab-todo');
    for(const mode of ['empty','error']){
      await go(mode);
      for(const id of ['ask-history','art-locker']){
        await loc('#me-tab-'+id).click();
        await shot(mode+'-'+id);
      }
    }
    for(const mode of ['pending','suspended','out','admin']){
      await go(mode);
      await shot(mode);
      if(mode!=='admin')assert.equal(await page.locator('.me-tabs, #ask-history, #art-locker').count(),0);
      if(mode!=='admin')assert.equal(await page.evaluate(()=>trial.calls.some(([k])=>/^ask|^art_/.test(k))),false);
    }
    if(!before)await interactions({page,go,loc,width,shot,result});
    assert.deepEqual(errors,[]);
    return result;
  } finally {await browser.close();}
}

(async()=>{
  fs.mkdirSync(output,{recursive:true});
  const results=[];
  const sizes=[[1440,900],[1024,768],[390,844]];
  for(const r of await Promise.all(sizes.map(([w,h])=>run(w,h)))){
    results.push(r);
    console.log(phase,r.width,'edit',r.account.edit.y,'save',r.edit.save.y,'copy',r.locker.copy.y,'visible',r.locker.visibleCopy,'answer',r.answer.answer.width);
  }
  fs.writeFileSync(path.join(output,phase+'-metrics.json'),JSON.stringify(results,null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1;});

// 브라우저가 실제로 계산한 폭, 누르는 영역 및 불투명한 배경과 글자의 대비.
async function layout(page,m,width,name) {
  const info=await page.evaluate(()=>{
    const luminance=c=>{
      const [r,g,b]=c.match(/[\d.]+/g).map(n=>Number(n)/255).map(f=>f<=.04045?f/12.92:((f+.055)/1.055)**2.4);
      return .2126*r+.7152*g+.0722*b;
    };
    let min=Infinity,where;
    const overflow=[];
    for(const el of document.querySelectorAll('body *')){
      if(!el.checkVisibility({opacityProperty:true,visibilityProperty:true}) || el.matches('option,.sr,.ask-profile-copy-announcement,[role=tabpanel]>h2'))continue;
      if(el.clientWidth && el.scrollWidth>el.clientWidth+1 && !el.matches('input, select, .ask-account-status'))
        overflow.push([el.id||el.className,el.clientWidth,el.scrollWidth]);
      const placeholder=el.matches('input:placeholder-shown');
      if(!placeholder && !el.matches('input,select') && ![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
      let bg=el;
      while(bg && getComputedStyle(bg).backgroundColor==='rgba(0, 0, 0, 0)')bg=bg.parentElement;
      if(!bg)continue;
      const fg=luminance(getComputedStyle(el,placeholder?'::placeholder':null).color),back=luminance(getComputedStyle(bg).backgroundColor);
      const ratio=(Math.max(fg,back)+.05)/(Math.min(fg,back)+.05);
      if(ratio<min){min=ratio;where=el.id||el.className||el.tagName;}
    }
    const groups=document.querySelector('.me-groups');
    return {minContrast:+min.toFixed(2),weakest:where,overflow,
      columns:groups&&groups.getClientRects().length?getComputedStyle(groups).gridTemplateColumns.split(' ').length:0};
  });
  m.minContrast=info.minContrast;
  m.columns=info.columns;
  const hint=width+' '+name;
  assert.equal(m.main.width,Math.min(width-32,1168),hint);
  for(const x of [m.main,m.title,m.tabs,m.pane].filter(Boolean)) assert.equal(x.x,m.logo.x,hint+' 시작선');
  assert.equal(m.overflow,0,hint+' 문서 넘침');
  assert.deepEqual(info.overflow,[],hint+' 내부 넘침 '+JSON.stringify(info.overflow));
  assert.deepEqual(m.small,[],hint+' 44px '+JSON.stringify(m.small));
  assert.ok(info.minContrast>=4.5,hint+' 대비 '+JSON.stringify(info));
  if(m.columns)assert.equal(m.columns,width<=860?1:2,hint);
  if(m.answer)assert.equal(m.answer.width,width>=1000?640:Math.min(width-92,640),hint+' 답변 폭');
}

async function interactions({page,go,loc,width,shot,result}) {
  const {account,edit,history,locker,uploaded}=result;
  for(const [state,keys] of [[account,['edit','logout']],[edit,['save']],[history,['ask','show','details','find']],
    [locker,['pick','copy','upload','search']],[uploaded,['address']]]){
    for(const k of keys) assert.ok(state[k].bottom<=state.visibleEnd,width+' 첫 화면 '+k);
  }
  assert.ok(locker.visibleCopy>0);
  assert.deepEqual(edit.clicks,['내 정보 수정']);
  assert.deepEqual(history.clicks,['me-tab-ask-history']);
  assert.deepEqual(locker.clicks,['me-tab-art-locker']);
  assert.equal(result['history-end'].tabs.y,width<=720?57:65,'스크롤 시 탭 위치');
  assert.ok(await loc('.me-group--admin').isVisible());
  assert.deepEqual(await page.locator('.me-link').evaluateAll(links=>links.map(a=>a.getAttribute('href'))),
    ['/members/admin/','/members/admin/ask/']);
  const click=s=>loc(s).click(), text=s=>loc(s).innerText();
  const calls=k=>page.evaluate(name=>trial.calls.filter(([action])=>action===name).map(([,args])=>args),k);
  const active=()=>page.evaluate(()=>document.activeElement.id);
  const select=async id=>{
    await click('#me-tab-'+id);
    assert.equal(new URL(page.url()).hash,'#'+id);
    assert.equal(await loc('.me-tabs [aria-selected=true]').getAttribute('aria-controls'),id);
    assert.equal(await loc('#ask-profile-app > [role=tabpanel]:visible').getAttribute('id'),id);
  };

  await go();
  assert.equal(await loc('.g-nav').evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(255, 255, 255)');
  assert.equal(await loc('.me-group--profile button').evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(36, 99, 73)');
  assert.equal(await loc('.me-group--admin').count(),0);
  assert.equal(await page.locator('.me-pair').count(),6);
  assert.equal(await loc('.me-privacy-link').getAttribute('href'),'/privacy/');
  if(width<=1100){
    await click('#pa-nav-toggle');
    await loc('#pa-nav-menu').waitFor();
    await shot('menu');
    await page.keyboard.press('Escape');
    assert.equal(await active(),'pa-nav-toggle');
  }
  const name=loc('#ask-profile-name'),phone=loc('#ask-profile-phone'),branch=loc('#ask-profile-branch');
  const submit='#ask-profile-form [type=submit]';
  await click('.me-group-head button');
  assert.equal(await active(),'ask-profile-name');
  await name.fill('가'); await click(submit);
  assert.equal(await active(),'ask-profile-name');
  assert.equal(await name.getAttribute('aria-invalid'),'true');
  await name.fill('수정예시'); await branch.selectOption(''); await click(submit);
  assert.equal(await active(),'ask-profile-branch');
  await branch.selectOption('227본부'); await phone.fill('123'); await click(submit);
  assert.equal(await active(),'ask-profile-phone');
  await phone.fill('01000000001'); await phone.blur();
  assert.equal(await phone.inputValue(),'010-0000-0001');
  await click(submit);
  assert.equal(await active(),'ask-profile-consent');
  assert.equal((await calls('complete_profile')).length,0);
  await loc('#ask-profile-consent').check();
  await page.evaluate(()=>trial.fail='complete_profile');
  await click(submit);
  assert.match(await text('.me-group--profile .ask-account-status'),/저장하지 못했습니다/);
  assert.equal(await name.inputValue(),'수정예시');
  await page.evaluate(()=>{trial.fail=false;trial.hold='complete_profile';});
  await click(submit);
  await page.waitForFunction(()=>!!trial.release);
  assert.ok(await loc(submit).isDisabled());
  await page.evaluate(()=>{trial.hold=null;trial.release();});
  await loc('.ask-account-profile').waitFor();
  assert.deepEqual((await calls('complete_profile')).at(-1),
    {p_name:'수정예시',p_branch:'227본부',p_phone:'010-0000-0001',p_consent:true});
  assert.match(await text('.ask-account-profile'),/수정예시/);
  await click('.me-group-head button');
  assert.equal(await loc('#ask-profile-consent').isChecked(),false);
  await name.fill('다른예시');
  await click('#ask-profile-form button[type=button]');
  assert.doesNotMatch(await text('.ask-account-profile'),/다른예시/);
  await click('.me-group--account button');
  assert.ok(await page.evaluate(()=>trial.signedOut));
  assert.match(await text('.me-group--account .ask-account-status'),/로그아웃하지 못했습니다/);
  await page.evaluate(()=>trial.logoutOK=true);
  await click('.me-group--account button');
  await page.waitForURL(origin+'/members/#login');

  await go('active','#ask-history');
  assert.ok(await loc('#ask-history').isVisible());
  assert.equal(await page.locator('.ask-account-questions > li').count(),10);
  assert.equal(await loc('.me-history a.g-btn--pri').getAttribute('href'),'/members/#home');
  await loc('#me-tab-ask-history').press('End');
  assert.equal(await active(),'me-tab-art-locker');
  await page.keyboard.press('Home');
  assert.equal(await active(),'me-tab-account-info');
  await page.keyboard.press('ArrowRight');
  assert.equal(await active(),'me-tab-ask-history');
  assert.equal(await loc('.me-stats-toggle').getAttribute('aria-expanded'),'false');
  await click('.me-stats-toggle');
  assert.equal(await loc('.me-stats-toggle').getAttribute('aria-expanded'),'true');
  assert.match(await text('#me-stats'),/5.4초/);
  await click('.me-stats-toggle');
  const find=loc('.me-history-bar input');
  await find.fill('계약 관리');
  assert.equal(await page.locator('#me-questions > li:visible').count(),2);
  await find.fill('사망 보장없음');
  assert.match(await text('.me-history > [role=status]'),/찾는 질문이 없습니다/);
  await shot('question-none');
  await find.fill('보장 관리');
  assert.equal(await page.locator('#me-questions > li:visible').count(),1);
  assert.match(await text('.me-history > [role=status]'),/질문 1개 찾음/);
  await shot('question-filter');
  assert.deepEqual(await calls('askStatus'),[]);
  assert.deepEqual(await calls('askMyStats'),[{}]);
  await find.fill('');
  await click('#me-questions .me-toggle');
  assert.equal(await loc('#me-questions .me-toggle').getAttribute('aria-expanded'),'true');
  await click('.me-evidence .ask-profile-copy');
  assert.match(await page.evaluate(()=>trial.copied),/근거 자료[\s\S]*3쪽/);
  await click('#me-questions .me-toggle');
  await click('#me-questions .ask-profile-copy');
  assert.doesNotMatch(await page.evaluate(()=>trial.copied),/근거 자료/);
  assert.deepEqual(await calls('askStatus'),[{id:'q0'}]);
  const row='#me-questions > li:nth-child(3)';
  await click(row+' .me-toggle');
  assert.match(await text(row+' > .ask-account-status'),/처리 중/);
  await page.evaluate(()=>trial.finished=true);
  await click(row+' .me-toggle');
  await click(row+' > .ask-account-actions .ask-profile-copy');
  assert.match(await page.evaluate(()=>trial.copied),/납입 기간/);
  await click('#me-questions > li:nth-child(4) .me-toggle');
  assert.match(await text('#me-questions > li:nth-child(4) > .ask-account-status'),/처리 실패/);
  await click('.ask-profile-section-heading button.g-btn');
  assert.equal((await calls('askMyStats')).length,2);
  assert.equal(await page.locator('.pa-answer-rich').count(),0);
  await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));
  await select('art-locker');
  assert.equal(await page.evaluate(()=>scrollY),0);
  assert.doesNotMatch(await text('#main'),/김예시|010-0000|demo@/);

  await go('active','#art-locker');
  await loc('.art-locker h3 a').waitFor();
  assert.equal(await loc('.art-locker h3 a').getAttribute('href'),'/members/articles/#a=a0');
  assert.equal(await loc('.art-locker-pick').getAttribute('href'),'/members/articles/');
  assert.equal(await page.locator('#art-locker-list > li').count(),10);
  await click('.art-more');
  assert.equal(await page.locator('#art-locker-list > li').count(),11);
  assert.ok(!await loc('.art-more').isVisible());
  assert.equal(await page.evaluate(()=>document.activeElement.getAttribute('href')),'/members/articles/#a=a10');
  await page.evaluate(()=>scrollTo(0,0));
  const search=loc('.art-locker-search');
  await search.fill('3편');
  assert.match(await text('.art-locker-none'),/올린 글/);
  assert.equal(await text('#art-locker-tab-todo b'),'0');
  assert.equal(await text('#art-locker-tab-done b'),'2');
  await loc('#art-locker-tab-todo').press('ArrowRight');
  assert.equal(await page.locator('.art-locker h3').count(),2);
  assert.equal(await loc('#art-locker-panel').getAttribute('aria-labelledby'),'art-locker-tab-done');
  await search.fill('건강검진');
  assert.match(await text('.art-locker-none'),/올릴 글/);
  await search.fill('');
  await loc('#art-locker-tab-done').press('Home');
  assert.equal(await text('#art-locker-tab-todo b'),'11');
  assert.equal((await calls('art_my_locker')).length,1);
  await click('.art-actions button');
  await page.waitForFunction(()=>trial.copied?.includes('가상 보관 글 본문'));
  assert.equal(await page.evaluate(()=>trial.rich),false);
  await click('.art-actions button:nth-child(2)');
  await page.waitForFunction(()=>trial.rich);
  assert.equal((await calls('art_get')).filter(x=>x.p_id==='a0').length,1);
  await layout(page,await measure(page),width,'글 복사');
  await click('.art-upload');
  assert.deepEqual(await calls('art_set_uploaded'),[{p_id:'a0',p_done:true,p_url:null}]);
  assert.match(await text('.art-locker-flash'),/올린 글/);
  assert.equal(await text('#art-locker-tab-done b'),'4');
  await click('#art-locker-tab-done');
  const address=loc('.art-upload-url');
  await address.fill('잘못된 주소');
  await click('.art-upload-save');
  assert.equal((await calls('art_set_uploaded')).length,1);
  assert.match(await text('.art-status'),/주소는 http/);
  await address.fill(origin+'/article');
  await click('.art-upload-save');
  assert.equal(await loc('.art-upload-open').getAttribute('href'),origin+'/article');
  await address.fill('');
  await click('.art-upload-save');
  assert.equal(await loc('.art-upload-open').getAttribute('href'),null);
  const confirm=async(s,accept)=>{
    page.once('dialog',d=>accept?d.accept():d.dismiss());
    await click(s);
  };
  await confirm('.art-upload-undo',false);
  assert.equal((await calls('art_set_uploaded')).length,3);
  await confirm('.art-upload-undo',true);
  assert.deepEqual((await calls('art_set_uploaded')).at(-1),{p_id:'a0',p_done:false,p_url:null});
  await click('#art-locker-tab-todo');
  await confirm('.art-unclaim',false);
  assert.deepEqual(await calls('art_unclaim'),[]);
  await confirm('.art-unclaim',true);
  assert.deepEqual(await calls('art_unclaim'),[{p_id:'a0'}]);
  assert.match(await text('.art-locker-flash'),/되돌렸습니다/);

  await go('empty','#ask-history');
  assert.equal(await loc('.me-stats-toggle, .me-history-bar input').count(),0);
  await select('art-locker');
  assert.ok(await loc('.art-locker-empty a').isVisible());
  await go('error','#ask-history');
  await page.evaluate(()=>trial.fail=false);
  await click('.me-history .me-state button');
  await loc('#me-questions').waitFor();
  await select('art-locker');
  await click('#art-locker .me-state button');
  await loc('.art-locker').waitFor();
  await go('denied','#art-locker');
  await loc('#account-info').waitFor();
  assert.equal(await page.locator('#art-locker, #me-tab-art-locker, .me-history a.g-btn--pri').count(),0);
  await loc('#me-tab-account-info').press('ArrowLeft');
  assert.equal(await active(),'me-tab-ask-history');
  await go('legacy','#art-locker');
  assert.equal(await page.locator('.art-upload, .art-locker-tabs').count(),0);
  assert.ok(await loc('.art-actions button').isVisible());
  await go('few','#art-locker');
  assert.equal(await loc('.art-locker-search').count(),0);
  await go('readonly','#art-locker');
  assert.ok(await loc('.art-locker h3').isVisible());
  assert.equal(await loc('.art-locker-pick').count(),0);
  await go('full','#ask-history');
  assert.equal(await loc('.me-history a.g-btn--pri').count(),0);
  await select('art-locker');
  assert.match(await text('.art-locker-quota'),/모두 보관/);
  await go('fallback','#ask-history');
  assert.deepEqual(await calls('askQuota'),[{}]);
  await page.evaluate(()=>trial.hold='askStatus');
  await click('#me-questions .me-toggle');
  await page.waitForFunction(()=>!!trial.release);
  await page.evaluate(()=>{trial.expire();trial.release();});
  await page.waitForFunction(()=>!document.querySelector('.me-tabs'));
  assert.equal(await page.locator('#ask-history,#account-info,#art-locker').count(),0);
  assert.doesNotMatch(await text('#main'),/김예시|demo@|진료비|010-0000/);

  await go('long');
  await shot('long-account');
  await select('ask-history'); await shot('long-history');
  await select('art-locker'); await shot('long-locker');
  if(width===390){
    for(const w of [320,360,600,720,768,860,940,1000,1101]){
      await page.setViewportSize({width:w,height:844});
      for(const id of ['account-info','ask-history','art-locker']){
        await select(id);
        await layout(page,await measure(page),w,'긴 입력 '+id);
      }
    }
  }
}
