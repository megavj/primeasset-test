/* 국세청 사업자 상태. 저장한 고객의 번호만 서버가 확인하고, 화면은 결과만 보여 준다. */
(function () {
  'use strict';
  function view(d) {
    if (!d) return null;
    const day = d.fetched_at ? new Date(d.fetched_at).toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul', month: 'long', day: 'numeric' }) + ' 확인' : '';
    if (d.status === 'queued' || d.status === 'running') return { text: '국세청에서 사업자 상태를 확인하는 중이에요.', wait: true };
    if (d.status !== 'ready') return { text: '사업자 상태를 확인하지 못했어요. 잠시 뒤 고객을 다시 열어 주세요.' };
    if (d.code === '01') return { text: `국세청: 영업 중${d.tax_type ? ' · ' + d.tax_type : ''} · ${day}` };
    if (d.code === '02') return { bad: true, text: `휴업 중인 사업자예요. 지원사업 신청이 어려울 수 있어요. (국세청 ${day})` };
    if (d.code === '03') return { bad: true, text: `폐업한 사업자예요.${d.closed_on ? ' 폐업일 ' + d.closed_on + '.' : ''} 사업자번호가 맞는지 확인해 주세요. (국세청 ${day})` };
    return { bad: true, text: `국세청에 등록되지 않은 사업자번호예요. 번호를 다시 확인해 주세요. (${day})` };
  }
  async function show(el, customer) {
    if (!el || !customer.id || !customer.confirmed_at || !customer.business_no) return;
    const sb = window.B2BCore.S.sb;
    for (let i = 0; i < 12 && el.isConnected; i++) {
      let v;
      try { const { data, error } = await sb.rpc('b2b_biz_check', { p_customer_id: customer.id }); v = view(error ? { status: 'error' } : data); }
      catch (_) { v = view({ status: 'error' }); }
      if (!v) return;
      el.textContent = v.text; el.className = v.bad ? 'bc-alerts' : 'b2-hint'; el.hidden = false;
      if (!v.wait) return;
      await new Promise(done => setTimeout(done, 2500));
    }
    if (el.isConnected) el.textContent = '사업자 상태 확인이 늦어지고 있어요. 잠시 뒤 고객을 다시 열어 주세요.';
  }
  if (typeof module === 'object' && module.exports) module.exports = { view, show };
  else window.B2BBiz = { show };
})();
