/* 보험노트 | 겨울 실사 · 창가에 내리는 눈 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"line":[711,495,1200,506],"foil":[1659,313,0,295,270,140],"glass":[1975,625],"pane":"M0 0H1975V192L1940 204L1895 223L1857 248L1738 221Q1720 217 1715 226L1610 382L1510 413L1435 445L1380 479L1290 491L1228 508L1183 540L1120 572L1081 602L0 624Z","outline":"M1502 561L1716 229Q1719 221 1732 223L1987 284L1989 283L2007 287L2006 289L2027 294Q2047 299 2038 324L1848 644Q1845 650 1834 651L1800 649L1796 652L1775 647L1775 645L1511 563Z","book":"M1501 561L1716 229Q1719 221 1732 223L2027 294Q2044 299 2040 322L2056 363L1898 621L1843 658L1713 660L1518 597Z","hem":"M936 724L1072 610L1180 545L1300 500L1380 482L1470 432L1606 387L1737 341L1853 249L1950 205L2052 179L2172 163V724Z","groups":[{"root":[1697,203],"box":[1100,-64,690,275],"joints":[[[1128,-10,8],[1182,20,12],[1257,43,25],[1327,59,28],[1397,61,32],[1459,73,31],[1504,81,32],[1559,91,36],[1613,117,40],[1677,184,16]],[[1209,-11,10],[1249,40,10]],[[1231,64,13],[1275,54,12]],[[1346,-16,10],[1423,79,11]],[[1511,-10,10],[1561,105,12]],[[1315,174,11],[1341,156,14],[1389,130,15],[1423,113,19],[1480,95,19]],[[1331,105,11],[1383,131,11]],[[1451,37,14],[1475,28,17],[1512,37,20],[1548,60,20]],[[1604,108,24],[1645,82,27],[1680,61,32],[1724,51,29],[1750,56,23],[1770,83,14]]],"tile":[0,730,531,212],"bare":[539,730,359,143]},{"root":[1713,205],"box":[1298,160,454,242],"joints":[[[1338,363,15],[1366,339,23],[1399,325,28],[1440,318,24],[1487,295,25],[1529,268,30],[1574,246,33],[1628,224,36],[1679,214,29],[1715,199,25]],[[1423,369,14],[1442,345,18],[1459,318,16]],[[1577,249,21],[1586,278,28],[1607,302,20]]],"tile":[0,950,350,186],"bare":[358,950,236,126]}],"fog":[0,443,881,279],"luma":[243,245,245,244,242,244,242,242,240,239,240,238,235,233,231,226,225,222,216,248,212,189,193,177,168,153,169,152,180,194,189,199,244,245,245,246,245,245,244,245,243,243,241,240,239,236,233,230,227,225,220,213,130,229,245,243,185,171,175,228,196,129,165,145,245,246,247,246,246,246,245,245,245,242,241,240,238,238,234,231,229,226,220,211,200,189,186,202,187,214,232,108,102,150,170,162,244,245,245,246,246,247,246,246,244,244,243,242,241,239,235,231,230,226,218,212,200,188,122,176,176,155,211,144,117,195,189,168,244,245,246,247,247,246,246,245,245,245,244,243,241,240,236,232,230,225,219,209,198,181,184,178,170,168,155,210,124,141,165,161,245,244,246,246,247,245,246,246,245,245,245,243,242,239,236,233,229,224,220,210,199,189,185,180,173,217,217,121,161,151,163,219,244,244,245,246,246,246,246,246,246,244,244,243,242,240,237,234,229,226,219,212,201,192,186,178,242,217,141,121,47,55,232,209,245,245,244,246,245,246,246,246,245,245,244,243,242,239,237,233,230,225,220,211,200,191,184,196,193,189,164,50,47,41,54,40,245,245,246,246,246,245,246,246,245,244,244,243,241,238,237,232,229,225,219,213,200,191,221,162,173,168,172,44,44,60,49,34,244,245,244,246,244,245,245,245,245,245,242,242,240,239,235,232,227,224,221,213,202,192,186,175,176,174,45,45,206,195,165,70,244,244,245,245,245,245,245,245,245,244,243,242,241,238,236,232,230,226,219,214,205,196,186,180,180,230,51,51,117,46,42,36,244,244,245,244,245,244,244,244,243,242,243,241,240,238,234,233,230,225,219,215,210,202,189,239,232,92,48,47,37,49,46,46,242,243,244,245,245,244,242,243,242,241,241,240,237,236,234,231,228,225,222,217,210,213,241,174,138,43,45,40,48,42,24,23,240,241,242,244,244,245,242,243,241,240,240,238,237,236,234,231,228,224,220,230,213,197,223,166,129,48,51,50,38,50,65,159,240,240,241,242,242,242,241,241,240,238,239,238,236,235,232,230,227,224,233,236,185,185,155,203,4,43,49,47,45,41,47,133,240,241,240,241,241,241,240,239,238,237,235,237,238,239,245,245,240,243,218,185,235,246,235,196,206,92,148,48,45,17,197,199]};
const mobile={"w":1122,"h":1192,"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"line":[40,442,575,451],"foil":[328,784,0,410,305,158],"glass":[1024,860],"pane":"M0 0H1024V629L954 635L883 653L821 654L771 660L701 674L640 682L600 694L426 667Q415 665 410 676L347 779L266 797L186 816L132 854L0 859Z","outline":"M196 1068L412 674Q415 666 429 669L697 712L700 711L720 714L720 716L736 720Q760 724 752 751L582 1136Q578 1145 558 1146L528 1144L526 1147L505 1142L507 1139L379 1112L306 1096L207 1071Z","book":"M195 1071L410 675Q414 666 427 668L738 720Q757 725 754 750L773 787L628 1123L594 1145L541 1151L352 1106L213 1096Z","hem":"M0 970L90 907L153 844L246 803L360 779L600 695L832 656L950 639L1122 622V1192H0Z","groups":[{"root":[1024,515],"box":[190,371,865,336],"joints":[[[220,682,13],[260,674,12],[315,649,15],[353,635,18],[383,618,17],[412,599,14],[456,582,13],[482,567,19]],[[283,630,12],[318,642,12]],[[354,587,12],[415,574,15],[443,565,12]],[[360,533,10],[419,556,16],[477,565,25],[526,567,24],[569,562,25],[604,560,28],[663,556,25],[724,565,30],[799,561,32],[840,543,29],[890,532,37],[937,531,33],[980,533,35],[1038,518,39]],[[479,482,14],[512,506,16],[563,530,15],[623,563,15]],[[527,627,14],[565,623,17],[607,607,17],[650,590,17],[693,574,13]],[[638,440,10],[666,455,12],[710,466,11],[736,487,15],[766,511,15],[810,542,16]],[[684,431,10],[717,467,12]],[[811,636,20],[860,623,23],[893,604,23],[921,573,25],[955,536,25]],[[898,494,22],[943,463,26],[975,438,30],[1005,432,26],[1032,434,26]]],"tile":[0,968,666,259],"bare":[0,1235,450,175]}],"fog":[0,576,457,384],"luma":[240,240,241,240,240,240,240,240,240,241,242,241,242,241,241,242,242,241,240,240,240,241,240,241,240,239,240,239,238,238,237,236,241,241,241,241,241,241,242,242,241,242,241,241,242,242,242,240,240,241,241,241,241,241,239,240,240,240,240,239,239,238,238,237,240,241,241,241,241,241,242,241,242,242,241,241,242,242,242,241,241,241,241,242,241,241,240,240,240,240,240,240,237,237,238,237,240,241,241,241,241,241,241,241,242,242,241,241,241,242,241,242,241,241,241,241,241,240,240,240,240,240,240,239,238,238,237,237,241,240,241,241,241,241,241,241,241,242,241,240,242,240,240,241,241,239,241,241,240,240,241,240,239,239,240,239,238,237,237,236,240,240,240,240,241,240,240,240,240,240,240,240,241,240,239,240,240,240,240,239,240,239,239,238,238,239,238,239,238,237,236,236,240,240,240,240,240,240,240,240,240,239,240,240,240,240,240,240,240,240,240,240,239,239,238,238,237,238,237,236,236,235,235,234,239,239,239,240,240,240,240,240,240,241,239,240,240,240,239,240,239,239,238,239,239,238,237,237,236,235,236,235,234,234,233,232,239,240,239,240,241,241,239,240,240,239,240,238,238,238,238,237,237,236,233,235,215,222,223,234,235,230,229,230,232,224,161,169,230,227,228,226,235,238,236,237,234,232,224,227,225,217,209,209,216,214,208,205,202,203,203,187,226,202,202,239,233,198,230,215,207,210,206,203,204,205,203,200,200,200,204,203,203,206,228,233,223,227,220,129,193,220,218,227,219,209,162,135,208,152,186,183,198,201,200,190,193,191,194,192,192,194,194,241,175,188,191,187,198,223,205,169,182,185,183,180,179,178,215,210,172,170,172,167,191,198,199,187,190,188,191,219,218,179,185,184,193,56,185,186,186,186,180,178,176,181,192,246,241,221,217,248,224,213,182,243,184,187,190,180,182,171,180,187,189,187,186,189,45,55,47,39,50,52,39,44,45,50,49,171,230,235,234,199,169,213,216,214,177,185,173,176,181,166,182,181,177,178,185,51,52,57,44,74,46,53,42,48,52,16,50,214,168,156,198,176,172,197,241,239,175,180,172,168,173,211,237,204,186,195,62,48,223,58,210,51,42,55,89,43,55,46,217,32,137,197,157,162,231,205,222,210]};
// The stationary photograph has a cut-out in the shape of the glass. The
// outdoor canvas is smaller, underneath both the room and the original ink.
function compose(c,photo,detail,originalInk){
  const {w,h,ink,line,letters,parts,foil,groups,glass:[W,H]}=c;
  const [ix,iy,iw,ih]=ink,[fx,fy,fs,ft,fw,fh]=foil,m=h>w;
  const {min,max,ceil,floor,sin,cos,hypot,exp,abs,sqrt,PI}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)), ease=x=>(x=clip(x),x*x*(3-2*x));
  const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
  function surface(w,h){
    const el=document.createElement('canvas');el.width=w;el.height=h;
    return el.getContext('2d');
  }
  const zoom=m?.84:.72;
  const g=surface(w,h), sky=surface(ceil(W*zoom),ceil(H*zoom)),layers=[sky.canvas,g.canvas];
  sky.canvas.style.width=100*W/w+'%';sky.canvas.style.height=100*H/h+'%';
  g.canvas.style.width=g.canvas.style.height='100%';
  const sx=sky.canvas.width/W, sy=sky.canvas.height/H;
  const pane=new Path2D(c.pane),cover=new Path2D(c.outline),book=new Path2D(c.book),hem=new Path2D(c.hem);
  function stamp(s,t,width,height,color){
    const a=surface(width,height);a.drawImage(detail,s,t,width,height,0,0,width,height);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,width,height);}
    return a.canvas;
  }
  const black=stamp(0,0,iw,ih,'#000105'),burnish=stamp(0,0,iw,ih,'#421603');
  const metal=stamp(fs,ft,fw,fh),glint=surface(fw,fh);
  const print=surface(iw,ih);
  if(originalInk)print.drawImage(originalInk,0,0);
  else print.drawImage(detail,0,0,iw,ih,0,0,iw,ih);
  g.drawImage(photo,0,0);
  g.globalCompositeOperation='destination-out';g.fill(pane);
  g.globalCompositeOperation='source-over';g.drawImage(print.canvas,ix,iy);
  const garden=surface(sky.canvas.width,sky.canvas.height);
  garden.imageSmoothingQuality='high';
  garden.drawImage(detail,...c.fog,-2,-2,garden.canvas.width+4,garden.canvas.height+4);
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  const events=[],trail=[];
  let prev=null;
  function clear(){events.length=trail.length=0;prev=null;}
  function branchPoint(t,x,y){
    let pick=null,dist=Infinity;
    for(let z=0;z<groups.length;z++){
      const {joints,root:[rx,ry]}=groups[z];
      const a=poses(t)[z].angle,cs=cos(a),sn=sin(a);
      const u=rx+(x-rx)*cs+(y-ry)*sn,v=ry+(y-ry)*cs-(x-rx)*sn;
      for(const line of joints)for(let j=1;j<line.length;j++){
        const [l,b,r]=line[j-1],[X,Y,R]=line[j],dx=X-l,dy=Y-b;
        const k=clip(((u-l)*dx+(v-b)*dy)/(dx*dx+dy*dy));
        const tx=l+dx*k,ty=b+dy*k,rad=r+k*(R-r),d=hypot(tx-u,ty-v)-rad*.78;
        if(d<dist&&d<(m?16:11)){
          pick={kind:'branch',z,tx,ty,rad,slope:clip(dy/(dx||1),-1.25,1.25)};dist=d;
        }
      }
    }
    return pick;
  }
  function hit(t,x,y){
    for(let i=letters.length-1;i>=0;--i)
      if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,5))return {kind:'letter',i:20};
    if(g.isPointInPath(book,x,y))return {kind:'book'};
    if(g.isPointInPath(hem,x,y))return {kind:'blanket'};
    return g.isPointInPath(pane,x,y)&&branchPoint(t,x,y)||{kind:'window'};
  }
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
    const mag=clip(l/max(.017,t-last.t)/1480,.04,1)*(touch?1.45:1);
    if(trail.length>=20)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
  }
  // Advect each flake by the time integral of the same asymmetric wind pulse.
  const start=k=>7.31*k+.12+(k?(hash(k+26)-.5)*3.51:0);
  function wind(t){
    let k=floor(t/7.31);
    if(start(k)>t)k--;else if(start(k+1)<=t)k++;
    const a=t-start(k), end=3.8+hash(k+3)*1.25;
    const p=ease(a/1.12)*(1-ease((a-1.16)/(end-1.16)));
    const phase=k+ease(a/end);
    const t0=clip(a/end);
    return {a,p,phase,velocity:672*t0*(1-t0)/end};
  }
  function air(t){
    const {p,phase,velocity}=wind(t);
    const f={t,p,phase,velocity,type:[],book:0,flash:-1,wool:[],whirls:[],trail:[],sheds:[],dx:0,dy:0};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.54){trail.splice(n,1);continue;}
      const v=.5*ease(age/.13)*exp(-age*3.45);
      f.dx+=v*e.u;f.dy+=v*e.v;
      f.trail.push({x:e.x,y:e.y,dx:v*e.u,dy:v*e.v});
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],age=(t-e.t)/(m?1.13:1),{kind,i}=e;
      if(age<0)continue;
      if(age>9.4){events.splice(n,1);continue;}
      const held=ease(age/.15)*(1-ease((age-.33)/.83));
      if(kind==='letter'&&held)f.type.push([i,held]);
      if(kind==='book'&&held>f.book){f.book=held;f.flash=age;}
      if(kind==='blanket'&&age<1.62&&f.wool.length<2){
        if(!f.wool.some(a=>hypot(a.x-e.x,a.y-e.y)<103))
          f.wool.push({x:e.x,y:e.y,p:ease(age/.203)*(1-ease((age-.42)/1.2))});
      }
      if(kind==='window'&&age<2.46&&f.whirls.length<3){
        const u=ease(age/.32)*(1-ease((age-.41)/2.05));
        f.whirls.push({x:min(e.x,W-47),y:min(e.y,H-36),p:u,age,dir:e.x>W*.52?-1:1});
      }
      if(kind==='branch'&&f.sheds.length<4&&!f.sheds.some(a=>hypot(a.tx-e.tx,a.ty-e.ty)<67))
        f.sheds.push({...e,age:t-e.t});
    }
    // At most one natural dusting in a 22–28 second interval.
    const n=floor((t-21)/25), age=t-(21+n*25+hash(n+63)*3);
    if(n>=0&&age>=0&&age<5.5&&f.sheds.length<3){
      const z=m?0:n%2?0:1;
      const [tx,ty,slope]=m?(n%2?[554,621,-.37]:[290,659,-.55]):z?[1384,331,-.4]:[1305,54,.25];
      f.sheds.push({tx,ty,slope,z,age,rad:16,auto:true});
    }
    return f;
  }

  // A cache of irregular, lightly motion-blurred clumps. The
  // translucent fringe broadens with distance from the plane of focus.
  const size=40,N=36,tones=9;
  const snow=[];
  function makeFlakes(){
    
    for(let i=0;i<N;i++){
      const tiles=Array.from({length:tones},()=>surface(size,size));
      const pics=tiles.map(a=>a.createImageData(size,size));
      const z=(i+.5)/N,blur=.13+.33*z**2.68;
      const a=hash(i+771)*6.28,b=hash(i+40)*6.28,d=hash(i+50)*6.28;
      const slant=(hash(i+441)-.5)*.5;
      for(let j=0;j<size;j++)for(let k=0;k<size;k++){
        const y=(j-19.5)/(12.2+z*1.1),x=(k-19.5)/10.9+y*slant;
        const theta=Math.atan2(y,x),r=hypot(x,y);
        const edge=.89+(1-.85*z**3)*(.135*sin(theta*3+a)+.092*sin(theta*5+b)+.08*cos(theta*7+d)
          +.064*cos(theta*11+b)+.038*sin(theta*17+a)+.10*sin(theta*2+d));
        const core=exp(-1.45*((x+.29)**2+(y+.3)**2));
        const alpha=(1-ease((r-edge+blur)/(blur*2+.15)))*(.76+.24*core)*(1-ease((r-1.22)/.27));
        for(let u=0;u<tones;u++){
          const p=u/(tones-1),v=(1-p)*(.98+.02*core)+p*(.17+.10*core+.045*sin(6*x+b)*cos(3*y+d));
          const off=(j*size+k)*4,data=pics[u].data;
          data[off]=92+163*v;data[off+1]=123+132*v;data[off+2]=155+100*v;data[off+3]=255*alpha;
        }
      }
      snow.push(tiles.map((a,u)=>{a.putImageData(pics[u],0,0);return a.canvas;}));
    }
  }
  makeFlakes();
  const flakes=[];
  const count=m?255:330;
  for(let i=0;i<count;i++){
    const r=j=>hash(5+19*i+j),z=r(1),speed=(m?49:38)*(1+2.42*z+1.24*z*z)*(.72+.53*r(2));
    const height=H+116,span=W+156;
    const len=(m?1.33:1)*(.74+.56*r(9))*(6.8+14*z+15*z**4);
    flakes.push({z,speed,y:r(3)*height,x:r(4)*span,height,span,flutter:.8+1.28*r(5),a:6.28*r(6),
      sway:(m?1.17:1)*(7+20*r(7))*(.56+z*.65),mix:r(8),len,
      tile:min(N-1,floor(z*N)),opacity:.6+.34*r(10),priority:r(11),fall:.62+.76*r(12)});
  }
  flakes.sort((a,b)=>a.z-b.z);
  // Treat bright sky as backlight. The small stored exposure grid has no
  // lettering in it, so a flake never changes tone at a printed edge.
  const tonesAt=c.luma;
  function color(x,y){
    const u=clip(31*x/W,0,30.99),v=clip(15*y/H,0,14.99);
    const i=(u|0)+32*(v|0),a=u%1,b=v%1;
    const top=tonesAt[i]*(1-a)+tonesAt[i+1]*a,bot=tonesAt[i+32]*(1-a)+tonesAt[i+33]*a;
    return ease(((1-b)*top+b*bot-189)/41);
  }
  function flurry(f,q,front){
    const {t,phase,p,whirls,trail}=f;
    const push=112*phase+13*sin(.84*t)+24*sin(.39*t+.55);
    const gust=p*.18;
    const windSpeed=f.velocity+10.92*cos(.84*t)+9.36*cos(.39*t+.55);
    for(const a of flakes){
      const {z,priority,speed,sway,flutter,mix,span,height}=a;
      if((z>=.53)!==front)continue;
      const angle=a.a+t*flutter;
      const exposure=clip((.88+gust-priority+sin(t*.47+a.a)*.071)*6)*clip(10*(q+.075-priority));
      if(!exposure)continue;
      let y=(a.y+t*speed+4.9*sin(angle*.8))%height-58;
      let x=(a.x+(push*(.36+.44*z)*a.fall+t*(mix-.44)*8+sway*(sin(angle)+.33*cos(angle*1.67+a.a))
        )%span+span)%span-78;
      const fade=ease(min(y+58,H+58-y,x+78,W+78-x)/34);
      let lift=0,turn=0;
      for(let j=0;j<trail.length;j++){
        const b=trail[j],u=x-b.x,v=y-b.y;
        const k=1-(u*u+v*v)/(m?113000:88500);
        if(k>0){turn+=b.dx*k*k;lift+=b.dy*k*k;}
      }
      x+=92*Math.tanh(turn)*(.41+.8*z);y+=76*Math.tanh(lift)*(.49+.69*z);
      let impulse=0;
      for(const b of whirls){
        const u=x-b.x,v=y-b.y;
        const distance=(u*u+v*v)/(m?178000:134000);
        if(distance>1.7)continue;
        const wt=exp(-2.49*distance), tilt=b.dir*b.p*wt*(m?4.3:3.6)*(.65+.64*z);
        const k=1-wt*b.p*(m?.34:.42);
        const cs=cos(tilt)*k,sn=sin(tilt)*k;
        x+=u*(cs-1)-v*sn+wt*b.p*b.dir*(m?135:95)*(.64+z)*cos(1.63*b.age+a.mix-.31);
        y+=u*sn+v*(cs-1)-b.p*wt*(58+60*z)*cos(1.9*b.age+a.a*.26);
        impulse=max(impulse,wt*b.p);
      }
      if(y<-32||y>H+32||x<-32||x>W+32)continue;
      const pale=color(x,y);
      const tone=floor(clip(pale*(.76+.24*mix)+.018-.09*impulse*(1-pale))*8+.5);
      const s=a.len*(.938+.089*sin(t*.82+a.a)+impulse*(m?.47:.49));
      const length=s*(1+.26*z+.08*p+.11*impulse);
      sky.globalAlpha=clip((1.04-.84*pale-.16*z**4+.39*impulse)*a.opacity*exposure*fade*(.936+.064*cos(angle*1.7)));
      if(front){
        const vx=windSpeed*(.36+.44*z)*a.fall+(mix-.44)*8+
          sway*flutter*(cos(angle)-.5511*sin(angle*1.67+a.a));
        const slope=clip(vx/speed+.32*turn,-.72,.72)*.54;
        sky.setTransform(sx,0,sx*slope,sy,sx*x,sy*y);
        sky.drawImage(snow[a.tile][tone],-s/2,-length/2,s,length);
      }else sky.drawImage(snow[a.tile][tone],x-s/2,y-length/2,s,length);
    }
    if(front)sky.setTransform(sx,0,0,sy,0,0);
    sky.globalAlpha=1;
  }

  // The spring title's jointed cut-outs. Rotate a whole photographed arm
  // around its attachment, then the lighter end about a second junction.
  const sprays=groups.map(({box:[x,y,w,h],tile,root},z)=>{
    const [u,v]=m?[674,561]:z?[1516,272]:[1443,74];
    const tip=m?'M0 370H567L678 533V715H0Z':'M0 -80H'+(u+3)+'V410H0Z';
    const main=m?'M562 370H1060V715H671V534Z':'M'+(u-3)+' -80H1960V410H'+(u-3)+'Z';
    const pieces=[main,tip].map(path=>{
      const a=surface(w,h);a.translate(-x,-y);a.clip(new Path2D(path));
      a.drawImage(detail,...tile,x,y,w,h);
      return a.canvas;
    });
    return {x,y,w,h,u,v,root,pieces};
  });
  function poses(t,f){
    const {p,a}=wind(t);
    const phase=1.53*t+.34*sin(.73*t)+.24*sin(.31*t);
    return groups.map((g,z)=>{
      const j=z*.74, rise=ease(t/.52);
      const flow=rise*(.56*sin(phase+j)+.31*sin(1.23*t+.63+j)+.144*sin(2.09*t-1.3)
        +p*(.63*cos(1.76*(a-.95)+j)+.27*sin(3.03*a-1.37)));
      const angle=(m?.0093:z?.013:.009)*flow;
      const tip=(m?.0078:.011)*rise*(.55*sin(phase*1.3-.83+j)+.41*flow);
      let deflect=0,extra=0;
      if(f){
        for(const b of f.sheds){
          if(z!==b.z||b.age>2.66)continue;
          const u=b.age/(m?1.08:1);
          const down=ease(u/.219)*(1-ease((u-.262)/.323));
          const oscillate=ease((u-.319)/.23)*sin((u-.432)*8.21)*exp(-max(0,u-.59)*2.35);
          const impulse=(down-.52*oscillate)*(b.auto?.14:1);
          if(abs(impulse)>abs(deflect)){
            deflect=impulse;extra=b.tx<sprays[z].u?1:.35;
          }
        }
      }
      const anglePush=(m?.082:z?.135:.084)*deflect;
      return {angle:angle-anglePush,tip:tip-(m?.06:.08)*extra*deflect};
    });
  }
  function swivel(x,y,a){
    sky.translate(x,y);sky.rotate(a);sky.translate(-x,-y);
  }
  // A small, uneven cut through the snow crust. Re-expose the photographed
  // underside along its own slope, then refill it over a much longer time.
  const crust=surface(236,160);
  {
    const image=crust.createImageData(236,160);
    for(let y=0;y<160;y++)for(let x=0;x<236;x++){
      const dx=(x-118)/112,dy=(y-80)/69;
      const lid=1.06-abs(dx)**2+.059*sin(x*.21)+.028*cos(x*.39);
      image.data[(y*236+x)*4+3]=255*ease((lid-abs(dy))/.59)*ease((1-abs(dx))/.58);
    }
    crust.putImageData(image,0,0);
  }
  const scars=new Map();
  function expose(b,spray,j){
    const {age,tx,ty,slope}=b;
    const v=ease((age-(b.auto?.04:.137))/.236)*(1-ease((age-.83)/(b.auto?4.3:m?7.87:6.87)));
    if(!v)return;
    const id=[b.z,Math.round(tx),Math.round(ty),b.auto||false,j].join('/');
    let fragment=scars.get(id);
    if(!fragment){
      const patch=surface(236,160), half=(b.auto?30:m?106:86),height=b.auto?21:clip(b.rad*1.77,27,57);
      patch.save();
      patch.translate(118,80);patch.rotate(Math.atan(slope));
      patch.drawImage(crust.canvas,-half,-height,2*half,2*height);patch.restore();
      patch.globalCompositeOperation='source-in';
      patch.drawImage(detail,...groups[b.z].bare,spray.x-tx+118,spray.y-ty+80,spray.w,spray.h);
      fragment=patch.canvas;
      if(scars.size>=10)scars.delete(scars.keys().next().value);
      scars.set(id,fragment);
    }
    sky.globalAlpha=v*(b.auto?.54:.97);
    sky.drawImage(fragment,tx-118,ty-80);
    sky.globalAlpha=1;
  }
  function boughs(f){
    const pose=poses(f.t,f);
    for(let z=0;z<sprays.length;z++){
      const b=sprays[z], {angle,tip}=pose[z];
      sky.save();swivel(...b.root,angle);
      for(let j=0;j<2;j++){
        if(j)swivel(b.u,b.v,tip);
        sky.drawImage(b.pieces[j],b.x,b.y);
        for(const e of f.sheds)if(e.z===z&&((e.tx<b.u&&(!m||e.ty>515||e.tx<630))===!!j))expose(e,b,j);
      }
      sky.restore();
    }
  }
  // Falling crumbs retain their launch position as the branch springs back.
  // Short cohesive pieces break into a more slowly falling fan of powder.
  function shed(f,q){
    for(const b of f.sheds){
      if(b.age>2.6)continue;
      const seed=floor((b.tx+2*b.ty)*.8),mass=b.auto?.43:m?1.21:1;
      const spray=sprays[b.z],lever=spray.root[0]-b.tx;
      const maxDrop=mass*(lever*(m?.067:b.z?.135:.084)+max(0,spray.u-b.tx)*.05);
      const count=b.auto?19:m?61:51;
      for(let j=0;j<count*q;j++){
        const k=seed+11*j,r=hash(k+1),p=hash(k+2),grain=j>(b.auto?2:9);
        const start=(b.auto?.085:.145)+.22*r*r+(grain?.085:0),s=b.age-start;
        if(s<0)continue;
        const time=grain?1.18+1.09*p:.76+.54*p;
        if(s>=time)continue;
        const tangent=clip(b.slope,-.77,.77);
        const stride=(hash(k+3)-.5)*mass*(grain?104:86);
        const spread=(hash(k+4)-.5)*(grain?213:115);
        const dx=stride+mass*(spread*s+32*s*s+11*sin(s*4.9+r*2)*s);
        const x=b.tx+dx+maxDrop*tangent*.43;
        const y=b.ty+maxDrop+tangent*stride+(hash(k+5)-.51)*19+9+s*(48+93*r)
          +(grain?(101+97*p)*s*s/(1+1.12*s):268*s*s);
        const len=mass*(grain?4+11*hash(k+6):23+27*hash(k+6))*(1-.45*ease(s/time));
        if(y>H+len)continue;
        sky.globalAlpha=(grain?.61:.96)*ease(s/.07)*(1-ease((s/time-.32)/.68));
        sky.drawImage(snow[grain?8+j%24:19+j%9][grain?0:1],
          x-.55*len,y-len*.52,len*1.11,len*(.86+.27*r+s*.31));
      }
      sky.globalAlpha=1;
    }
  }

  // Sample a fingertip-sized piece of cable knit once, then bend each
  // fibre. Falloff along the direction of the yarn differs from across it.
  const R=m?145:107,B=m?122:86,sw=2*R,sh=2*B;
  const knit=surface(sw,sh),pad=surface(sw,sh);
  const pixels=knit.createImageData(sw,sh),dst=pixels.data;
  const offsets=new Float32Array(sw*sh*3),area=[];
  for(let y=1;y<sh-1;y++)for(let x=1;x<sw-1;x++){
    const u=x/R-1,v=y/B-1,along=u*.8+v*.59,across=v*.8-u*.59;
    const r=along*along*1.14+across*across;
    if(r>=1)continue;
    const i=y*sw+x,k=i*3,pressure=(1-r)**2.45;
    const groove=across+.07*sin(8*along)+.018*cos(19*along);
    const load=exp(-5.7*along*along-6.9*groove*groove);
    offsets[k]=(m?26:18)*pressure*(1+1.28*u+.53*v+.053*cos(19*across));
    offsets[k+1]=-(m?44:31)*pressure*(.94-1.32*v-.35*u+.081*sin(16*along));
    offsets[k+2]=load*(.096-1.17*groove+.41*along+.042*cos(21*groove))*(m?1.9:1.75);
    area.push(i);
  }
  const indices=new Int32Array(area);
  const compressible=new Path2D(c.hem+' '+c.book);
  const patches=new Map();
  let relief;
  function yarn(l,b){
    const key=l+' '+b;
    if(patches.has(key))return patches.get(key);
    pad.clearRect(0,0,sw,sh);pad.save();pad.translate(-l,-b);
    pad.clip(hem);pad.clip(compressible,'evenodd');
    pad.drawImage(photo,l,b,sw,sh,l,b,sw,sh);pad.restore();
    let src;
    try{src=pad.getImageData(0,0,sw,sh).data;}
    catch{
      // Local file previews may forbid pixel reads. In that case use
      // narrow, pre-sliced columns of exactly the same photograph.
      src=[];
      if(!relief){
        relief=surface(sw,sh);
        const light=relief.createImageData(sw,sh);
        for(const i of indices){
          const amount=offsets[3*i+2],o=i*4;
          const rgb=amount>0?[73,40,18]:[255,244,217];
          for(let j=0;j<3;j++)light.data[o+j]=rgb[j];
          light.data[o+3]=255*abs(amount);
        }
        relief.putImageData(light,0,0);
      }
      const n=82;
      for(let i=0;i<n;i++){
        const x=floor(i*sw/n),width=floor((i+1)*sw/n)-x;
        const a=surface(width,sh);
        a.drawImage(pad.canvas,x,0,width,sh,0,0,width,sh);
        src.push({image:a.canvas,x,width});
      }
    }
    if(patches.size>=3)patches.delete(patches.keys().next().value);
    patches.set(key,src);return src;
  }
  function indent({x,y,p}){
    if(!p)return;
    const l=Math.round(x)-R,top=Math.round(y)-B;
    const src=yarn(l,top);
    if(Array.isArray(src)){
      knit.clearRect(0,0,sw,sh);
      for(const {x,image,width} of src){
        const u=x/R-1,amount=p*(1-u*u)**3;
        const mid=floor(B*(1-.23*u)),dest=mid+amount*(m?34:23);
        knit.drawImage(image,0,0,width,mid,x,0,width,dest);
        knit.drawImage(image,0,mid,width,sh-mid,x,dest,width,sh-dest);
      }
      knit.globalCompositeOperation='source-atop';knit.globalAlpha=p;
      knit.drawImage(relief.canvas,0,0);
      knit.globalAlpha=1;knit.globalCompositeOperation='source-over';
    }else{
      // Bilinear inverse map avoids holes even in the most compressed row.
      const stride=sw*4;
      for(let n=0;n<indices.length;n++){
        const i=indices[n],k=i*3,o=i*4;
        const dx=offsets[k]*p,dy=offsets[k+1]*p;
        const a=floor(dx),b=floor(dy),u=dx-a,v=dy-b;
        const j=o+4*a+b*stride;
        if(src[o+3]<248||src[j+3]<248||src[j+7]<248||src[j+stride+3]<248||src[j+stride+7]<248){
          dst[o+3]=0;continue;
        }
        const bend=offsets[k+2]*p,shade=bend<0?bend*.27:bend;
        const t=(1-u)*(1-v),s=u*(1-v),r=(1-u)*v,q=u*v;
        for(let c=0;c<3;c++){
          const z=j+c;
          const fiber=t*src[z]+s*src[z+4]+r*src[z+stride]+q*src[z+stride+4];
          dst[o+c]=fiber*(1-shade*(.79+.23*c));
        }
        dst[o+3]=255;
      }
      knit.putImageData(pixels,0,0);
    }
    g.save();g.clip(hem);g.clip(compressible,'evenodd');g.drawImage(knit.canvas,l,top);g.restore();
  }

  // The top canvas is the stationary part of the frame. Only patches of
  // indoor light, pressed yarn, the cover or the selected type are updated.
  const [bx,by,br,bb]=m?[192,665,760,1152]:[1497,218,2046,656];
  const slope=m?.551:.639,boardWidth=m?331:303;
  const spine=y=>(m?416:1720)-slope*(y-by);
  const foot=x=>m?1069+.202*(x-195):561+.30*(x-1501);
  const cloth=surface(br-bx,bb-by);
  cloth.translate(-bx,-by);cloth.clip(cover);
  cloth.drawImage(photo,0,0);
  function hinge(p){
    const d=p*(m?19.5:10),u=d*.38/boardWidth,v=d/boardWidth;
    g.translate(spine(by),by);
    g.transform(1-u,-v,-slope*u,1-slope*v,0,0);
    g.translate(-spine(by),-by);
  }
  function board(f){
    if(f.book<=0)return;
    g.save();
    g.clip(cover);
    const edge=g.createLinearGradient(bx,foot(bx)-15,br,foot(br)+7);
    edge.addColorStop(0,'#392c27');edge.addColorStop(.39,'#77604b');
    edge.addColorStop(.76,'#ae8968');edge.addColorStop(1,'#ebd3af');
    g.fillStyle=edge;g.globalAlpha=f.book;
    g.fillRect(bx,by,br-bx,bb-by);g.restore();
    g.save();hinge(f.book);g.drawImage(cloth.canvas,bx,by);
    g.globalCompositeOperation='lighter';g.globalAlpha=f.book*(m?.29:.21);
    g.drawImage(cloth.canvas,bx,by);
    g.globalCompositeOperation='source-over';
    const center=fw*(1.14-1.52*ease(f.flash/.78));
    const grad=glint.createLinearGradient(center-74,0,center+49,45);
    grad.addColorStop(0,'#a16122');grad.addColorStop(.19,'#c78e3d');grad.addColorStop(.48,'#fffde4');
    grad.addColorStop(.64,'#fff6bc');grad.addColorStop(.94,'#aa6e23');grad.addColorStop(1,'#a16c32');
    glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
    g.globalAlpha=f.book*(m?.95:.86);g.drawImage(glint.canvas,fx,fy);g.restore();
  }
  let printed=false;
  function typography(f){
    if(!printed&&!f.type.length)return;
    g.save();g.clearRect(ix,iy,iw,ih);g.drawImage(print.canvas,ix,iy);
    for(const [i,v] of f.type){
      const mat=i<14?black:burnish;
      g.globalAlpha=v*(m?.99:.89);
      for(const [x,y,r,b] of (parts[i]||[i===20?line:letters[i]]))
        g.drawImage(mat,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    printed=!!f.type.length;
    g.restore();
  }
  // Transmitted light follows the variation of the moving outdoor snow.
  // Reuse real high and low tones from the knit and the exposed page block.
  function receiver(x,y,W,H,area){
    const a=surface(W,H);
    a.save();a.translate(-x,-y);a.clip(area);a.drawImage(photo,0,0);a.restore();
    for(const [dx,dy] of [[W,0],[0,H]]){
      const mask=a.createLinearGradient(0,0,dx,dy);
      mask.addColorStop(0,'transparent');mask.addColorStop(.32,'black');
      mask.addColorStop(.67,'black');mask.addColorStop(1,'transparent');
      a.globalCompositeOperation='destination-in';a.fillStyle=mask;a.fillRect(0,0,W,H);
    }
    return {x,y,W,H,img:a.canvas,area};
  }
  const paper=new Path2D(m?'M752 752L765 784L608 1134L581 1140Z':'M2039 328L2047 363L1880 630L1852 642Z');
  const reflections=m?[receiver(54,846,211,215,hem),receiver(797,668,297,208,hem),receiver(593,763,185,350,paper)]:
    [receiver(1129,527,339,154,hem),receiver(2033,230,139,221,hem),receiver(1845,315,209,328,paper)];
  // Restore from the clean, punched-out foreground. This retains exactly
  // the same fibre coverage along the glass when a finger is lifted.
  const resting=surface(w,h);resting.drawImage(g.canvas,0,0);
  const closed=surface(br-bx+12,bb-by+33);
  closed.drawImage(resting.canvas,-bx+6,-by+29);
  for(const ref of reflections){
    const {x,y,W,H}=ref;
    const a=surface(W,H);
    a.drawImage(resting.canvas,x,y,W,H,0,0,W,H);
    ref.base=a.canvas;
  }
  let lastWool=[],wasOpen=false,lit=false;
  const backgrounds=new Map();
  function restore(x,y,W,H){
    const l=max(0,x),b=max(0,y);
    W=min(w,x+W)-l;H=min(h,y+H)-b;
    g.clearRect(l,b,W,H);
    const id=l+' '+b+' '+W+' '+H;
    if(!backgrounds.has(id)){
      const original=surface(W,H);
      original.drawImage(resting.canvas,l,b,W,H,0,0,W,H);
      if(backgrounds.size>=3)backgrounds.delete(backgrounds.keys().next().value);
      backgrounds.set(id,original.canvas);
    }
    g.drawImage(backgrounds.get(id),l,b);
  }
  function indoors(f){
    if(wasOpen){
      g.clearRect(bx-6,by-29,br-bx+12,bb-by+33);
      g.drawImage(closed.canvas,bx-6,by-29);
    }
    for(const {x,y} of lastWool)restore(Math.round(x)-R,Math.round(y)-B,R*2,B*2);
    const t=f.t;
    for(let i=0;i<reflections.length;i++){
      const {x,y,W,H,img,area}=reflections[i];
      if(lit){g.clearRect(x,y,W,H);g.drawImage(reflections[i].base,x,y);}
      const u=t-i*.46;
      const amp=ease(t/1.32)*(.009+.005*sin(u*1.74)+.003*sin(u*2.32+.5)+.008*f.p);
      g.save();g.globalCompositeOperation='lighter';g.globalAlpha=amp;
      g.drawImage(img,x,y);g.restore();
    }
    lit=true;
    for(const patch of f.wool)indent(patch);
    lastWool=f.wool;wasOpen=f.book>0;
    board(f);typography(f);
  }
  function draw(t,q=1){
    const f=air(t);
    sky.setTransform(1,0,0,1,0,0);
    sky.drawImage(garden.canvas,0,0);
    sky.setTransform(sx,0,0,sy,0,0);
    flurry(f,q,false);
    boughs(f);
    shed(f,q);
    flurry(f,q,true);
    indoors(f);
  }
  return {draw,layers,w,h,tap,brush,clear};
}
  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="가지에 쌓인 눈 털기"></button>'+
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[356,627]:[1423,317]));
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
