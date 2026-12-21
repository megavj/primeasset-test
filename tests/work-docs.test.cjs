// 2026-12-22 업무자료 찾기(/members/docs/) 시안 — 브라우저 없이 확인한다.
// 화면 요소·보안 설정·?v=, 종류/보험사 목록 읽기, 표지·찾기·글귀 규칙, 그리고 공용 부품(product-compare.js)의
// 기본값이 상품비교자료 그대로인지. 실제 화면(390·1440, 크게 보기, 원문 PDF)은 tests/work-docs.playwright.cjs 로 본다.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {createHash} = require('node:crypto');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const html = read('members/docs/index.html');
const product = read('product/index.html');
const js = read('assets/work-docs.js');
const css = read('assets/work-docs.css');
const compareJs = read('assets/product-compare.js');
const hash = file => createHash('sha256').update(fs.readFileSync(path.join(__dirname,'..','assets',file))).digest('hex').slice(0,10);
/* 화면 없이 두 스크립트를 차례로 돌려 순수 함수만 꺼낸다(화면 요소가 없으면 둘 다 아무것도 그리지 않는다). */
const {base,core,api} = (()=>{ const window={}; const box={window}; vm.runInNewContext(compareJs,box); vm.runInNewContext(js,box);
  return {base:window.ProductCompare.core,core:window.WorkDocs.core,api:window.ProductCompare}; })();

const row = (key,co,month,name,page,pages,extra) => Object.assign({id:key+'-'+page,co,month,doc:name,page,pages,
  img:'docs/'+key+'/p/'+String(page).padStart(3,'0')+'.webp',thumb:'docs/'+key+'/t/'+String(page).padStart(3,'0')+'.webp',
  pdf:'docs/'+key+'/doc.pdf',head:page===1?'표지 · '+name:name+' '+page+'쪽',kw:[],text:''},extra||{});
/* 시험용 조각: 메트라이프 보전매뉴얼 2025-09(최신)·2025-03(지난 판), 메트라이프 수금 매뉴얼(1쪽이 빠짐), 삼성생명 청약 매뉴얼(날짜 없음) */
const part = {docs:[
  {key:'aaa111',co:'메트라이프',shown:2,hidden:1},{key:'bbb222',co:'메트라이프',shown:2,hidden:0},
  {key:'ccc333',co:'메트라이프',shown:2,hidden:1},{key:'ddd444',co:'삼성생명',shown:1,hidden:0}],
 pages:[
  row('aaa111','메트라이프','2025-09','보전매뉴얼',1,3,{pdf:''}),
  row('aaa111','메트라이프','2025-09','보전매뉴얼',3,3,{pdf:'',head:'미성년자 계약 변경',kw:['미성년자','계약변경']}),
  row('bbb222','메트라이프','2025-03','보전매뉴얼',1,2),
  row('bbb222','메트라이프','2025-03','보전매뉴얼',2,2,{head:'미성년자 계약 변경',kw:['미성년자']}),
  row('ccc333','메트라이프','2024-06','수금 매뉴얼',2,3,{pdf:'',head:'자동이체 신청'}),
  row('ccc333','메트라이프','2024-06','수금 매뉴얼',3,3,{pdf:'',head:'가상계좌'}),
  row('ddd444','삼성생명','2026-10','모바일청약 매뉴얼',1,1,{nd:1,text:'미성년자 친권자 동의'})]};
const pages = core.prepare(part,base);
const ids = result => Array.from(result.items,item=>item.page.id);

test('공용 부품의 기본값은 상품비교자료 그대로이고, 다른 화면은 setup 으로만 바꾼다',()=>{
  assert.deepEqual(Object.keys(api).sort(),['core','refresh','reload','reset','setup','show']);
  assert.match(compareJs,/const BUCKET = 'compare-docs';/);
  assert.match(compareJs,/bucket: BUCKET, index: 'index\.json', panel: 'panel-compare',/);
  assert.match(compareJs,/prepare, search, tag: latestTag, source: sourceLine, meta: metaLine, title: viewerTitle, count: countLabel,/);
  assert.match(compareJs,/loading: '상품비교자료를 불러오는 중입니다\.',/);
  assert.match(compareJs,/none: '저장된 상품비교자료가 아직 없습니다\.'/);
  // 같은 종류의 값만 바꾼다(글자 자리에 숫자·함수 자리에 글자를 넣어도 무시)
  assert.match(compareJs,/if \(typeof options\[key\] === typeof use\[key\] && options\[key\]\) use\[key\] = options\[key\];/);
  assert.doesNotMatch(read('assets/product.js'),/ProductCompare\.setup|ProductCompare\.reload/);   // 상품 화면은 부르지 않는다
  assert.doesNotMatch(product,/work-docs/);
});

test('업무자료 화면 요소: 종류·보험사 고르기 + 상품비교자료와 같은 찾기 칸·크게 보기 — 인라인 스타일 없음',()=>{
  for (const id of ['px-gate','px-gate-msg','main','panel-docs','docs-note','docs-body','docs-kinds','docs-org','docs-pick','docs-orgs','docs-find',
    'cmp-month','cmp-form','cmp-q','cmp-chips','cmp-all','docs-past','cmp-count','cmp-list','cmp-source']) assert.ok(html.includes(' id="'+id+'"'),id);
  const viewer = text => text.slice(text.indexOf('<dialog id="cmp-viewer"'),text.indexOf('</dialog>',text.indexOf('<dialog id="cmp-viewer"')));
  assert.equal(viewer(html),viewer(product));                                   // 크게 보기는 상품비교자료와 글자 하나 다르지 않다
  assert.match(html,/<body class="product-page docs-page intranet-light intranet-work">/);
  assert.match(html,/<main id="main" class="px-workspace work-width" tabindex="-1" hidden>/);   // 회원 확인 전에는 숨김
  assert.match(html,/<div id="docs-kinds" class="px-seg" role="group" aria-label="자료 종류"><\/div>/);
  assert.match(html,/<label class="docs-org">보험사<select id="docs-org" class="pa-in">/);
  assert.match(html,/<label class="sr" for="cmp-q">[^<]+<\/label>/);
  assert.match(html,/<input id="cmp-q"[^>]*type="search"[^>]*placeholder="예: [^"]+"/);
  assert.match(html,/<label class="cmp-past"><input id="cmp-all" type="checkbox"><span id="docs-past">지난 판도 보기<\/span><\/label>/);
  assert.match(html,/<span id="cmp-count" class="px-small" role="status"><\/span>/);
  const body = html.slice(html.indexOf('<body'));
  assert.doesNotMatch(body.replace(/<script src="\/assets\/[\w.-]+\?v=[0-9a-f]{10}" defer><\/script>/g,''),/\sstyle=|<style|<script|\son[a-z]+=/);
  assert.match(html,/<meta name="robots" content="noindex,nofollow">/);
  assert.doesNotMatch(html.match(/<meta name="viewport" content="([^"]+)">/)[1],/user-scalable|maximum-scale/);
});

test('보안 설정과 ?v=: 스크립트는 자기 사이트 것만, 그림은 blob 으로, 주소의 ?v= 는 파일 내용과 같다',()=>{
  const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/)[1];
  assert.match(csp,/script-src 'self';/);
  assert.match(csp,/; img-src 'self' data: blob:;/);
  assert.match(csp,/connect-src 'self' https:\/\/[a-z0-9]+\.supabase\.co;/);     // 이 화면은 Supabase 말고 부르는 곳이 없다
  assert.match(csp,/frame-src 'none'; object-src 'none'/);
  const refs = [...html.matchAll(/(?:href|src)="\/assets\/([\w.-]+)\?v=([0-9a-f]{10})"/g)];
  assert.equal(refs.length,15);
  for (const [,file,v] of refs) assert.equal(v,hash(file),file);
  const order = ['product.css?','product-compare.css?','work-docs.css?','intranet-unify.css?','signup-policy.js?','product-compare.js?','work-docs.js?'].map(name=>html.indexOf('/assets/'+name));
  assert.ok(order.every((at,i)=>at>0&&(i===0||at>order[i-1])),order.join(','));
  const version = read('sw.js').match(/^var VERSION = 'pa-static-v(\d+)-[a-z0-9]+(?:-[a-z0-9]+)*';/m);
  assert.ok(version&&Number(version[1])>=70);
});

test('화면 스크립트는 글자만 넣고(HTML 조립·인라인 스타일 없음) 받은 자료·세션값을 다루거나 남기지 않는다',()=>{
  const code = js.replace(/\/\*[\s\S]*?\*\//g,'');
  assert.doesNotMatch(code,/innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function/);
  assert.doesNotMatch(code,/\.style\b|setAttribute\('style'|cssText/);
  assert.doesNotMatch(code,/localStorage|sessionStorage|indexedDB|document\.cookie|caches\./);
  assert.doesNotMatch(code,/console\./);
  assert.doesNotMatch(code,/access_token|service_role|apikey|eyJ[A-Za-z0-9_-]{10,}/);
  assert.doesNotMatch(code,/fetch\(|XMLHttpRequest|script\.google/);
  assert.match(js,/const BUCKET = 'work-docs';/);
  assert.match(js,/view\.setup\(\{\s*bucket: BUCKET, index: 'parts\/none\.json', panel: 'panel-docs',/);
  assert.match(js,/if \(profile\.status !== 'active'\) return gate\(/);          // 승인 회원만
  assert.match(js,/view\.reset\(\);/);                                             // 로그아웃·승인 대기 때 비운다
});

test('글자 14px 이상, 누르는 곳 44px 이상, 확대를 막지 않는다',()=>{
  for (const m of css.matchAll(/font-size:\s*([\d.]+)px/g)) assert.ok(Number(m[1])>=14,m[0]);
  assert.doesNotMatch(css,/font-size:\s*[\d.]+(?:em|rem|%)|font:\s/);
  assert.doesNotMatch(css,/touch-action|user-scalable/);
  assert.match(css,/\.docs-top \.px-seg-btn \{[^}]*min-height:44px/);
  assert.match(css,/\.docs-orgs \.px-jump-btn \{[^}]*min-height:48px/);
  assert.match(css,/body\.docs-page \.docs-org select\.pa-in \{[^}]*height:48px/);
  assert.doesNotMatch(css,/#[0-9a-fA-F]{3,8}\b/);                                // 색은 공통 값(--work-*)만
});

test('종류·보험사 목록(catalog.json)의 모양이 틀린 줄과 이상한 조각 이름은 쓰지 않는다',()=>{
  const kinds = core.cleanCatalog({kinds:[
    {kind:'업무매뉴얼',slug:'manual',docs:306,pages:9643,split:true,chips:['가입설계','수납',7,'이것은스무글자를훌쩍넘기는아주긴낱말버튼입니다'],
      orgs:[{org:'메트라이프',docs:24,pages:560,part:'parts/manual-0a1b2c3d.json'},{org:'메트라이프',docs:1,pages:1,part:'parts/manual-ffffffff.json'},
        {org:'나쁜경로',docs:1,pages:1,part:'../secret.json'},{org:'삼성생명',docs:-3,pages:'많음',part:'parts/manual-11112222.json'},null]},
    {kind:'전자청약',slug:'esign',docs:45,pages:717,split:false,part:'parts/esign.json',orgs:[{org:'한화손해보험',docs:5,pages:55}],chips:['전자서명']},
    {kind:'실비',slug:'silbi',split:false,part:'https://evil.example/x.json',orgs:[]},          // 조각 이름이 정해진 모양이 아님
    {kind:'조각없음',slug:'none',split:true,orgs:[]},
    {kind:'같은이름',slug:'esign',split:false,part:'parts/esign.json'},
    {kind:'',slug:'x',part:'parts/x.json'},'글자',null]});
  assert.deepEqual(Array.from(kinds,k=>k.slug),['manual','esign']);
  assert.deepEqual(JSON.parse(JSON.stringify(kinds[0].orgs)),[{org:'메트라이프',docs:24,pages:560,part:'parts/manual-0a1b2c3d.json'},{org:'삼성생명',docs:0,pages:0,part:'parts/manual-11112222.json'}]);
  assert.deepEqual(Array.from(kinds[0].chips),['가입설계','수납','7']);
  assert.equal(kinds[1].part,'parts/esign.json');
  assert.equal(kinds[1].orgs[0].part,'');
  assert.deepEqual(Array.from(core.cleanCatalog(null)),[]);
  assert.deepEqual(Array.from(core.cleanCatalog({kinds:'x'})),[]);
});

test('쪽 목록: 날짜가 있는 자료는 해와 달을, 파일 이름에 날짜가 없는 자료는 달을 적지 않는다',()=>{
  assert.equal(pages.length,7);
  assert.equal(pages.find(p=>p.id==='aaa111-1').when,'2025년 9월');
  assert.equal(pages.find(p=>p.id==='ddd444-1').when,'');
  assert.equal(core.metaLine(pages.find(p=>p.id==='aaa111-3'),true),'메트라이프 · 보전매뉴얼 · 2025년 9월 · 3/3쪽');
  assert.equal(core.metaLine(pages.find(p=>p.id==='aaa111-3'),false),'보전매뉴얼 · 2025년 9월 · 3/3쪽');
  assert.equal(core.metaLine(pages.find(p=>p.id==='ddd444-1'),true),'삼성생명 · 모바일청약 매뉴얼 · 1/1쪽');
  assert.equal(core.viewerTitle(pages.find(p=>p.id==='aaa111-3')),'메트라이프 · 보전매뉴얼 (2025년 9월) — 미성년자 계약 변경');
  assert.equal(core.viewerTitle(pages.find(p=>p.id==='ddd444-1')),'삼성생명 · 모바일청약 매뉴얼 — 표지 · 모바일청약 매뉴얼');
  assert.equal(pages.find(p=>p.id==='aaa111-1').pdf,'');                         // 쪽을 뺀 자료는 원문 주소가 없다 → 버튼이 숨는다
  assert.equal(pages.find(p=>p.id==='bbb222-1').pdf,'docs/bbb222/doc.pdf');
});

test('낱말이 없으면 자료마다 실린 첫 쪽: 최신 판만(체크하면 지난 판도), 1쪽이 빠진 자료도 나온다',()=>{
  assert.deepEqual(ids(core.search(pages,'',false,'',base)),['aaa111-1','ccc333-2','ddd444-1']);
  assert.deepEqual(ids(core.search(pages,'',true,'',base)),['aaa111-1','bbb222-1','ccc333-2','ddd444-1']);
  assert.deepEqual(ids(core.search(pages,'  ',false,'삼성생명',base)),['ddd444-1']);
  assert.deepEqual(ids(core.search(pages,'',false,'없는보험사',base)),[]);
  assert.equal(core.hasOlder(pages,base),true);
  assert.equal(core.hasOlder(pages.filter(p=>p.key!=='bbb222'),base),false);
});

test('낱말로 찾기: 점수·순서는 상품비교자료와 같고, 보험사를 고르면 그 안에서만',()=>{
  assert.deepEqual(ids(core.search(pages,'미성년자',false,'',base)),['aaa111-3','ddd444-1']);          // 제목+키워드 14점 > 본문 1점
  assert.deepEqual(ids(core.search(pages,'미성년자',true,'',base)),['aaa111-3','bbb222-2','ddd444-1']);
  assert.deepEqual(ids(core.search(pages,'미성년자',false,'삼성생명',base)),['ddd444-1']);
  assert.deepEqual(ids(core.search(pages,'미성년자 가상계좌',false,'',base)),[]);
  assert.deepEqual(Array.from(core.search(pages,'미성년자',false,'',base).words),['미성년자']);
  assert.deepEqual(ids(core.search(pages,'미성년자',false,'',base)),ids(base.search(pages,'미성년자',false)));
});

test('글귀: 결과 수, 출처 줄(자료 수·쪽 수·싣지 않은 쪽 수)',()=>{
  assert.equal(core.countLabel(' 미성년자 ',2,true),'‘미성년자’ 관련 2쪽');
  assert.equal(core.countLabel('',3,false),'자료 3건');
  const docs = core.cleanDocs(part);
  assert.equal(core.sourceLine(docs,'','업무매뉴얼 전체'),'자료: 업무매뉴얼 전체 4건 · 7쪽 · 개인정보가 보여 싣지 않은 쪽 2쪽(그런 자료는 원문 PDF도 열지 않습니다)');
  assert.equal(core.sourceLine(docs,'삼성생명','삼성생명'),'자료: 삼성생명 1건 · 1쪽');
  assert.equal(core.sourceLine(docs,'없는보험사','없는보험사'),'');
  assert.deepEqual(Array.from(core.cleanDocs({docs:[null,'x',{co:' 가 ',shown:'3',hidden:-1}]}),d=>[d.co,d.shown,d.hidden]),[['가',0,0]]);
});
