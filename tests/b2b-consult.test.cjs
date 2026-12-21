const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const M = require('../assets/b2b-consult.js'), R = require('../assets/b2b-review.js');
const source = name => fs.readFileSync(path.join(__dirname, '../assets/', name), 'utf8');
const window = { B2BReview:R, B2BConsult:M, matchMedia:()=>({matches:false}) };
const env = vm.createContext({window, URL, document:{readyState:'loading', addEventListener(){}}, setTimeout(){}});
for (const name of ['b2b.js','b2b-meeting.js']) vm.runInContext(source(name), env);
const core = window.B2BCore, meeting = window.B2BMeeting, today = core.S.day = '2026-12-19';
const scenario = { spend:40000000, collect:20000000, cash:30000000, once1:0, once3:0 };
const doc = values => ({ status:'done', extracted:{fields:Object.fromEntries(Object.entries(values)
  .map(([k,value])=>[k,{value,source:'근거원문'}]))} });
const make = (id,cond={}) => core.prepareNotice({id,active:true,data:{title:'가상 공고 '+id,regions:['전국'],
  cond:{regions:['전국'],confidence:'high',evidence:[{field:'regions',quote:'전국 기업 신청 가능'}],...cond}}},today);
const company = {type:'법인',region:'경기',ind:'제조업',emp:12,certs:[]};
const judged = n => ({n,j:core.judge(n,company)});

test('자금 공백은 1달 1천만 원 여유, 3달 3천만 원 부족이며 누계 일시 지출은 한 번만 더한다',()=>{
  const r=M.gap(scenario);
  assert.equal(r.one,-10000000);assert.equal(r.three,30000000);
  assert.equal(M.balance(r.one),'10,000,000원 여유');assert.equal(M.balance(r.three),'30,000,000원 부족');
  const extra=M.gap({...scenario,once1:'10,000,000',once3:'15000000',insurance:100000000});
  assert.equal(extra.one,0);assert.equal(extra.three,45000000);
  assert.match(M.balance(extra.one),/부족분 없음/);
});
test('각 빈칸·미상·음수·소수·잘못된 쉼표·정밀도 초과·서로 다른 누계는 비교를 멈추고 명시한 0원은 받는다',()=>{
  for (const key of Object.keys(scenario)) {
    for (const raw of ['',undefined,null,'  ']) {
      const r=M.gap({...scenario,[key]:raw});
      assert.deepEqual(r.missing,[key]);assert.ok(!('one' in r) && !('three' in r));
    }
    for(const raw of ['모름',-1,'1e3',0.5,NaN,Infinity,'12,00',true,'9'.repeat(17)]) {
      const r=M.gap({...scenario,[key]:raw});
      assert.deepEqual(r.invalid,[key]);assert.ok(!r.values);
    }
  }
  assert.match(M.gap({...scenario,once1:1}).error,/첫 달/);
  assert.match(M.gap({...scenario,spend:Number.MAX_SAFE_INTEGER}).error,/범위/);
  assert.equal(M.gap({spend:0,collect:0,cash:0,once1:'0',once3:'0'}).three,0);
});
test('서류에서 확인한 연간 금액을 먼저, 없으면 고객 정보에 저장한 금액을 월 추정으로 쓴다. 자산·보험금은 가용 현금으로 쓰지 않는다',()=>{
  const values={financial_year:2025,revenue:600000000,operating_profit:120000000,assets:250000000,insurance:50000000};
  const r=M.finances(values,[doc(values)]);
  const start=M.startValues(r);
  assert.equal(start.spend[0],40000000);assert.equal(start.collect[0],50000000);
  assert.equal(start.cash,undefined);assert.equal(start.once1,undefined);
  assert.deepEqual([start.spend[2],start.collect[2]],['서류','서류']);
  // 2026-12-21 법인영업 검수 제안 11(이사님 승인): 서류가 없어도 고객 정보에 저장한(손으로 넣은) 값이 시작값이 된다.
  // 이전에는 여기서 빈 값({})을 기대했다.
  assert.deepEqual(M.startValues(M.finances(values,[])),
    {spend:[40000000,'저장한 (연매출 − 영업이익) ÷ 12','저장'],collect:[50000000,'저장한 연매출 ÷ 12','저장']});
  assert.deepEqual(M.startValues(M.finances({},[{...doc(values),status:'working'}])),{});
  const given=M.startValues(M.finances({},[doc({monthly_essential:33,monthly_collectible:0,available_cash:2})]));
  assert.deepEqual([given.spend[0],given.collect[0],given.cash[0]],[33,0,2]);
});
test('다른 연도와 불일치한 금액·삭제한 서류를 추정값에 섞지 않는다',()=>{
  const old=doc({financial_year:2024,revenue:1200}), recent=doc({financial_year:2025,revenue:2400});
  assert.deepEqual(M.startValues(M.finances({},[old,recent])),{});
  assert.equal(M.startValues(M.finances({financial_year:2025},[old,recent])).collect[0],200);
  assert.deepEqual(M.startValues(M.finances({financial_year:2025},[old])),{});
  assert.deepEqual(M.startValues(M.finances({revenue:2200},[recent])),{});
  assert.deepEqual(M.startValues(M.finances({},[doc({revenue:100}),doc({revenue:200})])),{});
});
test('화면을 비울 때 금액과 결과를 먼저 지운 뒤 화면을 제거한다. 상담 코드에 저장소와 통신 경로가 없다',()=>{
  const input={type:'text',value:'31234567'},box={type:'checkbox',checked:true};
  let output='이전 고객 금액', cleared=false;
  meeting.clear({querySelectorAll:()=>[input,box],querySelector:()=>({replaceChildren(){output=''}}),
    replaceChildren(){assert.equal(input.value,'');assert.equal(box.checked,false);assert.equal(output,'');cleared=true}});
  assert.equal(cleared,true);
  for(const name of ['b2b-meeting.js','b2b-consult.js'])assert.doesNotMatch(source(name),/localStorage|sessionStorage|indexedDB|navigator\.sendBeacon|fetch\(|XMLHttpRequest|\.rpc\(/);
});
const choose=(c={},docs=[],rows=[])=>M.firstThree(c,M.finances(c,docs),rows,today);
test('질문 은행은 20개 이상, 업종과 개업일 경계별로 서로 다른 질문 세 개와 이유를 고른다',()=>{
  assert.ok(new Set(Object.values(M.questions)).size>=20);
  assert.deepEqual(choose().map(q=>q.key),['priority','continuity','collection']);
  for (const [date,key] of [['2023-12-20','young'],['2023-12-19','growth'],['2016-12-19','mature'],['2027-01-01','priority']]) {
    for (const industry of Object.keys(core.INDS)) {
      const c={industry,opened_on:date};
      const first=choose(c);
      assert.equal(first.length,3);assert.equal(first[0].key,key);assert.equal(first[1].key,industry);
      assert.ok(first.every(q=>q.text&&q.why));assert.equal(new Set(first.map(q=>q.text)).size,3);
      assert.deepEqual(first,choose({...c,representative_age:80,female:'yes',memo:'치환 금지'}));
    }
  }
});
test('인증 한 가지 확인을 일반 공고보다 앞세우고 부채비율·유동비율·손실은 실제 숫자가 있을 때만 묻는다',()=>{
  const c={industry:'제조업',opened_on:'2019-05-16'}, rows=[judged(make('a')),judged(make('b',{certs_required:['벤처기업']}))];
  const debt=choose(c,[doc({liabilities:300,equity:200})],rows);
  assert.deepEqual(debt.map(x=>x.key),['제조업','cert','debt']);
  assert.match(debt[0].why,/7년/);assert.match(debt[1].why,/벤처기업/);assert.match(debt[2].why,/150%/);
  assert.match(choose(c,[doc({current_assets:10,current_liabilities:20,equity:100,liabilities:100})],rows)[2].why,/유동비율 50%/);
  assert.equal(choose(c,[doc({operating_profit:-1})],rows)[2].key,'loss');
  assert.equal(choose(c,[doc({assets:100,liabilities:90,equity:60})],rows)[2].key,'check');
  assert.equal(choose(c,[],rows.slice(0,1))[1].key,'apply');
  assert.ok(choose(c,[doc({liabilities:20,equity:0,current_assets:10,current_liabilities:0})],rows).every(q=>!q.why.includes('%')));
  assert.doesNotMatch(JSON.stringify(choose(c)),/공고/);
});
test('맞춤 공고의 남은 조건에 맞춰 질문을 고르며 근거 원문을 가져오지 않는다',()=>{
  for(const [ask,key] of [['상시 근로자 수','staff'],['세부 지역','region'],['설립일','opening'],['연매출','sales'],['업종','product'],['추가 신청 자격','qualification']]){
    const row={j:{bucket:'check',checkGroup:'near',ask:[ask+' — <svg>비공개']}};
    const result=choose({},[],[row]);
    assert.equal(result[1].key,key);assert.doesNotMatch(JSON.stringify(result),/비공개|<svg>/);
  }
});
const sheet=(overrides={})=>meeting.sheetHTML({facts:M.finances({financial_year:2025,revenue:3000,net_profit:200,assets:7654321},[doc({revenue:3000})]),
  confirmed:new Set(['revenue','net_profit']),rows:[judged(make('1'))],today,date:'2027-01-05',tasks:[1,2],ready:true,...overrides});
test('대표용 한 장에는 이번에 확인한 출처별 숫자와 미확인 항목·공고 상위 3건·약속만 들어간다',()=>{
  const html=sheet({rows:[1,2,3,4].map(i=>judged(make(i)))});
  for(const pat of [/2025년/,/매출 · 서류/,/3,000원/,/당기순이익 · 직접 입력/,/아직 모르는 점/,/자산/,/가상 공고 3/,/2027-01-05/,/대체 결재/,/전문가에게 물을 사항/,/선정 보장 없음/])assert.match(html,pat);
  assert.doesNotMatch(html,/7,654,321|가상 공고 4|전국 기업 신청 가능/);
  assert.doesNotMatch(sheet({ready:false}),/가상 공고/);
  assert.doesNotMatch(sheet({confirmed:new Set()}),/3,000원|200원/);
  assert.doesNotMatch(sheet({gap:{values:scenario,pending:true,origins:{}}}),/3달 뒤/);
  assert.match(sheet({gap:{values:scenario,pending:false,origins:{collect:true}}}),/서류 기반 추정/);
});
test('대표용 한 장은 주민번호·판정 근거·메모·사유·파일명·보험 권유를 출력하지 않는다. 공고명과 날짜의 XSS 차단',()=>{
  const token='000000'+'1'.repeat(7);
  const privateFields={name:'내부정보',representative:'표시금지',rrn:token,memo:'기밀',next_contact_reason:'CEO플랜 권유'};
  for (const title of [token,'가상 000000 − '+'1'.repeat(7),'<img src=x onerror=alert(1)>','보험 가입 권유','C E O 플랜','기밀 내부 메모']){
    const row=judged(make(1));Object.assign(row.n.data,{title,memo:'기밀',files:[{name:'비공개파일'}]});
    Object.assign(row.j,{pass:['판정원문'],ask:['원문근거']});
    const html=sheet({...privateFields,rows:[row],facts:M.finances(privateFields,[doc({rrn:token,revenue:'<svg>'})]),date:'<script>',today:token});
    assert.doesNotMatch(html,/000000|기밀|내부정보|표시금지|판정원문|원문근거|비공개파일|권유|플랜|<img|<script|<svg|핵심인력/);
  }
  const row=judged(make(1));row.n.data.title='사례 & "공고"';
  assert.match(sheet({rows:[row]}),/사례 &amp; &quot;공고&quot;/);
});
test('인증 추가 수는 기존 판정기로 현재 공고만 재계산하고 새 후보와 한 가지 확인에서 올라간 건을 구분한다',()=>{
  const cert={certs_required:['벤처기업']};
  const list=[make(1),make(2,cert),make(3,{...cert,targets:['중소기업']}),make(4,{...cert,employees_min:99}),
    make(5,{certs_required:['벤처 기업','이노비즈']}),make(6,{certs_required:['예비벤처기업']}),
    {...make(7,cert),active:false},{...make(8,cert),is_latest:false},{...make(9,cert),schedule:{kind:'closed'}}];
  const rows=list.map(judged);rows.push(rows[1]);
  const before=JSON.stringify([company,rows]);
  const r=M.additions(rows,company,'벤처기업',core.judge);
  assert.deepEqual([r.ok,r.near,r.newMatches],[1,2,2]);
  assert.equal(JSON.stringify([company,rows]),before);
  assert.equal(M.additions(rows,{...company,certs:['벤처 기업']},'벤처기업',core.judge).extra.length,0);
  assert.equal(M.additions([],company,'기업부설연구소',core.judge).ok,0);
});
test('인증 기관 링크 네 곳과 이노비즈만의 연장 구간, 윤년 날짜를 확인한다',()=>{
  assert.deepEqual(M.certifications.map(c=>new URL(c.url).hostname),['www.smes.go.kr','www.innobiz.net','www.smes.go.kr','www.rnd.or.kr']);
  // 2026-12-21 기능검수 8번: 메인비즈는 서버 오류가 나던 옛 주소 대신 '읽어볼 자료'와 같은 인증시스템의 안내로 연결한다.
  assert.equal(M.certifications.find(c=>c.name==='메인비즈').url,'https://www.smes.go.kr/mainbiz/usr/mainbizInfo/mainbizGuide.do');
  assert.ok(M.certifications.every(c=>!/mainbiz\.or\.kr/.test(c.url)));
  assert.equal(M.certifications.filter(c=>c.renewal).length,1);
  assert.match(M.certifications[0].period,/45일 이내/);
  assert.equal(M.before('2027-04-01',90),'2027-01-01');assert.equal(M.before('2027-04-01',35),'2027-02-25');
  assert.equal(M.before('2028-03-01',1),'2028-02-29');assert.equal(M.before('2027-02-29',1),null);
});
test('약속은 날짜·사유·상태만 본인 고객에 저장한다. 거부·응답 불일치·종료 고객을 구별한다',async()=>{
  let patch,table,filters={},returned='A';
  const sb={from(key){table=key;return this},update(data){patch=data;return this},eq(k,v){filters[k]=v;return this},
    select(cols){assert.doesNotMatch(cols,/memo|rrn|assets/);return this},single(){return {data:{id:returned,owner:'own',...patch}}}};
  await M.saveAppointment(sb,'own','A',today,'  입금일 확인  ','상담 중',true);
  assert.equal(table,'b2b_customers');assert.deepEqual(filters,{id:'A',owner:'own'});
  assert.deepEqual(patch,{next_contact_on:today,next_contact_reason:'입금일 확인',status:'상담 중'});
  await M.saveAppointment(sb,'own','A','','','등록',false);
  assert.deepEqual(patch,{next_contact_on:null,status:'등록'});
  returned='B';await assert.rejects(()=>M.saveAppointment(sb,'own','A',today,'설명','등록',true));
  assert.equal(R.tasks([{next_contact_on:today,status:'종료'}],[],()=>[],()=>{},today).contact.length,0);
});
test('약속 사유의 주민번호 패턴·개행·길이·잘못된 날짜는 저장 요청 전에 거부한다',async()=>{
  const bad=['','-',' – ','—','‑',' . ','\u200b'].map(sep=>'가상 000000'+sep+'1'.repeat(7));
  for(const s of [...bad,'０'.repeat(13),'가\n나','가'.repeat(81)]){
    const result=await M.saveAppointment({from(){assert.fail('저장 요청 금지')}},'own','A',today,s,'등록',true);
    assert.ok(result.error);
  }
  assert.ok(M.appointment('','설명','등록',true).error);
  assert.ok(M.appointment('2026-02-30','','등록',true).error);
  assert.equal(M.appointment(today,'','등록',true).fields.next_contact_reason,null);
});
test('새 열이 없는 경우에만 기존 목록으로 되돌리고 권한 오류는 숨기지 않는다',async()=>{
  for(const code of ['42703','PGRST204']){
    const reads=[];
    const r=await M.loadCustomers(async cols=>{
      reads.push(cols);if(cols.includes('next_contact_reason'))throw {code,message:'missing next_contact_reason'};
      return [{id:1}];
    },'id,status');
    assert.deepEqual(reads,['id,status,next_contact_reason','id,status']);assert.equal(r.supported,false);
    assert.equal(r.customers.length,1);
  }
  assert.equal((await M.loadCustomers(async()=>[],'id')).supported,true);
  for(const error of [{code:'42501',message:'next_contact_reason'},{code:'42703',message:'missing owner'}])
    await assert.rejects(M.loadCustomers(async()=>{throw error},'id'),e=>e===error);
});
test('전문가 질문 다섯 분야에 준비 자료와 확인할 사람을 표시한다',()=>{
  const html=meeting.expertHTML();
  for(const topic of ['전문가 확인 필요','정관','임원 퇴직금','세무','노무','가업승계','변호사','세무사','공인노무사'])assert.ok(html.includes(topic));
  assert.equal((html.match(/준비할 자료/g)||[]).length,5);
  assert.doesNotMatch(html,/절세|확정|보장|가입/);
});
