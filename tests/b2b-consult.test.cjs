const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const M = require('../assets/b2b-consult.js'), R = require('../assets/b2b-review.js');
const source = name => fs.readFileSync(path.join(__dirname, '../assets/', name), 'utf8');
const window = { B2BReview:R, B2BConsult:M, matchMedia:()=>({matches:false}) };
const env = vm.createContext({window, URL, document:{readyState:'loading', addEventListener(){}}, setTimeout(){}});
for (const name of ['b2b.js','b2b-sheet.js']) vm.runInContext(source(name), env);
const core = window.B2BCore, sheets = window.B2BSheet, today = core.S.day = '2026-12-19';
const doc = values => ({ status:'done', extracted:{fields:Object.fromEntries(Object.entries(values)
  .map(([k,value])=>[k,{value,source:'근거원문'}]))} });
const make = (id,cond={}) => core.prepareNotice({id,active:true,data:{title:'가상 공고 '+id,regions:['전국'],
  cond:{regions:['전국'],confidence:'high',evidence:[{field:'regions',quote:'전국 기업 신청 가능'}],...cond}}},today);
const company = {type:'법인',region:'경기',ind:'제조업',emp:12,certs:[]};
const judged = n => ({n,j:core.judge(n,company)});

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
const sheet=(o={})=>sheets.sheetHTML({name:'가상기업',today,rows:[judged(make('1'))],text:'',questions:choose(),...o});
test('고객에게 줄 한 장: 고른 공고와 질문만 넣고 내부 판정 근거는 넣지 않으며 소개 글이 있으면 질문 대신 글을 넣는다',()=>{
  const html=sheet({rows:[judged(make('1',{support_amount:'최대 5천만 원'})),judged(make('2'))]});
  for(const pat of [/가상기업 지원사업 안내/,/가상 공고 1/,/가상 공고 2/,/최대 5천만 원/,/상담 때 함께 이야기할 것/,/선정 보장 없음/])assert.match(html,pat);
  assert.doesNotMatch(html,/전국 기업 신청 가능|신청 검토/);
  const written=sheet({text:'소개 <글>'});
  assert.match(written,/소개 &lt;글&gt;/);assert.doesNotMatch(written,/상담 때 함께 이야기할 것/);
  const row=judged(make('x'));row.n.data.title='<img src=x onerror=alert(1)>';
  assert.doesNotMatch(sheet({name:'<script>',rows:[row]}),/<img|<script/);
});
test('질문은 세 개까지이고 화면에서 뺀 저장·전송 경로가 한 장 코드에 없다',()=>{
  assert.equal(choose().length,3);
  assert.doesNotMatch(source('b2b-sheet.js')+source('b2b-consult.js'),/localStorage|sessionStorage|indexedDB|sendBeacon|fetch\(|XMLHttpRequest|\.insert\(|\.update\(/);
});
