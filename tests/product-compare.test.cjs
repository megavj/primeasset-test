// 2026-12-21 상품비교자료 탭(이사님 승인 시안2, pa-static-v70-compare)
// 브라우저 없이 확인한다: 찾기 점수, 회사·자료별 최신 달, 탭 수·순서·키보드 이동(기존 세 탭 그대로),
// 탭을 열 때만 자료 받기, 크게 보기, 로그아웃 때 비우기. 저장소(Supabase)는 흉내 낸 것만 쓴다.
// 실제 화면(390·1440, 두 손가락 확대, 원문 PDF 새 창)은 Playwright 로 따로 확인했다.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createHash} = require('node:crypto');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html = read('product/index.html');
const js = read('assets/product-compare.js');
const css = read('assets/product-compare.css');
const productJs = read('assets/product.js');
const library = read('assets/product-library.js');
const core = (()=>{ const window={}; vm.runInNewContext(js,{window}); return window.ProductCompare.core; })();

/* 시험용 목록: A+에셋 생명보험 라인업 12월(최신)·10월(지난 달), A+에셋 손해보험 라인업 11월(이 자료의 최신), 인카금융 11월 */
const doc = (key,co,month,name,rows) => rows.map(([head,kw,text],i)=>({
  id:key+'-'+(i+1),co,month,doc:name,page:i+1,pages:rows.length,
  img:'docs/'+key+'/p/'+String(i+1).padStart(3,'0')+'.webp',thumb:'docs/'+key+'/t/'+String(i+1).padStart(3,'0')+'.webp',
  pdf:'docs/'+key+'/doc.pdf',head,kw,text}));
const sample = {pages:[
  ...doc('aaa111','A+에셋','2026-12','생명보험 라인업',[
    ['표지 · 생명보험 라인업',[],'A+ ASSET LINE UP 2026.12'],
    ['간병인 사용 입원 일당',['간병인','입원'],'간병인 사용 입원 일당 요양병원 제외'],
    ['비급여 암 주요치료비 · 일반심사형',['암','비급여','주요치료'],'암 주요치료비 비급여 연간 1회']]),
  ...doc('bbb222','A+에셋','2026-10','생명보험 라인업',[
    ['표지 · 생명보험 라인업',[],'A+ ASSET LINE UP 2026.10'],
    ['간병인 사용 입원 일당',['간병인'],'간병인 사용 입원 일당']]),
  ...doc('ddd444','A+에셋','2026-11','손해보험 라인업',[
    ['표지 · 손해보험 라인업',[],'A+ ASSET 손해보험 LINE UP 2026.11'],
    ['간병인사용일당 · 일반심사형',['간병인','일당'],'간병인사용일당 손해보험사 비교']]),
  ...doc('ccc333','인카금융','2026-11','주력상품 상품비교',[
    ['표지 · 주력상품 상품비교',['치매','암'],''],
    ['어린이·운전자·주택',['운전자','어린이'],'운전자보험 변호사선임비용 간병인 지원']])
]};
const found = (pages,query,all) => Array.from(core.search(pages,query,all).items,item=>item.page.id);

test('찾기 점수: 쪽 제목 +10(제목 첫머리면 +2 더), 키워드 +4, 본문 +1 — 낱말 하나라도 없으면 뺀다',()=>{
  const [page] = core.prepare({pages:[{id:'k-1',co:'가',month:'2026-12',doc:'문서',page:1,pages:2,
    head:'순환계 주요치료비 · 일반심사형',kw:['순환계','통합치료비'],text:'뇌혈관 심장 순환계 수술'}]});
  const score = query => core.score(page,core.queryWords(query));
  assert.equal(score('순환계'),12+4+1);        // 제목 첫머리 + 키워드 + 본문
  assert.equal(score('주요치료비'),10);        // 제목 가운데
  assert.equal(score('치료비'),10+4);          // 제목 + 키워드(통합치료비) 안에 든 낱말
  assert.equal(score('뇌혈관'),1);             // 본문만
  assert.equal(score('암통합치료비'),4);       // 낱말 안에 키워드가 통째로 들어 있음
  assert.equal(score('순환계 뇌혈관'),17+1);   // 낱말마다 더한다
  assert.equal(score('주요 치료비'),10+14);
  assert.equal(score('순환계 치매'),0);        // 하나라도 없으면 0
  assert.equal(score(''),0);
  const [other] = core.prepare({pages:[{id:'k-2',co:'가',month:'2026-12',doc:'문서',page:2,pages:2,
    head:'입원 일당 (KB 5.10.10)',kw:['암'],text:'ＬＩＮＥ　ＵＰ'}]});
  const loose = query => core.score(other,core.queryWords(query));
  assert.equal(loose('입원일당'),12);          // 띄어쓰기가 달라도 찾는다
  assert.equal(loose('kb'),10);                // 대소문자
  assert.equal(loose('line'),1);               // 전각 글자
  assert.equal(loose('암보험'),0);             // 한 글자 키워드는 긴 낱말에 끼워 맞추지 않는다
  assert.deepEqual(Array.from(core.queryWords('  암   비급여 암 ')),['암','비급여']);   // 빈칸으로 나누고 같은 낱말은 한 번
  assert.deepEqual(Array.from(core.queryWords('ＫＢ 손보')),['kb','손보']);
  assert.equal(core.queryWords('a b c d e f g h i j').length,8);
  assert.equal(core.queryWords(null).length,0);
});

test('기본은 회사·자료마다 가장 최근 달만, 체크하면 지난 달도 — 낱말이 없으면 표지만',()=>{
  const pages = core.prepare(sample);
  assert.equal(pages.length,9);
  assert.deepEqual(Object.fromEntries([...core.latestByDoc(pages)].map(([group,month])=>[group.replace('\n',' / '),month])),
    {'A+에셋 / 생명보험라인업':'2026-12','A+에셋 / 손해보험라인업':'2026-11','인카금융 / 주력상품상품비교':'2026-11'});
  assert.deepEqual(found(pages,'',false),['aaa111-1','ddd444-1','ccc333-1']);              // 최신 자료의 표지
  assert.deepEqual(found(pages,'',true),['aaa111-1','ddd444-1','ccc333-1','bbb222-1']);    // 전체 자료의 표지(최근 달 먼저)
  assert.deepEqual(found(pages,'간병인',false),['aaa111-2','ddd444-2','ccc333-2']);        // 생명보험 라인업 10월은 지난 달이라 빠진다
  assert.deepEqual(found(pages,'간병인',true),['aaa111-2','ddd444-2','bbb222-2','ccc333-2']);
  assert.deepEqual(found(pages,'암 비급여',false),['aaa111-3']);                           // '암'만 있는 쪽은 빠진다
  assert.deepEqual(found(pages,'운전자',false),['ccc333-2']);
  assert.deepEqual(found(pages,'없는낱말',true),[]);
  // 같은 회사 안에서도 자료가 다르면 따로 본다: 12월 것이 없는 손해보험 라인업은 11월이 기본으로 보인다(변경2)
  assert.ok(found(pages,'',false).includes('ddd444-1') && !found(pages,'',false).includes('bbb222-1'));
  // 자료 이름의 띄어쓰기·대소문자만 다른 것은 같은 자료로 본다
  const twin = core.prepare({pages:[
    {id:'t1-1',co:'가회사',month:'2026-12',doc:'KB 라인업',page:1,pages:1,head:'표지',kw:[],text:''},
    {id:'t2-1',co:'가회사',month:'2026-11',doc:'kb라인업',page:1,pages:1,head:'표지',kw:[],text:''},
    {id:'t3-1',co:'나회사',month:'2026-11',doc:'KB 라인업',page:1,pages:1,head:'표지',kw:[],text:''}]});
  assert.deepEqual(found(twin,'',false),['t1-1','t3-1']);                                  // 회사가 다르면 따로
});

test('결과 순서: 점수 → 최근 달 → 회사 → 자료 → 쪽',()=>{
  const row = (id,co,month,name,page,head) => ({id,co,month,doc:name,page,pages:9,head,kw:[],text:'치매'});
  const pages = core.prepare({pages:[
    row('d1-3','나회사','2026-12','나 자료',3,'셋째'),row('d1-1','나회사','2026-12','나 자료',1,'첫째'),
    row('d2-2','나회사','2026-12','가 자료',2,'둘째'),row('d3-1','가회사','2026-12','다 자료',1,'표지'),
    row('d4-5','가회사','2026-11','다 자료',5,'치매 간병비'),row('d5-1','다회사','2026-10','마 자료',1,'표지'),
    row('d6-2','가회사','2026-10','바 자료',2,'둘째')]});
  assert.deepEqual(found(pages,'치매',true),['d4-5','d3-1','d2-2','d1-1','d1-3','d6-2','d5-1']);   // 10월 자료는 회사 이름이 앞서도 12월 뒤
  assert.deepEqual(found(pages,'치매',false),['d3-1','d2-2','d1-1','d1-3','d6-2','d5-1']);   // '다 자료' 11월은 지난 달, '바 자료' 10월은 그 자료의 최신
});

test('목록(index.json)의 모양이 틀린 줄과 위험한 경로는 쓰지 않는다',()=>{
  const ok = {id:'abc123-2',co:'A+에셋',month:'2026-12',doc:'문서',page:2,pages:5,img:'docs/abc123/p/002.webp',
    thumb:'docs/abc123/t/002.webp',pdf:'docs/abc123/doc.pdf',head:'제목',kw:['가'],text:'본문'};
  const bad = [null,'글자',42,{...ok,id:'abc123'},{...ok,id:'../x-1'},{...ok,page:0},{...ok,page:1.5},{...ok,page:'둘'},
    {...ok,month:'2026-13'},{...ok,month:'202612'},{...ok,month:''}];
  assert.equal(core.prepare({pages:[...bad,ok]}).length,1);
  for (const empty of [null,{}, {pages:'x'}]) assert.equal(core.prepare(empty).length,0);
  const paths = change => { const [p] = core.prepare({pages:[{...ok,...change}]}); return [p.img,p.thumb,p.pdf]; };
  assert.deepEqual(paths({}),['docs/abc123/p/002.webp','docs/abc123/t/002.webp','docs/abc123/doc.pdf']);
  assert.deepEqual(paths({img:'../other/p.webp',thumb:'/abs.webp',pdf:'https://example.com/x.pdf'}),['','','']);
  assert.deepEqual(paths({thumb:undefined}),['docs/abc123/p/002.webp','docs/abc123/p/002.webp','docs/abc123/doc.pdf']);   // 작은 그림이 없으면 큰 그림
  const [bare] = core.prepare({pages:[{id:'x-7',month:'2026-12',page:7,pages:3,kw:'암',head:'  '}]});
  assert.deepEqual([bare.co,bare.head,bare.pages,bare.kw.length,bare.key,bare.doc],['기타','7쪽',7,0,'x','']);
  assert.equal(core.prepare({pages:[{...ok,kw:Array.from({length:30},(_,i)=>'k'+i)}]})[0].kw.length,12);
});

test('글귀: 최신 월, 출처 줄, 쪽 설명, 결과 수, 찾은 낱말 표시',()=>{
  const pages = core.prepare(sample);
  assert.equal(core.latestTag(pages),'최신 2026년 12월');
  assert.equal(core.latestTag([]),'');
  assert.equal(core.sourceLine(pages,false),'자료: A+에셋 11월·12월 · 인카금융 11월');           // 지금 보여 주는 자료의 달
  assert.equal(core.sourceLine(pages,true),'자료: A+에셋 10월·11월·12월 · 인카금융 11월');
  assert.equal(core.sourceLine([],false),'');
  assert.equal(core.metaLine(pages[1]),'A+에셋 · 12월 · 2/3쪽');
  assert.equal(core.viewerTitle(pages[1]),'A+에셋 · 생명보험 라인업 (12월) — 간병인 사용 입원 일당');
  assert.equal(core.countLabel(' 간병인 ',19,true,false),'‘간병인’ 관련 19쪽');
  assert.equal(core.countLabel('',4,false,false),'최신 자료 표지');
  assert.equal(core.countLabel('',9,false,true),'전체 자료 표지');
  const parts = (head,query) => Array.from(core.markParts(head,core.queryWords(query)),part=>[part.t,part.hit]);
  assert.deepEqual(parts('간병인 사용 입원 일당','간병인'),[['간병인',true],[' 사용 입원 일당',false]]);
  assert.deepEqual(parts('비급여 암 주요치료비','암 비급여'),[['비급여',true],[' ',false],['암',true],[' 주요치료비',false]]);
  assert.deepEqual(parts('입원 일당 비교','입원일당'),[['입원 일당',true],[' 비교',false]]);
  assert.deepEqual(parts('KB 5.10.10','kb'),[['KB',true],[' 5.10.10',false]]);
  assert.deepEqual(parts('표지','간병인'),[['표지',false]]);
  assert.deepEqual(parts('표지',''),[['표지',false]]);
});

test('탭은 네 개: 보험사 소식지 오른쪽에 상품비교자료, 기존 세 탭의 이름·연결은 그대로',()=>{
  const tabs = [...html.matchAll(/<button id="tab-([a-z]+)" role="tab" aria-selected="(true|false)" aria-controls="panel-([a-z]+)" tabindex="(-?\d)">([^<]+)<\/button>/g)].map(m=>m.slice(1));
  assert.deepEqual(tabs,[['product','true','product','0','상품 질문'],['news','false','news','-1','보험사 소식지'],
    ['compare','false','compare','-1','상품비교자료'],['now','false','now','-1','지금 중요한 내용']]);
  assert.equal((html.match(/role="tab"/g)||[]).length,4);
  const panels = [...html.matchAll(/<section id="panel-([a-z]+)" role="tabpanel" aria-labelledby="tab-([a-z]+)"( hidden)?>/g)].map(m=>[m[1],m[2],!!m[3]]);
  assert.deepEqual(panels,[['product','product',false],['news','news',true],['compare','compare',true],['now','now',true]]);
  assert.equal((html.match(/role="tabpanel"/g)||[]).length,4);
  assert.match(productJs,/const TABS = \['product','news','compare','now'\];/);
});

test('상품비교자료 화면 요소: 찾기 칸, 낱말 버튼 7개, 지난 달 보기, 크게 보기 — 인라인 스타일 없음',()=>{
  const panel = html.slice(html.indexOf('<section id="panel-compare"'),html.indexOf('<section id="panel-now"'));
  const viewerAt = html.indexOf('<dialog id="cmp-viewer"'), viewer = html.slice(viewerAt,html.indexOf('</dialog>',viewerAt)+9);
  assert.ok(panel.length>0 && viewer.length>0);
  for (const id of ['cmp-month','cmp-form','cmp-q','cmp-chips','cmp-all','cmp-count','cmp-list','cmp-source']) assert.ok(panel.includes(' id="'+id+'"'),id);
  for (const id of ['cmp-viewer-title','cmp-viewer-page','cmp-pdf','cmp-close','cmp-viewer-body','cmp-zoom','cmp-img','cmp-viewer-note','cmp-prev','cmp-next'])
    assert.ok(viewer.includes(' id="'+id+'"'),id);
  assert.deepEqual([...panel.matchAll(/<button type="button" class="px-jump-btn" data-q="([^"]+)" aria-pressed="false">([^<]+)<\/button>/g)].map(m=>m[1]+'|'+m[2]),
    ['간병인','암 비급여','순환계','치매','유병자','운전자','종신'].map(word=>word+'|'+word));
  assert.match(panel,/<label class="cmp-past"><input id="cmp-all" type="checkbox">지난 달 자료도 보기<\/label>/);
  assert.match(panel,/<label class="sr" for="cmp-q">[^<]+<\/label>/);
  assert.match(panel,/<input id="cmp-q"[^>]*type="search"[^>]*placeholder="예: 간병인, 암 비급여, 순환계, 레켐비"/);
  assert.match(panel,/<button class="px-btn px-primary" type="submit">찾기<\/button>/);
  assert.match(panel,/<span id="cmp-count" class="px-small" role="status"><\/span>/);
  assert.match(viewer,/^<dialog id="cmp-viewer" class="cmp-viewer" aria-labelledby="cmp-viewer-title">/);
  assert.match(viewer,/<a id="cmp-pdf" class="px-btn" target="_blank" rel="noopener noreferrer" hidden>원문 PDF 열기<\/a>/);   // 주소는 열 때 받아 넣는다
  assert.match(viewer,/id="cmp-close"[^>]*>닫기</);
  assert.match(viewer,/id="cmp-prev"[^>]*>← 앞 쪽</);
  assert.match(viewer,/id="cmp-next"[^>]*>다음 쪽 →</);
  assert.doesNotMatch(panel+viewer,/\sstyle=|<style|<script|\son[a-z]+=/);
  // 휴대폰 두 손가락 확대를 막지 않는다
  assert.doesNotMatch(html.match(/<meta name="viewport" content="([^"]+)">/)[1],/user-scalable|maximum-scale/);
  const rules = css.replace(/\/\*[\s\S]*?\*\//g,'');
  assert.doesNotMatch(rules,/touch-action|user-scalable/);
  // 글자 14px 이상, 누르는 곳 44px 이상
  const sizes = [...rules.matchAll(/font-size:\s*([\d.]+)px/g)].map(m=>Number(m[1]));
  assert.ok(sizes.length>0 && sizes.every(size=>size>=14),'글자 14px 이상');
  assert.doesNotMatch(rules,/font-size:\s*[\d.]+(?:em|rem|%)|font:\s/);
  assert.match(rules,/\.cmp-chips \.px-jump-btn \{[^}]*min-height:44px/);
  assert.match(rules,/\.cmp-past \{[^}]*min-height:44px/);
  assert.match(rules,/\.cmp-past input \{[^}]*width:44px; height:44px/);
});

test('새 파일의 ?v= 는 파일 내용과 맞고, 서비스워커는 v70 이상, 그림은 blob 으로 보여 줄 수 있다',()=>{
  const hash = file => createHash('sha256').update(read('assets/'+file)).digest('hex').slice(0,10);
  assert.ok(html.includes('<link rel="stylesheet" href="../assets/product-compare.css?v='+hash('product-compare.css')+'">'));
  assert.ok(html.includes('<script src="../assets/product-compare.js?v='+hash('product-compare.js')+'" defer></script>'));
  assert.ok(html.includes('<script src="../assets/product.js?v='+hash('product.js')+'" defer></script>'));
  // 순서: product.css → 비교자료 css → 공통 색(intranet-unify) / 자료실 js → 비교자료 js → 화면 js
  const order = ['product.css?','product-compare.css?','intranet-unify.css?','product-library.js?','product-compare.js?','product.js?'].map(name=>html.indexOf('assets/'+name));
  assert.ok(order.every((at,i)=>at>0 && (i===0 || at>order[i-1])),String(order));
  const version = read('sw.js').match(/^var VERSION = 'pa-static-v(\d+)-[a-z0-9]+(?:-[a-z0-9]+)*';/m);
  assert.ok(version && Number(version[1])>=70);
  assert.match(html,/; img-src 'self' data: blob:;/);
});

test('비교자료 스크립트는 글자만 넣고(HTML 조립·인라인 스타일 없음) 받은 자료를 기기에 남기지 않는다',()=>{
  const code = js.replace(/\/\*[\s\S]*?\*\//g,'');
  assert.doesNotMatch(code,/innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function/);
  assert.doesNotMatch(code,/\.style\b|setAttribute\('style'|cssText/);
  assert.doesNotMatch(code,/localStorage|sessionStorage|indexedDB|document\.cookie|caches\./);
  assert.doesNotMatch(code,/console\./);
  assert.doesNotMatch(code,/access_token|service_role|apikey|eyJ[A-Za-z0-9_-]{10,}/);   // 키·세션값을 직접 다루지 않는다
  assert.match(code,/const BUCKET = 'compare-docs';/);
  assert.match(code,/\.createSignedUrl\(page\.pdf, PDF_SECONDS\)/);
  assert.match(productJs,/if \(window\.ProductCompare\) window\.ProductCompare\.reset\(\);/);     // 로그아웃·승인 대기 때 비운다
  assert.match(productJs,/if\(name==='compare'&&window\.ProductCompare\)window\.ProductCompare\.show\(\);/);
});

/* ── 흉내 낸 화면에서 실제 스크립트(product-library.js → product-compare.js → product.js)를 돌린다 ── */
const tick = ()=>new Promise(resolve=>setImmediate(resolve));
async function open({profile='active',session=true,index=sample,fail=false}={}) {
  const state = {fail,index,focus:null}, storage = [], live = new Set(), listeners = {};
  class Node {
    constructor(tag,id) {
      Object.assign(this,{tag,id:id||'',children:[],attrs:{},events:{},handlers:{},dataset:{},value:'',hidden:false,checked:false,
        className:'',own:'',up:null,open:false,fakeParent:{}});
      const names = new Set();
      this.classList = {add:name=>names.add(name),remove:name=>names.delete(name),toggle:(name,on)=>{ if(on) names.add(name); else names.delete(name); },contains:name=>names.has(name)};
    }
    append(...items) {
      for (const item of items) {
        const node = typeof item==='string' ? textNode(item) : item;
        node.remove(); node.up = this; this.children.push(node);
      }
    }
    replaceChildren(...items) { this.children.forEach(child=>{ child.up=null; }); this.children=[]; this.own=''; this.append(...items); }
    remove() { if (this.up) { this.up.children.splice(this.up.children.indexOf(this),1); this.up=null; } }
    get textContent() { return this.own+this.children.map(child=>child.textContent).join(''); }
    set textContent(value) { this.children.forEach(child=>{ child.up=null; }); this.children=[]; this.own=String(value); }
    get isConnected() { return this.id ? true : !!(this.up && this.up.isConnected); }
    get parentElement() { return this.up||this.fakeParent; }
    get firstElementChild() { return this.children[0]; }
    get options() { return this.children; }
    get src() { return this.attrs.src||''; } set src(value) { this.attrs.src=String(value); }
    get href() { return this.attrs.href||''; } set href(value) { this.attrs.href=String(value); }
    setAttribute(key,value) { this.attrs[key]=String(value); }
    getAttribute(key) { return key in this.attrs ? this.attrs[key] : null; }
    hasAttribute(key) { return key in this.attrs; }
    removeAttribute(key) { delete this.attrs[key]; }
    addEventListener(type,fn) { (this.events[type] ||= []).push(fn); this.handlers[type]=fn; }
    fire(type,event={}) { return Promise.all((this.events[type]||[]).map(fn=>fn({preventDefault(){},target:this,...event}))); }
    matches(selector) {
      return selector.split(',').some(part=>{
        const m = part.trim().match(/^([a-z]+)?(?:\[data-([a-z]+)\])?(?:\.([\w-]+))?$/);
        return !!m && (!m[1]||m[1]===this.tag) && (!m[2]||m[2] in this.dataset) && (!m[3]||this.className.split(/\s+/).includes(m[3]));
      });
    }
    closest(selector) { for (let node=this;node;node=node.up) if (node.matches(selector)) return node; return null; }
    querySelectorAll(selector) { const out=[]; const walk=node=>node.children.forEach(child=>{ if(child.matches(selector)) out.push(child); walk(child); }); walk(this); return out; }
    querySelector(selector) { return this.querySelectorAll(selector)[0]||null; }
    focus() { state.focus=this; }
    scrollIntoView() {}
    showModal() { this.open=true; }
    close() { this.open=false; setImmediate(()=>(this.events.close||[]).forEach(fn=>fn({}))); }   // 브라우저처럼 닫힌 뒤에 알린다
  }
  const textNode = value => { const node=new Node('#text'); node.own=String(value); return node; };
  const elements = new Map();
  for (const m of html.matchAll(/<([a-z][a-z0-9]*)\b([^>]*)>/g)) {
    const id = (m[2].match(/\sid="([^"]+)"/)||[])[1];
    if (!id) continue;
    const node = new Node(m[1],id);
    node.hidden = /\shidden(?=\s|$)/.test(m[2]);
    for (const attr of m[2].matchAll(/\s(aria-[a-z]+|tabindex)="([^"]*)"/g)) node.attrs[attr[1]]=attr[2];
    elements.set(id,node);
  }
  const get = id => elements.get(id);
  for (const key of ['insurer','category']) get(key).append(new Node('option'));
  for (const [,word] of html.matchAll(/class="px-jump-btn" data-q="([^"]+)"/g)) {
    const chip = new Node('button'); chip.dataset.q=word; chip.attrs['aria-pressed']='false'; get('cmp-chips').append(chip);
  }
  const connection = new Node('div'), root = new Node('html');
  const document = {getElementById:get,createElement:tag=>new Node(tag),createTextNode:textNode,documentElement:root,
    querySelectorAll:()=>[],querySelector:selector=>selector==='.px-connection'?connection:null,get activeElement(){ return state.focus; }};
  const current = {user:{id:'mock-member'},access_token:'offline'};
  const client = {
    auth:{getSession:async()=>({data:{session:session?current:null}}),onAuthStateChange(fn){ state.auth=fn; }},
    storage:{from:bucket=>({
      async download(file) {
        storage.push('download '+bucket+'/'+file);
        if (state.fail) return {data:null,error:{message:'fail'}};
        if (file==='index.json') return {data:{text:async()=>JSON.stringify(state.index)},error:null};
        return {data:{file},error:null};
      },
      async createSignedUrl(file,seconds) {
        storage.push('sign '+bucket+'/'+file+' '+seconds);
        return {data:{signedUrl:'https://files.example/'+file+'?token=signed'},error:null};
      }
    })}
  };
  const history = {state:null,stack:[],backs:0,
    pushState(value){ this.stack.push(this.state); this.state=value; },
    leave(){ this.state=this.stack.length?this.stack.pop():null; setImmediate(()=>(listeners.popstate||[]).forEach(fn=>fn({state:this.state}))); },
    back(){ this.backs++; this.leave(); }};
  const window = {innerWidth:1440,matchMedia:()=>({matches:true}),addEventListener(type,fn){ (listeners[type] ||= []).push(fn); },
    paClient:async()=>client,history,
    PA_SIGNUP:{within:fn=>fn(),complete:()=>true,readProfile:async()=>({data:[{status:profile}]}),resolveProfile:async(_,p)=>p,rememberReturn(){}}};
  let made = 0;
  const sandbox = {document,window,AbortController,
    URL:{createObjectURL(){ const url='blob:test/'+(++made); live.add(url); return url; },revokeObjectURL(url){ live.delete(url); }},
    setTimeout:()=>1,clearTimeout(){},setInterval:()=>1,clearInterval(){},
    sessionStorage:{getItem:()=>null,removeItem(){},setItem(){}},
    fetch:async(url,init)=>{
      const action = JSON.parse(init.body).action;
      const response = action==='meta' ? {ok:true,insurers:['한빛생명'],categories:['암보험'],processor:{online:true}} : {ok:true,report:{faq:[]}};
      return {text:async()=>JSON.stringify(response)};
    }};
  vm.runInNewContext(library,sandbox);
  vm.runInNewContext(js,sandbox);
  vm.runInNewContext(productJs,sandbox);
  await tick();
  const list = get('cmp-list');
  const cards = () => list.children.filter(node=>node.className==='cmp-card');
  return {get,state,storage,live,window,root,list,cards,cardIds:()=>cards().map(card=>card.dataset.id),made:()=>made,
    userBack:()=>history.leave()};
}

test('탭 네 개를 누르거나 화살표로 옮길 때: 기존 세 탭은 전과 같이 자기 자료만 부른다',async()=>{
  const t = await open(), names = ['product','news','compare','now'], calls = [];
  t.window.ProductLibrary.loadNews = ()=>calls.push('news');
  t.window.ProductLibrary.loadNow = ()=>calls.push('now');
  t.window.ProductCompare.show = ()=>calls.push('compare');
  const shown = ()=>names.filter(name=>!t.get('panel-'+name).hidden);
  const selected = ()=>names.filter(name=>t.get('tab-'+name).attrs['aria-selected']==='true' && t.get('tab-'+name).tabIndex===0);
  assert.deepEqual(shown(),['product']);
  for (const name of ['news','now','compare','product','compare','news']) {
    await t.get('tab-'+name).fire('click');
    assert.deepEqual(shown(),[name]);
    assert.deepEqual(selected(),[name]);
  }
  assert.deepEqual(calls,['news','now','compare','compare','news']);      // 상품 질문 탭은 따로 부르는 것이 없다
  const press = async(from,key)=>{
    let stopped = false;
    await t.get('tab-'+from).fire('keydown',{key,preventDefault(){ stopped=true; }});
    return [selected().join(),shown().join(),t.state.focus && t.state.focus.id,stopped];
  };
  const moved = name => [name,name,'tab-'+name,true];
  assert.deepEqual(await press('product','ArrowRight'),moved('news'));
  assert.deepEqual(await press('news','ArrowRight'),moved('compare'));
  assert.deepEqual(await press('compare','ArrowRight'),moved('now'));
  assert.deepEqual(await press('now','ArrowRight'),moved('product'));     // 끝에서 처음으로(전과 같음)
  assert.deepEqual(await press('product','ArrowLeft'),moved('now'));      // 처음에서 끝으로(전과 같음)
  assert.deepEqual(await press('now','ArrowLeft'),moved('compare'));
  assert.deepEqual(await press('compare','ArrowLeft'),moved('news'));
  assert.deepEqual(await press('news','ArrowLeft'),moved('product'));
  assert.deepEqual(await press('news','End'),moved('now'));               // 전과 같음
  assert.deepEqual(await press('now','Home'),moved('product'));           // 전과 같음
  assert.deepEqual(await press('compare','End'),moved('now'));
  assert.deepEqual(await press('compare','Home'),moved('product'));
  assert.deepEqual(await press('product','Enter'),['product','product','tab-product',false]);   // 다른 글쇠는 그대로 둔다
});

test('탭을 열 때만 자료를 받고, 표지 → 찾기 → 지난 달 → 크게 보기 → 로그아웃 순서로 화면이 맞게 바뀐다',async()=>{
  const t = await open(), list = t.list;
  assert.deepEqual(t.storage,[]);                                          // 탭을 열기 전에는 아무것도 받지 않는다
  await t.get('tab-compare').fire('click'); await tick();
  assert.deepEqual(t.storage,['download compare-docs/index.json','download compare-docs/docs/aaa111/t/001.webp',
    'download compare-docs/docs/ddd444/t/001.webp','download compare-docs/docs/ccc333/t/001.webp']);
  assert.equal(t.get('cmp-month').textContent,'최신 2026년 12월');
  assert.equal(t.get('cmp-count').textContent,'최신 자료 표지');
  assert.equal(t.get('cmp-source').textContent,'자료: A+에셋 11월·12월 · 인카금융 11월');
  assert.deepEqual(t.cardIds(),['aaa111-1','ddd444-1','ccc333-1']);
  assert.ok(t.cards().every(card=>/^blob:test\/\d+$/.test(card.children[0].src)));
  assert.equal(list.attrs['aria-busy'],'false');
  await t.get('tab-product').fire('click'); await t.get('tab-compare').fire('click'); await tick();
  assert.equal(t.storage.filter(line=>line.endsWith('/index.json')).length,1);   // 다른 탭에 다녀와도 목록은 다시 받지 않는다

  t.get('cmp-q').value = '간병인';
  await t.get('cmp-form').fire('submit'); await tick();
  assert.equal(t.get('cmp-count').textContent,'‘간병인’ 관련 3쪽');
  assert.deepEqual(t.cardIds(),['aaa111-2','ddd444-2','ccc333-2']);
  const [img,body] = t.cards()[0].children;
  assert.equal(img.alt,'');
  assert.deepEqual(body.children[0].children.map(node=>[node.tag,node.textContent]),[['mark','간병인'],['#text',' 사용 입원 일당']]);
  assert.equal(body.children[1].textContent,'A+에셋 · 12월 · 2/3쪽');
  assert.deepEqual(body.children[2].children.map(node=>node.textContent),['간병인','입원']);
  const chips = t.get('cmp-chips').children;
  assert.deepEqual(chips.filter(chip=>chip.attrs['aria-pressed']==='true').map(chip=>chip.dataset.q),['간병인']);
  await t.get('cmp-chips').fire('click',{target:chips[5]}); await tick();   // 낱말 버튼 '운전자'
  assert.equal(t.get('cmp-q').value,'운전자');
  assert.deepEqual(t.cardIds(),['ccc333-2']);

  t.get('cmp-q').value = '간병인'; t.get('cmp-all').checked = true;
  await t.get('cmp-all').fire('change'); await tick();
  assert.deepEqual(t.cardIds(),['aaa111-2','ddd444-2','bbb222-2','ccc333-2']);   // 지난 달 자료도 보기
  assert.equal(t.get('cmp-count').textContent,'‘간병인’ 관련 4쪽');
  assert.equal(t.get('cmp-source').textContent,'자료: A+에셋 10월·11월·12월 · 인카금융 11월');
  t.get('cmp-q').value = '없는낱말';
  await t.get('cmp-form').fire('submit');
  assert.deepEqual(list.children.map(node=>[node.className,node.textContent]),[['px-empty','찾는 쪽이 없습니다. 다른 낱말로 찾아보세요.']]);
  t.get('cmp-q').value = '';
  await t.get('cmp-q').fire('input'); await tick();                          // 낱말을 지우면 표지로 돌아간다
  assert.equal(t.get('cmp-count').textContent,'전체 자료 표지');
  assert.deepEqual(t.cardIds(),['aaa111-1','ddd444-1','ccc333-1','bbb222-1']);
  assert.ok(t.storage.every(line=>!line.includes('/p/')));                   // 크게 보기 전에는 큰 그림을 받지 않는다

  t.get('cmp-all').checked = false; t.get('cmp-q').value = '간병인';
  await t.get('cmp-form').fire('submit'); await tick();
  const viewer = t.get('cmp-viewer'), opener = t.cards()[0], before = t.storage.length;
  await list.fire('click',{target:opener.children[0]}); await tick();
  assert.equal(viewer.open,true);
  assert.ok(t.root.classList.contains('cmp-lock'));
  assert.equal(t.get('cmp-viewer-title').textContent,'A+에셋 · 생명보험 라인업 (12월) — 간병인 사용 입원 일당');
  assert.equal(t.get('cmp-viewer-page').textContent,'2 / 3쪽');
  const ends = ()=>[t.get('cmp-prev').attrs['aria-disabled'],t.get('cmp-next').attrs['aria-disabled']];
  assert.deepEqual(ends(),['false','false']);
  assert.deepEqual(t.storage.slice(before),['download compare-docs/docs/aaa111/p/002.webp','sign compare-docs/docs/aaa111/doc.pdf 3600',
    'download compare-docs/docs/aaa111/p/003.webp']);                        // 큰 그림 + 원문 주소 + 다음 쪽 미리 받기
  assert.match(t.get('cmp-img').src,/^blob:test\//);
  assert.equal(t.get('cmp-img').alt,'A+에셋 생명보험 라인업 2쪽');
  assert.equal(t.get('cmp-pdf').href,'https://files.example/docs/aaa111/doc.pdf?token=signed#page=2');
  assert.equal(t.get('cmp-pdf').hidden,false);
  assert.equal(t.state.focus,t.get('cmp-viewer-title'));
  assert.equal(t.window.history.state.cmpViewer,1);
  await t.get('cmp-next').fire('click'); await tick();
  assert.equal(t.get('cmp-viewer-page').textContent,'3 / 3쪽');
  assert.deepEqual(ends(),['false','true']);
  assert.equal(t.get('cmp-pdf').href,'https://files.example/docs/aaa111/doc.pdf?token=signed#page=3');
  await t.get('cmp-next').fire('click'); await tick();
  assert.equal(t.get('cmp-viewer-page').textContent,'3 / 3쪽');             // 마지막 쪽에서는 더 넘어가지 않는다
  await viewer.fire('keydown',{key:'ArrowLeft'}); await viewer.fire('keydown',{key:'ArrowLeft'}); await tick();
  assert.equal(t.get('cmp-viewer-page').textContent,'1 / 3쪽');
  assert.deepEqual(ends(),['true','false']);
  assert.equal(t.storage.filter(line=>line.startsWith('sign ')).length,1);   // 같은 자료의 원문 주소는 한 번만 받는다
  assert.equal(t.storage.filter(line=>line.endsWith('/p/003.webp')).length,1);   // 받아 둔 그림은 다시 받지 않는다
  await viewer.fire('keydown',{key:'Escape'}); await tick();
  assert.equal(viewer.open,false);
  assert.ok(!t.root.classList.contains('cmp-lock'));
  assert.equal(t.get('cmp-img').src,'');
  assert.deepEqual([t.get('cmp-pdf').hidden,t.get('cmp-pdf').href],[true,'']);
  assert.equal(t.state.focus,opener);                                        // 열었던 쪽으로 초점이 돌아간다
  assert.deepEqual([t.window.history.backs,t.window.history.state],[1,null]);

  await list.fire('click',{target:opener}); await tick();
  assert.equal(viewer.open,true);
  t.userBack(); await tick();                                                // 휴대폰 '뒤로'
  assert.equal(viewer.open,false);
  assert.equal(t.window.history.backs,1);                                    // 이미 뒤로 갔으므로 한 번 더 가지 않는다

  await list.fire('click',{target:opener}); await tick();
  assert.ok(viewer.open && t.live.size>0);
  t.state.auth('SIGNED_OUT',null); await tick();                             // 로그아웃
  assert.equal(t.get('main').hidden,true);
  assert.equal(viewer.open,false);
  assert.equal(list.children.length,0);
  assert.deepEqual([t.get('cmp-q').value,t.get('cmp-count').textContent,t.get('cmp-month').textContent,t.get('cmp-source').textContent],['','','','']);
  assert.equal(t.live.size,0);                                               // 받아 둔 그림을 모두 놓아 준다
  const after = t.storage.length;
  await tick();
  assert.equal(t.storage.length,after);
});

test('목록을 못 받으면 안내와 다시 불러오기를 보여 주고, 미로그인·승인 대기에서는 아예 받지 않는다',async()=>{
  const t = await open({fail:true}), list = t.list;
  await t.get('tab-compare').fire('click'); await tick();
  assert.equal(t.get('cmp-month').textContent,'불러오기 실패');
  assert.deepEqual(list.children.map(node=>node.className),['px-notice','px-btn']);
  assert.match(list.children[0].textContent,/^상품비교자료를 불러오지 못했습니다\./);
  assert.equal(list.children[1].textContent,'다시 불러오기');
  t.state.fail = false;
  await list.children[1].fire('click'); await tick();
  assert.equal(t.get('cmp-month').textContent,'최신 2026년 12월');
  assert.deepEqual(t.cardIds(),['aaa111-1','ddd444-1','ccc333-1']);
  assert.equal(t.storage.filter(line=>line.endsWith('/index.json')).length,2);
  const empty = await open({index:{pages:[]}});
  await empty.get('tab-compare').fire('click'); await tick();
  assert.deepEqual(empty.list.children.map(node=>[node.className,node.textContent]),[['px-empty','저장된 상품비교자료가 아직 없습니다.']]);
  assert.equal(empty.get('cmp-count').textContent,'');
  for (const options of [{session:false},{profile:'pending'}]) {
    const closed = await open(options);
    assert.equal(closed.get('main').hidden,true);
    assert.equal(closed.get('px-gate').hidden,false);
    assert.deepEqual(closed.storage,[]);
  }
});

test('결과가 많으면 30쪽씩 보여 주고, 몇 쪽 안 남았으면 한꺼번에 보여 준다',async()=>{
  const many = count => ({pages:Array.from({length:count},(_,i)=>({id:'big001-'+(i+1),co:'가회사',month:'2026-12',doc:'큰 자료',
    page:i+1,pages:count,img:'',thumb:'',pdf:'',head:(i+1)+'번째 치매 비교',kw:[],text:''}))});
  for (const [count,steps] of [[80,[30,60,80]],[36,[30,36]],[35,[35]],[30,[30]]]) {
    const t = await open({index:many(count)}), list = t.list;
    await t.get('tab-compare').fire('click'); await tick();
    t.get('cmp-q').value = '치매';
    await t.get('cmp-form').fire('submit');
    assert.equal(t.get('cmp-count').textContent,'‘치매’ 관련 '+count+'쪽');
    for (const [i,shown] of steps.entries()) {
      assert.equal(t.cards().length,shown);
      const last = list.children.at(-1);
      if (i===steps.length-1) { assert.equal(last.className,'cmp-card'); break; }
      assert.deepEqual([last.className,last.textContent],['px-more','나머지 '+(count-shown)+'쪽 더 보기']);
      await last.fire('click');
      assert.equal(t.state.focus,list.children[shown]);                     // 새로 나온 첫 쪽으로 초점이 간다
    }
    assert.deepEqual(t.cardIds(),Array.from({length:count},(_,i)=>'big001-'+(i+1)));
    assert.deepEqual(t.storage,['download compare-docs/index.json']);       // 그림 경로가 없으면 그림을 받지 않는다
  }
});
