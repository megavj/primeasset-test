/*
 * ThreeUI Community adaptation — https://github.com/MengTo/threeui @ 68802d5.
 * Copyright (c) 2026 Meng To. MIT License; full notice: LICENSE-THREEUI.txt.
 * Source: FluidFieldBackground, shaders/neuform-isolated/sources/aura-ui-fluid.html.
 * Changes: B palette, vanilla WebGL planes only, deferred member-home lifecycle,
 * one <=30fps scheduler, mobile undersampling and static CSS fallbacks.
 */
(function () {
  'use strict';
  let current = null;
  const busyNodes = new WeakMap();
  const safely = work => { try { return work(); } catch (_) { return null; } };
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
  const flatVertex=`attribute vec2 a_position; void main(){gl_Position=vec4(a_position,0.,1.);}`;
  const fluidFragment=`precision highp float;
    uniform float u_time; uniform vec2 u_resolution; uniform float u_card;
    ${noise}
    void main(){
      vec2 uv=gl_FragCoord.xy/u_resolution;
      vec2 st=uv; st.x*=u_resolution.x/u_resolution.y; st*=.7;
      float t=u_time*.24;
      st+=vec2(snoise(st+t*.05),snoise(st-t*.05))*.3;
      float beam=smoothstep(.1,.8,snoise(vec2(st.x+st.y*1.5-t*.15,t*.02)));
      float band=(uv.y-.50-.12*sin(uv.x*4.5+t*.08))*7.5;
      float ribbon=exp(-band*band);
      float wash=(beam*.6+ribbon*.4);
      float fade=smoothstep(0.,.20,uv.x)*smoothstep(0.,.20,1.-uv.x)
        *smoothstep(0.,.14,uv.y)*smoothstep(0.,.25,1.-uv.y);
      vec3 color=mix(vec3(.33,.48,.75),vec3(.76,.61,.35),snoise(st*.7+t*.04)*.5+.5);
      float opacity=wash*fade*.13;
      if(u_card>.5){color=mix(vec3(.21,.39,.69),vec3(.74,.60,.32),uv.x);opacity=wash*.25;}
      gl_FragColor=vec4(color,opacity);
    }`;
  function create({ shell, ask, form, card }) {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = matchMedia('(max-width: 760px)');
    const forced = matchMedia('(forced-colors: active)');
    const button = form.querySelector('button[type="submit"]');
    const surfaces = [], cleanup = [];
    let disposed = false, suspended = false, frame = 0, delay = 0, idle = 0;
    let last = null, elapsed = 0, busy = !!busyNodes.get(ask), buttonSeen = false, io, resize, changes;
    const listen = (target, type, fn) => {
      if (target.addEventListener) {
        target.addEventListener(type, fn);
        cleanup.push(() => target.removeEventListener(type, fn));
      } else if (target.addListener) {
        target.addListener(fn);
        cleanup.push(() => target.removeListener(fn));
      }
    };
    const visible = node => {
      if (!node || !node.isConnected || node.hidden || node.closest('[hidden]')) return false;
      const rect = node.getBoundingClientRect(), style = getComputedStyle(node);
      return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0 &&
        rect.bottom > 0 && rect.right > 0 && rect.top < innerHeight && rect.left < innerWidth;
    };
    const allowed = () => !disposed && !suspended && shell.isConnected &&
      document.body.classList.contains('nx-live') && !document.body.classList.contains('nx-palette-open') &&
      !document.hidden && !reduced.matches && !forced.matches && !!io;
    const surfaceVisible = s => s.seen && visible(s.target) &&
      (s.kind !== 'ambient' || !ask.classList.contains('has-turn'));
    const loaderVisible = () => busy && buttonSeen && visible(button);
    const active = () => surfaces.some(s => s.render && surfaceVisible(s)) || loaderVisible();
    const cancelFrame = () => { if (frame) cancelAnimationFrame(frame); frame = 0; };
    const cancelInit = () => {
      clearTimeout(delay); delay = 0;
      if (idle) window.cancelIdleCallback(idle);
      idle = 0;
    };
    function release(s) {
      s.render = null;
      if (s.canvas) { s.canvas.removeEventListener('webglcontextlost', s.lost); s.canvas.remove(); }
      if (s.gl) {
        const gl = s.gl;
        (s.shaders || []).forEach(shader => safely(() => gl.deleteShader(shader)));
        safely(() => gl.deleteBuffer(s.buffer));
        safely(() => gl.deleteProgram(s.program));
        safely(() => gl.getExtension('WEBGL_lose_context')?.loseContext());
      }
      s.canvas = s.gl = s.buffer = s.program = null;
      s.shaders = [];
    }
    function removeSurface(s) {
      if (!s) return;
      if (io) io.unobserve(s.target);
      if (resize) resize.unobserve(s.target);
      release(s); s.host.remove(); s.target.classList.remove('threeui-' + (s.kind === 'card' ? 'card' : 'form'));
      surfaces.splice(surfaces.indexOf(s), 1);
    }
    function addSurface(target, kind) {
      const host = document.createElement('span');
      host.className = 'threeui-surface threeui-' + kind;
      host.setAttribute('aria-hidden', 'true');
      const s = { target, host, kind, seen: visible(target), dirty: true, tried: false, render: null };
      surfaces.push(s);
      target.classList.add('threeui-' + (kind === 'card' ? 'card' : 'form')); target.prepend(host);
      if (io) io.observe(target);
      if (resize) resize.observe(target);
      return s;
    }
    function startSurface(s) {
      if (s.tried) return;
      s.tried = true;
      try {
        const canvas = s.canvas = document.createElement('canvas');
        canvas.className = 'threeui-canvas'; canvas.setAttribute('aria-hidden', 'true');
        const gl = s.gl = canvas.getContext('webgl', {
          alpha: true, antialias: false, depth: false, powerPreference: 'low-power', premultipliedAlpha: false
        });
        if (!gl || !gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)?.precision) {
          release(s); return;
        }
        s.shaders = [];
        const shader = (type, source) => {
          const item = gl.createShader(type); s.shaders.push(item);
          gl.shaderSource(item, source); gl.compileShader(item);
          if (!gl.getShaderParameter(item, gl.COMPILE_STATUS)) throw new Error('shader');
          return item;
        };
        const program = s.program = gl.createProgram();
        gl.attachShader(program, shader(gl.VERTEX_SHADER, flatVertex));
        gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fluidFragment));
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('program');
        gl.useProgram(program);
        s.buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, s.buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
        const position = gl.getAttribLocation(program, 'a_position');
        gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
        const time = gl.getUniformLocation(program, 'u_time'), resolution = gl.getUniformLocation(program, 'u_resolution');
        gl.uniform1f(gl.getUniformLocation(program, 'u_card'), s.kind === 'card' ? 1 : 0);
        s.lost = event => { event.preventDefault(); safely(() => { release(s); schedule(); }); };
        canvas.addEventListener('webglcontextlost', s.lost);
        s.host.append(canvas);
        s.render = t => {
          try {
            if (s.dirty) {
              const box = s.target.getBoundingClientRect();
              // Ambient planes: no particles; cap large desktop surfaces as well.
              const scale = mobile.matches ? .65 : Math.min(devicePixelRatio || 1, 1.25);
              canvas.width = Math.max(1, Math.min(1600, Math.round(box.width * scale)));
              canvas.height = Math.max(1, Math.min(900, Math.round(box.height * scale)));
              gl.viewport(0, 0, canvas.width, canvas.height); s.dirty = false;
            }
            gl.uniform2f(resolution, canvas.width, canvas.height); gl.uniform1f(time, t);
            gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 6);
          } catch (_) { release(s); }
        };
      } catch (_) { release(s); }
    }
    const needsInit = () => surfaces.some(s => !s.tried && surfaceVisible(s));
    function queueInit() {
      if (delay || idle || !allowed() || !needsInit()) return;
      // Let the mounted business UI paint before compiling any shaders.
      delay = setTimeout(() => {
        delay = 0;
        const init = () => safely(() => {
          idle = 0;
          if (!allowed()) return;
          surfaces.forEach(s => { if (surfaceVisible(s)) startSurface(s); });
          schedule();
        });
        if (typeof window.requestIdleCallback === 'function' && typeof window.cancelIdleCallback === 'function') {
          idle = window.requestIdleCallback(init, { timeout: 1200 });
        } else init();
      }, 180);
    }
    function tick(now) {
      frame = 0;
      try {
        if (!allowed() || !active()) return;
        if (last === null || now - last >= 1000 / 30) {
          elapsed += last === null ? 0 : Math.min(now - last, 70) / 1000;
          last = now;
          surfaces.forEach(s => { if (s.render && surfaceVisible(s)) s.render(elapsed); });
          if (loaderVisible()) button.style.setProperty('--threeui-phase', String((Math.sin(elapsed * 3) + 1) / 2));
        }
        if (active()) frame = requestAnimationFrame(tick);
      } catch (_) { cancelFrame(); surfaces.forEach(release); }
    }
    function schedule() {
      if (!allowed()) {
        cancelFrame(); cancelInit();
        if (button) button.style.removeProperty('--threeui-phase');
        return;
      }
      queueInit();
      if (active()) { if (!frame) frame = requestAnimationFrame(tick); }
      else cancelFrame();
    }
    const guardedSchedule = () => safely(schedule);
    const controller = {
      shell, ask,
      refresh(options = {}) {
        safely(() => {
          if (disposed) return;
          if (Object.prototype.hasOwnProperty.call(options, 'card')) {
            const next = options.card && shell.contains(options.card) && !options.card.classList.contains('is-locked') ? options.card : null;
            const previous = surfaces.find(s => s.kind === 'card');
            if (previous?.target !== next) { removeSurface(previous); if (next) addSurface(next, 'card'); }
          }
          schedule();
        });
      },
      setBusy(value) {
        safely(() => {
          if (disposed) return;
          busy = !!value;
          if (button) {
            button.classList.add('threeui-submit');
            button.toggleAttribute('data-threeui-busy', busy);
            if (!busy) button.style.removeProperty('--threeui-phase');
          }
          schedule();
        });
      },
      dispose() {
        if (disposed) return;
        disposed = true;
        safely(cancelFrame); safely(cancelInit);
        cleanup.forEach(fn => safely(fn));
        if (io) safely(() => io.disconnect());
        if (resize) safely(() => resize.disconnect());
        if (changes) safely(() => changes.disconnect());
        surfaces.slice().forEach(s => safely(() => removeSurface(s)));
        shell.classList.remove('threeui-home');
        if (button) {
          button.classList.remove('threeui-submit'); button.removeAttribute('data-threeui-busy');
          button.style.removeProperty('--threeui-phase');
        }
        if (current === controller) current = null;
      }
    };
    try {
      shell.classList.add('threeui-home');
      if (typeof IntersectionObserver === 'function') {
        io = new IntersectionObserver(entries => {
          safely(() => {
            entries.forEach(entry => {
              const s = surfaces.find(item => item.target === entry.target);
              if (s) s.seen = entry.isIntersecting && entry.intersectionRatio > 0;
              if (entry.target === button) buttonSeen = entry.isIntersecting && entry.intersectionRatio > 0;
            });
            schedule();
          });
        }, { threshold: 0 });
        if (button) { buttonSeen = visible(button); io.observe(button); }
      }
      if (typeof ResizeObserver === 'function') {
        resize = new ResizeObserver(() => { surfaces.forEach(s => { s.dirty = true; }); guardedSchedule(); });
      }
      addSurface(form, 'ambient');
      controller.refresh({ card });
      controller.setBusy(busy);
      if (typeof MutationObserver === 'function') {
        changes = new MutationObserver(guardedSchedule);
        changes.observe(ask, { attributes: true, attributeFilter: ['class'] });
        changes.observe(document.body, { attributes: true, attributeFilter: ['class'] });
        changes.observe(form, { attributes: true, attributeFilter: ['hidden'] });
      }
      listen(document, 'visibilitychange', guardedSchedule);
      listen(window, 'pagehide', () => { suspended = true; guardedSchedule(); });
      listen(window, 'pageshow', () => { suspended = false; guardedSchedule(); });
      listen(window, 'resize', () => { surfaces.forEach(s => { s.dirty = true; }); guardedSchedule(); });
      listen(reduced, 'change', guardedSchedule);
      listen(forced, 'change', guardedSchedule);
      listen(mobile, 'change', () => { surfaces.forEach(s => { s.dirty = true; }); guardedSchedule(); });
      schedule();
      return controller;
    } catch (_) { controller.dispose(); return null; }
  }
  window.PA_THREEUI_HOME = Object.freeze({
    mount(options) {
      return safely(() => {
        const { shell, ask, form } = options || {};
        if (!/^\/members\/(?:index\.html)?$/.test(location.pathname) ||
            !document.body.classList.contains('nx-a') || !document.body.classList.contains('nx-live') ||
            !shell?.isConnected || !ask?.classList.contains('pa-chat') || !shell.contains(ask) || !ask.contains(form)) return null;
        if (current?.shell === shell) { current.refresh(options); return current; }
        if (current) current.dispose();
        current = create(options);
        return current;
      });
    },
    setBusy(node, value) {
      safely(() => {
        busyNodes.set(node, !!value);
        if (current?.ask === node) current.setBusy(value);
      });
    }
  });
})();
