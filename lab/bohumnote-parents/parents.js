/* 보험노트 | 어버이날 · 호두나무 오르골. No dependencies. */
(() => {
  'use strict';
  const section = document.querySelector('section.bfp-hero--image');
  if (!section || document.querySelector('#bhnw')) return;
  const base = new URL('.', document.currentScript.src);
  const hero = document.createElement('div');
  hero.id = 'bhnw';
  hero.innerHTML = '<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="오르골 태엽 감기"></button>'+
    '<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
  section.appendChild(hero);
  const stage=hero.querySelector('.bhnw-stage'), control=hero.querySelector('.bhnw-control'), branch=hero.querySelector('.bhnw-branch');
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const pc={"w":2172,"h":724,"variant":"D","joints":[[0.7382,0.5939,0.3941,0.497],[],[0.7595,0.5426,0.427,0.4543]],"ink":[82,64,1239,351],"underline":[734,341,1221,351],"letters":[[83,67,186,162],[190,64,286,173],[297,65,399,173],[430,65,522,173],[532,66,635,173],[639,65,746,173],[746,73,845,161],[852,137,877,177],[86,214,186,322],[185,214,280,320],[288,214,379,321],[415,214,502,322],[514,214,606,321],[612,215,708,321],[732,214,825,321],[830,214,922,321],[928,214,1026,320],[1032,216,1114,321],[1126,216,1220,321],[1217,294,1238,315]],"book":[1386,109,1962,639],"stamp":[1578,220,1816,336],"spine":[1551,111,1939,128,1955,147,1961,197,1842,594,1815,622,1762,638,1407,592,1386,565,1392,533,1543,131],"pen":[1940,250,2113,569],"tip":[1945,567,2092,268],"edges":[[0,80,16,0,28,33,36,19,45,19,56,93,65,47,73,61,85,61,102,80],[1,21,19,21,28,37,36,84,42,21,49,28,58,52,67,95,78,69,94,107],[1,55,21,55,32,88,40,88,47,12,55,61,63,94,71,88,82,42,101,54],[0,77,8,88,15,23,21,9,27,79,33,49,40,26,51,9,79,106,91,106],[1,68,19,55,30,19,38,55,47,68,57,30,65,1,74,29,84,75,102,56],[1,14,13,39,22,35,29,85,36,85,42,34,51,38,61,27,85,0,105,41],[1,86,15,0,25,73,35,36,45,13,55,86,66,13,74,86,84,0,98,76],[0,33,3,5,4,30,6,38,8,37,10,20,13,34,17,1,20,26,24,15],[0,54,18,54,27,41,33,5,40,40,47,75,54,63,65,64,78,70,98,34],[1,50,17,37,25,52,34,4,42,91,50,57,58,43,66,49,78,91,94,91],[1,84,10,86,19,8,25,21,30,73,36,58,42,57,48,71,57,15,67,79],[0,81,10,81,19,8,24,68,29,68,34,81,42,8,52,8,76,106,86,106],[1,21,8,8,15,21,20,38,25,82,32,8,39,8,56,101,70,39,91,46],[1,57,19,46,29,40,37,73,44,30,52,16,59,40,67,78,77,93,94,57],[0,42,22,105,32,3,41,105,48,87,56,27,62,70,70,70,80,53,91,105],[0,73,9,66,16,11,22,24,30,66,42,68,49,55,57,100,77,1,91,105],[1,10,16,28,25,48,33,60,40,22,47,28,54,10,63,73,76,1,97,29],[0,8,8,8,17,78,26,77,35,64,44,63,53,74,64,100,72,103,81,103],[1,79,14,8,23,78,30,8,36,8,43,64,50,17,70,104,83,52,93,45],[0,11,2,4,4,2,6,1,8,1,11,1,13,20,15,2,17,4,20,10]],"box":[845,392,520,294],"tie":[607,550],"bouquet":[[2,370,468,143,-5,210],[0,266,555,183,5,200]],"bow":[200,-0.23],"knot":[110,58],"sprites":{"silhouette":[0,0,520,294],"bow":[528,0,238,208],"stem0":[0,302,518,205],"stem2":[526,302,518,197],"flower0":[0,515,202,196],"tier00":[210,515,202,196],"tier01":[420,515,202,196],"flower2":[630,515,229,196],"tier20":[867,515,229,196],"tier21":[0,719,229,196],"key":[237,719,102,172],"keyEdge":[347,719,102,172],"tine":[457,719,16,110],"flowerShadow0":[481,719,99,97],"flowerShadow2":[588,719,108,97],"bowShadow":[704,719,99,89],"twigShadow0":[811,719,188,84],"twigShadow2":[0,923,188,81]},"masks":{"type":[0,1157,287,82,64,1157,287],"book":[291,576,530,1386,109,576,530],"pen":[825,173,319,1940,250,173,319],"stamp":[1148,238,116,1578,220,238,116]}};
  const mobile={"w":1122,"h":1402,"variant":"F","joints":[[0.7382,0.5939,0.3941,0.497],[],[0.7595,0.5426,0.427,0.4543]],"ink":[63,56,800,458],"underline":[64,449,597,457],"letters":[[65,61,164,149],[169,56,260,159],[267,58,362,159],[387,58,474,160],[482,60,576,160],[580,58,678,160],[678,67,769,148],[775,126,799,165],[69,191,165,293],[164,191,256,292],[264,192,352,293],[386,192,470,293],[483,192,571,293],[577,193,671,292],[65,324,163,429],[167,325,265,430],[272,323,374,429],[379,325,465,430],[479,325,576,430],[576,403,599,426]],"book":[64,742,766,1375],"stamp":[297,870,588,1018],"spine":[315,742,738,765,760,790,763,845,633,1316,582,1367,531,1375,85,1317,63,1290,71,1247,260,759],"pen":[730,980,1057,1239],"tip":[731,1236,1039,999],"edges":[[1,74,19,74,31,87,37,18,45,30,54,44,62,18,68,44,79,74,98,87],[0,10,17,101,26,0,34,0,40,66,47,90,55,10,63,77,74,60,89,101],[1,41,19,58,29,14,37,52,44,88,51,83,59,83,66,83,77,83,94,41],[0,72,8,82,14,22,20,59,25,10,31,70,37,22,48,10,73,100,85,100],[0,52,17,43,26,62,34,1,43,62,52,1,60,51,67,51,77,34,93,62],[0,26,11,15,20,27,26,1,33,27,39,27,46,27,55,66,77,1,96,39],[0,67,10,12,20,12,31,33,41,33,51,12,61,12,68,67,79,67,89,80],[0,31,3,30,4,29,6,2,8,35,10,34,12,33,16,29,19,26,23,15],[0,35,16,52,25,62,32,7,39,7,45,101,53,49,63,61,76,67,95,47],[0,33,16,36,26,48,34,66,43,49,52,87,61,52,73,1,82,72,91,99],[0,71,9,47,17,53,24,68,29,43,34,18,40,80,46,67,54,78,64,73],[0,8,7,8,15,76,20,64,24,8,28,64,32,76,36,76,44,76,52,76],[0,36,6,36,12,20,17,77,22,47,27,76,33,64,40,63,58,94,70,37],[1,53,19,98,29,43,36,82,43,59,51,10,58,74,65,16,76,54,93,43],[0,43,22,75,33,4,41,104,49,58,57,104,63,45,70,75,79,92,96,104],[0,71,9,65,16,11,23,11,30,33,42,12,49,54,56,38,69,98,97,103],[1,22,17,66,25,66,34,93,40,38,47,105,55,105,63,22,79,105,100,38],[0,78,7,9,14,9,21,78,28,64,35,64,42,63,49,76,56,75,85,102],[0,80,12,10,21,80,27,67,33,10,39,23,45,23,51,64,84,53,96,41],[0,8,2,18,4,3,7,21,9,1,11,22,14,1,16,20,19,18,21,8]],"box":[571,350,544,364],"tie":[395,607],"bouquet":[[2,240,547,128,-4,161],[0,124,613,164,3,162]],"bow":[173,-0.26],"knot":[110,58],"sprites":{"silhouette":[0,0,544,364],"bow":[552,0,238,208],"stem0":[0,372,518,205],"stem2":[526,372,518,197],"flower0":[0,585,202,196],"tier00":[210,585,202,196],"tier01":[420,585,202,196],"flower2":[630,585,229,196],"tier20":[867,585,229,196],"tier21":[0,789,229,196],"key":[237,789,102,172],"keyEdge":[347,789,102,172],"tine":[457,789,16,110],"flowerShadow0":[481,789,99,97],"flowerShadow2":[588,789,108,97],"bowShadow":[704,789,99,89],"twigShadow0":[811,789,188,84],"twigShadow2":[0,993,188,81]},"masks":{"type":[0,737,402,63,56,737,402],"book":[406,702,633,64,742,702,633],"pen":[1043,327,259,730,980,327,259],"stamp":[1306,291,148,297,870,291,148]}};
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

    const [bx,by,bw,bh]=cfg.box,sx=bw/1536,sy=bh/1024;
    const sky=add(0,0,w,h,.42), gusts=add(0,0,w,h,.63),
          casting=patch(bx-205,by-196,bw+350,bh+286,.68),
          caseLight=patch(bx,by,bw,bh), gears=patch(bx,by,bw,bh),
          drum=patch(bx,by,bw,bh), comb=patch(bx,by,bw,bh),
          key=patch(bx,by,bw,bh), bloomShade=patch(0,m?365:278,m?680:957,m?499:446,.55),
          bot=patch(0,m?365:278,m?680:957,m?499:446),air=add();
    const scale=m?1.24:1;
    for(const ctx of [caseLight,gears,drum,comb,key]){
      ctx.translate(bx,by);ctx.scale(sx,sy);
    }
    const honey=glow([[0,'#fffcd6'],[.14,'#ffe29e'],[.41,'#ffc75d88'],[1,'#ffa83000']]);
    const kernel=glow([[0,'#fffde9'],[.33,'#fff2baed'],[.67,'#ffcf6990'],[1,'#ffb43900']]);
    function objectMask(g,op='destination-out'){
      g.save();g.globalCompositeOperation=op;g.drawImage(sprite.silhouette,bx,by,bw,bh);g.restore();
    }

    // Keep the original cover, foil, lettering and the thin pen bevel clear,
    // including the low-resolution sunlight layer's bilinear footprint.
    const protect=surface(sky.canvas.width,sky.canvas.height);
    protect.scale(protect.canvas.width/w,protect.canvas.height/h);
    for(const name of ['book','type','pen']){
      for(const dx of [-2,0,2])for(const dy of [-2,0,2])mask(protect,name,'source-over',dx,dy);
    }
    protect.drawImage(sprite.silhouette,bx,by,bw,bh);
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
      // A diffuse, second projection at the illuminated window reveal.
      // Keep the wall quiet above the typography.
      for(let i=0;i<2;i++){
        const k=i?2:0,a=t*(i?.87:1.04)+2*i;
        const x=(m?957:1446)+i*(m?158:122)+14*cos(a)+.09*shift;
        const y=(m?198:109)-i*94+8*sin(a);
        g.save();g.translate(x,y);g.rotate(.89-.33*i+.06*sin(a*.78));
        g.globalAlpha=i?.095:.078;
        g.drawImage(sprite['twigShadow'+k],6,-98,496,197);
        g.drawImage(sprite['flowerShadow'+k],-125,-99,249,198);
        g.restore();
      }
      g.save();g.resetTransform();g.globalCompositeOperation='destination-out';
      g.drawImage(protect.canvas,0,0);g.restore();
    }

    // All mechanical coordinates are in the 1536 x 1024 camera plate.
    // Retain angular position, even if the user winds again mid-acceleration.
    let wound=-99,offset=0,keyOffset=0;
    const omega=1.9,run=m?1.59:1.28,travel=m?5.24:4.19;
    const rotation=t=>t*omega+offset+travel*ease((t-wound)/run);
    const winding=t=>rotation(t)*.8+keyOffset+tau*1.93*ease((t-wound)/(run*.71));
    function crank(t){
      const pos=rotation(t),turn=winding(t);
      offset=pos-omega*t;keyOffset=turn-.8*pos;wound=t;
    }
    function resetClock(){wound=-99;offset=-travel;keyOffset=.24-1.93*tau;}
    resetClock();
    // A cylindrical cam with staggered pin tracks. Project the radius
    // and pin height onto the camera plane, including the axle's yaw.
    const seed=rng(811), tracks=[];
    for(let i=0;i<51;i++){
      const tip=420+13.92*i-.0129*i*i;
      const root=376+14.10*i-.0128*i*i;
      const phases=[],n=i%4===0?4:3;
      for(let j=0;j<n;j++)phases.push(tau*j/n+floor(i/7)*1.94+(i%7)*.29+seed()*.29);
      tracks.push({tip,root,phases});
    }
    function metalPin(){
      const g=surface(40,42);
      spot(g,shadow,16,27,16,10,1);
      g.beginPath();g.ellipse(20,21,10,10,0,0,tau);
      g.fillStyle=ramp(g.createLinearGradient(13,29,25,13),[[0,'#371803'],[.32,'#74350c'],[.54,'#bf7528'],[.8,'#ffdd7c'],[1,'#fffbde']]);g.fill();
      spot(g,shine,24,16,7,6,.96);return g.canvas;
    }
    const pin=metalPin();
    const tints=[sprite.tine];
    for(const col of ['#53392b','#ffcb65','#fff6cb']){
      const g=surface(16,110);g.drawImage(sprite.tine,0,0);tint(g,col);tints.push(g.canvas);
    }
    function pluck(g,i,h,q){
      const {tip,root}=tracks[i],lift=h*16*q;
      const y=554+.133*(tip-430)-lift,x=tip+lift*.26;
      const dy=647+.122*(root-430)-y,dx=root-x;
      g.save();g.transform(1,.133,dx/110,dy/110,x,y);
      if(h>.04){
        g.globalAlpha=.75;g.drawImage(tints[1],-11,6,12,109);
      }
      g.globalAlpha=1;g.drawImage(tints[0],-6,0,12,110);
      if(h>.01){
        g.globalAlpha=clamp(h);g.drawImage(tints[2],-6,0,12,110);
        g.globalAlpha=clamp(h*1.16);g.drawImage(tints[3],0,0,16,30,-6,0,12,30);
      }
      g.restore();
      if(h>.04){
        spot(g,honey,x,y,39*q,32*q,.8*h);spot(g,shine,x,y,16*q,12*q,h);
      }
    }
    function barrel(t,theta,boost,budget){
      const g=drum;wipe(g);wipe(comb);
      // The specular lobe stays near the sun. Fine reflected bands track
      // the rotating polished surface, behind the pins and the comb.
      g.save();g.transform(1,.133,-.24,1,763,559);
      g.beginPath();g.rect(-323,-73,648,120);g.clip();
      const band=33*sin(theta*1.9)-8;
      g.fillStyle=ramp(g.createLinearGradient(0,band-33,0,band+31),[
        [0,'#ad5d0b00'],[.29,'#b16b0f29'],[.54,'#fffbd356'],[.68,'#fffded99'],[1,'#f9c45100']]);
      g.fillRect(-333,-75,667,123);
      const streakX=257*sin(.89*theta-.66);
      spot(g,honey,streakX,-7,119,58,.61+boost*.34);
      spot(g,shine,streakX,-11,74,14,.84);
      g.restore();
      const now=(t-wound)/scale;
      for(let i=0;i<tracks.length;i++){
        const {tip,phases}=tracks[i];
        let hit=0;
        for(const phase of phases){
          const a=mod(theta+phase+PI,tau)-PI;
          // Contact at angle .568. Only this tine reacts to the passing pin.
          const d=a-.568;
          if(d>-.12&&d<.265)hit=max(hit,ease((d+.12)/.127)*exp(-max(0,d)*9)*(.78+.22*cos(51*d)));
          if(a< -1.63||a>.69)continue;
          const r=sin(a),z=cos(a);
          const x=tip+(z-.843)*17+(.535-r)*14;
          const y=514+.133*(x-430)+73*r;
          const l=clamp((a+1.63)*10),R=10.6+2.7*z;
          g.globalAlpha=l;
          if(abs(r)>.27){
            g.fillStyle=r<0?'#bb853c':'#70501f';
            g.fillRect(x-3.7,y+min(0,r*6),7.5,abs(r)*7);
          }
          g.drawImage(pin,x-R,y+r*5-R*(.71+.31*z),R*2.12,R*(1.48+.64*z));g.globalAlpha=1;
          if(z>.55)spot(g,shine,x+1.7,y-2+6*r,6.3,5.6,(.49+.5*cos(a*2.8))*l);
        }
        const dt=now-.043-.011*i;
        if(dt>=0&&dt<.32)hit=max(hit,1.6*ease(dt/.046)*ease(1-dt/.32));
        pluck(comb,i,hit,1+.34*boost);
      }
    }
    // Roll the visible teeth over the upper and lower tangents. The
    // smaller pinion is driven in reverse, at the 36:15 pitch ratio.
    function wheel(g,x,y,r,wide,count,theta){
      g.save();g.translate(x,y);
      const angle=tau/count,stops=['#8c501a','#bf7626','#f4c268','#ffecaf','#ce8331','#9a5819'];
      for(let i=0;i<count;i++){
        const q=mod(theta+i*angle+PI,tau)-PI;
        if(abs(q)>1.55)continue;
        const v=sin(q),u=cos(q),px=r*(-.31*u-.28*v),py=r*(v-.12*u);
        const size=r*angle*(.31+.69*u);
        const hue=floor(clamp((v+1)*.5)*5.98);
        g.save();g.translate(px,py);g.transform(1,.133,-.18,1,0,0);
        g.fillStyle='#5b310e';g.fillRect(-wide*.66,-size*.49,wide,size*.97);
        g.fillStyle=stops[hue];g.fillRect(-wide*.68,-size*.56,wide,size*.64);
        g.fillStyle='#ffe7a0';g.fillRect(-wide*.68,-size*.56,wide,max(1.4,size*.19));
        g.restore();
      }
      g.restore();
    }
    function clockwork(theta,phi,pulse){
      wipe(gears);wipe(key);
      wheel(gears,353,502,84,33,36,theta);
      wheel(gears,306,602,34.5,24,15,-theta*36/15+.18);
      const f=cos(phi),r=sin(phi);
      // A real key turns about its shaft. Its two wings trade places
      // through a foreshortened edge, with a separate dark brass bevel.
      const dx=.41*r,dy=f+.36*r,edgeX=.41*f,edgeY=-r+.36*f;
      const depth=dy-.10*dx,side=depth>0?1:-1;
      key.save();key.translate(1343,687);
      // Solid brass connecting the two projected faces. This solid edge
      // is visible even at the precise instant the face is edge-on.
      const e=edgeX*10*side,F=edgeY*10*side;
      const P=(x,y,k=0)=>[x+y*dx+k*e,x*.10+y*dy+k*F];
      if(abs(depth)<.39){
        const a=P(48,-96),b=P(48,96);
        key.save();key.translate(...a);key.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));
        key.fillStyle=ramp(key.createLinearGradient(0,-12,0,12),[[0,'#7c400b'],[.35,'#fee7a5'],[.53,'#dcac54'],[1,'#75401a']]);
        key.beginPath();key.rect(-8,-10,hypot(b[0]-a[0],b[1]-a[1])+16,20);key.fill();key.restore();
      }
      if(abs(depth)>.043){
        for(let j=0;j<=7;j++){
          const l=2*j/7-1;
          key.save();key.translate(l*e,l*F);key.transform(1,.024,dx,dy,0,0);
          key.drawImage(j<7?sprite.keyEdge:sprite.key,-26,-123,143,241);key.restore();
        }
      }
      const boss=ramp(key.createLinearGradient(-15,-26,4,28),[[0,'#763706'],[.24,'#fff1ba'],[.51,'#c18d3e'],[.77,'#64300c'],[1,'#e3b465']]);
      key.fillStyle=boss;key.beginPath();key.ellipse(1,-1,16,28,.11,0,tau);key.fill();
      spot(key,honey,10,0,49,45,pulse*.55);
      spot(key,shine,56+79*dx,5+79*dy,24,13,.56+.4*r);
      key.restore();
    }
    function glimmer(t,theta,pulse,budget){
      const g=caseLight;wipe(g);wipe(casting);
      const q=theta*.82,env=1+pulse*.77*scale;
      g.save();g.beginPath();g.moveTo(308,59);g.lineTo(1314,167);g.lineTo(1260,467);g.lineTo(305,344);g.closePath();g.clip();
      const mid=780+315*sin(q-.82);
      spot(g,honey,mid,268+.115*(mid-815),368*env,166*env,.23+.41*pulse);
      for(let j=0;j<11;j++){
        const a=q*(.56+j%3*.12)+j*2.4;
        const x=810+(295+114*sin(j*4.6))*cos(a);
        const y=251+.125*(x-795)+(49+j%5*15)*sin(a+j*.37);
        const brightness=.10+.78*(.5+.5*sin(a*2.76+j*12.44))**2;
        const r=(12+7*(j%3))*env;
        const strength=brightness*clamp(11*budget-j);
        if(strength<.04)continue;
        spot(g,honey,x,y,r*2.5,r*1.8,strength*.61);
        spot(g,kernel,x,y,r*1.1,r*.75,strength*(.82+pulse*.44));
      }
      g.restore();
      if(pulse>.006){
        // Follow wood, metal and silk. No haze outside the case.
        g.save();g.globalAlpha=pulse*.27;g.fillStyle='#8a350d';g.fillRect(0,0,1536,1024);
        streak(g,1630*clamp((t-wound)/(.7*scale))-25,0,330,1024,pulse*.53);
        g.globalCompositeOperation='destination-in';g.drawImage(sprite.silhouette,0,0,1536,1024);g.restore();
      }
      // A short orbit of reflected sun on the desk and the near wall.
      // Geometrically exclude the silhouette and all original lettering.
      const c=casting;
      for(let i=0;i<9;i++){
        const a=q*.73+i*2.22,r=14+5*sin(i*23);
        const x=bx+bw*(.41+(.54+.12*sin(i*1.27))*cos(a));
        const y=by+bh*(.54+.507*sin(a))+17*sin(a*2+i*.77);
        const strength=(.17+.76*(.5+.5*sin(3*a+i))**2)*clamp(9*budget-i);
        if(strength<.04)continue;
        if(y<by+bh*.72)continue;
        spot(c,honey,x,y,r*5.2*env,r*1.15*env,(.2+.3*pulse)*strength);
        
      }
      objectMask(c);
      c.save();c.globalCompositeOperation='destination-out';c.fillStyle='#000';
      c.fillRect(0,0,cfg.ink[2]+21,cfg.ink[3]+17);c.restore();
      mask(c,'type');mask(c,'book');mask(c,'pen');
    }
    function music(t,budget){
      const u=(t-wound)/scale,pulse=ease(u/.085)*ease(1-u/1.27);
      const theta=rotation(t);
      glimmer(t,theta,pulse,budget);
      barrel(t,theta,pulse,budget);clockwork(theta,winding(t),pulse);
    }

    function wind(t){
      let x=0,y=0;
      for(const p of trail){
        const z=p.magnitude*impulse(t-p.t)*2;
        x+=z*p.vx;y+=z*p.vy;
      }
      for(const p of taps){
        if(p.kind!=='wall')continue;
        const u=t-p.t-p.delay;
        if(u>=0){
          const wave=impulse(u)*cos(5.8*u-.84);
          x+=4*wave*(p.x>cx?-1:1);y+=wave*(p.y>cy?-1:1);
        }
      }
      return {x:Math.tanh(x),y:Math.tanh(y)};
    }
    // The tied end is the common pivot. Keep the stalk through each calyx.
    function pose(t){
      const f=wind(t),u=latest(t,'ribbon')/scale;
      const whip=impulse(u)*sin(u*9-.1),gust=scale*(f.x+.26*f.y);
      const tx=cx+6*gust+whip*13,ty=cy+f.y*7*scale-whip*7;
      const flowers=cfg.bouquet.map(([i,x,y,width,j,len])=>{
        let hit=0,press=0,tilt=0;
        for(const p of taps){
          const v=(t-p.t)/scale;
          if(p.kind!=='carnation'||p.index!==i||v<0)continue;
          press+=ease(v/.068)*ease(1-(v-.068)/.138);
          const r=ease((v-.064)/.17)*exp(-1.68*max(0,v-.23));
          hit+=r*(.67+.33*cos(8.3*(v-.23)));
          tilt+=r*cos((v-.24)*6.9)*p.dir;
        }
        hit=limit(hit,1.28);press=limit(press,1.2);tilt=limit(tilt,1.4);
        const a=1.48*t+1.8*i;
        const life=sin(a)+.37*sin(.85*t-i*2.4);
        const reach=min(m?(i===0?224:179):251,width*(1+.075*life+.36*hit*scale-.21*press));
        // Limit the resting arc as a function of the actual bloom radius,
        // including simultaneous swipes and repeated taps.
        const radius=reach*(i===0?.51:.48);
        const X=max(radius+16,x+11*cos(a*.83+i)+gust*22+tilt*22*scale);
        const y0=y-12*life+1.4*sin(a*1.73)+f.y*scale*12-7*gust+press*10-tilt*14*scale;
        const Y=max(cfg.ink[3]+20+radius,min((m?book[1]:h)-20-radius,y0));
        const angle=Math.atan2(ty+j-Y,tx-X);
        const theta=angle+.105*sin(a*1.08)+.25*tilt+.095*gust-(i===0?.053:.03);
        return {i,x:X,y:Y,d:reach,angle,theta,j,len,life,a,hit,press};
      });
      return {flowers,tx,ty,whip,gust,u};
    }
    function plant(t,state,budget){
      const {flowers,tx,ty,whip,gust,u}=state;
      const g=bot,s=bloomShade;
      wipe(g);wipe(s);
      function shade(img,x,y,width,height,opacity){
        s.globalAlpha=opacity;
        s.drawImage(img,x,y,width,height);
        s.globalAlpha=1;
      }
      for(const p of flowers){
        const {i,x,y,d,angle,j,len}=p,twig=sprite['stem'+i],joint=cfg.joints[i];
        const size=hypot(tx-x,ty+j-y),anchor=d*(joint[0]-.56);
        const curve=6*sin(p.a-.82)+p.hit*14+gust*6;
        const length=size-anchor+len,hh=twig.height*d/195;
        for(const ctx of [g,s]){
          ctx.save();ctx.translate(x-(ctx===s?7:0),y+(ctx===s?9:0));
          ctx.rotate(angle);
          const h0=hh*joint[1];
          const sh=ctx===s,stem=sh?sprite['twigShadow'+i]:twig;
          const margin=sh?24:0,split=size-anchor;
          const delta=Math.atan2(sin(angle*2),cos(angle*2))/2;
          const slope=Math.tan((i===0?-.052:i===2?.14:.08)-delta*.86);
          const V=hh/twig.height,U=length/twig.width;
          ctx.globalAlpha=sh?.42:1;
          const drawPart=(l,r,offset,gradient)=>{
            const ratio=stem.width/(twig.width+margin*2),px=((l-anchor)/U+margin)*ratio;
            ctx.save();ctx.translate(l,offset);ctx.transform(1,gradient,0,1,0,0);
            ctx.drawImage(stem,px,0,(r-l)/U*ratio,stem.height,0,-h0-V*margin,r-l,hh+2*margin*V);ctx.restore();
          };
          const bend=t=>curve*4*t*(1-t);
          const n=sh?1:budget<.7?4:8;
          for(let k=0;k<n;k++){
            const dx=split/n,dy=bend(k/n),gradient=(bend((k+1)/n)-dy)/dx;
            const extra=k?.68:U*margin;
            drawPart(anchor+k*dx-extra,anchor+(k+1)*dx+.7,dy-gradient*extra,gradient);
          }
          drawPart(size-.5,size+len+U*margin,0,slope);
          ctx.restore();
        }
      }
      for(const p of flowers){
        const {i,x,y,d,theta,life,a,hit,press}=p,im=sprite['flower'+i];
        const H=d*im.height/im.width,pad=48*d/im.width;
        s.save();s.translate(x-9,y+13+life*2);s.rotate(theta);
        shade(sprite['flowerShadow'+i],-d*.5-pad,-H*.5-pad,d+2*pad,H+2*pad,.26);
        s.translate(8,-7);shade(sprite['flowerShadow'+i],-d*.5-pad,-H*.5-pad,d+2*pad,H+2*pad,.3);
        s.restore();
        g.save();g.translate(x,y);g.rotate(theta);g.scale(1,1-.1*press-.02*life);
        g.drawImage(im,-d/2,-H/2,d,H);
        const [,,px,py]=cfg.joints[i];
        g.translate((px-.5)*d,(py-.5)*H);
        for(let k=0;k<2;k++){
          const bloom=1-(.044+.028*k)*life+.023*sin(a-.9-k*.87)-hit*(.129+.038*k)*scale+.086*press;
          g.save();g.rotate((1+k)*(.035*sin(a-.68*k)+.067*hit));g.scale(bloom,bloom);
          g.drawImage(sprite['tier'+i+k],-px*d,-py*H,d,H);g.restore();
        }
        g.restore();
      }
      const [width,turn]=cfg.bow,[kx,ky]=cfg.knot;
      const silk=sprite.bow,zoom=width/silk.width, flutter=sin(t*1.93-.7);
      const tilt=turn+.09*flutter+whip*.62*scale+gust*.23;
      function flow(k,v){
        const z=max(0,u-v*.19);
        return (v*v*(3-2*v))*(25*sin(t*2.3-v*2.8+k*.94)+92*scale*impulse(z)*sin(z*10+.37*k)+gust*32+8*flutter);
      }
      const ax=zoom*(1+.24*whip),ay=zoom*(1+.2*whip);
      const end=(k,x,y,v)=>(x+flow(k,v))*ax*sin(tilt)+y*ay*cos(tilt);
      const low=max(end(0,-80,133,.8),end(1,129,150,1),end(0,-33,133,.8),end(1,87,133,.87));
      const fold=min(1,((m?book[1]:h)-ty-21)/max(1,low));
      for(const ctx of [s,g]){
        ctx.save();ctx.translate(tx-(ctx===s?6:0),ty+(ctx===s?8:0));ctx.scale(1,fold);ctx.rotate(tilt);
        ctx.scale(ax,ay);
        if(ctx===s){
          // Project the free ends on the desk without splicing the soft
          // shadow. The plane shares the same knot, angle and delay.
          const sway=(flow(0,.89)+flow(1,.89))*.0032;
          ctx.transform(1,0,sway,1,0,0);
          shade(sprite.bowShadow,-kx-30,-ky-30,silk.width+60,silk.height+60,.5);
        }else{
          ctx.translate(-kx,-ky);
          const slit=77,L=silk.height-slit;
          ctx.drawImage(silk,0,0,silk.width,slit,0,0,silk.width,slit);
          // Sample displaced satin along both hanging bias cuts, with a
          // continuous tangent at the knot. Curvature trails the free ends.
          for(let k=0;k<2;k++){
            const X=k?107:0,W=k?silk.width-X:107;
            for(let y=0;y<L;){
              const l=min(L-y,budget<.7?13:7),dx=flow(k,y/L),dy=flow(k,(y+l)/L);
              ctx.save();ctx.translate(X+dx,y+slit);ctx.transform(1,0,(dy-dx)/l,1,0,0);
              ctx.drawImage(silk,X,y+slit-.65,W,l+1.3,0,-.65,W,l+1.3);ctx.restore();y+=l;
            }
          }
        }
        ctx.restore();
      }
      mask(s,'book');mask(s,'pen');mask(s,'type');
    }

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
          ttl:(.72+.49*random())*(m?1.21:1),size:(5.3+q*6.4)*amp,z:q*6.28,chip:i%3,light:i%3===0});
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
              g.fillStyle='#984911';g.globalAlpha=(m?.66:.6)*a;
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
        if(within(x,y,book,15)||within(x,y,cfg.pen,13)||y>cfg.ink[3]+42)continue;
        const z=p.size*(1-.36*u);
        if(p.light){
          spot(air,apricot,x,y,z*1.82,z*1.82,a*.59);spot(air,shine,x,y,z*1.42,z*1.42,a);
        }else{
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
    const breeze=glow([[0,'#ffd274ae'],[.44,'#ffc15d81'],[.67,'#ffde945c'],[1,'#fffde800']]);

    function locate(t,x,y){
      const letter=glyph(x,y);
      if(letter>=0)return {kind:'letter',letter};
      const {flowers,tx,ty}=pose(t);
      for(let j=flowers.length-1;j>=0;j--){
        const p=flowers[j];
        if(hypot(x-p.x,y-p.y)<p.d*.52+(m?12:5))return {kind:'carnation',index:p.i,dir:x>p.x?1:-1};
      }
      const [W,angle]=cfg.bow;
      const u=(x-tx)*cos(angle)+(y-ty)*sin(angle),v=(y-ty)*cos(angle)-(x-tx)*sin(angle);
      if(abs(u)<W*.56&&v>-W*.33&&v<W*.65)return {kind:'ribbon'};
      if(inside(x,y,cfg.spine))return {kind:'book'};
      if(segment(x,y,...cfg.tip)<(m?50:36))return {kind:'pen'};
      const a=(x-bx)/sx,b=(y-by)/sy;
      if(inside(a,b,[216,369,234,-32,1400,90,1360,522,1500,554,1500,821,1290,848,1158,1052,43,904,35,632]))return {kind:'musicbox'};
      for(const p of flowers){
        if(segment(x,y,p.x,p.y,tx,ty)<(m?49:36))return {kind:'carnation',index:p.i,dir:1};
        if(segment(x,y,tx,ty,tx+p.len,ty+p.j*3)<(m?36:32))return {kind:'ribbon'};
      }
      return {kind:'wall'};
    }
    function tap(t,x,y,requested){
      const p={x,y,t,...(requested?{kind:requested}:locate(t,x,y))};
      if(p.kind==='letter'){
        const repeat=t-shed[p.letter]<.15;shed[p.letter]=t;
        fragments(p,repeat?4:m?10:7);
      }
      if(p.kind==='musicbox')crank(t);
      if(p.kind==='wall')p.delay=min(.32,.035+hypot(cx-x,cy-y)/(m?2330:2900));
      taps.push(p);if(taps.length>24)taps.shift();
      return p.kind;
    }
    let hadChips=false;
    function clear(){
      taps=[];trail=[];loose=[];serial=0;shed.fill(-Infinity);resetClock();
    }
    function draw(t,budget=1){
      taps=taps.filter(p=>t-p.t<3.3);trail=trail.filter(p=>t-p.t<.7);
      const q=budget*(1-.28*ease((taps.length-6)/8));
      light(t);music(t,q);plant(t,pose(t),q);
      if(hadChips)wipe(air);
      hadChips=loose.length>0;
      if(hadChips){snippets(t,q);mask(air,'type');objectMask(air);}
      airInput(t,q);
      if(hasWind)objectMask(gusts);
      metals(t);
    }
    return {draw,layers,w,h,tap,brush,clear,pose,wind,rotation,locate};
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
      const plates=await Promise.all(['desk-'+k+'.avif','parents-'+k+'.webp','mattes-'+k+'.webp'].map(load));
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
    if(active(e)&&e.detail===0)art.tap(t,0,0,'musicbox');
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
