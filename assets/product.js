/* 상품 분석기: 기존 질문 대기열 POST 인터페이스를 사용합니다. */
(function () {
  'use strict';
  const APP_URL = 'https://script.google.com/macros/s/AKfycbxjEXyJ7QvZvnncESLVU86_Qantb8Z_uAef9aK9Alsz17YjbK3iyJuVio0HQlwQaW4L/exec?v2=1';
  const HISTORY_BASE = 'pa-product-questions-v1';
  let HISTORY_KEY = HISTORY_BASE; // 2026-12-04 검수: 계정마다 따로 저장(같은 탭에서 계정을 바꿔도 이전 사람 질문이 안 보이게)
  const byId = id => document.getElementById(id);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = String(text); return n; };
  const arr = v => Array.isArray(v) ? v : [];
  const str = v => v == null ? '' : String(v);
  const sourceList = answer => arr(answer.sources).filter(source => source && typeof source === 'object' && !Array.isArray(source));
  const scroll = (node,block='start') => { node.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block}); };
  let active = null, toastTimer, metaRequest = null, retrying = false, currentTab = 'product', metaSignature = '', history = [], answers = new Map();
  /* 2026-11-21 로그인 필수: 홈페이지 로그인 토큰을 매 요청에 붙이고, 서버(GAS)가 승인 회원인지 확인한다. */
  let SB = null, gated = false;
  const AUTH_CODES = new Set(['login_required','invalid_token','expired','not_active','profile_unavailable','auth_unavailable']);
  const LOGIN_LINK = ' <a href="/members/#login">로그인하기</a>';
  function gate(html) {
    gated = true;
    stopTimers(active); active = null;
    byId('px-gate').hidden = false; byId('px-gate-msg').innerHTML = html; byId('main').hidden = true;
    if (window.ProductCompare) window.ProductCompare.reset(); // 받아 둔 비교자료·그림을 버리고 크게 보기를 닫는다
    byId('px-gate-msg').querySelectorAll('a[href="/members/#login"], a[href="/members/#signup"]').forEach(a => a.addEventListener('click', window.PA_SIGNUP.rememberReturn));
  }
  async function accessToken() {
    if (!SB) SB = await window.paClient();
    const r = await SB.auth.getSession(), s = r && r.data && r.data.session;
    return s ? s.access_token : '';
  }

  async function api(action, params) {
    if (gated) throw new Error('로그인이 필요합니다.');
    const token = await accessToken();
    if (!token) { gate('설계사 로그인 후 쓸 수 있어요.' + LOGIN_LINK); throw new Error('login_required'); }
    const data = await apiRaw(action, Object.assign({}, params || {}, { token }));
    if (data && data.ok === false && AUTH_CODES.has(data.code)) {
      gate(String(data.msg || '로그인이 필요합니다.').replace(/[<>&]/g, '') + (data.code === 'not_active' ? ' <a href="/members/#home">인트라넷으로</a>' : LOGIN_LINK));
      throw new Error(data.code);
    }
    return data;
  }
  // 2026-12-04 검수: 로그인 정보·질문을 주소(URL)에 싣지 않고 본문(POST)으로 보낸다.
  async function apiRaw(action, params) {
    const body = { api: 'pq', action };
    Object.entries(params || {}).forEach(([k, v]) => { body[k] = str(v); });
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), ['submit','status','page'].includes(action) ? 120000 : 30000);
    try {
      const res = await fetch(APP_URL.split('?')[0], { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), signal: ctl.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
      const t = await res.text();
      try { return JSON.parse(t) || {}; } catch (_) { throw new Error('분석기에 연결하지 못했습니다.'); }
    } catch (e) {
      if (e && e.name === 'AbortError') throw new Error('연결 시간이 초과되었습니다.');
      throw (e && e.message === '분석기에 연결하지 못했습니다.') ? e : new Error('분석기에 연결하지 못했습니다.');
    } finally { clearTimeout(timer); }
  }
  function announce(text) {
    const node = byId('toast');
    clearTimeout(toastTimer); node.textContent = text; node.hidden = false;
    /* 휴대폰 폭에서는 본문·입력란을 가리지 않게 2초 뒤 사라진다. 누르면 바로 닫힌다. */
    if (!node.dataset.tap) { node.dataset.tap = '1'; node.addEventListener('click', () => { clearTimeout(toastTimer); node.hidden = true; }); }
    toastTimer = setTimeout(() => { node.hidden = true; }, window.matchMedia('(max-width: 480px)').matches ? 2000 : 5000);
    /* 표를 읽으려고 화면을 움직이면 알림이 바로 비켜난다(표 머리글 가림 방지). */
    setTimeout(() => window.addEventListener('scroll', () => { clearTimeout(toastTimer); node.hidden = true; }, { passive:true, once:true }), 900);
  }
  async function copy(text) {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error();
      await navigator.clipboard.writeText(text); announce('복사했습니다.');
    } catch (_) {
      byId('copy-content').value = text;
      const dialog = byId('copy-dialog');
      if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      byId('copy-content').focus(); byId('copy-content').select();
    }
  }
  async function share(text, title) {
    if (navigator.share) {
      try { await navigator.share({title:title || '상품 통합 분석기', text}); return; }
      catch (error) { if (error.name === 'AbortError') return; }
    }
    await copy(text);
  }
  /* 연결 오류 안내와 '다시 시도'는 화면에 하나만 둔다. link = 분석기 연결, 나머지는 탭 이름. */
  const problems = new Map();
  function syncNotice() {
    const notice = byId('connection-notice'), label = byId('connection-notice-text'), button = byId('connection-retry');
    const text = retrying ? '자료를 다시 불러오는 중입니다.' : problems.get(currentTab) || problems.get('link') || '';
    if (!text && document.activeElement === button) byId('tab-' + currentTab).focus({preventScroll:true});
    notice.hidden = !text;
    if (label.textContent !== text) label.textContent = text;
    button.setAttribute('aria-disabled', String(retrying)); // 누른 뒤에도 초점을 잃지 않게 disabled 대신 쓴다
    document.querySelector('.px-connection').hidden = !!text; // 같은 오류를 머리줄에서 한 번 더 알리지 않는다
  }
  function problem(key, text) {
    if (text) problems.set(key, text); else problems.delete(key);
    syncNotice();
    return true;
  }
  function focusRetry() {
    const now = document.activeElement;
    if (!byId('connection-notice').hidden && (!now || now === document.body || now.hidden || now.disabled)) byId('connection-retry').focus();
  }
  function reloadTab(name) {
    if (name === 'product') return loadFaqChips();
    if (name === 'compare') return window.ProductCompare ? window.ProductCompare.retry() : undefined;
    return window.ProductLibrary.retry(name);
  }
  // 연결 상태와 지금 보는 탭의 자료만 다시 조회한다. 질문은 다시 보내지 않는다.
  async function retryCurrent() {
    if (retrying || gated) return;
    const name = currentTab, failed = problems.has(name);
    retrying = true; syncNotice();
    try {
      const meta = loadMeta();
      if (failed) await Promise.all([meta, reloadTab(name)]);
      else if (await meta && name === currentTab) await reloadTab(name); // 연결이 안 되면 이미 보이는 자료는 그대로 둔다
    } finally {
      retrying = false; syncNotice();
      if (!gated && byId('connection-notice').hidden) announce('자료를 다시 불러왔습니다.');
    }
  }
  function processor(p) {
    if (!p) return;
    const online = p.online === true;
    document.querySelector('.px-connection').dataset.state = online ? 'online' : 'offline';
    byId('processor-state').textContent = online ? '자료 조회 연결됨' : '자료 조회 연결 지연';
    problem('link', online ? '' : '자료 조회가 지연되고 있습니다. 잠시 후 다시 시도해 주세요.');
  }
  const fallbackExamples = [
    '메리츠화재와 KB손보 암보험의 가입조건과 주의점을 비교해줘',
    '유병자(간편심사) 암보험의 가입조건을 확인해줘',
    '현대해상 운전자보험 이번 달 변경점을 정리해줘',
    '삼성화재 이번 달 소식지의 주력상품과 시책을 정리해줘'
  ];
  function fillExamples(examples) {
    byId('examples').replaceChildren();
    (examples.length ? examples : fallbackExamples).forEach(raw => {
      const q = raw.replace(/^(삼성화재|신한라이프) (?:1[0-2]|[1-9])월 (?=시책 핵심만|소식지 주력상품)/, '$1 이번 달 ');
      const b = el('button','px-example',q); b.type = 'button';
      b.addEventListener('click', () => {
        byId('question').value = str(q).slice(0,600);
        // Examples are self-contained: do not silently inherit a previous filter.
        byId('insurer').value = ''; byId('category').value = '';
        updateComposer(); focusQuestion();
      });
      byId('examples').append(b);
    });
  }
  function fillOptions(id, values) {
    const select = byId(id), previous = select.value;
    const first = select.firstElementChild;
    select.replaceChildren(first);
    values.forEach(value => { const option = el('option','',value); option.value = value; select.append(option); });
    if (values.includes(previous)) select.value = previous;
  }
  // 자동 확인과 '다시 시도'가 겹치면 진행 중인 요청 하나를 같이 기다린다. 연결되면 true.
  function loadMeta() {
    if (!metaRequest) metaRequest = readMeta().finally(() => { metaRequest = null; });
    return metaRequest;
  }
  async function readMeta() {
    try {
      const m = await api('meta');
      if (!m.ok) throw new Error();
      processor(m.processor);
      const lists = [m.insurers,m.categories,m.examples].map(values => arr(values).filter(value => typeof value === 'string' && value.trim()));
      const signature = JSON.stringify(lists);
      // A heartbeat must not remove the example button a keyboard user is on.
      if (signature !== metaSignature) {
        metaSignature = signature;
        fillOptions('insurer',lists[0]); fillOptions('category',lists[1]);
        fillExamples(lists[2]); updateComposer();
      }
      return true;
    } catch (_) {
      document.querySelector('.px-connection').dataset.state = 'unknown';
      byId('processor-state').textContent = '연결 확인 불가';
      problem('link', '분석기에 연결하지 못했습니다. 연결 상태를 확인한 뒤 다시 시도해 주세요.');
      return false;
    }
  }
  function composedQuestion() {
    let q = byId('question').value.trim();
    const insurer = byId('insurer').value, product = byId('category').value;
    if (insurer && !q.includes(insurer) && !q.includes(insurer.replace(/(손해보험|생명)$/,''))) q = insurer + ' ' + q;
    if (product && !q.includes(product.replace(/\(.*\)/,''))) q += ' (' + product + ')';
    return {q, insurer, product, raw:byId('question').value.trim()};
  }
  function updateComposer() {
    const q = composedQuestion();
    byId('question-count').textContent = q.q.length + ' / 600';
    const summary = byId('filter-summary');
    summary.textContent = [q.insurer,q.product].filter(Boolean).join(' · ');
    summary.parentElement.hidden = !summary.textContent;
    byId('question-error').hidden = true; byId('question').removeAttribute('aria-invalid');
  }
  function focusQuestion() {
    byId('question').focus({preventScroll:true});
    scroll(byId('question-form'));
  }
  function showProgress() {
    byId('progress-title').focus({preventScroll:true});
    scroll(byId('progress'),'nearest');
  }
  function setStep(n) {
    [1,2,3].forEach(i => {
      const node = byId('step-' + i); node.dataset.done = i < n ? 'true' : 'false';
      if (i === n) node.setAttribute('aria-current','step'); else node.removeAttribute('aria-current');
    });
  }
  function timeText(start) {
    const s = Math.max(0,Math.floor((Date.now()-start)/1000));
    return s >= 60 ? Math.floor(s/60) + '분 ' + (s%60) + '초' : s + '초';
  }
  function stopTimers(job) {
    if (!job) return;
    clearInterval(job.pollTimer); clearInterval(job.clockTimer);
  }
  function setBusy(value) {
    byId('ask-button').disabled = value;
    byId('ask-button').textContent = value ? '답변 기다리는 중' : '분석하기';
  }
  function beginWaiting(job) {
    job.paused = false;
    job.failures = 0;
    job.checkUntil = Date.now() + 5 * 60 * 1000;
    byId('progress').hidden = false; byId('stop-waiting').hidden = false; byId('stop-waiting').disabled = false;
    byId('resume-waiting').hidden = true; setBusy(true);
    job.clockTimer = setInterval(() => { if (active === job) byId('progress-time').textContent = timeText(job.started); },1000);
    job.pollTimer = setInterval(() => {
      if (active !== job || job.paused || job.ended) return;
      if (Date.now() >= job.checkUntil) pauseWaiting('자동 확인 시간이 지났습니다. ‘답변 다시 확인’을 눌러 이어서 확인해 주세요.');
      else poll(job);
    },2500);
    poll(job);
  }
  function pauseWaiting(message) {
    if (!active || !active.id) return;
    const job = active; job.paused = true; stopTimers(job); setBusy(false);
    byId('progress-title').textContent = '답변 확인을 멈췄습니다';
    byId('progress-message').textContent = message || '질문은 접수되어 있습니다. 같은 질문을 다시 보내지 않고 답변을 다시 확인할 수 있습니다.';
    byId('stop-waiting').hidden = true; byId('resume-waiting').hidden = false;
    remember(job, '확인 멈춤');
  }
  function remember(job, status) {
    if (!job.id || job.forget) return;
    const entry = {id:job.id,q:job.q,raw:job.raw,insurer:job.insurer,product:job.product,status,date:job.started};
    history = [entry,...history.filter(item => item.id !== job.id)].slice(0,8);
    for (const id of answers.keys()) if (!history.some(item => item.id === id)) answers.delete(id);
    saveHistory(); renderHistory();
  }
  function saveHistory() {
    try { sessionStorage.setItem(HISTORY_KEY,JSON.stringify(history)); }
    catch (_) { byId('storage-notice').hidden = false; }
  }
  function loadHistory() {
    try {
      history = arr(JSON.parse(sessionStorage.getItem(HISTORY_KEY)||'[]')).filter(x => x && typeof x.id==='string' && typeof x.q==='string' && x.q.length<=600 && Number.isFinite(x.date)).slice(0,8);
    } catch (_) { history=[]; byId('storage-notice').hidden=false; }
    renderHistory();
  }
  function renderHistory() {
    const host = byId('recent-questions'); host.replaceChildren();
    byId('clear-history').disabled = history.length === 0;
    byId('history-jump').hidden = history.length === 0;
    if (!history.length) { host.append(el('p','px-empty','이 탭에 최근 질문을 8개까지 저장합니다.')); return; }
    history.forEach(item => {
      const b = el('button','px-recent'); b.type='button'; b.append(el('span','',item.q));
      b.append(el('small','',new Date(item.date).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'})+' · '+item.status));
      b.addEventListener('click',() => {
        if (active && !active.paused && !active.ended) { announce('진행 중인 답변을 확인하거나 기다림을 멈춘 뒤 기록을 열어 주세요.'); return; }
        byId('question').value=item.raw || item.q;
        byId('insurer').value=item.insurer||''; byId('category').value=item.product||''; updateComposer();
        const saved = answers.get(item.id);
        if (saved) { stopTimers(active); active=null; byId('progress').hidden=true; renderAnswer(saved.job,saved.response,false); return; }
        stopTimers(active);
        active={...item,started:item.date,paused:true,inFlight:false};
        byId('answer').hidden=true; byId('progress').hidden=false;
        byId('progress-title').textContent='최근 질문의 답변 확인';
        byId('progress-time').textContent='기존 접수 건';
        byId('progress-message').textContent=item.q;
        setStep(1); byId('stop-waiting').hidden=true; byId('resume-waiting').hidden=false;
        showProgress();
      });
      host.append(b);
    });
  }
  async function ask(event) {
    if (event) event.preventDefault();
    if (active && !active.paused && !active.ended) return;
    const data = composedQuestion();
    let error='';
    if (data.raw.length<2) error='질문을 두 글자 이상 입력해 주세요.';
    if (data.q.length>600) error='선택한 조건을 포함해 600자 이내로 질문을 줄여 주세요.';
    if (error) { byId('question-error').textContent=error; byId('question-error').hidden=false; byId('question').setAttribute('aria-invalid','true'); byId('question').focus(); return; }
    stopTimers(active);
    const job={...data,started:Date.now(),id:null,paused:false,ended:false,inFlight:false}; active=job;
    setBusy(true); byId('answer').hidden=true; byId('progress').hidden=false;
    byId('progress-title').textContent='질문을 전송하고 있습니다'; byId('progress-message').textContent='접수가 확인되면 진행 상태를 표시합니다.';
    byId('progress-time').textContent='0초'; setStep(1);
    byId('stop-waiting').hidden=false; byId('stop-waiting').disabled=true; byId('resume-waiting').hidden=true;
    job.clockTimer=setInterval(() => {if(active===job) byId('progress-time').textContent=timeText(job.started);},1000);
    showProgress();
    try {
      const r=await api('submit',{q:job.q,insurer:job.insurer,product:job.product,screen:window.innerWidth<700?'mobile':'desktop'});
      if(active!==job) return;
      if(!r.ok || !r.id) { job.rejected=true; throw new Error(); }
      job.id=str(r.id); processor(r.processor); remember(job,'접수 완료');
      byId('progress-title').textContent='접수 완료 · 처리 차례를 기다립니다';
      byId('progress-message').textContent=(r.ahead?'앞에 '+r.ahead+'건 대기 중. ':'')+(r.notice||'자료 조회가 시작되면 상태가 바뀝니다.');
      stopTimers(job); beginWaiting(job);
    } catch (_) {
      if(active!==job) return;
      stopTimers(job); job.ended=true; setBusy(false); byId('stop-waiting').hidden=true;
      byId('progress-title').textContent=job.rejected?'질문을 접수하지 못했습니다':'접수 여부를 확인하지 못했습니다';
      byId('progress-message').textContent=job.rejected?'질문 내용을 확인한 뒤 다시 보내 주세요.':'연결이 끊겼습니다. 질문이 이미 접수되었을 수 있으므로 잠시 기다린 뒤 다시 시도해 주세요. 자동으로 재전송하지 않습니다.';
    }
  }
  async function poll(job) {
    if(active!==job||job.paused||job.ended||job.inFlight||!job.id) return;
    job.inFlight=true;
    try {
      const r=await api('status',{id:job.id});
      if(active!==job||job.paused||job.ended) return;
      job.failures = 0;
      if(r.processor) processor(r.processor);
      if(!r.ok) { pauseWaiting('접수된 질문의 상태를 확인하지 못했습니다. 답변 다시 확인을 눌러 재확인해 주세요.'); return; }
      if(r.status==='완료') {
        stopTimers(job); job.ended=true; setBusy(false); byId('progress').hidden=true;
        if(!job.forget) answers.set(job.id,{job,response:r}); remember(job,'답변 도착'); renderAnswer(job,r,true); return;
      }
      if(r.status==='오류') {
        stopTimers(job); job.ended=true; setBusy(false); remember(job,'처리 오류');
        byId('progress-title').textContent='답변을 완료하지 못했습니다';
        byId('progress-message').textContent='자료 처리 중 오류가 발생했습니다. 질문을 수정한 뒤 다시 보내 주세요.';
        byId('stop-waiting').hidden=true; byId('resume-waiting').hidden=true; return;
      }
      if(r.status==='대기') { setStep(1); byId('progress-title').textContent='접수 완료 · 처리 차례 대기'; byId('progress-message').textContent=(r.ahead?'앞에 '+r.ahead+'건 대기 중. ':'')+(r.notice||'접수 순서대로 자료를 찾고 있습니다.'); rememberStatus(job,'대기 중'); }
      else if(r.status==='처리중') { setStep(2); byId('progress-title').textContent='자료를 조회하고 있습니다'; byId('progress-message').textContent=r.notice||'접수된 질문에 맞는 내부 자료를 찾고 있습니다.'; rememberStatus(job,'자료 조회 중'); }
      else if(r.status==='근거완료'||r.status==='답변중') { setStep(3); byId('progress-title').textContent='근거를 바탕으로 답변 작성 중'; byId('progress-message').textContent=r.notice||'조회한 자료를 상담에 활용할 수 있도록 정리하고 있습니다.'; rememberStatus(job,'답변 작성 중'); }
      else { byId('progress-title').textContent='답변 상태를 확인하고 있습니다'; byId('progress-message').textContent='처리 상태가 확인되면 이곳에 표시합니다.'; }
      if(r.giveUp) pauseWaiting(r.notice||'처리가 지연되어 자동 확인을 멈췄습니다. 잠시 후 답변을 다시 확인해 주세요.');
    } catch (_) {
      if(active===job&&!job.paused&&!job.ended) {
        if (++job.failures >= 3) pauseWaiting('연결이 계속 끊겨 자동 확인을 멈췄습니다. 연결이 돌아오면 ‘답변 다시 확인’을 눌러 주세요.');
        else byId('progress-message').textContent='연결이 불안정합니다. 같은 접수 건의 답변을 다시 확인하고 있습니다.';
      }
    } finally { job.inFlight=false; }
  }
  function rememberStatus(job,status) { const item=history.find(x=>x.id===job.id); if(!item||item.status!==status) remember(job,status); }
  function sourceText(s) { return [s.insurer,s.doc,s.page?'p.'+s.page:'',s.month?'기준월 '+s.month:'',s.date,s.docType].filter(Boolean).join(' · '); }
  /* 답은 항상 같은 순서: 결론 → 핵심 표 → 요약 → 조건 → 이달 변경·시책 → 강점 → 주의사항 → 화법 → 확인 필요 → 근거 */
  function answerText(job,r) {
    const a=r.answer||{}, lines=['【질문】 '+job.q,'【결론】 '+(a.headline||'답변')+(a.basisMonth?' (기준월 '+a.basisMonth+')':'')];
    function section(label,items) { if(arr(items).length) lines.push('\n■ '+label,...items.map(x=>'- '+str(x))); }
    if(a.comparison&&arr(a.comparison.columns).length&&arr(a.comparison.rows).length) { lines.push('\n■ 핵심 표',a.comparison.columns.join(' | ')); a.comparison.rows.forEach(row=>lines.push(arr(row).join(' | '))); }
    section('요약',a.summary); section('가입조건·인수기준',a.conditions); section('이달 변경·시책',a.thisMonth); section('강점',a.pros); section('주의사항',a.cons);
    if(a.talk) lines.push('\n■ 화법\n'+a.talk);
    section('자료 없음·확인 필요',a.gaps);
    if(a.followup) lines.push('\n■ 추가 확인\n'+a.followup);
    if(sourceList(a).length) lines.push('\n■ 근거',...sourceList(a).map(s=>'['+str(s.n)+'] '+sourceText(s)));
    else lines.push('\n■ 근거\n제공된 출처가 없습니다. 근거를 추가 확인해 주세요.');
    if(a.noData) lines.push('\n관련 자료가 부족합니다.');
    lines.push('\n상품 통합 분석기 · 등록된 자료를 바탕으로 작성한 답변입니다. 실제 설계·고지 전 원문과 전산을 확인하세요.');
    return lines.join('\n');
  }
  function openSource(n) {
    const box = byId('answer-sources');
    const node = n ? byId('source-'+n) : box?.querySelector('summary');
    if (!box || !node) return;
    box.open = true;
    const target = node.querySelector('button') || node;
    target.focus({preventScroll:true});
    scroll(n ? node : box, n ? 'center' : 'start');
  }
  // 응답의 실제 근거 번호에만 이동 버튼을 붙인다. 원문은 근거 행을 누를 때만 조회한다.
  function citeText(host,text,sources) {
    const rich=window.ProductLibrary.rich, parts=str(text).split(/(\[\d{1,2}\])/g);
    parts.forEach(part=>{
      const match=part.match(/^\[(\d{1,2})\]$/);
      if(!match) {rich(host,part);return;}
      if(!sources.some(s=>str(s.n)===match[1])) {host.append(document.createTextNode(part));return;}
      const b=el('button','px-cite','['+match[1]+']'); b.type='button'; b.setAttribute('aria-label','근거 '+match[1]+' 보기');
      b.addEventListener('click',()=>openSource(match[1])); host.append(b);
    });
  }
  function renderSources(sources, title) {
    const box = el('details','px-card px-sources');
    box.id = 'answer-sources';
    box.open = true;
    const heading = el('summary','','답변 근거');
    heading.append(el('span','px-count',sources.length));
    box.append(heading);
    const numbered = new Set();
    sources.forEach(source => {
      const {n,insurer,month,page,doc,date,docType} = source;
      const name = [insurer,doc].filter(Boolean).join(' · ');
      const line = window.ProductLibrary.row({
        text:(str(n)?'['+n+'] ':'')+name, plain:true, page, doc, insurer, month,
        detail:[month?'기준월 '+month:'',date,docType].filter(Boolean).join(' · ')
      });
      line.classList.add('px-source-row');
      if (/^\d{1,2}$/.test(str(n)) && !numbered.has(str(n))) {
        line.id = 'source-'+n;
        numbered.add(str(n));
      }
      line.tabIndex = -1;
      box.append(line);
    });
    if (box.querySelector('button')) {
      heading.after(el('p','px-small','‘원문’ 표시가 있는 줄을 눌러 보세요.'));
    }
    const back = el('button','px-text-btn px-return','결론으로 돌아가기');
    back.type = 'button';
    back.addEventListener('click',()=>{ title.focus({preventScroll:true}); scroll(byId('answer')); });
    box.append(back);
    return box;
  }
  let tableObserver;
  function renderComparison(comparison,sources) {
    const block = el('section','px-section');
    block.append(el('h3','','핵심 비교표'));
    const wrap = el('div','px-table-wrap');
    wrap.tabIndex = 0;
    wrap.setAttribute('role','region');
    wrap.setAttribute('aria-label','핵심 비교표 · 좌우로 밀어서 보기');
    const table = el('table','work-table'), head = el('thead'), row = el('tr');
    comparison.columns.forEach(column=>{
      const th = el('th','',column);
      th.scope = 'col';
      row.append(th);
    });
    head.append(row);
    const body = el('tbody');
    comparison.rows.forEach(cells=>{
      const tr = el('tr');
      arr(cells).forEach((cell,i)=>{
        const td = el(i===0?'th':'td');
        if (i===0) td.scope = 'row';
        citeText(td,cell,sources);
        tr.append(td);
      });
      body.append(tr);
    });
    table.append(el('caption','sr','상품별 비교'),head,body);
    wrap.append(table);
    const hint = el('p','px-small px-table-hint','표를 좌우로 밀어서 보세요.');
    block.append(wrap,hint);
    if (window.ResizeObserver) {
      tableObserver = new ResizeObserver(()=>{
        hint.hidden = wrap.scrollWidth <= wrap.clientWidth;
        wrap.setAttribute('aria-label',hint.hidden?'핵심 비교표':'핵심 비교표 · 좌우로 밀어서 보기');
      });
      tableObserver.observe(wrap);
      tableObserver.observe(table);
    }
    return block;
  }
  function renderAnswer(job,r,arrived) {
    const a = r.answer || {}, sources = sourceList(a), result = byId('answer');
    const host = el('div','px-card px-answer-main');
    const top = el('div','px-answer-meta');
    top.append(el('span','px-eyebrow',arrived?'분석 결과':'최근 답변'));
    if (a.basisMonth) top.append(el('span','px-tag','기준월 '+a.basisMonth));
    if (sources.length) {
      const jump = el('button','px-text-btn','근거 '+sources.length+'건 보기');
      jump.type = 'button';
      jump.id = 'source-jump';
      jump.setAttribute('aria-controls','answer-sources');
      jump.addEventListener('click',()=>openSource());
      top.append(jump);
    }
    const title = el('h2','px-answer-headline');
    title.id = 'answer-title';
    title.tabIndex = -1;
    citeText(title,a.headline||'분석 답변',sources);
    host.append(top,title);
    const question = el('p','px-answer-question','질문 · '+job.q);
    if (job.q.length > 100) {
      const full = el('details','px-full-question');
      full.append(el('summary','','보낸 질문 보기'),question);
      host.append(full);
    } else host.append(question);
    if (a.noData || !sources.length) {
      host.append(el('p','px-notice',(!sources.length?'제공된 근거가 없습니다.':'관련 자료가 부족합니다.')+' 실제 설계 전 원문과 전산을 확인하세요.'));
    }
    const actions = el('div','px-actions px-answer-actions');
    const buttons = [
      ['답변 복사',()=>copy(answerText(job,r))],
      ['공유',()=>share(answerText(job,r),'상품 분석 답변')],
      ['새 질문',()=>{byId('question').value='';updateComposer();focusQuestion();}]
    ];
    buttons.forEach(([label,fn])=>{
      const button = el('button','px-btn',label);
      button.type = 'button';
      button.addEventListener('click',fn);
      actions.append(button);
    });
    host.append(actions,el('p','px-small px-review','등록된 자료를 바탕으로 작성한 답변입니다. 실제 설계·고지 전 원문과 전산을 확인하세요.'));
    function section(label,items,tone) {
      if (!arr(items).length) return;
      const block = el('section','px-section'+(tone?' px-section--'+tone:''));
      const ul = el('ul','px-list');
      items.forEach(text=>{
        const li = el('li');
        citeText(li,text,sources);
        ul.append(li);
      });
      block.append(el('h3','',label),ul);
      host.append(block);
    }
    tableObserver?.disconnect();
    if (arr(a.comparison?.columns).length && arr(a.comparison.rows).length) {
      host.append(renderComparison(a.comparison,sources));
    }
    section('요약',a.summary);
    section('가입 조건·인수 기준',a.conditions);
    section('이달 변경·시책',a.thisMonth);
    section('강점',a.pros);
    section('주의사항',a.cons,'warn');
    if (a.talk) {
      const block = el('section','px-talk'), p = el('p');
      citeText(p,a.talk,sources);
      const button = el('button','px-btn','화법 복사');
      button.type = 'button';
      button.addEventListener('click',()=>copy(str(a.talk).replace(/\s*\[\d{1,2}\]/g,'')));
      block.append(el('h3','','상담 화법'),p,button);
      host.append(block);
    }
    section('자료 없음 · 확인 필요',a.gaps);
    if(a.followup) host.append(el('p','px-notice','추가 확인 · '+a.followup));
    result.replaceChildren(host);
    if (sources.length) result.append(renderSources(sources,title));
    result.hidden = false;
    // 소식지를 보고 있는 중이면 그 탭의 키보드 초점과 스크롤을 유지한다.
    if (!byId('panel-product').hidden) {
      title.focus({preventScroll:true});
      scroll(result);
    }
    announce(arrived?'답변이 도착했습니다.':'최근 답변을 열었습니다.');
  }
  // 예시와 소식지를 고르면 입력란만 채우고 전송은 사용자가 결정한다.
  function askPreset(q,insurer) {
    showTab('product',false);
    const select=byId('insurer'); let text=str(q).trim(); insurer=str(insurer);
    const known=!!insurer&&Array.from(select.options).some(o=>o.value===insurer);
    select.value=known?insurer:''; byId('category').value='';
    if(insurer&&!known&&!text.includes(insurer)) text=insurer+' '+text;
    byId('question').value=text.slice(0,600); updateComposer();
    focusQuestion();
    announce('질문을 확인한 뒤 분석하기를 눌러 주세요.');
  }
  async function loadFaqChips() {
    let items=[];
    try { items=await window.ProductLibrary.loadFaq(); } catch (_) { items=[]; }
    const host=byId('faq-chips'); if(!host) return;
    host.replaceChildren();
    items.forEach(item=>{ const b=window.ProductLibrary.faqChip(item); b.addEventListener('click',()=>askPreset(item.q,item.insurer)); host.append(b); });
    byId('faq-box').hidden=!items.length;
  }
  const TABS = ['product','news','compare','now'];
  function showTab(name,focus) {
    currentTab = name; syncNotice();
    clearTimeout(toastTimer);
    byId('toast').hidden = true;
    TABS.forEach(key=>{
      const on=key===name,tab=byId('tab-'+key);tab.setAttribute('aria-selected',str(on));tab.tabIndex=on?0:-1;byId('panel-'+key).hidden=!on;
      if(on&&focus)tab.focus();
    });
    if(name==='news')window.ProductLibrary.loadNews();
    if(name==='now')window.ProductLibrary.loadNow();
    if(name==='compare'&&window.ProductCompare)window.ProductCompare.show();
  }
  // 인증 완료 후 허용된 탭만 연다.
  function openLinked() {
    const hash = window.location && window.location.hash;
    if (hash === '#compare' || hash === '#now') showTab(hash.slice(1), false);
  }
  TABS.forEach((name,index,keys)=>{
    const tab=byId('tab-'+name),count=keys.length;tab.addEventListener('click',()=>showTab(name,false));
    tab.addEventListener('keydown',event=>{let next=index;if(event.key==='ArrowRight')next=(index+1)%count;else if(event.key==='ArrowLeft')next=(index+count-1)%count;else if(event.key==='Home')next=0;else if(event.key==='End')next=count-1;else return;event.preventDefault();showTab(keys[next],true);});
  });
  byId('question-form').addEventListener('submit',ask);
  byId('question').addEventListener('input',updateComposer);
  byId('question').addEventListener('keydown',event=>{if(event.key==='Enter'&&(event.ctrlKey||event.metaKey)&&!event.isComposing){event.preventDefault();ask();}});
  ['insurer','category'].forEach(id=>byId(id).addEventListener('change',updateComposer));
  byId('reset-filters').addEventListener('click',()=>{
    byId('insurer').value=''; byId('category').value='';
    updateComposer();
    byId('insurer').focus();
  });
  byId('history-jump').addEventListener('click',()=>{
    byId('history-title').focus({preventScroll:true});
    scroll(byId('history-title'));
  });
  byId('stop-waiting').addEventListener('click',()=>{
    pauseWaiting();
    byId('resume-waiting').focus();
  });
  byId('resume-waiting').addEventListener('click',()=>{
    if (active && active.id && active.paused) {
      byId('progress-title').textContent='접수된 답변을 다시 확인합니다';
      beginWaiting(active);
      showProgress();
    }
  });
  byId('connection-retry').addEventListener('click',retryCurrent);
  byId('clear-history').addEventListener('click',()=>{
    history=[];
    answers.clear();
    if (active) active.forget=true;
    saveHistory();
    renderHistory();
    byId('history-title').focus({preventScroll:true});
    announce('이 탭의 최근 질문을 지웠습니다.');
  });
  window.ProductLibrary.init({api,el,byId,copy,share,processor,announce,scroll,ask:askPreset,problem,focusRetry});
  if (window.ProductCompare && window.ProductCompare.setup) window.ProductCompare.setup({problem:text=>problem('compare',text)});
  let heartbeat=0;
  (async function boot(){
    const policy = window.PA_SIGNUP;
    let session, prof;
    try {
      SB = await policy.within(() => window.paClient());
      const current = await policy.within(() => SB.auth.getSession());
      if (current.error) throw current.error;
      session = current.data?.session;
      if (session?.user && session.access_token) {
        const r = await policy.within(() => policy.readProfile(SB, session));
        if (r.error) throw r.error;
        prof = await policy.within(() => policy.resolveProfile(SB, r.data?.[0], session));
        const latest = await policy.within(() => SB.auth.getSession());
        if (latest.error || latest.data?.session?.user?.id !== session.user.id) throw new Error('session changed');
      }
    } catch (_) { return gate('회원 정보를 확인하지 못했어요. <a href="">새로고침</a>해 주세요.'); }
    if (!session?.user || !session.access_token) return gate('상품 통합 분석기는 로그인한 설계사만 쓸 수 있어요.' + LOGIN_LINK);
    if (!policy.complete(prof)) return gate('가입 정보를 먼저 입력해 주세요. <a href="/members/#signup">가입 정보 입력</a>');
    if (prof.status !== 'active') return gate('가입 승인된 설계사만 쓸 수 있어요. <a href="/members/#home">회원 상태 확인</a>');
    HISTORY_KEY = HISTORY_BASE + ':' + session.user.id;
    try { sessionStorage.removeItem(HISTORY_BASE); } catch (_) {}
    let bootUid = HISTORY_KEY;
    if (SB.auth.onAuthStateChange) SB.auth.onAuthStateChange((ev, s) => {
      const k = s && s.user && s.user.id ? HISTORY_BASE + ':' + s.user.id : '';
      if (ev === 'INITIAL_SESSION' || k === bootUid) return;
      history = []; answers.clear(); if (active) active.forget = true;
      try { renderHistory(); } catch (_) {}
      gate(k ? '다른 계정으로 로그인되었어요. <a href="">새로고침</a>해 주세요.' : '로그아웃되었어요.' + LOGIN_LINK);
    });
    byId('px-gate').hidden = true; byId('main').hidden = false;
    loadHistory();fillExamples(fallbackExamples);loadMeta();loadFaqChips();
    openLinked();
    window.addEventListener('hashchange',()=>{ if (!gated) openLinked(); });
    heartbeat=setInterval(()=>{ if (!gated) loadMeta(); },30000);
  })();
  window.addEventListener('pagehide',()=>{stopTimers(active);clearInterval(heartbeat);});
  window.addEventListener('pageshow',event=>{
    if(!event.persisted)return;
    if(gated||byId('main').hidden)return;loadMeta();clearInterval(heartbeat);heartbeat=setInterval(()=>{ if (!gated) loadMeta(); },30000);
    if(active&&active.id&&!active.paused&&!active.ended){stopTimers(active);beginWaiting(active);}
  });
})();
