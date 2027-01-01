/* 프리미엄 실전상담 통합코치: 운영 원본 Index.html의 3개 모드·문구·응답 렌더링을 이식합니다. */
(function(){
  'use strict';

  var app=document.getElementById('app'), kchat=document.getElementById('kchat'),
      input=document.getElementById('input'), send=document.getElementById('send'),
      rwrap=document.getElementById('rwrap'), rhead=document.getElementById('rhead'),
      left=document.getElementById('left'), overlay=document.getElementById('overlay'), modal=document.getElementById('modal'),
      diagform=document.getElementById('diagform'), right=document.getElementById('right'),
      recent=document.getElementById('recent'), practiceAgain=document.getElementById('practiceAgain'),
      reuseNote=document.getElementById('reuseNote');

  var MODE='coach', drafts={}, draft;
  // 2026-12-12 우선개선 2번: 첨부 표시의 컬러 이모지(클립·문서·그림·메모) 대신 20px 단색 선 아이콘(글자색 currentColor)
  var ICONS={
    copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H4v13h1"/>',
    insert:'<path d="M18 17 6 5m0 10V5h10"/>',
    history:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8M12 7v5l3 2"/>',
    clip:'<path d="m21 11-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6L15.7 6.7"/>',
    pdf:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m21 16-5-5-10 9"/>',
    text:'<path d="M4 6h16M4 12h16M4 18h10"/>'
  };
  function icon(name,label){ return '<svg class="cicon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" '+(label?'role="img" aria-label="'+label+'"':'aria-hidden="true"')+' focusable="false">'+ICONS[name]+'</svg>'; }
  var SB=null, ME=null, guard=null, connecting=null;
  function newSid(){ return 'S'+Date.now().toString(36)+Math.random().toString(36).slice(2,7); }

  // 로그인 안내는 홈페이지와 같게, 실제 회원·관리자 권한은 사본 GAS에서 다시 확인합니다.
  const COACH_API_URL = 'https://script.google.com/macros/s/AKfycbwCF7f9U7R7gvM4dNSGJeabSKYz2A5OBu8sqADWbKTjIMdqUTeeOTkRDooirt4JJ0l4/exec';
  const LEGACY_URL = 'https://script.google.com/macros/s/AKfycbyKIz_hvVDlcVscBdGbJ1VCZIHRSz6yrLqRxyAH8WzJfqfQwdVMC-emgg2mPTxVPIk/exec';
  function showGate(html) {
    document.getElementById('coach-gate').hidden=false;
    document.getElementById('coach-gate-msg').innerHTML=html;
    app.hidden=true;
    var panel=document.getElementById('coach-gate');
    /* 12-04 디자인 점검: 연결·확인 실패면 가입 안내 대신 '다시 시도' 버튼 */ const failed = /다시 (시도|열어)/.test(html) && !/<a /.test(html); panel.classList.toggle('pa-gate--error', failed); const oldRetry = panel.querySelector('.pa-gate-retry'); if (oldRetry) oldRetry.remove(); const oldGuide = panel.querySelector('.pa-signup-guide'); if (failed) { if (oldGuide) oldGuide.remove(); const b = document.createElement('button'); b.type = 'button'; b.className = 'g-btn g-btn--gold pa-gate-retry'; b.textContent = '다시 시도'; b.addEventListener('click', () => location.reload()); panel.append(b); return; }
    if(window.PA_SIGNUP&&!panel.querySelector('.pa-signup-guide'))panel.append(window.PA_SIGNUP.guide());
  }
  function safeUrl(value) { try { var u=new URL(String(value||'')); return u.protocol==='https:'&&!u.username&&!u.password; } catch(e){return false;} }
  function clearSession() {
    ME=null; recentCalls=[]; showLimitIfNear(); drafts={}; reset(); clearDiagnostic(); modal.replaceChildren(); overlay.close();
    document.getElementById('stage').textContent='버튼을 누르면 무작위 고객이 카톡을 보냅니다';
    document.getElementById('toast').textContent='';
    document.getElementById('adminBtn').hidden=true;
    document.getElementById('coach-legacy-wrap').hidden=true;
    document.getElementById('coach-legacy').removeAttribute('href');
    showGate('로그인 정보가 바뀌어 입력과 답변을 지웠습니다. <a href="">화면 다시 열기</a>');
  }
  function api(action,payload,generation) { return guard.request(COACH_API_URL,action,payload,generation); }
  async function legacyLink(generation) {
    var url=LEGACY_URL;
    try {
      var r=await SB.rpc('my_menu');
      var candidates=(Array.isArray(r.data)?r.data:[]).filter(function(x){
        var other=/보상\s*답변|보상\s*AI|보험금\s*청구\s*답변|전산\s*답변/i.test(x.name||'')||/AKfycbzNrEdi_|AKfycbz4WjJLM6OR|1ZyOPAVHmWW65aRKq05QFk|AKfycbzVbO8_XxSq8|AKfycbxWVCohTpOA3|AKfycbzfFExpXscK87|\/members\/(claim|it|coach)/.test(x.url||'');
        return !other&&x.unlocked&&safeUrl(x.url);
      });
      var item=candidates.find(function(x){return /AKfycbyKIz|AKfycbw6JIh|AKfycbz8vba3|1rIZRrzlYTgq5g0omTg_02q73sUi83Fp8US200QeoXQc4iPC5Wef6FHZQ/.test(x.url||'');})||candidates.find(function(x){return /통합\s*코치|실전\s*상담|영업\s*비서/.test(x.name||'');});
      if(item)url=item.url;
    }catch(e){}
    if(generation!==guard.current())return;
    document.getElementById('coach-legacy').href=url;document.getElementById('coach-legacy-wrap').hidden=false;
  }
  async function boot() {
    try {
      SB=await window.paClient();
      guard=window.paToolSession(SB,clearSession);
      var session=await guard.initialize(),generation=guard.current();
      if(!session)return showGate('설계사 로그인 후 쓸 수 있어요. <a href="/members/#login">로그인하기</a>');
      // 회원 확인과 답변 서버 연결을 함께 시작하고, 승인 회원이면 연결을 기다리는 동안에도 입력할 수 있게 연다.
      connecting=api('whoami',{},generation);connecting.catch(function(){});
      var profile=(await Promise.all([window.PA_SIGNUP.readProfile(SB,session),window.PA_SIGNUP.loadBranches(SB)]))[0];guard.check(generation);
      if(profile.error)throw new Error('회원 정보를 확인하지 못했어요. 잠시 후 다시 시도해 주세요.');
      var member=await window.PA_SIGNUP.resolveProfile(SB,profile.data&&profile.data[0],session);guard.check(generation);
      if(!window.PA_SIGNUP.complete(member))return showGate('가입 정보를 먼저 입력해 주세요. 이름·휴대폰·소속 본부와 개인정보 동의를 완료해야 가입 신청이 접수됩니다. <a href="/members/#signup">가입 정보 입력</a>');
      if(!member||member.status!=='active')return showGate(member&&member.status==='pending'?'가입 승인 대기 중이에요. 관리자가 승인하면 쓸 수 있어요. <a href="/members/#home">인트라넷으로</a>':'가입 승인된 설계사만 쓸 수 있어요. <a href="/members/#home">인트라넷으로</a>');
      legacyLink(generation);
      document.getElementById('coach-gate').hidden=true;app.hidden=false;
      applyModeUI();reset();setChips(DEFAULTS);
      var memberInfo=await connecting;guard.check(generation);ME=memberInfo;
      document.getElementById('adminBtn').hidden=!(ME.user&&ME.user.admin);
      var status=document.getElementById('coach-status');status.textContent=ME.ai&&ME.ai.ready?'AI 답변 준비됨':'서비스 준비 중입니다. 잠시 후 이용해 주세요.';status.classList.toggle('is-ready',!!(ME.ai&&ME.ai.ready));
      document.getElementById('coach-limit').textContent='회원별 1시간 '+Number(ME.limits&&ME.limits.perHour||30)+'회';

    } catch(e) {if(e.code!=='stale_session')showGate(esc(e.message||'잠시 후 다시 열어 주세요.'));}
  }

  // 이 화면에서 응답이 확인된 횟수만 기억한다. 실제 차단과 안내는 서버가 결정한다.
  var recentCalls=[], limitTimer;
  function showLimitIfNear(){
    var now=Date.now(), limit=Number(ME && ME.limits && ME.limits.perHour || 30);
    recentCalls=recentCalls.filter(function(at){return now-at<3600000;});
    var near=recentCalls.length>=Math.ceil(limit*0.9);
    document.getElementById('coach-limit').classList.toggle('is-near',near);
    if(limitTimer) clearTimeout(limitTimer);
    limitTimer=near ? setTimeout(showLimitIfNear,Math.max(1,recentCalls[0]+3600000-now)) : null;
  }

  // 데스크탑/모바일
  var compact=matchMedia('(max-width:859px)'), modeBtn=document.getElementById('modeBtn');
  function applyView(mobile){
    app.classList.toggle('mob',mobile);
    modeBtn.querySelector('span').textContent=mobile?'데스크탑':'모바일';
  }
  modeBtn.onclick=function(){ applyView(!app.classList.contains('mob')); };
  compact.addEventListener('change',function(){ applyView(compact.matches); });
  applyView(compact.matches);

  // 모드 전환
  document.getElementById('mCoach').onclick=function(){ switchMode('coach'); };
  document.getElementById('mRole').onclick=function(){ switchMode('roleplay'); };
  document.getElementById('mDiag').onclick=function(){ switchMode('diagnostic'); };
  function detachContents(element){
    var fragment=document.createDocumentFragment();
    fragment.append(...element.childNodes);
    return fragment;
  }
  function switchMode(m){
    if(!draft||m===MODE)return;
    draft.text=input.value;
    draft.chatScroll=kchat.scrollTop;
    draft.panelScroll=rwrap.scrollTop;
    draft.chat=detachContents(kchat);
    draft.panel=detachContents(rwrap);
    left.classList.remove('drag');
    document.getElementById('toast').classList.remove('on');
    MODE=m;
    ['mCoach','mRole','mDiag'].forEach(function(id,i){document.getElementById(id).setAttribute('aria-pressed',String(['coach','roleplay','diagnostic'][i]===m));});
    document.getElementById('mCoach').classList.toggle('act',m==='coach');
    document.getElementById('mRole').classList.toggle('act',m==='roleplay');
    document.getElementById('mDiag').classList.toggle('act',m==='diagnostic');
    applyModeUI();
    if(!drafts[m]){ reset(); return; }
    draft=drafts[m];
    input.value=draft.text;
    if(draft.text)autosize();else input.style.removeProperty('height');
    kchat.replaceChildren(draft.chat);
    rwrap.replaceChildren(draft.panel);
    app.classList.toggle('talking',!!draft.messages.length);
    foldDiagnostic(!!draft.folded);
    syncPanels();
    kchat.scrollTop=draft.chatScroll;
    rwrap.scrollTop=draft.panelScroll;
    renderAttach();
    updateControls();
    showReply();
    if(draft.fileError){toast(draft.fileError);draft.fileError=null;}
  }
  function applyModeUI(){ var c=MODE==='coach', r=MODE==='roleplay', d=MODE==='diagnostic';
    reuseNote.textContent='';
    app.dataset.mode=MODE;
    document.getElementById('coach-side').hidden=!c;
    document.getElementById('chatTitle').hidden=d;
    document.getElementById('roomName').textContent=r?'연습 고객':'AI 상담코치';
    var ava=avatar(document.getElementById('roomAva')); ava.hidden=d;
    document.getElementById('stage').hidden=!r;
    document.getElementById('rolebar').hidden=!r;
    document.getElementById('diagbar').hidden=!d;
    document.getElementById('fileBtn').hidden=!c;
    kchat.hidden=d;
    document.querySelector('.inwrap').hidden=d;
    diagform.hidden=!d;
    rhead.textContent=c?'분석 · 코칭':(r?'상담 피드백':'영업역량 진단결과');
    input.placeholder=c?'질문 또는 상담 내용':'고객에게 답장하기';
    var hint=document.getElementById('hint'); hint.textContent='Enter 전송 · Shift+Enter 줄바꿈';
    if(c){ var dragHint=document.createElement('span'); dragHint.className='hint-drag'; dragHint.textContent=' · 파일 드래그 첨부'; hint.appendChild(dragHint); } }

  var POOL=['비싸다고 거절할 때','자료만 달라고 할 때','배우자랑 상의한다고 할 때','다른 곳도 알아본다고 할 때','나중에 한다고 할 때','소개 요청하는 법','잠수 고객 깨우기','첫 인사 멘트','확신 주는 클로징','상담 흐름 분석','실비만 가입한다고 할 때','암보험 필요하냐고 물을 때','인터넷이 더 싸다고 할 때','병력 있어 가입 걱정할 때','전화상담으로 유도하기','가족력으로 보장 확장','상령일 임박 안내','유병자보험 권유 화법'];
  function shuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t; } return a; }
  var DEFAULTS=shuffle(POOL).slice(0,8);
  function setChips(list){ var c=document.getElementById('chips'); c.innerHTML='';
    (list&&list.length?list:DEFAULTS).forEach(function(q){
      var el=document.createElement('button'); el.type='button'; el.className='chip'; el.textContent=q; el.insertAdjacentHTML('beforeend',icon('insert'));
      el.onclick=function(){
        if(send.disabled)return;
        var separator=input.value && !input.value.endsWith('\n') ? '\n' : '';
        input.value+=separator+q;
        focusComposer();
      };
      c.appendChild(el);
    });
  }
  document.getElementById('startBtn').onclick=startRoleplay;
  practiceAgain.onclick=function(){
    if(MODE!=='roleplay'||draft.busy||draft.filePending)return;
    // 피드백 옆에서는 '새로 시작'과 '상담시작'을 한 번에 실행한다.
    reset();
    window.scrollTo(0,0);
    startRoleplay();
  };

  Array.prototype.forEach.call(document.querySelectorAll('.diaganswer'),function(a){ a.addEventListener('input',updateDiagProgress); });
  document.getElementById('diagSubmit').onclick=submitDiagnostic;
  function updateDiagProgress(){ var n=0; Array.prototype.forEach.call(document.querySelectorAll('.diaganswer'),function(a){if(a.value.trim())n++;}); document.getElementById('diagCount').textContent=n+' / 6'; }
  // 결과가 나오면 작성한 답은 접어 두고 필요할 때 펼친다.
  function foldDiagnostic(on){
    draft.folded=on;
    document.getElementById('diagBody').hidden=on;
    document.getElementById('diagProgress').hidden=on;
    var t=document.getElementById('diagToggle');
    draft.reviewed=on||draft.reviewed;
    t.hidden=!draft.reviewed;
    t.textContent=on?'내 답변 보기':'내 답변 접기'; t.setAttribute('aria-expanded',String(!on));
  }
  document.getElementById('diagToggle').onclick=function(){ foldDiagnostic(!draft.folded); };
  function clearDiagnostic(){ Array.prototype.forEach.call(document.querySelectorAll('.diaganswer'),function(a){a.value='';a.closest('.dq').classList.remove('missing');}); document.getElementById('diagErr').style.display='none'; updateDiagProgress(); }
  function submitDiagnostic(){ if(draft.busy||draft.filePending)return;var answers=[], missing=[]; Array.prototype.forEach.call(document.querySelectorAll('.diaganswer'),function(a){var v=a.value.trim();a.closest('.dq').classList.toggle('missing',!v);if(!v)missing.push(a);answers.push(v);});
    if(missing.length){document.getElementById('diagErr').style.display='block';missing[0].focus();return;}
    document.getElementById('diagErr').style.display='none';
    var text='[영업능력 진단 6문항 답변]\n'+answers.map(function(v,i){return (i+1)+'. '+v;}).join('\n\n');
    sendToServer(text,[]);
  }

  // 이름을 다시 수집하거나 별도로 저장하지 않고 승인 회원 정보를 사용합니다.
  overlay.addEventListener('click',function(e){if(e.target===overlay)overlay.close();});
  overlay.addEventListener('close',function(){document.getElementById('adminBtn').focus();});

  function reset(){
    reuseNote.textContent='';
    document.getElementById('toast').classList.remove('on');
    app.classList.remove('talking');
    draft=drafts[MODE]={messages:[], recent:[], files:[], filePending:0, busy:false, sessionId:newSid()};
    input.value=''; input.style.removeProperty('height'); renderAttach(); kchat.replaceChildren();
    if(MODE==='coach'){
      var welcome=textBubble('질문하거나 PDF·이미지·텍스트를 첨부하세요.\n추천 멘트는 대화창에, 피드백은 ‘분석 · 코칭’에 나옵니다.');
      welcome.classList.add('coach-intro');
      var prompt=document.createElement('span');
      prompt.className='coach-short'; prompt.textContent='어떤 상담 상황에서 도움이 필요하세요?';
      welcome.appendChild(prompt); addMsg('them',welcome); down();
      rwrap.innerHTML='<div class="rempty">질문을 보내면 추천 답변과 상황 분석이 여기에 나옵니다.</div>'; }
    else if(MODE==='roleplay'){ document.getElementById('stage').textContent='버튼을 누르면 무작위 고객이 카톡을 보냅니다'; addBubble('sys','설계사처럼 답하면 점수·피드백·모범화법을 드려요.');
      rwrap.innerHTML='<div class="rempty">답변하면 점수·피드백·모범 카톡화법이 여기에 표시됩니다.</div>'; }
    else{ clearDiagnostic(); document.getElementById('diagSubmit').textContent='진단 결과 보기';
      rwrap.innerHTML=''; foldDiagnostic(false); }
    syncPanels();
    updateControls();
  }

  // 기록은 이 화법 대화의 요청 위치와 수신한 답변만 참조한다. 모드별 초안과 함께 비운다.
  function syncPanels(){
    right.hidden=!rwrap.childElementCount;
    practiceAgain.hidden=MODE!=='roleplay'||!rwrap.querySelector('.score');
    recent.replaceChildren();
    recent.parentElement.hidden=!draft.recent.length;
    draft.recent.forEach(function(entry){
      var button=document.createElement('button');
      button.type='button';
      button.innerHTML=icon('history')+'<span></span>';
      button.querySelector('span').textContent=entry.title;
      button.setAttribute('aria-current',String(entry===draft.selected));
      button.onclick=function(){
        showRecord(entry);
        kchat.focus({preventScroll:true});
        reveal(left);
      };
      recent.appendChild(button);
    });
  }
  function showRecord(entry){
    if(draft.selected)draft.selected.request.classList.remove('current');
    entry.request.classList.add('current');
    draft.selected=entry;
    renderAnalysis(entry.data);
    // 첫 추천 문구가 긴 경우에도 그 시작부터 읽는다.
    kchat.scrollTop+=entry.request.getBoundingClientRect().top-kchat.getBoundingClientRect().top-12;
  }
  function reveal(el){
    var rect=el.getBoundingClientRect();
    var nav=document.querySelector('.g-nav').getBoundingClientRect();
    if(rect.top<nav.bottom||rect.bottom>window.innerHeight)
      el.scrollIntoView({block:el===left?'start':'nearest',inline:'nearest'});
  }
  function focusComposer(){
    autosize();
    input.focus({preventScroll:true});
    reveal(left.offsetHeight+96<=window.innerHeight?left:input.closest('.inwrap'));
  }

  // 버블
  // 2026-12-30: 최신 카카오톡처럼 상대는 프로필·이름·흰 말풍선, 나는 노란 말풍선, 시간은 말풍선 밖에 둔다.
  var PERSON='<svg viewBox="0 0 40 40" width="100%" height="100%" aria-hidden="true"><circle cx="20" cy="15.5" r="6.8" fill="#fff"/><path d="M6.5 40c0-8.6 6-14 13.5-14s13.5 5.4 13.5 14z" fill="#fff"/></svg>';
  var COACH='<img src="/assets/logo.svg" alt="" width="22" height="24">';
  function avatar(el){ el.className='ava '+(MODE==='roleplay'?'ava--cust':'ava--coach'); el.innerHTML=MODE==='roleplay'?PERSON:COACH; return el; }
  function div(cls){ var d=document.createElement('div'); d.className=cls; return d; }
  function clock(){ return new Date().toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit'}); }
  function addDay(){
    if(draft.dated)return;
    draft.dated=true;
    addBubble('sys',new Date().toLocaleDateString('ko-KR',{year:'numeric',month:'long',day:'numeric',weekday:'long'})).classList.add('day');
  }
  function addMsg(side,bubble){
    addDay();
    var time=clock(), prev=kchat.lastElementChild, row=div('msg '+side), col=div('mcol'), line=div('mline'), meta=div('tm');
    row.dataset.time=time;
    var cont=!!prev&&prev.classList.contains('msg')&&prev.classList.contains(side)&&prev.dataset.time===time;
    if(cont)row.classList.add('cont');
    if(side==='them'){
      if(!cont){
        row.appendChild(avatar(document.createElement('span')));
        var who=div('who'); who.textContent=MODE==='roleplay'?'연습 고객':'AI 상담코치'; col.appendChild(who);
      }
    }else{ var me=document.createElement('span'); me.className='sr-only'; me.textContent='내 메시지'; col.appendChild(me); }
    var t=document.createElement('time'); t.textContent=time; meta.appendChild(t);
    line.append(bubble,meta); col.appendChild(line); row.appendChild(col); kchat.appendChild(row);
    row.meta=meta;
    return row;
  }
  // 답이 오기 전까지 내 말풍선 옆에 안 읽음 1을 둔다.
  function unread(row){ var n=document.createElement('i'); n.className='un'; n.textContent='1'; n.setAttribute('aria-hidden','true'); row.meta.insertBefore(n,row.meta.firstChild); draft.unread=n; }
  function textBubble(text){
    var b=div('bub'), sp=document.createElement('span'); b.appendChild(sp);
    if(text.length<=500){ sp.textContent=text; return b; }
    sp.textContent=text.slice(0,400)+'…';
    var more=document.createElement('button'); more.type='button'; more.className='more'; more.textContent='전체보기';
    more.onclick=function(){ sp.textContent=text; more.remove(); };
    b.appendChild(more);
    return b;
  }
  function addReq(text,files){
    var first=null;
    (files||[]).forEach(function(f){
      var b;
      if(f.kind==='image'){ b=div('bub bub--img'); var im=document.createElement('img'); im.alt=f.name; im.src='data:'+f.mime+';base64,'+f.data; b.appendChild(im); }
      else{ b=div('bub bub--file'); b.innerHTML=icon(f.kind==='pdf'?'pdf':'text')+'<span>'+esc(f.name)+'</span>'; }
      var r=addMsg('mine',b); first=first||r;
    });
    var row=addMsg('mine',textBubble(text)); unread(row);
    draft.request=first||row;
    draft.requestTitle=text.slice(0,50)+(text.length>50?'…':'');
    down();
  }
  function addBubble(kind,text){
    if(kind==='sys'){ var s=div('kb sys'), sp=document.createElement('span'); sp.textContent=text; s.appendChild(sp); kchat.appendChild(s); down(); return s; }
    var row=addMsg(kind==='me'?'mine':'them',textBubble(text));
    if(kind==='me'){
      var c=document.createElement('button'); c.type='button'; c.className='mcopy'; c.setAttribute('aria-label','내 메시지 복사'); c.innerHTML=icon('copy'); c.onclick=function(){ copyText(text); };
      row.meta.insertBefore(c,row.meta.firstChild); unread(row);
    }
    down();
    return row;
  }
  function down(){ kchat.scrollTop=kchat.scrollHeight; }
  var toBottom=document.getElementById('toBottom');
  function syncBottom(){ toBottom.hidden=kchat.scrollHeight-kchat.scrollTop-kchat.clientHeight<160; }
  kchat.addEventListener('scroll',syncBottom,{passive:true});
  toBottom.onclick=function(){ kchat.scrollTo({top:kchat.scrollHeight,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}); };
  // 실제 제목·탭·고지가 차지한 만큼만 빼고 대화칸 안에서 스크롤한다.
  if(window.ResizeObserver){
    var phone=matchMedia('screen and (max-width:768px)');
    function sizeRoom(){
      if(!phone.matches || app.hidden) return;
      var top=Math.ceil(left.getBoundingClientRect().top+window.scrollY);
      left.style.setProperty('--room-start',top+'px');
    }
    var roomObserver=new ResizeObserver(sizeRoom);
    document.querySelectorAll('.pa-site-nav,.coach-hero,.coach-toolbar,.coach-data-note').forEach(function(el){roomObserver.observe(el);});
    phone.addEventListener('change',sizeRoom);
  }
  // 떠 있는 입력창이 여러 줄로 커져도 마지막 말풍선을 가리지 않는다.
  if(window.ResizeObserver)new ResizeObserver(function(){
    var end=kchat.scrollHeight-kchat.scrollTop-kchat.clientHeight<24;
    left.style.setProperty('--bar',left.querySelector('.inwrap').offsetHeight+'px');
    if(end)down();
  }).observe(left.querySelector('.inwrap'));

  // 입력/전송
  function autosize(){
    reuseNote.textContent='';
    input.style.height='auto';
    input.style.height=Math.min(input.scrollHeight,130)+'px';
  }
  input.addEventListener('input',autosize);
  input.addEventListener('keydown',function(e){ if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();submit();} });
  send.addEventListener('click',submit);
  document.getElementById('newChat').onclick=function(){ if(draft.busy||draft.filePending)return; reset(); (MODE==='diagnostic'?document.querySelector('.diaganswer'):input).focus(); };

  function startRoleplay(){
    if(draft.busy||draft.filePending)return;
    reveal(left);
    if(!draft.messages.length){kchat.replaceChildren();draft.dated=false;}
    app.classList.add('talking');
    draft.messages=[]; draft.stage=''; draft.sessionId=newSid();
    draft.waiting=addBubble('sys','새 고객을 부르는 중…');
    sendToServer('상담시작', []);
  }

  function submit(){ if(draft.busy||draft.filePending)return;var text=input.value.trim(), attachedFiles=draft.files;
    if(!text && !attachedFiles.length) return;
    if(MODE==='coach'){ if(!text&&attachedFiles.length) text='첨부한 상담 내용을 분석해 주세요.'; addReq(text, attachedFiles); }
    else{ addBubble('me', text); }
    draft.files=[]; renderAttach(); input.value=''; autosize(); sendToServer(text,attachedFiles); }

  async function sendToServer(text,files){
    if(draft.busy||draft.filePending)return;
    var generation=guard.current(), owner=draft, mode=MODE, convo=owner.messages;
    // 진단 재시도도 마지막 사용자 입력을 중복해서 쌓지 않습니다.
    if(convo.length&&convo[convo.length-1].role==='user')convo.pop();
    convo.push({role:'user',content:text});owner.busy=true;if(mode!=='diagnostic')app.classList.add('talking');updateControls();owner.lastRequest={text:text,files:files};
    if(MODE!=='diagnostic')addDay();
    var t=document.createElement('div');t.className='typing';t.setAttribute('role','status');t.innerHTML='<i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><b class="tstage">질문 분석 중…</b>';
    var stg=['질문 분석 중…','상황 정리 중…','멘트 작성 중…','마무리 중…'],si=0;
    var stT=setInterval(function(){si=Math.min(si+1,stg.length-1);var el=t.querySelector('.tstage');if(el)el.textContent=stg[si];},6000);
    var wait=t;
    if(MODE!=='diagnostic'){var tb=div('bub');tb.appendChild(t);wait=addMsg('them',tb);wait.classList.add('wait');down();}else{document.getElementById('diagSubmit').textContent='진단 중…';}
    try{
      if(!ME){var info=await connecting;guard.check(generation);ME=info;}
      var res=await api('callClaude',{req:{mode:mode,messages:convo,sessionId:owner.sessionId,files:files}},generation);
      if(!ME||generation!==guard.current()||owner!==drafts[mode])return;
      recentCalls.push(Date.now()); showLimitIfNear();
      if(!validResult(mode,res.data))throw new Error('답변을 완성하지 못했습니다. 다시 받아 주세요.');
      convo.push({role:'assistant',content:JSON.stringify(res.data||{})});
      owner.reply={data:res.data};
    }catch(err){
      if(generation!==guard.current()||owner!==drafts[mode])return;
      owner.reply={error:err.message||'통신 오류'};
      if(err.code==='unauthorized'||err.code==='forbidden'){showGate(esc(err.message)+' <a href="/members/#login">로그인하기</a>');}
    }finally{
      clearInterval(stT);wait.remove();owner.busy=false;
      if(owner.unread){owner.unread.remove();owner.unread=null;}
      if(owner.waiting){owner.waiting.remove();owner.waiting=null;}
      if(draft===owner&&generation===guard.current()){
        updateControls();showReply();
        if(ME&&!app.hidden && MODE!=='diagnostic' && document.activeElement===document.body && !matchMedia('(pointer:coarse)').matches)
          input.focus({preventScroll:true});
      }
    }
  }

  function showReply(){
    var reply=draft.reply;
    if(!reply)return;
    draft.reply=null;
    if(reply.error){
      if(MODE==='diagnostic'){document.getElementById('diagSubmit').textContent='다시 시도';toast(reply.error);}
      else{addRetry(addBubble('sys','⚠ '+reply.error));reveal(left);}
      return;
    }
    (MODE==='coach'?renderCoach:(MODE==='roleplay'?renderRole:renderDiagnostic))(reply.data);
    if(MODE==='diagnostic')document.getElementById('diagSubmit').textContent='다시 진단하기';
    if(MODE==='diagnostic'){
      rwrap.focus({preventScroll:true});
      right.scrollIntoView({block:'start'});
    }else reveal(left);
  }

  // v32: 실패 시 같은 질문으로 다시 받기(입력 다시 칠 필요 없음)
  function addRetry(warning){ var request=draft.lastRequest; if(!request) return; var b=document.createElement('button'); b.className='retrybtn'; b.textContent='↻ 다시 받기';
    b.onclick=function(){
      if(send.disabled)return;
      if(warning)warning.remove();
      b.remove();
      if(MODE==='coach'&&request!==draft.lastRequest)addReq(request.text,request.files);
      sendToServer(request.text, request.files);
    };
    kchat.appendChild(b); down(); }

  function validResult(mode,d) {
    const text=(v)=>typeof v==='string'&&v.trim().length>0;
    const strings=(v)=>Array.isArray(v)&&v.length>0&&v.every(text);
    if(!d||typeof d!=='object'||Array.isArray(d)||d._parseFail)return false;
    if(mode==='coach')return Array.isArray(d.scripts)&&text(d.analysis)&&(d.scripts.length ? d.scripts.every((s)=>text(s)||(s&&text(s.text))) : /(?:도와드릴 수 없|답변할 수 없|제공할 수 없|상담.*관련|보험.*관련|안내할 수 없)/.test(d.analysis));
    if(mode==='roleplay') {
      if(d.feedback==null)return text(d.customer);
      const f=d.feedback, scripts=f.model_script||f.scripts;
      const score=typeof f.score==='number'?f.score:(typeof f.score==='string'&&/^\d{1,3}(?:\/100)?$/.test(f.score)?Number(f.score.split('/')[0]):NaN);
      return f&&typeof f==='object'&&Number.isFinite(score)&&score>=0&&score<=100&&text(f.strengths)&&text(f.weaknesses)&&strings(scripts);
    }
    if(d.status==='questions')return text(d.message)&&strings(d.questions);
    if(!Number.isFinite(d.score)||d.score<0||d.score>100||!text(d.grade)||!Array.isArray(d.scores)||!d.scores.length)return false;
    if(!d.scores.every((s)=>s&&text(s.name)&&Number.isFinite(s.score)&&Number.isFinite(s.max)&&s.max>0&&s.score>=0&&s.score<=s.max&&text(s.reason)))return false;
    return Math.abs(d.scores.reduce((n,s)=>n+s.score,0)-d.score)<0.01&&strings(d.strengths)&&strings(d.gaps)&&strings(d.actions);
  }

  // 렌더: 화법
  function normScripts(arr){ if(!Array.isArray(arr)) return []; return arr.map(function(x){ return (typeof x==='string')?{len:'',label:'',text:x}:{len:(x&&x.len||''),label:(x&&x.label||''),text:(x&&typeof x.text==='string'?x.text:'')}; }).filter(function(o){return o.text;}); }
  function addScriptBubble(o){
    var b=div('bub bub--card'), label=div('klabel');
    label.textContent=(o.len?'['+o.len+'] ':'')+o.label || 'AI 추천';
    var sp=document.createElement('span'); sp.textContent=o.text;
    var c=document.createElement('button'); c.type='button'; c.className='kc';
    c.innerHTML=icon('copy')+'복사'; c.onclick=function(){copyText(o.text);};
    b.append(label,sp,c); addMsg('them',b);
  }
  function renderCoach(d){
    if(d._parseFail){ addBubble('sys','답변을 받지 못했습니다. 아래 "다시 받기"를 눌러 주세요.'); addRetry(); setPanel('<div class="rempty">답변을 완성하지 못했습니다. 다시 받아 주세요.</div>'); return; }
    var sc=normScripts(d.scripts);
    if(sc.length) sc.forEach(addScriptBubble);
    else if(d.analysis) addBubble('you', d.analysis);
    draft.recent.unshift({request:draft.request,title:draft.requestTitle,data:d});
    if(draft.recent.length>5)draft.recent.pop();
    showRecord(draft.recent[0]);
  }
  function renderAnalysis(d){
    var html='';
    if(d.recommended) html+='<div class="sec">가장 추천하는 답변</div><div class="scard"><div class="stext">'+esc(d.recommended)+'</div><button class="copyrec">복사</button></div>';
    if(d.summary) html+='<div class="qsum">'+esc(d.summary)+'</div>';
    if(d.analysis) html+='<div class="sec">상황 분석</div><div class="ptext">'+esc(d.analysis)+'</div>';
    if(d.coaching) html+='<div class="sec">코칭 포인트</div><div class="ptext">'+esc(d.coaching)+'</div>';
    if(d.expected_response) html+='<div class="sec">예상 고객 반응</div><div class="ptext">'+esc(d.expected_response)+'</div>';
    if(d.follow_up) html+='<div class="sec">그때 보낼 후속답변</div><div class="scard"><div class="stext">'+esc(d.follow_up)+'</div><button class="copyfollow">복사</button></div>';
    if(d.compliance) html+='<div class="compl"><b>준법 체크</b><br>'+esc(d.compliance)+'</div>';
    setPanel(html||'<div class="rempty">표시할 내용이 없습니다.</div>');
    var cr=rwrap.querySelector('.copyrec'); if(cr)cr.onclick=function(){copyText(d.recommended||'');};
    var cf=rwrap.querySelector('.copyfollow'); if(cf)cf.onclick=function(){copyText(d.follow_up||'');}; }

  // 렌더: 상담연습
  function renderRole(d){
    if(d._parseFail){ addBubble('sys','답변을 받지 못했습니다. 아래 "다시 받기"를 눌러 주세요.'); addRetry(); setPanel('<div class="rempty">답변을 완성하지 못했습니다. 다시 받아 주세요.</div>'); return; }
    var fb=d.feedback;
    if(fb){ var ms=fb.model_script||fb.scripts||[];
      var html='<div class="sec">점수</div><div class="score">'+esc(String(fb.score==null?'-':fb.score))+'</div>'
        +'<div class="sec">잘한 점</div><div class="ptext">'+esc(fb.strengths||'-')+'</div>'
        +'<div class="sec">보완할 점</div><div class="ptext">'+esc(fb.weaknesses||'-')+'</div>';
      if(fb.breakdown) html+='<div class="sec">항목별 평가</div><div class="ptext">'+Object.keys(fb.breakdown).map(function(k){return esc(k)+': '+esc(fb.breakdown[k]);}).join('<br>')+'</div>';
      if(ms.length) html+='<div class="sec">모범 카톡 화법</div>'+scards(ms)+'<button class="copyall">모범화법 전체 복사</button>';
      if(fb.compliance) html+='<div class="compl"><b>준법 체크</b><br>'+esc(fb.compliance)+'</div>';
      setPanel(html, ms);
      var see=document.createElement('button'); see.type='button'; see.className='fbpill';
      see.innerHTML='<b>'+esc(String(fb.score==null?'-':fb.score).split('/')[0])+'점</b> 피드백 보기';
      see.onclick=function(){ setPanel(html,ms); if(right.getBoundingClientRect().top>left.getBoundingClientRect().top+40)right.scrollIntoView({block:'start'}); rwrap.focus({preventScroll:true}); };
      kchat.appendChild(see); }
    else setPanel('<div class="rempty">고객 카톡에 설계사처럼 답해보세요. 답변하면 점수·피드백·모범화법이 표시됩니다.</div>');
    if(d.stage){
      // 현재 단계는 이름 아래에, 단계가 바뀌었을 때만 대화 사이에도 표시한다.
      document.getElementById('stage').textContent=d.stage;
      if(draft.stage&&draft.stage!==d.stage)addBubble('sys',d.stage);
      draft.stage=d.stage;
    }
    if(d.customer) addBubble('you', d.customer); }

  function renderDiagnostic(d){
    if(d._parseFail){setPanel('<div class="rempty">진단 답변을 받지 못했습니다. 아래 "다시 받기"를 눌러 주세요.</div><button class="retrybtn" id="diagRetry">↻ 다시 받기</button>');document.getElementById('diagRetry').onclick=function(){if(draft.lastRequest&&!draft.busy)sendToServer(draft.lastRequest.text,draft.lastRequest.files);};return;}
    if(d.status==='questions'){
      setPanel('<div class="ptext">'+esc(d.message||'')+'</div>'+(d.questions||[]).map(function(q){return '<div class="qsum">'+esc(q)+'</div>';}).join('')+'<div class="rempty">질문에 번호별로 답해 주세요. 답변이 부족하면 빠진 번호만 다시 안내합니다.</div>');return;
    }
    var list=function(a){return '<ul class="dg-list">'+(a||[]).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';};
    var scores=d.scores||[], html='<div class="dg-top"><div class="dg-total"><div class="sec">총점 · 등급</div><div class="score">'+esc(String(d.score||0))+'점</div><div class="ptext">'+esc(d.grade||'')+'</div></div>'
      +'<div><div class="qsum">'+esc(d.summary||'영업역량 진단')+'</div><div class="compl"><b>한 줄 결론</b><br>'+esc(d.one_line||'')+'</div></div></div>'
      +'<div class="sec">항목별 점수</div><div class="dg-scores">'+scores.map(function(s){return '<div class="scard"><div class="dg-name"><b>'+esc(s.name)+'</b><span>'+esc(s.score)+'/'+esc(s.max)+'</span></div><div class="dg-bar" aria-hidden="true"><i style="width:'+(Number(s.score)/Number(s.max)*100||0)+'%"></i></div><div class="ptext">'+esc(s.reason||'')+'</div></div>';}).join('')+'</div>'
      +'<div class="dg-two"><div><div class="sec">강점</div>'+list(d.strengths)+'</div><div><div class="sec">보완이 필요한 부분</div>'+list(d.gaps)+'</div></div>'
      +'<div class="sec">7일 실행과제</div><div class="dg-acts">'+scards(d.actions||[])+'</div>'
      +'<div class="sec">코치 메시지</div><div class="ptext">'+esc(d.motivation||'')+'</div>';
    foldDiagnostic(true);
    setPanel(html,d.actions||[]);Array.prototype.forEach.call(rwrap.querySelectorAll('.suse'),function(b){b.hidden=true;}); }

  function scards(a){ return a.map(function(s,i){ return '<div class="scard"><div class="stext">'+esc(s)+'</div><button class="suse" data-i="'+i+'">이 답변 입력창에 넣기</button><button class="scopy" data-i="'+i+'">복사</button></div>'; }).join(''); }
  function setPanel(html,scripts){ rwrap.innerHTML=html; var lastScripts=scripts||[];
    Array.prototype.forEach.call(rwrap.querySelectorAll('.scopy'),function(b){ b.onclick=function(){ copyText(lastScripts[+b.getAttribute('data-i')]||''); }; });
    Array.prototype.forEach.call(rwrap.querySelectorAll('.suse'),function(b){
      b.onclick=function(){
        input.value=lastScripts[+b.getAttribute('data-i')]||'';
        document.getElementById('toast').classList.remove('on');
        focusComposer();
        reuseNote.textContent='입력창에 넣었어요. 수정 후 전송하세요';
      };
    });
    var ca=rwrap.querySelector('.copyall'); if(ca) ca.onclick=function(){ copyText(lastScripts.join('\n\n')); };
    rwrap.scrollTop=0;
    syncPanels();
  }

  // 파일
  var fileInput=document.getElementById('fileInput');
  document.getElementById('fileBtn').onclick=function(){ fileInput.click(); };
  fileInput.onchange=function(){ for(var i=0;i<fileInput.files.length;i++) handleFile(fileInput.files[i]); fileInput.value=''; };
  left.addEventListener('dragover',function(e){ e.preventDefault();if(MODE!=='coach'||!draft||draft.busy)return;left.classList.add('drag'); });
  left.addEventListener('dragleave',function(e){ if(!left.contains(e.relatedTarget)) left.classList.remove('drag'); });
  left.addEventListener('drop',function(e){e.preventDefault();left.classList.remove('drag');if(MODE!=='coach'||!draft||draft.busy)return;var fs=e.dataTransfer.files;for(var i=0;i<fs.length;i++)handleFile(fs[i]);});
  function handleFile(file){
    if(!draft||app.hidden||MODE!=='coach'||draft.busy)return;
    var owner=draft;
    if(owner.files.length+owner.filePending>=10){toast('파일은 최대 10개까지 가능합니다');return;}
    owner.filePending++;updateControls();
    readFile(file).then(function(f){
      if(drafts.coach!==owner)return;
      owner.files.push(f);
      if(draft===owner)renderAttach();
    }).catch(function(m){
      if(drafts.coach!==owner)return;
      if(draft===owner)toast(m);else owner.fileError=m;
    }).finally(function(){
      owner.filePending--;
      if(draft===owner)updateControls();
    });
  }
  function renderAttach(){
    var a=document.getElementById('attach'), attachedFiles=draft.files;
    if(!attachedFiles.length){ a.classList.remove('on'); a.innerHTML=''; return; }
    a.classList.add('on');
    a.innerHTML=attachedFiles.map(function(f,i){ var ic=icon(f.kind==='pdf'?'pdf':f.kind==='image'?'image':'text'); return '<span class="achip">'+ic+'<span class="nm">'+esc(f.name)+'</span><button type="button" class="x" aria-label="'+esc(f.name)+' 첨부 제거" data-i="'+i+'">✕</button></span>'; }).join('');
    Array.prototype.forEach.call(a.querySelectorAll('.x'),function(b){ b.onclick=function(){ if(draft.busy)return;attachedFiles.splice(+b.getAttribute('data-i'),1); renderAttach(); }; });
  }
  // 2026-11-25: AI는 사진 한 장 5MB·8000px를 넘으면 거절합니다. 휴대폰 원본 사진은 보내기 전에 긴 변 2000px JPG로 줄입니다.
  var IMG_MAX_SIDE=2000, IMG_MAX_B64=3800000, IMG_KEEP_TYPES=/^image\/(jpeg|png|gif|webp)$/;
  function dataUrlOf(file){ return new Promise(function(ok,no){ var r=new FileReader(); r.onload=function(){ok(String(r.result));}; r.onerror=no; r.readAsDataURL(file); }); }
  async function decodeImage(file){
    if(window.createImageBitmap){ try{ return await createImageBitmap(file,{imageOrientation:'from-image'}); }catch(_){} }
    var url=await dataUrlOf(file);
    return await new Promise(function(ok,no){ var im=new Image(); im.onload=function(){ok(im);}; im.onerror=no; im.src=url; });
  }
  async function shrinkImage(file){
    var type=file.type||'';
    var bmp=await decodeImage(file), w=bmp.width||bmp.naturalWidth, h=bmp.height||bmp.naturalHeight;
    if(!w||!h) throw new Error('size');
    if(IMG_KEEP_TYPES.test(type) && Math.max(w,h)<=IMG_MAX_SIDE && file.size*1.37<=IMG_MAX_B64){
      if(bmp.close) bmp.close();
      return { mime:type, data:(await dataUrlOf(file)).split(',')[1] };
    }
    var k=Math.min(1, IMG_MAX_SIDE/Math.max(w,h)), cw=Math.max(1,Math.round(w*k)), ch=Math.max(1,Math.round(h*k));
    var cv=document.createElement('canvas'); cv.width=cw; cv.height=ch;
    var cx=cv.getContext('2d'); cx.fillStyle='#fff'; cx.fillRect(0,0,cw,ch); cx.drawImage(bmp,0,0,cw,ch);
    if(bmp.close) bmp.close();
    var out='', q=0.85;
    for(var step=0; step<6; step++){
      out=cv.toDataURL('image/jpeg',q).split(',')[1];
      if(out.length<=IMG_MAX_B64) break;
      if(q>0.55) q-=0.1; else { cw=Math.round(cw*0.75); ch=Math.round(ch*0.75); var c2=document.createElement('canvas'); c2.width=cw; c2.height=ch; var x2=c2.getContext('2d'); x2.fillStyle='#fff'; x2.fillRect(0,0,cw,ch); x2.drawImage(cv,0,0,cw,ch); cv=c2; }
    }
    if(!out||out.length>IMG_MAX_B64) throw new Error('big');
    return { mime:'image/jpeg', data:out };
  }
  function readFile(file){ return new Promise(function(resolve,reject){
    var name=file.name||'file', type=file.type||'';
    var isImg=/^image\//.test(type)||/\.(png|jpe?g|webp|gif)$/i.test(name), isPdf=type==='application/pdf'||/\.pdf$/i.test(name), isTxt=/^text\//.test(type)||/\.(txt|csv|md)$/i.test(name);
    if(isPdf&&file.size>10*1024*1024){ reject('파일이 너무 큽니다(약 10MB 이하).'); return; }
    if(isImg&&file.size>40*1024*1024){ reject('사진이 너무 큽니다(약 40MB 이하).'); return; }
    if(isImg){ shrinkImage(file).then(function(img){ resolve({kind:'image',mime:img.mime,name:name,data:img.data}); }, function(){ reject('사진을 읽지 못했습니다. JPG·PNG 사진으로 다시 올려 주세요.'); }); return; }
    var textLimit='텍스트 파일은 20만 자까지 읽을 수 있습니다. 파일을 나눠 올려 주세요.';
    if(isTxt&&file.size>800003){ reject(textLimit); return; }
    var r=new FileReader();
    if(isTxt){ r.onload=function(){ var text=String(r.result); if(text.length>200000){reject(textLimit);return;} resolve({kind:'text',mime:type,name:name,data:text}); }; r.onerror=function(){reject('읽기 실패');}; r.readAsText(file); }
    else if(isImg||isPdf){ r.onload=function(){ resolve({kind:isPdf?'pdf':'image',mime:isPdf?'application/pdf':(type||'image/png'),name:name,data:String(r.result).split(',')[1]}); }; r.onerror=function(){reject('읽기 실패');}; r.readAsDataURL(file); }
    else reject('PDF · 이미지 · TXT 만 가능합니다.'); }); }

  // 공통
  async function copyText(t){
    try{if(navigator.clipboard){await navigator.clipboard.writeText(String(t));}else{var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();var copied=document.execCommand('copy');ta.remove();if(!copied)throw new Error('copy');}toast('복사되었습니다 ✓');}
    catch(e){toast('복사하지 못했어요. 내용을 직접 선택해 복사해 주세요.');}
  }
  var toastT;function toast(m){var el=document.getElementById('toast');el.textContent=m;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){el.classList.remove('on');},6000);}
  function updateControls(){
    var b=draft.busy,locked=b||draft.filePending>0;
    ['send','input','newChat','startBtn','practiceAgain','diagSubmit'].forEach(function(id){document.getElementById(id).disabled=locked;});
    document.getElementById('fileBtn').disabled=b;
    document.querySelectorAll('.chip,#recent button,.suse,.retrybtn').forEach(function(el){el.disabled=locked;});
    document.querySelectorAll('.diaganswer,.attach .x').forEach(function(el){el.disabled=b;});
    app.setAttribute('aria-busy',String(b));
  }
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}

  // 승인된 관리자만 표시하며 서버에서도 is_admin을 확인합니다.
  document.getElementById('adminBtn').onclick=loadAdmin;
  async function loadAdmin(){
    if(!ME||!ME.user||!ME.user.admin)return;
    modal.innerHTML='<h2 id="adminTitle">관리자 모드</h2><p role="status">불러오는 중…</p><button class="ghost" id="adminClose">닫기</button>';
    document.getElementById('adminClose').onclick=function(){overlay.close();};overlay.showModal();
    var generation=guard.current();
    try{var stats=await api('adminData',{},generation);guard.check(generation);await nameStats(stats);guard.check(generation);renderStats(stats);}catch(e){if(generation!==guard.current())return;modal.innerHTML='<h2 id="adminTitle">관리자 모드</h2><p role="alert">'+esc(e.message)+'</p><button class="ghost" id="adminClose">닫기</button>';document.getElementById('adminClose').onclick=function(){overlay.close();};}
  }
  // 2026-12-28 이사님 지시: 관리자 통계에 회원 번호 대신 본부·이름·연락처를 그대로 표시한다. 탈퇴 등으로 못 찾으면 기존 번호 유지.
  async function nameStats(s){
    var map={};
    try{
      for(var from=0;;from+=1000){
        var r=await SB.from('members').select('id,name,branch,phone').order('id').range(from,from+999);
        if(r.error)return;
        (r.data||[]).forEach(function(m){
          var key='회원 '+String(m.id).slice(0,8),d=String(m.phone||'').replace(/\D/g,'');
          var label=[m.branch,m.name,d.length===11?d.slice(0,3)+'-'+d.slice(3,7)+'-'+d.slice(7):m.phone].filter(Boolean).join(' · ');
          map[key]=map[key]===undefined?label:'';
        });
        if((r.data||[]).length<1000)break;
      }
    }catch(e){return;}
    (Array.isArray(s.agents)?s.agents:[]).forEach(function(a){a.name=map[a.name]||a.name;});
    (Array.isArray(s.recent)?s.recent:[]).forEach(function(x){x.who=map[x.who]||x.who;});
  }
  function renderStats(s){
    var daily=Array.isArray(s.daily)?s.daily:[],agents=Array.isArray(s.agents)?s.agents:[],keywords=Array.isArray(s.keywords)?s.keywords:[],recent=Array.isArray(s.recent)?s.recent:[];
    var maxd=Math.max.apply(null,daily.map(function(d){return Number(d.count)||0;}).concat([1]));
    var over=s.budget>0&&s.monthCost>=s.budget,bp=s.budget>0?Math.min(100,Math.max(0,s.monthCost/s.budget*100)):0;
    var html='<h2 id="adminTitle">사용 통계 <small> · '+esc(s.model)+'</small></h2>'
      +'<div class="cards">'+card(s.total,'총 사용')+card(s.coachN,'화법')+card(s.roleN,'상담연습')+card(s.diagnosticN||0,'영업능력 진단')+card(s.today,'오늘')+card(s.sessions,'세션')+card('$'+s.cost,'누적비용')+card((s.accessStats||{}).total||0,'총 접속')+card((s.accessStats||{}).success||0,'로그인 성공')+card((s.accessStats||{}).today||0,'오늘 접속')+'</div>'
      +'<div class="sec">비용 가드레일 (이번 달)</div><div class="budget"><div>$'+esc(s.monthCost)+(s.budget>0?' / 예산 $'+esc(s.budget)+(over?'  ⚠ 초과':''):'  (예산 미설정)')+'</div>'+(s.budget>0?'<div class="bbar"><div class="bfill'+(over?' over':'')+'" style="width:'+bp+'%"></div></div>':'')+'</div>'
      +'<div class="sec">설정</div><form id="adminConfig" class="cfgrow">'
      +'<div class="field"><label for="cfgModel">클로드 모델</label><select id="cfgModel">'+['claude-opus-5-6','claude-sonnet-5-5'].map(function(m){return '<option value="'+m+'"'+(s.model===m?' selected':'')+'>'+m+'</option>';}).join('')+'</select></div>'
      +'<div class="field"><label for="cfgBudget">월 예산($,0=무제한)</label><input id="cfgBudget" type="number" min="0" step="any" required value="'+esc(s.budget||0)+'"></div><button class="btn" id="cfgSave" type="submit">저장</button></form><p id="cfgOk" role="status"></p>'
      +'<div class="sec">최근 14일 추이</div><div class="bars" role="list" aria-label="최근 14일 사용 횟수">'+daily.map(function(d){return '<div class="bar" role="listitem" aria-label="'+esc(d.date)+' '+esc(d.count)+'회"><div class="fill" style="height:'+(Math.max(0,Number(d.count)||0)/maxd*100)+'%"></div><div class="d">'+esc(d.date)+'</div></div>';}).join('')+'</div>'
      +'<div class="sec">설계사별 사용 TOP</div><div class="kw">'+(agents.length?agents.map(function(a){return '<span>'+esc(a.name)+' <b>'+esc(a.count)+'</b></span>';}).join(''):'<span>데이터 없음</span>')+'</div>'
      +'<div class="sec">자주 묻는 키워드</div><div class="kw">'+(keywords.length?keywords.map(function(k){return '<span>'+esc(k.word)+' <b>'+esc(k.count)+'</b></span>';}).join(''):'<span>데이터 없음</span>')+'</div>'
      +'<div class="sec">최근 기록</div><div class="coach-table"><table><caption class="sr-only">최근 사용 기록</caption><thead><tr><th scope="col">시각</th><th scope="col">설계사</th><th scope="col">모드</th><th scope="col">내용</th></tr></thead><tbody>'
      +(recent.length?recent.map(function(r){return '<tr><td>'+esc(r.time)+'</td><td>'+esc(r.who)+'</td><td>'+esc(r.mode)+'</td><td>'+esc(r.q)+'</td></tr>';}).join(''):'<tr><td colspan="4">데이터 없음</td></tr>')+'</tbody></table></div>'
      +'<div class="foot">'+(safeUrl(s.sheetUrl)?'<a href="'+esc(s.sheetUrl)+'" target="_blank" rel="noopener noreferrer">전체 시트 열기 ↗</a>':'<span></span>')+'<button class="ghost" id="adC2">닫기</button></div>';
    modal.innerHTML=html;
    document.getElementById('adC2').onclick=function(){overlay.close();};
    document.getElementById('adminConfig').onsubmit=async function(event){
      event.preventDefault();var save=document.getElementById('cfgSave'),out=document.getElementById('cfgOk');
      var model=document.getElementById('cfgModel').value,budget=Number(document.getElementById('cfgBudget').value);
      if(!Number.isFinite(budget)||budget<0){out.textContent='월 예산은 0 이상의 숫자로 입력해 주세요.';return;}
      save.disabled=true;save.textContent='저장 중…';out.textContent='';
      try{await api('adminSave',{model:model,budget:budget});out.textContent='저장됨 ✓';}catch(e){out.textContent=e.message;}finally{save.disabled=false;save.textContent='저장';}
    };
  }
  function card(n,l){return '<div class="card"><div class="n">'+esc(n==null?0:n)+'</div><div class="l">'+esc(l)+'</div></div>';}
  window.paToolReady=window.paToolReady||{};window.paToolReady.coach=true;
  boot();

})();
