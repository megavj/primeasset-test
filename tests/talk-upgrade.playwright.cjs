// 로컬 Playwright 전용. 정적 파일은 메모리에서 제공하고, 인증·조회·복사는 가상 값만 쓴다.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const root = path.resolve(__dirname, '..');
const output = path.resolve(process.env.TALK_SHOTS || path.join(root, '../4_실전화법원문/shots'));
const before = process.argv.includes('--before');
const phase = before ? 'before' : 'after';
const origin = 'http://127.0.0.1', url = origin + '/members/wiki/';
const files = new Map();
const mime = {html:'text/html; charset=utf-8',js:'application/javascript',css:'text/css',
  woff2:'font/woff2',svg:'image/svg+xml',png:'image/png',webmanifest:'application/manifest+json'};

async function local(route) {
  const req = route.request(), u = new URL(req.url());
  assert.ok(req.method()==='GET' && u.origin===origin && !u.pathname.includes('..'));
  const file = u.pathname.slice(1).replace(/\/$/,'/index.html');
  if (/^assets\/(auth-config|pa-client|pwa)\.js$/.test(file))
    return route.fulfill({contentType:mime.js,body:''});
  assert.match(file,/^(members\/wiki\/index\.html|assets\/((signup-policy|site-nav|wiki-member)\.js|[\w./-]+\.(css|svg|woff2|png))|manifest\.webmanifest)$/);
  if (!files.has(file)) files.set(file,before
    ? execFileSync('git',['show','5e20e0e:'+file],{cwd:root}) : fs.readFileSync(path.join(root,file)));
  return route.fulfill({contentType:mime[file.split('.').pop()],body:files.get(file)});
}

function simulate() {
  const mode = new URLSearchParams(location.search).get('mode');
  const rows = [
    ['첫 통화에서 상담 약속 잡기',
      '<p>안녕하세요, 고객님. 지난번에 문의하신 내용을 정리해서 연락드렸습니다. 지금 잠깐 통화 괜찮으실까요?</p>'+
      '<h3>통화가 가능할 때</h3><blockquote>“어떤 점이 가장 궁금하셨어요? 먼저 그 부분부터 짚어 보고, 조금 더 시간이 필요한 내용은 편하신 날에 함께 살펴보면 어떨까요?”</blockquote>'+
      '<h3>지금은 바쁘다고 할 때</h3><p>네, 괜찮습니다. 제가 다시 연락드릴게요. 오늘 오후와 내일 오전 중 어느 쪽이 더 편하세요?</p>'+
      '<p><strong>마무리</strong><br>그럼 말씀하신 시간에 맞춰 연락드리겠습니다. 시간 내주셔서 감사합니다.</p>'],
    ['상담을 시작할 때 건네는 질문','<p>오늘 꼭 확인하고 싶은 한 가지가 있다면 어떤 점일까요?</p><p>말씀해 주신 순서대로 하나씩 살펴보겠습니다.</p>'],
    ['기존 보장 내역 함께 살펴보기','<p>지금 가지고 계신 증권에서 궁금한 부분을 같이 찾아볼까요? 먼저 자주 헷갈리는 두 항목부터 짚어 드릴게요.</p>'+
      '<table><thead><tr><th>확인할 항목</th><th>고객에게 건넬 질문</th></tr></thead><tbody><tr><td>납입 기간</td><td>보험료는 언제까지 내는 것으로 기억하세요?</td></tr><tr><td>보장 기간</td><td>언제까지 보장을 받고 싶으세요?</td></tr></tbody></table>'+
      '<p>두 날짜를 나란히 적어 두면 다음에 증권을 보실 때 찾기 쉬우실 거예요.</p>'],
    ['보험료가 부담된다고 할 때','<p>매달 내는 금액이 가장 걱정되시는군요. 어느 정도가 편하실지 먼저 이야기해 볼까요?</p>'],
    ['가족과 상의하고 싶다고 할 때','<p>가족분과 천천히 이야기 나눠 보세요. 함께 보실 수 있도록 오늘 나온 질문을 정리해 드릴까요?</p>'],
    ['다른 상품과 비교를 원할 때','<p>비교하고 싶은 항목을 알려 주시면 그 순서대로 같이 확인해 볼게요.</p>'],
    ['결정을 미루는 고객에게 답하기','<p>지금 결정하지 않으셔도 괜찮습니다. 더 알아보고 싶은 내용이 있으실까요?</p>'],
    ['보험금 청구 서류 안내하기','<p>필요한 서류 이름을 하나씩 확인해 볼게요. 메모하기 편하실 때 말씀해 주세요.</p>'],
    ['상담을 마치며 내용 정리하기','<p>오늘 함께 확인한 내용을 짧게 정리해 볼게요. 빠뜨린 질문이 있으면 말씀해 주세요.</p>'],
    ['다음 상담 일정 정하기','<p>다음에 뵐 때는 어떤 내용을 먼저 살펴볼까요? 가능하신 날짜와 시간을 알려 주세요.</p>'],
    ['계약 후 안부 전화하기','<p>안녕하세요, 지난번에 보내 드린 자료는 잘 받으셨나요? 읽어 보시면서 궁금한 점이 있으셨을까요?</p>'],
    ['소개해 준 고객에게 감사 전하기','<p>좋은 인연을 이어 주셔서 감사합니다. 궁금한 일이 있으시면 언제든 편하게 연락해 주세요.</p>']
  ].map(([title,body_html],i)=>({key:i===6?'결정-유보':'talk-'+String(i+1).padStart(2,'0'),title,body_html}));
  if(mode==='long') {
    rows[0].title='긴제목'.repeat(24)+'<b>제목</b>';
    rows[0].body_html='<script>금지어</script><p onclick="alert()">ABC 상담</p><a href="#talk-03">표</a>'+
      '<pre>'+'가'.repeat(100)+'</pre><table><tr>'+'<td>긴 표의 항목</td>'.repeat(8)+'</tr></table>';
    rows[1].body_html='';
  }
  const session = mode==='out' ? null : {user:{id:'demo'},access_token:'demo'};
  const profile = {name:'모의',phone:'01000000000',branch:'188본부',consent_at:'demo',
    status:['pending','incomplete','suspended'].includes(mode)?mode:'active',profile_done:mode!=='incomplete'};
  const listeners = new Set();
  const t = window.trial = {queries:[],clicks:[],copies:[],mode,rows,
    logout(){listeners.forEach(cb=>cb('SIGNED_OUT',null));}};
  window.PA_AUTH = {url:location.origin,anonKey:true};
  if (session) localStorage.setItem('sb-127-auth-token',JSON.stringify(session));
  window.paClient = async()=>window.PA_SB;
  window.PA_SB = {
    auth:{getSession:async()=>({data:{session}}),onAuthStateChange(cb) {
      listeners.add(cb);return {data:{subscription:{unsubscribe:()=>listeners.delete(cb)}}};
    }},
    rpc(name) {
      const reply = name==='my_profile' ? {data:[profile]} : {data:null};
      reply.setHeader = ()=>t.mode==='profile-error'?{error:true}:reply;
      return reply;
    },
    from(table) {return {
      select(cols){this.cols=cols;return this;},eq(){return this;},
      async order(key){
        if(table==='branches') return {data:[{no:'188'}]};
        t.queries.push([table,this.cols,key]);
        if(t.mode==='hold') await new Promise(resolve=>{t.resume=resolve;});
        if(t.mode==='error') return {error:true};
        return {data:t.mode==='empty'?[]:t.mode==='few'?rows.slice(0,2):t.mode==='one'?rows.slice(0,1):rows};
      }
    };}
  };
  Object.defineProperty(navigator,'clipboard',{value:{async writeText(s) {
    if(t.failCopy) throw Error('denied');
    t.copies.push(s);
  }}});
  document.execCommand = ()=>false;
  document.addEventListener('click',e=>{
    const action=e.target.closest('a,button,summary');
    if(action && e.isTrusted)t.clicks.push(action.textContent.trim());
  },true);
}

async function measure(page) {
  return page.evaluate(()=>{
    const box = s=>{
      const el=document.querySelector(s);
      if(!el || !el.checkVisibility())return null;
      const rect=el.getBoundingClientRect();
      return Object.fromEntries(['x','y','width','height','bottom'].map(k=>[k,Math.round(rect[k])]));
    };
    const fields={logo:'.g-logo',main:'#main',title:'h1',note:'#wm-msg',toc:'.wm-contents summary',
      search:'#wm-search',firstLink:'.wm-contents a:not([hidden])',first:'.qa-section:not([hidden])',
      heading:'.qa-section:not([hidden]) h2',paragraph:'.qa-section:not([hidden]) p',quote:'blockquote',
      third:'#talk-03',table:'table',copy:'.qa-section:not([hidden]) .wm-copy',thirdCopy:'#talk-03 .wm-copy',
      linkedHeading:'#결정-유보 h2'};
    const visible = sel=>[...document.querySelectorAll(sel)].filter(el=>{
      const b=el.getBoundingClientRect(), hit=y=>el.contains(document.elementFromPoint(b.x+b.width/2,y));
      return b.width && b.y>=0 && b.bottom<=innerHeight && hit(b.y+1) && hit(b.bottom-1);
    }).length;
    return {overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,
      scroll:Math.round(scrollY),clicks:trial.clicks.slice(),links:visible('.wm-contents a'),copies:visible('.wm-copy'),
      ...Object.fromEntries(Object.entries(fields).map(([k,s])=>[k,box(s)]).filter(([,v])=>v))};
  });
}

function launch() {
  return chromium.launch({channel:'chrome',headless:true,executablePath:process.env.CHROME_LOCAL,
    env:{PATH:process.env.PATH,HOME:process.env.TMPDIR,TMPDIR:process.env.TMPDIR,LANG:'ko_KR.UTF-8'},
    args:['--disable-background-networking','--disable-component-update','--disable-sync','--disable-extensions',
      '--disable-gpu','--disable-crash-reporter','--disable-crashpad','--no-zygote','--single-process','--no-pings',
      '--use-mock-keychain','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND']});
}

async function noScript(width,height) {
  const browser=await launch();
  try {
    const plain=await browser.newContext({viewport:{width,height},javaScriptEnabled:false,serviceWorkers:'block'});
    await plain.route('**/*',local);
    const fallback=await plain.newPage();
    await fallback.goto(url);
    assert.ok(await fallback.locator('noscript .qa-member-note a').isVisible());
    assert.ok(await fallback.locator('#wm-search').isHidden());
    return await layout(fallback,'자바스크립트 끔');
  } finally {await browser.close();}
}

async function run(width,height) {
  const browser=await launch();
  try {
    const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:width<600,
      hasTouch:width<600,locale:'ko-KR',timezoneId:'Asia/Seoul',serviceWorkers:'block',reducedMotion:'reduce'});
    const errors=[];
    await context.route('**/*',async route=>{try {await local(route);}catch(e){errors.push(e.message);await route.abort();}});
    await context.addInitScript(simulate);
    const page=await context.newPage(), loc=s=>page.locator(s).first();
    page.setDefaultTimeout(4500);
    page.on('pageerror',e=>errors.push(e.message));
    const result={width,height,browser:browser.version(),checks:{}};
    async function settle() {
      await page.evaluate(async()=>{
        await document.fonts.ready;
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      });
    }
    async function shot(name) {
      if(width>600)await page.mouse.move(0,0);
      await settle();
      await page.screenshot({path:path.join(output,phase+'-'+name+'-'+width+'.png'),animations:'disabled'});
      result[name]=await measure(page);
      if(!before)result.checks[name]=await layout(page,name);
    }
    async function go(mode='',selector='.qa-section',hash='') {
      await page.goto(url+(mode?'?mode='+mode:'')+hash);
      await loc(selector).waitFor();
      await settle();
    }
    const press=sel=>width<600?loc(sel).tap():loc(sel).click();
    await go();
    await shot('home');
    if(before) {
      await press('.wm-contents summary');
      await shot('contents');
    }
    await press('.wm-contents a[href="#talk-03"]');
    await shot('read');
    if(before) {
      await go('link','.qa-section','#'+encodeURIComponent('결정-유보'));
      await shot('link');
      if(width<=1100) {
        await go('one');
        await press('#pa-nav-toggle');
        await shot('menu');
      }
    } else await check({page,loc,go,press,shot,settle,result});
    for(const [mode,selector] of [['few','.qa-section'],['error','#wm-msg button'],['out','#wm-msg a'],
      ['pending','#wm-msg a'],['empty','#wm-msg']]) {
      await go(mode,selector);
      await shot(mode);
      if(!before) {
        if(mode!=='few')assert.ok(await loc('#wm-contents').isHidden());
        if(mode==='few')assert.equal(result.few.links,2);
        if(mode==='empty')assert.equal(await loc('#wm-msg').innerText(),'현재 표시할 자료가 없습니다.');
        if(mode==='out'||mode==='pending') {
          assert.equal(await loc('#wm-msg a').getAttribute('href'),'/members/#'+(mode==='out'?'login':'home'));
          assert.deepEqual(await page.evaluate(()=>trial.queries),[]);
        }
        if(mode==='error') {
          await page.evaluate(()=>trial.mode='ok');
          await press('#wm-msg button');
          await loc('.qa-section').waitFor();
          assert.equal(await page.locator('#wm-links a').count(),12);
        }
      }
    }
    if(!before)result.checks.noscript=await noScript(width,height);
    assert.deepEqual(errors,[]);
    console.log(width,phase,'목차',result.home.links,'복사',result.home.copies,'검사',Object.keys(result.checks).length);
    return result;
  } finally {await browser.close();}
}

(async()=>{
  fs.mkdirSync(output,{recursive:true});
  const results=await Promise.all([[1440,900],[1024,768],[390,844]].map(size=>run(...size)));
  fs.writeFileSync(path.join(output,phase+'-metrics.json'),JSON.stringify(results,null,2)+'\n');
})().catch(error=>{console.error(error);process.exitCode=1;});

// 화면에 렌더링된 글자·입력 예시·목차 번호와 가장 가까운 불투명 바탕의 상대 휘도를 비교한다.
async function layout(page,name) {
  const report=await page.evaluate(()=>{
    const shown=el=>el.checkVisibility({opacityProperty:true,visibilityProperty:true});
    const controls=[...document.querySelectorAll('a[href],button,input,summary')].filter(shown);
    const small=controls.filter(el=>el.offsetWidth<44||el.offsetHeight<44)
      .map(el=>[el.id||el.className||el.innerText,el.offsetWidth,el.offsetHeight]);
    const lum=color=>{
      const [r,g,b]=color.match(/[\d.]+/g).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
      return .2126*r+.7152*g+.0722*b;
    };
    let minimum=Infinity,weakest;
    for(const el of document.body.querySelectorAll('*')) {
      if(!shown(el)||el.closest('.sr')||(!el.placeholder&&![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())))continue;
      let bg=el;
      while(bg && getComputedStyle(bg).backgroundColor==='rgba(0, 0, 0, 0)')bg=bg.parentElement;
      if(!bg)continue;
      const back=lum(getComputedStyle(bg).backgroundColor);
      const modes=el.placeholder?['','::placeholder']:el.dataset.number?['','::before']:[''];
      for(const mode of modes) {
        const fg=lum(getComputedStyle(el,mode).color);
        const ratio=(Math.max(fg,back)+.05)/(Math.min(fg,back)+.05);
        if(ratio<minimum){minimum=ratio;weakest=(el.id||el.className||el.tagName)+mode;}
      }
    }
    const box=selector=>document.querySelector(selector).getBoundingClientRect();
    const width=document.documentElement.clientWidth;
    return {width,overflow:document.documentElement.scrollWidth-width,targets:controls.length,small,
      start:['.g-logo','#main','.wm-back','h1','.wm-layout'].map(s=>box(s).x),main:box('#main').width,
      columns:getComputedStyle(document.querySelector('.wm-layout')).gridTemplateColumns.split(' ').length,
      minContrast:Number(minimum.toFixed(2)),weakest};
  });
  const message=name+' '+JSON.stringify(report);
  assert.equal(report.overflow,0,message);
  assert.deepEqual(report.small,[],message);
  assert.ok(report.minContrast>=4.5,message);
  assert.equal(report.main,Math.min(1168,report.width-32),message);
  assert.equal(new Set(report.start).size,1,message);
  return report;
}

async function check({page,loc,go,press,shot,settle,result}) {
  const {width,height,home,read,checks}=result;
  const input=loc('#wm-search'), count=sel=>page.locator(sel).count();
  const fresh=()=>page.evaluate(()=>trial.queries);
  const query=['wiki_member_sections','key,title,body_html','key'];
  const active=()=>loc('#wm-links [aria-current="location"]').getAttribute('href');
  const focused=selector=>page.evaluate(s=>document.activeElement.matches(s),selector);
  assert.deepEqual(await fresh(),[query]);
  assert.equal(checks.home.columns,width<=820?1:2);
  assert.equal(home.paragraph.width,width===390?326:640);
  assert.equal(home.quote.width,home.paragraph.width);
  assert.equal(home.table.width,home.paragraph.width);
  assert.ok(home.links>=3 && home.copies>=1 && home.search.bottom<height && home.copy.bottom<height);
  assert.deepEqual(read.clicks,['기존 보장 내역 함께 살펴보기']);
  assert.ok(read.third.y>=home.main.y && read.thirdCopy.bottom<height);
  assert.ok(await focused('#talk-03 h2'));
  assert.equal(await active(),'#talk-03');
  const original=await loc('#talk-03 .wm-body').innerText();
  assert.match(original,/납입 기간\t보험료/);
  await press('#talk-03 .wm-copy');
  await shot('copy');
  assert.deepEqual(result.copy.clicks,[...read.clicks,'원문 복사']);
  assert.deepEqual(await page.evaluate(()=>trial.copies),[original]);
  assert.match(await loc('#talk-03 .wm-copy').innerText(),/복사 완료/);
  if(width===390) {
    assert.equal(await input.isVisible(),false);
    await press('#talk-03 .wm-return');
    assert.ok(await focused('.wm-contents summary'));
    await press('#wm-more');
    assert.equal(await count('#wm-links a:visible'),12);
    assert.ok(await focused('#wm-links li:nth-child(4) a'));
    await shot('contents');
    await press('#wm-more');
    assert.equal(await count('#wm-links a:visible'),3);
    await press('#wm-more');
    await press('#wm-links li:last-child a');
    await settle();
    assert.equal(await active(),'#talk-12');
    await press('#talk-12 .wm-return');
    await settle();
    assert.equal(await active(),'#talk-12');
    assert.equal(await count('#wm-links a:visible'),12);
  } else {
    await press('#wm-links li:last-child a');
    await shot('contents');
    assert.equal(await active(),'#talk-12');
    assert.ok(result.contents.toc.y>=home.main.y && result.contents.search.bottom<=height);
    assert.ok(await loc('#talk-12 h2').evaluate(el=>el.getBoundingClientRect().top>=65));
  }
  await go('filter');
  await press('.wm-contents summary');
  await shot('collapsed');
  assert.ok(await input.isHidden());
  await press('.wm-contents summary');
  await input.fill('보험료');
  await shot('filter');
  assert.equal(await loc('#wm-count').innerText(),'검색 결과 2개');
  assert.equal(await count('#wm-links a:visible'),2);
  assert.equal(await count('.qa-section:visible'),2);
  assert.equal(await loc('#talk-03 .wm-body').innerText(),original);
  assert.ok(await page.evaluate(()=>!CSS.highlights||CSS.highlights.get('wm-match')?.size>=3));
  await input.fill('  기존   납입  ');
  assert.equal(await count('.qa-section:visible'),1);
  assert.equal(await active(),'#talk-03');
  await input.press('Escape');
  assert.equal(await count('.qa-section:visible'),12);
  await input.fill('없는검색어');
  await shot('no-match');
  assert.ok(await loc('#wm-empty').isVisible());
  assert.equal(await count('.qa-section:visible'),0);
  await press('#wm-reset');
  assert.ok(await focused('#wm-search'));
  assert.equal(await input.inputValue(),'');
  await input.fill('상담');
  await press('#wm-clear');
  assert.equal(await count('.qa-section:visible'),12);
  await input.fill('마무리');
  await input.press('Enter');
  assert.ok(await focused('#talk-01 h2'));
  await page.keyboard.press('Tab');
  assert.ok(await focused('#talk-01 .wm-copy'));
  await page.keyboard.press('Enter');
  assert.ok(await focused('#talk-01 .wm-copy'));
  assert.deepEqual(await page.evaluate(()=>trial.copies),[await loc('#talk-01 .wm-body').innerText()]);
  assert.equal(new URL(page.url()).search,'?mode=filter');
  assert.deepEqual(await fresh(),[query]);
  await page.evaluate(()=>trial.failCopy=true);
  await press('#talk-01 .wm-copy');
  await shot('copy-denied');
  assert.match(await loc('#talk-01 .wm-status').innerText(),/직접 복사/);
  assert.match(await page.evaluate(()=>getSelection().toString()),/마무리/);
  assert.equal(await page.evaluate(()=>trial.copies.length),1);
  await page.evaluate(()=>trial.logout());
  await loc('#wm-msg button').waitFor();
  assert.equal(await input.inputValue(),'');
  assert.equal(await count('.qa-section,#wm-links li'),0);
  assert.ok(await input.isHidden());
  assert.ok(await page.evaluate(()=>!CSS.highlights?.has('wm-match')));
  await go('link','.qa-section','#'+encodeURIComponent('결정-유보'));
  await page.waitForFunction(()=>document.activeElement.matches('#결정-유보 h2'));
  assert.equal(await active(),'#'+encodeURIComponent('결정-유보'));
  await shot('link');
  assert.ok(result.link.linkedHeading.y>=home.main.y && result.link.linkedHeading.bottom<=height);
  await page.evaluate(()=>location.hash='talk-03');
  await page.waitForFunction(()=>document.activeElement.matches('#talk-03 h2'));
  await go('hold','#wm-msg');
  await page.waitForFunction(()=>!!trial.resume);
  await page.evaluate(()=>{trial.logout();trial.resume();});
  await settle();
  assert.equal(await count('.qa-section,#wm-links li'),0);
  assert.match(await loc('#wm-msg').innerText(),/로그인 정보가 바뀌었습니다/);
  for(const mode of ['suspended','incomplete','profile-error']) {
    await go(mode,mode==='profile-error'?'#wm-msg button':'#wm-msg a');
    assert.deepEqual(await fresh(),[]);
    assert.ok(await input.isHidden());
    if(mode==='incomplete'){
      await loc('.pa-signup-guide').waitFor();
      assert.equal(await loc('#wm-msg a').getAttribute('href'),'/members/#signup');
    }
  }
  await go('one');
  assert.equal(await count('#wm-links a:visible'),1);
  assert.ok(await loc('#wm-more').isHidden());
  if(width<=1100) {
    await press('#pa-nav-toggle');
    await shot('menu');
    await page.keyboard.press('Escape');
    assert.ok(await loc('#pa-nav-menu').isHidden());
  }
  await go('long');
  await shot('long');
  assert.equal(await count('.wm-body [onclick],.wm-body script,.wm-section-head h2 b'),0);
  assert.ok(await loc('#talk-02 .wm-copy').isHidden());
  assert.ok(await loc('.wm-body table').evaluate(el=>el.scrollWidth>el.clientWidth));
  const wide=loc('.wm-body table');
  await wide.focus();
  await page.keyboard.press('ArrowRight');
  await page.waitForFunction(()=>document.querySelector('.wm-body table').scrollLeft>0);
  await input.fill('금지어');
  assert.equal(await count('.qa-section:visible'),0);
  await input.fill('abc');
  assert.equal(await count('.qa-section:visible'),1);
  if(width===390) {
    await go('resize');
    for(const w of [320,360,370,371,414,620,720,721,768,820,821,920,1000,1100,1101,1150,1151,1280,1920]) {
      await page.setViewportSize({width:w,height:w===920?540:800});
      await settle();
      const metrics=checks[w]=await layout(page,'폭 '+w);
      assert.equal(metrics.columns,w<=820?1:2);
      const body=await loc('.wm-body').boundingBox();
      assert.ok(body.width<=640);
    }
    await page.setViewportSize({width,height});
  }
}
