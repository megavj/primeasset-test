/* 우리 본부 관리(2026-12-22 이사님 승인). 본부장이 지정된 담당 본부의 회원만 승인·등급·정지·정지풀기 한다.
   권한은 서버(branch_members · branch_member_action)가 매번 다시 확인한다. 이 화면은 표시만 한다. */
(function () { try { if (window.top !== window.self && window.top.location.origin !== window.location.origin) throw 0; } catch (e) { document.documentElement.style.display = 'none'; } })();
(function () {
  'use strict';
  const C = window.PA_AUTH || {}, app = document.getElementById('bm-app'), who = document.getElementById('bm-who');
  const sb = window.PA_SB || (window.PA_SB = window.supabase.createClient(C.url, C.anonKey));
  let grades = [], rows = [], branch = '', owner = null, version = 0, busy = false;
  const f = { q: '', g: '', s: '' };
  const el = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => { if (v == null || v === false) return; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'value') e.value = v; else e.setAttribute(k, v === true ? '' : v); });
    kids.flat().forEach(k => { if (k != null) e.append(k); });
    return e;
  };
  const btn = (text, run, kind = 'secondary', attrs = {}) => el('button', { type: 'button', class: 'adm-button adm-button--' + kind, onclick: run, ...attrs }, text);
  const phone = v => { const d = String(v || '').replace(/\D/g, ''); return d.length === 11 ? d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7) : (v || '—'); };
  const day = t => Number.isNaN(Date.parse(t)) ? '' : new Date(t).toLocaleDateString('ko-KR', { month: 'long', day: 'numeric' });
  const ro = word => { const c = word.charCodeAt(word.length - 1) - 0xac00; return c >= 0 && c < 11172 ? (c % 28 === 0 || c % 28 === 8 ? '로' : '으로') : '로'; };
  const gradeSelect = (value, label) => { const s = el('select', { class: 'adm-input', 'aria-label': label }, grades.map(g => el('option', { value: g }, g))); s.value = grades.includes(value) ? value : '설계사'; return s; };
  function toast(text, bad) { document.getElementById('bm-toast')?.remove(); const t = el('div', { id: 'bm-toast', role: bad ? 'alert' : 'status' }, text); document.body.append(t); setTimeout(() => t.remove(), bad ? 8000 : 4000); }
  const reason = e => e && e.code === 'P0001' && e.message ? e.message : '처리하지 못했습니다. 연결을 확인한 뒤 다시 시도해 주세요.';
  function clear() { version++; rows = []; branch = ''; who.textContent = ''; document.querySelectorAll('dialog.bm-dlg').forEach(d => d.remove()); }
  function gate(title, text, href, label, retry) {
    clear(); app.removeAttribute('aria-busy');
    app.replaceChildren(el('section', { class: 'adm-gate' }, el('div', { class: 'adm-empty' }, el('h3', {}, title), el('p', {}, text)), el('div', { class: 'adm-actions' }, el('a', { class: 'adm-button adm-button--secondary', href }, label), retry ? btn('다시 시도', boot, 'primary') : null)));
  }
  function ask(title, text, body, ok, kind, args, done) {
    const note = el('p', { role: 'alert', hidden: true });
    const close = () => { if (!busy) d.remove(); };
    const go = btn(ok, async () => {
      if (busy) return;
      busy = true; go.disabled = no.disabled = true; note.hidden = true;
      try {
        const r = await sb.rpc('branch_member_action', args());
        if (r.error) throw r.error;
        busy = false; d.remove(); toast(done());
        try { await load(); } catch (_) { gate('저장은 됐지만 목록을 다시 불러오지 못했습니다', '[다시 시도]를 눌러 결과를 확인해 주세요.', '/members/#home', '인트라넷으로', true); }
      } catch (e) { busy = false; go.disabled = no.disabled = false; note.textContent = reason(e); note.hidden = false; }
    }, kind);
    const no = btn('취소', close, 'secondary', { autofocus: true });
    const d = el('dialog', { class: 'bm-dlg', 'aria-label': title }, el('h3', {}, title), el('p', {}, text), body, note, el('div', { class: 'bm-act' }, no, go));
    d.addEventListener('cancel', e => { e.preventDefault(); close(); });
    document.body.append(d); d.showModal();
  }
  const setGrade = m => { const s = gradeSelect(m.grade, '새 등급'); ask(m.name + ' 님의 등급 바꾸기', '지금 등급은 ' + (m.grade || '미지정') + '입니다. 바꾸면 볼 수 있는 메뉴가 바로 바뀝니다.', el('label', {}, '새 등급', s), '등급 바꾸기', 'primary', () => ({ p_id: m.id, p_action: 'grade', p_grade: s.value }), () => m.name + ' 님의 등급을 ' + s.value + ro(s.value) + ' 바꿨습니다.'); };
  const suspend = m => { const i = el('input', { class: 'adm-input', placeholder: '예: 퇴사', maxlength: 200 }); ask(m.name + ' 님을 이용정지할까요?', '정지하면 로그인해도 인트라넷을 쓸 수 없습니다. 회원 자료는 지워지지 않고, 언제든 정지를 풀 수 있습니다.', el('label', {}, '정지 사유(선택)', i), '이용정지', 'danger', () => ({ p_id: m.id, p_action: 'suspend', p_reason: i.value }), () => m.name + ' 님을 이용정지했습니다.'); };
  const resume = m => ask(m.name + ' 님의 정지를 풀까요?', '정지 전 등급(' + (m.grade || '미지정') + ')으로 다시 이용할 수 있습니다.', null, '정지풀기', 'primary', () => ({ p_id: m.id, p_action: 'resume' }), () => m.name + ' 님의 정지를 풀었습니다.');
  function pendingRow(m) {
    const s = gradeSelect('설계사', m.name + ' 님의 등급');
    return el('div', { class: 'bm-row bm-pend' }, el('strong', {}, m.name), el('span', { class: 'c-phone' }, phone(m.phone)), el('span', { class: 'c-date' }, day(m.created_at) + ' 가입'), el('div', { class: 'c-sel' }, s),
      m.can_manage ? el('div', { class: 'bm-act' }, btn('가입 승인', () => ask(m.name + ' 님의 가입을 승인할까요?', '승인하면 ' + s.value + ' 등급으로 바로 이용할 수 있습니다.', null, '가입 승인', 'primary', () => ({ p_id: m.id, p_action: 'approve', p_grade: s.value }), () => m.name + ' 님의 가입을 승인했습니다.'), 'primary')) : el('span', { class: 'bm-lock' }, '전체 관리자만 승인'));
  }
  function memberRow(m) {
    const on = m.status === 'active';
    return el('div', { class: 'bm-row' }, el('strong', {}, m.name || '이름 미입력'), el('span', { class: 'c-phone' }, phone(m.phone)), el('span', { class: 'c-grade' }, m.grade || '미지정'),
      el('span', { class: 'c-st' }, el('span', { class: 'bm-st' + (on ? '' : ' sus') }, el('i', { 'aria-hidden': 'true' }), on ? '사용 중' : '정지')),
      m.can_manage ? el('div', { class: 'bm-act' }, btn('등급 바꾸기', () => setGrade(m)), on ? btn('이용정지', () => suspend(m), 'danger') : btn('정지풀기', () => resume(m)))
        : el('span', { class: 'bm-lock' }, m.is_me ? '내 계정' : '전체 관리자만 변경'));
  }
  const list = el('div', { class: 'bm-box' }), tabs = el('div', { class: 'bm-tabs', role: 'group', 'aria-label': '상태로 보기' }), pending = el('section', { class: 'bm-sec' });
  const search = el('input', { class: 'adm-input', type: 'search', placeholder: '이름 · 휴대폰으로 찾기', 'aria-label': '본부원 찾기', oninput: e => { f.q = e.target.value; draw(); } });
  const gradeFilter = el('select', { class: 'adm-input', 'aria-label': '등급으로 거르기', onchange: e => { f.g = e.target.value; draw(); } });
  function draw() {
    const P = rows.filter(m => m.status === 'pending'), M = rows.filter(m => m.status !== 'pending');
    who.textContent = branch + ' · 본부원 ' + M.length + '명';
    pending.replaceChildren(el('h2', {}, '가입 승인 ' + P.length + '명'), el('p', { class: 'bm-note' }, '우리 본부로 신청한 사람만 보입니다. 우리 본부원이 아니면 승인하지 말고 전체 관리자에게 알려 주세요.'), el('div', { class: 'bm-box' }, P.length ? P.map(pendingRow) : el('p', { class: 'bm-none' }, '승인을 기다리는 신청이 없습니다.')));
    tabs.replaceChildren(...[['', '전체', M.length], ['active', '사용 중', M.filter(m => m.status === 'active').length], ['suspended', '정지', M.filter(m => m.status === 'suspended').length]].map(([k, t, n]) => el('button', { type: 'button', 'aria-pressed': String(f.s === k), onclick: () => { f.s = k; draw(); } }, t + ' ' + n)));
    const q = f.q.replace(/[-\s]/g, '');
    const shown = M.filter(m => (!q || ((m.name || '') + String(m.phone || '').replace(/\D/g, '')).replace(/\s/g, '').includes(q)) && (!f.g || m.grade === f.g) && (!f.s || m.status === f.s));
    list.replaceChildren(el('div', { class: 'bm-row bm-head' }, ['이름', '휴대폰', '등급', '상태', ''].map(t => el('span', {}, t))), ...(shown.length ? shown.map(memberRow) : [el('p', { class: 'bm-none' }, '조건에 맞는 본부원이 없습니다.')]));
  }
  async function load() {
    const mine = ++version;
    const [b, g, m] = await Promise.all([sb.rpc('my_managed_branch'), sb.from('grades').select('name,sort').order('sort'), sb.rpc('branch_members')]);
    if (mine !== version) return;
    if (b.error) throw b.error;
    if (!b.data) { gate('담당 본부가 지정되지 않았습니다', '이 화면은 담당 본부가 지정된 본부장만 쓸 수 있습니다. 필요하면 전체 관리자에게 요청해 주세요.', '/members/#home', '인트라넷으로'); return; }
    if (g.error) throw g.error; if (m.error) throw m.error;
    branch = b.data; rows = m.data || [];
    const top = g.data.find(x => x.name === '본부장');
    grades = g.data.filter(x => !top || x.sort > top.sort).map(x => x.name);
    gradeFilter.replaceChildren(el('option', { value: '' }, '모든 등급'), ...g.data.map(x => el('option', { value: x.name }, x.name))); gradeFilter.value = f.g;
    if (!list.isConnected) app.replaceChildren(pending, el('section', { class: 'bm-sec' }, el('h2', {}, '본부원'), el('p', { class: 'bm-note' }, '바꾼 내용은 누가 언제 했는지 기록됩니다. 소속 본부 변경과 가입 거절은 전체 관리자에게 요청해 주세요.'), tabs, el('div', { class: 'bm-tools' }, search, gradeFilter), list));
    app.removeAttribute('aria-busy'); draw();
  }
  async function boot() {
    try {
      const s = await sb.auth.getSession(); if (s.error) throw s.error;
      owner = s.data.session?.user?.id || null;
      if (!owner) { gate('로그인이 필요합니다', '인트라넷에서 로그인한 뒤 다시 열어 주세요.', '/members/#login', '로그인'); return; }
      await load();
    } catch (_) { gate('화면을 불러오지 못했습니다', '연결을 확인한 뒤 다시 시도해 주세요.', '/members/#home', '인트라넷으로', true); }
  }
  sb.auth.onAuthStateChange((event, session) => { if (event !== 'INITIAL_SESSION' && owner && (session?.user?.id || null) !== owner) { owner = null; gate('로그인 정보가 바뀌었습니다', '본부원 정보가 남지 않도록 화면을 비웠습니다. 다시 로그인해 주세요.', '/members/#login', '로그인'); } });
  boot();
})();
