// 같은 회원 프로필 검사를 통과한 뒤에만 위키 본문을 문서에 붙인다.
(() => {
  'use strict';
  if (!location.pathname.startsWith('/wiki/')) return;

  const assets = document.currentScript.dataset;
  const gate = document.createElement('section');
  gate.className = 'wrap';
  gate.style.cssText = 'position:fixed;inset:0;z-index:100;max-width:none;padding:32px 20px';
  const message = document.createElement('p'); message.setAttribute('role', 'status');
  const retry = document.createElement('button'); retry.type = 'button'; retry.className = 'btn'; retry.textContent = '다시 시도';
  gate.append(message, retry); document.body.prepend(gate);
  let client;
  let revision = 0;
  let leaving = false;
  let wikiData;
  let wikiApp;

  function showGate(text, canRetry) {
    for (const node of document.body.children) {
      if (node === gate || ['SCRIPT', 'TEMPLATE'].includes(node.tagName)) continue;
      node.style.visibility = 'hidden'; node.inert = true;
    }
    message.textContent = text; retry.hidden = !canRetry; gate.hidden = false;
  }
  function conceal() {
    showGate('회원 정보를 확인하고 있습니다…', false);
    return ++revision;
  }
  function reveal() {
    gate.hidden = true;
    for (const node of document.body.children) {
      if (!node.inert) continue;
      node.inert = false; node.style.removeProperty('visibility');
    }
  }
  function unavailable() {
    showGate('회원 정보나 자료를 확인하지 못했습니다. 연결을 확인해 주세요.', true);
  }
  function within(work) {
    let timer;
    const timeout = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('timeout')), 12000); });
    return Promise.race([Promise.resolve().then(work), timeout]).finally(() => clearTimeout(timer));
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
      const { data, error } = await within(() => client.auth.getSession());
      if (ticket !== revision) return;
      if (error) throw error;
      const session = data.session;
      if (!session?.user || !session.access_token) return members(true);
      const policy = window.PA_SIGNUP;
      const profile = await within(() => policy.readProfile(client, session));
      if (ticket !== revision) return;
      if (profile.error) throw profile.error;
      const member = await within(() => policy.resolveProfile(client, profile.data?.[0], session));
      if (ticket !== revision) return;
      if (!policy.complete(member) || member.status !== 'active') return members(true);

      if (assets.app) {
        wikiData ||= within(() => loadScript(assets.content)).catch(error => { wikiData = null; throw error; });
        await wikiData;
        if (ticket !== revision) return;
        if (!wikiApp) {
          const page = document.getElementById('wiki-page');
          if (page) page.replaceWith(page.content);
          showGate('보험위키를 불러오고 있습니다…', false);
          wikiApp = within(() => loadScript(assets.app)).catch(error => { wikiApp = null; throw error; });
        }
        await wikiApp;
        if (ticket !== revision) return;
      }
      reveal();
    } catch (_) {
      // 조회·자산 오류에서 양쪽 화면이 서로 재시도하는 일을 막는다.
      if (ticket === revision) unavailable();
    }
  }

  function recheck() {
    const ticket = conceal();
    // 인증 콜백 안에서는 SDK를 다시 호출하지 않는다.
    setTimeout(() => check(ticket), 0);
  }

  let assetsReady;
  async function start() {
    conceal();
    try {
      assetsReady ||= Promise.all([
        loadScript('/assets/auth-config.js?v=2'),
        loadScript('/assets/pa-client.js?v=1'),
        loadScript('/assets/signup-policy.js?v=20261110-unslop4')
      ]).catch(error => { assetsReady = null; throw error; });
      await within(() => assetsReady);
      client = await within(() => window.paClient());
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
    } catch (_) { unavailable(); }
  }

  retry.addEventListener('click', () => client ? recheck() : start());
  start();
})();
