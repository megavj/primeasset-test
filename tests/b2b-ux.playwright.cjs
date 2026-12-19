// NODE_PATH=$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules node tests/b2b-ux.playwright.cjs
// 테스트 전용. 모든 요청은 오프라인 브라우저 안에서 처리하며 인증 설정·SDK·서비스워커를 읽지 않는다.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const shots = path.join(root, '../shots');
const origin = 'http://127.0.0.1';
const url = origin + '/members/b2b/';
const day = '2026-12-19T09:12:00+09:00';
const baseline=process.argv.includes('--baseline');
function asset(file) {
  if (baseline) return require('node:child_process').execFileSync('git',['show','aef062c:'+file],{cwd:root});
  return fs.readFileSync(path.join(root,file));
}

function mock() {
  const owner = 'mock-owner';
  const rows = ['한빛정밀','한빛테크','한빛에너지','대한한빛산업','누리기계','동명기술','공시상사'].map((corp_name,i) =>
    ({corp_name, corp_code:'0009000'+(i+1), stock_code:i < 2 ? '09999'+(i+1) : null}));
  const company = {corp_name:'한빛정밀(주)',corp_name_eng:'HANBIT PRECISION CO., LTD.',corp_cls:'K',
    ceo_nm:'김예시',stock_code:'099991',bizr_no:'0000000000',jurir_no:'0000000000000',adres:'경기도 수원시 영통구 예시로 12',
    induty_code:'264',est_dt:'20080327',acc_mt:'12',phn_no:'031-000-0000',hm_url:'www.hanbit.example'};
  const financials = {basis:'CFS',rcept_no:'20260301000001',
    years:[[2025,1862,210,154,2640,840,1800],[2024,1648,184,136,2380,820,1560],[2023,1520,197,152,2170,810,1360]]
      .map(([year,r,o,n,a,l,e])=>({year,revenue:r*1e8,operating_profit:o*1e8,net_profit:n*1e8,assets:a*1e8,
        liabilities:l*1e8,equity:e*1e8,debt_ratio:Math.round(1000*l/e)/10}))};
  const data = {company,financials,employees:{year:2025,count:326,tenure:8.4,salary:64200000},
    holders:{year:2025,items:[{name:'김예시',relation:'최대주주 본인',share:27.35,kind:'보통주'},
      {name:'한빛홀딩스',relation:'계열회사',share:14.2,kind:'보통주'},{name:'이예시',relation:'특수관계인',share:4.8,kind:'보통주'}]},
    disclosures:[{title:'분기보고서 (2026.09)',date:'20261113',rcept_no:'20261113000001'},
      {title:'단일판매ㆍ공급계약체결',date:'20260918',rcept_no:'20260918000001'},
      {title:'반기보고서 (2026.06)',date:'20260814',rcept_no:'20260814000001'}]};
  const customers = ['누리기계','동명기술','공시상사'].map((name,i)=>({
    id:'c'+i, owner, name, business_no:i===0?'000-00-00001':null,corp_code:i===2?'00090007':null,
    representative:['이예시','박예시','모예시'][i],region:i===0?'경기':'강원',industry:'제조업',business_entity:'법인',
    employees:12, opened_on:'2019-05-07', status:'등록',certifications:[],female:'unknown',seen_notice_ids:['n0'],
    confirmed_at:'2026-12-01T00:00:00Z',memo:'모의 내부 전용',next_contact_on:i===0?'2026-12-19':null
  }));
  const notices = ['[모의] 경기 기업 생산설비 교체 지원','[모의] 벤처기업 판로 개척 지원','[모의] 기술 교육 참여기업 모집'].map((title,i)=>{
    const deadline = '2026-12-'+(23+i);
    return {id:'n'+i,active:true,deadline,updated_at:'2026-12-19T09:12:00+09:00',data:{
      title, agency:'예시기관',field:'기술',period:'2026.12.01 ~ '+deadline.replaceAll('-','.'),
      url:'https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_0000'+i,
      regions:['경기'],cond:{confidence:'high',regions:i===2?[]:['경기'],region_basis:i===2?'unknown':'explicit',
        evidence:[{field:'regions',quote:'경기도 소재 기업'}],certs_required:i===1?['벤처기업']:[]}}};
  });
  const trial = window.trial = { calls:[], inserts:[], saves:[], copies:[], delay:0, fail:false, old:location.search.includes('old=1'), customers };
  if (trial.old) customers.forEach(c=>delete c.corp_code);
  Object.defineProperty(navigator, 'clipboard', {value:{async writeText(s){trial.copies.push(s)}}});
  const client = {
    auth:{getSession:async()=>({data:{session:{user:{id:owner}}}}),onAuthStateChange(cb){trial.logout=()=>cb('SIGNED_OUT',null)}},
    from(table) {
      return {
        select(s){this.columns=s;return this},order(){return this},eq(){return this},
        range:async function(){
          if (table==='b2b_customers' && this.columns.includes('corp_code') && trial.old)
            return {error:{code:'42703',message:'column b2b_customers.corp_code does not exist'}};
          return {data:table==='b2b_notices'?notices:table==='b2b_customers'?customers:[]};
        },
        insert(row){trial.inserts.push({table,row});this.row=row;return this},
        async single(){return {data:{...this.row,id:'draft'+trial.inserts.length}}}
      };
    },
    async rpc(name,args){
      trial.calls.push(name);
      if (name==='b2b_corp_search') return {data:rows};
      if (name==='b2b_corp_get' || name==='b2b_corp_poll') {
        if (name==='b2b_corp_get') trial.start=Date.now();
        if (Date.now()-trial.start<trial.delay) return {data:{status:'queued'}};
        const row=rows.find(r=>r.corp_code===args.p_corp_code);
        const info=row===rows[0]?data:{company:{corp_name:row.corp_name,ceo_nm:'이예시',induty_code:'264',
          adres:'경기도 용인시 예시로 1',bizr_no:row===rows[4]?'0000000001':''}};
        return {data:{status:'ready',fetched_at:'2026-12-19T00:12:00Z',data:info}};
      }
      if (name==='b2b_get_rrn') return {data:'0000000000000'};
      if (name==='b2b_list_rrn_masks') return {data:[]};
      if (name==='b2b_save_customer') {
        trial.saves.push(args);
        if (trial.fail) return {error:{code:'mock'}};
        return {data:{owner,id:args.customer_id,...args.fields}};
      }
      throw Error('unexpected mock call '+name);
    }
  };
  window.paClient=async()=>client;
  window.PA_SIGNUP={readProfile:async()=>({data:[{status:'active'}]}),loadBranches:async()=>[],
    resolveProfile:async(_,p)=>p,complete:()=>true};
}

async function example(width, dir) {
  const phone = width===390, height = phone?844:960;
  const browser=await chromium.launch({channel:'chrome',headless:true,executablePath:process.env.CHROME_PATH || undefined,
    env:{...process.env,HOME:dir,TMPDIR:dir},args:['--disable-background-networking','--disable-component-update',
    '--disable-sync','--no-pings','--disable-extensions','--no-default-browser-check','--disable-gpu','--disable-crash-reporter',
    '--no-zygote','--single-process','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND']});
  const stats={width,height,chrome:browser.version(),external:0,controls:0,small:0};
  try {
    const ctx=await browser.newContext({viewport:{width,height},isMobile:phone,hasTouch:phone,deviceScaleFactor:1,
      offline:true,serviceWorkers:'block',locale:'ko-KR',timezoneId:'Asia/Seoul',reducedMotion:'reduce'});
    await ctx.addInitScript(mock);
    await ctx.route('**/*',route=>{
      const u=new URL(route.request().url());
      if (u.origin!==origin) {stats.external++;return route.abort()}
      if (u.pathname==='/members/b2b/') {
        const body=asset('members/b2b/index.html').toString()
          .replace(/<script src="\/assets\/(?!b2b|site-nav)[^"]+" defer><\/script>/g,'')
          .replace(/<link rel="manifest"[^>]+>/,'').replace(/connect-src [^;]+;/,"connect-src 'none';");
        return route.fulfill({body,contentType:'text/html; charset=utf-8'});
      }
      if (!/^\/assets\/(?:b2b[\w.-]*\.js|site-nav\.js|[\w.-]+\.(?:css|svg)|fonts\/[\w/.-]+\.(?:css|woff2?))$/.test(u.pathname))
        return route.abort();
      if (u.pathname.startsWith('/assets/b2b')) return route.fulfill({body:asset(u.pathname.slice(1)),
        contentType:u.pathname.endsWith('.css')?'text/css':'application/javascript'});
      return route.fulfill({path:path.join(root,u.pathname)});
    });
    let taps,inputs,visit=0;
    const errors=[];
    const page=await ctx.newPage();
    page.setDefaultTimeout(4500);
    page.on('pageerror',e=>{errors.push(e.message);console.error(width,e.message)});
    await page.clock.install({time:new Date(day)});
    const $=q=>page.locator(q).first();
    const click=async q=>{taps++;await $(q)[phone?'tap':'click']()};
    const input=async(q,text)=>{inputs++;await $(q).fill(text)};
    const start=async(keep=false,old=false)=>{
      taps=inputs=0;
      if (visit && !keep) await page.evaluate(()=>{sessionStorage.clear();localStorage.clear()});
      await page.goto(url+'?trial='+(++visit)+(old?'&old=1':''));
      await page.waitForFunction(()=>window.B2BCore?.S.loaded && window.B2BCustomers?.customerStatus()==='ready');
      await page.evaluate(()=>document.fonts.ready);
    };
    const measure=async q=>$(q).evaluate(e=>{
      const r=e.getBoundingClientRect(),nav=document.querySelector('.g-nav').getBoundingClientRect().bottom;
      return {top:Math.round(r.top),bottom:Math.ceil(r.bottom),scroll:Math.max(0,Math.ceil(r.bottom-innerHeight)),visible:r.top>=nav-1 && r.bottom<=innerHeight+1};
    });
    const shot=async(name,fullPage=false)=>{
      await page.evaluate(()=>document.fonts.ready);
      const layout=await page.evaluate(()=>{
        const issues=[]; let total=0;
        for(const el of document.querySelectorAll('#b2-app :is(button,summary,input,select,textarea,a,[role="option"])')){
          if (el.disabled || el.closest('[hidden],.qa-sr')) continue;
          const hit=el.matches('input[type=checkbox],input[type=file]')?el.closest('label')||el:el;
          const r=hit.getBoundingClientRect();
          if (!r.width||!r.height||!el.checkVisibility()) continue;
          total++;
          if (Math.min(r.width,r.height)<43.99) issues.push([el.id||el.outerHTML.slice(0,70),r.width,r.height]);
        }
        return {issues,total,overflow:document.documentElement.scrollWidth-innerWidth};
      });
      stats.controls+=layout.total;stats.small+=layout.issues.length;
      const y=await page.evaluate(()=>scrollY);
      if (fullPage) await page.evaluate(()=>scrollTo(0,0));
      await page.screenshot({path:path.join(shots,name+'-'+width+'.png'),fullPage,animations:'disabled'});
      if (fullPage) await page.evaluate(y=>scrollTo(0,y),y);
      assert.equal(layout.overflow,0,name+' overflow');
      assert.deepEqual(layout.issues,[],name+' touch sizes '+JSON.stringify(layout.issues.slice(0,5)));
    };
    const search=async(name='한빛',i=0)=>{
      await click('#b2-corp-q');await input('#b2-corp-q',name);
      await $('#b2-corp-recent').waitFor({state:'hidden'});
      await click('#b2-corp-opt-'+i);
    };
    const card=async(...args)=>{await search(...args);await $('#b2-corp-name').waitFor()};
    const find=async()=>{await click('[data-corp=find]');await $('#b2-result-title').waitFor()};
    const count=async()=>Number(await $('#n-ok').textContent());
    const trial=()=>page.evaluate(()=>({inserts:window.trial.inserts.length,saves:window.trial.saves.length}));
    const values=()=>page.evaluate(()=>Object.fromEntries(['name','business_no','corporate_no','representative','address','employees','opened_on','certifications','region','revenue','female','products','representative_age','industry'].map(k=>[k,document.getElementById('bc-f-'+k).value])));
    const detail='#b2-list .b2-more-info > summary';
    const register='#b2-list [data-register-company]';
    const fields='#bc-f-name';
    const openDraft=async q=>{
      await click(q);await $(fields).waitFor();
      assert.deepEqual(await trial(),{inserts:0,saves:0});
      return values();
    };
    const save=async()=>{
      await click('#bc-save');await $('#bc-panel-support').waitFor();
      assert.match(await $('#bc-message').textContent(),/한빛정밀.*등록 완료/);
      assert.deepEqual(await trial(),{inserts:1,saves:1});
    };

    if (baseline) {
      await start();await card();
      stats.find=await measure('[data-corp=find]');stats.register=await measure('[data-corp=register]');
      await find();await click(detail);
      if (phone) await click('#b2-fold');
      await click('#b2-save-customer');await $('[data-confirm-import]').waitFor();
      const before=await values();
      stats.blank=[before.business_no,before.representative,before.address].filter(v=>!v).length;
      stats.early=(await trial()).inserts;
      await click('[data-confirm-import]');await click('#bc-save');await $('#bc-copy').waitFor();
      stats.actions={taps,inputs};stats.done=await measure('#bc-message');
      assert.equal(taps,phone?8:7);
      await start();await card();await find();const countBefore=await count();
      await click('[data-answer=yes]');const yes=await count();
      await click('[data-corp=register]');await $(fields).waitFor();await click('#bc-save');
      await $('#bc-copy').waitFor();await click('#bc-tab-support');
      stats.card=[countBefore,yes,Number((await $('#bc-match-info').textContent()).match(/신청 검토 (\d+)건/)[1])];
      await shot('00-before-answer',true);
      await start();await card();await click('[data-corp=toggle]');await $('#b2-customer-select').selectOption('c0');
      const text=await $('#b2-find-area').innerText();
      stats.names=['한빛정밀','누리기계'].filter(name=>text.includes(name));
      await shot('00-before-switch',true);
      assert.deepEqual(errors,[]);assert.equal(stats.external,0);
      return stats;
    }
    await start();await shot('01-home');
    await card();
    stats.find=await measure('[data-corp=find]');stats.register=await measure('[data-corp=register]');
    assert.ok(stats.find.visible && stats.register.visible);
    await shot('02-card');
    await find();
    assert.ok(await $('#b2-corp-body').isHidden());
    stats.title=await measure('#b2-result-title');stats.firstNotice=await measure('#b2-list .b2-title');
    assert.ok(stats.title.visible && stats.firstNotice.visible);
    await shot('03-results');
    await click(detail);
    await $(register).evaluate(el=>el.scrollIntoView({block:'center'}));
    await shot('04-notice');
    const initial=await openDraft('#b2-result-register #b2-save-customer');
    assert.equal(initial.opened_on,'');assert.equal(initial.employees,'326');
    assert.deepEqual([initial.business_no,initial.representative,initial.address],['0000000000','김예시','경기도 수원시 영통구 예시로 12']);
    await shot('05-draft',true);
    await save();
    stats.actions={taps,inputs};assert.deepEqual(stats.actions,{taps:6,inputs:1});
    stats.done=await measure('#bc-message');
    assert.ok(stats.done.visible && (await measure('#bc-tab-support')).visible && (await measure('#bc-tab-meeting')).visible);
    await shot('06-done');
    const savedValues=()=>page.evaluate(()=>window.trial.saves.at(-1).fields);
    await click('#b2-tab-find');
    assert.match(await $('#b2-corp-match').innerText(),/공시 회사코드 일치/);

    // 공시에서 시작한 세 경로와 공고 자체의 답 입력을 각각 확인한다.
    for(const source of ['card','conditions','notice']) {
      await start();await card();await find();
      const before=await count();
      if (source==='card') await shot('07-question',true);
      if (source==='notice') {
        await click('#b2-list [data-cert="벤처기업"]');
        await $('#b2-list .b2-question-value select').selectOption('yes');
        await click('#b2-list .b2-question-value [type=submit]');
      } else await click('#b2-questions [data-answer=yes]');
      const yes=await count();
      if (source==='card') await shot('08-yes',true);
      if (source==='notice') await click(detail);
      const draft=await openDraft({card:'[data-corp=register]',conditions:'#b2-save-customer',notice:register}[source]);
      assert.deepEqual(draft,{...initial,certifications:'벤처기업'});
      if (source==='card') await shot('09-answers',true);
      await save();
      const written=await savedValues();
      assert.equal(written.employees,326);assert.deepEqual(written.certifications,['벤처기업']);assert.equal(written.opened_on,null);
      const match=await $('#bc-match-info').textContent();
      stats[source]=[before,yes,Number(match.match(/신청 검토 (\d+)건/)[1])];
      assert.deepEqual(stats[source],[1,2,2]);
      if (source==='card') await shot('10-after-yes');
    }

    // 변경한 숫자와 선택값은 등록 화면에서 바꾸거나 뺄 수 있다.
    await start();await card();await find();
    if (phone) await click('#b2-fold');
    await input('#f-emp','0');await click('#b2-advanced summary');
    await input('#f-products','금형');await input('#f-rev','2.15');await input('#f-ceo','52');
    await $('#f-female').selectOption('no');await $('#f-region').selectOption('충북');
    await click('#f-certs label');await click('#f-want label');
    const edited=await openDraft('[data-corp=register]');
    assert.deepEqual(edited,{...initial,employees:'0',products:'금형',revenue:'215000000',representative_age:'52',female:'no',region:'충북',certifications:'벤처기업'});
    await click('[data-omit=certifications]');await save();
    assert.deepEqual((await savedValues()).certifications,[]);
    assert.equal((await savedValues()).employees,0);

    // 상세에서 바로 등록하는 경로도 같은 횟수와 초안인지 확인한다.
    await start();await card();await find();await click(detail);
    assert.deepEqual(await openDraft(register),initial);await save();
    stats.noticeTaps=taps;assert.equal(taps,6);

    await start();await card();await click('[data-corp=toggle]');
    assert.ok(await $('[data-corp=register]').isVisible());
    await $('#b2-customer-select').selectOption('c0');
    const visibleText=await $('#b2-find-area').innerText();
    stats.names=['한빛정밀','누리기계'].filter(name=>visibleText.includes(name));
    assert.deepEqual(stats.names,['누리기계']);
    assert.equal(await $('#b2-corp-q').inputValue(),'');
    assert.equal(await $('#b2-corp-card').textContent(),'');
    assert.equal((await $('#b2-result-title').innerText()).trim(),'누리기계 지원사업 3건');
    await shot('11-switched',true);
    await click('#b2-questions [data-answer=yes]');
    if (phone) await click('#b2-fold');
    page.once('dialog',d=>d.dismiss());
    await $('#b2-customer-select').selectOption('c1');
    assert.equal(await $('#b2-customer-select').inputValue(),'c0');
    assert.equal(await count(),2);
    page.once('dialog',d=>d.accept());
    await $('#b2-customer-select').selectOption('c1');
    assert.equal(await $('#b2-customer-select').inputValue(),'c1');
    assert.equal(await $('#f-certs :checked').count(),0);
    assert.equal(await $('#b2-question-status').textContent(),'');

    // 이름만 일치하면 안내만, 번호 또는 공시코드가 하나만 일치하면 명시적으로 열기.
    await start();await card('동명');
    assert.ok(await $('#b2-corp-match summary').isVisible());
    assert.equal(await $('[data-corp=open]').count(),0);
    await click('#b2-corp-match summary');await shot('12-candidate');
    await card('공시');assert.match(await $('#b2-corp-match').innerText(),/공시 회사코드 일치/);
    await card('누리');assert.match(await $('#b2-corp-match').innerText(),/사업자번호 일치/);
    await shot('13-existing');
    await click('[data-corp=open]');await $('#bc-panel-support').waitFor();
    assert.equal(await $('.bc-detail-title h3').innerText(),'누리기계');
    await click('#bc-tab-company');
    await click('[data-action=copy-all]');
    const copied=await page.evaluate(()=>trial.copies[0]);
    assert.match(copied,/누리기계/);assert.doesNotMatch(copied,/대표 주민번호|000000-0000000|메모|모의 내부 전용/);
    stats.copyFields=copied.split('\n').length;assert.equal(stats.copyFields,28);
    await shot('19-copy');
    await click('[aria-label="대표 주민번호 복사"]');await click('[aria-label="메모 복사"]');
    assert.deepEqual(await page.evaluate(()=>trial.copies.slice(1)),['000000-0000000','모의 내부 전용']);
    assert.deepEqual(await trial(),{inserts:0,saves:0});
    await click('#bc-tab-meeting');await shot('14-meeting');
    await page.evaluate(()=>{window.print=()=>{trial.printed=document.getElementById('b2-report').innerText}});
    await click('[data-section=sheet] summary');await click('[data-rep-print]');
    const printed=await page.evaluate(()=>trial.printed);
    assert.match(printed,/대표와 보는 한 장/);assert.doesNotMatch(printed,/대표 주민번호|000000-0000000|모의 내부 전용/);

    await start(false,true);await card('누리');
    assert.match(await $('#b2-corp-match').innerText(),/사업자번호 일치/);
    await card();await openDraft('[data-corp=register]');await save();
    assert.equal(await page.evaluate(()=>Object.hasOwn(trial.inserts[0].row,'corp_code')),false);
    await click('#b2-tab-find');assert.match(await $('#b2-corp-match').innerText(),/공시 회사코드 일치/);

    // 공시를 쓰지 않고 직접 입력해도 초안을 여는 시점에는 저장하지 않는다.
    await start();await click('#b2-advanced summary');
    await input('#f-name','직접 입력 회사');await input('#f-emp','13');await click('#f-certs label');
    await $('#f-est').fill('2020-07');
    const direct=await openDraft('#b2-save-customer');
    assert.deepEqual([direct.name,direct.employees,direct.certifications,direct.opened_on,direct.business_no],
      ['직접 입력 회사','13','벤처기업','','']);
    assert.match(await $('[data-evidence=opened_on]').textContent(),/2020-07/);
    await click('[data-action=back]');assert.deepEqual(await trial(),{inserts:0,saves:0});

    await start();for(let i=0;i<4;i++) await card('한빛',i);
    assert.ok(await $('#b2-corp-list').isHidden());
    await start(true);
    await click('#b2-corp-q');assert.equal(await page.locator('#b2-corp-list li').count(),3);
    await shot('15-recent');
    await click('#b2-corp-opt-1');await $('#b2-corp-name').waitFor();
    stats.recent={taps,inputs};assert.deepEqual(stats.recent,{taps:2,inputs:0});
    const cache=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('pa-b2b-recent-v1')));
    assert.deepEqual(cache.rows.map(r=>r.corp_code),['00090003','00090004','00090002']);
    assert.ok(cache.rows.every(r=>Object.keys(r).length===2));
    assert.equal(await page.evaluate(()=>localStorage.length),0);
    const popup=ctx.waitForEvent('page');
    await page.evaluate(u=>{window.open(u,'_blank')},url);
    const next=await popup;await next.locator('#b2-corp-q').waitFor({timeout:4500});
    assert.equal(await next.evaluate(()=>sessionStorage.getItem('pa-b2b-recent-v1')),null);
    await next.close();
    await click('#b2-corp-q');await click('#b2-corp-forget');
    assert.equal(await page.evaluate(()=>sessionStorage.getItem('pa-b2b-recent-v1')),null);
    await card('누리');
    await Promise.all([page.waitForEvent('load'),page.evaluate(()=>trial.logout())]);
    assert.equal(await page.evaluate(()=>sessionStorage.getItem('pa-b2b-recent-v1')),null);

    // 실패 시 입력 위치와 초안을 유지하고, 재시도 때 같은 임시 고객을 사용한다.
    await start();await card();await openDraft('[data-corp=register]');
    await input('#bc-f-business_no','1');await click('#bc-save');
    assert.deepEqual(await trial(),{inserts:0,saves:0});
    await input('#bc-f-business_no',initial.business_no);
    await page.evaluate(()=>{trial.fail=true});await click('#bc-save');
    assert.equal(await $(fields).inputValue(),initial.name);
    assert.doesNotMatch(await $('#bc-message').textContent(),/완료/);
    assert.ok((await measure('#bc-save')).visible);
    await shot('16-failed');
    await page.evaluate(()=>{trial.fail=false});await click('#bc-save');
    await $('#bc-panel-support').waitFor();
    assert.deepEqual(await trial(),{inserts:1,saves:2});

    // 진행 중 전환, 직접 입력, 실제 10초 대기 후 완료.
    await start();await page.evaluate(()=>{trial.delay=60000});await search();
    await $('#b2-customer-select').selectOption('c0');
    await page.clock.fastForward(41000);
    assert.equal(await $('#b2-corp-live').textContent(),'');
    assert.ok(await $('#b2-corp-retry').isHidden());
    assert.equal(await $('#f-name').inputValue(),'누리기계');
    await search();await page.clock.fastForward(10100);
    await $('#b2-corp-manual').waitFor();
    await shot('17-wait');
    await click('#b2-corp-manual');
    await input('#f-emp','17');
    await page.evaluate(()=>{trial.delay=0});await page.clock.fastForward(43000);
    assert.ok(await $('#b2-corp-card').isHidden());assert.equal(await $('#f-emp').inputValue(),'17');
    assert.equal(await $('#f-name').inputValue(),'한빛정밀');
    await shot('18-manual');
    await start();await page.evaluate(()=>{trial.delay=10000});await search();
    await $('#b2-corp-name').waitFor({timeout:15500});
    stats.wait=await page.evaluate(()=>({ms:Date.now()-trial.start,polls:trial.calls.filter(n=>n==='b2b_corp_poll').length}));
    assert.equal(stats.wait.polls,7);
    assert.ok(await $('#b2-corp-manual').isHidden());
    assert.deepEqual(errors,[]);assert.equal(stats.external,0);
    return stats;
  } finally {await browser.close()}
}

(async()=>{
  fs.mkdirSync(shots,{recursive:true});
  const dir=fs.mkdtempSync(path.join(shots,'.trial-'));
  process.env.TMPDIR=dir;
  try {
    const results=await Promise.allSettled([390,1280].map(width=>example(width,dir)));
    for(const r of results) {
      if(r.status==='rejected') {console.error(r.reason);process.exitCode=1}
      else console.log(JSON.stringify(r.value));
    }
  } finally {fs.rmSync(dir,{recursive:true,force:true})}
})().catch(e=>{console.error(e);process.exitCode=1});
