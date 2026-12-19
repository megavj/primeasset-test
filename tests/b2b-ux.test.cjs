const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const { registrationFields, completedSave, copyValues, matchCustomers, readCustomers } = require('../assets/b2b-customers.js');
const { profile, useCard, matchPanel } = require('../assets/b2b-corpinfo.js');
const review = require('../assets/b2b-review.js');
const code = fs.readFileSync(path.join(__dirname, '../assets/b2b.js'), 'utf8');
const dart = profile({corp_code:'01234567',corp_name:'한빛'}, {company:{
  corp_name:'한빛정밀',bizr_no:'000-00-00000',jurir_no:'000000-0000000',ceo_nm:'가상 대표',adres:'경기도 수원시',
  induty_code:'264',est_dt:'20080327'},employees:{count:326}},'2026-12-19');
const existing = {id:'a',owner:'mine',confirmed_at:'2026-12-19',name:'누리기계',region:'경기'};

// 실제 찾기 화면에서 읽는 조건을 바꿔 보고 등록 직전의 초안을 가로챈다.
function form() {
  const nodes = new Map(), drafts = [], opened = [];
  let reset = 0, allow = true;
  function get(id) {
    if (!nodes.has(id)) nodes.set(id,{
      value:'',hidden:false,textContent:'',boxes:[],reset(){
        for (const [k,node] of nodes) if (k.startsWith('f-')) {node.value='';node.boxes=[]}
      },
      querySelectorAll(sel){return this.boxes.filter(b=>sel==='input'||b.checked)},
      append(child){child.parentElement=this},replaceChildren(){this.textContent=''},setAttribute(){},click(){},
      checkValidity(){return true},reportValidity(){return true}
    });
    return nodes.get(id);
  }
  const window = { B2BReview: review, matchMedia:()=>({matches:false}),
    B2BCorpInfo:{reset(){reset++},cancelPending(){}},
    B2BCustomers:{registerProfile(seed){drafts.push(seed)},openSaved(id){opened.push(id)}} };
  vm.runInNewContext(code,{window,URL,setTimeout(){},confirm:()=>allow,document:{readyState:'loading',
    getElementById:get,addEventListener(){},querySelectorAll:()=>[]}});
  return {core:window.B2BCore,get,drafts,opened,resets:()=>reset,confirm:v=>{allow=v}};
}
test('A1 전환 취소 시 편집값 유지, 확정 시 공시·결과·질문·인쇄·필터 초기화와 고객 조건 반영',()=>{
  const ui=form(), core=ui.core, s=core.S;
  core.prepareCard(dart);
  Object.assign(s,{edited:true,company:dart,res:[1],visible:[1],questions:[1],bucket:'near',shown:1,pendingSearch:true});
  for(const id of ['b2-result-label','b2-list','b2-summary','b2-answered','b2-report','b2-question-status']) ui.get(id).textContent=dart.name;
  ui.get('b2-q').value='낡은 검색어';ui.get('f-cert').value='기타';
  ui.confirm(false);
  assert.equal(core.importCompany(existing,existing.id),false);
  assert.equal(ui.resets(),0);assert.equal(ui.get('f-name').value,dart.name);
  ui.confirm(true);
  assert.equal(core.importCompany(existing,existing.id),true);
  assert.equal(ui.resets(),1);assert.equal(s.dart,null);assert.equal(s.company,null);
  assert.ok(s.imported.id==='a' && !s.fromDart && !s.questions.length && !s.visible.length && !s.shown);
  assert.equal(ui.get('f-name').value,existing.name);assert.equal(ui.get('f-emp').value,'');
  for(const id of ['b2-result-label','b2-list','b2-summary','b2-answered','b2-report','b2-question-status'])
    assert.doesNotMatch(ui.get(id).textContent,/한빛/);
  assert.equal(ui.get('b2-q').value,'');assert.equal(s.bucket,'all');
  core.registerCompany();assert.deepEqual(ui.opened,['a']);assert.equal(ui.drafts.length,0);
});
test('A4 소유자와 저장 확인이 맞는 응답에만 상호와 완료 표시, 신규 등록은 지원사업으로',()=>{
  const result=completedSave([existing],'a','mine',true);
  assert.equal(result.text,'누리기계 등록 완료');assert.equal(result.tab,'support');
  assert.equal(completedSave(existing,'a','mine',false).text,'누리기계 저장 완료');
  for(const bad of [null,[],{...existing,id:'b'},{...existing,owner:'other'},{...existing,confirmed_at:null}])
    assert.throws(()=>completedSave(bad,'a','mine',true),/save_response/);
});
test('C 전체 복사만 대표 주민번호와 내부 메모를 값·레이블 모두 제외하고 개별 순서를 유지한다',()=>{
  const row={...existing,representative:'예시 대표',memo:'외부 공유 금지',corporate_no:'0000000000000'};
  const all=copyValues(true,row,'000000-0000000'), each=copyValues(false,row,'000000-0000000');
  assert.deepEqual(all,each.filter(([key])=>!['대표 주민번호','메모'].includes(key)));
  assert.equal(each.length,30);assert.deepEqual(each[4],['대표 주민번호','000000-0000000']);
  assert.deepEqual(each.at(-1),['메모',row.memo]);
  assert.doesNotMatch(JSON.stringify(all),/주민번호|000000-0000000|메모|외부 공유 금지/);
  assert.equal(Object.fromEntries(all)['법인등록번호'],row.corporate_no);
});
test('D12 카드 재검색·등록도 현재 조건과 인증 값, 공시 기본정보를 함께 넘긴다',()=>{
  const ui=form(), core=ui.core;
  core.prepareCard(dart);
  for(const [field,value] of Object.entries({emp:'0',region:'충북',rev:'3.125',ceo:'55',female:'no',products:'금형'}))
    ui.get('f-'+field).value=value;
  ui.get('f-certs').boxes=[{value:'벤처기업',checked:true},{value:'이노비즈',checked:false}];
  ui.get('f-want').boxes=[{value:'인력·고용',checked:true}];
  core.S.absentCerts.add('이노비즈');
  useCard('find',dart,core);useCard('register',dart,core);core.registerCompany();
  assert.equal(ui.drafts.length,2);assert.deepEqual(ui.drafts[0],ui.drafts[1]);
  const draft=ui.drafts[0], fields=registrationFields(draft);
  assert.deepEqual([...draft.want],['인력·고용']);assert.deepEqual([...draft.absentCerts],['이노비즈']);
  assert.deepEqual([...fields.certifications],['벤처기업']);
  assert.deepEqual([fields.employees,fields.region,fields.revenue,fields.representative_age,fields.female,fields.products],[0,'충북',312500000,55,'no','금형']);
  assert.deepEqual([fields.name,fields.representative,fields.business_no,fields.corporate_no,fields.address],
    [dart.name,dart.representative,'0000000000','0000000000000',dart.address]);
  assert.equal(fields.opened_on,'');assert.equal(fields.id,undefined);
  const direct=registrationFields({...draft,dart:null,est:'2021-05',rev:0});
  assert.equal(direct.opened_on,'');assert.equal(direct.revenue,0);assert.equal(direct.business_no,undefined);
});
test('D13 소유·저장 확인과 회사코드 우선, 형식이 다른 사업자번호와 법인등록번호 대조',()=>{
  const a={...existing,corp_code:'01234567'},b={...existing,id:'b',business_no:'000-00-00000'};
  const c={...existing,id:'c',corporate_no:'000000-0000000'};
  const find=rows=>matchCustomers(dart,rows,'mine');
  for(const [rows,key,id] of [[[b,a,c],'공시 회사코드','a'],[[b],'사업자번호','b'],[[c],'법인등록번호','c']]){
    const result=find(rows);
    assert.equal(result.direct,true);assert.equal(result.rows[0].by,key);assert.equal(result.rows[0].id,id);
    assert.match(matchPanel(result),/내 고객 열기/);
  }
  assert.equal(find([{...b,corp_code:'87654321'},{...a,owner:'other'},{...a,confirmed_at:null}]).rows.length,0);
  assert.equal(find([b,c]).direct,false);
  assert.equal(find([{...b,corporate_no:'0000000000001'}]).direct,false);
  assert.equal(find([{...b,name:dart.name,business_no:'0000000009'}]).rows.length,0);
});
test('D13 정확한 이름은 후보로만 제시하고, 복수·다른 이름·잘못된 번호는 자동 연결하지 않는다',()=>{
  const row={...existing,name:dart.name,representative:'<표시>',memo:'내부',business_no:'00000a00000'};
  const result=matchCustomers(dart,[row,{...row,name:'한빛 정밀'},{...row,name:'한빛정밀(주)'}],'mine');
  assert.equal(result.direct,false);assert.equal(result.rows.length,1);
  assert.match(matchPanel(result),/후보 1곳.*&lt;표시&gt;/s);
  assert.doesNotMatch(matchPanel(result),/내부|<표시>|data-corp="open"/);
  const two=matchCustomers(dart,[{...row,corp_code:dart.corp_code},{...row,id:'b',corp_code:dart.corp_code}],'mine');
  assert.equal(two.direct,false);assert.doesNotMatch(matchPanel(two),/내 고객 열기/);
});
test('D13 코드 열이 없는 환경은 기존 열로 재조회하고 연락 사유 호환 및 권한 오류를 구분한다',async()=>{
  const reads=[];
  const result=await readCustomers(async columns=>{
    reads.push(columns);
    for(const key of ['corp_code','next_contact_reason']) if(columns.includes(key)) throw {code:'42703',message:'column '+key+' does not exist'};
    return [existing];
  });
  assert.deepEqual(result,{customers:[existing],hasCode:false,supported:false});
  assert.equal(reads.length,3);
  assert.ok((await readCustomers(async()=>[])).hasCode);
  await assert.rejects(readCustomers(async()=>{throw {code:'42501',message:'corp_code'}}),e=>e.code==='42501');
});
