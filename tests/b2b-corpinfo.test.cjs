const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const lib = require('../assets/b2b-corpinfo.js');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const today = () => '2026-12-19';
const listed = {corp_code:'00000009',corp_name:'한빛',stock_code:'099991'};
const row = (n, name, stock=null) => ({corp_code:String(n).padStart(8,'0'),corp_name:name,stock_code:stock});
const ready = () => ({status:'ready',fetched_at:'2026-12-19T00:00:00Z',data:{
  company:{corp_name:'한빛(주)',corp_name_eng:'HANBIT',ceo_nm:'대표자',bizr_no:'000-00-00000',corp_cls:'K',
    induty_code:'264',adres:'경기도 수원시',est_dt:'20080321',hm_url:'example.invalid/hello'},
  financials:{basis:'CFS',years:[{year:2025,revenue:123456000000,net_profit:-4e8,debt_ratio:12.5},
    {year:2024,revenue:100e8,net_profit:2e8},{year:2023,revenue:0,net_profit:null}]},
  employees:{count:126,year:2025,tenure:12.4,salary:65430000},
  holders:{year:2025,items:[{name:'한빛금융',relation:'계열회사',share:5.32}]},
  disclosures:[{title:'공시 <원문>',date:'20260301',rcept_no:'20260301000099'}]
}});
const render = res => lib.renderCard(listed,res,lib.profile(listed,res.data,today()));

test('회사명 정규화와 두 글자 하한, 정확·앞부분·포함 순위와 같은 순위 상장 우선',()=>{
  for(const name of [' ㈜ Ab C ', '주 식 회 사 ＡＢＣ', '( 주 ) a\tbC', 'abc(주)'])
    assert.equal(lib.normalize(name), 'abc');
  const rows=[row(1,'큰한빛'),row(2,'대한한빛','123456'),row(3,'한 빛 자동차'),row(4,'한빛 상사','111111'),
    row(5,'(주) 한 빛'),listed,row(6,'무관'),{corp_code:'bad',corp_name:'한빛'}];
  assert.deepEqual(lib.candidates(rows,'㈜ 한빛 ').map(r=>+r.corp_code),[9,5,4,3,2,1]);
  assert.deepEqual(lib.candidates(rows,'(주) 한 '),[]);
  assert.equal(lib.candidates(Array.from({length:32},(_,i)=>row(i,'한빛'+i)),'한빛').length,20);
  assert.deepEqual(lib.candidates([row(1,'한%빛'),listed],'한%').map(r=>+r.corp_code),[1]);
});

test('카드가 연결 3개년·억 원·증감·기말 지분·새 창 공시를 표시하고 0을 결측과 구분한다',()=>{
  const html=render(ready());
  for(const s of ['한빛(주)','HANBIT','코스닥','099991','제조업 · 264','2008-03-21','연결 · 억 원',
    '2025년','2024년','2023년','1,234.56','↑','↓','12.5%','126명','12.4년','6,543만 원','한빛금융',
    '5.32%','공시 &lt;원문&gt;','https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260301000099',
    'https://example.invalid/hello','DART에서 원문 보기','지원사업 찾기','고객 등록'])
    assert.ok(html.includes(s),s);
  assert.match(html,/<td>0<\/td>/);
  assert.equal([...html.matchAll(/<a /g)].length,3);
  assert.equal([...html.matchAll(/target="_blank" rel="noopener noreferrer"/g)].length,3);
  const blank=render({data:{company:{},disclosures:[]}});
  assert.match(blank,/공시 자료가 없습니다/);
  assert.doesNotMatch(blank,/NaN|undefined|null/);
});

test('후보·기본 정보·주주·공시 외부 문구 이스케이프와 주소·번호 검증',()=>{
  const trap = '<img src=x onerror="X">&\'';
  const res = ready(), d = res.data;
  Object.assign(d.company,{corp_name:trap,corp_name_eng:trap,ceo_nm:trap,adres:trap,phn_no:trap,induty_code:trap});
  d.holders.items=[{name:trap,relation:trap,share:trap}];
  d.disclosures[0].title=trap;
  d.disclosures.push({rcept_no:'1" onclick="x',title:'INVALID',date:'20261201'});
  d.financials.years[0].revenue=trap;
  assert.match(lib.options([row(1,trap)]),/&lt;img src=x onerror=&quot;X&quot;&gt;&amp;&#39;/);
  for(const bad of ['javascript:alert(1)','data:text/html,evil','//site.invalid','https://user@site.invalid','https://a.invalid/" onclick="x','https://a.invalid\\@b.invalid']){
    d.company.hm_url=bad;
    const html=render(res);
    assert.doesNotMatch(html,/<img|onclick=|INVALID|javascript:|NaN|href="https:\/\/(?!dart\.fss\.or\.kr)/);
    assert.ok((html.match(/&lt;img/g)||[]).length>=9);
  }
});

test('조건 찾기에는 검색 필드만 전달하고 등록 편집기에는 회사명·사업자번호·업종·주소·대표자 전달',()=>{
  const data=ready().data;
  const p=lib.profile(listed,data,today());
  let found, draft;
  const core={importCompany(c){found=c},registerCompany(){draft=p}};
  assert.equal(lib.useCard('find',p,core),true);
  assert.deepEqual(found,{source:'dart',type:'법인',name:'한빛(주)',region:'경기',ind:'제조업',emp:126,est:'2008-03'});
  assert.equal(draft,undefined);
  assert.equal(lib.useCard('register',p,core),true);
  assert.deepEqual([draft.name,draft.business_no,draft.ind,draft.address,draft.representative],
    ['한빛(주)','0000000000','제조업','경기도 수원시','대표자']);
  for(const [address,expected] of [['서울특별시 중구','서울'],['(00000) 충청북도 청주시','충북'],['경상남도','경남'],
    ['전북특별자치도','전북'],['강원특별자치도','강원'],['제주특별자치도','제주'],['광주시 모처','']]){
    data.company.adres=address;
    assert.equal(lib.profile(listed,data,today()).region,expected);
  }
  Object.assign(data.company,{induty_code:'999',est_dt:'20260230',bizr_no:'000'});
  data.employees.count=128881;
  const missing=lib.profile(listed,data,today());
  assert.equal(missing.ind,'');
  assert.equal(missing.est,'');
  assert.equal(missing.business_no,'');
  assert.equal(missing.emp,null);
});

test('검색 영역은 조건 탭 위에 있고 접근성·모듈 순서와 회원 확인 후 초기화를 유지한다',()=>{
  const html=read('members/b2b/index.html'), main=read('assets/b2b.js');
  const search=html.indexOf('id="b2-corp"');
  assert.ok(html.indexOf('id="b2-find-area"') < search && search < html.indexOf('id="b2-view-find"'));
  assert.match(html,/DART에 공시하는 회사만 나옵니다\(상장사·외부감사 대상 등\)\./);
  assert.match(html,/role="combobox"[^>]+aria-controls="b2-corp-list"/);
  assert.match(html,/id="b2-corp-list" role="listbox"/);
  assert.match(html,/id="b2-corp-live"[^>]+aria-live="polite"/);
  assert.ok(main.indexOf('B2BCorpInfo?.init') > main.indexOf("prof.status !== 'active'"));
  assert.ok(html.indexOf('b2b-corpinfo.js') < html.indexOf('/assets/b2b.js'));
  assert.doesNotMatch(read('assets/b2b-corpinfo.js'),/opendart\.|crtfc_key|service_role|fetch\(|\.from\(|localStorage/);
});

// 가상 시계와 최소 DOM으로 연속 입력, 늦은 응답, 만료 및 인증 해제를 재현한다.
function harness(reply,storage=new Map(),uid='u1',signedInAt) {
  const tasks = new Map(), calls=[], actions=[];
  let now=0, number=0;
  function element(id) {
    const handlers={}, attrs={};
    return {id,value:'',hidden:true,children:[],textContent:'',classList:{toggle(){}},
      set innerHTML(html) {
        this.html=html;
        this.children=[...html.matchAll(/id="(b2-corp-opt-\d+)"/g)].map(m=>element(m[1]));
      },
      addEventListener(name,fn){handlers[name]=fn},
      fire(name,event={}){handlers[name]({target:this,preventDefault(){},...event})},
      setAttribute(name,v){attrs[name]=v},getAttribute(name){return attrs[name]},
      removeAttribute(name){delete attrs[name]},replaceChildren(){this.innerHTML=''},
      focus(){document.activeElement=this},blur(){document.activeElement=document.body},
      contains(child){return this.children.includes(child)},scrollIntoView(){}};
  }
  const nodes=new Map(), document={...element('document'),body:{},getElementById(id){
    if(!nodes.has(id)) nodes.set(id,element(id));
    return nodes.get(id);
  }};
  const node = id=>document.getElementById('b2-corp-'+id);
  document.getElementById('b2-find-area').hidden=false;
  const core={today,S:{uid,signedInAt,sb:{rpc(name,args){
    calls.push([name,{...args}]);
    return reply(name,args);
  }}},importCompany(p){actions.push(['find',p])}};
  const window={};
  core.prepareCard=p=>core.seed=p;
  core.registerCompany=()=>actions.push(['register',core.seed]);
  const sessionStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
  const sandbox={window,document,sessionStorage,Date:class extends Date{static now(){return now}},URL,AbortController,
    setTimeout(fn,ms){tasks.set(++number,{at:now+ms,fn});return number},clearTimeout(id){tasks.delete(id)}};
  vm.runInNewContext(read('assets/b2b-corpinfo.js'),sandbox);
  window.B2BCorpInfo.init(core);
  async function advance(ms) {
    const end=now+ms;
    while(true) {
      await new Promise(resolve=>setImmediate(resolve));
      const next=[...tasks].filter(([,t])=>t.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];
      if(!next) break;
      tasks.delete(next[0]); now=next[1].at; next[1].fn();
    }
    now=end;
  }
  const input=node('q');
  return {node,advance,core,calls,actions,reset:window.B2BCorpInfo.reset,collapse:window.B2BCorpInfo.collapse,
    type(value){input.value=value;input.fire('input')}, key(key,opts){input.fire('keydown',{key,...opts})},
    click(action){node('card').fire('click',{target:{closest:()=>({dataset:{corp:action}})}})}};
}
test('모의 RPC로 300ms 지연과 키보드 선택, 1.5초 간격 진행 확인, 두 버튼 실행',async()=>{
  const states=[{status:'queued'},{status:'running'},ready()];
  const ui=harness(name=>({data:name==='b2b_corp_search'?[row(1,'한빛사'),listed]:states.shift()}));
  ui.type('한'); await ui.advance(700); assert.equal(ui.calls.length,0);
  ui.type('한빛사'); await ui.advance(290);
  ui.type('한빛'); await ui.advance(299); assert.equal(ui.calls.length,0);
  await ui.advance(1);
  assert.deepEqual(ui.calls,[['b2b_corp_search',{q:'한빛'}]]);
  assert.equal(ui.node('q').getAttribute('aria-expanded'),'true');
  ui.key('ArrowUp');assert.equal(ui.node('q').getAttribute('aria-activedescendant'),'b2-corp-opt-1');
  ui.key('ArrowDown');ui.key('Enter',{isComposing:true});assert.equal(ui.calls.length,1);
  ui.key('Enter'); await ui.advance(1499);
  assert.match(ui.node('live').textContent,/불러오는 중/);
  assert.equal(ui.node('list').hidden,true);
  assert.deepEqual(ui.calls[1],['b2b_corp_get',{p_corp_code:listed.corp_code}]);
  await ui.advance(1);assert.equal(ui.calls[2][0],'b2b_corp_poll');
  await ui.advance(1500);
  assert.equal(ui.calls.length,4);
  assert.match(ui.node('card').html,/한빛\(주\)/);
  ui.click('find');ui.click('register');
  assert.deepEqual(ui.actions.map(([action,p])=>[action,p.name,p.business_no]),[
    ['find','한빛(주)',undefined],['register','한빛(주)','0000000000']]);
  await ui.advance(41000);
  assert.equal(ui.calls.length,4);
  assert.equal(ui.node('retry').hidden,true);
});
test('늦은 검색 응답 무시, Escape로 닫기, 새 입력과 세션 종료 시 이전 카드 폐기',async()=>{
  let first, card;
  const ui=harness((name,args)=>{
    if(name==='b2b_corp_search') return args.q==='이전' ? new Promise(r=>{first=r}) : {data:[listed]};
    return new Promise(r=>{card=r});
  });
  ui.type('이전'); await ui.advance(300); ui.type('한빛'); await ui.advance(300);
  first({data:[row(2,'이전')]});await ui.advance(0);
  assert.match(ui.node('list').html,/한빛/);
  ui.key('Escape');assert.equal(ui.node('list').hidden,true);
  ui.key('ArrowDown');await ui.advance(300);ui.key('Enter');
  ui.type('그다음');card({data:ready()});await ui.advance(300);
  assert.equal(ui.node('card').hidden,true);
  ui.type('한빛');await ui.advance(300);ui.key('Enter');
  ui.core.S.invalidated=true;ui.reset();
  card({data:ready()});await ui.advance(50000);
  assert.equal(ui.node('card').hidden,true);assert.equal(ui.node('q').value,'');
  assert.equal(ui.node('retry').hidden,true);
});
test('40초 안에 응답이 없어도 중지, 재시도 및 서버 오류에서 원문 미노출',async()=>{
  let attempt=0, finish;
  const ui=harness(name=>{
    if(name==='b2b_corp_search') return {data:[listed]};
    if(++attempt===1) return new Promise(r=>{finish=r});
    if(attempt===2) return {data:{status:'error',error:'<원문>'}};
    if(attempt===3) return {error:{code:'P0020',message:'<원문>'}};
    return {data:ready()};
  });
  ui.type('한빛');await ui.advance(300);ui.key('Enter');
  await ui.advance(39999);assert.equal(ui.node('retry').hidden,true);
  await ui.advance(1);assert.match(ui.node('live').textContent,/40초/);
  assert.equal(ui.node('retry').hidden,false);
  finish({data:ready()});await ui.advance(0);assert.equal(ui.node('card').hidden,true);
  ui.node('retry').fire('click');await ui.advance(0);
  assert.doesNotMatch(ui.node('live').textContent,/원문/);
  ui.node('retry').fire('click');await ui.advance(0);
  assert.match(ui.node('live').textContent,/20개/);
  ui.node('retry').fire('click');await ui.advance(0);
  assert.equal(ui.node('card').hidden,false);
  assert.equal(ui.node('retry').hidden,true);
  ui.node('clear').fire('click');
  assert.equal(ui.node('card').html,'');
});
test('응답이 계속 대기 상태여도 40초 이후 추가 진행 확인을 보내지 않는다',async()=>{
  const ui=harness(name=>({data:name==='b2b_corp_search'?[listed]:{status:'running'}}));
  ui.type('한빛');await ui.advance(300);ui.key('Enter');
  await ui.advance(60000);
  assert.equal(ui.calls.filter(c=>c[0]==='b2b_corp_poll').length,26);
  assert.equal(ui.calls.filter(c=>c[0]==='b2b_corp_get').length,1);
  assert.equal(ui.node('retry').hidden,false);
});

test('A1 고객을 바꾸면 진행 중인 조회와 재시도·선택·안내가 모두 초기화된다',async()=>{
  let deliver;
  const ui=harness(name=>name==='b2b_corp_search'?{data:[listed]}:new Promise(r=>{deliver=r}));
  ui.type('한빛');await ui.advance(300);ui.key('Enter');await ui.advance(11000);
  ui.reset();deliver({data:ready()});await ui.advance(45000);
  for(const id of ['card','manual','elapsed','list','clear','retry']) assert.ok(ui.node(id).hidden,id);
  assert.equal(ui.node('live').textContent,'');
  assert.equal(ui.node('q').value,'');
  assert.equal(ui.node('q').getAttribute('aria-expanded'),'false');
  assert.equal(ui.calls.length,2);
});
test('A2 회사명 아래 두 동작과 설립월 안내는 접힌 본문 밖에 남는다',async()=>{
  const html=render(ready()),head=html.slice(html.indexOf('</h3>'),html.indexOf('id="b2-corp-body"'));
  assert.match(head,/data-corp="find">지원사업 찾기.*data-corp="register">고객 등록.*설립월로 임시 비교/s);
  assert.equal(html.match(/data-corp="register"/g).length,1);
  const ui=harness(name=>({data:name==='b2b_corp_search'?[listed]:ready()}));
  ui.type('한빛');await ui.advance(300);ui.key('Enter');await ui.advance(0);
  ui.collapse();
  assert.equal(ui.node('body').hidden,true);
  assert.equal(ui.node('toggle').getAttribute('aria-expanded'),'false');
  ui.click('toggle');assert.equal(ui.node('body').hidden,false);
});
test('A3 경과 초와 약 10초 안내, 직접 입력 뒤에 도착한 공시 응답은 무시한다',async()=>{
  let finish,manual;
  const ui=harness(name=>name==='b2b_corp_search'?{data:[listed]}:new Promise(r=>{finish=r}));
  ui.core.enterConditions=name=>{manual=name};
  ui.type('한빛');await ui.advance(300);ui.key('Enter');await ui.advance(9999);
  assert.match(ui.node('live').textContent,/한빛.*약 10초/);
  assert.doesNotMatch(ui.node('live').textContent,/%/);
  assert.equal(ui.node('elapsed').textContent,'9초 경과');
  assert.ok(ui.node('manual').hidden);
  await ui.advance(1);assert.equal(ui.node('manual').hidden,false);
  ui.node('manual').fire('click');assert.equal(manual,'한빛');
  finish({data:ready()});await ui.advance(45000);
  assert.ok(ui.node('elapsed').hidden && ui.node('retry').hidden && ui.node('card').hidden);
  assert.equal(ui.core.seed,undefined);
});
test('B 열린 회사만 공시코드로 중복 없이 최근 3곳, 검색어·상세 미보관과 지우기·로그아웃·회원 분리',async()=>{
  const storage=new Map();
  const reply=(name,args)=>name==='b2b_corp_search'?{data:[row(Number(args.q.at(-1)),args.q)]}:{data:ready()};
  const ui=harness(reply,storage);
  async function visit(i) {
    ui.type('검색'+i);await ui.advance(300);ui.key('Enter');await ui.advance(0);
  }
  ui.type('검색8');await ui.advance(300);assert.equal(storage.size,0);
  for(const i of [1,2,3,4,2]) await visit(i);
  const raw=[...storage.values()][0];
  assert.deepEqual(JSON.parse(raw).rows.map(r=>r.corp_code),['00000002','00000004','00000003']);
  assert.doesNotMatch(raw,/검색|326|대표자|revenue|business_no|stock_code/);
  ui.reset();assert.ok(ui.node('recent').hidden);
  ui.node('q').fire('click');
  assert.equal(ui.node('list').children.length,3);
  assert.match(ui.node('list').html,/공시 00000002/);
  ui.node('forget').fire('click');assert.equal(storage.size,0);
  await visit(1);harness(reply,storage,'u2');assert.equal(storage.size,0);
  await visit(1);harness(reply,storage,'u1','다시 로그인');assert.equal(storage.size,0);
  await visit(2);ui.core.S.invalidated=true;ui.reset();assert.equal(storage.size,0);
});
