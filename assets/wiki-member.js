/* 보험위키 설계사 전용 원문: 승인 회원만(wiki_member_sections, RLS). */
(function () {
  const msg = document.getElementById('wm-msg'), list = document.getElementById('wm-list');
  let epoch = 0;
  function gate(text) {
    document.querySelector('#wm .wm-contents')?.remove();
    msg.replaceChildren(document.createTextNode(text + ' '));
    const link = document.createElement('a'); link.href = '/members/#signup'; link.textContent = '로그인·가입 정보 입력'; msg.append(link);
    list.replaceChildren(window.PA_SIGNUP.guide());
  }
  const clean = (html) => { const t = document.createElement('template'); t.innerHTML = html || '';
    t.content.querySelectorAll('script,style,iframe,object,embed,link,meta').forEach(n => n.remove());
    t.content.querySelectorAll('*').forEach(n => [...n.attributes].forEach(a => n.removeAttribute(a.name))); return t.content; };
  function renderContents() {
    const headings = list.querySelectorAll(':scope > .qa-section > h2:first-child');
    if (headings.length < 3) return;
    const contents = document.createElement('details');
    contents.className = 'wm-contents';
    const summary = document.createElement('summary');
    summary.textContent = '목차';
    const entries = document.createElement('ul');
    headings.forEach(heading => {
      heading.tabIndex = -1;
      const item = document.createElement('li'), link = document.createElement('a');
      link.href = '#' + encodeURIComponent(heading.parentElement.id);
      link.textContent = heading.textContent;
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        contents.open = false;
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:'start', behavior:'instant'});
      });
      item.append(link);
      entries.append(item);
    });
    contents.append(summary, entries);
    document.querySelector('#wm .qa-hero h1').before(contents);
  }
  async function run() {
    let sb; try { sb = await window.paClient(); } catch (e) { msg.textContent = '잠시 후 다시 열어 주세요.'; return; }
    let owner;
    sb.auth.onAuthStateChange((event, session) => {
      if (event === 'INITIAL_SESSION') return;
      const next = session && session.user ? session.user.id : null;
      if (owner !== undefined && next !== owner) { epoch++; gate('로그인 정보가 바뀌었습니다. 다시 로그인한 뒤 열어 주세요.'); }
      owner = next;
    });
    const generation = ++epoch;
    const { data: { session } } = await sb.auth.getSession();
    if (generation !== epoch) return;
    const sessionOwner = session && session.user ? session.user.id : null;
    if (owner !== undefined && owner !== sessionOwner) { gate('로그인 정보가 바뀌었습니다. 다시 로그인한 뒤 열어 주세요.'); return; }
    owner = sessionOwner;
    if (!session) { gate('설계사 로그인 후 볼 수 있어요.'); return; }
    try {
      const response = await sb.rpc('my_profile');
      if (generation !== epoch) return;
      if (response.error) throw response.error;
      // 본부 목록을 기다린 뒤 회원 상세 조회가 시작될 때도 현재 계정을 다시 확인한다.
      const profileClient = {
        from(table) {
          if (generation !== epoch) throw new Error('stale_session');
          return sb.from(table);
        }
      };
      const profile = await window.PA_SIGNUP.resolveProfile(profileClient, response.data && response.data[0], session);
      if (generation !== epoch) return;
      if (!window.PA_SIGNUP.complete(profile)) { gate('이름·휴대폰·소속 본부와 개인정보 동의를 완료해야 가입 신청이 접수됩니다.'); return; }
      if (profile.status !== 'active') { gate('가입 승인된 설계사만 볼 수 있어요. 관리자 승인 후 다시 열어 주세요.'); return; }
    } catch (_) { if (generation === epoch) gate('가입 정보를 확인하지 못했습니다. 잠시 후 다시 열어 주세요.'); return; }
    let sections;
    try {
      const { data, error } = await sb.from('wiki_member_sections').select('key,title,body_html').order('key');
      if (error || !Array.isArray(data)) throw new Error('wiki_sections_unavailable');
      sections = data;
    } catch (_) {
      if (generation === epoch) msg.textContent = '자료를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.';
      return;
    }
    if (generation !== epoch) return;
    if (!sections.length) { msg.textContent = '현재 표시할 자료가 없습니다.'; return; }
    msg.textContent = '회원 전용: 외부 공유 금지';
    list.replaceChildren();
    sections.forEach(r => { const s = document.createElement('section'); s.id = r.key; s.className = 'qa-section';
      const h = document.createElement('h2'); h.textContent = r.title; s.append(h, clean(r.body_html)); list.append(s); });
    renderContents();
    if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
  }
  run();
})();
