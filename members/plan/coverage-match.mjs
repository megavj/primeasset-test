// 이름 전체와 조건을 함께 비교한다. 짧은 이름(short)이나 분류만으로는 합산하지 않는다.
const DIAGNOSIS = '3대 진단', SURGERY = '수술', CARE = '입원·간병', DEATH = '사망·후유장해';
const WAIVER = '납입면제·지원', ETC = '기타';
export const APART = '기타/따로 보기';
export const sections = [DIAGNOSIS, SURGERY, CARE, DEATH, WAIVER, ETC, APART];
const compact = value => value.normalize('NFC').replace(/\s+/g, '');

// 허용한 머리말과 가입 형태만 제거한다. [유사암제외], (체증형), (12대) 등은 그대로 남긴다.
const prefix = /^(?:\[(?:기본계약|(?:\d+종)?의무부가특약|선택특약|특약)\]|건강고지형?|건강체할인형|맞춤고지형?|간편고지형?|감액없음|무배당)/;
const form = /\((?:건강고지형?(?:\(\d+년\))?|건강체할인형|맞춤고지형?|간편고지형?|감액없음|무배당|무|보통약관|기본계약|판매형(?:코드)?[:：]?[A-Z0-9Ⅰ-Ⅻ-]+)\)/g;

// 기본계약(담보명(조건))의 바깥 괄호만 푼다. 뒤에 별도 조건이 이어지면 보존한다.
function unwrap(s) {
  const start = '기본계약(';
  if (!s.startsWith(start)) return s.replace(/^기본계약/, '');
  let depth = 1;
  for (let i = start.length; i < s.length; i++) {
    if (s[i] === '(') depth++;
    if (s[i] === ')' && --depth === 0) return s.slice(start.length,i) + s.slice(i+1);
  }
  return s;
}

function normalize(name) {
  let s = compact(name).replaceAll('（','(').replaceAll('）',')').replace(form, '');
  if (/수술/.test(s) && !/\d종/.test(s)) s = s.replace(/(수술비?)\(([Ⅰ-Ⅻ]|III|II|IV)\)/g, '$1$2');
  else s = s.replace(/\([Ⅰ-Ⅻ]+\)/g, '');
  while (prefix.test(s)) s = s.replace(prefix, '');
  return unwrap(s).replace(prefix, '').replace(/(?:특별약관|담보|특약)$/, '')
    .replace(/(?:건강고지형?|건강체할인형|맞춤고지형?|간편고지형?|감액없음)$/, '')
    .replace(/(\d)%?[-~∼～](?=\d+%)/g,'$1~')
    .replace(/(\d)일?[-~∼～](?=\d+일)/g,'$1~')
    .replace(/(\d)[-∼～](?=\d+종)/g,'$1~');
}

// 왼쪽은 대표 이름, 오른쪽은 온전히 일치하는 다른 표기다. 괄호의 범위·예외는 따로 붙인다.
const concepts = [
  [DIAGNOSIS, '암진단비', '암진단'],
  [DIAGNOSIS, '일반암진단비', '일반암진단'],
  [DIAGNOSIS, '유방암및생식기암진단비'],
  [DIAGNOSIS, '유사암진단비', '유사암진단', '갑상선암·기타피부암·유사암진단비'],
  [DIAGNOSIS, '뇌혈관질환진단비', '뇌혈관질환진단'],
  [DIAGNOSIS, '뇌졸중진단비', '뇌졸중진단'],
  [DIAGNOSIS, '뇌출혈진단비', '뇌출혈진단'],
  [DIAGNOSIS, '허혈성심장질환진단비', '허혈성심장질환진단', '허혈심장질환진단비', '허혈성심질환진단비'],
  [DIAGNOSIS, '급성심근경색진단비', '급성심근경색증진단비', '급성심근경색진단'],
  [SURGERY, '질병수술비', '질병수술'],
  [SURGERY, '상해수술비', '상해수술', '일반상해수술비'],
  [CARE, '질병입원일당'],
  [CARE, '상해입원일당', '일반상해입원일당'],
  [CARE, '입원일당'],
  [CARE, '간병인사용질병입원일당'],
  [CARE, '간병인사용상해입원일당'],
  [CARE, '간병인사용입원일당'],
  [DEATH, '일반상해사망', '상해사망'],
  [DEATH, '질병사망'],
  [DEATH, '상해후유장해', '일반상해후유장해'],
  [DEATH, '질병후유장해'],
  [WAIVER, '보험료납입면제대상', '보험료납입면제대상보장'],
  [WAIVER, '보험료납입면제', '납입면제'],
  [WAIVER, '보험료납입지원', '보험료납입지원보장']
];

// 이름에 나온 다른 담보도 가까이 배치하되, 이 분류는 합산 근거로 쓰지 않는다.
function category(name, section) {
  if (/납입면제|납입지원/.test(name)) return WAIVER;
  if (/^(?:암|일반암|유사암|뇌혈관질환|뇌졸중|뇌출혈|허혈성?심장?질환|급성심근경색증?)진단/.test(name)) return DIAGNOSIS;
  if (/수술/.test(name) || section === '수술비') return SURGERY;
  if (/입원|간병|요양/.test(name)) return CARE;
  if (/사망|후유장해/.test(name)) return DEATH;
  return ETC;
}

const limits = new Map([
  ['연간1회한','1년 1회'], ['연간1회','1년 1회'], ['최초1회한','최초 1회'], ['최초1회','최초 1회']
]);
const surgeryLimits = new Map([...limits,
  ['매회','매회'], ['수술1회당','매회'], ['수술회당지급','매회'],
  ['1사고당','같은 사고 1회'], ['동일질병당','같은 병 1회']
]);

// 넓은 분류 차이만 허용한다. 같은 '입원일당'이라도 간병인 사용·지원 등 세부 분류는 구별한다.
const general = /^(?:기본계약(?:\(의무\))?|사망|후유장해|사망·후유장해|암진단|뇌진단|심장진단|3대진단비?|수술비?|입원·치료|입원|납입면제)$/;

export function matchCoverage(name, section, grade, rule, tags) {
  const normalized = normalize(name);
  // 일반 수술비는 판까지 일치해야 한다. 종별 수술비는 기존대로 종 범위·등급·지급 횟수로 구분한다.
  const edition = !grade && !/\d종/.test(normalized)
    ? normalized.match(/^(?:일반)?(?:질병|상해)수술비?([Ⅰ-Ⅻ]|III|II|IV)(?=\(|$)/)?.[1] || '' : '';
  const candidate = normalized
    .replace(/^(질병|상해)(\d+~\d+종)(수술비?)/, '$1$3($2)')
    .replace(/^([^()]+?)(?:[Ⅰ-Ⅻ]|III|II|IV)(?=\(|$)/, '$1')
    // '일반암'이라는 말만으로 유사암 제외를 가정하지 않는다.
    .replace(/^(?:일반)?암\(유사암제외\)진단비(?=\(|$)/, '암진단비(유사암제외)')
    .replace(/^일반암진단비(?=\(유사암제외\))/, '암진단비')
    .replace(/^((?:질병|상해)수술비?\(\d+(?:~\d+)?종\))[Ⅰ-Ⅻ](?=\(|$)/, '$1');
  const [base] = candidate.split('(', 1);
  const rank = concepts.findIndex(([, ...names]) => names.includes(base));
  const known = rank >= 0;
  const title = known ? concepts[rank][0] : category(normalized,section);
  let label = normalized, conflict = false;
  if (known) {
    const representative = concepts[rank][1];
    let scope = candidate.slice(base.length);
    if (representative === '일반상해사망' && scope === '(추가)') scope = '';
    // 횟수와 종은 독립된 조건으로 옮긴다. 이름과 별도 필드가 충돌하면 합산을 보류한다.
    if ((title === SURGERY || title === DIAGNOSIS) && /^(?:\([^()]+\))*$/.test(scope)) {
      const rules = title === SURGERY ? surgeryLimits : limits;
      rule = rules.get(compact(rule)) || rule;
      scope = scope.replace(/\(([^()]+)\)/g, (part,value) => {
        if (title === SURGERY && /^\d+종$/.test(value)) {
          if (grade && compact(grade) !== value) conflict = true;
          if (conflict) return part;
          grade = value;
          return '';
        }
        const r = rules.get(value);
        if (r) {
          if (rule && compact(rule) !== compact(r)) conflict = true;
          if (conflict) return part;
          rule = r;
          return '';
        }
        return part;
      });
    }
    label = representative + edition + scope.replace('(유사암제외)','(유사암 제외)');
  }
  const details = [grade, rule, ...tags].filter(Boolean);
  // 기타와 기타 특약은 세부 조건이 아니다. 사전 밖에서는 정규화한 전체 이름을 쓴다.
  const misc = /^(?:기타(?:특약)?|기타\/따로보기)$/.test(section);
  const broad = general.test(section);
  const context = misc || (known && broad) ? '' : section;
  const keyFor = group => JSON.stringify([group, compact(label), compact(grade), compact(rule), tags.map(compact)]);
  const key = keyFor(context), miscKey = !known && broad ? keyFor('') : null;
  if (context && !general.test(context) && !compact(label).includes(context)) label = context + ' · ' + label;
  // '1~5종'의 끝 글자가 '5종'이라고 해서 이 담보의 '5종' 표기를 생략하지 않는다.
  const withDetails = value => [value, ...details.filter(q => q === grade
    ? !compact(value).includes('(' + compact(q) + ')') : !compact(value).includes(compact(q)))].join(' · ');
  const ambiguous = !normalized || /^(?:확인필요|미기재|미상|기타|[-—]+)$/.test(normalized) || conflict;
  const plainSurgery = known && title === SURGERY && !details.length && candidate === base;
  return {key, title, known, misc, miscKey, plainSurgery, edition, rank:known ? rank : concepts.length,
    label:withDetails(label || name || '확인 필요'),
    full:withDetails(name || '확인 필요'), ambiguous};
}
