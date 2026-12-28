/* 고객에게 줄 한 장(2026-12-28). 옛 '대표와 보는 한 장'·'내부용 인쇄'·'제안서 초안'을 하나로 합쳤다.
   입력한 글은 저장하지 않는다. AI 글은 저장된 고객만, 요청과 결과 확인만 하고 글은 Mac 처리기가 쓴다. */
(function () {
  'use strict';
  const M = window.B2BConsult;
  const esc = x => window.B2BCore.esc(x);
  const $ = id => document.getElementById(id);
  const MAX = 3, FIRST = 4;
  const draftErrors = { quota: '오늘 쓸 수 있는 양을 모두 썼어요. 나중에 다시 시도해 주세요.', expired: '글 만들기가 멈췄어요. 다시 만들어 주세요.' };
  let turn = 0; // 창을 닫거나 새로 열면 앞선 AI 확인을 멈춘다.

  function scheduleText(s) {
    if (M.validDate(s?.deadline)) return (s.kind === 'before' && M.validDate(s.start) ? '접수 ' + s.start + '부터 · ' : '') + '마감 ' + s.deadline;
    return s?.window || ['budget', 'first', 'quota', 'rolling', 'rounds'].includes(s?.kind) ? s.label : '일정은 공고 원문 확인';
  }
  const short = (text, size) => { const s = [...String(text || '').trim()]; return s.length > size ? s.slice(0, size - 1).join('') + '…' : s.join(''); };
  function sheetHTML({ name, today, rows, text, questions }) {
    const items = rows.map(({ n, j }) => {
      const d = n.data, k = d.cond || {}, asks = (j?.ask || []).slice(0, 2).map(x => short(x, 60));
      return `<li><strong>${esc(d.title)}</strong>
        <span>${esc([window.B2BReview.agency(d), scheduleText(n.schedule)].filter(Boolean).join(' · '))}</span>
        ${!text && k.support_amount ? `<span>지원 내용　${esc(short(k.support_amount, 110))}</span>` : ''}
        ${!text && asks.length ? `<span>함께 확인할 조건　${asks.map(esc).join(' / ')}</span>` : ''}</li>`;
    }).join('');
    // 소개 글에 지원 내용·확인할 점이 들어 있으므로 목록은 이름과 마감만 두어 한 장에 맞춘다.
    return `<article class="bs-print${text ? ' has-text' : ''}">
      <div class="bs-print-head"><h1>${name ? esc(name) + ' ' : ''}지원사업 안내</h1><span>${esc(today)}</span></div>
      ${text ? `<div class="bs-print-text">${esc(text)}</div>` : ''}
      <h2>함께 살펴볼 지원사업</h2><ol>${items}</ol>
      ${!text && questions.length ? `<h2>상담 때 함께 이야기할 것</h2><ul>${questions.map(q => `<li>${esc(q.text)}</li>`).join('')}</ul>` : ''}
      <p class="b2-foot">공고 원문은 기업마당(bizinfo.go.kr)에서 공고 이름으로 찾을 수 있습니다.<br>보험 가입과 무관 · 선정 보장 없음 · 신청 전 원문 확인</p></article>`;
  }

  /* input: { name, customerId, company:{industry,opened_on}, facts, rows, today } */
  function open(input) {
    const dialog = $('b2-sheet'), { rows, customerId } = input, mine = ++turn;
    const alive = () => dialog.open && mine === turn;
    const items = rows.map(({ n, j }, i) => `<label class="bs-check"><input type="checkbox" autocomplete="off" data-pick="${i}" ${i < MAX ? 'checked' : ''}>
        <span>${esc(n.data.title)}<small>${esc([j && window.B2BReview.labels[window.B2BReview.group(j)], scheduleText(n.schedule)].filter(Boolean).join(' · '))}</small></span></label>`);
    dialog.innerHTML = `<form method="dialog" class="bs-head"><h2 id="b2-sheet-title">고객에게 줄 한 장</h2><button type="submit" class="bc-text-action">닫기</button></form>
      <fieldset class="bs-picks"><legend>넣을 공고 (${MAX}건까지)</legend>${items.slice(0, FIRST).join('')}${items.length > FIRST ? `<details><summary>다른 공고 ${items.length - FIRST}건 더 보기</summary>${items.slice(FIRST).join('')}</details>` : ''}</fieldset>
      ${customerId ? `<div class="bs-text"><button type="button" class="g-btn g-btn--ghost" data-draft>소개 글 AI로 쓰기</button>
        <button type="button" class="bc-text-action" data-last hidden>지난번 글 불러오기</button>
        <p class="b2-hint" role="status" data-info>선택 사항이에요. 글 없이 바로 인쇄해도 됩니다.</p>
        <div data-result hidden><div class="bc-alerts" data-check hidden></div>
        <label class="b2-f">소개 글 (고친 내용은 저장되지 않아요)<textarea class="pa-in" rows="12" data-text autocomplete="off"></textarea></label></div></div>` : ''}
      <div class="bs-actions"><button type="button" class="g-btn g-btn--pri" data-print>인쇄</button></div>`;
    const q = s => dialog.querySelector(s), boxes = [...dialog.querySelectorAll('[data-pick]')];
    const picked = () => boxes.filter(b => b.checked).map(b => rows[Number(b.dataset.pick)]);
    const draft = q('[data-draft]'), info = q('[data-info]'), last = q('[data-last]');
    let busy = false, tries = 0;
    const sync = () => {
      const count = picked().length;
      boxes.forEach(b => { b.disabled = busy || (count >= MAX && !b.checked); });
      q('[data-print]').disabled = !count;
      if (draft) draft.disabled = busy || !count;
    };
    boxes.forEach(b => b.addEventListener('change', sync));
    q('[data-print]').addEventListener('click', () => {
      const chosen = picked(), report = $('b2-report');
      report.innerHTML = sheetHTML({ name: input.name, today: input.today, rows: chosen, text: q('[data-text]')?.value.trim() || '',
        questions: M.firstThree(input.company, input.facts, chosen, input.today) });
      window.print();
    });
    if (draft) {
      const call = async (fn, args) => { const { data, error } = await window.B2BCore.S.sb.rpc(fn, args); if (error) throw error; return data; };
      const fill = result => {
        const check = result.check || [], box = q('[data-check]');
        q('[data-text]').value = result.text; q('[data-result]').hidden = false; last.hidden = true;
        draft.textContent = '소개 글 다시 쓰기'; info.textContent = '글이 준비됐어요. 공고 원문과 숫자를 확인하고 인쇄하세요.';
        box.hidden = !check.length;
        box.innerHTML = check.length ? '<p>자료에 없는 숫자가 든 줄이에요. 고치거나 지워 주세요.</p>' + check.map(x => `<p>${esc(x)}</p>`).join('') : '';
      };
      const poll = async first => {
        if (!alive()) return;
        let d;
        try { d = await call('b2b_draft_latest', { p_customer_id: customerId }); }
        catch (_) { if (!alive()) return; busy = false; sync(); if (!first) info.textContent = '글을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.'; return; }
        if (!alive()) return;
        busy = d?.status === 'queued' || d?.status === 'running'; sync();
        if (busy) {
          info.textContent = '글을 쓰는 중이에요. 창을 닫아도 계속 만들어요.';
          if (++tries < 100) setTimeout(poll, 4000);
          else { busy = false; sync(); info.textContent = '평소보다 오래 걸려요. 잠시 뒤 다시 열어 주세요.'; }
        } else if (d?.status === 'error') { if (!first) info.textContent = draftErrors[d.error] || '글을 만들지 못했어요. 다시 시도해 주세요.'; }
        else if (d?.result?.text) {
          if (!first) fill(d.result);
          else { last.hidden = false; last.addEventListener('click', () => fill(d.result), { once: true }); }
        }
      };
      draft.addEventListener('click', async () => {
        const ids = picked().map(r => r.n.id);
        busy = true; tries = 0; sync(); info.textContent = '요청하는 중이에요.';
        try { await call('b2b_draft_request', { p_customer_id: customerId, p_notice_ids: ids }); poll(); }
        catch (e) { if (!alive()) return; busy = false; sync(); info.textContent = /[가-힣]/.test(e?.message || '') ? e.message : '요청하지 못했어요. 다시 시도해 주세요.'; }
      });
      sync(); dialog.showModal(); poll(true);
    } else { sync(); dialog.showModal(); }
  }
  function close() {
    ++turn;
    const dialog = $('b2-sheet');
    if (dialog?.open) dialog.close();
    dialog?.replaceChildren();
  }

  window.B2BSheet = { open, close, sheetHTML };
})();
