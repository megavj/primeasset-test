/* /members/me/ 전용. 승인 회원의 질문 기록과 보관함은 각 탭 안에서만 표시한다. */
(function () {
  'use strict';
  const root = document.getElementById('ask-profile-app');
  const U = window.PA_ASK_ACCOUNT;
  if (!root || !U) return;
  const { el, note, button, card, metrics, count, duration } = U;
  let context = null;
  function tabIcon(id) {
    const paths = {
      'account-info': 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1',
      'ask-history': 'M3 11a9 9 0 1 1 2.5 7.2M3 5v6h6m3-4v5l3 2',
      'art-locker': 'M3 8V5a1 1 0 0 1 1-1h5l3 3h8a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Zm0 2h18'
    };
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('class', 'work-icon'); svg.setAttribute('aria-hidden', 'true');
    path.setAttribute('d', paths[id]); svg.append(path);
    return svg;
  }
  const mask = value => window.PA_ASK.maskResidentId(value);
  const answerPlain = value => window.PA_ASK_FORMAT.text(value || '');
  const answerBody = value => { const body = el('div', { class: 'pa-answer-rich' }); body.append(window.PA_ASK_FORMAT.fragment(value || '저장된 답변 없음')); return body; };

  const safeLink = value => { try { const u = new URL(value); return /^https?:$/.test(u.protocol) ? u.href : null; } catch (_) { return null; } };
  const knownCount = value => value == null || value === '' || !Number.isFinite(Number(value)) ? '집계 없음' : count(value) + '건';
  const phoneDigits = value => String(value || '').replace(/\D/g, '');
  const formatPhone = value => {
    const digits = phoneDigits(value);
    return digits.length === 11 ? digits.slice(0, 3) + '-' + digits.slice(3, 7) + '-' + digits.slice(7) : digits.length === 10 ? digits.slice(0, 3) + '-' + digits.slice(3, 6) + '-' + digits.slice(6) : digits;
  };
  // 질문 기록 날짜: 올해는 '11월 30일 오후 2:30', 지난해 이전은 연도까지(한국 시간)
  const seoulYear = value => value.toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric' });
  function shortDate(value) {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '날짜 미확인';
    return d.toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', year: seoulYear(d) === seoulYear(new Date()) ? undefined : 'numeric',
      month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' });
  }
  const loadingNote = text => el('p', { class: 'ask-account-note me-loading' }, text);
  // 빈 상태·오류: 무슨 일인지 한 줄 + 쉬운 설명 + 다음 행동
  function stateBlock(kind, title, detail, ...actions) {
    return el('div', { class: 'me-state', 'data-kind': kind }, el('p', { class: 'me-state-title' }, title), detail ? note(detail) : null,
      actions.filter(Boolean).length ? el('div', { class: 'ask-account-actions' }, ...actions) : null);
  }

  function profileCard(ctx) {
    const p = ctx.profile;
    const status = { active: '승인 완료', pending: '승인 대기', suspended: '이용 정지' }[p.status] || '확인 필요';
    let phoneUnavailable = false;
    const pair = (label, value) => el('div', { class: 'me-pair' }, el('dt', {}, label), el('dd', {}, value));
    // 직접 고칠 수 있는 가입 정보. 고치는 동안에는 이 목록 대신 입력 칸을 보여 준다.
    const summary = el('dl', { class: 'ask-account-profile' });
    // 관리자가 정하는 값과 로그인 계정
    const account = el('dl', { class: 'me-account-list' });
    function draw() {
      summary.hidden = !form.hidden;
      summary.replaceChildren(
        pair('이름', mask(p.name || '미입력')),
        pair('소속 본부', mask(p.branch || '미입력')),
        pair('휴대폰', mask(phoneUnavailable ? '확인하지 못했습니다' : p.phone == null ? '확인 중…' : formatPhone(p.phone) || '미입력')));
      account.replaceChildren(
        pair('승인 상태', el('span', { class: 'ask-profile-state', 'data-status': p.status }, status)),
        pair('등급', mask((p.grade || '미지정') + (p.is_admin ? ' · 관리자' : ''))),
        pair('로그인 계정', mask(p.email || ctx.session.user.email || '미입력')));
    }
    async function loadPhone() {
      if (p.phone != null) return;
      await ctx.verify();
      const response = await ctx.sb.from('members').select('phone').eq('id', ctx.session.user.id).maybeSingle();
      ctx.check();
      if (response.error) throw response.error;
      p.phone = response.data && response.data.phone || '';
      phoneUnavailable = false; draw();
    }
    const message = el('p', { class: 'ask-account-status', role: 'status', 'aria-live': 'polite' });
    const name = el('input', { class: 'ask-account-input', id: 'ask-profile-name', name: 'name', autocomplete: 'name', required: true, maxlength: '60' });
    const branch = el('select', { class: 'ask-account-input', id: 'ask-profile-branch', name: 'organization', autocomplete: 'organization', required: true });
    window.PA_SIGNUP.fillBranches(branch, p.branch);
    // 2026-12-22 이사님 승인: 승인 뒤 소속 본부는 전체 관리자만 바꾼다(서버도 같은 규칙).
    const branchLocked = p.status !== 'pending' && p.is_admin !== true && !!p.branch;
    const lockBranch = () => { if (!branchLocked) return; if (branch.value !== p.branch) { branch.append(el('option', { value: p.branch }, p.branch)); branch.value = p.branch; } branch.disabled = true; };
    lockBranch();
    const phone = el('input', { class: 'ask-account-input', id: 'ask-profile-phone', name: 'tel', type: 'tel', inputmode: 'tel', autocomplete: 'tel', required: true, maxlength: '15' });
    phone.addEventListener('blur', () => { phone.value = formatPhone(phone.value); });
    const consent = el('input', { id: 'ask-profile-consent', type: 'checkbox', required: true });
    const submit = el('button', { type: 'submit', class: 'g-btn g-btn--pri' }, '변경 사항 저장');
    const cancel = button('취소', () => { message.textContent = ''; clearErrors(); setEditing(false); });
    // 입력 오류는 해당 칸 바로 아래에 적고(aria-describedby·aria-invalid) 그 칸으로 초점을 옮긴다. 검사 규칙과 문구는 그대로.
    const hints = { [phone.id]: el('span', { class: 'me-field-hint', id: phone.id + '-hint' }, '숫자만 입력해도 됩니다. 010으로 시작하는 11자리') };
    if (branchLocked) hints[branch.id] = el('span', { class: 'me-field-hint', id: branch.id + '-hint' }, '소속 본부 변경은 전체 관리자에게 요청해 주세요.');
    const errors = new Map([name, branch, phone, consent].map(control => [control, el('span', { class: 'me-field-error', id: control.id + '-error', hidden: true })]));
    function describe(control) {
      const error = errors.get(control);
      const ids = [hints[control.id] ? hints[control.id].id : null, error.hidden ? null : error.id].filter(Boolean);
      if (ids.length) control.setAttribute('aria-describedby', ids.join(' ')); else control.removeAttribute('aria-describedby');
    }
    function clearErrors() { errors.forEach((node, control) => { node.hidden = true; node.textContent = ''; control.removeAttribute('aria-invalid'); describe(control); }); }
    function invalid(control, text) {
      const node = errors.get(control);
      node.textContent = text; node.hidden = false;
      control.setAttribute('aria-invalid', 'true'); describe(control); control.focus();
    }
    [name, branch, phone, consent].forEach(describe);
    const field = (control, label) => el('div', { class: 'ask-account-field' }, el('label', { for: control.id }, label), control, hints[control.id] || null, errors.get(control));
    // 필수 항목 검사는 아래 submit 처리에서 같은 규칙으로 하고, 오류를 칸 아래에 보여 주려고 브라우저 기본 말풍선은 끈다.
    const form = el('form', { class: 'ask-account-form', id: 'ask-profile-form', hidden: true, novalidate: true },
      el('div', { class: 'ask-account-fields' }, field(name, '이름'), field(branch, '소속 본부'), field(phone, '휴대폰 번호')),
      el('div', { class: 'me-consent' },
        el('label', { class: 'ask-account-consent', for: consent.id }, consent, el('span', {}, '[필수] 개인정보 수집·이용에 동의합니다.')),
        el('a', { class: 'me-privacy-link', href: '/privacy/', target: '_blank', rel: 'noopener' }, '개인정보처리방침'),
        errors.get(consent)),
      el('div', { class: 'ask-account-actions' }, submit, cancel));
    const edit = button('내 정보 수정', async () => {
      edit.disabled = true; message.textContent = '';
      try {
        await ctx.verify();
        await loadPhone();
        name.value = p.name || ''; window.PA_SIGNUP.fillBranches(branch, p.branch); lockBranch(); phone.value = formatPhone(p.phone); consent.checked = false;
        clearErrors(); setEditing(true);
      } catch (error) {
        if (error.code !== 'stale_session') message.textContent = '내 정보를 불러오지 못했습니다. 연결을 확인한 뒤 다시 시도해 주세요.';
      } finally { edit.disabled = false; }
    }, true);
    function setEditing(editing) {
      form.hidden = !editing;
      edit.hidden = editing;
      draw();
      (editing ? name : edit).focus();
    }
    draw();
    loadPhone().catch(error => { if (error.code !== 'stale_session') { phoneUnavailable = true; draw(); } });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      clearErrors(); message.textContent = '';
      if (!window.PA_SIGNUP.validName(name.value)) { invalid(name, '이름을 2자 이상 입력해 주세요.'); return; }
      if (!branchLocked && !window.PA_SIGNUP.validBranch(branch.value)) { invalid(branch, '목록에서 소속 본부를 선택해 주세요.'); return; }
      if (!window.PA_SIGNUP.validPhone(phone.value)) { invalid(phone, '010으로 시작하는 휴대폰 번호 11자리를 입력해 주세요.'); return; }
      if (!consent.checked) { invalid(consent, '개인정보 수집·이용 동의를 확인해 주세요.'); return; }
      const values = { p_name: name.value.trim(), p_branch: branch.value.trim(), p_phone: formatPhone(phone.value), p_consent: true };
      const controls = [name, branch, phone, consent, submit, cancel];
      controls.forEach(control => { control.disabled = true; }); submit.textContent = '저장 중…'; message.textContent = '';
      try {
        const session = await ctx.verify();
        // 저장을 누른 계정의 토큰으로 요청을 고정합니다. 처리 중 계정이 바뀌어도 새 계정에 이전 입력을 쓰지 않습니다.
        const response = await ctx.sb.rpc('complete_profile', values).setHeader('Authorization', 'Bearer ' + session.access_token);
        ctx.check();
        if (response.error) throw response.error;
        p.name = values.p_name; p.branch = values.p_branch; p.phone = values.p_phone;
        message.textContent = '내 정보를 저장했습니다.'; setEditing(false);
        window.dispatchEvent(new Event('pa:profile'));
      } catch (error) {
        if (error.code !== 'stale_session') message.textContent = '저장하지 못했습니다. 입력 내용과 연결을 확인한 뒤 다시 시도해 주세요.';
      } finally { controls.forEach(control => { control.disabled = false; }); lockBranch(); submit.textContent = '변경 사항 저장'; }
    });
    const logoutStatus = el('p', { class: 'ask-account-status', role: 'status', 'aria-live': 'polite' });
    const logout = button('로그아웃', async () => {
      logout.disabled = true; logoutStatus.textContent = '';
      try {
        const response = await ctx.sb.auth.signOut();
        if (response.error) throw response.error;
        location.replace('/members/#login');
      } catch (_) { logoutStatus.textContent = '로그아웃하지 못했습니다. 다시 시도해 주세요.'; logout.disabled = false; }
    });
    const groupHead = (title, action, hint) => el('div', { class: 'me-group-head' },
      el('div', {}, el('h3', {}, title), hint ? note(hint) : null), action || null);
    const admin = p.is_admin === true && p.status === 'active';
    return card('계정 정보',
      el('div', { class: 'me-groups' },
        el('div', { class: 'me-group me-group--profile' }, groupHead('가입 정보', edit), form, summary, message),
        el('div', { class: 'me-group me-group--account' },
          groupHead('계정', logout, '등급·승인 상태는 관리자가 정합니다.'), account, logoutStatus)),
      !admin && p.status === 'active' && p.grade === '본부장' ? el('div', { class: 'me-group me-group--admin' }, groupHead('본부장 메뉴'),
        el('div', { class: 'me-links' }, el('a', { class: 'me-link', href: '/members/branch/' }, '우리 본부 관리'))) : null,
      admin ? el('div', { class: 'me-group me-group--admin' }, groupHead('관리자 메뉴'),
        el('div', { class: 'me-links' },
          el('a', { class: 'me-link', href: '/members/admin/' }, '관리자 화면'),
          el('a', { class: 'me-link', href: '/members/admin/ask/' }, 'AI 질문 통계'))) : null);
  }
  // 승인 대기·이용 정지: 지금 상태와 할 수 있는 일을 맨 위에서 먼저 읽게 한다(홈 화면과 같은 말).
  function stateNotice(p) {
    if (p.status === 'pending') {
      return el('section', { class: 'me-notice', 'data-status': 'pending', 'aria-labelledby': 'me-notice-title' },
        el('h2', { id: 'me-notice-title' }, '가입 승인을 기다리고 있습니다'),
        el('p', {}, '관리자가 가입 정보를 확인하고 있습니다. 승인이 완료되면 AI 질문 기록과 보관함을 쓸 수 있습니다. 그동안 인트라넷은 둘러보실 수 있어요.'),
        el('p', {}, '가입 정보가 틀렸다면 아래 [내 정보 수정]에서 고쳐 주세요.'),
        el('div', { class: 'ask-account-actions' }, el('a', { class: 'g-btn g-btn--ghost', href: '/members/#home' }, '인트라넷 둘러보기')));
    }
    if (p.status === 'suspended') {
      // 문의처는 로그인 화면의 '가입·승인 문의'와 같은 카카오 오픈채팅을 쓴다.
      return el('section', { class: 'me-notice', 'data-status': 'suspended', 'aria-labelledby': 'me-notice-title' },
        el('h2', { id: 'me-notice-title' }, '이용이 정지된 계정입니다'),
        el('p', {}, '정지된 동안에는 AI 질문 기록과 보관함을 볼 수 없습니다. 문의는 관리자에게 해 주세요.'),
        el('div', { class: 'ask-account-actions' }, el('a', { class: 'g-btn g-btn--ghost', href: 'https://open.kakao.com/o/sFMF26y', target: '_blank', rel: 'noopener' }, '관리자에게 문의하기 (카카오 오픈채팅)')));
    }
    return null;
  }
  function accessError(ctx, error) {
    if (!['unauthorized', 'forbidden', 'login_required', 'invalid_token', 'expired', 'not_active', 'stale_session'].includes(error.code)) return false;
    if (context === ctx) {
      ctx.dispose(); context = null; document.body.classList.remove('pa-logged');
      U.gate(root, '로그인·이용 권한을 확인해 주세요', '이전 계정의 정보와 답변을 비웠습니다. 다시 로그인하거나 이용 권한을 확인한 뒤 열어 주세요.', boot);
    }
    return true;
  }
  function copyButton(label, action) {
    let timer;
    const control = button(label, async () => {
      const copied = await action();
      clearTimeout(timer);
      control.classList.toggle('is-copied', !!copied);
      control.textContent = copied ? '복사했습니다' : label;
      if (copied) timer = setTimeout(() => {
        control.textContent = label;
        control.classList.remove('is-copied');
      }, 1500);
    });
    control.classList.add('ask-profile-copy');
    control.setAttribute('aria-label', label);
    return control;
  }
  async function copyText(value, status, ctx) {
    try {
      await ctx.verify();
      const text = mask(value);
      if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(text);
      else {
        const focus = document.activeElement, field = el('textarea', { class: 'ask-profile-copy-field', readonly: true }, text);
        document.body.append(field); field.select();
        const copied = document.execCommand('copy'); field.remove(); if (focus && focus.isConnected) focus.focus(); if (!copied) throw new Error('copy_failed');
      }
      ctx.check();
      status.replaceChildren(el('span', { class: 'ask-profile-copy-announcement' }, '복사했습니다.'));
      return true;
    } catch (error) { if (!accessError(ctx, error)) status.textContent = '복사하지 못했습니다. 내용을 선택하여 복사해 주세요.'; }
  }
  // 목록에는 '답변 완료'가 아닌 경우만 상태를 붙인다(대부분이 완료라 매 줄 반복하면 읽기 어렵다).
  function resultLabel(item) {
    if (['error', 'failed'].includes(item.status)) return ['처리 실패', 'danger'];
    if (['done', 'completed'].includes(item.status)) return item.noEvidence === true ? ['자료 없음', 'wait'] : null;
    return ['처리 중', 'wait'];
  }
  function recentQuestion(ctx, item, index) {
    const completed = ['done', 'completed'].includes(item.status);
    const status = el('p', { class: 'ask-account-status', role: 'status', 'aria-live': 'polite' });
    const detail = el('div', { class: 'ask-profile-answer', id: 'ask-profile-answer-' + index, hidden: true });
    let cached = null, loading = false;
    const open = button(completed ? '답변 다시 보기' : '진행 상태 확인', () => load(false));
    open.classList.add('me-toggle');
    open.setAttribute('aria-controls', detail.id); open.setAttribute('aria-expanded', 'false');
    const actions = el('div', { class: 'ask-account-actions' }, open);
    let copy;
    function enableCopy() {
      if (copy) return;
      copy = copyButton('답변 복사', () => load(true));
      actions.append(copy);
    }
    if (completed) enableCopy();
    const meta = el('small', { class: 'me-meta' });
    function drawMeta() {
      const when = new Date(item.createdAt);
      const time = el('time', Number.isNaN(when.getTime()) ? {} : { datetime: when.toISOString() }, shortDate(item.createdAt));
      const result = resultLabel(item);
      meta.replaceChildren(time, ' · ' + mask(item.category || '미분류'),
        result ? el('span', { class: 'me-result', 'data-tone': result[1] }, result[0]) : '');
    }
    drawMeta();
    function render(result) {
      const sources = Array.isArray(result.sources) ? result.sources : [];
      const sourceStatus = el('p', { class: 'ask-account-status', role: 'status', 'aria-live': 'polite' });
      const refs = sources.map((source, i) => `${i + 1}. ${source.title || '참고 자료'}${source.page ? ' · ' + source.page + '쪽' : ''}${safeLink(source.url) ? '\n' + safeLink(source.url) : ''}`).join('\n');
      detail.replaceChildren(el('div', { class: 'me-answer-body' }, el('h4', {}, '저장된 답변'), answerBody(result.answer)),
        el('div', { class: 'me-evidence' }, el('h4', {}, '근거 자료 (' + sources.length + ')'), sources.length ? el('ol', { class: 'ask-profile-sources' }, sources.map(source => {
          const title = mask((source.title || '참고 자료') + (source.page ? ' · ' + source.page + '쪽' : ''));
          const url = safeLink(source.url);
          return el('li', {}, url ? el('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, title + ' · 새 창 ↗') : title);
        })) : note('저장된 근거 자료가 없습니다.'),
        el('div', { class: 'ask-account-actions' }, copyButton('근거 포함 복사', () => copyText(answerPlain(result.answer) + '\n\n근거 자료\n' + (refs || '근거 자료 없음'), sourceStatus, ctx))),
        sourceStatus,
        note('내용은 원문과 함께 확인해 주세요.')));
      if (false && result.deep && result.deep.status) {  // 2026-11-07 다시답변 화면 제거
        const d = result.deep;
        detail.append(el('h4', {}, '더 깊게 다시 답변'), d.status === 'done' ? answerBody(d.answer) : note(d.status === 'error' ? '다시 답변을 만들지 못했습니다' : '더 깊게 다시 답변하고 있습니다(1~3분)'));
        if (d.status === 'done') detail.append(note('위 첫 답변과 같은 근거 자료를 사용했습니다.'), copyButton('다시 답변 복사', () => copyText(answerPlain(d.answer), sourceStatus, ctx)));
      }

    }
    async function load(copyOnly) {
      if (loading) return;
      if (!copyOnly && cached && !detail.hidden) {
        detail.hidden = true; open.setAttribute('aria-expanded', 'false'); open.textContent = '답변 다시 보기'; return;
      }
      loading = true; open.disabled = true; if (copy) copy.disabled = true; status.textContent = '저장된 결과를 확인하는 중…';
      try {
        await ctx.verify();
        if (!cached || (cached.deep && ['queued', 'writing'].includes(cached.deep.status))) {
          // Read-only path: never submit a new question or call askAnswer here.
          const response = await ctx.client.request('askStatus', { id: item.id });
          ctx.check();
          if (response.status !== 'done' && response.status !== 'completed') {
            status.textContent = response.status === 'error' || response.status === 'failed'
              ? '처리 실패 · ' + mask(response.message || '답변을 완성하지 못했습니다.')
              : response.status === 'ready' ? '자료 검색을 마쳤습니다. 저장된 답변이 아직 없습니다.'
              : '아직 처리 중입니다. 잠시 후 다시 확인해 주세요.';
            return;
          }
          cached = Object.assign({}, response.result || response, { deep: response.deep });
          item.status = 'done'; item.noEvidence = typeof cached.noEvidence === 'boolean' ? cached.noEvidence : null;
          drawMeta();
          render(cached);
          enableCopy();
        }
        ctx.check();
        if (copyOnly) return await copyText(answerPlain(cached.answer), status, ctx);
        else { detail.hidden = false; open.textContent = '답변 접기'; open.setAttribute('aria-expanded', 'true'); status.textContent = ''; }
      } catch (error) {
        if (!accessError(ctx, error)) status.textContent = mask(error.message && /[가-힣]/.test(error.message) ? error.message : '저장된 답변을 불러오지 못했습니다. 다시 확인해 주세요.');
      } finally { loading = false; open.disabled = false; if (copy) copy.disabled = false; }
    }
    return el('li', {}, el('p', { class: 'ask-profile-question' }, mask(item.question || '질문 내용 없음')), meta,
      actions, status, detail);
  }
  // 이미 표시한 질문과 분야만 찾는다. 답변을 조회하거나 검색어를 저장하지 않는다.
  function historyList(ctx, recent) {
    if (!recent.length) return [el('div', { class: 'me-state', 'data-kind': 'empty' },
      note('아직 질문 기록이 없습니다. 인트라넷에서 첫 질문을 남겨 보세요.'))];
    const rows = recent.map((item, index) => recentQuestion(ctx, item, index));
    const list = el('ol', { class: 'ask-account-questions', id: 'me-questions' }, rows);
    // 2026-12-30 이사님 지시: 처음에는 10개, [더 보기]를 누를 때마다 10개씩 지난 질문을 펼친다. 찾기는 펼치지 않은 질문까지 모두 찾는다.
    const STEP = 10;
    let shown = STEP;
    const more = button('더 보기', () => {
      const first = shown; shown += STEP; page();
      const next = rows[first] && rows[first].querySelector('button'); if (next) next.focus({ preventScroll: true });
    });
    more.setAttribute('aria-controls', list.id);
    const moreBox = el('div', { class: 'ask-account-actions me-history-more' }, more);
    function page() {
      rows.forEach((row, i) => { row.hidden = i >= shown; });
      moreBox.hidden = rows.length <= shown;
      more.textContent = '더 보기 (남은 질문 ' + (rows.length - shown) + '개)';
    }
    page();
    const bar = el('div', { class: 'me-history-bar' }, note('저장된 답변은 다시 보거나 복사해도 질문 횟수가 줄지 않습니다.'));
    if (rows.length === 1) return [bar, list];
    const search = el('input', { type: 'search', class: 'ask-account-input pa-in work-search', autocomplete: 'off',
      placeholder: '최근 질문 찾기 (질문·분야)', 'aria-label': '최근 질문 찾기', 'aria-controls': list.id, enterkeyhint: 'search' });
    const status = el('p', { class: 'ask-account-status', role: 'status' });
    const norm = text => text.toLocaleLowerCase('ko-KR').replace(/\s/g, '');
    const keys = recent.map(item => norm(mask(item.question || '질문 내용 없음') + ' ' + mask(item.category || '미분류')));
    search.addEventListener('input', () => {
      const terms = search.value.split(/\s+/).filter(Boolean).map(norm);
      if (!terms.length) { page(); list.hidden = false; status.textContent = ''; return; }
      moreBox.hidden = true;
      let found = 0;
      rows.forEach((row, i) => {
        row.hidden = !terms.every(term => keys[i].includes(term));
        if (!row.hidden) found++;
      });
      list.hidden = !found;
      status.textContent = found ? '질문 ' + found + '개 찾음' : '찾는 질문이 없습니다. 검색어를 바꿔 보세요.';
    });
    bar.append(search);
    return [bar, status, list, moreBox];
  }
  async function loadStats(ctx, container) {
    if (ctx.profile.status !== 'active') { container.replaceChildren(note('가입 승인이 완료되면 AI 질문 기록을 볼 수 있습니다.')); return; }
    container.setAttribute('aria-busy', 'true'); container.replaceChildren(loadingNote('질문 기록을 불러오고 있습니다…'));
    try {
      // 연결한 계정에 묶인 Ask 클라이언트가 요청 직전 현재 세션과 토큰을 확인한다.
      ctx.check();
      const response = await ctx.client.request('askMyStats', { recentLimit: 1000 });
      ctx.check();
      const stats = response.stats;
      if (!stats || typeof stats !== 'object') throw new Error('invalid_stats');
      let quota = response.quota;
      if (!quota) {
        try { quota = (await ctx.client.request('askQuota', {})).quota; }
        catch (error) { if (accessError(ctx, error)) return; }
        ctx.check();
      }
      quota ||= {};
      const quotaKnown = quota.remaining != null && quota.remaining !== '' && Number.isFinite(Number(quota.remaining));
      const canAsk = quota.allowed !== false && (quota.exempt === true || (quotaKnown && Number(quota.remaining) > 0));
      const recent = Array.isArray(stats.recent) ? stats.recent : [];
      const results = stats.resultCounts || {};
      const feedback = stats.feedback || {};
      const samples = stats.responseSampleCount;
      const average = Number(samples) > 0 && stats.avgResponseMs != null ? duration(stats.avgResponseMs) : '집계 없음';
      // 홈 질문창의 '오늘 5회 중 3회 남음'과 같은 말로 남은 횟수를 적는다.
      const quotaLine = quota.allowed === false ? '현재 등급에서는 AI 질문을 이용할 수 없습니다. 이용 범위는 관리자가 등급에 따라 정합니다.'
        : quota.exempt === true ? '관리자 계정 · 질문 횟수 제한 없음'
        : quotaKnown && Number(quota.remaining) === 0 ? '오늘 질문을 모두 썼습니다 · 자정에 초기화'
        : quotaKnown ? '오늘 ' + (Number(quota.limit) > 0 ? count(quota.limit) + '회 중 ' : '') + count(quota.remaining) + '회 남음 · 자정에 초기화'
        : '남은 질문 수를 확인하지 못했습니다.' + (Number(quota.limit) > 0 ? ' 하루 ' + count(quota.limit) + '회' : '') + ' · 자정에 초기화';
      // 기록이 하나도 없으면 0건뿐인 통계 접기 칸은 보이지 않는다.
      const details = recent.length || Number(stats.total) > 0 ? el('div', { class: 'ask-profile-details', id: 'me-stats', hidden: true },
        metrics([['총 질문 수', knownCount(stats.total)], ['이번 달', knownCount(stats.month)], ['평균 응답 시간', average]]),
        note(samples == null ? '응답 시간 표본 수를 확인하지 못했습니다.' : '완료 중 응답 시간이 기록된 ' + count(samples) + '건 기준'),
        metrics([['처리 중', knownCount(results.processing)], ['답변 완료', knownCount(results.answered)], ['자료 없음', knownCount(results.noEvidence)], ['처리 실패', knownCount(results.failed)]]),
        note('답변 완료는 정답을 보장하지 않습니다.' + (Number(results.unknown) > 0 ? ' 자료 여부 미확인 ' + count(results.unknown) + '건은 별도로 보관합니다.' : '')),
        el('h3', {}, '분야별 질문'), U.categoryTable(stats)) : null;
      const toggle = details && el('button', { type: 'button', class: 'me-toggle me-stats-toggle',
        'aria-expanded': 'false', 'aria-controls': details.id, onclick: () => {
          details.hidden = !details.hidden;
          toggle.setAttribute('aria-expanded', String(!details.hidden));
          toggle.textContent = details.hidden ? '상세 통계 펼쳐 보기' : '상세 통계 접기';
        } }, '상세 통계 펼쳐 보기');
      container.replaceChildren(
        el('div', { class: 'ask-profile-section-heading' },
          el('div', { class: 'me-heading-text' },
            el('div', { class: 'me-history-title' }, el('h3', {}, '최근 질문'), toggle), el('p', { class: 'me-quota' }, quotaLine)),
          el('div', { class: 'ask-account-actions' }, button('기록 새로고침', () => loadStats(ctx, container)),
            canAsk ? el('a', { class: 'g-btn g-btn--pri', href: '/members/#home' }, '새로 질문하기') : null)),
        ...[details, ...historyList(ctx, recent)].filter(Boolean));
    } catch (error) {
      if (accessError(ctx, error)) return;
      const detail = error.message && /[가-힣]/.test(error.message) && !/불러오지 못했/.test(error.message)
        ? mask(error.message) : '인터넷 연결을 확인한 뒤 [다시 불러오기]를 눌러 주세요. 계속 안 되면 잠시 후 다시 열어 주세요.';
      container.replaceChildren(stateBlock('error', '질문 기록을 불러오지 못했습니다', detail, button('다시 불러오기', () => loadStats(ctx, container))));
    } finally { container.removeAttribute('aria-busy'); }
  }
  async function boot() {
    if (context) { context.dispose(); context = null; }
    try {
      context = await U.connect(root, false);
      if (!context) return;
      root.removeAttribute('aria-busy'); root.classList.add('ask-account-stack');
      const pCard = profileCard(context); pCard.id = 'account-info';
      const panes = [['account-info', '계정 정보', pCard]];
      // 질문 기록·보관함은 승인 회원만 쓸 수 있다(승인 대기·정지는 안내만 보이고 질문 기록 조회를 하지 않던 기존 동작 그대로).
      if (context.profile.status === 'active') {
        const body = el('div', { class: 'me-history' }, loadingNote('질문 기록을 불러오고 있습니다…'));
        const qCard = card('내 AI 질문 기록', body); qCard.id = 'ask-history';
        panes.push(['ask-history', '질문 기록', qCard]);
        loadStats(context, body);
        // TASK-ART: 작성글모음에서 보관한 글(내 글 보관함). 쓸 수 없는 등급이고 보관한 글도 없으면 칸이 스스로 숨는다.
        if (window.PA_ART_LOCKER) panes.push(['art-locker', '내 보관함', window.PA_ART_LOCKER.mount(context)]);
      }
      // 주소 해시와 선택한 탭에 맞는 내용만 보여준다.
      const tabs = el('div', { class: 'me-tabs work-tabs', role: 'tablist', 'aria-label': '내 정보 메뉴' });
      // 2026-12-21 기능검수 11번: 탭을 바꾸면 방문 기록에 남겨(pushState) '뒤로가기'로 앞 탭에 돌아온다.
      //   처음 열 때와 같은 탭을 다시 누를 때는 기록을 늘리지 않고 주소만 맞춘다(replaceState).
      let shown = null;
      const show = (id, push) => {
        const live = panes.filter(([, , n]) => n.isConnected);
        if (!live.length) return;
        if (!live.some(([k]) => k === id)) id = live[0][0];
        panes.forEach(([k, , n]) => { n.hidden = k !== id; });
        tabs.querySelectorAll('[role=tab]').forEach((b) => { const on = b.dataset.pane === id; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
        const changed = shown !== null && shown !== id;
        shown = id;
        if (push && location.hash !== '#' + id) history[changed ? 'pushState' : 'replaceState'](null, '', '#' + id);
        // 긴 목록 중간에서 고정 탭을 눌러도 새 칸의 첫 동작이 보이게 한다.
        if (push && root.getBoundingClientRect().top < tabs.getBoundingClientRect().top)
          window.scrollTo({ top: 0, behavior: 'instant' });
      };
      const tabbed = panes.length > 1;
      panes.forEach(([k, label, n]) => {
        const b = el('button', { type: 'button', role: 'tab', class: 'me-tab', id: 'me-tab-' + k, 'data-pane': k, 'aria-controls': k }, tabIcon(k), label);
        if (tabbed) { n.setAttribute('role', 'tabpanel'); n.setAttribute('aria-labelledby', b.id); }
        b.addEventListener('click', () => show(k, true));
        tabs.append(b);
      });
      tabs.addEventListener('keydown', (e) => {
        if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
        const bs = [...tabs.querySelectorAll('[role=tab]:not([hidden])')], i = bs.indexOf(document.activeElement);
        if (i < 0) return;
        e.preventDefault();
        const nb = bs[e.key === 'Home' ? 0 : e.key === 'End' ? bs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length];
        nb.focus(); nb.click();
      });
      root.replaceChildren(...[stateNotice(context.profile), tabbed ? tabs : null, ...panes.map(([, , n]) => n)].filter(Boolean));
      show((location.hash || '').slice(1), false);
      if (!tabbed) return;
      const onHash = () => show(location.hash.slice(1), false);
      window.addEventListener('hashchange', onHash);
      window.addEventListener('popstate', onHash); // 뒤로·앞으로 가기: 주소의 탭을 다시 보여 준다(기록은 늘리지 않음)
      // 보관함 칸이 스스로 숨으면(쓸 수 없는 등급) 탭도 숨긴다
      const observer = new MutationObserver(() => {
        if (!tabs.isConnected) {
          window.removeEventListener('hashchange', onHash);
          window.removeEventListener('popstate', onHash);
          observer.disconnect();
          return;
        }
        panes.forEach(([k, , n]) => {
          if (!n.isConnected) tabs.querySelector(`[data-pane="${k}"]`)?.remove();
        });
        if (!tabs.querySelector('[aria-selected=true]')) show('account-info', false);
      });
      observer.observe(root, { childList: true });
    } catch (error) { U.gate(root, '내 정보를 불러오지 못했습니다', error.message || '연결을 확인한 뒤 다시 시도해 주세요.', boot); }
  }
  boot();
})();
