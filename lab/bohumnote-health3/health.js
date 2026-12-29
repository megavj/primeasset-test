/* 보험노트 | 건강 · 안개가 걷히는 아침 숲 */
(() => {
'use strict';
const section=document.querySelector('section.bfp-hero--image');
if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
const base=new URL('.',document.currentScript.src);
const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"sill":[459,0.0065],"outline":"M1621 596L1674 245Q1675 236 1686 235L1917 220Q1941 218 1938 245L1891 590Q1887 615 1868 613Z","book":"M1620 597L1673 245Q1675 235 1686 235L1886 222L1887 219H1903L1904 221L1918 220Q1930 220 1937 230L1949 243Q1956 247 1952 266L1909 611Q1905 634 1884 630L1640 613Q1625 608 1620 597Z","support":"M1917 512L1957 509L1958 607L1944 613L1908 611Z","roll":"M1083 352L1495 356C1555 357 1598 414 1596 482C1595 554 1553 611 1483 609L1441 607L1025 504C1002 499 985 474 986 439C987 392 1027 353 1083 352Z","flat":"M-5 640Q512 543 1026 501L1490 604L1054 725H-5Z","glass":"M1976 406C1976 393 2116 393 2116 406L2112 626C2113 651 1980 651 1980 626Z","liquid":[2046,482,64,111],"mat":"M1083 352L1495 356C1555 357 1598 414 1596 482C1595 554 1553 611 1483 609L1441 607L1025 504C1002 499 985 474 986 439C987 392 1027 353 1083 352Z M-5 640Q512 543 1026 501L1490 604L1054 725H-5Z","ink":[60,110,870,233],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,203,162,314],[164,202,262,314],[269,210,372,302],[400,202,497,312],[502,202,607,314],[606,202,712,314],[709,202,809,314],[816,207,919,302]],"parts":{},"line":[60,333,919,343],"lines":[[60,333,919,343]],"words":"보험노트는보험을기록합니다.올해도건강하세요","foil":[1671,316,878,0,188,91],"trees":[[0,0,2172,476],[0,458,1119,245],[0,711,1390,305],[0,1024,630,138]],"sprays":[[1427,-39,1668,-20,0,241,347,186],[1771,-39,1959,-19,355,241,427,209]],"water":[0,0,132,172]};
const mobile={"w":1122,"h":1192,"sill":[738,0.0132],"outline":"M596 935L642 573Q643 564 654 564L887 560Q912 560 908 585L881 925Q879 948 858 948Z","book":"M595 935L642 573Q643 564 654 563L857 561L858 559H871L872 561L887 560Q901 560 907 573L915 583Q919 590 917 607L893 943Q890 968 868 965L618 951Q600 950 595 935Z","support":"M898 829L935 825L937 932L926 940L889 938Z","roll":"M-5 623L457 650C529 653 575 723 574 810C572 903 513 977 422 970L-5 857Z","flat":"M-4 837L411 964L950 1194H-4Z","glass":"M951 725C951 709 1087 709 1087 725L1084 945C1083 973 957 974 956 945Z","liquid":[1019,797,61,122],"mat":"M-5 623L457 650C529 653 575 723 574 810C572 903 513 977 422 970L-5 857Z M-4 837L411 964L950 1194H-4Z","ink":[40,54,755,213],"letters":[[40,58,92,105],[95,54,143,111],[149,59,201,105],[204,59,256,105],[258,56,310,110],[327,58,379,105],[382,54,430,111],[436,55,488,111],[505,54,553,111],[559,56,611,112],[614,54,667,111],[672,54,717,111],[726,54,777,112],[780,96,790,106],[40,143,130,240],[132,142,218,241],[224,149,314,231],[338,142,423,239],[428,142,520,241],[521,142,614,241],[611,142,699,241],[705,146,795,229]],"parts":{},"line":[40,258,795,267],"lines":[[40,258,795,267]],"words":"보험노트는보험을기록합니다.올해도건강하세요","foil":[635,668,0,221,212,102],"trees":[[0,0,1122,756],[0,501,617,416],[0,925,813,548],[0,1481,325,219]],"sprays":[[834,256,1138,334,220,221,320,272],[999,462,1131,447,548,221,155,89]],"water":[0,0,130,183]};
// Coordinates and masks are expressed in the two original photo sizes.
// The still stays mounted under the moving layers.
function compose(c,photo,detail,sample=detail){
  const {w,h,ink,letters,parts,line,foil,liquid:[cx,cy,rx,depth],sill}=c;
  const m=h>w,[fx,fy,fs,ft,fw,fh]=foil,[ix,iy,iw,ih]=ink;
  const {sin,cos,hypot,abs,min,max,ceil,floor,exp,PI,sqrt}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)), ease=x=>(x=clip(x),x*x*(3-2*x));
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  function surface(width,height,read=false){
    const el=document.createElement('canvas');el.width=width;el.height=height;
    return el.getContext('2d',read?{willReadFrequently:true}:undefined);
  }
  const layers=[],g=surface(w,h);
  function mount(a,x=0,y=0,W=w,B=h){
    const el=a.canvas;
    el.style.left=x*100/w+'%';el.style.top=y*100/h+'%';
    el.style.width=W*100/w+'%';el.style.height=B*100/h+'%';
    layers.push(el);return a;
  }
  function stamp(s,t,W,B,color){
    const a=surface(W,B);a.drawImage(detail,s,t,W,B,0,0,W,B);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,B);}
    return a.canvas;
  }
  const black=stamp(0,0,iw,ih,'#000106'),burnish=stamp(0,0,iw,ih,'#421603');
  const metal=stamp(fs,ft,fw,fh),glint=surface(fw,fh);
  const cover=new Path2D(c.outline),book=new Path2D(c.book),mat=new Path2D(c.mat),glass=new Path2D(c.glass);
  const roll=new Path2D(c.roll),wood=new Path2D(c.support);
  const horizon=x=>sill[0]+sill[1]*x;
  const events=[],trail=[];
  const poster=mount(surface(w,h));
  poster.drawImage(photo,0,0,w,h);

  let prev=null;
  function clear(){events.length=trail.length=0;prev=null;lastSky=-1;}
  function hit(x,y){
    for(let i=letters.length-1;i>=0;--i)
      if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:letters.length};
    if(g.isPointInPath(glass,x,y))return {kind:'glass'};
    if(g.isPointInPath(book,x,y)||g.isPointInPath(wood,x,y))return {kind:'book'};
    if(g.isPointInPath(mat,x,y))return {kind:'mat'};
    return {kind:y<horizon(x)?'forest':'floor'};
  }
  function tap(t,x,y){
    const e={...hit(x,y),t,x,y};
    if(events.length>=30)events.shift();
    events.push(e);return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.42)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1.2)return;
    const mag=clip(l/max(.017,t-last.t)/1550,.04,1)*(touch?1.45:1);
    if(trail.length>=20)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
  }

  const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
  // An uneven series of gusts with a steep attack and a longer tail.
  // The integrated phase advances continuously instead of replaying a loop.
  const start=n=>6.72*n+.08+(n?(hash(n+31)-.5)*2.84:0);
  function wind(t){
    let k=floor(t/6.72);
    if(start(k)>t)k--;else if(start(k+1)<=t)k++;
    const a=t-start(k),duration=2.86+hash(k+3)*1.36;
    const p=(k?.65+.46*hash(k+42):1)*ease(a/.93)*(1-ease((a-.97)/(duration-.97)));
    return {p,k,phase:t+.54*(k+ease(a/duration))};
  }
  // The photograph opens just as mist drifts in. The first break is a
  // little later at the deck than high among the trees. Vary the spacing
  // and amplitude of subsequent rises, keeping the first derivative smooth.
  const day=i=>3.62+i*9.65+(i?(hash(i+46)-.5)*1.45:0);
  const crest=i=>1-.11*hash(i+12);
  function pulse(time){
    if(time<day(0))return -.69+(.69+crest(0))*ease((time-.46)/(day(0)-.46));
    let j=floor((time-day(0))/9.65);
    if(time<day(j))j--;else if(time>=day(j+1))j++;
    const phase=(time-day(j))/(day(j+1)-day(j));
    const low=.45+.08*hash(j+57),shade=1-.095*hash(j+88);
    return phase<low?crest(j)-(crest(j)+shade)*ease(phase/low):
      -shade+(crest(j+1)+shade)*ease((phase-low)/(1-low));
  }
  // All receivers query the same travelling front. Tabulate its smooth
  // time profile once instead of evaluating a pulse for every water row.
  const delays=new Float32Array(51);
  function illumination(d,table=delays){
    const s=d*24,i=s|0;
    return table[i]+(table[i+1]-table[i])*(s-i);
  }
  // A band-limited stochastic texture, addressed in the local coordinates
  // of the tree canopy and the layers of mist. No frame-to-frame randoms.
  const field=(()=>{
    const a=new Float32Array(65536),b=new Float32Array(a.length);
    let seed=61426;
    function rnd(){seed=Math.imul(1664525,seed)+1013904223|0;return seed/2147483648;}
    for(let i=0;i<a.length;i++)a[i]=rnd()+rnd()+rnd();
    for(let i=0;i<a.length;i++){
      const row=i&65280;
      b[i]=a[i]*6+4*(a[row|((i-1)&255)]+a[row|((i+1)&255)])+a[row|((i-2)&255)]+a[row|((i+2)&255)];
    }
    for(let i=0;i<a.length;i++)a[i]=(b[i]*6+4*(b[(i-256)&65535]+b[(i+256)&65535])+b[(i-512)&65535]+b[(i+512)&65535])/70;
    // Duplicate the first column and row so all four neighbours of a
    // bilinear sample are contiguous even where the field wraps.
    const tile=new Float32Array(257*257);
    for(let y=0;y<=256;y++){
      const row=(y&255)<<8;
      tile.set(a.subarray(row,row+256),y*257);
      tile[y*257+256]=a[row];
    }
    return tile;
  })();
  function noise(x,y){
    const u=floor(x),v=floor(y),p=x-u,q=y-v;
    const k=(v&255)*257+(u&255);
    return (1-q)*(field[k]*(1-p)+field[k+1]*p)+q*(field[k+257]*(1-p)+field[k+258]*p);
  }

  function air(t){
    const {p,phase}=wind(t);
    const f={t,p,phase,dx:0,dy:0,over:0,book:0,flash:0,wool:[],type:[],gusts:[],
      rise:ease(t/1.52),air:0,fx:w*.58,fy:h*.36,foot:0,x:0,y:0,tilt:0,swirl:0,pulse:0};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.48){trail.splice(n,1);continue;}
      const v=.44*ease(age/.13)*exp(-age*3.64);
      f.dx+=v*e.u;f.dy+=v*e.v;
      if(abs(e.x-cx)<rx*1.52&&abs(e.y-cy)<depth*1.4)f.over+=v*(e.u+.56*e.v);
    }
    for(const j of ['dx','dy','over'])f[j]=Math.tanh(f[j]);
    for(let n=events.length-1;n>=0;n--){
      const e=events[n],age=(t-e.t)/(m?1.14:1),{kind,i,x,y}=e;
      if(age<0)continue;
      if(age>4.3){events.splice(n,1);continue;}
      const held=ease(age/.17)*(1-ease((age-.34)/.82));
      if(kind==='letter'&&held)f.type.push([i,held]);

      if(kind==='book'&&age<1.28&&!f.book){
        f.book=ease(age/.16)*(1-ease((age-.75)/.53));f.flash=age;
      }
      if(kind==='mat'&&age<1.64&&f.wool.length<2&&!f.wool.some(a=>hypot(a.x-x,a.y-y)<108))
        f.wool.push({x,y,age,p:ease(age/.20)*(1-ease((age-.32)/1.26))});
      if(kind==='forest'&&age<3.97){
        const gust=ease(age/.235)*(1-ease((age-.83)/2.34));
        if(f.gusts.length<3)f.gusts.push({x,y,age,gust});
        if(gust>f.air){f.air=gust;f.fx=x;f.fy=y;f.age=age;}
        f.rise=max(f.rise,ease(age/.33));
      }
      const gust=ease(age/.235)*(1-ease((age-.57)/1.92));
      if(kind==='floor'&&gust>f.foot){f.foot=gust;f.x=x;f.y=y;}
      if(kind==='glass'){
        const time=t-e.t;
        const amp=ease(time/.125)*exp(-.88*age)*(1-ease((age-2.68)/1.42));
        const u=(x>cx+7?-1:1)*time;
        f.tilt+=amp*sin(u*5.58);
        f.swirl+=amp*cos(time*6.54-.48);
        f.pulse+=amp;
      }
    }
    f.tilt=Math.tanh(1.3*f.tilt);
    f.swirl=Math.tanh(1.36*f.swirl);
    f.pulse=Math.tanh(1.54*f.pulse);


    f.light=illumination;
    for(let i=0;i<delays.length;i++)delays[i]=pulse(t-i/24);
    f.flow=phase+.23*f.dx+.14*f.dy;
    f.sway=.67*sin(1.70*phase)+.29*sin(.83*t)+.22*sin(3.19*phase)
      +.52*p+.85*f.dx+.4*f.dy;
    f.wind=f.sway+(m?2.22:1.72)*f.air+.72*f.foot;
    return f;
  }

  // Two registered exposures and the light scattered in canopy openings.
  // The leaves nearest the lens are absent from both exposures.
  const [[sx,sy,sw,sh],shade,daylight,bloom]=c.trees;
  const tw=m?712:1194,th=Math.round(sh*tw/sw);
  const sky=mount(surface(tw,th),sx,sy,sw,sh),litSky=surface(tw,th);
  const lightRim=surface(bloom[2],bloom[3]);
  const leafX=m?755:1330,leafY=m?160:0;
  const leafW=ceil((sw-leafX)*tw/sw),leafH=ceil((m?415:214)*th/sh);
  const twigs=surface(leafW,leafH);
  const cachePlate=(slot,W,H)=>{
    const a=surface(W,H);
    a.drawImage(detail,...slot,0,0,W,H);
    return a.canvas;
  };
  const grey=cachePlate(shade,tw,th),clearDay=cachePlate(daylight,tw,th);
  const halo=stamp(...bloom);
  const fieldW=m?84:129,fieldH=m?72:46;
  const gapMap=surface(fieldW,fieldH),mask=gapMap.createImageData(fieldW,fieldH);
  const spotMap=surface(fieldW,fieldH),rays=spotMap.createImageData(fieldW,fieldH);
  const groveMask=surface(tw,th);
  groveMask.scale(tw/sw,th/sh);
  groveMask.beginPath();groveMask.moveTo(0,0);groveMask.lineTo(sw,0);
  groveMask.lineTo(sw,horizon(sw));groveMask.lineTo(0,horizon(0));groveMask.closePath();
  groveMask.fill();groveMask.resetTransform();
  {
    const front=surface(tw,th);
    front.scale(tw/sw,th/sh);
    for(const p of [book,roll,glass])front.fill(p);
    groveMask.globalCompositeOperation='destination-out';
    groveMask.drawImage(front.canvas,0,0);
  }
  // Vary the amount of morning moisture along the forest floor, at the
  // crown and in the open spaces in between. Phase always advances.
  const stratification=[];
  for(let j=0;j<fieldH;j++)for(let i=0;i<fieldW;i++){
    const x=(i+.5)*sw/fieldW,y=(j+.5)*sh/fieldH;
    const height=y/sh,plume=noise(.006*x,.014*y),edge=noise(.016*x,.023*y);
    const level=height-.055*plume+.035*sin(.007*x);
    const distant=ease((.56-level)/.36),near=ease((level-.45)/.42);
    const timing=.08+.38*height+.43*(1-x/w)+.055*plume;
    const open=m?ease((y-161)/183):ease((x-589)/503);
    stratification.push(x,y,distant,near,clip(timing,0,1.2),plume,edge,open);
  }
  const banks=new Float32Array(stratification);
  function skyLight(f){
    const t=f.flow,drift=f.dx*29,heave=f.dy*17;
    const md=mask.data,sd=rays.data;
    for(let n=0,k=3;n<banks.length;n+=8,k+=4){
      const x=banks[n],y=banks[n+1],far=banks[n+2],near=banks[n+3],delay=banks[n+4];
      const patch=banks[n+5],fine=banks[n+6],side=banks[n+7];
      const line=y+heave+.067*x+17*patch;
      const ridge=noise(.0044*(x-22*t-drift),.011*line+.13*t);
      const stream=noise(.0062*(x-47*t-1.3*drift),.024*line+.34*ridge+6);
      const wisp=noise(.009*(x-73*t-1.5*drift),.049*line+.76*stream+26);
      const humid=(.09+far*.32)*ridge+(.42-.26*far-.19*near)*stream+(.05+.22*near)*wisp;
      const day=f.light(delay);
      const clear=.49+.52*day+humid*.57+.035*fine;
      let fire=0;
      for(let i=0;i<f.gusts.length;i++){
        const a=f.gusts[i],u=x-a.x-67*a.age;
        const v=y-a.y+.217*u+26*patch+11*fine;
        // The gust splits around the foliage; edges arrive in separate
        // tufts. Broad sun reaches the far trees a little later.
        const lag=max(0,abs(u)-(m?117:97))*.00099+max(0,abs(v)-65)*.00129;
        const arrival=a.age-lag+.061*stream+.042*wisp;
        const wind=ease((arrival+.057)/.394)*(1-ease((arrival-1.05)/1.93));
        fire=max(fire,wind*(1-.68*ease((lag-.18)/1.55)));
      }
      const shallows=(1-side)*fire;
      md[k]=255*clip(clear+fire*(1.13-clear)-.24*shallows*(1+stream));
      const light=clip(.14+.25*day+.135*ridge+.114*stream+.082*fine);
      sd[k]=255*clip((light+fire*(m?.87:.76))*(.4+.6*side));
    }
    gapMap.putImageData(mask,0,0);spotMap.putImageData(rays,0,0);
  }
  function combine(layer,srcMap,alpha,W,H){
    layer.globalCompositeOperation='copy';
    layer.drawImage(srcMap,0,0);
    layer.globalCompositeOperation='destination-in';
    layer.drawImage(alpha.canvas,0,0,W,H);
  }
  // A branch pivots at its stem. More flexible tips respond first. The
  // two lateral limbs take the same wind at slightly different times.
  const sprays=c.sprays.map(([x,y,ax,ay,u,v,W,H])=>({x,y,ax,ay,img:stamp(u,v,W,H)}));
  const leafy=twigs;
  function leaves(f){
    leafy.clearRect(0,0,leafW,leafH);
    leafy.save();leafy.scale(tw/sw,th/sh);leafy.translate(-leafX,-leafY);
    for(let i=0;i<sprays.length;i++){
      const {x,y,ax,ay,img}=sprays[i],t=f.phase-.225*i;
      const sway=.57*f.sway+.45*sin(1.62*t-.48*i)+.25*sin(2.75*t+.97*i);
      const flex=(.89+.26*f.p)*sway+.13*sin(4.7*t+i)+f.dx*.67+.76*f.foot;
      let tug=0;
      for(const a of f.gusts){
        const d=abs(a.x-(x+img.width*.42)),age=a.age-.00026*d;
        const weight=.42+.58*(1-ease(d/(m?570:760)));
        const push=ease((age+.035)/.275)*(1-ease((age-.3)/2.44));
        tug+=weight*push*(1.14+.65*sin(4.61*age-.63*i)+.24*sin(8*age));
      }
      tug=Math.tanh(tug);
      const bend=(m?.051:.033)*flex+(m?.133:.108)*tug;
      leafy.save();leafy.translate(ax,ay);leafy.rotate(bend);
      leafy.transform(1+.012*flex,.006*sin(2*t),.024*flex,1+.03*sin(t*1.74+i)+.048*tug,0,0);
      leafy.drawImage(img,x-ax,y-ay);leafy.restore();
    }
    leafy.globalCompositeOperation='source-atop';
    const day=f.light(.26),bright=max(day,f.air);
    leafy.globalAlpha=clip(.22-.22*bright);leafy.fillStyle='#092e2b';leafy.fillRect(0,0,w,sh);
    leafy.globalAlpha=clip(bright*.085+.075*f.air);leafy.fillStyle='#ffda60';leafy.fillRect(0,0,w,sh);
    leafy.restore();
  }
  let lastSky=-1;
  function grove(f,q){
    const t=f.t,dt=t-lastSky;
    if(dt>=0&&dt<1/(q<.62?18:q<.88?24:32)-.002&&lastSky>=0)return;
    lastSky=t;
    sky.canvas.style.opacity=String(f.rise);
    if(!f.rise)return;
    skyLight(f);
    combine(litSky,clearDay,gapMap,tw,th);
    combine(lightRim,halo,spotMap,bloom[2],bloom[3]);
    sky.globalCompositeOperation='copy';
    sky.drawImage(grey,0,0);
    sky.globalCompositeOperation='source-over';
    sky.drawImage(litSky.canvas,0,0);
    sky.globalCompositeOperation='screen';
    sky.drawImage(lightRim.canvas,0,0,tw,th);
    leaves(f);
    sky.globalCompositeOperation='source-over';
    sky.drawImage(twigs.canvas,leafX*tw/sw,leafY*th/sh);
    sky.globalCompositeOperation='destination-in';sky.drawImage(groveMask.canvas,0,0);
    sky.globalCompositeOperation='source-over';
  }
  // Only a strip of canopy just above the roll is revealed on a press.
  // Restore it locally from the registered exposures, without requesting
  // a snapshot of the live sky. The roll itself comes from the poster.
  function drawTrees(ctx,l,t,W,f){
    const b=Math.ceil(horizon(l+W)),height=b-t;
    ctx.save();
    ctx.clip(new Path2D('M0 0H'+w+'V'+h+'H0Z '+c.roll),'evenodd');
    ctx.clip(new Path2D('M0 0H'+w+'V'+horizon(w)+'L0 '+horizon(0)+'Z'));
    const slot=[l*tw/sw,t*th/sh,W*tw/sw,height*th/sh,l,t,W,height];
    const day=f.light(.65);
    ctx.drawImage(grey,...slot);
    ctx.globalAlpha=f.rise*clip(.49+.52*day+.62*f.air);ctx.drawImage(clearDay,...slot);
    ctx.restore();
  }

  // Compress the photographed layers of foam. The bottom edge is the pivot
  // of each cross-section. Keep a little of the live forest above the rim
  // so that the original silhouette never shows through the indentation.
  // Called by the ground pass after pressMat. Fill in native coordinates
  // so the cast light moves with the rim instead of outlining its old pose.
  let matRim=roll;
  function paintRoll(ctx){ctx.fill(matRim);}
  const pressMat=(()=>{
    const [l,t,W,H,top,span]=m?[0,493,594,508,560,960]:[962,255,650,380,305,1612];
    const dest=mount(surface(span,h-top),0,top,span,h-top);
    const src=surface(W,H),rim=surface(W,H);
    src.translate(-l,-t);
    // Sample the registered line, quadratic and cubic segments only once.
    const contour=[];
    for(const s of c.roll.match(/[MLQC][^MLQCZ]+/g)){
      const p=s.slice(1).trim().split(/\s+/).map(Number);
      if(s[0]==='M'){contour.push(...p);continue;}
      const x=contour[contour.length-2],y=contour[contour.length-1];
      const n=ceil(hypot(p[p.length-2]-x,p[p.length-1]-y)/5);
      for(let i=1;i<=n;i++){
        const b=i/n,a=1-b;
        for(let j=0;j<2;j++){
          const u=j?y:x;
          contour.push(s[0]==='L'?a*u+b*p[j]:s[0]==='Q'?
            a*a*u+2*a*b*p[j]+b*b*p[j+2]:
            a*a*a*u+3*a*a*b*p[j]+3*a*b*b*p[j+2]+b*b*b*p[j+4]);
        }
      }
    }
    // The mask covers the rebound as well as the original sunlit edge.
    // A narrow feather on the sides keeps the distant floor line fixed.
    for(let i=8;i>=0;i--){
      rim.setTransform(1,0,0,1,-l,-t-i*(m?5.5:3.6));
      rim.globalAlpha=i<5?1:1/(i-3);rim.lineWidth=10;
      rim.fill(roll);rim.stroke(roll);
    }
    rim.setTransform(1,0,0,1,-l,-t);
    for(let i=1;i<=3;i++){
      rim.globalAlpha=.33/i;rim.lineWidth=10+4*i;rim.stroke(roll);
    }
    const flat=new Path2D(c.flat);
    const free=new Path2D('M0 0H'+w+'V'+h+'H0Z '+c.roll);
    const R=m?185:145,B=m?94:63,A=2*R,D=2*B;
    const shade=surface(A,D);
    // Normal of a shallow, asymmetric fold across the weave. Opposite
    // faces catch and lose light as the fibres stretch under the finger.
    const bend=x=>(m?.19:-.16)*x+9*sin(x/53);
    for(let i=0;i<A;i++){
      const u=(i-R)/R,fall=ease(1-abs(u)),y=B+bend(i-R);
      const light=shade.createLinearGradient(0,y-B*.84,0,y+B*.78);
      for(const [v,tone] of [[0,'#ffefce00'],[.22,'#fff1c36c'],[.41,'#ffefce00'],
        [.56,'#1420108a'],[.73,'#15291650'],[1,'#14241000']])light.addColorStop(v,tone);
      shade.globalAlpha=fall;shade.fillStyle=light;shade.fillRect(i,0,1,D);
    }
    function indent(e,q){
      const x=Math.round(e.x)-R,y=Math.round(e.y)-B;
      const p=e.p*(1-ease((e.age-.4)/.67)*.88);
      if(p<.003)return;
      const step=q<.7?6:3;
      dest.save();dest.translate(0,-top);dest.clip(flat);dest.clip(free,'evenodd');
      for(let i=0;i<A;i+=step){
        const u=(i-R+.5*step)/R;
        const v=(m?24:15)*p*ease(1-abs(u));
        const a=~~(B+bend(i-R)),b=a+v,n=min(A-i,step);
        dest.drawImage(photo,x+i,y,n,a,x+i,y,n,b+.6);
        dest.drawImage(photo,x+i,y+a,n,D-a,x+i,y+b,n,D-b);
      }
      dest.globalAlpha=p*(m?.79:.63);dest.drawImage(shade.canvas,x,y);
      dest.restore();
    }
    let active=false,last=-2;
    return function pressMat(f,q){
      matRim=roll;
      if(active)dest.clearRect(0,0,span,h-top);
      active=!!f.wool.length;
      if(!active){last=-2;return;}
      const force=[],presses=[];
      for(const e of f.wool){
        if(e.p<.001)continue;
        const curled=g.isPointInPath(roll,e.x,e.y);
        if(!curled)presses.push(e);
        // Damp the spring after release. Pressing the unrolled sheet
        // transfers only the small rocking motion to its free end.
        const a=e.age,release=ease((a-.33)/.43);
        const recoil=cos((a-.76)*10.7)*exp(-max(0,a-.76)*1.38);
        const v=clip((e.y-(m?638:353))/(m?317:239));
        const pressure=curled?e.p*((1-release)-.54*release*recoil)*(.89+.22*v):0;
        const rock=e.p*(curled?.17:.37)*sin(9*(a-.05));
        const center=m?442:1486;
        const x=e.x+.35*(center-e.x)*ease((e.x-center+145)/118);
        force.push({x,pressure,rock});
      }
      if(!force.length)return;
      if(last!==lastSky){
        src.drawImage(photo,l,t,W,H,l,t,W,H);
        src.globalAlpha=f.rise;drawTrees(src,l,t,W,f);src.globalAlpha=1;
        last=lastSky;
      }
      const step=q<.7?10:6,r=m?233:181;
      function displacement(x){
        const end=ease((x-(m?0:1000))/(m?442:476));
        let load=0;
        for(const e of force){
          const u=abs(x-e.x)/r;
          load+=e.pressure*(.14+.86*ease(1-u)) + e.rock*(.29+.71*end);
        }
        return clip(load,-.43,1.26)*(m?52:34);
      }
      const footAt=x=>m?min(969,855+.266*x):min(607,501+.219*(x-1019));
      const crownAt=x=>m?624+.056*x:353;
      matRim=new Path2D();
      for(let i=0;i<contour.length;i+=2){
        const x=contour[i],y=contour[i+1],foot=footAt(x);
        const Y=y+displacement(x)*(foot-y)/(foot-crownAt(x));
        if(i)matRim.lineTo(x,Y);else matRim.moveTo(x,Y);
      }
      matRim.closePath();
      let left=displacement(l);
      for(let i=0;i<W;i+=step){
        const n=min(W-i,step),x=l+i+n*.5,right=displacement(l+i+n);
        const foot=footAt(x),crown=crownAt(x);
        const scale=(right+left)*.5/(foot-crown);
        const shear=.62*(right-left)/n;
        dest.setTransform(1,shear,0,1-scale,l,t-top+scale*(foot-t)-shear*(i+n*.5));
        dest.drawImage(src.canvas,i,0,n,H,i,0,n,H);
        left=right;
      }
      dest.resetTransform();
      dest.globalCompositeOperation='destination-in';dest.drawImage(rim.canvas,l,t-top);
      dest.globalCompositeOperation='source-over';
      // Keep the far edge of the deck horizontal on both sides of the
      // bending cylinder, extending the nearest sliver of unobstructed floor.
      const clear=new Path2D(matRim);clear.rect(0,0,w,h);
      dest.save();dest.translate(0,-top);dest.clip(clear,'evenodd');
      dest.globalCompositeOperation='source-atop';
      function extend(x,sx,X,width){
        const dy=displacement(x)*(footAt(x)-horizon(x))/(footAt(x)-crownAt(x));
        const y=floor(horizon(x)+min(dy,0))-4,H=ceil(abs(dy))+10;
        dest.globalAlpha=ease(abs(dy)/6);
        dest.drawImage(src.canvas,sx-l,y-t,12,H,X,y,width,H);
      }
      if(m)extend(559,579,531,61);
      else{extend(990,968,965,47);extend(1595,1599,1575,37);}
      dest.restore();
      for(const e of presses)indent(e,q);
    };
  })();

  // Remap only the water seen through the straight sides of the tumbler.
  // The rim, glass wall and heavy base keep their exact photographed positions.
  function state(f){
    const t=f.phase;
    f.roll=(.71*sin(t*2.37)+.46*sin(3.61*t+.6))*(.81+.52*f.p)+f.over*3.67;
    f.chop=.6*cos(2.26*t+.7)+.4*sin(3.75*t+.9);
    f.angle=f.roll*(m?1.32:1.07)+f.tilt*(m?39:29);
    f.bow=f.chop*.63+(m?10:8)*f.swirl;
  }
  const water=(()=>{
    const r0=rx+(m?4:2),W=2*r0,B=depth+61,x0=cx-r0,y0=cy-50;
    const pane=mount(surface(W,B,true),x0,y0,W,B);
    const frame=pane.createImageData(W,B),d=frame.data;
    if(sample===detail)pane.drawImage(photo,x0,y0,W,B,0,0,W,B);
    else pane.drawImage(sample,...c.water,0,0,W,B);
    const src=pane.getImageData(0,0,W,B).data;
    const columns=new Float32Array(8*W),rows=[];
    for(let j=0;j<B;j++){
      const y=j-50;
      rows.push([y,ease(j/16)*ease((B-j-1)/24)]);
    }
    return (f,q)=>{
      state(f);
      pane.canvas.style.opacity=String(max(f.rise,ease(f.pulse/.59)));
      const {angle,bow,phase:t,pulse,tilt,swirl}=f;
      const slosh=.67+.53*f.p+pulse*(m?6.9:5.4);
      for(let x=0;x<W;x++){
        const u=(x+.5)/r0-1,z=x*8;
        const wall=ease((1-abs(u))/.048),bend=ease((1-abs(u))/.37);
        const a=sin(u*4.71+2.76*t+swirl*1.9),b=cos(u*6.57-3.59*t+tilt*2.3);
        const lobes=1-u*u;
        const wave=.88*a+.45*b;
        const dy=angle*u*(1-.24*u*u)+bow*(lobes-.58)+wave*slosh*.69;
        columns[z]=dy;
        columns[z+1]=bend*((tilt*5+swirl*9)+(wave+f.roll)*.86+slosh*b*.74);
        columns[z+2]=bend*(.56*a-.42*b+u*.4)*slosh*2.39;
        columns[z+3]=wall;
        columns[z+4]=(a*.65+b*.35)*slosh;
        // Stretch the contents between the moving waterline and the fixed
        // floor of the glass. Anchor the upper image to the dry inner wall.
        columns[z+5]=50/(50+dy);
        columns[z+6]=depth/(depth-dy);
        columns[z+7]=1/(depth-dy);
      }
      const stride=W*4;
      for(let j=0,k=0;j<B;j++){
        const [y,active]=rows[j];
        const glimmer=sin(y*.081-2.1*t)*.47;
        for(let x=0,z=0;x<W;x++,k+=4,z+=8){
          const v=y-columns[z],a=clip((v-6)*columns[z+7]),mid=4*a*(1-a);
          const V=clip(50+v*(v<0?columns[z+5]:columns[z+6])-mid*columns[z+1],0,B-1.001);
          const U=clip(x-mid*columns[z+2],0,W-1.001);
          const i=U|0,b=V|0,u=U-i,l=V-b,o=b*stride+i*4,r=o+stride;
          const a0=(1-u)*(1-l),a1=u*(1-l),b0=(1-u)*l,b1=u*l;
          const light=columns[z+4],crest=1/(1+v*v*.004);
          const flux=active*(light*(mid*5.1+crest*11.3)+mid*glimmer*slosh*3.1+tilt*v*.097);
          // Leave visible structure in the brightest refracted reflections.
          const R=src[o]*a0+src[o+4]*a1+src[r]*b0+src[r+4]*b1;
          const G=src[o+1]*a0+src[o+5]*a1+src[r+1]*b0+src[r+5]*b1;
          const A=src[o+2]*a0+src[o+6]*a1+src[r+2]*b0+src[r+6]*b1;
          const plus=flux>0,inc=flux/(1+abs(flux)/99);
          d[k]=R+inc*(plus?min(1,(255-R)*.013):1);
          d[k+1]=G+inc*(plus?min(.95,(255-G)*.012):.95);
          d[k+2]=A+inc*(plus?min(.84,(255-A)*.010):.84);
          d[k+3]=255*columns[z+3]*active;
        }
      }
      pane.putImageData(frame,0,0);
    };
  })();

  // Forward projection through the water. Accumulate refracted rays, so
  // that a cusp can sharpen, part or vanish without animating a drawn line.
  const caustics=(()=>{
    const [L,T,W,B,foot]=m?[698,940,192,105,966]:[1744,620,180,54,643];
    const a=mount(surface(W,B),L,T,W*2,B*2);
    const frame=a.createImageData(W,B),d=frame.data;
    const energy=new Float32Array(W*B),tmp=new Float32Array(W*B);
    // Extract bright highlights inside the taper of the actual cast shadow.
    // Keep the wooden stand, shadow edges and base of the tumbler fixed.
    const highlights=new Float32Array(W*B),mask=[],bound=m?307:291;
    const plate=surface(W,B,true);
    plate.drawImage(photo,L,T,2*W,2*B,0,0,W,B);
    let captured;
    if(sample===detail)captured=plate.getImageData(0,0,W,B).data;
    for(let j=2;j<B-2;j++)for(let i=2;i<W-2;i++){
      const x=L+i*2,y=T+j*2,dist=cx-x,z=dist/bound;
      const b=y-foot,base=foot-10*min(1,(dist/rx)**2);
      const v=b-(m?.315:.289)*dist+7;
      const upper=m?b+20-.397*(dist-64):b+15-.325*(dist-64);
      const lower=(m?.497:.412)*(dist+59)-7-b;
      const g=ease((y-base-1)/9)*ease((dist+38)/58)*ease((1.05-z)/.38);
      const span=(m?23:18)+.098*dist;
      const width=ease(1.57-abs(v)/max(12,span));
      const e=g*width*ease(j/9)*ease(upper/15)*ease(lower/20);
      if(e<.001)continue;
      const pos=j*W+i,k=pos*4;
      if(captured){
        const light=.32*captured[k]+.55*captured[k+1]+.13*captured[k+2];
        highlights[pos]=clip((light-(m?185:177)+.03*(147-dist))/57)*e;
      }
      mask.push(pos,e,ease(z*1.16),i,j);
    }
    const lut=new Float32Array(mask);
    // Orthogonal and oblique modes of the surface. The water is shallow
    // at the sides of the real glass; the beam opens towards the camera.
    const waves=[
      [.036,.263, .91,1.42,1.52,2.57],
      [-.117,.098,-1.27,2.86,-4.81,1.22],
      [.139,.172,-.81,.13,2.89,1.24],
      [.026,.469,1.67,4.81,.44,1.04],
      [-.199,.236,1.23,1.95,-1.92,.73],
      [.21,.37,-1.37,3.26,1.79,.79],
      [-.081,.421,-1.63,1.19,-.64,.87],
      [.249,-.036,1.53,3.0,1.62,-.1],
      [.32,.256,1.92,2.26,1.29,.32],
      [.032,-.616,1.7,.52,.12,-.62],
      [-.241,.54,2.24,5.1,-.53,.32],
      [.464,.144,2.42,5.7,.49,.08]
    ];
    const pitch=3,cols=ceil((W+44)/pitch)+2,rows=ceil((B+28)/pitch)+2;
    const count=waves.length*2,cs=new Float32Array(count),sn=new Float32Array(count);
    const nodes=new Float32Array(cols*rows*count);
    const ux=new Float32Array(rows*cols),uy=new Float32Array(rows*cols);
    for(let j=0,k=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=i*pitch-22,y=j*pitch-14;
      const u=(x-W*.75),z=.92+.44*clip(1-x/W);
      for(const [dx,dy,,p] of waves){
        const phase=dx*(u+.001*u*u)+dy*((y-18+.176*u)/z+u*.023)+p;
        nodes[k++]=sin(phase);nodes[k++]=cos(phase);
      }
    }
    return (f,q)=>{
      const t=f.phase,p=f.pulse,s=f.swirl,r=f.tilt;
      const kick=p*(m?1.52:1.09),day=clip(f.light(.7),-1,1);
      const bend=1+.071*f.p+.23*kick;
      const offsetX=2.6*f.roll+(m?24:18)*r+5*s;
      const offsetY=1.5*f.chop+(m?9:7)*s-4*r;
      let n=0;
      for(const [kx,ky,rate,,ax,ay] of waves){
        const soft=1/(1+(hypot(kx,ky)/.3)**4),dx=ax*soft,dy=ay*soft;
        const tick=t*rate+(.69*s+.58*r)*rate;
        const c=cos(tick),v=sin(tick);
        cs[n]=c*dx;sn[n++]=c*dy;
        cs[n]=v*dx;sn[n++]=v*dy;
      }
      // Interpolate slopes rather than averaging the final highlights.
      for(let i=0,l=0;i<ux.length;i++){
        let u=0,v=0;
        for(let k=0;k<count;k++){const z=nodes[l++];u+=z*cs[k];v+=z*sn[k];}
        ux[i]=u*bend;uy[i]=(v-u*.17)*bend;
      }
      energy.fill(0);
      const div=q<.7?2:3,inc=pitch/div;
      for(let j=0;j<rows-1;j++)for(let b=0;b<div;b++){
        const l=b/div,y=j*pitch-14+b*inc+offsetY;
        let id=j*cols;
        let x0=ux[id]+l*(ux[id+cols]-ux[id]),y0=uy[id]+l*(uy[id+cols]-uy[id]);
        for(let i=0;i<cols-1;i++){
          id++;
          const x1=ux[id]+l*(ux[id+cols]-ux[id]),y1=uy[id]+l*(uy[id+cols]-uy[id]);
          const dx=inc+(x1-x0)/div,dy=(y1-y0)/div;
          let X=i*pitch-22+x0+offsetX,Y=y+y0;
          for(let k=0;k<div;k++,X+=dx,Y+=dy){
            if(X<0||X>=W-1||Y<0||Y>=B-1)continue;
            const u=X|0,v=Y|0,h=X-u,l=Y-v,z=v*W+u;
            energy[z]+=(1-h)*(1-l);energy[z+1]+=h*(1-l);
            energy[z+W]+=(1-h)*l;energy[z+W+1]+=h*l;
          }
          x0=x1;y0=y1;
        }
      }
      for(let i=2;i<energy.length-2;i++)tmp[i]=.0625*(energy[i-2]+energy[i+2]+4*(energy[i-1]+energy[i+1])+6*energy[i]);
      for(let k=0;k<lut.length;k+=5){
        const i=lut[k],fade=lut[k+1],far=lut[k+2],z=i*4;
        const blur=(tmp[i-2*W]+tmp[i+2*W]+4*(tmp[i-W]+tmp[i+W])+6*tmp[i])*.0625;
        const fine=energy[i]*.06+tmp[i]*.24+blur*.70;
        const density=(fine+(blur-fine)*far)*inc*inc;
        const X=lut[k+3],Y=lut[k+4],a0=(X+22)/pitch,b0=(Y+14)/pitch;
        const j=(b0|0)*cols+(a0|0),n=j+cols,wx=a0-(a0|0),wy=b0-(b0|0);
        const tl=(1-wx)*(1-wy),tr=wx*(1-wy),bl=(1-wx)*wy,br=wx*wy;
        const u=clip(X-offsetX*.74-(ux[j]*tl+ux[j+1]*tr+ux[n]*bl+ux[n+1]*br)*.72,0,W-1.001);
        const v=clip(Y-offsetY*.8-(uy[j]*tl+uy[j+1]*tr+uy[n]*bl+uy[n+1]*br)*.97,0,B-1.001);
        const x0=u|0,y0=v|0,h=u-x0,b=v-y0,o=y0*W+x0;
        const l=(1-b)*((1-h)*highlights[o]+h*highlights[o+1])+b*((1-h)*highlights[o+W]+h*highlights[o+W+1]);
        const radiance=(density-1.04)*(.95+f.p*.17+kick*.94)+1.37*l-1.36*highlights[i];
        const up=radiance>0,heat=clip((radiance-.4)*.54);
        d[z]=up?255:109;d[z+1]=up?227+24*heat:75;d[z+2]=up?179+53*heat:42;
        d[z+3]=min(1,fade*(1+.32*kick))*max(f.rise,ease(p/.56))*(1-.32*far)*(.92+.25*day)*(up?168*radiance/(.77+radiance):min(118,-radiance*103));
      }
      a.putImageData(frame,0,0);
    };
  })();

  // Project the moving gaps in the leaves onto the deck, the flat sheet
  // of foam and the rolled cylinder. The foreground stays at photo resolution.
  const ground=(()=>{
    const y0=m?550:216,H=h-y0,W=m?161:278,B=m?104:84;
    const a=surface(W,B);
    const gw=m?684:1086,gh=Math.round(H*gw/w);
    const display=mount(surface(gw,gh),0,y0,w,H);
    // Anchor the contact edge in the high-resolution photograph; the
    // small lighting grid must not darken pixels in the distant trees.
    const stencil=surface(gw,gh);
    stencil.scale(gw/w,gh/H);stencil.translate(0,-y0);
    let lastRim;
    function silhouette(){
      if(lastRim===matRim)return;
      lastRim=matRim;
      stencil.clearRect(0,y0,w,H);
      stencil.beginPath();stencil.moveTo(0,h);stencil.lineTo(w,h);
      stencil.lineTo(w,horizon(w));stencil.lineTo(0,horizon(0));stencil.fill();
      stencil.fill(book);stencil.fill(glass);paintRoll(stencil);
    }
    
    const geo=surface(W,B,true);
    geo.save();geo.scale(W/w,B/H);geo.translate(0,-y0);
    for(const [path,color] of [[mat,'#440000'],[roll,'#880000'],[book,'#cc0000'],[glass,'#ff0000']]){
      geo.fillStyle=color;geo.fill(path);
    }
    geo.restore();
    const ids=geo.getImageData(0,0,W,B).data;
    let response;
    if(sample===detail){
      geo.drawImage(photo,0,y0,w,H,0,0,W,B);
      response=geo.getImageData(0,0,W,B).data;
    }
    const frame=a.createImageData(W,B),out=frame.data,points=[];
    for(let j=0;j<B;j++)for(let i=0;i<W;i++){
      const x=(i+.5)*w/W,y=y0+(j+.5)*H/B,offset=4*(j*W+i);
      const z=ids[offset],lay=y-horizon(x);
      const glassy=z>233,cloth=z>=175&&!glassy,rolled=z>104&&z<175,green=z>30&&z<175;
      if(z<30&&lay<-4)continue;
      const fall=ease((lay+5)/15);
      const depth=clip(lay/(m?463:265),-.38,1.05);
      const broad=1+.34*depth;
      const red=response?response[offset]:green?141:202;
      const l=response ? .28*red+.58*response[offset+1]+.14*response[offset+2]:green?150:193;
      const lit=ease((l-(green?115:149))/(green?102:96));
      // The same parallel bundle of incident light is sampled higher on
      // the round part. On its cut end, the projection steepens sharply.
      let height=green?5:0,face=1,gain=green?1:.94,wrap=0;
      if(rolled){
        const crown=m?624+.055*x:352+.006*(x-1064);
        const foot=m?min(969,855+.266*x):min(608,501+.222*(x-1019));
        const t=clip((y-crown)/(foot-crown));
        const end=ease((x-(m?314:1373))/(m?38:37));
        height=(foot-crown)*(1-t);
        wrap=sqrt(max(0,t*(1-t)))*(1-end)*(m?135:105);
        face=.18+.82*ease((.87-t)/.69);
        face*=1-.61*end;
        gain=.43+.57*face;
      }else if(glassy||cloth){
        const foot=glassy?(m?966:643):(m?952:612);
        height=foot-y;face=glassy?.22:.11;gain=glassy?.29:.22;
      }else if(!green){
        gain*=fall;face*=fall;
        if(m?y>938&&x<1015&&x>502:y>594&&x>1274)
          face*=.49+.51*lit;
      }
      // Narrow, ironed-out contact shadows never receive direct sunlight.
      face*=.27+.73*ease((l-46)/114);
      const u=(x+.84*height+.66*wrap)*.0173;
      const v=(lay/broad+(m?.239:.178)*x-.43*height+wrap)*.041;
      
      const bend=noise(u*.36+5.7,v*.43+2.8);
      const strength=.68+.32*ease((x+55)/(m?354:486));
      const delay=.54+.46*clip(depth)+.33*(1-x/w)+.075*bend;
      points.push(offset,x,y,u,v,bend,face*strength,gain*strength,lit,delay,green?1:0);
    }
    const grid=new Float32Array(points);
    function publish(){
      silhouette();
      display.globalCompositeOperation='copy';display.drawImage(a.canvas,0,0,gw,gh);
      display.globalCompositeOperation='destination-in';display.drawImage(stencil.canvas,0,0);
    }
    let last=-1;
    return (f,q,reset)=>{
      if(!reset&&f.t>=last&&f.t-last<.97/(q>.79?45:q>.57?28:20)){
        if(lastRim!==matRim)publish();
        return;
      }
      last=f.t;
      const t=f.flow,pressure=f.foot,wind=f.wind;
      const swing=(m?1.18:.95)*wind+.65*f.dx,shift=.31*f.dy;
      const atlas=f.gusts;
      for(let k=0;k<grid.length;k+=11){
        const n=grid[k],x=grid[k+1],y=grid[k+2],u=grid[k+3],v=grid[k+4];
        const patch=grid[k+5],face=grid[k+6],gain=grid[k+7],direct=grid[k+8],delay=grid[k+9];
        const grass=grid[k+10];
        let kick=0;
        if(pressure){
          const dx=x-f.x,dy=y-f.y+.19*dx+14*patch;
          kick=pressure*(1-ease(abs(dx)/(m?520:576)))*(1-ease(abs(dy)/(m?240:160)));
        }
        const seed=noise(.313*u-t*.35,.26*v+.35*t);
        const a=u-.77*swing-(m?1.68:1.49)*kick+.91*seed+.34*patch;
        const b=v+.34*swing+.72*patch+shift+.62*seed-.47*kick;
        const canopy=noise(a,b),tip=noise(2.15*a+.29*seed+.17*t,2.7*b+.68*seed);
        const opening=ease(.33+.89*canopy+.58*tip+.18*patch+.16*seed);
        const day=f.light(delay);
        let flush=0;
        for(let i=0;i<atlas.length;i++){
          const hit=atlas[i],dx=abs(x-hit.x+.53*(y-hit.y)+44*patch);
          const age=hit.age-.04-.00055*dx-.22*max(0,delay-.5)+.052*seed;
          const power=ease(age/.33)*(1-ease((age-.83)/2.52));
          flush=max(flush,power*(1-.54*ease(dx/(m?1070:1760))));
        }
        const sun=day+((m?1.84:1.63)-day)*flush;
        // Retain cast shadows in the grain. Shade chiefly takes the
        // direct light away from already lit patches of wood and foam.
        const skyTerm=sun<0?sun*gain*(.23+.22*direct):sun*face*(.09+.22*opening);
        const scatter=((.16+.05*f.p)*opening-.096*direct-.074+.064*seed)*gain;
        // Wind on the floor spreads along the light's azimuth. The light
        // and the shadow both displace, never a painted spot at the tap.
        const gust=kick*(m?1.13:.97)*(.08+.92*gain)*(.49*opening-.186-.046*canopy+.083*tip);
        const value=(skyTerm+scatter*(1+.38*sun)+gust)*max(f.rise,kick);
        const plus=value>0;
        out[n]=plus?255:grass?14:33;out[n+1]=plus?233:grass?34:40;
        out[n+2]=plus?162:grass?35:52;
        out[n+3]=plus?255*value/(1+.84*value):255*(-value)/(1-.37*value);
      }
      a.putImageData(frame,0,0);
      publish();
    };
  })();

  // The printed lettering is independent of the air behind it.
  const original=mount(surface(iw,ih),ix,iy,iw,ih);
  original.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  original.globalCompositeOperation='destination-in';original.drawImage(black,0,0);
  const dye=mount(surface(iw,ih),ix,iy,iw,ih);
  let printed=false;
  function typography(f){
    // Lock the ink before the first bank of mist obscures the background.
    original.canvas.style.opacity=String(clip(36*Number(sky.canvas.style.opacity)));
    if(printed)dye.clearRect(0,0,iw,ih);
    for(const [i,v] of f.type){
      const [l,t,r,b]=i===letters.length?line:letters[i];
      dye.globalAlpha=v*(m?1:.9);
      dye.drawImage(i<14?black:burnish,l-ix,t-iy,r-l,b-t,l-ix,t-iy,r-l,b-t);
    }
    printed=!!f.type.length;
  }
  // One travelling glint. Reflections on the facing and binding are
  // feathered separately from the narrow specular ridge on the foil.
  const [left,top,bw,bh]=m?[586,554,349,421]:[1610,210,348,429];
  const binding=mount(surface(bw,bh),left,top,bw,bh);
  binding.translate(-left,-top);
  let reflected=false;
  function polish(f){
    if(reflected)binding.clearRect(left,top,bw,bh);
    reflected=!!f.book;
    if(!reflected)return;
    const p=f.book*(m?1:.9),travel=clip((f.flash-.02)/.97);
    const x=fx+fw*(-.23+1.52*travel),Y=fy+.48*fh;
    const span=fw*(m?.273:.235);
    function gleam(ctx,dx,dy,rad,colors){
      const z=ctx.createLinearGradient(x-dx-rad,Y-dy-.14*rad,x-dx+rad,Y-dy+.14*rad);
      for(const [a,col] of colors)z.addColorStop(a,col);
      ctx.fillStyle=z;
    }
    binding.save();binding.globalAlpha=p*(m?.74:.60);
    binding.clip(cover);
    gleam(binding,0,0,span*1.46,[[0,'#af854800'],[.46,'#ffdb8f43'],[.64,'#ffe9b42e'],[1,'#a88c4000']]);
    binding.fillRect(x-span*2.8,top,span*5.6,bh);
    gleam(binding,0,0,span*1.59,[[0,'#ba965600'],[.48,'#ffe4b9be'],[1,'#e1ac5a00']]);
    binding.strokeStyle=binding.fillStyle;binding.lineWidth=m?8:6;binding.stroke(cover);binding.restore();
    // A shaded bevel leads the specular stripe. All other gold strokes
    // keep their original brightness and grain.
    glint.globalCompositeOperation='copy';glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';
    gleam(glint,fx,fy,span,[[0,'#83521800'],[.22,'#7b4106cb'],[.38,'#b97918ea'],
      [.49,'#fffbd4'],[.61,'#fffff4'],[.70,'#fff3a9ee'],[.87,'#d58923a1'],[1,'#a6651400']]);
    glint.fillRect(0,0,fw,fh);
    binding.globalAlpha=p*.92;binding.drawImage(glint.canvas,fx,fy);binding.globalAlpha=1;
  }
  let prevTime=-1,lastMat=-1;
  function draw(t,q=1){
    const f=air(t);
    if(f.gusts.length+f.wool.length+!!f.pulse+!!f.book>4)q=min(.69,q);
    const jump=lastSky<0||prevTime<0||t<prevTime||t-prevTime>.085;
    grove(f,q);
    if(jump||q>=.7||t-lastMat>=.030||!f.wool.length){
      pressMat(f,q);lastMat=t;
    }
    water(f,q);caustics(f,q);
    ground(f,q,jump);polish(f);typography(f);
    prevTime=t;
  }
  return {draw,layers,w,h,tap,brush,clear};
}

async function samplingImage(photo,small){
if(base.protocol!=='file:')return photo;
const probe=document.createElement('canvas').getContext('2d');
probe.drawImage(photo,0,0,1,1);
try{probe.getImageData(0,0,1,1);return photo;}
catch{
const preview=new Image();
preview.src='data:image/webp;base64,'+(small?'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':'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');
try{await preview.decode();return preview;}catch{return photo;}
}
}
const hero=document.createElement('div');
hero.id='bhnw';
hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
'<button type="button" class="bhnw-branch" aria-label="숲에 바람을 일으켜 햇살 들이기"></button>'+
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
const sample=await samplingImage(plates[1],small);
if(id!==ticket)return;
const next=compose(small?mobile:pc,...plates,sample);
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
if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[689,425]:[1290,187]));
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
