// 끝난 작업의 원문 대조 결과만 읽는다. 화면과 내려받을 이미지에서 같은 표를 쓴다.
import {APART, sections, matchCoverage} from './coverage-match.mjs?v=feaef7923e';

const CHECK = '확인 필요', TERMS = '계약 정보';
const text = value => typeof value === 'string' ? value.trim() : '';
const compact = value => text(value).normalize('NFC').replace(/\s+/g, '');
const items = list => Array.isArray(list) ? list.filter(x => x && typeof x === 'object') : [];
const different = keys => new Set(keys).size > 1;
const won = n => n.toLocaleString('ko-KR') + '원';
const SMALL = {천:1000, 백:100, 십:10};
const LARGE = {조:1e12, 억:1e8, 만:1e4};

// 순서 정하기와 달리 합계에는 일부 숫자만 읽거나 단위를 짐작한 값을 넣지 않는다.
// 예: 1억 2천만원, 1만8천2백4원, 3,889천원. 범위·비율·여러 값·단위 누락은 null.
export function parseWon(value) {
  const raw = text(value);
  if (raw.length > 64 || /\d\s+\d/.test(raw)) return null;
  const source = compact(raw);
  if (!/^\d[\d,.조억만천백십]*원$/.test(source) || /\.\d*,/.test(source)) return null;
  const parts = source.slice(0,-1).replace(/\d[\d,]*/g, group =>
    /^\d{1,3}(,\d{3})+$/.test(group) ? group.replaceAll(',', '') : group);
  if (parts.includes(',')) return null;
  // 소수 표기는 원으로 정확히 떨어지는 단일 금액만 허용한다.
  if (parts.includes('.')) {
    const match = parts.match(/^(\d+)\.(\d+)([천백십]?)([조억만]?)$/);
    if (!match) return null;
    const [,whole, fraction, small, large] = match;
    const zeros = String((SMALL[small] || 1) * (LARGE[large] || 1)).length - 1;
    if (/[1-9]/.test(fraction.slice(zeros))) return null;
    const n = Number(whole + fraction.slice(0,zeros).padEnd(zeros, '0'));
    return Number.isSafeInteger(n) ? n : null;
  }
  let n = 0, previous = Infinity;
  const groups = parts.split(/([조억만])/);
  for (let i = 0; i < groups.length; i += 2) {
    const group = groups[i], multiplier = LARGE[groups[i+1]] || 1;
    if (!group && multiplier === 1) break;
    if (!group || multiplier >= previous || !/^(?:\d*천)?(?:\d*백)?(?:\d*십)?\d*$/.test(group)) return null;
    previous = multiplier;
    let subtotal = 0;
    for (const [,digits, unit] of group.matchAll(/(\d*)([천백십]|$)/g)) {
      subtotal += (digits ? Number(digits) : unit ? 1 : 0) * (SMALL[unit] || 1);
    }
    n += subtotal * multiplier;
  }
  return Number.isSafeInteger(n) ? n : null;
}

function total(values) {
  if (!values.length || values.includes(null)) return CHECK;
  const n = values.reduce((a,b) => a + b, 0);
  return Number.isSafeInteger(n) ? won(n) : CHECK;
}

// 1원이라도 남으면 반올림하지 않고 전체를 원으로 표시한다.
export function formatWon(value) {
  const n = parseWon(value);
  if (n === null) return value;
  if (!n || n % LARGE.만) return won(n);
  const eok = Math.floor(n / LARGE.억), man = n % LARGE.억 / LARGE.만;
  return [eok && eok.toLocaleString('ko-KR') + '억', man && man.toLocaleString('ko-KR') + '만']
    .filter(Boolean).join(' ') + '원';
}

function monthly(cover) {
  const cycle = compact(cover.pay_cycle), label = compact(cover.premium?.label);
  if (/일시납|연납|년납|분기납|연간|연보험료|총납입|총보험료|\d+개월/.test(label)) return false;
  return cycle ? /^(?:매월|월|1월|1개월)(?:납입|납)?$/.test(cycle) : /월(?:납입|납)?보험료/.test(label);
}

function agrees(source, display, n) {
  if (!source) return true;
  if (source.endsWith('원')) return parseWon(source) === n;
  // 단위가 표 머리에만 있던 경우에는 같은 숫자에 단위만 붙을 수 있다.
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(source)) return false;
  const digits = compact(display).match(/^([\d,.]+)[천백십]?[조억만]?원$/)?.[1];
  return digits?.replaceAll(',', '') === source.replaceAll(',', '');
}

function money(plan, item, note = '') {
  const page = plan.page(item?.page);
  const source = text(item?.amount), display = text(item?.display) || source;
  const parsed = parseWon(display);
  const verified = page && !item?.unit_check;
  const n = verified && agrees(source, display, parsed) ? parsed : null;
  const cell = {text:n === null ? CHECK : display, page, note};
  // 숫자를 추출할 수 없는 원문은 표시만 한다. 출처 누락·단위 오류·원문 불일치는 계속 보류한다.
  if (verified && parsed === null && display && display !== CHECK && (!source || display === source)) cell.raw = display;
  return {n, cell};
}

function insuredOf(job) {
  // 직업·급수·상령일은 비교하지 않는다. 나이나 성별이 모호한 경우도 건너뛴다.
  const info = text(job.quick?.insured || job.result.cover?.insured || job.result.insured).normalize('NFC')
    .replace(/성별(?=[남여])/g, ' ');
  const ages = new Set(), sexes = new Set();
  // 날짜와 직업 급수의 숫자는 나이로 보지 않는다.
  const agePattern = /(?<!\d)(\d{1,3})\s*(?:세|살)(?!대|\s*만기)|(?:나이|연령)\s*[:：]?\s*(\d{1,3})(?=$|[\s,·/])/g;
  for (const [, age, labeled] of info.matchAll(agePattern)) ages.add(Number(age || labeled));
  for (const [, sex] of info.matchAll(/(?:^|[^가-힣a-zA-Z]|[세살])([남여])(?:성|자)?(?![가-힣a-zA-Z])/g)) sexes.add(sex);
  const [age] = ages, [sex] = sexes;
  return ages.size === 1 && sexes.size === 1 ? age + sex : '';
}

function prepare(job, i) {
  const result = job.result, cover = result.cover || {}, cov = items(result.coverages);
  const pages = result.pages || job.pages;
  const page = p => Number.isInteger(p) && p > 0 && (!pages || p <= pages) ? p : null;
  const role = name => page(items(result.page_roles).find(r => r.role === name)?.page);
  const plan = {
    label:'ABCD'[i], page, cov, cover, insured:insuredOf(job),
    insurer:text(cover.insurer) || CHECK,
    product:text(cover.product) || CHECK,
    incomplete:!cov.length || result.coverage_count?.ok === false || result.check?.dropped_lines > 0,
    variable:items(cover.premium_steps).length > 1
  };
  // 납입·만기에는 개별 쪽수가 없어 페이지 분류에서 관련 쪽을 찾고 참고임을 표시한다.
  const ref = (value, name) => {
    const p = value && value !== CHECK ? role(name) : null;
    return {text:value || CHECK, page:p, note:p ? name + ' 참고' : ''};
  };
  const renewable = cov.find(c => c.renewal === true) || items(result.renewal)[0];
  const noMark = !plan.incomplete && cov.every(c => c.renewal === false);
  const label = text(cover.premium?.label);
  const note = /^(?:월\s*)?(?:납입\s*)?보험료$/.test(label) ? '' : label;
  const premium = monthly(cover) ? money(plan,cover.premium,note)
    : {n:null, cell:{text:CHECK, page:page(cover.premium?.page), note:'월납 여부 확인'}};
  plan.price = premium.n;
  plan.fields = {
    insurer:plan.insurer !== CHECK && cover.insurer_basis === '파일 이름'
      ? {text:plan.insurer, page:null, note:'파일 이름 기준'} : ref(plan.insurer,'표지'),
    product:ref(plan.product,'표지'), premium:premium.cell,
    pay_period:ref(text(cover.pay_period),'계약사항'), maturity:ref(text(cover.maturity),'계약사항'),
    renewal:{text:renewable ? '갱신 담보 있음' : noMark ? '갱신 표시 없음' : CHECK, page:page(renewable?.page)}
  };
  return plan;
}

function contractRows(plans) {
  const fields = {insurer:'보험사', product:'상품명', premium:'월 보험료', pay_period:'납입 기간', maturity:'만기', renewal:'갱신 여부'};
  const prices = plans.map(p => p.price);
  return Object.entries(fields).map(([key,label]) => {
    const cells = plans.map(plan => plan.fields[key]);
    const row = {section:TERMS, key, label, cells, different:different(cells.map(c => compact(c.text)))};
    if (key === 'premium') {
      row.total = total(prices);
      row.different = different(plans.map(p => JSON.stringify([p.price, compact(p.fields.premium.note)])));
      if (!prices.includes(null) && different(prices)) {
        const min = Math.min(...prices);
        cells.forEach((c,i) => { if (prices[i] === min) c.lowest = true; });
      }
    }
    return row;
  });
}

// '20년/90세'와 '20년납 90세만기'는 같은 기간이다. 다른 형식은 추측하지 않는다.
const termKey = term => compact(term).replace(/^(\d+년)납(\d+[년세])만기$/, '$1/$2');

function coverageRows(plans) {
  const groups = new Map(), sectionOwners = new Map(), rows = [];
  for (const [index, plan] of plans.entries()) {
    const twins = new Map();
    for (const c of plan.cov) {
      const title = text(c.sec) || text(c.cat), section = compact(title), name = text(c.name);
      const tags = Array.isArray(c.tags) ? c.tags.map(text).filter(Boolean) : [];
      const match = matchCoverage(name, section, text(c.grade), text(c.pay_rule), tags);
      if (!groups.has(match.key)) groups.set(match.key, []);
      if (!sectionOwners.has(section)) sectionOwners.set(section, new Set());
      sectionOwners.get(section).add(index);
      const other = c.other || text(c.who);
      const apart = match.ambiguous || !section || /^(미분류|확인필요)/.test(section) || other;
      const note = [other && '다른 피보험자', c.renewal && '갱신']
        .filter(Boolean).join(' · ');
      const caution = /실손|실비|배상책임|비례보상|벌금|교통사고처리지원금|변호사선임비용/.test(section + compact(c.cat) + compact(name));
      const entry = {index, section, title, name, match, apart, caution, twin:c.twin,
        term:text(c.term), end:text(c.end_note), ...money(plan,c,note)};
      groups.get(match.key).push(entry);
      if (c.twin && match.plainSurgery && !apart) {
        const family = JSON.stringify([section, match.rank]);
        if (!twins.has(family)) twins.set(family, []);
        twins.get(family).push(entry);
      }
    }
    // 같은 안에서 비슷하다고 표시된 일반 수술비가 판으로 모두 구별될 때만 대조한다.
    for (const family of twins.values()) {
      if (family.length < 2 || new Set(family.map(e => e.match.edition)).size !== family.length) continue;
      for (const entry of family) entry.twin = false;
    }
  }

  // 사전 밖의 기타 담보는 같은 이름·조건인 일반 분류가 하나일 때만 그쪽에 맞춘다.
  const candidates = new Map();
  for (const group of groups.values()) {
    const {miscKey} = group[0].match;
    if (miscKey && groups.get(miscKey)?.[0].match.misc)
      candidates.set(miscKey, candidates.has(miscKey) ? null : group);
  }
  for (const [key, group] of candidates) {
    if (!group) continue;
    group.push(...groups.get(key));
    groups.delete(key);
  }

  function add(entries, apart, single) {
    const {match,title} = entries[0];
    const cells = plans.map(() => null);
    const termsDiffer = different(entries.map(e => termKey(e.term)));
    for (const e of entries) {
      const term = termsDiffer ? e.term || e.end || '기간 확인 필요' : e.end;
      e.cell.note = [e.twin && '구분 확인 필요', e.cell.note, term].filter(Boolean).join(' · ');
      if (entries.length > 1) e.cell.originalName = e.name;
      cells[e.index] = e.cell;
    }
    const row = {
      section:apart ? APART : match.title, key:'coverage-' + rows.length,
      label:apart ? [title,match.full].filter(Boolean).join(' · ') : match.label, cells,
      different:entries.length < plans.length || different(entries.map(e => JSON.stringify([e.n,e.cell.note])))
    };
    if (single) row.only = plans[entries[0].index].label + '안에만 표기';
    if (!apart) {
      // 미기재 담보를 0으로 채우지 않는다. 누락 가능성이 있는 안은 합계를 보류한다.
      row.total = plans.some((p,i) => !cells[i] && p.incomplete) ? CHECK : total(entries.map(e => e.n));
    }
    if (entries.some(e => e.caution)) row.caution = '중복 주의 · 실제로 부담한 비용 안에서 나눠 받을 수 있어요.';
    rows.push({row, rank:match.rank, common:entries.length === plans.length});
  }

  for (const group of groups.values()) {
    const owners = new Set(group.map(e => e.index)), first = group[0];
    const single = owners.size === 1;
    // 같은 안의 중복, 다른 피보험자, 대조할 이름이 모호한 경우는 개별 표시하고 합산하지 않는다.
    const apart = owners.size < group.length || group.some(e => e.apart || e.twin)
      || (single && first.match.misc)
      || (single && !first.match.known && first.match.title === '기타' && sectionOwners.get(first.section).size > 1);
    if (apart) for (const entry of group) add([entry], true, single);
    else add(group, false, single);
  }
  // 분류 안에서 전부 있는 담보부터, 그다음에는 같은 종류와 종별로 나란히 둔다.
  const names = new Intl.Collator('ko', {numeric:true});
  return rows.sort((a,b) => sections.indexOf(a.row.section) - sections.indexOf(b.row.section)
    || b.common - a.common || a.rank - b.rank || names.compare(a.row.label,b.row.label)).map(x => x.row);
}

/** plan_jobs 완료 행 2~4개. null 칸은 미기재, 확인 필요는 값이나 단위를 검증할 수 없는 경우다. */
export function comparePlans(jobs) {
  if (!Array.isArray(jobs) || jobs.length < 2 || jobs.length > 4) throw new RangeError('설계안을 2~4개 선택해 주세요.');
  const ids = new Set();
  for (const job of jobs) {
    if (!job?.result || typeof job.result !== 'object' || (job.status && job.status !== 'done'))
      throw new Error('완료된 설계안을 선택해 주세요.');
    if (job.id && ids.has(job.id)) throw new Error('같은 설계안을 두 번 선택할 수 없어요.');
    if (job.id) ids.add(job.id);
  }
  const plans = jobs.map(prepare), warnings = [];
  const labels = test => plans.filter(test).map(p => p.label + '안').join('·');
  if (different(plans.map(p => p.insured).filter(Boolean)))
    warnings.push('피보험자 정보가 달라요. 같은 분의 설계안인지 확인해 주세요.');
  const variable = labels(p => p.variable), incomplete = labels(p => p.incomplete);
  if (variable) warnings.push(variable + '은 시점에 따라 보험료가 달라져요. 대표 월 보험료만 반영했어요.');
  if (incomplete) warnings.push(incomplete + '은 보장 목록에 빠진 내용이 있을 수 있어요. 원문을 확인해 주세요.');
  const rows = contractRows(plans);
  return {
    plans:plans.map(({label,insurer,product}) => ({label,insurer,product})),
    warnings, premiumTotal:rows.find(r => r.key === 'premium').total,
    rows:rows.concat(coverageRows(plans))
  };
}

// 대조와 합산이 끝난 새 표에서 금액만 정리한다. 화면과 캔버스에 이 표를 함께 넘긴다.
export function comparisonForDisplay(jobs) {
  const model = comparePlans(jobs);
  for (const row of model.rows) {
    if (row.section === TERMS && row.key !== 'premium') continue;
    if (row.total) row.total = formatWon(row.total);
    row.different ||= different(row.cells.map(cell => cell?.raw || ''));
    for (const cell of row.cells) {
      if (!cell) continue;
      if (cell.raw) cell.note = [CHECK, cell.note].filter(Boolean).join(' · ');
      cell.text = formatWon(cell.raw || cell.text);
    }
  }
  model.premiumTotal = formatWon(model.premiumTotal);
  return model;
}
