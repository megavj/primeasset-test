/* 보험노트 | 연말정산 · 겨울 해가 진 뒤 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"ink":[60,110,1091,233],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,202,156,312],[166,202,267,313],[266,202,362,314],[370,202,476,313],[506,202,595,314],[611,202,700,314],[734,202,832,314],[839,202,934,314],[941,202,1041,314],[1048,207,1151,302]],"parts":{},"line":[60,333,1151,343],"lines":[[60,333,1151,343]],"words":"보험노트는보험을기록합니다.연말정산미리챙기세요","paper":{"bounds":[1413,501,460,198],"outline":["M1439.16 616.36 C1505.52 629.53 1665.12 557.7 1762.56 521.36 L1944.84 543.46 C1860 585.52 1700.4 643.39 1617.24 648.4 Q1528.2 645.64 1439.16 616.36Z","M1428.24 630.09 C1513.08 634.78 1662.6 564.09 1763.4 522.72 L1945.68 544.81 C1852.44 588.64 1704.6 654.38 1602.12 660.92 Q1515.18 653.18 1428.24 630.09Z","M1444.2 636.38 C1534.92 633.13 1666.8 565.3 1762.56 524.16 L1944.84 546.25 C1854.96 588.53 1706.28 651.51 1627.32 665.41 Q1535.76 655.08 1444.2 636.38Z"],"footprint":"M1319.04 651.58 L1759.2 493.6 L2130.48 538.88 L1702.08 711.71 Q1698.72 713.25 1693.68 712.77 L1319.88 655.03 Q1314.84 653.86 1319.04 651.58Z M1759.2 493.6 L2006.16 443.09 Q2017.92 440.49 2025.48 445.05 L2130.48 538.88 Z","grip":"M1875.96 505.27 1812.96 541.51 1817.16 555.98 1772.64 575.36 1772.64 590.71 1817.16 592.27 1840.68 569.61 1912.08 560.93 1965 552.35 1965 513.97Z","boxes":[[0,973,460,198],[468,973,460,198],[936,973,460,198],[0,1179,460,198],[468,1179,460,198]]},"w":2172,"h":724,"foil":[1340,194,1099,732,223,113],"typebox":[0,732,1091,233]};
const mobile={"ink":[40,54,959,213],"letters":[[40,58,92,105],[95,54,143,111],[149,59,201,105],[204,59,256,105],[258,56,310,110],[327,58,379,105],[382,54,430,111],[436,55,488,111],[505,54,553,111],[559,56,611,112],[614,54,667,111],[672,54,717,111],[726,54,777,112],[780,96,790,106],[40,142,125,239],[133,142,222,240],[222,142,307,241],[313,142,407,239],[433,142,511,241],[525,142,603,241],[633,142,719,241],[726,142,809,241],[815,142,903,241],[909,146,999,229]],"parts":{},"line":[40,258,999,267],"lines":[[40,258,999,267]],"words":"보험노트는보험을기록합니다.연말정산미리챙기세요","paper":{"bounds":[124,864,550,260],"outline":["M156 1014 C235 1037 425 944 541 898 L758 941 C657 996 467 1069 368 1071 Q262 1061.5 156 1014Z","M143 1033 C244 1045 422 953 542 900 L759 943 C648 1000 472 1085 350 1088 Q246.5 1071.5 143 1033Z","M162 1043 C270 1044 427 955 541 902 L758 945 C651 1000 474 1081 380 1096 Q271 1075.5 162 1043Z"],"footprint":"M13 1057 L537 858 L979 946 L469 1167 Q465 1169 459 1168 L14 1062 Q8 1060 13 1057Z M537 858 L831 801 Q845 798 854 805 L979 946 Z","grip":"M676 882 601 930 606 951 553 976 553 998 606 1003 634 972 719 964 782 955 782 900Z","boxes":[[0,1556,550,260],[558,1556,550,260],[0,1824,550,260],[558,1824,550,260],[0,2092,550,260]]},"w":1122,"h":1192,"foil":[732,439,0,1421,247,127],"typebox":[0,1200,959,213]};
// All paths are registered in the plate's native coordinates. The shared
// v1 clock passes a budget, never an absolute system time, into this scene.
function compose(c,photo,detail){
  const {w,h,ink,letters,line}=c,m=h>w;
  const [ix,iy,iw,ih]=ink,[fx,fy,...metal]=c.foil;
  const {min,max,ceil,floor,round,sin,cos,hypot,exp,abs,PI,sqrt}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
  const pulse=(a,up,hold,end)=>ease(a/up)*ease((end-a)/(end-hold));
  function surface(width,height){
    const el=document.createElement('canvas');el.width=width;el.height=height;
    return el.getContext('2d');
  }
  function cut(img,x,y,W,H){
    const a=surface(W,H);a.drawImage(img,x,y,W,H,0,0,W,H);return a;
  }
  function mask(box,color){
    const a=cut(detail,...box);
    a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,...box.slice(2));
    return a.canvas;
  }
  const g=surface(w,h),layers=[g.canvas];
  const inBox=(x,y,[l,t,r,b],pad=0)=>x>=l-pad&&y>=t-pad&&x<r+pad&&y<b+pad;
  const [bx,by,br,bb]=m?[718,300,1042,758]:[1310,67,1623,503];
  const cover=new Path2D(m?
    'M719 729L719 318Q719 302 735 302L1023 301Q1041 301 1041 318L1040 739L1000 756L770 747Z':
    'M1310 482L1315 87Q1315 70 1331 70L1604 68Q1623 68 1622 88L1620 486L1570 501L1363 498Z');
  const edgeY=x=>m?720-.06*x+.000012*x*x:697-.206*x+.000028*x*x;
  const packet=new Path2D(c.paper.footprint);
  const events=[],trail=[];
  let prev=null;
  function clear(){events.length=trail.length=0;prev=null;}
  function hit(x,y){
    for(let i=letters.length-1;i>=0;--i)if(inBox(x,y,letters[i]))return {kind:'letter',i};
    if(inBox(x,y,line,5))return {kind:'letter',i:letters.length};
    if(g.isPointInPath(packet,x,y)||pages.onTip(x,y))return {kind:'receipt'};
    const key=calculator.hit(x,y);
    if(key!==null)return {kind:'calculator',key};
    if(inBox(x,y,[bx-3,by,br+24,bb+40]))return {kind:'book'};
    return {kind:y<edgeY(x)?'city':'desk'};
  }
  function tap(t,x,y){
    const e={...hit(x,y),t,x,y};
    if(events.length>=30)events.shift();
    events.push(e);return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.44)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1.2)return;
    const mag=clip(l/max(.017,t-last.t)/1490,.04,1)*(touch?1.5:1);
    if(trail.length>=18)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.37))tap(t,x,y);
  }
  // Neighbouring cycles share an endpoint, but have unequal length and
  // different timings for dusk, reflected lamplight, and occupied floors.
  function atmosphere(t){
    const start=k=>10.15*k+(k?.88*(2*hash(97*k)-1):0);
    let k=floor(t/10.15);
    if(start(k)>t)k--;else if(start(k+1)<=t)k++;
    const a=t-start(k),d=start(k+1)-start(k);
    const peak=d*(k?.398+.095*hash(3*k+4):.441);
    const ramp=u=>.74*ease(u)+.26*clip(u);
    const p=ramp(a/peak)*ease((d-a)/(d-peak-.27))*(k?.91+.09*hash(k+6):1);
    const f={t,p,k,a,d,type:[],keys:[],win:[],desk:[],paper:[],draft:0,lamps:0,book:0,flash:0,u:0,v:0,x:0,y:0};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.54){trail.splice(n,1);continue;}
      const v=.43*ease(age/.13)*exp(-age*3.45);
      f.u+=v*e.u;f.v+=v*e.v;
      if(n===trail.length-1){f.x=e.x;f.y=e.y;}
    }
    f.u=Math.tanh(f.u);f.v=Math.tanh(f.v);
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],age=t-e.t,{kind,i}=e;
      if(age<0)continue;
      if(age>4.2){events.splice(n,1);continue;}
      const s=age/(m?1.1:1);
      if(kind==='letter'&&s<1.36)f.type.push([i,pulse(s,.14,.37,1.36)]);
      if(kind==='book'){
        const b=pulse(s,.16,.84,1.21);
        if(b>f.book){f.book=b;f.flash=s;}
      }
      if(kind==='calculator'&&age<2)f.keys.push({key:e.key,age});
      if(kind==='receipt'&&s<2.6&&f.paper.length<5)f.paper.push({...e,age:s});
      if(kind==='city'&&f.win.length<6)f.win.push({...e,age:s});
      if(kind==='desk'&&s<2.65&&f.desk.length<4)f.desk.push({...e,age:s});
      if(kind!=='receipt')f.draft=max(f.draft,pulse(s-.19,.31,.55,1.41));
      if(kind==='city')f.lamps=max(f.lamps,pulse(s-.34,.81,1.26,3.08));
      if(kind==='receipt')f.lamps=max(f.lamps,.47*pulse(s,.27,.63,2.1));
    }
    return f;
  }

  // Both the baked still and the live keys use this projection. One unit is
  // one key pitch, with the last column spanning two rows only for "+".
  function keyPlate(m,Path2D){
    const rear=m?
      'M70.8 844 Q70.8 840 78 834.7 L222.8 748.2 L266 714 Q272 708 282 709 L454 731.4 Q464 733 464 739':
      'M908.4 604 Q908.4 600 914 595.6 L1055.2 510.5 L1101.5 476.7 Q1107 471.5 1117.3 473 L1267 499.1 Q1275.3 500.4 1275.3 505.8';
    const rim=m?
      ' Q464 741 459 745 L310 873 Q303 879.7 287 877.7 L81.5 847.8 Q70.8 846.5 70.8 844 Z':
      ' Q1275.3 508 1270 512.6 L1115.2 640.2 Q1108.7 646 1092.4 643.1 L917 607.6 Q908.4 606 908.4 604 Z';
    const base=m?
      ' L464 759 Q464 762.5 459 766.5 L310 891 Q303 897.7 287 895.7 L81.5 864.8 Q70.8 863.5 70.8 858 Z':
      ' L1275.3 526 Q1275.3 530.3 1270 534.9 L1115.2 657.2 Q1108.7 663 1092.4 660.1 L917 622.7 Q908.4 621 908.4 618 Z';
    const [[x,y],[r,t],[a,b],[l,d]]=m?
      [[216,758],[390,782],[297,859],[99,831]]:
      [[1049,521],[1207,550],[1104,625],[932,591]];
    const e=r-a,f=l-a,h=t-b,j=d-b,s=x-r+a-l,n=y-t+b-d,D=e*j-f*h;
    const A=(s*j-f*n)/D,B=(e*n-s*h)/D,ux=r-x+A*r,uy=t-y+A*t,vx=l-x+B*l,vy=d-y+B*d;
    const point=(u,v)=>{
      const z=4.8+A*u+B*v;
      return [(4.8*x+ux*u+vx*v)/z,(4.8*y+uy*u+vy*v)/z];
    };
    function unproject(X,Y){
      const a=ux-A*X,b=vx-B*X,c=uy-A*Y,d=vy-B*Y,z=4.8/(a*d-b*c);
      return [z*(d*(X-x)-b*(Y-y)),z*(a*(Y-y)-c*(X-x))];
    }
    function cap(u,v,w,h,r){
      const path=new Path2D(),x=u+w,y=v+h;
      path.moveTo(...point(u+r,v));
      for(const [i,j,a,b,c,d] of [[x-r,v,x,v,x,v+r],[x,y-r,x,y,x-r,y],
          [u+r,y,u,y,u,y-r],[u,v+r,u,v,u+r,v]]){
        path.lineTo(...point(i,j));path.quadraticCurveTo(...point(a,b),...point(c,d));
      }
      path.closePath();return path;
    }
    const caps=[],depth=m?4.1:3.6;
    for(let row=0;row<5;row++)for(let col=0;col<5;col++){
      if(row===4&&col===4)continue;
      const v=row+.065,height=col===4&&row===3?1.67:.67;
      const [cx,cy]=point(col+.4,v+height/2);
      const w=point(col+.8,v)[0]-point(col,v+height)[0];
      const top=point(col,v)[1],bottom=point(col+.8,v+height)[1];
      caps.push({row,col,v,cx,cy,w,top,bottom,height,path:cap(col,v,.8,height,.129)});
    }
    return {caps,point,unproject,cap,depth,body:new Path2D(rear+base),face:new Path2D(rear+rim)};
  }
  const calculator=(()=>{
    const {caps,body,unproject,depth}=keyPlate(m,Path2D);
    function hit(x,y){
      if(!g.isPointInPath(body,x,y))return null;
      const [u,v]=unproject(x,y);
      let index=0,best=Infinity;
      caps.forEach(({col,v:top,height},i)=>{
        const dx=max(0,col-u,u-col-.8),dy=max(0,top-v,v-top-height);
        const dist=dx*dx+dy*dy;
        if(dist<best){index=i;best=dist;}
      });
      return index;
    }
    function press(k,z){
      const drop=depth*z;
      g.save();
      g.globalAlpha=.9*z;g.fillStyle='#16131a';g.fill(k.path);
      g.translate(0,drop);g.clip(k.path);
      g.globalAlpha=ease(z/.20);
      g.drawImage(photo,k.cx-54,k.cy-30,108,60,k.cx-54,k.cy-30,108,60);
      const shade=g.createLinearGradient(0,k.top,0,k.bottom);
      shade.addColorStop(0,'#090d16');shade.addColorStop(.75,'#151827c0');shade.addColorStop(1,'#25293560');
      g.fillStyle=shade;g.globalAlpha=(m?.68:.59)*z;g.fillRect(k.cx-54,k.cy-30,108,60);
      g.restore();
    }
    function draw(f){
      if(!f.keys.length)return;
      // Several touches can affect one key. Keep the strongest reflection
      // instead of adding the exposures, preserving the pad-printed digits.
      const down=[],gleam=[];
      for(const {key,age} of f.keys){
        const t=age/(m?1.17:1);
        if(t<0||t>1.55)continue;
        down[key]=max(down[key]||0,ease(t/.134)*ease((.68-t)/.33));
        const a=caps[key];
        caps.forEach((b,j)=>{
          const dx=b.col-a.col,dy=b.row-a.row,dist=hypot(dx,dy);
          if(dist>1.6)return;
          const u=(t-(j===key?.53:.195-.127*dx+.064*dy))/.58;
          if(u<=0||u>=1)return;
          const level=ease(u/.33)*ease((1-u)/.53)*(dist>1?.62:1);
          if(level>(gleam[j]?.level||0))gleam[j]={level,u};
        });
      }
      g.save();
      gleam.forEach(({level,u},j)=>{
        const fade=ease(1-(down[j]||0)*3);
        if(!fade)return;
        const b=caps[j],r=b.w*.46,x=b.cx+r*(1.32-2.64*u);
        const light=g.createLinearGradient(x-r,b.cy+r*.32,x+r,b.cy-r*.32);
        light.addColorStop(0,'rgba(255,217,160,0)');
        light.addColorStop(.49,'#fff2d5');
        light.addColorStop(1,'rgba(255,233,198,0)');
        g.fillStyle=light;g.globalAlpha=(m?.77:.61)*level*fade;g.fill(b.path);
      });
      down.forEach((z,j)=>{if(z>.001)press(caps[j],z);});
      g.restore();
    }
    return {hit,draw};
  })();

  // Window banks are registered to the actual glazing, one elevation per row.
  // [left,top,columns,floors,column pitch,floor height,width,height,slope].
  const city=(()=>{
    const faces=m?[
      [32,439,4,13,9,13,5,6.5,0],[95,439,7,11,9.5,13.4,6.7,6,0],
      [101,596,7,3,11,12,7,6,0],[74,623,4,6,8,11,5,5,0],
      [1,646,5,5,12,16,7,7,0],[180,523,6,10,9.3,11.5,6,5,0],
      [199,487,10,3,9.5,11.5,6,5,0],[239,519,6,12,9.4,9.2,6.5,5.6,0],
      [202,666,6,3,12,11,7,6,-.07],[309,561,4,9,8,8.8,5,4,0],
      [367,677,6,2,9,10,5,5,-.08],[477,545,6,7,8,8.6,5,4,0],
      [518,479,3,4,6,7,4,4,0],[546,511,2,11,7,10,4,6,0],
      [569,518,6,12,10.7,10.3,6,5.3,0],[636,521,3,14,8,11,5,6,.09],
      [674,544,4,10,9,12,5,6,0],[633,425,5,7,8,8,5,4,0],
      [504,650,9,4,10.4,11,7.6,6.4,-.05],[1075,546,5,9,9,11,6,5,0],
      [455,447,7,6,6,7,3,3,0],[229,451,8,3,6,6,3,3,0]
    ]:[
      [4,550,5,8,8,17.8,5,6,0],[91,582,6,6,9.5,15,6.8,7,0],
      [127,427,5,5,7,10,4,5,0],[209,554,3,8,8.1,10,5,5,0],
      [251,583,7,4,7.6,10,4,4,0],[295,417,3,13,7,12,3.8,4.3,0],
      [345,409,7,14,8,8.6,5,4.2,0],[346,544,10,6,8.2,9.4,5.4,4,0],
      [478,458,6,12,7,10.4,4.4,4,0],[527,453,6,13,9.2,7.35,6,3.7,0],
      [525,544,5,4,10,8,5,4,0],[596,517,4,7,8,8,5,3,0],
      [796,466,10,8,9,7,5,3.6,0],[840,425,6,3,7.7,6,4,3,0],
      [931,465,8,5,8,9,5.5,5,.01],[1109,396,6,10,9,8,5.3,4,0],
      [1199,358,3,13,8,9,5,4,0],[1231,356,7,13,8,8.9,5,4,0],
      [1656,304,5,12,6,9,4,4,0],[1691,301,7,13,7.2,9.3,4.4,4.4,0],
      [1779,222,3,14,8.4,13,4,6,-.06],[1811,218,10,18,9.5,10.4,5.5,5.2,.018],
      [1911,166,6,16,7.3,13,4,7,-.12],[1965,156,10,19,9.1,12.7,5.3,8,.019],
      [2090,63,9,12,7.7,16.75,4.9,9,-.21],[2090,282,9,6,7.7,16.75,5.3,9.2,-.055]
    ];
    // Integrate a soft rectangular aperture into a tiny sprite, preserving
    // mullions and using the same lens softness on car lights and windows.
    const rooms=[];
    function bank(W,H,gap,n,id,seed=0,skew=0){
      const blur=(m?1.57:1.17)*(seed ? 1.08+.2*hash(seed+733) : 1);
      const pad=ceil(blur*4),width=ceil(W+(n-1)*gap)+pad*2,height=ceil(H+abs(skew*gap*(n-1)))+pad*2;
      const a=surface(width,height),img=a.createImageData(width,height);
      const tint=[[255,207,146],[255,230,190],[255,184,116],[253,224,182],[255,120,79],[242,231,212]][id];
      // Each suite has a different combination of blinds and dark offices.
      // Bake sloping floors and gaps into a single sprite before playback.
      const stripe=Array.from({length:n},(_,c)=>{
        const u=seed*11+c;
        const dim=c&&c<n-1&&hash(u+153)<.49;
        return [seed?width/2+(c-(n-1)/2)*gap:pad+W*.5+c*gap,height/2+(c-(n-1)/2)*gap*skew,
          seed?H*(.32+.2*hash(u+959))+blur*.62:0,
          !seed?1-.065*((c+id)%4):dim ? .04 : .65+.35*hash(u+277)];
      });
      for(let j=0;j<height;j++)for(let i=0;i<width;i++){
        let emission=0;
        for(const [x,y,h,b] of stripe){
          const dx=abs(i+.5-x),dy=abs(j+.5-y);
          if(seed){
            const ax=(dx/(W*.41+blur*.61))**2,ay=(dy/h)**2;
            const r=ax+ay-.72*ax*ay/(ax+ay+.01);
            emission+=(.94*exp(-.74*r*sqrt(r))+.14*exp(-.28*r))*b;
          }else{
            const r=(max(0,dx-W*.34)**2+max(0,dy-H*.36)**2)/(blur*blur);
            emission+=(.86*exp(-.57*r)+.12*exp(-.095*r))*b;
          }
        }
        const o=(j*width+i)*4;
        for(let n=0;n<3;n++)img.data[o+n]=tint[n];
        img.data[o+3]=255*clip(emission);
      }
      a.putImageData(img,0,0);return a.canvas;
    }
    for(const [id,[x,y,cols,levels,gap,dy,W,H,skew]] of faces.entries()){
      const seed=id+(m?101:1),density=.55+.37*hash(seed+381);
      const span=min(cols,2+floor(hash(seed+232)*5));
      const warmth=hash(seed+113);
      for(let r=0;r<levels;r++){
        const i=id*61+r,j=seed*61+r,n=1+floor(hash(j+69)*span);
        const col=floor(hash(j+221)*(cols-n+1));
        if(hash(j+487)>density)continue;
        const mid=(col+(n-1)/2)*gap;
        const t=.59*hash(j+2321)+.41*warmth;
        const img=bank(W,H,gap,n,t<.24?5:t<.46?1:t<.74?0:2,j,skew);
        rooms.push({i,id,img,x:x+mid,y:y+dy*r+skew*mid,level:.59+.39*hash(i+72),detail:hash(i+131)});
      }
    }
    const lamps=[bank(m?8:5,3,5,1,3),bank(6,2.8,4,1,4)];
    // Each lane has its own curve, respect the occlusion at either end.
    const path=m?[
      [[409,464],[413,477],[391,486],[340,495],[326,501],[341,509],[388,522],[424,537],[431,548],[416,562],[386,582],[366,598],[378,614],[405,632],[426,656]],
      [[417,469],[420,481],[380,492],[344,500],[364,510],[414,524],[444,538],[448,550],[433,563],[409,583],[404,599],[422,620],[457,643]]
    ]:[
      [[701,438],[691,448],[652,454],[632,460],[649,469],[684,482],[710,496],[717,507],[702,521],[681,538],[664,556],[661,568]],
      [[704,441],[696,448],[654,457],[640,462],[661,471],[708,485],[731,499],[730,510],[716,524],[698,540],[697,561]]
    ];
    const tail=surface(10,10);
    tail.drawImage(lamps[0],0,0,10,10);
    tail.globalCompositeOperation='source-in';tail.fillStyle='#703e38';tail.fillRect(0,0,10,10);
    function traffic(t,level,q){
      for(let side=0;side<2;side++){
        const a=path[side],step=side?1.41:1.27,clock=t+.23*sin(.64*t)+side*3.4+1.84;
        const j=floor(clock/step);
        for(let i=j;i>j-8;i--){
          const r=(clock-step*(i+.49*hash(i+59*side)))/(side?8.5:7.5);
          if(r<=0||r>=1)continue;
          const u=(side?1-r:r),p=u*(.71+.29*u)*(a.length-1);
          const k=min(a.length-2,floor(p)),b=p-k;
          const [x,y]=a[k],dx=a[k+1][0]-x,dy=a[k+1][1]-y;
          const gain=(i<j-4?ease((q-.42)/.32):1)*(.60+.36*hash(i+26*side))*ease(r*9)*ease((1-r)*9)*level;
          const z=(.45+.94*u)*(m?1.13:1);
          g.save();g.translate(x+dx*b,y+dy*b);g.rotate(Math.atan2(dy,dx));g.scale(z,z*.86);
          const img=lamps[side];
          // A small gap in each queue separates the moving light from the
          // defocused, long-exposure road. The two lanes never reverse.
          g.globalCompositeOperation='source-over';
          g.globalAlpha=clip(gain*.41);g.drawImage(tail.canvas,side?3:-13,-5,10,10);
          g.globalCompositeOperation='lighter';
          g.globalAlpha=clip(gain*1.08);
          g.drawImage(img,-img.width/2,-img.height/2);
          g.restore();
        }
      }
    }
    return f=>{
      const {t,p,a,d,k,win,q}=f;
      const wind=hypot(f.u,f.v);
      g.save();
      for(const r of rooms){
        const {x,y,i,id,img,level,detail}=r;
        const quality=detail>.81?ease((q-.48)/.35):1;
        if(quality===0&&!win.length)continue;
        const phase=hash(i*29+61*k+5),block=hash(id*59+45*k);
        const delay=.15+(.44*block+.56*phase)*(d*.39);
        const finish=d*(.61+.36*hash(7*i+24*k));
        const base=level*ease((a-delay)/(1.05+.49*detail))*ease((finish-a)/1.31)*(.40+.60*p);
        let v=base*quality*(hash(164*i+k)>.31?.88:.17);
        for(const e of win){
          const dx=x-e.x,dy=y-clip(e.y,m?430:109,m?670:635);
          const dist=sqrt(dx*dx+dy*dy*.59);
          const age=e.age-(m?.00128:.00082)*dist-.067*detail;
          const power=pulse(age,.27+.44*ease(dist/421),1.04,2.39);
          v=max(v,power*(.99-.26*ease(dist/(w*.6)))*(.92+.08*level));
        }
        if(wind>.03)v+=.36*wind*ease(1-hypot(x-f.x-77*f.u,y-f.y-50*f.v)/236);
        if(v<.012)continue;
        g.globalAlpha=clip(v*(m?1.12:1));
        g.drawImage(img,x-img.width*.5,y-img.height*.5);
      }
      g.globalCompositeOperation='lighter';
      traffic(t,ease(t/.86)*(.63+.23*p),q);
      g.restore();
    };
  })();

  // The same individually curved stock that was laid on the desk for the
  // poster. Two clean exposures reveal the stationary stack below.
  const pages=(()=>{
    const {bounds:[X,Y,W,H],boxes,outline}=c.paper;
    const edges=outline.map(path=>new Path2D(path));
    // Both exposures already include the clip. Cut its silhouette and wire
    // out of the moving stack once, with a soft edge beside the shadows.
    const grip=new Path2D(c.paper.grip);
    function fixed(extra){
      const mask=surface(W,H);
      mask.translate(-X,-Y);mask.lineJoin='round';mask.fill(grip);
      for(let i=8;i>=0;i--){
        mask.globalAlpha=1/(i+1);
        mask.lineWidth=extra+1+i*2;
        mask.stroke(grip);
      }
      return mask.canvas;
    }
    const topMask=fixed(0),lowerMask=fixed(20);
    function plate(box){
      const a=surface(W,H);
      a.imageSmoothingQuality='high';a.drawImage(detail,...box,0,0,W,H);
      return a;
    }
    // The backing disappears first, the upper slip last. Fading all four
    // through the same range would let the dark kraft show through the face.
    function taper(a,idx){
      const r=W*(.996-.046*idx),fade=a.createLinearGradient(r-W*.044,0,r,0);
      fade.addColorStop(0,'black');fade.addColorStop(1,'transparent');
      a.globalCompositeOperation='destination-in';a.fillStyle=fade;a.fillRect(0,0,W,H);
      a.globalCompositeOperation='destination-out';a.drawImage(idx?lowerMask:topMask,0,0);
      return a.canvas;
    }
    // Cover the complete union of the resting tips, while leaving the
    // surrounding desk exposure and the clamped end undisturbed.
    const unveil=surface(W,H);
    unveil.save();unveil.translate(-X,-Y);
    unveil.fillStyle=unveil.strokeStyle='#fff';unveil.lineJoin='round';
    for(const edge of edges){
      for(const width of [36,28,22,17,13,10]){
        unveil.lineWidth=width;unveil.globalAlpha=width===10?1:.28;unveil.stroke(edge);
      }
      unveil.fill(edge);
    }
    unveil.restore();
    const raw=boxes.slice(0,3).map(plate);
    // The diffuse shadow is cast onto the next sheet, and bends with that
    // sheet. Precompute both the one-leaf breeze and the three-leaf fan.
    function shadow(i){
      const a=surface(W,H);
      a.globalAlpha=.105;
      for(let n=0;n<13;n++){
        const r=(i===0?9:6)*sqrt(n/13);
        a.drawImage(raw[i].canvas,-4+cos(2.4*n)*r,6+sin(2.4*n)*r);
      }
      a.globalCompositeOperation='source-in';
      a.globalAlpha=1;a.fillStyle='#632d0c';a.fillRect(0,0,W,H);
      return a.canvas;
    }
    const shades=raw.map((_,i)=>shadow(i));
    function leaf(i){
      const a=surface(W,H);
      a.drawImage(raw[i].canvas,0,0);
      a.globalCompositeOperation='source-atop';
      if(i){
        a.globalAlpha=.45;a.drawImage(shades[i-1],0,0);
      }
      const light=a.createLinearGradient(0,H,W*.89,H*.52);
      light.addColorStop(0,i?'#e7bf96':'#ffedcc');
      light.addColorStop(.36,i?'#a46749':'#ffe3bf');
      light.addColorStop(.76,i?'#ce8b5f':'#dc9854');
      light.addColorStop(1,'transparent');
      a.globalAlpha=i?.13:.055;a.fillStyle=light;a.fillRect(0,0,W,H);
      a.globalAlpha=1;
      return taper(a,i);
    }
    const open=[0,1,2].map(leaf);
    function backing(box){
      const a=plate(box);
      a.globalAlpha=.42;a.drawImage(shades[2],0,0);
      a.globalAlpha=1;a.globalCompositeOperation='destination-in';a.drawImage(unveil.canvas,0,0);
      return taper(a,3);
    }
    const floorDay=backing(boxes[3]),floorNight=backing(boxes[4]);
    const idleBase=surface(W,H);
    for(const i of [2,1])idleBase.drawImage(open[i],0,0);
    // Cache the small source rectangles instead of submitting the full
    // receipt texture for every single tangent in every animation frame.
    function split(src,N){
      const bounds=[[.49,.79],[.46,.91],[.34,.97],[.20,.94],[.06,.81],[.14,.66]];
      const limit=(u,j)=>{const k=min(floor(u*5),4);return H*(bounds[k][j]+(bounds[k+1][j]-bounds[k][j])*(u*5-k));};
      return Array.from({length:N},(_,n)=>{
        const l=round(n*W/N),r=round((n+1)*W/N);
        const top=max(0,floor(min(limit(l/W,0),limit(r/W,0)))-10);
        const b=min(H,ceil(max(limit(l/W,1),limit(r/W,1)))+10);
        return {l,r,top,img:cut(src,l,top,r-l,b-top).canvas};
      });
    }
    const airBands=split(open[0],5);
    const normal=open.map((src,i)=>split(src,[13,9,7][i]));
    const simple=open.map((src,i)=>split(src,i?5:7));
    function bend(bands,lift,i,point){
      // A short, travelling flex reaches the tip after a disturbance
      // closer to the clip. Stop all motion before the end of the backing.
      const curve=u=>{
        const v=1-u;
        const flex=point?point.bow*exp(-31*(u-point.at)**2)*ease(v*3):0;
        return (lift*v*v*(1.11-.11*v+i*.19*(1-v))+flex)*ease((.82-u)/.21);
      };
      let shift=0;
      for(let n=bands.length-1;n>=0;n--){
        const {l,r,top:t,img}=bands[n];
        const top=curve(l/W),end=curve(r/W),span=r-l;
        const delta=top-end;
        const contraction=delta*delta/(2.13*span)+.052*delta;
        const s0=shift+contraction;
        const a=round(l+s0),b=round(r+shift);
        shift=s0;
        if(b<=a)continue;
        g.setTransform((b-a)/span,delta/span,0,1,X+a,Y-top);
        g.drawImage(img,0,t);
      }
    }
    let rise=[0,0,0];
    function render(f){
      const {t,u,v,q}=f;
      const air=ease(t/.77)*(.49+.28*sin(1.67*t-.8)+.14*sin(2.61*t+.4)+.13*sin(.84*t));
      const wind=clip(air+.42*abs(u)+.38*max(0,-v),0,1.5);
      const idle=(m?15:10)*wind+(m?9:6)*f.draft;
      const z=[idle,0,0],touch=[];
      for(const e of f.paper){
        const start=clip((e.x-X)/W,.08,.87);
        for(let i=0;i<3;i++){
          const dt=e.age-.146*i;
          const travel=dt-start*.126;
          const lift=pulse(travel,.365+i*.041,.72+.09*i,2.18-.173*i);
          const tip=(m?94:80)*[1,.622,.302][i]*lift;
          const bow=(m?22:15)*[1,.67,.29][i]*pulse(dt,.19,.28,.65);
          if(tip+bow>z[i]){
            z[i]=max(z[i],tip);
            touch[i]={at:start-.62*dt,bow};
          }
        }
      }
      rise=z;
      if(!t)return;
      g.save();
      const fan=z[1]>.1||touch[1];
      if(!fan)g.drawImage(idleBase.canvas,X,Y);
      for(let i=fan?2:0;i>=0;i--){
        const bands=i===0&&z[0]<=idle?airBands:q>.68?normal[i]:simple[i];
        bend(bands,z[i],i,touch[i]);
        g.setTransform(1,0,0,1,0,0);
      }
      // Ease into the layered version as a unit. Independent alpha ramps
      // would briefly expose the kraft through the slip.
      if(t<.4&&!f.paper.length){
        g.globalAlpha=1-ease((t-.04)/.36);g.drawImage(photo,X,Y,W,H,X,Y,W,H);
      }
      g.restore();
    }
    // Tapping the visibly lifted free tip again should never hit the stand.
    render.onTip=(x,y)=>{
      const u=(x-X)/W;
      if(u<0||u>1.13)return false;
      return edges.some((edge,i)=>{
        const up=rise[i]*max(0,1-u)**2;
        return g.isPointInPath(edge,x-up*(.05+rise[i]/W*.55),y+up);
      });
    };
    render.clearDesk=(a,dark=false)=>a.drawImage(dark?floorNight:floorDay,X,Y);
    return render;
  })();

  // Optical bounce onto the desk, the pages and the book. Masked fragments
  // of the actual lit still keep the grain fixed along the full light path.
  const lighting=(()=>{
    const y0=m?660:379,H=h-y0;
    // The paper, wood and type remain at native resolution underneath.
    // Only the broad lamp field is sampled on a 1/4-scale grid.
    const S=4,sw=ceil(w/S),sh=ceil(H/S);
    const desk=surface(sw,sh),pane=surface(sw,sh);
    const tabletop=new Path2D(m?
      'M0 720L275 705L715 682V786L1061 802L1069 770V671L1122 668V1192H0Z':
      'M0 697L188 659L641 574L1059 505L1107 474L1198 487L1310 471L1310 530L1620 542L1641 515L1641 438L1880 410L2172 383V724H0Z');
    desk.scale(1/S,1/S);desk.translate(0,-y0);desk.clip(tabletop);desk.drawImage(photo,0,0);pages.clearDesk(desk);
    // Small gain in the red channel but retain blue in the highlights.
    desk.globalCompositeOperation='multiply';desk.fillStyle='#ffe6ca';desk.fillRect(0,y0,w,H);
    // Two fixed, overlapping eyelights follow the off-camera lamp. Blend
    // the underlying plate itself, so highlights never exceed the film curve.
    function prepared(left,top,r,b){
      const a=surface(r-left,b-top);
      a.save();a.translate(-left,-top);a.clip(tabletop);
      a.drawImage(photo,0,0);pages.clearDesk(a);
      a.globalCompositeOperation='screen';a.globalAlpha=.35;
      a.drawImage(desk.canvas,0,y0,sw*S,sh*S);
      a.restore();a.globalCompositeOperation='destination-in';
      const fade=a.createLinearGradient(0,0,r-left,0);
      for(const [t,v] of [[0,0],[.19,.29],[.4,.85],[.54,1],[.7,.84],[.83,.38],[1,0]])
        fade.addColorStop(t,'rgba(0,0,0,'+v+')');
      a.fillStyle=fade;a.fillRect(0,0,r-left,b-top);
      return [a.canvas,left,top];
    }
    const spillRight=prepared(...(m?[385,665,1330,h]:[1405,378,2420,h]));
    const spillLeft=prepared(...(m?[0,y0,813,h]:[724,y0,1872,h]));
    pane.scale(1/S,1/S);
    function cast(center,y,level,radius,along,phase){
      if(level<.004)return;
      const x0=max(0,floor(center-radius)),x1=min(w,ceil(center+radius));
      if(x1<=x0)return;
      pane.globalCompositeOperation='source-over';pane.clearRect(0,0,sw*S,sh*S);
      pane.drawImage(desk.canvas,0,0,S*sw,S*sh);
      pane.globalCompositeOperation='destination-in';
      const fall=pane.createLinearGradient(center-radius,0,center+radius,0);
      for(const [a,p] of [[0,0],[.19,.19],[.42,.97],[.58,.95],[.75,.5],[1,0]])
        fall.addColorStop(a,'rgba(0,0,0,'+p+')');
      pane.fillStyle=fall;pane.fillRect(0,0,sw*S,sh*S);
      if(along){
        const theta=m?.215:.184,z=y-y0;
        const r=(m?136:98)*(1+.5*phase);
        const streak=pane.createLinearGradient(center-theta*r,z-r,center+theta*r,z+r);
        for(const [a,p] of [[0,0],[.18,.16],[.36,.66],[.45,.86],[.49,1],[.53,.77],[.61,.93],[.71,.44],[.89,.08],[1,0]])
          streak.addColorStop(a,'rgba(0,0,0,'+p+')');
        pane.fillStyle=streak;pane.fillRect(0,0,sw*S,sh*S);
      }
      g.globalAlpha=clip(level);
      g.drawImage(pane.canvas,0,y0,sw*S,sh*S);
    }
    // A broken reflection of the desk at a grazing angle in the glass.
    const [rx,ry,rw,rh]=m?[0,521,712,141]:[0,401,899,122];
    const reflection=surface(rw,rh);
    reflection.save();reflection.translate(0,rh);reflection.scale(1,-1);
    reflection.drawImage(photo,m?64:175,m?905:656,m?294:635,m?24:59,0,0,rw,rh);
    reflection.restore();
    reflection.globalCompositeOperation='destination-in';
    const spread=reflection.createLinearGradient(0,0,0,rh);
    for(const [s,v] of [[0,0],[.27,.36],[.46,.97],[.59,.62],[1,0]])spread.addColorStop(s,'rgba(0,0,0,'+v+')');
    reflection.fillStyle=spread;reflection.fillRect(0,0,rw,rh);
    const taper=reflection.createLinearGradient(0,0,rw,rh*.6);
    taper.addColorStop(0,'transparent');taper.addColorStop(.4,'black');taper.addColorStop(1,'transparent');
    reflection.fillStyle=taper;reflection.fillRect(0,0,rw,rh);
    return f=>{
      const {a,d,p,u,v,lamps}=f;
      const wind=hypot(u,v);
      const next=a/d;
      const light=pulse(next,.443,.56,.94);
      g.save();
      // The near side warms first. A slower return on the inner side
      // keeps the motion from looking like the rising half played backwards.
      g.globalAlpha=clip(pulse(next,.34,.49,.85)*(m?.52:.46)+lamps*.61);
      if(g.globalAlpha>.004)g.drawImage(...spillRight);
      g.globalAlpha=clip(pulse(next-.16,.38,.53,.84)*(m?.24:.21)+lamps*(m?.62:.56));
      if(g.globalAlpha>.004)g.drawImage(...spillLeft);
      g.globalCompositeOperation='screen';
      if(light+lamps>.008){
        g.globalAlpha=.095*light+.095*lamps;
        g.drawImage(reflection.canvas,rx+7*u,ry+3*v);
      }
      // Follow a group of neighbouring fibres through each contact point.
      let best=0,pick;
      for(const e of f.desk){
        const b=pulse(e.age,.23,.63,2.51);
        if(b>best){best=b;pick=e;}
      }
      if(best){
        const {age,x,y}=pick;
        const roll=clip((age-.29)/1.75),shift=(x>w*.61?-1:1)*roll*(m?389:520);
        cast(x+shift,y-shift*(m?.215:.184),(m?.81:.62)*best,
          (m?318:379)+(m?295:449)*ease(age/1.1),true,ease(roll));
      }
      if(wind>.04&&f.y>y0)cast(f.x+u*95,f.y+70*v,.21*wind,317,true,0);
      g.restore();
    };
  })();
  // Two responses of the same cloth. A faint changing sidelight, and the
  // specular slit travelling across the stamped gold during a direct press.
  const bookLight=(()=>{
    const W=br-bx,H=bb-by,cloth=surface(W,H);
    cloth.save();cloth.translate(-bx,-by);cloth.clip(cover);cloth.drawImage(photo,0,0);cloth.restore();
    cloth.globalCompositeOperation='destination-out';cloth.drawImage(mask(metal,'black'),fx-bx,fy-by);
    cloth.globalCompositeOperation='source-atop';
    const dye=cloth.createLinearGradient(0,0,W,H*.12);
    dye.addColorStop(0,'rgba(12,11,19,.75)');dye.addColorStop(.52,'rgba(28,17,20,.53)');
    dye.addColorStop(.91,'rgba(49,25,12,.18)');dye.addColorStop(1,'rgba(76,31,16,.1)');
    cloth.fillStyle=dye;cloth.fillRect(0,0,W,H);
    const stripe=surface(W,H),metalMask=mask(metal,'#fff7d8');
    const flash=surface(metalMask.width,metalMask.height);
    return f=>{
      const gain=.20*f.p+.34*f.lamps;
      g.save();
      if(gain>.005){
        g.globalCompositeOperation='lighter';g.globalAlpha=gain;g.drawImage(cloth.canvas,bx,by);
      }
      if(f.book){
        const power=f.book,center=fx-bx+metalMask.width*(-.054+1.14*f.flash);
        const cy=fy-by+metalMask.height*.36;
        const radius=m?100:75;
        stripe.globalCompositeOperation='source-over';stripe.clearRect(0,0,W,H);
        stripe.drawImage(cloth.canvas,0,0);
        stripe.globalCompositeOperation='destination-in';
        const band=stripe.createLinearGradient(center-radius,cy-radius*.30,center+radius,cy+radius*.30);
        for(const [s,v] of [[0,0],[.31,.28],[.48,1],[.63,.56],[1,0]])band.addColorStop(s,'rgba(0,0,0,'+v+')');
        stripe.fillStyle=band;stripe.fillRect(0,0,W,H);
        g.globalCompositeOperation='lighter';g.globalAlpha=power*(m?.96:.74);
        g.drawImage(stripe.canvas,bx,by);
        const x=center+bx-fx,y=cy+by-fy,r=m?73:58;
        const glint=flash.createLinearGradient(x-r,y-r*.3,x+r,y+r*.3);
        for(const [s,col] of [[0,'rgba(164,99,32,0)'],[.19,'#b77726'],[.34,'#d49538'],[.47,'#ffefb0'],[.528,'#fffdeb'],[.64,'#ffedaa'],[.75,'#c8933a'],[1,'rgba(176,109,23,0)']])glint.addColorStop(s,col);
        flash.globalCompositeOperation='source-over';flash.clearRect(0,0,...metal.slice(2));
        flash.drawImage(metalMask,0,0);
        flash.globalCompositeOperation='source-in';flash.fillStyle=glint;flash.fillRect(0,0,...metal.slice(2));
        g.globalCompositeOperation='source-over';g.globalAlpha=power*(m?.99:.93);
        g.drawImage(flash.canvas,fx,fy);
      }
      g.restore();
    };
  })();

  const black=mask(c.typebox,'#000104'),burnish=mask(c.typebox,'#421a04');
  function typography(f){
    for(const [i,p] of f.type){
      const [x,y,r,b]=i===letters.length?line:letters[i];
      g.globalAlpha=p*(m?1:.9);
      g.drawImage(i<14?black:burnish,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  const dusk=cut(detail,0,0,w,h);
  pages.clearDesk(dusk,true);
  const night=dusk.canvas;
  function draw(t,q=1){
    g.drawImage(photo,0,0,w,h);
    if(!t&&!events.length){pages({t:0,p:0,u:0,v:0,q,draft:0,paper:[]});return;}
    const f=atmosphere(t);f.q=q;
    if(t)pages.clearDesk(g);
    if(f.p>.001){
      g.globalAlpha=f.p;g.drawImage(night,0,0);g.globalAlpha=1;
    }
    city(f);
    lighting(f);
    calculator.draw(f);
    bookLight(f);
    pages(f);
    typography(f);
  }
  return {draw,layers,w,h,tap,brush,clear};
}

  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch bhnw-receipt" aria-label="집게에 물린 영수증을 한 장씩 들추기"></button>'+
    '<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
  section.appendChild(hero);
  const stage=hero.querySelector('.bhnw-stage'),control=hero.querySelector('.bhnw-control'),receipt=hero.querySelector('.bhnw-receipt');
  let art,ticket=0,t=0,paused=false,visible=false,raf=0,last,due,down;
  let budget=1,targetBudget=1,elapsed=0,samples=0,cost=0;
  function animate(ms){
    // Stay near 60 Hz on fast displays without halving the rate at 75 Hz.
    if(last===undefined||ms>=due-1.5){
      const diff=last===undefined?0:Math.max(0,ms-last);
      if(!diff||ms-due>18)due=ms;
      due+=1000/(budget<.61?30:60);
      last=ms;t+=Math.min(80,diff)/1000;
      const began=performance.now();
      try{art.draw(t,budget);}
      catch{fallback();return;}
      cost+=Math.min(30,performance.now()-began);
      elapsed+=diff;samples++;
      if(elapsed>=950){
        const fps=samples*1000/elapsed,mean=cost/samples;
        if(fps<(budget<.61?24:41)||mean>4)targetBudget=Math.max(.42,targetBudget-.19);
        else if(fps>(budget<.61?27:52)&&mean<3.3)targetBudget=Math.min(1,targetBudget+.065);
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
    receipt.disabled=!ready||paused;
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
  receipt.addEventListener('click',e=>{
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[360,1017]:[1596,613]));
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
