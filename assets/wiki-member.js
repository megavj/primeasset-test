/* 보험위키 설계사 전용 원문: 승인 회원만(wiki_member_sections, RLS). */
(function () {
  const msg = document.getElementById('wm-msg'), list = document.getElementById('wm-list');
  let epoch = 0;
  function gate(text, href, label, guide = false) {
    resetContents();
    msg.replaceChildren(document.createTextNode(text + ' '));
    if (href) {
      const link = document.createElement('a'); link.href = href; link.textContent = label; msg.append(link);
    } else {
      const retry = document.createElement('button'); retry.type = 'button'; retry.className = 'g-btn g-btn--pri'; retry.textContent = '다시 시도';
      retry.addEventListener('click', start); msg.append(retry);
    }
    if (guide) list.append(window.PA_SIGNUP.guide());
  }
  const contents = document.getElementById('wm-contents'), links = document.getElementById('wm-links');
  const search = document.getElementById('wm-search'), clear = document.getElementById('wm-clear');
  const count = document.getElementById('wm-count'), empty = document.getElementById('wm-empty');
  const more = document.getElementById('wm-more'), template = document.getElementById('wm-section');
  const nav = document.querySelector('[data-site-nav]');
  const compact = matchMedia('(max-width:820px)');
  let entries = [], matches = [], current = null;

  function resetContents() {
    entries = matches = [];
    current = null;
    window.CSS?.highlights?.delete('wm-match');
    contents.hidden = true;
    search.value = count.textContent = '';
    empty.hidden = clear.hidden = more.hidden = true;
    list.hidden = false;
    list.replaceChildren();
    links.replaceChildren();
  }

  function expandLinks(expanded) {
    links.classList.toggle('wm-short', !expanded);
    more.setAttribute('aria-expanded', String(expanded));
    more.textContent = expanded ? '목차 줄이기' : '목차 전체 보기';
  }

  function markCurrent(entry) {
    if (current === entry) return;
    current?.link.removeAttribute('aria-current');
    current = entry;
    if (!entry) return;
    entry.link.setAttribute('aria-current', 'location');
    // 목차 안에서만 현재 항목을 따라간다. 문서의 읽는 위치는 바꾸지 않는다.
    if (!compact.matches && contents.open && !links.contains(document.activeElement)) {
      const bounds = links.getBoundingClientRect(), row = entry.link.getBoundingClientRect();
      if (row.top < bounds.top) links.scrollTop += row.top - bounds.top;
      if (row.bottom > bounds.bottom) links.scrollTop += row.bottom - bounds.bottom;
    }
  }

  function trackReading() {
    if (!matches.length) return;
    const top = Math.max(0, nav.getBoundingClientRect().bottom);
    if (compact.matches && matches[0].section.getBoundingClientRect().top > top + 60) return;
    // 마지막 몇 항목은 화면 위까지 스크롤할 공간이 없어도 선택한 제목을 표시한다.
    if (current && scrollY + innerHeight >= document.documentElement.scrollHeight - 1 &&
        current.section.getBoundingClientRect().top >= top) return;
    markCurrent(matches.find(item => item.section.getBoundingClientRect().bottom > top + 60) || matches.at(-1));
  }

  function showEntry(entry) {
    if (!entry) return;
    if (compact.matches) contents.open = false;
    entry.heading.focus({preventScroll:true});
    entry.section.scrollIntoView({block:'start', behavior:'instant'});
    markCurrent(entry);
  }

  function openContents(entry) {
    contents.open = true;
    markCurrent(entry);
    if (entry.item.classList.contains('wm-extra')) expandLinks(true);
    contents.querySelector('summary').focus({preventScroll:true});
    contents.scrollIntoView({block:'start', behavior:'instant'});
  }

  // 지원하는 브라우저에서는 원문 DOM과 복사할 글을 그대로 둔 채 검색어만 칠한다.
  function highlight(words) {
    if (!window.CSS?.highlights || !window.Highlight) return;
    CSS.highlights.delete('wm-match');
    if (!words.length) return;
    const marks = new Highlight();
    for (const {heading, body, link} of matches) {
      for (const root of [heading, body, link]) {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        for (let node; (node = walker.nextNode());) {
          const text = node.data.toLowerCase();
          if (text.length !== node.length) continue;
          for (const word of words) {
            let pos = text.indexOf(word);
            while (pos !== -1) {
              const range = document.createRange();
              range.setStart(node, pos);
              range.setEnd(node, pos + word.length);
              marks.add(range);
              pos = text.indexOf(word, pos + word.length);
            }
          }
        }
      }
    }
    CSS.highlights.set('wm-match', marks);
  }

  const normalize = value => value.normalize('NFC').toLowerCase().trim();
  function filter() {
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    matches = [];
    for (const entry of entries) {
      const hit = words.every(word => entry.text.includes(word));
      entry.item.hidden = entry.section.hidden = !hit;
      if (hit) {
        entry.item.classList.toggle('wm-extra', matches.length >= 3);
        matches.push(entry);
      }
    }
    highlight(words);
    clear.hidden = !search.value;
    count.textContent = (words.length ? '검색 결과 ' : '') + matches.length + '개';
    empty.hidden = !!matches.length;
    list.hidden = !matches.length;
    more.hidden = matches.length <= 3;
    expandLinks(false);
    links.scrollTop = 0;
    markCurrent(matches[0]);
    const layout = contents.parentElement;
    if (layout.getBoundingClientRect().top < nav.getBoundingClientRect().bottom) {
      layout.scrollIntoView({block:'start', behavior:'instant'});
    }
  }

  function clearSearch() {
    search.value = '';
    contents.open = true;
    filter();
    search.focus();
  }

  function followHash() {
    if (!location.hash || !entries.length) return;
    let key = location.hash.slice(1);
    try { key = decodeURIComponent(key); } catch (_) { /* 원래 키 그대로 찾는다. */ }
    const target = entries.find(entry => entry.section.id === key);
    if (!target) return;
    if (target.section.hidden) clearSearch();
    showEntry(target);
  }

  function enableCopy(section, body, title) {
    const button = section.querySelector('.wm-copy'), label = button.querySelector('span');
    const status = section.querySelector('.wm-status');
    button.setAttribute('aria-label', '원문 복사 · ' + title);
    let timer, copying = false;
    button.addEventListener('click', async () => {
      if (!section.isConnected || section.hidden || copying) return;
      clearTimeout(timer);
      label.textContent = '원문 복사';
      status.textContent = '';
      copying = true;
      button.setAttribute('aria-busy', 'true');
      try {
        // 정제된 본문만 일반 텍스트로 복사한다. 표의 셀·행과 문단 구분도 유지한다.
        await navigator.clipboard.writeText(body.innerText.trim());
        if (!section.isConnected) return;
        label.textContent = status.textContent = '복사 완료';
        status.classList.add('sr');
        timer = setTimeout(() => {
          label.textContent = '원문 복사';
          status.textContent = '';
        }, 2000);
      } catch (_) {
        if (!section.isConnected || section.hidden) return;
        status.classList.remove('sr');
        status.textContent = '복사하지 못했습니다. 원문을 직접 복사해 주세요.';
        window.getSelection()?.selectAllChildren(body);
      } finally {
        copying = false;
        button.removeAttribute('aria-busy');
      }
    });
  }

  function renderContents(sections) {
    resetContents();
    contents.open = true;
    contents.hidden = false;
    entries = sections.map((row, index) => {
      const section = template.content.firstElementChild.cloneNode(true);
      const heading = section.querySelector('h2'), body = section.querySelector('.wm-body');
      section.id = row.key;
      heading.textContent = row.title;
      body.append(window.PA_SIGNUP.cleanArticle(row.body_html));
      const item = document.createElement('li'), link = document.createElement('a');
      link.href = '#' + encodeURIComponent(row.key);
      link.dataset.number = String(index + 1).padStart(2, '0');
      link.textContent = row.title;
      const entry = {section, heading, body, item, link};
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        showEntry(entry);
      });
      section.querySelector('.wm-return').addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openContents(entry);
      });
      enableCopy(section, body, row.title);
      item.append(link);
      links.append(item);
      list.append(section);
      return entry;
    });
    // 렌더링된 글만 한 번 읽고, 이후 입력과 검색은 이 화면 안에서 처리한다.
    for (const entry of entries) {
      const text = entry.body.innerText.trim();
      entry.text = normalize(entry.heading.textContent + ' ' + text);
      if (!text) entry.section.querySelector('.wm-copy').hidden = true;
    }
    filter();
    // 빠른 응답에서는 브라우저의 초기 앵커 이동이 제목 초점을 덮지 않도록 기다린다.
    if (location.hash) {
      if (document.readyState === 'complete') followHash();
      else window.addEventListener('load', () => requestAnimationFrame(followHash), {once:true});
    }
  }

  search.addEventListener('input', filter);
  search.addEventListener('keydown', event => {
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'Enter' && matches.length) {
      event.preventDefault();
      showEntry(matches[0]);
    } else if (event.key === 'Escape' && search.value) {
      event.preventDefault();
      clearSearch();
    }
  });
  clear.addEventListener('click', clearSearch);
  document.getElementById('wm-reset').addEventListener('click', clearSearch);
  more.addEventListener('click', () => {
    const expand = links.classList.contains('wm-short');
    expandLinks(expand);
    if (expand) matches[3]?.link.focus();
    else contents.scrollIntoView({block:'start', behavior:'instant'});
  });
  window.addEventListener('hashchange', followHash);
  window.addEventListener('scroll', trackReading, {passive:true});
  window.addEventListener('resize', trackReading);

  let subscription;
  async function run() {
    const policy = window.PA_SIGNUP;
    const sb = await policy.within(() => window.paClient());
    let owner;
    subscription = sb.auth.onAuthStateChange((event, session) => {
      if (event === 'INITIAL_SESSION') return;
      const next = session && session.user ? session.user.id : null;
      if (owner !== undefined && next !== owner) { epoch++; gate('로그인 정보가 바뀌었습니다. 다시 로그인한 뒤 열어 주세요.'); }
      owner = next;
    }).data?.subscription;
    const generation = ++epoch;
    const { data, error } = await policy.within(() => sb.auth.getSession());
    if (error) throw error;
    const session = data?.session;
    if (generation !== epoch) return;
    const sessionOwner = session && session.user ? session.user.id : null;
    if (owner !== undefined && owner !== sessionOwner) { gate('로그인 정보가 바뀌었습니다. 다시 로그인한 뒤 열어 주세요.'); return; }
    owner = sessionOwner;
    if (!session) { gate('설계사 로그인 후 볼 수 있어요.', '/members/#login', '로그인'); return; }
    try {
      const response = await policy.within(() => policy.readProfile(sb, session));
      if (generation !== epoch) return;
      if (response.error) throw response.error;
      // 본부 목록을 기다린 뒤 회원 상세 조회가 시작될 때도 현재 계정을 다시 확인한다.
      const profileClient = {
        from(table) {
          if (generation !== epoch) throw new Error('stale_session');
          return sb.from(table);
        }
      };
      const profile = await policy.within(() => policy.resolveProfile(profileClient, response.data?.[0], session));
      if (generation !== epoch) return;
      if (!window.PA_SIGNUP.complete(profile)) { gate('이름·휴대폰·소속 본부와 개인정보 동의를 완료해야 가입 신청이 접수됩니다.', '/members/#signup', '가입 정보 입력', true); return; }
      if (profile.status !== 'active') { gate('가입 승인된 설계사만 볼 수 있어요.', '/members/#home', '회원 상태 확인'); return; }
    } catch (_) { if (generation === epoch) gate('가입 정보를 확인하지 못했습니다. 잠시 후 다시 열어 주세요.'); return; }
    let sections;
    try {
      const { data, error } = await policy.within(() => sb.from('wiki_member_sections').select('key,title,body_html').order('key'));
      if (error || !Array.isArray(data)) throw new Error('wiki_sections_unavailable');
      sections = data;
    } catch (_) {
      if (generation === epoch) gate('자료를 불러오지 못했습니다. 연결을 확인해 주세요.');
      return;
    }
    if (generation !== epoch) return;
    if (!sections.length) { msg.textContent = '현재 표시할 자료가 없습니다.'; return; }
    msg.textContent = '회원 전용: 외부 공유 금지';
    renderContents(sections);
  }
  function start() {
    subscription?.unsubscribe();
    msg.textContent = '회원 정보를 확인하고 있습니다…';
    run().catch(() => gate('회원 정보를 확인하지 못했습니다. 연결을 확인해 주세요.'));
  }
  start();
})();
