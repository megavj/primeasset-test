/* 보험노트 | 겨울 실사 · 전나무 숲속 산장의 저녁 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,110,986,233],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,202,162,314],[162,208,264,314],[267,202,371,312],[394,202,490,314],[500,203,602,314],[630,209,733,302],[738,202,831,314],[836,202,936,314],[943,207,1046,302]],"parts":{},"line":[60,333,1046,343],"lines":[[60,333,1046,343]],"words":"보험노트는보험을기록합니다.따뜻한겨울보내세요","foil":[1652,335,0,241,212,111],"shade":[245,487,880,293],"bounce":[0,788,999,333],"touch":[302,0,1129,901,175],"arms":[{"tile":[371,241,312,238],"bg":[220,241,143,109],"box":[1144,0,367,280],"root":[1510,35],"drop":39,"top":[225,225,221,210,202,198,195,186,182,179,175,147,130,121,113,108,100,94,89,86,80,77,74,71,66,61,58,54,52,49,46,44,39,36,30,24,21,17,14,11,7,5,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"lower":[[1152,238],[1215,238],[1245,270],[1277,264],[1290,221],[1315,243],[1324,216],[1362,214],[1391,210],[1420,200],[1453,205],[1472,146],[1498,115],[1511,78]],"stem":[[1158,222],[1197,195],[1245,173],[1300,146],[1358,111],[1402,85]]},{"tile":[819,241,261,219],"bg":[691,241,120,101],"box":[1434,25,307,258],"root":[1740,80],"drop":27,"top":[248,248,245,235,226,217,208,195,199,175,168,159,154,149,144,141,137,134,127,123,118,114,111,108,106,104,104,101,101,100,100,100,101,103,104,108,108,106,104,101,93,87,82,79,76,73,70,69,68,67,62,57,51,48,46,44,41,40,40,39,40,40],"lower":[[1442,259],[1476,269],[1513,272],[1554,248],[1576,273],[1624,251],[1625,200],[1741,200]],"stem":[[1449,247],[1496,225],[1537,204],[1601,177],[1656,161]]},{"tile":[80,487,157,201],"bg":[0,487,72,92],"box":[1987,113,185,236],"root":[2195,166],"drop":20,"top":[282,282,276,267,257,247,235,226,217,208,201,193,187,187,177,173,169,167,164,166,162,158,156,156,155,153,151,146,144,138,136,133,135,129,127,126,127],"lower":[[1995,290],[2031,311],[2073,299],[2073,329],[2100,329],[2144,284],[2172,339]],"stem":[[2005,281],[2042,245],[2088,223],[2130,196],[2172,172]]}],"pineKey":[1257,116],"book":[1625,201,1946,657],"board":[[1626.747,203.17],[1928.868,201.763],[1930.243,658.995],[1625.183,656.582]],"rail":[[0,746],[794,724],[954,671],[1018,685],[1155,639],[1208,660],[1342,611],[1370,621],[1453,585],[1545,598],[1624,570],[1942,358],[2076,388],[2090,538],[2172,527]],"field":[[0,620],[320,597],[693,577],[830,563],[1084,537],[1171,530],[1410,536],[1500,529],[1625,566],[2172,486]],"cabin":[1130,367,1555,539],"windows":[[1197,472,1218,513],[1219,451,1293,511],[1398,456,1462,513]],"chimney":[1392,323,26]};
const mobile={"w":1122,"h":1192,"ink":[40,54,867,213],"letters":[[40,58,92,105],[95,54,143,111],[149,59,201,105],[204,59,256,105],[258,56,310,110],[327,58,379,105],[382,54,430,111],[436,55,488,111],[505,54,553,111],[559,56,611,112],[614,54,667,111],[672,54,717,111],[726,54,777,112],[780,96,790,106],[40,142,130,241],[130,147,220,241],[222,142,314,240],[334,142,419,241],[428,143,518,240],[541,148,631,230],[637,142,719,241],[723,142,811,241],[817,147,907,230]],"parts":{},"line":[40,258,907,267],"lines":[[40,258,907,267]],"words":"보험노트는보험을기록합니다.따뜻한겨울보내세요","foil":[640,781,0,221,241,129],"shade":[0,738,454,483],"bounce":[462,738,516,548],"touch":[636,0,1294,466,231],"arms":[{"tile":[422,221,360,245],"bg":[249,221,165,112],"box":[262,348,423,288],"root":[680,406],"drop":55,"top":[540,540,539,528,522,517,514,508,507,502,500,498,495,495,493,485,479,477,471,468,466,464,463,461,461,463,461,459,457,455,450,447,443,441,438,435,433,432,432,429,432,430,430,429,428,425,423,423,422,421,419,418,416,408,402,396,394,390,388,387,384,385,385,382,382,380,382,382,381,383,385,388,384,384,383,380,377,374,373,371,375,370,368,366,363],"lower":[[270,568],[345,547],[366,558],[373,613],[405,620],[452,580],[483,626],[520,610],[551,570],[580,517],[611,508],[663,449],[685,424]],"stem":[[278,542],[349,513],[422,490],[479,477],[514,469],[579,448],[620,439]]},{"tile":[0,474,314,254],"bg":[790,221,144,117],"box":[573,301,369,299],"root":[937,380],"drop":49,"top":[539,539,539,554,538,537,532,532,495,495,441,432,427,424,421,419,419,419,419,419,419,418,407,404,402,401,398,395,392,389,386,383,380,376,374,371,369,366,364,361,359,356,354,352,350,347,345,343,341,339,338,337,336,335,334,334,333,332,331,330,330,329,328,328,328,328,328,327,327,328,318,317,316,316],"lower":[[591,590],[660,574],[707,534],[736,535],[763,514],[800,480],[820,496],[857,478],[898,460],[942,420]],"stem":[[602,565],[662,536],[706,472],[752,454],[810,412],[856,390]]},{"tile":[440,474,240,207],"bg":[322,474,110,95],"box":[756,342,282,243],"root":[1037,382],"drop":42,"top":[548,548,546,550,541,535,530,528,522,511,515,501,495,488,482,476,470,463,457,451,445,438,432,426,422,418,414,412,411,412,412,411,409,406,403,400,396,394,392,389,386,383,381,379,376,376,375,373,372,370,369,365,366,364,362,359,357],"lower":[[764,571],[819,561],[854,575],[897,548],[924,519],[943,485],[982,482],[1010,467],[1038,421]],"stem":[[775,551],[820,537],[862,506],[911,472],[958,446]]},{"tile":[769,474,159,256],"bg":[688,474,73,117],"box":[935,325,187,301],"root":[1153,440],"drop":32,"top":[585,585,588,570,567,558,552,548,524,511,507,504,464,453,447,441,435,428,422,417,411,406,401,398,395,392,389,386,382,377,371,366,360,354,350,346,346,342],"lower":[[943,616],[993,612],[1048,581],[1086,562],[1123,558]],"stem":[[955,594],[992,561],[1027,533],[1053,500],[1100,459]]}],"pineKey":[523,444],"book":[623,655,954,1112],"board":[[625.222,659.152],[935.457,654.542],[936.851,1113.633],[623.266,1108.004]],"rail":[[0,1089],[62,1089],[148,1044],[201,1051],[284,1026],[352,1035],[471,1024],[622,990],[954,772],[1049,790],[1062,1028],[1122,1004]],"field":[[0,937],[154,903],[240,866],[328,870],[476,850],[624,843],[1122,856]],"cabin":[120,685,461,867],"windows":[[178,792,230,838],[289,777,376,836]],"chimney":[242,630,28]};
// Winter v1 mounting + New Year v2 exposure clock. All events and artwork
// use unscaled print coordinates. No reads from a file: canvas are needed.
function compose(c,photo,detail){
  const {w,h,ink,letters,line,foil,book}=c,m=h>w;
  const [ix,iy,iw,ih]=ink,[fx,fy,fs,ft,fw,fh]=foil,[bx,by,br,bb]=book;
  const {min,max,ceil,floor,sin,cos,hypot,exp,abs,sqrt,PI}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  function surface(w,h){
    const el=document.createElement('canvas');el.width=w;el.height=h;
    return el.getContext('2d');
  }
  function stamp(s,t,width,height,color){
    const a=surface(width,height);a.drawImage(detail,s,t,width,height,0,0,width,height);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,width,height);}
    return a.canvas;
  }
  const g=surface(w,h),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  const black=stamp(0,0,iw,ih,'#000105'),burnish=stamp(0,0,iw,ih,'#411704');
  const printed=surface(iw,ih);
  printed.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  printed.globalCompositeOperation='destination-in';printed.drawImage(black,0,0);
  function heightAt(line,x){
    for(let j=1;j<line.length;j++){
      const [a,b]=line[j-1],[u,v]=line[j];
      if(x<=u)return b+(v-b)*clip((x-a)/(u-a));
    }
    return line[line.length-1][1];
  }
  const events=[],trail=[];
  let prev=null;
  function clear(){events.length=trail.length=0;prev=null;}
  function crest(arm,X){
    const {top,box:[x]}=arm;
    const i=clip((X-x)/5,0,top.length-1.001),j=i|0;
    return top[j]+(i-j)*(top[j+1]-top[j]);
  }
  function hit(t,x,y){
    for(let i=letters.length-1;i>=0;--i)
      if(inBox(x,y,letters[i]))return {kind:'letter',i};
    if(inBox(x,y,line,5))return {kind:'letter',i:letters.length};
    if(inBox(x,y,book,1))return {kind:'book'};
    for(let z=0;z<c.arms.length;z++){
      const a=c.arms[z],[l,u,W]=a.box;
      if(x<l-4||x>l+W+5)continue;
      if(y>=crest(a,x)-12&&y<=heightAt(a.lower,x)+13)return {kind:'pine',z};
    }
    if(m?x>920&&y>213&&y<480:x>1440&&y<194)
      return {kind:'pine',z:m?(x<993?2:3):(x<1590?0:x<1900?1:2)};
    const rail=heightAt(c.rail,x);
    if(y>rail-4)return {kind:'rail'};
    if(inBox(x,y,c.cabin,7)&&y<heightAt(c.field,x)+5)return {kind:'window'};
    return {kind:'snow'};
  }
  function tap(t,x,y){
    const e={...hit(t,x,y),t,x,y};
    if(e.kind==='pine'){
      const arm=c.arms[e.z], [l]=arm.box;
      const start=arm.stem[0][0],end=arm.stem[arm.stem.length-1][0];
      e.tx=clip(x,start+min(69,(end-start)*.4),end-min(86,(end-start)*.42));
      // A second press cannot instantly replace a cap already shed.
      for(let i=events.length-1;i>=0;i--){
        const prev=events[i];
        if(prev.kind!=='pine'||prev.z!==e.z)continue;
        const age=t-prev.t;
        if(age<8.55)e.prior={tx:prev.tx,age:max(age,.34*(prev.prior?1:0))};
        break;
      }
      const brim=crest(arm,e.tx);
      e.slope=clip((crest(arm,e.tx+28)-crest(arm,e.tx-28))/56,-.81,.72);
      e.ty=clip(y,brim+22,heightAt(arm.lower,e.tx)-10);
      e.drop=arm.drop*clip((arm.root[0]-e.tx)/(arm.root[0]-l),.29,1);
    }
    if(e.kind==='rail'){
      const post=x>br, far=x>(m?1055:2080);
      const l=post?br+13:(m?24:922),r=post?(m?1045:2065):bx-22;
      e.tx=far?min(w-8,x):clip(x,l,r);
      e.ty=heightAt(c.rail,e.tx);
      e.slope=clip((heightAt(c.rail,e.tx+17)-heightAt(c.rail,e.tx-17))/34,-.5,.5);
    }
    if(events.length>=28)events.shift();
    events.push(e);return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.42)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1.2)return;
    const mag=clip(l/max(.017,t-last.t)/1540,.04,1)*(touch?1.45:1);
    if(trail.length>=20)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
  }
  // The cloud shadow arrives first. The fire then fills the drifts
  // and fades back into the original evening light. Both derivatives
  // vanish at the cycle boundary, even when the next cycle is shorter.
  const day=i=>i*9.8+(i>1?1.50*(hash(611+i)-.5):0);
  function pulse(t){
    if(t<=0)return {dark:0,lit:0};
    let i=floor(t/9.8);
    if(day(i)>t)i--;else if(day(i+1)<t)i++;
    const u=(t-day(i))/(day(i+1)-day(i));
    const blue=i?.302+.065*hash(i+38):.34;
    const warm=i?.641+.069*hash(i+49):.677;
    const high=i?.92+.08*hash(i+70):1;
    if(u<blue)return {dark:high*ease(u/blue),lit:0};
    const mix=ease((u-blue)/(warm-blue));
    return {dark:high*(1-mix),lit:mix*(1-ease((u-warm)/(1-warm)))};
  }
  function air(t){
    const f={t,...pulse(t),dx:0,dy:0,type:[],sheds:[],traces:[],touch:[],book:0,flash:0,
      gust:.5+.26*sin(.98*t-.4)+.24*sin(1.51*t+.5),wind:47*sin(.76*t)+81*sin(.27*t)+t*6.8};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.48){trail.splice(n,1);continue;}
      const v=.5*ease(age/.13)*exp(-age*3.45);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],age=t-e.t,{kind,i}=e;
      if(age<0)continue;
      if(age>(kind==='pine'?8.55:9.8)){events.splice(n,1);continue;}
      const held=ease(age/.132)*(1-ease((age-.39)/(m?1.1:.84)));
      if(kind==='letter'&&held)f.type.push([i,held]);
      if(kind==='book'&&age<(m?1.27:1.09)&&held>f.book){
        f.book=held;f.flash=age/(m?1.16:1.02);
      }
      if(kind==='window'&&age<4.6&&f.touch.length<4)f.touch.push(age);
      if(kind==='snow'&&age<2.1&&f.traces.length<3&&!f.traces.some(b=>hypot(e.x-b.x,e.y-b.y)<145))f.traces.push({...e,age});
      if((kind==='pine'||kind==='rail')&&f.sheds.length<4&&!f.sheds.some(a=>a.kind===kind&&(kind==='pine'?e.z===a.z:abs(a.tx-e.tx)<85))){
        const rail=kind==='rail';
        f.sheds.push({...e,x:e.tx,y:e.ty+(rail?20:e.drop*.86),age,rail});
      }
    }
    const n=floor(t/17);
    for(let j=max(n-1,0);j<=n;j++){
      const age=t-(17*j+6.48+4.09*hash(j+8));
      if(age<0||age>4.3||f.sheds.length>=3)continue;
      const z=j%c.arms.length,a=c.arms[z];
      if(f.sheds.some(e=>!e.rail&&e.z===z&&e.age<7.5))continue;
      const x=a.box[0]+a.box[2]*(.24+.21*hash(23+j)),y=heightAt(a.lower,x)-29;
      f.sheds.push({x,y,z,tx:x,ty:y,age,auto:true,rail:false,slope:-.36});
    }
    return f;
  }

  // Small defocused flakes and the denser fragments of a broken snow cap
  // share the irregular contours of the first winter title. Only the latter
  // have a compact, shaded underside. Cache these at startup.
  const frost=(()=>{
    const tiles=[];
    for(let i=0;i<24;i++){
      const crust=i>=16,n=crust?48:28,a=surface(n,n),im=a.createImageData(n,n);
      const phase=hash(i+771)*6.28,b=hash(i+40)*6.28,d=hash(i+50)*6.28;
      const slant=(hash(i+441)-.5)*.57,blur=crust?.10:.23+.35*(i/15)**3;
      for(let j=0;j<n;j++)for(let k=0;k<n;k++){
        const y=(j+.5-n/2)/(n*(crust?.272:.319)),x=(k+.5-n/2)/(n*(crust?.35:.27))+y*slant;
        const theta=Math.atan2(y,x),r=hypot(x,y);
        const edge=.87+.127*sin(theta*3+phase)+.089*sin(theta*5+b)+.061*cos(theta*7+d)
          +.056*cos(theta*11+b)+.04*sin(theta*17+phase)+.08*sin(theta*2+d);
        const core=exp(-1.3*((x+.28)**2+(y+.25)**2));
        const density=1-ease((r-edge+blur)/(blur*2));
        const shade=crust?clip(.24+.37*y+.22*x-.18*core+.16*sin(y*12+d)*sin(9*x+b)+.14*hash(j*n+k)):.05;
        const o=4*(j*n+k),p=im.data;
        p[o]=243-94*shade;p[o+1]=248-71*shade;p[o+2]=253-40*shade;
        p[o+3]=255*density*(crust?.98:.63+.37*core)*ease((1.50-r)/.32);
      }
      a.putImageData(im,0,0);tiles.push(a.canvas);
    }
    return tiles;
  })();
  // Fade at the perimeter of the clear sky reserved for type and before
  // the book, keeping even the leading edge of a clump off the gold.
  function airspace(x,y,pad){
    const [l,u,iw,ih]=c.ink,[L,T,R,B]=c.book;
    const d=min(max(l-x,x-l-iw,u-y,y-u-ih),max(L-x,x-R,T-y,y-B));
    return ease((d-pad)/(m?48:32));
  }
  const flakePlanes=[[],[]];
  for(let i=0;i<(m?61:79);i++){
    const r=j=>hash(5+19*i+j),z=r(1),speed=(m?55:37)*(1+2.32*z+1.28*z*z)*(.72+.53*r(2));
    const size=(m?1.35:1)*(.8+.4*r(9))*(7+10*z+13*z**4);
    flakePlanes[z<.58?0:1].push({z,speed,y:r(3)*(h+108),x:r(4)*(w+144),a:6.28*r(6),
      sway:(m?1.27:1)*(7+20*r(7))*(.56+z*.65),mix:r(8),size,
      tile:frost[floor(15.99*z)],opacity:.42+.26*r(10),priority:r(11),fall:.61+.73*r(12)});
  }
  function snowfall(f,q,front){
    const t=f.t,rise=ease(t/.94),span=w+144;
    if(!rise)return;
    for(const a of flakePlanes[front?1:0]){
      const {z,size,speed,priority}=a;
      const density=ease((q+.05-priority)*8);
      if(!density)continue;
      const angle=t*(.8+1.06*a.mix)+a.a;
      let y=(a.y+t*speed+4.8*sin(angle*.8))%(h+108)-54;
      let x=a.x+f.wind*(.38+.51*z)*a.fall+t*(a.mix-.44)*8+a.sway*(sin(angle)+.33*cos(angle*1.67+a.a));
      x=((x%span)+span)%span-72;
      x+=(m?42:31)*f.dx*(.4+.76*z);y+=22*f.dy*z;
      for(const b of f.sheds){
        if(b.age<0||b.age>=1.85||b.auto)continue;
        const dx=x-b.x,dy=y-b.y-85*b.age;
        const k=clip(1-(dx*dx+dy*dy)/(m?95000:69000));
        const v=k*k*ease(b.age/.41)*(1-ease((b.age-.42)/1.43))*(b.rail?.49:1);
        x+=dx*.63*v;y+=54*v;
      }
      if(y<-size||y>h+size||x<-size||x>w+size)continue;
      const visible=airspace(x,y,size*.77);
      if(!visible)continue;
      const len=size*(1+.19*z+.08*f.gust);
      g.globalAlpha=rise*density*visible*a.opacity*(.83+.075*sin(.71*t+a.a)-.13*f.dark-.15*z**4);
      g.drawImage(a.tile,x-size*.5,y-len*.5,size,len);
    }
    g.globalAlpha=1;
  }
  // Jagged cross-sections of the crust. Gaps in the broken lip stay
  // transparent, even when the piece is seen against the dark cabin.
  const shards=[],powder=[];
  for(let j=0;j<12;j++){
    const W=67,H=46,tile=surface(W,H),im=tile.createImageData(W,H),d=im.data;
    const rand=i=>hash(409*j+31+i);
    const tilt=rand(7)-.5,split=.96*rand(9)-.48,beak=.5+.31*rand(8);
    const crack=rand(10)-.5;
    for(let i=0;i<W;i++){
      const x=2*i/W-1,k=rand(i+3646),r=rand(i+4552);
      const up=-beak+tilt*x+.09*sin(x*7+j)+.083*sin(x*17+j*.45)+.15*k;
      const low=.54+split*x+.14*sin(x*3.2+j*.82)+.13*sin(x*13+j)+.19*(r-.4);
      for(let n=0;n<H;n++){
        const y=2*n/H-1,p=4*(n*W+i),noise=rand(n*W+i);
        const f=sin(j+x*14+y*13)+cos(.5*j+x*9-y*7)+sin(y*17+j);
        const fault=x-crack+.24*y+.048*f+.055*sin(17*y+j);
        const notch=.79*max(0,1-5*abs(fault));
        const edge=max(up+notch-y,y-low,.11-abs(fault),abs(x+(tilt-.2)*y)+.41*abs(y)+.099*sin(y*9+j)-.95);
        const shade=.06+.88*ease((y+.23+split*x+.069*f)/.34)+.26*(noise-.5)+.047*f;
        d[p]=251-98*shade;d[p+1]=252-72*shade;d[p+2]=255-34*shade;
        d[p+3]=255*ease((.16*noise-edge-.034)/.092)*ease((1-abs(x))/.06)*ease((1-abs(y))/.09);
      }
    }
    tile.putImageData(im,0,0);shards.push(tile.canvas);
  }
  // Cache sparse sprays of differently sized splinters. Each spray has
  // its own trajectory and opens out as it separates from the slab.
  for(let j=0;j<16;j++){
    const tile=surface(84,108);
    const rand=i=>hash(7100+463*j+i);
    for(let i=0;i<37;i++){
      const n=i*9,d=rand(n),x=rand(n+1),y=rand(n+2),size=(m?4.2:3.45)+(m?9.2:8.27)*d**3;
      const tx=7+68*x+5*sin(y*6+j),ty=9+88*y-.17*(tx-42);
      tile.save();tile.translate(tx,ty);tile.rotate(3.14*rand(n+4));
      tile.globalAlpha=.74+.26*rand(n+5);
      tile.drawImage(shards[(j+i)%12],-size*.5,-size*.38,size,size*(.58+.48*rand(n+6)));
      tile.restore();
    }
    powder.push(tile.canvas);
  }
  function avalanche(f,e,q){
    const a=sprays[e.z], [ax,ay]=a.root,unit=m?1.22:1;
    const seed=11*e.z+997+floor(e.tx/8),k=a.drop*pressGain[e.z]/(ax-a.x);
    const angle=-k,xx=cos(angle),xy=sin(angle),weight=1-.20*f.dark;
    const suspension=(1-.91*ease((e.age-1.01)/.67))*(1-ease((e.age-1.72)/.64));
    let j=0;
    for(const {canvas,tx,ty,u,v} of a.slabs){
      const index=seed+43*j++,r=hash(index),p=hash(index+1);
      const off=(u-e.tx)/unit,load=e.prior?1-.74*exposure(e.prior,u):1;
      const extent=ease((153-abs(off))/53)*load;
      const age=e.age-.099-.127*r-.052*abs(off)/143;
      if(age<=0||!extent)continue;
      // Split the load across projected area and opacity.
      const loadSize=Math.cbrt(extent);
      // Match the loaded arm up to the instant each piece breaks away.
      const bend=ease(e.age/(m?.256:.242)),vx=-94+157*p+.37*off;
      const cx=u+bend*((u-ax)*(xx-1)-(v-ay)*xy);
      const cy=v+bend*((u-ax)*xy+(v-ay)*(xx-1));
      const speed=73+96*r,gravity=162+163*p;
      const x=cx+age*unit*(vx+f.dx*22),y=cy+unit*age*(speed+age*gravity);
      const breakAt=.31+.193*p;
      const onset=ease(age/.084),fade=1-ease((age-breakAt+.058)/.154);
      const vis=weight*extent*airspace(x,y,21);
      if(fade*vis>0){
        g.save();g.translate(x,y);g.rotate(angle+age*(r-.48)*3.76);
        const remnant=1-.34*(1-fade);
        g.scale(remnant,remnant);g.globalAlpha=vis*onset*fade;
        g.drawImage(canvas,tx-u,ty-v);g.restore();
      }
      for(let i=0;i<8+q*16;i++){
        const n=index+11*i,s=hash(n+6);
        const chip=i<8,late=!chip&&i%2===0;
        // Send paired chips to different heights as they separate.
        const dx=chip?((i%4)+hash(n+3))/4-.5:hash(n+3)-.5;
        const dy=chip?(((i+2*floor(i/4)+floor(4*p))%4)+hash(n+4))/4:hash(n+4);
        const dt=age-(chip?breakAt-.167+.14*s:late?breakAt-.055+.145*s:.14*dy);
        if(dt<0)continue;
        const life=chip?.50+.36*dy:late?1.43+.45*dy:1.17+1.10*s;
        if(dt>life)continue;
        const lag=dt*(.57+.58*dy);
        const X=x+dx*unit*(22+(chip?379:234)*dt)+39*dt*(dt+r-.32);
        // Grains released by a breaking plate start at the moving
        // fracture and lose vertical speed faster than its solid core.
        const Y=chip?y+unit*dt*((dy-.73)*353-164*dt):
          late?y-unit*(dt*dt*gravity+dt*(78+dy*134)):
          cy+unit*(12+(dy-.5)*42+lag*(speed*.71+190*lag/(1+1.2*lag)));
        if(Y>h+56||X>w+56)continue;
        // The fastest chips crumble first, leaving only small flecks below.
        const solid=loadSize*(1-.52*ease(((Y-v)/unit-207)/77));
        const size=unit*(chip?solid*((i<4?28:16)+(i<4?33:21)*s)*(1-.74*dt/life):
          (m?1.09:1.04)*(25+28*dy+56*dt/(1+.67*dt)));
        const opacity=weight*(chip?.98*loadSize:.82*extent*suspension)*ease(dt/(chip?.091:.136))*(1-ease((dt/life-.36)/.64))*airspace(X,Y,min(size*.63,52));
        if(opacity<.005)continue;
        g.globalAlpha=opacity;
        if(chip){
          g.save();g.translate(X,Y);g.rotate((r-.5)+.37*e.slope+(.47-s)*1.77+(dx+dy-.52)*dt*6.2);
          g.drawImage(shards[n%12],-size*.48,-size*.32,size,size*(.53+.31*dy));g.restore();
        }else g.drawImage(powder[n%16],X-size*.5,Y-size*.63,size,size*(1.12+.38*s));
      }
    }
    g.globalAlpha=1;
  }
  function shed(f,q){
    for(const b of f.sheds){
      if(b.age<0||b.age>2.66)continue;
      if(!b.auto&&!b.rail){avalanche(f,b,q);continue;}
      const seed=floor((b.x+2*b.y)*.8),mass=(m?1.30:1)*(b.auto?.46:.67);
      const chunks=b.auto?1:4,extra=b.auto?9:13;
      for(let j=0;j<chunks+extra*q;j++){
        const k=seed+11*j,r=hash(k+1),p=hash(k+2),grain=j>=chunks;
        const s=b.age-(b.rail?.05:.06)-.19*r*r-(grain?.045:0);
        const life=grain?1.25+1.06*p:.83+.51*p;
        if(s<0||s>life)continue;
        const offset=mass*(grain?(hash(k+3)-.5)*105:((j+.2+.6*hash(k+3))/chunks-.5)*112);
        const spread=(hash(k+4)-.5)*(grain?218:84)+offset*.55;
        const dx=offset+spread*s+mass*(17*s*s+13*sin(s*4.9+r*2)*s+f.dx*19*s);
        const x=b.x+dx,y=b.y+clip(b.slope||0,-.8,.8)*offset+(hash(k+5)-.47)*17+s*(63+103*r)
          +(grain?(126+108*p)*s*s/(1+1.14*s):(m?418:332)*s*s);
        const size=mass*(grain?7+18*hash(k+6):28+28*hash(k+6))*(1-.39*ease(s/life));
        if(y>h+size||x<-size||x>w+size)continue;
        const opacity=(grain?.49:.93)*(1-.13*f.dark)*ease(s/.086)*(1-ease((s/life-.33)/.67))*airspace(x,y,size*.76);
        if(!opacity)continue;
        g.globalAlpha=opacity;
        const tile=frost[grain?j%16:16+(seed+j)%8];
        if(grain)g.drawImage(tile,x-size*.5,y-size*.58,size,size*1.16);
        else{
          g.save();g.translate(x,y);g.rotate(.42*(b.slope||0)+s*(p-.5)*3.8);
          g.drawImage(tile,-size*.52,-size*.48,size*1.04,size*.96);g.restore();
        }
      }
    }
    g.globalAlpha=1;
  }
  // Two wisps share the same drifting centre line. The time coordinate is
  // retarded with height, so each fold travels *up* as it dissolves.
  const plume=surface(72,92),mist=plume.createImageData(72,92);
  function smoke(f){
    if(!c.chimney||!f.t)return;
    const [x,y,d]=c.chimney,unit=clip(d/7,1.45,2.8);
    const [l,u0,iw,ih]=c.ink;
    const t=f.t,drift=.43*sin(.58*t)+.28*cos(.89*t)+.24*f.dx;
    const a=mist.data;
    for(let j=0;j<92;j++){
      const u=(91.5-j)/92,b=t-3.78*u,v=t-2.33*u;
      const center=40+u*(-14+12*drift+5*sin(v*2.1)+3.5*cos(b*2.83))+.8*sin(b*3);
      const spread=2.44+u*(10.3+3.2*sin(v*2.65));
      const fold=center+spread*(.78*sin(b*2.71)+.68*cos(v*3.64));
      const away=ease(max(l-x-32*unit,x-40*unit-l-iw,y-(92-j)*unit-u0-ih)/32);
      const opacity=106*away*ease(u/.053)*ease((1-u)/.79)*(.76+.16*sin(b*3.3)+.08*cos(b*5));
      for(let i=0;i<72;i++){
        const h1=(i-center)/spread,h2=(i-fold)/spread,k=4*(72*j+i);
        const coverage=.55/(1+h1*h1*1.32)+.45/(1+h2*h2*4);
        a[k]=225;a[k+1]=233;a[k+2]=242;
        a[k+3]=opacity*coverage*clip(min(i,71-i)/10);
      }
    }
    plume.putImageData(mist,0,0);
    g.globalAlpha=ease(t/1.05);
    g.drawImage(plume.canvas,x-40*unit,y-92*unit,72*unit,92*unit);
    g.globalAlpha=1;
  }

  // The armature is attached to the upper twig, behind the tips. Initial
  // velocities and recovery vary with the lever length and displaced load.
  const base=surface(w,h),twilight=surface(w,h);
  base.drawImage(photo,0,0);
  // The skyline is snow. The traced stem beneath it carries short woody
  // spurs and two ranks of tapered needles, visible as snow slides away.
  function uncover(arm,z){
    const {x,y,W,H,stem}=arm,a=surface(W,H);
    a.translate(-x,-y);
    const first=stem[0][0],last=stem[stem.length-1][0];
    let seed=561+z*255;
    const rand=()=>hash(++seed);
    function leaf(x,y,l,angle,width,rim){
      const lit=rand(),t=rand();
      const r=26+36*t+56*lit,g=35+34*t+46*lit,b=22+24*t+19*lit;
      const tone=(u,v,w)=>'rgb('+[u|0,v|0,w|0].join(',')+')';
      a.save();a.translate(x,y);a.rotate(angle);
      a.fillStyle=tone(r*.43,g*.42,b*.4);
      a.beginPath();a.moveTo(0,-width*.5);
      a.quadraticCurveTo(l*.62,-width*.88,l,-width*.09);
      a.lineTo(l,width*.19);a.quadraticCurveTo(l*.57,width*.81,0,width*.46);a.fill();
      a.fillStyle=tone(r*.92,g,b);
      a.beginPath();a.moveTo(0,-width*.12);a.lineTo(l*.59,-width*.47);
      a.lineTo(l,width*.1);a.lineTo(l*.43,width*.49);a.fill();
      if(rim){
        a.strokeStyle=tone(r+82,g+53,b+31);a.lineWidth=.65;
        a.beginPath();a.moveTo(l*.41,width*.47);a.lineTo(l,width*.11);a.stroke();
      }
      a.restore();
    }
    const scale=m?1.10:1;
    for(let i=first;i<last;i+=3+4*rand()){
      const tuft=.71+.22*sin(.12*i+.2*z)+.19*cos(.24*i)+.09*sin(i*.57);
      const v=heightAt(stem,i),length=(22+16*rand())*scale*tuft;
      const slope=Math.atan((heightAt(stem,i+7)-heightAt(stem,i-7))/14);
      for(let j=0;j<4;j++){
        const theta=PI+slope+.21*cos(.12*i)+.17+j*.39+.66*rand();
        leaf(i,v-2+5*rand(),length*(.64+.55*rand()),theta,1.86+2.05*rand(),rand()>.53);
      }
    }
    a.beginPath();
    for(let i=first;i<=last;i+=4)a.lineTo(i,heightAt(stem,i)-.7+.85*sin(i*.21));
    a.strokeStyle='#33251b';a.lineWidth=4.6;a.stroke();
    a.strokeStyle='#80502d';a.lineWidth=1.4;a.stroke();
    for(let i=first;i<last;i+=3+6*rand()){
      const v=heightAt(stem,i);
      leaf(i,v+1,(8+18*rand())*scale,(.77+rand()*.57)*PI,2+1.8*rand(),true);
    }
    // Clip to the original silhouette so the roots disappear under the
    // settled crust even at the very end of a slow refill.
    a.resetTransform();
    a.globalCompositeOperation='destination-in';a.drawImage(arm.wood,0,0);
    arm.under=a.canvas;
    // Cut contiguous sections of the photographed upper crust. Stagger
    // the fracture faces so adjacent pieces have complementary contours.
    arm.slabs=[];
    let i=first+14;
    while(i<last-21){
      const end=min(i+33+rand()*32,last-4);
      const v=heightAt(stem,(i+end)*.5),top=max(y+2,crest(arm,i)+5,crest(arm,end)+5);
      const u=(i+end)*.5,rise=min(64,max(9,v-top));
      const sheet=surface(ceil(end-i)+24,ceil(rise)+27);
      const tx=floor(i-12),ty=floor(v-rise)-15;
      sheet.translate(-tx,-ty);sheet.beginPath();
      for(let j=i;j<=end;j+=2){
        const d=(j-i)/(end-i);
        sheet.lineTo(j, max(crest(arm,j),v-rise+(.6-d)*9)+rand()*4+2*sin(j*.25));
      }
      for(let j=0;j<12;j++)sheet.lineTo(end+rand()*7-4,min(v-rise*(1-j/12),heightAt(stem,end)-12));
      for(let j=end;j>=i;j-=2)sheet.lineTo(j,min(heightAt(stem,j)-13,v+3)-rand()*5-3*sin(j*.2));
      for(let j=0;j<12;j++)sheet.lineTo(i+rand()*6-4,min(v-rise*j/12,heightAt(stem,i)-13));
      sheet.closePath();sheet.clip();sheet.drawImage(arm.wood,x,y);
      // Scattering on the freshly exposed face cools the lower fracture.
      const bevel=sheet.createLinearGradient(0,v-rise,0,v-9);
      bevel.addColorStop(0,m&&z?'#f4faffd9':'#fcfcff76');
      bevel.addColorStop(.47,m&&z?'#ebf3ffbd':'#eef6ff38');
      bevel.addColorStop(.88,'#93afd5db');
      bevel.addColorStop(1,'#7791b8f5');
      sheet.globalCompositeOperation='source-atop';
      sheet.fillStyle=bevel;sheet.fillRect(tx,ty,end-i+24,rise+27);
      arm.slabs.push({u,v:v-rise*.5,tx,ty,canvas:sheet.canvas});
      i=end;
    }
  }
  const sprays=c.arms.map((a,z)=>{
    const [x,y,W,H]=a.box, pad=y?0:39;
    const mask=surface(W,H+pad);
    mask.drawImage(detail,...a.tile,0,pad,W,H);
    const wood=surface(W,H+pad);
    wood.drawImage(photo,x,y,W,H,0,pad,W,H);
    if(pad){
      for(const v of [wood,mask]){
        v.save();v.translate(0,pad);v.transform(1,0,2.71,-1,0,0);
        v.drawImage(v.canvas,0,pad,W,pad,0,0,W,pad);v.restore();
      }
    }
    // Cover the occluded region and retain the fine needle mask for rotation.
    base.drawImage(detail,...a.bg,x,y,W,H);
    const cold=surface(W,H+pad);
    cold.drawImage(wood.canvas,0,0);
    cold.globalCompositeOperation='hard-light';
    cold.drawImage(detail,...c.shade,-x,-y,w,h+pad);
    wood.globalCompositeOperation='destination-in';wood.drawImage(mask.canvas,0,0);
    const arm={...a,x,y:y-pad,W,H:H+pad,wood:wood.canvas,cold:cold.canvas,stage:surface(W,H+pad)};
    uncover(arm,z);
    return arm;
  });
  function deflection(e){
    if(e.age>5)return 0;
    const s=e.age/(m?1.06:1);
    if(e.auto)return .09*ease(s/.218)*(1-ease((s-.25)/.38));
    const press=ease(s/.242)*(1-ease((s-.29)/.256));
    const spring=ease((s-.34)/.22)*sin(7.56*(s-.494))*exp(-max(0,s-.671)*2.27);
    return press-.73*spring;
  }
  // Neighbouring stems are tied to the same fork. The outer, shorter
  // shoots share the impulse but have less travel at the tip.
  const pressGain=m?[2.03,1.31,1.50,1.61]:[2.13,1.72,1.77];
  function sway(f,z){
    let thrust=0,residual=0;
    for(const e of f.sheds){
      if(e.rail)continue;
      const same=e.z===z,amount=same?1:m?(z+1===e.z?(z?.21:.44):.115):.065;
      const a=deflection(e)*amount*(e.auto?1:pressGain[z]);
      if(abs(a)>abs(thrust))thrust=a;
      if(!e.auto&&same)residual=max(residual,ease((e.age-.34)/.5)*(1-ease((e.age-.97)/6.82)));
    }
    const t=f.t,p=t*1.017+.35*sin(.71*t)+.21*sin(.339*t)-z*.58;
    const breeze=(.70*sin(p)+.26*sin(1.75*p+.12)+.17*sin(2.35*p)+.28*f.gust)*ease(t/.69);
    const arm=sprays[z],lever=arm.root[0]-arm.x,drop=arm.drop;
    const dy=drop*(.132*breeze+thrust-.239*residual+.087*f.dx+.158*f.dy);
    return -dy/lever;
  }
  function exposure(e,x){
    const radius=m?175:139,away=abs(x-e.tx)/radius;
    const age=e.age-.075-.09*away;
    return ease((1-away)/.35)*ease(age/.255)*(1-ease((age-.94+away*.33)/7.42));
  }
  function release(a,arm,e){
    const {x,y,stem}=arm,left=stem[0][0],right=stem[stem.length-1][0];
    if((e.age<.07&&!e.prior)||e.age>8.55)return;
    a.beginPath();a.moveTo(left-x,0);
    for(let j=left;j<right;j+=1.5){
      const prior=e.prior?exposure(e.prior,j)*(1-ease(e.age/3.5)):0;
      const tuck=m&&e.z===1;
      const q=max(prior,exposure(e,j))*ease((j-left)/(tuck?15:35))*ease((right-j)/(y<0?112:tuck?114:85));
      const high=crest(arm,j)-5-(y<0?max(0,.61*(j-1356)):0),low=heightAt(stem,j)+1;
      const bank=4*q*(1-q);
      const scallop=4.7*sin(j*.18)+2.8*sin(j*.39)+1.4*sin(j*1.24);
      const depth=high+(low-high)*q+bank*scallop+
        q*(1.35*sin(j*.23)+.67*sin(j*.77)-8*ease((sin(j*.13)+sin(j*.32)-.61)/1.25));
      a.lineTo(j-x,max(0,depth-y));
    }
    a.lineTo(right-x,0);a.closePath();
    a.globalCompositeOperation='destination-out';a.fill();
    a.globalCompositeOperation='destination-over';a.drawImage(arm.under,0,0);
  }
  function edgeCut(a,e){
    const s=e.age,fall=ease((s-.084)/.263)*(1-ease((s-.92)/4.2));
    const span=m?89:75,depth=fall*(m?39:30);
    a.beginPath();a.moveTo(-span,-72);
    for(let i=-span;i<=span;i+=2){
      const x=e.tx+i;
      const irregular=.85+.158*sin(.105*x)+.084*sin(.337*x)+.067*sin(.771*x);
      const y=heightAt(c.rail,x)-e.ty+(depth*irregular+4)*ease((1-abs(i/span))/.49)-3.8;
      a.lineTo(i,y);
    }
    a.lineTo(span,-72);a.closePath();a.clip();
  }
  function boughs(f){
    for(let z=sprays.length-1;z>=0;--z){
      const arm=sprays[z],{x,y,W,H,root:[ax,ay],stage:a}=arm;
      const angle=sway(f,z);
      // On slower hardware, reuse the last exposure for a few ticks.
      // Keep the physics continuous and never defer a change in snow depth.
      const cutting=f.sheds.find(e=>e.z===z&&!e.auto&&e.age<8.55);
      const steps=f.quality<.74?61:113,key=Math.round(steps*f.dark)/steps;
      if(cutting||arm.shade!==key){
        a.globalCompositeOperation='copy';a.drawImage(arm.wood,0,0);
        if(key){
          a.globalCompositeOperation='source-atop';a.globalAlpha=key;
          a.drawImage(arm.cold,0,0);a.globalAlpha=1;
        }
        if(cutting)release(a,arm,cutting);
        arm.shade=cutting?null:key;
      }
      g.save();
      // The journal occludes the more distant tips along its top edge.
      if(!m&&z===1){g.beginPath();g.moveTo(x-60,-20);g.lineTo(ax+55,-20);g.lineTo(ax+55,201);g.lineTo(bx+9,203);g.lineTo(bx,210);g.lineTo(bx,329);g.lineTo(x-60,329);g.clip();}
      if(m&&z&&angle<-.13){g.beginPath();g.rect(0,0,w,by);g.clip();}
      g.translate(ax,ay);g.rotate(angle);g.drawImage(a.canvas,x-ax,y-ay);
      g.restore();
    }
  }
  function ledge(f){
    for(const e of f.sheds){
      if(!e.rail||e.age<=.084||e.age>5.12)continue;
      const {tx:x,ty:y}=e;
      const fall=ease((e.age-.084)/.263)*(1-ease((e.age-.92)/4.2));
      g.save();
      const post=x>br, l=post?br+1:0,r=post?w:bx-2;
      g.beginPath();g.rect(l,0,r-l,h);g.clip();
      g.translate(x,y);edgeCut(g,e);
      // Take the newly visible edge from the same part of the photograph,
      // exposing the next drift behind it. Never translate the rail itself.
      const d=fall*(m?31:24);
      const band=surfaceBand;
      band.clearRect(0,0,220,168);
      reveal(band,f,x,y,d);
      band.globalCompositeOperation='destination-in';
      band.drawImage(bandMask.canvas,0,0);
      band.globalCompositeOperation='source-over';
      g.globalAlpha=.95*ease(fall/.29);
      g.drawImage(band.canvas,-110,-96);
      g.restore();
    }
  }
  const surfaceBand=surface(220,168),bandMask=surface(220,168);
  const feather=bandMask.createLinearGradient(0,64,0,111);
  feather.addColorStop(0,'transparent');feather.addColorStop(.65,'black');
  bandMask.fillStyle=feather;bandMask.fillRect(0,0,220,168);
  const sideFade=bandMask.createLinearGradient(0,0,220,0);
  for(const [u,col] of [[0,'transparent'],[.11,'transparent'],[.34,'black'],[.66,'black'],[.89,'transparent'],[1,'transparent']])
    sideFade.addColorStop(u,col);
  bandMask.globalCompositeOperation='destination-in';
  bandMask.fillStyle=sideFade;bandMask.fillRect(0,0,220,168);

  // Each map stores the signed channel response of the photographed
  // materials. Resolve it just once, then blend only adjacent exposures.
  const hearth=surface(w,h);
  for(const [target,tile] of [[twilight,c.shade],[hearth,c.bounce]]){
    target.drawImage(base.canvas,0,0);
    target.globalCompositeOperation='hard-light';
    target.drawImage(detail,...tile,0,0,w,h);
    target.globalCompositeOperation='source-over';
    target.drawImage(printed.canvas,ix,iy);
  }
  function background(ctx,f,images,x,y){
    const idle=max(0,1-f.dark-f.lit);
    if(idle>.002){
      ctx.drawImage(images[0],x,y);
      if(f.dark>.001){
        ctx.globalAlpha=f.dark/(idle+f.dark);ctx.drawImage(images[1],x,y);
      }
    }else ctx.drawImage(images[1],x,y);
    if(f.lit>.001){ctx.globalAlpha=f.lit;ctx.drawImage(images[2],x,y);}
    ctx.globalAlpha=1;
  }
  const exposures=[base.canvas,twilight.canvas,hearth.canvas];
  // Only the tiny area immediately above a crumbling ledge is exposed.
  // Cache a local sample for each active rail press, including the
  // overscan for the maximum drop. No full-size resampling per tick.
  const strips=[];
  function reveal(band,f,x,y,d){
    let found=strips.find(s=>s.x===x&&s.y===y);
    if(!found){
      if(strips.length>=4)strips.shift();
      const images=exposures.map(photo=>{
        const strip=surface(222,202);
        strip.drawImage(photo,floor(x)-111,floor(y)-129,222,202,0,0,222,202);
        return strip.canvas;
      });
      strips.push(found={x,y,images});
    }
    background(band,f,found.images,-1+floor(x)-x,d-33+floor(y)-y);
  }
  const [startY,...tile]=c.touch, hot=stamp(...tile);
  // Feather depth bands once. Each receives the energy of the same
  // moving front at a different time without a full-frame screen blend.
  const receivers=[];
  {
    const row=m?[0,147,215,276,381,h-startY]:[0,173,231,271,333,h-startY];
    for(let i=0;i<row.length-1;i++){
      const pad=m?26:20,Y=max(0,row[i]-pad),bottom=min(h-startY,row[i+1]+pad);
      // The brightest snow receives very little more light at full
      // exposure, but can take a lot of red and amber after nightfall.
      // Screen response = colour * (1 - ground). Cache both terms of
      // this linear interpolation without accessing local image pixels.
      function response(blue){
        const a=surface(w,bottom-Y);
        a.drawImage(base.canvas,0,-startY-Y);
        a.globalCompositeOperation='difference';
        if(blue)a.drawImage(twilight.canvas,0,-startY-Y);
        else{a.fillStyle='#fff';a.fillRect(0,0,w,bottom-Y);}
        a.globalCompositeOperation='multiply';
        a.drawImage(hot,0,-Y,w,h-startY);
        const mask=a.createLinearGradient(0,0,0,bottom-Y);
        if(i){mask.addColorStop(0,'transparent');mask.addColorStop(pad*2/(bottom-Y),'black');}
        else mask.addColorStop(0,'black');
        if(i<row.length-2){mask.addColorStop(1-pad*2/(bottom-Y),'black');mask.addColorStop(1,'transparent');}
        else mask.addColorStop(1,'black');
        a.globalCompositeOperation='destination-in';a.fillStyle=mask;a.fillRect(0,0,w,bottom-Y);
        return a.canvas;
      }
      receivers.push({plate:response(false),extra:response(true),y:startY+Y,delay:[0,.10,.32,.62,1.06][i]});
    }
  }
  function lightFront(f){
    if(!f.touch.length&&!f.lit&&!f.dx&&!f.dy&&!pulse(f.t-.85).lit&&!pulse(f.t+.47).lit)return;
    g.save();g.globalCompositeOperation='lighter';
    for(const {plate,extra,y,delay} of receivers){
      let v=0;
      for(const age of f.touch){
        const l=age-delay;
        v=max(v,ease(l/.245)*(1-ease((l-.48)/(m?2.18:1.89))));
      }
      // A faster warm front passes over the wall, then a much
      // slower diffuse reflection reaches the near snow and the cloth.
      const bounce=pulse(f.t+.47-delay*1.24).lit;
      const energy=clip((m?.91:.82)*v*(1-.56*f.lit)+.215*bounce+.029*f.dx+.014*f.dy);
      if(energy>.003){g.globalAlpha=energy;g.drawImage(plate,0,y);}
      const headroom=energy*f.dark;
      if(headroom>.003){g.globalAlpha=headroom;g.drawImage(extra,0,y);}
    }
    g.restore();
  }
  // Foil and cloth are two very different receivers of the same moving
  // slit. No corner lift: the book and its contact shadow stay registered.
  const metal=stamp(fs,ft,fw,fh), shine=surface(fw,fh);
  const [tl,tr,bl2,bl]=c.board;
  const cover=new Path2D();
  cover.moveTo(tl[0]+12,tl[1]);cover.lineTo(tr[0]-17,tr[1]);
  cover.quadraticCurveTo(...tr,tr[0],tr[1]+15);
  cover.lineTo(bl2[0],bl2[1]-17);cover.quadraticCurveTo(...bl2,bl2[0]-17,bl2[1]);
  cover.lineTo(bl[0]+12,bl[1]);cover.quadraticCurveTo(...bl,bl[0],bl[1]-12);
  cover.lineTo(tl[0],tl[1]+12);cover.quadraticCurveTo(...tl,tl[0]+12,tl[1]);
  const thread=surface(br-bx,bb-by);
  thread.drawImage(photo,-bx,-by);
  thread.globalCompositeOperation='multiply';thread.fillStyle='#ffb065';
  thread.fillRect(0,0,br-bx,bb-by);
  // Resolve the fixed factor of the cloth's screen blend and its
  // rounded outline once. Only the narrow moving slit changes per frame.
  const room=surface(br-bx,bb-by);
  room.drawImage(photo,-bx,-by);
  room.globalCompositeOperation='difference';room.fillStyle='white';
  room.fillRect(0,0,br-bx,bb-by);
  room.globalCompositeOperation='multiply';room.drawImage(thread.canvas,0,0);
  room.globalCompositeOperation='destination-out';room.drawImage(metal,fx-bx,fy-by);
  const cloth=surface(br-bx,bb-by);
  cloth.translate(-bx,-by);cloth.clip(cover);cloth.drawImage(room.canvas,bx,by);
  // Keep just the diffuse cloth reflection at half resolution. The
  // weave of the cover, and the specular foil stamp, stay full size.
  const sw=ceil((br-bx)/2),sh=ceil((bb-by)/2),threadLight=surface(sw,sh),sheen=surface(sw,sh);
  threadLight.drawImage(cloth.canvas,0,0,sw,sh);
  function glimmer(f){
    const press=f.book>0;
    const arriving=f.touch.find(a=>a>.83&&a<2.31);
    if(!press&&arriving===undefined)return;
    const u=press?f.flash:(arriving-.83)/1.48;
    const amount=press?f.book:.74*ease(u/.22)*(1-ease((u-.67)/.33));
    const cy=fy+fh*.46,cx=fx+fw*(-.071+u*1.24);
    const r=fw*(m?.23:.19);
    // A tilted line of reflection with adjacent dark and bright facets.
    const path=(a,x,y,R)=>a.createLinearGradient(x-R,y-R*.32,x+R,y+R*.32);
    const blade=path(shine,cx-fx,cy-fy,r);
    for(const [pos,color] of [[0,'#66350700'],[.17,'#78360ade'],[.35,'#b87427'],[.47,'#fff6bf'],[.55,'#fffde4'],[.67,'#ffefaa'],[.82,'#985314dd'],[1,'#c9934a00']])blade.addColorStop(pos,color);
    shine.globalCompositeOperation='copy';shine.drawImage(metal,0,0);
    shine.globalCompositeOperation='source-in';shine.fillStyle=blade;shine.fillRect(0,0,fw,fh);
    const slit=path(sheen,(cx-bx)/2,(cy-by)/2,r*.79);
    for(const [pos,color] of [[0,'transparent'],[.29,'#0003'],[.5,'#000'],[.71,'#0003'],[1,'transparent']])slit.addColorStop(pos,color);
    sheen.globalCompositeOperation='copy';sheen.drawImage(threadLight.canvas,0,0);
    sheen.globalCompositeOperation='destination-in';sheen.fillStyle=slit;sheen.fillRect(0,0,sw,sh);
    g.save();g.globalCompositeOperation='lighter';
    g.globalAlpha=amount*(m?.82:.68);g.drawImage(sheen.canvas,bx,by,br-bx,bb-by);
    g.globalCompositeOperation='source-over';g.globalAlpha=amount;g.drawImage(shine.canvas,fx,fy);
    g.restore();
  }

  // Wind skims individual ridges. The powder rises off the pushed lip,
  // drifts along the field, then disperses. Each streak has a shaded side.
  const drift=surface(304,79), grains=drift.createImageData(304,79);
  {
    const a=grains.data;
    for(let y=0;y<79;y++)for(let x=0;x<304;x++){
      let bright=0,shadow=0;
      for(let j=0;j<9;j++){
        const s=hash(j*13+7),v=hash(j*17+31),r=hash(j+32);
        const u=(x-47-148*v)/114;
        const height=15+r*47-5*sin(.013*x+j)-6*u*u+2*cos(.036*x+j*.19)+3.2*(hash(18*x+y)-.5);
        const dy=(y-height)/(1.8+s*4.7);
        const length=ease((1-abs(u))/.79)*(.24+hash(x+91*y)*.83);
        shadow+=length*exp(-.39*(dy-1.5)**2)*.57;
        bright+=length*exp(-.51*dy*dy);
      }
      const i=4*(y*304+x),v=clip(.5+.82*(bright-1.18*shadow));
      a[i]=53+197*v;a[i+1]=94+157*v;a[i+2]=157+98*v;
      a[i+3]=clip(max(bright,shadow)*1.14)*253*ease(min(x,303-x)/49)*ease(min(y,78-y)/16);
    }
    drift.putImageData(grains,0,0);
  }
  const meadow=new Path2D();
  for(const [x,y] of c.field)meadow.lineTo(x,y+2);
  for(const [x,y] of [...c.rail].reverse())meadow.lineTo(x,y);
  meadow.closePath();
  function spindrift(f){
    if(!f.traces.length)return;
    g.save();g.clip(meadow);
    for(const e of f.traces){
      const t=e.age/(m?1.14:1),dir=e.x>(m?373:1000)?-1:1;
      const start=clip(e.x,67,m?bx-93:bx-50);
      const y=clip(e.y,heightAt(c.field,start)+32,heightAt(c.rail,start)-25);
      const p=ease(t/.187)*(1-ease((t-.39)/1.31));
      for(let j=0;j<3;j++){
        const age=t-.174*j;
        if(age<0)break;
        const distance=(m?297:422)*age/(1+.67*age);
        const dx=dir*(distance-(m?55:66)-j*30);
        const x=start+dx,mid=y-(m?.01:.074)*dx+11*j-7-9*sin(age*4.75+j);
        const scale=(m?1.19:1)*(.72+.32*j+.37*age);
        g.save();g.translate(x,mid);g.transform(dir,m?-.018:-.093*dir,0,1,0,0);
        g.globalAlpha=p*ease(age/.142)*(m?.68:.52)*(1-.18*j);
        g.drawImage(drift.canvas,-152*scale,-36*scale,304*scale,79*scale);
        g.restore();
      }
    }
    g.restore();
  }
  const strokes=[...letters,line].map(([x,y,r,b],i)=>{
    const letter=surface(r-x,b-y);
    letter.drawImage(i<14?black:burnish,ix-x,iy-y);
    return {x,y,tile:letter.canvas};
  });
  function typography(f){
    for(const [i,v] of f.type){
      const {x,y,tile}=strokes[i];
      g.globalAlpha=v*(m?.99:.92);
      g.drawImage(tile,x,y);
    }
    g.globalAlpha=1;
  }
  function draw(t,q=1){
    if(!t&&!events.length){g.drawImage(photo,0,0);return;}
    const f=air(t);f.quality=q;
    background(g,f,exposures,0,0);
    lightFront(f);spindrift(f);ledge(f);glimmer(f);
    smoke(f);snowfall(f,q,false);boughs(f);shed(f,q);snowfall(f,q,true);
    typography(f);
    // Fade in the few individual needle edges mixed by lossy encoding.
    if(t<.52&&!events.length){g.globalAlpha=1-ease(t/.52);g.drawImage(photo,0,0);g.globalAlpha=1;}
  }
  return {draw,layers,w,h,tap,brush,clear};
}

  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="전나무 가지에 쌓인 눈 털기"></button>'+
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
    if(active(e)&&e.detail===0)art.tap(t,...((phone.matches?mobile:pc).pineKey));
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
