/* 제안서 초안. 요청과 결과 확인만 하고, 글은 Mac 처리기가 쓴다. 고친 내용은 저장하지 않는다. */
(function () {
  'use strict';
  // 제안서 초안: 저장한 숫자와 고른 공고만 서버가 모아 보내고, 설계사가 고쳐서 쓴다.
  const draftErrors = { quota: '오늘 쓸 수 있는 양을 모두 썼어요. 나중에 다시 시도해 주세요.', expired: '초안 만들기가 멈췄어요. 다시 만들어 주세요.' };
  function open(host, customer, choices, scheduleText) {
    const { esc, S: { sb } } = window.B2BCore, name = customer.name === '새 법인고객' ? '' : customer.name;
    if (!choices.length) { host.innerHTML = '<p class="bm-note">회사 정보를 저장하고 신청을 검토할 공고가 있어야 초안을 만들 수 있어요.</p>'; return; }
    host.innerHTML = `<p class="bm-note">저장한 회사 숫자와 공고 내용만 근거로 써요. 회사 이름·대표·번호·주소는 AI에 보내지 않아요.</p>
      <fieldset class="bm-picks"><legend>담을 공고 (3건까지)</legend>${choices.map(({ n }, i) => `<label class="bm-check"><input type="checkbox" autocomplete="off" data-draft-notice="${esc(n.id)}" ${i < 1 ? 'checked' : ''}><span>${esc(n.data.title)}<span>${scheduleText(n.schedule)}</span></span></label>`).join('')}</fieldset>
      <button type="button" class="g-btn g-btn--pri" data-draft-make>초안 만들기</button>
      <p class="bm-note" role="status" data-draft-info></p>
      <div data-draft-result hidden><div class="bc-alerts" data-draft-check hidden></div>
        <label class="b2-f">초안 (고친 내용은 저장되지 않아요)<textarea class="pa-in bm-draft" rows="18" data-draft-text autocomplete="off"></textarea></label>
        <div class="bm-print-row"><button type="button" class="g-btn g-btn--ghost" data-draft-copy>복사</button><button type="button" class="g-btn g-btn--ghost" data-draft-print>인쇄</button></div></div>`;
    const q = s => host.querySelector(s), info = q('[data-draft-info]'), make = q('[data-draft-make]');
    const picks = [...host.querySelectorAll('[data-draft-notice]')];
    const picked = () => picks.filter(el => el.checked);
    let busy = false, tries = 0;
    const sync = () => { picks.forEach(el => { el.disabled = busy || (picked().length >= 3 && !el.checked); }); make.disabled = busy || !picked().length; };
    const call = async (fn, args) => { const { data, error } = await sb.rpc(fn, args); if (error) throw error; return data; };
    function show(d) {
      busy = d?.status === 'queued' || d?.status === 'running'; sync();
      if (!d) return;
      if (busy) info.textContent = '초안을 쓰는 중이에요. 다른 화면을 봐도 계속 만들어요.';
      else if (d.status === 'error') info.textContent = draftErrors[d.error] || '초안을 만들지 못했어요. 다시 시도해 주세요.';
      else {
        const check = d.result.check || [], box = q('[data-draft-check]');
        info.textContent = '초안이 준비됐어요. 공고 원문과 숫자를 확인한 뒤 쓰세요.';
        q('[data-draft-text]').value = d.result.text; q('[data-draft-result]').hidden = false; make.textContent = '다시 만들기';
        box.hidden = !check.length;
        box.innerHTML = check.length ? '<p>자료에 없는 숫자가 든 줄이에요. 고치거나 지워 주세요.</p>' + check.map(x => `<p>${esc(x)}</p>`).join('') : '';
      }
    }
    async function poll() {
      if (!host.isConnected) return;
      try { show(await call('b2b_draft_latest', { p_customer_id: customer.id })); }
      catch (_) { busy = false; sync(); info.textContent = '초안을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.'; return; }
      if (busy && ++tries < 100) setTimeout(poll, 4000);
      else if (busy) { busy = false; sync(); info.textContent = '평소보다 오래 걸려요. 잠시 뒤 이 화면을 다시 열어 주세요.'; }
    }
    picks.forEach(el => el.addEventListener('change', sync));
    make.addEventListener('click', async () => {
      const ids = picked().map(el => el.dataset.draftNotice);
      busy = true; tries = 0; sync(); info.textContent = '요청하는 중이에요.';
      try { await call('b2b_draft_request', { p_customer_id: customer.id, p_notice_ids: ids }); poll(); }
      catch (e) { busy = false; sync(); info.textContent = /[가-힣]/.test(e?.message || '') ? e.message : '요청하지 못했어요. 다시 시도해 주세요.'; }
    });
    q('[data-draft-copy]').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(q('[data-draft-text]').value); info.textContent = '복사했어요.'; }
      catch (_) { q('[data-draft-text]').select(); info.textContent = '복사하지 못했어요. 선택된 글을 직접 복사해 주세요.'; }
    });
    q('[data-draft-print]').addEventListener('click', () => {
      const report = document.getElementById('b2-report');
      report.innerHTML = `<article class="bm-sheet"><h1>지원사업 제안서${name ? `<small>${esc(name)}</small>` : ''}</h1><div class="bm-draft-print">${esc(q('[data-draft-text]').value)}</div><p>선정 여부는 공고 원문과 기관 심사에 따라 달라집니다.</p></article>`;
      try { window.print(); } finally { report.replaceChildren(); }
    });
    sync(); poll();
  }

  window.B2BDraft = { open };
})();
