// 로컬 Playwright + Chrome 전용. 사이트 파일만 메모리에서 제공하고 회원, 글, 요청과 클립보드를 모의 처리한다.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const root = path.resolve(__dirname,'..');
const shots = path.resolve(process.env.ARTICLE_SHOTS || path.join(root,'../1_작성글모음/shots'));
const before = process.argv.includes('--before');
const phase = before ? 'before' : 'after';
const origin = 'http://127.0.0.1';
const listURL = origin+'/members/articles/';
const cache = new Map();
const sizes = [[1440,900],[1024,768],[390,844]];
const mime = {html:'text/html; charset=utf-8',js:'application/javascript',css:'text/css',svg:'image/svg+xml',
  woff2:'font/woff2',webmanifest:'application/manifest+json',png:'image/png'};
async function local(route) {
  const req = route.request(), url = new URL(req.url());
  assert.ok(req.method()==='GET' && url.origin===origin && !url.pathname.includes('..'));
  const file=url.pathname.slice(1).replace(/\/$/,'/index.html');
  if (/^assets\/(auth-config|signup-policy|vendor\/supabase-[\d.]+|members-pwa|ask-config|ask-client)\.js$/.test(file))
    return route.fulfill({contentType:mime.js,body:''});
  assert.match(file,/^(members\/(articles|me)\/index\.html|assets\/((articles(-[\w-]+)?|site-nav|ask-(account|profile|format))\.js|[\w./-]+\.(css|svg|woff2|png))|manifest.webmanifest)$/);
  if (!cache.has(file)) cache.set(file,before && /^(members\/articles\/|assets\/articles)/.test(file)
    ? execFileSync('git',['show','3e1a515:'+file],{cwd:root}) : fs.readFileSync(path.join(root,file)));
  return route.fulfill({contentType:mime[file.split('.').pop()],body:cache.get(file)});
}

function fixtures() {
  const samples = [
    ['실손보험 청구 전, 병원에서 챙길 서류는 무엇일까요?','진료비 영수증과 세부내역서의 차이부터 통원과 입원에 따라 확인할 서류까지 한눈에 정리했습니다.','실손보험','네이버형','체크리스트'],
    ['운전자보험과 자동차보험, 어떤 점이 다를까요?','두 보험이 필요한 상황을 나눠 보고, 가입한 보장 내용을 확인할 때 살펴볼 항목을 짚어 봅니다.','운전자보험','구글형','비교 안내'],
    ['건강검진 결과를 받았다면 가입 전에 확인할 세 가지','검진 결과표에서 다시 살펴볼 내용과 상담 전에 정리할 질문을 예시로 알아봅니다.','건강보험','AI 인용형','문답'],
    ['자녀보험 상담을 앞두고 자주 묻는 질문','자녀의 나이와 생활에 맞춰 보장 기간과 가입 내역을 정리하는 방법을 알아봅니다.','어린이보험','네이버형','문답'],
    ['여행자보험 가입 전 확인할 항목','여행 일정에 맞춰 가족과 함께 확인할 목록을 정리했습니다.','여행자보험','구글형','단계별 안내'],
    ['갱신형과 비갱신형을 비교하는 방법','가입 설계서에서 보험료와 보장 기간을 확인하는 순서를 소개합니다.','건강보험','구글형','비교 안내']
  ];
  const id=i=>'00000000-0000-4000-8000-'+String(i+1).padStart(12,'0');
  // 가상 글의 썸네일. 실제 저장소 그림을 불러오지 않는다.
  const art=[
    '<rect x="51" y="18" width="66" height="78" rx="5" fill="#8ab6a8"/><rect x="43" y="12" width="65" height="79" rx="5" fill="white"/><path stroke="#468778" stroke-width="5" d="M66 33h18m-9-9v18"/><path stroke="#91b4b1" stroke-width="3" d="M54 55h42m-42 10h31m-31 10h36"/><circle cx="111" cy="76" r="16" fill="#246349"/><path d="m103 76 6 6 10-12" fill="none" stroke="white" stroke-width="3"/>',
    '<path d="M0 75 60 43l37 21 63-33v76H0" fill="#c3d6e3"/><path d="M0 80h160" stroke="#829db6" stroke-width="3"/><path d="M27 76V57l18-4 15-18h37l16 19 17 5 3 17Z" fill="#3a6383"/><path d="m54 53 10-13h12v13m6 0V40h13l10 13" fill="white"/><circle cx="51" cy="75" r="10" fill="#183859"/><circle cx="109" cy="75" r="10" fill="#183859"/>',
    '<path d="M80 90C-7 35 56-3 80 32c24-35 87 3 0 58" fill="#bc6552"/><path d="M26 55h37l9-12 12 24 8-12h39" stroke="white" fill="none" stroke-width="4"/>'
  ];
  return Array.from({length:26},(_,i)=>{
    const j=i%samples.length,[title,summary,insurance,channel,format]=samples[j];
    const thumb=j<3 ? 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 107"><rect width="160" height="107" fill="'+['#e3f0ea','#e4eff9','#f9ebe3'][j]+'"/>'+art[j]+'</svg>') : null;
    const tags={insurance,format:channel+' · '+format,length:'보통',hashtags:['#상담준비','#보험정보','#서류확인','#생활정보','#기초지식']};
    if(j===2) tags.series={name:'상담 준비',number:2,total:4};
    if(j===5) tags.ad='product';
    return {id:id(i),title:title+(i>=6?' ('+Math.floor(i/6)+'편)':''),summary,thumb,tags,chars:1350+i*113,
      created_at:new Date(Date.UTC(2026,11,20,2-i*4)).toISOString()};
  });
}
function simulate(rows) {
  const mode=new URLSearchParams(location.search).get('mode');
  if (mode==='long') {
    rows[0].title='보험가입'.repeat(25);
    rows[0].tags.hashtags[0]='#'+'가'.repeat(50);
    rows[0].tags.series={name:'상담준비'.repeat(30),number:1,total:3};
    rows[0].tags.insurance='가'.repeat(45);
  }
  const session=mode==='out'?null:{user:{id:'demo'},access_token:'demo'};
  const profile={status:mode==='pending'?'pending':'active',phone:'',profile_done:true,is_admin:false};
  const callbacks=[];
  const t=window.trial={calls:[],topics:[],clicks:[],left:mode==='full'?0:2,topicLeft:2,mine:[],
    logout(){callbacks.forEach(cb=>cb('SIGNED_OUT',null));}};
  if (mode!=='empty') t.topics=[
    {id:rows[9].id,topic:'보험 갱신일을 확인하는 방법',status:'queued',created_at:rows[1].created_at},
    {id:rows[10].id,topic:'운전자보험과 자동차보험의 차이',status:'done',article_open:true,article_id:rows[1].id,created_at:rows[8].created_at}
  ];
  document.addEventListener('click',e=>{
    const b=e.target.closest('button,summary,a');
    if (b && e.isTrusted) t.clicks.push(b.id||b.textContent.trim());
  },true);
  window.PA_AUTH={url:location.origin,anonKey:true};
  window.supabase={};
  if(session) localStorage.setItem('sb-127-auth-token',JSON.stringify(session));
  window.PA_SIGNUP={within:fn=>fn(),readProfile:async()=>({data:[profile]}),resolveProfile:async()=>profile,
    complete:()=>true,loadBranches(){},fillBranches(){},forgetProfileRead(){}};
  window.PA_ASK={maskResidentId:v=>v,create:()=>({request:async()=>({}),dispose(){}})};
  document.execCommand=()=>false;
  Object.defineProperty(navigator,'clipboard',{value:{write:async ([item])=>{
    t.copied=await (await item.getType('text/plain')).text(); t.rich=item.types.includes('text/html');
  }}});
  const data=(...data)=>({data});
  window.PA_SB={auth:{getSession:async()=>({data:{session}}),onAuthStateChange:fn=>{
    callbacks.push(fn);return {data:{subscription:{unsubscribe(){}}}};
  }},rpc:async(name,args)=>{
    t.calls.push([name,args]);
    if(t.hold===name) await new Promise(resolve=>{t.resume=resolve;});
    if(t.fail===name) return {error:{message:'offline'}};
    const id=args?.p_id, row=rows.find(x=>x.id===id);
    switch(name) {
      case 'my_profile':return data(profile);
      case 'art_my_quota':return data({remaining:t.left,used:3-t.left,daily_limit:3,allowed:mode!=='forbidden'});
      case 'art_list':return data(...(mode==='empty'?[]:rows.filter(x=>!t.mine.includes(x.id)&&x.id!==t.gone).reverse()));
      case 'art_get':{
        if (!row||id===t.gone) return data();
        const mine=t.mine.includes(id);
        return data({...row,mine,status:mine?'claimed':'open',claimed_at:rows[0].created_at,meta:{...row.tags,chars:row.chars},
          body_html:'<p>'+row.summary+'</p><h2>먼저 확인할 내용</h2><p>병원을 다녀온 뒤 서류를 찾으려면 이름이 비슷해 헷갈릴 수 있습니다. 진료받은 날짜와 장소를 적어 두고 필요한 서류를 하나씩 확인해 보세요.</p><table><thead><tr><th>서류</th><th>확인할 항목</th></tr></thead><tbody><tr><td>진료비 영수증</td><td>진료 일자와 금액</td></tr><tr><td>진료비 세부내역서</td><td>항목별 내역</td></tr></tbody></table><p class="legal">게시 전 확인용 예시입니다.</p>'});
      }
      case 'art_claim':
        if(t.result==='gone') {t.gone=id;return data({ok:false,code:'gone',remaining:t.left});}
        if(t.result==='full'||!t.left) {t.left=0;return data({ok:false,code:'daily_limit',remaining:0});}
        t.mine.push(id);
        if(t.result==='mine') return data({ok:false,code:'mine',remaining:t.left});
        return data({ok:true,remaining:--t.left});
      case 'art_unclaim':t.mine=t.mine.filter(x=>x!==id);return data({ok:true});
      case 'art_topic_mine':return data(...t.topics.map(x=>({...x,left_today:t.topicLeft})));
      case 'art_topic_quota':return data({left_today:t.topicLeft});
      case 'art_topic_submit':
        if(!t.topicLeft) return {error:{message:'topic_daily_limit'}};
        t.topics.unshift({id:rows[12].id,topic:args.p_topic,status:'queued',created_at:rows[0].created_at});
        return data({left_today:--t.topicLeft});
      case 'art_topic_cancel':t.topics.find(x=>x.id===id).status='cancelled';return {data:true};
      case 'art_my_locker':return data({...rows[0],claimed_at:rows[0].created_at});
      case 'art_my_uploads':return data();
      default:throw Error(name);
    }
  }};
}
async function measure(page) {
  return page.evaluate(async()=>{
    await document.fonts.ready;
    const box=selector=>{
      const el=document.querySelector(selector); if(!el||!el.getClientRects().length) return null;
      const r=el.getBoundingClientRect();
      return Object.fromEntries(['x','y','width','height','bottom'].map(k=>[k,Math.round(r[k])]));
    };
    const bottom=box('.pa-site-tabs')?.y??innerHeight;
    return {overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,visibleEnd:bottom,
      logo:box('.g-logo'),main:box('#main'),heading:box('h1'),list:box('.art-grid'),quota:box('.art-quota'),
      search:box('#art-search'),summary:box('.art-card-sum'),title:box('.art-card-title'),
      first:box('.art-card-acts button,.art-actbar .art-row button'),body:box('.art-body'),paragraph:box('.art-body p'),
      visibleButtons:[...document.querySelectorAll('.art-card-acts button')].filter(el=>el.getBoundingClientRect().bottom<=bottom).length};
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
    await context.addInitScript(simulate,fixtures());
    const page=await context.newPage(), loc=s=>page.locator(s).first();
    page.setDefaultTimeout(4500);
    page.on('pageerror',e=>errors.push(e.message));
    await page.clock.setFixedTime(new Date('2026-12-20T04:00:00Z'));
    async function shot(name) {
      await page.evaluate(async()=>{
        await document.fonts.ready;
        await Promise.all([...document.images].filter(i=>i.getBoundingClientRect().top<innerHeight+200).map(i=>i.decode()));
      });
      await page.screenshot({path:path.join(shots,phase+'-'+name+'-'+width+'.png'),animations:'disabled'});
    }
    await page.goto(listURL);
    await loc('.art-card').waitFor();
    await loc('#art-topic-mine').waitFor({state:before?'visible':'attached'});
    await shot('list');
    const result={width,height,list:await measure(page)};
    if(!before) {
      result.checks={list:await layout(page,'목록')};
      assert.equal(await loc('.g-nav').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 255, 255)');
      assert.equal(await loc('.art-claim').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(36, 99, 73)');
      const hit=await loc('.art-claim').evaluate(el=>{
        const b=el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));
      });
      assert.ok(hit,'첫 보관 버튼이 다른 메뉴에 가려짐');
      assert.equal(await loc('.art-claim').getAttribute('aria-label'),'보관: '+fixtures()[0].title);
      assert.equal(await loc('.art-lead').textContent(),'보관한 글은 내 보관함으로 옮겨지고 다른 설계사 목록에서 사라집니다.');
      assert.equal(await page.locator('.art-card').count(),20);
      assert.match(await loc('#art-quota').innerText(),/오늘 2개 남음/);
    }
    await loc('.art-card-title a').click();
    await loc('.art-view-title').waitFor();
    await shot('preview');
    result.preview=await measure(page);
    if(!before) {
      result.checks.preview=await layout(page,'미리보기');
      assert.deepEqual(await page.locator('.art-claim').allTextContents(),['보관하기','보관하기']);
      assert.equal(await page.getByRole('button',{name:'보관하기: '+fixtures()[0].title,exact:true}).count(),2);
      assert.equal(await loc('.art-lock-note').textContent(),'복사는 보관한 뒤에 할 수 있습니다.');
      assert.equal(await loc('.art-view-tail p').textContent(),'이 글을 쓰시려면 보관해 주세요.');
      assert.equal(await page.locator('.art-actions').count(),0);
      assert.ok(await loc('.art-table-wrap').evaluate(el=>el.scrollWidth<=el.clientWidth),'두 칸짜리 표');
      assert.equal(await loc('.art-body').evaluate(el=>getComputedStyle(el).userSelect),'none');
    }
    await loc(before?'.art-back a':'.art-back').click();
    await loc('.art-card').waitFor();
    await page.evaluate(()=>trial.clicks=[]);
    if (!await page.getByRole('button',{name:/오늘 새 글/}).isVisible())
      await loc('.art-filter summary').click();
    await page.getByRole('button',{name:/오늘 새 글/}).click();
    result.freshClicks=await page.evaluate(()=>trial.clicks);
    await loc('.art-reset').click();
    if(await loc('.art-filter[open]').count()) await loc('.art-filter summary').click();
    await page.evaluate(()=>trial.clicks=[]);
    page.once('dialog',async d=>{result.confirm=d.message();await d.accept();});
    await loc('.art-card-acts button').click();
    await loc('.art-unclaim').waitFor();
    result.claimClicks=await page.evaluate(()=>trial.clicks);
    await shot('mine');
    if(!before) await checkUpgrade({page,loc,shot,width,result});
    else {
      await loc('.art-back a[href="/members/articles/"]').click();
      await loc('#art-topic-in').click();
      assert.equal(await page.evaluate(()=>document.activeElement.id),'art-topic-in');
      result.topicFromMine=['작성글모음','주제 입력칸'];
      await loc('#art-topic-mine').click();
      await loc('#art-topic-list').waitFor();
      await shot('topic');
      await page.goto(origin+'/members/me/#art-locker');
    }
    await loc('.art-locker h3 a').waitFor();
    await shot('locker');
    assert.equal(await loc('.art-locker h3 a').getAttribute('href'),'/members/articles/#a='+fixtures()[0].id);
    if(!before && fs.existsSync(path.join(shots,'before-locker-'+width+'.png'))) {
      result.identicalLocker=fs.readFileSync(path.join(shots,'before-locker-'+width+'.png'))
        .equals(fs.readFileSync(path.join(shots,'after-locker-'+width+'.png')));
    }
    assert.deepEqual(errors,[]);
    console.log(width,result.list.first,result.list.visibleButtons);
    return result;
  } catch(e) {console.error(width,e.message);throw e;} finally {await browser.close();}
}
fs.mkdirSync(shots,{recursive:true});
Promise.all(sizes.map(size=>run(...size))).then(results=>{
  fs.writeFileSync(path.join(shots,phase+'-measurements.json'),JSON.stringify(results,null,2)+'\n');
}).catch(e=>{console.error(e);process.exitCode=1;});

// 브라우저가 배치한 실제 조작 영역과 불투명한 바탕 위 텍스트의 상대 휘도를 잰다.
async function layout(page,label) {
  const report=await page.evaluate(()=>{
    const scope=document.querySelector('dialog[open]')||document.body;
    const shown=el=>el.checkVisibility({opacityProperty:true,visibilityProperty:true});
    const controls=[...scope.querySelectorAll('button,input,summary,a')].filter(shown)
      .map(el=>el.type==='checkbox'?el.labels[0]:el);
    const small=controls.filter(el=>el.offsetHeight<44||el.offsetWidth<44)
      .map(el=>[el.id||el.className,el.offsetWidth,el.offsetHeight]);
    const lum=c=>{
      const [r,g,b]=c.match(/[\d.]+/g).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
      return .2126*r+.7152*g+.0722*b;
    };
    let min=Infinity,weakest;
    for(const el of scope.querySelectorAll('*')) {
      if(!shown(el)||el.closest('.art-sr')||![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())) continue;
      let bg=el;
      while(bg&&getComputedStyle(bg).backgroundColor==='rgba(0, 0, 0, 0)') bg=bg.parentElement;
      if(!bg) continue;
      const fg=lum(getComputedStyle(el).color),back=lum(getComputedStyle(bg).backgroundColor);
      const ratio=(Math.max(fg,back)+.05)/(Math.min(fg,back)+.05);
      if(ratio<min) {min=ratio;weakest=el.id||el.className||el.tagName;}
    }
    return {minContrast:Number(min.toFixed(2)),weakest,small,targets:controls.length,
      overflow:Math.max(document.documentElement.scrollWidth-document.documentElement.clientWidth,scope.scrollWidth-scope.clientWidth)};
  });
  assert.equal(report.overflow,0,label+' 문서 폭');
  assert.deepEqual(report.small,[],label+' 누르는 영역 '+JSON.stringify(report.small));
  assert.ok(report.minContrast>=4.5,label+' 글자 대비 '+JSON.stringify(report));
  return report;
}
async function checkUpgrade({page,loc,shot,width,result}) {
  const {list,preview,checks}=result,rows=fixtures();
  assert.equal(list.main.width,Math.min(1168,width-32));
  for(const box of [list.main,list.heading,list.list,preview.main]) assert.equal(list.logo.x,box.x);
  assert.equal(preview.body.width,Math.min(width-66,640));
  assert.ok(list.summary.width<=640);
  assert.ok(list.visibleButtons>0 && list.quota.bottom<list.first.y && list.first.bottom<list.visibleEnd);
  assert.ok(preview.first.bottom<preview.visibleEnd);
  assert.equal(result.freshClicks.length,1);
  assert.deepEqual(result.claimClicks,['보관']);
  assert.equal(result.confirm,`이 글을 보관할까요?\n\n「${rows[0].title}」\n\n보관한 글은 내 보관함으로 옮겨지고 다른 설계사 목록에서 사라집니다.\n오늘 보관할 수 있는 수: 2개 → 1개`);
  const calls=name=>page.evaluate(n=>trial.calls.filter(x=>x[0]===n).map(x=>x[1]),name);
  const go=async(mode,selector='.art-card')=>{await page.goto(listURL+'?mode='+mode);await loc(selector).waitFor();};
  const confirm=()=>page.once('dialog',d=>d.accept());
  checks.mine=await layout(page,'내 글');
  assert.deepEqual(await calls('art_claim'),[{p_id:rows[0].id}]);
  assert.match(await loc('.art-stored').innerText(),/1개 남음/);
  assert.equal(await loc('.art-shortcuts a').getAttribute('href'),'/members/me/#art-locker');
  await loc('.art-actions button').click();
  await page.waitForFunction(()=>trial.copied);
  assert.equal(await page.evaluate(()=>trial.rich),false);
  await page.locator('.art-actions button').last().click();
  await page.waitForFunction(()=>trial.rich);
  assert.ok((await page.evaluate(()=>trial.copied)).includes('진료비'));
  await page.evaluate(()=>trial.clicks=[]);
  await loc('#art-topic-open').click();
  result.topicFromMine=await page.evaluate(()=>trial.clicks);
  assert.equal(result.topicFromMine.length,1);
  await loc('#art-topic-list').waitFor();
  assert.equal(await page.evaluate(()=>document.activeElement.id),'art-topic-in');
  checks.topic=await layout(page,'주제 요청');
  await shot('topic');
  const input=loc('#art-topic-in');
  for(const [bad,msg] of [['짧음','6자'],['가'.repeat(47),'46자'],['주소 user@example.invalid','이메일']]) {
    await input.fill(bad);await input.press('Enter');
    assert.ok((await loc('#art-topic-msg').innerText()).includes(msg));
  }
  assert.equal((await calls('art_topic_submit')).length,0);
  await input.fill('  가입 전   확인할 사항  ');
  await loc('#art-topic-send').click();
  await page.waitForFunction(()=>document.getElementById('art-topic-count').textContent==='3');
  assert.deepEqual(await calls('art_topic_submit'),[{p_topic:'가입 전 확인할 사항'}]);
  assert.match(await loc('#art-topic-left').innerText(),/1개 남음/);
  confirm();await loc('.art-topic-act').click();
  await loc('.art-topic-items .is-cancelled').waitFor();
  assert.deepEqual(await calls('art_topic_cancel'),[{p_id:rows[12].id}]);
  assert.match(await loc('#art-topic-left').innerText(),/1개 남음/);
  await page.keyboard.press('Escape');
  await loc('#art-topic-dialog').waitFor({state:'hidden'});
  assert.equal(await page.evaluate(()=>document.activeElement.id),'art-topic-open');
  await loc('.art-back').click();
  await loc('.art-card').waitFor();
  assert.equal(await loc('.art-card').getAttribute('data-article'),rows[1].id);
  assert.match(await loc('#art-quota').innerText(),/1개 남음/);
  await loc('#art-topic-open').click();
  await loc('.art-topic-act.is-go').click();
  await loc('.art-view-title').waitFor();
  assert.equal(new URL(page.url()).hash,'#a='+rows[1].id);
  await loc('.art-back').click();
  await loc('.art-filter-toggle').click();
  await page.getByRole('button',{name:/^건강보험/}).click();
  await page.getByRole('button',{name:/^AI 인용형/}).click();
  await loc('#art-search').fill('검진  #상담준비');
  assert.equal(await page.locator('.art-card').count(),4);
  checks.filter=await layout(page,'분류');
  await shot('filter');
  await page.getByRole('button',{name:/^오늘 새 글/}).click();
  assert.equal(await page.locator('.art-card').count(),1);
  await loc('.art-card-title a').click();
  await loc('.art-view-title').waitFor();
  await loc('.art-back').click();
  await loc('.art-card').waitFor();
  assert.equal(await loc('.art-filter-toggle').getAttribute('aria-expanded'),'true');
  assert.equal(await loc('#art-search').inputValue(),'검진  #상담준비');
  await loc('#art-search').fill('없는검색어');
  await loc('.art-empty button').click();
  await loc('.art-filter-toggle').click();
  await loc('.art-more').click();
  assert.equal(await page.locator('.art-card').count(),rows.length-1);
  const last=page.locator('.art-card-title a').last();
  await last.scrollIntoViewIfNeeded();
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const y=await page.evaluate(()=>scrollY);
  await last.click();
  await loc('.art-view-title').waitFor();
  await loc('.art-back').click();
  await last.waitFor();
  assert.equal(await page.locator('.art-card').count(),rows.length-1);
  assert.ok(Math.abs((await page.evaluate(()=>scrollY))-y)<=2,'목록 스크롤 복원');
  await loc('#art-guide-open').click();
  await loc('#art-guide[open]').waitFor();
  checks.guide=await layout(page,'작성글 노하우');
  await shot('guide');
  await loc('.ag-nav [data-sec=check]').click();
  await loc('.ag-checks label').click();
  assert.equal(await loc('.ag-meter').getAttribute('aria-valuenow'),'1');
  await loc('.ag-reset').click();
  assert.equal(await loc('.ag-meter').getAttribute('aria-valuenow'),'0');
  await page.keyboard.press('Escape');
  await loc('#art-guide').waitFor({state:'hidden'});
  if(width<=1100) {
    await loc('#pa-nav-toggle').click();
    await loc('#pa-nav-menu').waitFor();
    checks.menu=await layout(page,'상단 메뉴');
    await page.keyboard.press('Escape');
    assert.equal(await loc('#pa-nav-toggle').getAttribute('aria-expanded'),'false');
  }
  await go('full');
  assert.match(await loc('#art-quota').innerText(),/0개 남음/);
  assert.equal(await page.locator('.art-claim:enabled').count(),0);
  checks.full=await layout(page,'한도 소진');
  await shot('full');
  await loc('.art-card-title a').click();
  await loc('.art-view').waitFor();
  assert.equal(await page.locator('.art-claim:disabled').count(),2);
  await go('empty','.art-empty');
  await loc('#art-topic-open').click();
  await page.waitForFunction(()=>document.querySelector('#art-topic-left').textContent.includes('2개 남음'));
  assert.ok((await calls('art_topic_quota')).length);
  for(const [mode,txt] of [['out','로그인이 필요'],['pending','승인 대기'],['forbidden','현재 등급']]) {
    await go(mode,'.art-gate h2');
    assert.match(await loc('.art-gate h2').innerText(),new RegExp(txt));
    assert.equal(await loc('#art-topic-open').isVisible(),false);
    assert.equal((await calls('art_list')).length,0);
  }
  await go('race');
  page.once('dialog',d=>d.dismiss());
  await loc('.art-claim').click();
  assert.equal((await calls('art_claim')).length,0);
  await page.evaluate(()=>{trial.fail='art_claim';});
  confirm();await loc('.art-claim').click();
  assert.equal(await loc('#art-toast').innerText(),'보관하지 못했습니다. 연결을 확인한 뒤 다시 눌러 주세요.');
  assert.ok(await loc('.art-claim').isEnabled());
  await page.evaluate(()=>{trial.fail='';trial.result='gone';});
  confirm();await loc('.art-claim').click();
  await page.waitForFunction(()=>trial.gone!==document.querySelector('.art-card')?.dataset.article);
  assert.equal(await loc('#art-toast').innerText(),'방금 다른 설계사가 먼저 보관한 글입니다. 목록을 새로 고칩니다.');
  assert.equal(await loc('.art-card').getAttribute('data-article'),rows[1].id);
  await page.evaluate(()=>{trial.result='full';});
  confirm();await loc('.art-claim').click();
  await loc('.art-claim:disabled').waitFor();
  assert.equal(await page.locator('.art-claim:enabled').count(),0);
  await go('preview');
  await loc('.art-thumb').click();
  await loc('.art-view').waitFor();
  await page.evaluate(()=>{trial.hold='art_claim';});
  confirm();await loc('.art-view-tail .art-claim').click();
  assert.equal(await page.locator('.art-claim:disabled').count(),2);
  await page.evaluate(()=>{document.querySelector('.art-claim').click();trial.resume();});
  await loc('.art-unclaim').waitFor();
  assert.deepEqual(await calls('art_claim'),[{p_id:rows[0].id}]);
  page.once('dialog',d=>d.dismiss());
  await loc('.art-unclaim').click();
  assert.equal((await calls('art_unclaim')).length,0);
  await loc('#art-topic-open').click();
  await input.fill('작성 중인 주제');
  await page.evaluate(()=>trial.logout());
  await loc('.art-gate h2').waitFor();
  assert.equal(await input.inputValue(),'');
  assert.equal(await loc('#art-topic-dialog').isVisible(),false);
  assert.equal(await page.locator('.art-view').count(),0);
  await go('again');
  await page.evaluate(()=>{trial.result='mine';});
  confirm();
  await loc('.art-claim').click();
  await loc('.art-stored').waitFor();
  assert.match(await loc('.art-stored').innerText(),/2개 남음/);
  await loc('#art-topic-open').click();
  await page.evaluate(()=>{trial.topicLeft=0;});
  await input.fill('실손보험 청구 서류 정리');
  await input.press('Enter');
  await page.waitForFunction(()=>document.querySelector('#art-topic-msg').textContent.includes('내일'));
  await loc('#art-topic-close').click();
  assert.match(await loc('.art-stored').innerText(),/2개 남음/);
  confirm();await loc('.art-unclaim').click();
  await page.waitForURL(origin+'/members/me/#art-locker');
  await go('how#guide','#art-guide[open]');
  assert.equal(new URL(page.url()).hash,'');
  await loc('.ag-close').click();
  await go('long');
  checks.longList=await layout(page,'긴 제목');
  await loc('.art-filter-toggle').click();
  checks.longFilter=await layout(page,'긴 보험 종류');
  await loc('.art-thumb').click();
  await loc('.art-view-title').waitFor();
  checks.longText=await layout(page,'긴 해시태그');
  if(width===390) {
    for(const w of [320,360,600,760,768,820,930,931,1101]) {
      await page.setViewportSize({width:w,height:800});
      await go('extra'+w);
      await layout(page,w+' 목록');
      await loc('.art-card-title a').click();
      await loc('.art-view-title').waitFor();
      await layout(page,w+' 글');
    }
    await page.setViewportSize({width,height:result.height});
  }
  await go('locker');
  await loc('.art-shortcuts a').click();
  await page.waitForURL(origin+'/members/me/#art-locker');
}
