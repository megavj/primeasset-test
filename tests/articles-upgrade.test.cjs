// 실제 화면 폭·버튼 가림·키보드 이동과 전후 캡처는 articles-upgrade.playwright.cjs에서 추가로 확인한다.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {createHash}=require('node:crypto');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html=read('members/articles/index.html'),css=read('assets/articles-work.css');
const js=read('assets/articles.js'),topics=read('assets/articles-topics.js');

test('작성글모음 전용 서식과 스크립트에 파일 해시를 붙이고 정적 캐시 버전 형식을 유지한다',()=>{
  assert.match(html,/<body class="[^"]*intranet-work art-page"/);
  assert.match(read('sw.js'),/^var VERSION = 'pa-static-v[1-9]\d*-[a-z0-9]+(?:-[a-z0-9]+)*';/m);
  const refs=[...html.matchAll(/\/assets\/((?:articles[\w-]*|intranet-work)\.(?:css|js))\?v=(\w+)"/g)];
  assert.deepEqual(refs.map(x=>x[1]),['articles.css','articles-guide.css','intranet-work.css','articles-work.css',
    'articles-core.js','articles.js','articles-topics.js','articles-guide.js']);
  for(const [,name,version] of refs)
    assert.equal(version,createHash('sha256').update(read('assets/'+name)).digest('hex').slice(0,10),name);
  const locker=read('members/me/index.html');
  assert.doesNotMatch(locker,/articles-work|articles-topics|articles\.js/);
  for(const [,file,hash] of refs.filter(x=>['articles.css','articles-core.js'].includes(x[1])))
    assert.ok(locker.includes(file+'?v='+hash));
});

test('로고와 본문은 최대 1168px의 같은 시작선, 긴 글은 640px, 휴대폰은 한 열이다',()=>{
  assert.match(css,/--work-width:min\(1168px,100% - 32px\)/);
  assert.match(html,/<main class="work-width art-wrap"/);
  assert.match(read('assets/intranet-work.css'),/\.g-nav\.pa-site-nav \.g-bar\s*\{[^}]*width:var\(--work-width\)/);
  assert.match(css,/\.art-wrap\.work-width \{[^}]*padding:12px 0 16px/);
  assert.match(css,/\.art-view \.art-body \{[^}]*max-width:640px/);
  assert.match(css,/\.art-grid \{ display:block/);
  const phone=css.slice(css.indexOf('@media (max-width:760px)'));
  assert.match(phone,/\.art-heading \{ grid-template-columns:minmax\(0,1fr\)/);
  assert.match(phone,/\.art-card \.art-card-acts \{ grid-column:1\/-1/);
  assert.match(phone,/\.art-claim \{[^}]*min-width:96px/);
  assert.match(phone,/scroll-margin-block-end:[^;]*safe-area-inset-bottom/);
});

test('주제 요청과 내 보관함은 같은 머리 영역에 있고 기존 요청 이름과 인자를 유지한다',()=>{
  assert.match(html,/id="art-topic-open"[^>]*aria-controls="art-topic-dialog"/);
  assert.match(html,/href="\/members\/me\/#art-locker"/);
  assert.equal(new Set([...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])).size,(html.match(/ id="/g)||[]).length);
  assert.match(topics,/rpc\('art_topic_submit', \{ p_topic: topic \}\)/);
  assert.match(topics,/rpc\('art_topic_cancel', \{ p_id: x\.id \}\)/);
  assert.deepEqual([...new Set([...js.matchAll(/\.rpc\('([^']+)'/g)].map(m=>m[1]))].sort(),
    ['art_claim','art_get','art_list','art_my_quota','my_profile']);
  assert.match(js,/rpc\('art_get', \{ p_id: id \}\)/);
  assert.match(js,/K\.unclaimButton/);
  assert.match(js,/K\.postingGuide/);
});

// 별도 패키지 없이 실제 공용 DOM 생성 함수와 목록 이벤트를 시험한다.
const tick=()=>new Promise(resolve=>setImmediate(resolve));
async function fixture(remaining=2) {
  const state={calls:[],confirm:true,location:{hash:''}};
  function node() {
    return {
      nodeType:1,children:[],className:'',classList:{add(){},remove(){},toggle(){}},handlers:{},
      setAttribute(k,v){this[k]=k==='disabled'||k==='hidden'?true:v;},
      removeAttribute(k){delete this[k];},
      addEventListener(k,fn){this.handlers[k]=fn;},
      append(...items){this.children.push(...items);},prepend(item){this.children.unshift(item);},
      replaceChildren(...items){this.children=items;},
      click(){return this.handlers.click?.();},
      querySelectorAll(sel) {
        return this.children.flatMap(n=>typeof n!=='object'?[]:[
          ...(n.className.split(' ').includes(sel.slice(1))?[n]:[]),...n.querySelectorAll(sel)]);
      },
      querySelector(sel){return this.querySelectorAll(sel)[0];}
    };
  }
  const ids=Object.fromEntries([...html.matchAll(/ id="([^"]+)"/g)].map(m=>[m[1],node()]));
  const document={body:node(),createElement:node,createTextNode:String,getElementById:id=>ids[id],querySelector:node};
  const rows=Array.from({length:23},(_,i)=>({id:'글'+i,title:i?'기타':'서류 준비',summary:'청구 자료',
    tags:{insurance:'실손보험',format:'구글형 · 비교'},created_at:new Date(Date.now()-i*86400000).toISOString()}));
  const client={
    auth:{getSession:async()=>({data:{session:{user:{id:'demo'}}}}),onAuthStateChange(fn){state.auth=fn;}},
    async rpc(name,args) {
      state.calls.push([name,args]);
      if(name==='art_claim') return state.reply();
      if(name==='art_list') return {data:rows};
      if(name==='art_my_quota') return {data:[{remaining,daily_limit:3,allowed:true}]};
      if(name==='my_profile') return {data:[{status:'active'}]};
      throw Error(name);
    }
  };
  const window={PA_SB:client,PA_AUTH:{url:true,anonKey:true},supabase:{},scrollTo(){},addEventListener(){},
    PA_SIGNUP:{complete:()=>true,resolveProfile:async(_,p)=>p},confirm:msg=>{state.message=msg;return state.confirm;}};
  const ctx=vm.createContext({window,document,location:state.location,history:{},setTimeout(){},clearTimeout(){}});
  vm.runInContext(read('assets/articles-core.js'),ctx);
  vm.runInContext(js,ctx);
  await tick();
  const all=name=>ids['art-app'].querySelectorAll('.'+name);
  return {state,ids,all,one:name=>all(name)[0]};
}

test('첫 20개에서 오늘 새 글로 바로 좁히고 제목·요약·채널 조합을 다시 검색한다',async()=>{
  const {one,all}=await fixture();
  assert.equal(all('art-claim').length,20);
  const today=one('art-scope').children[1];
  today.click();
  assert.equal(all('art-card').length,1);
  assert.equal(today['aria-pressed'],'true');
  one('art-reset').click();
  const search=one('art-search');
  search.value='서류 청구 구글형';
  search.handlers.input();
  assert.equal(all('art-card').length,1);
  assert.equal(one('art-card')['data-article'],'글0');
  search.value='없는 낱말';search.handlers.input();
  assert.ok(one('art-empty'));
});

test('목록과 노하우는 보관으로 안내하고 금소법 문구는 원문을 유지한다',async()=>{
  const {ids,one}=await fixture();
  assert.equal(one('art-claim').children.join(''),'보관');
  assert.equal(one('art-claim')['aria-label'],'보관: 서류 준비');
  assert.equal(ids['art-quota'].children[0].children.join(''),'보관 ');
  assert.equal(ids['art-quota'].children[1].children.join(''),'오늘 2개 남음');
  assert.match(html,/<p class="geumso" role="note">블로그·카페·SNS처럼 불특정 다수에게 공개하는 자료는 반드시 금소법 심의를 받은 뒤 게시하세요\.<\/p>/);
  const guide=read('assets/articles-guide.js');
  assert.ok(guide.includes('**보관하고 복사합니다.** 글을 골라 [보관] → 내 보관함에서 복사'));
  assert.ok(guide.includes('**보관** — [보관]을 누르면'));
});

test('보관을 취소하면 전송하지 않고, 처리 중에는 한 번만 보내며 하루 한도 응답을 반영한다',async()=>{
  const {state,one,all,ids}=await fixture();
  const claims=()=>state.calls.filter(([name])=>name==='art_claim');
  state.confirm=false;
  await one('art-claim').click();
  assert.equal(claims().length,0);
  state.confirm=true;
  state.reply=()=>new Promise(resolve=>{state.respond=resolve;});
  const first=one('art-claim').click();
  assert.equal(state.message,'이 글을 보관할까요?\n\n「서류 준비」\n\n보관한 글은 내 보관함으로 옮겨지고 다른 설계사 목록에서 사라집니다.\n오늘 보관할 수 있는 수: 2개 → 1개');
  assert.ok(all('art-claim').every(b=>b.disabled));
  await one('art-claim').click();
  assert.equal(claims().length,1);
  assert.equal(claims()[0][1].p_id,'글0');
  state.respond({data:[{ok:false,code:'daily_limit',remaining:0}]});
  await first;
  assert.equal(ids['art-toast'].textContent,'오늘은 3개를 모두 보관했어요. 자정이 지나면 다시 보관할 수 있어요.');
  assert.equal(all('art-claim').length,20);
  assert.ok(all('art-claim').every(b=>b.disabled));
});

test('한도를 소진해도 검색은 가능하고, 계정 변경 전 보낸 요청의 결과는 표시하지 않는다',async()=>{
  const full=await fixture(0);
  assert.ok(full.one('art-search'));
  assert.ok(full.all('art-claim').every(b=>b.disabled));
  const {state,one,ids}=await fixture();
  state.reply=()=>new Promise(resolve=>{state.respond=resolve;});
  const pending=one('art-claim').click();
  state.auth('SIGNED_OUT',null);
  state.respond({data:[{ok:true,remaining:1}]});
  await pending;
  assert.equal(state.location.hash,'');
  assert.equal(ids['art-quota'].hidden,true);
  assert.equal(ids['art-topic-open'].hidden,true);
  assert.ok(one('art-gate'));
});
