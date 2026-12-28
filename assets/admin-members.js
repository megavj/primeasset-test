/* TASK-ADM 회원 관리(2026-11-09). 많은 인원을 다루기 위한 화면: 한 칸 통합 검색(입력하는 대로), 빠른 필터, 정렬,
   여러 명 선택 후 한 번에 등급 변경·이용 정지·정지 풀기(확인창), 회원을 누르면 옆 상세 창(휴대폰은 전체 화면),
   엑셀(CSV, 한글 깨짐 없게 BOM) 내려받기와 개인정보 주의 안내. 필터·정렬·쪽 번호는 주소(#members?…)에 남긴다(검색어·회원 정보는 남기지 않음).
   저장은 기존 회원 표(members)·확인 규칙(checkedUpdate)을 그대로 쓴다. 최근 접속은 admin_member_activity, AI 사용량은 AI 질문 서버의 관리자 전용 요청.
   2026-12-10 화면 개선(이사님 승인 '11-1'): 숫자 요약 = 빠른 필터, 표는 이름·본부·등급·상태·최근 접속·가입일 한 줄씩(휴대폰은 카드),
   상태는 점 + 글자, 상세 창 맨 위에 등급·상태 바꾸기, 등급을 바꾸기 전에 메뉴·AI 질문 변화를 미리 보여 줌, 확인 창 문구 정리.
   서버로 보내는 요청(표·값·조건)·권한·확인 절차(확인 창·위험 버튼 길게 누르기)는 그대로다. 모양은 admin-members-refresh.css.
   2026-12-28 이사님 승인: 목록에 연락처 표시(휴대폰은 누르면 전화), 본부 고르기, 본부별로 묶기(제목을 누르면 접고 펼침, 묶을 때는 쪽을 나누지 않음). */
(function () {
  'use strict';
  const DAY = 86400000, RECENT_DAYS = 30, DORMANT_DAYS = 30, PAGE = 50;
  // 앞 다섯 칸 = 전체와 상태 네 가지(합치면 전체), 뒤 세 칸 = 추려 보기
  const CHIPS = [['', '전체'], ['active', '사용 중'], ['pending', '승인 대기'], ['incomplete', '정보 미입력'], ['suspended', '정지'], ['dormant', '오래 미접속'], ['recent', '최근 가입'], ['admin', '관리자']];
  const CHIP_HELP = { active: '현재 인트라넷을 사용할 수 있는 회원', pending: '가입 정보를 모두 넣고 승인을 기다리는 회원', incomplete: '가입 정보를 아직 완성하지 않아 승인할 수 없는 회원', recent: `최근 ${RECENT_DAYS}일 안에 가입한 회원`, dormant: `사용 중이지만 ${DORMANT_DAYS}일 넘게 접속하지 않은(또는 접속 기록이 없는) 회원`, admin: '관리자 권한이 있는 회원', suspended: '이용을 정지한 회원' };
  const SORTS = [['joined-desc', '가입일 · 최신순'], ['joined-asc', '가입일 · 오래된순'], ['name-asc', '이름 · 가나다순'], ['name-desc', '이름 · 가나다 역순'], ['seen-desc', '접속일 · 최신순'], ['seen-asc', '접속일 · 오래된순']];
  const STATE_NAMES = { active: '사용 중', pending: '승인 대기', incomplete: '정보 미입력', suspended: '정지', dormant: '오래 미접속' };
  let activity = null, activityAt = null, activityError = false, activityRequest = null, activityVersion = 0;
  let usage = null, usageState = 'idle', usageAt = null, usageRequest = null, lastBulk = null, urlRead = false;
  function withDeadline(work) {
    let timer;
    return Promise.race([
      Promise.resolve().then(work),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('timeout')), 15000); })
    ]).finally(() => clearTimeout(timer));
  }
  // 받침에 맞춘 조사: 설계사로 · 본부장으로 · 가입일로(ㄹ 받침은 '로')
  const ro = word => { const c = String(word || '').trim().slice(-1).charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 ? (c % 28 === 0 || c % 28 === 8 ? '로' : '으로') : '(으)로'; };
  // 선형 아이콘(16px, 글자색). 뜻은 옆 글자·aria-label이 전한다.
  const SVG = 'http://www.w3.org/2000/svg';
  const ICON = { up: 'M8 12.5v-9M4.5 7 8 3.5 11.5 7', down: 'M8 3.5v9M4.5 9 8 12.5 11.5 9', next: 'M6 3.5 10.5 8 6 12.5' };
  function icon(d, cls) {
    const svg = document.createElementNS(SVG, 'svg'), path = document.createElementNS(SVG, 'path');
    svg.setAttribute('viewBox', '0 0 16 16'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    svg.setAttribute('class', 'adm-mm-icon' + (cls ? ' ' + cls : '')); path.setAttribute('d', d); svg.append(path);
    return svg;
  }

  window.PA_ADMIN_MEMBERS = function (ctx) {
    const { sb, S, el, button, input, empty, toast, mutate, num, gname, filters, profileComplete, approvable, checkedUpdate, setDirty, go } = ctx;
    const media = window.matchMedia('(max-width: 800px)');
    const valid = t => t && !Number.isNaN(Date.parse(t));
    // 목록: 올해는 '12월 8일', 그 전 해는 '2025년 11월 5일'
    const fmtDate = t => { if (!valid(t)) return '—'; const d = new Date(t); return d.toLocaleDateString('ko-KR', d.getFullYear() === new Date().getFullYear() ? { month: 'long', day: 'numeric' } : { year: 'numeric', month: 'long', day: 'numeric' }); };
    // 상세 창: '2026년 12월 8일 오전 11:15'
    const fmtLong = t => valid(t) ? new Date(t).toLocaleString('ko-KR', { dateStyle: 'long', timeStyle: 'short' }) : '—';
    // 엑셀(CSV) 칸의 날짜 형식은 예전 그대로
    const fmtTime = t => valid(t) ? new Date(t).toLocaleString('ko-KR', { dateStyle: 'short', timeStyle: 'short' }) : '—';
    const ago = t => {
      if (!t || Number.isNaN(Date.parse(t))) return '기록 없음';
      const d = Math.floor((Date.now() - Date.parse(t)) / DAY);
      return d <= 0 ? '오늘' : d === 1 ? '어제' : d < 30 ? `${d}일 전` : d < 365 ? `${Math.floor(d / 30)}개월 전` : `${Math.floor(d / 365)}년 전`;
    };
    const stateOf = m => m.status === 'suspended' ? ['suspended', '정지'] : m.status === 'active' ? ['active', '사용 중'] : (m.status === 'pending' && (approvable || profileComplete)(m)) ? ['pending', '승인 대기'] : ['incomplete', '정보 미입력'];
    const seen = m => activity && activity.get(m.id) || null;
    const isMe = m => !!(S.profile && m.email && m.email === S.profile.email);
    const match = {
      '': () => true,
      active: m => m.status === 'active',
      pending: m => stateOf(m)[0] === 'pending',
      incomplete: m => stateOf(m)[0] === 'incomplete',
      recent: m => m.created_at && Date.now() - Date.parse(m.created_at) <= RECENT_DAYS * DAY,
      dormant: m => m.status === 'active' && activity && (!seen(m) || Date.now() - Date.parse(seen(m)) > DORMANT_DAYS * DAY),
      admin: m => !!m.is_admin,
      suspended: m => m.status === 'suspended'
    };
    const NO_BRANCH = '본부 미입력';
    const branchOf = m => String(m.branch || '').trim() || NO_BRANCH;
    // 본부 번호순, 번호 없는 소속은 그다음, 미입력은 맨 아래
    const branchRank = b => b === NO_BRANCH ? Infinity : /^\d+/.test(b) ? parseInt(b, 10) : 1e9;
    const byBranch = (a, b) => { const x = branchRank(a), y = branchRank(b); return x === y ? a.localeCompare(b, 'ko-KR') : x < y ? -1 : 1; };
    const dormant = m => !!(activity && match.dormant(m));
    const norm = v => String(v || '').toLocaleLowerCase('ko-KR').replace(/\s/g, '');
    const phone = v => { const d = String(v || '').replace(/\D/g, ''); return d.length === 11 ? `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}` : (v || ''); };
    // 줄 아무 곳이나 눌러도 상세 창(선택 칸·버튼·링크를 누른 경우는 제외)
    const rowOpen = (m, open) => e => { if (!String(window.getSelection?.() || '') && !e.target.closest('input,label,button,a,select,textarea')) open(m); };
    const hit = (q, m) => !q || norm([m.name, m.email, m.branch, m.memo, m.phone].join(' ')).includes(q);
    // 상태 표시: 점 + 글자(색은 사용 중·승인 대기·정지만, 정보 미입력·오래 미접속은 중립색)
    const dot = kind => el('span', { class: 'adm-mm-dot adm-mm-dot--' + kind, 'aria-hidden': 'true' });
    const mark = (kind, text) => el('span', { class: 'adm-mm-state adm-mm-state--' + kind }, dot(kind), text || STATE_NAMES[kind]);
    const stateMark = st => mark(st[0], st[1]);

    // 주소(#members?보기=…) ↔ 화면 상태. 검색어는 개인정보가 섞일 수 있어 주소에 남기지 않는다.
    function readUrl(f) {
      const qs = location.hash.split('?')[1]; if (!qs) return;
      const p = new URLSearchParams(qs);
      if (CHIPS.some(c => c[0] === p.get('filter'))) f.status = p.get('filter');
      if (SORTS.some(s => s[0] === p.get('sort'))) f.sort = p.get('sort');
      if (/^\d+$/.test(p.get('grade') || '') && S.grades.some(g => String(g.id) === p.get('grade'))) f.grade = p.get('grade');
      if (S.members.some(m => branchOf(m) === p.get('branch'))) f.branch = p.get('branch');
      if (p.get('group') === 'branch') f.group = true;
      if (/^\d+$/.test(p.get('page') || '')) f.page = Math.max(1, +p.get('page'));
    }
    function writeUrl(f) {
      const p = new URLSearchParams();
      if (f.status) p.set('filter', f.status);
      if (f.branch) p.set('branch', f.branch);
      if (f.group) p.set('group', 'branch');
      if (f.grade) p.set('grade', f.grade);
      if (f.sort && f.sort !== 'joined-desc') p.set('sort', f.sort);
      if (f.page > 1) p.set('page', String(f.page));
      const next = '#members' + (p.toString() ? '?' + p : '');
      if (location.hash !== next) history.replaceState(null, '', next);
    }

    async function loadActivity(redraw, force) {
      if (!force && activityAt === S.loadedAt && (activity || activityError)) return;
      if (!force && activityAt === S.loadedAt && activityRequest) { await activityRequest; redraw(); return; }
      const version = ++activityVersion;
      activityAt = S.loadedAt; activity = null; activityError = false;
      activityRequest = (async () => {
        try {
          const r = await withDeadline(() => sb.rpc('admin_member_activity')); if (r.error) throw r.error;
          if (version !== activityVersion) return;
          activity = new Map((r.data || []).map(x => [x.member_id, x.last_seen])); activityError = false;
        } catch (_) { if (version === activityVersion) { activity = null; activityError = true; } }
        finally { if (version === activityVersion) activityRequest = null; }
      })();
      await activityRequest;
      redraw();
    }
    async function loadUsage(force) {
      if (usageRequest) return usageRequest;
      if (!force && usageState === 'ok' && usageAt && Date.now() - usageAt < 120000) return;
      const client = ctx.askClient(); if (!client) { usageState = 'error'; return; }
      usageState = 'loading';
      usageRequest = (async () => {
        try {
          const r = await withDeadline(() => client.request('askAdminUsage', {}));
          usage = { day: r.day, users: new Map((r.users || []).map(u => [u.memberId, u])) }; usageState = 'ok'; usageAt = Date.now();
        } catch (_) { usageState = 'error'; }
        finally { usageRequest = null; }
      })();
      return usageRequest;
    }

    // 회원 등급으로 볼 수 있는 메뉴(회원 화면에 보이는 메뉴만). 관리자는 모두. gradeId를 주면 그 등급일 때(바꾸기 전 미리 보기).
    function menusFor(m, gradeId = m.grade_id) {
      const visible = S.resources.filter(r => r.active && r.kind !== 'ai'); // TASK-MENU: 숨김·지운 메뉴는 DB 상태로만 가림
      const ai = S.resources.find(r => r.kind === 'ai');
      const allowed = r => m.is_admin || S.perms.has(gradeId + ':' + r.id);
      const grade = S.grades.find(g => g.id === gradeId);
      return { open: visible.filter(allowed), total: visible.length, ai: !!(ai && ai.active && allowed(ai)), limit: grade ? Number(grade.ask_daily_limit ?? 20) : 20 };
    }
    // 등급을 바꾸면 달라지는 것(이미 받아 온 메뉴 권한표로만 계산, 서버 요청 없음)
    function impact(m, to) {
      const now = menusFor(m), next = menusFor(m, to);
      const lost = now.open.filter(r => !next.open.some(x => x.id === r.id)).map(r => r.name);
      const gained = next.open.filter(r => !now.open.some(x => x.id === r.id)).map(r => r.name);
      const aiNow = now.ai ? `하루 ${num(now.limit)}회` : '꺼짐', aiNext = next.ai ? `하루 ${num(next.limit)}회` : '꺼짐';
      return { lost, gained, aiNow, aiNext, aiChanged: aiNow !== aiNext, down: lost.length > 0 || (now.ai && (!next.ai || next.limit < now.limit)) };
    }
    const effectText = e => [e.lost.length ? '닫히는 메뉴: ' + e.lost.join(', ') : '', e.gained.length ? '새로 열리는 메뉴: ' + e.gained.join(', ') : '',
      e.aiChanged ? `AI 질문 ${e.aiNow} → ${e.aiNext}` : ''].filter(Boolean).join(' · ');
    function gradeConfirm(m, to) {
      const e = impact(m, to), lines = [`${m.name || m.email} 님의 등급을 바꿀까요?`, '', `${gname(m.grade_id)} → ${gname(to)}`];
      if (e.lost.length) lines.push('볼 수 없게 되는 메뉴: ' + e.lost.join(', '));
      if (e.gained.length) lines.push('새로 볼 수 있는 메뉴: ' + e.gained.join(', '));
      if (e.aiChanged) lines.push(`AI 질문: ${e.aiNow} → ${e.aiNext}`);
      if (!e.lost.length && !e.gained.length && !e.aiChanged) lines.push('볼 수 있는 메뉴와 AI 질문 횟수는 그대로입니다.');
      lines.push('', e.down ? '이용할 수 있는 범위가 줄어듭니다. 확인을 누르면 바로 적용됩니다.' : '확인을 누르면 바로 적용됩니다.');
      return lines.join('\n');
    }

    function csvDownload(list, withMemo) {
      // 내려받은 기록(누가·언제·몇 명)을 먼저 보낸다. 기록이 실패해도 내려받기는 진행.
      sb.rpc('log_admin_export', { p_kind: withMemo ? 'members_csv_memo' : 'members_csv', p_count: list.length }).then(() => {}, () => {});
      const cell = value => { let t = String(value ?? ''); if (/^[\t\r\n]/.test(t) || /^[\s\u0000-\u001f]*[=+\-@]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; };
      const heads = ['이름', '소속', '휴대폰', '이메일', '등급', '상태', '관리자', '가입일', '승인일', '최근 접속', '정지 사유', ...(withMemo ? ['관리 메모'] : [])];
      const rows = list.map(m => [m.name, m.branch, phone(m.phone), m.email, gname(m.grade_id), stateOf(m)[1], m.is_admin ? '예' : '', fmtTime(m.created_at), fmtTime(m.approved_at), seen(m) ? fmtTime(seen(m)) : '', m.suspend_reason, ...(withMemo ? [m.memo] : [])]);
      const text = '﻿' + [heads, ...rows].map(r => r.map(cell).join(',')).join('\r\n');
      const url = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
      const a = el('a', { href: url, download: `회원목록_${new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' })}.csv`, hidden: '' });
      document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    // 확인 창. 처음 초점은 첫 입력 칸, 입력 칸이 없으면 [취소](autofocus)로 간다.
    function dialog(title, ...kids) {
      const previous = document.activeElement;
      const d = el('dialog', { class: 'adm-dialog adm-mm-dialog', 'aria-labelledby': 'adm-dlg-title' }, el('h3', { id: 'adm-dlg-title' }, title), ...kids);
      const close = () => { if (d.open) d.close(); d.remove(); if (previous?.isConnected) previous.focus(); };
      d.addEventListener('cancel', e => { e.preventDefault(); close(); });
      document.body.append(d);
      if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
      return { d, close };
    }
    const nameList = list => { const names = list.map(m => m.name || m.email || '회원'); return names.slice(0, 10).join(', ') + (names.length > 10 ? ` 외 ${names.length - 10}명` : ''); };
    const countByGrade = rows => [...new Set(rows.map(r => r[1]))].map(id => `${gname(id)} ${num(rows.filter(r => r[1] === id).length)}명`).join(', ');

    function members() {
      const f = filters.members;
      if (!f.sort) f.sort = 'joined-desc';
      if (!urlRead) { urlRead = true; readUrl(f); }
      const selected = new Set(), closed = f.closed || (f.closed = new Set()); // closed: 묶어 볼 때 접어 둔 본부(저장 뒤 다시 그려도 유지)
      let detailOpen = null;
      let searchTimer = null, composing = false;
      const root = el('div', { class: 'adm-stack adm-mm' });
      const status = el('p', { class: 'adm-mm-result', id: 'adm-mm-result-status', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' });
      const helpLine = el('p', { class: 'adm-note adm-mm-help', hidden: '' });
      const listBox = el('div', { class: 'adm-mm-list', id: 'adm-mm-results', 'aria-describedby': 'adm-mm-result-status' });
      const activityNotice = el('div', { class: 'adm-mm-notice adm-mm-activity-note', role: 'status', hidden: '' });
      const bulkBar = el('div', { class: 'adm-mm-bulk', role: 'region', 'aria-label': '선택한 회원 한 번에 바꾸기', hidden: '' });
      const q = input('회원 찾기', f.q || '', { type: 'search', placeholder: '이름 · 이메일 · 본부 · 휴대폰 · 메모', class: 'adm-input adm-mm-search', 'aria-controls': 'adm-mm-results', 'aria-keyshortcuts': '/', autocomplete: 'off', spellcheck: 'false' });
      q.removeAttribute('data-draft'); q.classList.add('adm-filter');
      const sort = el('select', { class: 'adm-input adm-filter', 'aria-label': '정렬' }, ...SORTS.map(([v, t]) => el('option', { value: v, selected: v === f.sort }, t)));
      const grade = el('select', { class: 'adm-input adm-filter', 'aria-label': '등급으로 거르기' }, el('option', { value: '' }, '모든 등급'), ...S.grades.map(g => el('option', { value: String(g.id), selected: String(g.id) === String(f.grade) }, g.name)));
      const branchCount = new Map();
      S.members.forEach(m => branchCount.set(branchOf(m), (branchCount.get(branchOf(m)) || 0) + 1));
      if (f.branch && !branchCount.has(f.branch)) f.branch = '';
      const branchPick = el('select', { class: 'adm-input adm-filter', 'aria-label': '본부로 거르기' }, el('option', { value: '' }, '모든 본부'), ...[...branchCount.keys()].sort(byBranch).map(b => el('option', { value: b, selected: b === f.branch }, `${b} (${num(branchCount.get(b))}명)`)));
      const chipBox = el('div', { class: 'adm-mm-chips', role: 'group', 'aria-label': '회원 수 요약 · 누르면 그 회원만 봅니다' });

      const filtered = () => {
        const nq = norm(f.q);
        const list = S.members.filter(m => hit(nq, m) && (!f.branch || branchOf(m) === f.branch) && (!f.grade || String(m.grade_id) === String(f.grade)) && (match[f.status] || match[''])(m));
        const [key, dir] = f.sort.split('-'), sign = dir === 'asc' ? 1 : -1;
        const val = m => key === 'name' ? (m.name || m.email || '') : key === 'seen' ? (seen(m) ? Date.parse(seen(m)) : 0) : (Date.parse(m.created_at) || 0);
        return list.sort((a, b) => {
          const g = f.group ? byBranch(branchOf(a), branchOf(b)) : 0; if (g) return g;
          const x = val(a), y = val(b);
          if (key === 'name') return sign * String(x).localeCompare(String(y), 'ko-KR');
          if (key === 'seen' && (!x || !y)) return x ? -1 : y ? 1 : 0; // 기록 없는 회원은 항상 맨 아래
          return sign * (x - y);
        });
      };
      function drawChips() {
        const chip = ([k, t]) => {
          const waiting = k === 'dormant' && !activity;
          const n = waiting ? null : S.members.filter(m => (match[k])(m)).length;
          const label = el('span', { class: 'adm-mm-chip-label' }, t);
          const count = waiting ? el('span', { class: 'adm-mm-chip-count is-wait' }, dot(k), activityError ? '확인 못 함' : '확인 중')
            : el('span', { class: 'adm-mm-chip-count' }, STATE_NAMES[k] ? dot(k) : null, el('strong', {}, num(n)), '명');
          return button([label, count], () => { f.status = f.status === k ? '' : k; f.page = 1; selected.clear(); draw(); chipBox.querySelector(`[data-chip="${k}"]`)?.focus(); }, 'secondary',
            { class: 'adm-button adm-button--secondary adm-mm-chip', 'aria-pressed': String(f.status === k), 'data-chip': k, title: CHIP_HELP[k] || '모든 회원' });
        };
        chipBox.replaceChildren(el('div', { class: 'adm-mm-chip-group' }, ...CHIPS.slice(0, 5).map(chip)), el('div', { class: 'adm-mm-chip-group' }, ...CHIPS.slice(5).map(chip)));
      }
      function resetFilters() {
        clearTimeout(searchTimer);
        Object.assign(f, { q: '', status: '', grade: '', branch: '', sort: 'joined-desc', page: 1 });
        q.value = ''; sort.value = f.sort; grade.value = ''; branchPick.value = ''; selected.clear(); draw();
      }
      // 지금 걸린 조건을 말로(빈 결과 안내)
      const conditions = () => [f.status ? `'${CHIPS.find(c => c[0] === f.status)?.[1] || f.status}'` : '', f.branch ? `'${f.branch}'` : '', f.grade ? `'${gname(+f.grade)}' 등급` : '', f.q ? `'${f.q}' 검색` : ''].filter(Boolean).join(' · ');
      function retryActivity() {
        loadActivity(() => { if (root.isConnected) draw(); }, true);
        draw();
      }

      function bulkRender(list) {
        const chosen = S.members.filter(m => selected.has(m.id));
        bulkBar.hidden = !chosen.length;
        root.classList.toggle('has-bulk', !!chosen.length);
        if (!chosen.length) { bulkBar.replaceChildren(); return; }
        const to = el('select', { class: 'adm-input', 'aria-label': '바꿀 등급' }, el('option', { value: '' }, '바꿀 등급 고르기'), ...S.grades.map(g => el('option', { value: String(g.id) }, g.name)));
        bulkBar.replaceChildren(
          el('div', { class: 'adm-mm-bulk-head' },
            el('p', { class: 'adm-mm-bulk-text', role: 'status', 'aria-live': 'polite', 'aria-atomic': 'true' }, `${num(chosen.length)}명 선택됨`, el('span', { class: 'adm-mm-bulk-of' }, ` · 목록 ${num(list.length)}명 중`)),
            button('선택 해제', () => { selected.clear(); draw(); }, 'secondary', { class: 'adm-button adm-button--secondary adm-mm-textbtn' })),
          el('div', { class: 'adm-mm-bulk-grade' }, to, button('등급 바꾸기', () => { if (!to.value) { toast('바꿀 등급을 먼저 골라 주세요.', true); to.focus(); return; } bulkGrade(chosen, +to.value); }, 'primary')),
          el('div', { class: 'adm-mm-bulk-state' }, button('정지 풀기', () => bulkResume(chosen)), button('이용 정지', () => bulkSuspend(chosen), 'danger')));
      }
      async function runBulk(items, action, done, after) {
        const failed = [];
        let started = false;
        await mutate(async () => {
          started = true;
          for (const m of items) { try { const r = await action(m); if (r?.error) throw r.error; } catch (e) { failed.push(m); } }
          if (after) after(failed); // 목록을 다시 그리기 전에 결과를 남겨 둔다(되돌리기 안내).
          return {};
        }, null);
        if (!started) return { ok: 0, failed: [], cancelled: true };
        selected.clear();
        const ok = items.length - failed.length;
        toast(!failed.length ? done(ok) + '.'
          : ok ? `${done(ok)}. 처리하지 못한 회원 ${num(failed.length)}명: ${nameList(failed)} — 목록에서 상태를 확인한 뒤 다시 시도해 주세요.`
          : `처리하지 못했습니다(${num(failed.length)}명: ${nameList(failed)}). 연결 상태를 확인하고, 목록에서 상태를 본 뒤 다시 시도해 주세요.`, !!failed.length);
        return { ok, failed };
      }
      function bulkGrade(chosen, gid) {
        const targets = chosen.filter(m => m.grade_id !== gid), same = chosen.length - targets.length;
        if (!targets.length) return toast(`선택한 회원이 모두 이미 ${gname(gid)} 등급입니다.`);
        const moves = [...new Set(targets.map(m => m.grade_id))].map(old => { const group = targets.filter(m => m.grade_id === old); return { old, group, effect: impact(group.find(m => !m.is_admin) || group[0], gid) }; });
        const down = moves.filter(x => x.effect.down);
        const { close } = dialog(`${num(targets.length)}명의 등급을 ${gname(gid)}${ro(gname(gid))} 바꿀까요?`,
          el('p', { class: 'adm-mm-dlg-names' }, nameList(targets)),
          el('ul', { class: 'adm-mm-dlg-list' }, ...moves.map(({ old, group, effect }) => el('li', {}, el('span', {}, el('strong', {}, `${gname(old)} → ${gname(gid)}`), ` ${num(group.length)}명`),
            effectText(effect) ? el('span', { class: 'adm-mm-effect' + (effect.down ? ' is-down' : '') }, effectText(effect)) : null))),
          down.length ? el('p', { class: 'adm-mm-warn' }, dot('suspended'), `이용할 수 있는 범위가 줄어드는 회원 ${num(down.reduce((n, x) => n + x.group.length, 0))}명이 있습니다. 위 '닫히는 메뉴'를 확인해 주세요.`) : null,
          same ? el('p', { class: 'adm-note' }, `이미 ${gname(gid)} 등급인 ${num(same)}명은 빼고 바꿉니다.`) : null,
          el('p', { class: 'adm-note' }, '바꾸면 볼 수 있는 메뉴와 AI 질문 횟수가 새 등급 기준으로 바로 바뀝니다. 끝난 뒤 [방금 바꾼 등급 되돌리기]로 되돌릴 수 있습니다.'),
          el('div', { class: 'adm-actions adm-dialog-actions' }, button('취소', () => close(), 'secondary', { autofocus: '' }), button(`${num(targets.length)}명 바꾸기`, async () => {
            close();
            const before = targets.map(m => [m.id, m.grade_id, m.name || m.email]);
            await runBulk(targets, m => checkedUpdate(m.id, { grade_id: gid }), n => `${num(n)}명의 등급을 ${gname(gid)}${ro(gname(gid))} 바꿨습니다`, failed => {
              const kept = before.filter(([id]) => !failed.some(x => x.id === id));
              lastBulk = kept.length ? { before: kept, to: gid, at: Date.now() } : null;
            });
          }, 'primary')));
      }
      function bulkSuspend(chosen) {
        const skip = chosen.filter(m => isMe(m) || m.is_admin || m.status !== 'active'); // 2026-12-04 검수: 사용 중인 회원만 정지(승인 대기·미입력은 정지하지 않음)
        const targets = chosen.filter(m => !skip.includes(m));
        const reason = input('정지 사유', '', { maxlength: '200', placeholder: '예: 퇴사', class: 'adm-input' }); reason.removeAttribute('data-draft');
        if (!targets.length) return toast('이용 정지할 수 있는 회원이 없습니다. 사용 중인 회원만 정지할 수 있고, 관리자·내 계정은 빠집니다.', true);
        const { close } = dialog(`${num(targets.length)}명을 이용 정지할까요?`,
          el('p', { class: 'adm-mm-dlg-names' }, nameList(targets)),
          skip.length ? el('p', { class: 'adm-note' }, `빠지는 회원 ${num(skip.length)}명: ${nameList(skip)} — 관리자·내 계정, 승인 전 회원, 이미 정지된 회원은 그대로 둡니다.`) : null,
          el('label', { class: 'adm-field' }, el('span', {}, '정지 사유(선택)'), reason),
          el('p', { class: 'adm-note' }, '정지하면 로그인해도 인트라넷을 쓸 수 없습니다. 회원 자료는 지워지지 않으며 [정지 풀기]로 언제든 되돌릴 수 있습니다.'),
          el('div', { class: 'adm-actions adm-dialog-actions' }, button('취소', () => close()), button(`${num(targets.length)}명 정지하기`, async () => {
            const why = reason.value.trim(); close();
            await runBulk(targets, m => checkedUpdate(m.id, { status: 'suspended', suspend_reason: why || null }), n => `${num(n)}명을 이용 정지했습니다`);
          }, 'danger')),
          el('p', { class: 'adm-note adm-mm-hold' }, `실수 방지: [${num(targets.length)}명 정지하기]는 0.6초 길게 눌러야 실행됩니다.`));
      }
      function bulkResume(chosen) {
        const targets = chosen.filter(m => m.status === 'suspended'), skip = chosen.length - targets.length;
        if (!targets.length) return toast('선택한 회원 중 정지된 회원이 없습니다.', true);
        const { close } = dialog(`${num(targets.length)}명의 정지를 풀까요?`, el('p', { class: 'adm-mm-dlg-names' }, nameList(targets)),
          skip ? el('p', { class: 'adm-note' }, `정지 상태가 아닌 ${num(skip)}명은 그대로 둡니다.`) : null,
          el('p', { class: 'adm-note' }, '정지를 풀면 사용 중으로 바뀌고 원래 등급의 메뉴를 다시 볼 수 있습니다. 한 번도 승인되지 않았던 회원은 승인 대기로 돌아갑니다.'),
          el('div', { class: 'adm-actions adm-dialog-actions' }, button('취소', () => close(), 'secondary', { autofocus: '' }), button(`${num(targets.length)}명 정지 풀기`, async () => { close(); await runBulk(targets, m => checkedUpdate(m.id, { status: m.approved_at ? 'active' : 'pending' }), n => `${num(n)}명의 정지를 풀었습니다`); }, 'primary')));
      }

      // 회원 상세 옆 창(휴대폰은 전체 화면). 자주 하는 일(등급·상태)을 맨 위에 둔다.
      function openDetail(m) {
        detailOpen = m.id;
        const st = stateOf(m), menus = menusFor(m), g = S.grades.find(x => x.id === m.grade_id), s = seen(m), sleepy = dormant(m);
        const panel = el('dialog', { class: 'adm-drawer adm-mm-drawer', 'aria-labelledby': 'adm-mm-detail-title' });
        const close = () => { detailOpen = null; if (panel.open) panel.close(); panel.remove(); root.querySelector(`[data-member="${m.id}"]`)?.focus(); };
        panel.addEventListener('cancel', e => { e.preventDefault(); close(); });
        panel.addEventListener('click', e => { if (e.target === panel) close(); });
        const gradeSel = el('select', { class: 'adm-input', 'aria-label': '회원 등급', 'aria-describedby': 'adm-mm-grade-effect' }, ...S.grades.map(x => el('option', { value: String(x.id), selected: x.id === m.grade_id }, x.name)));
        const effectLine = el('p', { class: 'adm-mm-effect', id: 'adm-mm-grade-effect', 'aria-live': 'polite' });
        const showEffect = () => {
          const to = +gradeSel.value;
          if (to === m.grade_id) {
            effectLine.className = 'adm-mm-effect';
            effectLine.textContent = m.is_admin ? '관리자는 등급과 관계없이 모든 메뉴를 볼 수 있습니다.' : `지금 등급입니다. 볼 수 있는 메뉴 ${num(menus.open.length)}개 / ${num(menus.total)}개 · AI 질문 ${menus.ai ? '하루 ' + num(menus.limit) + '회' : '꺼짐'}`;
            return;
          }
          const e = impact(m, to);
          effectLine.className = 'adm-mm-effect' + (e.down ? ' is-down' : '');
          effectLine.textContent = `${gname(m.grade_id)} → ${gname(to)}${ro(gname(to))} 바뀝니다. ` + (effectText(e) || '볼 수 있는 메뉴와 AI 질문 횟수는 그대로입니다.');
        };
        gradeSel.addEventListener('change', showEffect); showEffect();
        const memo = el('textarea', { class: 'adm-input', rows: '4', maxlength: '1000', 'aria-label': '관리 메모', placeholder: '관리자만 보는 메모' }); memo.value = m.memo || '';
        const memoNote = el('p', { class: 'adm-mm-effect', 'aria-live': 'polite' });
        const usageBox = el('div', { class: 'adm-mm-usage', role: 'status' }, '불러오는 중…');
        // 2026-12-22 이사님 승인: 소속 본부 변경과 본부장의 담당 본부 지정(전체 관리자 전용, 서버도 확인)
        const branchNames = [...new Set([...S.branches.map(b => b.no + '본부'), m.branch].filter(Boolean))];
        const branchSelect = (value, label, first) => el('select', { class: 'adm-input', 'aria-label': label }, el('option', { value: '' }, first), ...branchNames.map(b => el('option', { value: b, selected: b === value }, b)));
        const branchSel = branchSelect(m.branch, '소속 본부', '본부 선택');
        const manageBox = el('div', {});
        const drawManage = async () => {
          if (gname(m.grade_id) !== '본부장' || m.is_admin) return;
          manageBox.replaceChildren(el('p', { class: 'adm-note' }, '담당 본부를 확인하는 중…'));
          const r = await sb.from('branch_managers').select('branch').eq('member_id', m.id).maybeSingle();
          if (r.error) { manageBox.replaceChildren(el('p', { class: 'adm-note' }, '담당 본부를 확인하지 못했습니다.'), button('다시 확인', drawManage)); return; }
          const now = r.data ? r.data.branch : '', sel = branchSelect(now, '담당 본부', '담당 본부 없음');
          manageBox.replaceChildren(el('h4', {}, '담당 본부(우리 본부 관리)'), el('div', { class: 'adm-mm-row' }, sel, button('담당 저장', async () => {
            if (sel.value === now) return;
            if (!window.confirm(sel.value ? `${m.name} 님이 ${sel.value} 회원의 가입 승인·등급·이용정지를 할 수 있게 할까요?` : `${m.name} 님의 본부 관리 권한을 뺄까요?`)) return;
            close(); await mutate(() => sel.value ? sb.from('branch_managers').upsert({ member_id: m.id, branch: sel.value }) : sb.from('branch_managers').delete().eq('member_id', m.id), sel.value ? `${m.name} 님의 담당 본부를 ${sel.value}로 저장했습니다.` : `${m.name} 님의 본부 관리 권한을 뺐습니다.`);
          })), el('p', { class: 'adm-note' }, '소속 본부를 바꿔도 담당 본부는 자동으로 바뀌지 않습니다.'));
        };
        const claimsBox = el('div', { class: 'adm-art-claims-box' }); // TASK-ART: 이 회원이 보관한 글
        const drawUsage = () => {
          if (usageState === 'error') { usageBox.replaceChildren(el('p', { class: 'adm-note' }, 'AI 사용량을 불러오지 못했습니다. 연결을 확인한 뒤 [다시 불러오기]를 눌러 주세요.'), button('다시 불러오기', async () => { usageBox.textContent = '불러오는 중…'; await loadUsage(true); drawUsage(); })); return; }
          if (usageState !== 'ok') { usageBox.textContent = '불러오는 중…'; return; }
          const u = usage.users.get(m.id) || { today: 0, month: 0, total: 0, lastAt: '' };
          usageBox.replaceChildren(el('dl', { class: 'adm-mm-dl adm-mm-dl--grid' },
            el('dt', {}, '오늘'), el('dd', {}, menus.ai ? `${num(u.today)}회 / 하루 ${num(menus.limit)}회` : `${num(u.today)}회 · AI 질문 꺼짐`),
            el('dt', {}, '이번 달'), el('dd', {}, `${num(u.month)}회`), el('dt', {}, '전체'), el('dd', {}, `${num(u.total)}회`),
            el('dt', {}, '마지막 질문'), el('dd', {}, u.lastAt ? fmtLong(u.lastAt) : '기록 없음')));
        };
        // 상태 바꾸기: 버튼 종류와 조건은 예전과 같다(승인 전 → 가입 승인 화면, 정지 → 정지 풀기, 사용 중 일반 회원 → 이용 정지).
        let stateText = st[1], stateAction = null;
        if (st[0] === 'pending' || st[0] === 'incomplete') {
          stateText = st[0] === 'pending' ? '가입 승인을 기다리고 있습니다. 승인은 가입 승인 화면에서 합니다.' : '가입 정보가 아직 다 들어오지 않았습니다. 가입 승인 화면에서 정보를 직접 넣거나 회원의 입력을 기다려 주세요.';
          stateAction = button('가입 승인 화면으로', () => { close(); go('pending', { q: m.email || m.name, complete: st[0] === 'pending' ? 'yes' : 'no' }); });
        }
        if (m.status === 'suspended') {
          stateText = `이용 정지 중입니다.${valid(m.suspended_at) ? ` ${fmtLong(m.suspended_at)}부터` : ''}${m.suspend_reason ? ` · 사유: ${m.suspend_reason}` : ''}`;
          stateAction = button('정지 풀기', () => { close(); bulkResume([m]); });
        } else if (m.status === 'active' && !m.is_admin && !isMe(m)) {
          stateText = sleepy ? `사용 중이지만 ${s ? ago(s) + ' 마지막으로 접속했습니다' : '접속 기록이 없습니다'}. 정지해도 회원 자료는 지워지지 않고 언제든 풀 수 있습니다.` : '사용 중입니다. 정지해도 회원 자료는 지워지지 않고 언제든 풀 수 있습니다.';
          stateAction = button('이용 정지', () => { close(); bulkSuspend([m]); }, 'danger');
        } else if (m.status === 'active') stateText = isMe(m) ? '사용 중입니다. 내 계정은 여기서 정지할 수 없습니다.' : '사용 중입니다. 관리자 계정은 여기서 정지할 수 없습니다.';
        const sub = [gname(m.grade_id), m.branch || '본부 미입력', m.is_admin ? '관리자' : '', isMe(m) ? '내 계정' : ''].filter(Boolean).join(' · ');
        panel.append(
          el('div', { class: 'adm-dialog-head adm-mm-detail-head' }, el('div', {}, el('h3', { id: 'adm-mm-detail-title' }, m.name || '이름 미입력'),
            el('p', { class: 'adm-mm-detail-sub' }, stateMark(st), sleepy ? mark('dormant') : null, el('span', {}, sub))), button('닫기', close)),
          el('section', { class: 'adm-mm-sec-grade' }, el('h4', {}, '등급'), el('div', { class: 'adm-mm-row' }, gradeSel, button('등급 저장', async () => {
            const to = +gradeSel.value;
            if (to === m.grade_id) { effectLine.className = 'adm-mm-effect'; effectLine.textContent = '지금 등급과 같습니다. 바꿀 등급을 고른 뒤 저장해 주세요.'; gradeSel.focus(); return; }
            if (!window.confirm(gradeConfirm(m, to))) return;
            close(); await mutate(() => checkedUpdate(m.id, { grade_id: to }), `${m.name || m.email} 님의 등급을 ${gname(to)}${ro(gname(to))} 바꿨습니다.`);
          }, 'primary')), effectLine),
          el('section', { class: 'adm-mm-sec-state' }, el('h4', {}, '상태'), el('p', { class: 'adm-mm-state-text' }, stateText), stateAction ? el('div', { class: 'adm-actions' }, stateAction) : null),
          m.status === 'pending' ? '' : el('section', { class: 'adm-mm-sec-grade' }, el('h4', {}, '소속 본부'), el('div', { class: 'adm-mm-row' }, branchSel, button('본부 저장', async () => {
            if (!branchSel.value || branchSel.value === m.branch) { branchSel.focus(); return; }
            if (!window.confirm(`${m.name || m.email} 님의 소속을 ${m.branch || '미입력'} → ${branchSel.value}로 바꿀까요?`)) return;
            close(); await mutate(() => checkedUpdate(m.id, { branch: branchSel.value }), `${m.name || m.email} 님의 소속을 ${branchSel.value}로 바꿨습니다.`);
          })), manageBox),
          el('section', {}, el('h4', {}, '기본 정보'), el('dl', { class: 'adm-mm-dl' },
            el('dt', {}, '이메일'), el('dd', {}, m.email || '—'), el('dt', {}, '휴대폰'), el('dd', {}, phone(m.phone) || '—'), el('dt', {}, '본부'), el('dd', {}, m.branch || '—'),
            el('dt', {}, '가입일'), el('dd', {}, fmtLong(m.created_at)), el('dt', {}, '승인일'), el('dd', {}, fmtLong(m.approved_at)),
            el('dt', {}, '최근 접속'), el('dd', {}, s ? `${fmtLong(s)} (${ago(s)})` : activityError ? '확인하지 못함' : activity ? '기록 없음' : '확인 중…'))),
          el('section', {}, el('h4', {}, `볼 수 있는 메뉴 ${m.is_admin ? '전체' : num(menus.open.length) + '개'} / ${num(menus.total)}개`),
            el('p', { class: 'adm-note' }, m.is_admin ? '관리자는 등급과 관계없이 모든 메뉴를 볼 수 있습니다.' : `${g ? g.name : '등급 없음'} 등급 기준입니다. 바꾸려면 메뉴 권한 화면에서 등급의 칸을 바꿉니다.`),
            el('p', { class: 'adm-mm-ai' }, menus.ai ? `AI 질문: 켜짐 · 하루 ${num(menus.limit)}회` : 'AI 질문: 꺼짐 (현재 등급에서는 이용할 수 없음)'),
            menus.open.length ? el('ul', { class: 'adm-mm-menus' }, ...menus.open.map(r => el('li', {}, r.name))) : el('p', { class: 'adm-note' }, '볼 수 있는 업무 도구가 없습니다.'),
            button('메뉴 권한 화면에서 보기', () => { close(); go('matrix', { q: '', grade: String(m.grade_id || '') }); }, 'secondary', { class: 'adm-button adm-button--secondary adm-mm-textbtn' })),
          el('section', {}, el('h4', {}, 'AI 질문 사용량'), usageBox),
          window.PA_ADMIN_ARTICLE_CLAIMS ? el('section', {}, el('h4', {}, '보관한 글(작성글모음)'), claimsBox) : null,
          el('section', {}, el('h4', {}, '관리 메모'), memo, memoNote, el('div', { class: 'adm-actions' }, button('메모 저장', async () => {
            if (memo.value === (m.memo || '')) { memoNote.textContent = '메모가 그대로입니다. 내용을 고친 뒤 저장해 주세요.'; memo.focus(); return; }
            close(); await mutate(() => checkedUpdate(m.id, { memo: memo.value }), `${m.name || m.email} 님의 관리 메모를 저장했습니다.`);
          }))));
        document.body.append(panel);
        if (typeof panel.showModal === 'function') panel.showModal(); else panel.setAttribute('open', '');
        panel.querySelector('.adm-dialog-head .adm-button')?.focus();
        drawManage();
        loadUsage(false).then(() => { if (panel.isConnected) drawUsage(); }); drawUsage();
        if (window.PA_ADMIN_ARTICLE_CLAIMS) window.PA_ADMIN_ARTICLE_CLAIMS(m, claimsBox).catch(() => { claimsBox.textContent = '보관한 글을 불러오지 못했습니다.'; });
      }

      function row(m, list) {
        const st = stateOf(m), s = seen(m), sleepy = dormant(m);
        const box = el('input', { type: 'checkbox', checked: selected.has(m.id), 'aria-label': `${m.name || m.email} 선택`, onchange: e => {
          e.target.checked ? selected.add(m.id) : selected.delete(m.id);
          e.target.closest('.adm-mm-tr,.adm-mm-card')?.classList.toggle('is-selected', e.target.checked);
          bulkRender(list); syncAll(list);
        } });
        const seenText = activity ? (s ? ago(s) : '기록 없음') : activityError ? '확인 못 함' : '확인 중…';
        const branch = branchOf(m), tel = phone(m.phone), digits = String(m.phone || '').replace(/\D/g, '');
        const me = isMe(m) ? el('span', { class: 'adm-mm-me' }, '내 계정') : null;
        if (media.matches) {
          const open = el('button', { type: 'button', class: 'adm-mm-name', 'data-member': m.id, onclick: () => openDetail(m) }, el('strong', {}, m.name || '이름 미입력', me), m.name ? null : el('small', {}, m.email || '이메일 없음'));
          return el('li', { class: 'adm-mm-card' + (selected.has(m.id) ? ' is-selected' : ''), onclick: rowOpen(m, openDetail) }, el('label', { class: 'adm-check' }, box),
            el('div', { class: 'adm-mm-card-main' },
              el('div', { class: 'adm-mm-card-top' }, open, stateMark(st)),
              el('p', { class: 'adm-mm-card-meta' }, `${branch} · ${gname(m.grade_id)}${m.is_admin ? ' · 관리자' : ''}`),
              digits.length >= 9 ? el('a', { class: 'adm-mm-tel', href: 'tel:' + digits, 'aria-label': `${m.name || '회원'} ${tel} 전화 걸기` }, tel) : el('p', { class: 'adm-mm-card-meta' }, tel || '연락처 미입력'),
              el('p', { class: 'adm-mm-card-meta' }, sleepy ? mark('dormant') : null, sleepy ? ' · ' : null, `접속 ${seenText} · 가입 ${fmtDate(m.created_at)}`)),
            icon(ICON.next, 'adm-mm-go'));
        }
        const open = el('button', { type: 'button', class: 'adm-mm-name', 'data-member': m.id, onclick: () => openDetail(m) }, el('strong', {}, m.name || '이름 미입력', me), el('small', {}, m.email || '이메일 없음'));
        return el('tr', { class: 'adm-mm-tr' + (selected.has(m.id) ? ' is-selected' : ''), onclick: rowOpen(m, openDetail) }, el('td', { class: 'adm-mm-pick' }, el('label', { class: 'adm-check' }, box)), el('td', { class: 'adm-mm-who' }, open),
          el('td', { class: 'adm-mm-branch' }, branch), el('td', { class: 'adm-mm-phone' }, tel || '미입력'), el('td', {}, gname(m.grade_id), m.is_admin ? el('small', { class: 'adm-mm-sub' }, '관리자') : null), el('td', {}, stateMark(st)),
          el('td', { title: s ? fmtLong(s) : '' }, seenText, sleepy ? mark('dormant') : null), el('td', { class: 'adm-mm-date' }, fmtDate(m.created_at)));
      }
      let pageAll = null;
      // 지금 화면에 보이는 회원: 묶어 볼 때는 펼친 본부 전부, 아니면 이 쪽
      const shown = list => f.group ? list.filter(m => !closed.has(branchOf(m))) : list.slice((f.page - 1) * PAGE, f.page * PAGE);
      // 묶어 보기: [본부, 회원들] 순서대로(목록은 이미 본부순)
      const groups = list => { const map = new Map(); list.forEach(m => { const b = branchOf(m); map.has(b) ? map.get(b).push(m) : map.set(b, [m]); }); return [...map]; };
      const groupHead = (b, rows) => el('button', { type: 'button', class: 'adm-mm-group-btn', 'data-branch': b, 'aria-expanded': String(!closed.has(b)), onclick: () => {
        closed.has(b) ? closed.delete(b) : closed.add(b); draw();
        [...listBox.querySelectorAll('.adm-mm-group-btn')].find(x => x.dataset.branch === b)?.focus();
      } }, icon(ICON.next, 'adm-mm-group-icon'), el('strong', {}, b), el('span', {}, `${num(rows.length)}명`));
      function syncAll(list) {
        if (!pageAll) return;
        const page = shown(list);
        pageAll.checked = page.length > 0 && page.every(m => selected.has(m.id));
        pageAll.indeterminate = !pageAll.checked && page.some(m => selected.has(m.id));
      }
      function draw() {
        clearTimeout(searchTimer);
        const list = filtered(), pages = f.group ? 1 : Math.max(1, Math.ceil(list.length / PAGE));
        f.page = Math.min(Math.max(1, f.page || 1), pages);
        const page = shown(list);
        drawChips(); writeUrl(f);
        const none = !S.members.length, filtering = !!(f.q || f.status || f.grade || f.branch);
        groupBtn.setAttribute('aria-pressed', String(!!f.group));
        tools.hidden = chipBox.hidden = toolrow.hidden = none;
        reset.hidden = !filtering && f.sort === 'joined-desc' && f.page === 1;
        const activityMissing = f.status === 'dormant' && !activity;
        const range = f.group ? (list.length ? ` · ${num(groups(list).length)}개 묶음` : '') : list.length > PAGE ? ` · ${num((f.page - 1) * PAGE + 1)}~${num((f.page - 1) * PAGE + page.length)}번째 표시` : '';
        status.textContent = activityMissing ? (activityError ? '접속 기록을 확인하지 못했습니다' : '접속 기록을 확인하는 중입니다')
          : filtering ? `조건에 맞는 회원 ${num(list.length)}명 · 전체 ${num(S.members.length)}명${range}` : `전체 회원 ${num(S.members.length)}명${range}`;
        helpLine.hidden = !f.status;
        helpLine.textContent = f.status ? `${CHIPS.find(c => c[0] === f.status)?.[1]}: ${CHIP_HELP[f.status]}` : '';
        activityNotice.hidden = !activityError || activityMissing;
        activityNotice.replaceChildren(...(activityError && !activityMissing ? [el('p', {}, dot('suspended'), '최근 접속을 확인하지 못했습니다. 회원 정보와 다른 관리 기능은 그대로 쓸 수 있습니다.'), button('접속 기록 다시 확인', retryActivity)] : []));
        listBox.setAttribute('aria-busy', String(activityMissing && !activityError));
        csv.disabled = !list.length || activityMissing;
        pageAll = el('input', { type: 'checkbox', 'aria-label': f.group ? '펼쳐진 회원 모두 선택' : '이 쪽에 보이는 회원 모두 선택', disabled: !page.length, onchange: e => { page.forEach(m => e.target.checked ? selected.add(m.id) : selected.delete(m.id)); draw(); pageAll.focus(); } });
        const pager = pages > 1 ? el('div', { class: 'adm-pagination adm-mm-pager' }, el('span', { class: 'adm-note' }, `${f.page} / ${pages}쪽 · 한 쪽에 ${PAGE}명`),
          button('이전', () => { f.page--; draw(); root.scrollIntoView({ block: 'start' }); }, 'secondary', { disabled: f.page <= 1 }),
          button('다음', () => { f.page++; draw(); root.scrollIntoView({ block: 'start' }); }, 'secondary', { disabled: f.page >= pages })) : null;
        const headCell = (label, key) => {
          const [k, dir] = f.sort.split('-');
          const active = k === key;
          return el('th', { scope: 'col', 'aria-sort': active ? (dir === 'asc' ? 'ascending' : 'descending') : 'none' }, button([label, active ? icon(dir === 'asc' ? ICON.up : ICON.down, 'adm-mm-sort-icon') : null], () => {
            f.sort = key + '-' + (active ? (dir === 'asc' ? 'desc' : 'asc') : key === 'name' ? 'asc' : 'desc'); sort.value = f.sort; f.page = 1; draw();
          }, 'secondary', { class: 'adm-mm-sort', 'aria-label': `${label}${ro(label)} 정렬` }));
        };
        let content;
        if (none) content = empty('아직 가입한 회원이 없습니다', '회원이 가입하면 이곳에 나타납니다. 새로 가입한 회원은 위 [새로고침]을 눌러 확인할 수 있습니다.');
        else if (activityMissing) {
          content = empty(activityError ? '최근 접속 기록을 불러오지 못했습니다' : '최근 접속 기록을 확인하고 있습니다', activityError ? '오래 미접속 회원을 고르려면 접속 기록이 필요합니다. [접속 기록 다시 확인]을 누르거나 위에서 다른 칸을 골라 주세요.' : '확인이 끝나면 오래 미접속한 회원을 바로 보여 드립니다.');
          if (activityError) content.append(button('접속 기록 다시 확인', retryActivity));
        } else if (!list.length) {
          content = empty('조건에 맞는 회원이 없습니다', `${conditions()}에 맞는 회원이 없습니다. 검색어를 줄이거나 조건을 지워 보세요.`);
          if (filtering) content.append(button('조건 지우고 전체 회원 보기', () => { resetFilters(); q.focus(); }));
        }
        else if (media.matches) content = el('div', { class: 'adm-mm-panel' }, el('div', { class: 'adm-mm-panel-head' }, el('label', { class: 'adm-select-page' }, pageAll, el('span', {}, `${f.group ? '펼쳐진' : '이 쪽'} ${num(page.length)}명 모두 선택`))),
          el('ul', { class: 'adm-mm-cards', 'aria-label': '회원 목록' }, ...(f.group ? groups(list).flatMap(([b, rows]) => [el('li', { class: 'adm-mm-group' }, groupHead(b, rows)), ...(closed.has(b) ? [] : rows.map(m => row(m, list)))]) : page.map(m => row(m, list)))));
        else content = el('div', { class: 'adm-table-scroll adm-matrix adm-mm-table', tabindex: '0', role: 'region', 'aria-label': '회원 목록' },
          el('table', { class: 'adm-table' }, el('caption', { class: 'sr' }, '회원 목록'),
            el('thead', {}, el('tr', {}, el('th', { scope: 'col', class: 'adm-mm-pick' }, el('label', { class: 'adm-check' }, pageAll)), headCell('이름', 'name'), el('th', { scope: 'col' }, '본부'), el('th', { scope: 'col' }, '연락처'), el('th', { scope: 'col' }, '등급'), el('th', { scope: 'col' }, '상태'), headCell('최근 접속', 'seen'), headCell('가입일', 'joined'))),
            ...(f.group ? groups(list).map(([b, rows]) => el('tbody', {}, el('tr', { class: 'adm-mm-group' }, el('th', { scope: 'rowgroup', colspan: '8' }, groupHead(b, rows))), ...(closed.has(b) ? [] : rows.map(m => row(m, list)))))
              : [el('tbody', {}, ...page.map(m => row(m, list)))])));
        listBox.replaceChildren(content, pager || el('span'));
        bulkRender(list); syncAll(list);
        const undo = lastBulk && Date.now() - lastBulk.at < 30 * 60000;
        undoBox.hidden = !undo;
        if (undo) undoText.textContent = `방금 ${num(lastBulk.before.length)}명의 등급을 ${gname(lastBulk.to)}${ro(gname(lastBulk.to))} 바꿨습니다. 30분 안에는 되돌릴 수 있습니다.`;
      }

      const undoText = el('p', {});
      const undoBox = el('div', { class: 'adm-mm-notice adm-mm-undo', hidden: '' }, undoText,
        el('div', { class: 'adm-actions' }, button('방금 바꾼 등급 되돌리기', async () => {
          if (!lastBulk) return;
          const back = lastBulk.before.filter(([id]) => S.members.some(m => m.id === id));
          if (!window.confirm(`방금 바꾼 ${num(back.length)}명의 등급을 바꾸기 전으로 되돌릴까요?\n\n지금 ${gname(lastBulk.to)} → 원래 등급(${countByGrade(back)})\n\n확인을 누르면 바로 적용됩니다.`)) return;
          lastBulk = null;
          await runBulk(back.map(([id, gid, name]) => ({ id, gid, name })), x => checkedUpdate(x.id, { grade_id: x.gid }), n => `${num(n)}명의 등급을 되돌렸습니다`);
        }), button('닫기', () => { lastBulk = null; undoBox.hidden = true; }, 'secondary', { class: 'adm-button adm-button--secondary adm-mm-textbtn', 'aria-label': '되돌리기 안내 닫기' })));
      const search = () => {
        f.q = q.value; f.page = 1; selected.clear(); clearTimeout(searchTimer);
        if (!composing) searchTimer = setTimeout(() => { if (root.isConnected) draw(); }, 160);
      };
      q.addEventListener('compositionstart', () => { composing = true; clearTimeout(searchTimer); });
      q.addEventListener('compositionend', () => { composing = false; search(); });
      q.addEventListener('input', search);
      q.addEventListener('keydown', e => {
        if (e.key === 'Escape' && q.value && !composing) { e.preventDefault(); e.stopPropagation(); q.value = ''; f.q = ''; f.page = 1; selected.clear(); draw(); }
      });
      sort.addEventListener('change', () => { f.sort = sort.value; f.page = 1; draw(); });
      grade.addEventListener('change', () => { f.grade = grade.value; f.page = 1; selected.clear(); draw(); });
      branchPick.addEventListener('change', () => { f.branch = branchPick.value; f.page = 1; selected.clear(); draw(); });
      const groupBtn = button('본부별로 묶기', () => { f.group = !f.group; f.page = 1; closed.clear(); draw(); }, 'secondary', { class: 'adm-button adm-button--secondary adm-mm-groupbtn', 'aria-pressed': 'false' });
      const csv = button('엑셀로 내려받기', () => {
        const list = filtered(), memoBox = el('input', { type: 'checkbox' });
        const { close } = dialog('회원 목록을 엑셀(CSV) 파일로 내려받을까요?',
          el('p', { class: 'adm-mm-privacy' }, el('strong', {}, '개인정보가 들어 있습니다. '), '이름·휴대폰·이메일이 담깁니다. 업무에만 쓰고, 다 쓰면 지워 주세요. 다른 사람에게 보내거나 공용 컴퓨터에 남기지 마세요.'),
          el('p', {}, `지금 목록의 조건에 맞는 회원 ${num(list.length)}명을 내려받습니다. 전체를 받으려면 위 숫자 칸에서 '전체'를 고르고 검색어와 본부·등급 조건을 지워 주세요.`),
          el('label', { class: 'adm-check adm-mm-memo' }, memoBox, el('span', {}, '관리 메모도 넣기(필요할 때만)')),
          el('p', { class: 'adm-note' }, '엑셀에서 한글이 깨지지 않게 저장합니다. 내려받은 기록(시각·인원 수)은 변경 기록에 남습니다.'),
          el('div', { class: 'adm-actions adm-dialog-actions' }, button('취소', () => close()), button(`${num(list.length)}명 내려받기`, () => { close(); csvDownload(list, memoBox.checked); toast(`회원 ${num(list.length)}명 파일을 내려받았습니다. 다 쓰면 지워 주세요.`); }, 'primary', { disabled: !list.length })));
      });
      const reset = button('조건 모두 지우기', () => { resetFilters(); q.focus(); });
      const tools = el('div', { class: 'adm-mm-tools' }, el('label', { class: 'adm-field adm-mm-searchfield' }, el('span', {}, '회원 찾기'), q),
        el('label', { class: 'adm-field' }, el('span', {}, '본부'), branchPick), el('label', { class: 'adm-field' }, el('span', {}, '등급'), grade), el('label', { class: 'adm-field' }, el('span', {}, '정렬'), sort));
      const toolrow = el('div', { class: 'adm-mm-toolrow' }, el('div', { class: 'adm-mm-resultbox' }, status, helpLine), el('div', { class: 'adm-actions' }, reset, groupBtn, csv));
      const onMedia = () => { if (root.isConnected) draw(); else media.removeEventListener('change', onMedia); };
      media.addEventListener('change', onMedia);
      setDirty(false);
      loadActivity(() => { if (root.isConnected) draw(); });
      draw();
      root.append(tools, chipBox, toolrow, bulkBar, activityNotice, undoBox, listBox);
      return root;
    }
    return { members };
  };
})();
