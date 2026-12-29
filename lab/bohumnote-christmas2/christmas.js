/* 보험노트 | 크리스마스 실사 · 벽난로와 트리 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"line":[711,495,1200,506],"foil":[1641,304,0,293,260,151],"needles":[266,293,264,127],"bare":[536,293,255,144],"base":[797,293,187,90],"cover":"M1542 313 Q1535 284 1560 274 L1786 215L1785 214L1802 209L1804 211L1815 206Q1831 201 1841 216L2069 555Q2086 579 2060 585L2046 588L2047 590L2029 594L2027 591L1781 644Q1770 648 1767 660L1754 658Z","book":"M1542 314Q1536 284 1560 274L1815 205Q1842 200 1857 224L2072 553Q2080 574 2065 587Q2066 599 2049 605L1777 665Q1753 669 1749 656Z","bow":[1324,341,296,168],"pivot":[1490,399],"folds":["M1473 386C1447 362 1405 343 1385 360Q1380 363 1361 396C1352 413 1376 424 1399 415L1478 402Z M1392 390Q1403 389 1419 393Q1397 394 1392 390Z","M1501 386 Q1530 351 1566 354L1597 408L1500 408Z M1550 391L1581 384L1584 386Z","M1336 497Q1361 417 1419 405Q1444 399 1478 398L1476 410C1437 413 1411 435 1385 469L1336 497Z","M1470 382Q1483 374 1502 381C1511 388 1511 401 1505 412L1477 414Q1481 399 1470 382Z"],"fir":[1268,539,284,137],"sprig":[1531,649]};
const mobile={"w":1122,"h":1192,"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"line":[40,442,575,451],"foil":[458,661,0,408,324,170],"needles":[330,408,339,160],"bare":[0,584,314,193],"base":[320,584,240,114],"cover":"M370 632Q363 597 393 590L700 556L700 554L720 552L722 554L730 553Q752 551 759 568L930 1012Q943 1037 912 1041L905 1042L905 1044L882 1047L881 1045L576 1085Q557 1088 550 1104L540 1103Z","book":"M370 633Q362 597 393 590L730 552Q768 551 776 585L935 1001Q943 1024 926 1038Q925 1056 910 1060L558 1109Q538 1113 535 1101Z","bow":[74,698,365,224],"pivot":[284,773],"folds":["M262 756C228 718 171 698 149 727L125 768C112 790 133 804 164 799L268 780Z M159 761Q184 760 202 769Q177 770 159 761Z","M300 758C329 717 379 700 402 728L422 777Q428 802 391 800L299 783Z M338 772Q375 758 396 759Q389 766 338 772Z","M85 910Q122 815 168 793Q203 778 268 772L265 787C217 793 183 841 159 873L85 911Z","M260 751Q275 742 301 752Q312 769 303 793L270 794Q268 774 260 751Z"],"fir":[23,964,364,172],"sprig":[361,1096]};
// The original photograph stays in the backing store. Only the hearth,
// light receiving surfaces and any pressed objects need repainting.
function compose(c,photo,detail){
  const {w,h,ink:[ix,iy,iw,ih],letters,parts,line,foil:[fx,fy,fs,ft,fw,fh],pivot:[kx,ky]}=c;
  const m=h>w,{min,max,floor,ceil,abs,hypot,cos,sin,exp,sqrt,PI}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)), ease=x=>(x=clip(x),x*x*(3-2*x));
  const hash=n=>{const u=sin(n*34.371+7.43)*5624.7;return u-floor(u);};
  function surface(W,H){
    const a=document.createElement('canvas');a.width=W;a.height=H;
    return a.getContext('2d');
  }
  const g=surface(w,h),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  g.drawImage(photo,0,0);
  const book=new Path2D(c.book),cover=new Path2D(c.cover);
  const folds=c.folds.map(p=>new Path2D(p));
  const tree=m?new Path2D('M1002 0H1122V874H881L925 509L934 284Z'):
    new Path2D('M2025 0H2172V392H2005L2004 198L1962 179Z');
  const fire=m?[0,518,308,872]:[1672,0,1920,354];
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  const within=(x,y,[a,b,W,H],p=0)=>inBox(x,y,[a,b,a+W,b+H],p);
  const events=[],trail=[];let prev;
  function clear(){events.length=trail.length=0;prev=null;}
  function hit(x,y){
    for(let i=letters.length-1;i>=0;--i)
      if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,7))return {kind:'letter',i:20};
    if(g.isPointInPath(book,x,y))return {kind:'book'};
    if(within(x,y,c.fir,3))return {kind:'fir'};
    const box=m?[90,794,492,1098]:[1339,420,1648,646];
    if(within(x,y,c.bow,3)&&y<=ky+(m?44:30)&&x>c.bow[0]+23||
       g.isPointInPath(folds[2],x,y)||inBox(x,y,box,4))
      return {kind:'ribbon',side:x<kx-9?-1:x>kx+9?1:0};
    if(g.isPointInPath(tree,x,y))return {kind:'tree'};
    if(inBox(x,y,fire,4))return {kind:'fire'};
    return {kind:'room'};
  }
  function tap(t,x,y){
    const e={...hit(x,y),t,x,y};
    if(events.length>=30)events.shift();
    events.push(e);return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.42)return;
    const dx=x-last.u,dy=y-last.v,len=hypot(dx,dy);
    if(len<1.2)return;
    const mag=clip(len/max(.017,t-last.t)/1480,.04,1)*(touch?1.35:1);
    if(trail.length>=20)trail.shift();
    trail.push({t,x,y,u:mag*dx/len,v:mag*dy/len});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
  }
  const start=k=>k*5.87+(k?(hash(k+13)-.5)*2.31:0);
  function air(t){
    let k=floor(t/5.87);
    if(start(k)>t)k--;else if(start(k+1)<=t)k++;
    const s=t-start(k),duration=3.22+.93*hash(k+37);
    const p=(k?.72+.38*hash(k+11):1)*ease(s/.94)*(1-ease((s-1.01)/(duration-1.01)));
    const f={t,p,flow:t+.27*(k+ease(s/duration)),rise:ease(t/.78),dx:0,dy:0,boost:0,room:0,
      type:[],book:0,flash:0,ribbons:[],fir:[],lamps:[],sparks:[],trail:[]};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.55){trail.splice(n,1);continue;}
      const v=.46*ease(age/.13)*exp(-age*3.35);
      f.dx+=v*e.u;f.dy+=v*e.v;
      f.trail.push({x:e.x,y:e.y,amp:v*hypot(e.u,e.v)});
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=events.length-1;n>=0;n--){
      const e=events[n],{kind,i}=e,age=(t-e.t)/(m?1.13:1);
      if(age<0)continue;
      if(age>3.28){events.splice(n,1);continue;}
      const held=ease(age/.18)*(1-ease((age-.36)/.84));
      if(kind==='letter'&&held)f.type.push([i,held]);
      if(kind==='book'&&held>f.book){f.book=held;f.flash=age;}
      const swell=ease(age/.285)*(1-ease((age-.48)/1.94));
      if(kind==='tree'&&f.lamps.length<4)f.lamps.push({...e,age});
      if(kind==='room'){
        if(swell>f.room){f.room=swell;f.source=e;}
        const treeSide=m?e.x>702:e.x>1905;
        if(treeSide&&f.lamps.length<4)f.lamps.push({...e,age});
        f.boost=max(f.boost,(treeSide?.48:.82)*swell);
      }
      if(kind==='fire'){
        f.boost=max(f.boost,swell*(m?1.26:1.03));
        if(f.sparks.length<2&&age<1.8)f.sparks.push({...e,age});
      }
      if(kind==='ribbon'&&age<2.6&&f.ribbons.length<5)f.ribbons.push({...e,age});
      if(kind==='fir'&&age<2.2&&f.fir.length<4)f.fir.push({...e,age});
    }
    const breeze=hypot(f.dx,f.dy);
    f.draft=.17*f.dx+.08*sin(.84*t)+.043*cos(t*1.563);
    f.flux=.64+.39*p+.13*sin(2.37*t-.35)+.077*sin(t*3.37-.66)+.11*cos(1.42*t+1)
      +.54*f.boost+.13*breeze-.063*f.dy;
    return f;
  }
  // A band-limited stochastic texture, addressed in the local coordinates
  // of the rising air. No frame-to-frame randoms.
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

  // A flue in the focal plane of the log tips. Advect two octaves of
  // turbulence upward through a set of fuel beds. The roots stay on the
  // wood while the longer-lived parcels of hot gas bend and split above.
  const hearth=m?[0,523,302,256]:[1669,0,184,224];
  const [ox,oy,ow,oh]=hearth;
  const fuel=m?[[.069,.235,.088],[.207,.66,.113],[.334,.59,.103],[.461,.93,.143],[.633,.56,.095],[.76,.37,.078]]:
    [[.047,.43,.123],[.182,.85,.178],[.275,.69,.103],[.461,.62,.125],[.571,.39,.12],[.73,.21,.077]];
  const coals=m?[[0,763],[45,765],[72,754],[89,717],[107,720],[145,739],[195,763],[261,760],[302,764]]:
    [[1669,211],[1692,204],[1718,211],[1734,194],[1761,206],[1776,202],[1804,207],[1853,204]];
  function lip(X){
    let k=1;while(k<coals.length-1&&X>coals[k][0])k++;
    const [u,v]=coals[k-1],[a,b]=coals[k];return v+(b-v)*(X-u)/(a-u);
  }
  // Two small grids share the same continuous coordinates. The optical
  // response is filtered in radiance before the film shoulder clips.
  function firePass(W,H){
    const lens=surface(W,H),frame=lens.createImageData(W,H),dst=frame.data;
    const N=W*H,opening=new Float32Array(N),L=new Float32Array(N),buf=new Float32Array(N),rim=new Float32Array(W),shade=new Float32Array(N);
    const wide=new Float32Array(N),row=new Float32Array(W),e0=m?.83:.88;
    for(let i=0;i<W;i++){
      const x=(i+.5)/W,X=ox+x*ow;
      rim[i]=(lip(X)-oy)/oh;
      for(let j=0;j<H;j++){
        const n=j*W+i,y=(j+.5)/H;
        const a=m?ease((.99-x)/.12)*ease((y-.004)/.089):ease((x-.012)/.063)*ease((1-x)/.27);
        const b=ease((rim[i]-y+.057)/.093)*(m?1:ease((253-(X-1630)*.253-(oy+y*oh))/9));
        dst[4*n+3]=255*a*b;
        // Seed the first convection cells at the photographic hot cores.
        const lift=clip(rim[i]-y),d=x-(m?.44:.171)-(m?.095:.123)*lift;
        const near=x-(m?.21:.476)+(m?-.099:.056)*lift;
        opening[n]=max(0,1.78-2.14*lift-d*d*111,1.23-2.19*lift-near*near*144);
        shade[n]=(m?35:34)+(m?29:20)*y+10*noise(x*2.54,7+y*2.1)+(m?-12*ease((x-.71)/.24):0);
      }
    }
    function spread(a,b,r){
      const inv=1/(2*r+1);
      for(let j=0;j<N;j+=W){
        let s=0;for(let i=-r;i<=r;i++)s+=a[j+max(0,i)];
        for(let i=0;i<W;i++){
          buf[j+i]=s*inv;s+=a[j+min(W-1,i+r+1)]-a[j+max(0,i-r)];
        }
      }
      for(let i=0;i<W;i++){
        let s=0;for(let j=-r;j<=r;j++)s+=buf[i+W*max(0,j)];
        for(let j=0;j<H;j++){
          b[i+W*j]=s*inv;s+=buf[i+W*min(H-1,j+r+1)]-buf[i+W*max(0,j-r)];
        }
      }
    }
    const r=max(1,Math.round(W*(m?.018:.023)));
    return f=>{
      const {t,flow:u,draft,flux:a,boost}=f;
      let energy=0,skew=0;
      const power=fuel.map(([x,z],i)=>max(.22,.423+.47*a+.131*sin(t*2.68+i*4.43)+.109*sin(t*1.459+i*2.79)+.105*noise(i*7,t*1.45)));
      for(let j=0;j<H;j++){
        const y=(j+.5)/H,h0=e0-y,wind=draft*h0;
        // The impulse below each tongue propagates from base to tip.
        const cross=noise(73+u*.69,13+y*5+u*3.63);
        const z0=5.65*y+u*4.25,z1=13.7*y+u*9.27,z2=22.4*y+u*16;
        row.fill(0);
        for(let i=0;i<fuel.length;i++){
          const [x,height,radius]=fuel[i];
          const z=h0/height,extent=power[i],hot=clip(extent-z*.95,0,1.5);
          const bend=(.016+.062*max(0,h0))*(.84*cross+.84*noise(9+i*5.31+.29*u,z0-2.2)+.43*noise(19+i*3.7,z1+.58*u));
          const stem=x+wind+bend+.055*h0*(i%2?1:-1);
          const size=max(.022,radius*(.328+hot*.342+.087*noise(i*4,z0+.8)+.047*boost));
          const temp=(1.16*extent-1.045*z+.124*noise(i*7+61,z0))*min(1,height*1.64+.25);
          if(temp<-.39)continue;
          for(let l=max(0,floor((stem-1.43*size)*W));l<min(W,ceil((stem+1.43*size)*W));l++){
            const q=((l+.5)/W-stem)/size;
            const profile=temp-q*q*.89;
            row[l]=max(row[l],profile)+.15*min(row[l],max(0,profile));
          }
        }
        for(let i=0;i<W;i++){
          const x=(i+.5)/W,v=noise(x*9+29+.81*cross,z0);
          const cells=noise(x*18+1.15*v+43,z1+.62*cross);
          const wisps=noise(x*32+1.14*cells,z2+.87*v);
          const fume=.204*v+.158*cells+.115*wisps;
          const gas=max(0,row[i]+fume-.038)*clip(row[i]*5);
          const bed=clip((y-rim[i]+.19)*5)*(m?1.04-x*.85:1-x)*.64;
          const q=gas*gas+.28*gas+.62*bed;
          L[j*W+i]=q+opening[j*W+i]*(1-ease((t-.19)/.54));
          energy+=q;skew+=q*(x-(m?.38:.29));
        }
      }
      const scaled=energy/N;f.level=scaled;
      f.energy=clip((scaled-(m?.228:.171))*3.75+(a-.73)*1.11,-.87,1.12);
      f.skew=clip(8*skew/max(.01,energy),-1,1);
      spread(L,wide,r*3+1);spread(wide,wide,r*3);
      spread(L,L,r);spread(L,L,r);
      for(let i=0;i<N;i++){
        const k=4*i,p=L[i],h=wide[i],ambient=shade[i]+h*47;
        const orange=1-1/(1+5.6*p+1.73*h);
        // Warm volumetric scattering and a creamy rather than white core.
        dst[k]=ambient+(285-ambient)*orange;
        dst[k+1]=ambient*.45+76*orange+143*p/(1.24+p)+12*ease((p-1)/2);
        dst[k+2]=ambient*.163+32*orange+142*ease((p-.64)/2.56);
      }
      lens.putImageData(frame,0,0);
      return lens.canvas;
    };
  }
  const fine=firePass(m?82:62,m?77:76),coarse=firePass(m?55:42,51);
  const visible=m?new Path2D('M0 520H311V743L298 751L280 747L260 752C227 717 171 698 149 727L125 768Q122 774 122 784H0Z'):null;
  const glow=surface(20,24);
  {
    const a=glow.createRadialGradient(10,12,0,10,12,10);
    a.addColorStop(0,'#fff7d9');a.addColorStop(.28,'#ffd179d9');a.addColorStop(.68,'#ff791a53');a.addColorStop(1,'#fe550000');
    glow.fillStyle=a;glow.fillRect(0,0,20,24);
  }
  function burn(f,q,open){
    const canvas=(q<.71?coarse:fine)(f);
    g.save();
    if(visible&&!open)g.clip(visible);
    g.globalAlpha=f.rise;g.drawImage(canvas,...hearth);g.globalCompositeOperation="lighter";
    for(const e of f.sparks)for(let i=0;i<5;i++){
      const age=e.age-.08-i*.087,u=hash(317*i+floor(e.x));
      if(age<=0||age>1.12)continue;
      const x=ox+ow*((m?.17:.15)+u*(m?.59:.55))+(14*sin(i+4*age)+21*(u-.36))*age;
      const y=lip(x)-8-(167+94*u)*age+37*age*age;
      if(y<oy+20||x<ox+19||x>ox+ow-20)continue;
      const r=(m?10:8)*(1-.31*age);
      g.globalAlpha=ease(age/.11)*(1-ease((age-.41)/.62))*.92;
      g.drawImage(glow.canvas,x-.48*r,y-1.46*r,.96*r,2.92*r);
    }
    g.restore();
  }

  // Build exposure masks in the coordinates of the actual surfaces.
  // Their low frequency does not require full resolution during playback.
  const receivers=[];
  function exposure(rect,step,locate,color,kind,sign=0){
    const [x,y,W,H]=rect, a=ceil(W/step),b=ceil(H/step);
    const tile=surface(a,b),image=tile.createImageData(a,b),p=image.data;
    for(let j=0;j<b;j++)for(let i=0;i<a;i++){
      const u=(i+.5)*W/a,v=(j+.5)*H/b,k=4*(j*a+i);
      p[k]=color[0];p[k+1]=color[1];p[k+2]=color[2];
      p[k+3]=255*clip(locate(x+u,y+v,u/W,v/H));
    }
    tile.putImageData(image,0,0);
    const shade=surface(a,b);
    shade.drawImage(tile.canvas,0,0);
    shade.globalCompositeOperation='source-in';
    shade.fillStyle=kind==='wall'?'#91350d':'#321302';
    shade.fillRect(0,0,a,b);
    // Cache once at final sampling density. No scaling the receiving
    // surfaces per frame, just their instantaneous exposure.
    const fit=p=>{const a=surface(W,H);a.drawImage(p.canvas,0,0,W,H);
      if(m&&y<450){a.globalCompositeOperation='destination-out';a.drawImage(detail,0,0,iw,ih,ix-x,iy-y,iw,ih);}
      return a.canvas;};
    receivers.push({rect,kind,sign,light:fit(tile),low:fit(shade)});
  }
  // The two halves of the return see different sides of the hearth.
  // Outer limits follow the slope of the wall, book, ribbon and pages.
  if(m){
    exposure([0,218,893,273],7,(x,y,u,v)=>.31*ease(v/.73)*ease((1-v)/.19)*ease((1-u)/.52)*
      (.65+.28*noise(x*.013+y*.006,y*.007)),[33,22,10],'wall',-1);
    exposure([0,450,906,429],5,(x,y,u,v)=>{
      const corner=369+.352*(y-632);
      const side=ease((corner-2-x)/29)+ease((549+.09*(750-x)-y)/24);
      const under=ease((y-461)/97)*ease((724-y)/55)*ease((x-276)/47);
      const lintel=ease((y-451)/52)*ease((548-y)/34)*ease((366-x)/100);
      return max(under*min(1,side),lintel)*ease((1-u)/.62)*(.56+.32*noise(x*.012,y*.002));
    },[49,31,14],'wall',-1);
    exposure([0,804,128,321],3,(x,y)=>{
      const d=abs(x-34-.06*(y-860));
      return ease((y-821)/66)*ease((1012-y)/34)*ease((95-x)/9)*(.44+.52/(1+(d/34)**2))*(.84+.15*noise(x*.024,y*.094));
    },[73,52,25],'wood',-1);
    exposure([76,787,441,321],3,(x,y)=>{
      const front=ease((x-86)/17)*ease((420-x)/38);
      const depth=.74*ease((999-y)/87)+.22*ease((1081-y)/69);
      const face=front*depth*(.25+.75*ease((376-x)/182));
      const rim=ease((x-374)/23)*ease((430-x)/15)*ease((1094-y)/33);
      const stitch=ease((x-210)/6)*ease((284-x)/6);
      const lid=ease((x-88)/39)*ease((433-x)/16)*ease((826-y)/17);
      return max(rim*.77,face,lid)*ease((y-792)/17)*(1-.75*stitch)*(1-.94*ease((225-.99*(y-794)-x)/17)*ease((x-204+1.03*(y-794))/41));
    },[60,32,14],'gift',-1);
    exposure([0,1080,1122,112],4,(x,y)=>{
      const d=ease((y-1092)/55),shine=.23+.41*ease((623-x)/198)+.35*cos(.014*x+.42);
      return d*max(.13,shine)*(.85+.22*noise(x*.021,y*.104));
    },[69,47,21],'wood',1);
    exposure([941,873,181,319],4,(x,y)=>ease((x-950)/57)*ease((y-873)/36)*(.35+.36*ease((x-1034)/47)),[42,30,17],'wood',1);
    exposure([362,571,220,518],2,(x,y)=>{
      const u=x-367-.353*(y-622);
      return ease((y-582)/40)*ease((1092-y)/86)*ease((u-1)/6)*ease((51-u)/38)*(.66+.23*cos(y*.022));
    },[34,17,8],'edge',-1);
    exposure([751,555,190,496],1.65,(x,y)=>{
      const d=x-760-.36*(y-569);
      return ease((y-557)/22)*ease((1029-y)/29)*ease((d+1)/3)*ease((13-d)/6);
    },[44,38,25],'edge',1);
  }else{
    exposure([754,0,919,555],5,(x,y,u,v)=>{
      // One uninterrupted field on the plaster. Recede beside the
      // lettering, and behind the top of the book and the parcel.
      const margin=max(ease((x-1224)/188),ease((209-y)/162));
      const behind=max(ease((1328-x)/83),ease((345-y)/77));
      const bound=max(ease((1540-x)/58),ease((273-.256*(x-1557)-y)/34));
      const returnLight=.55+.23*noise(x*.012+y*.004,y*.005)+.22*ease((x-1245)/238);
      return ease(u/.59)*ease((1-u)/.067)*ease((1-v)/.21)*behind*bound*margin*returnLight;
    },[49,32,15],'wall',1);
    exposure([1905,0,137,425],4,(x,y,u,v)=>ease(u/.38)*ease((1-u)/.46)*ease((1-v)/.32)*.79,[52,29,14],'wall',1);
    exposure([560,541,1007,183],5,(x,y,u,v)=>{
      const d=y-634+x*.065,bed=ease((d-2)/38);
      const boundary=ease((1339-x)/13)*ease((1278-x)/52)+ease((y-667)/36);
      const lit=.68+.33*noise(x*.012,y*.113);
      return lit*min(1,boundary)*bed*ease(u/.47)*ease((1-u)/.167);
    },[59,36,19],'wood',-1);
    exposure([1510,382,662,342],4,(x,y,u,v)=>{
      const bottom=667-.18*max(0,x-1771);
      const board=ease((y-bottom-2)/39);
      const d=x-1859-.65*(y-218),gloss=.7+.29*noise(x*.018,y*.1);
      const open=ease((x-1648)/16)*ease((1542+.595*(y-315)-x)/14)*ease((y-465)/82);
      const exposed=ease((d-5)/27)*ease((y-390)/56);
      return gloss*max(exposed,.77*open,board)*ease(u/.17)*(.7+.32*ease((x-2100)/33));
    },[76,47,21],'wood',1);
    exposure([1335,398,322,260],2,(x,y)=>{
      const d=ease((1559-x)/17)*ease((x-1451)/60)*.48+ease((x-1548)/20)*ease((1593-x)/9);
      const lid=ease((x-1340)/36)*ease((1599-x)/29)*ease((451-y)/20);
      const side=ease((x-1620)/6)*ease((1650-x)/5)*ease((1541+.593*(y-315)-x)/22)*ease((622-y)/61);
      return max(d*ease((644-y)/67),side,lid*.87)*ease((y-415)/20);
    },[66,45,22],'gift',-1);
    exposure([1535,261,266,384],2,(x,y)=>{
      const d=x-1542-.595*(y-313);
      return ease((y-265)/48)*ease((644-y)/78)*ease((d-5)/18)*ease((58-d)/32);
    },[24,13,6],'edge',-1);
    exposure([1824,204,255,378],1.6,(x,y)=>{
      const d=x-1840-.658*(y-214);
      return ease((y-208)/21)*ease((574-y)/26)*ease((d+1)/3)*ease((14-d)/5);
    },[52,42,25],'edge',1);
  }
  const bulbs=m?[[1099,56,62],[1062,164,64],[1022,202,49],[1085,286,65],[999,346,47],[1026,428,57],[1004,461,52],[1082,441,46],[1120,429,51],[1080,548,58],[1121,538,53],[1030,615,79],[1111,745,71],[991,765,57]]:
    [[2175,36,67],[2105,102,91],[2135,208,55],[2173,221,70],[2120,247,66],[2098,270,43],[2088,86,43]];
  // The lens blur, colour and shape of each bulb come from the exposure.
  // Only its photographed light is amplified. Falloff never draws a disc.
  const lamps=bulbs.map(([x,y,r],i)=>{
    const l=max(0,x-r),v=max(0,y-r),W=min(w,x+r)-l,H=min(h,y+r)-v;
    const a=surface(W,H),mask=surface(W,H),pix=mask.createImageData(W,H);
    a.drawImage(photo,l,v,W,H,0,0,W,H);
    for(let j=0;j<H;j++)for(let k=0;k<W;k++){
      const d=hypot((k+l-x)/r,(j+v-y)/r),n=(j*W+k)*4;
      pix.data[n+3]=255*ease((1-d)/.81);
    }
    mask.putImageData(pix,0,0);
    a.globalCompositeOperation='destination-in';a.drawImage(mask.canvas,0,0);
    mask.globalCompositeOperation='source-in';mask.fillStyle='#893d04';mask.fillRect(0,0,W,H);
    return {x,y,l,v,high:a.canvas,low:mask.canvas,phase:hash(i+12)*6.28};
  });
  const restore=m?
    [[0,218,893,232],[923,0,199,450],[0,450,1122,430],[0,880,593,201],[751,880,371,201],[0,1080,1122,112]]:
    [[754,0,464,218],[1218,0,954,354],[1218,354,866,187],[560,541,1612,183],[2084,382,88,159]];
  // A press on the light plaster changes the local bounce as well as the
  // hearth. The wall is exposed obliquely, with the exact ink knocked out.
  let lastSource,pool,poolBox;
  function reflected(f){
    const e=f.source;
    if(!e||!f.room||e.x>(m?916:1320)||m&&e.y>504)return;
    if(e!==lastSource){
      lastSource=e;
      const x=max(0,floor(e.x)-389),y=max(0,floor(e.y)-407);
      const W=min(x+853,m?928:1338)-x,H=min(y+814,m?525:724)-y;
      poolBox=[x,y,W,H];
      const grid=surface(88,64),pix=grid.createImageData(88,64);
      for(let i=0;i<88*64;i++){
        const X=x+W*(i%88+.5)/88,Y=y+H*(floor(i/88)+.5)/64;
        const u=(X-e.x+.24*(Y-e.y))/315,v=(Y-e.y)/371;
        const p=4*i,z=noise((X+.32*Y)/136,Y/243);
        const k=ease((1-abs(u))/.83)*ease((1-abs(v))/.65)*ease(((m?923:1335)-X)/70)*
          (m?ease((519-Y)/71):1)*clip(.69+.23*z+.16*noise(X/52+Y/128,Y/97));
        pix.data[p]=61;pix.data[p+1]=33;pix.data[p+2]=13;pix.data[p+3]=k*255;
      }
      grid.putImageData(pix,0,0);pool=surface(W,H);pool.drawImage(grid.canvas,0,0,W,H);
      pool.globalCompositeOperation='destination-out';pool.drawImage(detail,0,0,iw,ih,ix-x,iy-y,iw,ih);
    }
    g.save();g.globalCompositeOperation='lighter';g.globalAlpha=f.room*(m?.91:.77);
    g.drawImage(pool.canvas,poolBox[0],poolBox[1]);g.restore();
    lastRects.push(poolBox);
  }
  function lighting(f){
    const {t,dx,dy,energy,rise}=f;
    for(const {rect,kind,sign,light,low} of receivers){
      const balance=sign*(.12*f.skew+.085*sin(t*2.72+sign)+.048*sin(t*3.831)+.12*dx);
      const strength=clip(energy+balance+.31*f.boost+.16*hypot(dx,dy),-.97,1.45);
      const shade=strength<0;
      g.globalAlpha=clip(rise*abs(strength)*(shade?(kind==='edge'?.31:.36):.66));
      g.globalCompositeOperation=shade?'source-over':'lighter';
      g.drawImage(shade?low:light,rect[0],rect[1]);
    }
    for(let i=0;i<lamps.length;i++){
      const {x,y,l,v,phase,high,low}=lamps[i],u=.75+t*(1.11+.18*(i%4))+.26*sin(t*.87+phase)+phase;
      let a=rise*(.51*sin(u)+.275*cos(u*1.56+i)+.24*sin(.63*t+i*.74)-.18+.08*energy);
      let peak=0;
      for(const e of f.lamps){
        const lag=clip((hypot(e.x-x,e.y-y)-28)/(m?735:420),0,1.19);
        const s=e.age-lag;
        peak=max(peak,ease(s/.22)*(1-ease((s-.39)/1.2)));
      }
      for(const e of f.trail)a+=e.amp*ease(1-hypot(e.x-x,e.y-y)/218)*.65;
      a=clip(a+peak*(1.57-a),-.92,1.6);
      g.globalAlpha=clip(abs(a)*(a<0?.68:.485));
      g.globalCompositeOperation=a<0?'source-over':'lighter';
      g.drawImage(a<0?low:high,l,v);
    }
    g.globalAlpha=1;g.globalCompositeOperation='source-over';
  }

  function stamp(s,t,W,H,color){
    const a=surface(W,H);a.drawImage(detail,s,t,W,H,0,0,W,H);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H);}
    return a.canvas;
  }
  const black=stamp(0,0,iw,ih,'#000106'),burnish=stamp(0,0,iw,ih,'#461603');
  const metal=stamp(fs,ft,fw,fh),glint=surface(fw,fh);
  function typography(f){
    for(const [i,v] of f.type){
      g.globalAlpha=v*(m?1:.91);
      for(const [x,y,r,b] of parts[i]||[i===20?line:letters[i]])
        g.drawImage(i<14?black:burnish,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  const board=m?[354,515,605,605]:[1524,173,574,502];
  function photoCut([x,y,W,H],path){
    const a=surface(W,H);
    a.save();a.translate(-x,-y);if(path)a.clip(path,'evenodd');
    a.drawImage(photo,x,y,W,H,x,y,W,H);a.restore();
    return a.canvas;
  }
  const cloth=photoCut(board,cover);
  function hinge(p){
    const d=p*(m?15:8.7),v=d/(m?390:300),u=v*.27,s=m?.357:.598;
    const x=m?370:1542,y=m?627:312;
    g.translate(x,y);g.transform(1-u,-v,u*s,1+v*s,0,0);g.translate(-x,-y);
  }
  function lift(f){
    if(!f.book)return;
    const [x,y,W,H]=board;
    g.save();g.clip(cover);
    const edge=g.createLinearGradient(x,y+H,x+W,y+H-66);
    edge.addColorStop(0,'#392319');edge.addColorStop(.36,'#a27140');
    edge.addColorStop(.82,'#d5a76a');edge.addColorStop(1,'#f2d5ad');
    g.fillStyle=edge;g.globalAlpha=f.book;g.fillRect(x,y,W,H);
    g.restore();
    g.save();hinge(f.book);g.drawImage(cloth,x,y);
    g.globalCompositeOperation='lighter';g.globalAlpha=f.book*(m?.31:.22);
    g.drawImage(cloth,x,y);g.globalCompositeOperation='source-over';
    const center=fw*(1.17-1.55*ease(f.flash/.82));
    const grad=glint.createLinearGradient(center-82,0,center+54,55);
    grad.addColorStop(0,'#9f5a20');grad.addColorStop(.18,'#d69534');grad.addColorStop(.46,'#ffffec');
    grad.addColorStop(.63,'#fff0b4');grad.addColorStop(.91,'#b37329');grad.addColorStop(1,'#995619');
    glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
    g.globalAlpha=f.book*(m?.97:.89);g.drawImage(glint.canvas,fx,fy);g.restore();
  }
  function under(box,tile){
    const [x,y,W,H]=box,a=surface(W,H);
    a.imageSmoothingQuality='high';a.drawImage(detail,...tile,0,0,W,H);
    // Hidden background tapers into the retained exposure before its edges.
    for(const [x,y] of [[W,0],[0,H]]){
      const stop=9/(x+y),fade=a.createLinearGradient(0,0,x,y);
      fade.addColorStop(0,'transparent');fade.addColorStop(stop,'black');
      fade.addColorStop(1-stop,'black');fade.addColorStop(1,'transparent');
      a.globalCompositeOperation='destination-in';a.fillStyle=fade;a.fillRect(0,0,W,H);
    }
    return a.canvas;
  }
  const [rx,ry,rw,rh]=c.bow;
  const bare=under(c.bow,c.bare),fold=folds.map(p=>photoCut(c.bow,p));
  const silk=surface(rw,rh);
  const contact=surface(rw,rh);
  contact.globalAlpha=.13;
  for(let j=-3;j<=3;j++)contact.drawImage(fold[2],4+j,4+j);
  contact.globalCompositeOperation='source-in';contact.fillStyle='#381200';
  contact.globalAlpha=1;contact.fillRect(0,0,rw,rh);
  const behind=new Path2D('M0 0H'+w+'V'+h+'H0Z '+c.book);
  // One press and a damped rebound. Load travels outwards from the knot.
  function spring(age,delay){
    const a=max(0,age-delay);
    return ease(a/.236)*(1-ease((a-.29)/.274))-
      ease((a-.324)/.27)*cos((a-.712)*6.87)*.674*exp(-2.05*max(0,a-.71))*(1-ease((a-1.86)/.37));
  }
  function amplitude(taps,delay,side){
    let sum=0;
    for(const e of taps){
      const other=side&&e.side&&e.side!==side;
      sum+=spring(e.age,delay+(other?.103:0))*(other?.36:1);
    }
    return clip(sum,-.82,1.07);
  }
  const lead=m?1.15:1;
  function bow(f,amount){
    const a=f.ribbons,press=amplitude(a,0,0),sink=press*(m?5:3);
    const left=amplitude(a,0,-1)*lead,right=amplitude(a,.014,1)*lead;
    const end=amplitude(a,.144,-1)*lead;
    const e=a[0],side=e.side||-1,age=e.age;
    const sweep=ease(age/.114)*(1-ease((age-.74)/1.08));
    for(let i=0;i<4;i++){
      const q=[left,right,end,press][i],dir=i===1?1:-1;
      g.save();
      g.clip(behind,'evenodd');
      const held=!m&&i===1;
      g.translate(kx+(held?sink*.597+1:0),ky+sink);
      if(i<2){
        // Fold toward the lower seam; the underside stays on the parcel.
        if(held)g.transform(1+.0167*q,.028*q,-.218*q,1-.365*q,0,0);
        else g.transform(1-.09*q,.024*dir*q,-dir*.111*q,1-.376*q,0,0);
      }else if(i===2){
        g.rotate(-.172*q+.058*left);
        g.transform(1-.048*q,-.036*q,-.034*q,1-.048*q,0,0);
      }else g.scale(1+.058*q,1-.106*q);
      g.translate(-kx,-ky);
      if(i===2){
        g.save();g.beginPath();g.rect(m?93:1340,m?797:418,rw,rh);g.clip();
        g.globalAlpha=.56;g.drawImage(contact.canvas,rx,ry);g.restore();
      }
      g.globalAlpha=amount;g.drawImage(fold[i],rx,ry);
      const shine=sweep*(i===3?.4:i===2?.82:side===dir?1:.51);
      if(shine>.001){
        const d=clip((age-(i===2?.19:0))/.96);
        const u=kx-rx+dir*((m?257:207)*d-45),v=ky-ry;
        silk.globalCompositeOperation='source-over';silk.clearRect(0,0,rw,rh);silk.drawImage(fold[i],0,0);
        silk.globalCompositeOperation='source-atop';
        const spec=silk.createLinearGradient(u-dir*42,v,u+dir*57,v+(i===2?72:-26));
        spec.addColorStop(0,'#31040c4d');spec.addColorStop(.24,'#cd563622');
        spec.addColorStop(.52,'#ffd193d8');spec.addColorStop(.78,'#fa906454');spec.addColorStop(1,'#ff9a6340');
        silk.fillStyle=spec;silk.fillRect(0,0,rw,rh);
        g.globalCompositeOperation='lighter';g.globalAlpha=shine*(m?.358:.344);
        g.drawImage(silk.canvas,rx,ry);
      }
      g.restore();
    }
  }
  const [nx,ny,nw,nh]=c.fir,[px,py]=c.sprig,earth=under(c.fir,c.base);
  {
    // The vertical threads and both straight edges of the parcel should
    // remain registered down to the wood behind the compressed needles.
    const grain=surface(nw,nh),H=m?49:33,X=m?69:71;
    for(let i=0;i<4;i++)grain.drawImage(photo,nx,ny-H,nw,H,0,i*H,nw,H);
    const fade=grain.createLinearGradient(0,0,0,nh);
    fade.addColorStop(0,'#000');fade.addColorStop(.34,'#000');
    fade.addColorStop(.71,'transparent');
    grain.globalCompositeOperation='destination-in';grain.fillStyle=fade;
    grain.fillRect(0,0,nw,nh);
    // Continue the photographed tabletop to the paper edge on each row.
    grain.globalCompositeOperation='source-atop';
    
    grain.fillStyle='#4218000b';grain.fillRect(X,0,nw-X,nh);
    const fixed=earth.getContext('2d');fixed.globalCompositeOperation='source-atop';
    fixed.drawImage(grain.canvas,X,0,nw-X,nh,X,0,nw-X,nh);
    fixed.drawImage(photo,m?0:nx-40,ny,m?27:38,nh,0,0,X,nh);
    const weight=fixed.createLinearGradient(0,py-ny-(m?67:40),-10,py-ny+18);
    weight.addColorStop(0,'#32100100');weight.addColorStop(.63,'#32100137');weight.addColorStop(1,'#32100100');
    fixed.fillStyle=weight;fixed.fillRect(0,0,X,nh);
  }
  const pine=surface(nw,nh);
  pine.drawImage(photo,nx,ny,nw,nh,0,0,nw,nh);
  pine.globalCompositeOperation='destination-in';pine.drawImage(detail,...c.needles,0,0,nw,nh);
  function springFir(f,amount){
    const q=amplitude(f.fir,.012,0)*(m?1.12:1);
    const tip=amplitude(f.fir,.108,0);
    g.globalAlpha=amount;g.drawImage(earth,nx,ny);
    // Fixed cut end, compressed needles, a more compliant tip.
    g.save();g.translate(px,py);
    g.transform(1-.016*q,-.029*tip,.061*tip,1-.287*q,0,0);
    g.translate(-px,-py);
    g.drawImage(pine.canvas,nx,ny);
    if(q<0){
      g.globalAlpha=-q*.26;g.globalCompositeOperation='lighter';g.drawImage(pine.canvas,nx,ny);
    }
    g.restore();g.globalAlpha=1;
  }
  const moved=m?[47,659,409,300]:[1298,308,337,225];
  const bent=m?[0,912,392,258]:[1240,493,334,215];
  let lastRects=[];
  function released(events){
    let v=0;
    for(const {age} of events)v=max(v,ease(age/.063)*(1-ease((age-1.82)/.34)));
    return v;
  }
  function draw(t,q=1){
    const f=air(t),open=released(f.ribbons),branch=released(f.fir);
    for(const [x,y,W,H] of lastRects)g.drawImage(photo,x,y,W,H,x,y,W,H);
    lastRects=[];
    for(const [x,y,W,H] of restore)g.drawImage(photo,x,y,W,H,x,y,W,H);
    if(!t)return;
    if(open){g.globalAlpha=open;g.drawImage(bare,rx,ry);g.globalAlpha=1;lastRects.push(moved);}
    burn(f,q,open>.93);
    if(branch){springFir(f,branch);lastRects.push(bent);}
    lighting(f);
    reflected(f);
    if(open)bow(f,open);
    if(f.book){lift(f);lastRects.push(board);}
    if(f.type.length){typography(f);lastRects.push(c.ink);}
  }
  return {draw,layers,w,h,tap,brush,clear};
}
  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="선물 리본 누르기"></button>'+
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[186,738]:[1411,371]));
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
