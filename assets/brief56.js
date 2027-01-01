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
    box.append(el('summary','',rows.length>1?'관련 자료 '+rows.length+'건':rows.some(r=>r.kind==='field'||/카톡방/.test(r.ref))?'공유 내용 보기':'공식자료 보기'));
    rows.forEach(function (row) {
      var line = el('p', 'b56-quote');
      line.append(el('b', '', [row.material ? '영업 참고자료' : row.kind === 'field' ? '현장 제보' : /카톡방/.test(row.ref)?'공유 공지':'보험사 자료', row.insurer, row.ref].map(str).filter(Boolean).join(' · ')),
        el('span', '', row.text));
      if(list(row.also).length)line.append(el('p','b56-note','함께 확인한 자료 · '+list(row.also).join(' / ')));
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
  function renderBrief56(report,tools={}){
    const host=tools.preview?null:target('now-body'),data=report?.brief56;
    if((!host&&!tools.preview)||!data||data.test||!data.checked_at||data.status==='failed')return false;
    const panel=el('section','b56 sales');panel.id=PANEL;
    const day=v=>str(v).slice(0,10), packed=s=>str(s).replace(/\s/g,''), age=x=>daysLeft(day(x.created||x.published));
    const today=x=>age(x)===0, week=x=>age(x)!==null&&age(x)<=0&&age(x)>=-6;
    const field=x=>x.kind==='field'||list(x.evidence).some(e=>e.kind==='field')||(!list(x.evidence).length&&!!x.published);
    const notice=x=>list(x.evidence).some(e=>/카톡방/.test(e.ref));
    const info=[when(data.checked_at)+' 업데이트','카톡 수집분 '+when(data.kakao_latest)+'까지'];
    if(data.image_waiting)info.push('이미지 '+data.image_waiting+'건 대기');
    if(data.file_waiting)info.push('첨부 '+data.file_waiting+'건 대기');
    panel.append(el('p','b56-time',info.join(' · ')));
    if(daysLeft(day(data.checked_at))!==0||data.intake_incomplete||data.status==='partial'||data.backlog)panel.append(el('p','b56-alert','일부 소식은 아직 반영되지 않았습니다.'));
    function role(x){
      const t=packed(x.eventTitle||x.title).split('—')[0];
      if(x.role==='확인 필요'||/취소|철회|잠정|보류|미정/.test(t))return '일정 확인 필요';
      if(/(?:청약|접수|수금)마감/.test(t))return '접수 마감';
      if(/삭제|폐지|판매중지|적용중단/.test(t))return '적용 중단';
      if(/판매종료|상품종료|절판|판매중단/.test(t))return '판매 종료';
      if(/이후.*필수|개정|오픈|시행|축소예정|출시|open/i.test(t))return '시행';
      if(/~|～/.test(t)&&x.date){
        const [,m,d]=x.date.split('-').map(Number);
        if(new RegExp('[~～](?:\\d{2,4}[./년-])?0?'+m+'[./월-]0?'+d+'(?!\\d)').test(t))return '기간 종료';
      }
      if(/마감|\d일(?:\([^)]*\))?까지|\d{1,2}[/.]\d{1,2}까지/.test(t))return '기한';
      if(/적용|부터/.test(t))return '시행';
      if(/지급률|연단리|부리|상향|인하|인상/.test(t))return '조건 변경';
      return '일정 확인 필요';
    }
    const caution=x=>['판매 종료','적용 중단','기간 종료','기한'].includes(role(x));
    function compact(x){
      const t=str(x.title).split(' — ')[0];
      if(/상품종료 2종/.test(t))return '건강보험 2종 판매 종료';
      if(t.includes('고향기부')&&t.includes('첫만남할인')&&t.includes('5% 할인제도'))return '고향기부·첫만남 5% 할인제도 삭제';
      return (x.date?t.replace(/^(?:20\d\d년\s*)?\d{1,2}월\s*\d{1,2}일자?\s+|^\d{1,2}[./]\d{1,2}(?:\(.\))?\s+/,''):t).trim()||t;
    }
    function coach(x){
      const t=x.eventTitle||x.title;
      if(/계속보험료.*미납/.test(t))return ['계속보험료 미납 고객','수납 수단과 납부 가능일을 지점에 확인하세요.'];
      if(/분리고지/.test(t))return ['병력 때문에 가입을 미룬 고객','보험사별 고지 질문과 인수 조건을 대조하세요.'];
      if(/여성암/.test(t))return ['여성암 보장을 검토 중인 고객','우대 대상과 기존 보장 한도를 비교하세요.'];
      if(/순환계/.test(t))return ['순환계 보장을 검토 중인 고객','축소 대상과 제외되는 특약을 구분하세요.'];
      if(/간병/.test(t))return ['간병 보장을 검토 중인 고객','사용일수와 보장 한도를 대조하세요.'];
      return ['해당 상품을 검토 중인 고객','적용 대상과 예외 조건을 원자료에서 확인하세요.'];
    }
    const period=x=>{const n=daysLeft(x.date);return n===null?'':(n===0?'오늘':'D-'+n)+' · '+x.date.slice(5).replace('-','/')+' '+role(x);};
    const score=x=>{
      const s=packed(x.title),n=daysLeft(x.date);
      const value=/축소|강화|절판|판매중단|판매종료|보험료인상/.test(s)?60:/한시|완화|상향|확대|특별우대|인하/.test(s)?43:/개정|출시|신설|오픈/i.test(s)?27:8;
      return value+(n===null?0:n===0&&caution(x)?-25:n===0&&role(x)==='접수 마감'?100:n<=3?32:n<=7?26:n<=14?23:n<=30?18:12)+(x.top?6:0);
    };
    function section(id,title){const box=el('section','sales-group');box.id='sales-'+id;box.append(el('h3','b56-heading',title));panel.append(box);return box;}
    function fold(parent,title,cls='sales-fold'){const d=el('details',cls);d.append(el('summary','',title));parent.append(d);return d;}
    const key=x=>[x.insurer,packed(x.title),x.date||''].join('|');
    // Stable, opaque in-page anchors; no headings or names in URLs.
    function anchor(x){
      const s=key(x);let a=2166136261,b=5381;
      for(let i=0;i<s.length;i++){a=Math.imul(a^s.charCodeAt(i),16777619);b=Math.imul(b,33)^s.charCodeAt(i);}
      return 's'+(a>>>0).toString(36)+'-'+(b>>>0).toString(36);
    }
    const seen=new Set(),refs=new Set(),using=x=>list(x.evidence).map(e=>e.id).filter(Boolean).sort().join('|');
    function valid(x){return x.title&&!x.stale&&current(x)&&!list(x.evidence).some(e=>!current(e))&&(!x.date||daysLeft(x.date)>=0);}
    function take(x){if(!valid(x)||seen.has(key(x))||using(x)&&refs.has(using(x)))return false;seen.add(key(x));if(using(x))refs.add(using(x));return true;}
    const lines=[],known=new Set(),versions=new Map();
    function add(x){
      if(!valid(x)||field(x)||known.has(key(x)))return;
      const ref=x.evidence?.[0]?.ref||'',doc=ref.replace(/\s*·\s*\d+쪽$/,'');
      const stem=packed(x.title).replace(/(?:20\d\d년)?\d{1,2}월\d{1,2}일/g,'');
      const id=x.insurer+'|'+stem;
      if(stem.length>10&&versions.has(id)){
        const other=versions.get(id);
        if(other.date!==x.date&&other.date&&x.date){other.role='확인 필요';x.role='확인 필요';}
        else if(other.date||!x.date)return;
      }
      if(x.date&&doc&&lines.some(y=>y.date===x.date&&y.insurer===x.insurer&&y.evidence[0]?.ref===ref&&packed(x.title).startsWith(packed(y.title))))return;
      known.add(key(x));versions.set(id,x);lines.push(x);
    }
    const currentMonth=tools.monthly?.month===new Date(Date.now()+32400000).toISOString().slice(0,7);
    for(const group of list(tools.monthly?.sections))for(const v of list(group.items)){
      if(v.kind!=='official'||!v.text||!v.insurer||!v.page||!v.doc||group.key==='top_incentives')continue;
      if(v.date&&daysLeft(v.date)===null)continue;
      if(!v.date&&(!currentMonth||group.key==='deadlines'||!/완화|축소|강화|인상|가입한도 확대|인하|상향/.test(v.text)||/종료|중단|절판|시상|까지|\d+월\s*\d+일/.test(v.text)))continue;
      add({title:v.text,insurer:v.insurer,date:v.date,deadline:v.tag==='마감',text:v.detail,evidence:[{kind:'official',text:v.text,insurer:v.insurer,ref:v.doc+' · '+v.page+'쪽'}]});
    }
    for(const x of [...list(data.plans),...list(data.urgent)]){
      const match=lines.find(y=>y.date===x.date&&y.insurer===x.insurer&&y.evidence[0]?.ref===x.evidence?.[0]?.ref&&packed(x.title).startsWith(packed(y.title)));
      if(match){if(x.created&&!x.event)match.created=x.created;if(x.history?.length)Object.assign(match,{history:x.history,updated:x.updated});if(x.role==='확인 필요')match.role=x.role;continue;}
      add({...x,created:x.event?'':x.created});
    }
    const sorted=lines.sort((a,b)=>score(b)-score(a)||str(a.date||'9999').localeCompare(b.date||'9999'));
    function source(box,x){for(const e of list(x.evidence))tools.source?.(box,e);}
    function story(x,ai=false){
      const n=daysLeft(x.date),unverified=field(x),warn=x.level==='상충'||(n!==null&&role(x)==='일정 확인 필요');
      const label=[ai?'AI 제안':'',warn?'확인 필요':list(x.evidence).some(e=>e.material)?'참고자료 · 공식 확인 전':unverified?'현장 · 공식 확인 전':notice(x)?'공유 공지 · 원문 확인 필요':'공식 자료',ai?'':x.updated&&today({created:x.updated})?'변경':today(x)?'신규 반영':''].filter(Boolean).join(' · ');
      const labelTitle=unverified?str(x.title).replace(/\s+확인[.!]?$/,''):compact(x);
      const node=card({...x,title:labelTitle,section:'',status:'',deadline:false,text:''},{label});
      node.dataset.story=anchor(x);
      const head=node.querySelector('.b56-head');
      if(n!==null)head.append(el('span','b56-day '+(n<=3?'jd-red':n<=7?'jd-amber':'jd-info'),period(x)));
      const details=node.querySelector('details');
      if(labelTitle!==x.title&&!unverified)details.append(el('p','b56-note',x.title));
      if(/상품종료 2종/.test(x.title))details.before(el('p','b56-text',x.title.split(' 상품종료')[0]));
      if(n!==null&&caution(x))details.before(el('p','sales-caution','마지막 접수 가능일은 별도 확인'));
      const dates=[...new Set(list(x.evidence).flatMap(e=>str(e.ref).match(/20\d\d-\d\d-\d\d/g)||[]))].sort();
      if(unverified||notice(x)){
        const stamp=dates.at(-1)||day(x.published);
        const md=list(x.evidence).map(e=>str(e.ref).match(/카톡방 (\d\d\/\d\d) 공유/)?.[1]).find(Boolean);
        if(stamp||md)head.after(el('p','sales-shared',(stamp?stamp.slice(5).replace('-','/'):md)+' 현장 공유'));
      }
      if(ai){const [who,what]=coach(x);details.before(el('p','sales-target','대상 · '+who),el('p','sales-action','확인 · '+what));}

      if(x.text&&x.text!==x.title&&x.status!=='단일 제보'){
        const desc=el('p','b56-text',x.text);
        if(!ai&&x.text.length<78)details.before(desc);else details.querySelector('summary').after(desc);
      }
      for(const v of list(x.history))details.append(el('p','b56-note','이전 일정 '+v.date+' · '+v.ref));
      source(node,x);
      const sum=details.querySelector('summary');
      if(ai)sum.textContent='상담 내용과 출처 보기';
      else if(list(x.evidence).some(e=>e.material))sum.textContent='영업자료 보기';
      else if(!unverified&&!notice(x)&&list(x.evidence).length===1)sum.textContent='출처 확인';
      const updated=x.updated&&daysLeft(x.updated)===0;
      if(!ai&&(updated||today(x)))node.dataset.daily=updated?'changed':'new';
      return node;
    }
    function publish(id,title,items,max,ai=false){
      if(!items.length)return;
      const block=section(id,title);let parent=block;
      items.forEach((x,i)=>{if(i===max)parent=fold(block,'나머지 '+(items.length-max)+'건 보기');parent.append(story(x,ai));});
    }
    const picks=[],issuers=new Set();
    for(const x of sorted){if(picks.length===5)break;if((x.date&&role(x)==='일정 확인 필요')||issuers.has(x.insurer)&&!(daysLeft(x.date)===0&&(caution(x)||role(x)==='접수 마감')))continue;if(take(x)){picks.push(x);issuers.add(x.insurer);}}
    publish('focus','지금 주목할 영업 정보',picks,5);
    const extra=sorted.filter(x=>!x.date&&!picks.includes(x));
    if(extra.length&&picks.length){const more=fold(panel.querySelector('#sales-focus'),'다른 영업 정보 '+extra.length+'건');for(const x of extra)more.append(story(x));}
    const feed=[...list(data.core),...list(data.change_notes),...list(data.field_notes),...list(data.field)].filter(x=>week(x)&&!['opportunity','cross','outlook','script'].includes(x.kind));
    feed.sort((a,b)=>age(b)-age(a)||score(b)-score(a));
    const changes=[...sorted.filter(x=>x.updated&&daysLeft(x.updated)===0),...feed.filter(x=>today(x)&&!field(x))].filter(take);
    publish('fresh','새로 들어온 공식 소식',changes,3);
    const schedule=lines.filter(x=>x.date&&daysLeft(x.date)!==null).sort((a,b)=>a.date.localeCompare(b.date));
    if(schedule.length){
      const box=section('schedule','주요 영업 일정');let group='',parent=box;
      const month=new Date(Date.now()+32400000).toISOString().slice(0,7);
      for(const x of schedule){
        const n=daysLeft(x.date),k=n===0?'오늘':n<=7?'7일 이내':x.date.startsWith(month)?'이번 달':Number(x.date.slice(5,7))+'월 · '+x.date.slice(0,4);
        if(k!==group){group=k;parent=box;box.append(el('h4','sales-month',k));}
        const line=el('details','sales-agenda'),summary=el('summary',''),date=el('time','sales-date '+(n<=3?'jd-red':n<=7?'jd-amber':'jd-info'),period(x));date.dateTime=x.date;
        line.dataset.story=anchor(x);summary.append(date,el('b','',x.insurer),el('span','sales-topic',compact(x)));line.append(summary);line.addEventListener('toggle',()=>{if(line.open&&line.children.length===1)line.append(story(x));});parent.append(line);
      }
    }
    const fieldItems=feed.filter(x=>field(x)&&take(x));
    const tipsNow=fieldItems.filter(today);
    if(tipsNow.length)publish('incoming',tipsNow.some(x=>list(x.evidence).some(e=>e.material))?'새로 들어온 영업자료·현장 소식':'새로 들어온 현장 소식',tipsNow,3);
    const recentField=fieldItems.filter(x=>!today(x));
    if(recentField.length){const f=section('field','이전 현장 소식');
      for(const d of [...new Set(recentField.map(x=>day(x.created||x.published)))]){
        const entries=recentField.filter(x=>day(x.created||x.published)===d),part=fold(f,d+' · '+entries.length+'건');
        for(const x of entries)part.append(story(x));
      }
    }
    if(tipsNow.length)panel.insertBefore(targetInPanel('incoming'),targetInPanel('schedule')||targetInPanel('field'));
    function targetInPanel(id){return panel.querySelector('#sales-'+id);}
    const tips=list(data.opportunity).filter(x=>valid(x)&&(week(x)||list(x.evidence).some(e=>e.date&&daysLeft(e.date)>=0)));
    const shift=Math.floor((Date.now()+32400000)/86400000);
    const ideas=[...tips.filter(today),...tips.slice(shift%Math.max(1,tips.length)),...tips.slice(0,shift%Math.max(1,tips.length))];
    const chosen=[];
    const leads=picks.filter(x=>daysLeft(x.date)>3&&/축소|한도|특별우대|완화|인상|강화/.test(x.title));
    if(leads.length){const x=leads[shift%leads.length];chosen.push({...x,eventTitle:x.title,title:compact(x),text:x.title});}
    for(const x of ideas){if(chosen.length===3)break;if(take(x))chosen.push(x);}
    if(!chosen.length&&tips.length)chosen.push(tips[0]);
    publish('ideas','오늘의 영업 포인트',chosen,3,true);
    const ideasBox=targetInPanel('ideas');
    if(ideasBox)panel.insertBefore(ideasBox,targetInPanel('schedule')||targetInPanel('field'));
    const nav=el('nav','sales-jumps');nav.setAttribute('aria-label','영업 정보 바로가기');
    const jump=(title,items)=>{
      const first=items[0];
      const b=button(title+' '+items.length+'건',()=>{
        if(!first)return;
        for(let a=first.parentElement;a&&a!==panel;a=a.parentElement)if(a.tagName==='DETAILS')a.open=true;
        first.tabIndex=-1;first.focus({preventScroll:true});first.scrollIntoView({block:'start',behavior:'instant'});
      });b.disabled=!first;b.setAttribute('aria-label',title+' '+items.length+'건'+(first?' 바로가기':''));nav.append(b);
    };
    const daily=k=>[...panel.querySelectorAll('article[data-daily="'+k+'"]')];
    jump('신규',daily('new'));jump('변경',daily('changed'));jump('영업 포인트',panel.querySelectorAll('#sales-ideas article'));jump('일정',panel.querySelectorAll('.sales-agenda'));
    panel.querySelector('.b56-time').after(nav);
    const old=[...feed,...tips].filter(x=>week(x)&&!today(x)&&take(x));
    if(old.length){const archive=fold(panel,'최근 소식 다시 보기','jd-archive jd-week');for(const d of [...new Set(old.map(x=>day(x.created||x.published)))].sort().reverse()){
      const matches=old.filter(x=>day(x.created||x.published)===d),part=fold(archive,d+' · '+matches.length+'건');for(const x of matches)part.append(story(x,x.kind==='opportunity'));}}
    if(!panel.querySelector('h3'))panel.append(el('p','b56-note','현재 확인된 주요 소식이 없습니다.'));
    if(tools.preview){
      const highlights=[],ids=new Set(),cos=new Set();
      const addStory=(x,priority)=>{
        if(!x||highlights.length>=3||!valid(x)||!x.insurer||field(x)||notice(x)||x.level==='상충'||x.role==='확인 필요')return;
        const id=anchor(x),n=daysLeft(x.date),r=role(x);
        if(ids.has(id)||(cos.has(x.insurer)&&!priority)||!panel.querySelector('[data-story="'+id+'"]'))return;
        if(n!==null&&(r==='일정 확인 필요'||(n===0&&caution(x))))return;
        ids.add(id);cos.add(x.insurer);
        highlights.push({id,company:x.insurer,title:compact(x),date:x.date||'',urgent:priority,
          tag:n!==null?(n===0?'오늘':'D-'+n)+' '+r:(x.updated&&daysLeft(x.updated)===0?'변경':'주목')});
      };
      schedule.filter(x=>daysLeft(x.date)<=7&&(caution(x)||role(x)==='접수 마감')).forEach(x=>addStory(x,true));
      [...changes,...picks.filter(x=>today(x)||daysLeft(x.updated)===0)].forEach(x=>addStory(x,false));
      picks.filter(x=>daysLeft(x.date)>0).forEach(x=>addStory(x,false));
      picks.forEach(x=>addStory(x,false));
      return {highlights,checked:data.checked_at,incomplete:!!panel.querySelector('.b56-alert'),
        counts:{new:daily('new').length,changed:daily('changed').length,ideas:chosen.length,schedule:schedule.length},
        all:[...new Set([...panel.querySelectorAll('[data-story]')].map(n=>n.dataset.story))]};
    }
    host.replaceChildren(panel);
    const dest=new URLSearchParams(location.search).get('brief');
    if(dest&&location.hash==='#now'&&!window.__salesLanded){
      window.__salesLanded=true;
      const sections={new:'[data-daily="new"]',changed:'[data-daily="changed"]',ideas:'#sales-ideas',schedule:'#sales-schedule'};
      const selector=Object.prototype.hasOwnProperty.call(sections,dest)?sections[dest]:/^s[a-z0-9]+-[a-z0-9]+$/.test(dest)?'[data-story="'+dest+'"]':null;
      const hit=selector&&panel.querySelector(selector);
      if(hit){
        for(let p=hit;p&&p!==panel;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
        hit.classList.add('sales-arrival');hit.tabIndex=-1;
        requestAnimationFrame(()=>{if(hit.isConnected&&hit.getClientRects().length){hit.focus({preventScroll:true});hit.scrollIntoView({block:'start',behavior:'instant'});}});
        hit.addEventListener('blur',()=>hit.classList.remove('sales-arrival'),{once:true});
      }else if(selector)panel.prepend(el('p','b56-note','내용이 갱신되어 최신 영업정보를 보여드립니다.'));
    }
    return true;
  }
  window.renderBrief56 = renderBrief56;
}());
