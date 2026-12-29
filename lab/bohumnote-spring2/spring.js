/* 보험노트 | 봄 실사 · 벚꽃 아래 벤치 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"line":[711,495,1200,506],"foil":[1562,285,0,293,219,123],"ext":[677,293,460,72],"main":[1129,0,0,473,413,256],"small":[1536,0,419,473,184,101],"garden":[833,0,1339,521,225,293,446,174],"petals":[[1300,579,1339,606,609,473,97,61,712,473],[1610,640,1654,670,815,473,104,67,925,473],[1338,534,1372,556,1035,473,86,51,0,735],[1494,630,1529,650,92,735,87,47,185,735],[1916,661,1956,684,278,735,101,52,385,735]]};
const mobile={"w":1122,"h":1192,"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"line":[40,442,575,451],"foil":[506,616,0,408,295,152],"ext":null,"main":[772,0,0,575,350,363],"small":[865,0,356,575,242,107],"garden":[666,0,456,484,301,408,152,161],"petals":[[246,973,292,1004,604,575,103,68,0,944],[585,1056,636,1090,109,944,110,74,225,944],[284,898,322,924,341,944,93,58,440,944],[456,1040,492,1062,539,944,90,51,635,944],[929,1084,976,1112,0,1024,105,63,111,1024]]};
// The WebP is the reference exposure for every stationary surface.
function compose(c,photo,detail,sample=photo) {
  const {w,h,ink,letters,parts,line,foil,garden,main,small,petals}=c;
  const m=h>w,[fx,fy,fs,ft,fw,fh]=foil,[ix,iy,iw,ih]=ink;
  const {sin,cos,hypot,abs,min,max,ceil,floor,exp,PI}=Math;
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
  const black=stamp(0,0,iw,ih,'#000105'),burnish=stamp(0,0,iw,ih,'#4a1b04');
  const metal=stamp(fs,ft,fw,fh),glint=surface(fw,fh);
  const print=surface(iw,ih);
  print.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  print.globalCompositeOperation='destination-in';print.drawImage(black,0,0);
  const cover=new Path2D(m?
    'M400 1003 L502 502 Q504 491 520 491 L833 491 L835 489 L853 489 L853 491 L870 492 Q893 492 891 515 L828 1022 Q825 1044 803 1044 L760 1043 L757 1040 L418 1010 Q403 1009 400 1003Z':
    'M1472 605 L1553 198 Q1556 187 1567 187 L1812 187 L1814 185 L1832 185 L1832 187 L1841 188 Q1867 188 1864 210 L1803 619 Q1801 637 1780 638 L1748 636 L1745 633 L1485 611 Q1475 610 1472 605Z');
  const [bx,by,br,bb]=m?[399,488,894,1047]:[1471,184,1867,641];
  const boardWidth=m?386:308, slope=m?.202:.199;
  const spine=y=>(m?504:1555)-slope*(y-by);
  const foot=x=>m?1007+.086*(x-400):608+.086*(x-1472);
  const topEdge=x=>m?491-.344*(x-844):187-.371*(x-1785);
  const farEdge=x=>m?858-.011*x:534-.031*(x-984);
  function onBook(x,y){
    if(y<by-3||y>foot(x)+9)return false;
    return x>spine(y)-1&&x<(m?924-.126*(y-494):1893-.14*(y-187)) && y>by+max(0,(x-br)*.91);
  }
  const isWood=(x,y)=>x>(m?850:1790)&&y>topEdge(x)||y>farEdge(x)&&x>(m?8:980);
  // Uneven intervals and strengths, evaluable directly at any point in time.
  const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
  const start=n=>6.85*n+.19+(n?(hash(n+10)-.5)*2.78:0);
  const strength=n=>n?.64+.42*hash(n+42):1;
  function wind(t){
    let k=floor(t/6.85);
    while(start(k)>t)--k;
    while(start(k+1)<=t)++k;
    const a=t-start(k),p=strength(k)*ease(a/.86)*(1-ease((a-.91)/2.75));
    return {k,a,p};
  }
  let events=[],trail=[],prev,rests=[],pending=[],serial=0;
  const lifted=new Map(),skipped=new Set();
  const maxAir=m?4:5;
  function clear(){events.length=trail.length=pending.length=rests.length=serial=0;prev=null;lifted.clear();skipped.clear();}
  function hit(t,x,y){
    for(let i=letters.length-1;i>=0;--i)
      if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:20};
    let pick=null,d=1e6;
    const close=(u,v,s,p)=>{
      const a=hypot(x-u,(y-v)*1.23);
      if(a<d&&a<s){d=a;pick=p;}
    };
    for(let i=0;i<petals.length;i++){
      const r=resting(t,i);
      close(r.x,r.y,m?52:38,{kind:'petal',i});
    }
    for(const r of free(t))if(r.landed&&!skipped.has(r.id))close(r.x,r.y,m?43:33,{kind:'petal',seed:r.id});
    if(pick)return pick;
    if(onBook(x,y))return {kind:'book'};
    const upper=m?x>871&&y<106:x>1532&&x<1739&&y<104;
    const spray=m?((x-951)/192)**2+((y-241)/146)**2<1||x>1053&&y<221||x>854&&x<978&&y>87&&y<185:
      (x>1111&&x<1469&&y<149||((x-1348)/144)**2+((y-143)/123)**2<1||x>1400&&x<1540&&y<1570-x);
    if(upper||spray)return {kind:'blossom',upper,tip:x<(m?904:1239)};
    return {kind:isWood(x,y)?'bench':'sky'};
  }
  function tap(t,x,y){
    const e={...hit(t,x,y),t,x,y,id:++serial};
    if(events.length>=30)events.shift();
    events.push(e);
    if(e.kind==='petal'){
      if(e.i!=null)lift(t,e.i,true);
      else lifted.set(e.seed,t);
    }
    if(e.kind==='blossom'){
      // Reserve short bursts. A new touch cannot add an unbounded shower.
      for(let j=0;j<4;j++){
        const when=t+.02+.11*j;
        if(occupied(when)<maxAir)pending.push({t:when,id:100000+e.id*7+j,u:x,v:y,j});
      }
    }
    if(e.kind==='bench'||e.kind==='sky'){
      const order=petals.map((p,i)=>[i,hypot(x-p[2],y-p[3])]).sort((a,b)=>a[1]-b[1]);
      for(let j=0;j<2;j++)if(occupied(t+.09*j)<maxAir)lift(t+.09*j,order[j][0],false);
    }
    return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.42)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1.2)return;
    const mag=clip(l/max(.017,t-last.t)/1580,.04,1)*(touch?1.45:1);
    if(trail.length>=20)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
  }
  function air(t){
    const {a,k,p}=wind(t);
    const f={t,a,k,p,rise:ease(t/.52),dx:0,dy:0,push:0,where:null,type:[],book:0,flash:-1,press:0,tip:0,upper:0};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.32){trail.splice(n,1);continue;}
      const v=.36*ease(age/.15)*exp(-age*3.73);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=clip(f.dx,-1,1);f.dy=clip(f.dy,-1,1);
    f.push=.44*hypot(f.dx,f.dy);
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],age=(t-e.t)/(m?1.17:1),{kind,i}=e;
      if(age<0)continue;
      if(age>3.6){events.splice(n,1);continue;}
      const held=ease(age/.15)*(1-ease((age-.32)/.72));
      if(kind==='letter'&&held)f.type.push([i,held]);
      if(kind==='book'&&held>f.book){f.book=held;f.flash=age;}
      if(kind==='blossom'){
        const spring=1.4*ease(age/.225)*(1-ease((age-.3)/.56))-
          .31*ease((age-.52)/.26)*sin((age-.54)*7)*exp(-max(0,age-.78)*2.43);
        const group=e.upper?'upper':e.tip?'tip':'press';
        if(abs(f[group])<abs(spring))f[group]=spring;
      }
      const broad=kind==='bench'||kind==='sky';
      const puff=ease(age/.28)*(1-ease((age-.34)/1.89))*(broad?1:kind==='blossom'?.86:kind==='petal'?.34:0);
      if(puff>f.push){f.push=puff;f.where=broad||kind==='blossom'?e:null;}
    }
    // Shared flow, with a slow deflection, a delayed recovery, and smaller
    // secondary oscillations. Every tree joint has its own lever arm.
    const phase=1.88*t+.31*sin(.736*t)+.25*sin(.399*t);
    f.flow=f.rise*(.39*sin(phase)+.22*sin(1.12*t+.54)+.126*sin(2.52*t-1.3)
      +p*(.73*cos(1.93*(a-.92))+.23*sin(3.53*a-1.57)));
    f.force=(f.where?(m?1.22:1):.5)*f.push;
    return f;
  }

  // The photographed flowers pivot on the joint at the fork. A short
  // continuation is visible only when the upper edge drops into the frame.
  function cut([x,y,u,v,W,H],extra=0){
    const a=surface(W,H+extra);
    a.drawImage(detail,u,v,W,H,0,extra,W,H);
    a.globalCompositeOperation='source-in';
    a.drawImage(photo,x,y,W,H,0,extra,W,H);
    if(extra){
      a.globalCompositeOperation='source-over';
      a.drawImage(detail,...c.ext,1100-x,extra-72,460,72);
    }
    return {canvas:a.canvas,x,y:y-extra};
  }
  const root=cut(main,m?0:72),crown=cut(small);
  const joint=m?[1114,0]:[1527,-6], side=m?[906,203]:[1266,47];
  const gate=new Path2D(m?
    'M715 18 L1002 65 L1002 134 L980 139 L964 161 L949 169 L946 185 L919 190 L911 206 L917 217 L890 218 L889 244 L897 256 L888 271 L900 307 L838 375 L717 344 Z':
    'M1050 -100 H1271 L1273 14 L1288 34 L1280 55 L1263 75 L1241 75 L1222 116 L1240 168 L1100 166 Z');
  function divide(original){
    const {x,y,canvas}=original;
    const sub=surface(canvas.width,canvas.height);sub.translate(-x,-y);
    sub.clip(gate);sub.drawImage(canvas,x,y);
    const a=canvas.getContext('2d');a.save();a.translate(-x,-y);
    a.globalCompositeOperation='destination-out';a.fill(gate);a.restore();
    return {canvas:sub.canvas,x,y};
  }
  const tip=divide(root);
  function swivel(x,y,angle){
    g.translate(x,y);g.rotate(angle);g.translate(-x,-y);
  }
  const drawPiece=obj=>g.drawImage(obj.canvas,obj.x,obj.y);
  // Two farther sprays in the defocused margin. Follow the actual lens
  // blur. The masks taper before they reach the text, board or bench.
  function distant(x,y,W,H){
    const a=surface(W,H);
    a.drawImage(photo,x,y,W,H,0,0,W,H);
    a.globalCompositeOperation='destination-in';
    for(const [dx,dy] of [[W,0],[0,H]]){
      const edge=a.createLinearGradient(0,0,dx,dy);
      edge.addColorStop(0,'transparent');edge.addColorStop(.22,'black');
      edge.addColorStop(.74,'black');edge.addColorStop(1,'transparent');
      a.fillStyle=edge;a.fillRect(0,0,W,H);
    }
    return {x,y,canvas:a.canvas};
  }
  const vista=m?[distant(0,464,403,370),distant(134,490,279,320)]:
    [distant(75,510,615,214),distant(484,514,464,210)];
  const [gx,gy,gw,gh,gu,gv,gWidth,gHeight]=garden;
  const soft=surface(gw,gh);
  soft.imageSmoothingQuality='high';
  soft.drawImage(detail,gu,gv,gWidth,gHeight,0,0,gw,gh);
  function orchard(x,y,W,H){
    const b=surface(W,H);
    b.drawImage(soft.canvas,gx-x,gy-y);
    b.globalCompositeOperation='destination-in';
    const grad=b.createLinearGradient(0,0,W,H*.4);
    grad.addColorStop(0,'transparent');grad.addColorStop(.31,'#000');
    grad.addColorStop(.69,'#000');grad.addColorStop(1,'transparent');
    b.fillStyle=grad;b.fillRect(0,0,W,H);
    return {canvas:b.canvas,x,y};
  }
  const far=m?orchard(722,0,378,480):orchard(925,0,603,518);
  function flowers(f){
    const {t,flow,force,p,rise}=f;
    const zone=f.where?.kind==='sky'?1:0;
    const breeze=rise*(.62+.37*p+.95*force);
    const drift=breeze*(6*sin(.77*t)+2.5*sin(1.296*t-.82))-force*(6+11*zone)+4*f.dx;
    const dy=breeze*(3.9*sin(.873*t-.68)+2.3*sin(1.35*t))+3*f.dy;
    const a=(m?-.064:.076)*flow+(m?-.095:.085)*force-.034*f.dx-.022*f.dy;
    const bend=clip(a-(m?.126:.098)*(f.press+.63*f.tip+.33*f.upper),m?-.159:-.122,m?.039:.114);
    g.save();
    // Reuse the filled-in silhouette below the moving sky so an edge at the
    // very top or right can never uncover the original, stationary branch.
    g.drawImage(soft.canvas,gx,gy);
    g.drawImage(soft.canvas,gx+drift*.73,gy+dy*.73);
    g.drawImage(far.canvas,far.x+drift*.64+4*breeze*sin(1.04*t+1.4),far.y-dy*.58);
    for(let i=0;i<vista.length;i++){
      const o=vista[i],u=zone*force*(i?21:36);
      g.drawImage(o.canvas,o.x+7*breeze*sin(.91*t+1.59*i)-u,o.y+5*breeze*sin(t*1.13+2.9*i)+.17*u);
    }
    g.restore();
    g.save();
    g.save();
    const tilt=(.046*sin(1.44*t+.74)+.017*sin(t*2.27))*rise*(.58+.64*p)+.04*force-.104*f.upper;
    // Clusters entering at the top pivot about the outside of their crop.
    const inset=m?1048:1627;
    g.translate(-(m?19:11)*f.upper, -(m?120:92)*abs(tilt));
    swivel(inset,0,tilt);
    drawPiece(crown);g.restore();
    g.translate((m?2:4)*f.dx,m?-12*abs(bend):6*f.press+4*f.tip+2*f.dy);
    swivel(...joint,bend);
    drawPiece(root);
    swivel(...side,rise*(.037*sin(2.31*t-.64)+.013*cos(1.58*t))*(.86+.64*p)+(m?-.022:.042)*force-(m?.146:.104)*f.tip);
    drawPiece(tip);
    g.restore();
  }
  // Two overlapping screens of leaf clusters. Each ellipse is an optical
  // density kernel, never drawn in the scene. Soft shoulders make a penumbra.
  function canopy(seed){
    const grid=new Float32Array(512*512);
    const random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
    for(let b=0;b<457;b++){
      const x=random()*512,y=random()*512,a=random()*6.28;
      const count=3+floor(random()*5);
      for(let k=0;k<count;k++){
        const angle=a+1.257*k+(random()-.5)*.63;
        const X=x+(random()-.5)*36,Y=y+(random()-.5)*34;
        const length=7+random()*8,width=length*(.49+random()*.34);
        const u=cos(angle),v=sin(angle),power=.44+random()*.67;
        for(let j=max(0,floor(Y-length));j<min(512,Y+length);j++)
          for(let i=max(0,floor(X-length));i<min(512,X+length);i++){
            const p=((i-X)*u+(j-Y)*v)/length,q=((j-Y)*u-(i-X)*v)/width;
            const d=1-p*p-q*q;
            if(d>0)grid[i+(j<<9)]+=d*d*power;
          }
      }
    }
    // Smooth interstices at the scale of the solar disc.
    const tmp=new Float32Array(grid.length);
    for(let n=0;n<2;n++){
      for(let i=1;i<grid.length-1;i++)tmp[i]=.25*(grid[i-1]+grid[i+1])+.5*grid[i];
      for(let i=512;i<grid.length-512;i++)grid[i]=.25*(tmp[i-512]+tmp[i+512])+.5*tmp[i];
    }
    return grid;
  }
  const near=canopy(6927),farCanopy=canopy(43237);
  function density(a,x,y){
    const i=x|0,j=y|0,n=i+(j<<9),dx=x-i,dy=y-j;
    return (a[n]*(1-dx)+a[n+1]*dx)*(1-dy)+(a[n+512]*(1-dx)+a[n+513]*dx)*dy;
  }
  const motions=new Float32Array(4*128);
  function branches(f){
    const {t,p,flow,force,dx,dy}=f;
    for(let i=0;i<128;i++){
      const a=i*.51,b=i*.84, s=1.14*t+.26*sin(t*.639+a);
      const q=(3.25+4.6*p)*(1+.24*sin(a+.813*t));
      motions[4*i]=q*(sin(s+a)+.41*sin(1.78*t-b))+flow*4.6+(7+3*cos(a))*force-5*dx;
      motions[4*i+1]=q*(.84*cos(1.25*t-a)+.41*sin(b+t*.78))+flow*4.4+(4+3*sin(b))*force-4.6*dy;
      motions[4*i+2]=(2.16+3.6*p)*(sin(t*1.39+.5*b)+.37*cos(2.14*t+a))-flow*5-(5+sin(b))*force-3.2*dx;
      motions[4*i+3]=(2.4+2.85*p)*cos(t*.837+b+.44*sin(t))+flow*3+(4.8+cos(a))*force+2*dy;
    }
  }
  const motion=(i,r)=>motions[i]+r*(motions[i+4]-motions[i]);
  // Project changing occlusion into the planes of the seat, upright slats,
  // tilted board and rounded hinge. The wood grain never moves. A separate
  // sample of diffuse exposure allows the existing pools of sun to change size.
  function lightGrid(sx,sy){
    const W=ceil(w/sx),H=ceil(h/sy),n=W*H;
    const map=surface(W,H),image=map.createImageData(W,H),rgba=image.data;
    const tmp=surface(W,H,true);tmp.imageSmoothingQuality='high';
    tmp.drawImage(sample,0,0,W,H);
    let film;
    try{film=tmp.getImageData(0,0,W,H).data;}catch{}
    const U=new Float32Array(n),V=new Float32Array(n),part=new Uint8Array(n);
    const X=new Float32Array(n),Y=new Float32Array(n),amp=new Float32Array(n);
    const index=new Uint32Array(n),branch=new Uint16Array(n),blend=new Float32Array(n);
    const before=new Int16Array(n),after=new Int16Array(n),grain=new Float32Array(n),zone=new Uint8Array(n),lum=new Float32Array(n);
    let count=0;
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const l=j*W+i,k=4*l,x=(i+.5)*w/W,y=(j+.5)*h/H,L=film?film[k+1]:154;
      let kind=0,gain=0,d=0,z=0;
      const ox=x-(m?643:1650),end=foot(x),back=m?1014+.293*(x-859):636+.229*(x-1816);
      if(onBook(x,y)){
        const cross=x-spine(y),edge=boardWidth+(y-by)*.064;
        kind=cross>edge?4:3;
        d=0;z=end-y;
        const fold=.74+.24*ease(cross/31)-.36*ease((cross-edge+50)/14);
        gain=fold*ease((end-y-6)/31)*ease((x-spine(y)+3)/13);
        if(kind===4)gain*=.55;
        // Foil and its short rule stay legible even at the lightest phase.
        if(inBox(x,y,[fx,fy,fx+fw,fy+fh],1)&&L>86)gain*=.33;
        z+=8*ease((26-cross)/24)+.13*z;
      }else if(y>=topEdge(x)&&y<back&&x>(m?850:1790)){
        kind=2;
        const u=x-w;
        const a=m?645-.143*u:272-.142*u,b=m?853+.023*u:489+.038*u;
        const gap=min(abs(y-a),abs(y-b));
        z=(back-y)*.94+9*ease((16-gap)/11)+(y<a?24:y<b?12:0);
        gain=ease((y-topEdge(x))/12)*ease((gap-4)/14)*ease((back-y)/18);
        gain*=ease((L-38)/68);
      }else if(y>=farEdge(x)&&x>(m?10:980)){
        kind=1;
        d=y-end;
        gain=(.77+.23*ease((y-farEdge(x))/76))*ease((y-farEdge(x))/11);
        const edge=m?12+.215*(y-881):978+.595*(y-548);
        gain*=ease((x-edge+50)/80);
        const touch=ease((x-bx+28)/36)*ease((br+57-x)/42);
        gain*=1-touch*(1-ease((y-end-9)/23));
        gain*=ease((L-41)/70);
        if(x>br+20)gain*=ease((y-back+1)/18);
      }else{
        // Only the out-of-focus garden can pick up an extra touch of light.
        gain=(m?.155:.11)*ease((y-140)/270);
        if(x<ix+iw+4&&y<iy+ih+4)gain=0;
        d=y-h*.66;
      }
      const u=.7*ox-.50*z+.26*d;
      const v=kind===1?(m?3.25:3.74)*d/(1+.00074*d)-.095*ox:
               kind===0?.59*d-.076*ox:-.94*z-.095*ox;
      const pos=60+u*.0074+v*.0048+.49*sin(u*.008-v*.006);
      U[count]=247+u*(m?.112:.122);V[count]=246+v*(m?.115:.13);
      branch[count]=(pos|0)*4;blend[count]=pos-(pos|0);
      part[count]=kind;X[count]=x;Y[count]=y;amp[count]=gain;index[count]=l;
      zone[l]=kind;lum[count]=L;
      grain[l]=clip((L-(kind===1?108:73))/(kind===1?114:126));
      count++;
    }
    for(let k=0;k<2;k++)for(let l=W+1;l<n-W-1;l++){
      if(zone[l]!==1&&zone[l]!==2)continue;
      grain[l]=.32*grain[l]+.17*(grain[l-1]+grain[l+1]+grain[l-W]+grain[l+W]);
    }
    // Guard the cracks and the frame edge continuously. Crossing from
    // one slat to another must never switch a sample on or off mid-gust.
    for(let l=0;l<n;l++){
      const step=zone[l]===1?W:1;
      if(step===1&&l%W===0||l<step||zone[l-step]!==zone[l])continue;
      before[l]=1+before[l-step];
    }
    for(let l=n-1;l>=0;l--){
      const step=zone[l]===1?W:1;
      if(step===1&&l%W===W-1||l+step>=n||zone[l+step]!==zone[l])continue;
      after[l]=1+after[l+step];
    }
    function crossed(l,off,stride){
      const u=clip(off,-before[l],after[l]),lo=floor(u),idx=l+lo*stride;
      const v=u===lo?grain[idx]:grain[idx]+(u-lo)*(grain[idx+stride]-grain[idx]);
      return (v-grain[l])*clip(1-abs(off-u)*.12);
    }
    return f=>{
      const force=f.where,boost=f.force,rise=f.rise;
      for(let i=0;i<count;i++){
        const kind=part[i],l=index[i],k=l<<2;
        if(!amp[i]&&(!force||kind)){rgba[k+3]=0;continue;}
        if(!kind&&!force&&amp[i]<.03){rgba[k+3]=0;continue;}
        const b=branch[i],r=blend[i],x=U[i],y=V[i];
        const dx=motion(b,r),dy=motion(b+1,r),ax=motion(b+2,r),ay=motion(b+3,r);
        const d=density(near,x+dx,y+dy)+.72*density(farCanopy,x*1.16-24-ax,y*1.16-34+ay);
        let e=1.64/(1+d*1.63)-.69;
        let contact=0;
        if(kind===1)contact=crossed(l,(dy-.34*ax+.18*ay)*(m?3.48:2.8)/sy,W);
        if(kind===2)contact=crossed(l,(dx-.52*ax+.21*dy)*6.8/sx,1);
        let local=0;
        if(force){
          const u=(X[i]-force.x)/(m?260:318),v=(Y[i]-force.y-.23*(X[i]-force.x))/(m?167:141);
          local=boost/(1+u*u+v*v);
        }
        const gain=amp[i]*(1+.23*boost);
        if(!kind){
          const b=clip((lum[i]-130)/80);
          const grad=local*(.54+1.06*b);
          e=(e-.1)*(gain+grad);
        }else e=(e*(kind===1?.79:kind===2?.82:1)+contact*1.49)*gain+
                  local*(.12+.49*clip(e+.34))*amp[i];
        const val=e*rise;
        // Preserve the wood's red undertone in the penumbra. The dark cloth
        // reflects less sky light than the slats and retains its woven grain.
        if(val<0){
          rgba[k]=kind===3?4:kind?76:140;rgba[k+1]=kind===3?6:kind?39:91;rgba[k+2]=kind===3?17:kind?31:91;
          rgba[k+3]=min(kind===3?91:kind?99:50,-val*(kind===3?116:kind?101:53));
        }else{
          rgba[k]=kind===3?210:255;rgba[k+1]=kind===3?217:229;rgba[k+2]=kind===3?226:199;
          rgba[k+3]=kind===3?min(23,val*21):kind?min(112,val*(kind===2?112:99))*clip((245-lum[i])/53,.12,1):min(70,val*56);
        }
      }
      map.putImageData(image,0,0);g.drawImage(map.canvas,0,0,w,h);
    };
  }
  const fine=lightGrid(6,4.5),coarse=lightGrid(9,6.9);

  // A cupped, notched blade. Project the midrib and each soft fold after
  // rotation in depth. Far petals use a larger circle of confusion. Cache a
  // turn once, interpolating adjacent poses, and let gravity drive its path.
  const poses=new Map();
  function face(step,depth){
    const key=step+depth*64;
    if(poses.has(key))return poses.get(key);
    const a=surface(100,96),th=step*PI/32;
    const mid=sin(th),flat=cos(th),side=flat<0?-1:1;
    a.translate(50,48);
    const bend=(u,v)=>[31*u+4*v,24*v*flat+mid*(v*v*13+u*u*6+4*sin(2.2*u))];
    const edge=(u,v)=>{
      const [X,Y]=bend(u,v);
      return [X+mid*2*v,Y];
    };
    const shape=new Path2D();
    shape.moveTo(...edge(-.94,.02));
    shape.bezierCurveTo(...edge(-.71,-.56),...edge(-.51,-.89),...edge(.21,-1));
    shape.bezierCurveTo(...edge(.67,-1.02),...edge(1.06,-.42),...edge(.94,-.18));
    shape.quadraticCurveTo(...edge(.85,-.12),...edge(.82,-.04));
    shape.quadraticCurveTo(...edge(1.04,.095),...edge(.96,.38));
    shape.bezierCurveTo(...edge(.84,.92),...edge(.27,1.05),...edge(.08,.9));
    shape.bezierCurveTo(...edge(-.44,.88),...edge(-.84,.25),...edge(-.94,.02));
    const tint=a.createLinearGradient(-21,14*side,25,-14*side);
    tint.addColorStop(0,'#d88295');tint.addColorStop(.28,flat>0?'#efa9bc':'#edb9c4');
    tint.addColorStop(.61,flat>0?'#ffdce2':'#ffebed');tint.addColorStop(1,'#fff8ee');
    a.fillStyle=tint;a.fill(shape);a.strokeStyle='rgba(255,239,230,.40)';a.lineWidth=.83;a.stroke(shape);
    a.save();a.clip(shape);
    for(let k=-3;k<=3;k++){
      const v=k*.255;a.beginPath();a.moveTo(...bend(-1,0));a.quadraticCurveTo(...bend(-.4,v*.56),...bend(.84,v));
      a.lineWidth=.85;a.strokeStyle='rgba(189,88,109,.135)';a.stroke();
    }
    const fold=a.createLinearGradient(-5,-16,1,18);
    fold.addColorStop(0,'rgba(255,249,237,0)');fold.addColorStop(.43,'rgba(255,245,229,.48)');
    fold.addColorStop(.54,'rgba(238,160,164,.21)');fold.addColorStop(1,'rgba(218,105,135,.07)');
    a.fillStyle=fold;a.fillRect(-49,-48,98,96);
    a.restore();
    let plate=a.canvas;
    {
      const b=surface(100,96);
      b.filter='blur('+(depth===1?2.35:depth===2?4.4:.7)+'px)';
      b.drawImage(plate,0,0);plate=b.canvas;
    }
    poses.set(key,plate);
    return plate;
  }
  function floating(x,y,size,angle,turn,depth,alpha){
    if(alpha<=0)return;
    const u=turn*64-floor(turn)*64,i=floor(u),p=u-i;
    g.save();g.translate(x,y);g.rotate(angle);g.scale(size/62,size/62);
    g.globalAlpha=alpha;g.drawImage(face(i,depth),-50,-48);
    if(p>.015){g.globalAlpha=alpha*p;g.drawImage(face((i+1)%64,depth),-50,-48);}
    g.restore();
  }
  const seated=petals.map(([x,y,cx,cy,u,v,W,H,mu,mv],i)=>{
    const leaf=cut([x,y,mu,mv,W,H]).canvas;
    const black=surface(W,H);
    black.filter='blur('+(i?3:1.7)+'px)';
    black.drawImage(leaf,0,0);black.globalCompositeOperation='source-in';
    black.fillStyle='#572f21';black.fillRect(0,0,W,H);
    return {leaf,shade:black.canvas,x,y,cx,cy,u,v,W,H};
  });
  function resting(t,i){
    const {cx,cy}=seated[i];
    const active=rests[i];
    if(!active||active.t>t)return {x:cx,y:cy,base:cy,z:0,turn:0};
    const p=clip((t-active.t)/active.duration),q=p*(2-p);
    const x=active.x+(active.end-active.x)*q+active.sign*12*sin(2*PI*p);
    const z=p>=1?0:(1-p)*active.z+active.height*sin(PI*p)**1.21*(1.24-.58*p);
    const base=cy+(x-cx)*.086+active.dy*ease(p);
    return {x,y:base-z,base,z,turn:p,sign:active.sign};
  }
  function lift(t,i,direct){
    const pos=resting(t,i),{cx}=seated[i];
    if(pos.z>1)return;
    // Repeated presses may call already busy petals, never exceed the cap.
    const occupiedSlots=rests.filter(r=>r&&t<r.t+r.duration).length;
    if(occupiedSlots>=maxAir)return;
    const limit=m?110:86;
    let sign=pos.x<cx-10?1:pos.x>cx+10?-1:i===1?1:-1;
    if(i>=2)sign=pos.x<cx-10?1:-1;
    const dx=limit*(direct?1.06:.75)*(i>1?.79:1);
    rests[i]={t,x:pos.x,z:min(pos.z,40),end:clip(pos.x+dx*sign,cx-limit*1.3,cx+(i>=2?0:limit)),
      sign,dy:i===2?7:i===4?6:3,duration:direct?(m?1.85:1.47):1.26+.23*hash(i),
      height:(direct?m?184:118:m?118:80)*(i===3?.56:1)};
  }
  function liftOld(t){
    let airborne=0;
    for(let i=0;i<petals.length;i++){
      const p=seated[i],r=resting(t,i);
      if(!rests[i]||rests[i].t>t)continue;
      const {x,y,base,z,turn,sign}=r;
      if(z>0)++airborne;
      const flutter=ease(z/34);
      g.drawImage(detail,p.u,p.v,p.W,p.H,p.x,p.y,p.W,p.H);
      g.save();g.translate(x+5+z*.17,base+(p.H*.23));
      g.scale(1+.002*z,.42+.001*z);g.globalAlpha=.68*exp(-z/34);
      g.drawImage(p.shade,p.x-p.cx,p.y-p.cy);g.restore();
      const spin=sign*sin(turn*PI)*(1.33-i*.31);
      if(flutter<1){
        g.save();g.translate(x,y);g.rotate(spin);g.globalAlpha=1-flutter;
        g.drawImage(p.leaf,p.x-p.cx,p.y-p.cy);g.restore();
      }
      if(flutter)floating(x,y,(m?58:47)*(i>1?.82:1),spin+.48*sin(3*PI*turn),turn*(i===2?2.2:1.72)+.065+.116*i,i===0?0:1,flutter);
    }
    return airborne;
  }
  // A gust releases a few petals. The innermost one sometimes reaches the
  // seat, remains there across the lull, then scoots along the grain and leaves.
  function free(t){
    const now=wind(t),all=[];
    const at=(birth,n,j,extra)=>{
      const age=t-birth,seed=hash(n*.66+7),side=j%3;
      if(age<0||age>11.6)return;
      const drop=(m?3.41:3.02)+.68*seed;
      const stays=!extra&&j===0&&n%3!==2;
      const departure=stays?start(floor(n/10)+1)-birth+.47:drop;
      const id=n;
      const flick=lifted.get(id),a=age-departure;
      if(!stays&&age>drop||stays&&a>1.86)return;
      const launch=m?[[906,307],[1032,230],[819,272]]:[[1320,199],[1422,165],[1297,126]];
      let [u,v]=launch[side];
      if(extra){
        u=extra.u+19*(j-1);v=extra.v+12*j;
      }else{
        // At separation, inherit the bearing of the parent stem.
        const offset=wind(birth).p*(m?-.052:.063);
        u-=v*offset;v+=(u-joint[0])*offset;
      }
      const p=clip(age/drop),q=.62*p+.38*p*p;
      const end=stays?(m?966+19*seed:567+28*seed):h+52;
      let y=v+(end-v)*q+(13+8*seed)*sin(p*PI)*sin(4.9*age+seed*2);
      const sway=sin(4.2*age+9*seed)*19+sin(age*2.2+seed*12)*38;
      const target=m?178+33*seed:1184+65*seed;
      let x;
      if(m){
        // Pass below the last stroke before crossing the sky beside the book.
        const h0=v+(end-v)*q;
        const path=ease((h0-248)/(556+35*seed));
        x=u+(target-u)*path+sway*sin(PI*p);
        if(side===1&&!stays)x=u+(1139-u)*ease(p*1.35)+sin(3.7*age)*45;
        // A smooth arc around the right edge of the last printed line.
        const safe=626+185*ease((310-y)/130)-558*ease((h0-460)/322);
        x=max(x,safe)+.25*max(0,46-abs(x-safe))**2/46;
        if(side===1)x=max(x,926*ease((h0-240)/316));
        if(side!==1)x=min(x,458+680*ease((617-h0)/387)-105*ease((h0-575)/215));
      }else{
        x=u+(target-u)*q+sway*sin(p*PI);
        if(side===1&&!stays)x=u+83*ease(p)+sway;
        x=max(x,1259-174*ease((y-521)/98)-162*ease((211-y)/85));
        const h0=v+(end-v)*q;
        x=min(x,1506+250*ease((277-h0)/236)+210*ease((h0-409)/220));
      }
      let alpha=ease(age/.16),angle=age*1.82+seed*7+sin(age*3.41)*.64;
      let turn=seed+age*(.56+.37*seed)+.091*sin(4.2*age);
      let landed=false,settle=0;
      if(stays){
        const r=ease((p-.883)/.117);
        x+=(target-x)*r;
        const nearAngle=(drop*1.82+seed*7+.64*sin(3.41*drop))/(2*PI);
        angle=angle*(1-r)+(Math.round(nearAngle)*2*PI+.13)*r;
        turn=turn*(1-r)+(Math.round(seed+drop*(.56+.37*seed)-.19)+.19)*r;
        let liftedNow=false;
        settle=r;
        if(flick!=null&&t>=flick){
          const step=clip((t-flick)/(m?1.56:1.32)),rise=sin(PI*step);
          x-=ease(step)*(m?81:69);
          // Keep the free petal below the PC rule when it is lifted again.
          y-=rise*(m?120:33)+ease(step)*3;
          angle+=1.65*rise;turn+=step*2;settle*=1-ease(rise*3.1);
          liftedNow=step<1;
        }
        landed=p===1&&a<=0&&!liftedNow;
        if(a>0){
          const slide=ease(a/.46),up=clip((a-.16)/1.7);
          x-=slide*32+up*(m?249:294);
          y-=slide*4+sin(PI*up)*43-up*up*282;
          turn+=up*1.4;angle+=up*4;settle*=1-ease(up/.21);
        }
      }
      const size=(m?43:35)*(j===0?1.12:j===1?.75:.98)*(.92+.16*seed);
      all.push({id,birth,x,y,size,angle,turn,alpha,landed,settle,depth:j===1?2:seed>.7?1:0});
    };
    for(const e of pending)at(e.t,e.id,e.j,e);
    for(let k=max(0,now.k-1);k<=now.k;k++){
      const count=k===0?3:hash(k+33)>.51?3:2;
      for(let j=0;j<count;j++)at(start(k)+.23+j*(.29+.14*hash(k+1)),k*10+j,j);
    }
    return all;
  }
  function occupied(t){
    return free(t).filter(p=>!p.landed&&!skipped.has(p.id)).length+rests.filter(r=>r&&r.t<=t&&r.t+r.duration>=t).length;
  }
  function visibleFree(t,busy){
    const visible=[];
    pending=pending.filter(p=>t-p.t<5.5);
    const chosen=free(t).sort((a,b)=>a.birth-b.birth);
    // Never materialize a previously suppressed particle mid-flight.
    for(const id of skipped)if(!chosen.some(p=>p.id===id))skipped.delete(id);
    for(const [id,when] of lifted)if(t-when>12)lifted.delete(id);
    for(const p of chosen){
      if(skipped.has(p.id))continue;
      if(!p.landed&&busy++>=maxAir){skipped.add(p.id);continue;}
      visible.push(p);
    }
    return visible;
  }
  function airborne(t,busy){
    for(const p of visibleFree(t,busy)){
      if(p.settle){
        const b=seated[0];
        g.save();g.translate(p.x+5,p.y+6);g.scale(.72,.23);
        g.globalAlpha=.63*p.settle;g.drawImage(b.shade,b.x-b.cx,b.y-b.cy);g.restore();
      }
      if((p.depth===2||!p.settle&&!lifted.has(p.id))&&p.x>=bx-30&&p.x<br+58&&p.y>=by-30&&p.y<bb+28){
        g.save();const window=new Path2D();window.rect(0,0,w,h);window.addPath(cover);
        g.clip(window,'evenodd');floating(p.x,p.y,p.size,p.angle,p.turn,p.depth,p.alpha);g.restore();
      }else floating(p.x,p.y,p.size,p.angle,p.turn,p.depth,p.alpha);
    }
  }
  // Hinge the front board on the actual diagonal binding, exposing a narrow
  // shaded slice of the paper. The contact on the slats stays registered.
  const cloth=surface(br-bx,bb-by);
  cloth.translate(-bx,-by);cloth.clip(cover);
  cloth.drawImage(photo,0,0);
  function hinge(p){
    const d=p*(m?13.3:7.6),u=d*.56/boardWidth,v=d/boardWidth;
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
    g.globalCompositeOperation='lighter';g.globalAlpha=f.book*(m?.27:.21);
    g.drawImage(cloth.canvas,bx,by);
    g.globalCompositeOperation='source-over';
    const center=fw*(1.22-1.56*ease(f.flash/.79));
    const grad=glint.createLinearGradient(center-74,0,center+49,45);
    grad.addColorStop(0,'#a16122');grad.addColorStop(.19,'#c78e3d');grad.addColorStop(.48,'#fffde4');
    grad.addColorStop(.64,'#fff6bc');grad.addColorStop(.94,'#aa6e23');grad.addColorStop(1,'#a16c32');
    glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
    g.globalAlpha=f.book*(m?.79:.68);g.drawImage(glint.canvas,fx,fy);g.restore();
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
    branches(f);
    flowers(f);
    // Dissolve once after all depth planes are assembled. Separate fades
    // would briefly show the brighter sky through the bark and stamens.
    if(t<.22){g.globalAlpha=1-ease(t/.22);g.drawImage(photo,0,0,w,h);g.globalAlpha=1;}
    board(f);
    const count=liftOld(t);
    (q<.70?coarse:fine)(f);
    reflection(f);
    airborne(t,count);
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
    '<button type="button" class="bhnw-branch" aria-label="벚꽃 가지에 산들바람 일으키기"></button>'+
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
      const sample=await samplingImage(plates[0],small);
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[975,245]:[1320,108]));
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
