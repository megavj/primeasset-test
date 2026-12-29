/* 보험노트 | 여름 실사 · 뭉게구름과 부서지는 큰 파도 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"horizon":380,"ink":[60,110,990,233],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,202,156,314],[166,202,264,312],[271,202,375,312],[402,202,496,314],[504,204,606,313],[633,209,736,302],[742,202,835,314],[840,202,940,314],[947,207,1050,302]],"parts":{},"line":[60,333,1050,343],"lines":[[60,333,1050,343]],"words":"보험노트는보험을기록합니다.시원한여름보내세요","foil":[1618,291,0,239,239,125],"tile":[245,239,172,234],"straw":{"origin":[2000,465,135,551]},"water":[0,479,1420,250]};
const mobile={"w":1122,"h":1192,"horizon":598,"ink":[40,54,870,213],"letters":[[40,58,92,105],[95,54,143,111],[149,59,201,105],[204,59,256,105],[258,56,310,110],[327,58,379,105],[382,54,430,111],[436,55,488,111],[505,54,553,111],[559,56,611,112],[614,54,667,111],[672,54,717,111],[726,54,777,112],[780,96,790,106],[40,142,124,241],[133,142,220,239],[225,142,317,240],[340,142,422,241],[431,144,521,240],[544,148,634,230],[640,142,722,241],[726,142,814,241],[820,146,910,229]],"parts":{},"line":[40,258,910,267],"lines":[[40,258,910,267]],"words":"보험노트는보험을기록합니다.시원한여름보내세요","camera":[1.083,87,58],"foil":[564,660,0,219,274,153],"tile":[280,219,132,252],"straw":{"origin":[990,807,153,906]},"water":[0,477,546,340]};
// All geometry is expressed in the photographic plate's native coordinates.
function compose(c,photo,detail,sample){
  const {w,h,horizon,letters,line,ink,foil}=c,m=h>w;
  const {min,max,abs,sin,cos,exp,hypot,ceil,floor,sqrt,round,PI}=Math;
  const [ix,iy,iw,ih]=ink,[fx,fy,fs,ft,fw,fh]=foil;
  const clip=(x,a=0,b=1)=>max(a,min(x,b)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  function surface(W,H){
    const el=document.createElement('canvas');el.width=W;el.height=H;
    return el.getContext('2d');
  }
  const g=surface(w,h),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  // Type and print stay at final resolution. Map the moving parts and
  // their input coordinates through the very same crop as the negative.
  const [zoom,cutX,cutY]=c.camera||[1,0,0];
  const worldX=x=>(x+cutX)/zoom,worldY=y=>(y+cutY)/zoom;
  function samplePlate(ctx,x,y,W,H,u,v,a,b){
    ctx.drawImage(photo,x*zoom-cutX,y*zoom-cutY,W*zoom,H*zoom,u,v,a,b);
  }
  const spine=y=>m?619-.268*(y-566):1630-.252*(y-167);
  const book=new Path2D(m?
    'M499 999 L618 568 Q619 561 633 558 L906 504 Q919 501 930 513 L949 521 Q968 523 962 548 L849 1012 Q846 1033 820 1033 L526 1035 Q492 1035 499 999Z':
    'M1510 614 L1630 168 Q1632 161 1645 158 L1904 116 Q1922 113 1933 121 L1959 133 Q1974 135 1969 156 L1862 626 Q1858 649 1830 649 L1537 647 Q1503 647 1510 614Z');
  const post=new Path2D(m?'M913 663 L994 676 L989 982 L899 999 L832 984Z':'M1910 292 L2004 306 L1998 609 L1908 628 L1832 617Z');
  const edgeAt=x=>m?987.6-.066*x:656.6-.059*x;
  const farEdge=m?998:2005;
  function stamp(s,t,W,H,color){
    const a=surface(W,H);a.drawImage(detail,s,t,W,H,0,0,W,H);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H);}
    return a.canvas;
  }
  const black=stamp(0,0,iw,ih,'#000106'),burnish=stamp(0,0,iw,ih,'#371704');
  const metal=stamp(fs,ft,fw,fh),glint=surface(fw,fh);
  const events=[],trail=[];
  let prev=null;
  function hit(t,x,y){
    for(let i=letters.length-1;i>=0;i--)if(inBox(x,y,letters[i]))return {kind:'letter',i};
    if(inBox(x,y,line,5))return {kind:'letter',i:letters.length};
    x=worldX(x);y=worldY(y);
    if(g.isPointInPath(book,x,y))return {kind:'book'};
    if(onHat(x,y))return {kind:'hat'};
    if(y>=edgeAt(x)||g.isPointInPath(post,x,y))return {kind:'deck'};
    if(y>=horizon-2||y>=horizon-(m?36:19)&&x<(m?445:1498)&&x>(m?0:1015))return {kind:'wave'};
    return {kind:'cloud'};
  }
  function clear(){events.length=trail.length=0;prev=null;sky.reset();water.reset();}
  function tap(t,x,y){
    const e={...hit(t,x,y),t,x:worldX(x),y:worldY(y)};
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
    trail.push({t,x:worldX(x),y:worldY(y),u:mag*dx/l,v:mag*dy/l});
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
  // The occluding edge crosses the offshore water first, then the deck.
  // Consecutive intervals vary between 8.2 and 11.4 seconds.
  const when=k=>9.8*k+(k?1.6*hash(k+811)-.8:0);
  function shade(time){
    if(time<=0)return 0;
    let k=floor(time/9.8);
    if(time<when(k))k--;else if(time>=when(k+1))k++;
    const u=(time-when(k))/(when(k+1)-when(k)),turn=.38+.09*hash(k+500);
    return (1-.094*hash(k+18))*(u<turn?ease(u/turn):1-ease((u-turn)/(.96-turn)));
  }
  const exposure=new Float32Array(97);
  function at(d){
    const u=clip(d*24,0,95.99),i=u|0;
    return exposure[i]+(u-i)*(exposure[i+1]-exposure[i]);
  }
  function air(t){
    const {p,phase}=wind(t);
    const f={t,p,flow:phase,dx:0,dy:0,rise:ease(t/.68),hat:0,book:0,flash:0,
      type:[],banks:[],swells:[],wash:[],near:0,open:0,shadow:at};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],a=t-e.t;
      if(a>1.6){trail.splice(n,1);continue;}
      const v=.36*ease(a/.16)*exp(-a*3.4);
      f.dx+=v*e.u;f.dy+=v*e.v;
      if(n===trail.length-1)f.mouse=e;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=events.length-1;n>=0;--n){
      const {kind,x,y,i,t:start}=events[n],age=t-start;
      if(age>4.2){events.splice(n,1);continue;}
      if(age<0)continue;
      const a=age/(m?1.1:1),v=ease(a/.19)*(1-ease((a-.51)/1.94));
      if(kind==='letter')f.type.push([i,ease(a/.13)*(1-ease((a-.41)/.8))]);
      if(kind==='book'&&!f.book&&a<1.3){
        f.book=ease(a/.12)*(1-ease((a-.91)/.39));f.flash=a;
      }
      if(kind==='hat'){
        const lift=ease(a/.4)*(1-ease((a-.54)/.67))+.36*ease((a-1.02)/.42)*(1-ease((a-1.44)/.81));
        if(lift>f.hat){f.hat=lift;f.hatAge=a;}
      }
      if(kind==='cloud'&&v&&f.banks.length<4){
        f.open=max(f.open,v);f.banks.push({x,y,a,v});
      }
      if(kind==='wave'&&age<3.55&&f.swells.length<3){
        f.swells.push({x,y,a:age,v});f.near=max(f.near,v);
        f.wash.push({x,y:edgeAt(x)+46,a,v:v*.85});
      }
      if(kind==='deck'&&v&&f.wash.length<5)f.wash.push({x,y,a,v});
    }
    f.speed=hypot(f.dx,f.dy);
    f.breeze=p+.42*f.speed+.59*f.open;
    if(f.mouse&&f.speed>.03){
      const x=f.mouse.x+f.dx*62,y=f.mouse.y+f.dy*21;
      f.wash.push({x,y:max(y,edgeAt(x)+20),a:.22,v:.28*f.speed});
    }
    f.flow+=.083*f.dy;
    for(let i=0;i<exposure.length;i++){
      const lag=i/24;
      let lift=0;
      for(const b of f.banks)lift=max(lift,b.v*ease((b.a-.15*lag)/.23));
      exposure[i]=shade(t-lag)*(1-.99*lift);
    }
    return f;
  }

  // Mask real cloud detail once. No readback of the file-origin photograph.
  const sky=(()=>{
    const left=m?worldX(0):1070,top=m?worldY(270):0,right=m?worldX(w):w,bottom=horizon-(m?4:12);
    const width=right-left,height=bottom-top,scale=m?.55:.62;
    const cols=round(width*scale),rows=round(height*scale),sx=cols/width,sy=rows/height;
    const view=surface(cols,rows);
    function clearance(x,y){
      const topEdge=m?
        max(503,559-.192*(x-625),min(520,504+.82*(x-922)),523+1.17*(x-955)):
        max(115,160-.162*(x-1636),min(132,115+.81*(x-1924)),133+.97*(x-1960));
      const edge=m?max(619-.266*(y-568)-x,x-964+.223*(y-536),topEdge-y):
        min(max(1630-.251*(y-168)-x,x-1971+.227*(y-148),topEdge-y),max(1900-x,x-2004,296+.114*(x-1937)-y));
      return min(m?y-top-1:x-1067,bottom-y,edge);
    }
    function mask(x0,y0,W,H,fn){
      const a=surface(W,H),buf=a.createImageData(W,H);
      for(let j=0;j<H;j++)for(let i=0;i<W;i++){
        const x=left+(i+.5+x0)/sx,y=top+(j+.5+y0)/sy;
        buf.data[(j*W+i)*4+3]=255*fn(x,y);
      }
      a.putImageData(buf,0,0);return a.canvas;
    }
    const frame=mask(0,0,cols,rows,(x,y)=>{
      const sea=m?ease((bottom-y-6-21*ease((450-x)/130))/36):ease((bottom-y-5-18*ease((1320-x)/180))/31);
      return ease((clearance(x,y)+.22)/2.3)*sea*(m?ease((x-left)/205)*ease((y-top+noise(x*.007,y*.009)*6)/(62+.047*(w-x))):ease((x-1075)/228));
    });
    const air=surface(cols,rows),cold=surface(cols,rows),sun=surface(cols,rows);
    samplePlate(air,left,top,width,height,0,0,cols,rows);
    cold.drawImage(air.canvas,0,0);cold.globalCompositeOperation='multiply';
    cold.drawImage(air.canvas,0,0);cold.drawImage(air.canvas,0,0);
    cold.fillStyle='#ffefac';cold.fillRect(0,0,cols,rows);
    sun.drawImage(air.canvas,0,0);sun.globalCompositeOperation='screen';
    sun.globalAlpha=m?.79:.70;sun.drawImage(cold.canvas,0,0);
    sun.globalCompositeOperation='soft-light';sun.globalAlpha=.49;
    sun.drawImage(air.canvas,0,0);
    cold.globalCompositeOperation='source-over';
    function plume(x0,y0,x1,y1,cx,cy,span,drift,rise,fold){
      const l=round((x0-left)*sx),r=round((x1-left)*sx),u=round((y0-top)*sy),b=round((y1-top)*sy);
      const W=r-l,H=b-u;
      const veil=mask(l,u,W,H,(x,y)=>{
        const seam=4*noise(.03*x,.047*y)+9*noise(.008*x,.019*y);
        const room=min(x-x0,x1<right?x1-x:1.2*(x1-x),y0>top?y-y0:m?3*(y-y0):40,y1-y);
        const light=ease((clearance(x,y)-4)/(m?36:45));
        return light*ease(room/32)*ease((fold(x,y)+seam)/40);
      });
      const layers=[air,sun].map(a=>{
        const d=surface(W,H);d.drawImage(a.canvas,-l,-u);
        d.globalCompositeOperation='destination-in';d.drawImage(veil,0,0);return d.canvas;
      });
      return {l,u,W,H,cx,cy,span,drift,rise,layers};
    }

    const plumes=m?[
      plume(482,top,995,530,741,337,17.3,54,-3,(x,y)=>min(x-544+.43*(y-320),517-y,978-x)),
      plume(845,top,right,580,1030,420,12.8,49,49,(x,y)=>min(x-886,559-y)),
      plume(144,319,599,573,414,459,14.7,102,72,(x,y)=>min(1.8*(548-x-.19*(y-350)),y-343,564-y)),
      plume(512,367,933,539,720,446,11.5,85,63,(x,y)=>min(x-540,y-393+.03*(x-692),542-y)),
      plume(185,406,right,bottom,647,520,10.1,140,29,(x,y)=>min(x-225,y-459+.03*(x-473),610-y))
    ]:[
      plume(1275,0,1912,324,1562,30,17.3,29,-3,(x,y)=>min(x-1280-.2*max(0,y-104),1905-x-.7*y,299-y)),
      plume(1871,22,w,339,2047,174,13.6,26,61,(x,y)=>min(x-1882,332-y)),
      plume(1120,70,1425,354,1290,238,15,36,86,(x,y)=>min(2.2*(1354-x-.078*(y-181)),y-132,344-y)),
      plume(1340,60,1680,310,1490,198,11.9,78,76,(x,y)=>min(x-1391,y-146+.133*(x-1460),299-y)),
      plume(1142,162,1704,bottom,1400,294,10.1,144,27,(x,y)=>min(x-1200,y-222+.1*(x-1300),bottom-y))
    ];
    function pass(f,bank,p,alpha,spot=false){
      if(alpha<.003)return;
      const {l,u,W,H,cx,cy,drift,rise,layers,gust}=bank;
      const puff=rise<0?p:sin(2.08*p);
      const scale=1+puff*(rise>32||m&&rise<0?.21:.147)+(m?.15:.16)*gust;
      const dx=p*drift+f.dx*4+gust*11,dy=-p*rise+f.dy*2-gust*(m?21:29);
      const x=l*scale+sx*(dx-(cx-left)*(scale-1)),y=u*scale+sy*(dy-(cy-top)*(scale-1));
      view.globalAlpha=alpha;view.drawImage(layers[spot?1:0],x,y,W*scale,H*scale);
    }
    let last=-1,tick=-1,active=false;
    function render(f,q){
      const wind=f.banks.length>0;
      const next=floor(f.t*(q<.7?(wind?18:12):(wind?30:20)));
      if(next!==tick||f.t<=last||wind!==active){
        active=wind;tick=next;
        view.globalAlpha=1;view.drawImage(air.canvas,0,0);
        for(const bank of plumes){
          let best=0,total=0,weighted=0;
          for(const b of f.banks){
            const landing=clip(b.x,m?373:1230,m?1030:2040);
            const floorY=m?369:b.x<1320?205:93;
            const dx=abs(landing-bank.cx),dy=abs(clip(b.y,floorY,bottom-63)-bank.cy);
            const hit=b.v*ease((360-dx)/254)*ease((192-dy)/141);
            best=max(hit,best);
            total+=hit*hit;weighted+=hit*hit*b.a;
          }
          const a=total>1e-6?weighted/total:0;
          bank.lit=best;
          bank.gust=best*(ease(a/.38)*(m?1.26:1)+a*.11);
          const clock=f.flow/bank.span,age=clock-floor(clock),cap=bank.rise<0;
          const p=cap?.47*(1-cos(6.57*clock))+.12*sin(10.9*clock):age+.073*sin(PI*age);
          const fade=cap?0:ease((p-.797)/.203);
          pass(f,bank,p,1-fade*fade*fade);
          pass(f,bank,(p-1)*.35,fade);
          bank.p=p;bank.fade=fade;
        }
        const shade=f.shadow(.24);
        if(shade>.004){
          cold.drawImage(view.canvas,0,0);
          view.globalCompositeOperation='multiply';
          view.globalAlpha=(m?.4:.52)*shade;view.drawImage(cold.canvas,0,0);
          view.globalAlpha=shade;view.fillStyle='#d9e8fb';view.fillRect(0,0,cols,rows);
          view.globalCompositeOperation='source-over';
        }
        if(wind)for(const bank of plumes){
          const {p,fade,lit}=bank;
          pass(f,bank,p,lit*(1-fade),true);
          pass(f,bank,(p-1)*.35,lit*fade,true);
        }
        view.globalAlpha=1;view.globalCompositeOperation='destination-in';
        view.drawImage(frame,0,0);view.globalCompositeOperation='source-over';
      }
      last=f.t;
      g.save();g.globalAlpha=f.rise;g.drawImage(view.canvas,left,top,width,height);g.restore();
    }
    render.reset=()=>{tick=-1;};
    return render;
  })();


  // Three different wave faces and a common strip of whitewater.
  // Each section shoals, sheds its lip, then runs out as a sheet of foam.
  // The horizon and the deck are fixed world boundaries.
  const water=(()=>{
    const atlas=surface(768,432);
    atlas.drawImage(sample,0,0);
    const src=atlas.getImageData(0,0,768,432).data;
    const cells=new Float32Array(8192),stride=768*4;
    const row=(s,a)=>src[s]*(1-a)+src[s-256*4]*a;
    for(let j=0;j<32;j++)for(let i=0;i<256;i++){
      const p=(389+j)*stride+4*(i+38),a=ease((i-219)/36),b=ease((j-18)/13);
      cells[j*256+i]=clip((row(p,a)*(1-b)+row(p-32*stride,a)*b-130)/113);
    }
    function lace(x,y){
      const i=floor(x),j=floor(y),a=x-i,b=y-j;
      const l=i&255,r=(i+1)&255,u=(j&31)<<8,v=((j+1)&31)<<8;
      return (1-b)*(cells[u+l]*(1-a)+cells[u+r]*a)+b*(cells[v+l]*(1-a)+cells[v+r]*a);
    }
    const top=m?471:280,end=m?989:658,width=m?638:1596;
    const wet=new Path2D(m?
      'M0 475 H615 V574 L512 953 L0 987Z':
      'M0 354 H1054 Q1108 354 1192 280 H1601 L1575 380 L1524.5 566 L0 656Z');
    let R=0,G=0,B=0;
    function fetchTex(u,v){
      const x=u|0,y=v|0,i=4*(x+y*768),a=u-x,b=v-y;
      const v0=(1-a)*(1-b),v1=a*(1-b),v2=(1-a)*b,v3=a*b;
      R=src[i]*v0+src[i+4]*v1+src[i+3072]*v2+src[i+3076]*v3;
      G=src[i+1]*v0+src[i+5]*v1+src[i+3073]*v2+src[i+3077]*v3;
      B=src[i+2]*v0+src[i+6]*v1+src[i+3074]*v2+src[i+3078]*v3;
    }
    function profile(x,data){
      x=clip(x,0,data.length-1.001);
      const i=x|0;return data[i]+(x-i)*(data[i+1]-data[i]);
    }
    const curl=[482,485,481,465,454,451,441,435,422,420,406,397,399,409,422,426,429];
    const open=[465,463,450,450,465,440,438,423,414,405,412,400,392,404,448,469];
    const tall=[680,669,654,648,645,648,650,655,656,659,662,667,672,679];
    const splash=[461,455,446,440,436,422,418,404,380,369,353,334,363,379,394,402,399];
    const [bx,by,bw,bh]=c.water,beach=surface(bw,bh);
    const shoreW=m?633:1610,shoreH=m?395:284;
    const bound=m?819:565;
    const delay=(x,z)=>.04+1.45*ease(.88*x/width+.24*z)+.59*z;
    const shallows=(()=>{
      const cols=m?61:104,rows=m?48:34;
      const a=surface(cols,rows),im=a.createImageData(cols,rows),rgb=im.data;
      const cell=[];
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
        const x=(i+.5)*shoreW/cols,z=(j+.5)/rows;
        cell.push(x*.013,z*23,delay(x,z));
      }
      const lut=new Float32Array(cell);
      return f=>{
        const t=f.flow;
        for(let p=0,i=0;p<rgb.length;p+=4,i+=3){
          const u=lut[i],v=lut[i+1],S=f.shadow(lut[i+2]);
          const glint=noise(1.65*u-.86*t,v*1.72-2.65*t);
          const d=clip(.061+.014*glint-.07*f.open,0,.10);
          rgb[p]=255-163*S-d*233;
          rgb[p+1]=255-131*S-d*192;
          rgb[p+2]=255-86*S-d*94;
          rgb[p+3]=255;
        }
        a.putImageData(im,0,0);return a.canvas;
      };
    })();
    const train=Array.from({length:256},(_,i)=>{
      const wide=i>0&&i%2===0;
      const mid=m?(wide?287:152):(wide?694:1030);
      return {wide,dt:i?1.16*(hash(i+99)-.5):0,
        center:i?mid+(m?126:244)*hash(i+47):m?306:1193,
        scale:i?(wide?.89:.75)+.21*hash(i+524):1,
        speed:i?.77+.46*hash(i+97):1,
        height:i?(wide?.69:.91)+.19*hash(i+317):1};
    });
    const strike={wide:false,scale:1,height:1,speed:1};
    function grid(scale){
      const W=ceil(width*scale),H=ceil((end-top)*scale);
      const a=surface(W,H),im=a.createImageData(W,H),dst=im.data;
      const xstep=width/W,dy=(end-top)/H;
      const columns=[];
      for(let i=0;i<W;i++){
        const x=(i+.5)*xstep;
        const last=min(edgeAt(x)+5,m?568+(623-x)/.267:168+(1634-x)/.251);
        const first=m?478:358-64*ease((x-1060)/192);
        const start=max(0,floor((first-top)/dy)),stop=min(H,ceil((last-top)/dy));
        const offset=(m?.00242:.00126)*(x-(m?185:1100))+.061*noise(34,x*.008);
        columns.push({x,start,stop,offset,tide:delay(x,.43),first});
      }
      function roller(i,col,f,clock,birth,shape,center,strength,near,range=0){
        const {x,start,stop,tide,first}=col;
        if(clock<=-2.32||clock>=2.95)return;
        const t=f.t,wide=shape.wide,portrait=m&&(near||shape===train[0]);
        const build=ease((clock+2.32)/1.98);
        const cover=clip(build*1.22)*(1-ease((clock-1.61)/1.34))*strength;
        if(cover<.004)return;
        const bend=noise(x*.009-.47*t,2+.86*t);
        const k=noise(x*.044-.69*t,7+.72*t);
        const rel=(x-center)/shape.scale;
        const drift=clip(birth,-2.32,1.25)*(m?wide?125:73:115)*shape.speed;
        const axis=rel+drift+4*bend+7*f.dx;
        const ray=axis+(portrait?306:wide?926:1193);
        const tail=ease((ray+1)/(portrait?76:148));
        const shoulder=ease((ray-(portrait?361:wide?1216:1300))/(portrait?108:wide?244:196));
        const depth=portrait?819-profile(ray/40,tall):565-profile(ray/100,wide?open:curl);
        const age=clock-.99;
        const hit=ease((clock-.04)/(near?.69:.94));
        const roll=hit+shoulder*(1-hit);
        const energy=shape.height*(near?.78+.22*strength:1);
        const root=bound+clock*(m?24:14)+(m?6:2)*hit+max(0,age)*(m?39:25)+3*bend+range;
        const rise=depth*(wide?.24+.76*build:.70+.30*build)*energy+(near?strength*(m?64:31):0);
        const wx=rel*(wide?.74:.80)+(wide?945:1040)+45*birth+4*bend;
        const wh=555-profile(wx/100,splash);
        const burst=wh*(m?1.06:.79)*energy+(near?strength*(m?43:22):0);
        const fall=max(0,age);
        const height=max(21,burst-26*fall-(m?91:66)*fall*fall);
        const tailFoam=ease(min(wx,1512-wx)/153);
        const coverage=cover*(tail+(tailFoam-tail)*roll);
        const taper=(1-.42*shoulder*(1-hit))*(.64+.36*ease(coverage*1.55));
        const crest=max(first+16+2*k,root-(rise+(height-rise)*hit)*taper+1.7*k+roll*(3*k+4*bend));
        const h=root-crest;
        if(coverage<.003||h<9)return;
        const j0=max(start,floor((crest-26-top)/dy));
        const j1=min(stop,ceil((root+29+roll*44-top)/dy));
        const sun=f.shadow(tide),shadeR=1-.55*sun,shadeG=1-.43*sun,shadeB=1-.26*sun;
        const light=(near?.26:.105)+f.open*.14;
        const du=portrait?.542:wide?1/3:.5;
        const u0=(portrait?504:0)+du*ray,u1=.5*wx;
        const v0=portrait?416.2:wide?351:107.5;
        const dv=du*depth/h,dz=.5*wh/h;
        const limit=portrait?426:wide?361:clip(148-.03*ray,102,126);
        const inH=1/h;
        for(let j=j0,p=4*(j0*W+i);j<j1;j++,p+=4*W){
          const Y=top+(j+.5)*dy,z=Y-root,d=Y-crest;
          const K=noise(x*.034+t*.91,.062*(Y-horizon)-t*2.52);
          const J=noise(x*.252-t*3.53,.326*(Y-horizon)-t*6.34+K*.48);
          const grains=field[((i*29)&255)|((j*53&255)<<8)];
          const wr=2.1*K+1.25*J;
          const frac=clip(d*inH);
          const water=clip((roll+(1-roll)*roll*(1.5-3*frac+.45*K+.31*J)-.08)*1.19);
          const rim=d+wr*(1.34+.92*roll)+grains*(2+roll*2);
          let alpha=ease((rim+3)/10);
          if(d<12)alpha=max(alpha,ease((d+wr+24)/26)*clip(.19+.21*J+.24*grains));
          if(alpha<.003)continue;
          let r=0,green=0,b=0;
          if(water<1){
            const belly=4*frac*(1-frac);
            const v=v0+z*dv+.48*wr+.62*bend;
            const u=u0+.49*wr+1.4*belly*bend;
            fetchTex(clip(u,portrait?504:0,portrait?762:wide?494:758),clip(v,portrait||wide?276:0,limit));
            const air=ease((R-79)/140),optics=belly*(1-air)*light;
            const sparkle=(J*8+grains*4+K*4)*(1-.54*air);
            r=R+sparkle+57*optics;
            green=G+.78*sparkle+133*optics;
            b=B+.75*sparkle+117*optics;
            alpha*=1-(1-water)*(1-ease((limit-v+1)/6)*ease((29-z)/32));
          }
          if(water>0){
            const swash=ease((z+11+wr*2)/23);
            const net=lace(.79*x+8*t+wr,.46*z-4*t+2*K+.85*J);
            if(swash<1){
              fetchTex(clip(u1+.72*wr,0,758),clip(264.5+z*dz+.68*wr+1.2*bend-2*age,132,270));
              const pore=clip(.20*K+.48*J+.29*grains+(202-R)*.003+.27-.81*net);
              const cut=pore*pore*(.24+.42*(1-frac)+.14*fall);
              alpha*=1-water*cut*.59;
              const scatter=5*J-5*K+9*grains-98*cut+21*(net-.45);
              r+=(R+scatter-r)*water;
              green+=(G+.53*scatter-green)*water;
              b+=(B+.42*scatter-b)*water;
            }
            if(swash>0){
              const a=swash*water;
              const white=net*148+J*11+grains*6;
              r+=(101+white-r)*a;green+=(181+.48*white-green)*a;b+=(193+.42*white-b)*a;
              alpha*=1-a*(1-(.20+.61*net)*ease((22+39*hit-z+wr*2)/44));
            }
          }
          alpha*=coverage;
          if(alpha<.002)continue;
          const lum=ease((r-95)/110)*sun;
          const red=r*(shadeR+.22*lum);
          const gr=green*(shadeG+.204*lum);
          const blue=b*(shadeB+.128*lum);
          if(!near||dst[p+3]===0){
            dst[p]=red;dst[p+1]=gr;dst[p+2]=blue;dst[p+3]=alpha*255;
          }else{
            const a=alpha+(1-alpha)*dst[p+3]/255,q=alpha/a;
            dst[p]+=(red-dst[p])*q;dst[p+1]+=(gr-dst[p+1])*q;dst[p+2]+=(blue-dst[p+2])*q;dst[p+3]=255*a;
          }
        }
      }
      return f=>{
        dst.fill(0);
        for(let i=0;i<W;i++){
          const col=columns[i];if(col.stop<=col.start)continue;
          const u=f.t+col.offset,n=floor((u+2.62)/5.87);
          const shape=train[n&255],birth=f.t-5.87*n;
          const raw=u-5.87*n;
          const phase=raw+(shape.dt+(shape.speed-1)*col.offset)*(1-ease(abs(raw)/2.42));
          const clock=n?phase:f.t+col.offset*ease(f.t/.78);
          roller(i,col,f,clock,birth+shape.dt,shape,shape.center,1,false);
          for(let z=min(f.swells.length,2)-1;z>=0;--z){
            const b=f.swells[z],source=min(b.x,m?482:1410),r=col.x-source;
            const dist=abs(r);
            const age=b.a-dist*(m?.00059:.00039);
            const span=(m?309:445)+b.a*135;
            const fall=ease((span-dist)/(m?177:255));
            let amp=fall*ease((age+.044)/.285)*(1-ease((age-1.67)/1.02));
            if(z){
              const front=f.swells[0],dx=abs(col.x-min(front.x,m?482:1410));
              amp*=1-ease((front.a-.21)/.23)*ease(((m?205:291)-dx)/86)*ease((98-abs(b.y-front.y))/64);
            }
            if(amp>.004){
              const clock=(age-.52)*1.5+r*.00055;
              const range=clip((b.y-(m?722:464))*.35,-21,m?79:43);
              roller(i,col,f,clock,b.a-.38,strike,source,amp,true,range);
            }
          }
        }
        a.putImageData(im,0,0);return a.canvas;
      };
    }
    const high=grid(m?.545:.465),low=grid(m?.366:.306);
    const fringe=(()=>{
      const l=m?0:872,r=m?512:1430,H=m?42:25,W=r-l;
      const strip=surface(W,H),smooth=surface(22,1);
      samplePlate(smooth,l,horizon-H-3,W,3,0,0,22,1);
      strip.drawImage(smooth.canvas,0,0,W,H);
      strip.globalCompositeOperation='destination-in';
      const edge=strip.createLinearGradient(0,0,0,H);
      edge.addColorStop(0,'transparent');edge.addColorStop(.66,'#000');
      strip.fillStyle=edge;strip.fillRect(0,0,W,H);
      const sides=strip.createLinearGradient(0,0,W,0);
      sides.addColorStop(0,m?'#000':'transparent');sides.addColorStop(.21,'#000');
      sides.addColorStop(.81,'#000');sides.addColorStop(1,'transparent');
      strip.fillStyle=sides;strip.fillRect(0,0,W,H);
      return ()=>g.drawImage(strip.canvas,l,horizon-H);
    })();
    const gap=new Path2D(m?
      'M951 599 H1122 V818 L1109 808 Q1086 734 995 712 L994 677 L935 666Z':
      'M2064 381 H2172 V479 L2135 471 Q2096 400 2064 381Z');
    let last=-1,lit=-1,patch=null;
    function render(f,q){
      const fine=q>.702&&f.swells.length<2&&events.length<5;
      const tick=floor(f.t*(fine?30:20));
      if(!patch||tick!==last){
        patch=(fine?high:low)(f);
        last=tick;
      }
      const opening=f.banks.some(b=>b.a<.54);
      const lightTick=floor(f.t*(opening?(fine?30:20):(fine?15:10)));
      if(lightTick!==lit){
        beach.globalCompositeOperation='source-over';
        beach.drawImage(detail,bx,by,bw,bh,0,0,bw,bh);
        beach.globalCompositeOperation='multiply';
        beach.drawImage(shallows(f),0,0,bw,bh);
        lit=lightTick;
      }
      g.save();g.clip(wet);
      g.globalAlpha=max(ease((f.t-.06)/.40),f.near);
      fringe();g.drawImage(beach.canvas,0,horizon,shoreW,shoreH);
      g.globalAlpha=max(ease(f.t/.22),f.near);
      g.drawImage(patch,0,top,width,end-top);
      g.restore();
      g.save();g.clip(gap);g.globalAlpha=f.rise*(m?.57:.68);
      g.drawImage(patch,m?744:1452,horizon-(m?47:28),width*(m?.79:.52),(end-top)*(m?.51:.42));
      g.restore();
    }
    render.reset=()=>{last=lit=-1;};return render;
  })();

  // The hat braces against the post. A tap flexes the band a little as the rim lifts.
  const strawHat=(()=>{
    const [u,v,W,H]=c.tile,[X,Y,hR,F]=c.straw.origin;
    const floor=stamp(u,v+hR+4,W,H-hR-4),rim=stamp(u,v,W,hR);
    const skyEdge=m?710:352;
    const crown=new Path2D(m?
      'M994 713 C1030 728 1071 724 1107 815 L1112 820 L1122 823 V967 Q1055 966 990 958Z':
      'M2004 356 C2043 371 2089 366 2128 467 L2133 472 Q2151 473 2172 480 V621 Q2074 612 1999 599Z');
    const shell=surface(W,F+74-skyEdge);
    shell.translate(-X,-skyEdge);shell.clip(crown);
    shell.drawImage(photo,worldX(0),worldY(0),w/zoom,h/zoom);
    const edges=m?[
      'M990 899 L1008 906 Q1026 936 1066 961 Q1087 974 1118 980 L1099 986 L1101 989 Q1025 979 990 938Z',
      'M999 873 C1041 886 1088 944 1122 958 L1122 964 C1068 965 1036 941 1014 918 Q1002 904 999 873Z'
    ]:[
      'M2000 543 L2020 552 Q2060 610 2137 624 L2121 631 L2126 634 Q2033 614 2000 579Z',
      'M2010 520 C2055 532 2106 593 2172 616 L2172 621 Q2110 623 2059 592 C2027 570 2012 558 2010 520Z'
    ];
    const ties=edges.map(d=>{
      const t=surface(W,H),path=new Path2D(d);
      t.translate(-X,-Y);t.clip(path);t.drawImage(photo,worldX(0),worldY(0),w/zoom,h/zoom);
      return {path,canvas:t.canvas};
    });
    function shadow(image){
      const a=surface(image.width,image.height),small=surface(ceil(image.width/4),ceil(image.height/4));
      small.drawImage(image,0,0,small.canvas.width,small.canvas.height);
      a.drawImage(small.canvas,0,0,a.canvas.width,a.canvas.height);a.globalCompositeOperation='source-in';
      a.fillStyle='#131c2e';a.fillRect(0,0,image.width,image.height);return a.canvas;
    }
    const shades=[rim,...ties.map(v=>v.canvas)].map(shadow);
    let tip=0;
    function hit(x,y){
      return x>X-6&&(g.isPointInPath(crown,x,y+tip*(x-X))||ties.some(t=>
        g.isPointInPath(t.path,x,y+(t.bend||0)*(x-X))));
    }
    function draw(f){
      const s=f.flow,force=f.hat,flutter=f.rise*max(0,.067+.026*sin(1.8*s)+.017*sin(3.35*s+1)+.08*f.p+.04*f.speed+.016*f.dx);
      const p=force+(1-force)*flutter;
      tip=(m?.113:.051)*force;
      const lift=p*(m?.314:.16);
      const lag=sin(6.28*s+.14);
      const low=ties[0].bend=lift*(.72+.14*lag*force+.26*(1-force)*sin(4*s-.6));
      const high=ties[1].bend=lift*(1.21+.13*lag*force+.36*(1-force)*cos(3*s+.35));
      if(!p)return;
      g.save();g.translate(X,Y);
      if(force>0){
        g.save();g.transform(1,-tip,0,1,0,0);g.drawImage(shell.canvas,0,skyEdge-Y);g.restore();
      }
      g.drawImage(floor,0,F-Y);
      function fold(pic,angle,opacity=1,drop=0){
        g.save();g.transform(1,-angle,0,1,0,drop);g.globalAlpha=opacity;g.drawImage(pic,0,0);g.restore();
      }
      fold(shades[0],-.17*lift,.76-.34*p,2);
      for(let i=0;i<2;i++)fold(shades[i+1],-.07*lift,.74-.34*p,2.2);
      fold(rim,lift);
      fold(ties[0].canvas,low);fold(ties[1].canvas,high);
      if(f.rise<1&&force===0){
        g.globalAlpha=1-f.rise;samplePlate(g,X,Y+25,W,h-Y-25,0,25,W,h-Y-25);
      }
      g.restore();
    }
    return {draw,hit};
  })();
  function panama(f){strawHat.draw(f);}
  function onHat(x,y){return strawHat.hit(x,y);}


  // Low-resolution irradiance fields live on the receiving planes, never
  // on the whole photograph. Multiplication keeps the grain and seams.
  const nightfall=(()=>{
    const shape=new Path2D(m?
      'M0 988 L500 955 L620 565 L633 559 L908 504 L924 505 L950 521 Q968 525 962 547 L951 599 H1122 V1192 H0Z':
      'M0 657 L1524 567 L1575 380 L1631 167 Q1632 161 1646 158 L1903 116 L1924 118 L1959 133 Q1973 136 1969 157 L1938 296 L2003 306 V356 Q2041 363 2063 380 H2172 V724 H0Z');
    const corner=m?worldX(433):1495,top=m?485:98;
    const patches=[];
    function plane(x,y,width,height,cols,rows,near){
      const a=surface(cols,rows),im=a.createImageData(cols,rows),data=im.data;
      const delays=[];
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
        const X=x+(i+.5)*width/cols,Y=y+(j+.5)*height/rows;
        const below=Y-edgeAt(X),offset=X/w;
        const depth=1.15+offset*1.37+clip(below/(m?227:136))*.39;
        const bookSide=near?ease((X-spine(Y)+6)/24)*ease(((m?862:1872)-X)/30)*ease(((m?1047:661)-Y)/26):0;
        const d=depth-.32*clip(-below/530)+.25*noise(X*.0035,Y*.006);
        const sea=near?ease((X-farEdge)/33)*ease((horizon+90-Y)/40):0;
        delays.push([d,bookSide,1-.14*sea]);
      }
      patches.push(f=>{
        let shaded=false;
        for(let i=0;i<delays.length;i++){
          const [d,cloth,weight]=delays[i],l=f.shadow(d)*weight;
          const p=4*i;
          data[p]=255-(121-27*cloth)*l;
          data[p+1]=255-(91-17*cloth)*l;
          data[p+2]=255-(54-5*cloth)*l;data[p+3]=255;
          if(data[p]<255)shaded=true;
        }
        if(!shaded)return;
        a.putImageData(im,0,0);g.drawImage(a.canvas,x,y,width,height);
      });
    }
    plane(0,edgeAt(corner)-5,corner,h-edgeAt(corner)+5,m?31:67,14,false);
    plane(corner,top,w-corner,h-top,44,42,true);
    return f=>{
      g.save();g.clip(shape);g.globalCompositeOperation='multiply';
      for(const apply of patches)apply(f);
      g.restore();
    };
  })();
  const planks=(()=>{
    const slope=m?.111:.091,y0=edgeAt(0),H=h-y0+w*slope;
    const cols=m?48:79,rows=m?102:93;
    const a=surface(cols,rows),im=a.createImageData(cols,rows),out=im.data;
    const pts=[];
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=w*(i+.5)/cols,y=y0+H*(j+.5)/rows-slope*x,s=y-edgeAt(x);
      const edge=m?max(487-x,y-1048):max(1494-x,y-659);
      const weight=ease((s-3)/16)*ease(edge/27);
      if(!weight||y>worldY(h)+4)continue;
      const grain=s/(1-x*(m?.00039:.00031));
      pts.push(4*(j*cols+i),x,y,.0094*x,grain*(m?.322:.343),weight);
    }
    const lut=new Float32Array(pts);
    return f=>{
      const t=f.flow,wind=f.dx*.56;
      for(let k=0;k<lut.length;k+=6){
        const n=lut[k],x=lut[k+1],y=lut[k+2];
        let effect=0,travel=0;
        for(const b of f.wash){
          const dx=abs(x-b.x),dy=y-b.y+slope*(x-b.x);
          const r=ease(1.4-dx/(190+362*b.a))*b.v/(1+dy*dy/(m?22400:8800));
          travel+=r*b.a;effect+=r;
        }
        const press=clip(effect),tm=t+travel*.77;
        const u=lut[k+3]-wind-tm*1.06,v=lut[k+4];
        const A=noise(u,v),B=noise(1.72*u+3.36*tm,.24*A+v*1.81);
        const value=lut[k+5]*f.rise*(.07+.62*A+.5*B)*(15+4*f.p+13*f.near+(m?97:82)*press);
        out[n]=value>0?32:234;out[n+1]=value>0?107:252;out[n+2]=value>0?138:255;
        out[n+3]=value>0?min(75,value):min(100,-value*2.17);
      }
      a.putImageData(im,0,0);
      g.save();g.transform(1,-slope,0,1,0,y0);g.drawImage(a.canvas,0,0,w,H);g.restore();
    };
  })();
  // A reflection moving in the plane of the fabric, with a thinner, more
  // specular lobe on the embossed glyphs and a narrow return on the spine.
  const fabric=surface(m?480:490,552),weft=surface(102,116);
  const [xBook,yBook]=m?[490,495]:[1498,106];
  const mesh=weft.createImageData(102,116);
  for(let i=0;i<mesh.data.length;i+=4){
    mesh.data[i]=201;mesh.data[i+1]=223;mesh.data[i+2]=235;
    mesh.data[i+3]=125+36*noise((i/4%102)*.23,i/408*.19)+68*hash(i);
  }
  weft.putImageData(mesh,0,0);
  function reflection(f){
    if(!f.book)return;
    const ratio=clip((f.flash-.012)/1.04);
    const x=fw*(ratio*1.41-.19),Y=fy+fh*.45;
    const k=m?48:40;
    const p=worldX(fx+x)-xBook,u=worldY(Y)-yBook;
    fabric.clearRect(0,0,490,552);
    fabric.drawImage(weft.canvas,0,0,490,552);
    const band=fabric.createLinearGradient(p-79,u,p+80,u+34);
    for(const [r,a] of [[0,0],[.32,.23],[.53,.95],[.78,.17],[1,0]])band.addColorStop(r,'rgba(0,0,0,'+a+')');
    fabric.globalCompositeOperation='destination-in';fabric.fillStyle=band;fabric.fillRect(0,0,490,552);
    fabric.globalCompositeOperation='source-over';
    g.save();g.clip(book);
    g.globalAlpha=(m?.32:.225)*f.book;
    g.drawImage(fabric.canvas,xBook,yBook);
    g.globalAlpha=f.book*(m?.24:.16)*(1-ease(ratio*1.6));
    g.beginPath();g.moveTo(spine(yBook)+5,yBook+45);g.lineTo(spine(yBook+485)+6,yBook+485);
    g.strokeStyle='#9abcd3';g.lineWidth=3.3;g.stroke();
    g.restore();
    const grad=glint.createLinearGradient(x-k,fh*.48,x+k,fh*.48+k*.45);
    const stops=[[0,'#75432000'],[.14,'#75432070'],[.29,'#935a24be'],[.49,'#fffce9e8'],
      [.61,'#fffbd4df'],[.81,'#fff8d300'],[1,'#fff8da00']];
    for(const [z,color] of stops)grad.addColorStop(z,color);
    glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
    glint.globalCompositeOperation='source-over';
    g.globalAlpha=f.book*(m?1:.94);
    if(m)g.resetTransform();
    g.drawImage(glint.canvas,fx,fy);g.globalAlpha=1;
  }

  function draw(t,q=1){
    g.drawImage(photo,0,0);
    if(t===0&&!events.length)return;
    const f=air(t);
    if(events.length>5)q=min(q,.64);
    if(m){g.save();g.setTransform(zoom,0,0,zoom,-cutX,-cutY);}
    sky(f,q);
    water(f,q);
    panama(f);
    nightfall(f);
    planks(f);
    reflection(f);
    if(m)g.restore();
    for(const [i,v] of f.type){
      const [x,y,r,b]=i===letters.length?line:letters[i];
      g.globalAlpha=v*(m?1:.9);
      g.drawImage(i<14?black:burnish,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  return {draw,layers,w,h,tap,brush,clear};
}
  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="바다에 큰 파도 일으키기"></button>'+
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
      const sample=await load('data:image/webp;base64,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');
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[149,724]:[1081,464]));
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
