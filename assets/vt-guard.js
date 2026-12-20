/* 12-20 검수: 설계안요약 ↔ 사용안내를 빨리 오가면 브라우저의 페이지 넘김 효과가 중간에 취소되며 오류 기록이 남던 것 방지.
   - 나가는 쪽: 화면이 다 열리기 전이면 넘김 효과를 건너뛴다.
   - 들어오는 쪽: 효과가 취소돼도 오류로 남지 않게 받아 둔다. 화면·동작은 그대로. */
(function () {
  addEventListener('pageswap', function (e) { if (e.viewTransition && document.readyState !== 'complete') e.viewTransition.skipTransition(); });
  addEventListener('pagereveal', function (e) { var v = e.viewTransition; if (v) { v.ready.catch(function () {}); v.finished.catch(function () {}); v.updateCallbackDone && v.updateCallbackDone.catch(function () {}); } });
})();
