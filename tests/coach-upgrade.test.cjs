// 별도 설치 없이 검사할 계약과 모의 회원 동작. 실제 배치·초점·대비는 coach-upgrade.playwright.cjs에서 실측한다.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html=read('members/coach/index.html'),css=read('assets/coach.css'),js=read('assets/coach.js');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);

test('코치가 공통 업무 서식과 전용 자산을 순서대로 불러오고 정적 캐시 버전 형식을 유지한다',()=>{
  assert.match(html,/<body class="g-members g-coach intranet-light intranet-work">/);
  const refs=[...html.matchAll(/\/assets\/((?:intranet-work|coach)\.(?:css|js))\?v=([a-f0-9]+)"/g)];
  assert.deepEqual(refs.map(m=>m[1]),['intranet-work.css','coach.css','coach.js']);
  for(const [,name,version] of refs)
    assert.equal(version,createHash('sha256').update(read('assets/'+name)).digest('hex').slice(0,10),name);
  assert.match(read('sw.js'),/^var VERSION = 'pa-static-v[1-9]\d*-[a-z0-9]+(?:-[a-z0-9]+)*';/m);
});

test('로고와 본문에 1168px 기준선을 맞추고 640px 읽기 폭을 확보한다',()=>{
  assert.match(html,/<main class="work-width coach-wrap"/);
  assert.match(css,/--work-width:min\(1168px,100% - 32px\)/);
  const shared=read('assets/intranet-work.css');
  for(const rule of [/\.g-nav\.pa-site-nav \.g-bar\s*\{[^}]*width:var\(--work-width\)/,/\.work-width\s*\{[^}]*width:var\(--work-width\)/])
    assert.match(shared,rule);
  assert.match(css,/--coach-col:calc\(640px \+ 2 \* var\(--work-pad\) \+ 2px\)/);
  assert.match(css,/\[data-mode=coach\] \.coach-main \{[^}]*var\(--talk-col\)/);
  assert.match(css,/@media \(max-width:760px\)[\s\S]*\.coach-main \{ grid-template-columns:minmax\(0,1fr\)/);
  assert.ok(html.indexOf('id="send"')<html.indexOf('id="chips"'));
});

test('입력·개인정보 안내, 여섯 문항과 모드 버튼이 연결되고 최근 기록은 영구 저장하지 않는다',()=>{
  assert.equal(new Set(ids).size,ids.length);
  for(const [,list] of html.matchAll(/(?:aria-(?:labelledby|describedby|controls)|for)="([^"]+)"/g))
    for(const id of list.split(' '))assert.ok(ids.includes(id),id);
  assert.match(html,/id="input"[^>]*aria-describedby="data-note hint"/);
  assert.equal((html.match(/class="diaganswer"/g)||[]).length,6);
  assert.equal((html.match(/aria-pressed=/g)||[]).length,3);
  assert.doesNotMatch(js,/localStorage|sessionStorage|indexedDB|\.fetch\(/);
  assert.deepEqual([...js.matchAll(/\bapi\('([^']+)'/g)].map(m=>m[1]),['whoami','callClaude','adminData','adminSave']);
});

const tick=()=>new Promise(resolve=>setImmediate(resolve));
async function fixture(link=Promise.resolve()){
  const calls=[],flags=new Set();
  function element(){
    return {
      value:'',textContent:'',childNodes:[],events:{},dataset:{},parentElement:{},scrollTop:0,scrollHeight:0,offsetHeight:0,
      style:{removeProperty(){}},classList:{toggle(key,on){if(on)flags.add(key);else flags.delete(key);},contains:key=>flags.has(key),add(){},remove(){}},
      addEventListener(type,fn){this.events[type]=fn;},focus(){},remove(){},scrollIntoView(){},
      getBoundingClientRect(){return {top:0,bottom:0};},
      appendChild(el){this.childNodes.push(el);},append(...els){this.childNodes.push(...els);},insertBefore(el){this.childNodes.unshift(el);},
      replaceChildren(...els){this.childNodes=els;},insertAdjacentHTML(){},
      querySelectorAll(){return [];},querySelector(q){return q==='span'||(q==='.score'&&this.innerHTML?.includes('class="score"'))?element():null;},
      get childElementCount(){return this.innerHTML?1:this.childNodes.length;},
      setAttribute(k,v){this[k]=v;}
    };
  }
  const dom=Object.fromEntries(ids.map(id=>[id,element()]));
  const document={getElementById:id=>dom[id],createElement:element,createDocumentFragment:element,
    querySelector:element,querySelectorAll:()=>[]};
  const profile={status:'active'};
  const window={innerHeight:844,scrollTo(){},paClient:async()=>({rpc:async name=>({data:name==='my_profile'?[profile]:[]})}),
    PA_SIGNUP:{readProfile:async()=>({data:[profile]}),loadBranches:async()=>[],guide:element,resolveProfile:async()=>profile,complete:()=>true},
    paToolSession:()=>({current:()=>1,initialize:async()=>({}),check(){},request:async(_,action,{req})=>{
      if(action==='whoami'){await link;return {user:{},ai:{ready:true},limits:{perHour:20}};}
      calls.push(structuredClone(req));
      if(req.mode==='coach')return {data:{scripts:['추천 문구'],analysis:'분석 내용'}};
      if(req.messages.length===1)return {data:{customer:'안녕하세요'}};
      return {data:{feedback:{score:80,strengths:'공감',weaknesses:'질문',model_script:['모범 답변']}}};
    }})};
  vm.runInNewContext(js,{window,document,matchMedia:()=>({matches:true,addEventListener(){}}),setInterval,clearInterval});
  await tick();
  return {dom,calls};
}

test('모바일 화법 예시는 초안에 붙고 한글 조합 중에는 보내지 않는다. 중복 전송을 막고 새로 시작하면 기록을 비운다',async()=>{
  const {dom,calls}=await fixture();
  assert.equal(dom['coach-limit'].textContent,'회원별 1시간 20회');
  assert.equal(dom.chips.childNodes.length,8);
  const choice=dom.chips.childNodes[0];
  dom.input.value='상황';
  choice.onclick();
  assert.equal(dom.input.value,'상황\n'+choice.textContent);
  dom.input.events.keydown({key:'Enter',isComposing:true});
  dom.input.events.keydown({key:'Enter',shiftKey:true});
  assert.equal(calls.length,0);
  dom.input.events.keydown({key:'Enter',preventDefault(){}});
  dom.send.events.click();
  await tick();
  assert.equal(calls.length,1);
  assert.equal(calls[0].mode,'coach');
  assert.deepEqual(calls[0].messages,[{role:'user',content:'상황\n'+choice.textContent}]);
  assert.deepEqual(calls[0].files,[]);
  assert.equal(dom.recent.childNodes.length,1);
  assert.match(dom.rwrap.innerHTML,/분석 내용/);
  dom.newChat.onclick();
  assert.equal(dom.recent.childNodes.length,0);
  assert.equal(dom.right.hidden,false);
  assert.match(dom.rwrap.innerHTML,/class="rempty"/);
});

test('새 고객과 다시 연습은 이전 답변 없이 새 세션으로 상담시작을 한 번만 전송한다',async()=>{
  const {dom,calls}=await fixture();
  dom.mRole.onclick();
  dom.startBtn.onclick();
  await tick();
  dom.input.value='어서 오세요.';
  dom.send.events.click();
  await tick();
  assert.equal(dom.practiceAgain.hidden,false);
  dom.practiceAgain.onclick();
  await tick();
  assert.equal(calls.length,3);
  assert.equal(calls[0].sessionId,calls[1].sessionId);
  assert.notEqual(calls[1].sessionId,calls[2].sessionId);
  assert.deepEqual(calls[2].messages,[{role:'user',content:'상담시작'}]);
  assert.equal(calls[2].mode,'roleplay');
  assert.equal(dom.practiceAgain.hidden,true);
});

test('연결을 기다리는 동안 적고 보낸 질문은 연결이 확인된 뒤 한 번만 전송한다',async()=>{
  let connect;
  const {dom,calls}=await fixture(new Promise(r=>{connect=r;}));
  assert.equal(dom.app.hidden,false);
  dom.input.value='먼저 적은 질문';
  dom.send.events.click();
  dom.send.events.click();
  await tick();
  assert.equal(calls.length,0);
  connect();
  await tick();await tick();
  assert.equal(calls.length,1);
  assert.deepEqual(calls[0].messages,[{role:'user',content:'먼저 적은 질문'}]);
});
