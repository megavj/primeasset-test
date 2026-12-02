// 같은 회원 프로필 검사를 통과한 뒤에만 위키 본문을 문서에 붙인다.
(() => {
  'use strict';
  if (!location.pathname.startsWith('/wiki/')) return;

  const assets = document.currentScript.dataset;
  const root = document.documentElement;
  let client;
  let revision = 0;
  let leaving = false;
  let wikiData;
  let wikiApp;

  function conceal() {
    root.style.display = 'none';
    return ++revision;
  }

  function members(remember) {
    if (leaving) return;
    leaving = true;
    conceal();
    if (remember) {
      // 회원 홈이 승인 확인 후 소비하는 기존 30분 복귀 주소. 현재 창의 내부 주소만 기록한다.
      const path = location.pathname + location.search + location.hash;
      const entry = JSON.stringify({ u: path, t: Date.now() });
      try { sessionStorage.setItem('pa_wiki_return', entry); } catch (_) {}
      try { localStorage.setItem('pa_return', entry); } catch (_) {}
    }
    location.replace('/members/');
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.onload = resolve;
      script.onerror = reject;
      script.src = src;
      document.head.append(script);
    });
  }

  async function check(ticket) {
    if (leaving || ticket !== revision) return;
    try {
      const { data, error } = await client.auth.getSession();
      if (ticket !== revision) return;
      if (error) throw error;
      const session = data.session;
      if (!session?.user || !session.access_token) return members(true);
      const policy = window.PA_SIGNUP;
      const profile = await policy.readProfile(client, session);
      if (ticket !== revision) return;
      if (profile.error) throw profile.error;
      const member = await policy.resolveProfile(client, profile.data?.[0], session);
      if (ticket !== revision) return;
      if (!policy.complete(member) || member.status !== 'active') return members(true);

      if (assets.app) {
        wikiData ||= loadScript(assets.content);
        await wikiData;
        if (ticket !== revision) return;
        if (!wikiApp) {
          const page = document.getElementById('wiki-page');
          page.replaceWith(page.content);
          // 앱이 기존 크기·앵커 위치를 읽을 수 있게 레이아웃만 먼저 준비한다.
          root.style.visibility = 'hidden';
          root.style.removeProperty('display');
          wikiApp = loadScript(assets.app);
        }
        await wikiApp;
        if (ticket !== revision) return;
        root.style.removeProperty('visibility');
      }
      root.style.removeProperty('display');
    } catch (_) {
      // 조회·자산 오류에서 양쪽 화면이 서로 재시도하는 일을 막는다.
      if (ticket === revision) members(false);
    }
  }

  function recheck() {
    const ticket = conceal();
    // 인증 콜백 안에서는 SDK를 다시 호출하지 않는다.
    setTimeout(() => check(ticket), 0);
  }

  async function start() {
    conceal();
    try {
      await Promise.all([
        loadScript('/assets/auth-config.js?v=2'),
        loadScript('/assets/pa-client.js?v=1'),
        loadScript('/assets/signup-policy.js?v=20261110-unslop4')
      ]);
      client = await window.paClient();
      client.auth.onAuthStateChange(event => {
        if (event === 'SIGNED_OUT') members(true);
        else if (['SIGNED_IN', 'TOKEN_REFRESHED', 'USER_UPDATED'].includes(event)) recheck();
      });
      window.addEventListener('pagehide', conceal);
      window.addEventListener('pageshow', event => { if (event.persisted) recheck(); });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) conceal();
        else recheck();
      });
      await check(revision);
    } catch (_) { members(false); }
  }

  start();
})();
