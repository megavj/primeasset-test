/*
 * ThreeUI Community adaptation — https://github.com/MengTo/threeui @ 68802d5.
 * Copyright (c) 2026 Meng To. MIT License; full notice: LICENSE-THREEUI.txt.
 * Source: FluidFieldBackground (shaders/neuform-isolated/sources/aura-ui-fluid.html).
 * Changes: same restrained B palette as threeui-home.js, vanilla WebGL, 법인영업 지원
 * page only (hero + search form), one <=30fps loop, pauses off-screen / hidden tab /
 * reduced motion, mobile undersampling, CSS fallback. Decorative only: never throws.
 */
(function () {
  'use strict';
  const safely = fn => { try { return fn(); } catch (_) { return null; } };
  const noise = `
    vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
    vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
    vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
    float snoise(vec2 v){
      const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
      vec2 i=floor(v+dot(v,C.yy)); vec2 x0=v-i+dot(i,C.xx);
      vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
      vec4 x12=x0.xyxy+C.xxzz; x12.xy-=i1; i=mod289(i);
      vec3 p=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
      vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);
      m=m*m; m=m*m;
      vec3 x=2.*fract(p*C.www)-1.; vec3 h=abs(x)-.5;
      vec3 ox=floor(x+.5); vec3 a0=x-ox;
      m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
      vec3 g; g.x=a0.x*x0.x+h.x*x0.y; g.yz=a0.yz*x12.xz+h.yz*x12.yw;
      return 130.*dot(m,g);
    }`;
  const vert = 'attribute vec2 a_position; void main(){gl_Position=vec4(a_position,0.,1.);}';
  const frag = `precision highp float;
    uniform float u_time; uniform vec2 u_resolution; uniform float u_strength;
    ${noise}
    void main(){
      vec2 uv=gl_FragCoord.xy/u_resolution;
      vec2 st=uv; st.x*=u_resolution.x/u_resolution.y; st*=.7;
      float t=u_time*.24;
      st+=vec2(snoise(st+t*.05),snoise(st-t*.05))*.3;
      float beam=smoothstep(.1,.8,snoise(vec2(st.x+st.y*1.5-t*.15,t*.02)));
      float band=(uv.y-.50-.12*sin(uv.x*4.5+t*.08))*7.5;
      float wash=beam*.6+exp(-band*band)*.4;
      float fade=smoothstep(0.,.18,uv.x)*smoothstep(0.,.18,1.-uv.x)*smoothstep(0.,.14,uv.y)*smoothstep(0.,.22,1.-uv.y);
      vec3 color=mix(vec3(.33,.48,.75),vec3(.76,.61,.35),snoise(st*.7+t*.04)*.5+.5);
      gl_FragColor=vec4(color,wash*fade*u_strength);
    }`;

  function surface(target, strength) {
    const wrap = document.createElement('span');
    wrap.className = 'tu-b2-surface'; wrap.setAttribute('aria-hidden', 'true');
    target.classList.add('tu-b2-host');
    target.prepend(wrap);
    const s = { target, wrap, strength, seen: false, gl: null, canvas: null, loc: null };
    const canvas = document.createElement('canvas');
    canvas.className = 'tu-b2-canvas';
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' });
    if (!gl) return s; // CSS fallback stays
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; };
    const v = sh(gl.VERTEX_SHADER, vert), f = sh(gl.FRAGMENT_SHADER, frag);
    if (!v || !f) return s;
    const prog = gl.createProgram(); gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return s;
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, 'a_position'); gl.enableVertexAttribArray(pos); gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
    gl.disable(gl.BLEND); // 한 장만 그림: 혼합 없이 알파 그대로(혼합하면 알파가 제곱돼 거의 안 보임)
    s.loc = { t: gl.getUniformLocation(prog, 'u_time'), r: gl.getUniformLocation(prog, 'u_resolution'), k: gl.getUniformLocation(prog, 'u_strength') };
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); s.gl = null; canvas.remove(); });
    wrap.appendChild(canvas); s.gl = gl; s.canvas = canvas;
    return s;
  }

  function start() {
    const page = document.querySelector('body.g-b2b .b2-wrap');
    if (!page || page.dataset.tuB2) return;
    page.dataset.tuB2 = '1';
    page.classList.add('tu-b2');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = matchMedia('(max-width: 760px)');
    const forced = matchMedia('(forced-colors: active)');
    const surfaces = [];
    const hero = page.querySelector('.b2-hero'), form = page.querySelector('#b2-form');
    if (hero) surfaces.push(surface(hero, .2));
    if (form) surfaces.push(surface(form, .13));
    let frame = 0, last = 0, elapsed = 0;
    const visible = s => s.gl && s.seen && !s.target.closest('[hidden]') && s.target.offsetWidth > 0;
    const allowed = () => !document.hidden && !reduced.matches && !forced.matches;
    const draw = s => {
      const scale = Math.min(devicePixelRatio || 1, 2) * (mobile.matches ? .5 : .75);
      const w = Math.max(1, Math.round(s.wrap.clientWidth * scale)), h = Math.max(1, Math.round(s.wrap.clientHeight * scale));
      if (s.canvas.width !== w || s.canvas.height !== h) { s.canvas.width = w; s.canvas.height = h; }
      const gl = s.gl; gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(s.loc.t, elapsed); gl.uniform2f(s.loc.r, w, h); gl.uniform1f(s.loc.k, s.strength);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const tick = now => {
      frame = 0;
      const live = surfaces.filter(visible);
      if (!allowed() || !live.length) { last = 0; return; }
      if (!last || now - last >= 33) { elapsed += last ? Math.min(now - last, 100) / 1000 : 0; last = now; live.forEach(s => safely(() => draw(s))); }
      frame = requestAnimationFrame(tick);
    };
    const schedule = () => safely(() => {
      if (frame) return;
      if (!allowed()) { // 정지 화면 한 장
        surfaces.filter(s => s.gl && s.target.offsetWidth > 0).forEach(s => safely(() => draw(s)));
        return;
      }
      frame = requestAnimationFrame(tick);
    });
    if (typeof IntersectionObserver === 'function') {
      const io = new IntersectionObserver(es => { es.forEach(e => { const s = surfaces.find(x => x.target === e.target); if (s) s.seen = e.isIntersecting; }); schedule(); });
      surfaces.forEach(s => io.observe(s.target));
    } else surfaces.forEach(s => { s.seen = true; });
    document.addEventListener('visibilitychange', schedule);
    [reduced, forced].forEach(m => m.addEventListener && m.addEventListener('change', schedule));
    if (typeof MutationObserver === 'function') new MutationObserver(schedule).observe(page, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    schedule();
  }
  const boot = () => safely(() => {
    if (typeof requestIdleCallback === 'function') requestIdleCallback(() => safely(start), { timeout: 1200 });
    else setTimeout(() => safely(start), 300);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
