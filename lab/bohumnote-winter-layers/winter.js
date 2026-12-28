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
    w:2172, h:724, tree:[1152,320], root:2108,
    foil:[[1458,264,226,108],[1724,448,306,220]],
    pen:[1731,661,2007,467],
    outline:[1259,593,1408,156,1458,115,1784,132,1824,152,1835,237,1713,640,1661,671,1287,637],
    bankLine:[0,694,278,660,465,661,578,618,682,646,913,569,1068,582,1204,508,1450,580,1714,647,1900,568,2070,519,2172,559],
    light:[[386,590,0,840,396],[489,1820,220,320,240]],
    book:[0,1248,96,800,592], bank:[300,0,560,2172,164],
    tips:[[1208,139],[1262,122],[1352,127],[1426,84],[1489,90],[1649,62],
          [1744,94],[1886,192],[1927,268],[1984,127],[2019,267],
          [1539,53],[1800,77],[1904,45],[1321,71],[1861,139],
          [1405,39],[1577,27],[1698,32],[1815,24],[1981,85],[2048,202]]
  };
  const mobile = {
    w:1122, h:1402, tree:[402,384], root:1100,
    foil:[[420,812,280,132],[719,1037,336,269]],
    pen:[728,1296,1027,1064],
    outline:[174,1213,365,697,443,632,837,656,890,704,881,778,741,1259,666,1301,200,1255],
    bankLine:[0,1040,92,996,227,941,462,1020,735,954,886,821,999,774,1122,836],
    light:[[401,96,0,1008,672]], book:[0,0,608,1122,794],
    tips:[[453,153],[501,134],[556,146],[629,104],[675,81],[729,165],
          [806,152],[865,215],[931,220],[904,342],[1000,335],[993,153],
          [753,62],[880,80],[968,275],[1043,238],[820,26],[641,41],[981,131],[920,121]]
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
  // the old paper colour once, before flexing. No pixel readback is needed.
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

    // Smooth only the empty paper revealed behind the outer twigs. Repeated
    // half-resolution passes bridge the residual narrow fringe in the matte.
    const small=x===mobile.tree[0], cw=small?448:244, ch=small?190:184;
    const patch=surface(cw,ch);
    patch.drawImage(base.canvas,x,0,cw,ch,0,0,cw,ch);
    let paperPatch=patch;
    for(let n=2;n<=8;n*=2) {
      const down=surface(Math.ceil(cw/n),Math.ceil(ch/n));
      down.drawImage(paperPatch.canvas,0,0,down.canvas.width,down.canvas.height);
      paperPatch=down;
    }
    patch.drawImage(paperPatch.canvas,0,0,cw,ch);
    for(const [u,v] of [[cw,0],[0,ch]]) {
      const feather=patch.createLinearGradient(0,0,u,v);
      feather.addColorStop(0,'#ffffff00');
      feather.addColorStop(.12,'#fff');
      feather.addColorStop(.83,'#fff');
      feather.addColorStop(1,'#ffffff00');
      patch.globalCompositeOperation='destination-in';
      patch.fillStyle=feather;
      patch.fillRect(0,0,cw,ch);
    }
    base.drawImage(patch.canvas,x,0);

    // Extend only the actual cut stems, with a rounded crest above the
    // cropped snow. Reflecting the whole top row would duplicate fine tips.
    const padded=surface(w,h+24);
    padded.drawImage(twig.canvas,0,24);
    const l=(small?786:1393)-x, width=small?63:78, rise=small?16:11;
    for(let i=0;i<rise;i++) {
      const f=(i+.5)/rise, span=width*Math.sqrt(1-f*f);
      padded.globalAlpha=ease((1-f)*5);
      padded.drawImage(twig.canvas,l,Math.min(4,Math.floor(i*.45)),width,1,l+(width-span)/2,23-i,span,1);
    }
    if(!small) {
      padded.globalAlpha=1;
      padded.setTransform(1,0,-1.98,-1,0,24);
      padded.drawImage(twig.canvas,1472-x,0,192,5,1472-x,0,192,24);
      padded.setTransform(1,0,-.84,-1,0,24);
      padded.drawImage(twig.canvas,1664-x,0,270,4,1664-x,0,270,24);
    }
    return padded.canvas;
  }

  function lightPlate(base, depth, cfg) {
    const shade = surface(cfg.w,cfg.light.at(-1)[2]+cfg.light.at(-1)[4]+26);
    for (const [v,x,y,w,h] of cfg.light) {
      // Extend within a cropped matte before interpolation. Otherwise the
      // transparent gutter of the depth atlas leaves a hairline in the light.
      const extra=y?0:7, tile=surface(w/4,h/4+extra);
      tile.drawImage(depth,0,v,w/4,h/4,0,extra,w/4,h/4);
      for(let j=0;j<extra;j++) tile.drawImage(depth,0,v,w/4,1,0,j,w/4,1);
      shade.drawImage(tile.canvas,x,y+26-extra*4,w,h+extra*4);
    }
    function tint(color) {
      shade.globalCompositeOperation='source-in';
      shade.fillStyle=color;
      shade.fillRect(0,0,shade.canvas.width,shade.canvas.height);
    }
    tint('#f5eedb');
    paint(base,shade.canvas,'lighter',0,-26);
    tint('#03020c');
    // Twice the density at half opacity leaves room to deepen a passing shadow.
    paint(shade,shade.canvas,'lighter',0,0);
    return shade;
  }

  function random(seed) {
    return () => {
      seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  // Prepaint different clusters of ice. The blue penumbra is below the
  // highlight, never a dark ring. Near flakes are out of the focal plane.
  function snowflake(index) {
    const g=surface(72,72), r=random(119+index*97);
    const soft=index===3, mist=index===4;
    function wash(x,y,radius,...stops) {
      const p=g.createRadialGradient(x,y,0,x,y,radius);
      for (let i=0;i<stops.length;i+=2) p.addColorStop(stops[i],stops[i+1]);
      g.fillStyle=p;
      g.fillRect(0,0,72,72);
    }
    if (mist) {
      wash(36,36,36,0,'#fffefeec',.45,'#fbfbff89',1,'#e7f2ff00');
    } else if (soft) {
      wash(38,40,32,0,'#7688adab',.52,'#8c9cbd60',1,'#afc1da00');
      wash(32,29,30,0,'#ffffff',.37,'#ffffffed',.62,'#fffffca1',1,'#ffffff00');
    } else {
      wash(39,43,29,0,'#647ba3c2',.37,'#7386aaa1',.69,'#8597ba4a',1,'#91aed400');
      wash(34,36,23,0,'#fff',.44,'#edf6ff',.72,'#d4dfefa9',1,'#ebf5ff00');
      wash(31,30,22,0,'#fff',.5,'#fffffffc',.76,'#ffffffb9',1,'#ffffff00');
      const arms=5+index%3;
      for (let i=0;i<arms;i++) {
        const a=2*PI*(i+.44*r())/arms, u=16+r()*8;
        for(let j=0;j<8;j++) {
          const m=6+r()*u, radius=2+5.8*r()*(1-m/35);
          wash(33+m*cos(a)+r()*5-2,31+m*sin(a)+r()*6-3,radius,
               0,'#fff',.42,'#ffffffdf',1,'#ffffff00');
        }
      }
    }
    return g.canvas;
  }

  // Each roof follows a horizontal stroke or the crest of the original snow.
  // Positions are in poster pixels. A syllable can carry two separate ridges.
  function lettering(small) {
    const rng=random(914), letters=[];
    function bead(core,edge) {
      const g=surface(24,24), p=g.createRadialGradient(12,12,0,12,12,12);
      p.addColorStop(0,core);
      p.addColorStop(.61,core);
      p.addColorStop(.81,edge);
      p.addColorStop(1,'#e6efff00');
      g.fillStyle=p;
      g.fillRect(0,0,24,24);
      return g.canvas;
    }
    const base=bead('#a8acbc','#b4b8ca75'), ice=bead('#e4e5ed','#e8eef7ab');
    const sun=bead('#fffefd','#ffffffca');
    function ridge(x,y,width,old) {
      const w=width+8, h=24, g=surface(w,h);
      const height=(5.6+min(5,width*.12)+rng()*5)*(small?1.2:1)*(old ? .84:1);
      const drift=rng()*2-1;
      function pile(sprite,u,v,a,b,opacity) {
        g.globalAlpha=opacity;
        g.drawImage(sprite,u-a/2,h-v-b/2,a,b);
      }
      // Overlapping soft clumps share a cool underside and catch light from the left.
      if (!old) pile(base,w/2,.7,width*1.04,height*.7,.83);
      const n=Math.ceil(width/5), lobes=[];
      for (let i=0;i<n;i++) {
        const f=(i+.5)/n, u=4+f*width;
        const r=height*(.44+.49*sin(f*PI)+drift*(f-.5)*.5)*(.76+.35*rng());
        lobes.push([u,r]);
        pile(base,u,r*(.29+rng()*.27),10+rng()*4,r,old ? .12:.52);
      }
      for (const [u,r] of lobes) pile(ice,u,r*.61,13,r*(old?1.32:1.15),old ? .37:.91);
      for (const [u,r] of lobes) {
        pile(sun,u-1,r*.82,10+rng()*4,r*.86,.81);
        for (let j=0;j<6;j++) {
          const size=1.8+3*rng();
          pile(sun,u+8*rng()-4,r*(.09+1.1*rng()),size,size,.43+rng()*.55);
        }
      }
      return {x,y,w,h,image:g.canvas};
    }
    function row(text,top,bottom,entries) {
      entries.forEach(([left,right,x,y,width,...second],i)=>{
        const old=top<200 && (i<3 || i===5 || i===6);
        const caps=[ridge(x,y,width,old)];
        if (second.length) caps.push(ridge(...second,false));
        letters.push({char:text[i],left,right,x,y:y-4,top:width<20?y-15:max(top,y-22),bottom,caps,
          hit:-Infinity,brush:-Infinity,delay:rng()*.46,fill:8+rng()*7});
      });
    }
    if (small) {
      row('보험을기록하고,',171,323,[
        [112,211,183,204,35],[216,306,248,191,43],[314,409,357,209,39],
        [434,520,462,226,47,511,217,20],[529,623,583,219,54],
        [627,724,656,218,21],[725,816,777,209,38],[822,846,834,285,17]]);
      row('당신의미래를',337,452,[
        [116,212,142,356,47],[213,303,245,355,24,292,350,21],
        [311,398,344,357,36],[433,517,455,358,41],
        [529,617,550,358,39,608,350,19],[624,718,676,352,56]]);
      row('설계합니다.',470,589,[
        [111,209,147,487,26,197,483,20],[214,312,242,495,38],
        [319,420,352,482,26],[426,512,503,484,23,435,493,21],
        [526,622,553,494,46],[623,645,634,562,17]]);
    } else {
      row('보험을기록하고,',166,320,[
        [119,222,194,201,37],[226,321,263,190,45],[333,435,380,205,38],
        [465,558,495,217,45,549,208,21],[568,671,613,209,58],
        [675,781,708,208,21],[782,881,836,200,36],[888,913,901,280,17]]);
      row('당신의미래를설계합니다.',341,465,[
        [122,221,147,362,42],[222,316,255,361,24,304,357,20],
        [324,415,357,363,36],[451,538,480,364,42],
        [550,642,572,365,39,610,358,21],[648,743,689,358,54],
        [768,860,800,360,26,849,357,21],[866,958,892,368,40],
        [964,1061,995,357,25],[1068,1150,1141,359,21,1077,367,20],
        [1162,1255,1184,367,45],[1255,1274,1263,437,17]]);
    }
    function find(x,y) {
      let best,dist=Infinity;
      for (const c of letters) {
        const dx=max(0,c.left-x,x-c.right), dy=max(0,c.top-y,y-c.bottom);
        if (dx>17 || dy>14) continue;
        const d=dx*dx+dy*dy;
        if (d<dist) {best=c;dist=d;}
      }
      return best || null;
    }
    function draw(g,t) {
      const alpha=g.globalAlpha;
      for (const c of letters) {
        const growth=c.hit===-Infinity ? (t-c.delay)/(c.fill*.36) : (t-c.hit-.27)/c.fill;
        const amount=ease(growth)*(1-.16*ease(1-(t-c.brush)/2.1));
        if (amount<.002) continue;
        g.globalAlpha=alpha*ease(amount*3.4);
        for (const p of c.caps) {
          const w=p.w*(.54+.46*amount), h=p.h*(.2+.8*amount);
          g.drawImage(p.image,p.x-w/2,p.y-h,w,h);
        }
      }
      g.globalAlpha=alpha;
    }
    return {letters,find,draw};
  }

  // Smooth gusts of unequal duration. Their integrated travel carries the
  // snow, their velocity flexes the bough and sweeps the shadow across the wall.
  const onset = n => n*5.13 + .83*sin(2.31*n) + .42*sin(.79*n);
  function wind(t) {
    let gust=0, push=0, fall=0;
    const cycle=Math.floor(t/5.13);
    for(let n=cycle-1;n<=cycle+1;n++) {
      const age=t-onset(n);
      if (age<0 || age>4.7) continue;
      const width=1.29+.29*sin(3.62*n+.12);
      const strength=.82+.2*cos(1.73*n);
      const dir=sin(2.16*n-.35)>0 ? 1 : -1;
      const q=clamp(age/width);
      const u=clamp((age-width)/2.97);
      const impulse=strength*(ease(q)-ease(u));
      gust+=dir*strength*(4*q*(1-q)-1.2*u*(1-u));
      push+=dir*impulse;
      fall+=impulse;
    }
    return {gust,push,fall};
  }

  // Independent, phase-delayed springs along the stem. The tuft resting on
  // the PC book has almost no travel, so the book keeps its original contour.
  function branchMotion(cfg) {
    const small=cfg===mobile, left=cfg.tree[0], span=cfg.root-left-34;
    let kicks=[];
    function bend(x,t) {
      const u=clamp((cfg.root-x)/span);
      const free=small ? u*(.58+.42*u) :
        .073*u+1.01*ease((u-.49)/.62)+.145*sin(PI*clamp(u/.315));
      const s=t-.285*u, breeze=wind(s).gust;
      let wave=9.6*sin(2.21*s)+6.6*sin(3.82*s)+4.7*sin(.94*s);
      wave=(wave+62*breeze-3.1)*ease(t/.36);
      let kick=0;
      for (const hit of kicks) {
        const age=t-hit.t-.16*Math.abs(x-hit.x)/span;
        if (age>0 && age<2.2) kick+=-42*sin(10.6*age)*exp(-2.12*age);
      }
      const range=wave+kick<0?61:small?20:32;
      const dy=free*range*Math.tanh((wave+kick)/range);
      const dx=free*(8*breeze+3.5*sin(s*2.11)*ease(t/.4)+.16*max(-33,min(30,kick)));
      return {dx,dy};
    }
    // Every slice meets its neighbour exactly at a whole output column.
    // Interpolating both ends avoids stair stepping even at the finest tips.
    function draw(g,texture,t) {
      kicks=kicks.filter(k=>t-k.t<2.5);
      const width=texture.width, h=texture.height;
      g.resetTransform();
      g.clearRect(0,0,width,g.canvas.height);
      let a=bend(left,t);
      for (let i=0;i<width;) {
        const j=min(width,i+(small?24:30)), b=bend(left+j,t);
        const slope=(b.dy-a.dy)/(j-i);
        g.setTransform(1,slope,0,1,0,a.dy-slope*i-24);
        g.drawImage(texture,i-a.dx,0,j-i+a.dx-b.dx,h,i,0,j-i,h);
        i=j;
        a=b;
      }
      g.resetTransform();
    }
    function kick(t,x) {
      if (kicks.length>=4) kicks.shift();
      kicks.push({t,x});
    }
    return {bend,draw,kick,clear(){kicks=[];}};
  }

  // The light band moves only over the gold pixels of the original still.
  function gilding(cfg,mask,ink) {
    const last=[-Infinity,-Infinity,-Infinity];
    const words=cfg===mobile?[104,472,553,150]:[760,350,520,149];
    const zones=[...cfg.foil,words];
    const surfaces=zones.map(([, ,w,h])=>surface(w,h));
    function sweep(g,k,t) {
      const start=[3.8,1.1,6.03][k], period=[11.4,8.7,13.7][k];
      const elapsed=t-last[k], touch=elapsed<1.5;
      const age=touch?elapsed:(t-start)%period;
      const q=age/(touch ? 1.1:k===2?1.76:1.35);
      if(q<=0 || q>=1) return;
      const [x,y,w,h]=zones[k], s=surfaces[k];
      const mid=(-.16+1.32*q)*w, width=w*(k ? .215:.265);
      const p=s.createLinearGradient(mid-width,h*.5-width*.27,mid+width,h*.5+width*.27);
      for (const [point,alpha] of [[0,0],[.22,.11],[.43,.68],[.5,1],[.57,.68],[.79,.11],[1,0]])
        p.addColorStop(point,'rgba(255,253,226,'+alpha+')');
      s.clearRect(0,0,w,h);
      s.fillStyle=p;
      s.fillRect(0,0,w,h);
      if (k===2) paint(s,ink,'destination-in',x-96,y-176,w,h,0,0,w,h);
      else paint(s,mask,'destination-in',0,k?cfg.foil[0][3]+4:0,w,h,0,0,w,h);
      g.globalAlpha=(touch ? .89:k===2 ? .32:.66)*ease(min(q,1-q)*5);
      g.drawImage(s.canvas,x,y);
      g.globalAlpha=1;
    }
    return {last,draw(g,t){sweep(g,0,t);sweep(g,1,t);sweep(g,2,t);}};
  }

  // Silhouettes for hit testing and snow contact, in the same coordinates
  // as the texture plates. The bank behind the book and the foreground crest
  // have different heights.
  function terrain(cfg) {
    const {pen:[ax,ay,bx,by],outline,bankLine}=cfg, small=cfg===mobile;
    function bank(x) {
      for(let i=2;i<bankLine.length;i+=2) {
        if(x<=bankLine[i]) {
          const u=clamp((x-bankLine[i-2])/(bankLine[i]-bankLine[i-2]));
          return bankLine[i-1]+u*(bankLine[i+1]-bankLine[i-1]);
        }
      }
      return bankLine.at(-1);
    }
    function pen(x,y) {
      const dx=bx-ax,dy=by-ay;
      const p=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy));
      return (x-ax-p*dx)**2+(y-ay-p*dy)**2 < (small?50:36)**2;
    }
    function book(x,y) {
      let yes=false;
      for(let i=0,j=outline.length-2;i<outline.length;j=i,i+=2) {
        const v=outline[i+1],u=outline[j+1];
        if ((v>y)!==(u>y) && x<outline[i]+(y-v)*(outline[j]-outline[i])/(u-v)) yes=!yes;
      }
      return yes;
    }
    function landing(x,y) {
      return book(x,y) || y>=bank(x) || pen(x,y);
    }
    return {book,pen,bank,landing};
  }

  function snowfall(cfg,tree,type,foil,emit) {
    const {w,h,tips}=cfg, small=cfg===mobile, ground=terrain(cfg);
    const scale=small?1.24:1, r=random(351);
    const count=small?287:468, limit=small?330:500;
    const field=Array.from({length:count},(_,i)=>{
      const z=i%19===0?2:i%3===0?1:0;
      const size=r(), a=.67+.33*r();
      return {x:r()*(w+180),y:r()*(h+160),p:2*PI*r(),z,
        d:scale*(z===2?34+40*size:z?16+20*size:7.8+11*size),
        speed:scale*(z===2?161+99*r():z?84+47*r()+30*size:43+47*r()+13*size),
        amp:13+24*r(), rate:.72+.74*r(), weight:.75+.48*r(),
        alpha:a*(z===2 ? .6:z ? .99:.88), sprite:z===2 || i%5===1?3:[0,1,2,5,6,7,8][i%7],
        aspect:.85+.23*sin(i*8.67)};
    });
    const scud=Array.from({length:small?44:71},()=>({
      x:r()*w, y:r(), p:2*PI*r(), v:75+95*r(), size:5+12*r(), haze:r()<.24
    }));
    // Keep a moving field in front of the book, with much softer foreground
    // opacity over the words. Far flakes are physically behind the ink layer.
    function legibility(x,y) {
      const edge=small?
        min(max(94-x,x-846,171-y,y-322),max(94-x,x-723,335-y,y-454),max(94-x,x-651,471-y,y-619)):
        min(max(103-x,x-919,161-y,y-319),max(103-x,x-1278,341-y,y-498));
      return .24+.76*ease(edge/54);
    }
    let hand=null, puffs=[], bits=[], auto=[], current=-1, serial=0;
    let hovered=null, brushed=-Infinity;
    const wrap=(x,w)=>x-w*Math.floor(x/w);

    function sky(t,breeze,budget) {
      const {push,fall,gust}=breeze;
      const fade=ease(t/.43), drift=push*154-13*t+27*sin(.88*t);
      const n=Math.ceil(count*budget);
      const [fx,fy,fw,fh]=cfg.foil[0];
      if (hand && t-hand.last>1.1) hand=null;
      const reach=small?185:149;
      const force=hand?ease((t-hand.start)/.14)*ease(1-(t-hand.last)/1.05):0;
      puffs=puffs.filter(p=>t-p.t<1.24);
      for(let i=0;i<n;i++) {
        const f=field[i], {z,d,p}=f;
        const weight=f.weight*(z===2?1.3:z?1:.59);
        let x=wrap(f.x+f.amp*sin(f.rate*t+p)+weight*drift+13*sin(p+t*2.1),w+180)-90;
        let y=wrap(f.y+(t+.37*fall)*f.speed+8*sin(f.rate*t+p*2.5),h+160)-80;
        if (force) {
          const dx=x-hand.x,dy=y-hand.y;
          const u=force*clamp(1-(dx*dx+dy*dy)/(reach*reach))**2;
          x+=u*(1.03*dx+hand.vx);
          y+=u*(1.03*dy+hand.vy);
        }
        for (let j=0;j<puffs.length;j++) {
          const b=puffs[j], age=t-b.t, dx=x-b.x,dy=y-b.y;
          const u=clamp(1-(dx*dx+dy*dy)/115000)*ease(age/.32)*ease((1.24-age)/.94);
          x+=u*(dx-.48*dy);
          y+=u*(.33*dx+dy-46);
        }
        if (x < -d || x>w+d || y< -d || y>h+d) continue;
        const front=z===2 || (z===1 && i%2===0);
        const alpha=fade*f.alpha*(.88+.12*sin(1.65*t+p))*(front?legibility(x,y):1);
        // Soften out-of-focus flakes as they cross the stamped title.
        const a=front?alpha*(.49+.51*ease(max(fx-x,x-fx-fw,fy-y,y-fy-fh)/68)):alpha;
        emit(front,f.sprite,x,y,d,a,f.aspect+.09*sin(2.35*t+p));
      }

      // Powder blows just over the ridges, dissolving before each return.
      for(let i=0;i<scud.length*budget;i++) {
        const s=scud[i], f=wrap(t*.67+s.y,1);
        const x=wrap(s.x-s.v*t+288*push,w+140)-70;
        const y=h-(small?88:51)+(small?39:19)*cos(.016*x)-34*s.y-
          (21+47*Math.abs(gust))*sin(f*PI)+8*sin(t*5.7+s.p);
        const a=fade*(.38+.67*Math.abs(gust))*sin(f*PI);
        emit(true,s.haze?4:1,x,y,scale*s.size*(s.haze?6:1.19),a*(s.haze ? .68:1),s.haze ? .33:.79);
      }
    }

    // A ballistic release, followed by a short lateral spray at contact.
    // Locate the impact once at emission, so seeking does not require a replay.
    function discharge(kind,t,x,y,seed,n,letter=null) {
      const rng=random(seed), cloud=[];
      const bank=kind==='bank', wall=kind==='wall', brush=kind==='brush';
      const branch=kind==='branch', drop=branch || kind==='letter';
      const windSpeed=wind(t).gust*126-16;
      for(let i=0;i<n;i++) {
        const bold=kind==='letter'||kind==='pen'||wall;
        const vapor=i%6===1, clump=i%(bold?3:9)===0;
        const cap=letter?.caps[i%letter.caps.length];
        const ox=cap?cap.x+(rng()-.5)*cap.w:x+(rng()-.5)*(brush?22:branch?80:bank?103:55);
        const oy=cap?cap.y-8+(rng()-.5)*11:y+(rng()-.5)*(brush?8:21);
        const rad=rng()*2*PI, force=(.32+.68*rng())*scale;
        const vx=windSpeed*(drop ? .83:.3)+(wall?sin(rad)*376*force:
          (rng()-.5)*(bank?417:branch?211:brush?115:kind==='letter'?300:430)*scale);
        const vy=wall?cos(rad)*315*force-72:branch?(-32+rng()*155)*scale:drop?(53-137*rng())*scale:
          -(bank?385:brush?80:264)*force;
        const gravity=wall?220:brush?320:(vapor?404:765)*scale;
        const d=scale*(vapor?32+50*rng():clump?(bold?15+15*rng():14+11*rng()):5.5+12*rng()**2);
        const p={t:t+(brush ? .09:branch ? .3:.16)*rng()**2,ox,oy,vx,vy,gravity,d,
          sprite:vapor?4:i%3,life:(brush ? .57:wall ? .84:drop?1.88:bank ? .92:.68)+.32*rng(),
          rank:(i*37%101)/101,bold,vapor,land:Infinity};
        if (drop && !vapor) {
          // Test a curved trajectory, including the sloping left of the cover.
          let time=max(.06,-vy/gravity);
          for(;time<=p.life;time+=.085) {
            const px=ox+vx*(1-exp(-1.35*time))/1.35;
            const py=oy+time*(vy+gravity*.5*time);
            if (!ground.landing(px,py)) continue;
            let lo=max(0,time-.085),hi=time;
            for(let step=0;step<5;step++) {
              const u=(lo+hi)/2;
              if(ground.landing(ox+vx*(1-exp(-1.35*u))/1.35,oy+u*(vy+gravity*.5*u))) hi=u;
              else lo=u;
            }
            p.land=hi;
            p.lx=ox+vx*(1-exp(-1.35*hi))/1.35;
            p.ly=oy+hi*(vy+gravity*.5*hi);
            p.bounce=62+64*rng();
            break;
          }
        }
        cloud.push(p);
      }
      return cloud;
    }

    // Two falls per weather cycle. The first tends to coincide with the flex;
    // a looser tuft often tumbles off a different limb on the rebound.
    function automatic(t) {
      const n=Math.floor(t/5.13);
      if(n===current) return;
      current=n;
      auto=[];
      for(let j=max(0,n-1);j<=n+1;j++) {
        for(let k=0;k<2;k++) {
          const time=onset(j)+(k?2.84+.42*sin(j*1.58):.48+.13*sin(j*1.21));
          const start=k ? (small?1:2) : (small?9:8);
          const index=(j*7+start)%tips.length;
          const [x,y]=tips[index], pos=tree.bend(x,time);
          auto.push({time,cloud:null,x:x+pos.dx,y:y+pos.dy,seed:j*2843+k*251+47});
        }
      }
    }

    function scatter(t,cloud,budget) {
      // Thin every burst independently, so the newest tap is always visible.
      for (let i=0;i<cloud.length;i++) {
        const p=cloud[i], age=t-p.t;
        if (p.rank>=budget) continue;
        if(age<=0 || age>p.life+.37) continue;
        const a=age-p.land;
        if (a>=0) {
          if (a>.36) continue;
          const alpha=.88*ease(1-a/.36), x=p.lx,y=p.ly-p.bounce*a+376*a*a;
          emit(true,0,x+a*p.bounce,y,p.d*.68,alpha);
          emit(true,1,x-a*112,y+12*a,p.d*.51,alpha*.91);
          if(i%4===0) emit(true,4,x,y,28+97*a,.49*alpha,.53);
          continue;
        }
        if (age>=p.life) continue;
        const x=p.ox+p.vx*(1-exp(-1.35*age))/1.35;
        const y=p.oy+age*(p.vy+.5*p.gravity*age);
        const life=p.vapor?min(.71,p.life):p.life;
        const alpha=ease(age/.055)*ease((life-age)/(life*.54))*(p.vapor ? .32:1);
        const d=p.d*(p.vapor?1+.92*age:1-.19*age);
        emit(true,p.sprite,x,y,d,alpha*(p.bold?.86:.51+.49*legibility(x,y)));
      }
    }

    function target(x,y,t) {
      const letter=type.find(x,y);
      if (letter && (!small || y>193 || x<411)) return letter;
      if (ground.pen(x,y)) return 'pen';
      if (ground.book(x,y)) return 'book';
      if (y>=ground.bank(x)-7) return 'bank';
      if (x>cfg.tree[0] && y<cfg.tree[1]) {
        const {dx,dy}=tree.bend(x,t);
        for(const [u,v] of tips) {
          if(((x-u-dx)/76)**2+((y-v-dy+14)/63)**2<1) return 'branch';
        }
        if(x>cfg.root-74 && y>cfg.tree[1]*.4) return 'branch';
      }
      return letter || 'wall';
    }
    function burst(kind,t,x,y,n,letter) {
      const cloud=discharge(kind,t,x,y,++serial*9951,n,letter);
      bits.push(...cloud);
      if(bits.length>limit) bits.splice(0,bits.length-limit);
    }
    function tap(t,x,y,force) {
      const item=force||target(x,y,t);
      if(typeof item==='object') {
        item.hit=t;
        burst('letter',t,x,y,small?84:118,item);
        for(const near of type.letters) {
          const gap=Math.hypot(near.caps[0].x-item.caps[0].x,near.caps[0].y-item.caps[0].y);
          if(near!==item && gap<(small?150:165)) {
            near.brush=t+.09;
            burst('letter',t+.09,x,y,small?16:24,near);
          }
        }
        return 'letter';
      }
      if(item==='branch') tree.kick(t,x);
      if(item==='book'||item==='pen') foil.last[item==='book'?0:1]=t;
      if(item==='wall') {
        if (puffs.length===3) puffs.shift();
        puffs.push({x,y,t});
      }
      const n={wall:84,bank:88,book:60,pen:84,branch:112}[item];
      burst(item,t,x,y,Math.round(n*(small ? .82:1)));
      return item;
    }
    function brush(t,x,y,touch) {
      const prev=hand && t-hand.last<.28?hand:null;
      const shove=v=>max(-78,min(78,v*1.7));
      hand={x,y,start:prev?prev.start:t,last:t,
        vx:prev ? prev.vx*.57+shove(x-prev.x) : 0,
        vy:prev ? prev.vy*.57+shove(y-prev.y) : 0};
      if(touch) return;
      const item=target(x,y,t);
      if((item==='branch'||typeof item==='object') &&
          t-brushed>(item===hovered ? .32:.085)) {
        if (item!=='branch') item.brush=t;
        burst('brush',t,x,y,12,item==='branch'?null:item);
        brushed=t;
      }
      hovered=item;
    }
    function frame(t,budget) {
      const flow=wind(t);
      sky(t,flow,budget);
      automatic(t);
      for (const event of auto) {
        if (t<event.time || t-event.time>3) continue;
        if (!event.cloud) event.cloud=discharge('branch',event.time,event.x,event.y,event.seed,small?57:77);
        scatter(t,event.cloud,budget);
      }
      if(bits.length) {
        bits=bits.filter(p=>t-p.t<min(p.life,p.land)+.37);
        scatter(t,bits,budget);
      }
      return flow;
    }
    function clear() {
      for(const c of type.letters) c.hit=c.brush=-Infinity;
      foil.last.fill(-Infinity);
      tree.clear();
      hand=hovered=null;
      current=-1;
      brushed=-Infinity;
      serial=bits.length=puffs.length=0;
    }
    return {frame,tap,brush,clear,inkGuard:()=>.43+.29*ease((bits.length-105)/116)};
  }

  function compose(cfg,image,ink,atlas,depth,mask) {
    const {w,h,tree:[x,th]}=cfg, small=cfg===mobile, layers=[];
    function add(g,left=0,top=0,width=g.canvas.width,height=g.canvas.height) {
      const c=g.canvas;
      Object.assign(c.style,{left:pct(left/w),top:pct(top/h),width:pct(width/w),height:pct(height/h)});
      layers.push(c);
      return g;
    }
    // Only the moving snow planes use smaller buffers. Lettering, the book
    // and all fine needles stay at the full resolution of the source.
    function field() {
      const width=small?756:1810, height=Math.round(width*h/w);
      const g=add(surface(width,height),0,0,w,h);
      g.scale(width/w,height/h);
      return g;
    }
    const base=add(surface(w,h));
    base.drawImage(image,0,0);
    const texture=split(base,atlas,x,w-x,th);
    const light=add(lightPlate(base,depth,cfg),0,-26).canvas;
    const far=field();
    const twig=add(surface(w-x,th+30),x);
    function cutout([v,x,y,cw,ch]) {
      const obj=add(surface(cw,ch),x,y);
      obj.drawImage(depth,0,v,cw/2,ch/2,0,0,cw,ch);
      paint(obj,image,'source-in',x,y,cw,ch,0,0,cw,ch);
    }
    cutout(cfg.book);
    if(!small) cutout(cfg.bank);
    add(surface(ink.width,ink.height),96,176).drawImage(ink,0,0);
    const near=field();
    const sprites=[0,1,2,3,4,5,6,7,8].map(snowflake);
    const tree=branchMotion(cfg), type=lettering(small), foil=gilding(cfg,mask,ink);
    function emit(front,index,x,y,d,alpha,ratio=1) {
      if(alpha<.007 || y>h+d || x>w+d || x< -d || y< -d) return;
      const g=front?near:far;
      g.globalAlpha=min(alpha,1);
      g.drawImage(sprites[index],x-d*.5,y-d*ratio*.5,d,d*ratio);
    }
    const air=snowfall(cfg,tree,type,foil,emit);
    function draw(t,budget=1) {
      far.clearRect(0,0,w+1,h+1);
      near.clearRect(0,0,w+1,h+1);
      tree.draw(twig,texture,t);
      near.globalAlpha=1;
      type.draw(near,t);
      foil.draw(near,t);
      const flow=air.frame(t,budget);
      // Limit cumulative opacity on the ink, including rapid repeated taps.
      near.globalAlpha=air.inkGuard();
      paint(near,ink,'destination-out',96,176);
      const dx=32*sin(t*.81)+12*sin(t*1.91)+flow.gust*56;
      const dy=8*sin(t*1.23)-13*flow.gust;
      light.style.transform='translate('+pct(dx/w)+','+pct(dy/light.height)+')';
      light.style.opacity=String(.5+.148*sin(1.69*t)-.186*flow.gust+.046*sin(3.08*t));
    }
    return {draw,layers,air,w,h};
  }

  let art, ticket=0, t=0, paused=false, visible=false, raf=0, last;
  let budget=1, targetBudget=1, elapsed=0, sampleCount=0, down=null;
  function animate(ms) {
    if (last===undefined || ms-last>=15) {
      if(last!==undefined) {
        const dt=min(80,ms-last);
        t+=dt/1000;
        elapsed+=dt;
        sampleCount++;
        // Measure sustained frame spacing, including actual compositing cost.
        if (elapsed>=940) {
          const fps=sampleCount*1000/elapsed;
          if(fps<39) targetBudget=max(.43,targetBudget-.18);
          if(fps>53) targetBudget=min(1,targetBudget+.045);
          elapsed=sampleCount=0;
        }
        budget+=max(-.008,min(.003,targetBudget-budget));
      }
      last=ms;
      art.draw(t,budget);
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
      elapsed=sampleCount=0;
      down=null;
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
    budget=targetBudget=1;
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
      const assets = await Promise.all([load('ink-'+kind+'.webp'),load('bough-'+kind+'.avif'),load('depth-'+kind+'.webp'),load('foil-'+kind+'.webp')]);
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

  function active(e) {
    return art && !paused && !reduced.matches && e.target!==control;
  }
  function point(e) {
    const b=hero.getBoundingClientRect();
    return [(e.clientX-b.left)*art.w/b.width,(e.clientY-b.top)*art.h/b.height];
  }
  // Keep native pan-y and pinch zoom. A swipe must never end in a tap.
  hero.addEventListener('pointerdown',e=>{
    down=null;
    if (!active(e) || !e.isPrimary || e.button!==0) return;
    down={id:e.pointerId,x:e.clientX,y:e.clientY};
  },{passive:true});
  hero.addEventListener('pointermove',e=>{
    if(!active(e) || !e.isPrimary) return;
    if(down && Math.hypot(e.clientX-down.x,e.clientY-down.y)>10) down=null;
    art.air.brush(t,...point(e),e.pointerType!=='mouse');
  },{passive:true});
  function cancel(){down=null;}
  hero.addEventListener('pointercancel',cancel);
  hero.addEventListener('pointerleave',cancel);
  hero.addEventListener('pointerup',e=>{
    if(active(e) && down && down.id===e.pointerId &&
        Math.hypot(e.clientX-down.x,e.clientY-down.y)<=10) art.air.tap(t,...point(e));
    cancel();
  },{passive:true});
  branch.addEventListener('click',e=>{
    if (active(e) && e.detail===0) {
      const [x,y]=phone.matches?mobile.tips[9]:pc.tips[8];
      art.air.tap(t,x,y,'branch');
    }
  });
  window.__layers = {
    seek(seconds) {
      if (!Number.isFinite(seconds) || seconds<0 || seconds>Number.MAX_SAFE_INTEGER) throw RangeError('Invalid time');
      t=seconds;
      paused=true;
      sync();
      if (art) {art.air.clear();art.draw(t);}
    },
    tap(x,y) {
      if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>1||y<0||y>1)
        throw RangeError('Expected fractions from 0 to 1');
      if(!art) return null;
      const item=art.air.tap(t,x*art.w,y*art.h);
      // While inspecting a held frame, show the burst without starting playback.
      if(paused) {t+=.28;art.draw(t);}
      return item;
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
