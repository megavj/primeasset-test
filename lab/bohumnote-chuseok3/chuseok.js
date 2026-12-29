/* 보험노트 | 추석 실사 · 억새 언덕 위로 떠오른 보름달 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,110,1093,234],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,206,162,315],[163,202,260,314],[269,202,373,312],[398,202,502,312],[501,202,607,314],[608,202,703,314],[736,209,839,302],[845,202,938,314],[943,202,1043,314],[1050,207,1153,302]],"parts":{},"line":[60,334,1153,344],"lines":[[60,334,1153,344]],"words":"보험노트는보험을기록합니다.풍성한한가위보내세요","type":[0,0,1093,234],"foil":[1807,300,1101,0,205,119],"source":"pc-c","face":[[1782,160],[2090,156],[2089,620],[1783,613]],"book":[1782,156,2107,620],"moon":[1375,173,108.5],"air":[1078,19,699,320],"meal":[1358,344,1752,503],"floorLine":[642,-0.0281],"hill":[[0,574],[118,565],[167,576],[276,556],[332,582],[446,534],[618,510],[641,463],[750,448],[832,467],[929,428],[1087,404],[1113,363],[1160,393],[1215,354],[1284,315],[1400,320],[1439,273],[1495,203],[1534,205],[1647,222],[1783,202],[2172,530]],"skyline":[[0,425],[694,423],[808,402],[1008,407],[1144,385],[1290,383],[1520,338],[1780,301],[2172,311]],"edge":[[0,642],[1781,592],[1780,155],[2062,153],[2062,88],[2011,83],[1920,59],[1840,22],[1835,0],[0,0]],"objects":[[1323,603],[1349,591],[1346,557],[1352,541],[1328,535],[1322,526],[1322,501],[1330,493],[1381,484],[1360,469],[1356,453],[1370,448],[1386,432],[1407,424],[1410,414],[1431,390],[1453,378],[1486,376],[1509,353],[1531,343],[1552,341],[1593,359],[1612,352],[1636,354],[1657,366],[1673,385],[1697,392],[1717,410],[1726,433],[1744,450],[1758,457],[1754,472],[1731,488],[1778,499],[1780,532],[1754,543],[1758,570],[1749,590],[1788,602]],"base":[1320,485,1784,658],"cakes":[[1544,370,55,26],[1624,374,52,21],[1678,408,49,22],[1420,446,50,22],[1471,405,61,28],[1576,402,63,25],[1696,450,55,22],[1491,445,63,29],[1611,449,68,29]],"lunar":[1262,60,225,225,1195,1234,160,160],"hillside":[0,185,1786,460,544,627,338,87],"turf":[0,185,1786,460,0,242,1465,377],"fill":[0,185,1786,460,0,627,536,138],"twilight":[0,0,2074,646,890,627,477,149],"evening":[0,0,2074,646,0,784,436,136],"shine":[0,185,1786,460,444,784,839,216],"floorShadow":[0,584,2172,140,0,1008,695,45],"floorSun":[0,584,2172,140,0,1061,1151,74],"floorTap":[0,584,2172,140,0,1143,1281,83],"cakesSun":[1313,337,476,293,0,1234,286,176],"cakesShade":[1313,337,476,293,294,1234,243,149],"cakesMask":[1313,337,476,293,545,1234,352,217],"edgeShade":[1778,0,394,624,905,1234,126,200],"edgeLight":[1778,0,394,624,1039,1234,148,234]};
const mobile={"w":1122,"h":1192,"ink":[40,46,765,348],"letters":[[40,50,93,98],[96,46,145,104],[151,51,204,98],[207,51,260,98],[262,48,315,103],[332,50,385,98],[388,46,437,104],[444,47,497,104],[514,46,562,104],[569,48,622,105],[625,46,679,104],[684,46,730,104],[738,46,790,104],[794,88,805,99],[40,131,136,233],[137,128,227,233],[235,128,333,232],[356,128,454,232],[452,128,551,233],[552,128,641,233],[40,274,136,361],[142,267,229,372],[233,267,327,372],[333,272,429,360]],"parts":{},"line":[40,385,429,394],"lines":[[40,385,429,394]],"words":"보험노트는보험을기록합니다.풍성한한가위보내세요","type":[0,0,765,348],"foil":[132,575,773,0,228,123],"source":"mobile-c","face":[[103,429],[444,428],[444,899],[104,903]],"book":[103,428,457,904],"moon":[881,242,149],"air":[509,52,734,383],"meal":[517,579,930,754],"floorLine":[793,-0.031],"hill":[[0,599],[53,594],[370,615],[500,581],[575,574],[748,542],[803,474],[859,477],[895,444],[1004,411],[1122,416]],"skyline":[[0,519],[500,506],[616,493],[875,480],[1122,466]],"edge":[[0,792],[1122,757],[1122,114],[1072,92],[1032,89],[1013,72],[964,66],[944,34],[922,32],[911,0],[0,0]],"objects":[[34,793],[77,632],[77,541],[83,535],[103,534],[103,428],[435,428],[458,448],[458,727],[466,716],[489,705],[517,698],[517,679],[539,667],[552,651],[581,638],[596,619],[618,606],[653,601],[681,582],[706,577],[735,582],[757,594],[783,593],[807,598],[830,613],[845,630],[873,636],[897,652],[916,672],[932,683],[934,698],[928,705],[972,713],[989,722],[998,735],[997,754],[988,769]],"base":[458,698,998,949],"cakes":[[704,605,53,25],[796,616,48,25],[596,673,60,30],[637,638,63,34],[858,665,55,29],[744,646,69,36],[648,686,76,35],[787,689,77,35]],"lunar":[728,89,306,306,1043,1063,217,217],"hillside":[0,392,1122,404,1172,356,212,76],"turf":[0,392,1122,404,0,356,819,295],"fill":[0,392,1122,404,827,356,337,121],"twilight":[0,0,1122,800,0,659,258,184],"evening":[0,0,1122,800,266,659,236,168],"shine":[0,392,1122,404,510,659,426,154],"floorShadow":[0,748,1122,444,944,659,359,142],"floorSun":[0,748,1122,444,0,851,438,173],"floorTap":[0,748,1122,444,446,851,516,204],"cakesSun":[451,572,552,235,970,851,331,141],"cakesShade":[451,572,552,235,0,1063,282,120],"cakesMask":[451,572,552,235,290,1063,408,174],"edgeShade":[0,424,461,484,706,1063,148,155],"edgeLight":[0,424,461,484,862,1063,173,182]};
// Geometry is expressed in master pixels. No canvas readback is required,
// including when opening index.html directly from disk.
function compose(c,photo,detail){
  const {w,h,letters,line,ink,moon:[mx,my,r],foil,face,meal,floorLine,hill}=c;
  const m=h>w;
  const {sin,cos,hypot,abs,min,max,ceil,floor,exp,PI,sqrt,round}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const hash=n=>{const p=sin(32.561*n+21.05)*64438.1;return p-floor(p)};
  const envelope=(a,on,hold,end)=>ease(a/on)*(1-ease((a-hold)/(end-hold)));
  function surface(w,h){
    const el=document.createElement('canvas');el.width=w;el.height=h;
    return el.getContext('2d');
  }
  const g=surface(w,h),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  function stamp([u,v,U,V],W,H,color){
    const a=surface(W,H);a.drawImage(detail,u,v,U,V,0,0,W,H);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H)}
    return a.canvas;
  }
  const inside=(x,y,[l,t,a,b],s=0)=>x>=l-s&&x<a+s&&y>=t-s&&y<b+s;
  const ground=x=>floorLine[0]+floorLine[1]*x;
  function crest(x){
    for(let i=1;i<hill.length;i++){
      const [u,v]=hill[i-1],[a,b]=hill[i];
      if(a>=x)return v+(b-v)*(x-u)/(a-u);
    }
    return h;
  }
  function hit(x,y){
    for(let i=letters.length-1;i>=0;i--)if(inside(x,y,letters[i]))return {kind:'letter',i};
    if(inside(x,y,line,6))return {kind:'letter',i:letters.length};
    if(hypot(x-mx,y-my)<r*1.13)return {kind:'moon'};
    if(inside(x,y,c.book,3))return {kind:'book'};
    if(inside(x,y,meal,6))return {kind:'songpyeon'};
    if(y>=ground(x)-2)return {kind:'floor'};
    if(y>=crest(x)-23)return {kind:'reed'};
    return {kind:'moon'};
  }
  const events=[],trail=[];
  let prev=null;
  function clear(){events.length=trail.length=0;prev=null}
  function tap(t,x,y){
    const e={...hit(x,y),t,x,y};
    // Repeated taps on the same ray continue its current passage.
    const last=events.findLast ? events.findLast(a=>a.kind===e.kind) : null;
    if(last && e.kind!=='letter' && e.kind!=='moon' && hypot(e.x-last.x,e.y-last.y)<44 && t-last.t<.43)
      return e.kind;
    if(events.length>=28)events.shift();
    events.push(e);return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.42)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1)return;
    const mag=clip(l/max(.016,t-last.t)/1450,.03,1)*(touch?1.6:1);
    if(trail.length>=16)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.43))tap(t,x,y);
  }
  // Independent high and low dates keep successive fronts 8–12 s apart.
  const day=i=>2.65+i*10+(i?(hash(i+46)-.5)*1.86:0);
  const high=i=>.95+.05*hash(i+12);
  function pulse(t){
    if(t<=0)return 0;
    // First wisp crosses the moon on the way to the first clearing.
    // Zero slope at startup, at its darkest point and at the clearing.
    if(t<1.08)return -.84*ease(t/1.08);
    if(t<day(0))return -.84+(.84+high(0))*ease((t-1.08)/(day(0)-1.08));
    let i=floor((t-day(0))/10);
    if(t<day(i))i--;else if(t>=day(i+1))i++;
    const phase=(t-day(i))/(day(i+1)-day(i));
    const low=i?.46+.1*hash(i+57):.51,shade=.93+.07*hash(i+88);
    return phase<low?high(i)-(high(i)+shade)*ease(phase/low):
      -shade+(high(i+1)+shade)*ease((phase-low)/(1-low));
  }
  function air(t){
    const f={t,dx:0,dy:0,type:[],reeds:[],all:[],cakes:[],floors:[],books:[],rise:ease(t/.61)};
    for(let i=trail.length-1;i>=0;i--){
      const e=trail[i],a=t-e.t;
      if(a>1.74){trail.splice(i,1);continue}
      const v=.46*ease(a/.14)*exp(-3.4*a);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=events.length-1;n>=0;n--){
      const e=events[n],dt=t-e.t,{kind,i}=e;
      if(dt>5.6){events.splice(n,1);continue}
      if(dt<0)continue;
      const a=dt/(m?1.1:1);
      if(kind==='letter'&&a<1.4)f.type.push([i,envelope(a,.14,.44,1.37)]);
      const list=kind==='book'?f.books:kind==='songpyeon'?f.cakes:kind==='reed'?f.reeds:
        kind==='moon'?f.all:kind==='floor'?f.floors:null;
      if(list&&list.length<5)list.push({...e,a,dt});
    }
    // The advancing edge reaches each receiver at a different time.
    f.force=d=>{
      let z=0;
      for(const {dt} of f.all)z=max(z,envelope(dt-d,.32,.78,m?3.45:3.18));
      return z;
    };
    f.light=d=>{
      const p=pulse(t-d*.4),k=f.force(d);
      return p+(1.63+(m?.24:0)-p)*k;
    };
    f.moon=f.force(0);
    f.direct=f.light(0);
    return f;
  }

  // Continuous wisps of altostratus. A tileable density field is generated
  // once, stretched along the wind with a small vertical shear. Its thin
  // edges transmit more of the moon's colour than the thick core.
  const period=1024,depth=116;
  function cloudField(){
    const rand=Float32Array.from({length:16384},(_,i)=>hash(i+401)-.5);
    function noise(x,y,div){
      x/=div;y/=div;
      const i=floor(x),j=floor(y),a=ease(x-i),b=ease(y-j),mask=period/div-1;
      const L=i&mask,R=(i+1)&mask;
      const top=(j&15)*1024,bot=((j+1)&15)*1024;
      return (1-b)*(rand[top+L]*(1-a)+rand[top+R]*a)+b*(rand[bot+L]*(1-a)+rand[bot+R]*a);
    }
    const density=new Float32Array(period*depth);
    for(let i=0;i<period;i++){
      const dy=40*noise(i,120,128)+17*noise(i,194,32)+3.4*noise(i,67,8);
      for(let j=0;j<depth;j++){
        const z=j-58+dy,u=i+11*noise(i,j*2,32)+3*noise(i,3*j,8);
        const y=z*3+19*noise(u,2*z+256,32)+4*noise(u,3*z,8);
        const a=noise(u,y,64),b=noise(u,y+92,32);
        const n=a+.62*b+.45*noise(u,y+31,16)+.31*noise(u,y,8)+.19*noise(i,y,4)+.105*noise(i,z*1.62,2);
        const body=1-ease((abs(z+7*n)-2)/32);
        const strand=ease(.6+n*1.23+.35*noise(i,2*j,64))*body;
        const tail=1-ease(abs(z-23-3*n)/13);
        density[period*j+i]=clip(strand+.49*tail*ease(n+.35));
      }
    }
    return density;
  }
  const fog=cloudField();

  function weather(cols,rows){
    const ctx=surface(cols,rows),image=ctx.createImageData(cols,rows),pixels=image.data;
    const [x0,y0,W,H]=c.air;
    const X=new Float32Array(cols),fade=new Float32Array(cols),near=new Float32Array(cols);
    for(let i=0;i<cols;i++){
      const d=X[i]=(x0+(i+.5)*W/cols-mx)/r;
      fade[i]=ease(i/(cols*.23))*ease((cols-1-i)/(cols*.196));
      near[i]=1/(1+.62*d*d);
    }
    const fogMask=new Float32Array(cols*rows),V=new Float32Array(rows);
    for(let j=0;j<rows;j++){
      const y=y0+(j+.5)*H/rows;
      V[j]=(y-my)/r;
      for(let i=0;i<cols;i++){
        const x=x0+(i+.5)*W/cols;
        const clearCopy=m?max(ease((x-648)/97),ease((y-248)/72))*ease((y-94)/29):ease((x-1158)/92);
        const below=m?ease((422-y)/61):ease((331-y-69*ease((x-1420)/198))/77);
        fogMask[j*cols+i]=clearCopy*below*ease(j/(rows*.15))*ease((rows-1-j)/(rows*.12));
      }
    }
    const at=(u,y)=>{
      const j=floor(y),b=y-j;
      const a=floor(u),v=u-a,p=j*period;
      const L=p+(a&1023),R=p+((a+1)&1023);
      return (1-b)*(fog[L]*(1-v)+fog[R]*v)+b*(fog[L+period]*(1-v)+fog[R+period]*v);
    };
    return f=>{
      const t=f.t,wind=t+.44*sin(t*.71)+.42*sin(.27*t);
      const shade=clip(-f.direct),spark=clip(f.direct);
      let split=0,kick=0,advance=0;
      for(const {dt} of f.all){
        // Move outwards, then let fresh drifting cloud replace this bank.
        const impulse=envelope(dt,.49,.84,1.63);
        if(impulse>split){split=impulse;advance=1.85*ease(dt/1.21)}
        kick=max(kick,envelope(dt,.26,.88,2.67));
      }
      const amount=max(f.rise*(.54-.445*spark+.43*shade),.64*kick);
      const p=17.3*wind+12+f.dx*2.5,q=9.25*wind+319+.9*f.dx;
      // Early high clouds passing behind lower, heavier cloud banks.
      // The denser front occurs at the same time as the trough in light.
      for(let i=0;i<cols;i++){
        const u=X[i],z=abs(u);
        const shift=advance*(u>0?1:-1),x=u-shift;
        const cut=ease((z-1.28*kick+.35)/.64);
        const a=56*x+p,b=41*x+q;
        const tilt=5.5*u-3.4*sin(.24*wind+u)-f.dy*2;
        const k=fade[i]*amount*(1-kick+kick*cut);
        const eye=54+tilt+5*sin(.43*t),wing=31-tilt*.39-8*cos(.33*t);
        for(let j=0;j<rows;j++){
          const pos=j*cols+i,off=pos*4;
          if(!fogMask[pos])continue;
          if(k<.003){pixels[off+3]=0;continue}
          const v=V[j];
          const ja=eye+v*(50-9*shade),jb=wing+v*(72-7*shade);
          if((ja<=0||ja>=depth-1)&&(jb<=0||jb>=depth-1)){pixels[off+3]=0;continue}
          const low=ja>0&&ja<depth-1?at(a,ja):0;
          const high=jb>0&&jb<depth-1?at(b,jb):0;
          let d=low+high*.79*(1-low);
          if(advance&&split<1){
            const L=ja>0&&ja<depth-1?at(a+56*shift,ja):0;
            const U=jb>0&&jb<depth-1?at(b+41*shift,jb):0;
            d=split*d+(1-split)*(L+U*.79*(1-L));
          }
          d+=.56*shade*d*(1-d);
          const edge=4*d*(1-d);
          const l=near[i]*(1-.49*abs(v));
          const pearl=edge*(.42+.53*l)+.42*l+.17*high+.49*kick;
          pixels[off]=93+101*pearl-35*shade;
          pixels[off+1]=109+75*pearl-27*shade;
          pixels[off+2]=153+39*pearl-17*shade;
          pixels[off+3]=255*k*d*fogMask[pos];
        }
      }
      ctx.putImageData(image,0,0);

      g.drawImage(ctx.canvas,x0,y0,W,H);
    };
  }
  const fineSky=weather(232,96),softSky=weather(146,61);

  // Individual fans of real seed heads. Tangents follow the inclination
  // of the stalks, so a plume travels with the stem below it. The lower
  // edge stays attached to the ground plane, including during gusts.
  const [tx,ty,tw,th,...tile]=c.turf;
  const tuft=surface(tw,th);
  tuft.drawImage(photo,tx,ty,tw,th,0,0,tw,th);
  tuft.globalCompositeOperation='destination-in';
  tuft.drawImage(detail,...tile,0,0,tw,th);
  const silver=stamp(c.shine.slice(4),tw,th);
  const clumps=[];
  // Neighbours share each dividing tangent. Steeper tangents on the
  // outer slope keep the large fans intact all the way to the crop.
  const breaks=m?[0,218,440,583,713,850,963,1272,1490]:
    [0,107,201,329,444,595,733,803,923,994,1113,1192,1305,1391,1495,1685,1972,2200];
  const slopes=m?[.25,.25,.25,.26,.30,.45,.70,.765,.765]:
    [.24,.26,.26,.24,.24,.31,.27,.23,.27,.27,.29,.33,.33,.42,.48,.75,.70,.70];
  for(let i=0;i<breaks.length-1;i++){
    const l=breaks[i],b=breaks[i+1],center=(l+b)/2;
    const bottom=ground(min(tw,center)),top=i>=breaks.length-3?ty:
      max(ty,floor(min(crest(l-175),crest(l),crest(b),crest(center))-55));
    const height=ceil(bottom-top+6);
    const angle=slopes[i];
    const x=max(0,floor(l-angle*height-37)),end=min(tw,b+39),width=end-x;
    if(width<1||height<5||m&&i<2)continue;
    const a=surface(width,height);
    a.drawImage(tuft.canvas,-x,ty-top);
    a.globalCompositeOperation='destination-in';
    for(const n of [i,i+1]){
      const slope=slopes[n],fade=n===breaks.length-2?12:23;
      const dx=2*fade/(1+slope*slope);
      const u=breaks[n]-x-fade,v=ground(min(tw,breaks[n]))-top;
      const ramp=a.createLinearGradient(u,v,u+dx,v-dx*slope);
      ramp.addColorStop(0,n===i?'transparent':'black');
      ramp.addColorStop(1,n===i?'black':'transparent');
      a.fillStyle=ramp;a.fillRect(0,0,width,height);
    }
    const edge=surface(width,height);
    edge.drawImage(silver,-x,ty-top);
    edge.globalCompositeOperation='destination-in';edge.drawImage(a.canvas,0,0);
    clumps.push({i,img:a.canvas,edge:edge.canvas,x,y:top,bottom,cx:center-height*angle*.69,height});
  }
  const pasture=new Path2D();
  pasture.moveTo(0,ground(0)-1);
  for(const [x,y] of c.objects)pasture.lineTo(x,y);
  pasture.lineTo(m?w:1781,ground(m?w:1781)-1);
  pasture.lineTo(m?w:1781,ty);pasture.lineTo(0,ty);pasture.closePath();
  function reeds(f,q){
    const {t,dx,dy}=f;
    let response=0;
    for(const e of f.reeds)response=max(response,envelope(e.a,.24,.8,2.2));
    const intro=max(ease(t/.9),response);
    g.save();g.clip(pasture);
    light(c.fill,intro);
    const glow=clip(.73*f.light(.27)),windLight=.31*f.force(.31);
    for(const {i,img,edge,x,y,bottom,cx,height} of clumps){
      const phase=t+.0029*cx+.31*sin(t*.8+i*.45);
      const local=sin(1.63*phase)*.46+.25*cos(phase*2.79+i*1.71)+.23*sin(.71*phase+1);
      const ripple=(.5+.5*sin(phase*1.22-1.4))**2*(.7+.21*sin(t*.97+i*.32));
      let bend=0,after=0;
      for(const e of f.reeds){
        const dist=abs(cx-e.x);
        const a=e.a-min(.95,dist/(m?840:1060));
        const k=.48+.65/(1+(dist/(m?147:119))**2);
        bend=max(bend,k*envelope(a,.38,.57,1.7));
        after=max(after,k*envelope(a-1.05,.63,.73,1.71));
      }
      const side=clip((m?.11:.096)*intro*(local+ripple+.29+windLight-.8*dx+.19*dy)
                     +(m?.244:.212)*(bend-.28*after),-.091,m?.34:.305);
      const sag=side*(.41+.46*side)+.008*intro*sin(t*2.13+i);
      // The outermost panicle enters through the crop. Bend it about
      // that edge rather than dragging an exposed cut stem over the sky.
      if(i===breaks.length-2){
        const lean=.48*side;
        g.setTransform(1+lean,-lean,0,1,x+lean*(x-tw),y+lean*(tw-x));
      }else g.setTransform(1,0,side,1-sag,x+side*(y-bottom),y+sag*(bottom-y));
      g.globalAlpha=intro;g.drawImage(img,0,0);
      if(glow>.002){
        g.globalAlpha=intro*glow*(.84+.16*sin(phase*1.11));
        g.drawImage(edge,0,0);
      }
    }
    g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
    // A few curved filaments come free of the pressed plume. Each seed
    // follows the wind and descends on its own path without glowing.
    for(const e of f.reeds.slice(0,2)){
      for(let i=0;i<(q<.67?2:4);i++){
        const u=e.a-.06*i;
        if(u<0||u>2.42)continue;
        const v=hash(i+4);
        const x=e.x+21*sin(8*v)-u*(m?117:91)*(v*.7+.65);
        const y=min(e.y,ground(e.x)-34)-(m?133:101)*sin(u*1.34)*(.66+.37*v)-i*5;
        g.save();g.translate(x,y);g.rotate(.54*sin(4*u+i)+.27);
        g.globalAlpha=.79*envelope(u,.23,.68,2.3);
        g.lineCap='round';g.lineWidth=m?1.45:1.18;g.strokeStyle='#ffeed5';
        g.beginPath();g.moveTo(-10,-3);g.quadraticCurveTo(-2,1,8,0);g.stroke();
        g.lineWidth=.83;g.beginPath();g.moveTo(-6,-6);g.quadraticCurveTo(-1,-1,8,0);g.stroke();
        g.restore();
      }
    }
    g.restore();
  }

  const [fx,fy,fs,ft,fw,fh]=foil;
  const [bx,by,br,bb]=c.book;
  const [ix,iy,iw,ih]=ink;
  // Pre-scale the wide sky and meadow once. For smaller reflections draw
  // straight from the atlas to avoid a separate canvas snapshot per object.
  const meadow=stamp(c.fill.slice(4),c.fill[2],c.fill[3]);
  const wide=new Map([[c.fill,meadow]]);
  for(const key of [c.evening,c.twilight,c.hillside])
    wide.set(key,stamp(key.slice(4),key[2],key[3]));
  if(m){
    // Keep fine texture in the narrow space opened by the longest
    // stem, using adjacent native pixels above the distant field.
    const under=surface(152,224);
    under.drawImage(photo,943,490,152,224,0,0,152,224);
    under.globalCompositeOperation='destination-in';
    const strip=under.createLinearGradient(27,25,85,-10);
    strip.addColorStop(0,'transparent');strip.addColorStop(.31,'black');
    strip.addColorStop(.70,'black');strip.addColorStop(1,'transparent');
    under.fillStyle=strip;under.fillRect(0,0,152,224);
    const fade=under.createLinearGradient(0,0,0,224);
    fade.addColorStop(0,'transparent');fade.addColorStop(.16,'black');
    fade.addColorStop(.79,'black');fade.addColorStop(1,'transparent');
    under.fillStyle=fade;under.fillRect(0,0,152,224);
    meadow.getContext('2d').drawImage(under.canvas,970,490-ty);
  }
  function light(key,power){
    if(power<=.002)return;
    g.globalAlpha=clip(power);
    const [x,y,w,h,u,v,a,b]=key;
    if(wide.has(key))g.drawImage(wide.get(key),x,y);
    else g.drawImage(detail,u,v,a,b,x,y,w,h);
    g.globalAlpha=1;
  }
  // Build once against the actual cloth. A slit in front of the light
  // moves only a narrow, oblique reflection. Never move the cover itself.
  const metal=stamp([fs,ft,fw,fh],fw,fh,'#fff9ca');
  const patina=stamp([fs,ft,fw,fh],fw,fh,'#995817');
  const cloth=surface(br-bx,bb-by);
  const wrap=new Path2D();
  for(const [x,y] of face)wrap.lineTo(x-bx,y-by);
  wrap.closePath();cloth.clip(wrap);
  cloth.drawImage(photo,-bx,-by);
  cloth.globalCompositeOperation='screen';
  cloth.fillStyle='#473d33';cloth.fillRect(0,0,br-bx,bb-by);
  cloth.globalCompositeOperation='source-over';
  cloth.drawImage(metal,fx-bx,fy-by);
  const tool=surface(ceil((br-bx)*.51),ceil((bb-by)*.51));
  tool.scale(.51,.51);
  const clothSmall=surface(tool.canvas.width,tool.canvas.height);
  clothSmall.drawImage(cloth.canvas,0,0,clothSmall.canvas.width,clothSmall.canvas.height);
  const flash=surface(fw,fh);
  function stroke(t,strength){
    if(strength<.004)return;
    const p=(t-.06)*fw+fx-bx;
    const x=p+(fy-by)*.28,D=fw*(m?.174:.16);
    const slit=tool.createLinearGradient(x-D,0,x+D,.56*D);
    slit.addColorStop(0,'transparent');slit.addColorStop(.49,'rgba(0,0,0,.64)');slit.addColorStop(1,'transparent');
    tool.globalCompositeOperation='source-over';tool.clearRect(0,0,br-bx,bb-by);
    tool.drawImage(clothSmall.canvas,0,0,br-bx,bb-by);
    tool.globalCompositeOperation='destination-in';tool.fillStyle=slit;tool.fillRect(0,0,br-bx,bb-by);
    g.globalAlpha=clip(strength*.44);g.drawImage(tool.canvas,bx,by,br-bx,bb-by);
    // The amber facet precedes a white-gold specular core. The dark side
    // also traverses the foil, so the bright slit reads on pale lettering.
    const start=p+bx-fx;
    const beam=flash.createLinearGradient(start-D*1.8,0,start+D*1.5,.924*D);
    beam.addColorStop(0,'transparent');
    beam.addColorStop(.23,'#8b5009');beam.addColorStop(.36,'#cd8e39');
    beam.addColorStop(.46,'#fff9c8');beam.addColorStop(.54,'#fffdec');
    beam.addColorStop(.63,'#ffe994');beam.addColorStop(.76,'#c98829');
    beam.addColorStop(1,'transparent');
    flash.globalCompositeOperation='source-over';flash.clearRect(0,0,fw,fh);
    flash.drawImage(metal,0,0);
    flash.globalCompositeOperation='source-in';flash.fillStyle=beam;flash.fillRect(0,0,fw,fh);
    g.globalAlpha=clip(strength);g.drawImage(flash.canvas,fx,fy);g.globalAlpha=1;
  }
  function binding(f){
    const p=f.light(1.14);
    light(c.edgeShade,-p);light(c.edgeLight,.84*p);
    if(p<0){g.globalAlpha=clip(-.30*p);g.drawImage(patina,fx,fy);g.globalAlpha=1}
    const age=(f.t-2.06)%10.74;
    if(!f.books.length&&!f.all.length&&age>0&&age<1.76)
      stroke(age*.83-.1,.44*envelope(age,.38,1.17,1.74));
    if(!f.books.some(e=>e.a<1.32))for(const e of f.all.slice(0,1)){
      const a=e.dt-1.02;
      stroke(a*.91-.07,.87*envelope(a,.29,1,1.56));
    }
    for(const e of f.books.slice(0,1)){
      stroke(e.a*1.11-.02,(m?1.27:1.04)*envelope(e.a,.13,.88,1.32));
    }
  }
  // Use the actual grain to break up the leading edge. The longitudinal
  // diffusion of light is much faster than its spread across a plank.
  const [lx,ly,lw,lh,...woodMask]=c.floorTap;
  const sw=round(woodMask[2]*.67),sh=round(woodMask[3]*.72);
  const floorInk=stamp(woodMask,sw,sh,'#fff2d9');
  const refl=surface(sw,sh);refl.scale(sw/lw,sh/lh);
  function boards(f){
    const p=f.light(.56);
    light(c.floorShadow,-p);light(c.floorSun,.84*p);
    for(const {a,x,y} of f.floors.slice(0,1)){
      if(a>2.86)continue;
      const strength=envelope(a,.19,.73,2.62);
      const tilt=m?.312:-.043;
      const L=m?236:321,slope=y-ly+tilt*(lw/2-x);
      const front=(m?486:704)*a/(1+a*.56);
      const band=(m?29:14)+(m?89:43)*ease(a/1.8);
      refl.globalCompositeOperation='source-over';refl.clearRect(0,0,lw,lh);
      refl.drawImage(floorInk,0,0,lw,lh);
      refl.globalCompositeOperation='destination-in';
      const edge=refl.createLinearGradient(lw/2,slope-band,lw/2-2*band*tilt,slope+band);
      edge.addColorStop(0,'transparent');edge.addColorStop(.34,'rgba(0,0,0,.45)');
      edge.addColorStop(.53,'black');edge.addColorStop(.77,'rgba(0,0,0,.5)');edge.addColorStop(1,'transparent');
      refl.fillStyle=edge;refl.fillRect(0,0,lw,lh);
      const pass=refl.createLinearGradient(x-front-L,0,x+front+L,0);
      pass.addColorStop(0,'transparent');pass.addColorStop(.28,'black');
      pass.addColorStop(.51,'rgba(0,0,0,'+(1-.65*ease(a/1.7))+')');
      pass.addColorStop(.73,'black');pass.addColorStop(1,'transparent');
      refl.fillStyle=pass;refl.fillRect(0,0,lw,lh);
      g.globalAlpha=strength*(m?.84:.68);g.drawImage(refl.canvas,lx,ly,lw,lh);g.globalAlpha=1;
    }
  }
  const [ax,ay,aw,ah,...cakeMask]=c.cakesMask;
  const film=stamp(cakeMask,aw,ah,'#fff4d2');
  const bandHeight=min(ah,ceil(max(...c.cakes.map(([,y,,v])=>y+v))-ay+2));
  const sugar=surface(aw,bandHeight);
  // Cache the facets of one curved surface. A cake chooses its own
  // size, viewing angle and onset, using just a small texture region.
  const facets=(()=>{
    const w=59,h=25,frames=84,list=[];
    const filmLight=sugar.createImageData(w,h);
    for(let frame=0;frame<frames;frame++){
      const theta=-.69+1.6*frame/60;
        const buf=filmLight.data;
        for(let b=0;b<h;b++){
          const yy=2*(b+.5)/h-1.09;
          for(let j=0;j<w;j++){
            const xx=2*(j+.5)/w-1;
            const crown=yy+.93-1.24*xx*xx;
            const feather=ease(crown/.21)*ease((1.08-crown)/.75)*ease((1-abs(xx))/.27);
            const n=xx+.21*crown+.19*xx*xx-theta;
            const density=.41/(1+15*n*n)+.34/(1+5*n*n);
            const reflection=density*(.66+.34*ease(1-abs(crown-.31)/.42));
            const dark=.24*ease(1-abs(n-.49)/.41);
            const index=(b*w+j)*4;
            const val=clip(1-1.2*dark);
            buf[index]=103+149*val;buf[index+1]=60+188*val;buf[index+2]=47+187*val;
            buf[index+3]=255*feather*(reflection+.38*dark);
          }
        }
      const facet=surface(w,h);
      facet.putImageData(filmLight,0,0);
      list.push(facet.canvas);
    }
    return list;
  })();
  // Glancing light on the rounded upper faces. Each cake has a separate
  // surface axis, start time, crest and reflection width.
  function glaze(f){
    const p=f.light(.86);
    light(c.cakesShade,-p);light(c.cakesSun,p*.78);
    for(const e of f.cakes.slice(0,1)){
      if(e.a>2.9)continue;
      sugar.globalCompositeOperation='source-over';sugar.clearRect(0,0,aw,ah);
      const order=c.cakes.map(([x,y],i)=>[i,hypot(e.x-x,e.y-y)]).sort((a,b)=>a[1]-b[1]);
      for(let i=0;i<order.length;i++){
        const [id]=order[i],[x,y,u,v]=c.cakes[id];
        const z=e.a-i*.108;
        if(z<=0||z>=1.36)continue;
        const k=envelope(z,.14,.63,1.32);
        sugar.save();sugar.translate(x-ax,y-ay);
        sugar.globalAlpha=k*(.81+.19*hash(id+5));
        sugar.drawImage(facets[round(z*60)],-u,-v*1.09,2*u,2*v);
        sugar.restore();
      }
      sugar.globalCompositeOperation='destination-in';sugar.drawImage(film,0,0);
      g.globalAlpha=m?.99:.87;g.drawImage(sugar.canvas,ax,ay);g.globalAlpha=1;
    }
  }

  const black=stamp(c.type,iw,ih,'#000105'),burnish=stamp(c.type,iw,ih,'#391505');
  const print=surface(iw,ih);
  print.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  print.globalCompositeOperation='destination-in';print.drawImage(black,0,0);
  function typography(f){
    g.drawImage(print.canvas,ix,iy);
    for(const [i,v] of f.type){
      const mat=i<14?black:burnish;
      g.globalAlpha=v*(m?.99:.91);
      const [x,y,r,b]=i===letters.length?line:letters[i];
      g.drawImage(mat,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  function draw(t,q=1){
    g.drawImage(photo,0,0,w,h);
    if(!t&&!events.length)return;
    const f=air(t);
    reeds(f,q);
    light(c.twilight,-f.direct);
    light(c.evening,.74*f.direct);
    light(c.hillside,-f.light(.24));
    light(c.lunar,(m?.86:.71)*f.moon);
    (q<.71||f.floors.length+f.reeds.length+f.cakes.length+f.books.length>=4?softSky:fineSky)(f);
    boards(f);glaze(f);binding(f);
    typography(f);
  }
  return {draw,layers,w,h,tap,brush,clear};
}

  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="보름달 밝히기"></button>'+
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?mobile:pc).moon.slice(0,2));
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
