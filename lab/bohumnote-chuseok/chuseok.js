/* 보험노트 | 추석 · 보름달과 송편 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

  const pc={"w":2172,"h":724,"window":[1412,150,286],"moon":[1392,133,99],"tie":[1392,133],"ink":[82,99,1063,342],"underline":[635,334,1048,342],"letters":[[83,102,170,182],[174,99,255,191],[264,100,351,191],[377,100,455,191],[464,101,551,191],[554,100,645,191],[645,107,729,181],[735,161,756,195],[85,226,170,317],[169,226,250,316],[257,226,334,317],[364,226,438,317],[448,226,526,317],[531,227,613,317],[633,226,712,317],[716,226,794,317],[799,226,882,316],[887,228,957,317],[967,228,1047,317],[1044,294,1062,312]],"book":[1622,177,2106,623],"stamp":[1783,270,1983,368],"spine":[1761,179,2086,193,2101,209,2105,252,2005,585,1982,609,1938,622,1640,584,1622,561,1627,534,1753,196],"pen":[427,458,790,616],"tip":[429,614,768,478],"pin":[1640,23,202],"plate":[910,470,478,204],"cakes":[[1150,480,10],[1043,516,7],[1257,518,-19],[1144,522,9],[1069,574,10],[1216,577,-16]],"masks":{"type":[0,981,243,82,99,981,243],"book":[247,484,446,1622,177,484,446],"pen":[697,363,158,427,458,363,158],"stamp":[859,200,98,1783,270,200,98],"opening":[961,572,572,1126,-136,572,572],"valley":[1537,286,143,1126,150,572,286],"plate":[1684,478,204,910,470,478,204]},"sprites":{"moon":[0,0,198,198],"cake5":[206,0,158,111],"knot":[372,0,84,101],"cake4":[464,0,157,101],"cake2":[0,206,154,99],"cake3":[162,206,147,95],"cake0":[317,206,148,94],"cake1":[473,206,144,92],"cloud0":[0,313,489,76],"cloud1":[0,397,489,72],"fringe":[497,397,84,61],"loop":[589,397,84,42]}};
  const mobile={"w":1122,"h":1402,"window":[906,546,261],"moon":[911,503,102],"tie":[911,503],"ink":[63,50,800,452],"underline":[64,443,597,451],"letters":[[65,55,164,143],[169,50,260,153],[267,52,362,153],[387,52,474,154],[482,54,576,154],[580,52,678,154],[678,61,769,142],[775,120,799,159],[69,185,165,287],[164,185,256,286],[264,186,352,287],[386,186,470,287],[483,186,571,287],[577,187,671,286],[65,318,163,423],[167,319,265,424],[272,317,374,423],[379,319,465,424],[479,319,576,424],[576,397,599,420]],"book":[453,857,1004,1354],"stamp":[636,957,864,1074],"spine":[650,857,982,875,999,895,1001,938,900,1308,860,1347,819,1354,470,1308,452,1287,459,1254,607,870],"pen":[79,1112,325,1307],"tip":[80,1305,312,1126],"pin":[722,395,224],"plate":[49,799,480,204],"cakes":[[290,809,10],[182,845,7],[397,847,-19],[284,851,9],[208,903,10],[356,906,-16]],"masks":{"type":[0,737,402,63,50,737,402],"book":[406,551,497,453,857,551,497],"pen":[907,246,195,79,1112,246,195],"stamp":[1106,228,117,636,957,228,117],"opening":[1227,522,522,645,285,522,522],"valley":[1753,261,130,645,546,522,261],"plate":[1887,480,204,49,799,480,204]},"sprites":{"moon":[0,0,204,204],"knot":[212,0,93,112],"cake5":[313,0,159,111],"cake4":[480,0,157,101],"cake2":[0,212,155,100],"cake0":[163,212,149,95],"cake3":[320,212,147,95],"cake1":[475,212,144,92],"cloud0":[0,320,489,76],"cloud1":[0,404,489,72],"fringe":[497,404,93,68],"loop":[598,404,93,47]}};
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
    let taps=[],trail=[];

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

    const [wx,wy,wr]=cfg.window,[px,py,pw,ph]=cfg.plate,mr=cfg.moon[2];
    const [pinX,pinY,pendantH]=cfg.pin;
    const moonlight=patch(0,0,w,h,.265);
    const opening=patch(wx-wr,wy-wr,wr*2,wr*2);
    const mist=patch(wx-wr,wy,wr*2,wr,.5,false);
    const ornament=patch(pinX-163,pinY-16,326,pendantH+48);
    const gleam=glow([[0,'#fffcdfff'],[.27,'#fff4ccd9'],[.64,'#ffe8b761'],[1,'#ffe9c200']],192);
    const moonHalo=glow([[0,'#ffe7baff'],[.38,'#ffd282b5'],[.485,'#ffe6b581'],[.54,'#ffe2b450'],[.72,'#ffcf9c1c'],[1,'#ffd0a800']],320);
    const occlusion=surface(moonlight.canvas.width,moonlight.canvas.height);
    occlusion.scale(occlusion.canvas.width/w,occlusion.canvas.height/h);
    for(const n of ['book','pen','plate']){
      // Protect the contact edge after bilinear upscaling, too.
      for(const dx of [-5,0,5])for(const dy of [-5,0,5])mask(occlusion,n,'source-over',dx,dy);
    }
    // At this scale the ballpoint can be narrower than a canvas pixel.
    const [nibX,nibY]=cfg.tip;
    occlusion.beginPath();occlusion.arc(nibX,nibY,16,0,tau);occlusion.fill();
    occlusion.beginPath();occlusion.arc(wx,wy,wr,0,tau);occlusion.fill();
    // Keep the broad desk projection clear of the type, even when tapping the moon.
    occlusion.fillRect(0,0,cfg.ink[2]+4,cfg.ink[3]+6);
    const silk=surface(408,140);
    for(const [y,len,thick,a] of [[65,202,60,.69],[53,201,14,.87],[90,152,7,.49],[32,165,4,.42]]){
      spot(silk,gleam,204,y,len,thick,a);
    }

    // Preserve shadow detail over the disc, silver lining over the darker sky.
    const cloudBanks=[0,1].map(i=>{
      const c=sprite['cloud'+i],shade=surface(c.width,c.height);
      shade.drawImage(c,0,0);
      shade.globalCompositeOperation='source-atop';
      shade.fillStyle='#3e4569';shade.globalAlpha=.54;shade.fillRect(0,0,c.width,c.height);
      return shade.canvas;
    });
    const brightMoon=surface(mr*2,mr*2);
    brightMoon.drawImage(sprite.moon,0,0);
    brightMoon.globalCompositeOperation='source-atop';brightMoon.fillStyle='#fffce4';
    brightMoon.globalAlpha=.7;brightMoon.fillRect(0,0,mr*2,mr*2);
    const velvet=glow([[0,'#242735c7'],[.35,'#29244067'],[1,'#38274400']]);
    function force(t){
      let gust=0,lift=0,chime=0,clear=0,burst=0,pulse=0;
      for(const p of taps){
        const u=t-p.t;
        if(u<0)continue;
        if(p.kind==='moon'||p.kind==='wall'){
          const age=u-(p.delay||0),q=age/(m?2.85:2.29);
          const v=ease(age/.34)*ease((1-q)*1.65)*(p.kind==='moon'?1:.47);
          clear=max(clear,v);
          pulse=max(pulse,v*exp(-max(0,age-.22)*1.84));
        }
        if(p.kind==='songpyeon')burst=max(burst,ease(u/.13)*ease(1-u/(m?1.81:1.4)));
        if(p.kind==='tassel')chime=max(chime,ease(u/.12)*ease(1-u/1.75));
      }
      for(const p of trail){
        const u=t-p.t;
        if(u<0)continue;
        const mag=p.magnitude*ease(1-u/.78)*(.38+.62*ease(u/.125));
        gust+=mag*p.vx;lift+=mag*p.vy;
        if(abs(p.x-wx)<wr*1.22&&abs(p.y-wy)<wr)clear=max(clear,mag*.41);
      }
      return {gust:Math.tanh(gust*.9),lift:Math.tanh(lift*.9),chime,clear,burst,pulse};
    }
    // Each veil consists of independently shearing filaments. Periods are
    // longer than the aperture plus the veil, keeping the wrap out of sight.
    function night(t,budget,f){
      const g=opening;wipe(g);
      const {clear,pulse,gust,lift}=f;
      const fields=[];
      let cover=0;
      for(const [j,speed,offset,row,wide,high,opa] of [
        [0,1.17,-1.65,.32,4.53,1.03,.97],[1,-.84,1.865,-.51,4.16,.81,.84],
        [2,.47,2.65,.92,5.32,.98,.92],[3,-.28,-.72,1.22,4.35,.54,.94],
        [4,.77,4.58,.02,3.69,.69,.78],[5,-.38,4.2,-.82,4.05,.5,.81]]){
        const dir=j%2?-1:1,period=10.62;
        const anchor=mod(t*speed+offset+period/2,period)-period/2;
        const x=anchor+gust*.84;
        const y=row+.208*sin(t*(1.74-.094*j)+j*7)+.19*lift;
        const span=wide*(1+.089*sin(t*.9+j));
        const weight=ease((period*.5-abs(anchor))/.84);
        cover+=opa*weight*exp(-x*x*8.4/(span*span)-y*y*1.93);
        if(weight>.001&&abs(x)<3.15+span/2)fields.push([j,x,y,span,high,opa*weight]);
      }
      // Attenuate overlapping banks before they can obscure the harvest moon.
      const veilGain=1-.53*ease((cover-.984)/.944);
      const muted=ease((cover-.195)/1.13)*(1-clear);
      const lum=clamp(1-.976*muted+clear+.04*sin(t*1.7));
      f.lum=lum;
      spot(g,moonHalo,cx,cy,mr*2.33,mr*2.33,.38+.61*lum+.24*clear);
      spot(g,gleam,cx,cy,mr*2.74,mr*2.74,.09+.19*lum+.28*clear);
      const radius=mr*(1+clear*(m?.108:.07)+pulse*.035);
      spot(g,sprite.moon,cx,cy,radius,radius,1);
      spot(g,brightMoon.canvas,cx,cy,radius,radius,.017+.36*lum+.267*clear);
      for(const [j,x,y,span,high,opa] of fields){
        const mirror=j%2?-1:1;
        const a=opa*veilGain*(1-.765*clear),amount=high*(1+.14*sin(1.48*t+j*3));
        // Split each filament field around the disc on contact, regardless of
        // whether its original drift was to the left or right.
        const ratio=Math.tanh((x+.32*mirror)*2.2);
        const X=cx+mr*(x+ratio*clear*1.96),Y=cy+y*mr;
        const W=span*mr,H=mr*amount,sky=sprite['cloud'+(j%2)],shade=cloudBanks[j%2];
        if(abs(X-wx)>wr+.59*W)continue;
        g.save();g.translate(X,Y);
        g.rotate(.098*sin(j*4.2+1)+.063*sin(t*.91+j));
        g.scale(mirror,1);
        const twist=.61*sin(t*.72+j*.9);
        spot(g,shade,twist*13,3,W*.53,H*.54,a*.97);
        const silver=exp(-.38*x*x-.83*y*y);
        spot(g,sky,-twist*27,-H*.16,W*.48,H*.46,a*(.53+.28*lum+.25*silver));
        if(silver>.16&&budget>.72){
          // Offset a thin crest towards the moon as the bank crosses it.
          spot(g,sky,-mirror*x*16,-H*(y<0?-.05:.19),W*.38,H*.275,a*silver*.51);
        }
        if(budget>.58){
          const q=t*1.39+j*2.62;
          spot(g,sky,.074*W*sin(q),-.09*H+.12*H*cos(q),W*(.34+.08*cos(q*.78)),H*.36,a*.68);
        }
        g.restore();
      }
      // The three low veils recede behind the near shoulders of the landscape.
      wipe(mist);
      for(let i=0;i<3;i++){
        const u=sin(t*(.36+i*.075)+4*i+1),v=cos(t*.71+i*3);
        spot(mist,sprite['cloud'+(i%2)],wx+u*wr*.47,wy+wr*(.455+i*.09+.021*v),wr*.78,wr*(.064+.019*v),.56+.24*v);
      }
      mask(mist,'valley','destination-in');
      g.drawImage(mist.canvas,wx-wr,wy,wr*2,wr);
      for(const p of taps.slice(-5)){
        const u=(t-p.t)/(m?1.6:1.2);
        if(p.kind!=='moon'||u>=1||hypot(cx-p.x,cy-p.y)<mr)continue;
        const travel=ease(u*1.38),a=ease(u*9)*ease((1-u)*1.37);
        const x=p.x+(cx-p.x)*travel,y=p.y+(cy-p.y)*travel;
        spot(g,sprite.cloud1,x,y,133*amp,26*amp,a*.63);
        spot(g,gleam,x,y,102*amp,29*amp,a*.39);
      }
      mask(g,'opening','destination-in');
      // Brush a highlight tangentially across the wood when the rim is touched.
      for(const p of taps.slice(-3)){
        const u=(t-p.t)/(m?1.51:1.17),dx=p.x-wx,dy=p.y-wy;
        if(p.kind!=='moon'||u<0||u>=1||hypot(dx,dy)<wr*.79)continue;
        const theta=Math.atan2(dy,dx)+.44*ease(u)-.09;
        g.save();g.translate(wx,wy);g.rotate(theta);
        g.beginPath();g.arc(0,0,wr-1,0,tau);g.clip();
        spot(g,gleam,wr*.906,0,wr*.108,wr*.338,.46*ease(u*8)*ease((1-u)*1.32));
        g.restore();
      }
      wipe(moonlight);
      const beamX=wx-(m?407:478),beamY=py+ph*.55;
      // The moonlight and the narrow shadows between rays change together.
      moonlight.save();moonlight.translate(beamX,beamY);
      moonlight.rotate(m?-.32:-.23);
      spot(moonlight,velvet,-111,-15,678,167,.165*(1-lum));
      moonlight.restore();
      moonlight.save();moonlight.translate(beamX-91*clear+gust*34,beamY);
      moonlight.rotate(m?-.29:-.21);
      spot(moonlight,silk.canvas,0,0,(m?561:756)*(1+.18*clear),201+86*clear,.064+lum*.51+clear*.38);
      spot(moonlight,gleam,121,11,366,113,.045+.28*lum+.38*clear);
      if(clear>.01)spot(moonlight,silk.canvas,460-914*(1-pulse),35,305,82,pulse*.77);
      moonlight.restore();
      moonlight.save();moonlight.resetTransform();moonlight.globalCompositeOperation='destination-out';
      moonlight.drawImage(occlusion.canvas,0,0);moonlight.restore();
    }
    // Two joint pendulum. The strands hang from the moving ferrule, with
    // successively longer periods and a wider fan towards the two edges.
    const tasselTufts=Array.from({length:21},(_,j)=>{
      const src=sprite.fringe,G=surface(src.width,src.height);
      G.drawImage(src,0,0);G.globalCompositeOperation='destination-in';
      const mid=src.width*.5,r=src.width*.283;
      G.beginPath();G.moveTo(mid+r*(j-10.5)*.046-1.1,0);G.lineTo(mid+r*(j-9.5)*.046+1.1,0);
      G.lineTo(mid+r*(j-9.5)*.098+1.2,src.height);G.lineTo(mid+r*(j-10.5)*.098-1.2,src.height);G.fill();
      return G.canvas;
    });
    function swing(t,f=force(t)){
      
      function angle(lag){
        const q=t-lag;
        const n=.15*sin(q*2.75-1.14)+.06*sin(q*4.36+.8)+.033*sin(q*1.48+3);
        const wind=n+f.gust*.16+(m?-.04:.045)*f.clear;
        let target=wind;
        for(const p of taps){
          if(p.kind!=='tassel')continue;
          const d=max(0,t-p.t-lag*.64);
          target+=(m?-.664:.86)*sin(d*6.45)*exp(-d*.95)*ease(d/.066)*ease(4-d);
        }
        // The mobile hook hangs on the left. The first impulse opens outwards.
        return limit(target,m?(target>0?.199:.536):(target>0?.6:.51));
      }
      const a=angle(0),b=angle(.129),c=angle(.252);
      const h=pendantH,A=h*.208,B=h*.496,C=h*.294;
      const x=pinX+A*sin(a),y=pinY+A*cos(a),u1=x+B*sin(b),v1=y+B*cos(b);
      return {x,y,a,b,c,u1,v1,tx:u1+C*.59*sin(c),ty:v1+C*.59*cos(c),kx:x+B*.46*sin(b),ky:y+B*.46*cos(b)};
    }
    const pinHead=(()=>{
      const g=surface(28,28);
      g.fillStyle=ramp(g.createRadialGradient(17,8,1,14,14,13),[[0,'#fff9cd'],[.3,'#fbd38c'],[.6,'#b8813d'],[.87,'#795129'],[1,'#361d16']]);
      g.beginPath();g.arc(14,14,12,0,tau);g.fill();return g.canvas;
    })();
    function hang(t,budget,f){
      const g=ornament,{a,b,c,x,y,u1,v1,kx,ky}=swing(t,f);
      wipe(g);
      spot(g,velvet,kx-5,ky+4,pendantH*.24,pendantH*.25,.5);
      const lift=f.chime,scale=1+lift*(m?.18:.13);
      const limb=(src,x,y,angle,k=1)=>{
        g.save();g.translate(x,y);g.rotate(-angle);
        g.drawImage(src,-src.width*k/2,0,src.width*k,src.height);g.restore();
      };
      limb(sprite.loop,pinX,pinY,a);
      const fan=.028+.057*abs(sin(3.67*t+1.5))+.27*lift+.065*abs(f.gust);
      for(let i=0;i<21;i++){
        const j=i%2===0?i/2:21-(i+1)/2;
        limb(tasselTufts[j],u1,v1-1,c+fan*(j-10)/10+.014*sin(t*6+j*.31));
      }
      limb(sprite.knot,x,y-1,b,scale);
      spot(g,velvet,pinX-1,pinY+8,12,11,.75);
      spot(g,pinHead,pinX,pinY+5,6+lift*2,6+lift*2,1);
    }

    const cakes=patch(px-72,py-180,pw+144,ph+221);
    const steamTop=m?cfg.ink[3]+24:py-207;
    const steam=patch(px-75,steamTop,pw+150,py+ph-steamTop);
    const baseShadows=glow([[0,'#201421fa'],[.55,'#211219cf'],[.77,'#2a181b72'],[1,'#30202a00']],114);
    const meals=cfg.cakes.map(([x,y,deg],i)=>{
      const src=sprite['cake'+i],{width:W,height:H}=src, oil=surface(W,H);
      oil.drawImage(src,0,0);
      oil.globalCompositeOperation='source-in';
      oil.fillStyle=ramp(oil.createLinearGradient(0,0,W*.12,H),[[0,'#ffebbd6f'],[.48,'#fffceb18'],[.9,'#30212b22']]);
      oil.fillRect(0,0,W,H);
      const under=surface(W+36,H+36);
      under.shadowColor='#1c0f17c4';under.shadowBlur=10;under.shadowOffsetX=-6;under.shadowOffsetY=5;
      under.drawImage(src,18,18);under.shadowColor='#2d1612ed';under.shadowBlur=4;
      under.shadowOffsetX=-2;under.shadowOffsetY=4;
      under.drawImage(src,18,18);
      const bands=surface(W,H);
      // Narrow sesame-oil reflections are confined to the upper curved surface.
      const reflection=surface(W,H);
      for(const [cx,cy,len,angle] of [[.55,.32,.44,-.21],[.4,.42,.35,-.42],[.73,.27,.19,.46]]){
        reflection.save();reflection.translate(cx*W,cy*H);reflection.rotate(angle);
        spot(reflection,gleam,0,0,len*W,7,.81);reflection.restore();
      }
      reflection.globalCompositeOperation='destination-in';reflection.drawImage(src,0,0);
      return {x,y,i,W,H,src,under:under.canvas,oil:oil.canvas,bands,reflection:reflection.canvas,rot:deg*PI/180};
    });
    function poses(t,f=force(t)){
      return meals.map(item=>{
        const {i,x,y}=item;
        let hop=0,squish=0,dx=0,roll=0,shift=0,nudge=0;
        const duration=m?1.3:1.4;
        for(const p of taps){
          if(p.kind!=='songpyeon')continue;
          const u=(t-p.t)/duration;
          if(u<0||u>=1.2)continue;
          const other=meals[p.i],mx=x-other.x,my=y-other.y,d=hypot(mx,my);
          if(i===p.i){
            const v=clamp((u-.098)/.398);
            const bounce=sin(v*PI);
            const land=max(0,u-.486);
            hop=max(hop,(m?71:84)*bounce+(m?12:14)*sin(PI*clamp(land/.19)));
            const flatten=ease(u/.071)*ease((.187-u)/.093);
            const spring=exp(-land*7)*sin(land*34);
            squish+=flatten*.34-.106*bounce+spring*.154;
            roll+=((i%2?.12:-.12)+limit((p.x-x)/230,.095))*bounce;
          }else{
            const impact=sin(PI*clamp(u/.53))*ease((246-d)/155);
            dx+=mx/max(18,d)*impact*(m?27:32);
            shift+=my/max(18,d)*impact*13;
            roll-=mx/max(18,d)*impact*.16;nudge=max(nudge,impact);
          }
        }
        const deform=limit(squish,.431);
        return {...item,dx:limit(dx,40),dy:limit(shift,17)-hop,hop,
          angle:item.rot+limit(roll,.24),sx:1+deform*.68+.05*nudge,sy:1-deform-.07*nudge};
      });
    }
    function cakeAt(g,z,t,f){
      const {x,y,W,H,i,under,src,angle,dx,dy,hop,sx,sy,bands,reflection}=z;
      g.save();g.translate(x+dx,y+dy+H*.44*(1-sy));g.rotate(angle);g.scale(sx,sy);
      // As the cake leaves the dish, the near shadow stays on the pine needles.
      if(hop<6){
        g.globalAlpha=1-hop/6;
        g.drawImage(under,-W*.5-18,-H*.5-18);
        g.globalAlpha=1;
      }
      g.drawImage(src,-W*.5,-H*.5);
      g.globalAlpha=.23+f.lum*.52;
      g.drawImage(z.oil,-W*.5,-H*.5);g.globalAlpha=1;
      const x0=(.5+.31*sin(t*1.72+i*4.73)+f.gust*.13)*W;
      wipe(bands);bands.drawImage(reflection,0,0);bands.globalCompositeOperation='destination-in';
      bands.drawImage(gleam,x0-W*.25,0,W*.5,H);bands.globalCompositeOperation='source-over';
      g.globalAlpha=clamp(.32+.59*f.lum+hop/70);
      g.drawImage(bands.canvas,-W*.5,-H*.5);
      g.restore();
    }
    // A soft pair of light and half-shadow across a strand. The pressure
    // pulse travels upwards along its length, then disperses into cooler air.
    const filament=(()=>{
      const g=surface(91,57);
      const d=g.createImageData(91,57);
      for(let y=0;y<57;y++)for(let x=0;x<91;x++){
        const j=(y*91+x)*4,u=(x-45)/45,v=(y-28)/28;
        const k=(exp(-((u-.079)**2)*14)*1.14-.28*exp(-((u+.31)**2)*11))*exp(-v*v*6.2);
        d.data[j]=k>0?255:116;d.data[j+1]=k>0?255:110;d.data[j+2]=k>0?250:123;d.data[j+3]=abs(k)*243;
      }
      g.putImageData(d,0,0);return g.canvas;
    })();
    function steamLift(t,budget,f,z){
      const g=steam;wipe(g);
      const step=budget<.6?21:budget<.8?27:34;
      
      const plumes=[[1,.92,0,.44],[2,.85,1.63,.54],[3,.94,3.46,.67],[4,.76,4.62,.33],[5,.68,2.17,.41]];
      for(const p of taps.slice(-6)){
        if(p.kind==='songpyeon'&&t-p.t<1.56)plumes.push([p.i,1,5+2*p.i,1,p.t]);
      }
      for(const [num,high,phase,opacity,start] of plumes){
        const q=z[num],active=start!==undefined,u=t-(start||0),theta=phase+u*(active?6.34:3.96);
        if(active&&(u<0||u>=1.56))continue;
        const originY=q.y+q.dy-q.H*.26,originX=q.x+q.dx+cos(phase)*q.W*.12;
        const rise=(originY-steamTop)*high;
        const progress=active?.17+.83*ease(u/.55):1;
        const strength=opacity*(active?.82*progress**.67*ease(u/.13)*ease((1.56-u)/1.17):1)*(m?1.25:1.29);
        const twist=(m?1.12:.97)*(1+f.burst*.37);
        const strands=budget>.67||active?2:1;
        for(let j=0;j<strands;j++){
          for(let l=0;l<=step;l++){
            const v=l/step,r=v*progress;
            const bead=theta-r*9.7+phase,pitch=theta*.63-r*7.75;
            const swirl=sin(pitch+sin(bead*.65)*.94+phase);
            const xx=originX+(v*(22+22*sin(theta*.51+phase)+f.gust*85)+
              (4+v*23)*swirl+(j-.37)*(6+v*19)*sin(bead)+6*sin(pitch*1.8+j))*twist;
            const yy=originY-rise*r+f.lift*17*sin(r*PI);
            const alongType=ease((cfg.ink[2]+107-xx)/69);
            const fade=m?1:1-alongType*ease((cfg.ink[3]+88-yy)/49);
            const envelope=ease(v*7)*ease((1-v)*2.14)*ease((yy-steamTop)/24)*fade;
            const alpha=strength*(j?.45:1)*envelope*(.66+.3*cos(bead*1.48))*(active?.86:1);
            const span=(13+(active?36:27)*sin(PI*v*.74)+6*sin(bead+1.33))*twist*(j?.82:1);
            spot(g,filament,xx,yy,span,(rise/step*2.9+4)*(j?.89:1),alpha*(active?.66:.4));
          }
        }
      }
    }
    function feast(t,budget,f){
      wipe(cakes);const z=poses(t,f);
      for(const q of z){
        spot(cakes,baseShadows,q.x+q.dx-7,q.y+q.dy+q.hop+q.H*.27,q.W*.596,q.H*.394,.94-q.hop/190);
      }
      // The order in depth stays fixed through takeoff and landing.
      for(const q of z)cakeAt(cakes,q,t,f);
      steamLift(t,budget,f,z);
    }

    // No overlay is painted at t=0. Coverage comes from the approved ink and object masks.
    const paintEffects=(()=>{
      const wind=patch(0,0,w,h,.58), fringe=patch(0,0,w,cfg.ink[3]+72);
      const shine=['stamp','pen','type','book'].map(name=>{
        const [x,y,r,b]=name==='type'?cfg.ink:cfg[name];
        return {name,g:patch(x,y,r-x,b-y),x,y,W:r-x,H:b-y,dirty:false};
      });
      const skip=surface(wind.canvas.width,wind.canvas.height);
      skip.scale(skip.canvas.width/w,skip.canvas.height/h);
      for(const key of ['book','pen','type'])mask(skip,key,'source-over');
      const [wx,wy,wr]=cfg.window,[px,py,pw,ph]=cfg.plate;
      skip.beginPath();skip.arc(wx,wy,wr+2,0,2*PI);skip.fill();
      if(cfg.masks.plate)mask(skip,'plate','source-over');
      else {
        skip.beginPath();
        skip.ellipse(px+.5*pw,py+.51*ph,pw*.53,ph*.52,0,0,2*PI);skip.fill();
      }

      // A small, soft cast of the selected glyph radiates out of its actual strokes.
      // Only the cast is expanded. The printed shape never moves or sheds fragments.
      const casts=[];
      function cast(i){
        if(casts[i])return casts[i];
        const [x,y,r,b]=letters[i],W=r-x,H=b-y;
        const [v,A,B,l,t,a,d]=cfg.masks.type;
        const g=surface(W+48,H+48);
        g.shadowColor=m?'#bd883dc0':'#c99347b0';g.shadowBlur=m?14:10;
        g.shadowOffsetX=256;
        g.drawImage(atlas,(x-l)*A/a,v+(y-t)*B/d,W*A/a,H*B/d,24-256,24,W,H);
        g.shadowOffsetX=0;g.globalAlpha=.74;
        g.shadowColor='#fffdfa';g.shadowBlur=m?6:4;
        g.drawImage(atlas,(x-l)*A/a,v+(y-t)*B/d,W*A/a,H*B/d,24,24,W,H);
        return casts[i]=g.canvas;
      }
      function streak(g,mid,y,width,H,alpha,silver=false){
        const tint=silver?'#e6edff':'#ffe49c';
        g.fillStyle=ramp(g.createLinearGradient(mid-width,y+H*.5-width*.29,mid+width,y+H*.5+width*.29),[
          [0,tint+'00'],[.27,tint+'2a'],[.435,tint+'86'],[.51,'#fffef7f2'],
          [.58,tint+'90'],[.72,tint+'38'],[1,tint+'00']]);
        g.globalAlpha=clamp(alpha);g.fillRect(mid-width-H*.35,y,width*2+H*.7,H);g.globalAlpha=1;
      }
      let hasCast=false;
      function metals(t){
        const ttl=m?1.77:1.27,active=[];
        let pen,book;
        for(const p of taps){
          if(t<p.t||t-p.t>=ttl)continue;
          if(p.kind==='letter')active[p.i??p.letter]=p;
          if(p.kind==='pen')pen=p;
          if(p.kind==='book')book=p;
        }
        if(hasCast)wipe(fringe);
        hasCast=false;
        for(const [j,item] of shine.entries()){
          const {name,g,x,y,W,H}=item,words=j===2;
          const phase=j===3?10:mod(t-[4.26,2.16,.43][j],[8.82,6.91,8.47][j])/[1.41,1.44,1.69][j];
          const tap=j===1?pen:j===3?book:null;
          if(item.dirty)wipe(g);
          item.dirty=false;
          if(phase<=1&&!tap&&!(words&&active.length)&&!(j===0&&book)){
            const l=words?letters[14][0]:x,top=words?letters[14][1]-3:y;
            g.save();g.beginPath();g.rect(l,top,x+W-l,y+H-top);g.clip();
            streak(g,l+(x+W-l)*(1.58*phase-.29),top,(x+W-l)*.25,y+H-top,
              (words?.39:j?.66:.58)*ease(phase*6)*ease((1-phase)*6));
            g.restore();item.dirty=true;
          }
          if(words)active.forEach((p,i)=>{
            const u=(t-p.t)/ttl,a=ease((t-p.t)/.078)*ease((1-u)*1.39);
            const [l,b,r,d]=letters[i],gold=i>=14;
            const tile=cast(i),spread=1+ease(u*2.6)*(m?.1:.089);
            spot(fringe,tile,(l+r)/2,(b+d)/2-3*u,tile.width*.5*spread,tile.height*.5*spread,a*.86);
            hasCast=true;
            g.save();g.beginPath();g.rect(l,b,r-l,d-b);g.clip();
            g.fillStyle=gold?(m?'#603b04':'#5c3806'):(m?'#20458f':'#193c80');
            g.globalAlpha=a;g.fillRect(l,b,r-l,d-b);
            streak(g,l+(r-l)*(u*1.88-.041),b,max(12,(r-l)*.26),d-b,a*(m?.3:.22),!gold);
            g.restore();item.dirty=true;
          });
          if(tap){
            const u=(t-tap.t)/ttl,a=ease((t-tap.t)/.083)*ease((1-u)*1.37);
            const at=tap.x+.29*(tap.y-y-H*.5),dir=tap.x<x+W*.5?1:-1;
            const first=at-dir*min(187,W*.4),last=x+W*(dir>0?1.25:-.25);
            // Keep the reflection centered under the finger even at the ends.
            const peak=.28/ttl;
            const mid=u<peak?first+(at-first)*u/peak:at+(last-at)*ease((u-peak)/(1-peak)*1.31);
            if(j===3){
              streak(g,mid,y,83*amp,H,(m?.52:.43)*a,true);
              mask(g,'stamp');mask(g,'stamp');
            }else{
              g.fillStyle='#694a08';g.globalAlpha=(m?.52:.45)*a;
              g.fillRect(x,y,W,H);g.globalAlpha=1;
              streak(g,mid,y,W*(m?.197:.156),H,a*.8);
            }
            item.dirty=true;
          }
          if(item.dirty)mask(g,name,'destination-in');
        }
        if(hasCast)mask(fringe,'type');
      }

      // Precompute the two sides of a folded ribbon of warm light. Its soft
      // shadow follows the highlights, fading to nothing at both ends.
      const breeze=(()=>{
        const g=surface(304,110),data=g.createImageData(304,110),rgba=data.data;
        for(const [left,len,row,bend,width,opacity] of [[62,150,28,-5,4.4,.45],[0,304,50,-9,8,.95],[140,150,78,-4,4.2,.4]]){
          for(let i=1;i<len;i++){
            const f=i/len,k=sin(PI*f),a=k*sqrt(k)*opacity;
            const mid=row+sin(2*PI*f)*bend+6*f,thick=width*(.43+.57*k);
            for(let y=max(0,floor(mid-16));y<min(mid+30,110);y++){
              const u=(y-mid)/thick,v=u-1.5;
              const light=a*(1.1*exp(-u*u)-.2*exp(-v*v*.31)),idx=(y*304+i+left)*4;
              if(abs(light)*255<=rgba[idx+3])continue;
              rgba[idx]=light>0?255:126;rgba[idx+1]=light>0?254:107;
              rgba[idx+2]=light>0?244:90;rgba[idx+3]=255*abs(light);
            }
          }
        }
        g.putImageData(data,0,0);return g.canvas;
      })();
      function gust(x,y,angle,len,ht,opacity){
        if(opacity<.008)return;
        wind.save();wind.translate(x,y);wind.rotate(angle);
        spot(wind,breeze,0,0,len*.5,ht*.5,opacity);wind.restore();
      }
      let windy=false;
      function air(t,budget){
        if(windy)wipe(wind);
        windy=false;
        for(const p of taps.slice(-6)){
          const u=(t-p.t)/(m?1.62:1.16);
          if(u<0||u>=1||p.kind!=='wall')continue;
          const a=ease((t-p.t)/.091)*ease((1-u)*1.31);
          const {x,y}=p,scale=min(1,max(.64,min(y,h-y)/(74*amp))),dir=x<cx?1:-1;
          const len=(141+152*ease(u*1.53))*amp*scale*(m?1.29:1);
          const ht=(58+61*ease(u*1.92))*amp*scale*(m?1.53:1);
          const rx=min(w-len*.37,max(len*.37,x+dir*u*53*amp));
          const ry=min(h-ht*.49,max(ht*.49,y));
          gust(rx,ry,-.044*dir,len,ht,a*(m?.68:.58));
          if(budget>.55){
            const f=ease((t-p.t)/((p.delay||.24)+.35)),v=sin(f*PI);
            gust(x+(cx-x)*f,y+(cy-y)*f-22*v,Math.atan2(cy-y,cx-x),176*amp,58*amp,v*a*.64);
          }
          windy=true;
        }
        for(let i=max(1,trail.length-Math.round(4*budget));i<trail.length;i++){
          const p=trail[i],u=t-p.t;if(!p.magnitude||u>.54||u<0)continue;
          const q=p.magnitude*amp,v=u*q*168;
          gust(p.x+p.vx*v,p.y+p.vy*v,Math.atan2(p.vy,p.vx),70+155*q,29+38*q,
            ease(1-u/.54)*(.14+q*.49)/(trail.length-i));
          windy=true;
        }
        if(windy){
          wind.save();wind.resetTransform();wind.globalCompositeOperation='destination-out';
          wind.drawImage(skip.canvas,0,0);wind.restore();
        }
      }
      return function paintEffects(t,budget=1){air(t,budget);metals(t);};
    })();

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

    function locate(t,x,y){
      const i=glyph(x,y);
      if(i!==-1)return {kind:'letter',i,letter:i};
      if(inside(x,y,cfg.spine))return {kind:'book'};
      if(segment(x,y,...cfg.tip)<(m?49:32))return {kind:'pen'};
      const {kx,ky,u1,v1,tx,ty}=swing(t);
      if(segment(x,y,pinX,pinY,kx,ky)<(m?50:36)||
        segment(x,y,kx,ky,u1,v1)<(m?54:39)||
        hypot(tx-x,ty-y)<(m?62:48))return {kind:'tassel'};
      if(hypot(x-wx,y-wy)<=wr+4)return {kind:'moon'};
      const z=poses(t);let best=Infinity,selected=0;
      for(const q of z){
        const a=x-q.x-q.dx,b=y-q.y-q.dy;
        const xx=a*cos(q.angle)+b*sin(q.angle),yy=-a*sin(q.angle)+b*cos(q.angle);
        const dist=hypot(xx/(q.W*q.sx*.5),yy/(q.H*q.sy*.5));
        // Hit the actual exposed face first, then the closest cake on the plate.
        if(dist<best){best=dist;selected=q.i;}
        if(dist<.88&&dist<=best+.35){best=dist;selected=q.i;}
      }
      if(best<1.25||hypot((x-px-pw*.5)/(.54*pw),(y-py-ph*.5)/(.59*ph))<1)
        return {kind:'songpyeon',i:selected};
      return {kind:'wall'};
    }
    function tap(t,x,y,requested){
      if(requested==='moon'){x=cx;y=cy;}
      const hit=locate(t,x,y),p={t,x,y,...hit};
      if(hit.kind==='wall')p.delay=min(.36,.025+hypot(cx-x,cy-y)/(m?2260:2910));
      taps.push(p);if(taps.length>24)taps.shift();
      return p.kind;
    }
    function clear(){taps=[];trail=[];}
    function draw(t,budget=1){
      taps=taps.filter(p=>t-p.t<4);trail=trail.filter(p=>t-p.t<.81);
      const f=force(t),q=budget*(1-.31*ease((taps.length-6)/8));
      night(t,q,f);hang(t,q,f);feast(t,q,f);paintEffects(t,q);
    }
    return {draw,layers,w,h,tap,brush,clear,locate,swing,poses};
  }


  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="보름달 앞 구름 걷기"></button>'+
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
      const plates=await Promise.all(['desk-'+k+'.avif','chuseok-'+k+'.webp','mattes-'+k+'.webp'].map(load));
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
    if(active(e)&&e.detail===0)art.tap(t,0,0,'moon');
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
