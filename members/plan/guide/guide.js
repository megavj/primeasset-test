(() => {
  'use strict';
  const content = document.getElementById('app');
  const gate = document.getElementById('gate');

  function enableContents() {
    const links = [...document.querySelectorAll('.guide-index a')];
    const headings = links.map(link => document.getElementById(link.hash.slice(1)));
    let previous = -1;
    let scheduled = false;

    function markSection() {
      scheduled = false;
      if (content.hidden) return;
      const boundary = parseFloat(getComputedStyle(headings[0]).scrollMarginTop) + 2;
      let current = 0;
      for (let i = 1; i < headings.length; i++) {
        if (headings[i].getBoundingClientRect().top > boundary) break;
        current = i;
      }
      if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
        current = headings.length - 1;
      }
      if (current === previous) return;
      if (previous >= 0) links[previous].removeAttribute('aria-current');
      links[current].setAttribute('aria-current', 'location');
      previous = current;
    }
    function scheduleUpdate() {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(markSection);
    }

    // 로그인 확인 중에는 숨겨져 있던 제목으로 바로 오는 링크도 살린다.
    const target = document.getElementById(location.hash.slice(1));
    if (target && content.contains(target)) {
      target.scrollIntoView({behavior: 'instant'});
      target.focus({preventScroll: true});
    }
    markSection();
    window.addEventListener('scroll', scheduleUpdate, {passive: true});
    window.addEventListener('resize', scheduleUpdate);
  }

  function showGate(message, href, label) {
    content.hidden = true;
    gate.hidden = false;
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    if (href.startsWith('/members/#')) {
      link.addEventListener('click', window.PA_SIGNUP.rememberReturn);
    }
    gate.replaceChildren(message + ' ', link);
  }

  async function openGuide() {
    try {
      const sb = await window.paClient();
      const guard = window.paToolSession(sb, () => {
        showGate('로그인 정보가 바뀌어 사용안내를 닫았어요.', location.pathname, '다시 열기');
      });
      const session = await guard.initialize();
      if (!session) {
        return showGate('승인된 설계사 계정으로 로그인해 주세요.', '/members/#login', '로그인하기');
      }
      const generation = guard.current();
      const policy = window.PA_SIGNUP;
      const profile = await policy.within(async () => {
        const result = await policy.readProfile(sb, session);
        if (result.error) throw result.error;
        return policy.resolveProfile(sb, result.data?.[0], session);
      });
      guard.check(generation);
      if (!policy.complete(profile)) {
        return showGate('가입 정보를 확인해 주세요.', '/members/#signup', '가입 정보 입력');
      }
      if (profile.status !== 'active') {
        return showGate('가입 승인 후 사용안내를 볼 수 있어요.', '/members/#home', '회원 상태 확인');
      }
      gate.hidden = true;
      content.hidden = false;
      enableContents();
    } catch {
      showGate('회원 정보를 확인하지 못했어요.', location.pathname, '다시 시도');
    }
  }

  window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
  openGuide();
})();
