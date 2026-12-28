/* 보험노트 | 여름 · 창가의 탄산수 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

  const pc={"w":2172,"h":724,"view":[1285,0,887,219,95],"tie":[1728,157],"glass":[1151,271,245,368],"route":[0.137,0.87,93,0.35],"ink":[79,108,1060,351],"underline":[632,343,1045,351],"letters":[[80,111,167,191],[171,108,252,200],[261,109,348,200],[374,109,452,200],[461,110,548,200],[551,109,642,200],[642,116,726,190],[732,170,753,204],[82,235,167,326],[166,235,247,325],[254,235,331,326],[361,235,435,326],[445,235,523,326],[528,236,610,326],[630,235,709,326],[713,235,791,326],[796,235,879,325],[884,237,954,326],[964,237,1044,326],[1041,303,1059,321]],"edges":[[0,68,14,0,24,28,31,16,38,16,47,79,55,40,62,52,72,52,86,68],[1,18,16,18,24,31,31,71,36,18,42,24,49,44,57,80,66,58,80,91],[1,47,18,47,27,75,34,75,40,10,47,52,53,80,60,75,70,36,86,46],[0,65,7,75,13,19,18,8,23,67,28,41,34,22,43,8,67,90,77,90],[1,58,16,47,25,16,32,47,40,58,48,25,55,1,63,25,71,64,86,47],[1,12,11,33,19,30,25,72,31,72,36,29,43,32,52,23,72,0,89,35],[1,73,13,0,21,62,30,30,38,11,47,73,56,11,63,73,71,0,83,64],[0,28,3,4,3,25,5,32,7,31,8,17,11,29,14,1,17,22,20,13],[0,46,15,46,23,35,28,4,34,34,40,64,46,53,55,54,66,59,83,29],[1,42,14,31,21,44,29,3,36,77,42,48,49,36,56,41,66,77,80,77],[1,71,8,73,16,7,21,18,25,62,31,49,36,48,41,60,48,13,57,67],[0,69,8,69,16,7,20,58,25,58,29,69,36,7,44,7,64,90,73,90],[1,18,7,7,13,18,17,32,21,69,27,7,33,7,47,86,59,33,77,39],[1,48,16,39,25,34,31,62,37,25,44,14,50,34,57,66,65,79,80,48],[0,36,19,89,27,3,35,89,41,74,47,23,53,59,59,59,68,45,77,89],[0,62,8,56,14,9,19,20,25,56,36,58,42,47,48,85,65,1,77,89],[1,8,14,24,21,41,28,51,34,19,40,24,46,8,53,62,64,1,82,25],[0,7,7,7,14,66,22,65,30,54,37,53,45,63,54,85,61,87,69,87],[1,67,12,7,20,66,25,7,31,7,36,54,42,14,59,88,70,44,79,38],[0,9,2,3,3,2,5,1,7,1,9,1,11,17,13,2,14,3,17,8]],"book":[1516,273,1958,680],"stamp":[1663,358,1846,447],"spine":[1643,275,1940,288,1953,302,1957,341,1866,645,1845,667,1805,679,1532,644,1516,623,1521,599,1636,290],"pen":[606,464,943,611],"tip":[608,609,923,483],"drink":{"wet":[14,964,1108,438],"pool":[4,925,989,474],"caustic":[8,1017,405,326],"back":[166,102,764,1145],"water":[197,216,703,207],"front":[166,206,764,887],"ice0":[473,184,279,140],"ice1":[221,263,324,267],"ice2":[536,322,315,277],"mint0":[231,487,153,112],"mint1":[339,573,157,115],"lemon":[437,538,441,537],"fizz":[265,529,265,439]},"masks":{"type":[0,981,243,79,108,981,243],"book":[247,442,407,1516,273,442,407],"pen":[658,337,147,606,464,337,147],"stamp":[809,183,89,1663,358,183,89]},"sprites":{"front":[0,0,247,286],"lemon":[253,0,142,173],"boat":[401,0,119,135],"sea":[0,292,887,124],"caustic":[0,422,131,105],"sky":[0,533,887,95],"ice2":[0,634,102,89],"ice1":[108,634,105,86],"water":[219,634,227,67],"ice0":[452,634,90,45],"mint1":[548,634,51,37],"mint0":[605,634,49,36],"pearl":[660,634,19,20]}};
  const mobile={"w":1122,"h":1402,"view":[598,244,524,529,303],"tie":[860,660],"glass":[106,535,332,498],"arch":[1145,806,547,562],"route":[0.32,0.866,115,0.33],"ink":[63,49,800,451],"underline":[64,442,597,450],"letters":[[65,54,164,142],[169,49,260,152],[267,51,362,152],[387,51,474,153],[482,53,576,153],[580,51,678,153],[678,60,769,141],[775,119,799,158],[69,184,165,286],[164,184,256,285],[264,185,352,286],[386,185,470,286],[483,185,571,286],[577,186,671,285],[65,317,163,422],[167,318,265,423],[272,316,374,422],[379,318,465,423],[479,318,576,423],[576,396,599,419]],"edges":[[1,74,19,74,31,87,37,18,45,30,54,44,62,18,68,44,79,74,98,87],[0,10,17,101,26,0,34,0,40,66,47,90,55,10,63,77,74,60,89,101],[1,41,19,58,29,14,37,52,44,88,51,83,59,83,66,83,77,83,94,41],[0,72,8,82,14,22,20,59,25,10,31,70,37,22,48,10,73,100,85,100],[0,52,17,43,26,62,34,1,43,62,52,1,60,51,67,51,77,34,93,62],[0,26,11,15,20,27,26,1,33,27,39,27,46,27,55,66,77,1,96,39],[0,67,10,12,20,12,31,33,41,33,51,12,61,12,68,67,79,67,89,80],[0,31,3,30,4,29,6,2,8,35,10,34,12,33,16,29,19,26,23,15],[0,35,16,52,25,62,32,7,39,7,45,101,53,49,63,61,76,67,95,47],[0,33,16,36,26,48,34,66,43,49,52,87,61,52,73,1,82,72,91,99],[0,71,9,47,17,53,24,68,29,43,34,18,40,80,46,67,54,78,64,73],[0,8,7,8,15,76,20,64,24,8,28,64,32,76,36,76,44,76,52,76],[0,36,6,36,12,20,17,77,22,47,27,76,33,64,40,63,58,94,70,37],[1,53,19,98,29,43,36,82,43,59,51,10,58,74,65,16,76,54,93,43],[0,43,22,75,33,4,41,104,49,58,57,104,63,45,70,75,79,92,96,104],[0,71,9,65,16,11,23,11,30,33,42,12,49,54,56,38,69,98,97,103],[1,22,17,66,25,66,34,93,40,38,47,105,55,105,63,22,79,105,100,38],[0,78,7,9,14,9,21,78,28,64,35,64,42,63,49,76,56,75,85,102],[0,80,12,10,21,80,27,67,33,10,39,23,45,23,51,64,84,53,96,41],[0,8,2,18,4,3,7,21,9,1,11,22,14,1,16,20,19,18,21,8]],"book":[354,839,942,1369],"stamp":[549,946,793,1070],"spine":[564,839,919,858,937,879,939,925,831,1320,788,1362,745,1369,372,1320,353,1298,360,1262,518,853],"pen":[55,1110,299,1303],"tip":[56,1301,286,1124],"drink":{"wet":[14,964,1108,438],"pool":[4,925,989,474],"caustic":[8,1017,405,326],"back":[166,102,764,1145],"water":[197,216,703,207],"front":[166,206,764,887],"ice0":[473,184,279,140],"ice1":[221,263,324,267],"ice2":[536,322,315,277],"mint0":[231,487,153,112],"mint1":[339,573,157,115],"lemon":[437,538,441,537],"fizz":[265,529,265,439]},"masks":{"type":[0,737,402,63,49,737,402],"book":[406,588,530,354,839,588,530],"pen":[940,244,193,55,1110,244,193],"stamp":[1137,244,124,549,946,244,124]},"sprites":{"front":[0,0,334,388],"sky":[340,0,524,303],"lemon":[0,394,193,235],"sea":[199,394,524,226],"caustic":[729,394,177,143],"boat":[0,635,119,135],"ice2":[125,635,138,121],"ice1":[269,635,142,117],"water":[417,635,308,91],"ice0":[731,635,122,61],"mint1":[859,635,69,50],"mint0":[0,776,67,49],"pearl":[73,776,19,20]}};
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
    const limit=(v,r)=>r*Math.tanh(v/r);

    const sun=patch(0,0,w,h,.214);
    const protectedArt=surface(sun.canvas.width,sun.canvas.height);
    protectedArt.scale(sun.canvas.width/w,sun.canvas.height/h);
    // Feather the light over the blank plaster instead of cutting out glyphs.
    const end=cfg.ink[3];
    protectedArt.fillStyle=ramp(protectedArt.createLinearGradient(0,end+10,0,end+144),
      [[0,'#000'],[1,'#0000']]);
    protectedArt.fillRect(0,0,w,end+145);
    for(const k of ['book','pen'])
      for(const dx of [-4,-2,0,2,4])for(const dy of [-4,-2,0,2,4])mask(protectedArt,k,'source-over',dx,dy);
    function light(t){
      wipe(sun);
      const dx=65*sin(.59*t)+18*sin(1.28*t-.83);
      const l=(m?210:792)+dx,y=m?731:383;
      const sunbeam=ramp(sun.createLinearGradient(l-350,y-160,l+550,y+312),[
        [0,'#48566900'],[.18,'#5574830a'],[.31,'#fffde733'],[.48,'#fffde738'],
        [.54,'#26405717'],[.602,'#24466112'],[.645,'#fff6dd2b'],[.94,'#fffde700']]);
      sun.fillStyle=sunbeam;
      sun.fillRect(0,0,w,h);
      const lx=(m?723:1618)-dx*.38;
      sun.fillStyle=ramp(sun.createLinearGradient(lx-124,h-300,lx+160,h+75),[
        [0,'#152e5600'],[.14,'#21487211'],[.20,'#2848730c'],[.32,'#fffdd738'],[.9,'#fffae700']]);
      sun.fillRect(0,0,w,h);
      sun.save();sun.resetTransform();sun.globalCompositeOperation='destination-out';
      sun.drawImage(protectedArt.canvas,0,0);sun.restore();
    }

    const [bayX,bayY,bayW,bayH,skyH]=cfg.view, waterH=bayH-skyH, lineY=bayY+skyH;
    const ocean=patch(bayX,bayY,bayW,bayH), yacht=sprite.boat;
    if(cfg.arch){
      ocean.beginPath();ocean.ellipse(...cfg.arch,0,0,tau);ocean.clip();
    }
    const [port,starboard,mast,draft]=cfg.route||[.17,.83,m?102:95,.34];
    const crossing=bayW*(starboard-port)/2;
    const glisten=glow([[0,'#fffffb'],[.28,'#ffffffed'],[.53,'#ecffff78'],[1,'#d8ffff00']]);
    const swellShade=glow([[0,'#013756'],[.54,'#0751758d'],[1,'#11707800']]);
    let pushed=-100,lead=0,heel=0,carry=0;
    // Integrate the extra speed. When the gust passes the boat keeps its lead.
    function sailTime(t){
      return t+lead+(m?7.4:6.6)*(1-exp(-max(0,t-pushed)*1.91));
    }
    function resetSea(){pushed=-100;lead=-(m?7.4:6.6);heel=carry=0;}
    resetSea();
    function puff(t){
      const p=boatPose(t);
      lead=sailTime(t)-t;heel=p.heel;carry=p.drive;pushed=t;
    }
    function boatPose(t){
      const age=max(0,t-pushed)/(m?1.27:1),open=ease(age/.18),force=open*exp(-2.6*max(0,age-.28));
      const drive=carry*(1-open)+force;
      const time=sailTime(t), route=time*(m?20:17)/crossing-.78;
      const tilt=heel*(1-open)+(m?.5:.43)*force*cos((age-.21)*5.6);
      const roll=.045*sin(t*2.84-1.37)+.022*sin(t*4.95+.9)+tilt;
      const direction=Math.tanh(9*cos(route)),h=mast*(1+.047*sin(route+.17));
      const w=h*yacht.width/yacht.height*sqrt(.13+.87*direction*direction);
      const keel=bayX+bayW*(port+starboard)/2+crossing*sin(route);
      // Sample the long surface wave underneath each end of the hull.
      const v=.755*waterH*(draft-1)/(.29+.71*draft)-15.9*t;
      const swell=x=>slopeAt(.179*(x-bayX-bayW*.5)/(.71+.29*draft)-2.77*t,(floor(v)&255)*257,v-floor(v));
      const aft=swell(keel-.33*w),bow=swell(keel+.33*w);
      const pitch=.019*sin(t*2.84-.95)+.012*(bow-aft)-.11*tilt*direction;
      const level=lineY+waterH*draft+h*(.014*sin(t*4.95+1.1)-.024*cos(t*2.84-.83)
        +.058*sin(route+.17)+.007*(aft+bow)-.018*drive);
      return {x:keel+sin(roll)*h*.5,y:level-cos(roll)*h*.5,w,h,keel,level,roll,pitch,drive,heel:tilt,direction};
    }
    function onBoat(t,x,y){
      const p=boatPose(t),dx=x-p.keel,dy=y-p.level;
      const u=dx*cos(p.roll)+dy*sin(p.roll),v=dy*cos(p.roll)-dx*sin(p.roll);
      const pad=m?27:15;
      return v>=-p.h-pad&&v<=pad&&abs(u)<pad+p.w*(.19+.34*clamp(1+v/p.h));
    }
    // Periodic height slopes in world space. Three different wavelengths and
    // velocities overlap before projection, so no two screen strips repeat.
    const slopes=new Float32Array(257*257);
    {
      const random=rng(7162);
      const table=Float32Array.from({length:256},(_,i)=>.246*sin(PI*i/128));
      for(let j=0;j<32;j++){
        const a=floor(4+26*random()),b=(j%2?1:-1)*floor(6+22*random()),p=floor(256*random());
        for(let z=0,y=0;y<=256;y++)
          for(let x=0;x<=256;x++)slopes[z++]+=table[(x*a+y*b+p)&255];
      }
    }
    function slopeAt(u,j,s){
      const a=floor(u),f=u-a,i=j+(a&255);
      return (slopes[i]*(1-f)+slopes[i+1]*f)*(1-s)+(slopes[i+257]*(1-f)+slopes[i+258]*f)*s;
    }
    const grids=[.31,.48].map(k=>{
      const g=surface(k*bayW,k*1.31*waterH);
      return {g,image:g.createImageData(g.canvas.width,g.canvas.height)};
    });
    function seaWind(t){
      let u=0,v=0,x=0,y=0,weight=0,phase=0;
      function gust(px,py,dx,dy,age,power){
        u+=dx*power;v+=dy*power;weight+=power;phase+=age*power;
        x+=clamp((px-bayX)/bayW)*power;
        y+=(py>lineY&&py<lineY+waterH?(py-lineY)/waterH:.55)*power;
      }
      for(let i=max(0,trail.length-7);i<trail.length;i++){
        const p=trail[i],a=t-p.t;
        gust(p.x,p.y,p.vx,p.vy,a,p.magnitude*ease(1-a/.69));
      }
      for(let i=max(0,taps.length-7);i<taps.length;i++){
        const p=taps[i],a=(t-p.t-(p.delay||0))/(m?1.3:1);
        if(p.kind!=='wall'||a<0||a>1.42)continue;
        const dx=(bayX+bayW*.5-p.x),dy=lineY+.5*waterH-p.y,n=max(1,hypot(dx,dy));
        // A gust on the desk enters the visible bay, even at the far left wall.
        const entry=bayX+bayW*(.5-.201*dx/n),row=lineY+waterH*(.52-.193*dy/n);
        gust(entry,row,dx/n,dy/n,a,2.45*ease(a/.14)*ease(1-a/1.42));
      }
      if(weight<.002)return {x:.5,y:.5,u:0,v:0,power:0};
      const a=phase/weight;
      return {x:x/weight+.69*a*u/weight,y:y/weight+.84*a*v/weight,
        u:a*u/weight,v:a*v/weight,power:Math.tanh(weight)};
    }
    function refraction(t,budget){
      const {g,image}=grids[budget<.74?0:1],{width:W,height:H,data:rgba}=image;
      const air=seaWind(t),sun=.63+.095*sin(.37*t),intensity=m?1.21:1;
      const ca=-2.77*t,cb=5.72*t,cc=-4.34*t;
      const ripples=[];
      for(let i=max(0,taps.length-7);i<taps.length;i++){
        const p=taps[i],u=(t-p.t)/(m?1.3:1);
        if(p.kind!=='sea'||u<0||u>1.7)continue;
        const z=clamp((p.y-lineY)/waterH),k=(.69+.48*z)*(m?1.41:1);
        ripples.push({x:p.x-bayX,y:max(4,z*waterH),height:.115+.156*z,
          a:ease(u/.042)*ease(1-u/1.7),r:k*(7+381*u/(1+.89*u)),scale:1/(k*37)});
      }
      let i=0;
      // Inverse pinhole projection. A metre of water projects to progressively
      // fewer pixels at the horizon. Attenuate detail there to avoid aliasing.
      for(let j=0;j<H;j++){
        const y=(j+.5)/H,d=.29+.71*y,fade=ease(y*10)*(.51+.55*y)*intensity;
        const v=.755*waterH*(y-1)/d,step=.179*bayW/(W*(.71+.29*y));
        const va=v-15.9*t,vb=v*1.615-9.18*t+91,vc=v*2.33+11.21*t+31,vg=vc-32*air.v;
        const ja=(floor(va)&255)*257,jb=(floor(vb)&255)*257,jc=(floor(vc)&255)*257,jg=(floor(vg)&255)*257;
        const fa=va-floor(va),fb=vb-floor(vb),fc=vc-floor(vc),fg=vg-floor(vg);
        const wy=1+12*(y-air.y)*(y-air.y);
        const row=[];
        for(const r of ripples){
          const yy=(y*waterH-r.y)/r.height;
          if(abs(yy)<r.r+19)row.push([r,yy*yy]);
        }
        let u=-W*.5*step;
        for(let x=0;x<W;x++,u+=step){
          const a=slopeAt(ca+u,ja,fa),b=slopeAt(cb-u*1.73,jb,fb),c=slopeAt(cc+u*2.71,jc,fc);
          const wx=x/W-air.x,gust=air.power/(wy+24*wx*wx),q=x/W-sun;
          let s=.76*a+.54*b+.42*c;
          if(air.power)s+=.89*gust*slopeAt(cc+u*2.71-air.u*39,jg,fg);
          // Droplet waves perturb the same surface normal used for sun glints.
          // Each impulse travels away from its own point in perspective.
          for(let n=0;n<row.length;n++){
            const [r,yy]=row[n],xx=x*bayW/W-r.x;
            if(abs(xx)>r.r+19)continue;
            const phase=(r.r-sqrt(xx*xx+yy))*r.scale+.17*b+.13*a;
            if(phase>-.51&&phase<3){
              const envelope=ease((phase+.51)*3)*ease((3-phase)*.34)*r.a;
              s+=envelope*(2.5*cos(phase*tau)*(.3+.9*clamp(.5+.36*a+.26*c))+.5*c);
            }
          }
          if(s>0){
            const spark=max(0,s-1.58-1.11*q*q+.45*gust);
            rgba[i++]=191+29*s;rgba[i++]=247+4*s;rgba[i++]=255;
            rgba[i++]=(37*s+236*spark*spark)*fade;
          }else{
            rgba[i++]=2;rgba[i++]=57;rgba[i++]=87;rgba[i++]=-48*s*fade;
          }
        }
      }
      g.putImageData(image,0,0);
      ocean.drawImage(g.canvas,bayX,lineY,bayW,waterH);
    }
    const west=surface(yacht.width,yacht.height),headOn=surface(yacht.width,yacht.height);
    west.scale(-1,1);west.drawImage(yacht,-yacht.width,0);
    function heading(d){
      if(abs(d)>.33)return d>0?yacht:west.canvas;
      const g=headOn,f=ease(.5+d/.66);
      wipe(g);g.globalAlpha=f;g.drawImage(yacht,0,0);
      g.globalCompositeOperation='lighter';g.globalAlpha=1-f;g.drawImage(west.canvas,0,0);
      g.globalCompositeOperation='source-over';
      return g.canvas;
    }
    function vessel(t,p){
      const {keel:X,level:Y,w:W,h:H,roll,pitch,drive,direction}=p,g=ocean;
      const side=heading(direction);
      // Only broken strips of the reflection survive at this angle.
      const A=yacht.width,B=yacht.height;
      for(let i=0;i<12;i++){
        const f=i/12,shift=(4+f*12)*sin(5.2*t+2.31*i);
        g.globalAlpha=.39*(1-f);
        g.drawImage(side,0,B*(.89-.77*f),A,B*.1,X-W*.5+shift+H*f*sin(roll),
          Y+1+.25*H*f,W,1.72+.65*sin(i*2+t*5));
      }
      g.globalAlpha=1;
      spot(g,swellShade,X,Y,W*.63,H*.051,.56);
      for(let i=0;i<8;i++){
        const f=mod(i*.383+t*.83,1),q=sin(f*PI);
        const x=X-direction*(.34+f*(.62+drive*1.5))*W;
        spot(g,glisten,x,Y+(.024+.09*drive)*f*H*(i%2?1:-1),(.23+.09*drive)*W,1.73+drive*3.4,(.47+.4*drive)*q);
      }
      // Wind heels the rig, but hull pitch follows the passing wave.
      g.save();g.transform(1,pitch,-sin(roll),cos(roll),X,Y);
      g.drawImage(side,-.5*W,-H,W,H);
      g.restore();
      spot(g,glisten,X+W*.32*direction,Y-.7+pitch*W*.32*direction,W*.31,1.83+2.5*drive,.74);
    }
    // Keep the overexposed mobile wall and distant headland registered.
    const clouds=surface(bayW,skyH);
    clouds.drawImage(sprite.sky,0,0,bayW,skyH);
    clouds.globalCompositeOperation='destination-in';
    clouds.fillStyle=ramp(clouds.createLinearGradient(0,0,0,skyH),[
      [0,'#000'],[.81,'#000'],[.92,'#0000']]);
    clouds.fillRect(0,0,bayW,skyH);
    clouds.fillStyle=ramp(clouds.createLinearGradient(0,0,bayW,0),[
      [0,'#0000'],[.09,'#000'],[.91,'#000'],[1,'#0000']]);
    clouds.fillRect(0,0,bayW,skyH);
    function waves(t,budget=1){
      const g=ocean;
      g.drawImage(sprite.sky,bayX,bayY,bayW,skyH);
      g.drawImage(clouds.canvas,bayX+.022*bayW*sin(.112*t),bayY);
      g.drawImage(sprite.sea,bayX,lineY,bayW,waterH);
      refraction(t,budget);
      vessel(t,boatPose(t));
    }

    const gusts=patch(0,0,w,h,.61);
    // Coordinates are in the macro photograph, independent of the responsive plate.
    const [gx,gy,gw,gh]=cfg.glass, unit=gw/759, tall=gh/1139;
    const cup=patch(max(0,gx-Math.ceil(.235*gw)),gy-6,Math.ceil(gw*1.28),gh+Math.ceil(gw*.23));
    cup.translate(gx,gy);cup.scale(unit,tall);cup.translate(-169,-105);
    const liquidGlow=glow([[0,'#fff'],[.24,'#fffff5ec'],[.61,'#c8f2ff7d'],[1,'#c4ffff00']]);
    function part(n,x=0,y=0,spin=0,fx=1,fy=1){
      const [a,b,c,d]=cfg.drink[n];
      cup.save();cup.translate(a+c*.5+x,b+d*.5+y);
      if(spin)cup.rotate(spin);
      cup.scale(fx,fy);cup.drawImage(sprite[n],-.5*c,-.5*d,c,d);cup.restore();
    }
    // Ray entering the top of a column of water, facing the viewer. The
    // meniscus and each bubble use the same height and inclination.
    function state(t){
      let kick=0,roll=0,pop=0;
      for(const p of taps.slice(-9)){
        if(p.kind!=='glass')continue;
        const a=(t-p.t)/(m?1.23:1);
        const force=ease(a/.09)*exp(-1.79*max(0,a-.16));
        kick+=force*sin(7.27*a);
        roll+=force*sin(10.7*a-.64);
        pop+=ease(a/.12)*ease((1.82-a)/1.75);
      }
      kick=limit(kick,1.49);roll=limit(roll,1.18);pop=clamp(pop);
      const tilt=.039*sin(2.83*t)+.014*sin(4.27*t+.92)+roll*.25;
      const height=318+8.8*sin(2.72*t+1)+4.3*sin(3.44*t)+22*kick;
      const radius=98+5*sin(1.83*t)+10*roll;
      return {kick,roll,pop,tilt,height,radius};
    }
    function waterEdge(x,water){
      return water.height+(x-548)*water.tilt+
        water.radius*sqrt(max(0,1-((x-548)/359)**2));
    }
    const iceNames=['ice0','ice1','ice2'];
    function cubes(t,z){
      // x and depth in the plane of the surface, plus yaw, pitch and roll.
      // The far cube sits behind the pair on the near side of the ellipse.
      const f=z.kick,r=z.roll;
      const p=[
        [38+53*sin(1.53*t+.61)-75*f,-135+24*sin(t*1.46)+21*r,.31*sin(t*.94)+.7*f],
        [-156+38*sin(t*1.88-.91)+117*f,54+36*cos(1.55*t-.46)-24*r,.32*sin(t*1.34-.42)-.7*f],
        [139+34*cos(1.82*t+1.45)-109*f,83+21*sin(1.3*t-.87)+34*r,.46*cos(t*1.06+1.05)+.8*r]
      ];
      const radii=[101,123,125],strike=[0,0,0];
      for(let k=0;k<2;k++)for(let i=0;i<3;i++){
        const a=p[i];const wall=max(1,hypot(a[0],a[1])/(339-radii[i]));
        a[0]/=wall;a[1]/=wall;
        for(let j=i+1;j<3;j++){
          const b=p[j],dx=b[0]-a[0],dy=b[1]-a[1],dist=max(1,hypot(dx,dy));
          const over=radii[i]+radii[j]-dist;
          if(over<=0)continue;
          const d=over*.5/dist;
          a[0]-=dx*d;a[1]-=dy*d;b[0]+=dx*d;b[1]+=dy*d;
          strike[i]-=over;strike[j]+=over;
        }
      }
      for(let i=0;i<3;i++){
        const [x,depth,yaw]=p[i],q=t*1.87+2.03*i;
        const j=limit(strike[i]*.029,1);
        const pitch=.163*sin(q)+.08*sin(t*3.83+2*i)+.42*r*(i===1?-1:1)+.18*j*sin(t*15);
        const dy=z.height+x*z.tilt+.36*depth+sin(q+.4)*11+8*cos(3.6*t+i)+f*(i===2?38:-30);
        const posX=548+x, posY=dy+[0,57,98][i];
        const [a,b,c,d]=cfg.drink[iceNames[i]];
        const u=.954+.104*cos(3*yaw),v=(i===0?1.17:.93)+.065*sin(q*.67)+.05*r;
        part(iceNames[i],posX-a-.5*c,posY-b-.5*d,pitch+.35*yaw,u,v);
        // Specular reflection follows the orientation of the upper facet.
        spot(cup,liquidGlow,posX+c*(.26*sin(2*yaw)),posY-d*.304,47,10,.41+.29*cos(3*q));
        spot(cup,liquidGlow,posX+c*.25,posY-d*.19+19*sin(q),11,13,.44+.28*sin(2*q));
      }
    }
    function fruit(t,z){
      const f=z.kick,r=z.roll;
      const yaw=.91+.195*sin(1.58*t-.85)+.27*f;
      const roll=.154*sin(1.65*t-.92)+.044*cos(t*.68)+.28*r;
      const x=-33+27*cos(1.59*t+.57)-50*f;
      const y=-48+20*cos(1.86*t)+8*sin(2.74*t)-62*f;
      // Foreshortening of the tilted cut face and a visible rind.
      const fx=.915+.33*(cos(yaw)-.595),fy=.92+.036*cos(1.37*t)+.034*r;
      part('lemon',x,y,roll,fx,fy);
      const a=1.53*t,floating=27*sin(a+.1)-35*f;
      const leafX=28+27*sin(a-.71)+46*f,leafY=2+13*cos(a*1.65)+19*r;
      part('mint0',leafX,leafY+floating,.34*sin(a-.57)+.47*r,1.05,.94+.14*cos(a));
      part('mint1',leafX+6*sin(a),leafY+floating+6*cos(a),.38*cos(a+.55)-.47*f,1,.94+.14*sin(a));
    }
    const bubbles=(()=>{
      const rand=rng(3613);
      return Array.from({length:146},(_,i)=>{
        const cluster=i%7;
        const x=[325,394,494,568,766,648,296][cluster]+(rand()-.5)*53;
        const base=[916,974,801,679,550,528,602][cluster]+38*rand();
        return {x,base,r:4.2+6.8*rand()**1.7,phase:rand(),speed:147+96*rand(),drift:rand()*tau,cluster};
      });
    })();
    function carbonation(t,z,q){
      const g=cup,n=72*q,t0=latest(t,'glass');
      for(let i=0;i<bubbles.length;i++){
        const p=bubbles[i],extra=i>=72;
        const weight=extra?z.pop*clamp(n+72-i):clamp(n-i);
        if(weight<.01)continue;
        const speed=p.speed*(extra?3:1);
        const time=extra?t0:t;
        const u=mod(p.phase+time*speed/max(92,p.base-373),1);
        const x=p.x+(8+z.pop*26)*sin(u*4.1+p.drift+t*2.17)+17*sin(u*6-p.drift)
                       +z.kick*(35+24*u)+12*u*cos(t+p.cluster);
        // The upper boundary is re-evaluated after drift to prevent overshoot.
        const surface=waterEdge(x,z)-22;
        const y=p.base-(p.base-surface)*(u*.69+.31*u*u);
        const R=(p.r*(1+.35*z.pop)+(extra?4.2:0))*(.88+.46*u)*(m?1.49:1.32);
        if(u<.943){
          const alpha=weight*ease(u*9)*(.68+.29*u);
          spot(g,sprite.pearl,x,y,R,R*1.035,alpha*(extra?.87:.97));
        }else{
          const age=(u-.943)/.057;
          g.globalAlpha=weight*(1-age);g.strokeStyle='#faffff';g.lineWidth=2.4;
          g.beginPath();g.ellipse(x,surface+5,R*(1+age*2),2.6+age*4,z.tilt,0,tau);g.stroke();
        }
      }
      g.globalAlpha=1;
    }
    function film(t,z){
      const g=cup,gradient=ramp(g.createLinearGradient(192,0,904,0),[
        [0,'#fffcf65e'],[.05,'#8bb7c57d'],[.13,'#eefbff42'],[.3,'#ffffff06'],
        [.72,'#f5fbff0d'],[.91,'#fffefc63'],[1,'#88b5b673']]);
      g.save();g.translate(548,z.height);g.transform(1,z.tilt,0,1,0,0);
      g.beginPath();g.ellipse(0,0,357,z.radius,0,0,PI);
      g.strokeStyle='#60554888';g.lineWidth=8;g.stroke();
      g.strokeStyle='#fdfbf0';g.lineWidth=4.5;g.stroke();
      g.translate(0,3);g.strokeStyle='#ffffffb8';g.lineWidth=2;g.stroke();
      g.restore();
      g.globalAlpha=.5;g.fillStyle=gradient;g.fillRect(184,320,730,717);g.globalAlpha=1;
    }
    const dew=(()=>{
      const g=surface(48,54);
      g.fillStyle=ramp(g.createRadialGradient(27,34,4,24,27,21),[
        [0,'#ffffffc4'],[.35,'#edfaff53'],[.65,'#c8f2fa33'],[.83,'#23465a98'],[1,'#3238401f']]);
      g.beginPath();g.ellipse(24,27,21,23,0,0,tau);g.fill();
      g.fillStyle='white';g.beginPath();g.ellipse(32,13,6,3,.61,0,tau);g.fill();
      g.beginPath();g.arc(19,46,3.6,0,tau);g.fill();
      return g.canvas;
    })();
    const moisture=(()=>{
      const rand=rng(49122);
      return Array.from({length:92},()=>[rand(),rand(),rand(),rand()]);
    })();
    function condensation(t,z,age){
      const g=cup;
      for(const [x,y,r,ph] of moisture){
        const yy=361+596*y,xx=548+(x-.5)*(662-y*116);
        if(yy<243+111*sqrt(1-((xx-548)/379)**2))continue;
        const time=mod(ph+t*(.17+.052*x),1),v=(3+9*r*r)*(.67+time*.52);
        spot(g,dew,xx,yy,v,v*1.09,ease(time*6)*ease((1-time)*8)*.83);
      }
      // Pinning, accumulation, then a short accelerating slide on the outside.
      for(let i=0;i<8;i++){
        const hit=i>=4;
        const progress=hit?(age-.066*(i-4))/(m?1.29:1.05):mod(t/(3.75+.41*i)+(.81+.238*i),1);
        if(progress<0||progress>1)continue;
        const [x,y,len]=[[323,488,417],[769,460,328],[456,544,413],[682,380,504],
           [410,442,512],[636,469,460],[291,560,281],[773,512,327]][i];
        const start=hit?.058:.72;
        const run=clamp((progress-start)/(1-start)),dy=len*run*run*(1.72-.72*run);
        const xx=x+dy*(x<540?.05:-.048)+4*sin(11*run+i),yy=y+dy;
        const mass=(hit?21.8:15.8)*(.44+.56*ease(progress/start)),alpha=ease(progress*25)*ease((1-progress)*7);
        if(run>.025){
          const length=min(dy,hit?112:74);
          g.save();g.translate(xx,yy);g.rotate(x<540?-.06:.06);
          g.fillStyle=ramp(g.createLinearGradient(0,-length,0,0),[
            [0,'#a2d1d600'],[.57,'#649aaa46'],[1,'#eefcffc3']]);
          g.globalAlpha=.9*alpha;g.fillRect(-mass*.39,-length,mass*.71,length);g.restore();
        }
        spot(g,dew,xx,yy,mass,mass*(1.12+.36*sin(run*PI)),alpha);
      }
    }
    function drink(t,q){
      const z=state(t),g=cup;
      wipe(g);
      g.globalAlpha=.61+.38*sin(3*t+z.tilt*13);
      part('caustic',6*sin(2.71*t)+z.tilt*146,3*cos(t*3),z.tilt,.94+.068*cos(3*t),1+.062*z.kick);
      g.globalAlpha=1;

      g.save();
      // Tapered inner wall and elliptical foot. Ice can emerge from the water
      // but must stay behind the lip. The water never crosses the glass wall.
      g.beginPath();g.moveTo(191,232);
      g.bezierCurveTo(191,87,905,87,905,232);
      g.lineTo(830,948);g.bezierCurveTo(818,1109,285,1109,263,948);
      g.closePath();g.clip();
      g.save();g.translate(548,z.height);g.transform(1,z.tilt,0,z.radius/98,0,0);
      g.drawImage(sprite.water,-351,-103,703,207);g.restore();

      cubes(t,z);fruit(t,z);carbonation(t,z,q);film(t,z);
      g.restore();part('front');condensation(t,z,latest(t,'glass'));
    }

    // The ink, pen, leather and foil have separate, registered coverage masks.
    const air=patch(0,0,w,cfg.ink[3]+100);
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

    // A refracting bead with an inverted bright lower edge and a window reflection.
    const bead=(()=>{
      const g=surface(48,48);
      g.fillStyle=ramp(g.createRadialGradient(19,31,2,24,24,21),[
        [0,'#ffffffed'],[.24,'#dff8f8ca'],[.48,'#a8d7da9a'],
        [.72,'#7fc0caa8'],[.88,'#4f93a8a8'],[.97,'#5e9fbcd0'],[1,'#a6e4f600']]);
      g.fillRect(0,0,48,48);
      g.fillStyle='#ffffff';g.beginPath();g.ellipse(30,13,6.7,3.7,.57,0,tau);g.fill();
      g.beginPath();g.arc(21,10,1.9,0,tau);g.fill();
      return g.canvas;
    })();
    function fragments(p,count){
      const random=rng(3781+floor(p.x*13+p.y*79)+serial++*93);
      const edge=cfg.edges[p.letter], [l,u,r,v]=letters[p.letter];
      const n=min(count,m?9:7);
      for(let i=0;i<n;i++){
        // Release a few beads from the highest and lowest stroke on either side.
        // Their paths open into the line spacing even between two wide glyphs.
        const side=i%2?1:-1,low=i>=2&&i<4;
        let j=2*floor((i+random())/n*edge.length*.5);
        if(i<4){
          let score=-Infinity;
          for(let k=0;k<edge.length;k+=2){
            const s=(low?1:-1)*edge[k+1]+side*.56*edge[k];
            if(s>score){j=k;score=s;}
          }
        }
        const x=l+edge[j],y=u+edge[j+1],dt=.24+.04*random();
        const rise=y-u+(p.letter<7?14+21*random():10+8*random())*amp;
        const fall=v-y+(p.letter>=14?34+11*random():11+9*random())*amp;
        const vx=(i<4?side*(81+66*random()):(random()-.5)*413)*amp;
        const vy=i<4?((low?fall:-rise)/dt-440*dt):-(116+random()*232)*amp;
        loose.push({x,y,t:p.t+.28-dt,vx,vy:max(vy,-sqrt(1760*max(0,y-14))),
          ttl:(.64+.21*random())*(m?1.26:1),size:(3.85+3.46*random())*amp});
      }
      if(loose.length>46)loose.splice(0,loose.length-46);
    }
    const avoidSplash=[cfg.glass,cfg.view].map(([x,y,a,b])=>[x,y,x+a,y+b]).concat([book,cfg.pen]);
    function snippets(t,budget){
      loose=loose.filter(p=>t-p.t<p.ttl);
      for(let j=loose.length-1;j>=max(0,loose.length-max(10,46*budget));j--){
        const p=loose[j],u=t-p.t;
        if(u<0)continue;
        const travel=(1-exp(-1.8*u))/1.8;
        const x=p.x+travel*p.vx,y=p.y+p.vy*u+440*u*u;
        if(avoidSplash.some(box=>within(x,y,box,14)))continue;
        const a=ease((1-u/p.ttl)*2.16)*ease((cfg.ink[3]+82-y)/60);
        const z=p.size*(1-.27*u),stretch=1+.31*clamp(abs(880*u+p.vy)/350);
        spot(air,bead,x,y,z,z*stretch,a);
      }
    }

    function streak(g,mid,y,wide,H,a,leather=false){
      const hue=leather?'#e3f7ff':'#ffe198';
      g.fillStyle=ramp(g.createLinearGradient(mid-wide,y+H*.5-wide*.29,mid+wide,y+H*.5+wide*.29),[
        [0,hue+'00'],[.25,hue+'34'],[.438,hue+'88'],[.505,'#fffef5fc'],
        [.588,hue+'94'],[.74,hue+'3e'],[1,hue+'00']]);
      g.globalAlpha=clamp(a);g.fillRect(mid-wide-H*.35,y,wide*2+H*.7,H);g.globalAlpha=1;
    }
    function metals(t){
      for(let i=0;i<glints.length;i++){
        const item=glints[i],{name,g,x,y,W,H}=item;
        const words=i===2,target=['book','pen','letter','book'][i];
        const phase=i===3?10:mod(t-[3.8,1.93,.31][i],[7.63,6.37,8.35][i])/[1.47,1.49,1.78][i];
        const ttl=m?1.76:1.26,active=taps.filter(p=>p.kind===target&&t-p.t<ttl);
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
          const u=(t-p.t)/ttl,a=ease((t-p.t)/.082)*ease((1-u)*1.36);
          if(words){
            if(shed[p.letter]!==p.t)continue;
            const [l,b,r,d]=letters[p.letter],gold=p.letter>=14;
            g.save();g.beginPath();g.rect(l,b,r-l,d-b);g.clip();
            g.fillStyle=gold?(m?'#634208':'#764e0d'):(m?'#00587a':'#004972');g.globalAlpha=a;
            g.fillRect(l,b,r-l,d-b);
            streak(g,l+(r-l)*(u*2.02-.025),b,max(14,(r-l)*.24),d-b,a*(m?.39:.31),!gold);
            g.restore();
          }else if(i!==0&&p===active[active.length-1]){
            const at=p.x+.29*(p.y-y-H*.5),dir=p.x<x+W*.5?1:-1;
            const first=at-dir*min(197,W*.4),last=x+W*(dir>0?1.25:-.25);
            const u0=.28/ttl;
            const mid=u<u0?first+(at-first)*u/u0:at+(last-at)*ease((u-u0)/(1-u0)*1.31);
            if(i===3){
              streak(g,mid,y,92*amp,H,(m?.48:.4)*a,true);
              mask(g,'stamp');
            }else{
              g.fillStyle='#78570f';g.globalAlpha=(m?.56:.49)*a;
              g.fillRect(x,y,W,H);g.globalAlpha=1;
              streak(g,mid,y,W*(m?.21:.16),H,a*.83);
            }
          }
          item.clear=false;
        }
        if(!item.clear)mask(g,name,'destination-in');
      }
    }

    // Prepaint the shaded and sunlit sides together. The ends taper to zero.
    const breeze=(()=>{
      const g=surface(320,112);
      const shade=ramp(g.createLinearGradient(0,0,320,0),[
        [0,'#8f7a5a00'],[.32,'#8f7a5a4a'],[.57,'#8c765468'],[1,'#9a866600']]);
      const lit=ramp(g.createLinearGradient(0,0,320,0),[
        [0,'#fffdf400'],[.33,'#fffdf4df'],[.57,'#ffffff'],[1,'#fffdf400']]);
      for(const [l,y,len,bend,size,a] of [[12,28,253,-35,6,.68],[0,51,320,-43,9,1],[84,83,221,-30,5,.69]]){
        for(const [dy,k,opacity] of [[7,2.15,.12],[6,1.3,.25],[5,1,.43],[0,.97,.97]]){
          const z=y+dy,w=size*k;
          g.globalAlpha=a*opacity;g.fillStyle=dy?shade:lit;
          g.beginPath();g.moveTo(l,z);
          g.bezierCurveTo(l+.35*len,z+bend-w,l+.65*len,z-bend-w,l+len,z);
          g.bezierCurveTo(l+.65*len,z-bend+w,l+.35*len,z+bend+w,l,z);g.fill();
        }
      }
      return g.canvas;
    })();
    function gust(g,x,y,angle,len,height,strength){
      if(strength<.01)return;
      g.save();g.translate(x,y);g.rotate(angle);
      spot(g,breeze,0,0,len*.5,height*.5,strength);g.restore();
    }
    let hasWind=false;
    function airInput(t,budget){
      if(hasWind)wipe(gusts);
      hasWind=false;
      for(const p of taps.slice(-5)){
        const u=(t-p.t)/(m?1.42:1.12);
        if(u>=1||p.kind!=='wall')continue;
        const a=ease(u/.077)*ease((1-u)*1.3);
        const {x,y}=p,scale=min(1,max(.62,min(y,h-y)/(72*amp)));
        const direction=x<cx?1:-1;
        const length=(131+173*ease(u*1.4))*amp*scale*(m?1.09:1);
        const high=(49+53*ease(u*1.85))*amp*scale*(m?1.28:1);
        const rx=min(w-length*.47,max(length*.47,x+direction*u*54*amp));
        const ry=min(h-high*.49,max(high*.49,y));
        gust(gusts,rx,ry,-.03*direction,length,high,a*(m?1:.88));
        if(budget>.55){
          const f=ease((t-p.t)/((p.delay||.2)+.26)),v=sin(f*PI);
          gust(gusts,x+(cx-x)*f,y+(cy-y)*f-19*v,Math.atan2(cy-y,cx-x),154*amp,48*amp,v*a*.56);
        }
        hasWind=true;
      }
      for(let i=max(1,trail.length-Math.round(4*budget));i<trail.length;i++){
        const p=trail[i],u=t-p.t;if(!p.magnitude)continue;
        const q=p.magnitude*amp,v=u*q*185;
        gust(gusts,p.x+p.vx*v,p.y+p.vy*v,Math.atan2(p.vy,p.vx),67+161*q,25+35*q,
          ease(1-u/.61)*(.19+q*.58)/(trail.length-i));
        hasWind=true;
      }
      if(hasWind){mask(gusts,'type');mask(gusts,'book');mask(gusts,'pen');}
    }

    function locate(t,x,y){
      const letter=glyph(x,y);
      if(letter>=0)return {kind:'letter',letter};
      if(inside(x,y,cfg.spine))return {kind:'book'};
      if(segment(x,y,...cfg.tip)<(m?46:34))return {kind:'pen'};
      const [X,Y,W,H]=cfg.glass;
      if(within(x,y,[X,Y,X+W,Y+H],m?23:11))return {kind:'glass'};
      if(cfg.arch&&y<bayY+bayH){
        const [a,b,c,d]=cfg.arch;
        if(hypot((x-a)/c,(y-b)/d)>1.01)return {kind:'wall'};
      }
      if(onBoat(t,x,y))return {kind:'boat'};
      if(within(x,y,[bayX,lineY-5,bayX+bayW,bayY+bayH],4))return {kind:'sea'};
      return {kind:'wall'};
    }
    function tap(t,x,y,requested){
      if(requested==='glass'){const [a,b,c,d]=cfg.glass;x=a+c*.5;y=b+d*.4;}
      const p={x,y,t,...locate(t,x,y)};
      if(p.kind==='letter'){
        const repeat=t-shed[p.letter]<.15;shed[p.letter]=t;
        fragments(p,repeat?4:(m?9:7));
      }
      if(p.kind==='wall')p.delay=min(.36,.025+hypot(cx-x,cy-y)/(m?2260:2910));
      if(p.kind==='boat')puff(t);
      taps.push(p);if(taps.length>24)taps.shift();
      return p.kind;
    }
    let hadDrops=false;
    function clear(){
      taps=[];trail=[];loose=[];serial=0;shed.fill(-Infinity);resetSea();
    }
    function draw(t,budget=1){
      taps=taps.filter(p=>t-p.t<4);trail=trail.filter(p=>t-p.t<.71);
      const q=budget*(1-.27*ease((taps.length-6)/8));
      light(t);airInput(t,q);waves(t,q);drink(t,q);
      if(hadDrops)wipe(air);
      hadDrops=loose.length>0;
      if(hadDrops){snippets(t,q);mask(air,'type');}
      metals(t);
    }
    return {draw,layers,w,h,tap,brush,clear,locate,boatPose};
  }


  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="유리잔 속 얼음 흔들기"></button>'+
    '<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
  section.appendChild(hero);
  const stage=hero.querySelector('.bhnw-stage'),control=hero.querySelector('.bhnw-control'),branch=hero.querySelector('.bhnw-branch');
  let art,ticket=0,t=0,paused=false,visible=false,raf=0,last,due,down;
  let budget=1,targetBudget=1,elapsed=0,samples=0,cost=0;
  function animate(ms){
    // Stay near 60 Hz on fast displays without halving the rate at 75 Hz.
    if(last===undefined||ms>=due-1.5){
      const diff=last===undefined?0:Math.max(0,ms-last);
      if(!diff||ms-due>18)due=ms;
      due+=1000/60;
      last=ms;t+=Math.min(80,diff)/1000;
      const began=performance.now();
      try{art.draw(t,budget);}
      catch{fallback();return;}
      cost+=Math.min(30,performance.now()-began);
      elapsed+=diff;samples++;
      if(elapsed>=950){
        const fps=samples*1000/elapsed,mean=cost/samples;
        if(fps<41||mean>4)targetBudget=Math.max(.42,targetBudget-.19);
        else if(fps>52&&mean<3.3)targetBudget=Math.min(1,targetBudget+.065);
        elapsed=samples=cost=0;
      }
      budget+=Math.max(-.009,Math.min(.003,targetBudget-budget));
    }
    raf=requestAnimationFrame(animate);
  }
  function sync(){
    const ready=!!art&&!reduced.matches;
    hero.classList.toggle('ready',ready);
    hero.classList.toggle('running',ready&&!paused);
    branch.disabled=!ready||paused;
    control.setAttribute('data-paused',String(paused));
    control.setAttribute('aria-label',paused?'움직임 재생':'움직임 멈춤');
    if(ready&&!paused&&visible&&!document.hidden){
      if(!raf)raf=requestAnimationFrame(animate);
    }else{
      cancelAnimationFrame(raf);raf=0;last=undefined;down=null;elapsed=samples=cost=0;
    }
  }
  function fallback(){
    // Keep the responsive picture mounted through decode and render failures.
    art=null;stage.replaceChildren();sync();
  }
  async function load(name){
    const img=new Image();
    img.src=new URL(name,base).href;
    await img.decode();
    return img;
  }
  async function prepare(){
    const id=++ticket,small=phone.matches,k=small?'mobile':'pc';
    fallback();budget=targetBudget=1;
    if(reduced.matches)return;
    try{
      await new Promise(requestAnimationFrame);
      if(id!==ticket)return;
      const plates=await Promise.all(['desk-'+k+'.avif','summer-'+k+'.webp','mattes-'+k+'.webp'].map(load));
      if(id!==ticket)return;
      const next=compose(small?mobile:pc,...plates);
      next.draw(t,1);
      stage.replaceChildren(...next.layers);
      art=next;sync();
    }catch{
      if(id===ticket)fallback();
    }
  }
  control.addEventListener('click',()=>{paused=!paused;sync();});
  const active=e=>art&&!paused&&!reduced.matches&&e.target!==control;
  function point(e){
    const b=hero.getBoundingClientRect();
    return [(e.clientX-b.left)*art.w/b.width,(e.clientY-b.top)*art.h/b.height];
  }
  const cancel=()=>{down=null;};
  const near=e=>Math.hypot(e.clientX-down.x,e.clientY-down.y)<=10;
  hero.addEventListener('pointerdown',e=>{
    cancel();
    if(!active(e)||!e.isPrimary||e.button!==0)return;
    const [u,v]=point(e);down={id:e.pointerId,x:e.clientX,y:e.clientY,u,v,t};
  },{passive:true});
  hero.addEventListener('pointermove',e=>{
    if(!active(e)||!e.isPrimary||down&&near(e))return;
    const anchor=down;cancel();
    art.brush(t,...point(e),e.pointerType!=='mouse',anchor);
  },{passive:true});
  hero.addEventListener('pointercancel',cancel);
  hero.addEventListener('pointerleave',cancel);
  hero.addEventListener('pointerup',e=>{
    if(active(e)&&down&&down.id===e.pointerId){
      if(near(e))art.tap(t,...point(e));
      else art.brush(t,...point(e),e.pointerType!=='mouse',down);
    }
    cancel();
  },{passive:true});
  branch.addEventListener('click',e=>{
    if(active(e)&&e.detail===0)art.tap(t,0,0,'glass');
  });
  window.__layers={
    seek(seconds){
      if(!Number.isFinite(seconds)||seconds<0||seconds>Number.MAX_SAFE_INTEGER)throw RangeError('Invalid time');
      t=seconds;paused=true;sync();
      if(art){art.clear();art.draw(t,1);}
    },
    tap(x,y){
      if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>1||y<0||y>1)throw RangeError('Expected fractions from 0 to 1');
      if(!art)return null;
      const hit=art.tap(t,x*art.w,y*art.h);
      if(paused){t+=.28;art.draw(t,1);}
      return hit;
    }
  };
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();}).observe(hero);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',prepare);
  phone.addEventListener('change',prepare);
  prepare();
})();
