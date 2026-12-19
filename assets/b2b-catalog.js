/* 전체 공고 전용. 검색 분류는 고객의 신청 자격 판정에 사용하지 않는다. */
(function () {
  'use strict';
  const unknown = '확인 필요';
  const labels = { region: '지역', field: '분야', type: '지원 방식', target: '지원 대상',
    agency: '소관기관', executor: '수행기관', deadline: '마감' };
  const keys = Object.keys(labels);
  const values = list => [...new Set((Array.isArray(list) ? list : [])
    .filter(x => typeof x === 'string').map(x => x.trim()).filter(Boolean))];
  function targets(cond) {
    const items = values(cond?.targets);
    if (!items.length || cond.confidence === 'low' || items.some(t => /확인|불명|불확실|미상|미정|미분류|모름|^기타$|^-$/.test(t))) return [unknown];
    return items;
  }
  function areas(d) {
    const items = values(d.regions), k = d.cond;
    if (!items.length || (k?.region_basis === 'unknown' && !k.region_assumed && !k.regions?.length)) return ['지역 확인 필요'];
    return items.includes('전국') ? ['전국'] : items;
  }

  function index(notices, regions) {
    const choices = Object.fromEntries(keys.map(k => [k, new Set()]));
    choices.region = new Set(['전국', ...regions]);
    choices.deadline = new Set(['7', '30']);
    const rows = notices.map(n => {
      const d = n.data, days = n.schedule.days;
      const tags = {
        region: areas(d),
        field: values([d.field]), type: values(d.cond?.support_types), target: targets(d.cond),
        agency: values([d.agency]), executor: values([d.executor]),
        deadline: days != null && days >= 0 ? ['7', '30'].filter(limit => days <= Number(limit)) : []
      };
      for (const k of keys) for (const value of tags[k]) choices[k].add(value);
      return { n, tags };
    });
    for (const k of keys) {
      choices[k] = [...choices[k]];
      if (k !== 'region' && k !== 'deadline') choices[k].sort((a, b) => a.localeCompare(b, 'ko'));
    }
    return { rows, choices };
  }

  const byLatest = (a, b) => String(b.data.reg_date || '').localeCompare(String(a.data.reg_date || ''))
    || String(b.id).localeCompare(String(a.id));
  function search({ rows, choices }, filters, byDeadline) {
    const q = (filters.q || '').trim().toLocaleLowerCase();
    const counts = Object.fromEntries(keys.map(k => [k, new Map(['', ...choices[k]].map(v => [v, 0]))]));
    const list = [];
    let withoutQuery = 0;
    for (const { n, tags } of rows) {
      // 한 공고가 여러 대상이나 지원 방식에 들어가도 각 선택지와 전체에 한 번만 센다.
      const options = { ...tags };
      if (tags.region[0] === '전국' && filters.national !== false) options.region = choices.region.filter(v => v !== '지역 확인 필요');
      if (tags.target[0] === unknown && filters.uncertain !== false) options.target = choices.target;
      const missed = keys.filter(k => filters[k] && !options[k].includes(filters[k]));
      if (!missed.length) withoutQuery++;
      if ((q && !n.search.includes(q)) || missed.length > 1) continue;
      if (!missed.length) list.push(n);
      // 다른 조건은 유지하고 이 항목만 바꿨을 때의 결과 수. 두 조건 이상이 다르면 어느 쪽에도 더하지 않는다.
      for (const k of missed.length ? missed : keys) {
        const tally = counts[k];
        tally.set('', tally.get('') + 1);
        for (const v of options[k]) tally.set(v, tally.get(v) + 1);
      }
    }
    list.sort(filters.sort === 'latest' ? byLatest : (a, b) => byDeadline(a, b) || byLatest(a, b));
    return { list, counts, withoutQuery };
  }

  const catalog = { labels, unknown, targets, areas, index, search };
  if (typeof module === 'object' && module.exports) module.exports = catalog;
  else window.B2BCatalog = catalog;
})();
