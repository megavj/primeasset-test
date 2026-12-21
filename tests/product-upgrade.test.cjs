// 브라우저 의존성 없이 파일 버전과 모의 회원의 실제 이벤트 처리기를 검증한다.
// 픽셀 실측, 키보드 이동과 전체 화면 비교는 product-upgrade.playwright.cjs에서 실행한다.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createHash} = require('node:crypto');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html = read('product/index.html');
const css = read('assets/product.css');
const js = read('assets/product.js');
const library = read('assets/product-library.js');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);

test('상품 화면에서만 업무 스타일을 켜고 정적 파일 버전과 공통 캐시를 맞춘다',()=>{
  assert.match(html,/<body class="product-page intranet-light intranet-work">/);
  const refs=[...html.matchAll(/\/assets\/([\w-]+\.(?:css|js))\?v=([^"]+)"/g)]
    .filter(([,file])=>/^(intranet-|product)/.test(file));
  assert.deepEqual(refs.map(m=>m[1]),['intranet-light.css','intranet-tokens.css','intranet-work.css','product.css','product-compare.css','intranet-unify.css','product-library.js','product-compare.js','product.js']);
  for(const [,file,version] of refs) {
    assert.equal(version,createHash('sha256').update(read('assets/'+file)).digest('hex').slice(0,10),file);
  }
  assert.match(read('sw.js'),/^var VERSION = 'pa-static-v[1-9]\d*-[a-z0-9]+(?:-[a-z0-9]+)*';/m);
});

test('로고·제목·본문이 1168px와 같은 여백을 쓰고 좁은 화면은 한 칸으로 읽는다',()=>{
  assert.match(css,/--work-width:min\(1168px,100% - 32px\)/);
  assert.match(read('assets/intranet-work.css'),/\.g-nav\.pa-site-nav \.g-bar\s*\{[^}]*width:var\(--work-width\)/);
  assert.match(html,/class="px-header work-width"/);
  assert.match(html,/class="px-workspace work-width"/);
  assert.match(css,/\.px-layout,\.px-answer \{[^}]*grid-template-columns:minmax\(0,1fr\)/);
  assert.match(css,/@container \(min-width:1120px\) \{\s*\.px-layout,\.px-answer \{ grid-template-columns:var\(--px-columns\)/);
  assert.match(css,/--px-columns:minmax\(0,1fr\) 300px/);
  assert.match(css,/\.px-answer :is\(p,ul,h2\) \{ max-width:640px/);
  assert.match(css,/\.px-table-wrap \{ overflow-x:auto/);
  assert.match(css,/@media \(max-width:720px\)[\s\S]*\.px-filters \{ grid-template-columns:minmax\(0,1fr\)/);
  assert.ok(html.indexOf('id="ask-button"') < html.indexOf('id="faq-box"'));
  assert.doesNotMatch(css,/\.px-examples\s*\{[^}]*display:none/);
});

test('탭, 입력 안내와 대기 단계가 실제 요소에 연결된다',()=>{
  assert.equal(new Set(ids).size,ids.length);
  for(const [,list] of html.matchAll(/(?:aria-(?:labelledby|describedby|controls)|for)="([^"]+)"/g))
    for(const id of list.split(' ')) assert.ok(ids.includes(id),id);
  assert.equal((html.match(/role="tab"/g)||[]).length,4);
  assert.equal((html.match(/role="tabpanel"/g)||[]).length,4);
  assert.match(html,/<textarea id="question"[^>]*maxlength="600"[^>]*minlength="2"/);
  assert.match(html,/id="step-1">접수[\s\S]+id="step-2">자료 조회[\s\S]+id="step-3">답변 작성/);
  assert.match(html,/id="progress-message" role="status"/);
  assert.match(js,/event\.ctrlKey\|\|event\.metaKey\).*?!event.isComposing/);
});

const tick = ()=>new Promise(resolve=>setImmediate(resolve));
async function fixture({width=1440,profile='active',session=true}={}) {
  const log=[],intervals=new Map(),storage=new Map();
  const state={step:'대기'};
  function node(tag) {
    return {tag,children:[],attrs:{},handlers:{},dataset:{},value:'',parentElement:{},classList:{add(){}},
      append(...items){this.children.push(...items);},
      replaceChildren(...items){this.children=items;},
      setAttribute(key,value){this.attrs[key]=value;},removeAttribute(key){delete this.attrs[key];},
      addEventListener(type,fn){this.handlers[type]=fn;},querySelectorAll(){return [];},
      scrollIntoView(){},focus(){state.focus=this;},
      get firstElementChild(){return this.children[0];},get options(){return this.children;}
    };
  }
  const elements=new Map(ids.map(id=>[id,node(id)]));
  const get=id=>elements.get(id);
  for(const key of ['insurer','category']) get(key).append(node('option'));
  const connection=node('div');
  const document={getElementById:get,createElement:node,querySelectorAll:()=>[],querySelector:selector=>selector==='.px-connection'?connection:null};
  const current={user:{id:'mock-member'},access_token:'offline'};
  const client={auth:{getSession:async()=>({data:{session:session?current:null}}),onAuthStateChange(fn){state.auth=fn;}}};
  const window={
    innerWidth:width,matchMedia:()=>({matches:true}),addEventListener(){},paClient:async()=>client,
    PA_SIGNUP:{within:fn=>fn(),complete:()=>true,readProfile:async()=>({data:[{status:profile}]}),resolveProfile:async(_,p)=>p}
  };
  const sandbox={
    document,window,AbortController,
    setTimeout:()=>1,clearTimeout(){},clearInterval:key=>intervals.delete(key),
    setInterval(fn,ms){intervals.set(ms,fn);return ms;},
    sessionStorage:{getItem:key=>storage.get(key),removeItem:key=>storage.delete(key),setItem:(key,value)=>storage.set(key,value)},
    fetch:async (url,init)=>{
      const body=JSON.parse(init.body);
      log.push({body,method:init.method,privatePost:!url.includes('?') && init.credentials==='omit' && init.referrerPolicy==='no-referrer'});
      let response;
      switch(body.action) {
        case 'meta': response={ok:true,insurers:['한빛생명'],categories:['암보험'],processor:{online:true}};break;
        case 'now': response={ok:true,report:{faq:[{q:'조건 확인',insurer:'한빛생명'}]}};break;
        case 'submit': response={ok:true,id:'q1'};break;
        case 'status': response={ok:true,status:state.step,giveUp:state.giveUp,ahead:2};break;
        default: throw Error('예상하지 않은 요청');
      }
      return {text:async()=>JSON.stringify(response)};
    }
  };
  vm.runInNewContext(library,sandbox);
  vm.runInNewContext(js,sandbox);
  await tick();
  async function fire(id,type='click',extra={}) {
    await get(id).handlers[type]({preventDefault(){},...extra});
    await tick();
  }
  return {get,fire,state,intervals,log,storage};
}

test('미로그인·승인 대기에서는 질문 화면과 모든 분석 요청을 막는다',async()=>{
  for(const opts of [{session:false},{profile:'pending'}]) {
    const {get,log}=await fixture(opts);
    assert.equal(get('main').hidden,true);
    assert.equal(get('px-gate').hidden,false);
    assert.equal(log.length,0);
  }
});

test('FAQ와 예시는 질문만 채우고, 선택 해제는 질문을 그대로 둔다',async()=>{
  const {get,fire,log,state}=await fixture();
  assert.deepEqual(log.map(x=>x.body.action),['meta','now']);
  get('faq-chips').children[0].handlers.click();
  assert.equal(get('question').value,'조건 확인');
  assert.equal(get('insurer').value,'한빛생명');
  assert.equal(state.focus,get('question'));
  get('category').value='암보험';
  await fire('category','change');
  assert.equal(get('filter-summary').textContent,'한빛생명 · 암보험');
  await fire('reset-filters');
  assert.equal(get('question').value,'조건 확인');
  assert.equal(get('insurer').value+get('category').value,'');
  assert.equal(get('filter-summary').parentElement.hidden,true);
  get('examples').children[0].handlers.click();
  assert.ok(get('question').value.length>=2);
  assert.equal(log.length,2);
});

test('조건을 포함해 600자까지 허용하고 조합 중 단축키·중복 전송을 막는다',async()=>{
  const {get,fire,log}=await fixture();
  const submit=()=>fire('question-form','submit');
  get('question').value='한';
  await submit();
  assert.match(get('question-error').textContent,/두 글자/);
  get('insurer').value='한빛생명';
  get('question').value='가'.repeat(600);
  await submit();
  assert.match(get('question-error').textContent,/600자/);
  get('question').value='한빛생명'+ '가'.repeat(596);
  await fire('question','input');
  assert.equal(get('question-count').textContent,'600 / 600');
  await fire('question','keydown',{key:'Enter',metaKey:true,isComposing:true});
  assert.equal(log.length,2);
  await submit();
  await submit();
  const requests=log.filter(x=>x.body.action==='submit');
  assert.equal(requests.length,1);
  assert.equal(requests[0].body.screen,'desktop');
  assert.equal(requests[0].body.q,get('question').value);
});

test('모바일 POST, 대기 단계, 지연 후 같은 접수 건 재확인, 계정별 기록과 로그아웃',async()=>{
  const {get,fire,state,intervals,storage,log}=await fixture({width:390});
  get('question').value='조건 확인';
  get('insurer').value='한빛생명';
  get('category').value='암보험';
  await fire('question','keydown',{key:'Enter',ctrlKey:true});
  assert.deepEqual(log[2].body,{api:'pq',action:'submit',q:'한빛생명 조건 확인 (암보험)',insurer:'한빛생명',
    product:'암보험',screen:'mobile',token:'offline'});
  assert.equal(get('step-1').attrs['aria-current'],'step');
  assert.match(get('progress-message').textContent,/2건/);
  assert.ok(get('ask-button').disabled);
  state.step='처리중';
  intervals.get(2500)();
  await tick();
  assert.equal(get('step-2').attrs['aria-current'],'step');
  state.giveUp=true;
  state.step='답변중';
  intervals.get(2500)();
  await tick();
  assert.equal(get('step-3').attrs['aria-current'],'step');
  assert.equal(get('resume-waiting').hidden,false);
  assert.ok(!intervals.has(2500));
  state.giveUp=false;
  await fire('resume-waiting');
  assert.equal(log.filter(c=>c.body.action==='submit').length,1);
  assert.ok(log.every(c=>c.privatePost && c.method==='POST'));
  assert.deepEqual(log.at(-1).body,{api:'pq',action:'status',id:'q1',token:'offline'});
  const records=JSON.parse(storage.get('pa-product-questions-v1:mock-member'));
  assert.equal(records.length,1);
  assert.equal(records[0].status,'답변 작성 중');
  state.auth('SIGNED_OUT',null);
  assert.ok(get('main').hidden && !intervals.has(2500));
  assert.equal(get('recent-questions').children[0].className,'px-empty');
});
