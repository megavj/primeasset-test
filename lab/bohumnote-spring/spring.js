/* 보험노트 | 봄 · 창을 연 아침. No dependencies. */
(() => {
  'use strict';
  const section = document.querySelector('section.bfp-hero--image');
  if (!section || document.querySelector('#bhnw')) return;
  const base = new URL('.', document.currentScript.src);
  const hero = document.createElement('div');
  hero.id = 'bhnw';
  hero.innerHTML = '<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="벚꽃 가지 흔들기"></button>'+
    '<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
  section.appendChild(hero);
  const stage=hero.querySelector('.bhnw-stage'), control=hero.querySelector('.bhnw-control'), branch=hero.querySelector('.bhnw-branch');
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const {min,max,abs,sin,cos,exp,sqrt,PI,floor,hypot}=Math;
  const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x));
  const mod=(n,d)=>n-d*floor(n/d), pct=x=>100*x+'%';
  // Source pixels and packed mask windows [v, sw, sh, x, y, w, h].
  const pc={"w":2172,"h":724,"deskPoint":[0.218,0.812],"ink":[65,167,1222,454],"underline":[717,444,1204,454],"letters":[[66,170,169,265],[173,167,269,276],[280,168,382,276],[413,168,505,276],[515,169,618,276],[622,168,729,276],[729,176,828,264],[835,240,860,280],[69,317,169,425],[168,317,263,423],[271,317,362,424],[398,317,485,425],[497,317,589,424],[595,318,691,424],[715,317,808,424],[813,317,905,424],[911,317,1009,423],[1015,319,1097,424],[1109,319,1203,424],[1200,397,1221,418]],"book":[1544,145,2120,675],"stamp":[1736,256,1974,372],"spine":[1709,147,2097,164,2113,183,2119,233,2000,630,1973,658,1920,674,1565,628,1544,601,1550,569,1701,167],"pen":[839,520,1170,664],"tip":[841,662,1151,538],"edges":[[0,80,16,0,28,33,36,19,45,19,56,93,65,47,73,61,85,61,102,80],[1,21,19,21,28,37,36,84,42,21,49,28,58,52,67,95,78,69,94,107],[1,55,21,55,32,88,40,88,47,12,55,61,63,94,71,88,82,42,101,54],[0,77,8,88,15,23,21,9,27,79,33,49,40,26,51,9,79,106,91,106],[1,68,19,55,30,19,38,55,47,68,57,30,65,1,74,29,84,75,102,56],[1,14,13,39,22,35,29,85,36,85,42,34,51,38,61,27,85,0,105,41],[1,86,15,0,25,73,35,36,45,13,55,86,66,13,74,86,84,0,98,76],[0,33,3,5,4,30,6,38,8,37,10,20,13,34,17,1,20,26,24,15],[0,54,18,54,27,41,33,5,40,40,47,75,54,63,65,64,78,70,98,34],[1,50,17,37,25,52,34,4,42,91,50,57,58,43,66,49,78,91,94,91],[1,84,10,86,19,8,25,21,30,73,36,58,42,57,48,71,57,15,67,79],[0,81,10,81,19,8,24,68,29,68,34,81,42,8,52,8,76,106,86,106],[1,21,8,8,15,21,20,38,25,82,32,8,39,8,56,101,70,39,91,46],[1,57,19,46,29,40,37,73,44,30,52,16,59,40,67,78,77,93,94,57],[0,42,22,105,32,3,41,105,48,87,56,27,62,70,70,70,80,53,91,105],[0,73,9,66,16,11,22,24,30,66,42,68,49,55,57,100,77,1,91,105],[1,10,16,28,25,48,33,60,40,22,47,28,54,10,63,73,76,1,97,29],[0,8,8,8,17,78,26,77,35,64,44,63,53,74,64,100,72,103,81,103],[1,79,14,8,23,78,30,8,36,8,43,64,50,17,70,104,83,52,93,45],[0,11,2,4,4,2,6,1,8,1,11,1,13,20,15,2,17,4,20,10]],"root":[1447,400],"flowers":[[1345,223,40],[1255,97,41],[1343,109,33],[1231,172,30],[1283,268,30],[1384,280,39],[1500,310,39],[1552,356,30]],"vase":[1360,400,1537,578],"twig":[1199,39,1587,400],"sprites":{"linen":[0,0,1332,531],"twig":[0,537,388,361],"head0":[394,537,88,85],"head1":[488,537,83,82],"head2":[577,537,56,84],"head3":[639,537,61,60],"head4":[706,537,56,80],"head5":[768,537,85,88],"head6":[859,537,89,68],"head7":[954,537,62,63],"body":[1022,537,44,74],"left":[1072,537,56,74],"right":[1134,537,56,74],"shadebody":[1196,537,72,102],"shadeleft":[1274,537,84,102],"shaderight":[0,904,84,102],"petal0":[90,904,64,37],"petal1":[160,904,64,72],"petal2":[230,904,64,70],"sil":[300,904,159,150],"veil":[465,904,295,135]},"curtain":[1010,0,1332,531],"bounds":[127,144,118,158,111,192,106,196,101,193,97,191,93,195,89,209,87,221,85,226,85,229,85,230,86,230,84,229,79,227,75,231,72,240,70,275,69,283,69,285,68,290,68,300,68,311,68,324,67,336,65,350,64,365,61,377,58,387,53,398,45,412,32,431,13,440,0,440,0,434,0,443,0,457,0,470,0,481,0,488,0,495,0,501,0,505,0,507,0,508,0,508,0,506,0,504,0,502,0,505,0,509,0,509,0,504,0,509,0,509,0,509],"hinges":[[104,138,144,200],[15,10,80,74],[119,28,125,77],[0,107,45,121],[54,187,103,227],[144,201,162,231],[257,233,302,289],[322,288,332,316]],"butterfly":[1729,162],"blossom":[1345,223],"masks":{"type":[0,1157,287,65,167,1157,287],"book":[291,576,530,1544,145,576,530],"pen":[825,331,144,839,520,331,144],"vase":[973,177,178,1360,400,177,178],"stamp":[1155,238,116,1736,256,238,116],"contact":[1275,543,181,0,0,2172,724]}};
  const mobile={"w":1122,"h":1402,"deskPoint":[0.066,0.782],"ink":[64,90,801,492],"underline":[65,483,598,491],"letters":[[66,95,165,183],[170,90,261,193],[268,92,363,193],[388,92,475,194],[483,94,577,194],[581,92,679,194],[679,101,770,182],[776,160,800,199],[70,225,166,327],[165,225,257,326],[265,226,353,327],[387,226,471,327],[484,226,572,327],[578,227,672,326],[66,358,164,463],[168,359,266,464],[273,357,375,463],[380,359,466,464],[480,359,577,464],[577,437,600,460]],"book":[66,694,768,1327],"stamp":[299,822,590,970],"spine":[317,694,740,717,762,742,765,797,635,1268,584,1319,533,1327,87,1269,65,1242,73,1199,262,711],"pen":[742,1057,1069,1316],"tip":[743,1313,1051,1076],"edges":[[1,74,19,74,31,87,37,18,45,30,54,44,62,18,68,44,79,74,98,87],[0,10,17,101,26,0,34,0,40,66,47,90,55,10,63,77,74,60,89,101],[1,41,19,58,29,14,37,52,44,88,51,83,59,83,66,83,77,83,94,41],[0,72,8,82,14,22,20,59,25,10,31,70,37,22,48,10,73,100,85,100],[0,52,17,43,26,62,34,1,43,62,52,1,60,51,67,51,77,34,93,62],[0,26,11,15,20,27,26,1,33,27,39,27,46,27,55,66,77,1,96,39],[0,67,10,12,20,12,31,33,41,33,51,12,61,12,68,67,79,67,89,80],[0,31,3,30,4,29,6,2,8,35,10,34,12,33,16,29,19,26,23,15],[0,35,16,52,25,62,32,7,39,7,45,101,53,49,63,61,76,67,95,47],[0,33,16,36,26,48,34,66,43,49,52,87,61,52,73,1,82,72,91,99],[0,71,9,47,17,53,24,68,29,43,34,18,40,80,46,67,54,78,64,73],[0,8,7,8,15,76,20,64,24,8,28,64,32,76,36,76,44,76,52,76],[0,36,6,36,12,20,17,77,22,47,27,76,33,64,40,63,58,94,70,37],[1,53,19,98,29,43,36,82,43,59,51,10,58,74,65,16,76,54,93,43],[0,43,22,75,33,4,41,104,49,58,57,104,63,45,70,75,79,92,96,104],[0,71,9,65,16,11,23,11,30,33,42,12,49,54,56,38,69,98,97,103],[1,22,17,66,25,66,34,93,40,38,47,105,55,105,63,22,79,105,100,38],[0,78,7,9,14,9,21,78,28,64,35,64,42,63,49,76,56,75,85,102],[0,80,12,10,21,80,27,67,33,10,39,23,45,23,51,64,84,53,96,41],[0,8,2,18,4,3,7,21,9,1,11,22,14,1,16,20,19,18,21,8]],"root":[920,774],"flowers":[[816,592,41],[724,462,42],[814,475,34],[700,539,30],[752,638,31],[856,650,40],[975,681,40],[1028,729,30]],"vase":[831,774,1013,956],"twig":[666,403,1064,774],"sprites":{"linen":[0,0,1000,955],"twig":[0,961,398,371],"head0":[404,961,90,87],"head1":[500,961,85,83],"head2":[591,961,57,86],"head3":[654,961,63,62],"head4":[723,961,57,82],"head5":[786,961,87,95],"head6":[879,961,95,70],"head7":[980,961,64,64],"body":[1050,961,59,99],"left":[1115,961,75,99],"right":[1196,961,75,99],"shadebody":[1277,961,87,127],"shadeleft":[0,1338,103,127],"shaderight":[109,1338,103,127],"petal0":[218,1338,64,37],"petal1":[288,1338,64,72],"petal2":[358,1338,64,70],"sil":[428,1338,163,154],"veil":[597,1338,229,220]},"curtain":[384,0,1000,955],"bounds":[681,722,661,773,648,806,638,800,628,801,620,828,614,851,612,861,612,865,613,865,605,862,592,862,581,915,563,927,535,926,499,900,454,881,404,861,350,839,295,815,240,796,187,775,136,751,81,749,22,753,0,742,0,733,0,752,0,767,0,777,0,784,0,791,0,795,0,796,0,795,0,792,0,788,0,797,0,797,0,791,0,797,0,797],"hinges":[[107,142,147,205],[16,11,82,76],[122,29,128,79],[0,110,46,124],[56,192,106,234],[148,201,167,238],[264,239,310,297],[330,296,340,324]],"butterfly":[269,710],"blossom":[816,592],"masks":{"type":[0,737,402,64,90,737,402],"book":[406,702,633,66,694,702,633],"pen":[1043,327,259,742,1057,327,259],"vase":[1306,182,182,831,774,182,182],"stamp":[1492,291,148,299,822,291,148],"contact":[1644,280,350,0,0,1122,1402]}};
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
    const {w,h,letters,stamp,book,vase,root:[cx,cy],twig,flowers}=cfg;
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
      if(name==='linen'||name==='twig')continue;
      const g=surface(a,b);g.drawImage(paper,x,y,a,b,0,0,a,b);
      sprite[name]=g.canvas;
    }
    const baseLayer=add();baseLayer.drawImage(desk,0,0);
    function patch(x,y,a,b,k=1,display=true){
      const g=display?add(x,y,a,b,k):surface(a*k,b*k);
      g.translate(-x,-y);return g;
    }
    const [fx,,fw,fh]=cfg.curtain, SX=fx-152, SH=fh+115;
    const sky=add(0,0,w,h,.52), cloth=patch(SX,0,w-SX,SH);

    const bloom=patch(twig[0]-110,twig[1]-44,twig[2]-twig[0]+220,cy-twig[1]+80);
    const [bookX,bookY,bookR,bookB]=book;
    const band=patch(bookX-50,bookB-115,290,205);
    const air=add(),gusts=add(0,0,w,h,.77);
    function wipe(g){g.save();g.resetTransform();g.clearRect(0,0,g.canvas.width,g.canvas.height);g.restore();}
    const latest=(t,name)=>{for(let i=taps.length-1;i>=0;i--)if(taps[i].kind===name)return t-taps[i].t;return 99;};
    const impulse=u=>u<0?0:ease(u/.1)*exp(-1.72*u);
    const limit=(v,r)=>r*Math.tanh(v/r);
    const guard=surface(sky.canvas.width,sky.canvas.height);
    guard.scale(guard.canvas.width/w,guard.canvas.height/h);
    for(const key of ['book','type','vase','pen','contact'])mask(guard,key,'source-over');
    // Widen the pen mask by one filter footprint to keep its very thin
    // highlight intact even on the lower-resolution light pass.
    for(const [x,y] of [[-2,0],[2,0],[0,-2],[0,2]])mask(guard,'pen','source-over',x,y);
    const rows=m?[[811,205],[684,339],[615,506]]:[[870,283],[1232,452]];
    for(const [a,b] of rows){
      const f=surface(a+85,b+85);
      f.fillStyle=ramp(f.createLinearGradient(a,0,a+85,0),[[0,'#fff'],[1,'#fff0']]);
      f.fillRect(0,0,a+85,b+85);f.globalCompositeOperation='destination-in';
      f.fillStyle=ramp(f.createLinearGradient(0,b,0,b+85),[[0,'#fff'],[1,'#fff0']]);
      f.fillRect(0,0,a+85,b+85);guard.drawImage(f.canvas,0,0);
    }
    // Waves enter from the window. Keep a common pressure history for the
    // sun, gauze, branch tips and bookmark, with a different lag at each depth.
    function wind(t){
      let dx=0,dy=0,gust=0,surge=0,kick=0;
      for(const p of trail){
        const a=p.magnitude*impulse(t-p.t);
        dx+=a*p.vx;dy+=a*p.vy;
      }
      for(const p of taps){
        const u=t-p.t;
        if(p.kind==='wall'){
          const z=u-p.delay;
          if(z>0)gust+=2.1*impulse(z)*cos(4.1*z-.6);
        }else if(p.kind==='curtain'){
          surge+=3.2*impulse(u-.09)*sin(4.56*u);
        }else if(p.kind==='blossom')kick+=2.3*impulse(u)*sin(7.9*u);
      }
      dx=limit(dx*.53,1.1);dy=limit(dy*.48,1);
      const shove=limit(gust+surge-dx+dy*.24,1.4);
      const push=.77*sin(2.68*t)+.34*sin(4.54*t-.6)+.21*sin(1.08*t+.5)+shove;
      return {push,shove,dy,kick:limit(kick,1.25),open:ease(t/.39),touch:taps.filter(p=>p.kind==='curtain'&&t-p.t<1.72).slice(-3)};
    }
    // Integrate one cut of the billowing fabric from the hanging edge
    // to the free hem. The projected length changes with the normal: keep
    // the length along the bent surface, not the straight-line distance.
    // In the wide shot the cloth is seen side-on. In portrait it falls down.
    function folds(t,f,budget=1){
      const end=m?fh:fw, count=Math.ceil(end/(budget>.77?10:budget>.53?16:24));
      const step=end/count,run=m?fh:fw*.617, rows=[];
      const time=2.41*t;
      let along=0,prev;
      for(let i=0;i<=count;i++){
        const s=step*i,src=m?s:fw-s,dist=m?src/run:1-src/run;
        const r=clamp(dist),hem=ease((r-.57)/.43),fixed=ease(r/.30);
        const phase=time-3.54*r+(m?.81:2.69);
        const swell=sin(phase)+.32*sin(3.97*t-6.71*r+4.47)+.24*sin(1.13*t-3.2*r);
        const lag=.76*sin(time-3.65*r+.85)+(m?.24:.13)*sin(4.81*t-9.6*r+.07);
        let depth=.32*sin(phase-.79)+.24*sin(4.11*t-5*r),dent=0;
        for(const p of f.touch){
          const u=t-p.t,delta=src-(m?p.y:p.x-fx),wave=(abs(delta)-(u-.09)*520)/106;
          const a=impulse(u);
          dent+=a*((m?70:66)*exp(-delta*delta/10700)*cos(8*u)-36*cos(wave*2.4)*exp(-wave*wave*.47));
          depth+=a*.45*cos(wave*1.72)*exp(-wave*wave*.39);
        }
        const pressure=swell*(1-.55*hem)+lag*hem*.65+(m?.14:.06)*sin(5.03*t-14.3*r)+f.shove*(1.41-.48*hem)-.44*f.dy;
        const free=fixed*(.48+.57*r);
        const cross=free*limit(-(m?78:56)*pressure+dent,m?99:65);
        // Overlapping folds alternately transmit light and turn away from
        // the sun as their normal changes. The front edge trails the middle.
        const z=fixed*limit(.36+depth+.18*pressure,.91);
        let proj=src;
        if(prev){
          const slope=(cross-prev.cross)/step;
          const stretch=sqrt(1+.16*fixed)/sqrt(1+slope*slope+z*z);
          along+=step*(m?max(.909,stretch):stretch);
          proj=m?along:fw-along;
        }
        const opacity=.846+fixed*.074*cos(phase+.6)-.09*z;
        prev={src,cross,proj,opacity,z};rows.push(prev);
      }
      const u=rows[Math.round(count*(m?.78:.91))],v=rows[count];
      return {rows,u:m?u.cross:v.proj,v:m?v.proj-fh:u.cross};
    }
    function fabric(t,f,budget,mesh){
      const g=cloth;wipe(g);
      const rows=mesh.rows;
      // Draw directly from the decoded atlas. Each adjacent pair shares an
      // integer boundary and a subpixel source coordinate, avoiding seams.
      for(let i=1;i<rows.length;i++){
        const a=rows[m?i-1:i],b=rows[m?i:i-1];
        const l=Math.round(a.proj),r=Math.round(b.proj),d=r-l;
        if(d<=0)continue;
        const j=(b.src-a.src)/(b.proj-a.proj),k=(b.cross-a.cross)/(b.proj-a.proj);
        const off=a.cross-a.proj*k,s=a.src+(l-a.proj)*j;
        g.globalAlpha=(a.opacity+b.opacity)*.5;
        if(m){
          g.setTransform(1,0,k,1,fx-SX+off,0);
          g.drawImage(paper,0,s,fw,d*j,0,l,fw,d);
        }else{
          g.setTransform(1,k,0,1,fx-SX,off);
          g.drawImage(paper,s,0,d*j,fh,l,0,d,fh);
        }
      }
      g.globalAlpha=1;g.setTransform(1,0,0,1,-SX,0);
      g.globalCompositeOperation='source-atop';
      const center=fx+fw*(.54+.30*sin(2.42*t+.48)+.19*f.push);
      const grad=ramp(g.createLinearGradient(center-378,fh*.21,center+378,fh*.77),[
        [0,'#fff7db00'],[.16,'#8d605129'],[.29,'#b3745522'],[.45,'#fffff88f'],
        [.59,'#fff4d54d'],[.78,'#82545035'],[1,'#bd876000']]);
      g.fillStyle=grad;g.fillRect(SX,0,w-SX,SH);
      // Radial pressure is broken into a shadow at the fingertip and a
      // raised lip following the direction of the weaving.
      for(const p of f.touch){
        const u=t-p.t,z=ease(u/.07)*ease(1-u/(m?1.68:1.28)),v=(38+u*138)*amp;
        g.save();g.translate(p.x,p.y);g.rotate(m?-1.14:-.49);g.scale(1,.55);
        const ink=ramp(g.createRadialGradient(v*.06,0,0,-v*.20,v*.07,v),[[0,'#96603fb4'],[.3,'#9c674684'],[.7,'#b0785424'],[1,'#c48a6400']]);
        g.fillStyle=ink;g.globalAlpha=z;g.fillRect(-1.25*v,-v,v*2.5,v*2.1);g.globalAlpha=1;
        spot(g,warm,-.12*v,-.88*v,v*1.52,.43*v,z*.6);
        spot(g,shine,.17*v,.71*v,v*.90,.26*v,z*.8);g.restore();
      }
      g.globalCompositeOperation='source-over';
      mask(g,'contact');mask(g,'vase');mask(g,'book');
    }
    function sunlight(t,f,mesh){
      const g=sky;wipe(g);
      const {u,v}=mesh;
      // Project the moving silhouette twice, onto the wall and the
      // horizontal table. Light on the table is stretched along the grain.
      const veil=sprite.veil;
      g.save();g.translate(fx-138+.8*u,32+.76*v);g.transform(1,-.046,-.10,.97,0,0);
      g.globalAlpha=.185+.042*sin(2.31*t);g.drawImage(veil,-72,-72,fw+144,fh+144);g.restore();
      g.save();g.translate(fx-(m?241:578)+u,m?780:542);g.transform(1.21,-.19,-.63,.48,0,v*.43);
      g.globalAlpha=.215+.047*f.push;g.drawImage(veil,-72,-72,fw+144,fh+144);
      spot(g,warm,324+u,275+v,816,204,.62-.12*f.push);
      spot(g,warm,742+u,622-v,778,184,.78+.17*f.push);g.restore();
      spot(g,shadow,cx-258+u,cy+156+v,476,162,.117+.049*f.push);
      spot(g,warm,cx-160-u*2,cy+62+v,571,190,.27+.1*f.push);
      g.save();g.resetTransform();g.globalCompositeOperation='destination-out';g.drawImage(guard.canvas,0,0);g.restore();
    }

    const [tx,ty,tr]=twig, tw=tr-tx,th=cy-ty;
    const bough=surface(tw+160,th+8);
    function sway(t,f){
      const wave=.8*sin(2.72*t-.59)+.35*sin(4.27*t+.3)+.22*cos(1.52*t);
      const energy=wave+.91*f.shove+2.45*f.kick;
      const tilt=limit(.041*energy,.096);
      const bend=y=>{
        const r=clamp((cy-y)/th);
        return -r*r*limit(15*sin(2.72*t-1.04*r+.31)+9*energy+3.9*sin(5.13*t-2*r),36);
      };
      const pos=(x,y)=>[x+bend(y),y+(x+bend(y)-cx)*(-tilt)];
      return {tilt,bend,pos,energy};
    }
    function sprig(t,f,budget,b){
      const g=bloom,z=bough;wipe(g);wipe(z);
      const step=budget>.69?17:34;
      let a=b.bend(ty);
      for(let i=0;i<th;i+=step){
        const j=min(th,i+step),y=b.bend(ty+j),k=(y-a)/(j-i);
        z.setTransform(1,0,k,1,80+a-k*i,0);
        z.drawImage(paper,cfg.sprites.twig[0],cfg.sprites.twig[1]+i,tw,j-i,0,i,tw,j-i);
        a=y;
      }
      z.resetTransform();
      if(cfg.hinges){
        // Rotate each corolla about its own joint, advected by the branch.
        for(let i=0;i<cfg.hinges.length;i++){
          const [x,y,hx,hy]=cfg.hinges[i];
          const phase=t*(4.8+i*.47)+i*2.19;
          const pitch=(.064*sin(phase)+.037*b.energy+.09*f.kick*sin(phase*1.64))*(i===0||i===5?.34:1);
          z.save();z.translate(80+hx+b.bend(ty+hy),hy);
          z.rotate(pitch);
          z.scale(1-.037*(1-cos(phase)),1+.026*sin(phase+.91));
          z.drawImage(sprite['head'+i],x-hx,y-hy);z.restore();
        }
      }
      z.globalCompositeOperation='source-atop';
      spot(z,warm,tw*.45+80+tw*.53*cos(1.93*t),th*.41,216,276,.22+.072*f.push);
      for(const p of taps){
        if(p.kind!=='blossom'||t-p.t>1.56)continue;
        const u=t-p.t,r=flowers[p.index],x=r[0]-tx+80+b.bend(r[1]),y=r[1]-ty;
        const alpha=ease(u/.07)*ease(1-u/(m?1.56:1.22));
        const v=max(60,r[2]*1.85)*(m?1.34:1);
        spot(z,rose,x,y,v,v,alpha*(m?.7:.72));
        spot(z,shine,x-v+v*2*ease(u/.82),y-v*.2,.2*v,.6*v,.55*alpha);
      }
      z.globalCompositeOperation='source-over';
      g.save();g.translate(cx,cy);g.transform(1,-b.tilt,0,1,0,0);
      const dx=tx-cx,dy=ty-cy;
      g.save();g.translate(-40+b.bend(ty)*.76,17);g.transform(.94,.016,.084,.935,0,0);
      g.globalAlpha=.169+.021*f.push;g.drawImage(sprite.sil,dx-45,dy-45,tw+90,th+90);g.restore();
      g.restore();mask(g,'vase');mask(g,'type');
      g.save();g.translate(cx,cy);g.transform(1,-b.tilt,0,1,0,0);
      // Only the exposed wood moves. The short section between the rear
      // rim and the inside lip is a fixed part of the porcelain plate.
      g.drawImage(z.canvas,dx-80,dy+.83);g.restore();
      mask(g,'book');
    }
    const rose=glow([[0,'#aa2343'],[.48,'#d73559dd'],[.73,'#f8718c85'],[1,'#f4818800']]);
    function bookmark(t,f){
      const g=band;wipe(g);
      const x=bookX+(m?121:96),y=bookB-(m?80:63);
      const tap=latest(t,'book'),lift=impulse(tap)*sin(7.25*tap);
      const wave=f.open*(sin(t*3.33)+.42*sin(4.32*t))+.38*f.push+2.6*lift;
      g.save();g.translate(x,y);
      const tip=-66-6*f.push,tail=64-8*wave;
      const ribbon=(shadowMode)=>{
        g.save();g.beginPath();g.moveTo(0,0);
        g.bezierCurveTo(-16,37,-42,tail-11,tip,tail-6);
        g.lineTo(tip+8,tail-14);g.lineTo(tip-6,tail-23);
        g.bezierCurveTo(-41,tail-26,-35,23,-23,-2);g.closePath();
        if(shadowMode){g.shadowColor='#302021b8';g.shadowBlur=5;g.fillStyle='#39243430';}
        else g.fillStyle=ramp(g.createLinearGradient(0,0,-56,tail),[
          [0,'#141626'],[.24,'#243153'],[.42,'#42506d'],[.54,'#16243f'],[.78,'#26395a'],[1,'#54617a']]);
        g.fill();
        if(!shadowMode){
          g.clip();g.lineWidth=.65;g.strokeStyle='#c7bc9554';
          for(let j=-112;j<0;j+=3){g.beginPath();g.moveTo(j,0);g.lineTo(j+56,tail+15);g.stroke();}
          g.fillStyle=ramp(g.createLinearGradient(0,-2,0,12),[[0,'#0b0d1ccf'],[1,'#10091700']]);
          g.fillRect(-48,-3,59,21);
        }
        g.restore();
      };
      g.save();g.translate(-3,6+.84*wave);ribbon(true);g.restore();ribbon(false);g.restore();
    }

    const [bx,by]=cfg.butterfly, duration=m?3.93:4.32;
    let departure=-100,lastLanding=-100;
    // Cardinal spline through clear space. Endpoints are expressed relative
    // to the exact resting contact, including hand-triggered flights.
    const way=m?[[0,0],[-75,-82],[-133,-92],[-111,-29],[5,-72],[148,-94],
                 [233,-109],[286,-76],[206,-48],[96,-74],[16,-41],[0,0]]:
                [[0,0],[-92,-74],[-164,-62],[-222,22],[-176,67],[-80,-4],
                 [45,-79],[188,-67],[195,-15],[119,-7],[36,-46],[0,0]];
    function flytime(t){
      if(t>=departure&&t<departure+duration)return t-departure;
      const u=mod(t-5.14,18.73);
      if(t-u<lastLanding+1.8)return -1;
      return u<duration?u:-1;
    }
    function launch(t){
      if(flytime(t)<0&&t>lastLanding+.29){
        departure=t;lastLanding=t+duration;
      }
    }
    function curve(u){
      u=clamp(u);const phase=PI*u,A=sin(phase),pace=u+.013*sin(phase*4)+.008*sin(phase*8);
      const s=clamp(pace)*(way.length-1),j=min(way.length-2,floor(s)),r=s-j;
      function cord(k){
        const a=way[max(0,j-1)][k],b=way[j][k],c=way[j+1][k],d=way[min(way.length-1,j+2)][k];
        return b+.5*r*(c-a+r*((2*a-5*b+4*c-d)+r*(3*(b-c)+d-a)));
      }
      return [bx+cord(0)+11*A*sin(phase*11),by+cord(1)+A*(7*sin(phase*23)-5*sin(phase*10))];
    }
    function flight(t){
      const u=flytime(t),v=clamp(u/duration),free=u>=0;
      const [x,y]=free?curve(v):[bx,by];
      const lift=ease(v*11)*ease((1-v)*12);
      const [x0,y0]=curve(v-.021),[x1,y1]=curve(v+.021);
      const bank=lift*(.29*sin(10*v+.52)+.17*sin(21*v));
      const rest=-.83+.035*sin(t*2.43);
      const heading=Math.atan2(x1-x0,y0-y1);
      const correction=mod(heading-rest+PI,tau)-PI;
      const yaw=rest+correction*ease(v*11)*ease((1-v)*6);
      const beat=sin(37*u+1.27*sin(5.74*u)+.61*cos(8*u));
      const pitch=.64+.51*sin(t*3.34-.63)+.10*sin(t*5.42+.7);
      const angle=pitch+(.74+.64*beat-pitch)*ease(v*43)*ease((1-v)*32);
      return {x,y,lift,angle,yaw,bank};
    }
    function butterfly(g,t){
      const {x,y,lift,angle,yaw,bank}=flight(t);
      function render(shade){
        const pad=shade?14:0;
        g.save();
        g.translate(x-(shade?4+lift*32:0),y+(shade?5+lift*45:0));
        if(shade){g.globalAlpha=.5-.32*lift;g.scale(1+.19*lift,.83-.14*lift);}
        g.rotate(yaw);
        const z=1+.13*lift;
        g.scale(z,z*(.88+.10*lift));
        for(const side of [1,-1]){
          const key=side<0?'left':'right',im=sprite[key];
          const a=angle+side*bank;
          // Both hinges share the thorax axis; fold away from the plane of
          // the table, including the backward projection of the raised tip.
          g.save();
          g.transform(max(.081,cos(a)),-.49*side*sin(a),0,1,0,0);
          g.drawImage(shade?sprite['shade'+key]:im,(side<0?-im.width:0)-pad,-im.height*.477-pad);
          g.restore();
        }
        const im=sprite.body;
        g.drawImage(shade?sprite.shadebody:im,-im.width*.5-pad,-im.height*.477-pad);
        g.restore();
      }
      render(true);render(false);
    }
    const falling=[];
    function shedFrom(t,i,delay,n){
      const pt=flowers[i],b=sway(t,wind(t)),[x,y]=b.pos(pt[0],pt[1]);
      // On the tall crop petals land just to the right of the notebook.
      const endX=m?798+37*n:1203+59*n;
      const endY=m?982+23*n:552+51*n;
      return {x,y,t:t+delay,i,n,endX,endY};
    }
    function drop(g,p,u,f){
      const a=clamp(u),k=sin(PI*a),n=p.n;
      const flutter=sin(a*9.4+n*2.59)+.4*cos(a*16.8);
      let x=p.x+(p.endX-p.x)*ease(a)+k*(48*flutter-14*f.push);
      const y=p.y+(p.endY-p.y)*(.31*a+.69*a*a)+k*14*sin(a*9.45+n);
      if(m)x=max(x,712+82*ease((y-627)/64));
      else x=max(x,1255-80*ease((y-453)/75));
      const fade=ease((1.73-u)*2.5)*ease(u*15);
      if(!fade)return;
      const tile=sprite['petal'+(n+1)%3];
      const size=amp*(34+3*sin(n*3.4));
      const tilt=k*(.25+.73*abs(sin(a*12+n*4)))+(1-k)*.61;
      spot(g,shadow,x-7-k*48,y+5+k*64,size*.78,size*.37,.44*fade);
      g.save();g.translate(x,y);g.rotate(.41-n*.42+k*flutter+a*PI*2);
      g.scale(1,tilt);g.globalAlpha=fade;g.drawImage(tile,-size*.5,-size*.5,size,size);
      g.restore();
    }
    function nature(t,f,budget){
      const g=air;wipe(g);
      const id=floor((t-.81)/8.7),u=mod(t-.81,8.7);
      if(u<4.9&&!falling.length){
        const start=t-u,j=mod(id,3);
        drop(g,shedFrom(start,[0,5,6][j],0,j),u/2.67,f);
        if(j===1&&u>.6&&budget>.72)drop(g,shedFrom(start+.6,0,0,0),(u-.6)/2.34,f);
      }
      while(falling.length&&t-falling[0].t>4.3)falling.shift();
      for(let i=max(0,falling.length-(budget<.68?1:3));i<falling.length;i++){
        const p=falling[i];
        if(t>p.t)drop(g,p,(t-p.t)/(1.84+.13*p.n),f);
      }
      const lit=latest(t,'butterfly');
      if(lit<1.3){
        const b=flight(t),q=ease(lit/.08)*ease(1-lit/1.3);
        spot(g,apricot,b.x,b.y,72*amp,60*amp,.62*q);spot(g,shine,b.x,b.y,50*amp,42*amp,.8*q);
      }
      butterfly(g,t);
      // Even the soft cast shadow must leave the gold imprint clear.
      mask(g,'stamp');
    }

    const glints=['stamp','pen','type','book','vase'].map((name,i)=>{
      const [x,y,x1,y1]=i===2?cfg.ink:cfg[name];
      return {name,g:patch(x,y,x1-x,y1-y),x,y,W:x1-x,H:y1-y,clear:true};
    });
    function glyph(x,y){
      let best=-1,distance=Infinity;
      for(let i=0;i<letters.length;i++){
        const [l,u,r,v]=letters[i],dx=max(0,l-x,x-r),dy=max(0,u-y,y-v);
        if(dx<(m?22:14)&&dy<(i>=14?39:(m?19:14))&&dx*dx+dy*dy<distance){
          best=i;distance=dx*dx+dy*dy;
        }
      }
      return best;
    }
    const within=(x,y,[l,u,a,b],pad=0)=>x>l-pad&&x<a+pad&&y>u-pad&&y<b+pad;
    function flowerAt(t,x,y){
      const b=sway(t,wind(t));
      let nearest=0,best=Infinity;
      for(let i=0;i<flowers.length;i++){
        const [u,v,r]=flowers[i],pt=b.pos(u,v),d=hypot(x-pt[0],y-pt[1])-r;
        if(d<best){best=d;nearest=i;}
      }
      if(best<(m?26:17))return nearest;
      // Bare wood, buds and small lateral shoots.
      const lines=[[.63,1,.53,.82],[.53,.82,.38,.74],[.38,.74,.30,.53],
                   [.30,.53,.20,.44],[.20,.44,.22,.21],[.22,.21,.277,.04],
                   [.38,.58,.56,.37],[.63,1,.78,.83],[.78,.83,.97,.71]];
      for(const [a,c,d,e] of lines){
        if(segment(x,y,...b.pos(tx+tw*a,ty+th*c),...b.pos(tx+tw*d,ty+th*e))<(m?26:18))return nearest;
      }
      return -1;
    }
    function atCloth(t,x,y){
      if(x<SX||y>=SH)return false;
      const {rows}=folds(t,wind(t));
      let sx=x-fx,v=y;
      const val=m?v:sx;
      for(let j=1;j<rows.length;j++){
        const a=rows[m?j-1:j],b=rows[m?j:j-1];
        if(val<a.proj||val>b.proj)continue;
        const f=(val-a.proj)/(b.proj-a.proj);
        const s=a.src+f*(b.src-a.src),c=a.cross+f*(b.cross-a.cross);
        if(m){v=s;sx-=c;}else{sx=s;v-=c;}
        break;
      }
      if(sx<0||sx>=fw)return false;
      const i=floor(sx/24)*2;
      return v>=cfg.bounds[i]-7&&v<=cfg.bounds[i+1]+7;
    }
    function tap(t,x,y,requested){
      const letter=glyph(x,y),butterfly=flight(t);
      const index=flowerAt(t,x,y);
      const [l,u,r,d]=vase;
      const kind=requested||(letter>=0?'letter':
        hypot(x-butterfly.x,y-butterfly.y)<(m?85:61)?'butterfly':
        inside(x,y,cfg.spine)?'book':
        index>=0?'blossom':
        (hypot((x-cx)/((r-l)*.55),(y-(d+u)*.5)/((d-u)*.55))<1||
        (within(x,y,vase,4)&&abs(cx-x)<(r-l)*.33))?'vase':
        segment(x,y,...cfg.tip)<(m?52:34)?'pen':atCloth(t,x,y)?'curtain':'wall');
      const p={t,x,y,kind,letter,index:max(0,index)};
      if(kind==='letter'){
        const repeat=t-shed[letter]<.18;
        shed[letter]=t;fragments(p,repeat?3:m?12:8);
      }
      if(kind==='butterfly')launch(t);
      if(kind==='wall')p.delay=min(.65,.073+hypot(cx-x,cy-y)/(m?1360:1900));
      if(kind==='blossom'&&latest(t,'blossom')>.33){
        falling.length=0;
        for(let i=0;i<3;i++)falling.push(shedFrom(t,i?[5,6][i-1]:p.index,i*.192,i));
      }
      taps.push(p);if(taps.length>14)taps.shift();
      return kind;
    }
    function brush(t,x,y,touch,start){
      const b=flight(t);
      if(hypot(b.x-x,b.y-y)<(m?96:82))launch(t);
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
          ttl:(.72+.49*random())*(m?1.21:1),size:(5.3+q*6.4)*amp,z:q*6.28,petal:i%3,light:i%3===0});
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
        const words=i===2,target=['book','pen','letter','book','vase'][i];
        const phase=i>=3?10:mod(t-[3.25,1.63,.21][i],[7.63,6.27,8.35][i])/[1.47,1.49,1.78][i];
        const ttl=m?1.62:1.23,active=taps.filter(p=>p.kind===target&&t-p.t<ttl);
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
            g.fillStyle=gold?(m?'#843711':'#92400d'):(m?'#004685':'#093970');g.globalAlpha=a*(m?1:.96);
            g.fillRect(l,b,r-l,d-b);
            streak(g,l+(r-l)*(u*2.02-.025),b,max(14,(r-l)*.24),d-b,a*(m?.63:.49));
            g.restore();
          }else if(p===active[active.length-1]){
            const peak=.66*ease(u/(m?.31:.404))+.71*u-.18;
            if(i===4){
              const face=x+W*(.5-.49*cos(PI*min(1,u*1.58)));
              spot(g,rose,p.x,p.y,80*amp,80*amp,.16*a);
              spot(g,apricot,face+W*.24,y+.49*H,.48*W,.88*H,.36*a);
              spot(g,shine,face,y+H*(.52-.22*sin(PI*u)),W*.24,H*.63,.7*a);
              streak(g,face,y,.22*W,H,.48*a);
            }else if(i===3){
              spot(g,warm,p.x,p.y,134*amp,111*amp,.29*a);
              streak(g,x+W*peak,y,118*amp,H,(m?.47:.36)*a);
              mask(g,'stamp');
            }else{
              g.fillStyle=i===1?'#984911':'#ab6025';g.globalAlpha=(i===1?(m?.58:.5):.41)*a;
              g.fillRect(x,y,W,H);g.globalAlpha=1;
              streak(g,x+W*peak,y,W*(i===1?.16:.42),H,a*(i===1?.81:.97));
              if(i===1)spot(g,shine,p.x,p.y,44,41,a*.35);
            }
          }
          item.clear=false;
        }
        if(!item.clear)mask(g,name,'destination-in');
      }
    }
    function gust(g,x,y,angle,length,spread,strength){
      if(strength<.01||length<1)return;
      g.save();g.translate(x,y);g.rotate(angle);
      for(let j=-1;j<=1;j++){
        const a=length*(j===1?.68:j===-1?.93:1.06),z=j*spread;
        const l=-a*.43+j*9,W=(j?2.2:4.2)*amp;
        const grad=ramp(g.createLinearGradient(l,0,l+a,0),[
          [0,'#d8925900'],[.34,'#c57a41c8'],[.65,'#b46c36e6'],[1,'#efb37100']]);
        g.beginPath();g.moveTo(l,z*.37);
        g.bezierCurveTo(l+a*.35,z*.25-a*.21-W,l+a*.69,z*1.62+a*.24-W,l+a,z*.73-a*.035);
        g.bezierCurveTo(l+a*.69,z*1.62+a*.24+W,l+a*.35,z*.25-a*.21+W,l,z*.37);
        g.globalAlpha=clamp(strength)*(j?.74:1);g.fillStyle=grad;g.fill();
        g.translate(0,-W*.65);g.strokeStyle='#fffbe9';g.lineWidth=1.62*amp;g.stroke();g.translate(0,W*.65);
      }
      g.restore();
    }
    let hasWind=false;
    function airInput(t,f){
      const g=gusts;
      if(hasWind)wipe(g);
      hasWind=false;
      for(const p of taps){
        const u=t-p.t;
        if(u>=1.22||p.kind!=='wall')continue;
        const a=ease(u/.067)*ease(1-u/1.22);
        const {x,y,kind}=p;
        if(kind==='wall'){
          const size=min(1,max(.15,min(y,h-y)/(112*amp))),d=hypot(cx-x,cy-y);
          const z=Math.atan2(cy-y,cx-x);
          const theta=(cos(z)<0?PI:0)+.23*sin(2*z);
          const rise=min(70*amp,(8+u*157)*amp);
          spot(g,apricot,x,y,rise*1.24,rise*size*.83,a*.59);
          spot(g,shine,x,y,rise*.8,rise*size*.64,a*.98);
          gust(g,x,min(h-16,max(16,y)),theta,rise*2.85*size,rise*.54*size,a);
          const v=ease(u/(p.delay+.1));
          if(d>130)gust(g,x+(cx-x)*v,y+(cy-y)*v-29*sin(PI*v),z,168*amp,17*amp,a*sin(PI*v));
        }
        hasWind=true;
      }
      for(let j=1;j<trail.length;j++){
        const p=trail[j],u=t-p.t;if(!p.magnitude||j!==trail.length-1)continue;
        const q=p.magnitude*amp,v=u*q*210;
        gust(g,p.x+p.vx*v,p.y+p.vy*v,Math.atan2(p.vy,p.vx),56+176*q,11+12*q,
          ease(1-u/.6)*(.42+q*.68));
        hasWind=true;
      }
      if(hasWind){
        mask(g,'type');mask(g,'book');
      }
    }
    function snippets(t,budget){
      loose=loose.filter(p=>t-p.t<p.ttl);
      for(let j=loose.length-1;j>=max(0,loose.length-49*budget);j--){
        const p=loose[j],u=t-p.t;
        if(u<0)continue;
        const a=ease((1-u/p.ttl)*1.95),travel=(1-exp(-1.7*u))/1.7;
        const x=p.x+travel*p.vx+13*sin(u*4),y=p.y+p.vy*travel+293*u*u;
        if(within(x,y,stamp,28))continue;
        const z=p.size*(1-.36*u);
        if(p.light){
          spot(air,apricot,x,y,z*1.82,z*1.82,a*.59);spot(air,shine,x,y,z*1.42,z*1.42,a);
        }else{
          air.save();air.translate(x,y);air.rotate(7*u+p.z);air.scale(z,z*(.39+.62*abs(cos(11*u+p.z))));
          air.globalAlpha=a;
          air.drawImage(sprite['petal'+p.petal],-1,-1,2,2);air.restore();
        }
      }
    }
    function clear(){
      taps=[];trail=[];loose=[];serial=0;shed.fill(-Infinity);
      departure=lastLanding=-100;falling.length=0;
    }
    function draw(t,budget=1){
      taps=taps.filter(p=>t-p.t<2.85);
      trail=trail.filter(p=>t-p.t<.69);
      const f=wind(t),quality=budget*(1-.29*ease((taps.length-5)/7));
      const mesh=folds(t,f,quality),b=sway(t,f);
      sunlight(t,f,mesh);fabric(t,f,quality,mesh);sprig(t,f,quality,b);
      bookmark(t,f);nature(t,f,quality);snippets(t,quality);airInput(t,f);metals(t);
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
      const plates=await Promise.all(['desk-'+k+'.avif','spring-'+k+'.webp','mattes-'+k+'.webp'].map(load));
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?mobile:pc).flowers[0].slice(0,2),'blossom');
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
