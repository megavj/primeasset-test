/* 보험노트 | 어린이날 04 · 바람개비가 도는 초록 언덕 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"wheels":[{"x":1483,"y":301,"R":195,"ratio":0.968,"left":1475.78,"pin":8.65,"base":724,"foot":[1433,639,657,240,104,115],"box":[236,240,390,390],"trim":[45,37,311,315],"stick":[632,240,19,423]},{"x":1151,"y":490,"R":124,"ratio":0.924,"left":1145.5,"pin":6.19,"base":681,"foot":[1114,618,614,677,78,86],"box":[339,677,248,248],"trim":[24,26,208,203],"stick":[593,677,15,191]},{"x":940,"y":522,"R":81,"ratio":0.958,"left":934,"pin":3.8,"base":650,"foot":[912,605,186,1020,56,62],"box":[0,1020,162,162],"trim":[18,16,131,128],"stick":[168,1020,12,128]},{"x":791,"y":547,"R":52,"ratio":0.92,"left":785.8,"pin":2.5,"base":642,"foot":[770,609,653,1020,42,46],"box":[526,1020,104,104],"trim":[10,10,87,86],"stick":[636,1020,11,95]},{"x":693,"y":567,"R":35,"ratio":0.943,"left":688.5,"pin":1.5,"base":638,"foot":[676,612,1011,1020,34,36],"box":[920,1020,70,70],"trim":[9,9,53,55],"stick":[996,1020,9,71]},{"x":611,"y":576,"R":24,"ratio":0.951,"left":606.8,"pin":1.2,"base":625,"foot":[597,603,150,1188,28,31],"box":[81,1188,48,48],"trim":[6,3,40,42],"stick":[135,1188,9,49]},{"x":551,"y":586,"R":18,"ratio":0.911,"left":546.8,"pin":1,"base":619,"foot":[539,600,397,1188,24,27],"box":[340,1188,36,36],"trim":[2,2,32,33],"stick":[382,1188,9,33]}],"kite":{"x":1688,"y":71,"K":42,"pts":[[13.7,26.7],[30.1,36.3],[45.2,43.2],[60.3,52.7],[78.1,59.6],[95.9,62.3],[116.5,62.3],[135.6,74.7],[150.7,85.6]],"box":[571,1188,84,84]},"ink":[60,110,1197,234],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,202,158,314],[165,205,267,315],[270,202,374,312],[400,202,494,314],[509,202,600,312],[610,202,702,314],[716,202,816,313],[841,209,944,302],[950,202,1043,314],[1048,202,1148,314],[1154,207,1257,302]],"parts":{},"line":[60,334,1257,344],"lines":[[60,334,1257,344]],"words":"보험노트는보험을기록합니다.행복한어린이날보내세요","inkBox":[0,0,1197,234],"foil":[1735,309,0,240,230,116],"restore":[[1470,301,771,244,30,423],[1427,633,815,244,116,91],[1326,136,4,681,325,329],[1140,490,702,681,26,198],[1108,612,742,681,90,98],[1044,385,846,681,222,217],[929,522,252,1024,23,135],[906,599,289,1024,68,74],[870,450,371,1024,145,142],[780,547,705,1024,22,102],[764,603,741,1024,54,58],[742,498,809,1024,101,100],[683,567,1055,1024,20,78],[670,606,1089,1024,46,48],[660,534,4,1192,67,69],[601,576,188,1192,20,56],[591,597,222,1192,40,43],[586,548,276,1192,54,56],[541,586,431,1192,20,40],[533,594,465,1192,36,39],[528,563,515,1192,46,47],[1651,35,665,1192,199,131]],"overprint":[50,100,1217,254,4,1337,405,84],"sky":[322,[0,1431,1155,209],[0,1646,1155,209],[0,1861,1155,209]]};
const mobile={"w":1122,"h":1192,"wheels":[{"x":484,"y":596,"R":185,"ratio":0.966,"left":476.79400000000004,"pin":10.92,"base":987,"foot":[434,902,401,354,104,115],"box":[0,354,370,370],"trim":[39,24,310,315],"stick":[376,354,19,391]},{"x":293,"y":752,"R":84,"ratio":0.915,"left":289.091,"pin":4.57,"base":941,"foot":[260,885,18,766,70,77],"box":[1023,354,168,168],"trim":[17,10,135,144],"stick":[0,766,12,189]},{"x":176,"y":802,"R":46,"ratio":0.957,"left":171.3116,"pin":2.53,"base":876,"foot":[154,841,504,766,44,48],"box":[390,766,92,92],"trim":[7,2,79,84],"stick":[488,766,10,74]},{"x":94,"y":816,"R":30,"ratio":0.959,"left":89.7,"pin":1.9,"base":864,"foot":[78,838,847,766,32,36],"box":[766,766,60,60],"trim":[3,-2,55,59],"stick":[832,766,9,48]},{"x":45,"y":822,"R":19,"ratio":0.937,"left":40.95,"pin":1,"base":871,"foot":[32,851,1119,766,26,28],"box":[1060,766,38,38],"trim":[3,0,33,35],"stick":[1104,766,9,49]}],"kite":{"x":916,"y":225,"K":42,"pts":[[12.7,34.3],[29.2,45.2],[52.5,56.2],[79.9,61.7],[97.7,72.6],[112.8,84.9],[133.3,91.8],[160.7,87.7],[173,97.3]],"box":[113,976,84,84]},"ink":[40,46,765,348],"letters":[[40,50,93,98],[96,46,145,104],[151,51,204,98],[207,51,260,98],[262,48,315,103],[332,50,385,98],[388,46,437,104],[444,47,497,104],[514,46,562,104],[569,48,622,105],[625,46,679,104],[684,46,730,104],[738,46,790,104],[794,88,805,99],[40,128,132,233],[138,130,234,232],[236,128,334,232],[358,128,446,233],[460,128,545,231],[555,128,641,233],[654,128,747,232],[40,274,136,361],[142,267,229,372],[233,267,327,372],[333,272,429,360]],"parts":{},"line":[40,385,429,394],"lines":[[40,385,429,394]],"words":"보험노트는보험을기록합니다.행복한어린이날보내세요","inkBox":[0,0,765,348],"foil":[701,674,771,0,220,110],"restore":[[471,596,515,358,30,398],[428,896,559,358,116,127],[331,428,689,358,324,329],[284,752,98,770,23,196],[254,879,135,770,82,89],[219,671,231,770,149,158],[166,802,558,770,21,81],[148,835,593,770,56,60],[130,751,663,770,93,98],[84,816,889,770,20,55],[72,832,923,770,44,48],[60,777,981,770,69,73],[35,822,1155,770,20,56],[26,845,4,980,38,40],[22,796,56,980,47,49],[868,183,207,980,239,154]],"overprint":[30,36,785,368,460,980,261,122],"sky":[492,[0,1144,651,320],[0,1470,651,320],[0,1796,651,320]]};
// All positions are registered in original photograph pixels.
function compose(c,photo,detail){
  const {sin,cos,hypot,abs,min,max,round,floor,ceil,exp,PI,tanh}=Math;
  const {w,h,letters,ink,line,wheels,kite,foil}=c,m=h>w;
  const [ix,iy,iw,ih]=ink,[fx,fy,fs,ft,fw,fh]=foil;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const hash=n=>{const s=sin(52.731*n+19)*42843.12;return s-floor(s);};
  const inside=(x,y,r,p=0)=>x>=r[0]-p&&x<r[2]+p&&y>=r[1]-p&&y<r[3]+p;
  function surface(W,H){
    const el=document.createElement('canvas');el.width=W;el.height=H;
    return el.getContext('2d');
  }
  function stamp(box,color){
    const [s,t,W,H]=box,a=surface(W,H);
    a.drawImage(detail,s,t,W,H,0,0,W,H);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H);}
    return a.canvas;
  }
  // Leave the actual poster intact for decoding, paused loading and failure.
  // No canvas readback: local file previews work without a web server.
  const original=surface(w,h);
  original.drawImage(photo,0,0,w,h);
  for(const [x,y,u,v,W,H] of c.restore)original.drawImage(detail,u,v,W,H,x,y,W,H);
  const [tx,ty,tw,th,...paper]=c.overprint;
  original.drawImage(detail,...paper,tx,ty,tw,th);
  const scale=m?min(1,Math.max(.695,(window.devicePixelRatio||1)*390/w)):
    min(1,Math.max(1242/w,(window.devicePixelRatio||1)*1242/w));
  const W=round(scale*w),H=round(scale*h),g=surface(W,H),layers=[original.canvas];
  g.scale(W/w,H/h);
  function layer(el,x=0,y=0,width=w,height=h){
    Object.assign(el.style,{left:100*x/w+'%',top:100*y/h+'%',width:100*width/w+'%',height:100*height/h+'%'});
    layers.push(el);
    return el;
  }
  const [bl,bt,br,bb]=m?[675,543,988,992]:[1706,181,2044,628];
  const cover=new Path2D(m?
    'M676 972 L685 558 Q685 548 693 548 L954 544 Q973 544 973 563 L974 964 Q974 991 956 991 L685 981 Q676 981 676 972 Z':
    'M1707 607 L1716 192 Q1716 182 1733 182 L2012 182 Q2032 182 2031 201 L2027 604 Q2027 627 2008 626 L1716 615 Q1707 615 1707 607 Z');
  const skyline=x=>m?660+10*sin(.003*x):456+.006*x+7*sin(.007*x);
  const events=[],trail=[];
  const motors=wheels.map(()=>({start:-10,offset:0,inc:0,dur:1}));
  let prev=null,lastTouch=-1,lastAir=-1;
  function clear(){
    events.length=trail.length=0;skyTime=-10;prev=null;lastTouch=lastAir=-1;
    for(const o of motors){o.inc=o.offset=0;o.start=-10;}
  }
  function hit(t,x,y){
    for(let i=letters.length-1;i>=0;i--)if(inside(x,y,letters[i]))return {kind:'letter',i};
    if(inside(x,y,line,6))return {kind:'letter',i:letters.length};
    if(inside(x,y,[bl+5,bt,br,bb]))return {kind:'book'};
    const pos=flight(t,0);
    if(hypot(x-pos.x,y-pos.y)<(m?72:54))return {kind:'kite'};
    if(x>pos.x&&x<pos.x+184&&abs(y-pos.y-29-.435*(x-pos.x))<32)return {kind:'kite'};
    let which=-1,best=1.05;
    for(let i=0;i<wheels.length;i++){
      const a=wheels[i],d=hypot((x-a.x)/a.ratio,y-a.y)/max(m?27:21,a.R);
      if(d<best){best=d;which=i;}
    }
    if(which>=0)return {kind:'pinwheel',i:which};
    for(let i=0;i<wheels.length;i++){
      const a=wheels[i];
      if(abs(x-a.x)<(m?16:10)&&y>=a.y&&y<a.base)return {kind:'pinwheel',i};
    }
    return {kind:y>=skyline(x)?'grass':'sky'};
  }
  function tap(t,x,y){
    const e={...hit(t,x,y),t,x,y};
    if(events.length>=22)events.shift();
    events.push(e);
    if(e.kind==='pinwheel'||e.kind==='grass'||e.kind==='sky'||e.kind==='kite'){
      impulse(t,x,e.kind,e.i,1);
    }
    return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.42)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1.2)return;
    const mag=clip(l/max(.017,t-last.t)/1550,.04,1)*(touch?1.42:1);
    if(trail.length>=14)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||lastTouch<0||t-lastTouch>.52)){
      lastTouch=t;tap(t,x,y);
    }else if(!touch&&t-lastAir>.58&&mag>.15&&t-lastTouch>1){
      lastAir=t;impulse(t,x,'air',-1,mag);
    }
  }
  // From the second New Year exposure curve: different crests, troughs
  // and cloud speeds. Every receiver samples its own time of arrival.
  const day=i=>2.07+i*9.9+(i?(hash(i+46)-.5)*1.54:0);
  const crest=i=>i?1-.11*hash(i+12):1;
  function pulse(t){
    if(t<=0)return 0;
    if(t<day(0))return sin(PI*.5*t/day(0));
    let k=floor((t-day(0))/9.9);
    if(t<day(k))k--;else if(t>=day(k+1))k++;
    const u=(t-day(k))/(day(k+1)-day(k));
    const z=.44+.095*hash(k+57),low=k?1-.09*hash(k+88):1;
    return u<z?crest(k)-(crest(k)+low)*ease(u/z):-low+(crest(k+1)+low)*ease((u-z)/(1-z));
  }
  const sun=new Float32Array(98);
  function exposure(d){
    const p=clip(32*d,0,96),i=floor(p);
    return sun[i]+(p-i)*(sun[i+1]-sun[i]);
  }
  function air(t){
    const f={t,rise:ease(t/.32),trails:[],gusts:[],open:[],type:[],book:0,kite:0,flash:0,dx:0,dy:0};
    for(let j=0;j<sun.length;j++)sun[j]=pulse(t-j/32);
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.45){trail.splice(n,1);continue;}
      const v=.58*ease(age/.16)*exp(-age*3.24);
      f.dx+=v*e.u;f.dy+=v*e.v;
      f.trails.push({x:e.x+e.u*age*160,dx:v*e.u,dy:v*e.v});
    }
    f.dx=tanh(f.dx);f.dy=tanh(f.dy);
    for(let n=events.length-1;n>=0;n--){
      const e=events[n],{x,y,kind,i}=e,age=t-e.t;
      if(age>5){events.splice(n,1);continue;}
      if(age<0)continue;
      const life=m?1.22:1;
      const held=ease(age/.136)*(1-ease((age-.43*life)/(.82*life)));
      if(kind==='letter'&&held)f.type.push([i,held]);
      if(kind==='book'&&age<1.24*life){
        const level=ease(age/.125)*(1-ease((age-.92*life)/(.32*life)));
        if(level>f.book){f.book=level;f.flash=age/(1.19*life);}
      }
      if(kind==='kite'){
        const up=ease(age/(m?.62:.53))*(1-ease((age-.65)/(1.42*life)));
        f.kite=max(f.kite,up);
      }
      if(kind==='sky'&&f.open.length<3)f.open.push({age,x,y});
      if((kind==='sky'||kind==='grass'||kind==='pinwheel')&&f.gusts.length<4)
        f.gusts.push({x,y,age,kind,dir:x/w<.72?1:-1});
    }
    return f;
  }


  // Integrate a positive wind impulse. Its derivative is zero at both
  // ends. Retain all completed travel even if the next gust starts late.
  const ramp=s=>(s=clip(s),1-(1-s)**3*(1+3*s));
  const speed=s=>s>0&&s<1?12*s*(1-s)*(1-s):0;
  const begin=k=>4.63*k-.89+(k?.47*sin(k*2.43):0);
  function passing(t,u){
    const at=t-.92*u-.39*u*u;
    let k=floor((at+.89)/4.63);
    if(begin(k)>at)k--;else if(begin(k+1)<=at)k++;
    const length=min(begin(k+1)-begin(k)-.14,3.35+.84*hash(92+k));
    return [k,(at-begin(k))/length,length];
  }
  const spinAt=(o,t)=>o.offset+o.inc*ramp((t-o.start)/o.dur);
  function impulse(t,x,kind,index,amount){
    for(let i=0;i<motors.length;i++){
      const a=wheels[i],o=motors[i],dist=abs(a.x-x);
      const main=kind==='pinwheel',d=main?abs(i-index):dist/(m?227:390);
      const delay=main?d*(m?.19:.171):min(1.12,dist/(m?834:1230));
      if(kind==='air'&&(t-o.start<o.dur||dist>485))continue;
      if(kind!=='air')lastTouch=t;
      const strength=main?(d?(.74/(1+d*.15)):1):kind==='grass'?.65/(1+.24*d):kind==='sky'?.41:kind==='kite'?.27:.12*amount;
      // A renewed push takes over at the current angle. Velocity never
      // accumulates across taps, even after several presses in one frame.
      const next=spinAt(o,t);
      o.offset=next;
      o.start=t+delay;
      o.inc=2*PI*strength*(m?3.93:2.84);
      o.dur=kind==='air'?1.32:(m?3.32:2.95)*(.92+.08*strength);
    }
  }
  function angle(a,i,t){
    const u=a.x/w,[n,z,len]=passing(t*ease(t/.34),u);
    const lap=8.7+2.4*hash(i+141),phase=k=>lap*k+1.37*sin(1.527*k+i*1.45);
    const amount=phase(n+1)-phase(n),o=motors[i],p=(t-o.start)/o.dur;
    const rotation=phase(n)+ramp(z)*amount-a.initial+spinAt(o,t);
    return [rotation,speed(z)*amount/len+o.inc*speed(p)/o.dur];
  }
  // Sample real folds and their reverse exposure once. Light on the
  // folded paper changes as the outer tips turn towards the sun.
  const rotors=wheels.map((a,i)=>{
    const blade=stamp(a.box),{R,pin:r}=a;
    const cap=surface(ceil(r+2)*2,ceil(r+2)*2),p=cap.canvas.width/2;
    cap.translate(p,p);cap.beginPath();cap.arc(0,0,r,0,2*PI);
    cap.clip();cap.drawImage(blade,-R,-R);
    const reverse=surface(2*R,2*R);
    reverse.drawImage(blade,0,0);
    const ink=reverse.createLinearGradient(.43*R,.35*R,1.62*R,1.76*R);
    ink.addColorStop(0,'rgba(65,30,25,.34)');ink.addColorStop(.47,'rgba(66,31,22,.04)');
    ink.addColorStop(.52,'rgba(254,242,213,.04)');ink.addColorStop(1,'rgba(255,237,189,.32)');
    reverse.globalCompositeOperation='source-atop';reverse.fillStyle=ink;reverse.fillRect(0,0,2*R,2*R);
    const dark=surface(R*2,R*2);dark.drawImage(blade,0,0);
    dark.globalCompositeOperation='source-atop';dark.fillStyle='rgba(23,44,62,.228)';dark.fillRect(0,0,R*2,R*2);
    const [rx,ry,...tuft]=a.foot;
    const [l,t,W,H]=a.trim;
    function cut(canvas){
      const part=surface(W,H);part.drawImage(canvas,-l,-t);return part.canvas;
    }
    const reg={...a,initial:0,dx:l-R,dy:t-R,blade:cut(blade),shade:cut(dark.canvas),
      stick:stamp(a.stick),back:cut(reverse.canvas),cap:cap.canvas,p,
      rx,ry,tuft:stamp(tuft),rootShade:stamp(tuft,'#062f21'),woodShade:stamp(a.stick,'#182a28')};
    reg.initial=angle(reg,i,0)[0];
    return reg;
  });
  function turn(f,q){
    for(let i=rotors.length-1;i>=0;i--){
      const a=rotors[i],{dx,dy,x,y,ratio}=a,[theta,v]=angle(a,i,f.t);
      const blur=ease((v-3.6)/6.1),shine=.5-.5*cos(theta);
      g.save();g.translate(x,y);
      // P R P^-1 projects the circular shaft plane onto the image.
      // A blade photographed obliquely keeps its original shape at 0°.
      const pose=phase=>{
        const C=cos(phase),S=sin(phase);
        g.transform(C,S/ratio,-ratio*S,C,0,0);
      };
      g.save();pose(theta);
      g.drawImage(a.blade,dx,dy);
      if(shine>.02&&i<(q<.7?1:3)){
        g.globalAlpha=shine;g.drawImage(a.back,dx,dy);
      }
      const shade=-exposure(.21+1.14*x/w);
      if(shade>.01){g.globalAlpha=shade;g.drawImage(a.shade,dx,dy);}
      g.restore();
      // Short shutter integration both sides of the current exposure.
      // Centre cap stays completely fixed.
      if(blur&&q>.55&&i<3){
        for(const d of [-1,1]){
          g.save();pose(theta+d*min(.041,v*.0029));
          g.globalAlpha=.148*blur;g.drawImage(a.blade,dx,dy);g.restore();
        }
      }
      g.drawImage(a.cap,-a.p,-a.p);g.restore();
    }
  }
  const sail=stamp(kite.box);
  function flight(t,up){
    const u=ease(t/.94);
    const x=kite.x+u*((m?15:19)*sin(1.34*t)+6*sin(.53*t))-(m?27:37)*up;
    const y=max(36,kite.y+u*((m?20:6)*sin(t*.87)+4*sin(2.17*t))-(m?104:37)*up);
    const tilt=u*(.18*sin(t*1.37)+.096*sin(2.59*t))-.36*up;
    return {x,y,tilt};
  }
  function soar(f){
    const {x,y,tilt}=flight(f.t,f.kite),t=f.t,C=cos(tilt),S=sin(tilt);
    const pts=kite.pts.map(([a,b],i)=>{
      const u=i/(kite.pts.length-1);
      const A=(m?13:9)*f.rise*u*(1+1.55*f.kite),z=4.53*t-u*9.4;
      const twist=tilt*exp(-u*4);
      return [a*cos(twist)-b*sin(twist)+A*(.38*cos(z)+.23*sin(z*.64))-.16*f.kite*a,
        b*cos(twist)+a*sin(twist)+A*(sin(z)+.34*sin(.68*z+u*7))+u*((m?39:11)*f.kite-(m?0:9)*f.rise)];
    });
    g.save();g.translate(x,y);g.lineCap='round';g.lineJoin='round';
    for(let i=0;i<pts.length-1;i++){
      const p=pts[i],r=pts[i+1],u=pts[max(0,i-1)],v=pts[min(pts.length-1,i+2)];
      g.beginPath();g.moveTo(...p);
      g.bezierCurveTo(p[0]+(r[0]-u[0])/6,p[1]+(r[1]-u[1])/6,r[0]-(v[0]-p[0])/6,r[1]-(v[1]-p[1])/6,...r);
      g.strokeStyle=i===3||i===7?'#eca84d':'#e15440';
      g.lineWidth=2.5-i*.103;g.stroke();
    }
    g.transform(C,S,-S,C,0,0);
    g.drawImage(sail,-kite.K,-kite.K);g.restore();
  }


  // Feather the moving sky above the distant horizon, stopping just
  // before the board. Dissolve between two forward-only cloud passes.
  const [skyH,...boxes]=c.sky;
  const skies=boxes.map(b=>stamp(b)),SW=round((w+235)*.34),SH=round(skyH*.48),CW=round(SW*w/(w+235));
  const sky=surface(CW,SH),skyMix=surface(SW,SH),skyEdge=surface(CW,SH);
  const gap=surface(20,12);gap.imageSmoothingQuality='high';
  gap.drawImage(skies[0],0,0,20,12);
  {
    const img=skyEdge.createImageData(CW,SH);
    for(let j=0;j<SH;j++)for(let i=0;i<CW;i++){
      const x=i*w/CW,y=j*skyH/SH;
      const edge=m?1:ease((1692-x)/281);
      img.data[(j*CW+i)*4+3]=255*edge*ease((skyH-y)/159);
    }
    skyEdge.putImageData(img,0,0);
  }
  layer(sky.canvas,0,0,w,skyH);
  let skyTime=-10;
  function clouds(f,q){
    if(f.t>=skyTime&&f.t-skyTime<(q<.65?.113:.064)&&!f.open.length)return;
    skyTime=f.t;
    let part=exposure(.12),extra=0;
    for(const e of f.open)extra=max(extra,ease(e.age/.46)*(1-ease((e.age-.71)/(m?2.7:2.18))));
    part+=extra*(1-part);
    skyMix.globalAlpha=1;skyMix.drawImage(skies[0],0,0,SW,SH);
    skyMix.globalAlpha=abs(part);skyMix.drawImage(skies[part>0?2:1],0,0,SW,SH);
    if(extra){
      skyMix.globalAlpha=extra*(m?.95:.86);
      skyMix.drawImage(gap.canvas,0,0,SW,SH);
    }
    const flow=(f.t*.052+.007*sin(f.t*.74))%1;
    const shift=(SW-CW)*.78,dx=shift*flow-(SW-CW)+shift*.07+f.dx*3;
    sky.globalCompositeOperation='source-over';sky.globalAlpha=1;
    sky.drawImage(skyMix.canvas,dx,0);
    if(flow>.56){
      sky.globalAlpha=ease((flow-.56)/.44);
      sky.drawImage(skyMix.canvas,dx-shift,0);
    }
    sky.globalAlpha=1;sky.globalCompositeOperation='destination-in';sky.drawImage(skyEdge.canvas,0,0);

  }
  // At the crest, the breeze reaches the farthest stands before it
  // moves through the seed heads close to the camera.
  function wind(f,x,y){
    const z=clip((y-skyline(x))/(h-skyline(x))),u=x/w,t=f.t;
    const [,p]=passing(t-.52*(z-.5)+.085*sin(15*u+4*z),u);
    const phase=4.2*t-19*u-4.7*z+.61*sin(2.46*t-12*u);
    let a=.69*speed(p)+.21*sin(phase)+.13*sin(phase*1.27-17*u)+.073*cos(41*u-3.15*t);
    a-=.36*ease((p-.53)/.27)*(1-ease((p-.8)/.25));
    let push=0;
    for(const e of f.trails){
      const d=(x-e.x)/(m?155:238);
      push+=.55*(e.dx+.3*e.dy)/(1+d*d);
    }
    for(const e of f.gusts){
      const d=x-e.x,b=y-e.y,dist=abs(d),grass=e.kind==='grass';
      const age=e.age-dist/(m?949:1340)-(grass?max(0,-b)*.00115:0);
      if(age<=0||age>2.8)continue;
      const amp=1/(1+(dist/(grass?(m?497:785):350))**2);
      const reach=ease(age/.158)*(1-ease((age-.33)/(m?1.18:.92)));
      const recoil=ease((age-.73)/.54)*(1-ease((age-1.27)/.81));
      push+=(grass?(m?3.3:2.6):1.24)*amp*(reach-recoil*.46)*e.dir;
    }
    return {lean:2.2*tanh(((m?1.08:.98)*a*f.rise+push)/2.2),push:tanh(push),wave:sin(phase)};
  }
  // The layers are cut along the photographed grass direction, in
  // shallow beds at different depths. Keep the stump and rods outside.
  const clumps=[];
  function bed(x1,x2,step,top,bottom,lean,density){
    for(let x=x1;x<x2-5;x+=step){
      const l=x,r=min(x+step,x2),mid=(l+r)/2;
      const root=round(bottom(mid)),tip=round(top(mid)),height=root-tip;
      const spread=round(min(34,step*.44)),drift=ceil(lean*height);
      const X=max(0,l-spread),Y=tip,D=min(w,r+spread+drift)-X;
      const mat=surface(D,height),pix=mat.createImageData(D,height);
      for(let j=0;j<height;j++){
        const y=tip+j,v=1-j/height;
        const crest=.083*sin(.073*y+x)+.038*sin(.13*y+x*.34);
        for(let i=0;i<D;i++){
          const u=X+i,b=u-lean*(root-y),d=min(b-l,r-b);
          const cut=(.039*sin(.164*b+1.16*sin(b*.043))+.021*sin(.49*b+.007*u)+.081*sin(.067*b+crest));
          const depth=ease((1-v+cut*.71-.04)/.29)*(root+2>=h?1:ease(v/.31));
          const edges=ease((d+spread+7*sin(.225*b+.047*j))/(spread+4));
          const area=ease(min(u-x1+25,x2+11-u)/28);
          let alpha=depth*edges*area;
          pix.data[4*(j*D+i)+3]=255*alpha;
        }
      }
      mat.putImageData(pix,0,0);
      mat.globalCompositeOperation='source-in';
      mat.drawImage(original.canvas,X,Y,D,height,0,0,D,height);
      clumps.push({X,Y,D,height,root,mid,leaf:mat.canvas,density,seed:hash(l+root)});
    }
  }
  if(m){
    bed(0,670,98,x=>884-.198*x,x=>1007-.137*x,.4,.57);
    bed(0,658,95,x=>932-.19*x,x=>min(1158,1113-.18*x),.5,.89);
    bed(0,485,111,x=>1006-.085*x,()=>h,.61,1.23);
    bed(1080,1122,59,()=>789,()=>1061,.29,.53);
  }else{
    const edge=x=>649-90*ease(x/690)-73*ease((x-1020)/568);
    bed(0,1590,124,x=>edge(x)+19,x=>min(h,edge(x)+148),.58,.76);
    bed(0,1595,116,x=>max(528,627-.069*x),()=>h,.62,1.12);
    bed(2056,2172,81,()=>429,()=>559,.47,.62);
  }
  const fieldY=m?729:420,FH=h-fieldY,fr=m?.535:.46;
  const field=surface(round(w*fr),round(FH*fr));
  field.scale(field.canvas.width/w,field.canvas.height/FH);field.translate(0,-fieldY);
  layer(field.canvas,0,fieldY,w,FH);
  function grass(f,q){
    const g=field;g.clearRect(0,fieldY,w,h-fieldY);g.save();
    g.beginPath();g.rect(0,0,m?672:1598,h);g.rect(m?1077:2056,0,m?45:116,m?882:546);g.clip();
    for(const b of clumps){
      if(b.density<.8&&q<.51)continue;
      const {lean,push,wave}=wind(f,b.mid,b.root-54);
      const force=(.119*lean+.044*push+.024*wave*f.rise)*b.density*(.87+.24*b.seed);
      const fold=1-.31*force-.25*abs(force);
      g.save();g.translate(b.X,b.root);
      g.transform(1,.032*force,-force,fold,0,0);
      g.drawImage(b.leaf,0,-b.height);g.restore();
    }
    g.restore();
  }
  // Render the thin sections at the same resolution as the blades. A
  // shaded dowel still shows timber, even against the darkest greens.
  function stems(f){
    for(const a of rotors){
      g.drawImage(a.stick,a.left,a.y);
      if(a.dusk){
        g.globalAlpha=.43*a.dusk;
        g.drawImage(a.woodShade,a.left,a.y);g.globalAlpha=1;
      }
      const {lean}=wind(f,a.x,a.base);
      g.save();g.translate(a.rx,a.base);
      // Pin the root and the contact shadow. Only the tips bend.
      g.transform(1,0,-lean*.058,1-.018*abs(lean),0,0);
      g.drawImage(a.tuft,0,a.ry-a.base);
      if(a.dusk){
        g.globalAlpha=.59*a.dusk;
        g.drawImage(a.rootShade,0,a.ry-a.base);
      }
      g.restore();
    }
  }
  // Directional field for a passing cloud bank, with separate responses
  // for distant haze, grass, bark and the book. Never lift the blacks by
  // a constant amount over the whole photograph.
  function lighting(N,J){
    const mat=surface(N,J),pix=mat.createImageData(N,J);
    const cells=[],sines=new Float32Array(1024);
    for(let i=0;i<1024;i++)sines[i]=sin(i*PI/512);
    for(let i=0;i<N;i++){
      const x=(i+.5)*w/N,u=x/w,ridge=skyline(x);
      const ground=m?856-.158*x:662-79*ease(x/631)-85*ease((x-1027)/623);
      for(let j=0;j<J;j++){
        const y=(j+.5)*h/J,rel=y-ridge,meadow=ease((rel+2)/49),near=ease((y-ground+16)/(m?66:46));
        const spine=m?685-.0204*(y-550):1715-.0238*(y-185);
        const book=ease((min(x-spine,br-x,y-bt,bb-y)+11)/21);
        const log=m?ease((min(x-502,y-940-42*exp((501-x)/62))+16)/29):
          ease((min(x-1600,y-589-32*exp((1600-x)/59))+14)/25);
        const stone=ease(1.1-((x-br)/(m?92:77))**2-((y-bb+14)/(m?130:91))**2);
        const prop=max(book,log,stone);
        const z=clip(rel/(h-ridge)),H=(y-ground)*.049;
        const cloud=x*.0081+rel*.023+1.46*sin(y*.016+x*.0021);
        // Distant folds go into shade before the close grass. Warp
        // the edge along the two slopes, avoiding a straight wipe.
        const fold=2.46*u+.48*z+.29*near+.22*sin(cloud)+.13*sin(.55*cloud+H);
        const fall=clip(fold-.17,0,2.99);
        const skyLag=.52*(.08+u*1.26+.108*sin(cloud));
        const quiet=1-.37*ease((y-100)/661);
        const skyWeight=.71+.3*u+.105*sin(.009*x+.018*y)-.168*ease((y-ridge+154)/185);
        const blue=135+29*ease((ridge-y)/280);
        const turf=meadow*(1-prop),sky=quiet*skyWeight*(1-meadow)*(1-prop);
        const bright=turf*(40+18*near)+prop*(20-11*book)+sky*72;
        const dark=turf*(125+42*near)+prop*(83-45*book)+sky*78;
        const haze=1-max(meadow,prop);
        cells.push({x,y,prop,fall,skyLag,bright,dark,turf,depth:near*(1-prop),fixedLag:1.35+.1*near,
          red:13+50*haze-12*turf,green:25+75*haze+25*turf,blue:40+(blue-40)*haze-3*turf,
          gold:255-11*turf,lime:246+9*turf,dayBlue:204+22*haze-52*turf,post:null,
          idx:4*(j*N+i),p1:round(cloud*163),p2:round((x*.018+H*1.4+sin(x*.0038))*163),p3:round((.038*x+H*4)*163)});
      }
    }
    for(const a of rotors){
      const i=floor(a.x*N/w),j=floor((a.base-13)*J/h);
      cells[i*J+j].post=a;
    }
    layer(mat.canvas);
    return f=>{
      const r=pix.data,a=f.t,half=round(153*a+40*f.dx),fast=round(503*a+88*f.dx),fleck=round(726*a);
      let wave;
      for(let n=0;n<cells.length;n++){
        const c=cells[n],{x,y,prop,fall,skyLag,turf,idx,p1,p2,p3}=c;
        if(n%J===0)wave=wind(f,x,h-62);
        const t1=sines[(p1-half)&1023],t2=sines[(p2-fast)&1023],t3=sines[(p3-fleck)&1023];
        const sky=exposure(skyLag);
        let L=sky;
        if(turf){
          const level=exposure(.84*fall);
          let slope=2*ease(.5+.82*level+.054*f.rise*t1)-1;
          // The first cloud fragment crosses the first sunlit ridge
          // during the rise. All subsequent passes use the same clock.
          if(a<4.7){
            const travel=a-.88*fall+.14*t1;
            const front=ease(travel/.71)*(1-ease((travel-.75)/1.12));
            slope+=(-.88-slope)*front*f.rise;
          }
          L+=(slope-sky)*turf;
        }
        if(prop)L+=(exposure(c.fixedLag)-sky)*prop;
        const drift=f.rise*(.114*t1+.046*t2+.061*f.dx);
        let sun=L+drift*(1-.53*abs(L));
        if(c.depth){
          const windward=(.11*t2+.05*t3+.092*t1)*(.38+abs(wave.lean));
          const ruffle=wave.push*(.29*t2+.20*t3+.15);
          sun+=(windward*f.rise+ruffle)*c.depth;
        }
        if(turf&&f.gusts.length){
          for(const e of f.gusts)if(e.kind==='grass'){
            const delay=abs(x-e.x)/(m?880:1170)+max(0,e.y-y)*.002;
            const p=e.age-delay,fold=ease(p/.19)*(1-ease((p-.31)/1.14));
            sun+=turf*fold*(.29+.24*t2+.19*t1)/(1+delay);
            break;
          }
        }
        let opening=0;
        for(const e of f.open){
          const range=abs(x-e.x+.58*(y-e.y)+47*t1+29*t2);
          const p=e.age-max(0,y-e.y)*.00068-.00036*range;
          const val=ease(p/.32)*(1-ease((p-.82)/(m?2.63:2.23)));
          opening=max(opening,val/(1+(range/(291+230*val))**2));
        }
        sun+=(1.64-sun)*opening;
        if(c.post)c.post.dusk=clip(-sun);
        const high=sun>0;
        const v=abs(sun);
        r[idx]=high?c.gold:c.red;
        r[idx+1]=high?c.lime:c.green;
        r[idx+2]=high?c.dayBlue:c.blue;
        r[idx+3]=(v<1?v:1+(v-1)*.28)*(high?c.bright:c.dark);
      }
      mat.putImageData(pix,0,0);
    };
  }
  const coverLight=lighting(m?76:118,m?74:52);


  const title=stamp(c.inkBox),black=stamp(c.inkBox,'#000106'),umber=stamp(c.inkBox,'#3a1703');
  const metal=stamp([fs,ft,fw,fh],'#9e6622');
  // The book stays on the stump. A soft slit travels in one direction
  // across the real threads and a narrower slit catches the debossed foil.
  const bw=br-bl,bh=bb-bt;
  const weave=surface(bw,bh),bloom=surface(bw,bh),band=surface(bw,bh);
  weave.save();weave.translate(-bl,-bt);weave.clip(cover);
  weave.drawImage(photo,bl,bt,bw,bh,bl,bt,bw,bh);
  weave.globalCompositeOperation='multiply';
  weave.fillStyle='#ffdbb0';weave.fillRect(bl,bt,bw,bh);
  weave.globalCompositeOperation='source-over';
  weave.strokeStyle='#987755';weave.lineWidth=6;weave.stroke(cover);weave.restore();
  const gild=stamp([fs,ft,fw,fh],'#fff7cc');
  // A second exposure of the actual cover, aligned down to its weave.
  const flash=surface(bw,bh);
  flash.drawImage(weave.canvas,0,0);
  flash.globalCompositeOperation='screen';
  flash.drawImage(weave.canvas,0,0);flash.drawImage(weave.canvas,0,0);
  // The sun cannot reach the underside or the last threads by the wood.
  const falloff=flash.createLinearGradient(0,bh-52,-1.5,bh-13);
  falloff.addColorStop(0,'#000');falloff.addColorStop(1,'transparent');
  flash.globalCompositeOperation='destination-in';
  flash.fillStyle=falloff;flash.fillRect(0,0,bw,bh);
  layer(title,ix,iy,iw,ih);layer(g.canvas);
  function glint(f){
    const day=exposure(1.35),haze=f.rise*(.186-.17*day);
    g.globalAlpha=haze;g.drawImage(metal,fx,fy);g.globalAlpha=1;
    if(!f.book)return;
    const center=(fx-bl)+fw*(-.064+f.flash*1.21);
    const Y=fy-bt+.39*fh;
    function slit(a,X,half,source,u,v){
      a.globalCompositeOperation='source-over';
      a.clearRect(0,0,bw,bh);
      const grad=a.createLinearGradient(X-half,Y,X+half,Y+.41*half);
      grad.addColorStop(0,'transparent');grad.addColorStop(.26,'rgba(0,0,0,.16)');
      grad.addColorStop(.51,'#000');grad.addColorStop(.76,'rgba(0,0,0,.18)');grad.addColorStop(1,'transparent');
      a.fillStyle=grad;a.fillRect(0,0,bw,bh);a.globalCompositeOperation='source-in';a.drawImage(source,u,v);
    }
    slit(band,center,fw*(m?.294:.253),flash.canvas,0,0);
    slit(bloom,center,fw*(m?.16:.143),gild,fx-bl,fy-bt);
    g.save();
    g.globalAlpha=f.book*(m?.98:.87);g.drawImage(band.canvas,bl,bt);
    g.globalAlpha=f.book*.94;g.drawImage(bloom.canvas,bl,bt);
    g.restore();
  }
  function typography(f){
    for(const [i,v] of f.type){
      const [x,y,r,b]=i===letters.length?line:letters[i];
      g.globalAlpha=v*(m?1:.92);
      g.drawImage(i<14?black:umber,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  function draw(t,q=1){
    if(!t&&!events.length){
      g.imageSmoothingQuality='high';g.drawImage(photo,0,0,w,h);g.imageSmoothingQuality='low';
      return;
    }
    const f=air(t);
    g.clearRect(0,0,w,h);
    clouds(f,q);grass(f,q);coverLight(f);
    stems(f);turn(f,q);soar(f);glint(f);

    typography(f);
    if(t<.13&&!events.length){
      g.globalAlpha=1-ease(t/.13);g.drawImage(photo,0,0,w,h);g.globalAlpha=1;
    }
  }
  return {layers,w,h,draw,clear,tap,brush};
}

  const hero=document.createElement('div');
hero.id='bhnw';
hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
'<button type="button" class="bhnw-branch" aria-label="가장 큰 바람개비 돌리기"></button>'+
'<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
section.appendChild(hero);
const stage=hero.querySelector('.bhnw-stage'),control=hero.querySelector('.bhnw-control'),branch=hero.querySelector('.bhnw-branch');
let art,ticket=0,t=0,paused=false,visible=false,raf=0,last,due,down;
let budget=1,targetBudget=1,elapsed=0,samples=0,cost=0;
function animate(ms){
if(last===undefined||ms>=due-1.5){
const diff=last===undefined?0:Math.max(0,ms-last);
if(!diff||ms-due>18)due=ms;
due+=1000/60;
last=ms;t+=Math.min(36,diff)/1000;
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
fallback();t=0;budget=targetBudget=1;
if(reduced.matches)return;
try{
await new Promise(requestAnimationFrame);
if(id!==ticket)return;
const plates=await Promise.all(['still/bohumnote-hero-'+(small?'m':'pc')+'-20261123.webp','detail-'+k+'.webp'].map(load));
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
if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[484,596]:[1483,301]));
});
window.__layers={
seek(seconds){
if(!Number.isFinite(seconds)||seconds<0||seconds>Number.MAX_SAFE_INTEGER)throw RangeError('Invalid time');
const reset=seconds===0||seconds<t;
t=seconds;paused=true;sync();
if(art){if(reset)art.clear();art.draw(t,1);}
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
