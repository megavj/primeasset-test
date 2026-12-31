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
    const host=target('now-body'),data=report?.brief56;
    if(!host||!data||data.test||!data.checked_at||data.status==='failed')return false;
    const day=v=>str(v).slice(0,10), today=daysLeft(day(data.checked_at))===0;
    const panel=el('section','b56');panel.id=PANEL;
    panel.append(el('p','b56-time',`마지막 확인 ${when(data.checked_at)} · 분석 ${when(data.generated_at)}`));
    if(!today||data.status==='partial')panel.append(el('p','b56-alert',today?'일부 자료가 아직 반영되지 않았습니다.':'이전 확인 자료입니다. 오늘 소식은 아직 확인되지 않았습니다.'));
    const seen=new Set(),seenTitle=new Set();
    function take(x){
      if(!x?.title||x.stale||!current(x)||list(x.evidence).some(e=>!current(e)))return false;
      const ids=list(x.evidence).map(e=>e.id).filter(Boolean).sort().join('|');
      const key=str(x.title).replace(/\s/g,'');
      if(!key||seenTitle.has(key)||ids&&seen.has(ids))return false;
      seenTitle.add(key);if(ids)seen.add(ids);return true;
    }
    const field=x=>x.kind==='field'||list(x.evidence).some(e=>e.kind==='field')||!!x.published;
    const safe=x=>x.status==='단일 제보'?{...x,text:''}:x;
    function story(x,ai=false){
      const label=field(x)?'현장 · 공식 확인 전':list(x.evidence).length&&list(x.evidence).every(e=>e.kind==='official')?'공식 자료':'확인 전';
      const item=card({...safe(x),section:'',status:x.status?.includes('확인 전')?'':x.status},{label:ai?'AI 제안 · '+label:label});
      for(const row of list(x.evidence))tools?.source?.(item,row);
      if(ai||!x.text||x.text===x.title){if(x.text===x.title)item.querySelector('.b56-text')?.remove();}
      else {const body=item.querySelector('.b56-text');if(body&&x.text.length>96){const more=el('details','jd-read');more.append(el('summary','','내용 보기'));body.replaceWith(more);more.append(body);}}
      return item;
    }
    function block(name,items,empty){
      if(!items.length&&!empty)return;
      panel.append(el('h3','b56-heading',name));
      if(!items.length)panel.append(el('p','b56-note',empty));
      for(const n of items)panel.append(n);
    }
    const urgent=list(data.urgent).filter(x=>x.deadline&&Number.isInteger(daysLeft(x.date))&&daysLeft(x.date)>=0&&daysLeft(x.date)<=7).sort((a,b)=>daysLeft(a.date)-daysLeft(b.date)).filter(take);
    const agenda=x=>{
      const left=daysLeft(x.date),closing=/삭제|종료|중단|중지|폐지/.test(x.title)&&!/접수.{0,5}마감/.test(x.title);
      const n=story(x),badge=n.querySelector('.b56-day');
      if(badge){badge.textContent=(left===0?'오늘':`D-${left}`)+' · '+x.date.slice(5).replace('-','/')+(closing?' 종료일':' 마감');badge.classList.add(left<=3?'jd-red':'jd-amber');}
      return n;
    };
    block('오늘 마감·종료',urgent.filter(x=>!daysLeft(x.date)).map(agenda));
    const date=x=>day(x.created||x.published);
    const recent=x=>{const diff=daysLeft(date(x));return diff!==null&&diff>=-6&&diff<=0;};
    const feed=[...list(data.core),...list(data.change_notes),...list(data.field_notes),...list(data.field)].filter(x=>recent(x)&&x.kind!=='opportunity'&&x.kind!=='script'&&x.kind!=='outlook'&&x.kind!=='cross');
    const priority=x=>/마감|절판|판매중지|강화|축소|인상/.test(x.title)?0:x.top?1:2;
    feed.sort((a,b)=>date(b).localeCompare(date(a))||priority(a)-priority(b));
    const news=feed.filter(x=>daysLeft(date(x))===0&&take(x));
    const newsNodes=news.slice(0,3).map(x=>story(x));
    if(news.length>3){const fold=el('details','jd-read');fold.append(el('summary','',`오늘 소식 ${news.length-3}건 더 보기`),...news.slice(3).map(x=>story(x)));newsNodes.push(fold);}
    block('오늘 새로 확인한 소식',newsNodes,today&&data.status==='ok'?'오늘 새롭게 확인된 중요 소식이 없습니다.':'');
    block('7일 이내 마감·종료',urgent.filter(x=>daysLeft(x.date)>0).map(agenda));
    const tips=[];
    for(const x of list(data.opportunity)){
      if(tips.length===3)break;
      if(daysLeft(date(x))===0&&take(x))tips.push(story(x,true));
    }
    block('오늘의 영업 포인트',tips);
    const archive=el('details','jd-archive jd-week');archive.append(el('summary','','최근 7일 소식'));
    const groups=new Map();
    for(const x of [...feed,...list(data.opportunity)].filter(recent).sort((a,b)=>date(b).localeCompare(date(a)))){
      const d=date(x);if(!daysLeft(d)||!take(x))continue;
      if(!groups.has(d))groups.set(d,[]);groups.get(d).push(x);
    }
    for(const [d,items] of groups){
      const fold=el('details','jd-read');fold.append(el('summary','',(daysLeft(d)===-1?'어제 · ':'')+d.slice(5).replace('-','/')+' · '+items.length+'건'));
      items.forEach(x=>fold.append(story(x,x.kind==='opportunity')));archive.append(fold);
    }
    if(!groups.size)archive.append(el('p','b56-note','최근 7일 중 오늘 이전에 확인된 소식이 없습니다.'));
    panel.append(archive);host.replaceChildren(panel);return true;
  }
  window.renderBrief56 = renderBrief56;
}());
