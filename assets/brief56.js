/* 기존 #now-body 위쪽에 브리핑 패널을 더한다. 자료는 인증 응답의 report.brief56만 사용한다. */
(function () {
  'use strict';
  var PANEL = 'brief56';
  function target(id) { return document.getElementById(id); }
  function list(v) { return Array.isArray(v) ? v.filter(function (x) { return x && typeof x === 'object'; }) : []; }
  function str(v) { return typeof v === 'string' || typeof v === 'number' ? String(v) : ''; }
  function el(tag, cls, value) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value != null) node.textContent = str(value);
    return node;
  }
  function when(v) {
    var m = /^\d{4}-(\d\d)-(\d\d)T(\d\d):(\d\d)/.exec(str(v));
    return m ? Number(m[1]) + '월 ' + Number(m[2]) + '일 ' + m[3] + ':' + m[4] : '기록 없음';
  }
  function daysLeft(v) {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(str(v));
    if (!m) return null;
    var today = Math.floor((Date.now() + 32400000) / 86400000);
    return Date.UTC(+m[1], +m[2] - 1, +m[3]) / 86400000 - today;
  }
  function current(item) {
    var left = item.deadline ? daysLeft(item.date) : null;
    return left === null || left >= 0;
  }
  function button(label, action) {
    var node = el('button', 'px-btn', label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }
  function openCompare(term) {
    var tab = target('tab-compare'), input = target('cmp-q'), form = target('cmp-form');
    tab.click();
    input.value = term;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    form.requestSubmit();
    input.focus();
  }
  function actions(item, tools, script) {
    var box = el('div', 'b56-actions'), words = [item.title, item.text].map(str).filter(Boolean).join('\n');
    if (typeof tools.ask === 'function') box.append(button('상품 질문', function () {
      tools.ask(words + '\n적용 대상, 예외 조건과 실제 적용일을 최신 근거와 함께 확인해 주세요.', str(item.insurer));
    }));
    if (str(item.term) && target('tab-compare') && target('cmp-q') && target('cmp-form'))
      box.append(button('비교자료', function () { openCompare(str(item.term)); }));
    if (script) {
      if (typeof tools.copy === 'function') box.append(button('화법 복사', function () { tools.copy(str(item.text)); }));
      var coach = el('a', 'px-btn', '상담코치 열기');
      coach.href = '/members/coach/';
      coach.target = '_blank';
      coach.rel = 'noopener noreferrer';
      box.append(coach);
    }
    return box;
  }
  function proof(item) {
    var rows = list(item.evidence), box = el('details', 'b56-proof');
    box.append(el('summary', '', '근거 ' + rows.length + '건' + (item.stale ? ' · 일부 원본 현재 미확인' : '')));
    rows.forEach(function (row) {
      var line = el('p', 'b56-quote');
      line.append(el('b', '', [row.kind === 'field' ? '카톡방 글' : '보험사 자료', row.insurer, row.ref].map(str).filter(Boolean).join(' · ')),
        el('span', '', row.text));
      box.append(line);
    });
    return box;
  }
  function card(item, options) {
    options = options || {};
    var box = el(options.tag || 'article', 'b56-card'), head = el('div', 'b56-head');
    var labels = [item.section, item.insurer, item.status, options.label].map(str).filter(Boolean);
    if (labels.length) head.append(el('span', 'b56-label' + (item.level === '상충' ? ' b56-label--warn' : /확인 전/.test(str(item.status)) ? ' b56-label--check' : ''), labels.join(' · ')));
    var left = item.deadline ? daysLeft(item.date) : null;
    if (left !== null) head.append(el('span', 'b56-day' + (left <= 3 ? ' b56-day--near' : ''),
      Number(str(item.date).slice(5, 7)) + '/' + Number(str(item.date).slice(8, 10)) + ' · ' + (left === 0 ? '오늘 마감' : left + '일 남음')));
    box.append(head, el('p', 'b56-title', item.title));
    if (str(item.text)) box.append(el('p', 'b56-text', item.text));
    box.append(proof(item));
    if (options.tools) box.append(actions(item, options.tools, options.script));
    return box;
  }
  function section(title, note, nodes, open) {
    var box = el('details', 'b56-section'), summary = el('summary', '', title);
    summary.append(el('span', 'b56-count', nodes.length));
    box.open = !!open;
    box.append(summary);
    if (note) box.append(el('p', 'b56-note', note));
    if (!nodes.length) box.append(el('p', 'b56-note', '저장된 항목이 없습니다.'));
    nodes.forEach(function (node) { box.append(node); });
    return box;
  }
  function sourceNodes(data) {
    return list(data.failures).map(function (x) { return el('p', 'b56-note', '실패 · ' + str(x.file) + ' · ' + str(x.reason)); })
      .concat(list(data.missing).map(function (x) { return el('p', 'b56-note', '누락 · ' + str(x.name) + ' · ' + str(x.reason)); }));
  }
  function renderBrief56(report, tools) {
    var host = target('now-body'), old = target(PANEL), data = report && report.brief56;
    if (old) old.remove();
    if (!host || !data || typeof data !== 'object' || Array.isArray(data)) return false;
    tools = tools || {};
    var panel = el('section', 'b56'), sourcesNote = '';
    panel.id = PANEL;
    panel.setAttribute('aria-labelledby', 'brief56-title');
    var title = el('h3', 'b56-heading', '오늘의 브리핑');
    title.id = 'brief56-title';
    panel.append(title, el('p', 'b56-time', '마지막 확인 ' + when(data.checked_at) + ' · 분석 ' + when(data.generated_at) + (str(data.kakao_latest) ? ' · 카톡방 글은 ' + when(data.kakao_latest) + '까지' : '')));
    if (data.test) panel.append(el('p', 'b56-alert', '시험 자료입니다. 실제 모델 분석이 아닙니다.'));
    if (Number(data.image_waiting) > 0) sourcesNote = '방금 올라온 그림 공지 ' + str(data.image_waiting) + '장은 글자 판독이 끝난 뒤(보통 다음 날 아침) 반영합니다.';
    var state = el('p', data.status === 'failed' || data.status === 'partial' ? 'b56-alert' : 'b56-note', data.message);
    state.setAttribute('role', 'status');
    panel.append(state);
    if (Number(data.backlog) > 0) panel.append(el('p', 'b56-note', '분석 대기 자료가 ' + str(data.backlog) + '건 있습니다.'));

    var core = list(data.core).filter(current).slice(0, 5), order = el('ol', 'b56-core');
    core.forEach(function (item) { order.append(card(item, { tag: 'li' })); });
    panel.append(el('h4', 'b56-sub', '핵심 ' + core.length + '건'), core.length ? order : el('p', 'b56-note', '저장된 핵심 항목이 없습니다.'));

    function cards(key, options) { return list(data[key]).filter(current).map(function (item) { return card(item, options); }); }
    var checked = data.verification && typeof data.verification === 'object' ? data.verification : {}, reasons = checked.reasons || {};
    panel.append(
      section('긴급기한', '7일 안에 끝나는 보험사 소식지 일정입니다.', cards('urgent', { tools: tools })),
      section('오늘 영업기회', '공식 자료를 바탕으로 한 AI 제안입니다.', cards('opportunity', { tools: tools }), true),
      section('보험사 교차 비교', '', cards('cross', { tools: tools })),
      section('바뀐 점', '이번 달 새로 확인된 변경입니다. 지난달 소식지와도 대조했습니다.', cards('change_notes', { tools: tools })),
      section('상담화법', '사용 전에 고객 조건과 원문을 확인하세요.', cards('script', { tools: tools, script: true })),
      section('현장 소식(비공식)', '카톡 제보입니다. 적용 전에 원수사 공지로 확인하세요.', cards('field_notes', { label: 'AI 정리' }).concat(list(data.field).filter(function (x) { return str(x.insurer); }).slice(0, 10).map(function (x) {
        return card(x.status === '단일 제보' ? Object.assign({}, x, { text: '', status: '' }) : x, { label: str(x.published).slice(5).replace('-', '/') + ' 글' });
      }))),
      section('시장전망', '수집된 자료에서 본 AI 추정이며 확정된 사실이 아닙니다.', cards('outlook')),
      section('수집·근거 점검', '최근 분석에서 근거를 확인한 ' + (Number(checked.accepted) || 0) + '건을 싣고 ' + (Number(checked.rejected) || 0) + '건을 제외했습니다.' +
        ' ' + sourcesNote,
      sourceNodes(data).concat(Object.keys(reasons).map(function (key) { return el('p', 'b56-note', '제외 · ' + key + ' ' + str(reasons[key]) + '건'); })),
      false)
    );
    host.prepend(panel);
    return true;
  }
  window.renderBrief56 = renderBrief56;
}());
