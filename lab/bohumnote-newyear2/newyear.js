/* 보험노트 | 새해 실사 · 창밖의 첫 해 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"line":[711,495,1200,506],"foil":[1751,289,0,293,217,109],"sea":[0,369,1728,281,223,293,474,111]};
const mobile={"w":1122,"h":1192,"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"line":[40,442,575,451],"foil":[675,637,0,408,274,138],"sea":[0,642,692,338,280,408,268,150]};
// All coordinates refer to the approved full-resolution still.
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
  const metal=stamp(fs,ft,fw,fh),glint=surface(fw,fh);
  const print=surface(iw,ih);
  print.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  print.globalCompositeOperation='destination-in';print.drawImage(black,0,0);
  const [sunX,sunY,cx,cy,rim,depth]=m?[176,609,454,888,98,325]:[1387,334,1553,512,86,214];
  const [bx,by,br,bb]=m?[590,506,1046,1043]:[1656,185,2050,643];
  const boardWidth=m?330:283, slope=m?.246:.266;
  const spine=y=>(m?718:1770)-slope*(y-by);
  const foot=x=>m?990+.149*(x-594):605+.11*(x-1658);
  const sill=x=>m?977-.063*x:648-.047*x;
  const cover=new Path2D(m?
    'M593.5 989 L716.5 521 Q719 509 737 509 L991 515 L994 513 L1011 513 L1013 516 L1027 516 Q1046 516 1043.4 536 L952 1013 Q949 1037 929 1035.7 L911 1033 L908 1036 L891 1034 L889 1031 L602 993 Q595 992 593.5 989Z':
    'M1658 602 L1766.3 196 Q1769 187 1786 187.8 L2000 193.6 L2003 192 L2018 192 L2020 194 L2031 195 Q2050 195 2047 213 L1964 620 Q1960 641 1943 639 L1928 637 L1924 640 L1908 639 L1907 636 L1666 605 Q1659 604 1658 602Z');
  const waterline=new Path2D(m?
    'M0 642 H682 L604 938 L552 941 Q558 915 553 878 C548 853 364 853 357 879 Q352 917 359 953 L0 976 Z':
    'M0 369 H1718 L1664 569 L1638 570 Q1643 546 1639 505 C1634 489 1473 489 1466 505 Q1463 555 1473 578 L0 648 Z');
  function onBook(x,y){
    return y>=by-1&&y<=foot(x)+12&&x>=spine(y)-3&&x<=(m?1069-.18*(y-by):2071-.193*(y-by))&&y>=by+max(0,(x-br)*.81);
  }
  function onCup(x,y){
    const u=abs((x-cx)/rim),v=(y-cy)/rim;
    return v>=-.28+.17*u*u&&v<(m?1.52:1.42)&&u<1.05-.58*ease((v-.45)/1.05);
  }
  function hit(t,x,y){
    for(let i=letters.length-1;i>=0;--i)
      if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:20};
    if(onBook(x,y))return {kind:'book'};
    if(onCup(x,y))return {kind:'cup'};
    if(hypot(x-sunX,y-sunY)<(m?61:44)&&y<sea[1]+4)return {kind:'sun'};
    if(y>=sea[1]&&y<=sill(x)&&x<spine(y))return {kind:'sea'};
    return {kind:'sky'};
  }
  const events=[],trail=[];
  let prev=null;
  function clear(){events.length=trail.length=0;prev=null;}
  function tap(t,x,y){
    const e={...hit(t,x,y),t,x,y};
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
  function air(t){
    const {k,p,phase}=wind(t);
    const f={t,p,k,phase,rise:ease(t/.65),dx:0,dy:0,gust:0,from:0,type:[],rings:[],book:0,flash:-1,sun:0,sunAge:0,cup:0,tea:0};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.4){trail.splice(n,1);continue;}
      const v=.45*ease(age/.13)*exp(-age*3.72);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],age=(t-e.t)/(m?1.12:1),{kind,i}=e;
      if(age<0)continue;
      if(age>3.6){events.splice(n,1);continue;}
      const held=ease(age/.15)*(1-ease((age-.32)/.74));
      if(kind==='letter'&&held)f.type.push([i,held]);
      if(kind==='book'&&held>f.book){f.book=held;f.flash=age;}
      const swell=ease(age/.225)*(1-ease((age-.37)/1.64));
      if(kind==='sun'&&swell>f.sun){f.sun=swell;f.sunAge=age;}
      if(kind==='cup'&&swell>f.cup){f.cup=swell;f.tea=age;}
      if(kind==='sky'&&swell>f.gust){f.gust=swell;f.from=e.x<sunX?1:-1;f.source=e.x;}
      if(kind==='sea'&&age<1.65&&f.rings.length<4){
        const z=clip((e.y-sea[1])/depth);
        f.rings.push({x:e.x,y:e.y,r:(m?377:258)*(.62+.53*z)*age/(1+.47*age),
          k:1/((m?.154:.134)+.165*z),amp:ease(age/.097)*(1-ease((age-.3)/1.35)),z});
      }
    }
    f.breeze=p+.37*hypot(f.dx,f.dy)+(m?1.85:1.38)*f.gust;
    f.push=f.dx+(m?1.55:1.16)*f.gust*f.from;
    f.flow=phase+.065*f.dy;
    f.sunlight=.44*sin(.63*t-.9)+.32*sin(.906*t+.03)+.22*sin(.34*t+1.42);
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
    return a;
  })();
  function noise(x,y){
    const u=floor(x),v=floor(y),p=x-u,q=y-v;
    const i=u&255,j=(u+1)&255,a=(v&255)<<8,b=((v+1)&255)<<8;
    return (1-q)*(field[a+i]*(1-p)+field[a+j]*p)+q*(field[b+i]*(1-p)+field[b+j]*p);
  }

  // Only this patch is sampled. The surface colour is the photograph with
  // the old hot highlights removed, including a margin behind the cup.
  const [,wy,ww,wh,us,vs,tw,th]=sea;
  const table=surface(tw,th,true);
  table.drawImage(sample,...(sample===detail?[us,vs,tw,th,0,0,tw,th]:[0,0,tw,th]));
  const water=table.getImageData(0,0,tw,th).data;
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
    const dx=(right-left)/W,dy=wh/H,rows=[];
    const px=new Float32Array(W),gain=new Float32Array(W),column=new Int32Array(W),alpha=new Float32Array(W);
    for(let i=0;i<W;i++){
      const X=px[i]=left+(i+.5)*dx;
      gain[i]=m?1:ease((X-36)/1260);
      const level=m?1:.13+.87*gain[i];
      const out=last?0:ease((X-right+seam)/seam);
      alpha[i]=level*(first?1:ease((X-left)/seam))*(1-out)/max(.0001,1-level*out);
      column[i]=min(tw-1,(X*tw/ww)|0)*4;
    }
    for(let j=0;j<H;j++){
      const y=(j+.5)*dy,z=y/depth;
      const v=depth*Math.log1p(2*z);
      rows.push({j,y:y+wy,z,v,
        // Foreshorten the far field more strongly along the view axis.
        sx:1/(.71+.54*z),fade:ease(y/(m?18:14)),color:(j+.5)*th/H-.5,
        span:(m?14:15)+(m?53:40)*z,
        end:min(W,ceil((spine(y+wy)-left+6)/dx)),
        peak:(m?1.04:1)*(.75+.25*ease(z*4)),
        move:(.46+z)*th/wh});
    }
    return f=>{
      const {breeze,push,sun,flow,rings}=f;
      const scale=(m?1:.87)*(.92+.21*breeze);
      let energy=0,count=0;
      for(const row of rows){
        const {j,y,z,v,sx,fade,color,span,end,peak,move}=row;
        const u=flow,scroll=push*(13+20*z),drift=u*.63;
        const a0=v/15.6-u*1.11+18;
        const a1=v/5.65-u*1.88+76;
        const a2=v/2.71-u*2.74+55;
        const a3=v/1.40-u*3.55+33;
        const lane=sunX-(m?5:2)*z+scroll*.38+span*.135*noise(a0*.54,drift*.63);
        const edge=(m?1.22:1.08)*sun*ease((f.sunAge+.1-.26*z)/.19);
        const spread=1/(span*(1+.121*breeze+.3*edge));
        const amp=(m?10.4:8.1)*(.66+.63*z)*scale;
        const crest=noise(17+u*.36,v/5.26-u*1.48);
        const hemi=peak*(.93+.049*breeze+.058*f.sunlight);
        const gap=clip(.64+crest*.37,.07,1);
        const ringY=rings.length?rings.filter(r=>abs(y-r.y)*r.k<r.r+78):rings;
        const hue=10*edge;
        let ptr=4*j*W;
        for(let i=0;i<end;i++,ptr+=4){
          const X=px[i];
          const D=X-lane,x=(X-sunX-scroll)*sx;
          const far=gain[i];
          const A=noise(124+x/69-drift,a0+x*.0011);
          const B=noise(42+x/26+drift*1.4,a1+A*.49);
          const C=noise(71+x/11.1-drift*2,a2+B*.52+A*.34);
          const cap=noise(17+x/5.4+drift*1.53,v/2.1-u*2.64+B*.6+C*.33);
          const swell=.48*A+.51*B+.44*C+.29*cap;
          // Interpolate the original, softly focused diffuse component along
          // each wave normal. The straight horizon is outside the displacement.
          const sy=clip(color+move*(A*2.9+B*1.58+f.dy*6)*(.68+.32*breeze),0,th-1.001);
          const iy=sy|0,fy=sy-iy;
          const src=iy*tw*4+column[i],dst=src+4*tw;
          let shine=0,ring=0;
          if(ringY.length){
            for(let l=0;l<ringY.length;l++){
              const r=ringY[l],ex=X-r.x;
              if(abs(ex)>r.r+78)continue;
              const ey=(y-r.y)*r.k*(1-clip((y-r.y)/depth,-.25,.25)*.58);
              const dist=sqrt(ex*ex+ey*ey);
              const wave=(dist-r.r+13*C+12*B+7*A)/(17+10*r.z);
              const envelope=1/(1+wave*wave*.72);
              if(envelope>.016){
                const ripple=cos(2.1*wave)*envelope;
                ring+=r.amp*(m?1.95:1.75)*ripple*clip(.5+.85*B+.8*C+.45*cap,0,1.9);
                if(dist<r.r+20)shine+=r.amp*max(0,.62*C+.3*B-.3)*.55*ease((r.r+20-dist)/39);
              }
            }
          }
          const dist=abs(D*spread);
          if(dist<3.6){
            const fine=noise(x/5.2+u*1.55+32,a3+.4*B+.48*C);
            // A narrow range of surface normals catches the sun. Broad
            // lobes merge in the lens, finer ones split along the crests.
            const small=noise(x/6.7-u*.85+40,v/1.74+u*1.85+A*.53+B*.31);
            const spray=noise(x/3.67+u*.4,v/1.13-u*3.24+.32*B);
            const slope=.07*A+.15*B+.30*C+.46*fine+.42*small+.47*spray+.4*crest;
            const offset=abs(D*spread-.16*B-.11*C-.08*push+.68*ring);
            const glimmer=1/(1+offset*offset);
            const lobe=clip(.424+.48*slope+.17*edge-.48*offset*offset+.008*breeze);
            // The least focused facets retain a soft amber edge and
            // resolve into finer, brighter facets as they approach.
            const spec=lobe*lobe*(3-2*lobe)*clip(.97+.135*spray+.061*fine,.58,1.18);
            shine+=ease((3.8-dist)/1.7)*(glimmer*(.11+.12*edge)+(.88+.14*edge)*spec*(.55+.45*gap))*hemi;
            if(z>.68 && dist<.87){energy+=shine;count++;}
          }
          // Signed light gives both the warm leading edge and the shaded
          // trough. The nipped shoulder keeps detail in the hottest areas.
          const shade=swell*amp*(far+1.5*abs(ring))+ring*30+max(0,ring)*10;
          shine=clip(shine*(1-.3*max(0,-ring))+.62*max(0,ring)/(1+(dist*.42)**4),0,1.48);
          const red=water[src]+(water[dst]-water[src])*fy+shade;
          const green=water[src+1]+(water[dst+1]-water[src+1])*fy+shade*.91;
          const blue=water[src+2]+(water[dst+2]-water[src+2])*fy+shade*.78;
          const amber=clip(shine*2.13),hot=clip((shine-.33)*1.41);
          const white=clip((shine-.71)*1.63);
          data[ptr]=red+(255-red)*amber+5*hot;
          data[ptr+1]=green+(169-green)*amber+62*hot+16*white+hue*amber;
          data[ptr+2]=blue+(102-blue)*amber*.78+50*hot+49*white+14*edge*hot;
          data[ptr+3]=255*fade*(ring&&far<.85?min(1,alpha[i]*(1+abs(ring))):alpha[i]);
        }
      }
      ctx.putImageData(frame,0,0);
      g.save();
      g.clip(waterline);
      g.globalAlpha=f.rise;
      g.drawImage(ctx.canvas,left,wy,right-left,wh);
      g.restore();
      if(high)f.returned=count?energy/count:0;
    };
  }
  // Sample most finely under the sun. Atmospheric haze behind the headline
  // has very little spatial detail, so these bands can be much coarser.
  function seaPass(q){
    const part=(a,b,u,v,hi=false)=>ocean(a,b,ceil(u*q),ceil(v*q),hi);
    const planes=m?[part(0,348,130,200,true),part(348,692,90,140)]:
      [part(0,835,42,40),part(835,1181,48,69),part(1181,1547,129,137,true),part(1547,1728,32,69)];
    return f=>{for(const plane of planes)plane(f);};
  }
  const fineWater=seaPass(1),coarseWater=seaPass(.71);

  // The disk never moves. Only change the exposure of the peach sky,
  // with a small, warmer inner corona when the sun is touched.
  const halo=surface(536,316);
  halo.scale(1,.7);
  const aureole=halo.createRadialGradient(268,226,8,268,226,243);
  aureole.addColorStop(0,'#ffd4a8');
  aureole.addColorStop(.15,'#ffac7bd4');
  aureole.addColorStop(.44,'#ff92385c');
  aureole.addColorStop(.80,'#ff92220b');
  aureole.addColorStop(1,'#ff8f2a00');
  halo.fillStyle=aureole;halo.fillRect(0,0,536,452);
  // Fade the open-sky response out well before the horizon, the timber
  // and the top edge of the notebook. Keep the light off the type.
  const aw=ceil(w/9),ah=ceil(wy/9),airMask=surface(aw,ah),litSky=surface(aw,ah);
  const skyAlpha=airMask.createImageData(aw,ah);
  for(let j=0;j<ah;j++)for(let i=0;i<aw;i++){
    const x=(i+.5)*w/aw,y=(j+.5)*wy/ah;
    const free=min((m?980:1971)-x,wy-y,max(by-y,spine(y)-x));
    skyAlpha.data[(j*aw+i)*4+3]=255*ease((free-10)/91);
  }
  airMask.putImageData(skyAlpha,0,0);
  function dawn(f){
    g.save();
    g.globalCompositeOperation='lighter';
    g.globalAlpha=f.rise*(.046+.043*f.sunlight)+(m?.30:.24)*f.sun;
    g.drawImage(halo.canvas,sunX-268,sunY-158);
    if(f.sun){
      g.globalAlpha=f.sun*(m?.193:.142);
      g.drawImage(halo.canvas,sunX-98,sunY-65,196,130);
    }
    if(f.gust){
      // A very soft moving shaft across the sky, directed by the gesture.
      const u=clip(f.source,.08*w,.87*w)+f.from*f.gust*38;
      const width=m?690:1014;
      g.globalAlpha=f.gust*(m?.099:.087);
      const windLight=litSky.createLinearGradient((u-width)*aw/w,0,(u+width)*aw/w,ah*.63);
      windLight.addColorStop(0,'#ffd8a400');
      windLight.addColorStop(.22,'#ffc08d49');
      windLight.addColorStop(.48,'#ffda9dc2');
      windLight.addColorStop(.81,'#ffd89c18');
      windLight.addColorStop(1,'#ffe6a500');
      litSky.globalCompositeOperation='source-over';
      litSky.clearRect(0,0,aw,ah);
      litSky.fillStyle=windLight;litSky.fillRect(0,0,aw,ah);
      litSky.globalCompositeOperation='destination-in';litSky.drawImage(airMask.canvas,0,0);
      g.drawImage(litSky.canvas,0,0,w,wy);
    }
    g.restore();
  }
  // Map each receiving plane once. The glass stop, the flat sill and its
  // front edge see the same water under very different angles. The occlusion
  // at the base of the cup and at the back of the book always remains fixed.
  function receiver(x,y,width,height,cols,rows,locate){
    const a=surface(cols,rows),pixels=a.createImageData(cols,rows),out=pixels.data;
    const grid=[];
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const X=x+(i+.5)*width/cols,Y=y+(j+.5)*height/rows;
      const point=locate(X,Y);
      if(point&&point[2]>.005)grid.push(4*(j*cols+i),...point);
    }
    const lut=new Float32Array(grid);
    return (f,gain)=>{
      const t=f.flow,wind=.79+.18*f.breeze;
      for(let i=0;i<lut.length;i+=4){
        const ptr=lut[i],u=lut[i+1]-.38*f.push,v=lut[i+2];
        const a=noise(u-t*.39,v-t*1.26);
        const b=noise(2.53*u+t*.53,2.18*v-2.14*t+.33*a);
        const br=(gain+wind*(.65*a+.52*b))*lut[i+3]*f.rise;
        const up=br>0;
        out[ptr]=up?255:103;out[ptr+1]=up?231:45;out[ptr+2]=up?168:21;
        out[ptr+3]=min(92,abs(br)*(up?1.13:.77));
      }
      a.putImageData(pixels,0,0);g.drawImage(a.canvas,x,y,width,height);
    };
  }
  const ledge=receiver(...(m?[0,930,443,262,73,59]:[790,563,772,161,94,42]),(x,y)=>{
    const r=y-sill(x);
    if(r<3)return;
    const d=x-sunX-(m?.17:.06)*r;
    const stop=m?44:40,fold=m?202:139;
    const light=(m?355:1467)+ease((r-stop+14)/40)*(m?47:39);
    const taper=ease((light-x)/32)*ease(r/12);
    const weight=1/(1+(d/(m?156:177))**2);
    const diffuse=m?1:ease((x-795)/260);
    const gain=taper*diffuse*weight*(r<stop?19:r<fold?35:10);
    const z=r<stop?r*.021:r<fold?(r-stop)*.061+.85:10-(r-fold)*.024;
    return [d*.012,z,gain];
  });
  // Thin highlights wrap the exposed paper block and the rounded cloth
  // spine. Exclude the registration of the foil as well as all contacts.
  const binding=receiver(...(m?[572,512,496,512,83,65]:[1646,187,440,444,78,64]),(x,y)=>{
    const spineDist=x-spine(y),end=foot(x)-y;
    const page=x-(m?1045-.19*(y-530):2047-.198*(y-214));
    const occlusion=ease((end-13)/28)*ease((y-by-35)/63);
    const cloth=ease((spineDist-2)/8)*ease((29-spineDist)/23);
    const paper=ease((page-1)/6)*ease(((m?17:14)-page)/4);
    return [spineDist*.026,2+(y-by)*.019+spineDist*.006,(19*paper+14*cloth)*occlusion];
  });
  const jamb=receiver(...(m?[978,0,144,1038,23,85]:[1972,0,200,651,33,66]),(x,y)=>{
    const pocket=m?1065:2067;
    const fade=max(ease((by-6-y)/80),ease((x-pocket-7)/40))*ease((bb-y)/50);
    const d=x-(m?982:1972);
    const face=m?x<1036:x<2028;
    const corner=m?x>1093:x>2116;
    const z=face?d*.02:corner?2-d*.016:-d*.028;
    return [z+3,y*.011+z*.41,fade*ease(d/15)*(face?6:corner?10:17)];
  });
  function bounce(f){
    // Integrated radiance from the front part of the moving path.
    const gain=clip((f.returned-.31)*3.1,-.83,1.1)+.63*f.sun+.1*f.sunlight;
    ledge(f,gain);binding(f,gain);jamb(f,gain);
  }

  // The dark tea seen through the foreshortened opening. Only a few pixels
  // are exposed in the desktop photograph. Its near lip always stays in front.
  const liquid=new Path2D(m?
    'M380 890 Q401 879 453 879 Q504 879 530 890 Q505 898 454 898 Q403 898 380 890Z':
    'M1502 512 Q1551 508 1604 512 Q1553 516 1502 512Z');
  // The reflected white lip breaks up over the moving liquid. A darkening
  // trough precedes the narrow, backlit side of each crest.
  const pool=surface(166,24),sampleTea=pool.createImageData(166,24);
  function ripple(f){
    const a=f.tea,arr=sampleTea.data;
    const stretch=m?5.85:13.5;
    for(let j=0;j<24;j++)for(let i=0;i<166;i++){
      const p=(j*166+i)*4,x=i-82.5,y=(j-11.5)*stretch;
      const d=sqrt(x*x+y*y)+1.8*noise(x/19+10,y/37+a*4);
      let l=0;
      for(let n=0;n<2;n++){
        const t=(a-.19*n)/.81;
        if(t<=0||t>=1)continue;
        const q=(d-(m?86:56)*sqrt(t))/(m?4.4:6.1);
        const side=.59+.27*y/(d+5)-.22*x/(d+5);
        l+=ease(t*8)*(1-ease((t-.31)/.69))*(1-n*.34)*
          (side/(1+q*q)-.5/(1+(q+1.68)*(q+1.68)));
      }
      arr[p]=l>0?255:62;arr[p+1]=l>0?216:25;arr[p+2]=l>0?136:4;
      arr[p+3]=min(213,abs(l)*f.cup*316);
    }
    pool.putImageData(sampleTea,0,0);
    g.save();g.clip(liquid);
    g.globalAlpha=.32*f.cup;g.fillStyle='#a94b0b';
    g.fillRect(cx-rim,cy-13,rim*2,32);
    g.globalAlpha=1;g.drawImage(pool.canvas,cx-83,cy-(m?11:12));
    g.restore();
  }
  // Density through two sheets of buoyant air. Small ridges form where
  // neighbouring layers fold over each other. The flow is sampled at a
  // progressively earlier time with height, so a gust trails behind the tea.
  function plume(W,H){
    const ctx=surface(W,H),frame=ctx.createImageData(W,H),out=frame.data;
    const height=m?265:208,width=m?314:276;
    for(let i=0;i<out.length;i+=4){out[i]=255;out[i+1]=248;out[i+2]=229;}
    return f=>{
      const {flow,t,breeze,cup,push,rise}=f;
      const a=m?1.29:1.05;
      for(let j=0;j<H;j++){
        const v=1-(j+.5)/H;
        const age=flow*1.38-v*3.14;
        const s1=noise(2.7+age*.67,15+v*1.3);
        const s2=noise(21+age*.98,3.3+v*7.91);
        const shove=push*(m?71:52)*v;
        const offset=v*((.69+.48*breeze)*(s1*34+s2*23)+11*sin(age*1.14)+24)+shove;
        const puff=cup*(.38+.65*ease((f.tea*2.6+.12-v)*3));
        const spread=1+(.06+.4*v)*puff+.092*breeze;
        const alpha=rise*ease(v*13+.24)*(1-ease((v-.04-.05*breeze-.14*puff)/.81))*
          (.92+.23*breeze+.66*puff)*a;
        const turbulence=7+v*33+3*puff;
        const lift=v*14-flow*3.95;
        const boundary=clip((spine(cy-v*height)-cx)-24,0,width/2-2);
        for(let i=0;i<W;i++){
          const pos=((i+.5)/W-.5)*width;
          let ptr=(j*W+i)*4+3;
          if(alpha<.001||pos>boundary||pos< -width*.49||abs(pos-offset)>(73+v*50)*spread){out[ptr]=0;continue;}
          const dx=(pos-offset)/spread;
          const n=noise(dx*.052+3.1,lift*.67);
          const q=noise(dx*.101+11-1.4*n,lift*1.23+.42*n);
          const r=noise(dx*.163+10+q*.41,lift*2.59+.56*n);
          const bend=(n+.53*q+.22*r)*turbulence;
          const X=dx+bend;
          const u=(X+14+s2*10)/(5.6+v*20);
          const z=(X-14-n*10-5*s1)/(5.2+v*24);
          const l=1/(1+u*u),right=1/(1+z*z);
          const fold=clip(.94+.37*q+.3*r+.25*n,.26,1.52);
          const curl=(X+27+15*s1)/(5.6+v*21);
          const thin=l*(.98+.22*s1)+right*(.7+.32*s2)+puff*.45/(1+curl*curl);
          const mist=1/(1+(X/(26+v*21))**2);
          const side=ease((width*.49-abs(pos))/31)*ease((boundary-pos)/23)*
            ease((73+v*50-abs(dx))/32)*ease((1-v)/.21);
          const density=alpha*side*(thin*(m?98:90)*fold+mist*(26+3*puff));
          out[ptr]=density/(1+density/(180+42*puff));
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
    const d=p*(m?14:8.4),u=d*.56/boardWidth,v=d/boardWidth;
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
  function reflection(f){
    if(f.book<=0)return;
    g.save();hinge(f.book);
    g.globalCompositeOperation='lighter';g.globalAlpha=f.book*(m?.31:.23);
    g.drawImage(cloth.canvas,bx,by);
    g.globalCompositeOperation='source-over';
    const center=fw*(1.14-1.52*ease(f.flash/.69));
    const grad=glint.createLinearGradient(center-74,0,center+49,45);
    grad.addColorStop(0,'#a16122');grad.addColorStop(.19,'#c78e3d');grad.addColorStop(.48,'#fffde4');
    grad.addColorStop(.64,'#fff6bc');grad.addColorStop(.94,'#aa6e23');grad.addColorStop(1,'#a16c32');
    glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
    g.globalAlpha=f.book*(m?.93:.84);g.drawImage(glint.canvas,fx,fy);g.restore();
  }
  function typography(f){
    g.drawImage(print.canvas,ix,iy);
    for(const [i,v] of f.type){
      const mat=i<14?black:burnish;
      g.globalAlpha=v*(m?.99:.88);
      for(const [x,y,r,b] of (parts[i]||[i===20?line:letters[i]]))
        g.drawImage(mat,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  function draw(t,q=1){
    g.drawImage(photo,0,0,w,h);
    if(!t&&!events.length)return;
    const f=air(t);
    dawn(f);
    (q<.7?coarseWater:fineWater)(f);
    bounce(f);
    board(f);
    tea(f,q);
    reflection(f);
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
    '<button type="button" class="bhnw-branch" aria-label="바닷바람 일으키기"></button>'+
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[638,313]:[1528,192]));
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
