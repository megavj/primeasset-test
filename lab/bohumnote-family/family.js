/* 보험노트 | 가족사진 · 언덕길. No dependencies. */
(() => {
  'use strict';
  const section = document.querySelector('section.bfp-hero--image');
  if (!section || document.querySelector('#bhnw')) return;
  const base = new URL('.', document.currentScript.src);
  const hero = document.createElement('div');
  hero.id = 'bhnw';
  hero.innerHTML = '<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="가족사진 속에 바람 보내기"></button>'+
    '<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
  section.appendChild(hero);
  const stage=hero.querySelector('.bhnw-stage'), control=hero.querySelector('.bhnw-control'), branch=hero.querySelector('.bhnw-branch');
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const pc={"w":2172,"h":724,"box":[966,101,642,375],"ink":[76,100,921,310],"underline":[552,303,908,310],"letters":[[77,102,152,172],[155,100,225,180],[233,101,308,180],[330,101,397,180],[405,101,480,180],[483,101,561,180],[561,107,633,171],[638,153,657,183],[79,210,152,289],[151,210,221,287],[226,210,293,288],[319,210,383,289],[392,210,459,288],[463,210,533,288],[551,210,619,288],[622,210,689,288],[694,210,765,287],[770,211,830,288],[838,211,907,288],[905,268,920,284]],"edges":[[0,59,12,0,20,24,26,14,33,14,41,68,47,34,53,45,62,45,74,59],[1,15,14,15,20,27,26,61,31,15,36,20,42,38,49,70,57,50,69,78],[1,40,15,40,23,64,29,64,34,9,40,45,46,69,52,64,60,31,74,40],[0,56,6,64,11,17,15,7,20,58,24,36,29,19,37,7,58,78,66,78],[1,50,14,40,22,14,28,40,34,50,42,22,47,1,54,21,61,55,74,41],[1,10,9,29,16,26,21,62,26,62,31,25,37,28,45,20,62,0,77,30],[1,63,11,0,18,53,26,26,33,10,40,63,48,10,54,63,61,0,72,56],[0,24,2,4,3,22,4,28,6,27,7,15,9,25,12,1,15,19,18,11],[0,40,13,40,20,30,24,4,29,29,34,55,39,46,47,47,57,51,72,25],[1,37,12,27,18,38,25,3,31,67,37,42,42,31,48,36,57,67,69,67],[1,61,7,63,14,6,18,15,22,53,26,42,31,42,35,52,42,11,49,58],[0,59,7,59,14,6,18,50,21,50,25,59,31,6,38,6,56,78,63,78],[1,15,6,6,11,15,15,28,18,60,23,6,28,6,41,74,51,29,66,34],[1,42,14,34,21,29,27,53,32,22,38,12,43,29,49,57,56,68,69,42],[0,31,16,77,23,2,30,77,35,64,41,20,45,51,51,51,58,39,66,77],[0,53,7,48,12,8,16,18,22,48,31,50,36,40,42,73,56,1,66,77],[1,7,12,20,18,35,24,44,29,16,34,20,39,7,46,53,56,1,71,21],[0,6,6,6,12,57,19,56,26,47,32,46,39,54,47,73,53,75,59,75],[1,58,10,6,17,57,22,6,26,6,31,47,37,12,51,76,61,38,68,33],[0,8,1,3,3,1,4,1,6,1,8,1,9,15,11,1,12,3,15,7]],"book":[1623,133,2114,585],"stamp":[1787,228,1990,327],"spine":[1764,135,2094,149,2108,165,2113,208,2012,547,1989,571,1944,584,1641,545,1623,522,1628,495,1757,152],"pen":[1160,516,1488,659],"tip":[1162,657,1469,534],"camera":[453,383,417,256],"photo":[1029,154,526,269],"tie":[1292,288],"slope":-0.038,"masks":{"type":[0,845,210,76,100,845,210],"book":[214,491,452,1623,133,491,452],"pen":[670,328,143,1160,516,328,143],"stamp":[817,203,99,1787,228,203,99]},"rig":{"body0":[239,208,203,205],"hair0":[161,68,235,283],"dress0":[76,390,366,450],"arm0":[139,254,120,326],"arm1":[405,235,89,317],"leg00":[267,744,60,230],"leg01":[321,731,64,252],"body1":[539,278,182,282],"tail1":[529,336,64,144],"tail2":[676,327,58,105],"dress1":[468,531,269,235],"arm2":[476,443,91,128],"arm3":[688,447,107,189],"leg10":[550,659,63,285],"leg11":[600,667,66,312],"body2":[819,305,218,362],"arm4":[780,518,84,122],"arm5":[998,513,102,62],"leg20":[853,640,83,320],"leg21":[923,634,90,337],"body3":[1130,19,261,521],"arm6":[1058,206,108,346],"arm7":[1355,207,105,378],"leg30":[1147,474,122,507],"leg31":[1244,481,124,499],"grip0":[459,501,47,70],"grip1":[757,603,53,51],"grip2":[1061,497,49,82]},"sprites":{"frame":[0,0,642,375],"camera":[0,381,417,256],"meadow":[0,643,600,203],"clouds":[0,852,600,183],"body3":[606,852,74,148],"leg30":[686,852,35,145],"leg31":[727,852,35,141],"dress0":[768,852,104,128],"grass":[0,1041,231,116],"arm7":[237,1041,30,108],"shade":[273,1041,158,105],"body2":[437,1041,62,103],"arm6":[505,1041,31,99],"leg21":[542,1041,26,97],"leg20":[574,1041,24,93],"arm0":[604,1041,34,92],"leg11":[644,1041,19,90],"arm1":[669,1041,25,89],"path":[0,1163,600,81],"hair0":[606,1163,67,81],"body1":[679,1163,52,81],"leg10":[737,1163,18,81],"horizon":[0,1250,600,72],"leg01":[606,1250,18,71],"dress1":[630,1250,76,66],"leg00":[712,1250,17,65],"body0":[735,1250,58,59],"arm3":[799,1250,30,53],"tail1":[835,1250,18,40],"arm2":[859,1250,26,37],"arm4":[891,1250,24,35],"tail2":[921,1250,16,29],"grip2":[943,1250,14,23],"grip0":[0,1328,13,19],"arm5":[19,1328,29,18],"grip1":[54,1328,15,14]}};
  const mobile={"w":1122,"h":1402,"box":[134,509,860,399],"ink":[65,49,802,451],"underline":[66,442,599,450],"letters":[[67,54,166,142],[171,49,262,152],[269,51,364,152],[389,51,476,153],[484,53,578,153],[582,51,680,153],[680,60,771,141],[777,119,801,158],[71,184,167,286],[166,184,258,285],[266,185,354,286],[388,185,472,286],[485,185,573,286],[579,186,673,285],[67,317,165,422],[169,318,267,423],[274,316,376,422],[381,318,467,423],[481,318,578,423],[578,396,601,419]],"edges":[[1,74,19,74,31,87,37,18,45,30,54,44,62,18,68,44,79,74,98,87],[0,10,17,101,26,0,34,0,40,66,47,90,55,10,63,77,74,60,89,101],[1,41,19,58,29,14,37,52,44,88,51,83,59,83,66,83,77,83,94,41],[0,72,8,82,14,22,20,59,25,10,31,70,37,22,48,10,73,100,85,100],[0,52,17,43,26,62,34,1,43,62,52,1,60,51,67,51,77,34,93,62],[0,26,11,15,20,27,26,1,33,27,39,27,46,27,55,66,77,1,96,39],[0,67,10,12,20,12,31,33,41,33,51,12,61,12,68,67,79,67,89,80],[0,31,3,30,4,29,6,2,8,35,10,34,12,33,16,29,19,26,23,15],[0,35,16,52,25,62,32,7,39,7,45,101,53,49,63,61,76,67,95,47],[0,33,16,36,26,48,34,66,43,49,52,87,61,52,73,1,82,72,91,99],[0,71,9,47,17,53,24,68,29,43,34,18,40,80,46,67,54,78,64,73],[0,8,7,8,15,76,20,64,24,8,28,64,32,76,36,76,44,76,52,76],[0,36,6,36,12,20,17,77,22,47,27,76,33,64,40,63,58,94,70,37],[1,53,19,98,29,43,36,82,43,59,51,10,58,74,65,16,76,54,93,43],[0,43,22,75,33,4,41,104,49,58,57,104,63,45,70,75,79,92,96,104],[0,71,9,65,16,11,23,11,30,33,42,12,49,54,56,38,69,98,97,103],[1,22,17,66,25,66,34,93,40,38,47,105,55,105,63,22,79,105,100,38],[0,78,7,9,14,9,21,78,28,64,35,64,42,63,49,76,56,75,85,102],[0,80,12,10,21,80,27,67,33,10,39,23,45,23,51,64,84,53,96,41],[0,8,2,18,4,3,7,21,9,1,11,22,14,1,16,20,19,18,21,8]],"book":[53,939,527,1366],"stamp":[210,1025,407,1125],"spine":[222,939,508,955,523,971,525,1008,437,1326,403,1361,368,1366,67,1327,52,1309,58,1280,185,950],"pen":[558,1171,802,1364],"tip":[559,1362,789,1185],"camera":[736,956,307,188],"photo":[218,565,705,286],"tie":[570,708],"slope":0.039,"masks":{"type":[0,737,402,65,49,737,402],"book":[406,474,427,53,939,474,427],"pen":[837,244,193,558,1171,244,193],"stamp":[1034,197,100,210,1025,197,100]},"rig":{"body0":[239,208,203,205],"hair0":[161,68,235,283],"dress0":[76,390,366,450],"arm0":[139,254,120,326],"arm1":[405,235,89,317],"leg00":[267,744,60,230],"leg01":[321,731,64,252],"body1":[539,278,182,282],"tail1":[529,336,64,144],"tail2":[676,327,58,105],"dress1":[468,531,269,235],"arm2":[476,443,91,128],"arm3":[688,447,107,189],"leg10":[550,659,63,285],"leg11":[600,667,66,312],"body2":[819,305,218,362],"arm4":[780,518,84,122],"arm5":[998,513,102,62],"leg20":[853,640,83,320],"leg21":[923,634,90,337],"body3":[1130,19,261,521],"arm6":[1058,206,108,346],"arm7":[1355,207,105,378],"leg30":[1147,474,122,507],"leg31":[1244,481,124,499],"grip0":[459,501,47,70],"grip1":[757,603,53,51],"grip2":[1061,497,49,82]},"sprites":{"frame":[0,0,860,399],"meadow":[0,405,804,272],"clouds":[0,683,804,245],"camera":[0,934,307,188],"body3":[313,934,79,158],"grass":[398,934,310,155],"leg30":[714,934,37,154],"leg31":[757,934,37,149],"shade":[0,1128,212,141],"dress0":[218,1128,110,135],"arm7":[334,1128,32,115],"body2":[372,1128,66,110],"path":[0,1275,804,108],"arm6":[810,1275,33,106],"leg21":[849,1275,27,101],"arm0":[882,1275,36,98],"horizon":[0,1389,804,97],"arm1":[810,1389,27,96],"leg20":[843,1389,25,96],"leg11":[874,1389,20,95],"hair0":[0,1492,71,86],"leg10":[77,1492,19,86],"body1":[102,1492,55,85],"leg01":[163,1492,19,75],"dress1":[188,1492,81,71],"leg00":[275,1492,18,69],"body0":[299,1492,61,62],"arm3":[366,1492,32,57],"tail1":[404,1492,19,43],"arm2":[429,1492,27,38],"arm4":[462,1492,25,36],"tail2":[493,1492,17,31],"grip2":[516,1492,15,25],"grip0":[537,1492,14,21],"arm5":[557,1492,31,19],"grip1":[594,1492,16,15]}};
  const {min,max,abs,sin,cos,exp,sqrt,PI,floor,hypot}=Math;
  const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x));
  const mod=(n,d)=>n-d*floor(n/d), pct=x=>100*x+'%';
  // Source pixels and packed mask windows [v, sw, sh, x, y, w, h].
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
  function glow(stops,side=64) {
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


  function compose(cfg,desk,paper,atlas) {
    const {w,h,letters,stamp,book,tie:[cx,cy]}=cfg;
    const m=h>w, tau=PI*2, amp=m?1.47:1;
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
    let taps=[],trail=[],loose=[],serial=0;
    const shed=letters.map(()=>-Infinity);
    const warm=glow([[0,'#fffef7'],[.32,'#ffedbecc'],[1,'#ffdd8e00']]);
    const shine=glow([[0,'#fff'],[.18,'#fffdf4ff'],[.49,'#ffdb8b8c'],[1,'#ffcc6200']]);
    const apricot=glow([[0,'#ba633b'],[.52,'#e2855160'],[1,'#ed976000']]);
    const shadow=glow([[0,'#47282ee6'],[.52,'#5a384865'],[1,'#5a384800']]);
    const sprite={};
    for(const [name,[x,y,a,b]] of Object.entries(cfg.sprites)) {
      const g=surface(a,b);g.drawImage(paper,x,y,a,b,0,0,a,b);
      sprite[name]=g.canvas;
    }
    const baseLayer=add();baseLayer.drawImage(desk,0,0);
    function patch(x,y,a,b,k=1,display=true){
      const g=display?add(x,y,a,b,k):surface(a*k,b*k);
      g.translate(-x,-y);return g;
    }
    function wipe(g){g.save();g.resetTransform();g.clearRect(0,0,g.canvas.width,g.canvas.height);g.restore();}
    const latest=(t,name)=>{for(let i=taps.length-1;i>=0;i--)if(taps[i].kind===name)return t-taps[i].t;return 99;};
    const impulse=u=>u<0?0:ease(u/.1)*exp(-1.72*u);
    const limit=(v,r)=>r*Math.tanh(v/r);

    // Camera space is 1000 by 500. Texture coordinates of the subjects remain
    // in their original 1536 by 1024 studio space throughout the gait solver.
    const feet=[
      [[289,751,299,927,971],[359,729,346,850,980]],
      [[587,737,581,843,942],[640,740,625,925,978]],
      [[896,657,893,848,959],[963,657,954,924,968]],
      [[1193,503,1219,831,979],[1314,503,1276,932,979]]
    ];
    const shoulders=[[237,278],[428,257],[553,470],[704,468],[840,536],[1020,532],[1140,232],[1382,243]];
    const clasps=[[478,547],[783,626],[1086,553]];
    const hair=[[292,164],[581,358],[683,356]];
    const centers=[324,630,928,1264],heads=[70,282,310,27];
    const rates=[.77,1.092,1.157,.793],beats=[.14,.60,.30,.64];
    const skin=cfg.rig,pace=104,scaleF=m?.377:.367;
    function tracking(t) {
      // A slow dolly with a faster sideways reframe. Field of view breathes
      // slightly as the children move closer to the trailing camera.
      const sweep=sin(.806*t-.22),b=sin(.53*t-.56);
      return {x:483+66*sweep+11*sin(1.32*t),y:428+8*b+2*sin(4.63*t),
        scale:scaleF*(1+.061*sin(1.24*t-.56)+.018*b),sweep,b};
    }
    function pose(t){
      const view=tracking(t);
      const persons=centers.map((x,i)=>{
        const child=i===1||i===2;
        let hop=0;
        for(let j=taps.length-1;j>=0;j--){
          const p=taps[j];
          if(p.person!==i&&p.person!==-1)continue;
          const all=p.person===-1,u=(t-p.t-(all?i*.08:0))/(child?.65:.72);
          if(u>0&&u<1)hop=(all?.62:1)*(child?126:93)*(m?1.1:1)*sin(PI*u)**2;
          break;
        }
        hop=min(hop,max(0,(view.y-20)/view.scale-(970-heads[i])-12));
        const cycle=mod(t*rates[i]+beats[i],1),a=cycle*tau;
        const dx=-(child?13:16)*sin(a-.21),dy=(child?12:9)*cos(a*2+.46)-hop;
        const legs=feet[i].map(([hip,knee,ax,ay,bottom],j)=>{
          // Foot plants last 57% of the cycle. During stance its depth
          // advances at the same rate as the lawn, regardless of cadence.
          const f=mod(cycle+.5*j,1),r=clamp((f-.57)/.43),z=(f-ease(r)-.285)/rates[i];
          const lift=sin(r*PI)**2,roll=ease(r*3.4)*ease((1-r)*1.9);
          const planted=feet[i][+(i!==0)],up=feet[i][+(i===0)];
          const sole=planted[4]-planted[3],high=up[4]-up[3];
          const heel=sole+(high-sole)*roll*.56;
          const foot=970+z*pace-(child?50:55)*lift-hop;
          const sx=(j?1:-1);
          const ankle=x+sx*[39,32,34,51][i]+(ax-x-sx*[39,32,34,51][i])*.17;
          const tx=ankle+sx*(5*lift-3)+dx*.12*(lift);
          return {hip,knee,ax,ay,bottom,tx,ty:foot-heel,foot,heel,roll,lift,f,z,planted,up};
        });
        return {x,dx,dy,hop,legs,cycle,a};
      });
      const hands=clasps.map(([x,y],i)=>{
        const l=persons[i],r=persons[i+1];
        return [x+(l.dx+r.dx)*.47+5*sin(4*t+i),y+(l.dy+r.dy)*.39+15*sin(t*4.33+2*i)+5*sin(l.a)];
      });
      return {...view,persons,hands};
    }
    // Register each photographic limb from the shoulder or hip to its
    // moving distal joint, preserving width across the joint.
    function bone(g,n,x0,y0,x1,y1,u,v,p,q,cut=0) {
      const [x,y,w,h]=skin[n],a=x1-x0,b=y1-y0,l=a*a+b*b;
      const dx=p-u-a,dy=q-v-b;
      g.save();g.translate(u,v);
      g.transform(1+a*dx/l,a*dy/l,b*dx/l,1+b*dy/l,0,0);
      const img=sprite[n];
      if(cut){
        const r=clamp((cut-y)/h);
        g.drawImage(img,0,0,img.width,img.height*r,x-x0,y-y0,w,h*r);
      }else g.drawImage(img,x-x0,y-y0,w,h);
      g.restore();
    }
    function piece(g,n,dx,dy,ox=0,oy=0,shear=0,angle=0) {
      const [x,y,w,h]=skin[n];
      g.save();g.translate(ox+dx,oy+dy);g.rotate(angle);
      g.transform(1,0,shear,1,0,0);
      g.drawImage(sprite[n],x-ox,y-oy,w,h);g.restore();
    }
    function sole(g,i,j,src,p,opacity){
      const [,,ax,ay,bt]=feet[i][src],n='leg'+i+src,img=sprite[n];
      const [x,y,w,h]=skin[n],off=clamp((ay-9-y)/h);
      g.save();g.globalAlpha=opacity;
      g.translate(p.tx,p.ty);
      g.scale((j===src?1:-1)*(1-.075*p.roll),p.heel/(bt-ay));
      g.drawImage(img,0,off*img.height,img.width,(1-off)*img.height,x-ax,-9,w,h*(1-off));
      g.restore();
    }
    function walk(g,t,pose,wind){
      const {x,y,scale,persons,hands}=pose;
      g.save();g.translate(x,y);g.scale(scale*(m?.898:1),scale);g.translate(-770,-970);
      // Backlight projects four narrow cast shadows forward and to the left.
      g.save();g.translate(0,972);g.transform(1,0,.94,-.41,0,0);
      g.globalAlpha=.44;g.drawImage(sprite.shade,-7,-967,1536,1024);g.restore();
      for(const p of persons){
        const {legs,dx,dy,a,hop}=p;
        for(const f of legs){
          const a0=(1-.61*f.lift-.32*hop/140);
          spot(g,footshade,f.tx-44,966+f.z*pace,113,31,.6*a0);
          spot(g,footshade,f.tx-4,966+f.z*pace,50,15,a0*.94);
        }
      }
      persons.forEach(({legs,dx,dy,a,hop,x},i)=>{
        for(let j=0;j<2;j++){
          const f=legs[j],{hip,knee,ax,ay,tx,ty,roll}=f;
          const up=+(i===0),down=1-up;
          bone(g,'leg'+i+j,hip,knee,ax,ay,hip+dx*(i===0?.31:.78),knee+dy,tx,ty,ay+8);
          if(roll<.72)sole(g,i,j,down,f,ease((.72-roll)/.24));
          if(roll>.32)sole(g,i,j,up,f,ease((roll-.32)/.26));
        }
        for(let j=0;j<2;j++){
          const n=i*2+j,[sx,sy]=shoulders[n];
          const free=n===0||n===7;
          const [ex,ey]=free?(n?[1437,554]:[155,556]):clasps[i+j-1];
          const [u,v]=free?[ex+dx+cos(a)*26,ey+dy+(j?1:-1)*sin(a)*21]:hands[i+j-1];
          bone(g,'arm'+n,sx,sy,ex,ey,sx+dx,sy+dy,u,v);
        }
        const fan=wind(x/1536),breeze=sin(t*5-i)+.41*sin(t*8+3*i)+2.9*fan;
        if(i<2){
          const waist=i?539:398;
          // Lift the loose edge, keeping the fabric above both moving knees.
          const flick=limit(breeze,2.8);
          g.save();g.translate(x+dx,waist+dy);
          g.transform(1-.039*flick,.039*flick,flick*(i?.057:.019),1-.009*abs(flick),0,0);
          g.translate(-x,-waist);piece(g,'dress'+i,0,0);g.restore();
        }
        piece(g,'body'+i,dx,dy);
        if(i===0){
          const sway=.074*sin(4.26*t)+.045*cos(6.7*t)+fan*.157;
          piece(g,'hair0',dx,dy,323,119,.61*sway,-.39*sway);
        }
        if(i===1)for(let j=1;j<=2;j++)piece(g,'tail'+j,dx,dy,...hair[j],.156*sin(6.7*t+j*.58)+fan*.25);
      });
      hands.forEach(([x,y],j)=>piece(g,'grip'+j,x-clasps[j][0],y-clasps[j][1]));
      g.restore();
    }

    const [bx,by,bw,bh]=cfg.box,[px,py,pw,ph]=cfg.photo;
    const sky=add(0,0,w,h,.4), gusts=add(0,0,w,h,.63);
    const picture=patch(bx-54,by-60,bw+108,bh+116);
    const footshade=glow([[0,'#101412'],[.34,'#101218cc'],[1,'#10130900']]);
    const afterglow=glow([[0,'#ffab3e'],[.52,'#ffae4e72'],[1,'#fe9e4b00']]);
    const sun=glow([[0,'#fffde5'],[.04,'#fff0abdb'],[.19,'#ffd37359'],[1,'#ff995900']],192);
    const tuft=sprite.grass;
    const lawn=surface(pw,Math.ceil(ph*.38)),runner=surface(sprite.path.width,sprite.path.height*3);
    for(let i=0;i<3;i++)runner.drawImage(sprite.path,0,i*sprite.path.height);
    const fade=ramp(lawn.createLinearGradient(0,0,0,lawn.canvas.height),[
      [0,'#0000'],[.44,'#000a'],[.65,'#000e'],[1,'#000d']]);
    const lateral=ramp(lawn.createLinearGradient(0,0,pw,0),[
      [0,'#0000'],[.18,'#0009'],[.33,'#000'],[.69,'#000'],[.88,'#0008'],[1,'#0000']]);
    const seed=rng(15357);
    const blades=Array.from({length:150},(_,i)=>{
      const side=i%2?1:-1,v=seed(),z=seed();
      return {side,v,z,x:500+side*(252+v*304),y:261+z*292,
        length:(.3+z*z)*(.31+v)*(.4+seed()*.62)*130,r:seed()*6,
        color:['#bbc057','#83943c','#fecf60','#f7e199','#696c23','#b4b847'][i%6]};
    });
    let season=0,from=0,since=-20,manual=false;
    function daylight(t){
      const a=.5-.5*cos(.194*t);
      return manual?from+(season-from)*ease((t-since)/.8):a;
    }
    function exposureChange(t) {
      from=daylight(t);since=t;
      season=manual?1-season:(from>.7?0:1);manual=true;
    }
    function windAt(t){
      const bursts=[];
      for(let i=max(0,taps.length-6);i<taps.length;i++){
        const p=taps[i];
        if(p.kind!=='wall'&&p.kind!=='photo')continue;
        const dt=(t-p.t-(p.delay||0))/(m?1.28:1);
        if(dt>0&&dt<2.6)bursts.push([dt,clamp((p.x-px)/pw),p.kind==='photo'?1.9:1.1,0]);
      }
      for(let i=max(0,trail.length-4);i<trail.length;i++){
        const p=trail[i];
        bursts.push([t-p.t+.03,clamp((p.x-px)/pw),p.magnitude*.77,p.vx+.35*p.vy]);
      }
      if(!bursts.length)return ()=>0;
      return x=>{
        let v=0;
        for(const [u,start,power,dir] of bursts){
          const f=x-start,r=u-abs(f)*(dir?.3:.54);
          if(r>0)v+=(dir||Math.tanh((f+.04)*15))*power*ease(r/.13)*cos(6.08*r-.98)*exp(-1.56*r)*ease((dir?.71-u:2.6-u)/.22);
        }
        return limit(v*(m?2.4:2.1),1.75);
      };
    }
    function terrain(g,t,p,wind,budget){
      const {sweep,b}=p,drift=sin(t*.32);
      g.drawImage(sprite.clouds,-87+52*drift, -26+4*b,1150,317);
      g.drawImage(sprite.horizon,-73+10*sweep,179+3*b,1126,128);
      g.drawImage(sprite.meadow,-71+30*sweep,175+4*b,1124,346);
      // A seamless piece of the grass path travels through a feathered
      // foreground window. Anchor its position to the planted shoes.
      const l=lawn,a=runner.canvas,period=158;
      const offset=mod(t*pace*scaleF,period),zoom=p.scale/scaleF;
      const H=l.canvas.height;
      l.clearRect(0,0,pw,H);
      l.save();l.scale(pw/1000,H/190);
      l.translate(p.x,p.y-310);l.scale(zoom,zoom);
      l.drawImage(a,-638,offset-period-118,1276,3*period);
      l.restore();l.globalCompositeOperation='destination-in';
      l.fillStyle=fade;l.fillRect(0,0,pw,H);l.fillStyle=lateral;l.fillRect(0,0,pw,H);
      l.globalCompositeOperation='source-over';
      g.drawImage(l.canvas,0,310,1000,190);
      // Moving cloud shadows and bright walls of wind follow the sloping grass.
      for(let j=0;j<3;j++){
        const x=mod(t*(j===0?61:92)+623*j,1900)-450;
        const y=322+40*j-40*cos(x*.009);
        g.save();g.translate(x,y);g.rotate(-.19+.08*sin(t+j));
        spot(g,j===1?footshade:warm,0,0,490,69,j===1?.31:.25);g.restore();
      }
      for(const e of taps.slice(-4)){
        if(e.kind!=='photo'&&e.kind!=='wall')continue;
        const age=(t-e.t-(e.delay||0))/(m?1.28:1);
        if(age<0||age>1.65)continue;
        const strength=ease(age/.13)*ease(1-age/1.65);
        const xx=clamp((e.x-px)/pw)*1000,yy=clamp((e.y-py)/ph)*500;
        for(let side of [-1,1]){
          const center=xx+side*age*600;
          const y=yy+(max(325,yy)-yy)*ease(age*1.82);
          g.save();g.translate(center,y);g.rotate(-side*.18);
          spot(g,warm,0,0,190,58,.7*strength);g.restore();
        }
      }
      for(let i=0;i<blades.length*budget;i++){
        const {x,y,v,z,length,r,color,side}=blades[i],X=x+sweep*(32+z*43),Y=y+4*b-19*v;
        const u=wind(X/1000),bend=sin(t*4.2-X*.018+z*3)+.47*sin(6.56*t+r);
        const dx=length*(.42*bend+.68*u-.3),dy=length*(.81+.18*cos(r+t)-.19*abs(u));
        g.strokeStyle=color;g.globalAlpha=.29+.14*sin(r+t)+abs(u)*.146;g.lineWidth=.9+z*2;
        g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+dx*.17,Y-dy*.6,X+dx,Y-dy);g.stroke();
      }
      g.globalAlpha=1;
    }
    function foreground(g,t,p,wind,budget){
      for(let i=0;i<6;i++){
        if(i>=4&&budget<.63)break;
        const right=i%2,j=i>>1,side=right?-1:1;
        const dx=(.5+.5*sin(1.53*t+j*2.6))*54;
        const x=(right?1000:0)+side*(5-j*25-dx)+p.sweep*56;
        const y=537+41*j+10*sin(2.91*t+i);
        const f=wind(x*.001+.09*side);
        const swing=sin(3.43*t+x*.008+j*2.46)*.29+.125*cos(5.51*t+j)+f*.64;
        g.save();g.translate(x,y);g.scale(side,1);
        g.transform(1,sin(2.3*t+i)*.068,-side*swing,1,0,0);
        g.globalAlpha=.84-.08*j;
        g.drawImage(tuft,-97,-205-j*16,432+j*12,211+j*16);
        g.restore();
      }
    }
    function framePose(t){
      const u=latest(t,'frame')/(m?1.32:1),s=ease(u/.18)*exp(-2.55*max(0,u-.21));
      let dir=1;
      for(let i=taps.length-1;i>=0;i--)if(taps[i].kind==='frame'){dir=taps[i].x<cx?-1:1;break;}
      // Sway about the contact line. Points on this edge stay on the desk.
      return {skew:s*(m?.082:.063)*dir*cos(9.6*(u-.21)),s,u};
    }
    function transformFrame(g,t){
      const {skew,s}=framePose(t);
      g.translate(bx,by-bw*cfg.slope/2);
      g.transform(1,cfg.slope,0,1,0,0);
      g.translate(0,bh);g.transform(1,0,-skew,1-.034*s,0,0);g.translate(0,-bh);
    }
    function framing(g,t,p,budget){
      const wind=windAt(t),evening=daylight(t);
      wipe(g);g.save();transformFrame(g,t);
      g.drawImage(sprite.frame,0,0,bw,bh);
      // The brass inlay and the whole foot of the frame also respond when
      // pressure is applied right at the stationary hinge.
      const f=framePose(t);
      if(f.u<1.16){
        g.save();g.globalCompositeOperation='source-atop';
        g.globalAlpha=ease(f.u/.12)*ease((1.16-f.u)/.94);
        g.fillStyle='rgba(255,176,76,.26)';g.fillRect(0,0,bw,bh);
        g.strokeStyle='#fff1b2';g.lineWidth=m?4.7:3.1;
        g.strokeRect(bw*.061,bh*.076,bw*.896,bh*.852);
        const p=taps.slice().reverse().find(p=>p.kind==='frame');
        streak(g,p.x-bx+(f.u-.24)*bw*.82,0,.21*bw,bh,.51*f.s);
        g.restore();
      }
      const x=px-bx,y=py-by;
      g.save();g.translate(x,y);g.beginPath();g.rect(0,0,pw,ph);g.clip();
      g.scale(pw/1000,ph/500);
      terrain(g,t,p,wind,budget);
      const glowX=964+p.sweep*29;
      g.fillStyle=ramp(g.createLinearGradient(0,0,0,500),[
        [0,'#993e50b5'],[.31,'#ff8359b9'],[.48,'#ffbc6355'],[.78,'#80323a66'],[1,'#2b112d88']]);
      g.globalAlpha=.74*evening;g.fillRect(0,0,1000,500);g.globalAlpha=1;
      walk(g,t,p,wind);
      foreground(g,t,p,wind,budget);
      spot(g,sun,glowX,194+4*p.b,357,242,.6+.29*evening);
      // Keep the last sunlight behind the figures and retain deep navy shadows.
      if(evening>.001){
        g.fillStyle=ramp(g.createLinearGradient(0,25,0,500),[
          [0,'#ffa86633'],[.46,'#f47b4148'],[.79,'#7a2a1e39'],[1,'#32142a4e']]);
        g.globalAlpha=.75*evening;g.fillRect(0,0,1000,500);g.globalAlpha=1;
      }
      g.fillStyle=ramp(g.createLinearGradient(0,0,0,500),[
        [0,'#301c1680'],[.032,'#402e1900'],[.85,'#160d0700'],[1,'#12080b4d']]);
      g.fillRect(0,0,1000,500);
      g.restore();
      // The moving window reflection stops at the inside edge of the brass.
      const u=mod(t+.41,7.91)/2.68;
      g.beginPath();g.rect(bw*.075,bh*.10,bw*.865,bh*.796);g.clip();
      for(const v of [u,f.u/1.05]){
        if(v>=1)continue;
        const l=bw*(1.61*v-.45);
        g.globalAlpha=(v===u?.1:.2)*ease(7*v)*ease(7-7*v);
        g.fillStyle=ramp(g.createLinearGradient(l,0,l+.43*bw,bh*.34),[
          [0,'#fff6d600'],[.32,'#fff9ea66'],[.39,'#fffaedf4'],[.54,'#fffefcd4'],
          [.55,'#fff8ea10'],[.58,'#fffefaf8'],[.62,'#fffdf8df'],[1,'#fffbed00']]);
        g.fillRect(0,0,bw,bh);
      }
      g.restore();
    }

    // Keep the original cover, foil, lettering and the thin pen bevel clear,
    // including the low-resolution sunlight layer's bilinear footprint.
    const protect=surface(sky.canvas.width,sky.canvas.height);
    protect.scale(protect.canvas.width/w,protect.canvas.height/h);
    for(const name of ['book','type','pen']){
      for(const dx of [-3,-1,0,1,3])for(const dy of [-3,-1,0,1,3])mask(protect,name,'source-over',dx,dy);
    }

    function light(t){
      const g=sky;wipe(g);
      const shift=86*sin(t*.56)+17*sin(t*1.36),mid=(m?945:1565)+shift;
      g.fillStyle=ramp(g.createLinearGradient(mid-612,54,mid+396,573),[
        [0,'#8d695400'],[.25,'#94665700'],[.4,'#7a545217'],[.5,'#fff3cb55'],
        [.63,'#fffbe911'],[.72,'#6e4f4d18'],[.86,'#fff2ba24'],[1,'#fff5b000']]);
      g.fillRect(0,0,w,h);
      // A slowly drifting jamb and a shallow band of light along the desk.
      const axis=(m?1110:1640)+shift;
      g.fillStyle=ramp(g.createLinearGradient(axis-535,68,axis+415,511),[
        [0,'#fff4db00'],[.18,'#fff9e200'],[.32,'#fff8da55'],[.39,'#51403419'],
        [.46,'#fff1ce16'],[.75,'#fff7ee00'],[1,'#fff7ef00']]);
      g.fillRect(0,0,w,h);
      spot(g,warm,(m?236:616)+197*sin(.48*t-.86),m?754:617,373,108,.21);
      spot(g,afterglow,bx+bw*.59,by+bh+15,bw*.65,80,.19+.22*daylight(t));
      g.save();g.resetTransform();g.globalCompositeOperation='destination-out';
      g.drawImage(protect.canvas,0,0);g.restore();
    }

    // Lens and release coordinates are in the 720 × 442 source plate.
    const [camX,camY,camW,camH]=cfg.camera;
    const optics=patch(camX-4,camY-4,camW+8,camH+8);
    optics.translate(camX,camY);optics.scale(camW/720,camH/442);
    // Keep the window above the blades without copying the old aperture.
    const reflection=surface(209,199);
    reflection.drawImage(sprite.camera,-367,-186,720,442);
    reflection.globalCompositeOperation='destination-in';
    reflection.fillStyle=ramp(reflection.createRadialGradient(85,92,18,85,92,72),
      [[0,'#0000'],[.3,'#0001'],[.68,'#0007'],[1,'#000']]);
    reflection.fillRect(0,0,209,199);
    const exposure=glow([[0,'#fffef7'],[.21,'#fff8d9f8'],[.51,'#ffdfa8be'],[.81,'#ffb85d50'],[1,'#ffa95600']],128);
    function camera(t){
      const g=optics,img=sprite.camera,u=latest(t,'camera')/(m?1.24:1);
      const down=ease(u/.10)*ease((.49-u)/.19);
      const closed=ease(u/.16)*ease((.64-u)/.35);
      const flash=ease((u-.11)/.12)*ease((.78-u)/.48);
      wipe(g);g.save();
      // Keep the base of the camera on the table as the shutter travels.
      g.translate(0,6*down);g.scale(1,1-6*down/434);
      g.drawImage(img,0,0,720,442);
      if(down>.001){
        const sx=img.width/720,sy=img.height/442;
        g.clearRect(188,26,56,22);
        g.drawImage(img,188*sx,26*sy,56*sx,22*sy,188,26+13*down,56,22);
      }
      g.beginPath();g.ellipse(473,282,83,87,0,0,tau);g.clip();
      // Shift the reflected image under the stationary front rim.
      const dx=-6-8*sin(t*.69),dy=7+4*sin(t*.93)-2*down;
      g.fillStyle='#131417';g.fillRect(388,193,172,180);
      g.save();g.translate(455,280);g.scale(.95,1);
      const r=1.3+(24+12*sin(t*1.48+.50))*(1-closed);
      const step=tau/8,z=.41421*r,a=Math.acos(r/57);
      g.rotate(.018*r-.27);
      g.fillStyle='#070a0f';g.beginPath();g.arc(0,0,57,0,tau);g.fill();
      // The straight leading edges meet at an octagonal pupil.
      const steel=ramp(g.createLinearGradient(0,-56,0,56),[
        [0,'#393432'],[.42,'#3e4240'],[.76,'#242d31'],[1,'#171e24']]);
      for(let j=0;j<8;j++){
        g.beginPath();g.moveTo(r,-z);g.arc(0,0,57,a,a-step,true);g.closePath();
        g.fillStyle=steel;g.fill();
        g.strokeStyle='#0b11188a';g.lineWidth=1.35;g.stroke();g.rotate(step);
      }
      g.fillStyle=ramp(g.createRadialGradient(0,0,30,0,0,58),[
        [0,'#11141c00'],[.8,'#10233032'],[1,'#101319ab']]);
      g.beginPath();g.arc(0,0,57,0,tau);g.fill();
      g.restore();
      g.drawImage(reflection.canvas,361+dx,180+dy,221,211);
      spot(g,exposure,512+dx,232+dy,42,46,.24+.21*sin(t*1.4));
      if(flash>.001){
        spot(g,exposure,460,276,m?117:97,m?113:95,flash*(m?.86:.78));
        spot(g,exposure,463,275,102,16,flash*.48);
      }
      g.fillStyle=ramp(g.createRadialGradient(473,282,62,473,282,87),[
        [0,'#0d0c0a00'],[1,'#0d0c0ad4']]);
      g.fillRect(388,193,172,180);
      g.restore();
      if(flash>.001){
        g.save();g.globalCompositeOperation='source-atop';
        spot(g,exposure,466,276,330,250,flash*.42);
        spot(g,exposure,466,276,58,58,flash);
        spot(g,exposure,466,276,230,11,flash*.6);
        spot(g,exposure,466,276,7,120,flash*.22);
        g.restore();
      }
    }

    const air=add();
    const glints=['stamp','pen','type','book'].map((name,i)=>{
      const [x,y,x1,y1]=i===2?cfg.ink:cfg[name];
      return {name,g:patch(x,y,x1-x,y1-y),x,y,W:x1-x,H:y1-y,clear:true};
    });
    function glyph(x,y){
      let best=-1,distance=Infinity;
      for(let i=0;i<letters.length;i++){
        const [l,u,r,v]=letters[i],dx=max(0,l-x,x-r),dy=max(0,u-y,y-v);
        if(dx<(m?22:14)&&dy<(i>=14?35:(m?19:14))&&dx*dx+dy*dy<distance){
          best=i;distance=dx*dx+dy*dy;
        }
      }
      return best;
    }
    const within=(x,y,[l,u,a,b],pad=0)=>x>l-pad&&x<a+pad&&y>u-pad&&y<b+pad;
    function brush(t,x,y,touch,start){
      if(start)trail=[{t:start.t,x:start.u,y:start.v,vx:0,vy:0,magnitude:0}];
      const prev=trail[trail.length-1];
      const dt=prev?t-prev.t:0,dist=prev?hypot(x-prev.x,y-prev.y):0;
      if(prev&&dt<.023&&dist<20)return;
      const linked=prev&&(start||dt<.19);
      const vx=linked?(x-prev.x)/max(1,dist):0,vy=linked?(y-prev.y)/max(1,dist):0;
      const magnitude=linked?clamp(dist/(max(.018,dt)*(touch?1030:1690))):0;
      trail.push({x,y,t,vx,vy,magnitude});
      if(trail.length>12)trail.shift();
    }
    function fragments(p,count){
      const random=rng(3781+floor(p.x*13+p.y*79)+serial++*93);
      const edge=cfg.edges[p.letter], [x0,y0]=letters[p.letter];
      for(let i=0;i<count;i++){
        const j=floor(random()*edge.length/2)*2;
        const x=x0+edge[j],y=y0+edge[j+1],q=random();
        loose.push({x,y,t:p.t+random()*.043,vx:(random()-.5)*525*amp,vy:-(112+random()*278)*amp,
          ttl:(.72+.49*random())*(m?1.21:1),size:(3.9+q*4.6)*amp,z:q*6.28,chip:i%3});
      }
      if(loose.length>57)loose.splice(0,loose.length-57);
    }
    function streak(g,mid,y,wide,h,a){
      g.fillStyle=ramp(g.createLinearGradient(mid-wide,y+h*.5-wide*.29,mid+wide,y+h*.5+wide*.29),[
        [0,'#ffdb8000'],[.29,'#ffdb803b'],[.458,'#fff1b3bb'],[.509,'#fffffbff'],
        [.553,'#fffacfbf'],[.7,'#ffd89455'],[1,'#ffd98000']]);
      g.globalAlpha=clamp(a);g.fillRect(mid-wide-h*.35,y,wide*2+h*.7,h);g.globalAlpha=1;
    }
    function metals(t){
      for(let i=0;i<glints.length;i++){
        const item=glints[i],{name,g,x,y,W,H}=item;
        const words=i===2,target=['book','pen','letter','book'][i];
        const phase=i>=3?10:mod(t-[3.25,1.63,.21][i],[7.63,6.27,8.35][i])/[1.47,1.49,1.78][i];
        const ttl=m?1.79:1.29,active=taps.filter(p=>p.kind===target&&t-p.t<ttl);
        if(phase>1&&!active.length&&item.clear)continue;
        wipe(g);item.clear=true;
        if(phase<=1&&!active.length){
          const l=words?letters[14][0]:x,top=words?letters[14][1]-4:y;
          g.save();g.beginPath();g.rect(l,top,x+W-l,y+H-top);g.clip();
          streak(g,l+(x+W-l)*(1.58*phase-.29),top,(x+W-l)*.27,y+H-top,
            (words?.39:.71)*ease(phase*6)*ease((1-phase)*6));
          g.restore();item.clear=false;
        }
        for(const p of active){
          const u=(t-p.t)/ttl, a=ease(u/.068)*ease((1-u)*1.34);
          if(words){
            if(shed[p.letter]!==p.t)continue;
            const [l,b,r,d]=letters[p.letter],gold=p.letter>=14;
            g.save();g.beginPath();g.rect(l,b,r-l,d-b);g.clip();
            g.fillStyle=gold?(m?'#7d4c08':'#855209'):(m?'#004685':'#093970');g.globalAlpha=a*(m?1:.96);
            g.fillRect(l,b,r-l,d-b);
            streak(g,l+(r-l)*(u*2.02-.025),b,max(14,(r-l)*.24),d-b,a*(m?.42:.34));
            g.restore();
          }else if(i!==0&&p===active[active.length-1]){
            const at=p.x+.29*(p.y-y-H*.5);
            const dir=p.x<x+W*.5?1:-1;
            const first=at-dir*min(197,W*.4),last=x+W*(dir>0?1.25:-.25);
            const u0=.28/ttl;
            const mid=u<u0?first+(at-first)*u/u0:at+(last-at)*ease((u-u0)/(1-u0)*1.31);
            if(i===3){
              streak(g,mid,y,96*amp,H,(m?.53:.41)*a);
              mask(g,'stamp');
            }else{
              g.fillStyle='#8a5c10';g.globalAlpha=(m?.58:.5)*a;
              g.fillRect(x,y,W,H);g.globalAlpha=1;
              streak(g,mid,y,W*.16,H,a*.78);
              spot(g,shine,p.x,p.y,32,28,a*.24);
            }
          }
          item.clear=false;
        }
        if(!item.clear)mask(g,name,'destination-in');
      }
    }
    function snippets(t,budget){
      loose=loose.filter(p=>t-p.t<p.ttl);
      for(let j=loose.length-1;j>=max(0,loose.length-49*budget);j--){
        const p=loose[j],u=t-p.t;
        if(u<0)continue;
        const a=ease((1-u/p.ttl)*1.95),travel=(1-exp(-1.7*u))/1.7;
        const x=p.x+travel*p.vx+13*sin(u*4),y=p.y+p.vy*travel+293*u*u;
        if(within(x,y,[bx,by,bx+bw,by+bh],26)||within(x,y,[camX,camY,camX+camW,camY+camH],12)||within(x,y,book,15)||within(x,y,cfg.pen,13)||y>cfg.ink[3]+42)continue;
        const z=p.size*(1-.36*u);
        {
          air.save();air.translate(x,y);air.rotate(7*u+p.z);air.scale(z,z*(.39+.62*abs(cos(11*u+p.z))));
          air.globalAlpha=a;
          air.fillStyle=p.chip===1?'#b87232':'#eeb36e';
          air.beginPath();air.moveTo(-.82,-.44);air.lineTo(.43,-.53);air.lineTo(.82,.37);
          air.lineTo(-.33,.53);air.closePath();air.fill();
          air.fillStyle='#ffe5b5';air.fillRect(-.45,-.37,.88,.22);air.restore();
        }
      }
    }
    function gust(g,x,y,angle,length,spread,strength){
      if(strength<.01||length<1)return;
      g.save();g.translate(x,y);g.rotate(angle);
      for(let j=-1;j<=1;j++){
        const len=length*(j===1?.66:j===-1?.93:1),z=j*spread;
        const l=-len*.51+j*8,W=(j?4.8:8)*amp;
        const grad=ramp(g.createLinearGradient(l,0,l+len,0),[
          [0,'#fff3c300'],[.32,'#fff8d484'],[.56,'#ffffff'],[.79,'#fffdf3bf'],[1,'#fffaf000']]);
        g.beginPath();g.moveTo(l,z*.61);
        g.bezierCurveTo(l+len*.28,z*.32-len*.16-W,l+len*.68,z*1.37+len*.19-W,l+len,z*.97);
        g.bezierCurveTo(l+len*.68,z*1.37+len*.19+W,l+len*.28,z*.32-len*.16+W,l,z*.61);
        g.globalAlpha=clamp(strength)*(j?.42:.62);g.fillStyle=grad;g.fill();
      }
      g.restore();
    }
    let hasWind=false;
    function airInput(t,budget){
      const g=gusts;
      if(hasWind)wipe(g);
      hasWind=false;
      for(const p of taps.slice(-5)){
        const u=(t-p.t)/(m?1.4:1.13);
        if(u>=1||p.kind!=='wall')continue;
        const a=ease(u/.09)*ease(1-u);
        const {x,y}=p,scale=min(1,max(.35,min(y,h-y)/(75*amp)));
        const direction=x<cx?1:-1;
        const length=(96+177*u)*amp*scale;
        const r=length*.45,rx=min(w-r*.8,max(r*.8,x+direction*u*57));
        const ry=min(h-r*.55,max(r*.55,y));
        spot(g,breeze,rx,ry,r*1.43,r*.71,.42*a);
        gust(g,rx,ry,.06*direction,length,r*.32,a);
        if(budget>.55){
          const f=ease(u*1.7),v=sin(f*PI);
          gust(g,x+(cx-x)*f,y+(cy-y)*f-23*v,Math.atan2(cy-y,cx-x),140*amp,12*amp,v*a);
        }
        hasWind=true;
      }
      for(let i=max(1,trail.length-Math.round(4*budget));i<trail.length;i++){
        const p=trail[i],u=t-p.t;if(!p.magnitude)continue;
        const q=p.magnitude*amp,v=u*q*185;
        gust(g,p.x+p.vx*v,p.y+p.vy*v,Math.atan2(p.vy,p.vx),64+159*q,11+12*q,
          ease(1-u/.61)*(.44+q*.59)/(trail.length-i));
        hasWind=true;
      }
      if(hasWind){mask(g,'type');mask(g,'book');mask(g,'pen');}
    }

    const breeze=glow([[0,'#ffd574b5'],[.44,'#ffcc7391'],[.68,'#ffdf9844'],[1,'#fffdeb00']]);
    function locate(t,x,y){
      const letter=glyph(x,y);
      if(letter>=0)return {kind:'letter',letter};
      if(inside(x,y,cfg.spine))return {kind:'book'};
      if(segment(x,y,...cfg.tip)<(m?42:36))return {kind:'pen'};
      if(within(x,y,[camX,camY,camX+camW,camY+camH],9))return {kind:'camera'};
      const f=framePose(t),v=bh+(y-by-bh-(x-bx-bw*.5)*cfg.slope)/(1-.034*f.s);
      const u=x-bx+f.skew*(v-bh);
      if(within(u,v,[px-bx,py-by,px-bx+pw,py-by+ph])){
        const a=(u+bx-px)*1000/pw,b=(v+by-py)*500/ph,p=pose(t);
        const X=770+(a-p.x)/(p.scale*(m?.898:1)),Y=970+(b-p.y)/p.scale;
        const person=p.persons.findIndex(({x,dx,dy},i)=>abs(x+dx-X)<(i===0||i===3?149:115)&&Y>heads[i]+dy-30&&Y<1011+dy);
        return {kind:'photo',person};
      }
      if(within(u,v,[0,0,bw,bh],m?16:10))return {kind:'frame'};
      return {kind:'wall'};
    }
    function tap(t,x,y,requested){
      if(requested==='photo'){x=cx;y=cy;}
      const p={x,y,t,...locate(t,x,y)};
      if(p.kind==='letter'){
        const repeat=t-shed[p.letter]<.15;shed[p.letter]=t;
        fragments(p,repeat?5:m?11:9);
      }
      if(p.kind==='camera')exposureChange(t);
      if(p.kind==='wall')p.delay=min(.36,.025+hypot(cx-x,cy-y)/(m?2260:2910));
      taps.push(p);if(taps.length>24)taps.shift();
      return p.kind;
    }
    let hadChips=false;
    function clear(){
      taps=[];trail=[];loose=[];serial=0;shed.fill(-Infinity);manual=false;season=0;
    }
    function draw(t,budget=1){
      taps=taps.filter(p=>t-p.t<3.7);trail=trail.filter(p=>t-p.t<.69);
      const q=budget*(1-.27*ease((taps.length-6)/8));
      light(t);airInput(t,q);framing(picture,t,pose(t),q);camera(t);
      if(hadChips)wipe(air);
      hadChips=loose.length>0;
      if(hadChips){snippets(t,q);mask(air,'type');}
      metals(t);
    }
    return {draw,layers,w,h,tap,brush,clear,pose,locate,daylight,framePose};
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
      const plates=await Promise.all(['desk-'+k+'.avif','family-'+k+'.webp','mattes-'+k+'.webp'].map(load));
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
    const [u,v]=point(e);down={id:e.pointerId,x:e.clientX,y:e.clientY,u,v,t};
  },{passive:true});
  hero.addEventListener('pointermove',e=>{
    if(!active(e)||!e.isPrimary)return;
    const anchor=down;
    if(down&&hypot(e.clientX-down.x,e.clientY-down.y)<=10)return;
    cancel();
    art.brush(t,...point(e),e.pointerType!=='mouse',anchor);
  },{passive:true});
  hero.addEventListener('pointercancel',cancel);
  hero.addEventListener('pointerleave',cancel);
  hero.addEventListener('pointerup',e=>{
    if(active(e)&&down&&down.id===e.pointerId) {
      if(hypot(e.clientX-down.x,e.clientY-down.y)<=10)art.tap(t,...point(e));
      else art.brush(t,...point(e),e.pointerType!=='mouse',down);
    }
    cancel();
  },{passive:true});
  branch.addEventListener('click',e=>{
    if(active(e)&&e.detail===0)art.tap(t,0,0,'photo');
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
