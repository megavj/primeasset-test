/* 보험노트 | 한지 사이로 떠오르는 첫해. No dependencies. */
(() => {
  'use strict';
  const section = document.querySelector('section.bfp-hero--image');
  if (!section || document.querySelector('#bhnw')) return;
  const base = new URL('.', document.currentScript.src);
  const hero = document.createElement('div');
  hero.id = 'bhnw';
  hero.innerHTML = '<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="소나무를 흔들어 솔잎과 금박 떨어뜨리기"></button>'+
    '<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
  section.appendChild(hero);
  const stage=hero.querySelector('.bhnw-stage'), control=hero.querySelector('.bhnw-control'), branch=hero.querySelector('.bhnw-branch');
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const {min,max,abs,sin,cos,exp,sqrt,PI,floor,hypot}=Math;
  const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x));
  const mod=(n,d)=>n-d*floor(n/d), pct=x=>100*x+'%';
  // Source pixels and packed mask windows [v, sw, sh, x, y, w, h].
  const pc={"w":2172,"h":724,"sun":[1297,199,101,64],"pine":[1430,-72,742,317],"letters":[[87,204,190,299],[194,201,290,310],[301,202,403,310],[434,202,526,310],[536,203,639,310],[643,202,750,310],[750,210,849,298],[856,274,881,314],[90,351,190,459],[189,351,284,457],[292,351,383,458],[419,351,506,459],[518,351,610,458],[616,352,712,458],[736,351,829,458],[834,351,926,458],[932,351,1030,457],[1036,353,1118,458],[1130,353,1224,458],[1221,431,1242,452]],"ink":[86,201,1243,488],"book":[1306,152,1882,682],"pen":[1781,448,2076,657],"stamp":[1498,263,1736,379],"masks":{"stamp":[0,238,116,1498,263,238,116],"pen":[122,295,209,1781,448,295,209],"type":[337,578,144,86,201,1157,287],"sky":[487,206,270,1194,32,206,270],"glow":[763,204,92,889,77,816,370],"shadow":[861,200,104,1372,0,800,416],"objects":[971,400,276,1296,146,800,552]},"spine":[1471,154,1859,171,1875,190,1881,240,1762,637,1735,665,1682,681,1327,635,1306,608,1312,576,1463,174],"tip":[1782,655,2057,465],"ridges":[[0,322,985,311,1112,300,1182,315,1236,316,1302,337,1432,364,1678,249,1966,199,2065,182,2172,187],[0,532,1072,496,1292,422,1408,372,1638,369,1807,345,1916,277,1975,253,2058,235,2172,256],[0,552,110,540,220,542,440,591,522,612,595,605,801,632,926,609,1060,602,1186,596,1337,505,1820,464,1930,413,2002,419,2172,407]],"edges":[[114,204],[236,201],[341,203],[508,202],[573,204],[715,202],[786,210],[872,275],[158,351],[264,351],[364,351],[488,351],[592,351],[678,352],[776,351],[909,352],[967,351],[1101,353],[1193,354],[1235,432]]};
  const mobile={"w":1122,"h":1402,"sun":[840,567,113,73],"pine":[445,-98,677,337],"letters":[[87,184,186,272],[191,179,282,282],[289,181,384,282],[409,181,496,283],[504,183,598,283],[602,181,700,283],[700,190,791,271],[797,249,821,288],[91,314,187,416],[186,314,278,415],[286,315,374,416],[408,315,492,416],[505,315,593,416],[599,316,693,415],[87,447,185,552],[189,448,287,553],[294,446,396,552],[401,448,487,553],[501,448,598,553],[598,526,621,549]],"ink":[85,179,822,581],"book":[135,691,837,1324],"pen":[715,1027,1042,1286],"stamp":[368,819,659,967],"masks":{"stamp":[0,291,148,368,819,291,148],"pen":[154,327,259,715,1027,327,259],"type":[419,368,201,85,179,737,402],"sky":[626,230,303,725,379,230,303],"glow":[935,204,92,432,445,816,370],"shadow":[1033,200,104,322,0,800,416],"objects":[1143,475,328,110,685,950,656]},"spine":[386,691,809,714,831,739,834,794,704,1265,653,1316,602,1324,156,1266,134,1239,142,1196,331,708],"tip":[716,1283,1024,1046],"ridges":[[0,712,132,712,267,677,360,703,476,716,607,661,654,664,713,646,814,683,910,623,1030,597,1122,559],[0,770,136,727,301,777,435,764,535,789,623,776,721,764,848,719,920,716,1017,665,1108,628,1122,629],[0,804,147,789,345,816,542,799,733,818,857,804,1000,768,1122,752]],"edges":[[114,184],[232,179],[328,181],[478,182],[538,184],[668,182],[733,190],[813,250],[157,315],[259,315],[356,315],[475,315],[576,315],[660,317],[164,447],[270,448],[331,447],[470,448],[566,448],[613,527]]};

  function surface(w,h) {
    const c=document.createElement('canvas');
    c.width=Math.ceil(w); c.height=Math.ceil(h);
    const g=c.getContext('2d');
    if (!g) throw Error('Canvas 2D unavailable');
    return g;
  }
  function rng(seed) {
    return ()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  }
  function ramp(p,stops) {
    for (const [at,color] of stops) p.addColorStop(at,color);
    return p;
  }
  function glow(stops,side=136) {
    const g=surface(side,side), r=side*.5;
    g.fillStyle=ramp(g.createRadialGradient(r,r,0,r,r,r),stops);
    g.fillRect(0,0,side,side);
    return g.canvas;
  }
  function spot(g,img,x,y,rx,ry,opacity) {
    if (opacity<=.001) return;
    g.globalAlpha=min(1,opacity);
    g.drawImage(img,x-rx,y-ry,rx*2,ry*2);
    g.globalAlpha=1;
  }
  function tint(g,color) {
    g.globalCompositeOperation='source-in';
    g.fillStyle=color;
    g.fillRect(0,0,g.canvas.width,g.canvas.height);
    g.globalCompositeOperation='source-over';
  }
  // Integrated drift and instantaneous wind come from the same smooth pulse.
  function wind(t) {
    let push=0, gust=0;
    const k=floor(t/5.7);
    for (let i=k-1;i<=k+1;i++) {
      const age=t-(5.7*i+.7*sin(i*4.6)+.37*sin(i*1.65));
      if (age<0||age>4.1) continue;
      const up=1.35+.31*sin(i*1.4), a=clamp(age/up), b=clamp((age-up)/2.44);
      const force=(i%3===1?1:-1)*(.86+.14*cos(i*1.8));
      push+=force*(ease(a)-ease(b));
      gust+=force*(4*a*(1-a)-1.75*b*(1-b));
    }
    return {push,gust};
  }
  function segment(x,y,x1,y1,x2,y2) {
    const u=x2-x1,v=y2-y1,l=clamp(((x-x1)*u+(y-y1)*v)/(u*u+v*v));
    return hypot(x-x1-l*u,y-y1-l*v);
  }
  function inside(x,y,polygon) {
    let yes=false;
    for (let i=0,j=polygon.length-2;i<polygon.length;j=i,i+=2) {
      const a=polygon[i],b=polygon[i+1],c=polygon[j],d=polygon[j+1];
      if ((b>y)!==(d>y) && x<(c-a)*(y-b)/(d-b)+a) yes=!yes;
    }
    return yes;
  }

  // Prelight thin, creased leaf at different incidence angles. A foil piece
  // turns edge-on between its shaded, amber and highly reflective faces.
  function leafAtlas() {
    const frames=[], rand=rng(210);
    const palette=[
      ['#714014','#b77a25','#fdd374','#8c4e09'],['#a5630c','#f0bc50','#fff2a5','#a5620b'],
      ['#bb750e','#ffe490','#fffde2','#d88e24'],['#de9a26','#fff3bd','#fffef3','#ffd96d']
    ];
    for (let i=0;i<48;i++) {
      const q=i%12, j=i>>2, f=surface(48,48), col=palette[i%4];
      f.translate(24,24);f.rotate(j*PI/12);
      const vertices=[[1,16],[4,11],[11,5],[8,0],[8,-5],[4,-16],[-3,-11],[-7,-12],[-10,-5],[-7,3],[-7,11]];
      f.beginPath();
      for(const [a,b] of vertices) f.lineTo(a+rand()*3-1.5,b+rand()*4-2);
      f.closePath();
      f.fillStyle=ramp(f.createLinearGradient(-10,-9,9,11),[[0,col[0]],[.31,col[1]],[.47,col[2]],[.53,col[1]],[.74,col[3]],[1,col[2]]]);
      f.fill();f.strokeStyle=col[0];f.lineWidth=1.8;f.stroke();
      f.clip();f.fillStyle=col[2];f.beginPath();f.moveTo(-7,9);f.lineTo(q-5,-9);f.lineTo(2,0);f.fill();
      frames.push(f.canvas);
    }
    return frames;
  }
  function compose(cfg,desk,pine,disk,silk,atlas) {
    const m=cfg===mobile, {w,h,letters,sun:[sx,sy,r,rise],pine:[px,py,pw,ph]}=cfg;
    const layers=[];
    function add(x=0,y=0,width=w,height=h,scale=1) {
      const g=surface(width*scale,height*scale), c=g.canvas;
      Object.assign(c.style,{left:pct(x/w),top:pct(y/h),width:pct(width/w),height:pct(height/h)});
      g.scale(c.width/width,c.height/height);
      layers.push(c);return g;
    }
    function mask(g,key,mode='destination-out',dx=0,dy=0) {
      const [v,a,b,x,y,c,d]=cfg.masks[key];
      // Apply the matte in device coordinates, independent of the local
      // plate origin. All masking passes use axis-aligned scales.
      const tr=g.getTransform();
      g.save();g.resetTransform();
      g.globalCompositeOperation=mode;
      g.drawImage(atlas,0,v,a,b,(x+dx)*tr.a+tr.e,(y+dy)*tr.d+tr.f,c*tr.a,d*tr.d);
      g.restore();
    }
    add().drawImage(desk,0,0);
    const diskPlane=add(sx-r-2,sy-r-rise-2,2*r+4,2*r+rise+4);
    const light=add(0,0,w,h,.275);
    const mistY=m?462:86;
    const sunMask=cfg.masks.sky;
    diskPlane.translate(-sunMask[3],-sunMask[4]);
    const halo=glow([[0,'#fffbdc'],[.23,'#fff2bcad'],[.63,'#ffdda83f'],[1,'#ffdf9d00']],238);
    const shine=glow([[0,'#fffef4'],[.095,'#fffddbfa'],[.35,'#ffeca193'],[1,'#ffd38800']]);
    const repel=glow([[0,'#fff'],[.34,'#fffb'],[1,'#fff0']],64);
    const dust=glow([[0,'#fffcdd'],[.25,'#ffeda1bf'],[.55,'#efb7444d'],[1,'#e9a53b00']],48);
    const shadow=surface(200,104), valley=surface(204,92);
    for (const [g,name,color] of [[shadow,'shadow','#442c38'],[valley,'glow','#fff5ca']]) {
      const [v,a,b]=cfg.masks[name];
      g.drawImage(atlas,0,v,a,b,0,0,a,b);tint(g,color);
    }
    let taps=[],trail=[],loose=[],serial=0,previousY;
    const sunY=t=>sy-rise*ease(t/3.15);
    function daybreak(t,{gust,push}) {
      const y=sunY(t), opening=ease(t/3.15), breath=.5+.5*sin(t*1.31-.3);
      const [,,,a,b,c,d]=sunMask;
      if(y!==previousY) {
        previousY=y;
        diskPlane.clearRect(a,b,c,d);
        diskPlane.drawImage(disk,sx-r,y-r,2*r,2*r);
        mask(diskPlane,'sky','destination-in');
      }
      light.clearRect(0,0,w,h);
      light.globalAlpha=.89-.11*gust;
      light.drawImage(shadow.canvas,w-800+push*22,8*gust+7*sin(t*1.85)+bend(.7,t)[1]*.53,835,416);
      light.globalAlpha=1;
      const [,,,gx,gy,gw,gh]=cfg.masks.glow;
      light.drawImage(valley.canvas,gx,gy,gw,gh);
      spot(light,halo,sx,y+67,570,370,opening*(.195+.138*breath));
      spot(light,shine,sx,sy+56,245+24*breath,61,.38*opening);
      spot(light,halo,sx-550,sy+120,1120,680,opening*(.101+.089*breath));
      for (const p of taps) if (p.kind==='sun') {
        const age=t-p.t,u=1-exp(-2.8*age),alpha=ease(age/.19)*ease(1-age/2);
        spot(light,shine,sx,y,r+515*u,r+417*u,alpha*.82);
        spot(light,shine,sx,y+41,100+645*u,34+28*u,alpha*.71);
      }
      mask(light,'objects');mask(light,'type');
    }

    // Three banks between ridges plus a low veil along the desk. The masks
    // are prepared once. The cloud texture alone moves through each opening.
    const ranges=m ? [[636,164,515,-56],[706,184,627,-78],[763,155,482,87],[1309,146,580,-101]]:
                      [[257,156,557,-61],[319,191,596,-73],[406,190,664,95],[609,161,602,-109]];
    const banks=ranges.map(([y,H,W,speed],i)=>{
      const left=m||i===3?0:(i===0?850:1070);
      const top=floor(y-H/2);
      const g=add(left,top,w-left,H,.48);
      g.translate(-left,-top);
      const cover=surface(g.canvas.width,g.canvas.height);
      cover.scale(g.canvas.width/(w-left),g.canvas.height/H);cover.translate(-left,-top);
      if (i<3) {
        const line=cfg.ridges[i];
        cover.fillStyle='#fff';cover.beginPath();cover.moveTo(0,top-2);
        for(let j=0;j<line.length;j+=2)cover.lineTo(line[j],line[j+1]);
        cover.lineTo(w,top-2);cover.fill();
      } else cover.fillRect(0,top,w,H);
      mask(cover,'objects');mask(cover,'type');
      cover.resetTransform();
      const falloff=cover.createLinearGradient(0,0,0,cover.canvas.height);
      cover.globalCompositeOperation='destination-in';
      cover.fillStyle=ramp(falloff,[[0,'#fff0'],[.19,'#ffff'],[.74,'#ffff'],[1,'#fff0']]);
      cover.fillRect(0,0,cover.canvas.width,cover.canvas.height);
      if(!m&&i<3) {
        const edge=5;
        cover.fillStyle=ramp(cover.createLinearGradient(edge,0,edge+94,0),[[0,'#fff0'],[1,'#fff']]);
        cover.fillRect(0,0,cover.canvas.width,cover.canvas.height);
      }
      return {g,cover:cover.canvas,left,top,y,H,W,speed};
    });
    const mist=add(0,mistY,w,h-mistY,.4);
    mist.translate(0,-mistY);
    const bough=add(px,0,pw,ph+py+65);
    const air=add(0,0,w,h,m ? .68:.79);
    function clouds(t,flow,budget) {
      for (let i=0;i<4;i++) {
        const {g,cover,left,top,y,H,W,speed}=banks[i];
        const f=i===2?ease((budget-.45)/.48):1;
        g.clearRect(left,top,w-left,H);
        if (f<.005) continue;
        const step=W*.69, dx=1.5*speed*t+flow.push*(80+i*16)+i*99;
        const x0=left-W;
        const count=Math.ceil((w-left+W)/step)+1;
        const start=Math.ceil((x0-dx)/step);
        for(let cell=0;cell<count;cell++) {
          const j=start+cell;
          const x=j*step+dx,phase=4.3*j+2.2*i;
          const height=H*(.89+.11*sin(phase+t*1.23));
          const up=sin(phase+t*1.56)*.147*H+flow.gust*16;
          g.globalAlpha=f*(.71+.29*budget)*(.87+.13*cos(phase+t*.93))*(i===3 ? .78:1);
          const span=W*(.975+.025*sin(phase));
          if (x>w||x+span<left) continue;
          if (j%2===0) g.drawImage(silk,x,y-height*.5+up,span,height);
          else {
            g.save();g.translate(x+span,0);g.scale(-1,1);
            g.drawImage(silk,0,y-height*.5+up,span,height);
            g.restore();
          }
        }
        g.globalAlpha=1;
        g.save();g.resetTransform();
        g.globalCompositeOperation='destination-in';
        g.drawImage(cover,0,0);
        g.globalCompositeOperation='destination-out';
        const kx=cover.width/(w-left), ky=cover.height/H;
        for (const p of trail) if(abs(p.y-y)<H/2+90)
          spot(g,repel,(p.x-left)*kx,(p.y-top)*ky,130*kx,90*ky,.67*p.k);
        for (const p of taps) if(p.kind==='mountain'&&abs(p.y-y)<H/2+160) {
          const age=t-p.t,u=ease(age/.43)*ease((2.05-age)/1.52);
          spot(g,repel,(p.x-left)*kx,(p.y-top)*ky,227*u*kx,150*u*ky,1);
        }
        g.restore();
      }
      mist.clearRect(0,mistY,w,h-mistY);
      let split=false;
      for(const p of taps) if (p.kind==='mountain') {
        split=true;
        const age=t-p.t,u=ease(age/.46)*ease((2.06-age)/1.56),a=ease(age/.18)*ease((1.94-age)/1.07);
        for (const dir of [-1,1]) {
          mist.globalAlpha=a*.94;
          mist.drawImage(silk,p.x+dir*(82+153*u)-199,p.y-79-dir*24*u,398,158);
          mist.drawImage(silk,p.x+dir*(67+142*u)-150,p.y-51+dir*41*u,301,103);
        }
      }
      if (split) {
        mist.globalAlpha=1;
        mask(mist,'objects');mask(mist,'type');
      }
    }

    // Flex propagates from the attachment point. Each source interval ends
    // where the next starts, including fractional vertical displacement.
    function bend(u,t) {
      const s=t-.29*u, flex=u*(.56+.44*u);
      let force=0;
      for (const p of taps) if(p.kind==='branch') {
        const age=t-p.t-.11*abs(u-(w-p.x)/pw);
        if (age>=0) force+=115*exp(-2.5*age)*sin(8.3*age);
      }
      const flow=wind(s), wave=52*flow.gust+9*sin(s*3.7)+8*sin(s*1.85);
      const dy=flex*(wave*ease(t/.28)+force);
      const limit=dy<0?55:m?32:44;
      return [flex*(flow.push*13+4*sin(s*2.8)*ease(t/.52))+dy*.08,limit*Math.tanh(dy/limit)];
    }
    function tree(t) {
      bough.resetTransform();bough.clearRect(0,0,pw,bough.canvas.height);
      let [dx,dy]=bend(1,t);
      for(let a=0;a<pw;) {
        const b=min(pw,a+26),[nx,ny]=bend(1-b/pw,t),slope=(ny-dy)/(b-a);
        bough.setTransform(1,slope,0,1,0,py+dy-slope*a);
        bough.drawImage(pine,a-dx,0,b-a+dx-nx,ph,a,0,b-a,ph);
        a=b;dx=nx;dy=ny;
      }
      bough.resetTransform();
    }

    const metals=['stamp','pen','type'].map((name,i)=>{
      const [x,y,right,bottom]=i===2?[letters[14][0]-3,letters[14][1]-5,letters[19][2]+3,cfg.ink[3]+3]:cfg[name];
      const g=add(x,y,right-x,bottom-y);
      g.translate(-x,-y);
      return {name,x,y,W:right-x,H:bottom-y,g};
    });
    function glints(t) {
      for (let i=0;i<metals.length;i++) {
        const {name,x,y,W,H,g}=metals[i];
        let p;
        for(const hit of taps) if(hit.kind===['book','pen','letter'][i])p=hit;
        const touch=p && t-p.t<1.12 && (i!==2||p.letter>=14);
        const u=touch?(t-p.t)/1.12:mod(t-[3.2,.64,5.67][i],[9.1,8.13,11.8][i])/(i===2?1.9:1.48);
        if (u>=1) {g.canvas.style.opacity='0';continue;}
        const mid=x+W*(-.24+1.48*u),width=W*(touch ? .39:.25);
        g.clearRect(x,y,W,H);
        g.fillStyle=ramp(g.createLinearGradient(mid-width,y+H*.5-width*.33,mid+width,y+H*.5+width*.33),[
          [0,'#fff2b200'],[.31,'#ffefa256'],[.46,'#fffddabf'],[.51,'#fffffaff'],[.55,'#fffdddbc'],[.7,'#fff2aa50'],[1,'#ffe09f00']]);
        g.fillRect(x,y,W,H);
        mask(g,name,'destination-in');
        const peak=i===2?(touch ? (p.repeat ? .26:.49):.41):(touch ? .97:.73);
        g.canvas.style.opacity=String(peak*ease(6*u)*ease(6-6*u));
      }
    }

    // Tiny deposits sit just off selected stroke edges. Their location is
    // traced on the original type matte. Tap the syllable to shed its leaf.
    const shed=letters.map(()=>-Infinity);
    function settle(t,budget) {
      for (let i=0;i<letters.length;i++) {
        const opacity=ease((t-1-i*.15)/3.4)*ease((t-shed[i]-.68)/4.2);
        if (opacity<.01) continue;
        const [x,y]=cfg.edges[i];
        for(let j=0;j<3;j++) {
          const phase=7.6*i+2.2*j;
          flake(x+j*5-4,y-1.55-1.5*sin(phase),j===1?7.9:4.6,
            phase+.45*sin(t+phase),phase,opacity*.89*budget);
        }
      }
    }
    const sprites=leafAtlas(), random=rng(9046);
    const foil=Array.from({length:m?241:322},(_,i)=>{
      const z=random(),d=(4.8+z*z*17.9)*(m?1.21:1);
      return {x:random()*w,y:random()*(h+93),phase:6.28*random(),spin:2.5+5*random(),
        d,z,speed:41+z*94+random()*69,drift:19+15*random(),blur:i%24===5};
    });
    function flake(x,y,d,phase,heading,alpha,blur=false) {
      if(x< -d||x>w+d||y< -d||y>h+d||alpha<.007)return;
      const face=cos(phase),ray=sin(phase+.83);
      const j=min(11,floor(mod(heading*3.82,12)));
      const sprite=sprites[4*j+(ray<-.38?0:ray<.42?1:ray<.9?2:3)];
      const a=d*(.23+.78*abs(face));
      if (blur||ray>.94) spot(air,dust,x,y,d*1.09,d*1.09,alpha*(blur ? .88:.64));
      air.globalAlpha=alpha*(blur ? .42:1);
      air.drawImage(sprite,x-a*.6,y-d*.65,a*1.2,d*1.3);
    }
    function falling(t,flow,budget) {
      const onset=ease(t/.79);
      for (let i=0;i<foil.length;i++) {
        const p=foil[i],a=clamp(budget*foil.length-i);
        if(!a)break;
        const phase=p.phase+t*p.spin,angle=p.phase+t*1.37;
        const windage=.6+.78*p.z;
        let x=mod(p.x-p.drift*t+(43*sin(angle)+flow.push*119)*windage,w+100)-50;
        let y=mod(p.y+p.speed*t+sin(p.phase+t*2.7)*13-18*flow.gust,h+93)-46;
        for(const v of trail) {
          const dx=x-v.x,dy=y-v.y,d2=dx*dx+dy*dy;
          if(d2<17424) {
            const dist=sqrt(d2)+.1,f=(132-dist)/dist*.65*v.k;
            x+=dx*f;y+=dy*f;
          }
        }
        let alpha=(.51+.45*p.z)*a;
        if(i>53)alpha*=onset;else alpha*=.55+.45*onset;
        if(x>cfg.ink[0]-9&&x<cfg.ink[2]+9&&y>cfg.ink[1]-12&&y<cfg.ink[3]+9) alpha*=.48*onset;
        if(x>cfg.stamp[0]&&x<cfg.stamp[2]&&y>cfg.stamp[1]&&y<cfg.stamp[3]) alpha*=.3*onset;
        flake(x,y,p.d,phase,angle+.62*sin(phase*.46),alpha,p.blur);
      }
      air.globalAlpha=1;
    }
    function emit(p,count) {
      const rand=rng(++serial*1534+37);
      if (p.repeat) count=26;
      const {x,y,kind,letter,t}=p;
      const isType=kind==='letter',twig=kind==='branch',writing=kind==='pen';
      for(let i=0;i<count;i++) {
        const angle=2*PI*rand(),speed=64+rand()*239;
        let dx=rand()*24-12,dy=rand()*24-12,vx=speed*cos(angle),vy=speed*sin(angle)-119;
        const needle=twig&&i%4===0;
        if(isType) {
          const [l,top,r,b]=letters[letter];
          dx+=(l+(r-l)*rand()-x)*.9;dy+=top-y+rand()*(b-top)*.61;
          vx*=1.2;vy=rand()*337-69;
          if(p.repeat){vx*=1.33;vy+=93;}
        }
        if(twig) {
          dx*=7;dy*=2;vx*=.74;vy=rand()*200-43;
        }
        if(writing) {
          const along=(rand()-.5)*164;
          dx+=along;dy-=along*.71;vy-=107;vx*=.88;
        }
        loose.push({t:t+rand()*(twig?.55:.087),x:x+dx,y:y+dy,vx,vy,kind,angle,
          spin:(rand()-.5)*16,d:needle?31+rand()*22:5+rand()**1.15*14,
          life:(twig?1.39:1.04)+rand()*.79,needle});
      }
      const limit=m?178:218;
      if (loose.length>limit) loose.splice(0,loose.length-limit);
    }
    function bursts(t,flow) {
      for (const p of taps) {
        const age=t-p.t,k=ease(age/.09)*ease(1-age/.88);
        if(p.kind==='pen'||p.kind==='book') {
          spot(air,shine,p.x,p.y,133,119,.63*k);
          spot(air,shine,p.x,p.y,102,11,.92*k);
        } else if (p.kind==='letter') {
          const [x,y,b,d]=letters[p.letter];
          spot(air,halo,(x+b)/2,(y+d)/2,85,100,.67*k);
        } else if (p.kind==='wall') spot(air,shine,p.x,p.y,103,101,.73*k);
      }
      loose=loose.filter(p=>t-p.t<p.life);
      for (const p of loose) {
        const age=t-p.t;
        if(age<0)continue;
        const l=age/p.life,opacity=ease(age/.048)*ease((1-l)*1.52);
        const theta=p.angle+p.spin*age, travel=(1-exp(-2.1*age))/2.1;
        let x=p.x+p.vx*travel+22*sin(theta)*age+flow.gust*age*102;
        let y=p.y+p.vy*travel+age*age*(p.needle?205:266);
        if(p.kind==='wall') {
          const u=age*5.1+p.angle,R=(54+abs(p.vx)*.49)*ease(age/.35);
          x=p.x+cos(u)*R-age*43;y=p.y+sin(u)*R*.77-39*age;
        }
        if(p.needle) {
          const j=cos(theta*.68)*p.d,v=sin(theta*.68)*p.d;
          air.globalAlpha=opacity;
          air.beginPath();air.moveTo(x-j*.5,y-v*.5);
          air.quadraticCurveTo(x-v*.14,y+j*.14,x+j*.5,y+v*.5);
          air.lineWidth=2.1;air.strokeStyle='#45543a';air.stroke();
          air.lineWidth=.65;air.strokeStyle='#b2a669';air.stroke();
        } else flake(x,y,p.d,theta,theta*.56,opacity);
      }
      air.globalAlpha=1;
      // Keep the negative spaces in a glyph open even on repeated taps.
      for (let i=0;i<taps.length;i++) {
        const p=taps[i];
        if (!p.repeat || shed[p.letter]!==p.t || t-p.t>.88) continue;
        const [x,y,b,d]=letters[p.letter];
        air.globalCompositeOperation='destination-out';
        spot(air,repel,(x+b)*.5,(y+d)*.5,95,105,.76*ease((.88-t+p.t)/.37));
        air.globalCompositeOperation='source-over';
      }
      // Gold can reach the stroke edge but never obscure the glyph interiors.
      air.globalAlpha=.94;mask(air,'type');air.globalAlpha=1;
    }

    function glyph(x,y) {
      let best=-1,distance=Infinity;
      for (let i=0;i<letters.length;i++) {
        const [l,a,r,b]=letters[i],dx=max(0,l-x,x-r),dy=max(0,a-y,y-b);
        if(dx<17&&dy<(i>=14?37:14)&&dx*dx+dy*dy<distance) {
          best=i;distance=dx*dx+dy*dy;
        }
      }
      return best;
    }
    function isPine(x,y,t) {
      if(x<px-15||y>250) return false;
      const u=clamp((w-x)/pw);
      const [,v]=bend(u,t);
      const line=m?[445,99,525,44,632,54,802,39,940,74,1122,65]:
                   [1430,117,1580,65,1723,65,1851,73,2020,98,2172,81];
      for(let j=2;j<line.length;j+=2)
        if(segment(x,y-v,...line.slice(j-2,j+2))<(u>.21?65:42))return true;
      return hypot(x-(m?957:1985),y-v-(m?137:154))<55;
    }
    function isRange(x,y) {
      if (m) return y>=(x<698?629:x<926?566:562-.74*(x-926)) && y<909 || y>1212;
      return (x>892&&y>(x<1512?149:90)&&y<550) || y>523;
    }
    function tap(t,x,y,requested) {
      const letter=glyph(x,y);
      const kind=requested || (letter>=0?'letter':
        hypot(x-sx,y-sunY(t))<=r+12 && y<sy+62?'sun':
        isPine(x,y,t)?'branch':segment(x,y,...cfg.tip)<(m?49:38)?'pen':
        inside(x,y,cfg.spine)?'book':isRange(x,y)?'mountain':'wall');
      const repeat=kind==='letter' && t-shed[letter]<.49;
      const p={t,x,y,kind,letter,repeat};
      if(kind==='letter')shed[letter]=t;
      taps.push(p);if(taps.length>10)taps.shift();
      emit(p,{letter:46,branch:104,book:56,pen:68,wall:62,sun:6,mountain:8}[kind]);
      return kind;
    }
    function brush(t,x,y,touch) {
      const prev=trail[trail.length-1];
      if(prev&&t-prev.t<.026)return;
      trail.push({t,x,y,k:1});if(trail.length>7)trail.shift();
      if (!prev||t-prev.t>.12||hypot(x-prev.x,y-prev.y)>18)
        emit({t,x,y,kind:'sweep'},touch?7:3);
    }
    function clear() {shed.fill(-Infinity);taps=[];trail=[];loose=[];serial=0;}
    function draw(t,budget=1) {
      taps=taps.filter(p=>t-p.t<2.38);
      trail=trail.filter(p=>t-p.t<.67);
      for (const p of trail) p.k=ease(1-(t-p.t)/.67);
      const flow=wind(t);
      daybreak(t,flow);
      clouds(t,flow,budget);
      tree(t);
      air.clearRect(0,0,w,h);
      // Bound the total draw count while several local showers overlap.
      let load=0;
      if (loose.length>80) {
        for (const p of loose) load+=ease((t-p.t)/.24)*ease((p.life-(t-p.t))/.3);
        load=clamp((load-78)/121);
      }
      falling(t,flow,budget*(1-.29*load));
      settle(t,budget);
      bursts(t,flow);
      glints(t);
    }
    return {draw,layers,w,h,tap,brush,clear};
  }

  let art, ticket=0,t=0,paused=false,visible=false,raf=0,last,down;
  let budget=1,targetBudget=1,elapsed=0,samples=0;
  function animate(ms) {
    if (last===undefined||ms-last>=14) {
      if(last!==undefined) {
        const dt=min(80,ms-last);
        t+=dt/1000;elapsed+=dt;samples++;
        if(elapsed>=930) {
          const fps=samples*1000/elapsed;
          if(fps<39)targetBudget=max(.42,targetBudget-.19);
          if(fps>52)targetBudget=min(1,targetBudget+.055);
          elapsed=samples=0;
        }
        budget+=max(-.009,min(.003,targetBudget-budget));
      }
      last=ms;
      try { art.draw(t,budget); }
      catch { art=null;stage.replaceChildren();sync();return; }
    }
    raf=requestAnimationFrame(animate);
  }
  function sync() {
    const ready=!!art&&!reduced.matches;
    hero.classList.toggle('ready',ready);
    hero.classList.toggle('running',ready&&!paused);
    branch.disabled=!ready||paused;
    control.setAttribute('data-paused',String(paused));
    control.setAttribute('aria-label',paused?'움직임 재생':'움직임 멈춤');
    if(ready&&!paused&&visible&&!document.hidden) {
      if(!raf)raf=requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(raf);raf=0;last=undefined;down=null;elapsed=samples=0;
    }
  }
  async function load(name) {
    const img=new Image();
    img.src=new URL(name,base).href;
    await img.decode();
    return img;
  }
  async function prepare() {
    const id=++ticket, small=phone.matches;
    art=null;stage.replaceChildren();
    budget=targetBudget=1;
    sync();
    if(reduced.matches)return;
    const k=small?'mobile':'pc';
    try {
      await new Promise(requestAnimationFrame);
      if(id!==ticket)return;
      const plates=await Promise.all(['desk-'+k+'.avif','pine-'+k+'.webp','light.webp','mist.webp','masks-'+k+'.webp'].map(load));
      if(id!==ticket)return;
      const next=compose(small?mobile:pc,...plates);
      next.draw(t);
      stage.replaceChildren(...next.layers);
      art=next;sync();
    } catch {
      // Never replace or remove the underlying responsive picture.
      if(id===ticket){art=null;stage.replaceChildren();sync();}
    }
  }
  control.addEventListener('click',()=>{paused=!paused;sync();});
  const active=e=>art&&!paused&&!reduced.matches&&e.target!==control;
  function point(e) {
    const b=hero.getBoundingClientRect();
    return [(e.clientX-b.left)*art.w/b.width,(e.clientY-b.top)*art.h/b.height];
  }
  const cancel=()=>{down=null;};
  hero.addEventListener('pointerdown',e=>{
    cancel();
    if(!active(e)||!e.isPrimary||e.button!==0)return;
    down={id:e.pointerId,x:e.clientX,y:e.clientY};
  },{passive:true});
  hero.addEventListener('pointermove',e=>{
    if(!active(e)||!e.isPrimary)return;
    if(down&&hypot(e.clientX-down.x,e.clientY-down.y)>10)cancel();
    art.brush(t,...point(e),e.pointerType!=='mouse');
  },{passive:true});
  hero.addEventListener('pointercancel',cancel);
  hero.addEventListener('pointerleave',cancel);
  hero.addEventListener('pointerup',e=>{
    if(active(e)&&down&&down.id===e.pointerId&&hypot(e.clientX-down.x,e.clientY-down.y)<=10)
      art.tap(t,...point(e));
    cancel();
  },{passive:true});
  branch.addEventListener('click',e=>{
    if(active(e)&&e.detail===0)art.tap(t,phone.matches?957:1985,phone.matches?137:154,'branch');
  });
  window.__layers={
    seek(seconds) {
      if(!Number.isFinite(seconds)||seconds<0||seconds>Number.MAX_SAFE_INTEGER)throw RangeError('Invalid time');
      t=seconds;paused=true;sync();
      if(art){art.clear();art.draw(t);}
    },
    tap(x,y) {
      if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>1||y<0||y>1)throw RangeError('Expected fractions from 0 to 1');
      if(!art)return null;
      const hit=art.tap(t,x*art.w,y*art.h);
      if(paused){t+=.28;art.draw(t);}
      return hit;
    }
  };
  if('IntersectionObserver' in window) {
    new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();}).observe(hero);
  } else return;
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',prepare);
  phone.addEventListener('change',prepare);
  prepare();
})();
