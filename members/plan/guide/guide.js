(() => {
  'use strict';
  const content = document.getElementById('app');
  const gate = document.getElementById('gate');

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
    } catch {
      showGate('회원 정보를 확인하지 못했어요.', location.pathname, '다시 시도');
    }
  }

  window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
  openGuide();
})();
