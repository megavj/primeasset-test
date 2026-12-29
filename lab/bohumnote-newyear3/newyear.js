/* 보험노트 | 새해 2판 · 첫 일출 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,110,1015,234],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,202,160,314],[166,202,264,314],[296,205,398,315],[428,202,529,314],[532,202,624,314],[661,202,762,313],[763,208,866,302],[865,202,965,314],[972,207,1075,302]],"parts":{},"line":[60,334,1075,344],"lines":[[60,334,1075,344]],"words":"보험노트는보험을기록합니다.새해복많이받으세요","foil":[1746,283,0,240,229,115],"sea":[0,383,1728,267,237,240,474,111],"clouds":[888,0,1102,352,200,0,361,886,253,0,620,886,253,0,879,371,137]};
const mobile={"w":1122,"h":1192,"ink":[40,54,892,213],"letters":[[40,58,92,105],[95,54,143,111],[149,59,201,105],[204,59,256,105],[258,56,310,110],[327,58,379,105],[382,54,430,111],[436,55,488,111],[505,54,553,111],[559,56,611,112],[614,54,667,111],[672,54,717,111],[726,54,777,112],[780,96,790,106],[40,142,128,241],[134,142,220,241],[248,144,338,240],[364,142,453,241],[456,142,536,241],[569,142,658,240],[659,147,749,229],[748,142,836,241],[842,146,932,229]],"parts":{},"line":[40,258,932,267],"lines":[[40,258,932,267]],"words":"보험노트는보험을기록합니다.새해복많이받으세요","foil":[674,620,0,219,280,140],"sea":[0,644,692,336,288,219,268,150],"clouds":[0,182,984,393,200,0,375,817,283,0,664,817,283,0,953,342,153]};
// All coordinates refer to the second-edition full-resolution still.
function compose(c,photo,detail,sample=detail) {
  const {w,h,ink,letters,parts,line,foil,sea}=c;
  const m=h>w,[fx,fy,fs,ft,fw,fh]=foil,[ix,iy,iw,ih]=ink;
  const {sin,cos,hypot,abs,min,max,ceil,floor,exp,PI,sqrt}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)), ease=x=>(x=clip(x),x*x*(3-2*x));
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  function surface(width,height,read=false){
    const el=document.createElement('canvas');el.width=width;el.height=height;
    return el.getContext('2d',read?{willReadFrequently:true}:undefined);
  }
  const g=surface(w,h),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  function stamp(sx,sy,W,H,color){
    const a=surface(W,H);a.drawImage(detail,sx,sy,W,H,0,0,W,H);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H);}
    return a.canvas;
  }
  const black=stamp(0,0,iw,ih,'#000105'),burnish=stamp(0,0,iw,ih,'#431803');
  const metal=stamp(fs,ft,fw,fh,'#ac742d');
  const print=surface(iw,ih);
  print.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  print.globalCompositeOperation='destination-in';print.drawImage(black,0,0);
  const [sunX,sunY,cx,cy,rim,depth]=m?[176,603,454,889,98,325]:[1391,341,1558,512,87,192];
  const [bx,by,br,bb]=m?[590,506,1046,1043]:[1660,183,2058,644];
  const boardWidth=m?330:283, slope=m?.246:.266;
  const spine=y=>(m?718:1775)-slope*(y-by);
  const foot=x=>m?990+.149*(x-594):605+.11*(x-1658);
  const sill=x=>m?977-.063*x:644-.049*x;
  const cover=new Path2D(m?
    'M593.5 989 L716.5 521 Q719 509 737 509 L991 515 L994 513 L1011 513 L1013 516 L1027 516 Q1046 516 1043.4 536 L952 1013 Q949 1037 929 1035.7 L911 1033 L908 1036 L891 1034 L889 1031 L602 993 Q595 992 593.5 989Z':
    'M1665 600.5 L1772 195 Q1775 186 1791 186 L2007 191.5 L2009 190 L2026 190 L2027 192 L2037 193 Q2056 193 2054 210 L1972 620 Q1967 640 1949 639 L1935 637 L1931 640 L1916 638 L1915 635 L1674 604 Q1666 603 1665 600.5Z');
  const waterline=new Path2D(m?
    'M0 644 H681 L605 936 L553 941 Q558 900 553 878 C549 852 365 853 357 878 Q352 918 360 952 L0 976 Z':
    'M0 383 H1720 L1671 561 L1643 563 Q1649 534 1645 505 C1641 488 1480 488 1472 505 Q1470 544 1478 571 L0 644 Z');
  function onBook(x,y){
    return y>=by-1&&y<=foot(x)+12&&x>=spine(y)-3&&x<=(m?1069-.18*(y-by):2078-.196*(y-by))&&y>=by+max(0,(x-br)*.81);
  }
  function onCup(x,y){
    const u=abs((x-cx)/rim),v=(y-cy)/rim;
    return v>=-.28+.17*u*u&&v<(m?1.52:1.42)&&u<1.05-.58*ease((v-.45)/1.05);
  }
  function hit(t,x,y){
    for(let i=letters.length-1;i>=0;--i)
      if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:letters.length};
    if(onBook(x,y))return {kind:'book'};
    if(onCup(x,y))return {kind:'cup'};
    if(hypot(x-sunX,y-sunY)<(m?63:66)&&y<sea[1]+4)return {kind:'sun'};
    if(y>=sea[1]&&y<=sill(x)&&x<spine(y))return {kind:'sea'};
    // Ignore the quiet sky above the title, the wood and the far ridge.
    const height=y+(m?.18*(x-340):.135*(x-1370));
    if(x<(m?982:1986)&&x>(m?-1:625)&&y<sea[1]-(m?95:38)
      &&height>(m?233:24)&&height<(m?576:360))return {kind:'cloud'};
    return {kind:'sky'};
  }
  const events=[],trail=[],gusts=[],advance=[0,0,0];
  let prev=null;
  function clear(){
    events.length=trail.length=gusts.length=0;
    advance.fill(0);prev=null;cloudTime=-1;
  }
  function tap(t,x,y){
    const e={...hit(t,x,y),t,x,y};
    if(e.kind==='cloud'){
      // Integrate the gust. The air comes to rest without pulling the
      // filaments backwards. Closely repeated taps share the same gust.
      const last=gusts[gusts.length-1];
      if(!last||t-last.t>.52){
        const level=y+(m?.174:.134)*(x-sunX);
        const shift=(m?[257,411,535]:[86,196,290]).map(z=>
          (m?94:76)*(.21+.79*(1-ease(abs(level-z)/(m?175:133)))));
        gusts.push({t,shift});
      }
    }
    if(events.length>=30)events.shift();
    events.push(e);
    return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.42)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1.2)return;
    const mag=clip(l/max(.017,t-last.t)/1600,.04,1)*(touch?1.45:1);
    if(trail.length>=24)trail.shift();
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
  // The photograph sits part-way up the rising slope. Zero means the
  // light in the still, not the deepest shade. Smooth joins at both ends.
  const day=i=>2.26+i*9.5+(i?(hash(i+46)-.5)*1.45:0);
  const crest=i=>1-.11*hash(i+12);
  function pulse(time){
    if(time<=0)return 0;
    if(time<day(0))return crest(0)*sin(PI*.5*time/day(0));
    let j=floor((time-day(0))/9.5);
    if(time<day(j))j--;else if(time>=day(j+1))j++;
    const phase=(time-day(j))/(day(j+1)-day(j));
    const low=.45+.08*hash(j+57),shade=1-.095*hash(j+88);
    return phase<low?crest(j)-(crest(j)+shade)*ease(phase/low):
      -shade+(crest(j+1)+shade)*ease((phase-low)/(1-low));
  }
  // All receivers query the same travelling front. Tabulate its smooth
  // time profile once instead of evaluating a pulse for every water row.
  const delays=new Float32Array(51),impulses=new Float32Array(51);
  function illumination(d,table=delays){
    const s=d*24,i=s|0;
    return table[i]+(table[i+1]-table[i])*(s-i);
  }
  const boost=d=>illumination(d,impulses);
  function air(t){
    const {k,p,phase}=wind(t);
    const f={t,p,k,phase,rise:ease(t/.65),dx:0,dy:0,gust:0,from:0,type:[],rings:[],book:0,flash:-1,sun:0,touches:[],cloud:0,cup:0,tea:0};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.4){trail.splice(n,1);continue;}
      const v=.45*ease(age/.13)*exp(-age*3.72);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    f.shift=advance.slice();
    for(let n=gusts.length-1;n>=0;n--){
      const {t:start,shift}=gusts[n],u=ease((t-start)/1.32);
      for(let i=0;i<3;i++){
        f.shift[i]+=u*shift[i];
        if(u===1)advance[i]+=shift[i];
      }
      if(u===1)gusts.splice(n,1);
    }
    f.banks=[];
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],{kind,i}=e,age=(t-e.t)/(m&&kind!=='sun'&&kind!=='cloud'?1.12:1);
      if(age<0)continue;
      if(age>5.6){events.splice(n,1);continue;}
      // A tap just after loading should respond as fully as one later on.
      if(t<.65)f.rise=max(f.rise,ease(age/.25));
      const held=ease(age/.15)*(1-ease((age-.32)/.74));
      if(kind==='letter'&&held)f.type.push([i,held]);
      if(kind==='book'&&held>f.book){f.book=held;f.flash=age;}
      const swell=ease(age/.225)*(1-ease((age-.37)/1.64));
      if(kind==='sun'&&age<5&&f.touches.length<5)f.touches.push(age);
      if(kind==='cloud'&&age<3.12&&f.banks.length<4){
        const gust=ease(age/.23)*(1-ease((age-1.33)/1.79));
        f.cloud=max(f.cloud,gust);
        f.banks.push({x:e.x+(m?92:71)*ease(age/1.32)+age*(m?24:20),y:e.y,age,gust});
      }
      if(kind==='cup'&&swell>f.cup){f.cup=swell;f.tea=age;}
      if(kind==='sky'&&swell>f.gust){f.gust=swell;f.from=e.x<sunX?1:-1;f.source=e.x;f.height=e.y;f.age=age;}
      if(kind==='sea'&&age<2.08&&f.rings.length<4){
        const z=clip((e.y-sea[1])/depth);
        f.rings.push({x:e.x,y:e.y,r:(m?462:354)*(.62+.53*z)*age/(1+.47*age),
          k:1/((m?.185:.155)+.19*z),amp:ease(age/.16)*(1-ease((age-.54)/1.54)),z});
      }
    }
    f.light=illumination;
    for(let u=0;u<delays.length;u++){
      const delay=u/24;
      let pressed=0;
      for(const age of f.touches){
        const a=age-delay;
        pressed=max(pressed,ease(a/.31)*(1-ease((a-.57)/(m?2.34:2.15))));
      }
      impulses[u]=pressed;
      const idle=pulse(t-delay*1.42);
      delays[u]=idle+((m?2.30:1.94)-idle)*pressed;
    }
    // Lower sampling density on overlapping multi-touch effects. The
    // fitted wave function, time and amplitude remain identical.
    f.busy=f.rings.length+!!f.cup+!!f.book+!!f.gust+!!f.cloud+!!f.touches.length>=5;
    f.sun=impulses[0];
    f.breeze=p+.37*hypot(f.dx,f.dy)+(m?1.85:1.38)*f.gust;
    f.push=.63*f.dx+(m?1.55:1.16)*f.gust*f.from;
    f.flow=phase+.065*f.dy;
    return f;
  }

  // A band-limited stochastic texture, addressed in the local coordinates
  // of the ocean and of the column of rising air. No frame-to-frame randoms.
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

  // Only this patch is sampled. The surface colour is the photograph with
  // the old hot highlights removed, including a margin behind the cup.
  const [,wy,ww,wh,us,vs,tw,th]=sea;
  const table=surface(tw,th,true);
  table.drawImage(sample,...(sample===detail?[us,vs,tw,th,0,0,tw,th]:[0,0,tw,th]));
  const water=table.getImageData(0,0,tw,th).data;
  const delta=new Int16Array(water.length-4*tw);
  for(let i=0;i<delta.length;i++)delta[i]=water[i+4*tw]-water[i];
  // Phase and spatial envelope are functions of distance to the horizon.
  // Short capillaries occupy a different band from the larger swell.
  function ocean(left,right,W,H,high){
    // Overlap neighbouring sample rates. The two opacities account for
    // source-over, retaining the level of the pale haze behind the type.
    const seam=24,first=left===0,last=right===ww;
    if(!first){
      W+=Math.round(seam*W/(right-left));left-=seam;
    }
    const ctx=surface(W,H),frame=ctx.createImageData(W,H),data=frame.data;
    const active=[],offsets=new Float64Array(4);
    const dx=(right-left)/W,dy=wh/H,rows=[];
    const tilt=(sill(0)-sill(ww))/ww;
    // Skip only fully occluded samples inside the cup, with room for
    // bilinear filtering on each side. Keep the reflected-light meter.
    const cupStart=max(0,ceil((cx-rim+8-left)/dx+.5));
    const cupEnd=floor((cx+rim-8-left)/dx-.5);
    const px=new Float32Array(W),gain=new Float32Array(W),column=new Int32Array(W),alpha=new Float32Array(W),ramp=new Float32Array(W);
    for(let i=0;i<W;i++){
      const X=px[i]=left+(i+.5)*dx;
      gain[i]=m?1:ease((X-.23*sunX)/(.68*sunX));
      const level=m?.33:.085+.264*gain[i];
      const out=last?0:ease((X-right+seam)/seam);
      ramp[i]=(first?1:ease((X-left)/seam))*(1-out);
      alpha[i]=level*ramp[i]/max(.0001,1-level*out);
      column[i]=min(tw-1,(X*tw/ww)|0)*4;
    }
    for(let j=0;j<H;j++){
      const y=(j+.5)*dy,z=y/depth;
      const v=depth*Math.log1p(2*z);
      // Omit the hidden triangle below the sloping sill. The extra row
      // and column keep bilinear filtering clear of the object boundary.
      const edge=min(spine(y+wy)+6,(sill(0)+dy+2-y-wy)/tilt);
      const end=min(W,ceil((edge-left)/dx)+1);
      if(end<=0)break;
      rows.push({j,y:y+wy,z,v,end,
        // Foreshorten the far field more strongly along the view axis.
        sx:1/(.71+.54*z),fade:ease(y/(m?18:14)),color:(j+.5)*th/H-.5,
        span:(m?29:34)+(m?50:40)*z,
        peak:.94+.07*ease(z*3),
        move:(.46+z)*th/wh});
    }
    return f=>{
      const {breeze,push,flow:u,rings}=f;
      const scale=(m?1:.94)*(.94+.26*breeze);
      const drift=u*.63,shiftB=drift*1.4,shiftC=drift*2,shiftCap=drift*1.53;
      const chopX=u*1.55+32,sprayX=40-u*.74,lean=f.dy*6;
      let energy=0,count=0;
      for(const row of rows){
        const {j,y,z,v,sx,fade,color,span,end,peak,move}=row;
        const scroll=push*(13+20*z);
        const a0=v/15.6-u*1.11+18;
        const a1=v/5.65-u*1.88+76;
        const a2=v/2.71-u*2.74+55;
        const a3=v/.95-u*3.55+33;
        const capY=v/1.69-u*2.64,sprayY=v/.77+u*1.69;
        // Delay the return at the near edge of the sill. The angular width
        // of the source grows with its brightness; the horizon never moves.
        const light=f.light(.46+.27*z),cool=max(0,-light),bright=max(0,light);
        const lane=sunX-(m?5:2)*z+scroll*.32+span*.10*noise(a0*.54,drift*.63);
        const spread=1/(span*(1+.11*breeze+.57*light));
        const amp=(m?24.8:21.3)*(.64+.66*z)*scale;
        const crest=noise(17+u*.36,v/5.2-u*1.38);
        const chop=noise(8+drift*.42,v/1.12-u*2.15);
        const hemi=peak*(1+.046*breeze+.20*bright-.60*cool);
        const gap=clip(.72+crest*.36,.11,1);
        const skipTo=min(cupEnd,end);
        let skipFrom=y>cy+dy+3?cupStart:end;
        if(high&&z>.66&&z<1)skipFrom=max(skipFrom,ceil((lane+.94/spread-left)/dx));
        // The leading edge follows each row of swell independently. A
        // short, broken wave can run ahead of its neighbours on either side.
        let num=0;
        for(let l=0;l<rings.length;l++){
          const r=rings[l],dy=y-r.y;
          const v=dy*r.k*(1-clip(dy/depth,-.25,.25)*.58);
          if(abs(v)>r.r+116)continue;
          active[num]=r;
          offsets[num++]=v+29*crest+24*chop;
        }
        let ptr=4*j*W;
        for(let i=0;i<end;i++,ptr+=4){
          if(i===skipFrom&&skipTo>i){
            if(skipTo===end)break;
            ptr+=(skipTo-i)*4;i=skipTo;
          }
          const X=px[i];
          const D=X-lane,x=(X-sunX-scroll)*sx;
          const far=gain[i];
          const A=noise(124+x*(1/69)-drift,a0+x*.0011);
          const B=noise(42+x*(1/26)+shiftB,a1+A*.49);
          const C=noise(71+x*.08-shiftC,a2+B*.52+A*.34);
          const cap=noise(17+x*(1/7.5)+shiftCap,capY+B*.6+C*.33);
          const swell=.46*A+.51*B+.41*C+.27*cap;
          let shine=0,ring=0,pressure=0,strongest=0;
          for(let l=0;l<num;l++){
            const r=active[l],ex=X-r.x;
            if(abs(ex)>r.r+130)continue;
            // Along a crest the wave travels farther than across it. Break
            // up the front with the very same folds that displace the sea.
            const across=abs(offsets[l]+19*B+12*C);
            const along=abs(ex+47*crest+22*A+39*chop)+.30*across;
            const edge=max(along-24,across)-r.r;
            if(edge>75)continue;
            const reach=r.amp*ease((75-edge)/99);
            pressure+=reach;
            ring+=reach/(1+abs(edge)*.009);
            strongest=max(strongest,reach);
          }
          if(strongest){
            const crestlet=noise(x/9-u*.82+14,a3+.51*C+.33*B);
            const facet=.21*crest+.26*B+.27*C+.29*cap+.77*crestlet+.37*chop;
            const lift=clip(.28+1.4*facet,-.71,1);
            ring=clip(ring*lift*(m?2.37:2.08)/(1+.65*max(0,pressure-1)),-1.7,2.27);
            shine=strongest*(m?1.50:1.37)*clip((facet+.04)*1.06);
          }
          const sy=clip(color+move*(A*2.9+B*1.58+lean+ring*3)*(.67+.33*breeze),0,th-1.001);
          const iy=sy|0,fy=sy-iy;
          const src=iy*tw*4+column[i];
          const dist=abs(D*spread);
          if(dist<3.1){
            const fine=noise(x*(1/5.5)+chopX,a3+.36*B+.4*C);
            const spray=noise(x*(1/3.9)+sprayX,sprayY+A*.47+B*.35);
            // A narrow range of slopes catches the sun. Broad lobes merge
            // in the lens, fine ones split horizontally along the crests.
            const n=.08*A+.09*B+.21*C+.47*fine+.57*cap+.63*spray+.43*crest;
            const off=D*spread-.16*B-.13*C-.08*push+.64*ring;
            const off2=off*off;
            const lobe=clip(.35+.72*n+.13*light-.54*off2+.018*breeze);
            const spec=lobe*lobe*(3-2*lobe)*clip(.98+.103*spray+.071*fine,.62,1.16);
            const lightIn=ease((3.1-dist)*.75)*hemi;
            const haze=(.16+.154*light)/(1+off2),fleck=.94*spec*(.55+.45*gap);
            // The room receives the incident light, before the camera's
            // highlight roll-off. Keep the old timing and widening angle.
            if(z>.66 && z<1 && dist<.93){energy+=shine+lightIn*(haze+fleck);count++;}
            // Only the exposed face catches the broad solar lobe. Even
            // at full exposure a trough returns to diffuse water colour.
            const face=clip(.50+.44*n+.19*B+.17*crest+.36*chop);
            shine+=lightIn*(haze*(.12+.54*face)+fleck*(.25+.73*face));
          }
          const shade=clip(swell*amp*(far+.69*abs(ring))+ring*29+min(0,ring)*10,-66,88);
          if(ring)shine=shine*clip(1+.58*min(0,ring))+.29*max(0,ring);
          // Suppress the original hot lane when the sun dims.
          // Cool its shoulders as well, keeping the real troughs visible.
          const shadow=cool*far/(1+D*D*.000010);
          const red=water[src]+delta[src]*fy+shade-79*shadow;
          const green=water[src+1]+delta[src+1]*fy+shade*.91-38*shadow;
          const blue=water[src+2]+delta[src+2]*fy+shade*.78+11*shadow;
          // One bounded source-over exposure for idle, sunlight and touch.
          // Gold tops out at #ffe998. There is no second additive plate.
          const amber=clip(shine*2.56),hot=clip((shine-.20)*.89);
          data[ptr]=red+(255-red)*amber;
          data[ptr+1]=green+(167+66*hot-green)*amber;
          data[ptr+2]=blue+(83+69*hot-blue)*amber;
          const opacity=.37*shadow+min(.39,.23*abs(ring)+.09*pressure);
          data[ptr+3]=255*fade*min(.77,alpha[i]*(1+1.07*hot+.21*amber)+opacity*ramp[i]);
        }
      }
      ctx.putImageData(frame,0,0);
      g.drawImage(ctx.canvas,left,wy,right-left,wh);
      if(high)f.returned=count?(energy/count)*.77:0;
    };
  }
  // Sample most finely under the sun. Atmospheric haze behind the headline
  // has very little spatial detail, so these bands can be much coarser.
  function seaPass(q){
    const part=(a,b,u,v,hi=false)=>ocean(a,b,ceil(u*q),ceil(v*q),hi);
    const far=sunX-282,near=min(ww,sunX+262);
    const planes=m?[part(0,near,107,196,true),part(near,ww,49,102)]:
      [part(0,far-260,43,41),part(far-260,far,33,58),part(far,near,128,147,true),part(near,ww,16,59)];
    return f=>{
      g.save();g.clip(waterline);g.globalAlpha=f.rise;
      for(const plane of planes)plane(f);
      g.restore();
    };
  }
  const fineWater=seaPass(1),coarseWater=seaPass(.71);

  // Two exposures of the actual cirrus and a compact grazing-light map.
  // Keep all three behind the window, island, sun and notebook.
  const [sx,sy,sw,sh,pad,ax,ay,aw,ah,hx,hy,,,ex,ey,ew,eh]=c.clouds;
  // Filaments are much longer than tall. Retain vertical detail and
  // spend fewer samples along the direction of the prevailing wind.
  const wwSky=Math.round(aw*.735),scale=wwSky/(sw+pad*2);
  const rows=Math.round(ah*.88),cw=Math.round(sw*scale);
  let cloudView=surface(cw,rows),display=surface(cw,rows);
  const goldView=surface(cw,rows);
  const smallW=Math.round(cw*.56),smallH=Math.round(rows*.61);
  const spark=surface(smallW,smallH);
  const openSky=surface(cw,rows);
  {
    const film=openSky.createImageData(cw,rows);
    for(let j=0;j<rows;j++)for(let i=0;i<cw;i++){
      const x=sx+sw*(i+.5)/cw,y=sy+sh*(j+.5)/rows;
      const space=min((m?982:1987)-x,max(by-y,spine(y)-x));
      const top=m?ease((y-201)/155):ease((x-942)/302);
      const edge=ease((space-1)/13)*ease((sy+sh-y)/(m?41:35));
      const disc=ease((hypot(x-sunX,y-sunY)-(m?46:56))/31);
      // The last wisps disappear into stationary glare just above the
      // disk. Retain untouched pixels where the photograph was occluded.
      const veil=m?1:1-ease((y-222)/87)*(1-ease((abs(x-sunX)-44)/332));
      const spineFade=ease(max((by-y-4)/88,(spine(y)-x-3)/119));
      film.data[4*(j*cw+i)+3]=255*top*edge*disc*veil*spineFade;
    }
    openSky.putImageData(film,0,0);
  }
  // Feather along the slant of the clouds, then slide each depth without
  // changing its aspect ratio. Dissolve around a different distance per
  // layer. The visible filaments always drift in the same direction.
  function bank(index,u,v,w=aw,h=ah){
    const W=w===ew?Math.round(wwSky*smallW/cw):wwSky,H=h===eh?smallH:rows;
    const a=surface(W,H);
    a.drawImage(detail,u,v,w,h,0,0,W,H);
    if(index===1)return a.canvas;
    const layer=a.createImageData(W,H);
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const y=sy+(j+.5)*sh/H,x=sx-pad+(i+.5)*(sw+2*pad)/W;
      const distance=y+(m?.174:.134)*(x-sunX)+7*sin(.011*x+index);
      const opacity=index===0?ease(((m?370:176)-distance)/50):ease((distance-(m?453:208))/57);
      layer.data[(j*W+i)*4+3]=255*opacity;
    }
    const shade=surface(W,H);
    shade.putImageData(layer,0,0);
    a.globalCompositeOperation='destination-in';a.drawImage(shade.canvas,0,0);
    return a.canvas;
  }
  const strata=[1,0,2].map(i=>({i,cold:bank(i,ax,ay),sunlit:bank(i,hx,hy),rim:bank(i,ex,ey,ew,eh)}));
  // Low-frequency timing, high-frequency colour. Each exposure contains
  // the same moving relief, down to the sunlit edge of each wisp.
  const cols=68,lines=45,exposure=surface(cols,lines),front=exposure.createImageData(cols,lines);
  const accent=surface(cols,lines),glow=accent.createImageData(cols,lines);
  const delaysSky=new Float64Array(cols*lines),warmth=new Float64Array(cols*lines);
  const scatter=new Float64Array(cols*lines),fold=new Float32Array(cols*lines);
  const strand=new Float32Array(cols*lines),slant=m?.176:.218;
  for(let j=0;j<lines;j++)for(let i=0;i<cols;i++){
    const x=sx+sw*(i+.5)/cols,y=sy+sh*(j+.5)/lines;
    const n=j*cols+i;
    const d=Math.fround(hypot((x-sunX)*.77,y-sunY));
    delaysSky[n]=.195+max(0,d-89)*.00069;
    warmth[n]=.31-.13*ease(d/660);
    scatter[n]=.52-.32*ease(d/688);
    // The wind separates long, thin folds. Cache only their relative
    // arrival times. The moving photograph supplies the actual bright edges.
    const h=y+slant*x;
    fold[n]=10*noise(x*.008,h*.043);
    strand[n]=ease(.46+.92*noise(x*.007,(h+.56*fold[n])*.16));
  }
  function cloudLight(f,pressed){
    for(const bank of f.banks){
      bank.spill=.82*ease((bank.age-.21)/.87);
      bank.intensity=(m?1:.94)*(.51+.49*ease((1.15-bank.age)/.7));
    }
    for(let j=0;j<lines;j++){
      const y=sy+sh*(j+.5)/lines;
      for(let i=0;i<cols;i++){
        const n=j*cols+i,x=sx+sw*(i+.5)/cols;
        const delay=delaysSky[n],day=f.light(delay);
        let extra=f.touches.length?boost(delay)*scatter[n]:0;
        let heat=.62+day*(day<0?.62:warmth[n]);
        if(f.cloud){
          for(const bank of f.banks){
            const u=x-bank.x,v=y-bank.y+u*slant+fold[n];
            // The exposed strands catch light ahead of their neighbours.
            // Let the grazing-light plate lead the diffuse colour change.
            const wait=max(0,abs(u)-(m?92:76))*(m?.00151:.0017)+max(0,abs(v)-(m?19:11))*.009;
            const age=bank.age-wait+.54*(strand[n]-.29);
            if(age<=-.09)continue;
            const edge=ease((age+.09)/.29);
            const level=bank.gust*edge*(1-ease((wait-.72)/.88));
            heat+=(1-heat)*level*edge*(.18*strand[n]+bank.spill);
            extra=max(extra,level*bank.intensity);
          }
        }
        if(f.gust)heat+=(.09+.78*strand[n])*f.gust*(1-ease(abs(x-f.source)/625));
        front.data[n*4+3]=255*clip(heat);
        if(pressed)glow.data[n*4+3]=255*extra;
      }
    }
    exposure.putImageData(front,0,0);
    if(pressed)accent.putImageData(glow,0,0);
  }
  const speeds=m?[15.5,26.7,37.8]:[12.9,22.3,32.6],lengths=[256,226,196];
  function moveBanks(f){
    const pressed=!!(f.cloud||f.touches.length);
    for(const {i,cold,sunlit,rim} of strata){
      const travel=lengths[i],gust=1.13+.27*i;
      const distance=f.phase*speeds[i]+5.2*(sin(f.t*.52+i)-sin(i))
        +gust*(f.push*6.8+f.dy*2.2)+f.shift[i];
      // Crossfade continuations inside the overscan, including during
      // repeated gusts. Both samples keep moving forwards at equal speed.
      const u=distance/travel,offset=u-floor(u);
      const blend=ease((offset-.26)/.48);
      const x=(offset*travel-pad)*scale,X=x-travel*scale;
      const draw=(ctx,img,size=1)=>{
        if(blend<1){ctx.globalAlpha=i===1?1:1-blend;ctx.drawImage(img,x*size,0);}
        if(blend>0){ctx.globalAlpha=blend;ctx.drawImage(img,X*size,0);}
      };
      draw(cloudView,cold);draw(goldView,sunlit);
      if(pressed)draw(spark,rim,smallW/cw);
    }
    cloudLight(f,pressed);
    goldView.globalAlpha=cloudView.globalAlpha=1;
    goldView.globalCompositeOperation='destination-in';
    goldView.drawImage(exposure.canvas,0,0,cw,rows);
    goldView.globalCompositeOperation='source-over';
    cloudView.drawImage(goldView.canvas,0,0);
    if(pressed){
      spark.globalAlpha=1;
      spark.globalCompositeOperation='destination-in';
      spark.drawImage(accent.canvas,0,0,smallW,smallH);
      spark.globalCompositeOperation='source-over';
      cloudView.globalCompositeOperation='lighter';
      cloudView.drawImage(spark.canvas,0,0,cw,rows);
      cloudView.globalCompositeOperation='source-over';
    }
  }
  function commitSky(){
    cloudView.globalCompositeOperation='destination-in';
    cloudView.drawImage(openSky.canvas,0,0);
    cloudView.globalCompositeOperation='source-over';
    const swap=display;
    display=cloudView;cloudView=swap;
  }

  // Scatter light into the haze on either side of the real sun. Keep
  // the disk's lower yellow rim, the horizon and the outline of the book.
  const solar=surface(312,135),dusk=surface(312,135);
  const span=m?535:561,alt=m?304:309;
  {
    const day=solar.createImageData(312,135),night=dusk.createImageData(312,135);
    for(let j=0;j<135;j++)for(let i=0;i<312;i++){
      const x=span*((i+.5)/156-1),y=(wy-sunY+alt)*(j+.5)/135-alt;
      const d=hypot(x,y),r=m?39:49;
      const haze=.56/(1+(x*x+y*y*1.69)/(r*r*5.7))+.44/(1+x*x*.000012+y*y*.00017);
      const frame=ease((span-abs(x))/146)*ease((y+alt)/90);
      const visible=ease(max(by-y-sunY,spine(y+sunY)-x-sunX-2)/31);
      const k=4*(j*312+i),core=1-ease((d-r)/172);
      const strength=frame*visible;
      day.data[k]=255;day.data[k+1]=214;day.data[k+2]=111;
      day.data[k+3]=220*haze*strength;
      night.data[k]=81+53*core;night.data[k+1]=77+9*core;night.data[k+2]=132-10*core;
      night.data[k+3]=strength*(.14+.86*ease((d-r+1)/42))*
        (99/(1+x*x*.000004+y*y*.00012)+51*core);
    }
    solar.putImageData(day,0,0);dusk.putImageData(night,0,0);
  }
  // Distant, asymmetrical glides. The far wing foreshortens as the gull
  // banks, the wrist trails the shoulder, and the primary tips flex last.
  function gull(x,y,size,age,seed,direction){
    const wing=age*(3.94+seed*.4)+seed*8;
    const stroke=.13+.87*ease((sin(1.45*age+seed*5)+.24)*1.20);
    const tilt=.28*sin(age*.94+seed*4)+.14;
    g.save();g.translate(x,y);g.scale(direction*size,size);g.rotate(-.045+tilt*.16);
    function feather(far){
      const angle=wing+(far?.16:0);
      const elbow=-.16-.29*stroke*sin(angle)+(far?tilt:-tilt)*.34;
      const wrist=elbow-.19-.30*stroke*sin(angle-.53);
      const tip=wrist+.12-.23*stroke*sin(angle-.92);
      g.save();g.scale(far?-.72-.27*tilt:1+.22*tilt,1);
      g.fillStyle=far?'#78626a':'#533f49';
      g.beginPath();g.moveTo(-.09,.025);
      g.bezierCurveTo(.08,elbow*.5,.28,elbow-.04,.52,wrist);
      g.quadraticCurveTo(.8,wrist-.03,1.13,tip);
      g.quadraticCurveTo(.85,tip+.018,.61,wrist+.11);
      g.bezierCurveTo(.37,wrist+.14,.22,elbow+.16,.08,.083);
      g.closePath();g.fill();g.restore();
    }
    feather(true);
    g.fillStyle='#59454b';g.beginPath();
    g.moveTo(-.44,.07);g.lineTo(-.32,-.025);
    g.quadraticCurveTo(.16,-.127,.25,-.077);
    g.lineTo(.49,-.02);g.lineTo(.28,.004);
    g.quadraticCurveTo(.13,.18,-.44,.07);g.fill();
    feather(false);g.restore();
  }
  function flock(f){
    const k=floor(f.t/21.6),age=f.t-k*21.6-(k?1.3+5.1*hash(k+63):1.92);
    if(age<0||age>12.7)return;
    const east=hash(k+124)>.4?1:-1;
    for(let n=0;n<2+(hash(k+1)>.52);n++){
      const seed=hash(k*37+5*n+72);
      const a=age-n*.64,progress=a/(9.24+seed*1.93);
      if(progress<=0||progress>=1)continue;
      const p=east>0?progress:1-progress;
      const x=m?20+p*680:1108+p*652;
      const y=(m?385:120)-p*(m?53:48)+18*sin(p*5.1+seed)+(n===2?-25:n*21);
      g.save();g.globalAlpha=(.59+seed*.22)*ease(progress*6)*ease((1-progress)*6);
      gull(x,y,(m?13.4:12.7)*(1-.14*n),a,seed,east);g.restore();
    }
  }
  // On the pale side of the sky, carry a piece of real cirrus with the gust.
  // Cache its texture once. The small moving mask separates adjacent wisps
  // and keeps the sun, glass stop, horizon and book clear.
  const breezeMap=surface(66,55),haze=breezeMap.createImageData(66,55);
  const reachAir=m?318:392;
  const wisp=surface(340,148),gustView=surface(340,148);
  {
    const [l,t,w,h]=m?[136,50,445,226]:[180,46,466,194];
    wisp.drawImage(detail,ax+l,ay+t,w,h,0,0,340,148);
    wisp.globalAlpha=m?.87:.69;
    wisp.drawImage(detail,hx+l,hy+t,w,h,0,0,340,148);
    // The filaments ride with the patch. Only foreground occlusion
    // changes as they pass the edge of the book or the disk.
    for(let i=0;i<66;i++){
      const d=(i-32.5)*reachAir/33;
      const bend=slant*d+9*noise(d*.009+3.8,3.5);
      const along=d*.023-.4;
      const taper=1-ease(abs(d)/reachAir);
      for(let j=0;j<55;j++){
        const p=4*(j*66+i),h=(j-27)*6,v=h+bend;
        const curl=noise(along,v*.134+16);
        const thin=noise(along*2.3+36,v*.218+.62*curl);
        haze.data[p+3]=226*ease(.65+.38*curl+.44*thin)*ease((142-abs(v))/97)*
          taper*ease((162-abs(h))/29);
      }
    }
    breezeMap.putImageData(haze,0,0);
    wisp.globalAlpha=1;wisp.globalCompositeOperation='destination-in';
    wisp.drawImage(breezeMap.canvas,0,0,340,148);
  }
  function seaAir(f){
    if(!f.gust||f.source>(m?982:1987))return;
    const u=f.source+f.from*(f.age-.32)*139;
    let patch=wisp.canvas;
    if(u+reachAir>sunX-138||f.height+165>wy-51){
      for(let j=0;j<55;j++){
        const y=(j-27)*6+f.height,edge=spine(y),dy=(y-sunY)**2;
        for(let i=0;i<66;i++){
          const x=u+(i-32.5)*reachAir/33;
          const free=min((m?981:1985)-x,wy-y,max(by-y,edge-x));
          haze.data[4*(j*66+i)+3]=255*ease((free-9)/42)*ease((sqrt((x-sunX)**2+dy)-61)/77);
        }
      }
      breezeMap.putImageData(haze,0,0);
      gustView.globalCompositeOperation='copy';gustView.drawImage(wisp.canvas,0,0);
      gustView.globalCompositeOperation='destination-in';
      gustView.drawImage(breezeMap.canvas,0,0,340,148);
      patch=gustView.canvas;
    }
    g.save();g.globalAlpha=f.gust*(m?1:.88);
    g.drawImage(patch,u-reachAir,f.height-165,reachAir*2,330);
    g.restore();
  }
  // A back buffer holds the next pair of moving exposures. Apply the
  // foreground mask and publish on the following frame. A seek has no
  // preceding frame, so finish both passes for that exact timestamp.
  let cloudTime=-1,lastSky=-1,pending=false;
  function dawn(f,q){
    const tick=floor(f.t*(q<.7?16:24));
    const jump=cloudTime<0||f.t-lastSky>.085||f.t<lastSky;
    lastSky=f.t;
    if(jump||(!pending&&tick!==cloudTime)){
      moveBanks(f);
      pending=true;cloudTime=tick;
    }else if(pending){
      commitSky();pending=false;
    }
    if(jump){commitSky();pending=false;}
    g.save();
    g.globalAlpha=f.rise;g.drawImage(display.canvas,sx,sy,sw,sh);
    const a=f.light(0);
    if(a>0)g.globalCompositeOperation='screen';
    g.globalAlpha=f.rise*clip(a>0?.39*a+.08*f.sun:-a);
    g.drawImage((a>0?solar:dusk).canvas,sunX-span,sunY-alt,span*2,wy+alt-sunY);
    g.restore();
    seaAir(f);flock(f);
  }

  // Cache water coordinates on each surface. Two samples of the incoming
  // light move across each plane. Only the tiny exposure maps change.
  function receiver(x,y,width,height,cols,rows,delay,span,locate,wood=false){
    const a=surface(cols,rows),pixels=a.createImageData(cols,rows),out=pixels.data;
    const grid=[];
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const X=x+(i+.5)*width/cols,Y=y+(j+.5)*height/rows;
      const point=locate(X,Y);
      if(point&&point[2]>.01)grid.push(4*(j*cols+i),...point);
    }
    const lut=new Float32Array(grid);
    return (f,gain,touch=0)=>{
      const t=f.flow,wind=.82+.16*f.breeze;
      const near=f.light(delay),diff=f.light(delay+span)-near;
      const base=gain+touch+near*1.55,drift=.34*f.push+t*.39;
      for(let i=0;i<lut.length;i+=5){
        const ptr=lut[i],u=lut[i+1]-drift,v=lut[i+2];
        const caustic=noise(u,v-t*1.26);
        const grain=noise(2.42*u+t*1.42,2.18*v-2.07*t+.33*caustic);
        const incident=(base+1.55*diff*lut[i+4]+wind*(.72*caustic+.6*grain))*lut[i+3]*f.rise;
        // The varnish reflects warm light without hiding the grain below.
        // Bend the shoulder gently, leaving dim light and shadows alone.
        const br=wood&&incident>60?60+(incident-60)/(1+(incident-60)/117):incident;
        const up=br>0;
        out[ptr]=up?255:48;out[ptr+1]=up?min(243,188+.25*br):45;
        out[ptr+2]=up?min(200,99+.4*br):75;
        out[ptr+3]=up?br/(1+br/330):-br/(1-br/350);
      }
      a.putImageData(pixels,0,0);g.drawImage(a.canvas,x,y,width,height);
    };
  }
  // The vertical glass stop and the varnished oak plank see the same
  // water at different angles. Preserve the sharp shadow at the cup foot.
  const ledge=receiver(...(m?[0,939,438,253,77,59]:[801,569,723,155,95,43]),.75,.16,(x,y)=>{
    const r=y-sill(x);
    if(r<2)return;
    const stop=m?45:32,light=cx-rim+5+(m?49:35)*ease((r-stop+11)/41);
    const d=x-sunX-(m?.15:.054)*r;
    const taper=ease((light-x)/(m?91:74))*ease((r-1)/9)*(m?1:ease((x-806)/240));
    const weight=1/(1+(d/(m?185:225))**2);
    const face=r<stop;
    const gloss=27+42*ease((22-r)/14)+55*ease((r-stop+6)/32);
    const z=face?r*.036:(r-stop)*.072+.81;
    return [d*.013,z,taper*weight*gloss,clip((r-6)/(m?185:106))];
  },true);
  // Fade out near the dark corner behind the cover. The light bends
  // around the vertical moulding and travels up the grain.
  const jamb=receiver(...(m?[980,0,142,1042,21,82]:[1986,0,186,650,31,57]),.82,.12,(x,y)=>{
    const d=x-(m?982:1988);
    const fade=max(ease((by-4-y)/54),ease((x-(m?1070:2084))/30))*ease((bb-y)/40);
    const side=x<(m?1038:2034),corner=x>(m?1100:2126);
    const z=side?d*.037:corner?3-d*.024:-d*.044;
    return [z+3,y*.012+z*.38,fade*ease(d/11)*(side?16:corner?23:36),1-y/bb];
  });
  // Foreshortening changes around the lip. Map the inside of the bowl,
  // the narrow glaze on its rim and its sunward cheek independently.
  const glaze=receiver(cx-rim-3,cy-32,2*rim+6,m?164:139,63,49,1,.13,(x,y)=>{
    const u=(x-cx)/rim,v=(y-cy+(m?9:7))/rim;
    const reach=sqrt(max(0,1-u*u));
    const front=reach*(m?19:12),r=y-cy+(m?9:7);
    const side=1-abs(u)-.63*max(0,v-.37)**2;
    if(r< -front||side<.005)return;
    const lip=abs(r-front),back=abs(r+front);
    const edge=ease((7-min(lip,back))/6);
    const lit=1/(1+(side/.16)**2);
    const cheek=(19+44*ease(-u/.6))*lit+11+33*ease((.76-u)/1.5);
    const inner=16+38*ease((u+.3)/1.2);
    const g=(r>front?cheek:inner)+59*edge;
    const taper=ease(side*23)*ease((r+front+1)*.6)*ease((1.23-v)/.26);
    return [u*2.1+2.4,v*4.7-.5*u*u+(r>front?0:2),taper*g,.5+.5*u];
  });
  // Slim bands along the spine and the paper block. Stay clear of the
  // stamped title and the contact shadows at both ends.
  const binding=receiver(...(m?[586,508,482,526,115,66]:[1656,186,425,454,100,63]),1.18,.14,(x,y)=>{
    const d=x-(m?720-.263*(y-507):spine(y)),p=x-(m?1045-.188*(y-530):2055-.2*(y-210));
    const cloth=ease((d+1)/5)*ease((22-d)/18);
    const paper=ease((p-1)/5)*ease(((m?23:21)-p)/5);
    const fade=ease((foot(x)-y-10)/28)*ease((y-by-10)/47);
    const u=paper?p*.053+4:d*.032,v=(y-by)*.021;
    return [u,v+u*.21,(61*paper+46*cloth)*fade,paper?.83:.45*clip(v/9)];
  });
  function bounce(f){
    const energy=clip((f.returned-.33)*1.35,-.26,.32);
    ledge(f,energy);
    jamb(f,energy*.52,f.gust*(f.source>(m?979:1985)?1.6:.25));
    glaze(f,energy*.37,(m?5.75:4.96)*f.cup);
    binding(f,energy*.48,.84*f.book);
  }

  // Register the liquid against the real opening, behind the near lip.
  const liquid=new Path2D(m?
    'M381 891 Q403 879 453 879 Q504 879 529 891 Q500 897.5 454 897.5 Q406 897 381 891Z':
    'M1500 511.5 Q1555 502 1618 512 Q1558 520 1500 511.5Z');
  const poolW=m?136:106,poolH=m?18:10;
  const pool=surface(poolW,poolH),sampleTea=pool.createImageData(poolW,poolH);
  function ripple(f){
    const a=f.tea,arr=sampleTea.data;
    const stretch=m?7.2:11.7;
    for(let j=0;j<poolH;j++)for(let i=0;i<poolW;i++){
      const p=(j*poolW+i)*4,x=(i+.5)*162/poolW-81,y=((j+.5)*22/poolH-11)*stretch;
      const fleck=noise(x/17+10,y/37+a*4);
      const d=sqrt(x*x+y*y)+3.9*fleck;
      let l=0;
      for(let n=0;n<2;n++){
        const t=(a-.24*n)/1.08;
        if(t<=0||t>=1)continue;
        const q=(d-(m?86:67)*sqrt(t))/(m?6.4:7.1);
        const side=clip(.38+.43*y/(d+5)-.54*x/(d+5)+.56*fleck,.018,1.18);
        l+=ease(t*8)*(1-ease((t-.43)/.57))*(1-n*.37)*
          (side/(1+q*q)-.32/(1+(q+1.86)*(q+1.86)));
      }
      arr[p]=l>0?255:60;arr[p+1]=l>0?223:20;arr[p+2]=l>0?146:8;
      arr[p+3]=min(222,abs(l)*f.cup*(m?432:391));
    }
    pool.putImageData(sampleTea,0,0);
    g.save();g.clip(liquid);
    g.globalAlpha=.67*f.cup;g.fillStyle='#823609';
    g.fillRect(cx-rim,cy-13,rim*2,32);
    g.globalAlpha=1;g.drawImage(pool.canvas,cx-81,cy-11,162,22);
    g.restore();
  }
  // Density through two sheets of buoyant air. Small ridges form where
  // neighbouring layers fold over each other. The flow is sampled at a
  // progressively earlier time with height, so a gust trails behind the tea.
  function plume(W,H){
    const ctx=surface(W,H),frame=ctx.createImageData(W,H),out=frame.data;
    const height=m?279:219,width=m?338:284;
    for(let i=0;i<out.length;i+=4){out[i]=255;out[i+1]=239;out[i+2]=200;}
    return f=>{
      const {flow,t,breeze,cup,push,rise}=f;
      const warm=clip(f.light(1.09)*.66+.68*cup);
      const a=(m?1.42:1.12)*(.85+.39*warm);
      const sunEdge=max(-width*.49,sunX+(m?62:71)-cx);
      for(let j=0;j<H;j++){
        const v=1-(j+.5)/H;
        const age=flow*1.38-v*3.14;
        const s1=noise(2.7+age*.67,15+v*1.3);
        const s2=noise(21+age*.98,3.3+v*7.91);
        const shove=push*(m?71:52)*v;
        const offset=v*((.69+.48*breeze)*(s1*34+s2*23)+11*sin(age*1.14)+24)+shove;
        const puff=(m?2.93:2.55)*cup*(.33+.67*ease((f.tea*2.02+.09-v)*3));
        const spread=1+(.068+.10*v)*puff+.092*breeze;
        const alpha=rise*ease(v*13+.24)*(1-ease((v-.04-.05*breeze-.092*puff)/.81))*
          (.92+.23*breeze+.59*puff)*a;
        const turbulence=7+v*36+2*puff;
        const lift=v*14-flow*3.95-puff*.63;
        const boundary=clip((spine(cy-v*height)-cx)-24,0,width/2-2);
        for(let i=0;i<W;i++){
          const pos=((i+.5)/W-.5)*width;
          let ptr=(j*W+i)*4+3;
          if(alpha<.001||pos>boundary||pos<sunEdge||abs(pos-offset)>(73+v*50)*spread){out[ptr]=0;continue;}
          const dx=(pos-offset)/spread;
          const n=noise(dx*.052+3.1,lift*.67);
          const q=noise(dx*.101+11-1.4*n,lift*1.23+.42*n);
          const r=noise(dx*.163+10+q*.41,lift*2.59+.56*n);
          const bend=(n+.53*q+.22*r)*turbulence;
          const X=dx+bend;
          const u=(X+14+s2*10)/(5.2+v*16);
          const z=(X-14-n*10-5*s1)/(5.2+v*19);
          const l=1/(1+u*u),right=1/(1+z*z);
          const fold=clip(.86+.49*q+.36*r+.23*n,.14,1.49);
          const curl=(X+27+15*s1)/(5.6+v*18);
          const thin=l*(.98+.22*s1)+right*(.7+.32*s2)+puff*.30/(1+curl*curl);
          const mist=1/(1+(X/(26+v*21))**2);
          const side=ease((pos-sunEdge)/29)*ease((boundary-pos)/23)*
            ease((73+v*50-abs(dx))/32)*ease((1-v)/.21);
          const density=alpha*side*(1+.29*puff*ease((.32-v)/.22))*(thin*(m?98:90)*fold+mist*20);
          out[ptr-2]=242-8*warm+3*fold;
          out[ptr-1]=212-40*warm+8*fold;
          out[ptr]=density/(1+density/(181+41*puff));
        }
      }
      ctx.putImageData(frame,0,0);
      g.drawImage(ctx.canvas,cx-width/2,cy-height,width,height);
    };
  }
  const hot=plume(89,94),warm=plume(62,67);
  function tea(f,q){
    if(f.cup>0)ripple(f);
    (q<.7?warm:hot)(f);
  }

  const cloth=surface(br-bx,bb-by);
  cloth.translate(-bx,-by);cloth.clip(cover);
  cloth.drawImage(photo,0,0);
  function hinge(p){
    const d=p*(m?17:10.5),u=d*.56/boardWidth,v=d/boardWidth;
    g.translate(spine(by),by);
    g.transform(1-u,-v,-slope*u,1-slope*v,0,0);
    g.translate(-spine(by),-by);
  }
  function board(f){
    if(f.book<=0)return;
    g.save();
    g.clip(cover);
    const edge=g.createLinearGradient(bx,foot(bx)-15,br,foot(br)+7);
    edge.addColorStop(0,'#4b3327');edge.addColorStop(.39,'#8f6749');
    edge.addColorStop(.76,'#bea27d');edge.addColorStop(1,'#ebd3af');
    g.fillStyle=edge;g.globalAlpha=f.book;
    g.fillRect(bx,by,br-bx,bb-by);g.restore();
    g.save();hinge(f.book);g.drawImage(cloth.canvas,bx,by);g.restore();
  }
  // Cache the photographed weave and spine in the same plane as the foil.
  // The cloth catches only a fraction of the light carried by the metal.
  const gw=ceil(fw*.75),gh=fh*2,gy=fy-floor(fh*.5);
  const grain=surface(br-bx,gh);
  grain.translate(-bx,-gy);grain.clip(cover);
  grain.drawImage(cloth.canvas,bx,by);
  grain.globalCompositeOperation='multiply';
  grain.fillStyle='#fa9238';grain.fillRect(bx,by,br-bx,bb-by);
  grain.globalCompositeOperation='source-over';
  grain.drawImage(stamp(fs,ft,fw,fh,'#8e7562'),fx,fy);

  // A travelling slit, tilted across the grain. Cache the soft falloff in
  // both directions and move only this strip, even for a full book tilt.
  const slit=surface(gw,gh),glint=surface(gw,gh);
  {
    const alpha=slit.createImageData(gw,gh);
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){
      const d=abs(x-gw*.5+.39*(y-gh*.5))/fw;
      const v=ease(min(y,gh-y)/(fh*.61));
      alpha.data[(y*gw+x)*4+3]=255*v*(.76*ease(1-d/.098)+.24*ease(1-d/.184));
    }
    slit.putImageData(alpha,0,0);
  }
  function sweep(phase,level){
    if(level<.003)return;
    // Align the weave exactly to the photographed threads. Only the
    // soft aperture needs subpixel filtering as the reflection crosses.
    const pos=fx+fw*phase-gw*.5,x=floor(pos);
    glint.globalCompositeOperation='source-over';
    glint.clearRect(0,0,gw,gh);
    glint.drawImage(grain.canvas,bx-x,0);
    glint.globalCompositeOperation='destination-in';
    glint.drawImage(slit.canvas,pos-x,0);
    g.globalAlpha=level;g.drawImage(glint.canvas,x,gy);
  }
  function glimmer(f){
    const a=pulse(f.t-1.29*1.42),press=boost(1.27);
    g.save();hinge(f.book);
    // Leave a readable satin gold in shadow as well as between reflections.
    g.globalAlpha=f.rise*(.63-.10*a);
    g.drawImage(metal,fx,fy);
    g.globalCompositeOperation='lighter';
    const free=f.rise*(1-f.book);
    sweep(.43+.46*a,free*(1-press)*(.47+.45*a));
    if(press){
      // Pick the strongest pass on repeated taps. Travel is based on age,
      // so the highlight never runs backwards as the illumination wanes.
      let best=0,phase=0;
      for(const age of f.touches){
        const level=ease((age-1.27)/.31)*(1-ease((age-1.84)/(m?2.34:2.15)));
        if(level>best){best=level;phase=.02+.66*(age-1.27);}
      }
      sweep(phase,free*best);
    }
    if(f.book)sweep(-.10+1.24*f.flash,f.book);
    g.restore();
  }
  function typography(f){
    g.drawImage(print.canvas,ix,iy);
    for(const [i,v] of f.type){
      const mat=i<14?black:burnish;
      g.globalAlpha=v*(m?.99:.89);
      const [x,y,r,b]=i===letters.length?line:letters[i];
      g.drawImage(mat,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  // Keep the poster as the first frame. Restrict subsequent restores to
  // the affected regions. The cloud texture is sampled separately.
  let started=false,windy=false;
  function draw(t,q=1){
    if(!started||!t){g.drawImage(photo,0,0,w,h);started=true;}
    if(!t&&!events.length){cloudTime=-1;return;}
    const f=air(t);
    const reset=(x,y,r,b)=>g.drawImage(photo,x,y,r-x,b-y,x,y,r-x,b-y);
    if(m){
      reset(0,54,978,h);
      if(f.gust||windy)reset(0,0,978,54);
      reset(978,0,w,1061);
    }else{
      reset(490,0,w,h);
      reset(0,383,490,651);
      if(f.gust||windy)reset(0,0,490,383);
      else reset(60,iy,490,iy+ih);
    }
    windy=!!f.gust;
    if(f.busy)q=min(q,.64);
    dawn(f,q);
    (q<.7?coarseWater:fineWater)(f);
    bounce(f);
    board(f);
    tea(f,q);
    glimmer(f);
    typography(f);
  }
  return {draw,layers,w,h,tap,brush,clear};
}

// file: previews can display the local image but deny reads from its canvas.
// A miniature of just the sampled regions supplies illumination there.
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
    '<button type="button" class="bhnw-branch" aria-label="해를 눌러 일출 빛 밝히기"></button>'+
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[176,603]:[1391,341]));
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
