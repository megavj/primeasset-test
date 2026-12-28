(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const hero = $('.winter'), stage = $('.stage'), poster = $('.poster img');
  const control = $('.control'), branch = $('.branch');
  const phone = matchMedia('(max-width:767px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin, cos, PI, min, max, exp} = Math;
  const clamp = x => min(1, max(0, x));
  const ease = x => (x = clamp(x), x*x*(3-2*x));
  const pct = n => (100*n)+'%';

  // Source coordinates. The shadow and occlusion mattes share one alpha atlas.
  const pc = {
    w:2172, h:724, tree:[1152,320], hinge:[2108,259],
    light:[[386,590,0,840,396],[489,1820,220,320,240]],
    book:[0,1248,96,800,592], bank:[300,0,560,2172,164],
    tips:[[1208,139],[1262,122],[1352,127],[1426,84],[1489,90],[1649,62],
          [1744,94],[1886,192],[1927,268],[1984,127],[2019,267],
          [1539,53],[1800,77],[1904,45],[1321,71],[1861,139]]
  };
  const mobile = {
    w:1122, h:1402, tree:[402,384], hinge:[1100,310],
    light:[[401,96,0,1008,672]], book:[0,0,608,1122,794],
    tips:[[453,153],[501,134],[556,146],[629,104],[675,81],[729,165],
          [806,152],[865,215],[931,220],[904,342],[1000,335],[993,153],
          [753,62],[880,80],[968,275],[1043,238],[820,26]]
  };

  function surface(w,h) {
    const el = document.createElement('canvas');
    el.width = w;
    el.height = h;
    const g = el.getContext('2d');
    if (!g) throw Error('Canvas unavailable');
    return g;
  }

  function paint(g, image, op, ...args) {
    g.globalCompositeOperation = op;
    g.drawImage(image, ...args);
    g.globalCompositeOperation = 'source-over';
  }

  // The poster supplies the fine branch texture. Unmix its soft edges from
  // the old paper colour once, before rotating. No pixel readback is needed.
  function split(base, atlas, x, w, h) {
    const wall = surface(w,h), twig = surface(w,h), tmp = surface(w,h);
    const mask = [0,0,w,h,0,0,w,h];
    const paper = [0,h+16,w,h,0,0,w,h];
    const source = [x,0,w,h,0,0,w,h];
    wall.drawImage(atlas,...paper);
    paint(wall,atlas,'destination-in',...mask);

    // P = poster, B = painted wall, a = matte. At rest the two plates
    // (1-a)P + aB and P + (1-a)(P-B) reconstruct P under source-over.
    tmp.drawImage(atlas,...paper);
    paint(tmp,atlas,'destination-out',...mask);
    twig.drawImage(base.canvas,...source);
    function invert() {
      twig.globalCompositeOperation = 'difference';
      twig.fillStyle = 'white';
      twig.fillRect(0,0,w,h);
    }
    invert();
    paint(twig,tmp.canvas,'lighter',0,0);
    invert();
    tmp.drawImage(base.canvas,...source);
    paint(tmp,atlas,'destination-out',...mask);
    paint(twig,tmp.canvas,'lighter',0,0);
    paint(twig,atlas,'destination-in',...mask);
    base.drawImage(wall.canvas,x,0);

    // Reflect twelve pixels outside the top crop to allow motion in both directions.
    const padded = surface(w,h+12);
    padded.drawImage(twig.canvas,0,12);
    padded.scale(1,-1);
    padded.drawImage(twig.canvas,0,-12);
    return padded;
  }

  function lightPlate(base, depth, cfg) {
    const shade = surface(cfg.w,cfg.light.at(-1)[2]+cfg.light.at(-1)[4]+12);
    for (const [v,x,y,w,h] of cfg.light) {
      const area = [0,v,w/4,h/4,x,y+12,w,h];
      shade.drawImage(depth,...area);
      if (!y) shade.drawImage(depth,0,v,w/4,1,x,0,w,12);
    }
    const tint = color => {
      shade.globalCompositeOperation = 'source-in';
      shade.fillStyle = color;
      shade.fillRect(0,0,shade.canvas.width,shade.canvas.height);
    };
    tint('#f5eedb');
    paint(base,shade.canvas,'lighter',0,-12);
    tint('#03020c');
    return shade;
  }

  // Tiny reusable sprites. A cool lower edge makes white flakes legible on cream.
  function flake(soft) {
    const g = surface(48,48);
    function wash(x,y,stops,r=21) {
      const gradient = g.createRadialGradient(x,y,0,x,y,r);
      for (const [pos,color] of stops) gradient.addColorStop(pos,color);
      g.fillStyle = gradient;
      g.fillRect(0,0,48,48);
    }
    wash(25,27,[[0,'#6f7a9e8c'],[.48,soft?'#7f89aa4a':'#747fa27d'],[1,'#a2a2c000']]);
    wash(22,21,[[0,'#ffffff'],[soft ? .22 : .445,'#fffffff5'],
      [soft ? .6 : .565,soft?'#fffdfd67':'#fffdfddf'],[soft ? 1 : .8,'#f9faff00']]);
    if (!soft) {
      // Small irregular grains around the lit side break up the round silhouette.
      const ice = [[0,'#ffffffff'],[.48,'#ffffffe0'],[1,'#ffffff00']];
      wash(12,14,ice,6);
      wash(34,19,ice,7);
      wash(19,33,ice,5);
    }
    return g.canvas;
  }

  function random(seed) {
    return () => {
      seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  // Analytic paths avoid frame-rate dependence, including during inspection.
  function weather(cfg) {
    const {w,h,hinge,tips} = cfg, small = cfg === mobile;
    const rand = random(59), size = small ? 1.95 : 1.45;
    const motes = Array.from({length:small?142:172}, (_,i) => {
      const front = i%3 === 0;
      const close = front && rand()<.21;
      const s = rand();
      return {front, soft:close || (!front && rand()<.55),
        x:rand()*(w+120)-60, y:rand()*(h+50), p:rand()*PI*2,
        amp:7+rand()*21, freq:.37+rand()*.54,
        d:size*(close?15+rand()*11:front?5.4+7*s:2.7+s*5.2),
        speed:(small?1.24:1)*((front?30:13)+s*14+rand()*10+(close?12:0)),
        opacity:(close ? .42 : front ? .86 : .74)*(.62+rand()*.67)};
    });

    function sway(t) {
      return .247*sin(.79*t)+.119*sin(1.29*t)+.086*sin(.39*t)+.032*sin(2.14*t);
    }
    function release(start,index,seed,manual) {
      const r = random(seed), theta = sway(start)*PI/180;
      const [u,v] = tips[index], [x,y] = hinge;
      const ox = x+(u-x)*cos(theta)-(v-y)*sin(theta);
      const oy = y+(v-y)*cos(theta)+(u-x)*sin(theta);
      const bits = Array.from({length:manual?96:40},(_,i) => {
        const powder = i%3 === 0;
        return {dx:(r()-.5)*(manual?170:40), dy:(r()-.5)*(manual?26:9), lag:r()**2*.47,
          vx:(r()-.54)*83, vy:powder?23+r()*31:58+r()*66,
          d:size*(powder?10+r()*18:3.2+8*r()**2), phase:r()*PI*2,
          life:powder ? .84+r()*.77 : 1.45+r()*1.3, powder};
      });
      return {start,ox,oy,bits};
    }
    const drops = [];
    let cycle = -1, natural;
    function tap(t,x,y) {
      if (drops.length && t-drops.at(-1).start<.45) return;
      let n = 2, best = Infinity;
      tips.forEach(([u,v],i) => {
        const d = (u-x)**2+(v-y)**2;
        if (d<best) { n=i; best=d; }
      });
      drops.push(release(t,n,Math.floor(t*1000)+17,true));
    }
    // First shed at 9.52 s, then 8.80–12.91 s apart.
    const onset = n => n*10.85-1.35*sin(n*1.73);
    function frame(t,emit) {
      const wind = 13*sin(.51*t)+7*sin(1.2*t);
      const fade = ease(t/1.65);
      function dot(front,soft,x,y,d,a,released=false) {
        if (x < -d || x>w+d || y < -d || y>h+d) return;
        // Let the lettering and its gilded rule stay completely quiet.
        const edge = small
          ? min(max(89-x,x-858,168-y,y-330),max(89-x,x-733,337-y,y-463),max(89-x,x-661,472-y,y-630))
          : min(max(99-x,x-927,166-y,y-331),max(99-x,x-1290,342-y,y-510));
        // Released powder may drift behind the actual ink, including the
        // small gap between the leftmost mobile twig and the first line.
        a *= released ? .58+.42*ease(edge/24) : ease(edge/56);
        if (a>.004) emit(front,soft,x,y,d,a);
      }
      for (const p of motes) {
        const y = (p.y+t*p.speed)%(h+50)-25;
        const x = p.x + p.amp*sin(p.freq*t+p.p) + wind*(p.front?1:.51)
          + 21*sin(p.p+t*.19)+(p.front?-.049:-.031)*(y-h/2);
        dot(p.front,p.soft,x,y,p.d,p.opacity*fade*(.86+.14*sin(.92*t+p.p)));
      }
      let n = Math.floor((t+1.35)/10.85);
      if (onset(n)>t) n--;
      if (n!==cycle) {
        cycle=n;
        natural=n>0 ? release(onset(n),(n*7+tips.length-5)%tips.length,311+n*997,false) : null;
      }
      while (drops.length && t-drops[0].start>3.1) drops.shift();
      function scatter({start,ox,oy,bits}) {
        const age = t-start;
        if (age>3.1) return;
        for (const p of bits) {
          const f=age-p.lag, progress=f/p.life;
          if (f<=0 || progress>1) continue;
          const x=ox+p.dx+p.vx*(1-exp(-1.45*f))+9*(sin(f*2.6+p.phase)-sin(p.phase))-9*f;
          const y=oy+p.dy+p.vy*(f-.29*(1-exp(-f/.29)));
          const alpha=(p.powder ? .45 : .97)*ease(f/.095)*ease((1-progress)/.69);
          dot(true,p.powder,x,y,p.d*(p.powder?1+progress:.98-.26*progress),alpha,true);
        }
      }
      if (natural) scatter(natural);
      for (const drop of drops) scatter(drop);
      const hit = drops.length ? t-drops.at(-1).start : 9;
      const kick = hit<3 ? .42*sin(8.5*hit)*exp(-1.5*hit) : 0;
      return [sway(t)+kick, 12.6*sin(t*.21)+4.1*sin(t*.45), 2.7*sin(t*.32), drops.length || (natural && t-natural.start<3.1)];
    }
    return {frame,tap,clear:() => { drops.length=0; }};
  }

  function compose(cfg, image, ink, atlas, depth) {
    const {w,h,tree:[x,th],hinge:[hx,hy]} = cfg;
    const small = cfg===mobile, layers = [];
    function add(g,left=0,top=0) {
      const c = g.canvas;
      Object.assign(c.style,{left:pct(left/w),top:pct(top/h),width:pct(c.width/w),height:pct(c.height/h)});
      layers.push(c);
      return g;
    }
    const base = add(surface(w,h));
    base.drawImage(image,0,0);
    const twig = split(base,atlas,x,w-x,th);
    const light = lightPlate(base,depth,cfg);
    base.drawImage(ink,96,176);
    if (!small) add(light,0,-12);
    const far = add(surface(w,h));
    add(twig,x,-12);
    twig.canvas.style.transformOrigin = pct((hx-x)/(w-x))+' '+pct((hy+12)/(th+12));

    function cutout([v,x,y,cw,ch]) {
      const obj = surface(cw,ch);
      obj.drawImage(depth,0,v,cw/2,ch/2,0,0,cw,ch);
      if (!small) {
        paint(obj,image,'source-in',x,y,cw,ch,0,0,cw,ch);
        add(obj,x,y);
      }
      return obj.canvas;
    }
    const cover = cutout(cfg.book);
    if (!small) cutout(cfg.bank);
    const near = add(surface(w,h));
    const crisp = flake(false), haze = flake(true), air = weather(cfg);
    function snow(front,soft,x,y,d,alpha) {
      const g = front?near:far;
      g.globalAlpha=alpha;
      g.drawImage(soft?haze:crisp,x-d/2,y-d/2,d,d);
    }
    function draw(t) {
      far.clearRect(0,0,w,h);
      near.clearRect(0,0,w,h);
      const [angle,dx,dy,burst] = air.frame(t,snow);
      if (burst) {
        near.globalAlpha=1;
        paint(near,ink,'destination-out',96,176);
      }
      twig.canvas.style.transform = 'rotate('+angle+'deg)';
      far.globalAlpha=1;
      if (small) {
        // On narrow screens, share a backing surface for shade and distant snow.
        paint(far,light.canvas,'destination-over',dx,dy-12);
        paint(far,cover,'destination-out',0,cfg.book[2]);
      } else {
        light.canvas.style.transform = 'translate('+pct(dx/w)+','+pct(dy/light.canvas.height)+')';
      }
    }
    return {draw,layers,air,w,h};
  }

  let art, ticket=0, t=0, paused=false, visible=false, raf=0, last;
  function animate(ms) {
    // Keep high-refresh panels from redrawing the two snowfields at 120 Hz.
    if (last===undefined || ms-last>=15) {
      if (last!==undefined) t+=min(.08,(ms-last)/1000);
      last=ms;
      art.draw(t);
    }
    raf=requestAnimationFrame(animate);
  }
  function sync() {
    const live = !!art && !reduced.matches;
    hero.classList.toggle('ready',live);
    hero.classList.toggle('running',live&&!paused);
    branch.disabled = !live || paused;
    control.setAttribute('data-paused',String(paused));
    control.setAttribute('aria-label',paused?'움직임 재생':'움직임 멈춤');
    if (live && !paused && visible && !document.hidden) {
      if (!raf) raf=requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(raf);
      raf=0;
      last=undefined;
    }
  }
  async function load(src) {
    const img = new Image();
    img.src=src;
    await img.decode();
    return img;
  }
  async function prepare() {
    const id = ++ticket, small = phone.matches;
    art = null;
    stage.replaceChildren();
    sync();
    if (reduced.matches) return;
    const kind = small?'mobile':'pc';
    try {
      // Let <picture> select and display its source before decoding the plates.
      await new Promise(requestAnimationFrame);
      if (id!==ticket) return;
      const src = 'winter-'+kind+'.avif';
      const source = poster.currentSrc.endsWith('/'+src) ? poster : new Image();
      if (source!==poster) source.src=src;
      await source.decode();
      if (id!==ticket) return;
      const assets = await Promise.all([load('ink-'+kind+'.webp'),load('bough-'+kind+'.avif'),load('depth-'+kind+'.webp')]);
      if (id!==ticket) return;
      const next = compose(small?mobile:pc,source,...assets);
      next.draw(t);
      stage.replaceChildren(...next.layers);
      art=next;
      sync();
    } catch {
      // The responsive poster stays mounted even if a plate fails to decode.
      if (id===ticket) { stage.replaceChildren(); art=null; sync(); }
    }
  }
  control.addEventListener('click',()=>{ paused=!paused; sync(); });
  branch.addEventListener('click',e=>{
    if (!art || paused) return;
    const b=hero.getBoundingClientRect();
    const x=e.detail?(e.clientX-b.left)*art.w/b.width:NaN;
    const y=e.detail?(e.clientY-b.top)*art.h/b.height:NaN;
    art.air.tap(t,x,y);
  });
  window.__layers = {
    seek(seconds) {
      if (!Number.isFinite(seconds) || seconds<0) throw RangeError('Invalid time');
      t=seconds;
      paused=true;
      sync();
      if (art) { art.air.clear(); art.draw(t); }
    }
  };
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    sync();
  }).observe(hero);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',prepare);
  phone.addEventListener('change',prepare);
  prepare();
})();
