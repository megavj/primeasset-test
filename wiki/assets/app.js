(function(){
"use strict";
var LOCK='<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>';
var REDUCED=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js-rv');

/* ================= DATA ================= */
var STEPS=WIKI.steps, CATS=WIKI.cats, GLOSS=WIKI.gloss;
var GROUP_KO={PRODUCT:"상품",RULES:"제도",SALES:"영업"};
var GMAP={};GLOSS.forEach(function(g){GMAP[g[0]]=g;});
function T(k,label){var g=GMAP[k];return '<span class="term" tabindex="0" data-t="'+k+'">'+(label||g[1].split(' (')[0])+'</span>';}

/* ================= STATE ================= */
var member=false;
// Private material is never shipped in this preview.
var pendingTarget=null, observers=[];
var app=document.getElementById('app');
var staticBody=window.WIKI_STATIC?app.innerHTML:null;

function pageUrl(u){return WIKI.base+u;}
function goPage(u){location.href=pageUrl(u);}

/* ================= LOCK ================= */
function lockBlock(title,desc,inner){
  if(member){return '<div class="unlocked"><span class="badge-m">'+LOCK+' MEMBERS</span>'+inner+'</div>';}
  if(signedIn()){return '<div class="locked is-member"><div class="over" style="position:static"><b>'+LOCK+title+'</b><span>로그인되어 있습니다. 화법 원문은 설계사 전용 페이지에서 볼 수 있습니다.</span><a class="btn sm" href="/members/wiki/">화법 원문 보기</a></div></div>';}
  var ghost='';for(var i=0;i<5;i++){ghost+='<i style="width:'+(60+((i*37)%38))+'%"></i>';}
  return '<div class="locked"><div class="ghosttext">'+ghost+'</div><div class="over"><b>'+LOCK+title+'</b><span>'+desc+'</span><button class="btn sm" type="button" data-login>로그인하고 보기</button></div></div>';
}

/* ================= ATLAS (보험카테고리 지도) ================= */
/* 노드 {t:글자, k:모양(M/S/s/t), u:상세 페이지 주소, parts:[[글자,주소]], ch:하위} — 빌더가 content/site2.json에서 생성 */
var MAP=WIKI.map;

var AT={W:1876,ROW:22,FS:{M:20,S:15,s:14,t:13.5},H:{M:46,S:30,s:26},PAD:{M:36,S:20,s:18},GAP:{pill:24,txt:13},CX:795,CR:62,LX:765,RX:825,FX:1404,TOP:64,BOX:{w:182,h:190,row:18}};
var _mctx=null,_mcache={};
function tw(s,fs,bold){
  var key=fs+'|'+(bold?'b':'n')+'|'+s;if(_mcache[key])return _mcache[key];
  if(!_mctx){var cv=document.createElement('canvas');_mctx=cv.getContext('2d');}
  _mctx.font=(bold?'700 ':'400 ')+fs+'px '+getComputedStyle(document.documentElement).getPropertyValue('--font').trim();
  var w=_mctx.measureText(s).width;_mcache[key]=w;return w;
}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function aLayout(n){
  var k=n.k,fs=AT.FS[k];n.fs=fs;n.lines=n.t.split('\n');
  var maxw=0;n.lines.forEach(function(l){maxw=Math.max(maxw,tw(l,fs,k!=='t'));});
  n.w=k==='t'?maxw+4:maxw+AT.PAD[k];
  n.h=k==='t'?AT.ROW*n.lines.length:AT.H[k];
  var total=0,gap=0;
  n.ch.forEach(function(c){aLayout(c);total+=c.sh;if(c.k!=='t')gap=8;});
  if(n.ch.length>1)total+=gap*(n.ch.length-1);
  n.sh=Math.max(total,n.h+(k==='t'?0:10));
  var y=-total/2;n.ch.forEach(function(c){c.ry=y+c.sh/2;y+=c.sh+gap;});
}
function aPlace(n,x,cy,dir){
  n.cy=cy;n.dir=dir;
  if(dir==='R'){n.x0=x;n.x1=x+n.w;}else{n.x1=x;n.x0=x-n.w;}
  n.base=n.k==='t'?cy+(n.lines.length-1)*AT.ROW/2+AT.ROW/2-1:cy;
  var gap=n.k==='t'?AT.GAP.txt:AT.GAP.pill;
  n.ch.forEach(function(c){aPlace(c,dir==='R'?n.x1+gap:n.x0-gap,cy+c.ry,dir);});
}
function elbow(x1,y1,sx,y2,x2){
  if(Math.abs(y1-y2)<.5)return 'M'+x1+' '+y1+'H'+x2;
  var r=Math.min(7,Math.abs(y2-y1)/2),dx=sx>x1?1:-1,dy=y2>y1?1:-1,dx2=x2>sx?1:-1;
  return 'M'+x1+' '+y1+'H'+(sx-dx*r)+'Q'+sx+' '+y1+' '+sx+' '+(y1+dy*r)+'V'+(y2-dy*r)+'Q'+sx+' '+y2+' '+(sx+dx2*r)+' '+y2+'H'+x2;
}
var _aid=0,ANODES={};
function aRender(n,parent){
  var id='a'+(_aid++),dir=n.dir,s='';ANODES[id]=n;
  s+='<g class="nd k'+n.k+'" data-id="'+id+'"'+(n.parts?'':' tabindex="0" role="link" aria-label="'+esc(n.t.replace(/\n/g,' '))+'"')+'>';
  if(parent){
    var gap=parent.k==='t'?AT.GAP.txt:AT.GAP.pill;
    var sx=dir==='R'?parent.x1+gap*.55:parent.x0-gap*.55;
    var py=parent.k==='t'?parent.base+3:parent.cy, px=dir==='R'?parent.x1:parent.x0;
    var cy=n.k==='t'?n.base+3:n.cy, ex=n.k==='t'?(dir==='R'?n.x1:n.x0):(dir==='R'?n.x0:n.x1);
    s+='<path class="ln" d="'+elbow(px,py,sx,cy,ex)+'"/>';
  }
  s+='<g class="lbl">';
  if(n.k==='t'){
    var ax=dir==='R'?n.x0+2:n.x1-2,anchor=dir==='R'?'start':'end';
    s+='<rect class="hit" x="'+n.x0+'" y="'+(n.cy-n.h/2)+'" width="'+n.w+'" height="'+n.h+'"/>';
    s+='<text class="tx" x="'+ax+'" y="'+(n.cy-(n.lines.length-1)*AT.ROW/2+n.fs*.36)+'" text-anchor="'+anchor+'" font-size="'+n.fs+'">';
    if(n.parts){s+='<tspan x="'+ax+'">'+n.parts.map(function(pt){return pt[1]?'<a class="part" href="'+esc(pageUrl(pt[1]))+'" tabindex="0"><tspan>'+esc(pt[0])+'</tspan></a>':esc(pt[0]);}).join('')+'</tspan>';}
    else n.lines.forEach(function(l,i){s+='<tspan x="'+ax+'"'+(i?' dy="'+AT.ROW+'"':'')+'>'+esc(l)+'</tspan>';});
    s+='</text>';
  } else {
    s+='<rect class="sh" x="'+n.x0+'" y="'+(n.cy-n.h/2)+'" width="'+n.w+'" height="'+n.h+'" rx="'+(n.k==='M'?12:8)+'"/>';
    s+='<text class="tx" x="'+(n.x0+n.w/2)+'" y="'+(n.cy+n.fs*.36)+'" text-anchor="middle" font-size="'+n.fs+'">'+esc(n.t)+'</text>';
  }
  s+='</g>';
  n.ch.forEach(function(c){s+=aRender(c,n);});
  return s+'</g>';
}
function aStack(list,dir,x,top){
  var y=top,cys=[];
  list.forEach(function(n){aLayout(n);var cy=y+n.sh/2;aPlace(n,x,cy,dir);cys.push(cy);y+=n.sh+34;});
  return {bottom:y-34,cys:cys};
}
function buildAtlas(){
  _aid=0;ANODES={};
  var L=aStack(MAP.left,'L',AT.LX,AT.TOP),R=aStack(MAP.right,'R',AT.RX,AT.TOP),F=aStack(MAP.far,'R',AT.FX,AT.TOP+120);
  var mid=(AT.TOP+Math.max(L.bottom,R.bottom))/2,allc=L.cys.concat(R.cys).sort(function(a,b){return a-b;}),need=AT.CR*2+70;
  var best=null;for(var i=0;i<=allc.length;i++){var g0=i?allc[i-1]:AT.TOP-200,g1=i<allc.length?allc[i]:Math.max(L.bottom,R.bottom)+200,sz=g1-g0,c=(g0+g1)/2;if(sz<need)continue;var d=Math.abs(c-mid);if(!best||d<best.d)best={c:c,d:d};}
  var cy=Math.round(best?best.c:mid);
  var salesY=Math.max(L.bottom,R.bottom,F.bottom)+54;
  var H=salesY+70+22+AT.BOX.h+40;
  var s='<svg class="atlas-svg" viewBox="0 0 '+AT.W+' '+H+'" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="보험 카테고리 지식지도">';
  s+='<defs><linearGradient id="gM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d6b97e"/><stop offset="1" stop-color="#d6b97e"/></linearGradient>'+
     '<radialGradient id="gC" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="#d6b97e"/><stop offset=".45" stop-color="#d6b97e"/><stop offset="1" stop-color="#d6b97e"/></radialGradient>'+
     '<radialGradient id="gHalo"><stop offset="0" stop-color="#d6b97e" stop-opacity="0"/><stop offset="1" stop-color="#d6b97e" stop-opacity="0"/></radialGradient>'+
     '<linearGradient id="gChain" x1="0" x2="1"><stop offset="0" stop-color="#d6b97e"/><stop offset=".5" stop-color="#d6b97e"/><stop offset="1" stop-color="#d6b97e"/></linearGradient></defs>';
  /* trunk */
  var ymin=Math.min.apply(null,allc.concat([cy])),ymax=Math.max.apply(null,allc.concat([cy]));
  s+='<g class="trunk"><line x1="'+AT.CX+'" y1="'+ymin+'" x2="'+AT.CX+'" y2="'+ymax+'"/>';
  L.cys.forEach(function(y){s+='<line x1="'+AT.LX+'" y1="'+y+'" x2="'+AT.CX+'" y2="'+y+'"/>';});
  R.cys.forEach(function(y){s+='<line x1="'+AT.CX+'" y1="'+y+'" x2="'+AT.RX+'" y2="'+y+'"/>';});
  s+='</g>';
  /* title block */
  s+='<g class="atlas-title"><text class="eyeb" x="60" y="'+(AT.TOP-22)+'">프라임에셋 보험위키</text></g>';
  /* branches */
  var g='';MAP.left.forEach(function(n){g+=aRender(n,null);});MAP.right.forEach(function(n){g+=aRender(n,null);});MAP.far.forEach(function(n){g+=aRender(n,null);});
  s+='<g class="nodes">'+g+'</g>';
  /* center */
  s+='<g class="center" tabindex="0" role="button" aria-label="검색 열기"><circle cx="'+AT.CX+'" cy="'+cy+'" r="'+(AT.CR*2.1)+'" fill="url(#gHalo)"/><circle class="ring" cx="'+AT.CX+'" cy="'+cy+'" r="'+(AT.CR+8)+'"/><circle class="ring r2" cx="'+AT.CX+'" cy="'+cy+'" r="'+(AT.CR+8)+'"/>'+
     '<circle class="core" cx="'+AT.CX+'" cy="'+cy+'" r="'+AT.CR+'" fill="url(#gC)"/>'+
     '<text class="ct" x="'+AT.CX+'" y="'+(cy-6)+'" text-anchor="middle">보험</text><text class="ct" x="'+AT.CX+'" y="'+(cy+22)+'" text-anchor="middle">카테고리</text></g>';
  /* sales process */
  var bx=60,by=salesY,bw=236,bh=66;
  s+='<g class="sales"><g class="nd kB" data-id="sp" tabindex="0" role="link" aria-label="세일즈 프로세스"><g class="lbl"><rect class="sh" x="'+bx+'" y="'+by+'" width="'+bw+'" height="'+bh+'" rx="12"/><text class="tx" x="'+(bx+bw/2)+'" y="'+(by+28)+'" text-anchor="middle" font-size="17">세일즈 프로세스</text><text class="tx2" x="'+(bx+bw/2)+'" y="'+(by+50)+'" text-anchor="middle" font-size="13.5">세일즈 과정</text></g></g>';
  s+='<line class="chain-ln" x1="'+(bx+bw)+'" y1="'+(by+bh/2)+'" x2="'+(bx+bw+18)+'" y2="'+(by+bh/2)+'"/>';
  s+='<text class="chain" x="'+(bx+bw+26)+'" y="'+(by+bh/2+5)+'" font-size="13.5">'+esc(MAP.chain)+'</text>';
  ANODES.sp={t:'세일즈 프로세스',u:MAP.sales};
  var x=bx+bw+26,w=AT.BOX.w,gapx=8,y0=by+bh+20;
  MAP.boxes.forEach(function(b,i){
    var id='sb'+i;ANODES[id]={t:b[0],u:b[2]};
    s+='<g class="nd kX" data-id="'+id+'" tabindex="0" role="link" aria-label="'+(i+1)+'단계 '+esc(b[0])+'"><g class="lbl"><rect class="sh" x="'+x+'" y="'+y0+'" width="'+w+'" height="'+AT.BOX.h+'" rx="12"/>';
    s+='<text class="bn" x="'+(x+14)+'" y="'+(y0+24)+'" font-size="13.5">'+(i+1)+'단계 · '+esc(b[0])+'</text>';
    b[1].forEach(function(l,j){s+='<text class="bl'+(l.charAt(0)==='-'?' sub':'')+'" x="'+(x+14+(l.charAt(0)==='-'?10:0))+'" y="'+(y0+47+j*AT.BOX.row)+'" font-size="13.5">'+esc(l.replace(/^- /,''))+'</text>';});
    s+='</g></g>';x+=w+gapx;
  });
  s+='</g></svg>';
  return s;
}
/* mobile tree list */
function aList(n){
  var label=esc(n.t.replace(/\n/g,' '));
  if(n.parts)return '<span class="al-item al-parts">'+n.parts.map(function(pt){return pt[1]?'<a href="'+pageUrl(pt[1])+'">'+esc(pt[0])+'</a>':esc(pt[0]);}).join('')+'</span>';
  if(!n.ch.length)return '<a class="al-item" href="'+pageUrl(n.u)+'">'+label+'</a>';
  return '<details class="al-'+n.k+'"><summary><span>'+label+'</span><a class="al-go" href="'+pageUrl(n.u)+'" aria-label="'+label+' 열기">열기 →</a></summary><div class="al-kids">'+n.ch.map(aList).join('')+'</div></details>';
}
function buildAtlasList(){
  var all=MAP.left.concat(MAP.right,MAP.far);
  var sales='<details class="al-M"><summary><span>세일즈 프로세스</span><a class="al-go" href="'+pageUrl(MAP.sales)+'">열기 →</a></summary><div class="al-kids">'+MAP.boxes.map(function(b,i){return '<a class="al-item" href="'+pageUrl(b[2])+'">'+(i+1)+'. '+esc(b[0])+'</a>';}).join('')+'</div></details>';
  return '<div class="atlas-list">'+all.map(aList).join('')+sales+'</div>';
}
// 초점이 탭 키로 옮겨졌는지 기억한다(마우스·손가락으로 누른 초점과 구분).
var tabKey=false;
document.addEventListener('keydown',function(e){if(e.key==='Tab')tabKey=true;},true);
document.addEventListener('pointerdown',function(){tabKey=false;},true);
function wireAtlas(){
  var box=document.getElementById('atlas');if(!box)return;
  var svg=box.querySelector('svg');if(!svg)return;
  var frame=svg.parentElement,view=frame.parentElement,hint=box.querySelector('.atlas-hint'),homeBtn=box.querySelector('[data-atlas-home]');
  var hov=null;
  function setHov(el){if(hov===el)return;if(hov)hov.classList.remove('hv');hov=el;if(hov){hov.classList.add('hv');svg.classList.add('hov');}else svg.classList.remove('hov');}
  svg.addEventListener('mouseover',function(e){var nd=e.target.closest('.nd');setHov(nd);});
  svg.addEventListener('mouseleave',function(){setHov(null);});
  // 초점 듣기는 지도 칸(div)에 건다. 그림(svg)에 직접 걸면 일부 브라우저가 그림 전체를 탭 이동 대상으로 만든다.
  frame.addEventListener('focusin',function(e){var nd=e.target.closest('.nd');setHov(nd);if(tabKey)reveal(e.target);});
  frame.addEventListener('focusout',function(){setHov(null);});
  // 지도는 실제 크기 그대로 두고(확대·축소 없음), 화면이 지도보다 좁으면 지도 칸을 옆으로 밀어 본다. 처음엔 가운데(보험 카테고리)를 보여 주고, 마우스로 끌어도 밀린다.
  var panning=false,moved=false,px=0;
  function scrollable(){return frame.scrollWidth>frame.clientWidth+1;}
  function homeLeft(){var k=frame.scrollWidth/AT.W;return Math.max(0,AT.CX*k-frame.clientWidth/2);}
  function centerFrame(){if(scrollable())frame.scrollLeft=homeLeft();}
  // 넘칠 때만: 안내 한 줄을 보이고, 더 볼 것이 남은 쪽 가장자리만 옅게 흐린다(끝에 닿은 쪽은 흐림 없음).
  function edges(){
    var on=scrollable(),max=frame.scrollWidth-frame.clientWidth,x=frame.scrollLeft;
    if(hint)hint.hidden=!on;
    frame.classList.toggle('can-drag',on);
    view.classList.toggle('more-left',on&&x>2);
    view.classList.toggle('more-right',on&&x<max-2);
    view.style.setProperty('--atlas-bar',Math.max(0,frame.offsetHeight-frame.clientHeight-2)+'px');
  }
  centerFrame();edges();
  frame.addEventListener('scroll',edges,{passive:true});
  if('ResizeObserver' in window){var ro=new ResizeObserver(edges);ro.observe(frame);observers.push(ro);}
  else window.addEventListener('resize',edges);
  if(homeBtn)homeBtn.addEventListener('click',function(){
    if(!scrollable())return;
    try{frame.scrollTo({left:homeLeft(),behavior:REDUCED?'auto':'smooth'});}catch(_){frame.scrollLeft=homeLeft();}
  });
  // 탭 키로 가지에 초점이 가면 그 가지가 지도 칸 안, 머리 메뉴 아래에 다 보이도록 칸과 화면을 옮긴다(마우스로 누를 때는 옮기지 않는다).
  function nudge(dx,dy){
    if(dx){try{frame.scrollBy({left:dx,top:0,behavior:'instant'});}catch(_){frame.scrollLeft+=dx;}}
    if(dy){try{window.scrollBy({left:0,top:dy,behavior:'instant'});}catch(_){window.scrollBy(0,dy);}}
  }
  function place(el){
    if(!el.isConnected||!frame.isConnected)return;
    var t=el.classList.contains('nd')?(el.querySelector('.lbl')||el):el.classList.contains('center')?(el.querySelector('.core')||el):el;
    var r=t.getBoundingClientRect(),f=frame.getBoundingClientRect(),dx=0,dy=0;
    if(scrollable()){
      var pad=Math.min(72,f.width*.12);
      if(r.width>f.width-pad*2||r.left<f.left+pad)dx=r.left-(f.left+pad);
      else if(r.right>f.right-pad)dx=r.right-(f.right-pad);
    }
    var bar=document.querySelector('.topbar-in'),top=(bar?Math.max(0,bar.getBoundingClientRect().bottom):0)+16,bottom=window.innerHeight-24;
    if(r.top<top)dy=r.top-top;
    else if(r.bottom>bottom)dy=Math.min(r.bottom-bottom,r.top-top);
    if(Math.abs(dx)>=1||Math.abs(dy)>=1)nudge(Math.round(dx),Math.round(dy));
  }
  function reveal(el){place(el);if(window.requestAnimationFrame)requestAnimationFrame(function(){if(document.activeElement===el)place(el);});}
  svg.addEventListener('pointerdown',function(e){if(e.button===0&&e.pointerType==='mouse'&&scrollable()){panning=true;moved=false;px=e.clientX;}});
  svg.addEventListener('pointermove',function(e){if(!panning)return;var dx=e.clientX-px;if(!moved&&Math.abs(dx)>4){moved=true;svg.setPointerCapture(e.pointerId);}if(moved){frame.scrollLeft-=dx;px=e.clientX;}});
  svg.addEventListener('pointerup',function(){panning=false;});
  svg.addEventListener('pointercancel',function(){panning=false;});
  svg.addEventListener('click',function(e){
    if(moved){moved=false;e.preventDefault();return;}
    if(e.target.closest('.center')){openPal();return;}
    if(e.target.closest('.part'))return; // SVG 링크의 클릭·Enter·새 탭 동작을 브라우저에 맡긴다.
    var nd=e.target.closest('.nd');if(!nd)return;var n=ANODES[nd.getAttribute('data-id')];if(n&&n.u)goPage(n.u);
  });
  svg.addEventListener('keydown',function(e){if(e.key!=='Enter'&&e.key!==' '||e.target.closest('.part'))return;var nd=e.target.closest('.nd');if(nd){e.preventDefault();var n=ANODES[nd.getAttribute('data-id')];if(n&&n.u)goPage(n.u);}else if(e.target.closest('.center')){e.preventDefault();openPal();}});
}

/* ================= VIEWS ================= */
function categoryCards(){return CATS.map(function(c){return '<a class="category-card glass" href="'+WIKI.base+'categories/'+c.id+'/"><span class="eyebrow">'+GROUP_KO[c.g]+'</span><h3>'+esc(c.name)+'</h3><p>'+esc(c.desc)+'</p><span class="card-link">살펴보기 <span aria-hidden="true">↗</span></span></a>';}).join('');}
function viewHome(){return '<section class="wrap wiki-intro"><div><span class="eyebrow">프라임에셋 보험위키</span><h1>보험을 이해하는<br><span class="gt">하나의 지도.</span></h1><p>상품의 구조부터 고지의무와 보상까지.<br>상담에 필요한 기본을 차근차근 연결합니다.</p>'+homeSearchBox()+'</div><div class="intro-guide"><span class="eyebrow">어디부터 살펴볼까요</span><a href="'+WIKI.base+'topics/silson/"><b>치료비 보장의 기본</b><span>실손의료비와 진단비를 구분해 보세요 ↗</span></a><a href="'+WIKI.base+'topics/disclosure/"><b>계약 전, 꼭 확인할 내용</b><span>고지 질문과 답변 기록을 점검하세요 ↗</span></a><a href="'+WIKI.base+'sales/"><b>상담의 흐름을 만드는 순서</b><span>가망고객부터 사후관리까지 살펴보세요 ↗</span></a></div></section><div class="wrap"><div class="wiki-stats"><span><b>'+WIKI.stats.cats+'</b> 지식 분류</span><span><b>'+WIKI.stats.topics+'</b> 소분류</span><span><b>'+WIKI.stats.details+'</b> 세부 항목</span><span><b>'+WIKI.stats.gloss+'</b> 핵심 용어</span></div></div><section class="wrap atlas" id="atlas"><div class="atlas-head"><div><span class="eyebrow">지식지도</span><h2>보험 지식지도</h2><p>가지마다 상세 설명 페이지가 있습니다. 누르면 바로 이어지고, 작은 화면에서는 목록으로 살펴보세요.</p></div><div class="atlas-tools"><button class="ztool" type="button" data-atlas-home>처음 위치로</button></div></div><p class="atlas-hint" hidden>옆으로 밀어 더 보기</p><div class="atlas-view"><div class="atlas-frame">'+buildAtlas()+'</div></div>'+buildAtlasList()+'</section><section class="wrap knowledge-section"><div class="sec-head"><div><span class="eyebrow">기초부터 살펴보기</span><h2>분야별로 깊이 읽기</h2></div><p>정의와 핵심 설명, 실무 점검 항목을 함께 담았습니다.</p></div><div class="category-grid">'+categoryCards()+'</div></section><section class="wrap lounge-banner"><div><span class="eyebrow">회원 전용</span><h2>경험이 쌓이는 설계사 라운지</h2><p>승인된 설계사는 실전 화법 원문을 볼 수 있습니다.</p></div><button class="btn ghost" data-login>설계사 로그인</button></section>';}
function viewSales(){
  var rail=STEPS.map(function(s){return '<a href="#sales" data-target="step-'+s.n+'" data-rail="'+s.n+'"><span class="d">'+s.n+'</span>'+s.short+'</a>';}).join('');
  var steps=STEPS.map(function(s){
    var checks=s.checks.length?'<div class="checks">'+s.checks.map(function(c){return '<div class="check"><b>'+c[0]+'</b><span>'+c[1]+'</span></div>';}).join('')+'</div>':'';
    var diag=s.diag?'<div class="diag" id="diag"><div class="diag-q">고객이 마지막에 망설인다면, 어떤 말에 가깝나요?</div><div class="diag-opts">'+
      '<button type="button" data-d="2">"설계사는 좋은데, 아직 믿고 맡겨도 될지 모르겠다"</button>'+
      '<button type="button" data-d="3">"좋은 건 알겠는데, 지금 당장 꼭 해야 하나?"</button>'+
      '<button type="button" data-d="4">"내 상황(예산, 병력)이랑 조금 안 맞는 것 같다"</button>'+
      '<button type="button" data-d="5">"다른 데가 더 좋지 않을까? 더 비교해보고 싶다"</button>'+
      '</div><div class="diag-out" id="diagOut">하나를 고르면 다시 점검할 단계를 알려드립니다.</div></div>':'';
    var scripts='';
    if(s.n>=2&&s.n<=7){
      var inner='<div class="scripts">'+s.scripts.map(function(x){return '<div class="script"><b>'+x[0]+'</b><p>'+x[1]+'</p></div>';}).join('')+'</div>';
      scripts=lockBlock('실전 화법 · 회원 전용','설계사 전용 · 통합페이지 로그인 후 열람',inner);
    }
    return '<section class="step glass rv" id="step-'+s.n+'" data-step="'+s.n+'"><span class="bgnum" aria-hidden="true">'+(s.n<10?'0':'')+s.n+'</span>'+
      '<span class="step-k">Step '+s.n+' · '+s.k+'</span><h2>'+s.name+'</h2><div class="quote"><span class="gt">'+s.quote+'</span></div><p class="intro">'+s.intro+'</p>'+checks+diag+scripts+
      '<div class="tip"><b>TIP</b>'+s.tip+'</div><a class="permalink" href="'+pageUrl(s.u)+'">'+s.n+'단계 상세 설명 →</a></section>';
  }).join('');
  return '<section class="pagehead"><div class="wrap"><div class="crumbs"><a href="#home">지식지도</a><span>/</span><span>영업</span></div><h1>세일즈 프로세스 <span class="gt">8단계</span></h1><p>고객을 이해하고, 필요한 보장을 설명하고, 계약 이후를 돌보는 상담의 흐름입니다.</p>'+
    '<div class="meta"><span class="tag cy">'+T('AP')+' · 니즈 · '+T('FF')+' · '+T('PT')+' · '+T('CL')+'</span><span class="tag">상담 흐름</span></div></div></section>'+
    '<div class="wrap sales"><nav class="rail" aria-label="단계 이동">'+rail+'</nav><div class="steps">'+steps+'</div></div>';
}

function viewGlossary(){
  return '<section class="pagehead"><div class="wrap"><div class="crumbs"><a href="#home">지식지도</a><span>/</span><span>용어사전</span></div><h1>용어사전</h1><p>문서 본문의 밑줄 용어에 마우스를 올리면 같은 뜻풀이가 바로 뜹니다.</p></div></section>'+
  '<div class="wrap"><div class="gtools"><input id="gq" type="search" placeholder="용어 찾기 (초성 가능)" aria-label="용어 찾기"></div><div class="glist" id="glist">'+
  GLOSS.map(function(g){return '<div class="gitem glass rv" id="g-'+g[0]+'" data-s="'+g[1]+' '+g[2]+'"><h3>'+g[1]+'</h3><p>'+g[2]+'</p></div>';}).join('')+'</div></div>';
}

function viewLounge(){
  var items=[['고객관리 자료','세팅부터 소개 창출까지. 로그인 후 열람하는 관리 자료.','PDF 원문 연결 예정'],['실전 화법 모음','세일즈 8단계 화법 전문과 상황별 응대.','세일즈 페이지와 연동'],['상품 비교 · 시책','보험사별 비교표와 이달의 시책.','통합페이지 연동 예정'],['프리미엄 자료검색기','보유 자료 수천 건 통합 검색.','기존 검색기 연결 예정']];
  var tiles=items.map(function(t){return '<div class="tile glass rv'+(member?' open':'')+'"'+(member?'':' data-login')+'><h3>'+t[0]+'</h3><p>'+t[1]+'</p><span class="st">'+LOCK+(member?t[2]:(signedIn()?'인트라넷에서 열람':'로그인 후 열람'))+'</span></div>';}).join('');
  var top=member?'<div class="note"><b>설계사 화면 미리보기 중</b> 운영 버전에서는 통합페이지 로그인 정보로 자동 인증됩니다. <button class="btn ghost sm" type="button" data-logout style="margin-left:8px">미리보기 끄기</button></div>'
    :signedIn()?'<div class="note"><b>로그인되어 있습니다</b> 설계사 전용 자료는 인트라넷에서 볼 수 있습니다. <a class="btn sm" href="/members/" style="margin-left:8px">설계사 인트라넷</a></div>'
    :'<div class="note"><b>소속 설계사 전용</b> 통합페이지 로그인 후 이용할 수 있습니다. <button class="btn sm" type="button" data-login style="margin-left:8px">로그인</button></div>';
  return '<section class="pagehead"><div class="wrap"><div class="crumbs"><a href="#home">지식지도</a><span>/</span><span>설계사 라운지</span></div><h1>설계사 라운지</h1><p>공개 위키 위에 얹히는 소속 설계사 전용 영역입니다.</p></div></section>'+
    '<div class="wrap" style="padding-block:28px 80px">'+top+'<div class="tiles" style="margin-top:20px">'+tiles+'</div></div>';
}

/* ================= ROUTER ================= */
function go(r,target){
  var hash='#'+r+(target?'~'+target:'');pendingTarget=target||null;
  if(location.hash===hash){render();}else{location.hash=hash;}
}
function render(){
  observers.forEach(function(o){o.disconnect();});observers=[];
  hideTip();
  var raw=location.hash.slice(1);try{raw=decodeURIComponent(raw);}catch(e){}
  if(WIKI.routes[raw]){location.replace(pageUrl(WIKI.routes[raw]));return;}
  if(raw.indexOf('cat-')===0||raw.indexOf('doc-')===0){var rk=raw.split('~')[0];if(WIKI.routes[rk]){location.replace(pageUrl(WIKI.routes[rk]));return;}}
  if(window.WIKI_STATIC&&!location.hash&&!window.WIKI_INITIAL_ROUTE){
    if(app.innerHTML!==staticBody)app.innerHTML=staticBody;
    pendingTarget=null;updateAuthBtn();wireReveal();wireGloss();
    if(window.WIKI_ANCHOR){var wa=document.getElementById(window.WIKI_ANCHOR);if(wa)setTimeout(function(){wa.scrollIntoView({block:'start'});},0);}
    return;
  }
  var h=(location.hash||'#'+(window.WIKI_INITIAL_ROUTE||'home')).slice(1)||'home', navKey='home';
  try{h=decodeURIComponent(h);}catch(e){}
  // Native anchors belong to the current document, not to the hash router.
  if(/^(app|s\d+|d\d+|step-\d+|g-[A-Za-z0-9_-]+|[a-z][a-z0-9-]*)$/.test(h)&&!/^(home|sales|glossary|lounge)$/.test(h)){
    var anchor=document.getElementById(h);
    if(anchor){
      pendingTarget=null;updateAuthBtn();wireReveal();wireGloss();
      setTimeout(function(){anchor.scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'start'});if(h==='app')focusMain();},0);
      return;
    }
  }
  if(h.indexOf('~')>0){var _p=h.split('~');h=_p[0];if(!pendingTarget)pendingTarget=_p[1];}
  if(window.WIKI_STATIC&&h!=='sales'&&h!=='home'&&h!=='glossary'&&h!=='lounge'){if(app.innerHTML!==staticBody)app.innerHTML=staticBody;updateAuthBtn();wireReveal();wireGloss();wireTerms();return;}
  if(h==='home'){app.innerHTML=viewHome();wireHome();}
  else if(h==='sales'){app.innerHTML=viewSales();wireSales();navKey='sales';}
  else if(h==='glossary'){app.innerHTML=viewGlossary();wireGloss();navKey='glossary';}
  else if(false){
  } else {app.innerHTML=viewHome();wireHome();}
  document.querySelectorAll('#nav a').forEach(function(a){var on=a.dataset.r===navKey;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  updateAuthBtn();wireReveal();
  if(pendingTarget){var t=document.getElementById(pendingTarget);pendingTarget=null;if(t){setTimeout(function(){t.scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'start'});},40);return;}}
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);

/* ================= WIRING ================= */
function wireReveal(){
  var els=[].slice.call(document.querySelectorAll('.rv'));
  if(!('IntersectionObserver' in window)||REDUCED){els.forEach(function(e){e.classList.add('in');});return;}
  var io=new IntersectionObserver(function(ents){ents.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<window.innerHeight*.95)e.classList.add('in');else io.observe(e);});
  observers.push(io);
}
var fontsDone=false;
/* 홈 첫 화면 검색: 검색 창(팔레트)과 같은 색인·같은 순서(findDocs)를 쓴다. */
function homeSearchBox(){
  return '<style>'+
    '#homeSearch{max-width:560px;margin:20px 0 0;padding:16px;border:1px solid #dcddd7;border-radius:12px;background:#f5f4f0;color:#1d2b25;text-align:left}'+
    '#homeSearch label{display:block;margin:0 0 8px;font-size:16px;font-weight:700;line-height:1.5;color:#246349}'+
    '#homeSearch input{box-sizing:border-box;display:block;width:100%;min-height:48px;margin:0;padding:10px 14px;border:1px solid #246349;border-radius:8px;background:#fff;color:#1d2b25;font:inherit;font-size:16px}'+
    '#homeSearch input::placeholder{color:#5b6761;opacity:1}'+
    '#homeSearch :focus-visible{outline:3px solid #246349;outline-offset:2px}'+
    '#homeSearch p{margin:8px 0 0;font-size:14px;line-height:1.5;color:#4c5a53}'+
    '#homeSearch p:empty{margin:0}'+
    '#homeRes{max-height:320px;overflow-y:auto;margin-top:10px;border:1px solid #dcddd7;border-radius:8px;background:#fff}'+
    '#homeRes a{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 12px;min-height:44px;box-sizing:border-box;padding:8px 14px;color:#1d2b25;font-size:16px;line-height:1.5;text-decoration:none}'+
    '#homeRes a+a{border-top:1px solid #dcddd7}'+
    '#homeRes a:hover,#homeRes a:focus-visible{background:#f5f4f0}'+
    '#homeRes a:focus-visible{outline-offset:-3px}'+
    '#homeRes strong{font-weight:600;color:#1d2b25}'+
    '#homeRes span{font-size:14px;color:#4c5a53}'+
    '#homeRes mark{padding:0;background:none;color:#246349;font-weight:700}'+
    '</style><div id="homeSearch" role="search"><label for="homeQ">궁금한 내용 찾기</label>'+
    '<input id="homeQ" type="search" placeholder="문서·용어 검색 (초성 가능)" autocomplete="off" spellcheck="false" maxlength="60" enterkeyhint="search" aria-describedby="homeCount" aria-controls="homeRes">'+
    '<p id="homeCount" role="status"></p><div id="homeRes" role="group" aria-label="검색 결과" hidden></div></div>';
}
function wireHomeSearch(){
  var q=document.getElementById('homeQ'),res=document.getElementById('homeRes'),count=document.getElementById('homeCount');if(!q||!res||!count)return;
  var found=[];
  function show(){
    var v=q.value.trim();found=v?findDocs(v):[];
    res.innerHTML=found.map(function(x){return '<a href="'+pageUrl(x.u)+'"><strong>'+hl(x.t,v)+'</strong><span>'+x.s+'</span></a>';}).join('');
    res.hidden=!found.length;res.scrollTop=0;
    count.textContent=!v?'':found.length?(found.length<14?'검색 결과 '+found.length+'건':'관련도 높은 14건')+' · Enter를 누르면 첫 결과가 열립니다.':'"'+v+'"에 맞는 문서가 없습니다. 다른 단어나 초성으로 찾아보세요.';
  }
  q.addEventListener('input',show);
  q.addEventListener('keydown',function(e){
    if(e.isComposing||e.keyCode===229||!found.length)return;
    if(e.key==='Enter'){e.preventDefault();goPage(found[0].u);}
    else if(e.key==='ArrowDown'){e.preventDefault();res.querySelector('a').focus();}
  });
  res.addEventListener('keydown',function(e){
    if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
    var links=[].slice.call(res.querySelectorAll('a')),i=links.indexOf(document.activeElement);if(i<0)return;
    e.preventDefault();
    if(e.key==='ArrowUp'&&i===0)q.focus();
    else links[Math.min(links.length-1,i+(e.key==='ArrowDown'?1:-1))].focus();
  });
}
function wireHome(){
  wireAtlas();wireHomeSearch();
  if(!fontsDone&&document.fonts&&document.fonts.ready){document.fonts.ready.then(function(){if(fontsDone)return;fontsDone=true;_mcache={};if(!location.hash||location.hash==='#home'){
    // 글꼴이 늦게 와도 입력 중인 검색어와 초점이 지워지지 않게 지도 부분만 다시 그린다.
    var box=document.getElementById('atlas');if(!box)return;
    var y=window.scrollY,tmp=document.createElement('template');tmp.innerHTML=viewHome();
    box.replaceWith(tmp.content.getElementById('atlas'));wireAtlas();window.scrollTo(0,y);
  }});}
}
function wireSales(){
  var steps=[].slice.call(document.querySelectorAll('.step'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(ents){ents.forEach(function(e){if(e.isIntersecting){markStep(+e.target.getAttribute('data-step'));}});},{rootMargin:'-45% 0px -50% 0px'});
    steps.forEach(function(s){io.observe(s);});observers.push(io);
  }
  markStep(1);
  var out=document.getElementById('diagOut');
  document.querySelectorAll('[data-d]').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('[data-d]').forEach(function(x){x.classList.toggle('on',x===b);});
      var n=+b.getAttribute('data-d'),s=STEPS[n-1];
      out.innerHTML='<b style="color:var(--fg)">'+n+'단계 '+s.name+'</b>에 구멍이 있다는 신호입니다. '+s.checks.map(function(c){return c[0];}).join(', ')+'을(를) 다시 채우세요. <a href="#sales" data-target="step-'+n+'">'+n+'단계로 이동 →</a>';
    });
  });
}
function markStep(n){
  document.querySelectorAll('.step').forEach(function(s){s.classList.toggle('on',+s.getAttribute('data-step')===n);});
  document.querySelectorAll('[data-rail]').forEach(function(a){var k=+a.getAttribute('data-rail');a.classList.toggle('on',k===n);a.classList.toggle('done',k<n);});
}
function wireGloss(){
  var q=document.getElementById('gq');if(!q)return;
  if(q.dataset.wikiBound)return;q.dataset.wikiBound='1';
  var status=document.createElement('p');status.setAttribute('role','status');status.className='pal-empty';
  q.parentNode.after(status);
  function filter(){var v=q.value.trim(), count=0;document.querySelectorAll('.gitem').forEach(function(it){it.hidden=!!v&&!match(it.getAttribute('data-s'),v);if(!it.hidden)count++;});status.textContent=count?'용어 '+count+'개':'맞는 용어가 없습니다.';}
  q.addEventListener('input',filter);filter();
}

/* ================= SEARCH ================= */
var CHO=['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
function cho(s){var o='';for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);o+=(c>=0xAC00&&c<=0xD7A3)?CHO[Math.floor((c-0xAC00)/588)]:s[i];}return o;}
function isCho(q){return /^[ㄱ-ㅎ\s]+$/.test(q);}
function norm(s){return s.toLowerCase().replace(/\s+/g,'');}
function match(text,q){q=norm(q);if(!q)return true;return isCho(q)?norm(cho(text)).indexOf(q)>-1:norm(text).indexOf(q)>-1;}
var INDEX=WIKI.index;
// 별칭은 띄어쓰기를 제외하고 일치할 때만 해당 문서를 찾는다.
var SEARCH_ALIASES={
  'topics/silson/':['실비','실비보험','의료실비','실손보험','실손의료보험'],
  'articles/claim/01/':['실손24','실비청구','실손청구','실비보험청구','실손보험청구','청구서류']
};

var palScrim=document.getElementById('palScrim'),palInput=document.getElementById('palInput'),palRes=document.getElementById('palRes'),sel=0,results=[];
function hl(t,q){if(!q||isCho(q))return t;var i=t.toLowerCase().indexOf(q.toLowerCase());return i<0?t:t.slice(0,i)+'<mark>'+t.slice(i,i+q.length)+'</mark>'+t.slice(i+q.length);}
function findDocs(q){
  var normalized=norm(q);
  // 제목이 검색어와 같음 → 제목이 검색어로 시작 → 제목에 포함 → 분류 이름에만 포함 순
  function rank(x){var nq=norm(q),t=isCho(nq)?norm(cho(x.t)):norm(x.t);return t===nq?0:t.indexOf(nq)===0?1:t.indexOf(nq)>-1?2:3;}
  return INDEX.map(function(x,i){return [x,i];}).filter(function(p){
    var item=p[0], aliases=SEARCH_ALIASES[item.u];
    return match(item.t+' '+item.s,q)||(aliases&&aliases.indexOf(normalized)!==-1);
  }).sort(function(a,b){return rank(a[0])-rank(b[0])||a[1]-b[1];}).slice(0,14).map(function(p){return p[0];});
}
function runSearch(){
  var q=palInput.value.trim();
  results=q?findDocs(q):INDEX.filter(function(x){return x.s==='지식 분류';});
  sel=0;
  palRes.innerHTML=results.length?results.map(function(x,i){return '<a href="'+pageUrl(x.u)+'" data-pi="'+i+'"'+(i===0?' class="sel"':'')+'>'+hl(x.t,q)+'<span>'+x.s+'</span></a>';}).join(''):'<div class="pal-empty">"'+q.replace(/</g,'&lt;')+'"에 맞는 문서가 없습니다. 다른 단어나 초성으로 찾아보세요.</div>';
}
function openPal(){palInput.value='';runSearch();openDialog(palScrim);}
function closePal(){closeDialog(palScrim);}
function pick(i){var x=results[i];if(!x)return;closePal();goPage(x.u);}
palInput.addEventListener('input',runSearch);
palInput.addEventListener('keydown',function(e){
  if(e.isComposing||e.keyCode===229)return;
  var links=palRes.querySelectorAll('a');
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!links.length)return;sel=(sel+(e.key==='ArrowDown'?1:-1)+links.length)%links.length;links.forEach(function(a,i){a.classList.toggle('sel',i===sel);});links[sel].scrollIntoView({block:'nearest'});}
  else if(e.key==='Enter'){e.preventDefault();pick(sel);}
});
palRes.addEventListener('click',function(e){var a=e.target.closest('a[data-pi]');if(!a)return;e.preventDefault();pick(+a.getAttribute('data-pi'));});
palScrim.addEventListener('click',function(e){if(e.target===palScrim||e.target.closest('[data-pal-close]'))closePal();});
document.getElementById('openPal').addEventListener('click',openPal);

/* ================= AUTH (demo) ================= */
var loginScrim=document.getElementById('loginScrim');
/* 홈페이지 로그인 공유(2026-11-03 위키를 www.primeasset.info/wiki/ 로 이전): 같은 주소의 로그인 정보를 읽어 버튼만 바꿈. 권한 판정은 회원 페이지(RLS)가 함. */
function signedIn(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(!/^sb-[a-z0-9]+-auth-token$/.test(k))continue;var v=JSON.parse(localStorage.getItem(k)||'null');if(v&&v.access_token&&(v.refresh_token||(v.expires_at||0)*1000>Date.now()))return true;}}catch(_){}return false;}
var MEMBER_WIKI='/members/wiki/';
function updateAuthBtn(){var b=document.getElementById('authBtn');var on=signedIn();b.innerHTML=on?'<span class="member-dot"></span>설계사 인트라넷':'설계사 로그인';b.classList.toggle('ghost',on);
  /* 2026-12-03 이사님: 로그인 상태에서 아래쪽 '설계사 로그인' 버튼이 남던 문제 → 로그인 중엔 회원 화면으로 가는 버튼으로 바꾼다(누르면 MEMBER_WIKI). */
  document.querySelectorAll('[data-login]').forEach(function(x){if(x.dataset.loginText==null)x.dataset.loginText=x.textContent;x.textContent=on?'실전 화법 원문 보기':x.dataset.loginText;});}
function setMember(){member=false;toast('전용 자료는 승인된 설계사 로그인 후 열립니다.');}
document.getElementById('authBtn').addEventListener('click',function(){if(signedIn())location.href='https://www.primeasset.info/members/#home';else openDialog(loginScrim);});
document.getElementById('demoLogin').addEventListener('click',function(){location.href=MEMBER_WIKI;});
loginScrim.addEventListener('click',function(e){if(e.target===loginScrim||e.target.hasAttribute('data-close'))closeDialog(loginScrim);});

/* ================= TERMS (TOUCH3-20261127) =================
   글 본문(.article)에서 용어집 단어가 처음 나오는 곳에 점선 밑줄을 달아, 마우스를 올리거나 누르면 짧은 설명이 뜨게 한다.
   한 글에 용어마다 처음 한 번, 최대 8개. 제목·링크·버튼·잠긴 영역은 건드리지 않는다. 실패해도 본문은 그대로. */
function wireTerms(){try{
  var root=document.querySelector('#app .article');if(!root||root.dataset.terms)return;root.dataset.terms='1';
  var list=GLOSS.map(function(g){return [g[0],g[1].split(' (')[0]];}).sort(function(a,b){return b[1].length-a[1].length;});
  var used={},n=0,SKIP=/^(A|BUTTON|H1|H2|H3|H4|H5|H6|CODE|PRE|SUMMARY|LABEL|SCRIPT|STYLE|MARK|TEXTAREA|INPUT)$/;
  function ok(node){for(var p=node.parentNode;p&&p!==root;p=p.parentNode){if(SKIP.test(p.nodeName)||(p.classList&&(p.classList.contains('term')||p.classList.contains('locked')||p.classList.contains('over')||p.classList.contains('crumbs'))))return false;}return true;}
  function find(t){var best=null;list.forEach(function(x){if(used[x[0]])return;var w=x[1],from=0,i;
    while((i=t.indexOf(w,from))>-1){var b=t.charAt(i-1),a=t.charAt(i+w.length);var bad=/[A-Za-z]/.test(w)?(/[A-Za-z0-9]/.test(b)||/[A-Za-z0-9]/.test(a)):((w==='갱신형'&&b==='비')||(w==='실효'&&/[성적]/.test(a))||(w==='부활'&&a==='절'));
      if(!bad){if(!best||i<best.i)best={i:i,x:x};break;}from=i+1;}});return best;}
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),nodes=[],nd;
  while((nd=walker.nextNode()))if(nd.nodeValue.trim()&&ok(nd))nodes.push(nd);
  for(var k=0;k<nodes.length&&n<8;k++){var node=nodes[k],m;
    while(n<8&&(m=find(node.nodeValue))){used[m.x[0]]=1;n++;
      var after=node.splitText(m.i),rest=after.splitText(m.x[1].length);
      var sp=document.createElement('span');sp.className='term';sp.tabIndex=0;sp.setAttribute('data-t',m.x[0]);sp.setAttribute('role','button');sp.setAttribute('aria-label',m.x[1]+' 뜻 보기');sp.textContent=after.nodeValue;
      after.parentNode.replaceChild(sp,after);node=rest;}}
}catch(e){}}
wireTerms();setTimeout(wireTerms,600);

/* ================= TOOLTIP ================= */
var tipPop=document.getElementById('tipPop'),tipFor=null;
function showTip(el){var g=GMAP[el.getAttribute('data-t')];if(!g)return;tipFor=el;tipPop.innerHTML='<b>'+g[1]+'</b>'+g[2];tipPop.hidden=false;
  var r=el.getBoundingClientRect(),w=tipPop.offsetWidth,h=tipPop.offsetHeight;
  var x=Math.min(Math.max(12,r.left+r.width/2-w/2),window.innerWidth-w-12),y=r.top-h-10;if(y<76)y=r.bottom+10;
  tipPop.style.left=x+'px';tipPop.style.top=y+'px';}
function hideTip(){tipPop.hidden=true;tipFor=null;}
document.addEventListener('mouseover',function(e){var t=e.target.closest&&e.target.closest('.term');if(t)showTip(t);});
document.addEventListener('mouseout',function(e){var t=e.target.closest&&e.target.closest('.term');if(t)hideTip();});
document.addEventListener('focusin',function(e){if(e.target.classList&&e.target.classList.contains('term'))showTip(e.target);});
document.addEventListener('focusout',function(e){if(e.target.classList&&e.target.classList.contains('term'))hideTip();});
window.addEventListener('scroll',function(){if(tipFor)hideTip();},{passive:true});

/* ================= GLOBAL CLICKS / KEYS ================= */
document.addEventListener('click',function(e){
  var t=e.target.closest('.term');if(t){showTip(t);return;}
  if(tipFor)hideTip();
  var a=e.target.closest('a[data-target]');if(a){e.preventDefault();go(a.getAttribute('href').slice(1),a.getAttribute('data-target'));return;}
  var j=e.target.closest('a[data-jump]');if(j){e.preventDefault();var el=document.getElementById(j.getAttribute('data-jump'));if(el)el.scrollIntoView({behavior:REDUCED?'auto':'smooth'});return;}
  if(e.target.closest('[data-login]')){if(signedIn())location.href=MEMBER_WIKI;else openDialog(loginScrim);return;}
  if(e.target.closest('[data-logout]')){setMember(false);return;}
  if(e.target.closest('[data-pal]')){openPal();return;}
  if(e.target.closest('#copyPhone')){var num=document.getElementById('phone').textContent;
    try{navigator.clipboard.writeText(num).then(function(){toast('번호를 복사했습니다');},function(){selectPhone();});}catch(err){selectPhone();}}
});
function selectPhone(){var r=document.createRange();r.selectNodeContents(document.getElementById('phone'));var s=window.getSelection();s.removeAllRanges();s.addRange(r);toast('번호를 선택했습니다. Ctrl+C로 복사하세요');}
document.addEventListener('keydown',function(e){
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();palScrim.hidden?openPal():closePal();}
  else if(e.key==='Escape'){closePal();closeDialog(loginScrim);hideTip();}
  else if(e.key==='/'&&palScrim.hidden&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();openPal();}
});
var toastT;function toast(m){var t=document.getElementById('toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(function(){t.hidden=true;},2200);}

var navToggle=document.getElementById('menuToggle');
navToggle.addEventListener('click',function(){var open=navToggle.getAttribute('aria-expanded')!=='true';navToggle.setAttribute('aria-expanded',String(open));document.querySelector('.topbar').classList.toggle('menu-open',open);});
document.querySelector('#nav').addEventListener('click',function(e){if(e.target.closest('a,button')){navToggle.setAttribute('aria-expanded','false');document.querySelector('.topbar').classList.remove('menu-open');}});
var returnFocus=null,activeDialog=null;
function focusMain(){app.setAttribute('tabindex','-1');app.focus({preventScroll:true});}
function visibleFocusTarget(el){
  if(!el||!el.isConnected)return false;
  for(var node=el;node&&node.nodeType===1;node=node.parentElement){if(node.hidden||getComputedStyle(node).display==='none'||getComputedStyle(node).visibility==='hidden')return false;}
  return true;
}
function openDialog(dialog){
  if(activeDialog&&activeDialog!==dialog)activeDialog.hidden=true;
  else if(!activeDialog)returnFocus=document.activeElement;
  activeDialog=dialog;dialog.hidden=false;
  var first=dialog.querySelector('input,button,a[href]');if(first)first.focus();
}
function closeDialog(dialog){
  dialog.hidden=true;if(activeDialog!==dialog)return;activeDialog=null;
  var target=returnFocus;returnFocus=null;
  if(visibleFocusTarget(target))target.focus();
  else if(visibleFocusTarget(navToggle))navToggle.focus();
  else focusMain();
}
[palScrim,loginScrim].forEach(function(dialog){dialog.addEventListener('keydown',function(e){if(e.key!=='Tab')return;var nodes=Array.from(dialog.querySelectorAll('input,button,a[href]')).filter(visibleFocusTarget);if(!nodes.length)return;var first=nodes[0],last=nodes[nodes.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}});});
render();
})();
;(()=>{const s=document.createElement('script');s.src='/assets/premium-gold.js';document.head.append(s)})();
