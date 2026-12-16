import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {comparePlans, comparisonForDisplay, parseWon, formatWon} from './compare.mjs';

const fixture = name => JSON.parse(readFileSync(new URL('../../../ref/fixtures/' + name + '.json', import.meta.url), 'utf8')).final;
const row = (model, key) => model.rows.find(r => r.key === key);
const benefits = model => model.rows.filter(r => r.section !== '계약 정보');
const cov = (amount = '2천만원', fields = {}) =>
  ({sec:'암진단', name:'가상 암진단비', display:amount, page:3, renewal:false, ...fields});
const sample = (id, amount = '30,000원', coverages = [cov()]) => ({
  id, status:'done', quick:{insured:'45세 여성'},
  result:{
    pages:6, coverages, page_roles:[{role:'표지',page:1}, {role:'계약사항',page:2}],
    cover:{
      insurer:'가상' + id + '보험', product:'예시용 안심보험', pay_cycle:'월납', pay_period:'20년납', maturity:'90세만기',
      premium:{label:'월 보험료',display:amount,page:2}
    }
  }
});

test('가상 자료 4개를 순서대로 유지하고 확인된 모든 담보를 한 번씩 보여 준다', () => {
  const jobs = ['text','care','child','refund'].map(fixture);
  const snapshot = structuredClone(jobs);
  const table = comparePlans(jobs);
  assert.deepEqual(table.plans.map(p => p.label), ['A','B','C','D']);
  assert.equal(table.premiumTotal, '554,550원');
  assert.deepEqual(row(table,'premium').cells.map(c => Boolean(c.lowest)), [false,false,true,false]);
  assert.deepEqual(row(table,'maturity').cells.map(c => c.text), ['100세만기','90세만기','30세만기','종신']);
  assert.deepEqual(row(table,'insurer').cells.map(c => c.text), ['확인 필요','확인 필요','확인 필요','가나다생명']);
  assert.match(table.warnings.join(' '), /피보험자 정보가 달라/);
  assert.match(table.warnings.join(' '), /A안은 보장 목록/);
  assert.match(table.warnings.join(' '), /C안은 시점/);
  assert.match(row(table,'premium').cells[2].note, /출생 전/);
  for (const [i,job] of jobs.entries()) {
    const actual = benefits(table).flatMap(r => r.cells[i] ? [r.cells[i].text + '/' + r.cells[i].page] : []);
    assert.deepEqual(actual.sort(), job.result.coverages.map(c => c.display + '/' + c.page).sort());
  }
  assert.deepEqual(jobs, snapshot);
});

test('서로 다른 쪽의 같은 담보를 한 줄에 맞추고 금액이나 기간이 다르면 표시한다', () => {
  const table = comparePlans([fixture('care'), fixture('text')]);
  const fracture = table.rows.find(r => r.label === '골절진단비(치아제외)');
  assert.equal(fracture.different, true);
  assert.equal(fracture.total, '500,000원');
  assert.deepEqual(fracture.cells.map(c => c.page), [3,4]);
  const surgery = table.rows.find(r => r.label === '상해수술비');
  assert.equal(surgery.total, '400,000원');
  assert.equal(surgery.different, true);
  assert.deepEqual(surgery.cells.map(c => c.note), ['20년/90세','20년/100세']);
  const liability = table.rows.find(r => r.label === '가족일상생활중배상책임');
  assert.equal(liability.different, false);
  assert.match(liability.caution, /중복 주의/);
  assert.equal(liability.total, '200,000,000원');
});

test('원 단위로 떨어지는 한국어 표기만 정확히 계산한다', () => {
  for (const [input,output] of [
    ['0원',0], ['7,650 원',7650], ['1만8천2백4원',18204], ['3,889천원',3889000], ['50백만원',50000000],
    ['1억 2천만원',120000000], ['1조 5억 4천만 3백원',1000540000300], ['1.5억원',150000000],
    ['0.0001만원',1], ['2.7천만원',27000000], ['1천2백만원',12000000]
  ]) assert.equal(parseWon(input), output, input);
});

test('금액이 아닌 문자열, 잘못된 단위·구분·소수점, 범위와 안전 정수 초과는 거부한다', () => {
  for (const input of [null, '', '20', '2,500', '10만원~20만원', '3만원씩', '1일 2만원', '-5만원', '2만원 / 1억원',
    '2.5원', '100%', '1만만원', '1만2억원', '12,34원', '4천5천원', '1 2만원', '9007199254740992원'])
    assert.equal(parseWon(input), null, input);
});

test('2~4개의 서로 다른 완료 결과만 허용한다', () => {
  assert.throws(() => comparePlans([sample('가')]), RangeError);
  assert.throws(() => comparePlans([1,2,3,4,5].map(id => sample(id))), RangeError);
  assert.throws(() => comparePlans([sample('가'),sample('가')]), /같은 설계안/);
  assert.throws(() => comparePlans([sample('가'),{status:'done'}]), /완료/);
  assert.throws(() => comparePlans([sample('가'),{...sample('나'),status:'queued'}]), /완료/);
});

test('최저 보험료 동률은 모두 표시하고, 모두 같은 금액은 강조하지 않는다', () => {
  const a = sample('가','3만원'), b = sample('나','30,000원'), c = sample('다','45,000원');
  const three = comparePlans([a,b,c]);
  assert.equal(three.premiumTotal, '105,000원');
  assert.deepEqual(row(three,'premium').cells.map(c => Boolean(c.lowest)), [true,true,false]);
  assert.doesNotMatch(JSON.stringify(three), /추천/);
  const same = row(comparePlans([a,b]),'premium');
  assert.equal(same.different, false);
  assert.ok(same.cells.every(c => !c.lowest));
});

test('월납 여부가 불명확하거나 연납인 경우 월 보험료를 추정하지 않는다', () => {
  for (const cycle of ['연납','3개월납','일시납','']) {
    const b = sample('나','42만원');
    b.result.cover.pay_cycle = cycle;
    b.result.cover.premium.label = '보험료';
    const model = comparePlans([sample('가'),b]);
    assert.equal(model.premiumTotal, '확인 필요');
    assert.equal(row(model,'premium').cells[1].text, '확인 필요');
    assert.ok(row(model,'premium').cells.every(c => !c.lowest));
  }
});

test('보험료가 없으면 빠른 안내·다른 금액·보험사 단서로 보완하지 않는다', () => {
  const b = sample('나');
  b.quick.premium = {display:'999원'};
  b.result.cover.premium = null;
  b.result.cover.insurer = null;
  b.result.cover.insurer_hint = {name:'가상다보험'};
  const model = comparePlans([sample('가'),b]);
  assert.equal(model.premiumTotal, '확인 필요');
  assert.equal(model.plans[1].insurer, '확인 필요');
  assert.doesNotMatch(JSON.stringify(model), /999원|가상다보험/);
});

test('실손은 가입금액과 중복 주의를 함께 제공하고, 한 안에만 나온 보장을 분리한다', () => {
  const med = {sec:'실손 급여', name:'예시 실손의료비'};
  const a = sample('가','50,000원',[cov('1억원',med),cov()]);
  const b = sample('나','60,000원',[cov('5,000만원',med)]);
  const [medical, exclusive] = benefits(comparePlans([a,b]));
  assert.equal(medical.total, '150,000,000원');
  assert.match(medical.caution, /중복 주의.*부담한 비용/);
  assert.equal(exclusive.only, 'A안에만 표기');
  assert.equal(exclusive.cells[1], null);
  assert.equal(exclusive.different, true);
  assert.ok(!exclusive.caution);
});

test('단위나 출처가 불분명한 금액은 0으로 계산하지 않는다', () => {
  for (const fields of [{unit_check:'unit_noquote'}, {display:null}, {page:0}, {page:7}, {page:null}, {amount:'3천만원'}]) {
    const b = sample('나','3만원',[cov('2천만원',fields)]);
    const [r] = benefits(comparePlans([sample('가'),b]));
    assert.equal(r.cells[1].text, '확인 필요');
    assert.equal(r.total, '확인 필요');
    assert.equal(r.different, true);
  }
});

test('같은 분류라도 제외 조건·지급 횟수·등급·변동 방식이 다르면 따로 둔다', () => {
  for (const fields of [{name:'가상 암진단비(소액암 제외)'}, {pay_rule:'매회'}, {grade:'2종'}, {tags:['체증형']}]) {
    const rows = benefits(comparePlans([sample('가'),sample('나','4만원',[cov('3천만원',fields)])]));
    assert.equal(rows.length, 2);
    assert.ok(rows.every(r => r.section === '기타/따로 보기' && !r.total && r.different));
  }
});

test('같은 안에 중복된 이름은 다른 안의 동일 담보와도 합산하지 않는다', () => {
  const rows = benefits(comparePlans([sample('가'),sample('나','4만원',[cov(),cov('1천만원')])]));
  assert.equal(rows.length, 3);
  assert.ok(rows.every(r => r.section === '기타/따로 보기' && !r.total && !r.only));
});

test('나이·성별이 다를 때만 경고하고 두 번째 피보험자 담보는 분리한다', () => {
  const a = sample('가'), b = sample('나','3만원',[cov('1억원',{other:true,who:'가상 보호자'})]);
  b.quick.insured = '가상 피보험자 46세 여성';
  const model = comparePlans([a,b]);
  assert.match(model.warnings.join(' '), /피보험자 정보가 달라/);
  assert.doesNotMatch(JSON.stringify(model), /가상 보호자|가상 피보험자/);
  assert.ok(benefits(model).every(r => !r.total));
  b.quick.insured = '여 · 45세';
  assert.deepEqual(comparePlans([a,b]).warnings, []);
  for (const unknown of ['가상 피보험자', null]) {
    b.quick.insured = unknown;
    assert.deepEqual(comparePlans([a,b]).warnings, []);
  }
});

test('비슷한 이름·미분류·등장 횟수가 불확실한 담보는 각각 유지한다', () => {
  for (const fields of [{twin:true},{sec:'미분류'},{sec:''},{name:''}]) {
    const rows = benefits(comparePlans(['가','나'].map(id => sample(id,'5만원',[cov('1천만원',fields)]))));
    assert.equal(rows.length, 2);
    assert.ok(rows.every(r => !r.total && r.section === '기타/따로 보기'));
  }
});

test('숫자 표기가 달라도 원 단위가 같으면 같은 금액이다', () => {
  const b = sample('나','3만원',[cov('20,000,000원',{name:'가상암 진단비',page:4})]);
  const [r] = benefits(comparePlans([sample('가'),b]));
  assert.equal(r.different, false);
  assert.equal(r.total, '40,000,000원');
  assert.deepEqual(r.cells.map(c => c.page), [3,4]);
});

test('담보 목록이 비었으면 다른 안의 금액만으로 전체 합계를 내지 않는다', () => {
  const b = sample('나','3만원',[]);
  const table = comparePlans([sample('가'),b]);
  assert.equal(benefits(table)[0].total, '확인 필요');
  assert.match(table.warnings.join(' '), /보장 목록/);
  assert.equal(row(table,'renewal').cells[1].text, '확인 필요');
});

test('갱신 표시·계약사항의 관련 쪽을 구분하며 없는 쪽을 만들어 내지 않는다', () => {
  const a = fixture('refund'), b = sample('나');
  b.result.page_roles = [];
  const model = comparePlans([a,b]);
  assert.deepEqual(row(model,'renewal').cells.map(c => c.text), ['갱신 담보 있음','갱신 표시 없음']);
  assert.equal(row(model,'renewal').cells[0].page,3);
  assert.deepEqual(row(model,'pay_period').cells.map(c => c.page), [2,null]);
  assert.equal(row(model,'maturity').cells[0].note,'계약사항 참고');
});

test('개별 금액은 안전해도 합계가 정수 범위를 넘으면 합계를 보류한다', () => {
  const model = comparePlans(['가','나'].map(id => sample(id,'5000000000000000원')));
  assert.equal(model.premiumTotal,'확인 필요');
});

test('표 머리에서 확인한 단위만 붙일 수 있다. 숫자가 바뀌면 합산하지 않는다', () => {
  const a = sample('가','3만원',[cov('1,000만원',{amount:'1000'})]);
  const b = sample('나','2만원',[cov('1,000만원',{amount:'1,000'})]);
  assert.equal(benefits(comparePlans([a,b]))[0].total, '20,000,000원');
  b.result.coverages[0].amount = '100';
  b.result.cover.premium.amount = '3';
  const model = comparePlans([a,b]);
  assert.equal(benefits(model)[0].total, '확인 필요');
  assert.equal(model.premiumTotal, '확인 필요');
});

test('분류 공백은 무시하고 담보별 기간이 다르면 차이에 포함한다', () => {
  const a = sample('가','3만원',[cov('1천만원',{sec:'암 진단',term:'20년/90세'})]);
  const b = sample('나','3만원',[cov('1천만원',{sec:'암진단',term:'20년/100세'})]);
  const rows = benefits(comparePlans([a,b]));
  assert.equal(rows.length, 1);
  assert.equal(rows[0].different, true);
  assert.deepEqual(rows[0].cells.map(c => c.note), ['20년/90세','20년/100세']);
  assert.equal(rows[0].total, '20,000,000원');
});

test('실손 표기가 한 안의 큰 분류에만 있어도 같은 담보의 합계에 중복 주의를 붙인다', () => {
  const item = {sec:'의료비', name:'예시 입원 의료비'};
  const a = sample('가','3만원',[cov('1천만원',item)]);
  const b = sample('나','4만원',[cov('1천만원',{...item,cat:'실손의료비'})]);
  const [r] = benefits(comparePlans([a,b]));
  assert.match(r.caution,/중복 주의/);
  assert.equal(r.total,'20,000,000원');
});

test('월납 계약도 연간·전체 보험료라고 표시된 금액으로 월 합계를 만들지 않는다', () => {
  for (const label of ['연 보험료','총 보험료','연간 보험료','총 납입보험료']) {
    const b = sample('나');
    b.result.cover.premium.label = label;
    assert.equal(comparePlans([sample('가'),b]).premiumTotal, '확인 필요');
  }
});

// 가림 처리한 완료 결과를 읽기만 한다. 설계서 본문이나 고객 정보는 시험 파일에 옮기지 않는다.
const masked = file => JSON.parse(readFileSync(new URL('../../../ref/real-masked/' + file + '.jobs.json', import.meta.url), 'utf8'));
const compareThree = () => comparePlans(masked('compare-3-45F'));
const combineTwo = () => comparePlans(masked('combine-2-30M'));
const count = r => r.cells.filter(Boolean).length;
function findOne(rows, pattern) {
  const matches = rows.filter(r => pattern.test(r.label));
  assert.equal(matches.length, 1, String(pattern));
  return matches[0];
}

test('롯데·하나·흥국의 보험사 근거와 월 보험료, 피보험자 안내를 확인한다', () => {
  const model = compareThree();
  const names = ['롯데손해보험','하나손해보험','흥국화재'];
  assert.deepEqual(model.plans.map(p => p.insurer), names);
  const cells = row(model,'insurer').cells;
  assert.deepEqual(cells.map(c => c.text), names);
  assert.deepEqual(cells.map(c => c.note), ['파일 이름 기준','파일 이름 기준','표지 참고']);
  assert.deepEqual(cells.map(c => c.page), [null,null,1]);
  assert.deepEqual(row(model,'premium').cells.map(c => c.text), ['109,201원','115,275원','119,878원']);
  assert.equal(model.premiumTotal,'344,354원');
  assert.deepEqual(model.warnings, []);
});

test('3개 안의 공통 진단비와 일반상해사망은 원명과 쪽 번호를 갖춘 한 줄씩이다', () => {
  const jobs = masked('compare-3-45F'), rows = benefits(comparePlans(jobs));
  for (const [name, sum] of [
    ['유사암진단비','30,000,000원'], ['뇌혈관질환진단비','60,000,000원'],
    ['허혈성심장질환진단비','60,000,000원'], ['일반상해사망','52,000,000원']
  ]) {
    const r = findOne(rows, new RegExp('^' + name));
    assert.equal(count(r), 3);
    assert.equal(r.total, sum);
    assert.equal(r.different, name === '일반상해사망');
    r.cells.forEach((cell,i) => {
      const source = jobs[i].result.coverages.find(c => c.name === cell.originalName);
      assert.ok(source);
      assert.deepEqual([cell.text,cell.page], [source.display,source.page]);
    });
  }
  assert.deepEqual(findOne(rows,/^일반상해사망/).cells.map(c => c.note), ['20년/90세','20년 / 90세','20년납 20년만기']);
});

test('세 회사의 암 제외 범위를 추정하지 않고 장해 구간도 따로 둔다', () => {
  const rows = benefits(compareThree());
  for (const [pattern, index] of [[/^일반암진단비/,0], [/^암진단비.*유방암.*생식기암.*제외/,1],
    [/^암진단비.*유사암.*제외/,2], [/^상해후유장해.*3~100%/,0], [/^상해후유장해.*80%이상/,2]]) {
    const r = findOne(rows,pattern);
    assert.equal(count(r),1);
    assert.ok(r.cells[index]);
    assert.equal(r.only,'ABC'[index] + '안에만 표기');
  }
});

test('수술 1~5종은 종별·질병/상해별로 맞추고 매회와 동일 사고·질병 1회는 합산하지 않는다', () => {
  const rows = benefits(compareThree()).filter(r => r.section === '수술');
  for (const type of ['질병','상해']) {
    for (let grade = 1; grade <= 5; grade++) {
      const matches = rows.filter(r => r.label.startsWith(type + '수술비(1~5종) · ' + grade + '종 · '));
      assert.equal(matches.length, 2);
      const each = findOne(matches,/매회/);
      const once = findOne(matches,type === '상해' ? /같은 사고 1회/ : /같은 병 1회/);
      assert.deepEqual(each.cells.map(Boolean),[true,true,false]);
      assert.deepEqual(once.cells.map(Boolean),[false,false,true]);
      assert.equal(Math.abs(rows.indexOf(each) - rows.indexOf(once)),1);
    }
  }
});

test('KB·농협의 보험사와 월 합계, 납입지원 원명, 판독 실패와 누락 가능 시 합계 보류를 확인한다', () => {
  const model = combineTwo(), rows = benefits(model);
  assert.deepEqual(model.plans.map(p => p.insurer), ['KB손해보험','NH농협손해보험']);
  assert.ok(row(model,'insurer').cells.every(c => c.note === '파일 이름 기준'));
  assert.deepEqual(row(model,'premium').cells.map(c => c.text), ['12,616원','87,590원']);
  assert.equal(model.premiumTotal,'100,206원');
  assert.doesNotMatch(model.warnings.join(' '), /피보험자/);
  assert.match(model.warnings.join(' '), /B안은 보장 목록/);
  const support = findOne(rows,/^보험료납입지원/);
  assert.deepEqual(support.cells.map(c => c.originalName),
    ['보험료납입지원(유사암진단)(맞춤고지)','보험료납입지원(유사암진단)(건강고지)']);
  assert.deepEqual(support.cells.map(c => c.text),['확인 필요','4만원']);
  assert.equal(support.total,'확인 필요');
  assert.equal(findOne(rows,/^일반상해사망/).total,'확인 필요');
  for (const pattern of [/3~100%/,/20~100%/,/80%이상/,/80%미만/,/면제대상\(12대\)/,/면제대상$/])
    assert.equal(count(findOne(rows,pattern)),1);
});

test('두 묶음 모두 모든 원문 담보를 한 번씩 표시하고 분류 안에서 공통 담보가 먼저 온다', () => {
  const order = ['계약 정보','3대 진단','수술','입원·간병','사망·후유장해','납입면제·지원','기타','기타/따로 보기'];
  for (const file of ['compare-3-45F','combine-2-30M']) {
    const jobs = masked(file), before = structuredClone(jobs), model = comparePlans(jobs);
    assert.deepEqual(jobs, before);
    const ranks = model.rows.map(r => order.indexOf(r.section) * 2 + Number(count(r) < jobs.length));
    assert.ok(ranks.every(rank => rank >= 0));
    assert.deepEqual(ranks, [...ranks].sort((a,b) => a-b));
    const rows = benefits(model);
    jobs.forEach(({result},i) => {
      const actual = rows.flatMap(r => r.cells[i] ? [r.cells[i].page] : []);
      assert.deepEqual(actual.sort(),result.coverages.map(c => c.page).sort());
      for (const r of rows.filter(r => r.cells[i] && count(r) > 1))
        assert.ok(result.coverages.some(c => c.name === r.cells[i].originalName && c.page === r.cells[i].page));
    });
  }
});

test('피보험자 문장에서 나이와 성별만 비교하고 판독 불가·복수 후보는 건너뛴다', () => {
  const a = sample('가'), b = sample('나'), c = sample('다');
  a.quick.insured = '만 45세 여성, 여행사 사무직 1급, 상령일 2026.03.18';
  for (const info of ['여자 / 45 세 · 직업 3급', '여 · 만45세', '45세여', '보험나이 45세 (여성)', '여성45세',
    '46세 급여 담당', '46세 여행사', '남성', '여성 40세 50세', '남/여 30세', '확인 필요', null]) {
    b.quick.insured = info;
    assert.deepEqual(comparePlans([a,b]).warnings,[],info);
  }
  b.quick.insured = '직업 미상';
  for (const info of ['남 / 45세', '46세 여성', '남자45세', '남성 · 0세', '성별여자 · 보험나이 46 · 1급']) {
    c.quick.insured = info;
    const model = comparePlans([a,b,c]);
    assert.match(model.warnings.join(' '),/피보험자 정보가 달라/,info);
    assert.doesNotMatch(JSON.stringify(model),/상령일|여행사|직업 미상/);
  }
});

function pair(left, right) {
  const make = (id, item) => sample(id, '3만원', [cov('10만원',typeof item === 'string' ? {name:item} : item)]);
  return benefits(comparePlans([make('가',left),make('나',right)]));
}

test('머리말·가입 형태·판매형 코드만 덜어내고 사전 밖은 정규화한 이름이 같아야 맞춘다', () => {
  for (const [a,b] of [
    ['[기본계약]일반상해사망(맞춤고지)', '건강고지 일반상해사망'],
    ['기본계약(일반상해후유장해(3~100%)(건강고지))', '상해후유장해(3-100%)(보통약관)'],
    ['(무) 간편고지 급성심근경색증진단비', '급성심근경색진단비(감액없음)'],
    ['일반암진단비(유사암 제외)', '암(유사암제외)진단비'],
    ['[2종의무부가특약]예시 보장(판매형코드:A3)', '예시보장(건강체할인형)'],
    ['질병수술비(1종)(수술1회당)', {name:'질병수술비',grade:'1종',pay_rule:'매회'}],
    ['뇌졸중진단비(최초1회한)', {name:'뇌졸중진단담보',pay_rule:'최초 1회'}]
  ]) {
    const rows = pair(a,b);
    assert.equal(rows.length, 1, a);
    assert.equal(rows[0].total,'200,000원');
    assert.equal(rows[0].different,false);
  }
  assert.equal(pair('간편고지 예시보장','예시보장플러스(건강고지)').length,2);
});

test('이름 속 조건, 가입 범위, 중첩 괄호와 세부 분류를 보존한다', () => {
  for (const [a,b] of [
    ['암진단비(유사암제외)','암진단비(유사암포함)'],
    ['[유사암제외]암진단비','암진단비'],
    ['뇌출혈진단비','뇌졸중진단비'],
    ['유사암진단비(최초1회)','유사암진단비(연간1회한)'],
    ['유사암진단비(체증형)','유사암진단비'],
    ['질병수술비(1~5종)(1종)','질병수술비(1~6종)(1종)'],
    ['상해수술비(1종)','상해수술비(2종)'],
    ['질병입원일당(1-180일)','질병입원일당(1-30일)'],
    ['질병입원일당(1-180일)','상해입원일당(1-180일)'],
    ['상해입원일당','상해중환자실입원일당'],
    ['간병인사용질병입원일당','간병인지원질병입원일당'],
    ['보험료납입면제대상(뇌출혈(최초1회),심근경색)','보험료납입면제대상(뇌출혈,심근경색(최초1회))'],
    [{name:'입원일당',sec:'간병인 사용일당'}, {name:'입원일당',sec:'간병인 지원일당'}],
    [{name:'입원의료비',sec:'실손 급여'}, {name:'입원의료비',sec:'실손 비급여'}]
  ]) {
    const rows = pair(a,b);
    assert.equal(rows.length,2,JSON.stringify([a,b]));
    assert.ok(rows.every(r => count(r) === 1));
    assert.notEqual(rows[0].label,rows[1].label);
  }
});

test('별도 필드가 원래 이름과 충돌하거나 정규화 후 한 안에서 중복되면 더하지 않는다', () => {
  for (const item of [{name:'질병수술비(1종)',grade:'2종'}, {name:'암진단비(연간1회한)',pay_rule:'최초 1회'}, {name:'확인 필요'}])
    assert.ok(pair(item,item).every(r => !r.total && count(r) === 1));
  const coverages = ['건강고지 일반상해사망','상해사망(건강체할인형)'].map(name => cov('10만원',{name}));
  const rows = benefits(comparePlans([sample('가','3만원',coverages),sample('나','4만원',coverages.slice(0,1))]));
  assert.equal(rows.length,3);
  assert.ok(rows.every(r => !r.total && r.section === '기타/따로 보기'));
});

test('금액은 억·만원 단위로 맞추되 1원도 버리지 않고, 읽지 못한 문자열은 그대로 둔다', () => {
  for (const [input,expected] of [
    ['1천만원','1,000만원'], ['10,000,000원','1,000만원'], ['2천만원','2,000만원'],
    ['1백만원','100만원'], ['5만3,000원','53,000원'], ['1억 2천만원','1억 2,000만원'],
    ['1.2억원','1억 2,000만원'], ['1억1원','100,000,001원'], ['1억원','1억원'],
    ['0원','0원'], ['9999원','9,999원'], ['10000원','1만원'], ['9007199254740991원','9,007,199,254,740,991원']
  ]) {
    assert.equal(formatWon(input),expected);
    assert.equal(parseWon(expected),parseWon(input));
  }
  for (const raw of ['가입6,278원','10~20만원','1.1원','9007199254740992원','확인 필요',''])
    assert.equal(formatWon(raw),raw);
});

test('화면과 이미지에 넘기는 표의 보험료·가입금액·합계만 같은 형식으로 바꾼다', () => {
  const jobs = [sample('가','30,000원',[cov('1억원')]),sample('나','3만원',[cov('2천만원')])];
  jobs[0].result.cover.product = '1천만원';
  const before = structuredClone(jobs), model = comparisonForDisplay(jobs);
  const premium = row(model,'premium'), [r] = benefits(model);
  assert.deepEqual(premium.cells.map(c => c.text),['3만원','3만원']);
  assert.equal(premium.different,false);
  assert.equal(premium.total,'6만원');
  assert.equal(model.premiumTotal,premium.total);
  assert.deepEqual(r.cells.map(c => c.text),['1억원','2,000만원']);
  assert.equal(r.total,'1억 2,000만원');
  assert.equal(row(model,'product').cells[0].text,'1천만원');
  assert.deepEqual(jobs,before);
});

test('읽지 못한 표기는 원문과 확인 안내를 함께 보이고 합산과 최저가 판단을 보류한다', () => {
  const model = comparisonForDisplay(masked('combine-2-30M'));
  const support = findOne(benefits(model),/^보험료납입지원/);
  assert.deepEqual(support.cells.map(c => c.text),['가입6,278원','4만원']);
  assert.match(support.cells[0].note,/확인 필요/);
  assert.equal(support.total,'확인 필요');
  const invalid = comparisonForDisplay([sample('가'),sample('나','3만원부터',[cov('1천만원',{amount:'2천만원'})])]);
  assert.equal(row(invalid,'premium').cells[1].text,'3만원부터');
  assert.ok(row(invalid,'premium').cells.every(c => !c.lowest));
  assert.equal(invalid.premiumTotal,'확인 필요');
  assert.equal(benefits(invalid)[0].cells[1].text,'확인 필요');
});

test('원문 금액을 모두 읽지 못해도 다른 표기는 차이만 보기에 남는다', () => {
  const jobs = ['가입1만원','가입2만원'].map((v,i) => sample(String(i),v,[cov(v)]));
  const model = comparisonForDisplay(jobs);
  for (const r of [row(model,'premium'),benefits(model)[0]]) {
    assert.equal(r.different,true);
    assert.equal(r.total,'확인 필요');
    assert.deepEqual(r.cells.map(c => c.text),['가입1만원','가입2만원']);
  }
});

test('하나·흥국 일반 질병수술비는 20만원씩 한 줄이며 Ⅱ와 제외 조건은 별도다', () => {
  const rows = benefits(comparisonForDisplay(masked('compare-3-45F')));
  const r = findOne(rows,/^질병수술비$/);
  assert.equal(r.section,'수술');
  assert.deepEqual(r.cells.map(c => c && [c.text,c.originalName,c.page]),[
    null, ['20만원','건강고지 질병수술비',2], ['20만원','질병수술비(건강고지형)',7]
  ]);
  assert.equal(r.total,'40만원');
  assert.deepEqual(findOne(rows,/^질병수술비Ⅱ$/).cells.map(c => c?.text),[undefined,undefined,'10만원']);
  assert.equal(findOne(rows,/^질병수술비\(백내장/).only,'B안에만 표기');
  assert.equal(rows.length,44);
  assert.equal(rows.filter(r => count(r) > 1).length,17);
});

test('일반 수술비는 판이 다르면 나누고 판으로 구별할 수 없는 중복은 합산하지 않는다', () => {
  for (const name of ['질병수술비Ⅱ','질병수술비(Ⅱ)','질병수술비II','질병수술비Ⅲ(건강고지형)','질병수술비(건강고지형)(Ⅱ)'])
    assert.equal(pair('질병수술비', name).length,2);
  assert.equal(pair('건강고지 질병수술비Ⅱ','질병수술비Ⅱ(건강고지형)').length,1);
  const twin = {name:'질병수술비',twin:true};
  assert.ok(pair(twin,twin).every(r => !r.total && count(r) === 1));
  const duplicated = ['질병수술비','질병수술비(건강고지형)','질병수술비Ⅱ'].map(name => cov('10만원',{name,twin:true}));
  const rows = benefits(comparePlans([sample('가','3만원',duplicated),sample('나','3만원',[cov('20만원',twin)])]));
  assert.equal(rows.length,4);
  assert.ok(rows.every(r => !r.total && count(r) === 1));
});

test('기타 특약은 정리한 이름과 조건이 같을 때만 대조한다', () => {
  const a = {sec:'기타 특약',name:'건강고지 예시보장'};
  const b = {sec:'기타',name:'예시 보장(건강고지형)'};
  for (const entry of [a,b]) {
    const rows = pair(a,entry);
    assert.equal(rows.length,1);
    assert.equal(rows[0].total,'200,000원');
    assert.deepEqual(rows[0].cells.map(c => c.originalName),[a.name,entry.name]);
  }
  assert.equal(pair({sec:'기타',name:'질병수술비'},{sec:'수술비',name:'건강고지 질병수술비'}).length,1);
  for (const fields of [{name:'예시보장(체증형)'},{pay_rule:'최초 1회'},{grade:'1종'},{tags:['감액']},{other:true},{twin:true}])
    assert.ok(pair(a,{...b,...fields}).every(r => !r.total && count(r) === 1));
});

test('사전 밖에서 기타와 맞출 일반 분류가 하나여야 하며 세부 분류를 추정하지 않는다', () => {
  const a = {sec:'기타 특약',name:'건강고지 양성뇌종양진단비'};
  const b = {sec:'입원·치료',name:'양성뇌종양진단비(맞춤고지)'};
  for (const rows of [pair(a,b), pair(b,a)]) {
    assert.equal(rows.length,1);
    assert.equal(rows[0].total,'200,000원');
  }
  const jobs = [a,b,{...b,sec:'뇌진단'}].map((fields,i) => sample(String(i),'3만원',[cov('10만원',fields)]));
  assert.equal(benefits(comparePlans(jobs)).length,3);
  assert.equal(pair({sec:'기타',name:'입원의료비'},{sec:'실손 급여',name:'입원의료비'}).length,2);
});
