/* 시험 화면: 새 소식 줄 아주 화려한 버전(이사님 12-03 "엄청 자극적으로 화려하게 시험"). 운영 파일과 무관. */
(function () {
  "use strict";
  const L = (window.PANotice && window.PANotice.LINES) || {};
  const THEMES = [
    { id: "xmas", name: "크리스마스", label: "명절·기념일", icon: "🎄", group: "xmas", fx: "snow" },
    { id: "seol", name: "설날", label: "명절·기념일", icon: "🧧", group: "seol", fx: "gold" },
    { id: "chuseok", name: "추석", label: "명절·기념일", icon: "🌕", group: "chuseok", fx: "leaves" },
    { id: "newyear", name: "새해 첫날", label: "명절·기념일", icon: "🎍", group: "newyear_day", fx: "fireworks" },
    { id: "yearend", name: "연말", label: "계절·연말연초", icon: "🙏", group: "yearend", fx: "sparkle" },
    { id: "deadline", name: "마감일", label: "마감 응원", icon: "🏁", group: "deadline", fx: "confetti" },
    { id: "monthend", name: "월말", label: "월말 점검", icon: "⏰", group: "monthend", fx: "sparks" },
    { id: "monthstart", name: "월초", label: "월초 할 일", icon: "🎯", group: "monthstart", fx: "bubbles" },
    { id: "weekday", name: "월요일", label: "요일 인사", icon: "☕", group: "monday", fx: "bubbles" },
    { id: "motto", name: "오늘의 한마디", label: "오늘의 한마디", icon: "✨", group: "motto", fx: "stars" },
    { id: "humor", name: "웃음 한 스푼", label: "웃음 한 스푼", icon: "😄", group: "humor", fx: "emoji" },
  ];
  const FALLBACK = "오늘도 고객님께 따뜻한 안부 한 줄 보내 봐요 🙂";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const nb = document.getElementById("nb"), cv = nb.querySelector(".nb-fx"), ctx = cv.getContext("2d");
  const icon = nb.querySelector(".nb-icon"), label = nb.querySelector(".nb-label"), text = nb.querySelector(".nb-text");
  const btns = document.getElementById("btns"), auto = document.getElementById("auto");
  let cur = 0, parts = [], fx = "snow", timer = null, tick = 0;
  const pickCount = {};

  function lineFor(t) {
    const list = L[t.group] || [];
    if (!list.length) return FALLBACK;
    pickCount[t.id] = ((pickCount[t.id] || 0) + 1) % list.length;
    return list[pickCount[t.id]];
  }
  function letters(s) {
    text.replaceChildren();
    // 글자마다 차례로 튀어나오게(이모지·한글 그대로)
    Array.from(s).forEach((c, i) => {
      const sp = document.createElement("span");
      sp.className = "ch"; sp.textContent = c; sp.style.animationDelay = (i * 0.018) + "s";
      text.appendChild(sp);
    });
    text.setAttribute("aria-label", s);
  }
  function show(i) {
    cur = (i + THEMES.length) % THEMES.length;
    const t = THEMES[cur];
    nb.dataset.theme = t.id; fx = t.fx; parts = [];
    icon.textContent = t.icon; label.textContent = t.label;
    letters(lineFor(t));
    nb.style.animation = "none"; void nb.offsetWidth; nb.style.animation = "";
    [...btns.children].forEach((b, k) => b.setAttribute("aria-pressed", String(k === cur)));
    const d = Math.min(devicePixelRatio || 1, 2); burst(30 * d, cv.height * .55, 40); burst(cv.width - 30 * d, cv.height * .55, 40);
  }
  THEMES.forEach((t, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = t.icon + " " + t.name;
    b.addEventListener("click", () => { auto.checked = false; restart(); show(i); });
    btns.appendChild(b);
  });
  function restart() { clearInterval(timer); if (auto.checked) timer = setInterval(() => show(cur + 1), 4000); }
  auto.addEventListener("change", restart);

  // ── 입자 효과 ──
  function size() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cv._w = r.width; cv._h = r.height;
  }
  const rnd = (a, b) => a + Math.random() * (b - a);
  const COLORS = () => { const s = getComputedStyle(nb); return ["--c1", "--c2", "--c3", "--c4"].map((v) => s.getPropertyValue(v).trim() || "#ff0"); };
  const GLYPH = { gold: ["🪙", "福", "✨", "🧧"], leaves: ["🍂", "🍁", "🌾", "✨"], emoji: ["😂", "🤣", "😆", "😄", "👍"], snow: ["❄️", "🎁", "⭐"] };

  function spawn() {
    const w = cv._w, h = cv._h, cs = COLORS();
    const p = { x: rnd(0, w), y: -10, vx: rnd(-.4, .4), vy: rnd(.6, 1.6), r: rnd(2, 5), rot: rnd(0, 6.28), vr: rnd(-.08, .08), life: 1, c: cs[(Math.random() * 4) | 0], k: fx };
    if (fx === "snow") { if (Math.random() < .12) { p.g = GLYPH.snow[(Math.random() * 3) | 0]; p.r = rnd(12, 18); } else p.c = "#ffffff"; }
    if (fx === "gold" || fx === "leaves" || fx === "emoji") { p.g = GLYPH[fx][(Math.random() * GLYPH[fx].length) | 0]; p.r = rnd(10, 15); p.vy = rnd(.7, 1.8); }
    if (fx === "bubbles") { p.y = h + 10; p.vy = rnd(-1.6, -.6); p.r = rnd(3, 9); }
    if (fx === "sparkle" || fx === "stars") { p.x = rnd(0, w); p.y = rnd(0, h); p.vx = p.vy = 0; p.life = 1; p.decay = rnd(.01, .025); p.r = rnd(3, 8); }
    if (fx === "sparks") { p.x = rnd(40, w - 40); p.y = h - 50; p.vx = rnd(-2, 2); p.vy = rnd(-4, -1.5); p.decay = .02; p.r = rnd(1.5, 3); }
    if (fx === "confetti") { p.w = rnd(5, 10); p.h = rnd(8, 14); p.vy = rnd(1, 2.4); }
    parts.push(p);
  }
  function burst(x, y, n) {
    if (reduce) return;
    const cs = COLORS(), sc = cv._w ? 1 : 1;
    for (let i = 0; i < n; i++) {
      const a = rnd(0, 6.28), s = rnd(2, 7);
      parts.push({ x: (x / (devicePixelRatio > 1 ? Math.min(devicePixelRatio, 2) : 1)) * sc, y: y / (devicePixelRatio > 1 ? Math.min(devicePixelRatio, 2) : 1), vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, g: fx === "emoji" ? "😂" : null, r: rnd(2, 5), w: rnd(5, 10), h: rnd(8, 14), rot: rnd(0, 6.28), vr: rnd(-.2, .2), life: 1, decay: rnd(.012, .022), c: cs[(Math.random() * 4) | 0], k: "burst" });
    }
  }
  function fireworks() {
    const cs = COLORS(), x = rnd(60, cv._w - 60), y = rnd(30, cv._h * .45), c = cs[(Math.random() * 4) | 0];
    for (let i = 0; i < 36; i++) { const a = (i / 36) * 6.28, s = rnd(1.5, 3.2); parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 2.2, life: 1, decay: .018, c, k: "spark" }); }
  }
  function star(x, y, r, c, a) {
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.fillStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 12;
    ctx.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * .35 : r; const t = i * Math.PI / 4; ctx.lineTo(Math.cos(t) * rr, Math.sin(t) * rr); } ctx.fill(); ctx.restore();
  }
  function frame() {
    tick++;
    const w = cv._w, h = cv._h; ctx.clearRect(0, 0, w, h);
    const rate = { snow: 2, gold: 3, leaves: 4, emoji: 4, confetti: 1, bubbles: 2, sparkle: 1, stars: 2, sparks: 1 }[fx];
    if (fx === "fireworks") { if (tick % 28 === 0) fireworks(); }
    else if (rate && tick % rate === 0 && parts.length < 220) spawn();
    parts = parts.filter((p) => p.life > 0 && p.y < h + 30 && p.y > -60 && p.x > -40 && p.x < w + 40);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.rot += p.vr || 0;
      if (p.k === "burst" || p.k === "spark" || p.k === "sparks") { p.vy += .08; p.vx *= .985; p.life -= p.decay || .02; }
      if (p.k === "sparkle" || p.k === "stars") p.life -= p.decay;
      if (p.k === "snow" || p.k === "leaves" || p.k === "gold") p.vx = Math.sin((tick + p.r * 40) / 30) * .6;
      const inBox = p.x > 44 && p.x < w - 44 && p.y > 42 && p.y < h - 14;   // 글자 상자 안에서는 거의 투명(글자 가림 방지)
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life)) * (inBox && p.k !== "burst" ? .12 : 1);
      if (p.g) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.font = `${p.r * 1.6}px serif`; ctx.textAlign = "center"; ctx.fillText(p.g, 0, 0); ctx.restore(); }
      else if (p.k === "sparkle" || p.k === "stars") star(p.x, p.y, p.r * (1 + Math.sin(p.life * 9) * .4), p.c, Math.sin(p.life * 3.14));
      else if (p.k === "confetti" || p.k === "burst") { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 2))); ctx.restore(); }
      else { ctx.beginPath(); ctx.fillStyle = p.c; ctx.shadowColor = p.c; ctx.shadowBlur = p.k === "snow" ? 6 : 10; ctx.arc(p.x, p.y, p.r, 0, 6.28); p.k === "bubbles" ? (ctx.strokeStyle = p.c, ctx.lineWidth = 1.5, ctx.stroke()) : ctx.fill(); ctx.shadowBlur = 0; }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }

  nb.addEventListener("click", (e) => {
    const r = cv.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    burst((e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr, 90);
    nb.classList.remove("is-hit"); void nb.offsetWidth; nb.classList.add("is-hit");
  });
  addEventListener("resize", size);
  size();
  show(0);
  restart();
  if (!reduce) requestAnimationFrame(frame);
  window.__lab = { show, THEMES };
})();
