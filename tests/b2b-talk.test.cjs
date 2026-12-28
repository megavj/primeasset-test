const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const T=require('../assets/b2b-talk.js'),consult=require('../assets/b2b-consult.js');
const source=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
test('글 17편은 상황 6개에 한 번씩만 들어가고 모두 질문 3개·서류·바꿔 말하기를 가진다',()=>{
  const slugs=T.topics.flatMap(t=>t.guides);
  assert.equal(T.topics.length,6);assert.equal(slugs.length,17);assert.equal(new Set(slugs).size,17);
  assert.deepEqual([...slugs].sort(),Object.keys(T.briefs).sort());
  for(const b of Object.values(T.briefs)){assert.equal(b.ask.length,3);assert.ok(b.docs.length&&b.avoid.length);for(const x of b.avoid)assert.equal(x.length,2)}
  for(const t of T.topics){assert.ok(T.briefs[t.lead]);assert.ok(t.replies.length>=3);for(const r of t.replies)assert.equal(r.length,2)}
});
test('업종 질문: 등록 화면의 업종 13개 모두 질문이 나오고 없는 업종은 공통 질문을 쓴다',()=>{
  const names=['제조업','건설업','도·소매업','음식·숙박업','정보통신(IT·SW)','전문·과학·기술서비스','운수·물류','보건·의료','교육서비스','농림·어업·식품','문화·콘텐츠·관광','환경·에너지','기타 서비스'];
  for(const n of names){assert.ok(consult.questions[n],n);const t=T.forIndustry(n,consult.questions[n]);assert.equal(t.title,n);assert.ok(t.ask.length>=4&&t.ask.every(Boolean))}
  assert.equal(T.forIndustry('제조업').ask.length,6);
  assert.equal(T.forIndustry(null).title,'첫 방문');assert.equal(T.forIndustry('constructor').risk,'');
});
test('답변 예시와 권하는 말에는 보장·단정 표현과 바뀌는 숫자를 넣지 않는다',()=>{
  const said=[...T.topics.flatMap(t=>t.replies.map(r=>r[1])),...Object.values(T.briefs).flatMap(b=>b.avoid.map(a=>a[1]))].join('\n');
  assert.doesNotMatch(said,/무조건|100%|반드시 받|원금 보장|\d+\s*(?:%|만 ?원|억)/);
  assert.doesNotMatch(source('assets/b2b-tools.js')+source('assets/b2b-talk.js'),/localStorage|sessionStorage|fetch\(|\.insert\(|\.update\(/);
});
