/* 새 소식 줄 꾸미기(2026-12-03 이사님 "상황마다 다양하게 바로 적용").
   종류·상황(명절·계절·마감·웃음 등)마다 색·아이콘·떨어지는 장식이 다르다. 시험 화면 lab/news-banner 와 같은 효과.
   - 움직임 줄이기 설정을 켠 사람에게는 색·아이콘만(움직임 없음)
   - 줄이 화면 밖에 있거나 탭이 숨겨지면 장식 그리기를 멈추고, 홈을 떠나면(줄이 사라지면) 완전히 멈춘다
   - 글자 위에서는 장식이 거의 투명해 문구를 가리지 않는다
   2026-12-03 이사님 선택 1: 떨어지는 장식은 특별한 날(명절·기념일·연말연초·마감일)에만. 모든 날 처음 8초만 화려하게,
   그 뒤에는 테두리 빛만 천천히 돈다(회전은 화면 합성만 쓰는 방식이라 거의 힘이 들지 않음). 누르면 폭죽은 언제나. */
(function () {
  "use strict";

  // group(문구 묶음) → 모양. 없으면 kind(종류) → 모양.
  const BY_GROUP = {
    xmas: ["xmas", "🎄", "snow"], xmas_eve: ["xmas", "🎅", "snow"],
    seol: ["seol", "🧧", "gold"], seol_before: ["seol", "🧧", "gold"], seol_after: ["seol", "🙇", "gold"],
    chuseok: ["chuseok", "🌕", "leaves"], chuseok_before: ["chuseok", "🌕", "leaves"], chuseok_after: ["chuseok", "🍂", "leaves"],
    newyear_day: ["newyear", "🎍", "fireworks"], newyear: ["newyear", "🌅", "fireworks"],
    children: ["kids", "🎈", "balloons"], parents: ["flower", "💐", "petals"], teacher: ["flower", "🌷", "petals"],
    buddha: ["lotus", "🪷", "lanterns"], holiday_rest: ["rest", "🛋️", "bubbles"],
    yearend: ["yearend", "🙏", "sparkle"], taxseason: ["tax", "🧾", "sparkle"], school: ["kids", "🎒", "balloons"],
    rainy: ["rain", "☔", "rain"], vacation: ["summer", "🏖️", "sun"], autumn: ["chuseok", "🍁", "leaves"],
    deadline: ["deadline", "🏁", "confetti"], monthend: ["monthend", "⏰", "sparks"], monthstart: ["monthstart", "🎯", "bubbles"],
    monday: ["weekday", "☕", "bubbles"], friday: ["friday", "🎉", "confetti"], weekend: ["rest", "🌿", "bubbles"],
    motto: ["motto", "✨", "stars"], humor: ["humor", "😄", "emoji"],
  };
  const MANUAL = ["notice", "📢", "confetti"];
  const GLYPH = {
    gold: ["🪙", "福", "✨", "🧧"], leaves: ["🍂", "🍁", "🌾"], emoji: ["😂", "🤣", "😆", "😄", "👍"], snow: ["❄️", "🎁", "⭐"],
    balloons: ["🎈", "🎈", "🎀"], petals: ["🌸", "💮", "🌷"], lanterns: ["🏮", "✨"], sun: ["☀️", "🌴", "🍉"],
  };
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rnd = (a, b) => a + Math.random() * (b - a);

  const CALM_MS = 4000; // 2026-12-07 이사님 "새소식 효과 조금 줄이자": 화려한 시간 8초→4초
  function special(item) {
    if (!item || item.source === "manual") return false;
    if (item.kind === "holiday") return item.group !== "holiday_rest";
    return item.kind === "deadline" || item.group === "yearend" || item.group === "newyear";
  }

  function look(item) {
    if (!item) return MANUAL;
    if (item.source === "manual") return MANUAL;
    return BY_GROUP[item.group] || BY_GROUP[item.kind] || ["motto", "✨", "stars"];
  }

  // line: 비어 있는 <p class="pa-home-news">. item: PANotice.current() 결과. dateText: 직접 쓴 소식 날짜(선택)
  function render(line, item, date) {
    const [theme, icon, fx] = look(item);
    line.dataset.theme = theme;
    line.dataset.source = item.source;
    const cv = document.createElement("canvas");
    cv.className = "pa-home-news-fx"; cv.setAttribute("aria-hidden", "true");
    const ic = document.createElement("span"); ic.className = "pa-home-news-icon"; ic.setAttribute("aria-hidden", "true"); ic.textContent = icon;
    const lb = document.createElement("span"); lb.className = "pa-home-news-label"; lb.textContent = item.label;
    const tx = document.createElement("span"); tx.className = "pa-home-news-text";
    const sr = document.createElement("span"); sr.className = "pa-home-news-sr"; sr.textContent = item.text;
    const vis = document.createElement("span"); vis.setAttribute("aria-hidden", "true");
    Array.from(item.text).forEach((c, i) => { const s = document.createElement("span"); s.className = "ch"; s.textContent = c; s.style.animationDelay = (i * 0.018) + "s"; vis.appendChild(s); });
    tx.append(sr, vis);
    const inner = document.createElement("span"); inner.className = "pa-home-news-in";
    inner.append(ic, lb, tx);
    if (date) inner.append(date);
    const ring = document.createElement("span"); ring.className = "pa-home-news-ring"; ring.setAttribute("aria-hidden", "true");
    line.classList.remove("is-calm");
    line.replaceChildren(ring, cv, inner);
    if (reduce()) return;
    const sp = special(item);
    line.dataset.special = String(sp);
    clearTimeout(line._calm); line._calm = setTimeout(() => line.classList.add("is-calm"), CALM_MS);
    const stop = run(line, cv, sp ? fx : null);
    return () => { clearTimeout(line._calm); stop(); line.classList.remove('is-hit', 'is-calm'); };
  }

  function run(line, cv, fx) {
    const ctx = cv.getContext("2d");
    let parts = [], tick = 0, W = 0, H = 0, shown = true, raf = 0, dpr = 1;
    const colors = () => { const s = getComputedStyle(line); return ["--nc1", "--nc2", "--nc3", "--nc4"].map((v) => s.getPropertyValue(v).trim() || "#ffcc00"); };
    let cs = colors();
    function size() {
      const r = cv.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const pad = { x: 30, top: 34, bottom: 10 };   // CSS 의 캔버스 여백과 같게
    function spawn() {
      const p = { x: rnd(0, W), y: -10, vx: rnd(-.4, .4), vy: rnd(.6, 1.6), r: rnd(2, 5), rot: rnd(0, 6.28), vr: rnd(-.08, .08), life: 1, c: cs[(Math.random() * 4) | 0], k: fx };
      if (fx === "snow") { if (Math.random() < .12) { p.g = GLYPH.snow[(Math.random() * 3) | 0]; p.r = rnd(9, 13); } else p.c = "#ffffff"; }
      if (GLYPH[fx] && fx !== "snow") { p.g = GLYPH[fx][(Math.random() * GLYPH[fx].length) | 0]; p.r = rnd(9, 13); p.vy = rnd(.7, 1.6); }
      if (fx === "balloons" || fx === "lanterns") { p.y = H + 10; p.vy = rnd(-1.4, -.6); }
      if (fx === "bubbles") { p.y = H + 10; p.vy = rnd(-1.5, -.6); p.r = rnd(3, 8); }
      if (fx === "sparkle" || fx === "stars" || fx === "sun") { if (fx !== "sun" || Math.random() < .5) { p.g = null; p.x = rnd(0, W); p.y = rnd(0, H); p.vx = p.vy = 0; p.decay = rnd(.01, .025); p.r = rnd(3, 7); p.k = "stars"; } }
      if (fx === "sparks") { p.x = rnd(40, W - 40); p.y = H - 20; p.vx = rnd(-2, 2); p.vy = rnd(-4, -1.5); p.decay = .02; p.r = rnd(1.5, 3); }
      if (fx === "confetti") { p.w = rnd(5, 9); p.h = rnd(7, 12); p.vy = rnd(1, 2.2); }
      if (fx === "rain") { p.c = "#5aa9ff"; p.vy = rnd(5, 8); p.vx = -1; p.r = rnd(8, 14); }
      parts.push(p);
    }
    function burst(x, y, n) {
      for (let i = 0; i < n; i++) {
        const a = rnd(0, 6.28), s = rnd(2, 6.5);
        parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, w: rnd(5, 9), h: rnd(7, 12), rot: rnd(0, 6.28), vr: rnd(-.2, .2), life: 1, decay: rnd(.012, .022), c: cs[(Math.random() * 4) | 0], k: "burst" });
      }
    }
    function firework() {
      const x = rnd(50, W - 50), y = rnd(10, H * .4), c = cs[(Math.random() * 4) | 0];
      for (let i = 0; i < 32; i++) { const a = (i / 32) * 6.28, s = rnd(1.4, 3); parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 2, life: 1, decay: .02, c, k: "spark" }); }
    }
    function star(p) {
      const a = Math.sin(p.life * 3.14), r = p.r * (1 + Math.sin(p.life * 9) * .4);
      ctx.save(); ctx.translate(p.x, p.y); ctx.globalAlpha *= a; ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = 10;
      ctx.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * .35 : r, t = i * Math.PI / 4; ctx.lineTo(Math.cos(t) * rr, Math.sin(t) * rr); } ctx.fill(); ctx.restore();
    }
    function frame() {
      raf = 0;
      if (!line.isConnected) { stop(); return; }
      tick++;
      ctx.clearRect(0, 0, W, H);
      const rate = { snow: 2, gold: 4, leaves: 4, emoji: 4, confetti: 2, bubbles: 3, sparkle: 2, stars: 2, sparks: 1, balloons: 6, petals: 4, lanterns: 7, sun: 4, rain: 1 }[fx];
      if (!fx) { /* 평소: 떨어지는 장식 없음(누를 때 폭죽만) */ }
      else if (fx === "fireworks") { if (tick % 30 === 0) firework(); }
      else if (rate && tick % rate === 0 && parts.length < 160) spawn();
      parts = parts.filter((p) => p.life > 0 && p.y < H + 30 && p.y > -40 && p.x > -30 && p.x < W + 30);
      for (const p of parts) {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr || 0;
        if (p.k === "burst" || p.k === "spark" || p.k === "sparks") { p.vy += .08; p.vx *= .985; p.life -= p.decay || .02; }
        if (p.k === "stars") p.life -= p.decay;
        if (p.k === "snow" || p.k === "leaves" || p.k === "gold" || p.k === "petals") p.vx = Math.sin((tick + p.r * 40) / 30) * .6;
        const inBox = p.x > pad.x + 4 && p.x < W - pad.x - 4 && p.y > pad.top + 2 && p.y < H - pad.bottom - 2;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life)) * (inBox && p.k !== "burst" ? .12 : 1);
        if (p.g) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.font = `${p.r * 1.6}px serif`; ctx.textAlign = "center"; ctx.fillText(p.g, 0, 0); ctx.restore(); }
        else if (p.k === "stars") star(p);
        else if (p.k === "confetti" || p.k === "burst") { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 2))); ctx.restore(); }
        else if (p.k === "rain") { ctx.strokeStyle = p.c; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 1.5, p.y + p.r); ctx.stroke(); }
        else { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); if (p.k === "bubbles") { ctx.strokeStyle = p.c; ctx.lineWidth = 1.5; ctx.stroke(); } else { ctx.fillStyle = p.c; ctx.fill(); } }
      }
      ctx.globalAlpha = 1;
      go();
    }
    // 평소(장식 없음)에는 폭죽 조각이 다 사라지면 그리기를 멈춘다
    function go() { if (!raf && shown && !document.hidden && (fx || parts.length)) raf = requestAnimationFrame(frame); }
    function stop() { if (raf) cancelAnimationFrame(raf); cancelAnimationFrame(init); raf = 0; shown = false; io && io.disconnect(); removeEventListener("resize", size); document.removeEventListener("visibilitychange", go); line.removeEventListener("click", hit); }
    const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => { shown = es.some((e) => e.isIntersecting); go(); }) : null;
    io && io.observe(line);
    addEventListener("resize", size);
    document.addEventListener("visibilitychange", go);
    function hit(e) {
      const r = cv.getBoundingClientRect();
      burst(e.clientX - r.left, e.clientY - r.top, 70);
      line.classList.remove("is-hit"); void line.offsetWidth; line.classList.add("is-hit");
      line.classList.remove("is-calm"); clearTimeout(line._calm); line._calm = setTimeout(() => line.classList.add("is-calm"), CALM_MS);
      go();
    }
    line.addEventListener("click", hit);
    // 줄이 화면에 붙은 뒤 크기를 잰다(처음 등장 때 양 끝에서 한 번 터짐)
    const init = requestAnimationFrame(() => { size(); cs = colors(); if (fx) { burst(18, H * .6, 30); burst(W - 18, H * .6, 30); } go(); });
    return stop;
  }

  window.PANoticeFx = { render, look };
})();
