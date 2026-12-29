/* 보험노트 | 설날 실사 · 대청마루의 겨울 볕 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"pouch":"M1971 220 Q1983 207 1999 207 Q2021 206 2029 217 Q2041 219 2059 233 Q2067 240 2036 266 Q2039 271 2036 276 C2090 284 2118 327 2119 368 C2122 421 2085 445 2003 446 C1914 446 1872 427 1872 372 C1873 324 1897 287 1951 278 Q1948 275 1951 269 Q1921 255 1934 238 Q1948 216 1971 220Z","bag":[1850,186,296,272],"foot":[1996,446],"waist":278,"panes":[1682,0,461,151],"boards":[1150,124,1022,600],"cover":"M1330 283Q1333 281 1344 279L1591 229L1594 227L1606 225L1608 226L1625 224Q1641 222 1649 231L1882 487Q1895 505 1871 510Q1706 544 1539 587Q1528 590 1526 597L1320 296Q1323 287 1330 283Z","book":"M1330 283Q1333 281 1344 279L1591 229L1594 227L1606 225L1608 226L1625 224Q1641 222 1649 231L1882 487Q1895 505 1871 510L1882 506L1881 530Q1894 546 1866 549L1539 633Q1521 636 1512 618L1322 328Q1303 301 1330 283Z","ink":[60,219,1157,287],"inkMask":[0,0,798,198],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"line":[711,495,1200,506],"foil":[1420,285,804,0,266,134],"trans":[0,204,192,63],"light":[198,204,227,133],"underneath":[431,204,142,131],"cordBase":[579,204,72,91],"tails":[657,204,72,91],"ties":[[2013,327],[2021,327]],"cord":[1990,326]};
const mobile={"w":1122,"h":1192,"pouch":"M854 527Q861 526 872 515 C893 505 919 509 932 521 Q953 526 977 549 Q988 560 946 599 Q950 604 947 610 C1016 626 1055 681 1057.7 739 C1061 824 990 850 901 851 C800 853 718 823 721.5 737 C724 672 759 625 827 612 Q825 607 829 600 Q800 583 799 566 C798 552 818 525 854 527Z","bag":[692,478,402,393],"foot":[892,851],"waist":612,"panes":[933,0,189,390],"boards":[0,340,1122,852],"cover":"M93 589Q97 587 104 586L447 520L449 517L466 514L468 516L489 512Q509 510 520 527L768 929Q784 954 751 960Q516 1011 297 1063Q284 1065 281 1076L80 600Q85 592 93 589Z","book":"M93 589Q97 587 104 586L447 520L449 517L466 514L468 516L489 512Q509 510 520 527L768 929Q784 954 751 960L768 953L768 980Q785 1004 751 1011L301 1121Q276 1126 268 1102L75 652Q60 607 93 589Z","ink":[40,49,737,402],"inkMask":[0,0,509,277],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"line":[40,442,575,451],"foil":[179,610,0,283,406,213],"trans":[412,283,79,163],"light":[0,502,249,189],"underneath":[255,502,193,189],"cordBase":[454,502,100,133],"tails":[560,502,100,133],"ties":[[910,680],[926,680]],"cord":[878,679]};
// The photograph is stationary. A single high-resolution layer holds the
// real silks and type. Two small alpha fields see the same courtyard.
function compose(c,photo,detail) {
  const {w,h,ink,line,letters,parts,foil}=c,m=h>w;
  const [ix,iy,iw,ih]=ink,[fx,fy,fs,ft,fw,fh]=foil;
  const {min,max,sin,cos,abs,hypot,exp,floor,ceil,round,sqrt,tanh}=Math;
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
  const glyph=i=>parts[i]||[i===20?line:letters[i]];
  const events=[],trail=[];
  let prev=null;
  function clear(){events.length=trail.length=0;prev=null;}
  function hit(x,y){
    for(let i=letters.length-1;i>=0;i--)
      if(glyph(i).some(box=>inside(x,y,box)))return {kind:'letter',i};
    if(inside(x,y,line,5))return {kind:'letter',i:20};
    if(g.isPointInPath(pouch,x,y))return {kind:'pouch'};
    if(g.isPointInPath(book,x,y))return {kind:'book'};
    const door=m?y<310+.53*max(0,x-766):y<125+.27*max(0,x-1670);
    return {kind:door?'door':'floor'};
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
    const f={t,rise:ease(t/.98),dx:0,dy:0,book:0,flash:-1,type:[],gust:[],press:0,swing:0,lean:0};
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
      if(kind==='book'&&p>f.book){f.book=p;f.flash=a;}
      if(kind==='pouch'){
        const dir=clip((x-c.foot[0])/(m?117:87),-1,1);
        const push=ease(a/.235)*(1-ease((a-.302)/.52))-.19*ease((a-.565)/.32)*(1-ease((a-.884)/.71));
        const lag=max(0,a-.103);
        const shake=sin(lag*7.47)*ease(lag/.24)*exp(-1.15*lag)*(1-ease((a-2.61)/.95));
        const mag=abs(push);
        load+=mag;lx+=mag*x;ly+=mag*y;
        f.press+=push;f.swing+=shake*(dir>.1?-1:1);f.lean+=push*dir;
      }
      if((kind==='door'||kind==='floor')&&a<3.36&&f.gust.length<4){
        f.gust.push({x,y,a,paper:kind==='door'});
        f.rise=max(f.rise,ease(a/.34));
      }
    }
    if(load){f.x=lx/load;f.y=ly/load;}
    f.press=clip(f.press,-.245,1.03);f.swing=clip(f.swing,-.84,.86);f.lean=clip(f.lean,-1,1);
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


  // Horizontal rails cast fixed oblique rows. The inverse projection
  // maps a point within a lit cell back to a place on the paper door.
  // Displace that intersection for relief, never the photographic grid.
  const [cx,cy]=c.foot;
  function project(x,y,door){
    if(door)return m?[(x-953)*1.59+93,(266+.71*(x-953)-y)*.62+8]:
      [x-1698,(39+.24*(x-1698)-y)*1.32];
    const u=m?x-783:x-1617,v=m?y-374:y-151;
    let z=0;
    if(inside(x,y,[c.bag[0],c.bag[1],c.bag[0]+c.bag[2],cy])&&g.isPointInPath(pouch,x,y)){
      const p=(x-cx)/(m?171:124),r=(cy-y)/(cy-c.waist);
      const roundness=sqrt(max(0,1-p*p-(2*r-1)**2));
      z=(m?105:72)*(1.02*r+.43*roundness)+5*cos(p*21/(.45+roundness));
    }else if(g.isPointInPath(book,x,y)){
      const dist=(m?1124-.232*(x-287):633-.236*(x-1528))-y;
      const spine=m?x-77-.423*(y-616):x-1315-.675*(y-318);
      z=(m?55:42)*ease(dist/(m?63:48))*(.53+.47*ease(spine/30));
    }
    const p=(v+(m?.26:.31)*u-.44*z)/(m?.751:.595);
    return [p*(m?1.13:.855)+5,(m?.43:.52)*(p-u+z)+23];
  }
  function receiver(box,mat,door){
    const [l,b,W,H]=box,[,,A,B]=mat;
    const shade=surface(A,B);mount(shade,box);
    const mask=stamp(mat);
    // Pose tables let many nearby points on the same shoot share
    // a bend. The far crown lags the nearest fork by a fraction of a beat.
    function grid(step){
      const w=ceil(A/step),h=ceil(B/step),z=surface(w,h);
      const img=z.createImageData(w,h),dst=img.data,cache=[];
      const points=surface(w,h);
      let gate;
      try{
        points.drawImage(mask,0,0,w,h);
        gate=points.getImageData(0,0,w,h).data;
      }catch{}
      for(let j=0;j<h;j++)for(let i=0;i<w;i++){
        const n=(j*w+i)*4;if(gate&&gate[n+3]<2)continue;
        const x=l+(i+.5)*W/w,y=b+(j+.5)*H/h;
        const [u,v]=project(x,y,door),L=clip(17+.045*u+.057*v,0,122);
        cache.push(n+3,.30*u+72,.30*v+59,4*floor(L),L-floor(L),x,y,door?0:ease((aw/2+25-abs(x-cx))/45)*ease((y-ay+10)/48)*ease((cy+12-y)/49));
        dst[n]=door?121:80;dst[n+1]=door?61:35;dst[n+2]=door?18:11;
        if(!door&&g.isPointInPath(book,x,y)){dst[n]=3;dst[n+1]=4;dst[n+2]=11;}
        if(!door&&g.isPointInPath(pouch,x,y)){dst[n]=43;dst[n+1]=4;dst[n+2]=1;}
      }
      return {w,h,z,img,dst,table:new Float32Array(cache)};
    }
    const main=grid(1),low=grid(1.47),pose=new Float32Array(4*126);
    return (f,q)=>{
      const gusts=[];
      for(const g of f.gust){
        const a=g.a-(door===g.paper?0:g.paper?.14:.21);
        if(a<=0)continue;
        const p=ease(a/.34)*(1-ease((a-.38)/2.24))*(door===g.paper?1:.69);
        if(!p)continue;
        const dir=(g.x<(g.paper?(m?1030:1912):(m?552:1630))?1:-1);
        let x=g.x,y=g.y;
        if(g.paper&&!door){
          const [u,v]=project(clip(x,m?950:1699,c.w),y,true);
          const p=(u-5)/(m?1.13:.855),d=p-(v-23)/(m?.43:.52);
          x=(m?783:1617)+d;y=(m?374:151)+p*(m?.751:.595)-d*(m?.26:.31);
        }else if(!g.paper&&door){
          const [u,v]=project(clip(x,m?70:1230,c.w),y,false);
          x=m?953+(u-93)/1.59:1698+u;
          y=m?266+.71*(x-953)-(v-8)/.62:39+.24*(x-1698)-v/1.32;
        }
        x=clip(x,l+40,l+W-42);y=clip(y,b+28,b+H-45);
        gusts.push({x,y,dx:dir*p*(.53+.78*cos((a-.3)*3.96)),dy:p*sin(4.23*a),p});
      }
      const t=f.t-.052*(!door),amp=wind(t);
      for(let i=0;i<126;i++){
        const s=i*.075,k=i*4,T=t*.92+.4*sin(.43*t),u=T*2.11-.76*s;
        const a=(m?2.05:1.75)*amp*(.78+.21*sin(.59*s+1.2));
        pose[k]=a*(9.9*sin(u+.57)+4.8*cos(3.61*t-.27*s)+2.3*sin(5.3*t+.57*s))+9*f.dx;
        pose[k+1]=a*(7.86*cos(u+1.38)+3.6*sin(2.83*t+.95*s)+1.87*cos(4.62*t-.34*s))+7*f.dy;
        pose[k+2]=a*(9.9*sin(1.94*t-.53*s)+3.78*cos(3.23*t+.82*s))+7*f.dx;
        pose[k+3]=a*(8.26*cos(2.14*t-.57*s)+4.58*sin(3.12*t-.93*s))+8*f.dy;
      }
      const {w,h,z,img,dst,table}=q<.68?low:main;
      const peak=(door?.60:.76)*f.rise;
      const gain=m?1.25:1;
      const local=gusts.length;
      for(let i=0;i<table.length;i+=8){
        const u=table[i+1],v=table[i+2],k=table[i+3],a=table[i+4];
        const dx=pose[k]+a*(pose[k+4]-pose[k]),dy=pose[k+1]+a*(pose[k+5]-pose[k+1]);
        const rx=pose[k+2]+a*(pose[k+6]-pose[k+2]),ry=pose[k+3]+a*(pose[k+7]-pose[k+3]);
        let X=0,Y=0,intensity=0;
        for(let j=0;j<local;j++){
          const p=gusts[j],ox=(table[i+5]-p.x)/(door?186:292),oy=(table[i+6]-p.y)/(door?137:160);
          const amount=gain*(.23+.77/(1+ox*ox+oy*oy));
          X+=amount*p.dx;Y+=amount*p.dy;intensity+=amount*p.p;
        }
        X=clip(X,-1.62,1.62);Y=clip(Y,-1.62,1.62);
        const d=density(near,u-dx-18*X,v-dy-11*Y);
        const r=density(far,u-rx-12*X,v-ry-18*Y);
        const value=d+.76*r-.69*r*d;
        dst[table[i]]=255*min(door?.68:.68,peak*value*(1-table[i+7]*min(1,abs(f.press)*5))*(1+.65*min(1.4,intensity)));
      }
      z.putImageData(img,0,0);
      shade.clearRect(0,0,A,B);shade.drawImage(z.canvas,0,0,A,B);
      shade.globalCompositeOperation='destination-in';shade.drawImage(mask,0,0);
      shade.globalCompositeOperation='source-over';
    };
  }
  const paperLight=receiver(c.panes,c.trans,true),floorLight=receiver(c.boards,c.light,false);


  // Reconstruct the brocade hidden beneath the photographed cords once.
  const [lx,ly]=c.cord,[,,lw,lh]=c.tails;
  const bare=stamp(c.cordBase),floorPatch=stamp(c.underneath),strings=stamp(c.tails);
  const cloth=surface(aw,ah);
  cloth.drawImage(photo,ax,ay,aw,ah,0,0,aw,ah);
  cloth.drawImage(bare,lx-ax,ly-ay);
  const halves=c.ties.map(([x,y],i)=>{
    const cut=m?927:2025,L=i?cut-lx:0,W=i?lw-L:cut-lx;
    const a=surface(lw,lh),s=surface(lw,lh);
    a.drawImage(strings,L,0,W,lh,L,0,W,lh);
    s.drawImage(a.canvas,0,0);s.globalCompositeOperation='source-in';
    s.fillStyle='#280403a6';s.fillRect(0,0,lw,lh);
    return {x,y,tail:a.canvas,shadow:s.canvas};
  });
  function ties(ctx,f){
    const t=f.t-.11,air=wind(t);
    for(let i=0;i<2;i++){
      const {x,y,tail,shadow}=halves[i];
      const k=t-i*.063;
      const v=.052*air*(sin(k*2.03-1.14)+.44*sin(k*3.13+.7)+.23*cos(k*4.76+2*i));
      const tilt=(v+.021*f.dx)*(i?.91:1)*f.rise+f.swing*(i?.425:.49);
      ctx.save();ctx.translate(x,y);ctx.rotate(-tilt);
      ctx.globalAlpha=.69;ctx.drawImage(shadow,lx-x-2-tilt*4,ly-y+3);
      ctx.globalAlpha=1;ctx.drawImage(tail,lx-x,ly-y);ctx.restore();
    }
  }
  const silk=surface(aw,ah),left=lx-(m?47:34),top=ly-2;
  const rect=[left,top,lw+2*(lx-left),lh+7];
  let dent,compressed=false;
  // Sample along the converging folds rather than shading a circular
  // spot. Inverse interpolation avoids seams through the embroidered motif.
  function pleats(x,y){
    const R=m?105:73,H=m?81:55,W=2*R,B=2*H;
    const X=round(clip(x,cx-.69*R,cx+.69*R))-R,Y=round(clip(y,c.waist+.86*H,cy-.94*H))-H;
    const a=surface(W,B),image=a.createImageData(W,B),d=image.data;
    const cache=[];
    let s;
    try{s=cloth.getImageData(X-ax,Y-ay,W,B).data;}catch{}
    for(let j=1;j<B-1;j++)for(let i=1;i<W-1;i++){
      const u=i/R-1,v=j/H-1,l=u*u+v*v;
      if(l>=1)continue;
      const h=(Y+j-c.waist)/(cy-c.waist);
      const side=abs((X+i-cx)/(m?166:122));
      const buckle=ease(max((abs(X+i-c.ties[0][0])-(m?50:35))/(m?26:19),(Y+j-ly-5)/(m?31:22)));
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
        const amount=(1-u*u)**2*ease((.89-abs((l-cx)/(m?166:122)))/.26);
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
          d[j+k]=(r+v*(b-r))*(1-z*(.58+.13*k));
        }
      }
      a.putImageData(image,0,0);silk.drawImage(a.canvas,X,Y);
    };
  }
  function press(f,bookDirty){
    const p=f.press;
    if(compressed||p||bookDirty){
      g.drawImage(photo,ax,ay,aw,ah,ax,ay,aw,ah);
    }else{
      g.drawImage(photo,...rect,...rect);
    }
    compressed=!!p;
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
    const v=m?141:98;
    const l=cx+(.49-p*.77)*v;
    const glow=silk.createLinearGradient(l-v,c.waist,l+v,cy);
    glow.addColorStop(0,'#50100000');glow.addColorStop(.24,'#62141055');
    glow.addColorStop(.39,'#f7884955');glow.addColorStop(.47,'#ffad626a');
    glow.addColorStop(.56,'#8d311211');glow.addColorStop(.73,'#5a120f40');
    glow.addColorStop(.88,'#ff99632a');glow.addColorStop(1,'#6c200800');
    silk.fillStyle=glow;silk.globalAlpha=abs(p)*.29;
    silk.fillRect(ax,ay,aw,ah);
    silk.globalAlpha=1;ties(silk,f);silk.restore();
    const stretch=1+p*(m?.081:.068),height=1-p*(m?.174:.15);
    const push=(m?.084:.063)*f.lean;
    g.save();g.globalAlpha=clip(abs(p)*29);g.drawImage(floorPatch,ax,ay,aw,ah);g.restore();
    g.save();g.translate(cx,cy);g.transform(stretch,0,push,height,0,0);g.translate(-cx,-cy);
    g.clip(pouch);g.drawImage(silk.canvas,ax,ay);
    g.restore();
  }

  // Lift around the spine. The paper block stays planted and the short
  // exposed part of the elastic stretches from the lip to the fixed band.
  let linen;
  function board(f){
    if(f.book<=0)return;
    const [x,y,r,b,X,Y,B,anchor,paper,width]=m?
      [73,507,779,1080,80,600,201/476,704,977,22]:
      [1312,216,1893,600,1320,296,206/301,1837,523,16];
    if(!linen){
      linen=surface(r-x,b-y);linen.translate(-x,-y);linen.clip(cover);linen.drawImage(photo,0,0);
    }
    const lift=f.book*(m?21.8:11.4),v=lift/(anchor-X-B*(paper-Y)),slope=m?.21:.29,u=v*slope;
    g.save();g.clip(book);g.translate(0,1.6);g.clip(cover);g.translate(0,-1.6);
    const page=g.createLinearGradient(m?282:1529,b-6,r,paper-9);
    page.addColorStop(0,'#322122');page.addColorStop(.65,'#885e40');
    page.addColorStop(.945,'#bc8759');page.addColorStop(1,'#f1c891');
    g.fillStyle=page;g.globalAlpha=min(1,lift*.74);
    g.fillRect(m?275:1519,paper-55,m?504:374,b-paper+55);
    const Y0=m?970:517;
    const fold=g.createLinearGradient(anchor-.227*lift,Y0-lift,anchor+1,Y0+4);
    fold.addColorStop(0,'#1c1318ed');fold.addColorStop(.59,'#331d1c81');fold.addColorStop(1,'#3a23220b');
    g.fillStyle=fold;g.fillRect(m?275:1519,paper-55,m?504:374,b-paper+55);
    g.restore();
    g.save();
    g.translate(anchor,paper);
    g.transform(1,0,slope*lift/32,1+lift/32,0,0);
    g.drawImage(photo,anchor,paper,width,13,0,-32,width,32);
    g.restore();
    g.save();
    g.translate(X,Y);g.transform(1-u,-v,B*u,1+B*v,0,0);g.translate(-X,-Y);
    g.drawImage(linen.canvas,x,y);
    g.globalCompositeOperation='lighter';g.globalAlpha=f.book*(m?.24:.18);
    g.drawImage(linen.canvas,x,y);
    g.globalCompositeOperation='source-over';
    const center=fw*(1.08-1.34*ease(f.flash/.76));
    const light=glint.createLinearGradient(center-fw*.24,0,center+fw*.2,fw*.14);
    light.addColorStop(0,'#a66529');light.addColorStop(.27,'#e3a949');
    light.addColorStop(.47,'#ffffed');light.addColorStop(.59,'#fffbc9');
    light.addColorStop(.81,'#d39b40');light.addColorStop(1,'#a4652c');
    glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=light;glint.fillRect(0,0,fw,fh);
    g.globalAlpha=f.book*(m?.89:.84);g.drawImage(glint.canvas,fx,fy);g.restore();
  }

  const closed=m?[63,473,725,623]:[1308,199,590,416];
  let open=false;
  function draw(t,q=1){
    const f=air(t);
    if(open)g.drawImage(photo,...closed,...closed);
    press(f,open);board(f);typography(f);
    open=!!f.book;
    paperLight(f,q);floorLight(f,q);
  }
  return {draw,layers,w,h,tap,brush,clear};
}
  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="복주머니 누르기"></button>'+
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[846,721]:[1971,360]));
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
