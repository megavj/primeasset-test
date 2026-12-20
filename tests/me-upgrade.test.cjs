// 패키지 설치 없이 실행하는 화면 계약과 모의 회원 시험. 실측과 터치는 me-upgrade.playwright.cjs에서 검사한다.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createHash} = require('node:crypto');
const read = file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html=read('members/me/index.html'), css=read('assets/me-refresh.css');
const profile=read('assets/ask-profile.js'), locker=read('assets/articles-locker.js');

test('내 정보 전용 화면에서 공통 업무 서식을 적용하고 변경 자산과 정적 캐시를 갱신한다',()=>{
  assert.match(html,/<body class="[^"]*intranet-work me-page">/);
  const refs=[...html.matchAll(/\/assets\/((?:intranet-work|me-refresh|ask-account|ask-profile|articles-locker|articles-core)\.(?:js|css))\?v=(\w+)"/g)];
  assert.deepEqual(refs.map(m=>m[1]),['ask-account.css','ask-profile.css','intranet-work.css','me-refresh.css',
    'ask-account.js','articles-core.js','articles-locker.js','ask-profile.js']);
  for(const [,file,v] of refs)assert.equal(v,createHash('sha256').update(read('assets/'+file)).digest('hex').slice(0,10),file);
  assert.match(read('sw.js'),/^var VERSION = 'pa-static-v[1-9]\d*-[a-z0-9]+(?:-[a-z0-9]+)*';/m);
  for(const page of ['members/admin/ask/index.html','members/articles/index.html'])
    assert.doesNotMatch(read(page),/me-refresh\.css|articles-locker\.js|ask-profile\.js/);
});

test('로고와 본문 시작선, 최대 폭 1168px, 답변 640px, 좁은 화면 한 칸과 고정 메뉴 여백',()=>{
  const work=read('assets/intranet-work.css');
  assert.match(html,/<main class="work-width me-main" id="main"/);
  assert.match(work,/\.work-width\s*\{[^}]*width:var\(--work-width\)/);
  assert.match(work,/\.g-nav\.pa-site-nav \.g-bar\s*\{[^}]*width:var\(--work-width\)/);
  assert.match(css,/--work-width:min\(1168px,100% - 32px\)/);
  assert.match(css,/\.me-main \{ padding:\d+px 0 /);
  assert.match(css,/\.ask-profile-answer \.pa-answer-rich \{ max-width:640px/);
  assert.match(css,/\.me-tabs \{\s*position:sticky; top:var\(--work-nav\)/);
  for(const selector of ['.me-groups','.ask-profile-answer','.ask-account-fields']){
    assert.ok(css.includes(selector+' { grid-template-columns:minmax(0,1fr)'),selector);
  }
  assert.match(css,/scroll-margin-block-end:calc\(\d+px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(css,/\.me-tabs \{ position:static; \}/);
});

test('회원 정보와 통신 범위 유지, 브라우저에 별도 기록을 저장하지 않는다',()=>{
  assert.deepEqual([...profile.matchAll(/\.request\('(\w+)'/g)].map(m=>m[1]).sort(),['askMyStats','askQuota','askStatus']);
  assert.match(profile,/request\('askStatus', \{ id: item.id \}\)/);
  assert.match(profile,/\.rpc\('complete_profile', values\)\.setHeader\('Authorization', 'Bearer ' \+ session.access_token\)/);
  assert.deepEqual([...locker.matchAll(/\.rpc\('(\w+)'/g)].map(m=>m[1]),
    ['art_my_locker','art_my_quota','art_my_uploads','art_get','art_set_uploaded']);
  assert.match(locker,/art_set_uploaded', \{ p_id: x.id, p_done: done, p_url: url \}/);
  assert.match(locker,/K\.unclaimButton/);
  assert.doesNotMatch(profile+locker,/\b(?:fetch|indexedDB|localStorage|sessionStorage|innerHTML)\b/);
  assert.deepEqual([...profile.matchAll(/\bpair\('([^']+)'/g)].map(m=>m[1]),['이름','소속 본부','휴대폰','승인 상태','등급','로그인 계정']);
});

// 실제 화면 생성 코드를 실행한다. HTML 파서 없이 노드, 속성, 이벤트만 제공한다.
async function fixture(status='active',hash='#account-info'){
  const calls=[],location={hash},visits=[],listeners={};
  function node(tagName){
    return {
      tagName,nodeType:1,isConnected:true,children:[],events:{},dataset:{},className:'',classList:{add(){},toggle(){}},
      setAttribute(k,v){
        if(k.startsWith('data-'))this.dataset[k.slice(5)]=v;
        else if(k==='class')this.className=v;
        else this[k]=k==='hidden'||k==='disabled'?true:v;
      },
      removeAttribute(k){delete this[k];},
      addEventListener(k,fn){this.events[k]=fn;},
      append(...kids){this.children.push(...kids);},
      replaceChildren(...kids){this.children=kids;},
      click(){return this.events.click({currentTarget:this});},
      getBoundingClientRect(){return {top:0};},
      querySelector(sel){return this.querySelectorAll(sel)[0];},
      querySelectorAll(sel){
        return this.children.filter(n=>n?.nodeType).flatMap(n=>{
          const matched=sel==='[role=tab]'?n.role==='tab':sel.startsWith('#')?n.id===sel.slice(1):n.className.split(' ').includes(sel.slice(1));
          return [...(matched?[n]:[]),...n.querySelectorAll(sel)];
        });
      }
    };
  }
  const root=node('main');
  const document={getElementById:()=>root,createElement:node,createElementNS:(_,tag)=>node(tag),createTextNode:String};
  const window={addEventListener(type,fn){listeners[type]=fn;},removeEventListener(){},PA_SIGNUP:{fillBranches(){}},PA_ASK:{maskResidentId:s=>s.replace(/000000-1234567/g,'000000-*******')}};
  // 방문 기록 흉내: 바꾸기(replace)와 더하기(push)를 구분해 적어 둔다.
  const history={replaceState(_,__,hash){location.hash=hash;visits.push('replace '+hash);},pushState(_,__,hash){location.hash=hash;visits.push('push '+hash);}};
  const scope=vm.createContext({window,document,location,history,
    MutationObserver:class {observe(){}},URL});
  for(const file of ['ask-account','articles-core','articles-locker'])vm.runInContext(read('assets/'+file+'.js'),scope);
  const recent=Array.from({length:12},(_,i)=>({id:i,status:'done',question:i?'일반 질문':'보험료 000000-1234567',category:i?'기타':'계약 관리'}));
  const items=Array.from({length:13},(_,id)=>({id,title:id?'실손보험':'운전자보험',tags:{}}));
  window.PA_ASK_ACCOUNT.connect=async()=>({
    profile:{status,phone:'',name:'모의회원'},session:{user:{}},check(){},async verify(){},
    client:{async request(name){calls.push(name);return {stats:{recent,total:12},quota:{remaining:2}};}},
    sb:{async rpc(name){
      calls.push(name);
      return {data:{art_my_locker:items,art_my_uploads:[{article_id:0}],art_my_quota:[{allowed:true}]}[name]};
    }}
  });
  vm.runInContext(profile,scope);
  await new Promise(resolve=>setImmediate(resolve));
  const all=s=>root.querySelectorAll(s),one=s=>all(s)[0];
  return {one,all,calls,location,visits,listeners};
}

test('승인 대기와 이용 정지는 계정만 그리며 보관함과 질문 요청을 하지 않는다',async()=>{
  for(const status of ['pending','suspended']){
    const {all,one,calls}=await fixture(status,'#art-locker');
    assert.equal(one('.me-notice').dataset.status,status);
    assert.ok(!one('#account-info').hidden);
    assert.equal(all('[role=tab]').length,0);
    assert.deepEqual(calls,[]);
  }
});

test('질문 바로가기와 통계 접기, 최근 10건 안에서 가려진 번호를 제외한 질문·분야 검색',async()=>{
  const {one,all,calls,location}=await fixture('active','#ask-history');
  assert.equal(one('#ask-history').hidden,false);
  assert.equal(one('#account-info').hidden,true);
  assert.equal(all('.ask-profile-question').length,10);
  assert.equal(one('#me-stats').hidden,true);
  one('.me-stats-toggle').click();
  assert.equal(one('#me-stats').hidden,false);
  one('.me-stats-toggle').click();
  assert.equal(one('.me-stats-toggle')['aria-expanded'],'false');
  const search=one('.me-history-bar').querySelectorAll('.work-search')[0];
  for(const [term,n] of [['보험료 관리',1],['없는질문',0],['1234567',0],['',10]]){
    search.value=term;search.events.input();
    assert.equal(one('#me-questions').children.filter(x=>!x.hidden).length,n);
  }
  one('#me-tab-art-locker').click();
  assert.equal(location.hash,'#art-locker');
  assert.equal(one('#ask-history').hidden,true);
  assert.deepEqual(calls,['askMyStats','art_my_locker','art_my_quota','art_my_uploads']);
});

// 2026-12-21 기능검수 11번
test('탭을 바꾸면 방문 기록에 남고 뒤로가기로 앞 탭에 돌아온다. 처음 열 때와 같은 탭 재선택은 기록을 늘리지 않는다',async()=>{
  const {one,location,visits,listeners}=await fixture('active','');
  assert.equal(one('#account-info').hidden,false);          // 주소에 탭이 없으면 첫 탭
  assert.deepEqual(visits,[]);                              // 처음 열 때는 기록을 건드리지 않는다
  one('#me-tab-account-info').click();                      // 같은 탭 재선택 → 주소만 맞춤
  assert.deepEqual(visits,['replace #account-info']);
  one('#me-tab-ask-history').click();
  one('#me-tab-art-locker').click();
  one('#me-tab-art-locker').click();                        // 같은 탭을 또 눌러도 그대로
  assert.deepEqual(visits,['replace #account-info','push #ask-history','push #art-locker']);
  assert.equal(typeof listeners.popstate,'function');
  location.hash='#ask-history';listeners.popstate();        // 뒤로가기
  assert.equal(one('#ask-history').hidden,false);
  assert.equal(one('#art-locker').hidden,true);
  assert.equal(one('#me-tab-ask-history')['aria-selected'],'true');
  location.hash='#account-info';listeners.popstate();listeners.hashchange(); // 두 알림이 함께 와도 한 번 연 것과 같다
  assert.equal(one('#account-info').hidden,false);
  assert.equal(visits.length,3);                            // 뒤로가기는 기록을 늘리지 않는다
  one('#me-tab-art-locker').click();                        // 돌아온 자리에서 다른 탭으로 → 다시 기록
  assert.equal(visits[3],'push #art-locker');
});

test('보관함 분류별 검색 개수, 더 보기, 검색 초기화는 이미 받은 목록을 사용한다',async()=>{
  const {one,calls}=await fixture('active','#art-locker');
  assert.equal(one('#art-locker-list').children.length,10);
  one('.art-more').click();
  assert.equal(one('#art-locker-list').children.length,12);
  const search=one('.art-locker-search');
  search.value='운전자';search.events.input();
  assert.equal(one('#art-locker-tab-done').children[1].children[0],'1');
  assert.match(one('.art-locker-none').children[0],/올린 글/);
  one('#art-locker-tab-done').click();
  assert.equal(one('#art-locker-panel')['aria-labelledby'],'art-locker-tab-done');
  assert.equal(one('#art-locker-list').children.length,1);
  search.value='';search.events.input();
  one('#art-locker-tab-todo').click();
  assert.equal(one('#art-locker-list').children.length,10);
  assert.deepEqual(calls.filter(k=>k.startsWith('art_')),['art_my_locker','art_my_quota','art_my_uploads']);
});
