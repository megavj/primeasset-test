/* 고객에게 줄 한 장에 넣을 질문 선택과 금액 읽기. 고객 행을 바꾸지 않는다. */
(function () {
  'use strict';
  const finance = {
    revenue: '매출', operating_profit: '영업이익', net_profit: '당기순이익',
    assets: '자산', liabilities: '부채', equity: '자본'
  };
  function integer(value) {
    if (typeof value !== 'number' && typeof value !== 'string') return null;
    const text = String(value).trim();
    if (!/^-?(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(text)) return null;
    const n = Number(text.replaceAll(',', ''));
    return Number.isSafeInteger(n) ? n : null;
  }
  const amount = value => {
    const n = integer(value);
    return n != null && n >= 0 ? n : null;
  };
  const won = n => n.toLocaleString('ko-KR') + '원';
  // 큰 금액을 한눈에 읽는 보조 표시. 정확한 금액 옆에만 쓴다.
  function approx(n) {
    if (!Number.isFinite(n) || Math.abs(n) < 10000) return '';
    const size = Math.abs(n), sign = n < 0 ? '-' : '', man = Math.round(size / 10000);
    const text = man < 10000 ? man.toLocaleString('ko-KR') + '만' : (Math.round(size / 10000000) / 10).toLocaleString('ko-KR') + '억';
    return '약 ' + sign + text + ' 원';
  }
  // 원 단위 숫자만 읽는다. 파일명·근거 문장·고객 메모·개인 식별 필드는 가져오지 않는다.
  const numeric = [...Object.keys(finance), 'current_assets', 'current_liabilities'];
  const money = (k, v) => ['operating_profit', 'net_profit', 'equity'].includes(k) ? integer(v) : amount(v);
  function finances(customer, docs) {
    const fields = docs.filter(d => d.status === 'done').map(d => d.extracted?.fields || {});
    const year = integer(customer.financial_year);
    const years = new Set(fields.map(f => integer(f.financial_year?.value)).filter(y => y != null));
    if (year != null) years.add(year);
    const mixed = years.size > 1;
    const selectedYear = year ?? (!mixed ? [...years][0] : null);
    const sources = fields.filter(f => !mixed || (year != null && integer(f.financial_year?.value) === year));
    const items = {}, extracted = {};
    for (const key of numeric) {
      const saved = money(key, customer[key]);
      const set = new Set(sources.map(f => money(key, f[key]?.value)).filter(n => n != null));
      const raw = set.size === 1 ? [...set][0] : null;
      const conflict = set.size > 1 || (saved != null && raw != null && saved !== raw);
      if (!conflict && raw != null) extracted[key] = raw;
      if (Object.hasOwn(finance, key) || key.startsWith('current_')) {
        items[key] = { value: saved ?? raw, document: !conflict && raw != null, conflict };
      }
    }
    const { assets, liabilities, equity } = items;
    const mismatch = [assets, liabilities, equity].every(x => x.value != null) &&
      assets.value !== liabilities.value + equity.value;
    return { year: selectedYear >= 1900 && selectedYear <= 2200 ? selectedYear : null,
      items, extracted, mixed, mismatch };
  }

  // 각 문항은 업종, 업력, 공고 조건 또는 숫자에 따라 선택된다. 입력문이나 원문을 질문에 붙이지 않는다.
  const sectors = {
    '제조업': '납품 대금이 들어오기 전에 원재료비와 급여를 어떻게 마련하시나요?',
    '건설업': '현장별로 공사 대금을 받기 전 먼저 지급할 돈은 얼마인가요?',
    '도·소매업': '재고를 사는 날부터 판매 대금이 들어오기까지 얼마나 걸리나요?',
    '음식·숙박업': '비수기에도 꼭 나가는 임차료와 인건비는 얼마인가요?',
    '정보통신(IT·SW)': '핵심 개발자가 한 달 자리를 비우면 누가 배포와 장애 대응을 맡나요?',
    '전문·과학·기술서비스': '주요 프로젝트 책임자가 자리를 비우면 누가 검수와 인계를 맡나요?',
    '운수·물류': '배차 책임자가 자리를 비워도 운송과 정산을 이어갈 수 있나요?',
    '보건·의료': '필수 자격을 가진 직원이 쉴 때 어떤 업무부터 조정해야 하나요?',
    '교육서비스': '등록이 줄어드는 달에 강사료와 임차료를 어떻게 마련하시나요?',
    '농림·어업·식품': '수확이나 출하 전에 원재료비와 보관료가 가장 많이 드는 때는 언제인가요?',
    '문화·콘텐츠·관광': '행사나 납품 일정이 미뤄지면 이미 쓴 제작비는 언제 회수할 수 있나요?',
    '환경·에너지': '설비 투자비를 지급하는 날과 첫 매출 대금이 들어오는 날은 얼마나 떨어져 있나요?',
    '기타 서비스': '주요 계약을 갱신할 때 대표님을 대신해 누가 협의할 수 있나요?'
  };
  const questions = {
    priority: '올해 회사에서 제일 먼저 풀고 싶은 일은 무엇인가요?',
    young: '창업 후 첫 거래를 늘리면서 가장 먼저 해결하고 싶은 비용 문제는 무엇인가요?',
    mature: '앞으로 대표님의 일을 넘긴다면 어떤 결정부터 함께 맡기고 싶으신가요?',
    growth: '거래가 늘어날 때 가장 먼저 보완하고 싶은 업무는 무엇인가요?',
    continuity: '대표님이 한 달 자리를 비우면 누가 결재하고 어떤 일이 멈추나요?',
    collection: '대금을 받기 전에 먼저 나가는 돈은 얼마인가요?',
    cert: '공고에서 요구하는 인증이 있나요? 기준일에도 유효한가요?',
    region: '공고의 소재지 기준에 맞는 사업장을 어떤 자료로 확인할 수 있나요?',
    staff: '공고에서 정한 기간의 상시 근로자 수를 확인할 수 있나요?',
    opening: '공고의 업력 기준일과 사업자등록증의 개업일을 함께 볼까요?',
    sales: '공고가 요구하는 연도의 매출을 어떤 결산서로 확인할 수 있나요?',
    product: '공고의 대상 업종에 해당하는 실제 주력 제품이나 서비스는 무엇인가요?',
    qualification: '공고에서 아직 확인하지 못한 신청 조건을 어떤 자료로 확인할까요?',
    apply: '신청에 필요한 서류와 회사가 부담할 비용을 언제까지 확인할 수 있나요?',
    liquid: '한 달 안에 갚을 돈과 그 전에 받을 돈의 날짜가 어떻게 되나요?',
    debt: '원리금 상환일이 큰 대금의 입금일보다 먼저 오는 달이 있나요?',
    loss: '지난 결산 이후에도 비용이 매출보다 큰 달이 있었나요?',
    profit: '결산서의 이익과 실제로 들어온 돈이 달랐던 달이 있었나요?',
    check: '같은 결산 연도와 원 단위로 자산·부채·자본을 다시 확인해 볼까요?',
    ...sectors
  };
  const question = (key, why) => ({ key, text: questions[key], why });
  const percent = n => n.toLocaleString('ko-KR', { maximumFractionDigits: 1 }) + '%';
  function financialQuestion({ items, mismatch }) {
    const read = k => items[k].value;
    const ratio = (a, b) => read(a) != null && read(b) > 0 ? read(a) / read(b) * 100 : null;
    if (mismatch || Object.values(items).some(x => x.conflict)) return question('check', '서류와 저장한 값 또는 자산과 부채·자본 합계가 달라요.');
    const current = ratio('current_assets', 'current_liabilities'), debt = ratio('liabilities', 'equity');
    const liquid = () => question('liquid', '유동비율 ' + percent(current) + ' · 단기 자산이 실제 현금이 되는 날을 확인해요.');
    if (current != null && current < 100) return liquid();
    if (read('operating_profit') < 0) return question('loss', '영업손실이 있어 최근의 입출금 흐름을 함께 봐요.');
    if (debt != null) return question('debt', '부채비율 ' + percent(debt) + ' · 비율만으로는 실제 상환 일정을 알 수 없어요.');
    if (current != null) return liquid();
    const margin = ratio('operating_profit', 'revenue');
    if (margin != null) return question('profit', '영업이익률 ' + percent(margin) + ' · 매출과 입금 시점은 다를 수 있어요.');
    return null;
  }

  const certifications = ['벤처기업', '이노비즈', '메인비즈', '기업부설연구소'];
  function noticeQuestion(matches) {
    const near = matches.find(r => r.j.bucket === 'check' && r.j.checkGroup === 'near');
    if (!near) return matches.some(r => r.j.bucket === 'ok') ? question('apply', '신청 검토 공고가 있어 준비 일정과 자부담을 먼저 확인해요.') : null;
    const type = [
      [/^필수 인증/, 'cert'], [/지역|소재지/, 'region'], [/근로자/, 'staff'], [/업력|설립일/, 'opening'],
      [/매출/, 'sales'], [/업종|제품/, 'product']
    ].find(([pattern]) => pattern.test(near.j.ask[0]))?.[1] || 'qualification';
    const cert = type === 'cert' && certifications.find(name => near.j.ask[0].replace(/\s/g, '') === '필수인증—' + name);
    return question(type, cert ? '한 가지 확인 공고에 ' + cert + ' 요건이 있어요. 원문의 기준일을 확인해요.' :
      '이 조건을 확인하면 맞춤 공고를 다시 검토할 수 있어요. 신청 전 원문을 함께 봐요.');
  }

  function validDate(v) {
    if (typeof v !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(v) || !Number.isFinite(Date.parse(v))) return false;
    return new Date(v).toISOString().slice(0, 10) === v;
  }
  function firstThree(company, facts, matches, today) {
    const { industry, opened_on: date } = company;
    const years = validDate(date) && date <= today ? +today.slice(0, 4) - +date.slice(0, 4) - (today.slice(5) < date.slice(5) ? 1 : 0) : null;
    const age = years == null ? 'priority' : years < 3 ? 'young' : years >= 10 ? 'mature' : 'growth';
    const opening = question(age, years == null ? '대표님이 중요하게 여기는 과제부터 들어요.' : '개업 후 ' + years + '년 · 지금 우선할 과제를 먼저 들어요.');
    const sector = Object.hasOwn(sectors, industry) ? question(industry, industry + '에서 업무가 끊기거나 비용이 먼저 나가는 때를 짚어요.') : null;
    const notice = noticeQuestion(matches);
    const signal = financialQuestion(facts);
    const backup = question('continuity', '대표 한 사람에게 몰린 결재와 인수인계를 확인해요.');
    // 공고와 숫자 모두 있으면 업종 질문에 개업 시점에 맞는 이유를 붙인다.
    if (sector && notice && signal) {
      const focus = { young: '첫 거래에서 겪은 어려움을 들어요.', growth: '거래가 늘 때 생길 공백을 짚어요.',
        mature: '오래 맡아 온 업무를 누가 이어갈지 물어요.', priority: '일을 멈추게 할 요인을 먼저 들어요.' }[age];
      const stage = years == null ? '' : ' · 개업 후 ' + years + '년';
      return [{ ...sector, why: industry + stage + ' · ' + focus }, notice, signal];
    }
    return [opening, notice, sector, signal, backup,
      question('collection', '매출과 입금일을 나눠 봐요.')].filter(Boolean).slice(0, 3);
  }

  const api = { finance, integer, amount, won, approx, finances, questions, firstThree, validDate };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else window.B2BConsult = api;
})();
