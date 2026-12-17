/* 법인영업 지원(/members/b2b/) — 승인 회원 전용 (2026-12-17 1단계)
   - 공고·조건표: Supabase b2b_notices(RLS: 승인 회원만 읽기). Mac 수집기가 기업마당에서 하루 2번 갱신.
   - 기업 정보: 서버로 보내지 않고 이 기기(localStorage)에만 저장. 판정은 브라우저에서 한다.
   - 관심 공고: b2b_saved(본인 것만). 자료실: b2b_guides. */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const REGIONS = ['서울', '부산', '대구', '인천', '광주', '대전', '울산', '세종', '경기', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주'];
  /* 업종 → 공고 조건의 업종 키워드와 맞춰볼 말들 */
  const INDS = {
    '제조업': ['제조', '공장', '생산', '소재', '부품', '장비', '뿌리'],
    '건설업': ['건설', '건축', '시공', '토목', '인테리어'],
    '도·소매업': ['도소매', '도매', '소매', '유통', '판매', '쇼핑', '상점'],
    '음식·숙박업': ['음식', '외식', '식당', '숙박', '관광', '카페', '요식'],
    '정보통신(IT·SW)': ['정보통신', 'IT', 'SW', '소프트웨어', 'ICT', '디지털', '플랫폼', 'AI', '인공지능', '데이터', '클라우드'],
    '전문·과학·기술서비스': ['전문', '과학', '기술서비스', '연구', '엔지니어링', '디자인', '컨설팅'],
    '운수·물류': ['운수', '운송', '물류', '창고', '택배', '화물'],
    '보건·의료': ['보건', '의료', '병원', '의원', '바이오', '헬스케어', '제약'],
    '교육서비스': ['교육', '학원', '에듀'],
    '농림·어업·식품': ['농업', '농림', '어업', '수산', '축산', '식품', '농식품', '스마트팜'],
    '문화·콘텐츠·관광': ['문화', '콘텐츠', '관광', '공연', '영상', '게임', '출판', '방송', '예술'],
    '환경·에너지': ['환경', '에너지', '탄소', '친환경', '재생', '수소', '전기차'],
    '기타 서비스': ['서비스']
  };
  const CERTS = ['벤처기업', '이노비즈', '메인비즈', '기업부설연구소', '여성기업', '장애인기업', '사회적기업', '수출실적'];
  const WANTS = ['자금(보조금)', '융자·보증', 'R&D', '인력·고용', '수출·판로', '마케팅·홍보', '교육·컨설팅', '시설·공간', '인증·특허'];
  const LS = 'pa-b2b-company-v1';
  const S = { sb: null, uid: null, notices: [], saved: new Map(), guides: [], res: null, bucket: 'ok', shown: 0, PAGE: 30 };

  function gate(html) {
    $('b2-app').hidden = true;
    const p = $('b2-gate'); p.hidden = false; $('b2-gate-msg').innerHTML = html;
    if (window.PA_SIGNUP && !p.querySelector('.pa-signup-guide') && /가입|로그인/.test(html)) { try { p.append(window.PA_SIGNUP.guide()); } catch (e) { /* 안내 없이 */ } }
  }

  /* ---------- 시작 ---------- */
  async function boot() {
    try { S.sb = await window.paClient(); } catch (e) { return gate('화면을 불러오지 못했습니다. 잠시 후 다시 열어 주세요.'); }
    const r = await S.sb.auth.getSession(); const session = r.data && r.data.session;
    if (!session) return gate('설계사 로그인 후 쓸 수 있어요. <a href="/members/#login">로그인하기</a>');
    S.uid = session.user.id;
    let prof = null;
    try {
      const [p] = await Promise.all([window.PA_SIGNUP.readProfile(S.sb, session), window.PA_SIGNUP.loadBranches(S.sb)]);
      if (p.error) throw p.error;
      prof = await window.PA_SIGNUP.resolveProfile(S.sb, p.data && p.data[0], session);
    } catch (e) { return gate('회원 정보를 확인하지 못했어요. 잠시 후 다시 시도해 주세요.'); }
    if (!window.PA_SIGNUP.complete(prof)) return gate('가입 정보를 먼저 입력해 주세요. <a href="/members/#signup">가입 정보 입력</a>');
    if (!prof || prof.status !== 'active') return gate(prof && prof.status === 'pending' ? '가입 승인 대기 중이에요. 관리자가 승인하면 쓸 수 있어요.' : '가입 승인된 설계사만 쓸 수 있어요.');
    S.sb.auth.onAuthStateChange((ev, s) => { if (ev !== 'INITIAL_SESSION' && (!s || s.user.id !== S.uid)) location.reload(); });
    $('b2-gate').hidden = true; $('b2-app').hidden = false;
    window.paToolReady = window.paToolReady || {}; window.paToolReady.b2b = true;
    buildForm(); bindTabs(); loadCompany();
    loadNotices(); loadSaved();
  }

  /* ---------- 입력 화면 ---------- */
  function buildForm() {
    $('f-region').insertAdjacentHTML('beforeend', REGIONS.map((x) => `<option>${x}</option>`).join(''));
    $('f-ind').insertAdjacentHTML('beforeend', Object.keys(INDS).map((x) => `<option>${esc(x)}</option>`).join(''));
    $('f-certs').insertAdjacentHTML('beforeend', CERTS.map((x) => `<label><input type="checkbox" value="${esc(x)}"> ${esc(x)}</label>`).join(''));
    $('f-want').insertAdjacentHTML('beforeend', WANTS.map((x) => `<label><input type="checkbox" value="${esc(x)}"> ${esc(x)}</label>`).join(''));
    $('b2-form').addEventListener('submit', (e) => { e.preventDefault(); run(true); });
    $('b2-reset').addEventListener('click', () => { if (!confirm('입력한 기업 정보를 지울까요?')) return; localStorage.removeItem(LS); $('b2-form').reset(); $('b2-result').hidden = true; });
    $('b2-q').addEventListener('input', () => { S.shown = 0; renderList(); });
    $('b2-more').addEventListener('click', () => renderList(true));
    $('b2-print').addEventListener('click', printReport);
    document.querySelectorAll('.b2-buckets [data-bucket]').forEach((b) => b.addEventListener('click', () => {
      S.bucket = b.dataset.bucket; S.shown = 0;
      document.querySelectorAll('.b2-buckets [data-bucket]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      renderList();
    }));
  }
  function company() {
    const v = (id) => $(id).value.trim();
    const num = (id) => (v(id) === '' ? null : Number(v(id)));
    return {
      name: v('f-name'), region: v('f-region'), ind: v('f-ind'), type: v('f-type'), est: v('f-est'),
      emp: num('f-emp'), rev: num('f-rev'), ceo: num('f-ceo'), female: $('f-female').checked,
      certs: [...$('f-certs').querySelectorAll('input:checked')].map((x) => x.value),
      want: [...$('f-want').querySelectorAll('input:checked')].map((x) => x.value)
    };
  }
  function loadCompany() {
    try {
      const c = JSON.parse(localStorage.getItem(LS) || 'null'); if (!c) return;
      const set = (id, val) => { if (val != null && $(id)) $(id).value = val; };
      set('f-name', c.name); set('f-region', c.region); set('f-ind', c.ind); set('f-type', c.type || '법인'); set('f-est', c.est);
      set('f-emp', c.emp); set('f-rev', c.rev); set('f-ceo', c.ceo); $('f-female').checked = !!c.female;
      $('f-certs').querySelectorAll('input').forEach((x) => { x.checked = (c.certs || []).includes(x.value); });
      $('f-want').querySelectorAll('input').forEach((x) => { x.checked = (c.want || []).includes(x.value); });
    } catch (e) { /* 무시 */ }
  }

  /* ---------- 자료 읽기 ---------- */
  async function loadNotices() {
    $('b2-data-info').textContent = '공고를 불러오는 중…';
    try {
      let all = [], from = 0;
      for (;;) {
        const r = await S.sb.from('b2b_notices').select('id,deadline,data,updated_at').eq('active', true).eq('is_latest', true).order('id', { ascending: false }).range(from, from + 999);
        if (r.error) throw r.error;
        all = all.concat(r.data || []);
        if (!r.data || r.data.length < 1000) break;
        from += 1000;
      }
      const today = new Date().toISOString().slice(0, 10);
      S.notices = all.filter((n) => !n.deadline || n.deadline >= today);
      const last = all.reduce((m, n) => (n.updated_at > m ? n.updated_at : m), '');
      $('b2-data-info').textContent = `신청 가능한 공고 ${S.notices.length.toLocaleString()}건 · 갱신 ${last ? new Date(last).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '-'}`;
      if (localStorage.getItem(LS)) run(false);
    } catch (e) { $('b2-data-info').textContent = '공고를 불러오지 못했습니다. 새로고침해 주세요.'; }
  }

  /* ---------- 판정 ---------- */
  function years(est) {
    if (!est) return null;
    const [y, m] = est.split('-').map(Number); const d = new Date();
    return Math.max(0, (d.getFullYear() - y) + (d.getMonth() + 1 - m) / 12);
  }
  function judge(n, c) {
    const d = n.data || {}, k = d.cond;
    const pass = [], fail = [], ask = [];
    // 지역
    const regs = d.regions || ['전국'];
    if (regs.includes('전국')) pass.push('지역: 전국 대상');
    else if (!c.region) ask.push('소재지(대상 지역: ' + regs.join('·') + ')');
    else if (regs.includes(c.region)) { pass.push('지역: ' + c.region); if (k && k.region_detail) ask.push('세부 지역 — ' + k.region_detail); }
    else fail.push('지역: ' + regs.join('·') + ' 기업 대상');
    if (!k) { ask.push('공고 조건을 아직 정리하지 못했습니다. 원문을 확인하세요.'); return { pass, fail, ask, bucket: fail.length ? 'no' : 'check' }; }
    // 대상 유형
    const t = k.targets || [];
    const biz = ['중소기업', '소상공인', '중견기업', '창업기업', '사회적경제기업'];
    if (t.length) {
      if (c.type === '예비') { if (t.includes('예비창업자') || t.includes('개인')) pass.push('대상: 예비창업자 가능'); else fail.push('대상: ' + t.join('·')); }
      else if (t.some((x) => biz.includes(x) && x !== '소상공인')) pass.push('대상: ' + t.filter((x) => biz.includes(x)).join('·'));
      else if (t.includes('소상공인')) {
        const lim = /제조|건설|운수/.test(c.ind) ? 10 : 5;
        if (c.emp == null) ask.push('소상공인 해당 여부(상시 근로자 ' + lim + '명 미만 등 — 원문 확인)');
        else if (c.emp >= lim) fail.push('대상: 소상공인(상시 근로자 ' + lim + '명 미만)');
        else pass.push('대상: 소상공인');
      }
      else if (t.every((x) => ['기관·대학', '단체·협회'].includes(x))) fail.push('대상: 기관·단체만 신청');
      else if (t.length === 1 && t[0] === '예비창업자') fail.push('대상: 예비창업자만');
      else if (t.includes('농어업인') && c.ind !== '농림·어업·식품') fail.push('대상: 농어업인');
      else ask.push('대상 유형 — ' + t.join('·'));
    }
    // 업력
    const age = years(c.est);
    if (k.biz_age_max_years != null || k.biz_age_min_years != null) {
      const rng = (k.biz_age_min_years != null ? k.biz_age_min_years + '년 이상 ' : '') + (k.biz_age_max_years != null ? k.biz_age_max_years + '년 이내' : '');
      if (c.type === '예비') { if (k.biz_age_max_years === 0 || k.biz_age_max_years == null) pass.push('업력: 예비창업'); else ask.push('업력 조건 ' + rng); }
      else if (age == null) ask.push('설립일(업력 ' + rng + ')');
      else if ((k.biz_age_max_years != null && age > k.biz_age_max_years + 0.01) || (k.biz_age_min_years != null && age < k.biz_age_min_years)) fail.push('업력: ' + rng + ' (현재 약 ' + age.toFixed(1) + '년)');
      else pass.push('업력: ' + rng);
    }
    // 근로자 수
    if (k.employees_min != null || k.employees_max != null) {
      const rng = (k.employees_min != null ? k.employees_min + '명 이상 ' : '') + (k.employees_max != null ? k.employees_max + '명 이하' : '');
      if (c.emp == null) ask.push('상시 근로자 수(' + rng + ')');
      else if ((k.employees_min != null && c.emp < k.employees_min) || (k.employees_max != null && c.emp > k.employees_max)) fail.push('근로자 수: ' + rng);
      else pass.push('근로자 수: ' + rng);
    }
    // 매출
    if (k.revenue_min_eok != null || k.revenue_max_eok != null) {
      const rng = (k.revenue_min_eok != null ? k.revenue_min_eok + '억 이상 ' : '') + (k.revenue_max_eok != null ? k.revenue_max_eok + '억 이하' : '');
      if (c.rev == null) ask.push('연매출(' + rng + ')');
      else if ((k.revenue_min_eok != null && c.rev < k.revenue_min_eok) || (k.revenue_max_eok != null && c.rev > k.revenue_max_eok)) fail.push('매출: ' + rng);
      else pass.push('매출: ' + rng);
    }
    // 대표자
    if (k.ceo_age_max != null) {
      if (c.ceo == null) ask.push('대표자 나이(만 ' + k.ceo_age_max + '세 이하)');
      else if (c.ceo > k.ceo_age_max) fail.push('대표자 나이: 만 ' + k.ceo_age_max + '세 이하');
      else pass.push('대표자 나이 조건 충족');
    }
    if (k.ceo_female_only) { if (c.female) pass.push('여성 대표'); else fail.push('여성 대표 기업만'); }
    // 인증
    (k.certs_required || []).forEach((x) => { if (c.certs.some((y) => x.includes(y) || y.includes(x))) pass.push('인증: ' + x); else ask.push('필수 인증 — ' + x); });
    // 업종
    const words = INDS[c.ind] || [];
    const hit = (arr) => (arr || []).filter((x) => words.some((w) => String(x).includes(w)));
    if ((k.industries_exclude || []).length && c.ind && hit(k.industries_exclude).length) fail.push('제외 업종: ' + hit(k.industries_exclude).join('·'));
    if ((k.industries_include || []).length) {
      if (!c.ind) ask.push('업종(대상: ' + k.industries_include.slice(0, 4).join('·') + ')');
      else {
        /* 넓은 업종(예: '제조업')과 맞을 때만 통과. 세부 품목·기술 조건은 설계사가 확인하도록 '확인 필요'로 둔다. */
        const broad = (k.industries_include || []).filter((x) => new RegExp('^' + words[0] + '(업|기업|업체|분야|업종)?$').test(String(x).replace(/\s/g, '')));
        if (broad.length) pass.push('업종: ' + broad.join('·'));
        else ask.push('업종 해당 여부 — 대상: ' + k.industries_include.slice(0, 4).join('·'));
      }
    }
    if (/(운영|수행|전문|주관|멘토|협력|위탁|보육)\s*기관|기관\s*모집|(심사|평가|자문)\s*위원|(멘토|강사|전문가|컨설턴트)\s*(모집|풀|위촉)/.test(d.title || '')) ask.push('기관·전문가를 모집하는 공고일 수 있음 — 일반 기업 지원인지 원문 확인');
    if (k.confidence === 'low') ask.push('공고 조건 정리가 불확실합니다. 원문을 꼭 확인하세요.');
    return { pass, fail, ask, bucket: fail.length ? 'no' : (ask.length ? 'check' : 'ok') };
  }
  function run(scroll) {
    const c = company();
    try { localStorage.setItem(LS, JSON.stringify(c)); } catch (e) { /* 저장 생략 */ }
    if (!S.notices.length) { $('b2-data-info').textContent = '공고를 아직 불러오지 못했습니다.'; return; }
    const want = new Set(c.want);
    const res = S.notices.map((n) => {
      const j = judge(n, c);
      const types = (n.data.cond && n.data.cond.support_types) || [];
      const score = (types.some((x) => want.has(x)) ? 2 : 0) + (j.pass.length * 0.1) - (j.ask.length * 0.05);
      return { n, j, score, types };
    });
    const dd = (x) => x.n.deadline || '9999-12-31';
    res.sort((a, b) => b.score - a.score || dd(a).localeCompare(dd(b)));
    S.res = res; S.company = c; S.shown = 0;
    const cnt = { ok: 0, check: 0, no: 0 }; res.forEach((r) => { cnt[r.j.bucket]++; });
    ['ok', 'check', 'no'].forEach((b) => { $('n-' + b).textContent = cnt[b].toLocaleString(); });
    $('b2-summary').textContent = `${c.name ? c.name + ' · ' : ''}${c.region || '지역 미입력'} · ${c.ind || '업종 미입력'} 기준으로 공고 ${res.length.toLocaleString()}건을 확인했습니다. 빈칸이 많을수록 '확인 필요'가 늘어납니다.`;
    S.bucket = cnt.ok ? 'ok' : 'check';
    document.querySelectorAll('.b2-buckets [data-bucket]').forEach((x) => x.setAttribute('aria-selected', String(x.dataset.bucket === S.bucket)));
    $('b2-result').hidden = false; renderList();
    if (scroll) $('b2-result-title').focus();
  }

  /* ---------- 결과 그리기 ---------- */
  function dday(d) {
    if (!d) return '';
    const t = new Date(); t.setHours(0, 0, 0, 0);
    const n = Math.round((new Date(d + 'T00:00:00') - t) / 86400000);
    return n === 0 ? '오늘 마감' : n > 0 ? 'D-' + n : '';
  }
  function card(r, opts) {
    const n = r.n, d = n.data || {}, k = d.cond || {}, j = r.j;
    const saved = S.saved.has(n.id);
    const ev = (k.evidence || []).slice(0, 6).map((e) => `<li><span class="b2-ev-f">${esc(fieldName(e.field))}</span> “${esc(e.quote)}”</li>`).join('');
    const reasons = (j ? [].concat(j.fail.map((x) => `<li class="is-no">✕ ${esc(x)}</li>`), j.pass.map((x) => `<li class="is-ok">✓ ${esc(x)}</li>`), j.ask.map((x) => `<li class="is-ask">? ${esc(x)}</li>`)) : []).join('');
    const other = (k.other_required || []).slice(0, 6).map((x) => `<li>${esc(x)}</li>`).join('');
    const dl = dday(n.deadline);
    return `<li class="pa-card b2-item" data-id="${esc(n.id)}">
      <div class="b2-item-top">
        <p class="b2-meta">${esc(d.field || '')}${d.field ? ' · ' : ''}${esc(d.executor || d.agency || '')}</p>
        <button type="button" class="b2-star" data-star="${esc(n.id)}" aria-pressed="${saved}" aria-label="관심 공고 ${saved ? '해제' : '저장'}">${saved ? '★' : '☆'}</button>
      </div>
      <h3 class="b2-title"><a href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">${esc(d.title)}</a></h3>
      <p class="b2-facts">${n.deadline ? `<span class="b2-dl${/D-[0-7]$|오늘/.test(dl) ? ' is-soon' : ''}">마감 ${esc(n.deadline)}${dl ? ' (' + dl + ')' : ''}</span>` : `<span class="b2-dl">${esc((k.deadline_note || d.period || '기간 원문 확인'))}</span>`}
        ${k.support_amount ? `<span>지원: ${esc(k.support_amount)}</span>` : ''}
        ${(r.types || []).slice(0, 3).map((x) => `<span class="b2-tag">${esc(x)}</span>`).join('')}
        ${d.group_size > 1 ? `<span class="b2-tag b2-tag--muted">같은 사업 공고 ${d.group_size}건 중 최신</span>` : ''}</p>
      ${reasons ? `<ul class="b2-reasons">${reasons}</ul>` : ''}
      <details class="b2-more-info"><summary>근거 문장·추가 자격 보기</summary>
        ${ev ? `<p class="b2-sub">공고 원문 근거</p><ul class="b2-ev">${ev}</ul>` : '<p class="b2-hint">정리된 근거 문장이 없습니다. 원문을 확인하세요.</p>'}
        ${other ? `<p class="b2-sub">그 밖의 신청 자격(원문 확인)</p><ul class="b2-other">${other}</ul>` : ''}
        ${k.summary ? `<p class="b2-sub">AI 요약 <small>(설계사 내부용 · 고객에게는 원문을 보여 주세요)</small></p><p class="b2-ai">${esc(k.summary)}</p>` : ''}
        ${d.contact ? `<p class="b2-sub">문의처</p><p>${esc(d.contact)}</p>` : ''}
      </details>
      <p class="b2-links"><a href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">기업마당 원문 ↗</a>${d.apply_url ? ` <a href="${esc(d.apply_url)}" target="_blank" rel="noopener noreferrer">신청 사이트 ↗</a>` : ''}</p>
    </li>`;
  }
  function fieldName(f) {
    return ({ regions: '지역', region_detail: '세부지역', targets: '대상', biz_age_max_years: '업력', biz_age_min_years: '업력', employees_min: '근로자', employees_max: '근로자', revenue_min_eok: '매출', revenue_max_eok: '매출', industries_include: '업종', industries_exclude: '제외업종', ceo_age_max: '대표나이', ceo_female_only: '여성대표', certs_required: '인증', other_required: '기타자격', support_types: '지원내용', support_amount: '지원규모', deadline: '마감' })[f] || '근거';
  }
  function filtered() {
    const q = $('b2-q').value.trim();
    return (S.res || []).filter((r) => r.j.bucket === S.bucket && (!q || JSON.stringify([r.n.data.title, r.n.data.summary, r.n.data.tags, r.n.data.cond && r.n.data.cond.summary]).includes(q)));
  }
  function renderList(more) {
    const list = filtered();
    S.shown = more ? S.shown + S.PAGE : S.PAGE;
    $('b2-list').innerHTML = list.slice(0, S.shown).map((r) => card(r)).join('') || '<li class="b2-empty">해당하는 공고가 없습니다.</li>';
    $('b2-more').hidden = list.length <= S.shown;
    bindStars($('b2-list'));
  }

  /* ---------- 관심 공고 ---------- */
  async function loadSaved() {
    try {
      const r = await S.sb.from('b2b_saved').select('notice_id,created_at');
      if (r.error) throw r.error;
      S.saved = new Map((r.data || []).map((x) => [x.notice_id, x]));
    } catch (e) { S.saved = new Map(); }
    $('b2-saved-n').textContent = S.saved.size ? String(S.saved.size) : '';
  }
  function bindStars(root) {
    root.querySelectorAll('[data-star]').forEach((b) => b.addEventListener('click', async () => {
      const id = b.dataset.star, on = !S.saved.has(id); b.disabled = true;
      try {
        const r = on ? await S.sb.from('b2b_saved').insert({ notice_id: id }) : await S.sb.from('b2b_saved').delete().eq('notice_id', id);
        if (r.error) throw r.error;
        if (on) S.saved.set(id, { notice_id: id }); else S.saved.delete(id);
        b.textContent = on ? '★' : '☆'; b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', '관심 공고 ' + (on ? '해제' : '저장'));
        $('b2-saved-n').textContent = S.saved.size ? String(S.saved.size) : '';
        if (!on && root === $('b2-saved-list')) renderSaved();
      } catch (e) { alert('저장하지 못했습니다. 잠시 후 다시 시도해 주세요.'); }
      b.disabled = false;
    }));
  }
  async function renderSaved() {
    const ids = [...S.saved.keys()];
    if (!ids.length) { $('b2-saved-list').innerHTML = '<li class="b2-empty">저장한 공고가 없습니다. 결과 카드의 ☆를 누르면 여기에 모입니다.</li>'; return; }
    const r = await S.sb.from('b2b_notices').select('id,deadline,data,active').in('id', ids);
    const rows = (r.data || []).sort((a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999'));
    const c = S.company || company();
    $('b2-saved-list').innerHTML = rows.map((n) => card({ n, j: judge(n, c), types: (n.data.cond && n.data.cond.support_types) || [] }).replace('<h3 class="b2-title">', n.active ? '<h3 class="b2-title">' : '<p class="b2-closed">마감·종료된 공고</p><h3 class="b2-title">')).join('');
    bindStars($('b2-saved-list'));
  }

  /* ---------- 자료실 ---------- */
  async function loadGuides() {
    if (S.guides.length) return;
    $('b2-toc').innerHTML = '<li class="b2-hint">불러오는 중…</li>';
    const r = await S.sb.from('b2b_guides').select('slug,title,body_md,sort,updated_at').order('sort');
    S.guides = r.data || [];
    $('b2-toc').innerHTML = S.guides.map((g) => `<li><button type="button" data-guide="${esc(g.slug)}">${esc(g.title)}</button></li>`).join('') || '<li class="b2-hint">자료를 준비 중입니다.</li>';
    $('b2-toc').querySelectorAll('[data-guide]').forEach((b) => b.addEventListener('click', () => openGuide(b.dataset.guide)));
    const want = (location.hash.match(/^#guide=(.+)$/) || [])[1];
    if (want) openGuide(decodeURIComponent(want));
  }
  function openGuide(slug) {
    const g = S.guides.find((x) => x.slug === slug); if (!g) return;
    $('b2-toc').querySelectorAll('[data-guide]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.guide === slug)));
    $('b2-doc').innerHTML = md(g.body_md);
    history.replaceState(null, '', '#guide=' + encodeURIComponent(slug));
    $('b2-doc').focus(); $('b2-doc').scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  /* 작은 마크다운 변환기(우리 자료 전용): 먼저 전부 이스케이프한 뒤 허용 문법만 태그로 바꾼다. */
  function md(src) {
    const inline = (s) => esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (m, t, u) => `<a href="${u.replace(/&amp;/g, '&').replace(/"/g, '%22')}" target="_blank" rel="noopener noreferrer">${t}</a>`)
      .replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, (m, p, u) => `${p}<a href="${u.replace(/&amp;/g, '&')}" target="_blank" rel="noopener noreferrer">${u}</a>`);
    const lines = String(src || '').replace(/\r/g, '').split('\n');
    let out = '', list = null, table = null;
    const close = () => { if (list) { out += `</${list}>`; list = null; } if (table) { out += '</tbody></table></div>'; table = null; } };
    for (const raw of lines) {
      const l = raw.replace(/\s+$/, '');
      let m;
      if (/^\|.*\|$/.test(l)) {
        const cells = l.slice(1, -1).split('|').map((x) => x.trim());
        if (cells.every((x) => /^:?-{2,}:?$/.test(x))) continue;
        if (!table) { close(); out += '<div class="b2-table"><table><thead><tr>' + cells.map((x) => `<th>${inline(x)}</th>`).join('') + '</tr></thead><tbody>'; table = 1; continue; }
        out += '<tr>' + cells.map((x) => `<td>${inline(x)}</td>`).join('') + '</tr>'; continue;
      }
      if ((m = l.match(/^(#{1,4})\s+(.*)$/))) { close(); const h = Math.min(4, m[1].length + 1); out += `<h${h}>${inline(m[2])}</h${h}>`; continue; }
      if ((m = l.match(/^\s*[-*]\s+(?:\[( |x)\]\s+)?(.*)$/))) { if (list !== 'ul') { close(); out += '<ul>'; list = 'ul'; } out += `<li>${m[1] != null ? (m[1] === 'x' ? '☑ ' : '☐ ') : ''}${inline(m[2])}</li>`; continue; }
      if ((m = l.match(/^\s*\d+[.)]\s+(.*)$/))) { if (list !== 'ol') { close(); out += '<ol>'; list = 'ol'; } out += `<li>${inline(m[1])}</li>`; continue; }
      if ((m = l.match(/^>\s?(.*)$/))) { close(); out += `<blockquote>${inline(m[1])}</blockquote>`; continue; }
      if (/^---+$/.test(l)) { close(); out += '<hr>'; continue; }
      if (!l.trim()) { close(); continue; }
      close(); out += `<p>${inline(l)}</p>`;
    }
    close();
    return out;
  }

  /* ---------- 탭 ---------- */
  function bindTabs() {
    const tabs = [['find', null], ['saved', renderSaved], ['guide', loadGuides]];
    tabs.forEach(([name, fn]) => $('b2-tab-' + name).addEventListener('click', () => {
      tabs.forEach(([n]) => { $('b2-tab-' + n).setAttribute('aria-selected', String(n === name)); $('b2-pane-' + n).hidden = n !== name; });
      if (fn) fn();
    }));
    if (/^#guide/.test(location.hash)) $('b2-tab-guide').click();
  }

  /* ---------- 인쇄용 상담 준비 보고서(내부용) ---------- */
  function printReport() {
    if (!S.res) return;
    const c = S.company, ok = S.res.filter((r) => r.j.bucket === 'ok').slice(0, 15), ck = S.res.filter((r) => r.j.bucket === 'check').slice(0, 15);
    const asks = {}; ck.forEach((r) => r.j.ask.forEach((a) => { const key = a.split(/[(—]/)[0].trim(); asks[key] = (asks[key] || 0) + 1; }));
    const row = (r) => `<tr><td>${esc(r.n.data.title)}</td><td>${esc(r.n.data.executor || r.n.data.agency || '')}</td><td>${esc(r.n.deadline || (r.n.data.cond && r.n.data.cond.deadline_note) || '')}</td><td>${esc((r.n.data.cond && r.n.data.cond.support_amount) || '')}</td><td class="b2-url">${esc(r.n.data.url)}</td></tr>`;
    $('b2-report').innerHTML = `<h1>상담 준비 보고서 <small>(설계사 내부용 · 고객 제출용 아님)</small></h1>
      <p>작성일 ${new Date().toLocaleDateString('ko-KR')} · 출처: 기업마당 공고 · 이 보고서는 사전 검토 자료이며 선정·지원을 보장하지 않습니다.</p>
      <h2>기업 정보</h2><p>${esc(c.name || '(이름 미입력)')} · ${esc(c.region || '-')} · ${esc(c.ind || '-')} · ${esc(c.type)} · 설립 ${esc(c.est || '-')} · 근로자 ${c.emp ?? '-'}명 · 매출 ${c.rev ?? '-'}억 · 인증 ${esc(c.certs.join(', ') || '없음')}</p>
      <h2>해당 가능성이 높은 공고 (${ok.length})</h2><table><thead><tr><th>공고</th><th>수행기관</th><th>마감</th><th>지원</th><th>원문</th></tr></thead><tbody>${ok.map(row).join('') || '<tr><td colspan="5">없음</td></tr>'}</tbody></table>
      <h2>확인하면 판정할 수 있는 공고 (${ck.length})</h2><table><thead><tr><th>공고</th><th>수행기관</th><th>마감</th><th>지원</th><th>원문</th></tr></thead><tbody>${ck.map(row).join('') || '<tr><td colspan="5">없음</td></tr>'}</tbody></table>
      <h2>대표자에게 확인할 것</h2><ul>${Object.entries(asks).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([k, v]) => `<li>${esc(k)} <small>(공고 ${v}건 관련)</small></li>`).join('') || '<li>없음</li>'}</ul>
      <p class="b2-foot">지원사업 안내는 보험계약 체결과 무관합니다. 신청 대행·선정 보장 안내 금지. 세무·법률·노무는 전문가 확인.</p>`;
    window.print();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  setTimeout(() => { if (!(window.paToolReady || {}).b2b && $('b2-gate') && !$('b2-gate').hidden && /확인하는 중/.test($('b2-gate-msg').textContent)) $('b2-load-error').hidden = false; }, 15000);
})();
