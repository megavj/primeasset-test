const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const R = require('../assets/b2b-review.js'), F = require('../assets/b2b-catalog.js');
const source = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const window = {B2BReview:R, B2BCatalog:F, matchMedia:()=>({matches:false})};
vm.runInNewContext(source('assets/b2b.js'),{window, URL,document:{readyState:'loading',addEventListener(){}},setTimeout(){}});
const C = window.B2BCore;
const day = C.S.day = '2026-12-19';
const open = {field:'regions',quote:'전국 기업 신청 가능'};
const company = {type:'법인',region:'서울',ind:'제조업',emp:7};
const make = (k={}, extra={}) => ({id:'n',data:{title:'시험',regions:['전국'],cond:{regions:['전국'],confidence:'high',evidence:[open],...k},...extra}});
const judge = (k, c={}, extra={}) => C.judge(make(k,extra),{...company,...c});
const group = j=>R.group(j);
const quote=(field,text)=>[open,{field,quote:text}];

test('업력 경계는 정확한 일자와 개업월의 범위를 구분하고 허용 오차로 통과시키지 않는다',()=>{
  for(const [est,expected] of [['2019-11','no'],['2019-12','near'],['2019-12-18','no'],['2019-12-19','ok'],['2019-12-30','ok'],['2020-01','ok']])
    assert.equal(group(judge({biz_age_max_years:7},{est})),expected,est);
  for(const est of ['2019-12','2024-02-31','2026-12-20','2025-14','bad'])assert.equal(judge({biz_age_min_years:7},{est}).bucket,'check');
  assert.equal(judge({biz_age_min_years:0.5},{est:'2026-06-19'}).bucket,'ok');
  assert.equal(judge({biz_age_min_years:0.5},{est:'2026-06-20'}).bucket,'no');
  assert.equal(judge({biz_age_max_years:3,evidence:quote('biz_age_max_years','업력 3년 미만')},{est:'2023-12-19'}).bucket,'no');
});
test('수산업 경력, 공고일 기준, 예외 자격을 오늘 회사 업력으로 탈락시키지 않는다',()=>{
  for(const text of ['수산업경력 3년 이하 독립경영인','공고일 기준 법인등기일이 3년 이내','인증 시 3년을 초과하여도 신청 가능'])
    assert.equal(judge({biz_age_max_years:3,evidence:quote('biz_age_max_years',text)},{est:'2010-01'}).bucket,'check');
});
test('매출 0원 초과, 미만과 이하, 평균 매출은 따로 판정하고 상세 표시도 맞춘다',()=>{
  const k={revenue_max_eok:1.04,evidence:quote('revenue_max_eok','연 매출액 0원 초과 1억 400만원 미만')};
  for(const [rev,b] of [[null,'check'],[0,'no'],[1.03999999,'ok'],[1.04,'no']])assert.equal(judge(k,{rev}).bucket,b);
  assert.equal(judge({...k,evidence:quote('revenue_max_eok','0원 초과 1억 400만원 이하')},{rev:1.04}).bucket,'ok');
  assert.equal(judge({...k,evidence:quote('revenue_max_eok','2개년 평균 1억 400만원 미만')},{rev:3}).bucket,'check');
  assert.equal(judge({revenue_min_eok:0.12},{rev:0.12}).bucket,'ok');
  assert.match(C.card({n:C.prepareNotice(make(k),day)}),/0원 초과 1.04억 원 미만/);
});
test('시도 단독 조건과 제목 단서, 전국·관내 추정, 거주지와 복수 사업장을 구분한다',()=>{
  const local = {regions:['경기'],region_detail:'경기도 소재 중소기업',evidence:[{field:'regions',quote:'경기도 소재 중소기업'}]};
  const tag={regions:['경기'],title:'[경기] 시험'};
  assert.equal(judge(local,{},tag).bucket,'no');
  assert.equal(judge(local,{region:'경기'},tag).bucket,'ok');
  for(const k of [{...local,region_basis:'implied'},{regions:[],region_basis:'unknown'},{...local,region_detail:'본사·지사·공장 중 1개 이상 소재'}, {...local,evidence:[{field:'regions',quote:'주민등록상 주소지가 경기도'}]}])
    assert.equal(judge(k,{},tag).bucket,'check');
  for(const k of [{region_assumed:true},{region_basis:'implied'}])assert.match(judge(k).ask[0],/전국 추정/);
  assert.equal(judge({}).bucket,'ok');
});
test('근로자 경계와 미입력 업종·형태·여성 대표, 복수 대상은 확정 탈락과 구분한다',()=>{
  for(const [emp,b] of [[4,'no'],[5,'ok'],[500,'ok'],[501,'no'],[null,'check']])assert.equal(judge({employees_min:5,employees_max:500},{emp}).bucket,b);
  assert.equal(judge({targets:['소상공인']},{ind:''}).bucket,'check');
  assert.equal(judge({targets:['소상공인']},{ind:'교육서비스'}).bucket,'no');
  assert.equal(judge({targets:['예비창업자']},{type:''}).bucket,'check');
  assert.equal(judge({targets:['농어업인','단체·협회']}).bucket,'check');
  for(const [female,b] of [['yes','ok'],['no','no'],['unknown','check']])assert.equal(judge({ceo_female_only:true},{female}).bucket,b);
});
test('복합 업종 한 단어로 단정하지 않고 제조·유통과 제품·인증을 구별한다',()=>{
  assert.equal(judge({industries_include:['농업']},{ind:'농림·어업·식품'}).bucket,'check');
  assert.equal(judge({industries_exclude:['음식업']},{ind:'음식·숙박업'}).bucket,'check');
  assert.equal(judge({industries_include:['식품제조업']},{products:'김치'}).bucket,'ok');
  assert.equal(judge({industries_include:['식품제조업']},{ind:'도·소매업',products:'김치 판매'}).bucket,'check');
  assert.equal(judge({industries_include:['제조업']},{ind:'건설업'}).bucket,'no');
  assert.equal(judge({industries_exclude:['제조업']},{products:'금형'}).bucket,'no');
  assert.equal(judge({certs_required:['기업 부설 연구소']},{certs:['기업부설연구소']}).bucket,'ok');
  assert.equal(judge({certs_required:['기업부설연구소']},{certs:[]}).bucket,'check');
});
test('지역을 모르는 공고는 전국으로 표시하지 않으며 전국 포함이 확인 필요 수를 바꾸지 않는다',()=>{
  const data=[make({region_basis:'unknown',regions:[]}),make({region_assumed:true}),make({}, {regions:['경기']})];
  data.forEach(n=>C.prepareNotice(n,day));
  const idx=F.index(data,['경기']);
  for(const [region,national,len] of [['경기',true,2],['경기',false,1],['전국',true,1],['지역 확인 필요',true,1],['',true,3]]){
    const {list,counts}=F.search(idx,{region,national},R.byDeadline);
    assert.equal(list.length,len);assert.equal(counts.region.get(region),len);
  }
});
test('2·3차, 지난 첫 회차 뒤 수시모집과 실제 만료를 구분한다',()=>{
  const n=make({deadline_note:'2차 2026.12.01~2026.12.07 / 3차 2026.12.21~2026.12.25'},{period:'2026.12.01 ~ 2026.12.25'});
  assert.equal(R.schedule(n,day).kind,'rounds');
  n.deadline='2026-06-23';
  for(const note of ['최소 2주간 모집한 뒤 수시모집','1차 종료 / 2차: 상시 접수']){
    n.data.cond.deadline_note=note;const s=R.schedule(n,day);
    assert.equal(s.kind,'unknown');assert.equal(s.soon,false);assert.equal(s.days,null);
  }
  n.data.cond.deadline_note='서류 기한: 6월 23일 (기본정보 접수기간은 상시 접수로 표기)';
  assert.equal(R.schedule(n,day).kind,'closed');
  n.active=false;n.data.cond.deadline_note='그 뒤 수시모집';assert.equal(R.schedule(n,day).kind,'closed');
});
test('주민번호 형태의 메모와 파일명도 막지 않는다(2026-12-22 이사님 지시)',()=>{
  for(const sep of ['','-',' ',' – '])assert.ok(!R.containsRRN('가상 000000'+sep+'1'.repeat(7)+'.pdf'));
  assert.equal(R.containsRRN('2026-12-19 상담'),false);
});
test('서비스워커는 문서·API·개인 파일·다른 출처를 저장 대상으로 삼지 않는다',async()=>{
  const events={},put=[],origin='https://local.invalid';
  vm.runInNewContext(source('sw.js'),{URL,self:{location:{origin},addEventListener:(k,f)=>events[k]=f},
    fetch:async()=>({ok:true,type:'basic',clone:()=>({})}),caches:{open:async()=>({put:async r=>put.push(r.url)})}});
  for(const [url,method,destination,mode] of [['/members/b2b/','GET','document','navigate'],['/members/b2b/index.html','GET','document'],['/x.json','GET',''],['/secret.png','GET',''],['https://db.invalid/storage/v1/object/authenticated/b2b-docs/a.jpg','GET','image'],['/product/a.js','GET','script'],['/a.css','POST','style'],['/assets/b2b.js?v=20261221-3','GET','script']]){
    const pending=[];const track=p=>pending.push(p);
    events.fetch({request:{url:new URL(url,origin).href,method,destination,mode},respondWith:track,waitUntil:track});
    await Promise.all(pending);
  }
  assert.deepEqual(put,[origin+'/assets/b2b.js?v=20261221-3']);
});
test('법인영업 자산 참조와 서비스워커 캐시 이름 형식을 확인한다',()=>{
  const refs=[...source('members/b2b/index.html').matchAll(/\/assets\/(b2b[\w.-]+)\?v=([^"]+)/g)];
  assert.equal(refs.length,12);
  for(const [,file,version] of refs){
    assert.match(version,/^\d{8}-\d+$/);
    assert.equal(version,refs[0][2]);
    assert.ok(source('assets/'+file).length);
  }
  assert.match(source('sw.js'),/^var VERSION = 'pa-static-v[1-9]\d*-[a-z0-9]+(?:-[a-z0-9]+)*';/m);
});
test('서비스워커 갱신은 같은 사이트의 다른 도구 캐시를 지우지 않는다',async()=>{
  const events={},deleted=[];
  const scope={self:{registration:{},clients:{claim(){}},addEventListener:(name,fn)=>events[name]=fn},
    caches:{keys:async()=>[scope.VERSION,'pa-static-v31-b2b-catalog','unrelated'],delete:async key=>deleted.push(key)}};
  vm.runInNewContext(source('sw.js'),scope);
  let job;
  events.activate({waitUntil:promise=>{job=promise}});
  await job;
  assert.deepEqual(deleted,['pa-static-v31-b2b-catalog']);
});
