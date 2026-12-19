/* 함께하는 본부 · 메인과 성장 스토리 공용.
   공개 여부·주소는 branches.js 한 곳에서 받는다. 위치와 곡선은 기존 성장 나무의 배치를 쓴다. */
(function () {
  'use strict';

  // 첫 실적 연도와 연결은 별도 정보다. 승격월이나 상위 본부의 시작일로 추정하지 않는다.
  const ROOT = '188';
  const BASE = [
    ['188', 2017, null],
    ['227', 2019, '188'],
    ['242', 2020, '188'],
    ['249', 2020, '188'],
    ['255', 2021, '188'],
    ['338', 2024, '188'],
    ['345', 2025, '188'],
    ['246', 2020, '227'],
    ['320', 2024, '227'],
    ['350', 2025, '227'],
    ['375', 2026, '227'],
    ['236', 2020, '249'],
    ['285', 2023, '255'],
    ['346', 2025, '338'],
    ['254', 2021, '236'],
    ['364', 2025, '236'],
    ['379', 2026, '236'],
    ['384', 2026, '236'],
    ['308', 2024, '254']
  ];
  const META = new Map(BASE.map(([no, year, parent]) => [no, { year, parent }]));
  const COLORS = { 188: '#efcd8f', 227: '#8eb4df', 242: '#88c6ca', 249: '#86c6b5',
    255: '#b4b8df', 338: '#d0aab7', 345: '#baa9d5' };
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const NARROW = matchMedia('(max-width: 640px)');
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function buildModel(rows) {
    const all = rows.map(({ no, url }) => ({ no, url, ...META.get(no), children: [] }));
    const byNo = new Map(all.map(n => [n.no, n]));
    const root = byNo.get(ROOT);
    // 빠진 상위를 건너뛰어 가짜 직속 관계를 만들지 않는다.
    for (const [no] of BASE) {
      const n = byNo.get(no);
      if (!n) continue;
      n.parent = byNo.get(n.parent);
      if (n.parent) n.parent.children.push(n);
    }
    const nodes = [];
    function walk(n, depth, family) {
      n.i = nodes.length;
      n.depth = depth;
      n.color = COLORS[family] || '#9fbad6';
      n.counts = new Map([[depth, 1]]);
      nodes.push(n);
      for (const c of n.children) {
        walk(c, depth + 1, depth ? family : c.no);
        c.counts.forEach((v, d) => n.counts.set(d, (n.counts.get(d) || 0) + v));
      }
    }
    if (root) walk(root, 0, ROOT);

    // 성장 스토리의 구간 경계만 고정하고, 시작·끝 연도와 누적 수는 공개 자료에서 구한다.
    const dated = all.filter(n => n.year).sort((a, b) => a.year - b.year);
    const stages = [];
    if (dated.length) {
      const start = dated[0].year, end = dated[dated.length - 1].year;
      for (const year of new Set([start, 2020, 2023, end])) {
        if (year < start || year > end) continue;
        const count = dated.filter(n => n.year <= year).length;
        if (!stages.length || count !== stages[stages.length - 1].count) stages.push({ year, count });
      }
    }
    return { all, nodes, root, stages, gen1: root?.children, maxDepth: Math.max(0, ...nodes.map(n => n.depth)) };
  }

  function lineage(n) {
    const path = [];
    for (let p = n; p; p = p.parent) path.unshift(p.no);
    return path;
  }

  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  function bez(P, t) { const u = 1 - t; return [u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0], u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1]]; }
  const f1 = v => Math.round(v * 10) / 10;
  const pathD = P => `M${f1(P[0][0])} ${f1(P[0][1])}C${f1(P[1][0])} ${f1(P[1][1])} ${f1(P[2][0])} ${f1(P[2][1])} ${f1(P[3][0])} ${f1(P[3][1])}`;

  /* ── 배치 ── */
  // 원형(PC·태블릿): 반지름 = 세대, 각도 = 계보. 1대는 첫 실적 연도 순서로 시계 방향
  function radialAngles(model, R, s) {
    const N = model.nodes, need = new Array(N.length).fill(0), ang = new Array(N.length).fill(0);
    for (const n of N) n.counts.forEach((k, d) => { if (d > 0) need[n.i] = Math.max(need[n.i], (k * s) / R(d)); });
    for (let d = 1; d <= model.maxDepth; d++) { const k = N.filter(n => n.depth === d).length; if ((k * s) / R(d) > TAU * 0.96) return null; }
    const kids = model.gen1, total = kids.reduce((t, c) => t + need[c.i], 0);
    if (total > TAU) return null;
    const pad = (TAU - total) / Math.max(1, kids.length);
    let a = 0;
    kids.forEach(c => { const w = need[c.i] + pad; ang[c.i] = a + w / 2; a += w; });
    const fan = (v, fi) => { // 하위는 상위 방향 부채꼴 안(필요한 만큼만 벌림). 하나뿐이면 살짝 비켜 곡선이 살아나게
      const ch = v.children;
      if (ch.length === 1) ang[ch[0].i] = ang[v.i] + (14 / R(ch[0].depth)) * ((fi + v.depth) % 2 ? 1 : -1);
      else if (ch.length > 1) { const F = ch.reduce((t, c) => t + need[c.i], 0); let b = ang[v.i] - F / 2; ch.forEach(c => { ang[c.i] = b + need[c.i] / 2; b += need[c.i]; }); }
      ch.forEach(c => fan(c, fi));
    };
    kids.forEach((c, fi) => fan(c, fi));
    for (let d = 1; d <= model.maxDepth; d++) { // 같은 고리에서 원끼리 겹치지 않게 각도 벌리기(순서 유지)
      const ring = N.filter(n => n.depth === d).sort((p, q) => ang[p.i] - ang[q.i]);
      if (ring.length < 2) continue;
      const min = (s / R(d)) * 1.001;
      for (let it = 0; it < 400; it++) {
        let moved = false;
        for (let k = 0; k < ring.length; k++) {
          const p = ring[k], q = ring[(k + 1) % ring.length];
          let gap = ang[q.i] - ang[p.i];
          if (k === ring.length - 1) gap += TAU;
          if (gap < min) { const push = (min - gap) / 2 + 1e-4; ang[p.i] -= push; ang[q.i] += push; moved = true; }
        }
        if (!moved) break;
      }
    }
    return ang;
  }

  function layoutRadial(model, W) {
    const big = W >= 900;
    const r = big ? 25 : 23, rr = big ? 36 : 33, gap = big ? 22 : 18, s = 2 * r + gap;
    const pad = big ? 34 : 26, hMax = big ? 672 : 620;
    const hMin = Math.min(big ? 520 : 470, 148 + model.maxDepth * 140);
    const N = model.nodes, root = model.root;
    let best = null;
    for (let D = big ? 122 : 104; D >= 60 && !best; D -= 2) {
      const R = d => (d === 0 ? 0 : D * 1.24 + (rr - r) + (d - 1) * D);
      const ang = radialAngles(model, R, s);
      if (!ang) continue;
      for (let k = 0; k < 180; k++) { // 카드 비율에 맞는 회전(폭 안에 들고, 높이 낮고, 188이 가운데에 가깝게)
        const rot = (k * Math.PI) / 90;
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        for (const n of N) {
          const q = n === root ? rr : r, rad = R(n.depth), x = rad * Math.cos(ang[n.i] + rot), y = rad * Math.sin(ang[n.i] + rot);
          x0 = Math.min(x0, x - q); x1 = Math.max(x1, x + q); y0 = Math.min(y0, y - q); y1 = Math.max(y1, y + q);
        }
        const bh = y1 - y0 + 2 * pad;
        if (x1 - x0 + 2 * pad > W || bh > hMax) continue;
        const score = bh + Math.abs(x0 + x1) * 0.3 + Math.abs(y0 + y1) * 0.3;
        if (!best || score < best.score) best = { R, ang, rot, x0, x1, y0, y1, bh, score };
      }
    }
    if (!best) return null;
    const H = Math.round(Math.max(hMin, best.bh));
    const cx = W / 2 - (best.x0 + best.x1) / 2, cy = H / 2 - (best.y0 + best.y1) / 2;
    const pos = N.map(n => {
      const th = best.ang[n.i] + best.rot, R0 = best.R(n.depth);
      return { x: cx + R0 * Math.cos(th), y: cy + R0 * Math.sin(th), rad: n === root ? rr : r, th, R: R0 };
    });
    const rings = [];
    for (let d = 1; d <= model.maxDepth; d++) rings.push(best.R(d));
    // 곡선 양 끝의 여백 계산용 굵기
    return { mode: 'radial', W, H, pos, cx, cy, rings, w0: [0, 3, 1.9, 1.4, 1.1, 0.95], w1: [0, 1.9, 1.4, 1.1, 0.95, 0.85] };
  }

  // 세로 나무(휴대폰): 188이 위, 세대가 아래로. 같은 세대는 계보 순서로 가로에 놓고(188 둘레 고리처럼 양옆이 살짝 높은 호),
  //      좁으면 위·아래 두 줄로 나눔. 줄 나누기는 경우를 모두 따져(한 세대 10개 이상이면 한 원씩 바꿔 보며) 고름:
  //      형제 가지가 부채처럼 고르게 벌어지고, 가지가 다른 원·형제 가지를 비켜 가고(실제 그릴 곡선으로 확인),
  //      하위가 있는 본부는 아래 줄(그 가지가 막힘없이 내려가게), 원래 자리(윗대 바로 아래)에서 덜 벗어나게
  function packRow(ideal, u, lo, hi) { // 순서 유지 · 최소 간격 u · [lo, hi] 안에서 이상 위치에 가장 가깝게(PAVA)
    return packMixed(ideal, ideal.map(() => 0), u, u, 0, lo, hi) || ideal.map((v, k) => lo + k * u);
  }
  // 두 줄일 때 j < k 두 원 사이에 필요한 가로 간격: 같은 줄 s, 다른 줄 dxo.
  // 위 줄 두 원 사이로 아래 줄 원의 가지가 내려가면 그 둘은 lane 만큼 더 벌림(가지가 지나갈 길)
  function needGap(rows, s, dxo, lane, j, k) {
    if (rows[j] !== rows[k]) return dxo;
    if (lane && !rows[j]) for (let q = j + 1; q < k; q++) if (rows[q]) return s + lane;
    return s;
  }
  function packMixed(ideal, rows, s, dxo, lane, lo, hi) { // packRow 의 두 줄판(순서 유지 · 간격 needGap). 못 들어가면 null
    const n = ideal.length, off = new Array(n).fill(0);
    for (let k = 1; k < n; k++) for (let j = 0; j < k; j++) off[k] = Math.max(off[k], off[j] + needGap(rows, s, dxo, lane, j, k));
    if (off[n - 1] > hi - lo + 1e-6) return null;
    const blocks = [];
    ideal.forEach((v, k) => {
      blocks.push({ s: v - off[k], c: 1 });
      while (blocks.length > 1 && blocks[blocks.length - 2].s / blocks[blocks.length - 2].c > blocks[blocks.length - 1].s / blocks[blocks.length - 1].c) {
        const b = blocks.pop(); blocks[blocks.length - 1].s += b.s; blocks[blocks.length - 1].c += b.c;
      }
    });
    const out = []; blocks.forEach(b => { for (let k = 0; k < b.c; k++) out.push(b.s / b.c); });
    return out.map((v, k) => clamp(v, lo, hi - off[n - 1]) + off[k]);
  }

  function layoutVertical(model, W) {
    const tiny = W < 274; // 320px 보다 좁은 화면: 원을 터치 최소 크기(44px)로, 간격도 조금 좁게
    const r = tiny ? 22 : 23, rr = tiny ? 30 : 32, gap = tiny ? 6 : 8, s = 2 * r + gap; // 지름 46px(아주 좁으면 44px) — 터치 44px 이상
    const side = 8, lo = side + r, hi = W - side - r, span = hi - lo, cx = W / 2;
    const dy = 0.9 * s, dxo = Math.sqrt(s * s - dy * dy) + 1; // 두 줄일 때 아래 줄 내림 · 위아래로 엇갈린 이웃끼리 가로 간격
    const W0 = [0, 2.6, 1.75, 1.3, 1.05, 0.9], W1 = [0, 1.75, 1.3, 1.05, 0.9, 0.8]; // 붓 획 굵기(세대별 시작 → 끝)
    const N = model.nodes, root = model.root, pos = new Array(N.length);
    // 1대 순서: 첫 실적 연도 순서 그대로 두되 하위 없는 본부는 가까운 쪽 끝으로(순서 유지) → 하위가 많은 본부(227)가 가장자리에 붙지 않아
    //   가지가 양쪽으로 펼쳐짐. 새 본부(맨 끝 순서)는 그대로 오른쪽 끝
    const G1 = model.gen1, half = (G1.length - 1) / 2, leaf = c => !c.children.length;
    const g1 = G1.filter((c, k) => leaf(c) && k < half).concat(G1.filter(c => !leaf(c)), G1.filter((c, k) => leaf(c) && k >= half));
    const top = 18 + rr;
    pos[root.i] = { x: cx, y: top, rad: rr };
    let base = top + rr + r + 74, band = g1; // 1대 줄(가운데 높이)
    for (let d = 1; band.length; d++) {
      const n = band.length, A = d === 1 ? 30 : 16; // A: 188 둘레 고리처럼 양옆이 살짝 높은 호
      let ideal;
      if (d === 1) { // 고르게 펼치되 양끝을 살짝 안으로(가장자리 계보도 양쪽으로 갈라지게)
        const inset = n > 1 ? Math.min(16, Math.max(0, (span - (n - 1) * s) / 2)) : 0;
        ideal = band.map((c, k) => (n === 1 ? cx : lo + inset + ((span - 2 * inset) * k) / (n - 1)));
      } else { // 같은 상위의 하위끼리 상위 아래에 모아서(하나뿐이면 살짝 비켜 곡선이 살아나게)
        ideal = [];
        for (let k = 0; k < n;) {
          const p = band[k].parent; let m = 0;
          while (k + m < n && band[k + m].parent === p) m++;
          for (let j = 0; j < m; j++) ideal.push(pos[p.i].x + (m === 1 ? (d % 2 ? 14 : -14) : (j - (m - 1) / 2) * s * 0.95));
          k += m;
        }
      }
      const prev = band.map(c => c.parent).filter((p, k, a) => a.indexOf(p) === k);
      // 한 배치(가로 위치 xs · 줄 rows · 호 arc · 길 lane)의 점수(낮을수록 좋음). 규칙을 어기면 null.
      // exact: 그릴 때와 같은 곡선 고르기(route)까지 — 느려서 추린 후보에만
      const score = (xs, rows, arc, lane, exact) => {
        for (let k = 0; k < n; k++) {
          if (xs[k] < lo - 1e-6 || xs[k] > hi + 1e-6) return null;
          for (let j = 0; j < k; j++) if (xs[k] - xs[j] < needGap(rows, s, dxo, lane, j, k) - 1e-6) return null;
        }
        const two = rows.some(v => v);
        const P = band.map((c, k) => { const q = (xs[k] - cx) / (span / 2); return { x: xs[k], y: base - arc * q * q + rows[k] * dy }; });
        for (let k = 0; k < n; k++) for (let j = 0; j < k; j++) if (Math.hypot(P[j].x - P[k].x, P[j].y - P[k].y) < s - 0.01) return null; // 호 때문에 줄 사이가 줄어든 곳까지 실제 간격으로
        // 실제로 그릴 가지(포트·곡선)로 따짐: 다른 원을 넉넉히 비켜 가는지, 형제 가지끼리 붙지 않는지
        const tmp = pos.slice();
        band.forEach((c, k) => { tmp[c.i] = { x: P[k].x, y: P[k].y, rad: r }; });
        const Lt = { mode: 'vertical', pos: tmp, w0: W0, w1: W1 }, ports = new Map();
        prev.forEach(p => portsOf(Lt, p, ports));
        const curves = band.map(c => (exact ? route(Lt, c.parent, c, ports.get(c.i)) : edgeCurve(Lt, c.parent, c, ports.get(c.i), 0)));
        let sc = 0, near = Infinity; // near: 가지와 다른 원·형제 가지 사이 가장 가까운 거리
        band.forEach((c, k) => {
          sc += ((xs[k] - ideal[k]) / s) ** 2;
          if (rows[k] && !c.children.length) sc += 0.15; // 필요 없으면 한 줄로
          const clr = clearance(curves[k], tmp, c.parent.i, c.i, exact ? 36 : 18);
          near = Math.min(near, clr);
          if (clr < 12) sc += 3 * ((12 - clr) / 5) ** 2 + (clr < 6 ? 60 + 10 * (6 - clr) : 0); // 6px 보다 가까우면 사실상 쓰지 않음
          for (let j = k + 1; j < n; j++) if (band[j].parent === c.parent) { // 형제 가지 사이(윗대 원 가까이 빼고) 가장 가까운 거리
            let m2 = Infinity;
            const st = exact ? 1 : 2;
            for (let u = 6; u <= 24; u += st) { const q = bez(curves[k], u / 24); for (let v = 6; v <= 24; v += st) { const w = bez(curves[j], v / 24); m2 = Math.min(m2, Math.hypot(q[0] - w[0], q[1] - w[1])); } }
            if (m2 < 10) sc += 2 * ((10 - m2) / 4) ** 2;
            near = Math.min(near, m2);
          }
        });
        prev.forEach(p => { // 형제 가지가 부채처럼 고르게: 윗대에서 본 방향이 20°보다 가까우면 벌점
          const ang = band.map((c, k) => (c.parent === p ? Math.atan2(P[k].y - pos[p.i].y, P[k].x - pos[p.i].x) : null)).filter(v => v != null).sort((x, y) => x - y);
          for (let j = 1; j < ang.length; j++) { const g = ((ang[j] - ang[j - 1]) * 180) / Math.PI; if (g < 20) sc += 0.02 * (20 - g) ** 2; }
        });
        const kidsDown = !two || band.every((c, k) => rows[k] || !c.children.length); // 하위가 있는 본부는 아래 줄(그 가지가 위 줄에 막히지 않게)
        return { sc, near, P, extra: two ? dy : 0, xs, rows, arc, lane, kidsDown };
      };
      let best = null, soft = null; // best: 하위가 있는 본부가 모두 아래 줄(두 줄일 때) · soft: 그렇지 못한 것(달리 방법이 없을 때만)
      const pick = c => { if (c) { if (c.kidsDown) { if (!best || c.sc < best.sc - 1e-9) best = c; } else if (!soft || c.sc < soft.sc - 1e-9) soft = c; } };
      // 좋은 배치가 없을 때만 차례로 양보: 호를 낮춤(위아래 줄 간격이 줄지 않게) → 가지가 지나갈 길(lane)을 좁힘
      const fine = c => c && c.near >= 8; // 가지가 원·형제 가지와 8px 이상 떨어짐
      for (const [arc, lane] of [[A, 26], [A / 2, 26], [0, 26], [0, 12], [0, 0]]) {
        if (fine(best)) break;
        const found = [];
        const consider = rows => {
          const xs = packMixed(ideal, rows, s, dxo, lane, lo, hi), c = xs && score(xs, rows, arc, lane, false);
          if (c) found.push(c);
          return c ? c.sc + (c.kidsDown ? 0 : 1000) : Infinity;
        };
        if (n <= 9) for (let mask = 0; mask < 1 << n; mask++) consider(band.map((_, k) => (mask >> k) & 1)); // 모든 경우
        else for (const start of [band.map((_, k) => k % 2), band.map((_, k) => (k + 1) % 2), band.map(() => 0)]) { // 많으면: 출발점에서 한 원씩 줄을 바꿔 가며 나아질 때까지
          let cur = start, cs = consider(cur);
          for (let it = 0, up = true; up && it < 3 * n; it++) {
            up = false;
            for (let k = 0; k < n; k++) { const t = cur.slice(); t[k] ^= 1; const v = consider(t); if (v < cs - 1e-9) { cur = t; cs = v; up = true; } }
          }
        }
        found.sort((a, b) => (a.kidsDown === b.kidsDown ? a.sc - b.sc : a.kidsDown ? -1 : 1)); // 빠른 점수로 추린 앞 6개만 정밀하게
        found.slice(0, 6).forEach(c => pick(score(c.xs, c.rows, arc, lane, true)));
      }
      best = best || soft;
      // 아직 아쉬우면(가지가 원에 가깝거나 형제 가지가 붙음) 가로 위치를 몇 px씩 옮겨 보며 다듬음(한 원 · 오른쪽 묶음 · 왼쪽 묶음)
      for (let pass = 0; best && !fine(best) && pass < 4; pass++) {
        let moved = false;
        for (let k = 0; k < n; k++) for (const dl of [-12, -6, -3, 3, 6, 12]) for (let mode = 0; mode < 3; mode++) {
          const xs = best.xs.map((x, j) => ((mode === 0 ? j === k : mode === 1 ? j >= k : j <= k) ? x + dl : x));
          const c = score(xs, best.rows, best.arc, best.lane, true);
          if (c && c.sc < best.sc - 0.01) { best = c; moved = true; }
        }
        if (!moved) break;
      }
      if (!best) { // 너무 좁음: 줄을 늘려 고르게 엇갈림(원끼리는 언제나 s 이상 · 하위가 있는 본부가 맨 아래 줄에 많이 오게)
        const u = n > 1 ? Math.min(s, span / (n - 1)) : 0, R = Math.max(2, Math.ceil(s / Math.max(u, 1))), dR = Math.max(dy, Math.sqrt(Math.max(0, s * s - u * u)) + 1);
        let ph = 0, bestN = -1;
        for (let q = 0; q < R; q++) { const k2 = band.filter((c, k) => c.children.length && (k + q) % R === R - 1).length; if (k2 > bestN) { bestN = k2; ph = q; } }
        best = { extra: (R - 1) * dR, P: band.map((c, k) => ({ x: n > 1 ? lo + k * u : cx, y: base + ((k + ph) % R) * dR })) };
      }
      band.forEach((c, k) => { pos[c.i] = { x: best.P[k].x, y: best.P[k].y, rad: r }; });
      base += best.extra + s + 54;
      band = band.flatMap(c => c.children);
    }
    // 세대 사이에 선택 정보가 들어갈 높이만 확보한다. 번호를 바꿔도 원 위치는 그대로다.
    let bottom = top + rr;
    for (let d = 1; d <= model.maxDepth; d++) {
      const row = N.filter(n => n.depth === d).map(n => pos[n.i]);
      const shift = bottom + 72 - Math.min(...row.map(p => p.y - p.rad));
      row.forEach(p => { p.y += shift; });
      bottom = Math.max(...row.map(p => p.y + p.rad));
    }
    const H = Math.ceil(bottom + 26);
    return { mode: 'vertical', W, H, pos, cx, cy: top, rings: null, w0: W0, w1: W1 };
  }

  // 가지가 원에 붙는 자리(포트)와 곡선
  //   · 형제 가지는 윗대 원 둘레의 서로 다른 자리에서 떠난다(한 점에 몰려 빗자루처럼 보이지 않게). 자리 순서 = 자식 방향 순서라 서로 엇갈리지 않음
  //   · 가지는 원에 수직으로 나가고 들어온다 → 가지 끝(둥근 마개 포함)과 원 테두리 사이 틈이 어디서나 GAP 으로 같다
  const GAP = 4;
  const SWIRL = 0.3, SWIRL_IN = 0.18; // 원형: 188에서 시계 방향으로 살짝 휘감아 나가는 정도
  const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
  // 곡선 후보 [출발 쪽 손잡이 배율, 도착 쪽 손잡이 배율, 도착 자리 비틀기(rad)]: 첫째가 기본, 나머지는 다른 원을 비켜 가야 할 때
  const EDGE_VARIANTS = [[1, 1, 0], [0.7, 1, 0], [1, 0.7, 0], [1.3, 1.2, 0], [1, 1, 0.3], [1, 1, -0.3], [0.6, 1.3, 0.2], [0.6, 1.3, -0.2], [1.4, 0.6, 0], [1, 1, 0.55], [1, 1, -0.55], [0.5, 0.5, 0]];

  function edgePorts(L, model) { // 자식 i → 윗대 원에서 떠나는 각도
    const out = new Map();
    model.nodes.forEach(p => portsOf(L, p, out));
    return out;
  }
  function portsOf(L, p, out) { // 윗대 p 의 자식들 → out(자식 i → p 원에서 떠나는 각도)
    const pos = L.pos, radial = L.mode === 'radial', kids = p.children;
    if (!kids.length) return out;
    const P = pos[p.i], isRoot = !p.parent;
    const base = radial ? (isRoot ? 0 : P.th) : Math.PI / 2; // 기준 방향: 원형은 바깥, 세로는 아래
    const items = kids.map(c => {
      const C = pos[c.i];
      if (radial && isRoot) return { c, rel: C.th - SWIRL }; // 188: 자식 방향보다 조금 앞에서 떠나 시계 방향으로 휘감아 감
      let rel = wrapA(Math.atan2(C.y - P.y, C.x - P.x) - base) * (radial ? 0.6 : isRoot ? 0.9 : 0.5); // 바깥(아래)쪽으로 기울여 떠남(세로: 윗대 원 아래쪽에 고르게)
      if (!radial && kids.length === 1 && Math.abs(C.x - P.x) < 12) rel = c.depth % 2 ? 0.22 : -0.22; // 바로 아래 하나면 곧은 선 대신 살짝 S자
      return { c, rel };
    });
    if (!(radial && isRoot)) { // 형제끼리 최소 간격(각도)을 두고 원하는 방향에 가장 가깝게
      items.sort((x, y) => x.rel - y.rel);
      const lim = radial ? 1.2 : isRoot ? 1.25 : 1.05, sep = radial ? 0.42 : isRoot ? 0.36 : 0.38;
      const n = items.length, u = n > 1 ? Math.min(sep, (2 * lim) / (n - 1)) : 0;
      const r = n > 1 ? packRow(items.map(x => x.rel), u, -lim, lim) : [clamp(items[0].rel, -lim, lim)];
      items.forEach((x, k) => { x.rel = r[k]; });
    }
    items.forEach(({ c, rel }) => out.set(c.i, base + rel));
    return out;
  }

  function edgeCurve(L, p, c, a, v) { // 윗대 p 의 각도 a 자리에서 떠나 자식 c 로 들어가는 3차 베지어(양 끝은 이미 틈만큼 떨어져 있음)
    const P = L.pos[p.i], C = L.pos[c.i], d = Math.min(c.depth, 5), [ka, kb, db] = EDGE_VARIANTS[v];
    const r0 = P.rad + GAP + L.w0[d] / 2, r1 = C.rad + GAP + L.w1[d] / 2;
    const S = [P.x + r0 * Math.cos(a), P.y + r0 * Math.sin(a)];
    const toS = Math.atan2(S[1] - C.y, S[0] - C.x);
    let b, k0a, k0b;
    if (L.mode === 'radial') {
      const inward = C.th + Math.PI;
      if (!p.parent) { b = inward + SWIRL_IN; k0a = 0.42; k0b = 0.36; } // 188 가지: 바깥으로 뻗으며 자식에 닿음
      else { b = inward + 0.5 * wrapA(toS - inward); k0a = 0.4; k0b = 0.4; } // 윗대에서 바깥으로 나가 자식 쪽으로 휘어 들어감
    } else {
      const up = -Math.PI / 2;
      b = up + clamp(0.45 * wrapA(toS - up), -0.7, 0.7); // 위에서 내려와 자식 원 윗부분에 닿음
      k0a = 0.36; k0b = 0.45;
    }
    b += db;
    const E = [C.x + r1 * Math.cos(b), C.y + r1 * Math.sin(b)], D = dist(S, E);
    const la = Math.min(ka * k0a * D, 64), lb = Math.min(kb * k0b * D, 90); // 손잡이가 너무 길면 옆으로 크게 휘어 다른 원 쪽으로 감
    return [S, [S[0] + la * Math.cos(a), S[1] + la * Math.sin(a)], [E[0] + lb * Math.cos(b), E[1] + lb * Math.sin(b)], E];
  }

  // 곡선이 다른 원(양 끝 원 제외)에서 떨어진 가장 가까운 거리 — 가지가 원을 지나가지 않게
  function clearance(P, pos, ia, ib, steps = 36) {
    let m = Infinity;
    for (let k = 1; k < steps; k++) {
      const q = bez(P, k / steps);
      for (let j = 0; j < pos.length; j++) if (j !== ia && j !== ib && pos[j]) m = Math.min(m, Math.hypot(q[0] - pos[j].x, q[1] - pos[j].y) - pos[j].rad);
    }
    return m;
  }
  function route(L, p, c, a) { // 기본 곡선이 다른 원에 너무 가까우면 후보 중 가장 멀리 비켜 가는 곡선
    const need = 8;
    let best = edgeCurve(L, p, c, a, 0), bc = clearance(best, L.pos, p.i, c.i);
    for (let v = 1; v < EDGE_VARIANTS.length && bc < need; v++) {
      const P = edgeCurve(L, p, c, a, v), k = clearance(P, L.pos, p.i, c.i);
      if (k > bc + 0.5) { best = P; bc = k; }
    }
    return best;
  }

  function html(parent, tag, cls, text) {
    const e = document.createElement(tag);
    e.className = cls;
    if (text) e.textContent = text;
    parent.append(e);
    return e;
  }

  function svg(parent, tag, attrs) {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) e.setAttribute(key, value);
    parent.append(e);
    return e;
  }

  function button(parent, cls, label, action) {
    const e = html(parent, 'button', cls, label);
    e.type = 'button';
    e.addEventListener('click', action);
    return e;
  }

  function homepage(parent, n) {
    if (!n.url) return;
    // branches.js에서 정규화한 주소만 별도 링크로 연다.
    const link = html(parent, 'a', 'gt5-link', '홈페이지 ↗');
    link.href = n.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', n.no + '본부 홈페이지 열기 (새 창)');
  }

  function connection(n) {
    if (n.parent) return '연결 ' + lineage(n).join(' — ');
    if (n.no === ROOT) return '성장 나무의 시작';
    return n.year ? '연결 정보 확인 중' : '정보 확인 중';
  }

  function describe(parent, n) {
    const copy = html(parent, 'div', 'gt5-copy');
    html(copy, 'strong', '', n.no + '본부' + (n.year ? ' · ' + n.year + '년' : ''));
    html(copy, 'span', '', connection(n));
    homepage(parent, n);
  }

  const STEP = 960, PULSE = 940, HOLD = 2600; // 2026-12-19 이사님: 자라는 장면 반복, HOLD=완성 그림 유지 시간
  let sequence = 0;
  class GrowthTree {
    constructor(host) {
      this.host = host;
      this.id = 'gt5-' + ++sequence;
      this.animations = [];
      this.state = 'idle';
      this.listing = false;
      this.build();
      this.bind();
      window.PA_BRANCHES.subscribe(rows => this.refresh(rows));
    }

    build() {
      const h = this.host;
      h.classList.add('gt5');
      this.skip = html(h, 'a', 'gt5-skip', '본부 도식 건너뛰기');
      this.skip.href = '#' + this.id + '-end';
      this.header = html(h, 'div', 'gt5-head');
      this.summary = html(this.header, 'div', 'gt5-summary');
      this.summary.setAttribute('role', 'img');
      this.caption = html(this.header, 'div', 'gt5-caption');

      const bar = html(h, 'div', 'gt5-bar');
      this.hint = html(bar, 'span', 'gt5-hint');
      const controls = html(bar, 'div', 'gt5-controls');
      this.toggle = button(controls, 'gt5-action gt5-motion', '', () => {
        if (this.state !== 'done') this.finish();
        else {
          this.select(null);
          this.setState('idle');
          this.observeRoot();
        }
      });
      this.listButton = button(controls, 'gt5-action gt5-view', '', () => {
        this.finish();
        this.select(null);
        this.listing = !this.listing;
        this.syncView();
        this.resume();
      });
      this.listButton.setAttribute('aria-controls', this.id + '-list');
      this.scene = html(h, 'div', 'gt5-scene');
      this.scene.setAttribute('role', 'group');
      this.scene.setAttribute('aria-label', '성장 나무. 선은 본부 간 연결을 나타냅니다.');
      this.detail = html(this.scene, 'div', 'gt5-detail');
      this.detail.hidden = true;
      this.list = html(h, 'ul', 'gt5-list');
      this.list.id = this.id + '-list';
      this.list.setAttribute('aria-label', '본부별 첫 실적 연도와 연결 경로');
      this.empty = html(h, 'div', 'gt5-empty', '현재 공개된 본부가 없습니다.');
      const end = html(h, 'span', 'gt5-end');
      end.id = this.id + '-end';
      end.tabIndex = -1;
    }

    refresh(rows) {
      if (this.rows && rows.length === this.rows.length &&
          rows.every((r, i) => r.no === this.rows[i].no && r.url === this.rows[i].url)) return;
      const focused = this.scene.contains(document.activeElement);
      const focusNo = document.activeElement.dataset.no || this.active?.no;
      const selected = this.active?.no;
      if (this.state === 'growing') this.pause();
      this.rows = rows;
      this.model = buildModel(rows);
      const { all, nodes, root, stages } = this.model;
      if (!root || RM.matches) this.finish();
      this.summary.replaceChildren();
      const middle = document.createElement('div');
      middle.className = 'gt5-track';
      stages.forEach((stage, i) => {
        const end = i === stages.length - 1;
        if (i && end) this.summary.append(middle);
        const parent = i && !end ? middle : this.summary;
        const point = html(parent, 'span', 'gt5-point' + (end ? ' is-last' : ''));
        html(point, 'span', 'gt5-year', stage.year + '년 ');
        const count = html(point, 'span', 'gt5-count');
        html(count, 'b', '', String(stage.count));
        count.append('곳');
        stage.el = point;
      });
      this.summary.setAttribute('aria-label', stages.map(s => s.year + '년 ' + s.count + '곳').join(' → '));
      this.header.hidden = !stages.length;
      this.caption.textContent = all.some(n => !n.year)
        ? '첫 실적 연도가 확인된 공개 본부만 집계했습니다.'
        : '현재 함께하는 본부의 첫 실적 연도 기준';

      this.list.replaceChildren();
      for (const n of all) {
        const row = html(this.list, 'li', 'gt5-item');
        row.dataset.no = n.no;
        describe(row, n);
        n.row = row;
      }
      this.empty.hidden = all.length !== 0;
      this.skip.hidden = !all.length;
      this.listing = !!root && this.listing;
      this.active = null;
      this.syncView();
      this.draw();
      const next = nodes.find(n => n.no === selected);
      if (next) this.select(next);
      if (focused) (nodes.find(n => n.no === focusNo)?.btn || (root ? this.listButton : this.skip)).focus({ preventScroll: true });
    }

    syncView() {
      const { root, nodes, all } = this.model;
      this.hint.parentElement.hidden = !root;
      this.hint.textContent = this.listing ? '본부별 첫 실적 연도와 연결 경로' : '번호를 눌러 선으로 이어진 본부를 확인하세요.';
      this.listButton.textContent = this.listing ? '성장 나무로 보기' : '본부 목록으로 보기';
      this.listButton.setAttribute('aria-expanded', String(this.listing));
      this.scene.hidden = !root || this.listing;
      this.list.hidden = !this.listing && nodes.length === all.length;
      for (const n of all) n.row.hidden = !this.listing && n.i != null;
      this.setState(this.state);
    }

    draw() {
      const { nodes, root, stages } = this.model;
      const width = Math.floor(this.host.clientWidth);
      this.width = width;
      this.observer?.disconnect();
      this.scene.replaceChildren();
      this.scene.classList.remove('has-selection');
      this.host.classList.remove('has-root-info');
      this.active = null;
      if (!root || !width) return;
      const L = this.layout = (!NARROW.matches && width >= 440 && layoutRadial(this.model, width)) ||
        layoutVertical(this.model, width);
      this.scene.style.height = L.H + 'px';
      this.scene.style.setProperty('--cx', f1(L.cx) + 'px');
      this.scene.style.setProperty('--cy', f1(L.cy) + 'px');
      const plane = svg(this.scene, 'svg', { class: 'gt5-svg', width, height: L.H,
        viewBox: '0 0 ' + width + ' ' + L.H, 'aria-hidden': 'true', focusable: 'false' });
      for (const r of L.rings || []) {
        svg(plane, 'circle', { class: 'gt5-orbit', cx: f1(L.cx), cy: f1(L.cy), r: f1(r) });
      }
      const ports = edgePorts(L, this.model);
      for (const n of nodes) {
        const pos = L.pos[n.i];
        n.stage = stages.findIndex(s => n.year <= s.year);
        if (n.parent) {
          n.curve = route(L, n.parent, n, ports.get(n.i));
          n.edge = svg(plane, 'path', {
            class: 'gt5-edge', d: pathD(n.curve), stroke: n.color,
            'stroke-width': Math.max(1.35, 2.9 - n.depth * 0.45),
            'data-from': n.parent.no, 'data-to': n.no
          });
        }
        const btn = n.btn = button(this.scene, 'gt5-node', '', () => this.select(n === this.active ? null : n, true));
        btn.dataset.no = n.no;
        btn.style.left = f1(pos.x) + 'px';
        btn.style.top = f1(pos.y) + 'px';
        btn.style.width = btn.style.height = pos.rad * 2 + 'px';
        btn.style.setProperty('--tone', n.color);
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('aria-label', n.no + '본부, 첫 실적 ' + n.year + '년, ' + connection(n) +
          (n.url ? ', 홈페이지 있음' : ''));
        n.light = html(btn, 'span', 'gt5-light');
        if (n === root) {
          btn.classList.add('is-root');
          html(btn, 'small', '', '시작');
        }
        html(btn, 'span', 'gt5-number', n.no);
      }
      if (this.state === 'idle') this.observeRoot();
    }

    setState(state) {
      this.host.dataset.state = this.state = state;
      this.toggle.hidden = RM.matches || this.listing || !this.model.root ||
        !('IntersectionObserver' in window) || !this.toggle.animate;
      // 반복 재생이므로 멈춤·다시 보기 버튼은 쓰지 않는다(이사님 2026-12-19). 재생 가능 여부만 기억한다.
      this.canAnimate = !this.toggle.hidden;
      this.toggle.hidden = true;
    }

    // 고정 메뉴와 휴대폰 문의 막대 아래에 가려진 영역은 진입으로 세지 않는다.
    viewport() {
      const nav = document.querySelector('.g-nav');
      const cta = document.querySelector('.g-cta-bar');
      return { top: nav ? nav.offsetHeight + 12 : 0,
        bottom: innerHeight - (cta?.offsetHeight ? cta.offsetHeight + 10 : 0) };
    }

    observeRoot() {
      this.observer?.disconnect();
      if (!this.canAnimate) return this.finish();
      const root = this.model.root.btn;
      const { top, bottom } = this.viewport();
      if (bottom - top < root.offsetHeight) return this.finish();
      this.observer = new IntersectionObserver((entries, observer) => {
        if (this.observer !== observer) return;
        for (const entry of entries) {
          if (entry.target !== this.model.root?.btn || this.state === 'done' || document.hidden) continue;
          if (this.state === 'growing' && !entry.isIntersecting) this.pause();
          else if (this.state === 'idle' && entry.isIntersecting && entry.intersectionRatio >= 0.6) this.play();
        }
      }, { threshold: [0, 0.6], rootMargin: '-' + top + 'px 0px -' + (innerHeight - bottom) + 'px 0px' });
      this.observer.observe(root);
      // 한 번에 도식을 건너뛰면 IntersectionObserver의 교차 이벤트 자체가 없을 수 있다.
      window.addEventListener('scroll', this.checkPass, { passive: true });
    }

    play() {
      this.setState('growing');
      const { stages, nodes } = this.model;
      // 같은 시기의 선과 테두리가 동시에 한 번 밝아진다. 선을 따라 빛을 이동시키지 않는다.
      const light = (el, index, before, after) => {
        const a = el.animate([{ opacity: before }, { opacity: 1, offset: 0.4 }, { opacity: after }],
          { delay: index * STEP, duration: PULSE, easing: 'ease-in-out', fill: 'both' });
        this.animations.push(a);
        return a;
      };
      for (const n of nodes) {
        if (n.edge) light(n.edge, n.stage, 0.32, 0.74);
        light(n.light, n.stage, 0, 0);
      }
      stages.forEach((stage, i) => {
        const last = i === stages.length - 1;
        const a = light(stage.el, i, last || !i ? 0.8 : 0.68, last || !i ? 1 : 0.82);
        const glow = last ? '#efcd8f99' : '#adcfffaa';
        this.animations.push(stage.el.lastElementChild.animate(
          [{ textShadow: 'none' }, { textShadow: '0 0 14px ' + glow, offset: 0.4 }, { textShadow: 'none' }],
          { delay: i * STEP, duration: PULSE, easing: 'ease-in-out' }));
        if (last) a.onfinish = () => {
          // 완성 그림을 잠시 보여 준 뒤 처음부터 다시 자란다. 화면 밖·탭 숨김·번호 선택 때는 멈춘다.
          this.loopTimer = setTimeout(() => {
            if (this.state !== 'growing') return;
            this.stopAnimations();
            this.play();
          }, HOLD);
        };
      });
    }

    stopAnimations() {
      clearTimeout(this.loopTimer);
      for (const a of this.animations) {
        a.onfinish = null;
        a.cancel();
      }
      this.animations.length = 0;
    }

    // 화면 밖·탭 숨김: 멈추고 기다렸다가 다시 보이면 처음부터 재생한다.
    pause() {
      this.stopAnimations();
      this.setState('idle');
    }

    // 번호 선택·목록 보기·움직임 줄이기: 완성 그림으로 고정한다.
    finish() {
      this.observer?.disconnect();
      window.removeEventListener('scroll', this.checkPass);
      this.stopAnimations();
      this.setState('done');
    }

    resume() {
      if (this.state !== 'done' || this.active || this.listing || RM.matches || !this.model.root?.btn) return;
      this.setState('idle');
      if (this.canAnimate) this.observeRoot();
    }

    select(n, reveal = false) {
      this.finish();
      this.active = n;
      this.detail.remove();
      this.scene.classList.toggle('has-selection', !!n);
      this.host.classList.remove('has-root-info');
      this.scene.style.height = this.layout.H + 'px';
      const path = new Set(lineage(n));
      for (const item of this.model.nodes) {
        const child = n && item.parent === n;
        const related = path.has(item.no) || child;
        item.btn.setAttribute('aria-pressed', String(n === item));
        item.btn.classList.toggle('is-related', !!related);
        item.edge?.classList.toggle('is-related', !!related);
        item.edge?.classList.toggle('is-child', !!child);
      }
      if (!n) return this.resume();

      // 상세 링크와 닫기 버튼이 선택한 번호 바로 다음 Tab 순서에 오도록 한다.
      this.detail.replaceChildren();
      this.detail.hidden = false;
      describe(this.detail, n);
      const close = button(this.detail, 'gt5-close', '×', () => this.dismiss());
      close.setAttribute('aria-label', '본부 정보 닫기');
      n.btn.after(this.detail);
      this.placeDetail(n);
      // 화면 끝에서 선택해도 홈페이지와 닫기 버튼까지 닿도록 필요한 거리만 이동한다.
      if (reveal) {
        const box = this.detail.getBoundingClientRect(), view = this.viewport();
        const dy = Math.min(0, box.top - view.top - 6) || Math.max(0, box.bottom - view.bottom + 6);
        if (dy) window.scrollBy({ top: dy, behavior: 'instant' });
      }
    }

    dismiss() {
      if (!this.active) return;
      const btn = this.active.btn;
      this.select(null);
      btn.focus({ preventScroll: true });
    }

    placeDetail(n) {
      const { W, H, pos } = this.layout;
      const panel = this.detail, w = panel.offsetWidth, h = panel.offsetHeight;
      const p = pos[n.i], view = this.viewport(), top = this.scene.getBoundingClientRect().top;
      // 세로 나무의 시작점 바로 아래에는 모든 가지가 모인다. 이때만 위 안내 자리로 옮긴다.
      if (n === this.model.root && W <= 600 && h <= 60) {
        this.host.classList.add('has-root-info');
        panel.style.left = f1((W - w) / 2) + 'px';
        panel.style.top = (10 - h) + 'px';
        return;
      }
      // 각 원의 위·아래·좌우 여백을 후보로 삼는다. 다른 번호를 가리지 않는 가장 가까운 자리.
      const xs = new Set([clamp(p.x - w / 2, 6, W - w - 6), 6, W - w - 6]);
      const ys = new Set([6, H - h - 6, view.top - top + 6, view.bottom - top - h - 6]);
      for (const q of pos) {
        xs.add(q.x + q.rad + 8);
        xs.add(q.x - q.rad - w - 8);
        ys.add(q.y + q.rad + 7);
        ys.add(q.y - q.rad - h - 7);
      }
      const path = lineage(n);
      const samples = this.model.nodes.filter(c => c.edge?.classList.contains('is-related'))
        .flatMap(c => [0.15, 0.35, 0.5, 0.65, 0.85].map(t => [...bez(c.curve, t), path.includes(c.no) ? 80 : 18]));
      let best = { score: Infinity, x: (W - w) / 2, y: H + 4 };
      for (const y of ys) for (const x of xs) {
        if (x < 5 || x + w > W - 5 || y < 0 || y + h > H + 48) continue;
        if (pos.some(q => x < q.x + q.rad + 5 && x + w > q.x - q.rad - 5 &&
            y < q.y + q.rad + 5 && y + h > q.y - q.rad - 5)) continue;
        const off = Math.max(0, view.top - top - y + 5, top + y + h - view.bottom + 5);
        const covered = samples.reduce((sum, [a, b, penalty]) =>
          sum + (x < a && a < x + w && y < b && b < y + h ? penalty : 0), 0);
        const score = Math.hypot(x + w / 2 - p.x, y + h / 2 - p.y) + (off ? 1000 + off * 5 : 0) + covered;
        if (score < best.score) best = { score, x, y };
      }
      panel.style.left = f1(best.x) + 'px';
      panel.style.top = f1(best.y) + 'px';
      this.scene.style.height = Math.max(H, Math.ceil(best.y + h + 10)) + 'px';
    }

    bind() {
      this.checkPass = () => {
        if (this.state !== 'growing' || !this.model.root?.btn) return;
        const r = this.model.root.btn.getBoundingClientRect();
        const { top, bottom } = this.viewport();
        if (r.bottom <= top || r.top >= bottom) this.pause();
      };
      const resize = () => {
        const width = Math.floor(this.host.clientWidth);
        if (!width || width === this.width) return;
        const selected = this.active, focusNo = document.activeElement.dataset.no;
        if (this.state === 'growing') this.pause();
        this.draw();
        if (selected) this.select(selected);
        this.model.nodes.find(n => n.no === focusNo)?.btn.focus({ preventScroll: true });
      };
      if ('ResizeObserver' in window) new ResizeObserver(resize).observe(this.host);
      window.addEventListener('resize', () => {
        resize();
        if (this.state === 'idle' && this.model.root?.btn) this.observeRoot();
        else this.checkPass();
      });
      this.scene.addEventListener('click', e => {
        if (this.active && !e.target.closest('.gt5-node, .gt5-detail')) this.select(null);
      });
      this.host.addEventListener('keydown', e => {
        if (e.key === 'Escape') this.dismiss();
      });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden && this.state === 'growing') this.pause();
        else if (!document.hidden && this.state === 'idle' && this.model.root?.btn) this.observeRoot();
      });
      RM.addEventListener('change', () => RM.matches ? this.finish() : this.resume());
    }
  }

  function init() {
    if (!window.PA_BRANCHES) return;
    document.querySelectorAll('[data-growth-tree]').forEach(host => {
      if (!host.growthTree) host.growthTree = new GrowthTree(host);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
