/* 보험노트 | 어린이날 · 나무 기차. No dependencies. */
(() => {
  'use strict';
  const section = document.querySelector('section.bfp-hero--image');
  if (!section || document.querySelector('#bhnw')) return;
  const base = new URL('.', document.currentScript.src);
  const hero = document.createElement('div');
  hero.id = 'bhnw';
  hero.innerHTML = '<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="나무 기차 출발시키기"></button>'+
    '<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
  section.appendChild(hero);
  const stage=hero.querySelector('.bhnw-stage'), control=hero.querySelector('.bhnw-control'), branch=hero.querySelector('.bhnw-branch');
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const {min,max,abs,sin,cos,exp,sqrt,PI,floor,hypot}=Math;
  const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x));
  const mod=(n,d)=>n-d*floor(n/d), pct=x=>100*x+'%';
  // Source pixels and packed mask windows [v, sw, sh, x, y, w, h].
  const pc={"w":2172,"h":724,"variant":"A","balloons":[[1976,155,160,0.17],[2013,275,124,0.36]],"start":494,"ink":[95,95,1252,382],"underline":[747,372,1234,382],"letters":[[96,98,199,193],[203,95,299,204],[310,96,412,204],[443,96,535,204],[545,97,648,204],[652,96,759,204],[759,104,858,192],[865,168,890,208],[99,245,199,353],[198,245,293,351],[301,245,392,352],[428,245,515,353],[527,245,619,352],[625,246,721,352],[745,245,838,352],[843,245,935,352],[941,245,1039,351],[1045,247,1127,352],[1139,247,1233,352],[1230,325,1251,346]],"book":[1288,125,1864,655],"stamp":[1480,236,1718,352],"spine":[1453,127,1841,144,1857,163,1863,213,1744,610,1717,638,1664,654,1309,608,1288,581,1294,549,1445,147],"pen":[1790,493,2121,637],"tip":[1792,635,2102,511],"edges":[[0,80,16,0,28,33,36,19,45,19,56,93,65,47,73,61,85,61,102,80],[1,21,19,21,28,37,36,84,42,21,49,28,58,52,67,95,78,69,94,107],[1,55,21,55,32,88,40,88,47,12,55,61,63,94,71,88,82,42,101,54],[0,77,8,88,15,23,21,9,27,79,33,49,40,26,51,9,79,106,91,106],[1,68,19,55,30,19,38,55,47,68,57,30,65,1,74,29,84,75,102,56],[1,14,13,39,22,35,29,85,36,85,42,34,51,38,61,27,85,0,105,41],[1,86,15,0,25,73,35,36,45,13,55,86,66,13,74,86,84,0,98,76],[0,33,3,5,4,30,6,38,8,37,10,20,13,34,17,1,20,26,24,15],[0,54,18,54,27,41,33,5,40,40,47,75,54,63,65,64,78,70,98,34],[1,50,17,37,25,52,34,4,42,91,50,57,58,43,66,49,78,91,94,91],[1,84,10,86,19,8,25,21,30,73,36,58,42,57,48,71,57,15,67,79],[0,81,10,81,19,8,24,68,29,68,34,81,42,8,52,8,76,106,86,106],[1,21,8,8,15,21,20,38,25,82,32,8,39,8,56,101,70,39,91,46],[1,57,19,46,29,40,37,73,44,30,52,16,59,40,67,78,77,93,94,57],[0,42,22,105,32,3,41,105,48,87,56,27,62,70,70,70,80,53,91,105],[0,73,9,66,16,11,22,24,30,66,42,68,49,55,57,100,77,1,91,105],[1,10,16,28,25,48,33,60,40,22,47,28,54,10,63,73,76,1,97,29],[0,8,8,8,17,78,26,77,35,64,44,63,53,74,64,100,72,103,81,103],[1,79,14,8,23,78,30,8,36,8,43,64,50,17,70,104,83,52,93,45],[0,11,2,4,4,2,6,1,8,1,11,1,13,20,15,2,17,4,20,10]],"tie":[1706,446],"curve":[600,38,578,0.00355,1.0],"seams":[153,515,877,1239],"sprites":{"engine":[0,0,297,176],"wagon1":[305,0,228,79],"wagon2":[541,0,228,79],"wheel":[777,0,78,78],"star":[0,184,126,121],"cube":[134,184,87,90],"cream":[229,184,75,80],"ball0":[312,184,200,288],"ball1":[520,184,155,222]},"masks":{"type":[0,1157,287,95,95,1157,287],"book":[291,576,530,1288,125,576,530],"pen":[825,331,144,1790,493,331,144],"stamp":[973,238,116,1480,236,238,116]}};
  const mobile={"w":1122,"h":1402,"variant":"A","balloons":[[953,220,191,0.21],[871,339,145,-0.06]],"start":246,"ink":[62,51,799,453],"underline":[63,444,596,452],"letters":[[64,56,163,144],[168,51,259,154],[266,53,361,154],[386,53,473,155],[481,55,575,155],[579,53,677,155],[677,62,768,143],[774,121,798,160],[68,186,164,288],[163,186,255,287],[263,187,351,288],[385,187,469,288],[482,187,570,288],[576,188,670,287],[64,319,162,424],[166,320,264,425],[271,318,373,424],[378,320,464,425],[478,320,575,425],[575,398,598,421]],"book":[71,732,773,1365],"stamp":[304,860,595,1008],"spine":[322,732,745,755,767,780,770,835,640,1306,589,1357,538,1365,92,1307,70,1280,78,1237,267,749],"pen":[736,1060,1063,1319],"tip":[737,1316,1045,1079],"edges":[[1,74,19,74,31,87,37,18,45,30,54,44,62,18,68,44,79,74,98,87],[0,10,17,101,26,0,34,0,40,66,47,90,55,10,63,77,74,60,89,101],[1,41,19,58,29,14,37,52,44,88,51,83,59,83,66,83,77,83,94,41],[0,72,8,82,14,22,20,59,25,10,31,70,37,22,48,10,73,100,85,100],[0,52,17,43,26,62,34,1,43,62,52,1,60,51,67,51,77,34,93,62],[0,26,11,15,20,27,26,1,33,27,39,27,46,27,55,66,77,1,96,39],[0,67,10,12,20,12,31,33,41,33,51,12,61,12,68,67,79,67,89,80],[0,31,3,30,4,29,6,2,8,35,10,34,12,33,16,29,19,26,23,15],[0,35,16,52,25,62,32,7,39,7,45,101,53,49,63,61,76,67,95,47],[0,33,16,36,26,48,34,66,43,49,52,87,61,52,73,1,82,72,91,99],[0,71,9,47,17,53,24,68,29,43,34,18,40,80,46,67,54,78,64,73],[0,8,7,8,15,76,20,64,24,8,28,64,32,76,36,76,44,76,52,76],[0,36,6,36,12,20,17,77,22,47,27,76,33,64,40,63,58,94,70,37],[1,53,19,98,29,43,36,82,43,59,51,10,58,74,65,16,76,54,93,43],[0,43,22,75,33,4,41,104,49,58,57,104,63,45,70,75,79,92,96,104],[0,71,9,65,16,11,23,11,30,33,42,12,49,54,56,38,69,98,97,103],[1,22,17,66,25,66,34,93,40,38,47,105,55,105,63,22,79,105,100,38],[0,78,7,9,14,9,21,78,28,64,35,64,42,63,49,76,56,75,85,102],[0,80,12,10,21,80,27,67,33,10,39,23,45,23,51,64,84,53,96,41],[0,8,2,18,4,3,7,21,9,1,11,22,14,1,16,20,19,18,21,8]],"tie":[675,813],"curve":[698,26,490,0.0048,1.1],"seams":[108,421,734,1047],"sprites":{"engine":[0,0,336,198],"wagon1":[344,0,257,89],"wagon2":[609,0,257,89],"wheel":[0,206,88,88],"star":[96,206,142,136],"cube":[246,206,98,101],"cream":[352,206,85,91],"ball0":[445,206,239,345],"ball1":[692,206,181,259]},"masks":{"type":[0,737,402,62,51,737,402],"book":[406,702,633,71,732,702,633],"pen":[1043,327,259,736,1060,327,259],"stamp":[1306,291,148,304,860,291,148]}};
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
    const sky=add(0,0,w,h,.46), rail=patch(0,m?562:431,m?w:1510,270),
          rolling=patch(0,m?378:293,m?w:1550,m?456:431),
          castOnBook=patch(book[0],book[1],book[2]-book[0],book[3]-book[1],.5),
          strings=patch(m?536:1600,0,m?w-536:w-1600,m?878:543),
          air=add(),gusts=add(0,0,w,h,.68);
    const [base,depth,c,freq,unit]=cfg.curve, K=m?1.13:1, B=cfg.variant==='B';
    const pathY=x=>base+depth*cos((x-c)*freq), slope=x=>-depth*freq*sin((x-c)*freq);
    const radius=(B?31:29)*K, spans=[(B?210:222)*K,170*K,170*K];
    const arc=new Float64Array(w+1200);
    for(let j=1;j<arc.length;j++)arc[j]=arc[j-1]+hypot(1,slope(j-.5));
    function dist(x){
      const i=floor(x);return i<0?x:arc[i]+(x-i)*(arc[i+1]-arc[i]);
    }
    function inverse(s){
      let x=s;
      for(let j=0;j<3;j++)x+=(s-dist(x))/hypot(1,slope(x));
      return x;
    }
    // Two stations, finite acceleration and braking, a short rest at each.
    // Arc length is monotone within each leg, even with rapid whistle taps.
    const left=dist(m?139:158),right=dist(m?735:1262),speed=m?178:153;
    const accel=.93,duration=(right-left)/speed+accel,dwell=m?.68:.9,period=2*duration+dwell+(m?.78:.33);
    const start=duration-((dist(cfg.start)-left)/speed+accel/2);
    let boost=-10,advance=0;
    const clock=t=>t+advance+1.64*(ease((t-boost)/1.25)-1);
    function travel(t,j=0){
      const phase=mod(t+start,period),back=phase>=duration+dwell;
      const time=phase-(back?duration+dwell:0);
      const u=min(duration,max(0,time));
      const sign=back?1:-1;
      const ramp=min(u,duration-u),v=ease(ramp/accel);
      const length=ramp<accel?accel*(ramp/accel)**3*(1-ramp/accel*.5):ramp-accel/2;
      const delta=u<=duration/2?length*speed:right-left-length*speed;
      let s=back?left+delta:right-delta;
      // Drawbar slack progresses from the engine to the last axle.
      for(let i=1;i<=j;i++){
        const lag=.11*i;
        const pull=ease((time-lag)/.49),brake=ease((time-duration+.56-lag)/.52);
        const settle=time-duration+.13-lag;
        const release=1-ease((time-duration+.03)/(back?(m?.64:.34):.6));
        const play=(5*pull-8.5*brake+(settle>0?2.75*exp(-6*settle)*sin(14*settle):0))*release;
        s+=(spans[i-1]+spans[i])/2+29*K-sign*play*K;
      }
      return {s,v:sign*v};
    }
    function pose(t,j){
      const {s,v}=travel(t,j), wheelbase=(j?45:60)*K;
      let jump=0;
      const axles=[-1,1].map(side=>{
        const length=s+wheelbase*side,x=inverse(length),y=pathY(x),a=Math.atan(slope(x));
        for(const joint of cfg.seams){
          const d=(x-joint)/9;jump+=exp(-d*d)*1.7*K*abs(v);
        }
        return {x:x+radius*sin(a),y:y-radius*cos(a),angle:length/radius,a};
      });
      const [l,r]=axles,x=(l.x+r.x)*.5,y=(l.y+r.y)*.5-jump;
      const angle=Math.atan2(r.y-l.y,r.x-l.x),cs=cos(angle),sn=sin(angle);
      function local(u,v){return [x+cs*u-sn*v,y+sn*u+cs*v];}
      return {j,x,y,angle,axles,v,jump,local,smoke:local((B?-60:-70)*K,-128*K),left:local(-spans[j]*.5+6*K,-9*K),right:local(spans[j]*.5-(j?6:14)*K,-9*K)};
    }
    function alignment(t){return [0,1,2].map(i=>pose(clock(t),i));}
    function link(g,[x,y],[a,b]){
      g.save();g.translate(x,y);g.rotate(Math.atan2(b-y,a-x));const gap=hypot(a-x,b-y);
      for(let i=0;i<2;i++){
        const mid=gap*(i?.68:.32);
        g.beginPath();g.ellipse(mid,0,gap*.30,5.7*K,0,0,tau);
        for(const [col,size] of [['#59301c',5.8],['#bd8848',4.2],['#ffe8a7',1.65]]){
          g.strokeStyle=col;g.lineWidth=size*K;g.stroke();g.translate(.2,-.52);
        }
        g.translate(-.6,1.56);
      }
      g.restore();
    }
    const dark=glow([[0,'#180e13ff'],[.4,'#271416c8'],[.76,'#5b2e242c'],[1,'#6d403300']]);
    const cloud=glow([[0,'#fffefcff'],[.5,'#fffefbf2'],[.84,'#fffefb79'],[1,'#fffdf900']]);
    const haze=glow([[0,'#94796c88'],[.62,'#a68d854d'],[1,'#cdab9300']]);
    
    const mats={};
    for(const n of ['engine','wagon1','wagon2','ball0','ball1']){
      if(!sprite[n])continue;
      const img=sprite[n],gg=surface(img.width,img.height);gg.drawImage(img,0,0);
      tint(gg,n.startsWith('ball')?'#902f19':'#251326');mats[n]=gg.canvas;
    }
    function cars(t,F,budget){
      const g=rolling,train=alignment(t),engine=train[0],age=latest(t,'train');
      wipe(g);wipe(castOnBook);
      // Soft desk shadows are cast along the direction of the real window light.
      for(const p of train){
        const a=spans[p.j];
        g.save();g.translate(p.x,p.y+p.jump);g.rotate(p.angle);
        spot(g,shadow,-.19*a,radius+11,a*1.14,51*K,.43);
        spot(g,dark,-.08*a,radius-11,a*.76,28*K,.73);
        g.restore();
        for(const v of p.axles){
          g.save();g.translate(v.x,v.y);g.rotate(v.a);
          spot(g,dark,-9,radius-3,45*K,9*K,.82);
          spot(g,dark,0,radius,20*K,4.2*K,1);g.restore();
        }
        if(m||p.x>990){
          const cast=castOnBook;
          spot(cast,dark,p.x-39*K,p.y+39*K,a*.98,65*K,.36);
        }
      }
      mask(castOnBook,'book','destination-in');mask(castOnBook,'stamp');
      for(let i=0;i<2;i++)link(g,train[i].right,train[i+1].left);
      for(const p of train){
        const {x,y,j,angle,axles}=p,n=j?'wagon'+j:'engine',img=sprite[n],a=spans[j],b=(j?59:B?132:131)*K;
        g.save();g.translate(x,y);g.rotate(angle);
        const shade=.023+.185*(1-cos(.011*x+.59*sin(.43*t)+.8))*.5;
        g.fillStyle=j===2?'#1f1922':'#71402a';g.fillRect(-a*.45,-7,a*.90,11);
        g.drawImage(img,-a/2,-b,a,b);
        g.globalAlpha=shade;g.drawImage(mats[n],-a/2,-b,a,b);g.globalAlpha=1;
        if(j){
          const star=j===(B?2:1), reaction=latest(t,'train');
          const u=reaction-(j-1)*.06;
          const hop=u>=0&&u<.84?abs(sin(u*6.6))*exp(-2.45*u)*ease((.84-u)*5)*42*amp:0;
          const cargo=star?[['star',0,92]]:[['cube',-28,63],['cream',31,54]];
          for(const [k,dx,W] of cargo){
            const block=sprite[k],height=W*block.height/block.width;
            const base=star?-33:-24,dy=hop*(dx>0?.69:1);
            g.save();g.scale(K,K);g.translate(dx,base);
            spot(g,dark,-5,-2,W*.81,8,.84-dy*.012);
            g.translate(0,-dy);g.rotate((star?-.11:0)+dy*.006*(j===1?1:dx>0?1:-1));
            g.drawImage(block,-W/2,-height,W,height);g.restore();
          }
          // The front lip always occludes the lower part of the cargo.
          const rim=star?.269:.65;
          g.drawImage(img,0,img.height*rim,img.width,img.height*(1-rim),-a/2,-b*(1-rim),a,b*(1-rim));
        }
        if(!j){
          const q=mod(t+.1,4.7),glint=max(ease(1-abs(q-.79)/.66),ease(1-abs(age-.27)/.27));
          const u=(B?-60:-70)*K;
          spot(g,shine,u+K*(q<1.46?(q-.79)*23:3),-125*K,15*K,9*K,.88*glint);
        }
        g.restore();
        for(const v of axles){
          spot(g,dark,v.x-4,v.y-3,38*K,35*K,.77);
          g.save();g.translate(v.x,v.y);
          g.fillStyle='#10192a';g.beginPath();g.arc(-3*K,-.6*K,radius-.8,0,tau);g.fill();
          g.rotate(v.angle);g.drawImage(sprite.wheel,-radius,-radius,2*radius,2*radius);
          // A recessed off-centre brass peg makes the arc travel legible.
          const peg=radius*.53;
          g.fillStyle='#744019';g.beginPath();g.arc(peg,0,3*K,0,tau);g.fill();
          g.fillStyle='#ffdf92';g.beginPath();g.arc(peg,0,1.94*K,0,tau);g.fill();
          g.restore();
          spot(g,shine,v.x+1,v.y-2,4.5*K,3*K,.47);
        }
      }
      steam(g,t,engine,F,age,budget);
      mask(g,'book');
    }
    function steam(g,t,p,F,age,budget){
      const whistling=age>=0&&age<1.06;
      const [X,Y]=p.smoke;
      for(let j=0;j<(whistling?9:4)*budget;j++){
        const phase=whistling?age-.047*j:mod(t*1.32+j*.294+.13,1.19);
        if(phase<0||phase>1)continue;
        const u=phase, a=ease(u*9)*ease((1-u)*1.45)*(whistling?1:.96*abs(p.v));
        if(a<.02)continue;
        const z=(whistling?1.65:1)*K;
        const direction=whistling?-Math.tanh(3*p.v):p.v<0?1:-1;
        const x=X+(direction*(whistling?110:99)+F.x*61+28*sin(j*16+u*3))*u*K;
        const floorY=cfg.underline[3]+13-110*ease((x-cfg.underline[2]-111)/126);
        const y=Y-(6+u*(whistling?78:52))*z+F.y*u*17;
        const size=min((whistling?10+u*31:6+u*22)*z,(Y-floorY)*.56);
        if(size<=3)continue;
        const cy=max(floorY+size*1.11,y);
        spot(g,haze,x-size*.23,cy+size*.14,size*1.34,size*1.13,a*(whistling?.4:.85));
        spot(g,cloud,x,cy,size,size*.77,a*.91);
        spot(g,cloud,x-size*.53,cy-size*.18,size*.63,size*.52,a*.84);
        spot(g,cloud,x+size*.21,cy-size*.36,size*.63,size*.58,a*.83);
      }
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
    function floats(t,F){
      return cfg.balloons.map(([X,Y,width,lean],index)=>{
        const img=sprite['ball'+index],H=width*img.height/img.width;
        const rhythm=2.06*t+index*1.94;
        let kick=0,dent=0,turn=0,press=0;
        for(const p of taps){
          if(p.kind!=='balloon')continue;
          const u=t-p.t,r=p.index===index?1:.26;
          kick+=r*p.dir*exp(-2.46*u)*sin(8.52*u)*ease(12*u);
          dent+=r*exp(-3.62*u)*sin(9.2*u);
          press+=r*p.dir*exp(-6.6*u)*sin(12*u);
          turn+=r*p.dir*impulse(u)*cos(7*u);
        }
        const swing=sin(rhythm)+.31*sin(3.8*t+.2+index),imp=Math.tanh(kick*2);
        const dir=(m?18:17)*swing+(m?38:44)*F.x+imp*(m?69:55);
        const dx=limit(dir,m?53:43),angle=lean+dx*.0026+limit(turn,.85)*.42;
        const w0=width*(1-.52*limit(dent,.83)),h0=H*(1+.2*limit(dent,.83));
        const y=max(h0*.54+13,Y+sin(t*2.63+index)*10+dx*(m?.24:.42)+.3*dx*dx/55+F.y*18-abs(imp)*20);
        // The upper lobe can extend sideways when a squeezed balloon tilts.
        const rx=hypot(.51*w0*cos(angle),.51*h0*sin(angle))+.042*h0*abs(sin(angle));
        const xmin=m?(index?749+90*ease((311-y)/49):839):1812;
        const x=max(xmin+rx,min(w-rx-14,X+dx+width*.14*limit(press,.6)));
        const nx=x-sin(angle)*h0*.414,ny=y+cos(angle)*h0*.414;
        const lag=13*sin(rhythm-1.14)+8*sin(t*2.47+index*.7)+19*F.x+imp*61;
        return {index,x,y,nx,ny,angle,w:w0,h:h0,lag,dent,imp};
      });
    }
    function thread(g,p){
      const {nx,ny,lag,imp}=p;
      const dx=nx-cx,dy=ny-cy;
      g.beginPath();g.moveTo(cx,cy);
      g.bezierCurveTo(cx+dx*(m?.8:.33)+lag,cy+dy*(m?.21:.18),cx+dx*(m?.95:.66)-lag,cy+dy*.68+imp*22,nx,ny);
      g.strokeStyle='#693c21b0';g.lineWidth=m?3.3:2.5;g.stroke();
      g.translate(.45,-.56);g.strokeStyle='#f6cf8e';g.lineWidth=m?1.77:1.39;g.stroke();g.translate(-.45,.56);
    }
    function balloons(t,F,items){
      const g=strings;wipe(g);
            g.save();g.translate(cx,cy);g.rotate(.31);
      g.scale(m?1.25:1,m?1.25:1);
      for(const [col,size] of [['#472616',4.7],['#dcaa65',3.3],['#fff1b5',1.3]]){
        g.lineWidth=size;g.strokeStyle=col;g.beginPath();
        g.moveTo(-12,4);g.quadraticCurveTo(-2,1,13,-1);
        g.moveTo(-13,-1);g.quadraticCurveTo(-4,1,13,3);
        for(let i of [-1,1]){
          g.moveTo(0,1);g.bezierCurveTo(14*i,-24,27*i,-7,0,1);
          g.bezierCurveTo(4*i,4,7*i,12,12*i,14+3*i+3*sin(4*t+i));
        }
        g.stroke();
      }
      g.restore();
      for(let i=items.length-1;i>=0;i--){
        const p=items[i],n='ball'+i;
        thread(g,p);
        const {x,y,angle,w:W,h:H,dent}=p;
        g.save();g.translate(x,y);g.rotate(angle);
        g.drawImage(sprite[n],-W/2,-H/2,W,H);
        g.globalAlpha=clamp(abs(dent)*.74+abs(p.imp)*(m?.62:.55));
        g.drawImage(mats[n],-W/2,-H/2,W,H);g.restore();
      }
      if(m){
        // The strings hang behind the passing train.
        g.save();g.globalCompositeOperation='destination-out';
        g.drawImage(rolling.canvas,0,378,w,456);g.restore();
      }
    }

    // Keep the original cover, foil, lettering and the thin pen bevel clear,
    // including the low-resolution sunlight layer's bilinear footprint.
    const protect=surface(sky.canvas.width,sky.canvas.height);
    protect.scale(protect.canvas.width/w,protect.canvas.height/h);
    for(const name of ['book','type','pen']){
      for(const dx of [-2,0,2])for(const dy of [-2,0,2])mask(protect,name,'source-over',dx,dy);
    }
    function light(t,items){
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
      for(const p of items){
        spot(g,shadow,p.x-(m?134:119),p.y+100,p.w*.9,p.h*.76,.28);
        spot(g,shadow,p.x-172,(m?965:578)+p.lag*.44,p.w*1.1,p.h*.25,.14);
      }
      g.save();g.resetTransform();g.globalCompositeOperation='destination-out';
      g.drawImage(protect.canvas,0,0);g.restore();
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
    function closeToThread(p,x,y){
      const {nx,ny,lag,imp}=p;
      const dx=nx-cx,dy=ny-cy;
      let a=cx,b=cy;
      for(let i=1;i<=12;i++){
        const f=i/12,r=1-f;
        const c=cx+3*r*r*f*(dx*(m?.8:.33)+lag)+3*r*f*f*(dx*(m?.95:.66)-lag)+f*f*f*dx;
        const d=cy+3*r*r*f*dy*(m?.21:.18)+3*r*f*f*(dy*.68+imp*22)+f*f*f*dy;
        if(segment(x,y,a,b,c,d)<(m?18:8))return true;
        a=c;b=d;
      }
      return false;
    }
    function locate(t,x,y){
      const letter=glyph(x,y);
      if(letter>=0)return {kind:'letter',letter};
      const balls=floats(t,wind(t));
      for(const b of balls){
        const dx=x-b.x,dy=y-b.y;
        const u=dx*cos(b.angle)+dy*sin(b.angle),v=-dx*sin(b.angle)+dy*cos(b.angle);
        if(hypot(u/(b.w*.54),v/(b.h*.52))<1||hypot(x-b.nx,y-b.ny)<24){
          return {kind:'balloon',index:b.index,dir:dx>0?-1:1};
        }
      }
      if(hypot(x-cx,y-cy)<(m?35:22))return {kind:'balloon',dir:-1,index:0};
      if(inside(x,y,cfg.spine))return {kind:'book'};
      if(segment(x,y,...cfg.tip)<(m?54:36))return {kind:'pen'};
      for(const a of alignment(t)){
        const [u,v]=[x-a.x,y-a.y],i=a.j;
        const dx=u*cos(a.angle)+v*sin(a.angle),dy=-u*sin(a.angle)+v*cos(a.angle);
        if(abs(dx)<spans[i]/2+(m?22:16)&&dy>=-(i?123:149)*K&&dy<=radius+4)
          return {kind:'train',car:i};
      }
      for(const b of balls)if(closeToThread(b,x,y))return {kind:'balloon',index:b.index,dir:x>b.x?-1:1};
      if((m||x<1380)&&abs(y-pathY(x)+6)<(m?62:43))return {kind:'track'};
      return {kind:'wall'};
    }
    function tap(t,x,y,requested){
      const p={x,y,t,...(requested?{kind:requested}:locate(t,x,y))};
      if(p.kind==='letter'){
        const repeat=t-shed[p.letter]<.15;
        shed[p.letter]=t;fragments(p,repeat?3:m?10:7);
      }
      if(p.kind==='train'){
        if(t-boost>.75){advance=clock(t)-t+1.64;boost=t;}
      }
      if(p.kind==='wall')p.delay=min(.42,.045+hypot(cx-x,cy-y)/(m?1900:2640));
      taps.push(p);if(taps.length>18)taps.shift();
      return p.kind;
    }
    let hadLight=false,hadChips=false;
    function railPulse(t,budget){
      const g=rail;
      if(hadLight)wipe(g);
      let drawn=false;
      for(const p of taps.slice(-7)){
        const u=(t-p.t)/(m?1.44:1.15);
        if(p.kind!=='track'||u<0||u>=1)continue;
        drawn=true;
        const a=ease(u*18)*ease((1-u)*1.44);
        const spread=(1-(1-u)**1.7)*(m?455:610);
        for(const sign of [-1,1]){
          const end=p.x+sign*spread;
          const start=p.x+sign*max(0,spread-(m?292:251));
          function grain(delta,width,stops){
            const len=abs(end-start),L=start-sign*23;
            g.beginPath();
            for(let j=-23;j<=len+25;j+=budget>.72?6:14){
              const x=start+j*sign;
              const y=pathY(x)+delta*unit;
              if(j===-23)g.moveTo(x,y);else g.lineTo(x,y);
            }
            g.strokeStyle=ramp(g.createLinearGradient(L,0,end+24*sign,0),stops);
            g.lineWidth=width*unit;g.globalAlpha=a;g.stroke();
          }
          grain(-8,53,[[0,'#9c491700'],[.18,'#8e3d0d52'],[.64,'#8336088f'],[1,'#8d400800']]);
          for(const h of [-27,-1,-15]){
            grain(h,h===-15?3:6,[[0,'#edd69600'],[.38,'#ffcc6490'],[.83,'#fff9daf9'],[1,'#fff4aa00']]);
          }
          spot(g,shine,end,pathY(end)-16*unit,48*amp,21*amp,.94*a);
        }
        spot(g,warm,p.x,pathY(p.x)-9,90*amp,28*amp,a*ease(1-u*1.8));
      }
      g.globalAlpha=1;
      hadLight=drawn;
      if(drawn)mask(g,'book');
    }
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
            g.fillStyle=gold?(m?'#843711':'#92400d'):(m?'#004685':'#093970');g.globalAlpha=a*(m?1:.96);
            g.fillRect(l,b,r-l,d-b);
            streak(g,l+(r-l)*(u*2.02-.025),b,max(14,(r-l)*.24),d-b,a*(m?.55:.47));
            g.restore();
          }else if(p===active[active.length-1]){
            const peak=.66*ease(u/(m?.31:.404))+.71*u-.18;
            if(i===3){
              spot(g,warm,p.x,p.y,150*amp,140*amp,.16*a);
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
    function snippets(t,budget){
      loose=loose.filter(p=>t-p.t<p.ttl);
      for(let j=loose.length-1;j>=max(0,loose.length-49*budget);j--){
        const p=loose[j],u=t-p.t;
        if(u<0)continue;
        const a=ease((1-u/p.ttl)*1.95),travel=(1-exp(-1.7*u))/1.7;
        const x=p.x+travel*p.vx+13*sin(u*4),y=p.y+p.vy*travel+293*u*u;
        if(within(x,y,book,15)||within(x,y,cfg.pen,13)||y>pathY(x)-48)continue;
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
        g.globalAlpha=clamp(strength)*(j?.92:1);g.fillStyle=grad;g.fill();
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
    function clear(){
      taps=[];trail=[];loose=[];serial=0;shed.fill(-Infinity);
      boost=-10;advance=0;
    }
    function draw(t,budget=1){
      taps=taps.filter(p=>t-p.t<2.85);trail=trail.filter(p=>t-p.t<.7);
      const F=wind(t),items=floats(t,F),q=budget*(1-.28*ease((taps.length-6)/8));
      light(t,items);railPulse(t,q);cars(t,F,q);balloons(t,F,items);
      if(hadChips)wipe(air);
      hadChips=loose.length>0;
      if(hadChips){snippets(t,q);mask(air,'type');}
      airInput(t,q);metals(t);
    }
    return {draw,layers,w,h,tap,brush,clear,alignment,floats,wind,pathY,locate};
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
      const plates=await Promise.all(['desk-'+k+'.avif','kids-'+k+'.webp','mattes-'+k+'.webp'].map(load));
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
    if(active(e)&&e.detail===0)art.tap(t,0,0,'train');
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
