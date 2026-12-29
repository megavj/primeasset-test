/* 보험노트 | 설날 · 눈 그친 아침의 대청마루 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"ink":[60,110,1117,233],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,206,162,314],[163,202,259,314],[269,204,371,312],[397,202,496,313],[532,202,623,314],[630,202,730,313],[760,209,863,302],[869,202,962,314],[967,202,1067,314],[1074,207,1177,302]],"parts":{},"line":[60,333,1177,343],"lines":[[60,333,1177,343]],"words":"보험노트는보험을기록합니다.즐거운설명절보내세요","bag":[1320,416,208,206],"foot":[1435,610],"waist":493,"pouch":"M1416 444 Q1423 438 1435 440 Q1446 438 1451 442 Q1467 447 1475 459 Q1482 466 1470 473 L1459 483 Q1461 487 1460 492 C1495 501 1514 531 1512 555 Q1511 585 1493 598 Q1476 611 1437 610 C1388 611 1358 594 1360 554 C1358 531 1374 504 1406 493 Q1404 488 1407 484 Q1383 471 1391 461 Q1402 446 1416 444 Z","cut":1436,"cord":[1409,523],"ties":[[1432,524],[1440,524]],"w":2172,"h":724,"panes":[1961,0,211,504],"ledge":[623,-0.0352],"cover":"M1506 595 L1593 200 Q1596 186 1608 186 L1822 177 L1826 174 L1848 174 L1848 176 L1867 175 Q1890 175 1888 200 L1830 582 Q1827 608 1804 605 L1516 590 Q1507 590 1506 595Z","book":"M1505 594 L1593 200 Q1596 186 1608 186 L1824 177 L1827 174 L1848 174 L1848 176 L1867 175 Q1890 175 1889 198 Q1896 205 1894 219 L1844 578 L1875 579 L1879 629 L1830 658 L1502 637 L1500 622 Q1500 615 1517 613 Q1504 605 1505 594Z","terrain":[0,510,1370,630,85,13,"0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001000000000000000000000000000000000000000000000000000000000000000000000001112223345554443210000000000001111100000000000000000000000000000000000000000100000038889998765555433222234467777664433444444566665544333333332222210000000112345555665547999999999999998654322212234456665444543323446788899888888887654334677777777777788888934567777777666546886422111224688899977776532222334567765444555666555667777777666666782222222456888877889986432111112468888778887776543222233322345777665432212345678998767111111111111234443222232222211100112323234445677653111245655555543335543321000000001344443333222111112233321221100000000012332112233222233333455432355420000344200000000009988765467888655678998777764321122222222210012321100000000232100246520000146653000000445545689999899988899999886544210000000000000000356664000001466410246753000047776311133456665555678899986432233454431000000000000000004799974000003677510047997300015787536323688520000245677653101246899974100000000000000004676775100026998500036887300001456"],"emptyAt":[592,186],"inkMask":[0,0,1117,233],"shade":[0,241,976,326],"sun":[0,575,976,326],"trans":[984,575,131,312],"foil":[1571,277,0,909,221,108],"underneath":[229,909,208,206],"tails":[445,909,56,64],"cordBase":[509,909,56,64],"emptyShade":[573,909,96,96],"emptySun":[677,909,96,96],"gleam":[0,1123,830,106]};
const mobile={"ink":[40,46,765,337],"letters":[[40,50,93,98],[96,46,145,104],[151,51,204,98],[207,51,260,98],[262,48,315,103],[332,50,385,98],[388,46,437,104],[444,47,497,104],[514,46,562,104],[569,48,622,105],[625,46,679,104],[684,46,730,104],[738,46,790,104],[794,88,805,99],[40,132,136,233],[136,128,226,233],[235,130,331,232],[355,128,448,232],[481,128,566,233],[573,128,666,232],[40,262,136,349],[142,256,229,361],[233,256,327,361],[333,261,429,349]],"parts":{},"line":[40,374,429,383],"lines":[[40,374,429,383]],"words":"보험노트는보험을기록합니다.즐거운설명절보내세요","bag":[183,750,283,266],"foot":[343,1001],"waist":851,"pouch":"M323 794 Q347 776 370 794 Q386 800 398 814 Q404 822 378 840 Q381 845 379 850 C426 863 454 907 444 953 C435 986 407 1002 345 1001 C276 1001 241 982 241 937 C237 899 264 863 305 850 Q304 844 306 840 C293 833 283 821 289 815 Q302 796 323 794 Z","cut":348,"cord":[309,888],"ties":[[341,889],[352.5,889]],"w":1122,"h":1192,"panes":[993,0,129,756],"ledge":[883,-0.0382],"cover":"M440 1008 L549 524 Q551 512 564 512 L852 507 L855 504 L878 504 L879 506 L901 506 Q927 506 926 532 L849 1005 Q846 1032 820 1030 L453 1008 Q442 1007 440 1013Z","book":"M439 1008 L549 524 Q551 512 564 512 L852 507 L855 504 L878 504 L879 506 L901 506 Q927 506 926 531 Q940 543 937 558 L872 991 L910 995 L915 1055 L850 1100 L435 1069 L435 1046 Q435 1041 455 1036 Q439 1026 439 1008Z","terrain":[0,693,526,887,35,17,"0000000000000000000000000000000000000000000000000000000000000000000030222222222223322222000000000000000405566777765544555555544433333333334023334445678888776555566766655443430111111111222344567777665443344556102211111111111111112234456666543340066654322222222222111012212234566700567899987654333433322466310000014004433456789999876432489766421000030099975432234677888878986545212211100899999865432223456688754333321120002346789999876532112376420144443400043222345688887765432542000122235000887643211233567765640000000000030009987665542111112255201420000000200055432111100000000520022000000000000"],"emptyAt":[65,273],"inkMask":[0,0,765,337],"shade":[0,345,410,436],"sun":[0,789,410,436],"trans":[418,789,80,469],"foil":[523,631,0,1266,299,145],"underneath":[307,1266,283,266],"tails":[598,1266,76,82],"cordBase":[682,1266,76,82],"emptyShade":[0,1540,107,100],"emptySun":[115,1540,107,100],"gleam":[230,1540,348,214]};
function compose(c,photo,detail) {
  const {w,h,ink,letters,foil}=c,m=h>w;
  const [ix,iy,iw,ih]=ink,[fx,fy,fs,ft,fw,fh]=foil;
  const {min,max,sin,cos,abs,hypot,exp,floor,ceil,round,sqrt,tanh,PI}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const hash=k=>{const z=sin(k*62.913+5.137)*8227;return z-floor(z);};
  function surface(W,H){
    const a=document.createElement('canvas');a.width=W;a.height=H;
    return a.getContext('2d');
  }
  const [ax,ay,aw,ah]=c.bag;
  const layers=[],g=surface(w,h),book=new Path2D(c.book),cover=new Path2D(c.cover),pouch=new Path2D(c.pouch);
  function mount(a,[x,y,W,H]){
    const s=a.canvas.style;
    s.left=100*x/w+'%';s.top=100*y/h+'%';
    s.width=100*W/w+'%';s.height=100*H/h+'%';
    layers.push(a.canvas);
  }
  mount(g,[0,0,w,h]);g.drawImage(photo,0,0);
  function stamp([x,y,W,H],color,u=W,v=H){
    const a=surface(u,v);a.drawImage(detail,x,y,W,H,0,0,u,v);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,u,v);}
    return a.canvas;
  }
  const metal=stamp([fs,ft,fw,fh]),glint=surface(fw,fh);
  const dark=stamp(c.inkMask,'#010207',iw,ih),ochre=stamp(c.inkMask,'#451701',iw,ih);
  const inside=(x,y,[l,t,r,b],p=0)=>x>=l-p&&x<r+p&&y>=t-p&&y<b+p;
  const glyph=i=>[i<letters.length?letters[i]:c.lines[i-letters.length]];
  const deck=x=>c.ledge[0]+c.ledge[1]*x;
  const frameX=m?960:1897;
  const frameY=x=>m?849+.146*(x-960):552+.11*(x-1897);
  const ridge=m?621:490,fieldTop=m?705:526;
  const events=[],trail=[];
  let prev=null;
  function clear(){events.length=trail.length=0;prev=null;}
  function hit(x,y){
    for(let i=letters.length-1;i>=0;i--)
      if(glyph(i).some(box=>inside(x,y,box)))return {kind:'letter',i};
    for(let j=0;j<c.lines.length;j++)if(inside(x,y,c.lines[j],6))
      return {kind:'letter',i:letters.length+j};
    if(g.isPointInPath(pouch,x,y))return {kind:'pouch'};
    if(g.isPointInPath(book,x,y))return {kind:'book'};
    if(x>=frameX&&y<frameY(x))return {kind:'door'};
    if(y>deck(x))return {kind:'floor'};
    return {kind:'yard'};
  }
  function tap(t,x,y){
    const e={...hit(x,y),x,y,t};
    if(events.length>=24)events.shift();
    events.push(e);return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.43)return;
    const dx=x-last.u,dy=y-last.v,d=hypot(dx,dy);
    if(d<1.15)return;
    const mag=clip(d/max(.017,t-last.t)/1540,.04,1)*(touch?1.4:1);
    if(trail.length>=18)trail.shift();
    trail.push({x,y,t,u:mag*dx/d,v:mag*dy/d});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.5))tap(t,x,y);
  }
  // Unevenly spaced arrivals. Leading shoots bend first, then the
  // larger bough returns, with progressively less energy.
  const arrival=n=>5.83*n+(n?(hash(n+2)-.52)*2.84:-.15);
  function wind(t){
    const cycle=floor(t/5.83);
    let burst=0;
    for(let n=cycle-1;n<=cycle+1;n++){
      const age=t-arrival(n),span=2.86+1.84*hash(n+13);
      burst+=ease((age+.19)/1.04)*(1-ease((age-1.02)/span))*(n?.71+.48*hash(n+47):1.05);
    }
    return .43+burst+.103*sin(.722*t-1.37)+.067*cos(1.17*t);
  }
  function air(t){
    const f={t,rise:ease(t/.98),dx:0,dy:0,book:0,flash:-1,type:[],gust:[],yard:[],swirl:0,bend:0,press:0,swing:0,lean:0};
    for(let i=trail.length-1;i>=0;i--){
      const e=trail[i],a=t-e.t;
      if(a>1.52){trail.splice(i,1);continue;}
      const v=.43*ease(a/.135)*exp(-a*3.45);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=tanh(f.dx);f.dy=tanh(f.dy);
    let load=0,lx=0,ly=0;
    for(let n=events.length-1;n>=0;n--){
      const e=events[n],a=(t-e.t)/(m?1.14:1),{kind,i,x,y}=e;
      if(a<0)continue;
      if(a>3.85){events.splice(n,1);continue;}
      const p=ease(a/.16)*(1-ease((a-.32)/.97));
      if(kind==='letter'&&p)f.type.push([i,p]);
      if(kind==='book'&&a<1.44){
        const power=ease(a/.105)*(1-ease((a-.92)/.45));
        if(power>f.book){f.book=power;f.flash=a;}
      }
      if(kind==='yard'&&a<3.8&&f.yard.length<4){
        f.yard.push({x,y,a});
        f.swirl=max(f.swirl,ease(a/.24)*(1-ease((a-.72)/1.92)));
      }
      if(kind==='pouch'){
        const dir=clip((x-c.foot[0])/(m?93:69),-1,1);
        const push=ease(a/.235)*(1-ease((a-.302)/.52))-.19*ease((a-.565)/.32)*(1-ease((a-.884)/.71));
        const lag=max(0,a-.103);
        const shake=sin(lag*7.47)*ease(lag/.24)*exp(-1.15*lag)*(1-ease((a-2.61)/.95));
        const mag=abs(push);
        load+=mag;lx+=mag*x;ly+=mag*y;
        f.press+=push;f.swing+=shake*(dir>.1?-1:1);f.lean+=push*dir;
      }
      if((kind==='door'||kind==='floor')&&a<3.36&&f.gust.length<4){
        const paper=kind==='door';
        f.gust.push({x,y,a,paper});
        f.bend=max(f.bend,ease(a/.23)*(1-ease((a-.53)/2.14))*(paper?1:.36));
        f.rise=max(f.rise,ease(a/.34));
      }
    }
    if(load){f.x=lx/load;f.y=ly/load;}
    f.press=clip(f.press,-.245,1.03);f.swing=clip(f.swing,-.84,.86);f.lean=clip(f.lean,-1,1);
    f.dx=clip(f.dx+.63*f.swirl+.9*f.bend,-1.68,1.68);
    f.breeze=wind(t)+.87*f.swirl+.57*f.bend;
    return f;
  }
  let lastType=[];
  function typography(f){
    for(const [i] of lastType)for(const [x,y,r,b] of glyph(i))g.drawImage(photo,x,y,r-x,b-y,x,y,r-x,b-y);
    for(const [i,p] of f.type){
      g.globalAlpha=p*(m?1:.92);
      for(const [x,y,r,b] of glyph(i))g.drawImage(i<14?dark:ochre,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;lastType=f.type;
  }
  // The photograph sits part-way up the rising slope. Zero means the
  // light in the still, not the deepest shade. Smooth joins at both ends.
  const day=i=>2.18+i*9.82+(i?(hash(i+46)-.5)*1.42:0);
  const crest=i=>1-.11*hash(i+12);
  function pulse(time){
    if(time<=0)return 0;
    if(time<day(0))return crest(0)*sin(PI*.5*time/day(0));
    let j=floor((time-day(0))/9.82);
    if(time<day(j))j--;else if(time>=day(j+1))j++;
    const phase=(time-day(j))/(day(j+1)-day(j));
    const low=.45+.08*hash(j+57),shade=1-.095*hash(j+88);
    return phase<low?crest(j)-(crest(j)+shade)*ease(phase/low):
      -shade+(crest(j+1)+shade)*ease((phase-low)/(1-low));
  }
  // A band-limited stochastic texture, addressed in the local coordinates
  // of drifting cirrus and spindrift. No frame-to-frame randoms.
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

  // Reconstruct the brocade hidden beneath the photographed cords once.
  const [cx,cy]=c.foot;
  const [lx,ly]=c.cord,[,,lw,lh]=c.tails;
  const bare=stamp(c.cordBase),floorPatch=stamp(c.underneath),strings=stamp(c.tails);
  const cloth=surface(aw,ah);
  cloth.drawImage(photo,ax,ay,aw,ah,0,0,aw,ah);
  cloth.drawImage(bare,lx-ax,ly-ay);
  const halves=c.ties.map(([x,y],i)=>{
    const cut=c.cut,L=i?cut-lx:0,W=i?lw-L:cut-lx;
    const a=surface(lw,lh),s=surface(lw,lh);
    a.drawImage(strings,L,0,W,lh,L,0,W,lh);
    s.drawImage(a.canvas,0,0);s.globalCompositeOperation='source-in';
    s.fillStyle='#280403a6';s.fillRect(0,0,lw,lh);
    return {x,y,tail:a.canvas,shadow:s.canvas};
  });
  function ties(ctx,f){
    const t=f.t-.11,air=.63*wind(t)+.37*f.breeze;
    for(let i=0;i<2;i++){
      const {x,y,tail,shadow}=halves[i];
      const k=t-i*.063;
      const v=(m?.070:.058)*air*(sin(k*2.03-1.14)+.44*sin(k*3.13+.7)+.23*cos(k*4.76+2*i));
      const tilt=(v+.034*f.dx)*(i?.91:1)*f.rise+f.swing*(m?(i?.65:.76):(i?.56:.65));
      ctx.save();ctx.translate(x,y);
      if(f.press)ctx.scale(1-.092*f.press,1+.206*f.press);
      ctx.rotate(-tilt);
      ctx.globalAlpha=.69;ctx.drawImage(shadow,lx-x+1-tilt*3,ly-y+2);
      ctx.globalAlpha=1;ctx.drawImage(tail,lx-x,ly-y);ctx.restore();
    }
  }
  const silk=surface(aw,ah),left=lx-(m?48:32),top=ly-2;
  const rect=[left,top,lw+2*(lx-left),lh+7];
  const behindBook=new Path2D('M'+ax+' '+ay+'h'+aw+'v'+ah+'h-'+aw+'Z '+c.book);
  let dent;
  // Sample along the converging folds rather than shading a circular
  // spot. Inverse interpolation avoids seams through the embroidered motif.
  function pleats(x,y){
    const R=m?66:48,H=m?50:37,W=2*R,B=2*H;
    const X=round(clip(x,cx-.69*R,cx+.69*R))-R,Y=round(clip(y,c.waist+.86*H,cy-.94*H))-H;
    const a=surface(W,B),image=a.createImageData(W,B),d=image.data;
    const cache=[];
    let s;
    try{s=cloth.getImageData(X-ax,Y-ay,W,B).data;}catch{}
    for(let j=1;j<B-1;j++)for(let i=1;i<W-1;i++){
      const u=i/R-1,v=j/H-1,l=u*u+v*v;
      if(l>=1)continue;
      const h=(Y+j-c.waist)/(cy-c.waist);
      const side=abs((X+i-cx)/(m?103:76));
      const buckle=ease(max((abs(X+i-c.ties[0][0])-(m?30:22))/(m?17:13),(Y+j-ly-5)/(m?19:12)));
      const edge=ease((1-side*side-(h-.523)**2*3.76)/.39)*buckle;
      if(!edge)continue;
      const k=4*(j*W+i);
      const r=(1-l)**2*edge,across=u-.34*v+.058*sin(6*v);
      const fold=exp(-3.4*v*v-4.2*across*across)*edge;
      const tone=.64-1.95*v+.45*across+.28*cos(11*across-3.9*v);
      cache.push(k,r*R*(.098+.252*u+.018*cos(across*17)),r*H*(-.31+.29*v-.09*u+.035*sin(12*across)),fold*tone);
      d[k+3]=255;
    }
    const moves=new Float32Array(cache),stride=4*W;
    if(!s){
      // A local file or CDN may block pixel reads. Stretch thin columns
      // of the same cloth and retain the optical shading of the fold.
      const cols=[],crease=surface(W,B);
      for(let i=0;i<W;i+=2){
        const u=(i-R)/R,l=X+i;
        const h0=max(Y,ly+3),h1=min(Y+B,cy-16),pivot=(h0+h1)>>1;
        const amount=(1-u*u)**2*ease((.89-abs((l-cx)/(m?103:76)))/.26);
        if(amount>0&&h1-h0>32)cols.push([l,h0,pivot,h1,amount]);
      }
      for(let i=0;i<moves.length;i+=4){
        const j=moves[i],z=moves[i+3];
        d[j]=z<0?238:42;d[j+1]=z<0?154:7;d[j+2]=z<0?84:3;
        d[j+3]=abs(z)*155;
      }
      crease.putImageData(image,0,0);
      return p=>{
        for(const [l,b,pivot,end,k] of cols){
          const offset=round(.14*(end-b)*k*p);
          if(!offset)continue;
          silk.drawImage(cloth.canvas,l-ax,b-ay,2,pivot-b,l,b,2,pivot-b+offset);
          silk.drawImage(cloth.canvas,l-ax,pivot-ay,2,end-pivot,l,pivot+offset,2,end-pivot-offset);
        }
        silk.save();silk.globalAlpha=clip(p);silk.drawImage(crease.canvas,X,Y);silk.restore();
      };
    }
    return p=>{
      for(let i=0;i<moves.length;i+=4){
        const j=moves[i],dx=moves[i+1]*p,dy=moves[i+2]*p,b=floor(dx),n=floor(dy);
        const u=dx-b,v=dy-n,q=j+4*b+stride*n,z=p*moves[i+3];
        for(let k=0;k<3;k++){
          const l=q+k,r=s[l]+u*(s[l+4]-s[l]),b=s[l+stride]+u*(s[l+stride+4]-s[l+stride]);
          d[j+k]=(r+v*(b-r))*(1-z*(.33+.10*k));
        }
      }
      a.putImageData(image,0,0);silk.drawImage(a.canvas,X,Y);
    };
  }
  function silkPose(f){
    const p=f.press;
    const stretch=1+p*(m?.146:.116),height=1-p*(m?.283:.233);
    const push=(m?.088:.066)*f.lean+.056*p;
    return [stretch,height,push];
  }
  function squeeze(ctx,f){
    const [stretch,height,push]=silkPose(f);
    ctx.translate(cx,cy);ctx.transform(stretch,0,push,height,0,0);ctx.translate(-cx,-cy);
    ctx.clip(pouch);
  }
  function press(f){
    const p=f.press;
    if(!p){
      if(f.rise===0&&!f.swing)return;
      g.drawImage(bare,lx,ly);ties(g,f);
      if(f.t<.38){
        g.save();g.globalAlpha=1-ease(f.t/.38);g.drawImage(photo,...rect,...rect);g.restore();
      }
      return;
    }
    const x=round(f.x),y=round(f.y);
    if(!dent||dent.x!==x||dent.y!==y)dent={x,y,draw:pleats(x,y)};
    silk.save();silk.translate(-ax,-ay);
    silk.drawImage(cloth.canvas,ax,ay);
    dent.draw(p);
    const v=m?89:63;
    const l=cx+(.49-p*.77)*v;
    const glow=silk.createLinearGradient(l-v,c.waist,l+v,cy);
    glow.addColorStop(0,'#50100000');glow.addColorStop(.24,'#62141055');
    glow.addColorStop(.39,'#f7884955');glow.addColorStop(.47,'#ffad626a');
    glow.addColorStop(.56,'#8d311211');glow.addColorStop(.73,'#5a120f40');
    glow.addColorStop(.88,'#ff99632a');glow.addColorStop(1,'#6c200800');
    silk.fillStyle=glow;silk.globalAlpha=abs(p)*.43;
    silk.fillRect(ax,ay,aw,ah);
    silk.globalAlpha=1;ties(silk,f);silk.restore();
    // The cover is closer to the viewer than the extending silk.
    g.save();g.clip(behindBook,'evenodd');
    g.save();g.globalAlpha=clip(abs(p)*29);g.drawImage(floorPatch,ax,ay,aw,ah);g.restore();
    g.save();squeeze(g,f);g.drawImage(silk.canvas,ax,ay);
    g.restore();g.restore();
  }

  // Modulate the two reflected-light plates at much lower resolution
  // than the actual cloth, snow crystals and boards. No camera motion.
  const [, ,W,H]=c.shade;
  const cloudy=stamp(c.shade),sunny=stamp(c.sun),wash=surface(W,H);
  const bareShade=stamp(c.emptyShade),bareSun=stamp(c.emptySun);
  function lightOnSilk(ctx,plate,f){
    // Paint the exposed background, then project the moving response
    // through exactly the same deformation as the embroidered silk.
    const u=W/w,v=H/h;
    ctx.save();
    ctx.scale(u,v);
    ctx.beginPath();ctx.rect(ax,ay,aw,ah);ctx.clip();
    ctx.clip(behindBook,'evenodd');ctx.scale(1/u,1/v);
    const empty=plate===cloudy?bareShade:bareSun;
    ctx.clearRect(...c.emptyAt,empty.width,empty.height);
    ctx.drawImage(empty,...c.emptyAt);
    ctx.scale(u,v);squeeze(ctx,f);
    ctx.clearRect(ax,ay,aw,ah);
    ctx.drawImage(plate,0,0,w,h);
    ctx.restore();
  }
  const mix=surface(W,H),levels=new Float32Array(101);
  const graze=stamp(c.gleam),rake=surface(W,graze.height),offset=H-graze.height;
  mount(wash,[0,0,w,h]);
  const [tx,ty,tr,tb,tc,th,ridges]=c.terrain;
  function terrain(x,y){
    if(x>=tr||y>=tb||x<tx||y<ty)return .48;
    const u=clip((x-tx)*tc/(tr-tx)-.5,0,tc-1.001),v=clip((y-ty)*th/(tb-ty)-.5,0,th-1.001);
    const a=u-floor(u),b=v-floor(v),l=floor(u)+tc*floor(v);
    return ((1-b)*((1-a)*ridges[l]+a*ridges[l+1])+b*((1-a)*ridges[l+tc]+a*ridges[l+tc+1]))/9;
  }
  function lightGrid(cols,rows){
    const z=surface(cols,rows),pos=z.createImageData(cols,rows),neg=z.createImageData(cols,rows);
    const local=z.createImageData(cols,rows);
    const maps=new Float32Array(cols*rows*8);
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const n=8*(j*cols+i),x=w*(i+.5)/cols,y=h*(j+.5)/rows;
      const ground=deck(x),u=(x-.5*w)/w,depth=clip((y-fieldTop)/(ground-fieldTop));
      let delay,kind=0;
      if(g.isPointInPath(book,x,y)){
        delay=1.21+.42*clip((x-(m?442:1504))/(m?473:382))+.09*y/h;kind=4;
      }else if(g.isPointInPath(pouch,x,y)){
        delay=1.58+.18*(y-ay)/ah;kind=5;
      }else if(x>=frameX&&y<frameY(x)){
        delay=.78+.55*y/h+.23*(x-frameX)/(w-frameX);kind=3;
      }else if(y>ground){
        delay=.79+.65*(y-ground)/(h-ground)+.4*u;kind=2;
      }else if(y<ridge){
        delay=.03+.32*(1-y/ridge)+.19*u;
      }else{
        delay=.12+.61*depth+.3*u;kind=1;
      }
      // Register each point to a tilted strip of snow or floor grain.
      const v=kind===2?y+(m?.060:.054)*x:y-.057*x;
      const relief=noise(x*.012,v*.08)+.3*noise(x*.028,v*.21);
      delay=clip(delay+.095*relief+.17*noise(x*.004,y*.011),0,1.95);
      maps.set([x,y,kind,round(delay*50),relief,terrain(x,y),
        clip((y-fieldTop)/(ground-fieldTop)),
        kind===0?.37+.63*ease((y-ridge+190)/176):1],n);
    }
    return (f)=>{
      const {t,dx,dy,yard,gust}=f;
      let warm=0,cool=0,extra=false;
      const amp=m?1.25:1;
      const [width,height,slant]=silkPose(f);
      for(let n=0;n<maps.length;n+=8){
        const x=maps[n],y=maps[n+1],j=n/2+3;
        let kind=maps[n+2],z=maps[n+3];
        const relief=maps[n+4],face=maps[n+5];
        const region=maps[n+7];
        // Newly exposed yard and boards catch the *earlier* light of
        // their neighbours, even when a touch coincides with a cloud.
        if(f.press&&kind!==4&&x>ax&&x<ax+aw&&y>ay&&y<ay+ah){
          const dy0=(y-cy)/height;
          if(g.isPointInPath(pouch,cx+(x-cx-slant*dy0)/width,cy+dy0)){
            kind=5;z=round(50*(1.58+.18*(y-ay)/ah));
          }else if(kind===5){
            const ground=deck(x),u=x/w-.5;
            kind=y>ground?2:1;
            const delay=kind===2?.79+.65*(y-ground)/(h-ground)+.4*u:.12+.61*maps[n+6]+.3*u;
            z=round(50*clip(delay+.095*relief+.17*noise(x*.004,y*.011),0,1.95));
          }
        }
        // The temporal offset travels in one direction, independently
        // of whether the edge of a cloud is entering or leaving the yard.
        const flow=kind===0?noise(x*.008-t*.32,(y+.18*x)*.052-t*.085):
          noise(x*.008-t*.57-1.9*dx,(y-.1*x)*.027-t*.06-dy);
        let v=levels[z]+f.rise*(flow*(kind===0?.25:.108)+.041*dx+.035*dy);
        let push=0,edge=0;
        for(let i=0;i<yard.length;i++){
          const e=yard[i],u=x-e.x,r=y-e.y;
          let a,weight=1;
          if(kind<=1){
            const span=abs(u+.72*r)*(u<0?.71:1),slope=abs(r-(m?.096:.052)*u+relief*8);
            const across=max(0,span-60)*(m?.00142:.00094);
            const down=max(0,slope-13)*(m?.0044:.005);
            const delay=max(across,down)+.28*min(across,down)+.21*(.53-face);
            a=e.a-max(0,delay+relief*.09+.062*flow+.015*maps[n+6]);
            if(kind===0)weight=clip(region+.37*ease(1-slope/141));
          }else if(kind===2){
            a=e.a-(.27+.39*(z*.02-.58)+abs(u)*(m?.00065:.00039)+.07*relief);
          }else{
            a=e.a-(kind===3?1.12:kind===5?1.22:.94)-.32*(z*.02-1.2)-.06*flow;
            if(kind===3)weight=.67;
          }
          if(a<=0)continue;
          // On the boards, let the two highlights build over the same
          // half-second. Keep the arrival times and the idle pulse intact.
          const boards=kind===2;
          const l=ease(a/(boards?.5:.215))*(1-ease((a-.5)/1.48));
          const roll=boards?ease(a/.46)*(1-ease((a-.46)/.6)):ease(a/.138)*(1-ease((a-.25)/.6));
          push=max(push,l*weight);
          edge=max(edge,roll*weight*(.77+.34*relief));
        }
        for(let i=0;i<gust.length;i++){
          const e=gust[i],u=x-e.x;
          if(e.paper&&kind!==3&&kind!==2||!e.paper&&kind!==2&&kind!==4&&kind!==5)continue;
          const r=y-e.y+.058*u;
          let a=e.a;
          if(e.paper){
            a-=kind===3?max(0,abs(y-e.y)-65)*.0015+abs(u)*.00081:.51+.00072*abs(u);
          }else if(kind===2){
            a-=max(0,abs(u)-76)*(m?.00118:.00077)+max(0,abs(r)-13)*.0059+.055*relief;
          }else a-=.66+.12*relief;
          const cut=ease(a/(kind===2?.36:.17))*(1-ease((a-.31)/1.32));
          push=max(push,cut*(kind===3||!e.paper&&kind===2?1:.66));
          edge=max(edge,cut*clip(.84+.52*relief));
        }
        const rakeLight=(kind===1||kind===2)?clip((.37*push+.85*edge)*(m?1.15:.95)):0;
        local.data[j]=255*rakeLight;
        if(rakeLight>.003)extra=true;
        if(push>0)v+=(1.37-v)*clip(push*amp)+.35*edge;
        // At peak daylight a little headroom remains for a user interaction.
        const hot=clip(.84*v),shade=clip(-v);
        if(hot>.001)warm=1;
        if(shade>.001)cool=1;
        pos.data[j]=255*hot;neg.data[j]=255*shade;
      }
      let seen=false;
      function expose(plate,mask){
        const a=seen?mix:wash;
        z.putImageData(mask,0,0);
        a.clearRect(0,0,W,H);
        a.drawImage(plate,0,0);
        if(f.press)lightOnSilk(a,plate,f);
        a.globalCompositeOperation='destination-in';
        a.drawImage(z.canvas,0,0,W,H);
        a.globalCompositeOperation='source-over';
        if(seen)wash.drawImage(a.canvas,0,0);
        seen=true;
      }
      if(cool)expose(cloudy,neg);
      if(warm)expose(sunny,pos);
      if(!seen)wash.clearRect(0,0,W,H);
      if(extra){
        z.putImageData(local,0,0);
        rake.clearRect(0,0,W,graze.height);
        rake.drawImage(graze,0,0,W,graze.height);
        rake.globalCompositeOperation='destination-in';
        rake.drawImage(z.canvas,0,-offset,W,H);
        rake.globalCompositeOperation='source-over';
        wash.drawImage(rake.canvas,0,offset);
      }
    };
  }
  const fineLight=m?lightGrid(84,99):lightGrid(172,63);
  const lowLight=m?lightGrid(49,59):lightGrid(99,39);
  function light(f,q){
    for(let i=0;i<levels.length;i++)levels[i]=pulse(f.t-i*.02);
    (q<.72||f.yard.length+f.gust.length>=4?lowLight:fineLight)(f);
  }

  // Coordinates in the plane of the tree: left to right, and up from
  // the rail. A stem narrows at every fork. Distance to each tapered
  // segment gives the core and soft penumbra, evaluated only at load.
  const N=384,M=320;
  function limb(lines,soft){
    const field=new Float32Array(N*M);
    let seed=156;
    function trace(ax,ay,r,bx,by,R){
      const A=.3*ax+72,B=.3*ay+59,U=.3*(bx-ax),V=.3*(by-ay);
      const reach=.3*(max(r,R)+soft*2.8),D=1/(U*U+V*V);
      const right=min(N,ceil(A+max(0,U)+reach)),bottom=min(M,ceil(B+max(0,V)+reach));
      for(let j=max(0,floor(B+min(0,V)-reach));j<bottom;j++)
        for(let i=max(0,floor(A+min(0,U)-reach));i<right;i++){
          const t=clip(((i-A)*U+(j-B)*V)*D);
          const dx=i-A-t*U,dy=j-B-t*V,d=(r+(R-r)*t)/soft;
          const s=soft*.3*sqrt(1+.49*d*d);
          const a=(1-exp(-1.16*d))*exp(-.5*(dx*dx+dy*dy)/(s*s));
          const k=j*N+i;
          if(a>field[k])field[k]=a;
        }
    }
    for(const [radius,...a] of lines){
      for(let i=2;i<a.length;i+=2){
        const x=a[i-2],y=a[i-1],u=a[i],v=a[i+1];
        const rad=t=>1.25+(radius-1.25)*((a.length-2-t)/(a.length-2))**.71;
        const r=rad(i-2),R=rad(i);
        const X=(x+u)*.5+10*(hash(seed++)-.5),Y=(y+v)*.5+9*(hash(seed++)-.5);
        trace(x,y,r,X,Y,(r+R)*.49);trace(X,Y,(r+R)*.49,u,v,R);
        if(i>=4&&r>3&&hash(seed++)>.46){
          const h=hash(seed++),angle=Math.atan2(v-y,u-x)+(h>.5?1:-1)*(.48+hash(seed++));
          const l=23+hash(seed++)*61,t=x+l*cos(angle),b=y+l*sin(angle);
          trace(x,y,min(r,6),t,b,1.7);
          trace(x+.62*(t-x),y+.62*(b-y),2.6,t-17*sin(angle),b+17*cos(angle),1);
        }
      }
    }
    return field;
  }
  const near=limb([
    [22,505,-120,434,-75,397,-3,342,37,312,79,263,116,199,131,157,159,115,163,54,202,4,201,-40,239],
    [14,312,79,242,72,190,31,139,27,83,33,30,29,-23,1],
    [9,139,27,106,60,82,104,37,124],
    [6,199,131,162,116,86,113,51,93,13,99],
    [15,342,37,351,108,373,158,364,241,332,282,311,337,276,368],
    [9,351,108,326,165,264,202,216,263,134,310],
    [6,264,202,222,206,178,237,118,229],
    [7,364,241,415,289,428,349,484,379],
    [9,397,-3,461,55,516,94,534,148,586,186]
  ],7.36);
  const far=limb([
    [16,94,716,107,622,165,563,206,534,278,520,360,479,429,464,493,417,537,399],
    [10,278,520,313,560,394,587,441,680],
    [12,107,622,35,564,-57,530],
    [16,-105,266,-20,291,27,276,90,279,144,342,245,364,290,413,314,485,386,558,432,584],
    [11,90,279,82,354,27,405,29,465],
    [10,245,364,263,397,248,481,207,570,189,628],
    [19,851,55,755,82,707,140,626,164,593,205,540,215,495,267,445,281,383,319,330,310,289,329],
    [9,593,205,569,149,530,124,491,65,449,34],
    [11,495,267,447,351,453,411,391,477,355,535,321,537],
    [9,447,351,410,364,379,397,339,405],
    [8,540,215,552,278,537,336,538,404],
    [8,453,411,492,449,511,505,508,583,581,672]
  ],13);
  function density(field,u,v){
    if(u<0||v<0||u>=N-1||v>=M-1)return 0;
    const l=u|0,b=v|0,i=b*N+l,x=u-l,y=v-b;
    const a=field[i]+x*(field[i+1]-field[i]);
    return a+y*(field[i+N]+x*(field[i+N+1]-field[i+N])-a);
  }

  // The light is transmitted through individual hanji panes. Two depths
  // of twigs flex about separate offscreen roots behind the door.
  const [px,py,pw,ph]=c.panes,[,,pw2,ph2]=c.trans;
  const paper=surface(pw2,ph2),fibre=stamp(c.trans);
  mount(paper,c.panes);
  function twigs(field,thickness){
    const a=surface(N,M),p=a.createImageData(N,M);
    for(let i=0;i<field.length;i++){
      const j=i*4;
      p.data[j]=72;p.data[j+1]=33;p.data[j+2]=21;
      p.data[j+3]=255*clip(field[i]*thickness);
    }
    a.putImageData(p,0,0);return a.canvas;
  }
  const spray=twigs(near,1),bough=twigs(far,1.32);
  function branches(f){
    const t=f.t,scale=m?1.3:1;
    paper.clearRect(0,0,pw2,ph2);
    if(t===0)return;
    const a=f.breeze,angle=t*2.06+.38*sin(t*.85), gust=f.bend, gust2=f.swirl;
    const dx=(.77*sin(angle)+.41*sin(t*3.23))*a;
    const dy=(.62*cos(angle-1.3)+.27*sin(t*4.07))*a;
    let shove=0,bob=0;
    for(const e of f.gust){
      const v=ease(e.a/.25)*(1-ease((e.a-.41)/1.87))*(e.paper?1:.32);
      shove+=v*(.4+.67*sin(e.a*5.1))*(e.x>px+pw/2?-1:1);
      bob+=v*sin(e.a*5.4+.36);
    }
    const F=f.rise+.6*gust;
    const strength=clip(F*(.31+.121*levels[60]+.39*gust+.066*gust2),0,.86);
    const u=pw2/pw, v=ph2/ph, z=m?3.59:3.34;
    function shade(pic,depth,alpha){
      const shift=scale*(14*dx+17*f.dx+clip(shove,-1,1)*73);
      const lift=scale*(12*dy+13*f.dy+clip(bob,-1,1)*38);
      paper.save();
      paper.globalAlpha=alpha;
      paper.scale(u,v);
      paper.translate(.5*pw+.88*depth*shift,.52*ph+lift*depth);
      paper.transform(1,depth*.05*dx,.043*depth*dy+.094*shove,1,0,0);
      paper.scale(.85*z,z);
      paper.drawImage(pic,-147-(depth>.8?0:20),-(m?166:161));
      paper.restore();
    }
    shade(bough,.58,.77*strength);
    shade(spray,1.12,strength);
    paper.globalCompositeOperation='destination-in';
    paper.drawImage(fibre,0,0);paper.globalCompositeOperation='source-over';
  }

  // The two strips of snow are disjoint. Clip to the photographed cap
  // and snowbank, leaving the jars, roof, pouch and floor clear.
  const dustTop=m?623:488,dustW=m?474:1338,dustH=(m?883:623)-dustTop;
  const powder=surface(dustW,dustH);
  mount(powder,[0,dustTop,dustW,dustH]);
  powder.translate(0,-dustTop);
  const snow=new Path2D(m?
    'M0 625H362V636H0Z M0 712H244L266 728H474V772L452 850H403V781H278L234 832V866L0 878Z':
    'M257 500H650V505H257Z M680 490H975V495H680Z M0 529H964L986 542H1096L1120 536H1338V570L0 619Z');

  // Precompute fine, wind-combed strands. Each has just a few broken
  // flecks in its core, with feathered tips instead of point lights.
  const wisps=[0,1,2].map(k=>{
    const a=surface(160,24),p=a.createImageData(160,24);
    for(let j=0;j<24;j++)for(let i=0;i<160;i++){
      const u=i/160,v=j/24,n=4*(160*j+i);
      const d=v-.53-.08*noise(i*.036,11*k);
      const fade=ease(u*3)*ease((1-u)*4)*exp(-22*d*d);
      const strand=noise(i*.074,j*.91+36*k);
      const grain=hash(i+160*j+197*k);
      p.data[n]=255;p.data[n+1]=251;p.data[n+2]=240;
      p.data[n+3]=fade*(clip(.34+.32*strand+.42*grain)*103+(grain>.994?107:0));
    }
    a.putImageData(p,0,0);return a.canvas;
  });
  function spindrift(f,q){
    powder.clearRect(0,dustTop,dustW,dustH);
    if(!f.t)return;
    powder.save();powder.clip(snow);
    function drift(k,x,y,age,dir,gain){
      const u=age/1.62;
      if(u<=0||u>=1)return;
      const wall=k===2,reach=wall?68:m?110:162;
      const run=dir*reach*u*(1.45-.45*u)*(1+.1*dir*f.dx);
      const slope=wall?0:m?.088:.046;
      const lift=(wall?1:m?6:4)*4*u*(1-u);
      const width=(wall?106:m?135:179)*(.77+.59*u);
      const height=wall?(m?11:7):(m?21:15)*(1.15-.34*u);
      powder.save();
      powder.globalAlpha=gain*ease(u/.29)*(1-ease((u-.34)/.66));
      powder.transform(dir,dir*slope,0,1,x+run,y+run*slope-lift);
      powder.drawImage(wisps[k],-width*.5,-height*.5,width,height);
      powder.restore();
    }
    function cap(x,age,dir,gain){
      const left=x<655;
      const u=m?clip(x,73,292):left?clip(x,335,574):clip(x,749,905);
      drift(2,u,m?632:left?503:493,age,dir,gain);
    }
    const j=floor((f.t+1.48)/5.83);
    for(let k=j-1;k<=j;k++)if(k%3!==2)
      cap(m?146+125*hash(k+14):456+450*hash(k+61),f.t-arrival(k)-.56,-1,.35+.09*levels[16]);

    // Sunlight leads. Successive touches share a single gust.
    let remaining=1;
    for(const e of f.yard){
      if(e.a<=.32||e.a>=2.25)continue;
      const x=clip(e.x,55,dustW-54),dir=x<(m?120:358)?1:-1;
      const y=clip(e.y,m?747:551,m&&x>220?768:deck(x)-21);
      drift(0,x,y,e.a-.32,dir,.68*remaining);
      if(q>=.68)drift(1,x-30*dir,y-9,e.a-.51,dir,.44*remaining);
      cap(x+dir*(m?51:123),e.a-.63,dir,.52*remaining);
      remaining*=1-ease((e.a-.32)/.47);
      if(remaining<.01)break;
    }
    powder.restore();
  }

  // A slit of reflected daylight crosses the weave, then the foil and
  // the cover's rolled edge. The elastic and spine stay registered.
  const [bx,by,bw,bh]=m?[433,495,506,555]:[1501,170,397,442];
  const nap=surface(bw,bh),shadowGold=stamp([fs,ft,fw,fh],'#9b5c1d');
  nap.save();nap.translate(-bx,-by);nap.clip(cover);
  nap.drawImage(photo,0,0);
  nap.globalCompositeOperation='multiply';
  nap.fillStyle='#ffc588';nap.fillRect(bx,by,bw,bh);
  nap.restore();
  const reflection=surface(bw,bh);
  let lastBook=false,lastCloth=false;
  function board(f){
    const t=f.t;
    let phase=-1,level=0;
    let cycle=floor((t-2.2)/9.82);
    if(day(cycle)>t)cycle--;
    if(day(cycle+1)<t)cycle++;
    const idle=(t-day(cycle)-.03)/2.44;
    if(idle>0&&idle<1){
      phase=idle;
      level=.35*ease(idle/.22)*(1-ease((idle-.74)/.25));
    }
    for(const e of f.yard){
      const travel=(e.a-1.02)/1.56;
      const amount=.75*ease(travel/.18)*(1-ease((travel-.71)/.29));
      if(amount>level){phase=travel;level=amount;}
    }
    if(f.book){
      level=f.book;
      phase=clip(f.flash/1.24);
    }
    if(lastCloth)g.drawImage(photo,bx,by,bw,bh,bx,by,bw,bh);
    else if(lastBook)g.drawImage(photo,fx,fy,fw,fh,fx,fy,fw,fh);
    lastCloth=!!f.book;
    lastBook=level>0;
    if(!lastBook)return;
    const center=fx-bx+fw*(-.11+1.22*phase),cy=fy-by+fh*.46;
    const half=fw*(m?.151:.129),wide=half*2.64;
    function blade(ctx,x,y,r,cloth){
      const grad=ctx.createLinearGradient(x-r,y-.27*r,x+r,y+.27*r);
      for(const [at,v] of (cloth?[[0,0],[.22,.06],[.39,.40],[.49,.93],[.61,.42],[.85,.02],[1,0]]:
                    [[0,0],[.16,.09],[.32,.42],[.46,.93],[.51,1],[.6,.81],[.75,.33],[1,0]]))
        grad.addColorStop(at,'rgba(255,245,191,'+v+')');
      return grad;
    }
    g.save();
    g.globalAlpha=level*(f.book?(m?.65:.56):.25);
    g.drawImage(shadowGold,fx,fy);
    // Only a direct press on the book sweeps the weave. Daylight and
    // light arriving from the yard touch the spine and foil alone.
    if(f.book){
      reflection.globalCompositeOperation='source-over';
      reflection.clearRect(0,0,bw,bh);
      reflection.drawImage(nap.canvas,0,0);
      reflection.globalCompositeOperation='destination-in';
      reflection.fillStyle=blade(reflection,center,cy,wide,true);
      reflection.fillRect(0,0,bw,bh);
      g.globalCompositeOperation='lighter';g.globalAlpha=level*(m?.91:.72);
      g.drawImage(reflection.canvas,bx,by);
    }
    glint.globalCompositeOperation='source-over';
    glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';
    glint.fillStyle=blade(glint,bx+center-fx,by+cy-fy,half,false);
    glint.fillRect(0,0,fw,fh);
    g.globalCompositeOperation='source-over';g.globalAlpha=level*.96;
    g.drawImage(glint.canvas,fx,fy);g.restore();
  }

  let lastPress=false;
  function draw(t,q=1){
    const f=air(t);
    // The base plate never needs repainting as a whole. Restore the
    // tiny moving pieces only. Full-width light is a separate texture.
    board(f);
    if(lastPress||f.press)g.drawImage(photo,...c.bag,...c.bag);
    else g.drawImage(photo,...rect,...rect);
    lastPress=!!f.press;
    press(f);
    typography(f);
    light(f,q);
    branches(f);
    spindrift(f,q);
  }
  return {draw,layers,w,h,tap,brush,clear};
}

  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="눈 마당에 아침 햇살 비추기"></button>'+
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[156,792]:[592,565]));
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
