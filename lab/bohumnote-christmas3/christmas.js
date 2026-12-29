/* 보험노트 | 크리스마스 · 푸른 저녁의 유리 방울 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,110,1301,233],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,211,163,302],[164,208,267,312],[269,202,373,312],[398,211,500,301],[508,202,597,314],[607,208,710,301],[715,202,817,314],[816,208,919,301],[945,209,1048,302],[1054,202,1147,314],[1152,202,1252,314],[1258,207,1361,302]],"parts":{},"line":[60,333,1361,343],"lines":[[60,333,1361,343]],"words":"보험노트는보험을기록합니다.포근한크리스마스보내세요","bounce":[0,241,847,282],"silk":[1568,412,855,241,258,282],"cool":[0,531,717,239],"sky":[1820,725,531,162,333],"warm":[0,872,630,210],"foil":[1329,457,638,872,174,97],"cover":[[1314,367],[1549,361],[1547,698],[1311,693]],"book":"M1326 366 L1535 361 Q1545 361 1549 366 L1559 367 Q1571 369 1571 382 L1568 677 Q1567 692 1553 694 L1542 698 L1321 693 Q1310 692 1311 678 L1314 378 Q1314 366 1326 366 Z","gift":"M1568 456 Q1593 449 1594 441 Q1598 390 1686 447 Q1746 400 1803 449 Q1825 470 1793 501 L1850 505 L1847 692 L1569 694 Z","window":"M1941 0 L2172 0 V662 H1859 L1910 550 L1927 402 L1950 288 L1960 191 L1966 91 Z","panes":"M1978 247L2052 229V478L1976 479Z M2074 225L2172 206V474L2074 477Z M1975 497L2052 496V661H1975Z M2075 494L2172 493V661H2075Z M1976 196L2051 146V205L1976 217Z M2073 201L2074 93L2133 134L2130 85L2172 38V181Z M1906 604L1920 578V659H1903Z","lamps":[[911,635],[1001,589],[1080,646],[1173,534],[1186,574],[1232,459],[1262,507],[1276,435],[1503,296],[1517,223],[1586,124],[1507,27],[1653,36],[1773,365],[1851,304],[1910,99],[1941,49],[1898,12],[2017,26]],"balls":[{"x":1662,"y":270,"r":85,"ry":85,"px":1666,"py":31,"front":[1569,26,820,872,186,337],"back":[1014,872,186,337]},{"x":1832,"y":209,"r":56,"ry":54.5,"px":1827,"py":27,"front":[1768,22,0,1217,128,250],"back":[136,1217,128,250]}],"base":662};
const mobile={"w":1122,"h":1192,"ink":[40,54,755,338],"letters":[[40,58,92,105],[95,54,143,111],[149,59,201,105],[204,59,256,105],[258,56,310,110],[327,58,379,105],[382,54,430,111],[436,55,488,111],[505,54,553,111],[559,56,611,112],[614,54,667,111],[672,54,717,111],[726,54,777,112],[780,96,790,106],[40,150,130,230],[132,148,222,240],[224,142,316,240],[337,150,427,230],[434,142,512,241],[521,148,611,230],[616,142,706,241],[705,148,795,230],[40,273,130,355],[136,267,218,366],[222,267,310,366],[316,272,406,355]],"parts":{},"line":[40,383,406,392],"lines":[[40,383,406,392]],"words":"보험노트는보험을기록합니다.포근한크리스마스보내세요","bounce":[0,346,438,465],"silk":[409,732,446,346,276,352],"cool":[0,819,370,393],"sky":[890,378,819,107,548],"warm":[493,819,325,346],"foil":[99,755,0,1375,241,132],"cover":[[80,622],[395,621],[397,1088],[80,1086]],"book":"M92 622L383 621Q411 623 411 645L411 1062Q411 1080 398 1081L389 1088L92 1086Q79 1086 80 1071L80 638Q80 623 92 622Z","gift":"M407 741 Q455 722 508 806 Q610 708 647 808 Q660 845 625 850 L671 854 L678 929 L673 1072 L410 1081 Z","window":"M950 0H1122V992L1043 975L1049 883L1078 826L1022 751L1013 563L1007 503L978 395L997 302L941 229L917 137Z","panes":"M1063 419H1122V602H1063Z M1063 626H1122V966L1064 963L1064 860L1104 814L1063 766Z M994 363L1044 335V391H979Z M1063 315L1122 257V389H1063Z M942 160L1034 95L1016 153L940 202Z M1027 419L1044 418L1044 596L1022 591L1030 532L1003 485Z M1013 629H1042V738L1029 690Z","lamps":[[69,962],[73,833],[47,699],[155,594],[253,601],[374,543],[471,531],[622,510],[662,563],[530,621],[615,670],[450,692],[513,740],[709,897],[759,969],[859,1005],[949,933],[934,836],[987,791],[875,589],[975,550],[805,504],[844,416],[958,314],[880,307],[1093,210],[1103,65]],"balls":[{"x":761,"y":712,"r":121,"ry":123,"px":757,"py":381,"front":[632,376,249,1375,258,467],"back":[515,1375,258,467]},{"x":913,"y":496,"r":52,"ry":52.5,"px":911,"py":345,"front":[853,340,781,1375,120,217],"back":[0,1850,120,217]}],"base":1016};
// Two photographic exposures share one unaltered first frame. At startup the
// reduced light maps are combined with the original, keeping full-resolution
// cloth, wood, needles, and plaster. No canvas pixel readback, even on file:.
function compose(c,photo,detail){
  const {w,h,ink:[ix,iy,iw,ih],letters,line,foil:[fx,fy,fs,ft,fw,fh]}=c;
  const m=h>w,{min,max,floor,ceil,abs,hypot,cos,sin,exp,sqrt,PI,tanh}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)), ease=x=>(x=clip(x),x*x*(3-2*x));
  const hash=n=>{const u=sin(n*34.371+7.43)*5624.7;return u-floor(u);};
  function surface(W,H){
    const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
    return canvas.getContext('2d');
  }
  const g=surface(w,h),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  const hitBook=new Path2D(c.book), hitGift=new Path2D(c.gift), hitWindow=new Path2D(c.window);
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  const events=[],trail=[];let prev,drift=0;
  function clear(){events.length=trail.length=0;prev=null;drift=0;
    c.balls.forEach(({x,y,px,py},i)=>{centers[i]=[x,y,px,py];});
  }
  const centers=c.balls.map(({x,y,px,py})=>[x,y,px,py]);
  function hit(x,y){
    for(let i=letters.length-1;i>=0;--i)
      if(inBox(x,y,letters[i]))return {kind:'letter',i};
    if(inBox(x,y,line,5))return {kind:'letter',i:letters.length};
    for(let i=0;i<2;i++){
      const {r,ry}=c.balls[i],[cx,cy,px,py]=centers[i];
      const cord=px+(cx-px)*clip((y-py)/(cy-py));
      if(hypot((x-cx)/(r+5),(y-cy)/(ry+5))<1 ||
         (y>=py-20&&y<=cy&&abs(x-cord)<(y<cy-ry-22?12:r*.31)))
        return {kind:'ornament',i};
    }
    if(g.isPointInPath(hitBook,x,y))return {kind:'book'};
    if(g.isPointInPath(hitGift,x,y))return {kind:'gift'};
    if(g.isPointInPath(hitWindow,x,y))return {kind:'window'};
    return {kind:'light'};
  }
  function tap(t,x,y){
    const e={...hit(x,y),t,x,y};
    if(e.kind==='ornament')e.dir=x>centers[e.i][0]+8?-1:1;
    if(events.length>=30)retire(events.shift(),t);
    events.push(e);return e.kind;
  }
  function retire(e,t){
    if(e.kind==='window')drift+=ease((t-e.t)/(m?1.65:1.46))*(m?164:112);
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.42)return;
    const dx=x-last.u,dy=y-last.v,len=hypot(dx,dy);
    if(len<1.2)return;
    const mag=clip(len/max(.017,t-last.t)/1480,.04,1)*(touch?1.35:1);
    if(trail.length>=20)trail.shift();
    trail.push({t,x,y,u:mag*dx/len,v:mag*dy/len});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
  }
  // The phase stays strictly increasing. A change in outside light leads
  // the first group of lamps, then the reflected light reaches the room.
  const phase=t=>.629*t+.29*sin(.236*t)+.108*sin(.418*t);
  const tide=t=>sin(phase(t))*(.91+.058*cos(.47*t)+.031*sin(.83*t));
  function air(t){
    const f={t,mount:ease(t/.15),fade:ease(t/.46),dx:0,dy:0,wind:0,gust:0,drift:0,book:0,silk:0,
      glow:0,letters:[],waves:[],push:[0,0],bend:[0,0],taste:[0,0]};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.55){trail.splice(n,1);continue;}
      const v=.51*ease(age/.11)*exp(-age*3.18);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=tanh(f.dx);f.dy=tanh(f.dy);f.wind=hypot(f.dx,f.dy);
    for(let n=events.length-1;n>=0;n--){
      const e=events[n],{kind,i}=e,a=t-e.t;
      if(a<0)continue;
      if(a>4.4){retire(e,t);events.splice(n,1);continue;}
      const s=a/(m?1.13:1);
      const press=ease(s/.18)*(1-ease((s-.35)/.95));
      if(kind==='letter')f.letters[i]=max(f.letters[i]||0,press);
      if(kind==='book'&&press>f.book){f.book=press;f.slit=s;}
      if(kind==='gift'&&press>f.silk){f.silk=press;f.fold=s;}
      if(kind==='window'){
        const u=ease(s/.36)*(1-ease((s-.52)/1.83));
        f.gust=max(f.gust,u);
        // Position is the integral of the gust, with no backwards snow.
        f.drift+=ease(s/1.46)*(m?164:112);
      }
      if(kind==='light'&&f.waves.length<4){
        const u=ease((s-.21)/.55)*(1-ease((s-.64)/1.78));
        f.glow=max(f.glow,u);f.waves.push({...e,s});
      }
      if(kind==='ornament')for(let j=0;j<2;j++){
        const main=j===i,u=a-(main?0:.138);
        if(u<=0)continue;
        const dir=e.dir;
        const kick=(main?1:.36)*dir;
        const fall=exp(-u*(main?.76:1.06))*(1-ease((u-3.35)/.78));
        f.push[j]+=kick*fall*sin((j?6.76:5.82)*u);
        f.bend[j]+=kick*fall*sin(7.2*u);
        f.taste[j]=max(f.taste[j],(main?1:.48)*press);
      }
    }
    f.drift+=drift;
    f.sun=clip(tide(t)+.115*f.wind,-1,1);
    f.heat=clip(f.sun+(m?1.14:.99)*f.glow*(1-.42*f.sun),-1,1);
    f.blue=clip(f.fade*(tide(t+.65)-tide(.65)*exp(-t*1.2)),-1,1);
    return f;
  }

  // Use pixel dimensions for the rest of the scene, including when the
  // responsive picture already selected the 560 or 760 pixel WebP.
  if(photo.width!==w||photo.height!==h){
    const raw=surface(w,h);
    raw.imageSmoothingQuality='high';raw.drawImage(photo,0,0,w,h);
    photo=raw.canvas;
  }
  const original=surface(iw,ih);
  original.drawImage(photo,-ix,-iy);
  original.globalCompositeOperation='destination-in';
  original.drawImage(detail,0,0,iw,ih,0,0,iw,ih);
  // Build all three room exposures from the same empty bough, once.
  // Changing light cannot leave a stationary window or a second cord.
  function drawRoom(ctx){
    ctx.drawImage(photo,0,0);
    for(const {front:[x,y,,,width,height],back} of c.balls)
      ctx.drawImage(detail,...back,x,y,width,height);
  }
  const room=surface(w,h);
  drawRoom(room);
  function exposure(...maps){
    const a=surface(w,h);
    a.drawImage(room.canvas,0,0);
    for(const [operation,rect] of maps){
      a.globalCompositeOperation=operation;
      a.drawImage(detail,...rect,0,0,w,h);
    }
    a.globalCompositeOperation='source-over';
    a.drawImage(original.canvas,ix,iy);
    return a.canvas;
  }
  const deep=exposure(['multiply',c.cool]);
  const lit=exposure(['multiply',c.warm],['screen',c.bounce]);
  const [skyX,...skyMap]=c.sky;
  const winter=surface(w-skyX,h);
  winter.drawImage(detail,...skyMap,0,0,w-skyX,h);
  // A stationary optical response is sampled at actual bulbs, with the
  // high-frequency texture and the headroom of each photographed needle.
  const lamps=c.lamps.map(([x,y],i)=>{
    const r=ceil((m?43:38)*(1+.19*hash(i+42)));
    const l=surface(2*r,2*r);
    l.drawImage(detail,...c.bounce,r-x,r-y,w,h);
    // The moving pulse inherits individual needle highlights and the
    // occlusion of the socket and twisted wire at full resolution.
    l.globalCompositeOperation='multiply';l.globalAlpha=.57;
    l.drawImage(room.canvas,r-x,r-y);l.globalAlpha=1;
    l.globalCompositeOperation='source-atop';
    const core=l.createRadialGradient(r,r,0,r,r,r);
    core.addColorStop(0,'#fff6ceee');core.addColorStop(.15,'#ffd99799');
    core.addColorStop(.30,'#ffc18320');core.addColorStop(.64,'#efa14500');
    l.fillStyle=core;l.fillRect(0,0,2*r,2*r);
    l.globalCompositeOperation='destination-in';
    const fall=l.createRadialGradient(r,r,1,r,r,r);
    fall.addColorStop(0,'#fff');fall.addColorStop(.24,'#fffe');
    fall.addColorStop(.62,'#fff4');fall.addColorStop(1,'#fff0');
    l.fillStyle=fall;l.fillRect(0,0,2*r,2*r);
    const d=hypot(x-(m?705:1560),y-(m?550:236));
    return {x,y,r,l:l.canvas,lead:.76-.0026*d+.23*hash(50+i),mix:.8+.2*hash(i+8)};
  });
  function illuminate(f,q){
    const {t,heat,waves}=f;
    g.globalAlpha=1;
    // Reuse the decoded opaque image and the two small cutouts. This also
    // avoids copying a full-size transparent canvas on software renderers.
    drawRoom(g);
    if(abs(heat)>.001){
      g.globalAlpha=abs(heat);g.drawImage(heat>0?lit:deep,0,0);
    }
    g.globalCompositeOperation='screen';
    for(let i=0;i<lamps.length;i++){
      const {x,y,r,l,lead,mix}=lamps[i];
      let wave=0;
      for(const e of waves){
        const delay=hypot(e.x-x,e.y-y)/(m?1010:1190);
        const s=e.s-delay;
        wave=max(wave,ease(s/.225)*(1-ease((s-.36)/1.02)));
      }
      const phase=tide(t+lead+.15*f.dx);
      const warm=clip(phase+.095*sin(t*1.81+lead*5));
      const rise=f.fade*mix*warm*.4;
      const level=clip(rise+(m?1:.82)*wave+.14*f.wind)*(i%2?(.74+.26*q):1);
      if(level<.008)continue;
      g.globalAlpha=level;g.drawImage(l,x-r,y-r);
    }
    g.globalAlpha=1;
    g.globalCompositeOperation='source-over';
  }
  // The aperture excludes the muntins, the table and the nearer spruce.
  // A small blur at two depths keeps the snow behind the glass.
  const aperture=new Path2D(c.panes);
  const flake=surface(32,32),grad=flake.createRadialGradient(16,16,0,16,16,16);
  grad.addColorStop(0,'#ecf8ffed');grad.addColorStop(.38,'#dbeeffaa');grad.addColorStop(1,'#e2f6ff00');
  flake.fillStyle=grad;flake.fillRect(0,0,32,32);
  const snow=Array.from({length:m?162:125},(_,i)=>{
    const j=i*11,depth=hash(j+18);
    return {u:hash(j+7),v:hash(j+8),size:3.4+depth*(m?9:7),speed:23+54*depth,weight:.38+.37*hash(j+10),phase:hash(j+11)*PI*2};
  });
  function outside(f,q){
    // More blue reaches the room before the bulbs and reverses just
    // before they fade. The window and its reflected sky stay registered.
    const deepen=clip(.62*(f.blue-max(0,f.heat))+(m?.94:.76)*f.gust);
    if(deepen>.005){
      g.globalCompositeOperation='multiply';g.globalAlpha=deepen;
      g.drawImage(winter.canvas,skyX,0);g.globalCompositeOperation='source-over';
    }
    g.save();g.clip(aperture);
    const left=m?905:1880,span=w-left+30,range=c.base+30;
    for(let j=0;j<snow.length;j++){
      const s=snow[j],{phase,size,speed}=s;
      const count=clip(q*snow.length-j);
      if(!count)break;
      const t=f.t,u=phase+t*(.44+speed/340);
      const wind=f.drift*(.6+.009*speed)+f.dx*(12+size);
      const x=left-15+(span+s.u*span+12*sin(u)+8*sin(u*1.81)+wind+t*7)%span;
      const y=-15+(s.v*range+t*speed+4*sin(t*.61+phase)+f.drift*.17+f.dy*7)%range;
      const radius=size*(1+.21*f.gust);
      g.globalAlpha=clip(s.weight*f.fade*count*(.76+.45*f.gust));
      g.drawImage(flake.canvas,x-radius*.5,y-radius*.5,radius*(1+.40*f.gust),radius);
    }
    g.restore();g.globalAlpha=1;
  }

  // A moving branch tip, a damped pendulum, then a separately projected
  // image of the room. Each pivot and both strands belong to the exposure.
  function suspended(s,index){
    const {x,y,r,ry,px,py}=s;
    const [left,top,u,v,W,H]=s.front;
    const D=2*r,up=y-r;
    const lens=surface(D,D),rim=surface(D,D);
    const area=rim.createRadialGradient(r,r,.66*r,r,r,.93*r);
    area.addColorStop(0,'#fff');area.addColorStop(.59,'#fff');area.addColorStop(1,'#fff0');
    rim.fillStyle=area;rim.fillRect(0,0,D,D);
    // Enough overscan to keep the branch moving across the old contact.
    const bw=m&&!index?306:166,bh=m?141:89,bx=px-floor(.61*bw),by=py-floor(.42*bh);
    const tipMask=surface(bw,bh);
    tipMask.save();tipMask.translate(px-bx,py-by);
    tipMask.scale(bw*.57,bh*.52);
    const feather=tipMask.createRadialGradient(-.1,-.13,.4,-.1,-.13,1.04);
    feather.addColorStop(0,'#fff');feather.addColorStop(.45,'#fffb');feather.addColorStop(1,'#fff0');
    tipMask.fillStyle=feather;tipMask.fillRect(-1.4,-1.1,2.8,2.2);tipMask.restore();
    // Keep the bough in memory. Sampling the display canvas while it is
    // being painted would force the browser to finish a large partial frame.
    const bough=[room.canvas,lit,deep].map(source=>{
      const twig=surface(bw,bh);
      twig.drawImage(source,-bx,-by);
      twig.globalCompositeOperation='destination-in';
      twig.drawImage(tipMask.canvas,0,0);
      return twig.canvas;
    });
    // Light travels in glass coordinates, with the sky darkening on the
    // right and a softer, warmer return from the needles on the left.
    const shell=[],reflection=[];
    for(let state=0;state<3;state++){
      const globe=surface(W,H),inner=surface(D,D);
      globe.drawImage(detail,u,v,W,H,0,0,W,H);
      if(state){
        const tint=globe.createLinearGradient(0,H, W,H);
        tint.addColorStop(0,'#fff');tint.addColorStop(.5,'#fff');
        tint.addColorStop(.78,index?'#ffedf7':'#b3cae9');tint.addColorStop(1,'#fff');
        globe.globalCompositeOperation='multiply';
        globe.fillStyle=state===1?tint:'#abbfdf';globe.fillRect(0,0,W,H);
        if(state===1){
          const glint=globe.createLinearGradient(0,H*.48,W,H*.87);
          glint.addColorStop(0,index?'#361808':'#42260e');
          glint.addColorStop(.54,index?'#190800':'#1b0f06');
          glint.addColorStop(1,'#070300');
          globe.globalCompositeOperation='screen';
          globe.fillStyle=glint;globe.fillRect(0,0,W,H);
        }
        globe.globalCompositeOperation='destination-in';
        globe.drawImage(detail,u,v,W,H,0,0,W,H);
      }
      inner.drawImage(globe.canvas,left-x+r,top-up);
      inner.globalCompositeOperation='destination-in';
      inner.drawImage(rim.canvas,0,0);
      shell.push(globe.canvas);
      reflection.push(inner.canvas);
    }
    const idle=index?2.28:1.57,seed=index?2.31:.2;
    return function swing(f,q){
      const t=f.t;
      const kick=tanh(f.push[index]*1.37);
      const lean=f.fade*(sin(idle*t+seed)*.019+sin(t*1.11+seed*2)*.012+.024*f.dx);
      const free=-kick*(index?(m?.25:.19):(m?.254:.181))-lean;
      // Ease the last few degrees between the pine cone and red glass.
      // The period, release and recoil of the original swing are unchanged.
      const angle=m||index||abs(free)<=.087?free:
        Math.sign(free)*(.087+.037*tanh((abs(free)-.087)/.037));
      // Light torsion of the neck, slower recoil in the tree.
      const bend=tanh(f.bend[index]);
      const x0=(m?7:4.1)*bend,y0=(m?5:2.8)*bend;
      const center=centers[index];
      center[2]=px+x0;center[3]=py+y0;
      center[0]=center[2]+cos(angle)*(x-px)-sin(angle)*(y-py);
      center[1]=center[3]+sin(angle)*(x-px)+cos(angle)*(y-py);
      const turn=.87*angle+.018*sin(1.32*t)*f.fade;
      g.globalAlpha=1;
      if(abs(bend)>.003&&py>0){
        g.save();g.translate(px+x0,py+y0);g.rotate(-.032*bend);
        g.drawImage(bough[0],bx-px,by-py);
        g.globalAlpha=abs(f.heat);
        g.drawImage(bough[f.heat>0?1:2],bx-px,by-py);g.restore();
      }
      const stop=f.heat>0?1:2,energy=abs(f.heat);
      g.save();g.translate(center[2],center[3]);g.rotate(angle);
      g.translate(-px,-py);
      g.globalAlpha=1;
      g.drawImage(shell[0],left,top);
      g.globalAlpha=energy;g.drawImage(shell[stop],left,top);
      // The room reflected in a convex mirror slides fastest through the
      // centre and compresses at the two horizons. Hold the glazing upright
      // independently of the swing of the metal crown.
      g.translate(x,y);g.rotate(-turn);
      const slip=r*(.73*angle+.028*f.dx);
      const curve=ease((abs(slip)/r-.029)/.048);
      const shift=.83*slip;
      if(curve<1){
        g.globalAlpha=1;
        g.drawImage(reflection[0],-r-shift,-r);
        g.globalAlpha=energy;
        g.drawImage(reflection[stop],-r-shift,-r);
      }
      if(curve>0){
        lens.globalCompositeOperation='source-over';lens.clearRect(0,0,D,D);
        const strips=q<.7?8:14;
        let prev=0;
        for(let j=1;j<=strips;j++){
          const a=floor((j-1)*D/strips),b=floor(j*D/strips);
          const sample=b+slip*(1-(b/r-1)**2);
          lens.globalAlpha=1;
          lens.drawImage(shell[0],x-r-left+prev,up-top,sample-prev,D,a,0,b-a,D);
          lens.globalAlpha=energy;
          lens.drawImage(shell[stop],x-r-left+prev,up-top,sample-prev,D,a,0,b-a,D);
          prev=sample;
        }
        lens.globalAlpha=1;
        lens.globalCompositeOperation='destination-in';lens.drawImage(rim.canvas,0,0);
        g.globalAlpha=curve;g.drawImage(lens.canvas,-r,-r);
      }
      const sheen=clip(f.taste[index]*(m?.48:.38)+f.fade*max(0,.115*sin(t*1.73+seed)+.08*f.heat));
      if(sheen>.002){
        g.globalCompositeOperation='screen';g.globalAlpha=sheen;
        if(curve>.5)g.drawImage(lens.canvas,-r,-r);
        else g.drawImage(reflection[0],-r-shift,-r);
      }
      g.restore();
    };
  }
  const ornaments=c.balls.map(suspended);

  // Reuse the exact alpha of the printed strokes, including the period.
  // The cropped draw below recolours a single syllable, never its background.
  const deepInk=surface(iw,ih);
  deepInk.drawImage(detail,0,0,iw,ih,0,0,iw,ih);
  deepInk.globalCompositeOperation='source-in';
  const boundary=min(...letters.slice(14).map(p=>p[1]))-iy-2;
  const inkTone=deepInk.createLinearGradient(0,boundary,0,boundary+1);
  inkTone.addColorStop(0,'#010611');
  inkTone.addColorStop(1,'#47240e');
  deepInk.fillStyle=inkTone;
  deepInk.fillRect(0,0,iw,ih);

  // A glancing reflection on the page block, threads and raised gold.
  // The bright line follows a darker brass facet a few millimetres ahead.
  const touchBook=(()=>{
    const x=floor(min(...c.cover.map(p=>p[0])))-3;
    const y=floor(min(...c.cover.map(p=>p[1])))-3;
    const W=ceil(max(...c.cover.map(p=>p[0])))+28-x;
    const H=ceil(max(...c.cover.map(p=>p[1])))+6-y;
    const cloth=surface(W,H),gold=surface(fw,fh),pass=surface(W,H);
    cloth.save();
    cloth.translate(-x,-y);
    cloth.clip(hitBook);
    cloth.drawImage(photo,x,y,W,H,x,y,W,H);
    cloth.globalCompositeOperation='screen';
    cloth.fillStyle='#110904';
    cloth.fillRect(x,y,W,H);
    cloth.globalCompositeOperation='multiply';
    cloth.fillStyle='#ffbf79';
    cloth.fillRect(x,y,W,H);
    cloth.restore();
    const angle=cloth.createLinearGradient(0,0,0,H);
    angle.addColorStop(0,'rgba(0,0,0,.67)');
    angle.addColorStop(.38,'rgba(0,0,0,.87)');
    angle.addColorStop(.90,'rgba(0,0,0,.41)');
    angle.addColorStop(1,'rgba(0,0,0,.68)');
    cloth.globalCompositeOperation='destination-in';
    cloth.fillStyle=angle;
    cloth.fillRect(0,0,W,H);
    gold.drawImage(detail,fs,ft,fw,fh,0,0,fw,fh);
    gold.globalCompositeOperation='source-in';
    gold.fillStyle='#ffeccb';
    gold.fillRect(0,0,fw,fh);
    cloth.globalCompositeOperation='source-over';
    cloth.drawImage(gold.canvas,fx-x,fy-y);
    gold.fillStyle='#995123';
    gold.fillRect(0,0,fw,fh);
    // Use a common coordinate in the plane of the cover for both passes.
    // Clamping the brighter pass by screen leaves the foil grain intact.
    const lane=(a,b,d)=>{
      const u=d/(1+.31*.31);
      const ramp=pass.createLinearGradient(a-u,b-.31*u,a+u,b+.31*u);
      for(const [t,v] of [[0,0],[.18,.07],[.32,.32],[.43,.86],[.5,1],
                         [.57,.86],[.68,.32],[.82,.07],[1,0]])
        ramp.addColorStop(t,'rgba(0,0,0,'+v+')');
      pass.globalCompositeOperation='destination-in';
      pass.fillStyle=ramp;
      pass.fillRect(0,0,W,H);
    };
    return f=>{
      const u=fx-x,v=fy-y;
      const a=u+fw*(-.016+1.06*f.slit),b=v+fh*.5;
      pass.globalCompositeOperation='source-over';
      pass.clearRect(0,0,W,H);
      pass.drawImage(gold.canvas,u,v);
      lane(a+.142*fw,b,fw*.178);
      g.globalCompositeOperation='source-over';
      g.globalAlpha=sqrt(f.book)*(m?.63:.53);
      g.drawImage(pass.canvas,x,y);
      pass.globalCompositeOperation='source-over';
      pass.clearRect(0,0,W,H);
      pass.drawImage(cloth.canvas,0,0);
      lane(a,b,fw*(m?.193:.175));
      g.globalCompositeOperation='screen';
      g.globalAlpha=sqrt(f.book)*(m?.81:.68);
      g.drawImage(pass.canvas,x,y);
    };
  })();

  // The sheen arrives along the left loop, crosses the knot, then turns
  // down the hanging ends. Only the arrival time map is low resolution.
  // All the highlights and dark gaps come from the actual velvet folds.
  const touchBow=(()=>{
    const [x,y,s,t,W,H]=c.silk;
    const nx=ceil(W/4),ny=ceil(H/4);
    const mask=surface(nx,ny),matte=mask.createImageData(nx,ny);
    const time=new Float32Array(nx*ny),gloss=surface(W,H);
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const u=x+(i+.5)*W/nx-(m?506:1679);
      const v=y+(j+.5)*H/ny-(m?823:474);
      const loop=.29+(m?.0027:.003)*u+.0011*v+.018*sin(u*.054+v*.017);
      const end=.33+.0031*(v+.24*(u-(m?18:49)));
      time[j*nx+i]=loop+(end-loop)*ease((v+8)/86);
    }
    return f=>{
      for(let i=0;i<time.length;i++){
        const d=abs(time[i]-f.fold);
        matte.data[4*i+3]=255*(.68*ease(1-d/.139)+.32*ease(1-d/.32));
      }
      mask.putImageData(matte,0,0);
      gloss.globalCompositeOperation='source-over';
      gloss.clearRect(0,0,W,H);
      gloss.drawImage(detail,s,t,W,H,0,0,W,H);
      gloss.globalCompositeOperation='destination-in';
      gloss.drawImage(mask.canvas,0,0,W,H);
      g.globalCompositeOperation='screen';
      g.globalAlpha=sqrt(f.silk)*(m?1:.83);
      g.drawImage(gloss.canvas,x,y);
    };
  })();
  function touches(f){
    if(!f.book&&!f.silk&&!f.letters.length)return;
    g.save();
    if(f.book)touchBook(f);
    if(f.silk)touchBow(f);
    g.globalCompositeOperation='source-over';
    f.letters.forEach((level,i)=>{
      if(!level)return;
      const [x,y,r,b]=i===letters.length?line:letters[i];
      g.globalAlpha=level*(m?1:.87);
      g.drawImage(deepInk.canvas,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    });
    g.restore();
  }

  function draw(t,q=1){
    if(t===0&&!events.length){
      g.globalAlpha=1;g.globalCompositeOperation='source-over';
      g.drawImage(photo,0,0);return;
    }
    const f=air(t);
    illuminate(f,q);
    outside(f,q);
    for(const swing of ornaments)swing(f,q);
    if(f.mount<1){
      g.globalAlpha=1-f.mount;
      g.drawImage(photo,0,0);g.globalAlpha=1;
    }
    touches(f);
  }
  return {draw,layers,w,h,tap,brush,clear,ornamentCenter:()=>centers[0].slice(0,2)};
}

  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="트리 방울 흔들기"></button>'+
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
      const current=section.querySelector('picture img')?.currentSrc;
      const chosen=small && /bohumnote-hero-m-20261123-(560|760)\.webp(?:[?#]|$)/.test(current);
      const plates=await Promise.all([chosen?current:'still/bohumnote-hero-'+(small?'m':'pc')+'-20261123.webp','detail-'+k+'.webp'].map(load));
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
    if(active(e)&&e.detail===0)art.tap(t,...art.ornamentCenter());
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
