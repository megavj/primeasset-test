/* 공고의 접수 일정과 상담 목록. 기준일은 화면과 시험에서 같은 한국 날짜를 전달한다. */
(function () {
  'use strict';
  const pad = n => String(n).padStart(2, '0');
  function iso(year, month, day) {
    const value = year + '-' + pad(month) + '-' + pad(day);
    const ms = Date.parse(value + 'T00:00:00Z');
    return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === value ? value : null;
  }
  const md = date => Number(date.slice(5, 7)) + '월 ' + Number(date.slice(8)) + '일';
  const dates = text => [...text.matchAll(/\b(20\d{2})\s*[년./-]\s*(\d{1,2})\s*[월./-]\s*(\d{1,2})(?!\d)/g)]
    .map(m => iso(m[1], m[2], m[3]));
  const uncertain = (kind, label) => ({ kind, label, deadline: null, days: null, soon: false });

  // 월·일만 있는 연속 회차는 제목의 사업 연도와 마지막 연도가 일치할 때만 읽는다.
  // 생략 부호 뒤의 날짜를 다음 회차라고 단정하지 않는다.
  function roundWindow(note, title, end, today) {
    const years = [...new Set(title.match(/20\d{2}(?=\s*년)/g) || [])];
    const year = years.length === 1 && years[0] === String(end).slice(0, 4) ? years[0] : null;
    const ranges = /(?<![\d.])(?:(20\d\d)\s*[.\/-]\s*)?(\d{1,2})\s*[.\/-]\s*(\d{1,2})\.?\s*~\s*(?:(20\d\d)\s*[.\/-]\s*)?(\d{1,2})\s*[.\/-]\s*(\d{1,2})\b/g;
    let last = '', current = null, count = 0;
    const gap = note.search(/…|\.{3}|생략/);
    for (const m of note.matchAll(ranges)) {
      count++;
      const start = iso(m[1] || year, m[2], m[3]), finish = iso(m[4] || m[1] || year, m[5], m[6]);
      if (!start || !finish || start > finish || start <= last || (end && finish > end)) return null;
      last = finish;
      // 생략된 구간 뒤라도 오늘이 명시된 회차 안에 있으면 그 회차 자체는 확실하다.
      const inWindow = start <= today && today <= finish;
      if (inWindow || (!current && start > today && (gap < 0 || m.index < gap))) current = { start, finish };
    }
    return count >= 2 ? current : null;
  }

  function schedule(n, today) {
    if (!n) return uncertain('unknown', '원문 일정 확인');
    if (n.active === false) return uncertain('closed', '종료된 공고');
    const d = n.data || {}, k = d.cond || {};
    const clean = s => String(s || '').replace(/[∼～〜]/g, '~').replace(/\s+/g, ' ').trim();
    const period = clean(d.period), note = clean(k.deadline_note);
    const evidence = (k.evidence || []).filter(e => /^(?:deadline|period)/.test(e.field)).map(e => e.quote);
    const compact = s => clean(s).replace(/\s/g, '');
    const timing = [period, note, ...evidence].map(compact).join('|');
    const conditions = [...(k.other_required || []), k.summary, d.summary].map(compact).join('|');
    const text = timing + '|' + conditions;
    const unknown = uncertain('unknown', '원문 일정 확인');
    const end = n.deadline || k.deadline;
    // 한 차수의 기한이 지난 뒤에도 별도 상시 접수 경로가 명시된 현행 공고가 있다.
    // 단순히 목록에 '상시'라고 적힌 것만으로 만료된 공고를 되살리지 않는다.
    if (n.deadline && n.deadline < today) {
      if (!/기본정보.{0,16}(?:상시|수시)/.test(compact(note)) &&
          /(?:뒤|이후|[/:：])[^/]{0,45}(?:상시|수시)(?:모집|접수|신청)/.test(compact(note))) {
        return uncertain('unknown', '일부 기한 경과 · 상시·수시 접수 원문 확인');
      }
      return uncertain('closed', '마감');
    }
    if (/조기마감사유|서로다[름르]|불일치|상충|표기오류|미정|추후공지|재확인필요|확정전/.test(timing)) return unknown;
    if (/(사업|분야|유형|내용|방식|지역|지원)별상이/.test(compact(period))) return unknown;
    const budget = /(?:예산|사업비|자금|기금|지원금)[^|]{0,10}소진|소진시까지/;
    if (budget.test(compact(period))) return uncertain('budget', '예산 소진 시까지');
    // 신청 자격, 교육, 사업비 등이 회차별로 달라도 실제 접수는 한 번일 수 있다.
    const roundTerms = /(?:차수|회차|월|분기|반기)별(?:온라인)?(?:신청(?!자격|요건)|접수|모집|마감|일정)|(?:신청|접수|모집)(?:일정|기간)(?:은|이)?(?:차수|회차)별/;
    const multiple = roundTerms.test(text)
      || /(?:차수|회차|분기|반기)별(?!수시선정)|월별차수|매월|분기마감|1차[^|]{0,100}2차|1회[^|]{0,100}2회/.test(timing);
    const rounds = [...timing.matchAll(/(?:제)?(\d{1,2})(?:차|회)(?!년도|년|원|사)/g)].map(m => m[1]);
    if (multiple || new Set(rounds).size > 1 || (period.match(/~/g) || []).length > 1) {
      const next = n.deadline && k.deadline && n.deadline !== k.deadline ? null :
        roundWindow(note || period, d.title || '', end, today);
      const result = uncertain('rounds', '차수별 일정 확인');
      if (next) {
        const { start, finish } = next;
        result.window = next;
        result.label = (start > today ? '다음 회차 ' : '이번 회차 ') + md(start) + '~' +
          (start.slice(0, 7) === finish.slice(0, 7) ? Number(finish.slice(8)) + '일' : md(finish));
      }
      return result;
    }
    if (/별(?:신청|접수|모집|마감|개설)?(?:기간|일정|기한|마감일)?(?:상이|다름|별도)|상반기.{0,70}하반기/.test(timing)) return unknown;
    if (budget.test(text)) return uncertain('budget', '예산 소진 시까지');
    if (/선착순|선순마감/.test(timing) || /선착순(?:접수|모집|마감)/.test(conditions)) return uncertain('first', '선착순 접수');
    if (/모집(?:규모)?(?:완료|마감|충족|도달)시|충원시까지/.test(text)) return uncertain('quota', '모집 완료 시까지');
    if (/조기(?:마감|종료)|별도마감|마감시까지|기한내수시|신청순.{0,20}마감|(?:기간|일정|마감)(?:은|이)?(?:별도|추후|원문|확인필요)|도달시마감/.test(text)) return unknown;
    if (/상시(?!근로)|수시(?:접수|모집|신청)|연중수시/.test(timing) || /상시(?:접수|모집|신청)/.test(conditions)) return uncertain('rolling', '상시');
    // 수집기의 deadline은 공고기간 끝이나 마지막 회차일 수도 있다. 단독으로 사용하지 않는다.
    if (/운영기간변경|접수일정변경가능|신청기간변동|시작일\d+일전|종료일(?:부터)?\d+일이내/.test(timing)) return unknown;
    const periodDates = dates(period), noteDates = dates(note);
    const range = period || note;
    const list = period ? periodDates : noteDates;
    const isRange = list.length === 2 && /~|부터|\s[-–—]\s/.test(range);
    const onlyEnd = list.length === 1 && /마감|까지|^~/.test(range) && !/시작|부터|20\d{2}.*~/.test(range);
    if ((!isRange && !onlyEnd) || list.includes(null)) return unknown;
    const start = isRange ? list[0] : null, deadline = list.at(-1);
    if ((start && start > deadline) || [n.deadline, k.deadline].some(v => v && v !== deadline)) return unknown;
    const extra = [...noteDates, ...dates(evidence.join(' '))];
    if (extra.some(v => !v || !list.includes(v))) return unknown;
    if (start && start !== deadline && noteDates.length === 1 && noteDates[0] === start && /마감|까지/.test(note) && !note.includes('~')) return unknown;
    // 연도를 생략한 마감 안내도 신청기간의 마지막 월·일과 대조한다.
    for (const m of [note, ...evidence].join('|').matchAll(/(?:~|마감(?:일)?\s*[:：]?)\s*(?:[‘’']?(?:20)?\d{2}\s*[년.\/-]\s*)?(\d{1,2})\s*[월.\/-]\s*(\d{1,2})(?!\d)/g)) {
      if (pad(m[1]) + '-' + pad(m[2]) !== deadline.slice(5)) return unknown;
    }
    // 연도를 생략하고 '12월 24일까지'만 쓴 경우도 마지막 날이 다르면 보류한다.
    for (const m of timing.matchAll(/(?<!\d)(\d{1,2})[월./](\d{1,2})(?:일|\.)?(?:\([월화수목금토일]\))?(?:까지|마감)/g)) {
      if (pad(m[1]) + '-' + pad(m[2]) !== deadline.slice(5)) return unknown;
    }
    const days = (Date.parse(deadline) - Date.parse(today)) / 86400000;
    const kind = days < 0 ? 'closed' : start && start > today ? 'before' : start ? 'open' : 'fixed';
    const label = days < 0 ? '마감' : kind === 'before' ? md(start) + ' 접수 시작' :
      (start ? '접수 중 · ' : '') + (days ? 'D-' + days : '오늘 마감');
    return { kind, start, label, deadline, days, soon: days >= 0 && days <= 7 };
  }

  const labels = { ok: '신청 검토', near: '한 가지 확인', source: '원문 확인', no: '해당 없음' };
  const order = Object.keys(labels);
  const group = j => j.bucket === 'check' ? j.checkGroup : j.bucket;
  const agency = d => [...new Set([d.agency, d.executor].map(s => (s || '').trim()).filter(Boolean))].join(' · ');
  const byDeadline = (a, b) => (a.schedule.deadline || '9999').localeCompare(b.schedule.deadline || '9999');
  // '우리 회사와 맞는 순'(2026-12-21 법인영업 검수 제안 8). 판정 묶음 순서는 그대로 두고 같은 묶음 안에서만 줄을 세운다:
  // 뒤로 미룬 공고(다른 지역·개인 대상으로 보임)는 맨 뒤 → 우리 지역·전국 → 종목·제품 낱말이 겹치는 정도 → 우리 지역 먼저 → 마감순.
  // fit 값은 b2b.js의 fit()이 만든다. 없으면(옛 호출) 판정별 마감순과 같은 결과가 된다.
  const plain = { far: false, tier: 0, match: 0, local: 0 };
  function byFit(a, b) {
    const x = a.fit || plain, y = b.fit || plain;
    return Number(x.far) - Number(y.far) || x.tier - y.tier || y.match - x.match || x.local - y.local;
  }
  function compare(sort) {
    return (a, b) => {
      const rank = order.indexOf(group(a.j)) - order.indexOf(group(b.j));
      return (sort === 'deadline' ? byDeadline(a.n, b.n) || rank :
        rank || (sort === 'fit' ? byFit(a, b) : 0) || byDeadline(a.n, b.n))
        || (b.score || 0) - (a.score || 0);
    };
  }
  // 목록 머리말. 묶음이 바뀔 때, 그리고 '맞는 순'에서 뒤로 미룬 공고가 시작될 때 한 번씩 붙인다.
  const farLabel = '다른 지역·대상으로 보이는 공고';
  function heading(prev, row, sort, grouped = true) {
    if (sort === 'deadline') return '';
    const key = group(row.j), first = !prev || group(prev.j) !== key;
    const far = sort === 'fit' && !!row.fit?.far;
    if (far && (first || !prev.fit?.far)) return labels[key] + ' · ' + farLabel;
    return grouped && first ? labels[key] : '';
  }
  function results(rows, q, bucket, sort, limit) {
    const counts = { ok: 0, near: 0, source: 0, no: 0 };
    const list = rows.filter(r => {
      if (q && !r.n.search.includes(q)) return false;
      const key = group(r.j);
      counts[key]++;
      return bucket === 'all' ? key !== 'no' : key === bucket;
    });
    list.sort(compare(sort));
    return { counts, list, visible: limit == null ? list : list.slice(0, limit) };
  }

  const inProgress = (link, n) => ['검토', '서류 준비', '신청 완료', '결과 대기'].includes(link.stage)
    && !!n?.schedule?.soon && n.active !== false;
  // '새 공고'는 기업마당 등록일이 최근 7일 안이고, 회사 조건과 어긋나지 않는 공고다(2026-12-28 이사님 결정).
  // 원문에서 더 확인할 조건이 남은 공고도 세되, 다른 지역·대상으로 보이는 공고는 뺀다.
  const NEWS_DAYS = 7;
  function isNews(n, today) {
    const days = (Date.parse(today) - Date.parse(n?.data?.reg_date || '')) / 86400000;
    return days >= 0 && days <= NEWS_DAYS && n.active !== false && n.schedule?.kind !== 'closed';
  }
  const newsRows = (rows, today) => rows.filter(r => isNews(r.n, today) && group(r.j) !== 'no' && !r.fit?.far).sort(compare('fit'));
  function tasks(customers, links, news, notice, today) {
    const contact = [], fresh = [], due = [], people = new Map(customers.map(c => [c.id, c]));
    for (const c of customers) {
      if (c.status !== '종료' && c.next_contact_on && c.next_contact_on <= today) contact.push({ c });
      if (!c.confirmed_at) continue;
      const seen = new Set(c.seen_notice_ids || []);
      for (const { n, j } of news(c)) if (!seen.has(n.id)) fresh.push({ c, n, j });
    }
    for (const link of links) {
      const c = people.get(link.customer_id), n = notice(link.notice_id);
      if (c && inProgress(link, n)) due.push({ c, n, link });
    }
    contact.sort((a, b) => a.c.next_contact_on.localeCompare(b.c.next_contact_on));
    due.sort((a, b) => byDeadline(a.n, b.n)); // 새 공고는 고객별 '맞는 순'을 그대로 쓴다.
    return { contact, fresh, due };
  }

  // 다른 탭에서 읽은 공고도 보존한다. 행이 바뀌면 최신 배열을 다시 읽어 한 건만 합친다.
  async function acknowledge(sb, owner, customerId, noticeId) {
    const mine = q => q.eq('id', customerId).eq('owner', owner);
    const fields = 'seen_notice_ids,updated_at';
    for (let attempt = 0; attempt < 3; attempt++) {
      const current = await mine(sb.from('b2b_customers').select(fields)).single();
      if (current.error || !current.data?.updated_at) throw new Error('read failed');
      const seen = current.data.seen_notice_ids;
      if (seen.includes(noticeId)) return seen;
      const saved = await mine(sb.from('b2b_customers').update({ seen_notice_ids: [...seen, noticeId] }))
        .eq('updated_at', current.data.updated_at).select(fields);
      if (saved.error) throw saved.error;
      const ids = saved.data?.[0]?.seen_notice_ids;
      if (ids?.includes(noticeId)) return ids;
    }
    throw new Error('update conflict');
  }

  // 기존 단계나 메모를 덮어쓰지 않는다. 다른 창에서 먼저 연결했다면 그 행을 다시 읽는다.
  async function saveLink(sb, owner, customerId, noticeId) {
    const table = 'b2b_customer_notices';
    const row = { customer_id: customerId, owner, notice_id: noticeId, stage: '검토', memo: '' };
    let result = await sb.from(table).insert(row).select('*').single();
    if (result.error?.code === '23505') {
      result = await sb.from(table).select('*').eq('owner', owner)
        .eq('customer_id', customerId).eq('notice_id', noticeId).single();
    }
    if (result.error) throw result.error;
    const saved = result.data;
    if (!saved?.id || saved.owner !== owner || saved.customer_id !== customerId || saved.notice_id !== noticeId) {
      throw new Error('link mismatch');
    }
    return saved;
  }

  const containsRRN = () => false; // 2026-12-22 이사님 지시: 개인정보를 이유로 막거나 가리지 않는다
  const review = { schedule, labels, group, agency, compare, byDeadline, heading, farLabel, results, inProgress, isNews, newsRows, tasks, acknowledge, saveLink, containsRRN };
  if (typeof module === 'object' && module.exports) module.exports = review;
  else window.B2BReview = review;
})();
