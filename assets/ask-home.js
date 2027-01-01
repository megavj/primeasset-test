/* AI question panel, displayed only inside the member home. */
(function () {
  'use strict';
  const el = (tag, attrs, ...children) => {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === 'class') n.className = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    });
    children.forEach(c => { if (c != null) n.append(c.nodeType ? c : document.createTextNode(String(c))); });
    return n;
  };
  // UNSLOP 2026-11-10 ③ 아이콘: 자물쇠 그림 문자 대신 가는 선 자물쇠 하나(lucide 'lock', ISC). 16px·선 1.5·옆 글자 색, 낭독은 옆 글자로
  const lockIcon = () => {
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    [['class', 'pa-lock-icon'], ['viewBox', '0 0 24 24'], ['width', '16'], ['height', '16'], ['fill', 'none'], ['stroke', 'currentColor'], ['stroke-width', '1.5'], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round'], ['aria-hidden', 'true'], ['focusable', 'false']].forEach(([k, v]) => svg.setAttribute(k, v));
    const body = document.createElementNS(ns, 'rect');
    [['x', '3'], ['y', '11'], ['width', '18'], ['height', '11'], ['rx', '2']].forEach(([k, v]) => body.setAttribute(k, v));
    const shackle = document.createElementNS(ns, 'path'); shackle.setAttribute('d', 'M7 11V7a5 5 0 0 1 10 0v4');
    svg.append(body, shackle);
    return svg;
  };
  // 2026-12-30 이어 묻기: [새로운 질문하기] 앞의 더하기 그림(lucide 'plus', ISC). 18px·선 1.5·옆 글자 색, 낭독은 옆 글자로
  const plusIcon = () => {
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    [['viewBox', '0 0 24 24'], ['width', '18'], ['height', '18'], ['fill', 'none'], ['stroke', 'currentColor'], ['stroke-width', '1.5'], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round'], ['aria-hidden', 'true'], ['focusable', 'false']].forEach(([k, v]) => svg.setAttribute(k, v));
    const line = document.createElementNS(ns, 'path'); line.setAttribute('d', 'M12 5v14M5 12h14');
    svg.append(line);
    return svg;
  };
  const safeLink = value => {
    try { const u = new URL(value); return /^https?:$/.test(u.protocol) ? u.href : null; } catch { return null; }
  };
  const terminalStatus = status => ({ completed: 'done', failed: 'error' })[status] || status;
  const uuid = () => typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : 'ask-' + Date.now() + '-' + Math.random().toString(36).slice(2);
  window.PA_ASK_HOME = Object.freeze({
    create({ sb, approved, tools, choRx, owner, onAuthFailure, chat = false, onHistoryChange }) {
      const api = window.PA_ASK.create(sb, owner);
      let alive = true, busy = false, last = null, timer = null, resumePause = null, retryKind = '', quotaKnown = false, remaining = null;
      let deepTimer = null, answerGeneration = 0, limit = null, access = approved ? 'checking' : 'pending';
      const q = el('textarea', { class: 'pa-in pa-ask-input', id: 'pa-q', rows: '3', maxlength: '1200', placeholder: '예) 실손의료비 통원 청구에 필요한 서류는 무엇인가요?', 'aria-label': 'AI 업무 질문 입력', 'aria-keyshortcuts': '/', autocomplete: 'off' });
      const quota = el('p', { class: 'pa-ask-quota', role: 'status' }, approved ? '오늘 남은 질문 확인 중…' : '승인 후 AI 질문을 이용할 수 있습니다.');
      const submit = el('button', { class: 'g-btn g-btn--pri', type: 'submit' }, '질문하기');
      document.addEventListener('touchstart', () => {}, { passive: true });   // 2026-12-03 p21: iOS Safari에서 누름(:active) 반응이 보이게
      const out = el('p', { class: 'pa-ask-message', id: 'pa-ask-message', role: 'alert' });
      q.setAttribute('aria-describedby', out.id);
      const suggestions = el('div', { class: 'pa-ask-suggestions', hidden: '', 'aria-label': '입력과 맞는 업무 도구' });
      let completedHistory = [], matchedHistory = null;
      // 2026-12-30 이사님 승인 '이어 묻기': 지금 대화창에 보이는, 답변이 끝난 질문의 번호(오래된 것부터).
      // 이어서 물으면 이 번호만 서버로 보낸다(글은 보내지 않는다). 서버가 본인 것·같은 대화인지 확인하고 저장된 기록에서 직접 읽는다.
      let turns = [];
      const historyDate = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'short' });
      const historyMatch = el('button', { class: 'pa-history-match', type: 'button', hidden: '', onclick: async () => {
        if (matchedHistory && access === 'allowed') {
          const opened = await openHistory(matchedHistory);
          const focusTarget = opened ? answer.querySelector('h3') : null;
          if (alive && access === 'allowed') (focusTarget || q).focus({ preventScroll: true });
        }
      } });
      let status, steps, progress, thinking, thinkingText, partial, elapsed, liveText, liveLog, liveLast = '', elapsedTimer = null, elapsedStart = 0;
      function stopElapsed() { clearInterval(elapsedTimer); elapsedTimer = null; }
      function makeProgress() {
        stopElapsed(); elapsedStart = 0;
        status = el('p', { class: 'pa-ask-status', role: 'status', 'aria-live': 'polite' });
        elapsed = el('span', { class: 'pa-ask-elapsed', 'aria-label': '경과 시간', 'aria-live': 'off' }, '0초');
        // 2026-11-11 이사님 요청: 단계 칸 대신 실제 진행 문장이 실시간으로 바뀌며 보이도록.
        liveText = el('span', { class: 'pa-ask-live-text', role: 'status' }, '질문을 보내고 있어요');
        liveLog = el('ol', { class: 'pa-ask-live-log', 'aria-label': '지나온 진행 과정' });
        liveLast = '';
        steps = el('div', { class: 'pa-ask-live', 'aria-label': '답변 진행 상황' }, el('span', { class: 'pa-ask-live-dot', 'aria-hidden': 'true' }), liveText);
        thinkingText = el('p', { class: 'pa-ask-thinking-text' });
        thinking = el('details', { class: 'pa-ask-thinking', open: '', hidden: '' }, el('summary', {}, '생각 과정'), el('p', { class: 'pa-ask-help' }, '답변 준비 상황을 간단히 보여 드립니다.'), thinkingText);
        partial = el('div', { class: 'pa-ask-partial', hidden: '', 'aria-label': '작성 중인 답변', 'aria-live': 'off' });
        return el('div', { class: 'pa-ask-progress', hidden: '' }, el('div', { class: 'pa-ask-progress-line' }, steps, elapsed), liveLog, status, partial);
      }
      progress = makeProgress();
      let answerIndex = 0;
      const makeAnswer = () => el('section', { class: 'pa-ask-answer', hidden: '' });
      let answer = makeAnswer();
      const retryNote = el('p', { class: 'pa-ask-help', hidden: '' });
      const retry = el('button', { class: 'g-btn g-btn--ghost', type: 'button', hidden: '', onclick: () => run(retryKind === 'new') }, '결과 다시 확인');
      // TASK-ADM: 등급에 'AI 질문' 권한이 없으면 질문창 대신 짧은 안내만 보여 줍니다(요청 버튼 없음 — 권한은 관리자가 등급으로 정함). 서버도 같은 기준으로 막습니다.
      // 2026-12-30: 입력창 바로 위의 [새로운 질문하기]. 누르면 앞 내용 없이 새로 시작한다(지난 답변은 최근 AI 질문 기록에 남아 있다).
      const freshRow = el('div', { class: 'pa-ask-fresh-row', hidden: '' },
        el('button', { class: 'pa-ask-fresh', type: 'button', onclick: () => { resetChat(); } }, plusIcon(), '새로운 질문하기'));
      const lockBox = el('div', { class: 'pa-ask-lock', hidden: '', role: 'note' },
        el('p', { class: 'pa-ask-lock-title' }, lockIcon(), '현재 등급에서는 AI 질문을 이용할 수 없습니다'),
        el('p', { class: 'pa-ask-help' }, '업무 도구와 보험자료는 그대로 이용할 수 있습니다.'));
      const form = el('form', { class: 'pa-ask-form', onsubmit: event => { event.preventDefault(); run(true); } },
          q, out, suggestions,
          el('div', { class: 'pa-ask-controls' }, submit), retry, retryNote);
      const node = el('section', { class: 'pa-ask', 'aria-labelledby': 'pa-ask-title' },
        el('div', { class: 'pa-ask-heading' }, el('h2', { id: 'pa-ask-title' }, 'AI 업무 질문'), quota),
        form, lockBox, progress, answer);
      const thread = el('div', { class: 'pa-chat-thread', role: 'region', 'aria-label': '업무 질문 대화', tabindex: '0' });
      const welcome = el('div', { class: 'pa-chat-welcome' }, el('h2', {}, '무엇을 도와드릴까요?'));
      const body = el('div', { class: 'pa-chat-body' }, welcome, thread);
      const needsResize = chat && !CSS.supports('field-sizing', 'content');
      function resizeInput() {
        if (!needsResize || !q.isConnected) return;
        q.style.height = 'auto';
        if (q.value) q.style.height = (q.scrollHeight + q.offsetHeight - q.clientHeight) + 'px';
      }
      if (chat) {
        node.classList.add('pa-chat');
        q.rows = 1;
        q.placeholder = 'AI에게 업무 질문을 입력하세요';   // 2026-11-17 UX: 휴대폰에서 두 줄로 넘치던 안내를 한 줄로
        // 2026-12-10 홈 정리: 남은 횟수를 질문 상자 안 [질문하기] 옆으로(낭독 상태 알림 role=status 그대로)
        form.insertBefore(quota, form.querySelector('.pa-ask-controls'));
        form.insertBefore(freshRow, q);
        // 2026-12-29 이사님 지시: 평소에는 남은 횟수를 보이지 않는다(내 정보에서 확인). 권한·확인 실패 안내만 보인다.
        quota.hidden = approved;
        node.replaceChildren(el('div', { class: 'pa-ask-heading' }, el('h2', { id: 'pa-ask-title' }, 'AI 업무 질문')), body, lockBox, form, historyMatch);
      }
      const firstPlaceholder = q.placeholder;
      function beginTurn(question) {
        node.classList.add('has-turn'); welcome.hidden = true;
        q.placeholder = '위 내용에 이어서 질문하세요';
        resizeInput();
        progress = makeProgress();
        answer = makeAnswer();
        const turn = el('article', { class: 'pa-chat-turn' }, el('div', { class: 'pa-chat-question' }, el('span', { class: 'sr' }, '내 질문: '), question), progress, answer);
        thread.append(turn);
        thread.scrollTop = turn.offsetTop - thread.offsetTop;
      }
      function resetChat() {
        if (!chat || busy || !alive) return false;
        answerGeneration++; clearTimeout(deepTimer); stopElapsed(); last = null; retryKind = '';
        thread.replaceChildren(); turns = []; freshRow.hidden = true; answer = makeAnswer(); q.value = ''; setDraft(false); out.textContent = '';
        suggestions.hidden = true; suggestions.replaceChildren(); progress.hidden = true; retry.hidden = true; retryNote.hidden = true;
        updateHistoryMatch(); syncRetryPriority();
        node.classList.remove('has-turn'); welcome.hidden = false; q.placeholder = firstPlaceholder; resizeInput(); q.focus();
        return true;
      }
      async function openHistory(item) {
        if (!chat || busy || !alive) return false;
        const generation = ++answerGeneration;
        const available = () => alive && answerGeneration === generation;
        busy = true; busyLabel = '불러오는 중…'; controls(); out.textContent = ''; suggestions.hidden = true;
        retry.hidden = true; retryNote.hidden = true; retryKind = ''; updateHistoryMatch();
        clearTimeout(deepTimer); thread.replaceChildren(); turns = [];
        try {
          await verifySession();
          if (!available()) return false;
          last = { id: item.id, question: window.PA_ASK.maskResidentId(item.question || '저장된 질문') };
          beginTurn(last.question); progress.hidden = false; status.textContent = '저장된 답변을 불러오는 중…';
          // 기록 조회는 읽기만 합니다. 새 접수·답변 생성 요청은 보내지 않습니다.
          const response = await api.request('askStatus', { id: item.id });
          if (!available()) return false;
          if (['done', 'completed'].includes(response.status)) renderAnswer(response.result || response, response.deep, response.deepQuota);
          else {
            completedHistory = completedHistory.filter(saved => saved.id !== item.id);
            progress.hidden = true; answer.hidden = false;
            answer.append(el('p', {}, ['error', 'failed'].includes(response.status) ? '답변을 완성하지 못한 질문입니다.' : '저장된 답변이 아직 없습니다. 내 정보에서 진행 상태를 확인해 주세요.'));
          }
          return true;
        } catch (error) {
          setRecentHistory([]);
          if (!invalidateAuth(error) && alive) {
            progress.hidden = true;
            if (error.code === 'ask_forbidden') lock(); else out.textContent = error.message;
          }
          return false;
        }
        finally { busy = false; if (alive) controls(); }
      }
      function lock() {
        if (!alive) return;
        if (access === 'allowed') { answerGeneration++; thread.replaceChildren(); turns = []; answer.replaceChildren(); answer.hidden = true; }
        access = 'denied'; setDraft(false); node.classList.add('is-locked');   // 2026-11-17 UX: 잠겼을 때는 예시 질문도 숨김(눌러도 질문할 수 없으므로)
        setRecentHistory([]);
        form.hidden = true; lockBox.hidden = false; progress.hidden = true;
        quota.textContent = 'AI 질문 이용 권한 없음'; quota.hidden = false;
        controls();
      }
      function unlock() {
        if (!alive || access === 'allowed') return;
        access = 'allowed'; node.classList.remove('is-locked'); form.hidden = false; lockBox.hidden = true; controls(); updateHistoryMatch();
      }
      async function checkAccess() {
        if (!approved) return;
        try {
          const { data, error } = await sb.rpc('my_ask_policy');
          if (!alive) return;
          const row = Array.isArray(data) ? data[0] : null;
          if (error || !row) return; // 확인하지 못하면 서버 응답(남은 횟수 확인)으로 판단합니다.
          if (Number(row.daily_limit) > 0) limit = Math.floor(Number(row.daily_limit));
          if (row.allowed === false) lock(); else unlock();
        } catch (_) { /* 서버 응답으로 판단 */ }
      }
      function invalidateAuth(error) {
        if (!['unauthorized', 'forbidden', 'login_required', 'invalid_token', 'expired', 'not_active', 'stale_session'].includes(error.code)) return false;
        if (!alive) return true;
        effectsBusy(false);
        alive = false; answerGeneration++; clearTimeout(deepTimer); stopElapsed(); clearTimeout(timer); clearTimeout(quotaTimer); if (resumePause) resumePause();
        api.dispose(); q.value = ''; setDraft(false); last = null; turns = []; freshRow.hidden = true; q.disabled = true; submit.disabled = true;
        setRecentHistory([]);
        answer.replaceChildren(); thread.replaceChildren(); answer.hidden = true; progress.hidden = true; suggestions.replaceChildren(); suggestions.hidden = true;
        retry.hidden = true; retryNote.hidden = true; quota.textContent = '로그인·이용 권한 확인 필요'; quota.hidden = false;
        out.textContent = '이전 질문과 답변을 비웠습니다. 로그인·이용 권한을 확인한 뒤 다시 열어 주세요.';
        if (onAuthFailure) onAuthFailure();
        return true;
      }
      async function verifySession() {
        const response = await sb.auth.getSession(), session = response.data && response.data.session;
        if (response.error || !session || !session.user || (owner && session.user.id !== owner)) {
          const error = new Error('로그인 정보가 바뀌었습니다. 화면을 다시 열어 주세요.'); error.code = 'stale_session'; throw error;
        }
      }
      function answerFailure(response) {
        const error = new Error(window.PA_ASK.maskResidentId(response.message || '답변을 완성하지 못했습니다. 다시 질문해 주세요.'));
        error.code = 'answer_failed'; return error;
      }
      let busyLabel = '';
      function effectsBusy(value) {
        // 장식만 실제 대기 상태에 연결한다. 효과 오류는 질문·답변 처리를 막지 않는다.
        try { window.PA_THREEUI_HOME?.setBusy(node, value); } catch (_) { /* 기존 상태 안내 유지 */ }
      }
      function controls() {
        submit.disabled = busy || !approved || remaining === 0 || access === 'denied';
        submit.textContent = busy && busyLabel ? busyLabel : '질문하기';
        effectsBusy(busy);
        q.disabled = busy || !approved;
        retry.disabled = busy;
        freshRow.hidden = !chat || busy || !alive || access !== 'allowed' || !node.classList.contains('has-turn');
        syncRetryPriority();
        resizeInput();
      }
      function syncRetryPriority() {
        const resume = !busy && !retry.hidden && retryKind === 'resume' && last?.id &&
          last.question === window.PA_ASK.maskResidentId(q.value.trim());
        form.classList.toggle('pa-resume-first', Boolean(resume));
      }
      const limitText = () => limit ? `하루 ${limit}회` : '하루 횟수 제한';
      function setQuota(value) {
        if (!value || !alive) return;
        if (value.allowed === false) { lock(); return; }
        if (value.allowed === true) unlock();
        if (Number(value.limit) > 0) limit = Math.floor(Number(value.limit));
        quota.hidden = chat;
        if (value.exempt === true) { quota.textContent = '관리자 계정 · 질문 횟수 제한 없음'; quotaKnown = true; remaining = null; controls(); return; }
        const parsed = Number(value.remaining);
        if (value.remaining == null || value.remaining === '' || !Number.isFinite(parsed) || parsed < 0) {
          quota.textContent = `남은 질문 수를 확인하지 못했습니다 · ${limitText()}`; quota.hidden = false;
          return;
        }
        quotaKnown = true;
        remaining = Math.max(0, Math.floor(parsed));
        // 2026-12-10: 0회일 때도 같은 형식(자세한 안내는 질문 상자 안 문장). 2026-12-03 p21: 뜻이 바로 읽히게. 2026-11-17 UX: '한국시간 자정 초기화'는 늘 붙어 있을 필요가 없어 뺌(내 정보에는 남김)
        quota.textContent = limit ? `오늘 ${limit}회 중 ${remaining}회 남음` : `오늘 ${remaining}회 남음`; quota.classList.toggle('is-empty', remaining <= 0);
        if (remaining === 0) { out.textContent = `오늘 질문${limit ? ` ${limit}회` : ''}를 모두 쓰셨습니다. 밤 12시(자정)가 지나면 다시 질문할 수 있습니다. 지난 답변과 업무 도구는 지금도 쓸 수 있습니다.`; out.classList.add('is-note'); }
        else if (out.classList.contains('is-note')) { out.textContent = ''; out.classList.remove('is-note'); }
        controls();
      }
      async function loadQuota() {
        if (!approved) return;
        try { await verifySession(); const r = await api.request('askQuota'); if (alive) setQuota(r.quota); }
        catch (e) {
          if (invalidateAuth(e)) return;
          if (e.code === 'ask_forbidden') { lock(); return; }
          if (alive && !quotaKnown && access !== 'denied') quota.hidden = false, quota.textContent = e.code === 'ask_policy_unavailable' ? '이용 권한을 확인하지 못했습니다. 잠시 후 다시 확인합니다.' : `남은 질문 수를 확인하지 못했습니다 · ${limitText()}`;
        }
      }
      function matchTools() {
        const text = q.value.trim().toLowerCase();
        if (!text || text.length > 50) { suggestions.hidden = true; suggestions.replaceChildren(); return; }
        const terms = text.split(/\s+/).map(choRx);
        const found = tools.filter(tool => {
          const name = [tool.name, ...(tool.aliases || [])].join(' | ').toLowerCase(); // 예전 이름으로 적어도 도구를 제안
          return name.replace(/\s/g, '') === text.replace(/\s/g, '') || terms.every(rx => rx.test(name) || rx.test(name.replace(/\s/g, '')));
        }).slice(0, 5);
        suggestions.hidden = !found.length;
        suggestions.replaceChildren(...found.map(tool => tool.unlocked && tool.url
          ? el('a', { href: tool.url, ...(tool.internal ? {} : { target: '_blank', rel: 'noopener noreferrer' }) }, el('b', {}, tool.name), el('span', {}, tool.internal ? '이 도구 열기 →' : '이 도구 열기 · 새 창 ↗'))
          : el('p', {}, el('b', {}, tool.name), ' ', el('span', { class: 'pa-ask-locked' }, lockIcon(), '이용 권한 필요'))));
      }
      function setRecentHistory(items) {
        completedHistory = !alive || access === 'denied' ? [] : items
          .filter(item => item?.id && typeof item.question === 'string' &&
            ['done', 'completed'].includes(item.status) && typeof item.createdAt === 'string' && Number.isFinite(Date.parse(item.createdAt)))
          .map(item => {
            const question = window.PA_ASK.maskResidentId(item.question);
            return { id: item.id, question, title: question.split(/\r?\n/, 1)[0], createdAt: item.createdAt };
          })
          .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
        updateHistoryMatch();
      }
      function updateHistoryMatch() {
        const text = q.value.trim().toLowerCase();
        const match = alive && !busy && access === 'allowed' && [...text].length >= 2
          ? completedHistory.find(item => item.title.toLowerCase().includes(text)) || null : null;
        if (match === matchedHistory) return;
        matchedHistory = match;
        historyMatch.hidden = !match;
        historyMatch.replaceChildren();
        if (match) historyMatch.append(el('span', { class: 'sr' }, '답변 다시 보기 '),
          el('span', { class: 'pa-history-title' }, match.title),
          el('time', { datetime: match.createdAt }, historyDate.format(new Date(match.createdAt))));
      }
      // Only protect a typed, unsent question. Never persist consultation text in browser storage.
      let editingDraft = false;
      function warnDraft(event) {
        if (!alive || !editingDraft || !q.value.trim() || access === 'denied') return;
        event.preventDefault();
        event.returnValue = true;
      }
      function setDraft(on) {
        editingDraft = on && alive && access !== 'denied' && !!q.value.trim();
        if (editingDraft) window.addEventListener('beforeunload', warnDraft);
        else window.removeEventListener('beforeunload', warnDraft);
      }
      q.addEventListener('input', () => { setDraft(true); matchTools(); updateHistoryMatch(); syncRetryPriority(); });
      if (needsResize) q.addEventListener('input', resizeInput);
      q.addEventListener('keydown', event => {
        if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { event.preventDefault(); if (!submit.disabled) run(true); }
        if (event.key === 'Escape') { suggestions.hidden = true; historyMatch.hidden = true; historyMatch.replaceChildren(); matchedHistory = null; }
      });
      function stage(value, state) {
        const follow = chat && thread.scrollHeight - thread.scrollTop - thread.clientHeight < 120;
        progress.hidden = false;
        const info = state && state.progress, mapped = info && info.stage || (value === 'ready' || value === 'writing' ? 'thinking' : value);
        const count = Number(info ? info.evidenceCount : state && state.evidenceCount);
        const fallback = { queued: '질문을 받았습니다. 차례를 기다리고 있습니다.', searching: '보험자료에서 관련 근거를 찾고 있습니다.', found: `관련 자료 ${Number.isFinite(count) ? count : 0}건을 찾았습니다.`, thinking: '찾은 자료를 검토하며 답변을 준비하고 있습니다.', writing: '답변을 작성하고 있습니다.' }[mapped] || '진행 상태를 확인하고 있습니다.';
        const nowText = window.PA_ASK.maskResidentId(String(info && info.thinking || fallback));
        if (nowText !== liveLast) {
          if (liveLast) { liveLog.append(el('li', {}, liveLast.replace(/^질문을 받았습니다.*$/, '질문 접수').replace(/(검색|검토|확인|분석|정리) ?중(?=$| ·| \()/g, '$1 완료').replace(/(찾|읽)는 중/g, m => m[0] === '찾' ? '찾음' : '읽음').replace(/하고 있어요$/, '했어요').replace(/있습니다\.$/, '있었습니다.'))); while (liveLog.children.length > 6) liveLog.firstChild.remove(); }
          liveLast = nowText; liveText.textContent = nowText;
          liveText.classList.remove('is-new'); void liveText.offsetWidth; liveText.classList.add('is-new');
        }
        status.textContent = '';
        if (state && Number.isFinite(Number(state.elapsedMs))) {
          const serverStart = Date.now() - Number(state.elapsedMs);
          elapsedStart = elapsedStart ? Math.min(elapsedStart, serverStart) : serverStart;
        }
        if (!elapsedStart) elapsedStart = Date.now();
        const tick = () => { elapsed.textContent = `${Math.max(0, Math.floor((Date.now() - elapsedStart) / 1000))}초`; };
        tick();
        if (!elapsedTimer) elapsedTimer = setInterval(tick, 1000);
        if (info && typeof info.partialAnswer === 'string' && info.partialAnswer) {
          partial.textContent = window.PA_ASK.maskResidentId(info.partialAnswer); partial.hidden = false;
        }
        if (follow) thread.scrollTop = thread.scrollHeight;
      }
      function renderAnswer(result, initialDeep, initialDeepQuota) {
        clearTimeout(deepTimer);
        const generation = ++answerGeneration, questionId = last.id, responseNode = answer, suffix = ++answerIndex;
        const contentId = 'pa-ask-answer-content-' + suffix, titleId = 'pa-ask-answer-title-' + suffix;
        const current = () => alive && answerGeneration === generation && last && last.id === questionId;
        const fmt = window.PA_ASK_FORMAT;
        const richBody = raw => {
          const box = el('div', { class: 'pa-ask-answer-text' });
          const safe = fmt.fragment(raw || '자료에서 찾지 못했습니다. 질문을 더 구체적으로 적어 주세요.', { tables: true });
          let prose;
          function appendBlock(block) {
            if (block.nodeName === 'TABLE') {
              for (const cell of block.querySelectorAll('td')) {
                if (/^[+-]?[\d,]+(?:\.\d+)?\s*(?:%|원|만원|건|개|회|명)?$/.test(cell.textContent.trim())) cell.classList.add('is-number');
              }
              box.append(el('div', { class: 'pa-answer-table', role: 'region', tabindex: '0', 'aria-labelledby': titleId }, block));
              prose = null;
            } else if (block.querySelector?.('table')) {
              [...block.childNodes].forEach(appendBlock);
            } else {
              if (!prose) { prose = el('div', { class: 'pa-answer-prose' }); box.append(prose); }
              prose.append(block);
            }
          }
          [...safe.childNodes].forEach(appendBlock);
          return box;
        };
        const references = sources => {
          const list = Array.isArray(sources) ? sources : [];
          return el('details', { class: 'pa-ask-references' },
            el('summary', {}, '근거자료 ', el('span', { class: 'pa-count' }, `${list.length}개`)), list.length
            ? el('ol', { class: 'pa-ask-sources' }, ...list.map(source => {
              const title = window.PA_ASK.maskResidentId(String(source.title || '참고 자료') + (source.page ? ` · ${source.page}쪽` : ''));
              const url = safeLink(source.url);
              return el('li', {}, url ? el('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, title, ' ↗') : title);
            }))
            : el('p', { class: 'pa-ask-help' }, '자료에서 찾지 못했습니다. 확인할 수 있는 근거가 없습니다.'));
        };
        const copyAnswer = async (value, includeSources, note) => {
          const sources = Array.isArray(value.sources) ? value.sources : [];
          const refs = sources.map((source, i) => `${i + 1}. ${source.title || '참고 자료'}${source.page ? ' · ' + source.page + '쪽' : ''}${safeLink(source.url) ? '\n' + safeLink(source.url) : ''}`).join('\n');
          const text = window.PA_ASK.maskResidentId(fmt.text(value.answer || '') + (includeSources ? '\n\n근거 자료\n' + (refs || '근거 자료 없음') : ''));
          try {
            await verifySession();
            if (!alive || !responseNode.isConnected) return;
            if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(text);
            else {
              const focus = document.activeElement, field = el('textarea', { class: 'pa-copy-field', readonly: '' }, text); document.body.append(field); field.select();
              const copied = document.execCommand('copy'); field.remove(); if (focus && focus.isConnected) focus.focus(); if (!copied) throw new Error('copy_failed');
            }
            if (alive && responseNode.isConnected) note.textContent = includeSources ? '답변과 근거를 복사했습니다.' : '답변을 복사했습니다.';
          } catch (error) { if (!invalidateAuth(error) && alive && responseNode.isConnected) note.textContent = '복사하지 못했습니다. 답변을 선택하여 복사해 주세요.'; }
        };
        // 앞 내용을 이어받은 답변에만 붙는 한 줄(예: '폐암 4년 지난 고객 기준'). 서버 기록에 표시가 있을 때만 보인다.
        const basisLine = value => {
          const note = value && typeof value.contextNote === 'string' ? window.PA_ASK.maskResidentId(value.contextNote).replace(/\s+/g, ' ').trim().slice(0, 60) : '';
          return note ? el('p', { class: 'pa-ask-basis' }, el('span', { class: 'sr' }, '이어받은 앞 내용: '), note) : null;
        };
        if (chat && questionId && !turns.includes(questionId)) turns.push(questionId);
        const body = richBody(result.answer), sources = Array.isArray(result.sources) ? result.sources : [];
        const feedNote = el('p', { class: 'pa-ask-help', role: 'status' });
        const deep = el('section', { class: 'pa-ask-deep', hidden: '', 'aria-label': '더 깊게 다시 답변' });
        let deepStatus = '', deepUntil = 0, sendingFeedback = false;
        const feedback = el('div', { class: 'pa-ask-feedback', role: 'group', 'aria-label': '답변 평가' }, el('span', {}, '답변이 도움이 됐나요?'));
        const syncFeedback = () => feedback.querySelectorAll('button').forEach(b => { b.disabled = sendingFeedback || (b.dataset.rating === 'down' && ['queued', 'writing', 'done'].includes(deepStatus)); });
        const pollDeep = async () => {
          if (!current()) return;
          try {
            await verifySession();
            const state = await api.request('askStatus', { id: questionId });
            if (current()) renderDeep(state.deep, state.deepQuota);
          } catch (error) {
            if (invalidateAuth(error) || !current()) return;
            deep.replaceChildren(el('h4', {}, '더 깊게 다시 답변'), el('p', { class: 'pa-ask-help', role: 'status' }, '진행 상태를 확인하지 못했습니다. 결과를 다시 확인해 주세요.'),
              el('button', { type: 'button', class: 'g-btn g-btn--ghost', onclick: () => { deepUntil = Date.now() + 600000; pollDeep(); } }, '다시 답변 결과 확인'));
          }
        };
        const renderDeep = (value, quotaValue) => {
          if (!current() || !value) return;
          clearTimeout(deepTimer);
          deepStatus = value.status || ''; deep.hidden = !deepStatus; syncFeedback();
          if (!deepStatus) return;
          const title = el('h4', {}, '더 깊게 다시 답변');
          if (deepStatus === 'queued' || deepStatus === 'writing') {
            deep.replaceChildren(title, el('p', { class: 'pa-ask-deep-status', role: 'status' }, '더 깊게 다시 답변하고 있습니다(1~3분)'));
            if (!deepUntil) deepUntil = Date.now() + 600000;
            if (Date.now() < deepUntil) deepTimer = setTimeout(pollDeep, 2000);
            else deep.append(el('button', { type: 'button', class: 'g-btn g-btn--ghost', onclick: () => { deepUntil = Date.now() + 600000; pollDeep(); } }, '다시 답변 결과 확인'));
          } else if (deepStatus === 'done') {
            const note = el('p', { class: 'pa-ask-help', role: 'status' });
            deep.replaceChildren(title, richBody(value.answer), window.PA_ASK_IMAGES?.render(value, last.question), references(value.sources),
              el('p', { class: 'pa-ask-help' }, 'Claude Opus 5.6 · 높은 추론 · 첫 답변과 같은 근거 자료를 사용했습니다. 원문과 함께 확인해 주세요.'),
              el('div', { class: 'pa-ask-answer-actions' },
                el('button', { type: 'button', class: 'g-btn g-btn--ghost', onclick: () => copyAnswer(value, false, note) }, '다시 답변 복사'),
                el('button', { type: 'button', class: 'g-btn g-btn--ghost', onclick: () => copyAnswer(value, true, note) }, '다시 답변 근거 포함 복사')), note);
            const deepBasis = basisLine(value); if (deepBasis) deep.insertBefore(deepBasis, title.nextSibling);
          } else if (deepStatus === 'error') {
            deep.replaceChildren(title, el('p', { class: 'pa-ask-message', role: 'status' }, '다시 답변을 만들지 못했습니다'), el('p', { class: 'pa-ask-help' }, '횟수는 차감하지 않았습니다. 아쉬워요를 눌러 다시 시도할 수 있습니다.'));
          }
          if (quotaValue && Number.isFinite(Number(quotaValue.remaining))) deep.append(el('p', { class: 'pa-ask-help' }, `오늘 다시 답변 ${Math.max(0, Number(quotaValue.remaining))}/5회 남음 · 한국시간 자정 초기화`));
        };
        [['up', '👍 도움 됐어요'], ['down', '👎 아쉬워요']].forEach(([rating, label]) => {
          const button = el('button', { type: 'button', 'data-rating': rating, 'aria-pressed': 'false', onclick: async () => {
            if (sendingFeedback || !current()) return;
            sendingFeedback = true; syncFeedback(); feedNote.textContent = '';
            try {
              await verifySession(); const response = await api.request('askFeedback', { id: questionId, rating });
              if (!current()) return;
              feedback.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
              feedNote.textContent = '의견을 기록했습니다.';
              renderDeep(response.deep, response.deepQuota);
            } catch (error) { if (!invalidateAuth(error) && current()) feedNote.textContent = error.message; }
            finally { sendingFeedback = false; if (current()) syncFeedback(); }
          } }, label); feedback.append(button);
        });
        const recorded = result.elapsedMs != null && result.elapsedMs !== '' && Number.isFinite(Number(result.elapsedMs)) && Number(result.elapsedMs) >= 0;
        const duration = recorded ? Number(result.elapsedMs) : elapsedStart ? Date.now() - elapsedStart : null;
        stopElapsed();
        progress.hidden = true;
        const copyNote = el('p', { class: 'pa-ask-help', role: 'status', 'aria-live': 'polite' });
        const content = el('div', { id: contentId }, basisLine(result), body, window.PA_ASK_IMAGES?.render(result, last.question), references(sources),
          el('div', { class: 'pa-ask-answer-actions' },
            el('button', { type: 'button', class: 'g-btn g-btn--ghost', onclick: () => copyAnswer(result, false, copyNote) }, '답변 복사'),
            el('button', { type: 'button', class: 'g-btn g-btn--ghost', onclick: () => copyAnswer(result, true, copyNote) }, '근거 포함 복사')),
          copyNote, el('p', { class: 'pa-ask-help' }, '세부 내용은 원문과 함께 확인해 주세요.'));
        const collapse = el('button', { type: 'button', class: 'g-btn g-btn--ghost', 'aria-expanded': 'true', 'aria-controls': contentId, onclick: () => {
          content.hidden = !content.hidden; collapse.setAttribute('aria-expanded', String(!content.hidden)); collapse.textContent = content.hidden ? '펼치기' : '접기';
        } }, '접기');
        status.className = 'pa-answer-status';
        status.textContent = '';
        answer.setAttribute('aria-labelledby', titleId);
        answer.replaceChildren(el('div', { class: 'pa-answer-head' }, el('h3', { id: titleId, tabindex: '-1' }, 'AI 답변'), status, collapse), content);
        renderDeep(initialDeep || result.deep, initialDeepQuota || result.deepQuota);
        answer.hidden = false;
        status.textContent = duration === null ? '완료' : `완료 · ${Math.floor(duration / 1000)}초`;
        retry.hidden = true; retryNote.hidden = true; retryKind = '';
      }
      function pause(ms) { return new Promise(resolve => { resumePause = resolve; timer = setTimeout(() => { resumePause = null; resolve(); }, ms); }); }
      async function run(fresh) {
        if (busy || !approved || !alive || access === 'denied') return;
        const question = window.PA_ASK.maskResidentId(q.value.trim());
        q.value = question;
        if (fresh && (question.length < 3 || question.length > 1200)) { out.textContent = '질문을 3자 이상, 1,200자 이내로 적어 주세요.'; q.focus(); return; }
        // A second submit of an ambiguous request must also reuse its idempotency key.
        if (fresh && last && retryKind === 'resume' && !retry.hidden && last.question === question) fresh = false;
        if (fresh) last = Object.assign({ question, requestId: uuid(), id: null }, chat && turns.length ? { convId: turns[0], prevIds: turns.slice(-6) } : {});
        if (!last) return;
        busy = true; busyLabel = '답변 받는 중…'; controls(); out.textContent = ''; retry.hidden = true; retryNote.hidden = true;
        updateHistoryMatch();
        if (fresh) { answerGeneration++; clearTimeout(deepTimer); if (chat) beginTurn(last.question); else { const previous = progress; progress = makeProgress(); previous.replaceWith(progress); answer.hidden = true; answer.replaceChildren(); } }
        stage(last.id ? 'searching' : 'queued');
        try {
          await verifySession();
          if (!last.id) {
            const submitted = await api.request('askSubmit', Object.assign({ question: last.question, length: 'normal', requestId: last.requestId }, last.convId ? { convId: last.convId, prevIds: last.prevIds } : {}));
            if (!alive) return;
            last.id = submitted.id; setDraft(false); setQuota(submitted.quota);
          }
          const until = Date.now() + 600000;
          while (alive && Date.now() < until) {
            const pollStart = Date.now();
            const result = await api.request('askStatus', { id: last.id });
            if (!alive) return;
            setQuota(result.quota);
            if (terminalStatus(result.status) === 'done') { renderAnswer(result.result || result, result.deep, result.deepQuota); if (chat) q.value = ''; if (onHistoryChange) onHistoryChange(); return; }
            if (terminalStatus(result.status) === 'error') throw answerFailure(result);
            if (result.status === 'ready') {
              stage('ready', result);
              const written = await api.request('askAnswer', { id: last.id });
              if (!alive) return;
              setQuota(written.quota);
              if (terminalStatus(written.status) === 'error') throw answerFailure(written);
              if (terminalStatus(written.status) === 'done' || written.answer) { renderAnswer(written.result || written, written.deep, written.deepQuota); if (chat) q.value = ''; if (onHistoryChange) onHistoryChange(); return; }
              stage('writing', written); await pause(Math.max(0, 2000 - (Date.now() - pollStart))); continue;
            }
            stage(result.status, result); await pause(Math.max(0, 2000 - (Date.now() - pollStart)));
          }
          if (alive) { const timeout = new Error('아직 처리 중입니다. 결과 다시 확인을 눌러 이어서 확인해 주세요.'); timeout.code = 'timeout'; throw timeout; }
        } catch (e) {
          if (!alive || invalidateAuth(e)) return;
          stopElapsed(); partial.replaceChildren(); partial.hidden = true; thinking.open = false; progress.hidden = true;
          if (e.code === 'ask_forbidden') { out.textContent = ''; lock(); return; }
          out.textContent = e.message;
          if (e.quota) setQuota(e.quota);
          if (e.code === 'daily_limit') { remaining = 0; quota.textContent = limit ? `오늘 ${limit}회 중 0회 남음` : '오늘 질문을 모두 썼습니다'; quota.classList.add('is-empty'); }
          retryKind = ['answer_failed', 'not_found', 'invalid_question'].includes(e.code) ? 'new' : 'resume';
          retry.textContent = retryKind === 'new' ? '새 질문으로 다시 보내기' : last.id ? '기존 결과 확인' : '다시 보내기';
          retryNote.textContent = retryKind === 'new' ? '새 질문으로 보내며 오늘 질문 1회를 씁니다.' : last.id ? '횟수 차감 없음 · 보낸 질문의 답변을 이어서 확인합니다.' : '이미 접수된 질문이면 횟수는 다시 차감되지 않습니다.';
          retry.hidden = ['daily_limit', 'unauthorized', 'forbidden', 'stale_session'].includes(e.code);
          retryNote.hidden = retry.hidden;
        } finally { busy = false; if (alive) { controls(); loadQuota(); } }
      }
      const refreshQuota = () => { if (alive && !busy && document.visibilityState !== 'hidden') loadQuota(); };
      window.addEventListener('focus', refreshQuota);
      document.addEventListener('visibilitychange', refreshQuota);
      let quotaTimer;
      const scheduleQuotaReset = () => {
        const now = Date.now(), kst = new Date(now + 9 * 3600000);
        const midnight = Date.UTC(kst.getUTCFullYear(), kst.getUTCMonth(), kst.getUTCDate() + 1) - 9 * 3600000;
        quotaTimer = setTimeout(() => { refreshQuota(); if (alive) scheduleQuotaReset(); }, midnight - now + 1000);
      };
      scheduleQuotaReset();
      controls(); checkAccess().then(loadQuota);
      return { node, resetChat, openHistory, setRecentHistory, get busy() { return busy; }, dispose() { effectsBusy(false); alive = false; setDraft(false); setRecentHistory([]); answerGeneration++; stopElapsed(); clearTimeout(deepTimer); clearTimeout(timer); clearTimeout(quotaTimer); if (resumePause) resumePause(); window.removeEventListener('focus', refreshQuota); document.removeEventListener('visibilitychange', refreshQuota); api.dispose(); } };
    }
  });
})();
