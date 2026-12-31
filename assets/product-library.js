/* Product reference panels (보험사 소식지 · 지금 중요한 내용).
   2026-11-30 3탭 개편: 줄마다 붙던 원문 버튼을 없애고 줄 끝 쪽번호(p.N)만 둔다 — 줄을 누르면 그 쪽 원문이 펼쳐진다.
   서버(GAS) API 액션·인자는 그대로다. 새 필드(headline·tags·badge·direction·date·faq·mustKnow·quote)는 있으면 쓰고 없으면 예전 모양으로 보인다.
   r2: 항목에 quote(같은 쪽 원문 발췌)가 있으면 서버 조회 없이 바로 펼치고, "이 쪽 전체 보기"를 누를 때만 서버에서 쪽 원문을 가져온다. */
(function () {
  'use strict';

  let edition;
  async function monthly(force=false) {
    if (!edition || force) {
      const request=(async()=>{
        const client=await window.paClient();
        const res=await client.storage.from('compare-docs').download('monthly.json');
        if(res.error || !res.data) throw Error('월별 자료를 불러오지 못했습니다.');
        const p=JSON.parse(await res.data.text());
        if(!p.month || p.report.month!==p.month || !p.insurers.length || !Array.isArray(p.pages)) throw Error('월별 자료를 확인해 주세요.');
        return p;
      })();
      edition=request;
      request.catch(()=>{if(edition===request)edition=null;});
    }
    return edition;
  }
  function merge(base,pack){
    const ids=new Set(base.pages.map(p=>p.id));
    const added=pack.pages.filter(p=>!ids.has(p.id));
    const tax=(base.tax||[]).map(g=>({...g,subs:g.subs.map(s=>({...s}))}));
    for(const p of added) for(const name of p.g){
      let g=tax.find(t=>t.group===name);
      if(!g){g={group:name,pages:0,subs:[]};tax.push(g);}
      g.pages++;
      for(const d of p.d){let sub=g.subs.find(s=>s.name===d);if(!sub){sub={name:d,pages:0,syn:[]};g.subs.push(sub);}sub.pages++;}
    }
    return {...base,tax,pages:[...added,...base.pages]};
  }
  window.paMonthly={monthly,merge};
  function compareFor(term){
    target('tab-compare').click();
    const q=target('cmp-q');q.value=term;q.dispatchEvent(new Event('input',{bubbles:true}));target('cmp-form').requestSubmit();q.focus();
  }
  async function jumpNews(name,month){
    target('tab-news').click();await loadNews();
    if(newsData?.month===month && newsData.insurers.some(x=>x.name===name))await openInsurer(name,month);
    else notify('해당 월의 보험사 소식지를 찾지 못했습니다.');
  }
  async function sourceImage(ref){
    const p=await monthly();
    const path=p.month===ref.month && p.details[ref.insurer]?.docs.includes(ref.doc) && p.refs[ref.doc]?.[ref.page];
    if(!path)return null;
    const blob=await window.ProductCompare.source(path);
    const img=node('img','px-source-page');img.alt=ref.doc+' '+ref.page+'쪽';img.width=1024;
    const url=URL.createObjectURL(blob);
    try{img.src=url;await img.decode();return img;}finally{URL.revokeObjectURL(url);}
  }
  var ui;
  var newsLoaded = false;
  var nowLoaded = false;
  var newsSequence = 0;
  var nowSequence = 0;
  var detailSequence = 0;
  var excerptSequence = 0;
  var newsRequest = null;
  var nowRequest = null;
  var newsFetch = null;
  var nowFetch = null;
  var detailFetch = {};
  var newsData = null;
  var selectedName = '';
  var filterKind = 'all';
  var filterQuery = '';
  var ROW_LIMIT = 6;
  var newsletterSections = [
    ['주력·신상품·개정 상품', 'products', '상품'],
    ['시책', 'incentives', '시책'],
    ['인수기준 변경', 'underwriting', '인수'],
    ['판매중지·마감·바뀐 점', 'changes', '마감·변경']
  ];
  var topicTitles = {
    revision: '변경·시행 일정',
    top_incentives: '시책',
    underwriting_relaxed: '인수 완화',
    underwriting_tightened: '인수 강화',
    deadlines: '절판·마감',
    notable_products: '신상품·개정'
  };
  /* 굵게 보여 줄 숫자: 날짜 · 금액 · % · 나이 · 기간 · 횟수 */
  var NUMBER = /(\d{4}[-.]\d{1,2}[-.]\d{1,2}|\d{1,2}\/\d{1,2}(?![\d/])|\d+억(?:\s?\d[\d,]*(?:천만|만))?\s?원?|\d[\d,]*(?:\.\d+)?\s?(?:%|％|세|천만원|천만|백만원|만원|억원|천원|원|만|개월|년납|년|월|일|배|회))/g;

  function text(value) { return value == null ? '' : String(value); }
  function list(value) { return Array.isArray(value) ? value.filter(Boolean) : []; }
  function node(tag, className, value) {
    var item = document.createElement(tag);
    if (className) item.className = className;
    if (value != null && value !== '') item.textContent = text(value);
    return item;
  }
  function target(id) { return document.getElementById(id); }
  function setText(id, value) { var item = target(id); if (item) item.textContent = text(value); }
  function notify(value) { if (ui && ui.announce) ui.announce(value); }
  /* 불러오기 오류는 화면 위 안내 한 곳에만 알린다. 빈 값이면 안내를 거둔다. */
  function problem(key, value) { if (ui && ui.problem) ui.problem(key, value); }
  function message(host, value, error) {
    host.replaceChildren(node('p', error ? 'px-notice' : 'px-empty', value));
  }
  function errorMessage(error, fallback) {
    // Server errors can contain internal paths or provider diagnostics.
    return fallback + ' 연결 상태를 확인한 뒤 잠시 후 다시 시도해 주세요.';
  }
  function button(label, handler, className) {
    var item = node('button', 'px-btn' + (className ? ' ' + className : ''), label);
    item.type = 'button';
    item.addEventListener('click', function () {
      Promise.resolve().then(handler).catch(function () {
        notify('작업을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.');
      });
    });
    return item;
  }
  function setBusy(host, busy) { host.setAttribute('aria-busy', String(busy)); }
  function processor(data) { if (data && data.processor && ui.processor) ui.processor(data.processor); }

  /* 숫자(나이·%·금액·날짜)를 굵게 넣는다. innerHTML을 쓰지 않는다. */
  function rich(host, value) {
    var source = text(value), last = 0, match;
    NUMBER.lastIndex = 0;
    while ((match = NUMBER.exec(source))) {
      if (match.index > last) host.append(document.createTextNode(source.slice(last, match.index)));
      host.append(node('strong', 'px-num', match[0]));
      last = match.index + match[0].length;
    }
    if (last < source.length) host.append(document.createTextNode(source.slice(last)));
    return host;
  }
  function insurerKind(name) { return /손해보험|화재|손보|현대해상/.test(text(name)) ? 'nonlife' : 'life'; }
  function kindLabel(name) { return insurerKind(name) === 'nonlife' ? '손보' : '생보'; }
  function badgeClass(label) {
    var value = text(label);
    if (/강화/.test(value)) return ' px-badge--bad';
    if (/완화/.test(value)) return ' px-badge--good';
    if (/절판|마감|중지|종료/.test(value)) return ' px-badge--warn';
    if (/신상품|신규|NEW/i.test(value)) return ' px-badge--new';
    if (/개정/.test(value)) return ' px-badge--rev';
    if (/시책/.test(value)) return ' px-badge--gold';
    return '';
  }
  function badge(label) { return node('span', 'px-badge' + badgeClass(label), label); }
  function chip(label) { return node('span', 'px-co', label); }

  /* 날짜 → 오늘 기준 D-day. 연도가 없는 날짜(12/15, 12월 15일)는 기준월의 연도로 본다. */
  function parseDate(value, month) {
    var source = text(value).trim(), match;
    if ((match = source.match(/^(\d{4})[-.\/](\d{1,2})[-.\/](\d{1,2})/))) return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    if ((match = source.match(/^(\d{1,2})(?:[-.\/]|월\s?)(\d{1,2})/))) {
      var base = text(month).match(/^(\d{4})-(\d{1,2})/);
      var year = base ? Number(base[1]) : new Date().getFullYear();
      if (base && Number(match[1]) < Number(base[2]) - 6) year += 1;
      return new Date(year, Number(match[1]) - 1, Number(match[2]));
    }
    return null;
  }
  function dayInfo(value, month) {
    var date = parseDate(value, month);
    if (!date || isNaN(date.getTime())) return null;
    var now = new Date();
    var diff = Math.round((date.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) / 86400000);
    return { time: date.getTime(), diff: diff, short: (date.getMonth() + 1) + '/' + date.getDate() };
  }
  /* 마감일에만 붙이는 D-day 배지. 지난 마감은 '마감됨'. */
  function dayBadge(info) {
    if (!info) return null;
    var label, tone = '';
    if (info.diff > 0) { label = 'D-' + info.diff; tone = info.diff <= 3 ? ' px-dday--urgent' : info.diff <= 7 ? ' px-dday--soon' : ''; }
    else if (info.diff === 0) { label = 'D-DAY'; tone = ' px-dday--urgent'; }
    else { label = '마감됨'; tone = ' px-dday--over'; }
    var item = node('span', 'px-dday' + tone);
    item.append(node('b', '', label), node('span', '', ' ' + info.short));
    return item;
  }
  /* 마감이 아닌 날짜(시행일·적용일 등): 'M/D 시행' 회색 글씨만, D-day 배지 없음.
     본문에 시행·적용이라는 말이 없으면 뜻을 지어내지 않고 날짜만 보여 준다. */
  function dateNote(info, body) {
    if (!info) return null;
    var word = /시행/.test(text(body)) ? ' 시행' : /적용/.test(text(body)) ? ' 적용' : '';
    return node('span', 'px-date-note', info.short + word);
  }
  function dayMark(entry) {
    if (!entry || !entry.info) return null;
    return entry.deadline ? dayBadge(entry.info) : dateNote(entry.info, entry.item.text);
  }
  var DEADLINE_WORD = /판매\s?중지|절판|마감|종료|까지/;
  /* 다가오는 날짜순 → 날짜 없음·이미 시행된 것(원래 순서) → 지난 마감. isDeadline(item) 이 참일 때만 그 날짜를 마감으로 본다. */
  function byDate(items, month, isDeadline) {
    return items.map(function (item, index) {
      var info = item.kind === 'field' ? null : dayInfo(item.date, month);
      var deadline = !!info && !!isDeadline(item);
      return { item: item, info: info, deadline: deadline, index: index, group: !info ? 1 : info.diff >= 0 ? 0 : deadline ? 2 : 1 };
    }).sort(function (a, b) {
      if (a.group !== b.group) return a.group - b.group;
      if (a.group === 0 && a.info.time !== b.info.time) return a.info.time - b.info.time;
      return a.index - b.index;
    });
  }

  /* ---------- 원문 쪽 조회(필요할 때만) ---------- */
  async function loadPage(output, ref, active, retry, close) {
    function finish(value, canRetry, items) {
      if (!active()) return;
      output.replaceChildren();
      if (items && items.length) {
        items.forEach(function (item) {
          var block = node('div', 'px-excerpt-item');
          block.append(node('p', 'px-excerpt-meta', [item.doc, item.page ? item.page + '쪽' : '', item.month ? '기준월 ' + item.month : ''].filter(Boolean).join(' · ')));
          block.append(node('p', 'px-excerpt-text', item.text));
          output.append(block);
        });
      } else output.append(node('p', 'px-excerpt-status', value));
      var tools = node('div', 'px-excerpt-tools');
      if (canRetry && retry) { var again = node('button', 'px-text-btn', '다시 조회'); again.type = 'button'; again.addEventListener('click', function () { if (active()) retry(); }); tools.append(again); }
      if (close) { var shut = node('button', 'px-text-btn', '원문 접기'); shut.type = 'button'; shut.addEventListener('click', close); tools.append(shut); }
      if (tools.childNodes.length) output.append(tools);
    }
    output.replaceChildren(node('p', 'px-excerpt-status', text(ref.page) + '쪽 원문을 불러오고 있습니다…'));
    try {
      if(edition){const img=await sourceImage(ref);if(img){if(active()){finish('',false);output.prepend(img);}return;}}
      var response = await ui.api('page', { insurer: ref.insurer, month: ref.month, page: ref.page, doc: ref.doc || '' });
      if (!active()) return;
      processor(response);
      if (!response || !response.ok) throw new Error(response && response.msg || '원문 조회를 시작하지 못했습니다.');
      if (response.processor && !response.processor.online) {
        finish('자료 조회가 지연되고 있습니다. 잠시 후 다시 시도해 주세요.', true);
        return;
      }
      if (!response.id) throw new Error('조회 번호를 받지 못했습니다. 다시 시도해 주세요.');
      var startedAt = Date.now();
      while (Date.now() - startedAt < 90000) {
        await new Promise(function (resolve) { window.setTimeout(resolve, 2500); });
        if (!active()) return;
        var status = await ui.api('status', { id: response.id });
        if (!active()) return;
        processor(status);
        if (!status || status.ok === false) throw new Error(status && status.msg || '조회 상태를 확인하지 못했습니다.');
        if (status.status === '완료') {
          var items = list(status.answer && status.answer.items);
          finish('해당 쪽 원문을 찾지 못했습니다.', !items.length, items);
          return;
        }
        if (status.status === '오류') { finish('원문 조회 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.', true); return; }
        if (status.giveUp) { finish(status.notice || '잠시 후 다시 시도해 주세요.', true); return; }
      }
      finish('원문 조회에 시간이 오래 걸리고 있습니다. 잠시 후 다시 시도해 주세요.', true);
    } catch (error) {
      finish(errorMessage(error, '원문을 불러오지 못했습니다.'), true);
    }
  }
  /* trigger(줄)를 누르면 host 아래에 근거가 펼쳐지고, 다시 누르면 접힌다.
     quote(같은 쪽 원문 발췌)가 있으면 서버 요청 없이 그것을 보여 주고, 박스 맨 아래 "이 쪽 전체 보기"를 누를 때만 서버에서 쪽 원문을 가져온다.
     quote 가 없는 예전 자료는 누르는 즉시 서버에서 가져온다. */
  function pageToggle(trigger, host, ref, alive, quote) {
    var canLoad = !!(ref.page && ref.insurer && ref.month);
    var current = 0;
    var excerpt = null;
    trigger.setAttribute('aria-expanded', 'false');
    function close() {
      current += 1;
      if (excerpt) excerpt.remove();
      excerpt = null;
      trigger.setAttribute('aria-expanded', 'false');
      trigger.removeAttribute('aria-controls');
    }
    function open() {
      current += 1;
      var sequence = current;
      var output = node('div', 'px-excerpt');
      output.tabIndex = 0;
      output.id = 'px-excerpt-' + (++excerptSequence);
      output.setAttribute('role', 'status');
      output.setAttribute('aria-live', 'polite');
      excerpt = output;
      host.append(output);
      trigger.setAttribute('aria-controls', output.id);
      trigger.setAttribute('aria-expanded', 'true');
      function load() {
        loadPage(output, ref, function () {
          return sequence === current && output.isConnected && (!alive || alive());
        }, load, function () { close(); trigger.focus({ preventScroll: true }); });
      }
      if (!quote) { load(); return; }
      var item = node('div', 'px-excerpt-item');
      item.append(node('p', 'px-excerpt-meta', ['원문 발췌', ref.doc, ref.page ? ref.page + '쪽' : ''].filter(Boolean).join(' · ')));
      item.append(node('p', 'px-excerpt-text', quote));
      output.append(item);
      if (canLoad) {
        var tools = node('div', 'px-excerpt-tools');
        var full = node('button', 'px-text-btn px-excerpt-full', '이 쪽 전체 보기');
        full.type = 'button';
        full.addEventListener('click', load);
        tools.append(full);
        output.append(tools);
      }
    }
    trigger.addEventListener('click', function () { if (excerpt) close(); else open(); });
  }

  /* 한 줄: [배지·회사] 본문(숫자 굵게) … p.N  — 쪽번호가 있으면 줄 전체가 원문 펼침 버튼이 된다.
     options: text, detail, page, doc, quote, insurer, month, head(노드 배열), tag, tone, plain, alive */
  function row(options) {
    var wrapper = node(options.tag || 'div', 'px-row' + (options.tone ? ' px-row--' + options.tone : ''));
    var quote = typeof options.quote === 'string' ? options.quote.replace(/^\n+|\s+$/g, '') : '';
    var canOpen = !!(ui && (quote || (options.page && options.insurer && options.month)));
    var main = node(canOpen ? 'button' : 'div', 'px-row-main');
    if (canOpen) main.type = 'button';
    var head = list(options.head);
    if (head.length) {
      var top = node('span', 'px-row-head');
      head.forEach(function (item) { top.append(item); });
      main.append(top);
    }
    var body = node('span', 'px-row-text');
    if (options.plain) body.textContent = text(options.text); else rich(body, options.text);
    if (options.page) {
      var page = node('span', 'px-pg', text(options.page) + '쪽');
      if (canOpen) page.append(node('span', 'px-pg-label', quote ? ' 발췌' : ' 원문'));
      body.append(' ', page);
    } else if (canOpen) body.append(node('span', 'px-pg', '발췌'));
    main.append(body);
    if (options.detail) main.append(rich(node('span', 'px-row-detail'), options.detail));
    wrapper.append(main);
    if (canOpen) pageToggle(main, wrapper, { insurer: options.insurer, month: options.month, page: options.page, doc: options.doc || '' }, options.alive, quote);
    return wrapper;
  }
  /* 줄 묶음. 한 화면에 핵심 먼저: limit개까지만 보이고 나머지는 '더 보기'. */
  function rows(items, build, limit) {
    var wrapper = node('div', 'px-rows');
    var max = limit || ROW_LIMIT;
    var hidden = [];
    items.forEach(function (item, index) {
      var line = build(item, index);
      if (!line) return;
      if (index >= max && items.length > max + 1) { line.hidden = true; hidden.push(line); }
      wrapper.append(line);
    });
    if (hidden.length) {
      var more = node('button', 'px-more', '나머지 ' + hidden.length + '건 더 보기');
      more.type = 'button';
      more.addEventListener('click', function () {
        hidden.forEach(function (line) { line.hidden = false; });
        more.remove();
        var first = hidden[0].querySelector('button');
        if (first) first.focus({ preventScroll: true });
      });
      wrapper.append(more);
    }
    return wrapper;
  }
  function block(title, count, tone) {
    var wrapper = node('section', 'px-block' + (tone ? ' px-block--' + tone : ''));
    var heading = node('h3', 'px-block-title', title);
    heading.tabIndex = -1;
    if (count != null) heading.append(' ', node('span', 'px-count', count));
    wrapper.append(heading);
    return wrapper;
  }
  function actionButtons(copyText, title) {
    return [
      button('내용 복사', function () { return ui.copy(copyText()); }),
      button('공유', function () { return ui.share(copyText(), title); })
    ];
  }
  function faqChip(item) {
    var b = node('button', 'px-chip');
    b.type = 'button';
    if (item.insurer) b.append(node('span', 'px-chip-co', item.insurer));
    b.append(node('span', 'px-chip-q', item.q));
    return b;
  }

  /* ---------- 데이터(탭·자주 묻는 질문이 같이 쓰도록 한 번만 부른다) ---------- */
  function shared(get, set, call) {
    return function (force) {
      var pending = get();
      if (force || !pending) {
        pending = call().then(function (response) {
          processor(response);
          if (!response || !response.ok) throw new Error(response && response.msg || '자료를 불러오지 못했습니다.');
          return response;
        });
        set(pending);
        pending.catch(function () { if (get() === pending) set(null); });
      }
      return pending;
    };
  }
  var fetchNews = shared(function () { return newsFetch; }, function (value) { newsFetch = value; }, function () { return ui.api('newsletter', { month: '' }); });
  var fetchNow = shared(function () { return nowFetch; }, function (value) { nowFetch = value; }, function () { return ui.api('now', { month: '' }); });
  function fetchDetail(month, insurer, force) {
    var key = text(month) + '|' + text(insurer);
    return shared(function () { return detailFetch[key]; }, function (value) { if (value) detailFetch[key] = value; else delete detailFetch[key]; },
      function () { return ui.api('newsletterInsurer', { month: month, insurer: insurer }); })(force);
  }

  /* ---------- 보험사 소식지: 목록 ---------- */
  function clearDetail() {
    detailSequence += 1;
    problem('news', '');
    var detail = target('nl-detail');
    if (detail) { detail.hidden = true; detail.replaceChildren(); setBusy(detail, false); }
    var listCard = target('nl-list-card');
    if (listCard) listCard.hidden = false;
    selectedName = '';
  }
  /* headline·tags 는 concept 안(concept.headline, concept.tags)에 들어 온다 — 서버 목록 응답이 concept 객체를 그대로 내려주기 때문.
     최상위 headline/tags 도 있으면 쓴다. 둘 다 없으면(11월 이전) 예전처럼 concept.text 한 줄. */
  function headlineOf(source) {
    var concept = source && source.concept || {};
    return text(source && source.headline || concept.headline);
  }
  function tagsOf(source) {
    var top = list(source && source.tags);
    return top.length ? top : list(source && source.concept && source.concept.tags);
  }
  function cardLine(insurer) {
    return headlineOf(insurer) || text(insurer.concept && insurer.concept.text);
  }
  function renderList() {
    var host = target('nl-list');
    if (!host || !newsData) return;
    var insurers = list(newsData.insurers);
    var life = insurers.filter(function (item) { return insurerKind(item.name) === 'life'; }).length;
    var counts = { all: insurers.length, life: life, nonlife: insurers.length - life };
    document.querySelectorAll('#nl-kind button[data-kind]').forEach(function (item) {
      var kind = item.getAttribute('data-kind');
      item.setAttribute('aria-pressed', String(kind === filterKind));
      var count = item.querySelector('.px-count');
      if (count) count.textContent = text(counts[kind]);
    });
    var query = filterQuery.replace(/\s+/g, '').toLowerCase();
    var shown = insurers.filter(function (item) {
      if (filterKind !== 'all' && insurerKind(item.name) !== filterKind) return false;
      return !query || text(item.name).replace(/\s+/g, '').toLowerCase().indexOf(query) >= 0;
    });
    if (!shown.length) {
      message(host, '조건에 맞는 보험사가 없습니다. 구분이나 검색어를 바꿔 보세요.');
      return;
    }
    var grid = node('div', 'px-ins-grid');
    shown.forEach(function (insurer) {
      var item = node('button', 'px-ins-card');
      item.type = 'button';
      item.setAttribute('aria-controls', 'nl-detail');
      var top = node('span', 'px-ins-top');
      top.append(node('strong', 'px-ins-name', insurer.name), node('span', 'px-kind', kindLabel(insurer.name)));
      item.append(top);
      var line = cardLine(insurer);
      if (line) item.append(rich(node('span', 'px-ins-line'), line));
      var tags = tagsOf(insurer);
      if (tags.length) {
        var tagRow = node('span', 'px-badges');
        tags.slice(0, 6).forEach(function (tag) { tagRow.append(badge(tag)); });
        item.append(tagRow);
      }
      var counts = insurer.counts || {};
      if (insurer.note) item.append(node('span', 'px-ins-meta', '본문 텍스트 없음 · 원문 확인 필요'));
      else if (!tags.length) item.append(node('span', 'px-ins-meta', '상품 ' + (counts.products || 0) + ' · 시책 ' + (counts.incentives || 0) +
        ' · 인수 ' + (counts.underwriting || 0) + (counts.changes ? ' · 변경 ' + counts.changes : '')));
      item.addEventListener('click', function () {
        openInsurer(insurer.name, newsData.month).catch(function () { notify('작업을 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.'); });
      });
      grid.append(item);
    });
    host.replaceChildren(grid);
  }
  function loadNews(force) {
    if (!ui) return Promise.resolve();
    if (!force && newsRequest) return newsRequest;
    if (!force && newsLoaded) return Promise.resolve();
    var host = target('nl-list');
    if (!host) return Promise.resolve();
    var sequence = ++newsSequence;
    clearDetail();
    if (force) detailFetch = {};
    setBusy(host, true);
    setText('nl-month', '기준월 확인 중');
    message(host, '보험사별 소식지 정리본을 불러오는 중입니다.');
    var retry = target('news-retry');
    if (retry) retry.disabled = true;
    newsRequest = (async function () {
      try {
        var response = await monthly(force);
        if (sequence !== newsSequence) return;
        setText('nl-month', response.month ? '기준월 ' + response.month : '저장된 자료 없음');
        newsData = { month: response.month, insurers: list(response.insurers) };
        var tools = target('nl-tools');
        if (tools) tools.hidden = !newsData.insurers.length;
        if (!newsData.insurers.length) {
          message(host, response.msg || '저장된 소식지 정리본이 아직 없습니다. 새로고침으로 다시 확인할 수 있습니다.');
          newsLoaded = true;
          return;
        }
        renderList();
        newsLoaded = true;
      } catch (error) {
        if (sequence !== newsSequence) return;
        newsLoaded = false;
        setText('nl-month', '');
        message(host, '위의 ‘다시 시도’를 누르면 이 자리에 소식지를 표시합니다.');
        problem('news', errorMessage(error, '소식지를 불러오지 못했습니다.'));
      } finally {
        if (sequence === newsSequence) {
          newsRequest = null;
          setBusy(host, false);
          /* '새로고침'은 정상일 때만 둔다. 오류일 때는 위 안내의 '다시 시도' 하나만 쓴다. */
          if (retry) retry.hidden = !newsLoaded;
          if (retry) retry.disabled = false;
        }
      }
    }());
    return newsRequest;
  }

  /* ---------- 보험사 소식지: 한 보험사 ---------- */
  async function openInsurer(insurer, month, force) {
    var host = target('nl-detail');
    if (!host) return;
    var sequence = ++detailSequence;
    selectedName = text(insurer);
    var listCard = target('nl-list-card');
    if (listCard) listCard.hidden = true;
    host.hidden = false;
    setBusy(host, true);
    problem('news', '');
    message(host, text(insurer) + ' 소식지 정리본을 불러오는 중입니다.');
    host.prepend(backButton());
    ui.scroll(host);
    try {
      const pack=await monthly(force);if(pack.month!==month||!pack.details[insurer])throw Error('목록을 새로고침해 주세요.');
      var response={month,insurer,summary:pack.details[insurer]};
      if (sequence !== detailSequence) return;
      renderInsurer(host, response, function () { return sequence === detailSequence && !host.hidden; });
    } catch (error) {
      if (sequence !== detailSequence) return;
      message(host, '위의 ‘다시 시도’를 누르면 이 자리에 ' + text(insurer) + ' 정리본을 표시합니다.');
      host.prepend(backButton());
      problem('news', errorMessage(error, text(insurer) + ' 정리본을 열지 못했습니다.'));
    } finally {
      if (sequence === detailSequence) setBusy(host, false);
    }
  }
  function backButton() {
    var back = node('button', 'px-back', '← 보험사 목록');
    back.type = 'button';
    back.addEventListener('click', function () {
      var name = selectedName;
      clearDetail();
      var again = null;
      document.querySelectorAll('#nl-list .px-ins-card').forEach(function (item) {
        var label = item.querySelector('.px-ins-name');
        if (label && label.textContent === name) again = item;
      });
      if (again) { again.scrollIntoView({ block: 'center' }); again.focus({ preventScroll: true }); }
      else ui.scroll(target('nl-list-card') || target('nl-list'));
    });
    return back;
  }
  function factText(item) {
    return text(item.text) + (item.page ? ' (p.' + item.page + ')' : '') + (item.detail ? ' / ' + item.detail : '');
  }
  function insurerText(response) {
    var summary = response.summary || {};
    var lines = ['【' + text(response.insurer) + ' ' + text(response.month) + ' 소식지 정리】'];
    if (summary.note) lines.push(text(summary.note));
    if (headlineOf(summary)) lines.push('이번 달 한 줄: ' + headlineOf(summary));
    if (summary.concept && summary.concept.text) lines.push('한 줄 컨셉: ' + factText(summary.concept));
    [...newsletterSections].sort((a,b)=>Number(b[1]==='changes')-Number(a[1]==='changes')).forEach(function (pair) {
      var items = list(summary[pair[1]]);
      if (!items.length) return;
      lines.push('', '■ ' + pair[0]);
      items.forEach(function (item) {
        var mark = [item.badge, item.direction, item.date].filter(Boolean).join('·');
        lines.push('- ' + (mark ? '[' + mark + '] ' : '') + factText(item));
      });
    });
    var faq = list(summary.faq).filter(function (item) { return item.q; });
    if (faq.length) {
      lines.push('', '■ 자주 묻는 질문');
      faq.forEach(function (item) { lines.push('Q. ' + text(item.q), 'A. ' + text(item.a) + (item.page ? ' (p.' + item.page + ')' : '')); });
    }
    var talk = list(summary.agentTalk);
    if (talk.length) { lines.push('', '■ 화법'); talk.forEach(function (item) { lines.push('- ' + factText(item)); }); }
    lines.push('', '원문 ' + (response.pages || 0) + '쪽 · 정리 ' + (response.lines || 0) + '줄');
    if (response.generatedAt) lines.push('생성 ' + response.generatedAt);
    if (list(summary.docs).length) lines.push('문서: ' + summary.docs.join(', '));
    lines.push('등록된 보험사 소식지 자료를 정리한 내용입니다. 실제 설계·고지 전에 원문과 전산을 확인하세요.');
    return lines.join('\n');
  }
  /* 보험사 카드 위쪽에 하나만 두는 '원문 보기': 1쪽부터 앞뒤로 넘겨 본다. */
  function sourceViewer(response, alive) {
    var summary = response.summary || {};
    var docs = list(summary.docs).map(text);
    var state = { doc: text(summary.concept && summary.concept.doc) || docs[0] || '', page: 1, sequence: 0 };
    var panel = node('div', 'px-viewer');
    panel.id = 'px-viewer-' + (++excerptSequence);
    panel.hidden = true;
    var toggle = node('button', 'px-btn px-primary px-viewer-toggle', '원문 보기');
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', panel.id);
    var output = node('div', 'px-excerpt');
    output.tabIndex = 0;
    output.setAttribute('role', 'status');
    output.setAttribute('aria-live', 'polite');
    var label = node('span', 'px-viewer-page');
    var previous = node('button', 'px-btn', '◀ 이전 쪽');
    var next = node('button', 'px-btn', '다음 쪽 ▶');
    previous.type = 'button';
    next.type = 'button';
    function show() {
      var sequence = ++state.sequence;
      label.textContent = state.page + '쪽';
      previous.disabled = state.page <= 1;
      loadPage(output, { insurer: response.insurer, month: response.month, page: state.page, doc: state.doc }, function () {
        return sequence === state.sequence && !panel.hidden && panel.isConnected && (!alive || alive());
      }, show, null);
    }
    previous.addEventListener('click', function () { if (state.page > 1) { state.page -= 1; show(); } });
    next.addEventListener('click', function () { state.page += 1; show(); });
    if (docs.length > 1) {
      var picker = node('div', 'px-viewer-docs');
      docs.forEach(function (doc) {
        var pick = node('button', 'px-seg-btn', doc);
        pick.type = 'button';
        pick.setAttribute('aria-pressed', String(doc === state.doc));
        pick.addEventListener('click', function () {
          state.doc = doc;
          state.page = 1;
          picker.querySelectorAll('button').forEach(function (other) { other.setAttribute('aria-pressed', String(other === pick)); });
          show();
        });
        picker.append(pick);
      });
      panel.append(picker);
    }
    var nav = node('div', 'px-viewer-nav');
    nav.append(previous, label, next);
    panel.append(nav, output);
    toggle.addEventListener('click', function () {
      var opening = panel.hidden;
      panel.hidden = !opening;
      toggle.setAttribute('aria-expanded', String(opening));
      toggle.textContent = opening ? '원문 접기' : '원문 보기';
      if (opening) show(); else state.sequence += 1;
    });
    return { toggle: toggle, panel: panel };
  }
  function directionOf(item) {
    var value = text(item.direction);
    if (value) return value;
    if (/강화/.test(text(item.text))) return '강화';
    if (/완화/.test(text(item.text))) return '완화';
    return '';
  }
  function renderInsurer(host, response, alive) {
    var summary = response.summary || {};
    var insurer = response.insurer, month = response.month;
    function fact(item, extra) {
      extra = extra || {};
      return row({ text: item.text, detail: item.detail, page: item.page, doc: item.doc, quote: item.quote, insurer: insurer, month: month, alive: alive, head: extra.head, tone: extra.tone });
    }
    var header = node('div', 'px-detail-head');
    var title = node('h3', 'px-detail-title', insurer);
    title.tabIndex = -1;
    title.append(' ', node('span', 'px-kind', kindLabel(insurer)), ' ', node('span', 'px-tag', '기준월 ' + text(month)));
    header.append(title);
    var tags = tagsOf(summary);
    if (tags.length) {
      var tagRow = node('div', 'px-badges');
      tags.forEach(function (tag) { tagRow.append(badge(tag)); });
      header.append(tagRow);
    }
    var viewer = sourceViewer(response, alive);
    var actions = node('div', 'px-actions');
    actions.append(viewer.toggle,button('관련 비교표',()=>compareFor(insurer)),button('지금 중요한 내용',()=>target('tab-now').click()));
    actionButtons(function () { return insurerText(response); }, text(insurer) + ' 소식지 정리').forEach(function (item) { actions.append(item); });
    header.append(actions, viewer.panel);
    host.replaceChildren(backButton(), header);
    if (summary.note) host.append(node('p', 'px-notice', summary.note));

    var blocks = [];
    var headline = headlineOf(summary);
    var concept = summary.concept && summary.concept.text ? summary.concept : null;
    if (headline || concept) {
      var lead = block('이번 달 한 줄');
      var big = fact({ text: headline || concept.text, page: concept ? concept.page : '', doc: concept ? concept.doc : '', quote: concept ? concept.quote : '' });
      big.classList.add('px-row--lead');
      lead.append(big);
      if (headline && concept && text(concept.text) !== headline) {
        var sub = node('p', 'px-lead-sub');
        sub.append(node('span', 'px-lead-label', '소식지 표어'), ' ', document.createTextNode(text(concept.text)));
        lead.append(sub);
      }
      host.append(lead);
    }
    [...newsletterSections].sort((a,b)=>Number(b[1]==='changes')-Number(a[1]==='changes')).forEach(function (pair) {
      var items = list(summary[pair[1]]);
      if (!items.length) return;
      var key = pair[1];
      var group = block(pair[0], items.length);
      if (key === 'changes') {
        /* 날짜를 마감으로 보는 것은 본문에 판매중지·절판·마감·종료·까지 가 있을 때만. 나머지는 'M/D 시행' 회색 글씨. */
        group.append(rows(byDate(items, month, function (item) { return DEADLINE_WORD.test(text(item.text)); }), function (entry) {
          var day = dayMark(entry);
          return fact(entry.item, { head: day ? [day] : [] });
        }));
      } else {
        group.append(rows(items, function (item) {
          if (key === 'underwriting') {
            var direction = directionOf(item);
            return fact(item, { head: direction ? [badge(direction)] : [], tone: /강화/.test(direction) ? 'bad' : /완화/.test(direction) ? 'good' : '' });
          }
          return fact(item, { head: item.badge ? [badge(item.badge)] : [] });
        }));
      }
      host.append(group);
      blocks.push([pair[2], items.length, group]);
    });
    var faq = list(summary.faq).filter(function (item) { return item.q; });
    if (faq.length) {
      var faqBlock = block('자주 묻는 질문', faq.length);
      faq.forEach(function (item) {
        var entry = node('details', 'px-qa');
        entry.append(node('summary', '', item.q));
        if (item.a) entry.append(row({ text: item.a, page: item.page, doc: item.doc, quote: item.quote, insurer: insurer, month: month, alive: alive }));
        if (ui.ask) {
          var askMore = node('button', 'px-text-btn', '이 질문을 상품 질문창에 넣기');
          askMore.type = 'button';
          askMore.addEventListener('click', function () { ui.ask(item.q, insurer); });
          entry.append(askMore);
        }
        faqBlock.append(entry);
      });
      host.append(faqBlock);
      blocks.push(['질문', faq.length, faqBlock]);
    }
    var talk = list(summary.agentTalk);
    if (talk.length) {
      var talkBlock = block('화법');
      var quote = node('div', 'px-talk');
      talk.forEach(function (item) { quote.append(fact(item)); });
      talkBlock.append(quote, button('화법 복사', function () { return ui.copy(talk.map(function (item) { return text(item.text); }).join('\n')); }, 'px-btn--small'));
      host.append(talkBlock);
      blocks.push(['화법', null, talkBlock]);
    }
    if (blocks.length > 1) {
      var jump = node('div', 'px-jump');
      jump.setAttribute('aria-label', '바로 가기');
      blocks.forEach(function (entry) {
        var go = node('button', 'px-jump-btn', entry[0]);
        go.type = 'button';
        if (entry[1] != null) go.append(' ', node('span', 'px-count', entry[1]));
        go.addEventListener('click', function () {
          ui.scroll(entry[2]);
          var heading = entry[2].querySelector('h3');
          if (heading) heading.focus({ preventScroll: true });
        });
        jump.append(go);
      });
      header.after(jump);
    }
    var metadata = ['원문 ' + (response.pages || 0) + '쪽', '정리 ' + (response.lines || 0) + '줄'];
    if (response.generatedAt) metadata.push('생성 ' + response.generatedAt);
    if (list(summary.docs).length) metadata.push('문서: ' + summary.docs.join(', '));
    host.append(node('p', 'px-foot', '발췌 또는 원문이 표시된 줄을 누르면 해당 내용을 확인할 수 있습니다. 보험사 소식지(' + text(month) + ') 기준 · ' + metadata.join(' · ')));
    title.focus({ preventScroll: true });
  }

  /* ---------- 지금 중요한 내용 ---------- */
  function who(item) {
    var parts = item.kind === 'field' ? ['현장 · 비공식', item.date, item.source, item.insurer] :
      ['공식', item.insurer, item.page ? 'p.' + item.page : '', item.date ? '날짜 ' + item.date : '', item.source];
    return parts.filter(Boolean).join(' · ');
  }
  function mustItems(report) {
    var must = list(report.mustKnow);
    return must.length ? { items: must.slice(0, 7), title: '이번 주 꼭 알 것' } : { items: list(report.top5).slice(0, 7), title: '이번 달 꼭 알 것' };
  }
  function reportText(report) {
    var must = mustItems(report);
    var lines = ['【' + text(report.month) + ' 지금 중요한 내용!】', '', '■ ' + must.title];
    must.items.forEach(function (item, index) { lines.push((index + 1) + '. ' + text(item.text) + ' [' + who(item) + ']'); });
    function appendSection(title, items) {
      if (!items.length) return;
      lines.push('', '■ ' + title);
      items.forEach(function (item) { lines.push('- ' + text(item.text) + ' [' + who(item) + ']'); });
    }
    appendSection('이달의 흐름', list(report.flow));
    list(report.sections).forEach(function (item) { appendSection(topicTitles[item.key] || text(item.title), list(item.items)); });
    appendSection('현장 소식(비공식 · 카톡 보험정보방)', list(report.field));
    lines.push('', reportMetadata(report), '현장 소식은 비공식 정보이므로 반드시 원수사 공지로 확인하세요.');
    return lines.join('\n');
  }
  function reportMetadata(report) {
    var counts = report.counts || {};
    return (report.generatedAt ? '생성 ' + report.generatedAt + ' · ' : '') + '소식지 ' + (counts.insurers || 0) +
      '개사 · 카톡방 자료 ' + (counts.kakao || 0) + '건';
  }
  /* 회사 횡단 한 줄: 회사명 칩 + 본문 + 쪽번호(누르면 원문). 현장 소식은 원문 조회가 없다. */
  function reportRow(item, report, alive, options) {
    options = options || {};
    var field = item.kind === 'field';
    var head = [];
    if (options.day) head.push(options.day);
    if (field) head.push(node('span', 'px-badge px-badge--field', '현장 · 비공식'));
    if (item.insurer) head.push(chip(item.insurer));
    if (field && item.date) head.push(node('span', 'px-row-meta', item.date));
    if (field && item.source && options.source) head.push(node('span', 'px-row-meta', item.source));
    return row({ text: item.text, page: field ? '' : item.page, doc: item.doc, quote: field ? '' : item.quote, insurer: item.insurer, month: report.month, alive: alive, head: head, tag: options.tag, tone: options.tone });
  }
  function loadNow(force) {
    if (!ui) return Promise.resolve();
    if (!force && nowRequest) return nowRequest;
    if (!force && nowLoaded) return Promise.resolve();
    var host = target('now-body');
    if (!host) return Promise.resolve();
    var sequence = ++nowSequence;
    setBusy(host, true);
    setText('now-month', '기준월 확인 중');
    problem('now', '');
    message(host, '지금 중요한 내용을 불러오는 중입니다.');
    var retry = target('now-retry');
    if (retry) retry.disabled = true;
    nowRequest = (async function () {
      try {
        var response = await monthly(force);
        if (sequence !== nowSequence) return;
        if (!response.report) {
          setText('now-month', '저장된 자료 없음');
          message(host, response.msg || '아직 생성된 지금 중요한 내용이 없습니다. 새로고침으로 다시 확인할 수 있습니다.');
          nowLoaded = true;
          return;
        }
        var report = response.report;
        setText('now-month', report.month ? '기준월 ' + report.month : '기준월 미제공');
        renderNow(host, report, function () { return sequence === nowSequence; });
        nowLoaded = true;
        loadBrief56(function () { return sequence === nowSequence; });
      } catch (error) {
        if (sequence !== nowSequence) return;
        nowLoaded = false;
        setText('now-month', '');
        message(host, '위의 ‘다시 시도’를 누르면 이 자리에 내용을 표시합니다.');
        problem('now', errorMessage(error, '지금 중요한 내용을 불러오지 못했습니다.'));
      } finally {
        if (sequence === nowSequence) {
          nowRequest = null;
          setBusy(host, false);
          if (retry) retry.hidden = !nowLoaded;
          if (retry) retry.disabled = false;
        }
      }
    }());
    return nowRequest;
  }
  /* 매일 7시·13시·17시에 새로 만드는 브리핑(승인 회원만 읽는 compare-docs/brief56.json). 못 읽어도 아래 소식지 내용은 그대로 둔다. */
  async function loadBrief56(alive) {
    if (typeof window.renderBrief56 !== 'function' || typeof window.paClient !== 'function') return;
    try {
      var client = await window.paClient();
      var got = await client.storage.from('compare-docs').download('brief56.json');
      if (got.error || !got.data) return;
      var data = JSON.parse(await got.data.text());
      if (alive() && data.month === (await monthly()).month) window.renderBrief56(data, ui);
    } catch (_) { /* 소식지 내용만 보여 준다 */ }
  }
  function isDeadlineTag(item) { return text(item && item.tag) === '마감'; }
  function briefing(host, report, alive) {
    const box=node('section','nb'), lead=node('div','nb-lead'), focus=node('div','nb-focus'), side=node('div','nb-side');
    const menu=node('div','nb-nav'), view=node('div','nb-result');
    const entries=[],seen=new Set(),official=x=>x && x.kind==='official' && text(x.text).trim();
    for(const group of list(report.sections)) for(const x of list(group.items)) {
      if(!official(x))continue;
      const key=[x.insurer,x.text,x.date].join('|'); if(seen.has(key))continue;seen.add(key);
      const end=isDeadlineTag(x)||(group.key==='deadlines'&&!/시행|적용/.test(x.tag||'')),info=dayInfo(x.date,report.month);
      entries.push({x,key:group.key,info,end});
    }
    if(!entries.length)return;
    const schedule=entries.filter(v=>v.info||v.end).sort((a,b)=>{
      const order=v=>!v.info?1:v.info.diff<0?2:0;
      return order(a)-order(b)||(a.info?.time||0)-(b.info?.time||0);
    });
    const active=schedule.filter(v=>v.end&&v.info&&v.info.diff>=0);
    const changes=entries.filter(v=>/→|에서\s*[\d,.]+\s*(만|천|억|세|개|%)/.test(v.x.text));
    changes.sort((a,b)=>Number(/12월.*1월/.test(b.x.text))-Number(/12월.*1월/.test(a.x.text)));
    const work=entries.filter(v=>['underwriting_relaxed','underwriting_tightened','notable_products'].includes(v.key)&&!(v.end&&v.info?.diff<0));
    const companies=[...new Set(entries.map(v=>v.x.insurer).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ko'));
    const heading=(e)=>topicTitles[e.key]||text(e.x.tag)||'보험사 소식';
    function event(e){const s=text(e.x.text);return e.end?(/청약.{0,5}마감|까지.{0,3}청약/.test(s)?'청약 마감':/심사.{0,5}마감/.test(s)?'심사 마감':/판매.{0,3}(종료|중지)|상품 종료/.test(s)?'판매 종료':'마감'):/시행/.test(s)?'시행':/적용/.test(s)?'적용':'관련 날짜'}
    const jump=(key,label)=>{const b=button(label,()=>show(key),'nb-tab');b.dataset.now=key;menu.append(b);return b};
    const metadata=text(report.generatedAt).slice(0,10).replaceAll('-','.');
    focus.append(node('p','nb-meta','AI 브리핑  ·  '+(metadata?metadata+' 작성':'작성일 미제공')+'  ·  소식지 '+(report.counts?.insurers||companies.length)+'개사'));
    const top=active[0]||schedule.find(v=>v.info?.diff>=0)||entries[0];
    const next=top.info&&top.info.diff>=0;
    const displayed=schedule.filter(e=>e!==top);
    focus.append(node('h3','',next?top.info.short+' '+event(top)+' · '+top.x.insurer:heading(top)+' · '+top.x.insurer));
    focus.append(reportRow(top.x,report,alive,{day:next&&top.end?dayBadge(top.info):null,source:true}));
    side.append(node('h4','','이번 자료에서 눈여겨볼 변화'));
    for(const key of ['underwriting_relaxed','underwriting_tightened','notable_products']) {
      const n=new Set(entries.filter(e=>e.key===key&&e.x.insurer).map(e=>e.x.insurer)).size;
      const row=node('div','nb-stat');row.append(node('span','',topicTitles[key]),node('b','',n+'개사'));side.append(row);
    }
    side.append(node('small','','해당 소식이 실린 회사 수입니다.'));
    lead.append(focus,side);box.append(lead,menu,view);host.append(box);
    menu.setAttribute('role','group');menu.setAttribute('aria-label','브리핑 보기');
    jump('calendar','일정');jump('change','변경 전후');jump('work','상담 기회');jump('company','보험사별');jump('trend','시장 흐름');
    const status=node('p','nb-note');status.setAttribute('role','status');
    const yesterday=[];
    function article(e,mode){
      const x=e.x,a=node('article','nb-item'),left=node('div','nb-when'),right=node('div','nb-right');
      if(mode==='calendar'){
        left.append(node('b','',e.info?e.info.short:'날짜 미정'),node('span','',event(e)+(e.info?.diff<0?' · 지난 일정':'')));
        if(e.end&&e.info&&e.info.diff>=0)left.append(dayBadge(e.info));
      }else left.append(node('b','',heading(e)),node('span','',e.info?e.info.short+' '+event(e):'공식 소식지'));
      right.append(reportRow(x,report,alive,{source:true}),button(x.insurer+' 소식지',()=>jumpNews(x.insurer,report.month)),button('관련 비교표',()=>compareFor(x.topic||x.insurer)));
      if(mode==='work'){
        const advice={underwriting_relaxed:'이전에 심사 조건으로 가입을 보류했던 고객이라면 해당 상품·나이·병력에 완화 기준이 적용되는지 확인하세요.',underwriting_tightened:'상담 중인 고객의 청약일과 보장 개시일을 구분하고, 변경된 심사 기준을 다시 확인하세요.',notable_products:'해당 보장을 문의한 고객에게 기존 상품과 다른 보장 조건, 면책기간과 보험료를 비교해 주세요.'};
        const focusRules=[
          [/법인계약|법인 계약/,'법인계약을 검토하는 대표자라면 무진단 한도와 기존 계약 합산 기준을 구분해 확인하세요.'],
          [/경증질환|간편고지|간편심사/,'간편 가입을 검토 중인 고객의 병력과 변경된 질문서를 대조하고 고지 대상과 적용 시점을 확인하세요.'],
          [/배수|진단기준/,'진단 기준 때문에 상담을 보류한 고객이라면 변경된 배수와 실제 진단 필요 여부를 확인하세요.'],
          [/수술비|수술특약/,'수술비 보완을 문의한 고객이라면 기존 수술비 가입액, 종별 한도와 반복 지급 조건을 확인하세요.'],
          [/간병|치매/,'간병비를 준비하는 고객이라면 대상 시설, 이용 일수와 합산 한도를 확인하세요.'],
          [/암치료|항암/,'암 치료비 보완을 원하는 고객이라면 대상 치료, 최초 지급 조건과 갱신 여부를 확인하세요.']
        ];
        const specific=focusRules.find(([rule])=>rule.test(x.text));if(specific)advice[e.key]=specific[1];
        const hint=node('p','nb-hint');hint.append(node('b','','상담 제안  '),advice[e.key]);right.append(hint);
        const actions=node('div','nb-actions');
        actions.append(button('상품 질문',()=>ui.ask(x.text+'\n적용 대상, 예외 조건과 실제 적용일을 최신 근거와 함께 확인해 주세요.',x.insurer),'nb-ask'));
        const term=(text(x.text).match(/법인|간병인|간병|치매|유병자|간편|항암|운전자|수술|종신|뇌혈관|심장|암보험|치아|실손|진단비|무진단|입원|어린이|배상책임/)||[x.insurer])[0];
        actions.append(button('비교자료',()=>{target('tab-compare').click();const q=target('cmp-q');q.value=term||'';q.dispatchEvent(new Event('input',{bubbles:true}));target('cmp-form').requestSubmit();q.focus()}));
        const coach=node('a','px-btn','상담코치 열기');coach.href='/members/coach/';coach.target='_blank';coach.rel='noopener noreferrer';
        actions.append(button('상담 주제 복사',()=>ui.copy(x.insurer+' · '+x.text+'\n'+advice[e.key])),coach);right.append(actions);
      }
      a.append(left,right);return a;
    }
    function paint(rows,mode){
      const group=node('div','nb-list');view.append(group);
      if(!rows.length)group.append(node('p','nb-note','해당 항목이 없습니다.'));
      const more=node('details','nb-more');more.append(node('summary','','나머지 '+(rows.length-4)+'건 보기'));
      rows.forEach((e,i)=>(i<4?group:more).append(article(e,mode)));if(rows.length>4)group.append(more);
    }
    function show(key){
      menu.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.now===key)));
      view.replaceChildren();
      if(key==='company'){
        const select=node('select','');select.setAttribute('aria-label','보험사 선택');companies.forEach(c=>select.add(new Option(c,c)));view.append(select);
        function update(){view.querySelector('.nb-list')?.remove();paint(entries.filter(e=>e.x.insurer===select.value),key)}
        select.onchange=update;update();return;
      }
      if(key==='trend'){
        view.append(node('p','nb-note','이번 자료에 같은 주제가 나온 보험사 수입니다. 시장 전체의 증감률은 아닙니다.'));
        for(const [name,pattern] of [['수술 보장',/수술/],['간병·치매',/간병|치매/],['간편 가입',/간편|유병/],['암 치료',/암치료|암주요|항암/],['운전자',/운전자/]]){
          const names=[...new Set(entries.filter(e=>pattern.test(e.x.text)&&e.x.insurer).map(e=>e.x.insurer))];
          if(names.length>1){const line=node('details','nb-trend');line.append(node('summary','',name+' · '+names.length+'개사'),node('p','',names.join(' · ')));view.append(line)}
        }
        view.append(node('h4','','같은 보장, 다른 조건'));
        const topics=[['암',/항암|암치료|암주요|암진단/],['간병',/간병|치매/],['수술',/수술/],['간편',/유병|간편/]];
        for(const [label,rx] of topics){const hits=entries.filter(e=>rx.test(e.x.text)&&e.key!=='top_incentives');if(new Set(hits.map(e=>e.x.insurer)).size<2)continue;const details=node('details','nb-trend');details.append(node('summary','',label+' · 보험사별 조건 보기'),node('p','nb-note','가입 나이·보험기간·납입기간이 다르면 금액만으로 비교할 수 없습니다.'));for(const hit of hits)details.append(article(hit,'trend'));details.append(button(label+' 비교표 찾기',()=>compareFor(label)));view.append(details)}
        if(!list(report.flow).length)return;
        paint(list(report.flow).filter(official).map(x=>({x,key:'',info:dayInfo(x.date,report.month)})),key);return;
      }
      if(key==='change'){
        const prevMonth=(Number(report.month.slice(-2))+10)%12+1;const prior=changes.filter(e=>/전월|지난달/.test(e.x.text)||e.x.text.includes(prevMonth+'월'));view.append(status);if(prior.length){view.append(node('h4','','전월 대비 · 소식지에 명시된 내용'));paint(prior,key)}view.append(node('h4','','그 밖의 변경 전후'));paint(changes.filter(e=>!prior.includes(e)),key);return;
      }
      if(key==='new'){view.append(status);paint(yesterday,key);return}
      if(key==='work')view.append(node('p','nb-note','소식지의 사실과 상담 제안을 구분했습니다. 가입 가능 여부는 심사 기준을 확인하세요.'));
      else view.append(node('p','nb-note','마감은 남은 일수로, 시행·적용은 날짜로 표시합니다. 세부 조건은 소식지 원문에서 확인하세요.'));
      paint(key==='work'?work:displayed,key);
    }
    show('calendar');status.textContent='전날 대조 기록이 없습니다. 아래는 전날 대비가 아닌 자료 내 변경입니다.';
    // Only retain one-way fingerprints of official summaries, never client or field content.
    (async()=>{
      const now=Date.now(),date=t=>new Date(t+32400000).toISOString().slice(0,10),day=date(now),prev=date(now-86400000);
      const cacheKey='pa.now.official.v1';const history=JSON.parse(localStorage.getItem(cacheKey)||'{}');
      const hashes=await Promise.all(entries.map(async e=>{
        const data=new TextEncoder().encode(JSON.stringify([e.x.insurer,e.x.text,e.x.date]));
        return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),n=>n.toString(16).padStart(2,'0')).join('');
      }));
      if(!alive()||!box.isConnected)return;
      if(Array.isArray(history[prev])&&history[prev].length){
        const known=new Set(history[prev]);entries.forEach((e,i)=>{if(!known.has(hashes[i]))yesterday.push(e)});
        status.textContent='이 기기에서 전날 본 자료와 다른 문구 '+yesterday.length+'건입니다. 실제 변경일과 다를 수 있습니다.';
        if(yesterday.length)jump('new','전날과 다른 문구 '+yesterday.length);
      }
      localStorage.setItem(cacheKey,JSON.stringify({[prev]:history[prev],[day]:hashes}));
    })().catch(()=>{});
  }
  function renderNow(host, report, alive) {
    host.replaceChildren();
    briefing(host, report, alive);
    var must = mustItems(report);
    var mustBlock = block(must.title, must.items.length || null);
    if (must.items.length) {
      var cards = node('ol', 'px-must');
      /* 날짜를 마감으로 보는 것은 tag 가 '마감' 일 때만. 나머지 날짜는 'M/D 시행' 회색 글씨(D-day 없음). */
      byDate(must.items, report.month, isDeadlineTag).forEach(function (entry) {
        var card = reportRow(entry.item, report, alive, { tag: 'li', day: dayMark(entry), source: true });
        card.classList.add('px-must-card');
        if (entry.deadline && entry.info.diff < 0) card.classList.add('px-must-card--over');
        cards.append(card);
      });
      mustBlock.append(cards);
    } else mustBlock.append(node('p', 'px-empty', '저장된 핵심 항목이 없습니다.'));
    host.append(mustBlock);

    var flow = list(report.flow);
    if (flow.length) {
      var flowBlock = block('이달의 흐름');
      flowBlock.append(rows(flow, function (item) { return reportRow(item, report, alive); }));
      host.append(flowBlock);
    }
    var faq = normalizeFaq(list(report.faq));
    if (faq.length && ui.ask) {
      var faqBlock = block('자주 묻는 질문');
      faqBlock.append(node('p', 'px-small', '질문을 누르면 상품 질문 탭으로 이동합니다. 내용을 확인한 뒤 분석하기를 누르세요.'));
      var chips = node('div', 'px-chips');
      faq.forEach(function (item) {
        var b = faqChip(item);
        b.addEventListener('click', function () { ui.ask(item.q, item.insurer); });
        chips.append(b);
      });
      faqBlock.append(chips);
      host.append(faqBlock);
    }

    var sections = list(report.sections).filter(function (item) { return list(item.items).length; });
    if (sections.length) {
      var official = block('주제별 · 회사 한눈에');
      official.append(node('p', 'px-small', '보험사 공식 소식지 기준입니다. 발췌 또는 원문이 표시된 줄을 눌러 확인하세요.'));
      var filter = node('div', 'px-jump');
      filter.setAttribute('role', 'group');
      filter.setAttribute('aria-label', '주제 고르기');
      var groups = [];
      function choose(key) {
        filter.querySelectorAll('button').forEach(function (item) { item.setAttribute('aria-pressed', String(item.getAttribute('data-key') === key)); });
        groups.forEach(function (entry) { entry[1].hidden = key !== 'all' && entry[0] !== key; });
      }
      function filterButton(key, label, count) {
        var item = node('button', 'px-jump-btn', label);
        item.type = 'button';
        item.setAttribute('data-key', key);
        item.setAttribute('aria-pressed', String(key === 'all'));
        if (count != null) item.append(' ', node('span', 'px-count', count));
        item.addEventListener('click', function () { choose(key); });
        filter.append(item);
      }
      filterButton('all', '전체');
      official.append(filter);
      sections.forEach(function (item, index) {
        var key = text(item.key) || 'topic-' + index;
        var title = topicTitles[key] || text(item.title);
        var tone = key === 'underwriting_relaxed' ? 'good' : key === 'underwriting_tightened' ? 'bad' : key === 'deadlines' ? 'warn' : '';
        var group = node('section', 'px-topic' + (tone ? ' px-topic--' + tone : ''));
        var heading = node('h4', 'px-topic-title', title);
        heading.append(' ', node('span', 'px-count', item.items.length));
        group.append(heading);
        /* 절판·마감 묶음은 날짜순 + D-day. 다른 묶음은 원래 순서 그대로, tag 가 '마감' 인 줄만 D-day, 나머지 날짜는 회색 글씨. */
        var entries = key === 'deadlines' ? byDate(list(item.items), report.month, function () { return true; }) :
          list(item.items).map(function (entry, order) {
            var info = dayInfo(entry.date, report.month);
            return { item: entry, info: info, deadline: !!info && isDeadlineTag(entry), index: order };
          });
        group.append(rows(entries, function (entry) {
          return reportRow(entry.item, report, alive, { day: dayMark(entry) });
        }));
        official.append(group);
        groups.push([key, group]);
        filterButton(key, title, item.items.length);
      });
      host.append(official);
    }

    /* 현장 소식은 공식 자료와 섞지 않는다: 접어 둔 별도 블록 */
    var field = list(report.field);
    var fieldBlock = node('details', 'px-field');
    var fieldTitle = node('summary', '', '현장 소식(비공식)');
    fieldTitle.append(' ', node('span', 'px-count', field.length));
    fieldBlock.append(fieldTitle, node('p', 'px-notice', '카톡 보험정보방 등에서 모은 비공식 정보입니다. 실제 적용 전에 반드시 원수사 공지로 확인하세요.'));
    if (field.length) fieldBlock.append(rows(field, function (item) { return reportRow(item, report, alive, { source: true }); }, 12));
    else fieldBlock.append(node('p', 'px-empty', '최근 현장 소식이 없습니다.'));
    host.append(fieldBlock);

    var actions = node('div', 'px-actions px-actions--end');
    actionButtons(function () { return reportText(report); }, text(report.month) + ' 지금 중요한 내용').forEach(function (item) { actions.append(item); });
    host.append(actions, node('p', 'px-foot', reportMetadata(report)));
  }

  /* ---------- 자주 묻는 질문(상품 질문 탭의 버튼 줄) ---------- */
  function normalizeFaq(items) {
    var seen = {}, out = [];
    items.forEach(function (item) {
      var q = text(item && (typeof item === 'string' ? item : item.q)).trim();
      if (q.length < 2 || seen[q]) return;
      seen[q] = true;
      out.push({ q: q.slice(0, 200), insurer: text(item && item.insurer).slice(0, 30) });
    });
    return out.slice(0, 8);
  }
  /* 최신 월 지금중요(now)의 faq 만 쓴다. 접속 때 추가 서버 호출은 now 1회뿐이고(지금 중요한 내용 탭과 같이 쓴다),
     now 에 faq 가 없으면 빈 배열 → 칩 줄을 숨긴다. 실패해도 화면은 그대로 둔다. */
  async function loadFaq() {
    if (!ui) return [];
    try {
      var now = await fetchNow();
      return normalizeFaq(list(now.report && now.report.faq));
    } catch (_) { return []; }
  }

  /* 위 안내의 '다시 시도': 지금 보는 자료만 다시 받는다. 이미 받는 중이면 새로 요청하지 않는다. */
  function retryTab(name) {
    if (name === 'now') return nowRequest || loadNow(true);
    var detail = target('nl-detail');
    if (detail && !detail.hidden && selectedName && newsData) {
      if (detail.getAttribute('aria-busy') === 'true') return Promise.resolve();
      return openInsurer(selectedName, newsData.month, true);
    }
    return newsRequest || loadNews(true);
  }

  function init(interfaceObject) {
    if (ui) return;
    ui = interfaceObject;
    var newsRetry = target('news-retry');
    var nowRetry = target('now-retry');
    if (newsRetry) newsRetry.addEventListener('click', function () { loadNews(true).then(function () { if (!newsLoaded && ui.focusRetry) ui.focusRetry(); }); });
    if (nowRetry) nowRetry.addEventListener('click', function () { loadNow(true).then(function () { if (!nowLoaded && ui.focusRetry) ui.focusRetry(); }); });
    document.querySelectorAll('#nl-kind button[data-kind]').forEach(function (item) {
      item.addEventListener('click', function () { filterKind = item.getAttribute('data-kind'); renderList(); });
    });
    var search = target('nl-search');
    if (search) search.addEventListener('input', function () { filterQuery = search.value; renderList(); });
  }

  window.ProductLibrary = { init: init, retry: retryTab, loadNews: loadNews, loadNow: loadNow, loadFaq: loadFaq, rich: rich, row: row, faqChip: faqChip };
}());
