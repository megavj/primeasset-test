// 2026-12-21 상품비교자료 탭(이사님 승인 시안2, pa-static-v70-compare)
// 브라우저 없이 확인한다: 찾기 점수, 회사·자료별 최신 달, 탭 수·순서·키보드 이동(기존 세 탭 그대로),
// 탭을 열 때만 자료 받기, 크게 보기, 로그아웃 때 비우기. 저장소(Supabase)는 흉내 낸 것만 쓴다.
// 실제 화면(390·1440, 두 손가락 확대, 원문 PDF 새 창)은 이 저장소 밖 작업 폴더의 Playwright 확인
// (20261221_자료실/check/verify_compare.cjs)으로 따로 봤다. 저장소의 product-upgrade.playwright.cjs 는 이 탭을 열지 않는다.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createHash} = require('node:crypto');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html = read('product/index.html');
const js = read('assets/product-compare.js');
test('본문 근거는 제목과 겹치지 않는 실제 항목명만',()=>{
 const p={n:{head:'누적한도'},tokens:['유사암','유사암진단비','유사암3000만원']};
 assert.equal(core.clue(p,['유사암','한도']),'유사암진단비');assert.equal(core.clue(p,['일반암']),'');
 assert.equal(core.clue({...p,n:{head:'유사암진단'}},['유사암']),'');
});
test('숫자 약칭은 제안만, 담보 풀네임은 독립 약칭도 연결',()=>{
 assert.equal(core.suggestCode('3105'),'3.10.5');assert.equal(core.suggestCode('355'),'3.5.5');assert.equal(core.suggestCode('1355'),'');
 assert.equal(core.shortMatch({tokens:['뇌혈관진단비']},'뇌혈관질환'),true);assert.equal(core.shortMatch({tokens:['허혈성뇌졸중']},'허혈성심장질환'),false);
});
test('제목과 목적이 일치하는 자료가 본문에만 있는 자료보다 우선',()=>{
 const rank=head=>core.priority({n:{head},tokens:['7년납','환급률'],purposes:['환급률']},['종신','7년납','환급률'],'');
 assert.ok(rank('종신환급률')>rank('종신인수기준'));
 assert.ok(rank('종신 해약환급률')>rank('종신 7년납 인수기준'));
});
const css = read('assets/product-compare.css');
const productJs = read('assets/product.js');
const library = read('assets/product-library.js');
const MAC_BASE = 'https://pa-compare.tail205942.ts.net';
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
  assert.deepEqual(found(pages,'간병인',true),['aaa111-2','ddd444-2','ccc333-2','bbb222-2']);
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

test('결과 순서: 최근 달 → 점수 → 회사 → 자료 → 쪽',()=>{
  const row = (id,co,month,name,page,head) => ({id,co,month,doc:name,page,pages:9,head,kw:[],text:'치매'});
  const pages = core.prepare({pages:[
    row('d1-3','나회사','2026-12','나 자료',3,'셋째'),row('d1-1','나회사','2026-12','나 자료',1,'첫째'),
    row('d2-2','나회사','2026-12','가 자료',2,'둘째'),row('d3-1','가회사','2026-12','다 자료',1,'표지'),
    row('d4-5','가회사','2026-11','다 자료',5,'치매 간병비'),row('d5-1','다회사','2026-10','마 자료',1,'표지'),
    row('d6-2','가회사','2026-10','바 자료',2,'둘째')]});
  assert.deepEqual(found(pages,'치매',true),['d3-1','d2-2','d1-1','d1-3','d4-5','d6-2','d5-1']);   // 10월 자료는 회사 이름이 앞서도 12월 뒤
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
  assert.equal(core.metaLine(pages[1]),'A+에셋 생명보험 라인업 · 12월 · 2/3쪽');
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

test('상품비교자료 화면 요소: 찾기 칸, 큰 버튼·세부 담보 자리, 자료 종류 3칸, 대리점·보종, 지난 달 보기, 크게 보기 — 인라인 스타일 없음',()=>{
  const panel = html.slice(html.indexOf('<section id="panel-compare"'),html.indexOf('<section id="panel-now"'));
  const viewerAt = html.indexOf('<dialog id="cmp-viewer"'), viewer = html.slice(viewerAt,html.indexOf('</dialog>',viewerAt)+9);
  assert.ok(panel.length>0 && viewer.length>0);
  for (const id of ['cmp-month','cmp-form','cmp-q','cmp-same','cmp-groups','cmp-subs','cmp-kinds','cmp-co','cmp-bj','cmp-period','cmp-count','cmp-list','cmp-source']) assert.ok(panel.includes(' id="'+id+'"'),id);
  for (const id of ['cmp-viewer-title','cmp-viewer-page','cmp-pdf','cmp-close','cmp-viewer-body','cmp-zoom','cmp-img','cmp-viewer-note','cmp-prev','cmp-next'])
    assert.ok(viewer.includes(' id="'+id+'"'),id);
  assert.match(panel,/id="cmp-kinds"[^>]*aria-label="비교 목적"/);
  assert.match(panel,/<div id="cmp-subs" class="cmp-subs" role="group" aria-label="세부 담보" hidden><\/div>/);
  assert.match(panel,/<label class="sr" for="cmp-co">자료 출처<\/label>/);
  assert.match(panel,/<label class="sr" for="cmp-bj">보종<\/label>/);
  assert.match(panel,/<select id="cmp-period"[^>]*aria-label="자료 발행월"/);
  assert.match(panel,/<label class="sr" for="cmp-q">[^<]+<\/label>/);
  assert.match(panel,/<input id="cmp-q"[^>]*type="search"[^>]*placeholder="예: 임플란트, 3\.10\.5, 7년납"/);
  assert.match(panel,/<button class="px-btn px-primary" type="submit">결과 보기<\/button>/);
  assert.match(panel,/<div class="cmp-summary" role="status"><strong id="cmp-count"><\/strong>/);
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
  assert.match(rules,/\.cmp-subs \.px-jump-btn \{[^}]*min-height:44px/);
  assert.match(rules,/\.cmp-group \{[^}]*min-height:52px/);
  assert.match(rules,/\.cmp-kinds \.px-seg-btn \{[^}]*min-height:44px/);
  assert.match(rules,/\.cmp-select \{[^}]*min-height:44px/);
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
  assert.doesNotMatch(code,/service_role|apikey|eyJ[A-Za-z0-9_-]{10,}/);   // 키를 직접 다루지 않는다
  assert.equal((code.match(/access_token/g)||[]).length,1);                 // 로그인 토큰은 맥미니 확인용 한 곳에서만 읽는다
  assert.match(code,/const MAC = 'https:\/\/pa-compare\.tail205942\.ts\.net';/);
  assert.match(code,/fetch\(MAC \+ path, \{ headers: \{ Authorization: 'Bearer ' \+ await macToken\(from\) \}/);   // 토큰은 맥미니 주소로만 보낸다
  assert.match(code,/const BUCKET = 'compare-docs';/);
  assert.match(productJs,/if \(window\.ProductCompare\) window\.ProductCompare\.reset\(\);/);     // 로그아웃·승인 대기 때 비운다
  assert.match(productJs,/if\(name==='compare'&&window\.ProductCompare\)window\.ProductCompare\.show\(\);/);
});

/* ── 흉내 낸 화면에서 실제 스크립트(product-library.js → product-compare.js → product.js)를 돌린다 ── */
const tick = ()=>new Promise(resolve=>setImmediate(resolve));
async function open({profile='active',session=true,index=sample,fail=false,observer=false}={}) {
  const state = {fail,index,focus:null,now:Date.UTC(2026,11,21,3),hold:false,holdIndex:false,held:[],timers:[],observers:[],hidden:false,signs:0,signFail:false};
  const storage = [], live = new Set(), listeners = {}, docListeners = {};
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
    const chip = new Node('button'); chip.dataset.q=word; chip.attrs['aria-pressed']='false'; if (get('cmp-chips')) get('cmp-chips').append(chip);
  }
  const connection = new Node('div'), root = new Node('html');
  const document = {getElementById:get,createElement:tag=>new Node(tag),createTextNode:textNode,documentElement:root,
    querySelectorAll:()=>[],querySelector:selector=>selector==='.px-connection'?connection:null,get activeElement(){ return state.focus; },
    addEventListener(type,fn){ (docListeners[type] ||= []).push(fn); },get hidden(){ return state.hidden; }};
  const current = {user:{id:'mock-member'},access_token:'offline'};
  const client = {
    auth:{getSession:async()=>({data:{session:session?current:null}}),onAuthStateChange(fn){ state.auth=fn; }},
    storage:{from:bucket=>({
      async download(file) {
        storage.push('download '+bucket+'/'+file);
        if (state.hold && (file!=='tables.json' || state.holdIndex)) await new Promise(resolve=>state.held.push({file,resolve}));   // 시험이 놓아 줄 때까지 붙잡아 둔다
        if (state.fail) return {data:null,error:{message:'fail'}};
        if(file==='edition10.json'||file==='finder01.json')return {data:{text:async()=>JSON.stringify({pages:{},extra:{}})},error:null};
        if (file==='tables.json') return {data:{text:async()=>JSON.stringify((()=>{
          const pages=state.index.pages.map(p=>({img:null,...p,co:p.co==='가회사'?'프라임에셋':p.co}));
          return {tax:[],bojong:[],...state.index,pages,selection:{rows:Object.fromEntries(pages.map(p=>[p.id,[p.co,p.month,p.head,p.img,p.doc,p.page]]))}};
        })())},error:null};
        return {data:{file},error:null};
      },
      async createSignedUrl(file,seconds) {
        storage.push('sign '+bucket+'/'+file+' '+seconds);
        if (state.signFail) return {data:null,error:{message:'fail'}};
        return {data:{signedUrl:'https://files.example/'+file+'?token=signed'+(++state.signs)},error:null};
      }
    })}
  };
  const history = {state:null,stack:[],backs:0,
    pushState(value){ this.stack.push(this.state); this.state=value; },
    leave(){ this.state=this.stack.length?this.stack.pop():null; setImmediate(()=>(listeners.popstate||[]).forEach(fn=>fn({state:this.state}))); },
    back(){ this.backs++; this.leave(); }};
  const window = {innerWidth:1440,matchMedia:q=>({matches:!q.includes('max-width')}),addEventListener(type,fn){ (listeners[type] ||= []).push(fn); },
    paClient:async()=>client,history,
    PA_SIGNUP:{within:fn=>fn(),complete:()=>true,readProfile:async()=>({data:[{status:profile}]}),resolveProfile:async(_,p)=>p,rememberReturn(){}}};
  let made = 0;
  class Clock extends Date { static now(){ return state.now; } }                // 시험이 시각을 옮길 수 있게
  class Observer {                                                              // 화면에 가까이 왔는지는 시험이 알려 준다
    constructor(callback,options){ Object.assign(this,{callback,options,targets:new Set()}); state.observers.push(this); }
    observe(node){ this.targets.add(node); }
    unobserve(node){ this.targets.delete(node); }
    tell(nodes,isIntersecting){ this.callback(nodes.map(target=>({isIntersecting,target}))); }
  }
  if (observer) window.IntersectionObserver = Observer;
  const sandbox = {document,window,AbortController,Date:Clock,...(observer?{IntersectionObserver:Observer}:{}),
    URL:{createObjectURL(){ const url='blob:test/'+(++made); live.add(url); return url; },revokeObjectURL(url){ live.delete(url); }},
    setTimeout:()=>1,clearTimeout(){},
    setInterval(fn,ms){ state.timers.push({fn,ms,on:true}); return state.timers.length; },
    clearInterval(id){ if (state.timers[id-1]) state.timers[id-1].on=false; },
    sessionStorage:{getItem:()=>null,removeItem(){},setItem(){}},
    fetch:async(url,init)=>{
      if (String(url).startsWith(MAC_BASE)) {                                   // 맥미니: 큰 그림·원문 PDF 서명 주소
        const path = String(url).slice(MAC_BASE.length);
        storage.push('mac '+path);
        assert.equal(init.headers.Authorization,'Bearer offline');
        assert.equal(init.credentials,'omit');
        const file = path.startsWith('/f/') ? path.slice(3) : decodeURIComponent(path.split('p=')[1]||'');
        if (state.hold && path.startsWith('/f/')) await new Promise(resolve=>state.held.push({file,resolve}));   // 서명 주소는 예전처럼 붙잡지 않는다
        if (path.startsWith('/sign')) {
          if (state.signFail) return {ok:false,status:500};
          return {ok:true,json:async()=>({url:MAC_BASE+'/s/'+file+'?e=1&s=signed'+(++state.signs)})};
        }
        if (state.fail) return {ok:false,status:500};
        return {ok:true,blob:async()=>({file})};
      }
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
  /* 문서에 건 글쇠 듣기(크게 보기)를 부른다. 막았는지(preventDefault)를 돌려준다. */
  const key = async(name,extra={})=>{
    let stopped = false;
    await Promise.all((docListeners.keydown||[]).map(fn=>fn({key:name,preventDefault(){ stopped=true; },...extra})));
    return stopped;
  };
  /* 붙잡아 둔 받기를 놓아 준다: 개수(앞에서부터) 또는 파일 이름 조건 */
  const release = async(which=()=>true)=>{
    const picked = typeof which==='number' ? state.held.splice(0,which) : state.held.filter(item=>which(item.file));
    if (typeof which!=='number') state.held = state.held.filter(item=>!picked.includes(item));
    picked.forEach(item=>item.resolve());
    await tick();
  };
  const tell = type=>Promise.all((docListeners[type]||[]).map(fn=>fn({})));
  return {get,state,storage,live,window,root,list,cards,cardIds:()=>cards().map(card=>card.dataset.id),made:()=>made,
    userBack:()=>history.leave(),key,release,tell};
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
  assert.deepEqual(t.storage,['download compare-docs/tables.json','download compare-docs/edition10.json','download compare-docs/finder01.json','download compare-docs/docs/aaa111/t/001.webp',
    'download compare-docs/docs/ddd444/t/001.webp','download compare-docs/docs/ccc333/t/001.webp']);
  assert.equal(t.get('cmp-month').textContent,'');
  assert.equal(t.get('cmp-count').textContent,'최신 자료 표지');
  assert.equal(t.get('cmp-source').textContent,'12월 1쪽 · 이전 2쪽');
  assert.deepEqual(t.cardIds(),['aaa111-1','ddd444-1','ccc333-1']);
  assert.ok(t.cards().every(card=>/^blob:test\/\d+$/.test(card.children[0].src)));
  assert.equal(list.attrs['aria-busy'],'false');
  await t.get('tab-product').fire('click'); await t.get('tab-compare').fire('click'); await tick();
  assert.equal(t.storage.filter(line=>line.endsWith('/tables.json')).length,1);   // 다른 탭에 다녀와도 목록은 다시 받지 않는다

  t.get('cmp-q').value = '간병인';
  await t.get('cmp-form').fire('submit'); await tick();
  assert.equal(t.get('cmp-count').textContent,'‘간병인’ 관련 3쪽');
  assert.deepEqual(t.cardIds(),['aaa111-2','ddd444-2','ccc333-2']);
  const [img,body] = t.cards()[0].children;
  assert.equal(img.alt,'');
  assert.deepEqual(body.children[0].children.map(node=>[node.tag,node.textContent]),[['mark','간병인'],['#text',' 사용 입원 일당']]);
  assert.equal(body.children[1].textContent,'A+에셋 생명보험 라인업 · 12월 · 2/3쪽');
  assert.deepEqual(body.children[2].children.map(node=>node.textContent),['간병인','입원']);
  t.get('cmp-q').value = '운전자';
  await t.get('cmp-form').fire('submit'); await tick();
  assert.deepEqual(t.cardIds(),['ccc333-2']);

  t.get('cmp-q').value = '간병인'; t.get('cmp-period').value = 'all';
  await t.get('cmp-period').fire('change'); await tick();
  assert.deepEqual(t.cardIds(),['aaa111-2','ddd444-2','ccc333-2','bbb222-2']);   // 전체 기간 보기
  assert.equal(t.get('cmp-count').textContent,'‘간병인’ 관련 4쪽');
  assert.equal(t.get('cmp-source').textContent,'12월 1쪽 · 이전 3쪽');
  t.get('cmp-q').value = '없는낱말';
  await t.get('cmp-form').fire('submit');
  assert.deepEqual(list.children.map(node=>[node.className,node.textContent]),[['px-empty','선택한 조건에 맞는 자료가 없습니다.'],['px-btn','관련 문구까지 검색']]);
  t.get('cmp-q').value = '';
  await t.get('cmp-q').fire('input'); await tick();                          // 낱말을 지우면 표지로 돌아간다
  assert.equal(t.get('cmp-count').textContent,'전체 자료 표지');
  assert.deepEqual(t.cardIds(),['aaa111-1','ddd444-1','ccc333-1','bbb222-1']);
  assert.ok(t.storage.every(line=>!line.includes('/p/')));                   // 크게 보기 전에는 큰 그림을 받지 않는다

  t.get('cmp-period').value = ''; t.get('cmp-q').value = '간병인';
  await t.get('cmp-form').fire('submit'); await tick();
  const viewer = t.get('cmp-viewer'), opener = t.cards()[0], before = t.storage.length;
  await list.fire('click',{target:opener.children[0]}); await tick();
  assert.equal(viewer.open,true);
  assert.ok(t.root.classList.contains('cmp-lock'));
  assert.equal(t.get('cmp-viewer-title').textContent,'A+에셋 · 생명보험 라인업 (12월) — 간병인 사용 입원 일당');
  assert.equal(t.get('cmp-viewer-page').textContent,'2 / 3쪽');
  const ends = ()=>[t.get('cmp-prev').attrs['aria-disabled'],t.get('cmp-next').attrs['aria-disabled']];
  assert.deepEqual(ends(),['false','false']);
  assert.deepEqual(t.storage.slice(before),['mac /f/docs/aaa111/p/002.webp','mac /sign?p=docs%2Faaa111%2Fdoc.pdf',
    'mac /f/docs/aaa111/p/003.webp']);                        // 큰 그림 + 원문 주소 + 다음 쪽 미리 받기
  assert.match(t.get('cmp-img').src,/^blob:test\//);
  assert.equal(t.get('cmp-img').alt,'A+에셋 생명보험 라인업 2쪽');
  assert.equal(t.get('cmp-pdf').href,'https://pa-compare.tail205942.ts.net/s/docs/aaa111/doc.pdf?e=1&s=signed1#page=2');
  assert.equal(t.get('cmp-pdf').hidden,false);
  assert.equal(t.state.focus,t.get('cmp-viewer-title'));
  assert.equal(t.window.history.state.cmpViewer,1);
  await t.get('cmp-next').fire('click'); await tick();
  assert.equal(t.get('cmp-viewer-page').textContent,'3 / 3쪽');
  assert.deepEqual(ends(),['false','true']);
  assert.equal(t.get('cmp-pdf').href,'https://pa-compare.tail205942.ts.net/s/docs/aaa111/doc.pdf?e=1&s=signed1#page=3');
  await t.get('cmp-next').fire('click'); await tick();
  assert.equal(t.get('cmp-viewer-page').textContent,'3 / 3쪽');             // 마지막 쪽에서는 더 넘어가지 않는다
  await t.key('ArrowLeft'); await t.key('ArrowLeft'); await tick();
  assert.equal(t.get('cmp-viewer-page').textContent,'1 / 3쪽');
  assert.deepEqual(ends(),['true','false']);
  assert.equal(t.storage.filter(line=>line.startsWith('mac /sign')).length,1);   // 같은 자료의 원문 주소는 한 번만 받는다
  assert.equal(t.storage.filter(line=>line.endsWith('/p/003.webp')).length,1);   // 받아 둔 그림은 다시 받지 않는다
  assert.equal(await t.key('Escape'),true); await tick();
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
  assert.equal(t.get('connection-notice').hidden,false);
  assert.match(list.textContent,/다시 시도/);
  t.state.fail=false;
  await t.get('connection-retry').fire('click');await tick();
  assert.equal(t.get('cmp-month').textContent,'');
  assert.deepEqual(t.cardIds(),['aaa111-1','ddd444-1','ccc333-1']);
  assert.equal(t.storage.filter(line=>line.endsWith('/tables.json')).length,2);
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
    assert.deepEqual(t.storage,['download compare-docs/tables.json','download compare-docs/edition10.json','download compare-docs/finder01.json']);       // 그림 경로가 없으면 그림을 받지 않는다
  }
});

/* ── 2026-12-21 검토 뒤 덧붙인 시험: 그림 받기·놓아 주기, 늦게 온 응답, 크게 보기 글쇠, 원문 주소 갱신 ── */
const pad3 = n => String(n).padStart(3,'0');
const bigDoc = (key,count,word,extra={}) => Array.from({length:count},(_,i)=>({id:key+'-'+(i+1),co:'가회사',month:'2026-12',doc:'자료 '+key,
  page:i+1,pages:count,img:'docs/'+key+'/p/'+pad3(i+1)+'.webp',thumb:'docs/'+key+'/t/'+pad3(i+1)+'.webp',pdf:'',
  head:(i+1)+'번째 '+word+' 비교',kw:[],text:'',...extra}));
const find = async(t,word)=>{ t.get('cmp-q').value = word; await t.get('cmp-form').fire('submit'); await tick(); };
const thumbsOf = t => t.storage.filter(line=>line.includes('/t/'));

test('달 표시는 가장 최근 달과 해가 다를 때만 해를 붙이고, 앞/다음 쪽은 자료 안의 쪽 차례를 따른다',()=>{
  assert.equal(core.monthLabel('2026-12'),'12월');
  assert.equal(core.monthLabel('2026-12','2026-01'),'12월');
  assert.equal(core.monthLabel('2026-12','2027-01'),'2026년 12월');
  const row = (id,month,page) => ({id,co:'가회사',month,doc:'라인업',page,pages:9,head:'표지',kw:[],text:''});
  const pages = core.prepare({pages:[row('n1-1','2027-01',1),row('o1-1','2026-12',1),row('p1-1','2026-01',1)]});
  assert.deepEqual(Array.from(pages,page=>core.metaLine(page)),['가회사 라인업 · 1월 · 1/9쪽','가회사 라인업 · 2026년 12월 · 1/9쪽','가회사 라인업 · 2026년 1월 · 1/9쪽']);
  assert.equal(core.viewerTitle(pages[1]),'가회사 · 라인업 (2026년 12월) — 표지');
  assert.equal(core.sourceLine(pages,true),'자료: 가회사 2026년 1월·2026년 12월·1월');
  assert.equal(core.sourceLine(pages,false),'자료: 가회사 1월');
  assert.equal(core.latestTag(pages),'최신 2027년 1월');
  // 같은 쪽이 두 번 적혀 있으면 처음 것만. 쪽 번호가 건너뛰거나 id 를 0으로 채워도 앞/다음이 이어진다.
  const gap = core.prepare({pages:[row('g1-005','2026-12',5),row('g1-002','2026-12',2),{...row('g1-002','2026-12',2),head:'두 번째'},
    row('g1-009','2026-12',9),row('h1-1','2026-12',1)]});
  assert.deepEqual(Array.from(gap,page=>page.id+' '+page.head),['g1-005 표지','g1-002 표지','g1-009 표지','h1-1 표지']);
  const docs = core.byDoc(gap), near = (id,step) => { const page = core.neighbor(docs,gap.find(item=>item.id===id),step); return page ? page.id : null; };
  assert.deepEqual([near('g1-002',-1),near('g1-002',1),near('g1-005',-1),near('g1-005',1),near('g1-009',1),near('h1-1',1),near('h1-1',-1)],
    [null,'g1-005','g1-002','g1-009',null,null,null]);
  assert.equal(core.neighbor(docs,{key:'g1',page:5},1),null);              // 목록에 없는 쪽
});

test('작은 그림은 화면에 가까이 온 카드만, 한 번에 6장까지만 받는다 — 찾는 낱말이 바뀌면 기다리던 것은 받지 않는다',async()=>{
  const index = {pages:bigDoc('lazy01',20,'치매').map((page,i)=>({...page,text:i<3?'간병':''}))};
  const t = await open({index,observer:true});
  await t.get('tab-compare').fire('click'); await tick();
  await find(t,'치매');
  assert.equal(t.cards().length,20);
  assert.deepEqual(thumbsOf(t),[]);                                         // 보이기 전에는 한 장도 받지 않는다
  assert.equal(t.state.observers.length,1);
  const watcher = t.state.observers[0], imgs = t.cards().map(card=>card.children[0]);
  assert.equal(watcher.options.rootMargin,'400px 0px');
  assert.ok(imgs.every(img=>watcher.targets.has(img)));
  watcher.tell(imgs.slice(0,3),false); await tick();                        // 아직 멀리 있다
  assert.deepEqual(thumbsOf(t),[]);
  t.state.hold = true;
  watcher.tell(imgs.slice(0,10),true); await tick();                        // 10장이 화면에 가까이 왔다
  assert.deepEqual(thumbsOf(t).map(line=>line.slice(-8,-5)),['001','002','003','004','005','006']);   // 6장까지만 동시에
  assert.ok(imgs.slice(0,10).every(img=>!watcher.targets.has(img)));        // 한 번 본 것은 더 지켜보지 않는다
  assert.ok(imgs.slice(10).every(img=>watcher.targets.has(img)));
  await t.release(1);                                                        // 한 장이 끝나면 다음 한 장
  assert.equal(thumbsOf(t).length,7);
  assert.match(imgs[0].src,/^blob:test\//);
  assert.equal(imgs[1].src,'');
  await find(t,'간병');                                                      // 찾는 낱말을 바꾼다: 1~3쪽만 남는다
  assert.deepEqual(t.cardIds(),['lazy01-1','lazy01-2','lazy01-3']);
  const fresh = t.cards().map(card=>card.children[0]);
  watcher.tell(fresh,true); await tick();
  assert.match(fresh[0].src,/^blob:test\//);                                 // 이미 받은 그림은 바로 쓴다
  await t.release(); await t.release(); await tick();
  assert.equal(thumbsOf(t).length,7);                                        // 기다리던 8~10쪽은 받지 않는다, 받던 그림을 다시 받지도 않는다
  assert.ok(fresh.every(img=>t.live.has(img.src)));
  assert.ok(imgs.slice(1).every(img=>img.src===''));                         // 화면에서 사라진 카드에는 넣지 않는다
});

test('그림이 240장을 넘어도 화면에 있는 그림은 놓아 주지 않고, 화면에서 사라진 것부터 놓아 준다',async()=>{
  const index = {pages:[...bigDoc('wide01',300,'치매'),...bigDoc('side02',5,'운전자')]};
  const t = await open({index});
  await t.get('tab-compare').fire('click'); await tick();
  await find(t,'치매');
  while (t.list.children.at(-1).className==='px-more') { await t.list.children.at(-1).fire('click'); await tick(); }
  const shown = ()=>t.cards().map(card=>card.children[0].src);
  assert.equal(t.cards().length,300);
  assert.ok(shown().every(src=>t.live.has(src)),'화면의 그림 300장이 모두 살아 있다');
  assert.equal(new Set(shown()).size,300);
  assert.equal(thumbsOf(t).length,301);                                      // 300장 + 처음 표지에 나온 다른 자료 한 장, 다시 받은 것 없음
  await find(t,'운전자');                                                    // 다른 그림 5장이 새로 온다
  assert.equal(t.cards().length,5);
  assert.ok(shown().every(src=>t.live.has(src)));
  assert.equal(t.live.size,240);                                             // 화면에서 사라진 그림은 240장까지만 들고 있는다
  // 크게 보기: 넘겨 본 큰 그림은 10장까지만, 지금 보는 쪽은 늘 살아 있다
  await find(t,'치매');
  await t.list.fire('click',{target:t.cards()[0]}); await tick();
  for (let i=0;i<24;i++) { await t.get('cmp-next').fire('click'); await tick(); }
  assert.equal(t.get('cmp-viewer-page').textContent,'25 / 300쪽');
  assert.ok(t.live.has(t.get('cmp-img').src));
  const bigs = t.storage.filter(line=>line.includes('/p/'));
  assert.equal(bigs.length,26);                                              // 1~25쪽 + 미리 받은 26쪽
  assert.ok(t.live.size<=250,'작은 그림 240 + 큰 그림 10 이하: '+t.live.size);
  for (let i=0;i<24;i++) { await t.get('cmp-prev').fire('click'); await tick(); }
  assert.equal(t.get('cmp-viewer-page').textContent,'1 / 300쪽');
  assert.ok(t.live.has(t.get('cmp-img').src));                               // 놓아 준 그림은 다시 받아 보여 준다
  assert.ok(t.live.size<=250);
});

test('받는 중에 로그아웃하면 늦게 온 그림·목록은 버리고 아무것도 남기지 않는다',async()=>{
  const index = {pages:bigDoc('late01',20,'치매',{pdf:'docs/late01/doc.pdf'})};
  const t = await open({index});
  await t.get('tab-compare').fire('click'); await tick();                    // 목록 + 표지 그림 1장
  assert.equal(t.made(),1);
  t.state.hold = true;
  await find(t,'치매');                                                      // 19장을 더 받기 시작(6장 받는 중, 13장 대기)
  assert.equal(thumbsOf(t).length,7);
  await t.list.fire('click',{target:t.cards()[4]}); await tick();            // 5쪽 크게 보기(큰 그림은 줄 맨 앞에서 대기)
  assert.equal(t.get('cmp-viewer').open,true);
  assert.equal(t.state.held.length,6);
  t.state.auth('SIGNED_OUT',null); await tick();                             // 로그아웃
  assert.equal(t.get('cmp-viewer').open,false);
  assert.equal(t.live.size,0);
  const before = t.storage.length;
  await t.release(); await t.release(); await tick();                        // 받던 그림 6장이 이제야 도착
  assert.equal(t.made(),1);                                                  // 늦게 온 그림으로 주소를 만들지 않는다
  assert.equal(t.live.size,0);
  assert.equal(t.storage.length,before);                                     // 기다리던 13장·큰 그림은 받지 않는다
  assert.equal(t.list.children.length,0);
  assert.deepEqual([t.get('cmp-img').src,t.get('cmp-pdf').href,t.get('cmp-pdf').hidden],['','',true]);
  // 목록을 받는 중에 로그아웃해도 늦게 온 목록을 그리지 않는다
  const u = await open({index});
  u.state.hold = true; u.state.holdIndex = true;
  await u.get('tab-compare').fire('click'); await tick();
  assert.equal(u.list.children[0].textContent,'상품비교자료를 불러오는 중입니다.');
  u.state.auth('SIGNED_OUT',null); await tick();
  await u.release(); await tick();
  assert.equal(u.list.children.length,0);
  assert.deepEqual([u.get('cmp-month').textContent,u.get('cmp-count').textContent,u.made()],['','',0]);
});

test('크게 보기에서 넘긴 쪽의 큰 그림은 기다리는 작은 그림보다 먼저 받는다',async()=>{
  const t = await open({index:{pages:bigDoc('turn01',20,'치매')}});
  await t.get('tab-compare').fire('click'); await tick();
  t.state.hold = true;
  await find(t,'치매');                                                      // 작은 그림 2~7쪽 받는 중, 8~20쪽 대기
  await t.list.fire('click',{target:t.cards()[4]}); await tick();            // 5쪽 크게 보기
  await t.release(1);                                                        // 한 자리가 비면 큰 그림부터
  assert.equal(t.storage.at(-1),'mac /f/docs/turn01/p/005.webp');
  await t.release(file=>file.endsWith('/p/005.webp'));                       // 5쪽 큰 그림 도착 → 6쪽을 미리 받으려고 줄 끝에 선다
  assert.match(t.get('cmp-img').src,/^blob:test\//);
  assert.equal(t.storage.at(-1),'download compare-docs/docs/turn01/t/008.webp');
  assert.ok(!t.storage.some(line=>line.endsWith('/p/006.webp')));
  await t.get('cmp-next').fire('click'); await tick();                       // 6쪽으로 넘긴다
  await t.release(1);
  assert.equal(t.storage.at(-1),'mac /f/docs/turn01/p/006.webp');   // 대기 중이던 작은 그림보다 먼저
});

test('크게 보기 글쇠: 확대 중 좌우 넘침·수식 글쇠는 건드리지 않고, Tab 은 안에서 돌고, 닫으면 보던 내용을 지운다',async()=>{
  const t = await open();
  await t.get('tab-compare').fire('click'); await tick();
  await find(t,'간병인');
  const viewer = t.get('cmp-viewer'), zoom = t.get('cmp-zoom'), body = t.get('cmp-viewer-body'), page = ()=>t.get('cmp-viewer-page').textContent;
  assert.equal(await t.key('ArrowRight'),false);                             // 닫혀 있을 때는 글쇠를 건드리지 않는다
  assert.equal(await t.key('Escape'),false);
  await t.list.fire('click',{target:t.cards()[0]}); await tick();
  assert.equal(page(),'2 / 3쪽');
  assert.deepEqual([zoom.attrs['aria-pressed'],zoom.attrs['aria-label']],['false','A+에셋 생명보험 라인업 2쪽 그림 확대']);
  await zoom.fire('click');
  assert.deepEqual([zoom.attrs['aria-pressed'],body.classList.contains('is-zoomed'),zoom.attrs['aria-label']],['true',true,'A+에셋 생명보험 라인업 2쪽 그림 확대']);
  body.scrollWidth = 2000; body.clientWidth = 800;                           // 확대해서 좌우로 넘친다: 화살표는 화면을 움직이는 데 쓴다
  assert.equal(await t.key('ArrowRight'),false);
  assert.equal(page(),'2 / 3쪽');
  body.scrollWidth = 800;
  await zoom.fire('click');
  assert.deepEqual([zoom.attrs['aria-pressed'],body.classList.contains('is-zoomed')],['false',false]);
  for (const mod of ['altKey','ctrlKey','metaKey','shiftKey']) {             // 브라우저의 뒤로·앞으로(Alt/⌘+화살표)를 막지 않는다
    assert.equal(await t.key('ArrowRight',{[mod]:true}),false,mod);
    assert.equal(await t.key('ArrowLeft',{[mod]:true}),false,mod);
    assert.equal(page(),'2 / 3쪽');
  }
  await zoom.fire('click');
  assert.equal(await t.key('ArrowRight'),true); await tick();
  assert.equal(page(),'3 / 3쪽');
  assert.deepEqual([zoom.attrs['aria-pressed'],zoom.attrs['aria-label']],['false','A+에셋 생명보험 라인업 3쪽 그림 확대']);   // 쪽을 넘기면 화면 맞춤으로
  // Tab: 처음과 끝을 잇는다(숨긴 원문 버튼은 건너뛴다)
  const stops = [t.get('cmp-pdf'),t.get('cmp-close'),zoom,t.get('cmp-prev'),t.get('cmp-next')];
  viewer.querySelectorAll = ()=>stops;
  const tab = async(from,shiftKey)=>{ t.state.focus = from; const stopped = await t.key('Tab',{shiftKey}); return [t.state.focus.id,stopped]; };
  assert.deepEqual(await tab(stops[4],false),['cmp-pdf',true]);
  assert.deepEqual(await tab(stops[0],true),['cmp-next',true]);
  assert.deepEqual(await tab(stops[2],false),['cmp-zoom',false]);            // 가운데에서는 브라우저에 맡긴다
  assert.deepEqual(await tab(t.get('cmp-viewer-title'),false),['cmp-pdf',true]);
  assert.deepEqual(await tab(t.get('cmp-viewer-title'),true),['cmp-next',true]);
  t.get('cmp-pdf').hidden = true;
  assert.deepEqual(await tab(stops[4],false),['cmp-close',true]);
  assert.deepEqual(await tab(stops[1],true),['cmp-next',true]);
  t.get('cmp-pdf').hidden = false;
  // 브라우저가 스스로 닫으려 할 때(Esc·안드로이드 뒤로): 우리 방식으로 닫는다
  let stopped = false;
  await viewer.fire('cancel',{preventDefault(){ stopped = true; }}); await tick();
  assert.deepEqual([stopped,viewer.open,t.root.classList.contains('cmp-lock')],[true,false,false]);
  assert.deepEqual([t.get('cmp-viewer-title').textContent,page(),t.get('cmp-img').alt,t.get('cmp-img').src,zoom.attrs['aria-label'],
    t.get('cmp-pdf').href,t.get('cmp-pdf').hidden,t.get('cmp-viewer-note').hidden],['','','','','그림 확대','',true,true]);   // 보던 자료 이름이 남지 않는다
  assert.equal(await t.key('ArrowLeft'),false);
});

test('원문 PDF 주소는 20분이 지나면 새로 받고, 이미 죽은 주소는 누르기 전에 새로 받는다',async()=>{
  const t = await open(), minute = 60*1000;
  await t.get('tab-compare').fire('click'); await tick();
  await find(t,'간병인');
  const link = t.get('cmp-pdf'), signs = ()=>t.storage.filter(line=>line.startsWith('mac /sign')).length;
  const timers = ()=>t.state.timers.filter(timer=>timer.on && timer.ms===5*minute);
  const click = async()=>{ let stopped = false; await link.fire('click',{preventDefault(){ stopped = true; }}); await tick(); return stopped; };
  assert.equal(timers().length,0);
  await t.list.fire('click',{target:t.cards()[0]}); await tick();
  assert.equal(link.href,'https://pa-compare.tail205942.ts.net/s/docs/aaa111/doc.pdf?e=1&s=signed1#page=2');
  assert.equal(timers().length,1);                                           // 열어 둔 동안 5분마다 살핀다
  const check = timers()[0].fn;
  t.state.now += 19*minute; check(); await tick();
  assert.equal(signs(),1);                                                   // 20분 전에는 그대로
  t.state.now += 2*minute; check(); await tick();
  assert.equal(signs(),2);
  assert.deepEqual([link.href,link.hidden],['https://pa-compare.tail205942.ts.net/s/docs/aaa111/doc.pdf?e=1&s=signed2#page=2',false]);
  await t.get('cmp-next').fire('click'); await tick();                       // 쪽을 넘기면 주소는 그대로, 쪽 번호만 바뀐다
  assert.deepEqual([signs(),link.href],[2,'https://pa-compare.tail205942.ts.net/s/docs/aaa111/doc.pdf?e=1&s=signed2#page=3']);
  assert.equal(await click(),false);                                         // 살아 있는 주소는 그대로 연다
  t.state.now += 25*minute; t.state.signFail = true; check(); await tick();  // 새로 받지 못해도 살아 있는 주소는 그대로 둔다
  assert.deepEqual([signs(),link.href,link.hidden],[3,'https://pa-compare.tail205942.ts.net/s/docs/aaa111/doc.pdf?e=1&s=signed2#page=3',false]);
  t.state.signFail = false;
  t.state.now += 40*minute;                                                  // 65분이 지났다(살피는 타이머가 멈춰 있었던 경우)
  assert.equal(await click(),true);                                          // 죽은 주소로는 열지 않고 새로 받는다
  assert.deepEqual([signs(),link.href,link.hidden],[4,'https://pa-compare.tail205942.ts.net/s/docs/aaa111/doc.pdf?e=1&s=signed3#page=3',false]);
  assert.equal(await click(),false);
  t.state.now += 30*minute; await t.tell('visibilitychange'); await tick();  // 다른 창에 다녀왔을 때도 살핀다
  assert.equal(signs(),5);
  t.state.hidden = true; t.state.now += 30*minute; await t.tell('visibilitychange'); await tick();
  assert.equal(signs(),5);                                                   // 화면이 가려질 때는 받지 않는다
  t.state.hidden = false;
  assert.equal(await t.key('Escape'),true); await tick();
  assert.equal(timers().length,0);                                           // 닫으면 살피기를 멈춘다
  t.state.now += 30*minute; check(); await t.tell('visibilitychange'); await tick();
  assert.equal(signs(),5);
});

/* 2026-12-22 표 찾기 개편(이사님 승인 '1'): tables.json 의 꼬리표·버튼표 */
const tagged = {tax:[
  {group:'암',pages:2,subs:[{name:'표적항암약물치료',pages:2,syn:['표적항암치료비','표적항암']},{name:'유사암진단',pages:1,syn:['갑상선암']}]},
  {group:'간병·치매',pages:2,subs:[{name:'간병인사용일당',pages:2,syn:['간병인지원일당','간병인일당']}]}],
  bojong:[{name:'간병',pages:5},{name:'암',pages:4},{name:'적은보종',pages:1}],
  pages:[
  {id:'t1-3',co:'A+에셋',month:'2026-12',doc:'손보 비교',page:3,pages:9,head:'표적항암 보험사 비교',kind:'회사별 비교',g:['암'],d:['표적항암약물치료'],bj:['암'],text:'KB 삼성'},
  {id:'t1-5',co:'A+에셋',month:'2026-12',doc:'손보 비교',page:5,pages:9,head:'간병 한도',kind:'인수·한도',g:['간병·치매'],d:['간병인사용일당'],bj:['간병'],text:''},
  {id:'t2-2',co:'인카금융',month:'2026-12',doc:'주력',page:2,pages:4,head:'간병인지원 플랜',kind:'상품 플랜',g:['간병·치매','암'],d:['간병인사용일당','유사암진단'],bj:['간병'],text:''},
  {id:'t3-1',co:'인카금융',month:'2026-11',doc:'주력',page:1,pages:4,head:'지난달 간병',kind:'회사별 비교',g:['간병·치매'],d:['간병인사용일당'],bj:['간병'],text:''}]};

test('표 목록: 큰 버튼·세부 담보·자료 종류·대리점·보종으로 좁히고, 같은 뜻 낱말로도 찾는다',()=>{
  const pages = core.prepare(tagged), tax = core.taxonomy(tagged);
  const ids = (query,pick,all) => Array.from(core.search(pages,query,all,pick,tax).items,item=>item.page.id);
  assert.deepEqual(pages.map(p=>[p.kind,p.kw.join('/')])[2],['상품 플랜','간병인사용일당/유사암진단']);   // 세부 담보가 꼬리표
  assert.deepEqual(ids('',{}),['t1-3','t1-5','t2-2']);                          // 낱말이 없어도 최신 자료의 모든 표(표지만이 아님)
  assert.deepEqual(ids('',{},true),['t1-3','t1-5','t2-2','t3-1']);
  assert.deepEqual(ids('',{g:'암'}),['t1-3','t2-2']);
  assert.deepEqual(ids('',{g:'암',d:'유사암진단'}),['t2-2']);
  assert.deepEqual(ids('',{kind:'인수·한도'}),['t1-5']);
  assert.deepEqual(ids('',{co:'인카금융'}),['t2-2']);
  assert.deepEqual(ids('',{bj:'간병'}),['t1-5','t2-2']);
  assert.deepEqual(ids('간병인일당',{}),['t1-5','t2-2']);                       // 제목에 없어도 같은 뜻 세부 담보로 찾는다
  assert.deepEqual(ids('갑상선암',{}),['t2-2']);
  assert.deepEqual(ids('표적항암',{}),['t1-3']);
  assert.deepEqual(ids('삼성',{}),['t1-3']);                                    // 본문(회사 이름)
  assert.deepEqual(Array.from(core.expand(tax,'간병인')),['간병인사용일당']);
  assert.equal(core.expand(tax,'암').size,0);                                   // 한 글자는 넓히지 않는다
  assert.equal(core.sameLine(tax,'간병인일당'),'같은 뜻으로 함께 찾음: 간병인사용일당');
  assert.equal(core.sameLine(tax,'없는말'),'');
  assert.equal(core.countLabel('',3,false,false,true),'3쪽');
});

test('표 목록을 열면 큰 버튼·대리점·보종 칸을 만들고, 큰 버튼 → 세부 담보 → 자료 종류로 좁힌다',async()=>{
  const t = await open({index:tagged});
  await t.get('tab-compare').fire('click'); await tick();
  assert.deepEqual(t.cardIds(),['t1-3','t1-5','t2-2']);
  assert.equal(t.get('cmp-count').textContent,'3쪽');
  const groups = t.get('cmp-groups').children;
  assert.deepEqual(groups.map(b=>b.textContent),['암2쪽','간병·치매2쪽']);
  assert.deepEqual(t.get('cmp-co').children.map(o=>[o.value,o.textContent]),[['','전체 자료 출처'],['A+에셋','A+에셋'],['인카금융','인카금융']]);
  assert.deepEqual(t.get('cmp-bj').children.map(o=>o.value),['','간병','암']);   // 4쪽 미만 보종은 뺀다
  assert.equal(t.get('cmp-subs').hidden,true);
  await t.get('cmp-groups').fire('click',{target:groups[0]}); await tick();
  assert.equal(groups[0].attrs['aria-pressed'],'true');
  assert.equal(t.get('cmp-subs').hidden,false);
  const subs = t.get('cmp-subs').children;
  assert.deepEqual(subs.map(b=>b.textContent),['전체 암','표적항암약물치료1','유사암진단1']); // 한 쪽인 담보도 노출
  assert.deepEqual(t.cardIds(),['t1-3','t2-2']);
  await t.get('cmp-subs').fire('click',{target:subs[1]}); await tick();
  assert.deepEqual(t.cardIds(),['t1-3']);
  t.get('cmp-period').value = 'all'; await t.get('cmp-period').fire('change'); await tick();
  assert.deepEqual(t.get('cmp-groups').children.map(b=>b.textContent),['암2쪽','간병·치매3쪽']);   // 지난 달까지 세면 늘어난다
  t.get('cmp-period').value = ''; await t.get('cmp-period').fire('change'); await tick();
  assert.equal(t.get('cmp-subs').children[1].attrs['aria-pressed'],'true');
  await t.get('cmp-groups').fire('click',{target:groups[0]}); await tick();    // 다시 누르면 풀린다
  assert.deepEqual([t.get('cmp-subs').hidden,t.cardIds().length],[true,3]);
  const kind = new (t.get('cmp-list').constructor)('button'); kind.dataset.kind='인수·한도';
  await t.get('cmp-kinds').fire('click',{target:kind}); await tick();
  assert.deepEqual(t.cardIds(),['t1-5']);
  assert.match(t.cards()[0].children[1].children[1].textContent,/^인수·한도 · A\+에셋 손보 비교 · /);
  t.get('cmp-q').value = '간병인일당';
  await t.get('cmp-form').fire('submit'); await tick();
  assert.equal(t.get('cmp-same').textContent,'');
  t.state.auth('SIGNED_OUT',null); await tick();
  assert.deepEqual([t.get('cmp-groups').children.length,t.get('cmp-co').children.length,t.get('cmp-same').textContent],[0,0,'']);
});

test('분류는 같은 자료·쪽에만 연결하고 비승인 출처는 차단한다',()=>{
  const p={id:'dental-1',head:'고지 기준',page:1,img:'docs/dental/p/001.webp',doc:'시험',month:'2027-01',co:'인카금융',g:[],kind:'회사별 비교'};
  const ref=x=>[x.co,x.month,x.head,x.img,x.doc,x.page];
  const view=(row,record)=>core.screen({pages:[row],tax:[],bojong:[]},{rows:{[row.id]:ref(row)}},{pages:{[row.id]:record}}).pages;
  const edit={ref:ref(p),g:['치아'],title:'치아 고지',mixed:true,cos:[]};
  assert.equal(view(p,edit)[0].mixed,true);
  assert.equal(view(p,edit)[0].g[0],'치아');
  assert.equal(view({...p,month:'2027-02'},edit)[0].head,p.head);
  assert.equal(view({...p,co:'보험사 소식지'},edit).length,0);
});

test('담보 버튼과 같은 검색어는 동일한 주제만 찾고 관련 문구는 따로 표시한다',async()=>{
  const index={tax:[{group:'치아',subs:[]}],bojong:[],pages:[
    {id:'d-1',head:'치아보험 고지',g:['치아']},{id:'d-2',head:'운전자보험',text:'치아 포함',g:['운전자·재물']}
  ].map((p,i)=>({...p,co:'인카금융',doc:'보장',month:'2027-01',kind:'회사별 비교',page:i+1,pages:2}))};
  const t=await open({index});await t.get('tab-compare').fire('click');await tick();
  await find(t,'치아');assert.deepEqual(t.cardIds(),['d-1']);
  t.get('cmp-related').checked=true;await t.get('cmp-related').fire('change');await tick();
  assert.deepEqual(t.cardIds(),['d-1','d-2']);
});

test('원문 찾기: 출처 검증 후 검색어와 목적만 연결하고 조건표는 출력하지 않는다',()=>{
  const raw={id:'abc-1',month:'2026-01',co:'A',head:'테스트',doc:'자료',img:'abc.webp',page:1};
  const item={ref:['A','2026-01','테스트','abc.webp','자료',1],words:['임플란트','7년납','3.10.5','유사암'],tags:['보험료']};
  const source={pages:{'abc-1':item}};
  assert.ok(core.finderRow(raw,source));
  for(const field of ['month','page','doc','co','head','img'])assert.equal(core.finderRow({...raw,[field]:'다름'},source),null);
  assert.equal(core.finderRow(raw,null),null);
  assert.doesNotMatch(js,/terms01\.json|conditionPanel|cmp-condition/);
  assert.ok(core.hasTerm('7년납','7년납'));assert.ok(!core.hasTerm('17년납','7년납'));
  assert.ok(!core.hasTerm('13.10.5','3.10.5'));
  assert.ok(core.hasTerm('유사암진단','유사암'));
});