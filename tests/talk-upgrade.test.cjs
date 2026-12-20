// 별도 패키지 없는 회귀 시험. 렌더링·터치·대비·실제 정제 함수는 talk-upgrade.playwright.cjs에서 확인한다.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createHash} = require('node:crypto');
const read = name=>fs.readFileSync(path.resolve(__dirname,'..',name),'utf8');
const html=read('members/wiki/index.html'), css=read('assets/wiki-member.css'), js=read('assets/wiki-member.js');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);

test('실전 화법 원문에만 전용 서식을 연결하고 변경 자산 해시와 정적 캐시 버전을 갱신한다',()=>{
  assert.match(read('sw.js'),/^var VERSION = 'pa-static-v(4[6-9]|[5-9][0-9])-[a-z0-9-]+';/m);
  assert.match(html,/<body class="[^"]*intranet-work member-wiki">/);
  const refs=[...html.matchAll(/\/assets\/((?:wiki-member|intranet-work|qa)\.(?:js|css))\?v=(\w+)"/g)];
  assert.deepEqual(refs.map(m=>m[1]),['qa.css','intranet-work.css','wiki-member.css','wiki-member.js']);
  for(const [,file,v] of refs)
    assert.equal(v,createHash('sha256').update(read('assets/'+file)).digest('hex').slice(0,10),file);
  for(const page of ['qa/index.html','wiki/index.html','product/index.html'])
    assert.doesNotMatch(read(page),/wiki-member\.(css|js)/);
  assert.equal(ids.length,new Set(ids).size);
  for(const [,words] of html.matchAll(/aria-controls="([^"]+)"/g))
    for(const id of words.split(' '))assert.ok(ids.includes(id),id);
});

test('로고와 제목은 1168px 기준선, 문단·표·인용문은 640px 이내, 휴대폰은 한 칸',()=>{
  const shared=read('assets/intranet-work.css');
  assert.match(shared,/\.g-nav\.pa-site-nav \.g-bar\s*\{[^}]*width:var\(--work-width\)/);
  assert.match(shared,/\.work-width\s*\{[^}]*width:var\(--work-width\)/);
  assert.match(css,/--work-width:min\(1168px,100% - 32px\)/);
  assert.match(html,/<main class="work-width wm-main"/);
  assert.match(css,/\.wm-main\.work-width \{ padding:\d+px 0 /);
  assert.match(css,/\.wm-section-inner \{ max-width:640px/);
  assert.match(css,/@media \(max-width:820px\)\s*\{\s*\.wm-layout \{ grid-template-columns:minmax\(0,1fr\)/);
  assert.match(css,/#wm-links a \{ min-height:46px/);
  assert.match(html,/id="wm-contents"[^>]*open hidden/);
  const section=html.match(/<template id="wm-section">([\s\S]*?)<\/template>/)[1];
  assert.doesNotMatch(section,/<button\b/);
  assert.match(section,/<a class="wm-return" href="#wm-contents">목차로/);
  assert.doesNotMatch(js,/\b(?:localStorage|sessionStorage|indexedDB|fetch|innerHTML)\b/);
});

const tick=()=>new Promise(resolve=>setImmediate(resolve));
async function fixture(mode='active',mobile=false) {
  const state={mode,calls:[],clean:[],location:{hash:''},pushed:[]};
  function node(parts={}) {
    const classes=new Set();
    return {
      children:[],dataset:{},events:{},value:'',textContent:'',innerText:'',
      classList:{contains:x=>classes.has(x),
        toggle:(x,on)=>on?classes.add(x):classes.delete(x)},
      append(...items){this.children.push(...items);this.innerText+=items.filter(x=>typeof x==='string').join('');},
      replaceChildren(...items){this.children=items;},
      querySelector:s=>parts[s],setAttribute(k,v){this[k]=v;},removeAttribute(k){delete this[k];},
      addEventListener(k,fn){this.events[k]=fn;},
      click(){return this.events.click({preventDefault(){}});},
      focus(){state.focus=this;},scrollIntoView(){state.scrolled=this;},contains:()=>false,
      getBoundingClientRect:()=>({top:100,bottom:100})
    };
  }
  const byId=Object.fromEntries(ids.map(id=>[id,node()]));
  const toc=byId['wm-contents'], links=byId['wm-links'], list=byId['wm-list'], search=byId['wm-search'];
  toc.parentElement=node();
  const summary=node();
  toc.querySelector=()=>summary;
  byId['wm-section'].content={firstElementChild:{cloneNode:()=>node({
    'h2':node(),'.wm-body':node(),'.wm-return':node()
  })}};
  const document={readyState:'complete',getElementById:id=>byId[id],querySelector:()=>node(),createElement:()=>node(),createTextNode:String};
  const rows=[
    {key:'one',title:'첫 통화',body_html:'일정 확인\n상담'},
    {key:'두 번째',title:'상담 마무리',body_html:'요점 정리\nQ&A'},
    {key:'three',title:'마무리',body_html:'다음 약속'},
    {key:'four',title:'기타',body_html:'질문'}
  ];
  const client={
    auth:{getSession:async()=>({data:{session:state.mode==='out'?null:{user:{id:'demo'}}}}),
      onAuthStateChange(fn){state.auth=fn;return {data:{subscription:{unsubscribe(){}}}};}},
    from(table){return {select(cols){return {async order(order){
      state.calls.push([table,cols,order]);
      if(state.mode==='hold')await new Promise(resolve=>state.resume=resolve);
      if(state.mode==='error')return {error:true};
      return {data:state.mode==='empty'?[]:rows};
    }}}}}
  };
  const window={
    paClient:async()=>client,addEventListener:(event,fn)=>state[event]=fn,
    PA_SIGNUP:{within:fn=>fn(),readProfile:async()=>({data:[{status:state.mode==='pending'?'pending':'active'}]}),
      resolveProfile:async(_,p)=>p,complete:()=>state.mode!=='incomplete',guide:()=>node(),
      cleanArticle(text){state.clean.push(text);return text;}}
  };
  // 방문 기록 흉내: 더한 주소를 적어 둔다(2026-12-21 기능검수 11번).
  const history={pushState(_,__,hash){state.pushed.push(hash);state.location.hash=hash;}};
  vm.runInNewContext(js,{document,window,history,location:state.location,matchMedia:()=>({matches:mobile})});
  await tick();
  const fill=value=>{search.value=value;search.events.input();};
  const link=i=>links.children[i].children[0], part=(i,s)=>list.children[i].querySelector(s);
  return {state,byId,toc,links,list,fill,link,part,search,summary,msg:byId['wm-msg']};
}

test('승인 회원만 기존 순서·항목으로 조회하고, 검색은 정제된 본문과 제목 안에서 처리한다',async()=>{
  const {state,fill,link,list,byId,search}=await fixture();
  assert.equal(state.clean.length,4);
  assert.equal(link(1).href,'#'+encodeURIComponent('두 번째'));
  fill('  마무리   Q&a  ');
  assert.equal(byId['wm-count'].textContent,'검색 결과 1개');
  assert.deepEqual(list.children.map(el=>el.hidden),[true,false,true,true]);
  assert.equal(link(1)['aria-current'],'location');
  fill('없는검색어');
  assert.equal(byId['wm-empty'].hidden,false);
  byId['wm-reset'].click();
  assert.equal(state.focus,search);
  assert.equal(search.value,'');
  assert.ok(list.children.every(el=>!el.hidden));
  assert.deepEqual(state.calls,[['wiki_member_sections','key,title,body_html','key']]);
});

test('휴대폰에서 세 항목을 먼저 보여 주고 목차 이동, 한글 주소와 조합 중 엔터를 구분한다',async()=>{
  const {state,byId,toc,links,fill,link,part,search,summary}=await fixture('active',true);
  assert.equal(toc.open,true);
  assert.equal(links.children.filter(li=>!li.classList.contains('wm-extra')).length,3);
  byId['wm-more'].click();
  assert.equal(state.focus,link(3));
  link(3).click();
  assert.equal(toc.open,false);
  assert.equal(state.focus,part(3,'h2'));
  part(3,'.wm-return').click();
  assert.equal(state.focus,summary);
  fill('질문');
  search.events.keydown({key:'Enter',isComposing:true});
  assert.equal(state.focus,summary);
  search.events.keydown({key:'Enter',preventDefault(){}});
  assert.equal(state.focus,part(3,'h2'));
  assert.deepEqual(state.pushed,['#four']);   // 목차에서 고르면 기록 1번, 같은 항목을 검색으로 다시 골라도 늘지 않는다
  state.location.hash='#'+encodeURIComponent('두 번째');
  state.hashchange();
  assert.equal(state.focus,part(1,'h2'));
  assert.equal(search.value,'');
  // 뒤로가기: 항목이 있는 주소면 그 항목으로, 처음 주소(항목 없음)면 고르기 전처럼 목차를 펼친다. 기록은 늘지 않는다.
  link(0).click();
  assert.deepEqual(state.pushed,['#four','#one']);
  assert.equal(toc.open,false);
  state.location.hash='#four';state.popstate();
  assert.equal(state.focus,part(3,'h2'));
  state.location.hash='';state.popstate();
  assert.equal(toc.open,true);
  assert.equal(link(0)['aria-current'],'location');   // 처음 열었을 때처럼 첫 항목 표시
  assert.equal(link(3)['aria-current'],undefined);
  assert.equal(state.pushed.length,2);
});

test('로그인·가입·승인 분기, 빈 응답, 오류 재시도, 계정 변경 후 잔여 자료 제거',async()=>{
  for(const [mode,href] of [['out','login'],['incomplete','signup'],['pending','home']]) {
    const {state,toc,msg}=await fixture(mode);
    assert.equal(msg.children[1].href,'/members/#'+href);
    assert.equal(toc.hidden,true);
    assert.deepEqual(state.calls,[]);
  }
  assert.equal((await fixture('empty')).msg.textContent,'현재 표시할 자료가 없습니다.');
  const {state,toc,msg,fill,search,list,links}=await fixture('error');
  assert.equal(msg.children[1].textContent,'다시 시도');
  state.mode='active';
  msg.children[1].click();
  await tick();
  assert.equal(list.children.length,4);
  fill('마무리');
  state.auth('SIGNED_IN',{user:{id:'other'}});
  assert.equal(search.value,'');
  assert.equal(toc.hidden,true);
  assert.equal(links.children.length+list.children.length,0);
  const held=await fixture('hold');
  held.state.auth('SIGNED_OUT',null);
  held.state.resume();
  await tick();
  assert.equal(held.list.children.length,0);
  assert.equal(held.toc.hidden,true);
});
