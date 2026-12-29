/* 보험노트 | 봄 실사 · 벚꽃이 드리운 물가의 아침 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,110,885,233],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,202,159,313],[168,202,262,314],[270,206,372,312],[399,204,501,313],[508,202,608,313],[633,202,727,314],[735,202,835,314],[842,207,945,302]],"parts":{},"line":[60,333,945,343],"lines":[[60,333,945,343]],"words":"보험노트는보험을기록합니다.설레는봄날되세요","cover":[[1545.4,233.2],[1797.5,227.8],[1796.5,624.7],[1545.5,619]],"foil":[1561,334,893,0,190,103],"span":[549,402,0,241,469,93],"sky":[477,241,543,181],"sun":[0,430,543,181],"garden":[1135,0,1037,564,551,430,498,271],"bough":[1147,0,1025,552,0,709,1025,552]};
const mobile={"w":1122,"h":1192,"ink":[40,54,778,213],"letters":[[40,58,92,105],[95,54,143,111],[149,59,201,105],[204,59,256,105],[258,56,310,110],[327,58,379,105],[382,54,430,111],[436,55,488,111],[505,54,553,111],[559,56,611,112],[614,54,667,111],[672,54,717,111],[726,54,777,112],[780,96,790,106],[40,142,127,240],[135,142,218,241],[225,146,315,239],[338,144,428,239],[434,142,522,240],[544,142,627,241],[634,142,722,241],[728,146,818,229]],"parts":{},"line":[40,258,818,267],"lines":[[40,258,818,267]],"words":"보험노트는보험을기록합니다.설레는봄날되세요","cover":[[570,637.8],[831.7,636.2],[834.4,1040.3],[569,1036.9]],"foil":[583,740,786,0,204,112],"span":[106,698,0,221,308,100],"sky":[316,221,280,298],"sun":[604,221,280,298],"garden":[83,133,1039,686,0,527,499,329],"bough":[95,145,1027,662,0,864,1027,662]};
// The WebP is the reference exposure for every stationary surface.
function compose(c,poster,detail,sample) {
  const {w,h,ink,letters,parts,line,foil,garden,bough}=c;
  const m=h>w,[fx,fy,fs,ft,fw,fh]=foil,[ix,iy,iw,ih]=ink;
  const {sin,cos,hypot,abs,min,max,ceil,floor,exp,PI,sqrt,pow}=Math;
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
  const original=surface(w,h);
  original.drawImage(poster,0,0,w,h);
  const photo=original.canvas;
  const print=surface(iw,ih);
  print.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  print.globalCompositeOperation='destination-in';print.drawImage(black,0,0);
  const [bx,by,br,bb]=m?[569,636,858,1040]:[1545,228,1815,624];
  const binding=new Path2D(m?
    'M569 1027 L570 649 Q570 638 582 638 L815 636 Q826 636 832 641 Q855 641 856 654 L858 1020 Q858 1036 844 1036 L820 1040 L578 1034 Q569 1034 569 1027Z':
    'M1545.4 608 L1545.4 243 Q1545.4 233 1555 233 L1784 228 Q1791 228 1796 233 Q1815 233 1815 249 L1814 603 Q1814 618 1800 618 L1783 624 L1555 618 Q1545.4 618 1545.4 608Z');
  const behind=new Path2D();
  behind.rect(0,0,w,h);behind.addPath(binding);
  const ww=m?568:1544,wy=m?770:480,wh=h-wy;
  const limits=m?[227,1192,240,1140,251,1114,286,1073,307,1060,380,1044,404,1032,469,1021,497,1008,568,991]:
    [1086,724,1120,665,1140,655,1190,643,1255,627,1295,604,1370,581,1410,562,1510,546,1544,533];
  function shore(x){
    if(x<limits[0])return h+1000;
    for(let i=2;i<limits.length;i+=2)if(x<=limits[i])
      return limits[i-1]+(limits[i+1]-limits[i-1])*(x-limits[i-2])/(limits[i]-limits[i-2]);
    return wy;
  }
  function rockY(x){
    const u=x-br;
    const bank=m?782-.22*u:416-.32*min(96,u);
    const shoulder=(m?704:325)+(m?.00765:.00915)*u*u-6.6*sin(.040*u);
    return min(bank,shoulder);
  }
  const onBook=(x,y)=>x>=bx-2&&x<=br+2&&y>=by-2&&y<=bb+1;
  function bridgeTop(x){
    const u=m?(x-263)/142:(x-792)/207;
    return (m?717:422)+(m?28:38)*u*u;
  }
  const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
  function hit(x,y){
    for(let i=letters.length-1;i>=0;i--)
      if(inBox(x,y,letters[i]))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:letters.length};
    if(onBook(x,y))return {kind:'book'};
    const onFlower=m?(x>=1010&&y<300||x>80&&y>max(350,516-.21*x-76)&&y<min(720,628+.19*x)||x>=885&&y>=583&&y<810):
      (x>1115&&x<1552&&y<415||x>=1552&&y<204||x>1840&&y<555);
    if(onFlower)return {kind:'blossom'};
    if(x<(m?413:1003)&&x>(m?109:550)&&y>bridgeTop(x)-24&&y<wy+9)return {kind:'bridge'};
    if(x<=ww&&y>=wy&&y<shore(x))return {kind:'water'};
    if((x>=br&&y>rockY(x))||y>=shore(x)&&x<=ww||x>ww&&y>bb-10)return {kind:'stone'};
    return {kind:'wind'};
  }
  const events=[],trail=[];
  let prev=null,serial=0;
  function clear(){events.length=trail.length=serial=0;prev=null;}
  function tap(t,x,y){
    const e={...hit(x,y),x,y,t,id:++serial};
    if(events.length>=24)events.shift();
    events.push(e);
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
  const start=n=>6.72*n+.08+(n?(hash(n+31)-.5)*2.84:0);
  function wind(t){
    let k=floor(t/6.72);
    if(start(k)>t)k--;else if(start(k+1)<=t)k++;
    const a=t-start(k),duration=2.86+hash(k+3)*1.36;
    const p=(k?.65+.46*hash(k+42):1)*ease(a/.93)*(1-ease((a-.97)/(duration-.97)));
    return {p,k,phase:t+.54*(k+ease(a/duration))};
  }
  const day=i=>1.98+i*9.5+(i?(hash(i+46)-.5)*1.45:0);
  const crest=i=>i?1-.09*hash(i+12):1;
  function pulse(time){
    if(time<=0)return 0;
    if(time<day(0)){
      const a=time/day(0);
      return .65*sin(PI*.5*a)+.35*ease(a);
    }
    let j=floor((time-day(0))/9.5);
    if(time<day(j))j--;else if(time>=day(j+1))j++;
    const phase=(time-day(j))/(day(j+1)-day(j));
    const low=.417+.08*hash(j+57),shade=1-.08*hash(j+88);
    return phase<low?crest(j)-(crest(j)+shade)*ease(phase/low):
      -shade+(crest(j+1)+shade)*ease((phase-low)/(1-low));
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
  function air(t){
    const f={t,...wind(t),light:pulse(t-.23),sky:pulse(t),sun:pulse(t-.51),rise:ease(t/.78),
      waves:[],dx:0,dy:0,book:0,flash:0,type:[],shake:[],wind:0,stone:0,bridge:-1,beam:0};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.4){trail.splice(n,1);continue;}
      const v=.45*ease(age/.13)*exp(-age*3.72);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let i=events.length-1;i>=0;i--){
      const e=events[i],a=t-e.t;
      if(a<0)continue;
      if(a>9){events.splice(i,1);continue;}
      const hold=ease(a/.14)*(1-ease((a-.39)/(m?1.02:.77)));
      const swell=ease(a/.24)*(1-ease((a-.45)/(m?2.28:1.9)));
      if(e.kind==='letter'&&hold)f.type.push([e.i,hold]);
      if(e.kind==='water'&&a<3&&f.waves.length<4)f.waves.push({...e,age:a,power:1});
      if(e.kind==='book'&&a<1.5){
        const p=a/(m?1.24:1.04),lamp=ease(p/.14)*(1-ease((p-.81)/.19));
        if(lamp>f.book){f.book=lamp;f.flash=p;}
      }
      if(e.kind==='bridge'&&a<3&&f.bridge<0){f.bridge=a;f.bridgeX=e.x;f.bridgeY=e.y;f.beam=swell;}
      if(e.kind==='stone'&&swell>f.stone){f.stone=swell;f.sx=e.x;f.sy=e.y;f.age=a;}
      if(e.kind==='blossom'&&a<3.4&&f.shake.length<4)f.shake.push({...e,age:a});
      if(e.kind==='wind'&&swell>f.wind)f.wind=swell;
    }
    return f;
  }

  // The hidden grove is exposed only by the swaying stems. A single cached
  // plate keeps colour and grain continuous across the fixed stone and book.
  const world=surface(w,h);
  world.drawImage(photo,0,0);
  world.save();world.clip(behind,'evenodd');
  world.drawImage(detail,...garden.slice(4),...garden.slice(0,4));
  world.restore();
  const [lx,ly,lu,lv,lw,lh]=c.span;
  const timber=stamp(lu,lv,lw,lh,'#ffebb9');
  const sweepBoard=surface(lw,lh);
  // A thin, wind-sheared cirrus field. Only the atmospheric layer moves.
  // The lower bank is stationary, with a compressed vertical scale at depth.
  function cirrus(){
    const width=m?1122:1540,height=m?596:425;
    const a=surface(ceil(width*.35)+130,ceil(height*.49));
    const W=a.canvas.width,H=a.canvas.height,rgba=a.createImageData(W,H);
    for(let j=0;j<H;j++){
      const z=j/H;
      for(let i=0;i<W;i++){
        const x=i/64,y=(j+.085*i+.00042*(i-290)**2)/(27-9*z);
        const base=noise(x*.71,y*.69);
        const f=noise(x*2.8,y*2.21+.63*base);
        const s=noise(x*6.3,y*5.3+.75*f);
        const t=noise(x*16.3,y*9.75+.32*s);
        const lump=base*.73+f*.41+s*.19+t*.077;
        const edge=ease((.96-z)/.58);
        const p=(j*W+i)*4;
        rgba.data[p]=252;rgba.data[p+1]=245;rgba.data[p+2]=248;
        rgba.data[p+3]=edge*clip((lump-.07)*130,0,125);
      }
    }
    a.putImageData(rgba,0,0);
    const fade=a.createLinearGradient(W-194,0,W,0);
    fade.addColorStop(0,'white');fade.addColorStop(1,'transparent');
    a.fillStyle=fade;a.globalCompositeOperation='destination-in';a.fillRect(0,0,W,H);
    return f=>{
      const u=60+42*sin(f.t*.148)+17*sin(f.t*.26)+4*f.dx;
      g.globalAlpha=clip(f.rise*(.54-.32*f.sky+.13*f.wind));
      g.drawImage(a.canvas,u,0,W-130,H,0,0,width,height);
    };
  }
  const clouds=cirrus();
  // Phase the clearing across the bank. Two complementary contributions
  // from the one light map can be cached at decode time. They sum to the
  // full exposure when the far side catches up.
  function bank(leading){
    const W=c.sun[2],H=c.sun[3],ctx=surface(W,H);
    const grad=ctx.createLinearGradient(0,H*.05,W,H*.68);
    grad.addColorStop(0,leading?'white':'transparent');
    grad.addColorStop(1,leading?'transparent':'white');
    ctx.drawImage(detail,...c.sun,0,0,W,H);
    ctx.globalCompositeOperation='destination-in';
    ctx.fillStyle=grad;ctx.fillRect(0,0,W,H);
    return ctx.canvas;
  }
  const early=bank(true),late=bank(false);
  function skyLight(f){
    g.drawImage(world.canvas,0,0);
    // A moving cloud drops the skylight first, then the reflected fill.
    // The two registered exposures have distinct detail at the tree line.
    const level=.69*f.light+.31*f.sky;
    if(f.t<day(0)+.68){
      const merge=ease((f.t-day(0)+.15)/.83);
      g.globalCompositeOperation='lighter';
      g.globalAlpha=clip((1-merge)*f.sky+merge*level);
      g.drawImage(early,0,0,w,h);
      g.globalAlpha=clip((1-merge)*pulse(f.t-.68)+merge*level);
      g.drawImage(late,0,0,w,h);
    }else{
      g.globalAlpha=clip(abs(level));
      if(level>0)g.globalCompositeOperation='lighter';
      g.drawImage(detail,...(level<0?c.sky:c.sun),0,0,w,h);
    }
    g.globalCompositeOperation='source-over';
    clouds(f);
    g.globalAlpha=1;
    if(!f.beam)return;
    const a=sweepBoard,age=f.bridge;
    const center=f.bridgeX-lx+lw*.24*ease(age/1.3),r=lw*(.18+.68*ease(age/.93));
    const passing=a.createLinearGradient(center-r,lh*.74,center+r,lh*.19);
    passing.addColorStop(0,'transparent');
    passing.addColorStop(.36,'#fff5e6');passing.addColorStop(.56,'white');
    passing.addColorStop(1,'transparent');
    a.globalCompositeOperation='source-over';a.clearRect(0,0,lw,lh);
    a.drawImage(timber,0,0);
    a.globalCompositeOperation='destination-in';a.fillStyle=passing;a.fillRect(0,0,lw,lh);
    g.globalAlpha=f.beam*(m?.99:.91);
    g.drawImage(a.canvas,lx,ly);g.globalAlpha=1;
  }

  // Ripples refract a single exposure. The photographed ribbon has its own
  // velocity field, with a turn just downstream of the footbridge.
  const {river,waveOffset}=(()=>{
    const tw=sample.width,th=sample.height,sx=tw/ww,sy=th/wh;
    const plate=surface(tw,th,true);
    plate.drawImage(sample,0,0);
    const pixels=plate.getImageData(0,0,tw,th).data;
    // Restore the narrow contrasts lost to bilinear sampling, never touching
    // the original plate. Vertical neighbours carry most of the water detail.
    {
      const a=pixels.slice(),offset=tw*4;
      for(let k=offset*2;k<a.length-offset*2;k+=4){
        for(let j=k;j<k+3;j++){
          const mid=a[j],mean=.31*(a[j-2*offset]+a[j+2*offset])+.19*(a[j-8]+a[j+8]);
          pixels[j]=mid+.54*(mid-mean);
        }
      }
    }
    function trace(x){return m?max(14-.08*x,.023*(x-310),2):max(22-.035*x,.015*(x-860),1);}
    // Center, radius and local advection in px/second, near to far perspective.
    const path=m?
      [[0,296,60,2,.7],[38,468,74,4,.65],[66,586,84,0,2.4],[96,527,117,-6,1.7],
      [134,362,107,-7,3.3],[169,288,106,-3,5],[187,306,114,2,5],[207,310,118,-5,6],
      [249,194,136,-10,6],[274,138,147,-8,8],[319,106,151,-9,8],[370,8,170,-12,9],[422,-105,183,-14,11]]:
      [[0,833,75,2,.19],[28,1000,109,4,.36],[46,1176,109,4,.86],[65,1250,105,-.4,1.25],
      [83,1180,154,-6,1.25],[105,1050,173,-9,1.7],[129,960,164,-6,2.4],[158,913,170,-9,2.6],
      [177,787,213,-11,2.7],[208,722,217,-10,3.7],[244,589,240,-15,4.2]];
    function rowAt(y){
      let i=1;
      while(i<path.length-1&&y>path[i][0])i++;
      const a=path[i-1],b=path[i],t=(y-a[0])/(b[0]-a[0]);
      return a.map((v,j)=>v+t*(b[j]-v));
    }
    function impacts(f){
      const list=[];
      for(const e of f.waves){
        const a=e.age,minor=e.power<.5,z=clip((e.y-wy)/wh);
        const level=e.power*ease(a/.105)*(1-ease((a-(minor?.1:.39))/(minor?.85:2.05)));
        if(!level)continue;
        const size=(minor?.42:1)*(m?1.2:1)*(.73+z*.48);
        list.push({x:e.x,y:e.y,r:size*(14+392*a/(1+.57*a)),extent:size*92,
          k:1/((m?.33:.19)+z*.22),level:level*(m?1.20:1)});
      }
      return list;
    }
    function waveOffset(f,x,y){
      let dx=0,dy=0;
      for(const b of impacts(f)){
        const u=x-b.x,v=(y-b.y)*b.k,d=sqrt(u*u+v*v+580);
        const amp=b.level*ease((b.r+b.extent-d)/b.extent);
        dx+=.2*b.extent*amp*u/d;dy+=.17*b.extent*amp*v/d/b.k;
      }
      return [dx,dy];
    }
    function raster(W,H,step){
      const ctx=surface(W,H),frame=ctx.createImageData(W,H),out=frame.data;
      const dx=ww/W,dy=wh/H,rows=[];
      // One normal for a short facet, interpolated across a scanline.
      for(let j=0;j<H;j++){
        const y=(j+.5)*dy,z=y/wh,v=wh*Math.log1p(1.6*z);
        const [,cx,width,ux,uy]=rowAt(y);
        const grid=[];
        let end=0;
        for(let i=0;i<W;i++){
          const X=(i+.5)*dx,s=shore(X)-wy-y,dist=y-trace(X);
          if(s<1)break;
          out[4*(W*j+i)+3]=255*ease(dist/10)*ease((s-1)/10)*ease((ww-X)/9);
          end=i+1;
        }
        for(let i=0;i<end+step;i+=step){
          const X=(i+.5)*dx;
          const adv=ease((1.4-abs(X-cx)/width)*1.7);
          const margin=ease((shore(X)-wy-y-3)/38)*ease((y-trace(X))/19);
          grid.push(X,(X-320)/(1+z*.79),adv,margin);
        }
        rows.push({j,y,z,v,ux,uy,end,grid:new Float32Array(grid)});
      }
      const hits=[],cross=new Float32Array(5);
      return f=>{
        const {t,dx:push,dy:lift}=f,light=f.light,cool=max(0,-light),warm=max(0,light);
        const waves=impacts(f),current=t+.32*sin(.77*t);
        const speed=.83+.33*f.p;
        const rGain=1-.26*cool+.199*warm,gGain=1-.25*cool+.151*warm,bGain=1-.17*cool+.056*warm;
        for(const row of rows){
          const {j,y,z,v,ux,uy,end,grid}=row,Y=y+wy;
          const crest=noise(2+.34*t,v*.18-1.09*t),chop=noise(13-.67*t,v*.39-2.14*t);
          const sway=(.6+z)*speed;
          const advection=current/3.14+.65*z,phase=advection-floor(advection+.5);
          const m0=phase*3.14,m1=m0+(phase>0?-3.14:3.14),blend=ease((abs(phase)-.19)/.62);
          const tx0=ux*m0*sx,tx1=ux*m1*sx,ty0=uy*m0*sy,ty1=uy*m1*sy;
          const a=v/15-t*.96,b=v/5.8-t*1.53,c=v/2.11-t*1.89;
          const age=f.bridge<0?-1:f.bridge-.05-z*1.12;
          const beam=ease(age/.17)*(1-ease((age-.28)/1.26));
          const lane=f.bridgeX-(m?56:81)*z+24*crest+9*chop;
          let active=0;
          for(const s of waves){
            const d=(Y-s.y)*s.k;
            if(abs(d)>s.r+s.extent+35)continue;
            hits[active]=s;cross[active++]=d;
          }
          let x0=0,y0=0,flow=0,l0=0,h0=0;
          let i=0,ptr=j*W*4;
          for(let n=0;n<grid.length;n+=4){
            const X=grid[n],u=grid[n+1],adv=grid[n+2],damp=grid[n+3];
            const A=noise(u*.015-t*.36,a+u*.001),B=noise(38+u*.038+t*.61,b+.43*A);
            const C=noise(84+u*.072-t*.89,c+.36*B);
            const shape=.66*A+.67*B+.53*C+.36*chop;
            let pressure=0,xPush=0,yPush=0,glint=0;
            for(let l=0;l<active;l++){
              const s=hits[l],ex=X-s.x;
              if(abs(ex)>s.r+s.extent+60)continue;
              const ax=ex+35*crest+11*B,ay=cross[l]+19*B+9*C;
              // Fracture the leading edge in the direction of the folds.
              const edge=max(abs(ax)+.27*abs(ay),abs(ay)+.22*abs(ax))-s.r;
              const amp=s.level*ease((s.extent-edge)/(s.extent*1.4));
              if(!amp)continue;
              const d=amp*s.extent/sqrt(580+ex*ex+cross[l]*cross[l]);
              pressure+=amp/(1+.003*abs(edge));
              xPush+=.2*ex*d;yPush+=.17*cross[l]*d/s.k;
            }
            const disturbance=min(1.34,pressure);
            const facet=pressure||beam?noise(u*.084-t*1.3,1.7*c+B*.45):0;
            const err=disturbance*(.57*C+.37*chop+.48*facet+.18*B);
            const move=sway*(1-.61*adv),lobe=clip(.36+facet+.17*B+.50*C+.37*chop);
            if(beam){
              const d=abs(X-lane-38*A-16*C)/(74+126*z);
              glint=beam*ease(1.25-d)*(.20+.66*lobe);
            }
            glint=min(.79,glint+.17*disturbance*lobe*lobe);
            const mx=sx*damp*(move*(3.2*A+2.4*B+1.3*push)+err*14+xPush);
            const my=sy*damp*(move*(2.7*A+1.6*B+1.2*C+lift)+err*8+yPush);
            const spec=warm*(.065+.20*ease(.51+shape)+.09*crest);
            const shade=(9+4*z)*shape*speed+err*32+spec*11;
            const shine=glint+spec*.46;
            const drift=adv*damp;
            if(n!==0){
              const ix=(mx-x0)/step,iy=(my-y0)/step,id=(drift-flow)/step;
              const il=(shade-l0)/step,ih=(shine-h0)/step,last=min(i+step,end);
              for(;i<last;i++,ptr+=4){
                const x=(i+.5)*dx*sx-.5-x0,vy=y*sy-.5-y0;
                // Keep the two samples in local registers. Only the
                // moving patch at the turn needs a second read.
                const pair=flow>.005&&blend>.001;
                let red=0,green=0,blue=0;
                for(let k=0;k<=(pair?1:0);k++){
                  const X=clip(x-flow*(k?tx1:tx0),0,tw-1.001);
                  const Y=clip(vy-flow*(k?ty1:ty0),0,th-1.001);
                  const ix=X|0,iy=Y|0,o=(iy*tw+ix)*4,s=o+tw*4;
                  const u=X-ix,v=Y-iy,mix=pair?(k?blend:1-blend):1;
                  const a=(1-v)*mix,b=v*mix,d=u*a,c=a-d,p=u*b,r=b-p;
                  red+=pixels[o]*c+pixels[o+4]*d+pixels[s]*r+pixels[s+4]*p;
                  green+=pixels[o+1]*c+pixels[o+5]*d+pixels[s+1]*r+pixels[s+5]*p;
                  blue+=pixels[o+2]*c+pixels[o+6]*d+pixels[s+2]*r+pixels[s+6]*p;
                }
                const R=red*rGain+10*cool,G=green*gGain+6*cool,D=blue*bGain+13*cool;
                out[ptr]=R+(255-R)*h0+l0*(1-R*.00373);
                out[ptr+1]=G+(241-G)*h0+l0*(1-G*.00372);
                out[ptr+2]=D+(208-D)*h0+l0*(1-D*.0037);
                x0+=ix;y0+=iy;flow+=id;l0+=il;h0+=ih;
              }
            }
            x0=mx;y0=my;flow=drift;l0=shade;h0=shine;
          }
        }
        ctx.putImageData(frame,0,0);
        g.save();g.globalAlpha=f.rise;g.drawImage(ctx.canvas,0,wy,ww,wh);g.restore();
      };
    }
    const full=m?raster(287,232,6):raster(570,145,8);
    const light=m?raster(201,166,7):raster(419,110,7);
    return {river(f,q){(q<.71?light:full)(f);},waveOffset};
  })();

  // A hinge at each fork, plus a short delayed pendulum at the end of
  // the spray. The small overlaps lie across stems, away from the flowers.
  const cutFlowers=surface(w,h);
  cutFlowers.drawImage(detail,...bough.slice(4),...bough.slice(0,4));
  cutFlowers.globalCompositeOperation='source-in';
  cutFlowers.drawImage(photo,0,0);
  function spray(x,y,r,b,path){
    const pad=56,W=r-x,H=b-y;
    const a=surface(W+pad,H+pad);
    a.translate(-x,pad-y);
    a.save();
    if(path)a.clip(new Path2D(path));
    a.drawImage(cutFlowers.canvas,0,0);
    a.restore();
    // Continue the cut edge into the overscan at the top of the canopy.
    if(y===0) {
      a.save();a.scale(1,-1);
      a.drawImage(a.canvas,0,pad,W,pad,x,0,W,pad);a.restore();
    }
    if(r===w){
      a.save();a.scale(-1,1);
      a.drawImage(a.canvas,W-pad,0,pad,H+pad,-w-pad,y-pad,pad,H+pad);a.restore();
    }
    const shade=surface(W+pad,H+pad),sun=surface(W+pad,H+pad);
    for(const [dest,dark] of [[shade,true],[sun,false]]){
      dest.drawImage(a.canvas,0,0);
      dest.globalCompositeOperation='source-atop';
      const grad=dest.createLinearGradient(0,0,W*.52,H);
      if(dark){
        grad.addColorStop(0,'rgba(74,65,133,.19)');
        grad.addColorStop(.45,'rgba(74,58,114,.29)');
        grad.addColorStop(1,'rgba(54,48,103,.34)');
      }else{
        grad.addColorStop(0,'rgba(255,241,197,.29)');
        grad.addColorStop(.47,'rgba(255,218,174,.18)');
        grad.addColorStop(1,'rgba(255,170,141,.10)');
      }
      dest.fillStyle=grad;dest.fillRect(0,0,W+pad,H+pad);
      // Relay chroma and fine veins from the paper-thin petals, keeping
      // specular yellow centres distinct from the tips.
      if(!dark){
        dest.globalCompositeOperation='lighter';dest.globalAlpha=.098;
        dest.drawImage(a.canvas,0,0);
        dest.globalCompositeOperation='overlay';dest.globalAlpha=.37;
        dest.drawImage(a.canvas,0,0);
        dest.globalCompositeOperation='destination-in';dest.globalAlpha=1;
        dest.drawImage(a.canvas,0,0);
      }
    }
    return (level)=>{
      g.drawImage(a.canvas,x,y-pad);
      g.globalAlpha=clip(abs(level));
      g.drawImage((level<0?shade:sun).canvas,x,y-pad);
      g.globalAlpha=1;
    };
  }
  function pivot(x,y,rad,angle=0){
    g.translate(x,y);g.rotate(rad);g.scale(cos(angle),1);g.translate(-x,-y);
  }
  // A short compression followed by damped free motion. The farther
  // flower clusters inherit the motion at their stem with a delay.
  function impulse(f,x,y,delay){
    let d=0;
    for(const e of f.shake){
      const dist=hypot((e.x-x)*.90,(e.y-y)*.82);
      const a=(e.age-delay-.00041*dist)/(m?1.09:1);
      if(a<=0)continue;
      const r=m?273:337;
      const kick=ease(a/.196)*cos(7.03*(a-.19))*exp(-1.45*max(0,a-.24));
      d+=kick*(.07+.93/(1+(dist/r)**2))*(1-ease((a-2.1)/.72));
    }
    return clip(d,-.86,1.06);
  }
  function rig(){
    if(m){
      const leaf=spray(995,119,1122,305);
      const main=spray(580,330,1122,815,'M655 330 H1122 V685 L1042 683 L1013 684 L991 668 L969 634 L951 638 L938 653 L940 682 L922 704 L863 819 H598 L598 556 L652 534 L650 516 L666 498 L674 476 L650 440 Z');
      const middle=spray(252,353,692,721,'M256 353 H655 L650 440 L678 476 L670 500 L656 516 L658 535 L598 556 V717 H306 L300 627 L282 596 L285 557 L260 533 Z');
      const tip=spray(80,430,316,666,'M80 430 H251 L260 533 L289 557 L286 596 L300 627 L306 665 H80Z');
      const pendulous=spray(844,550,1122,816,'M938 649 L951 634 L969 630 L991 663 L1013 683 L1042 683 L1122 685 V817 H861 L922 704 L940 682 Z');
      return f=>{
        const {t,p,rise,dx,dy,wind}=f;
        const level=pulse(t-.32),amplitude=rise*(.52+.63*p+.67*wind);
        const root=impulse(f,927,530,0),branch=impulse(f,444,552,.019),twig=impulse(f,230,580,.073);
        const sway=.016*sin(t*1.78+.45)+.006*sin(3.45*t);
        g.save();g.clip(behind,'evenodd');
        g.save();pivot(1124,202,.105*amplitude*sin(t*1.96)-impulse(f,1097,200,0)*.28);
        leaf(level);g.restore();
        g.translate(3*dx+root*10,-2*dy+root*2);
        pivot(1115,424,amplitude*sway-.019*root,.043*amplitude+.14*root);
        main(level-.11*root);
        g.save();
        const drop=impulse(f,980,705,.082);
        pivot(948,643,.110*amplitude*sin(1.96*t+.64)-.27*drop,.27*drop);
        pendulous(pulse(t-.69)-.17*drop);g.restore();
        // The middle section carries the larger flower head.
        pivot(655,522,amplitude*(.033*sin(1.95*t-.64)-.025*p)+.011*dy-.105*branch,
              .096*amplitude+.29*branch);
        middle(pulse(t-.55)-.24*branch);
        pivot(286,566,amplitude*(.035*sin(2.38*t-1.7)-.011*p)+.022*dx-.134*twig+.047*branch);
        tip(pulse(t-.75)-.21*twig);g.restore();
      };
    }
    const stem=spray(1133,0,1707,346,'M1133 0 H1707 V341 H1410 L1346 309 L1326 294 L1313 303 L1300 308 L1286 302 L1277 285 L1273 264 L1260 280 L1244 282 L1235 299 L1217 287 L1202 281 L1189 277 L1170 283 L1133 280Z');
    const end=spray(1132,201,1416,418,'M1132 280 L1170 283 L1189 272 L1202 276 L1217 282 L1235 299 L1244 277 L1260 275 L1273 260 L1277 285 L1286 302 L1300 308 L1313 300 L1326 285 L1346 309 L1410 321 V410 H1132Z');
    const high=spray(1698,0,2172,259,'M1698 0 H2172 V172 L2084 178 L2042 179 L2008 233 L1845 257 H1698Z');
    const drop=spray(1802,154,2172,570,'M1802 257 L1845 257 L2008 233 L2034 174 L2084 171 L2172 171 V570 H1802Z');
    return f=>{
      const {t,p,rise,dx,dy,wind}=f;
      const amount=rise*(.57+.67*p+.75*wind);
      const pressure=impulse(f,1297,196,.004),tip=impulse(f,1230,324,.093);
      const right=impulse(f,1971,132,0),low=impulse(f,2047,377,.062);
      g.save();g.clip(behind,'evenodd');
      const bearing=amount*(.006*sin(t*1.81+.22)+.003*cos(t*2.72))+.023*right;
      pivot(2171,135,bearing);
      g.save();
      const sweep=amount*(.045*sin(t*1.57-.83)-.019*p)-.161*low-.017*dx;
      pivot(2038,179,sweep>0?.037*Math.tanh(sweep/.037):sweep,.21*low);
      drop(pulse(t-.72)-.19*low);
      g.restore();high(pulse(t-.14)-.21*right);
      const bend=amount*(.015*sin(t*1.92-.76)-.013*p)-.061*pressure+.008*dy;
      const nod=clip(-bend*1.73,-.067,.131);
      pivot(1703,54,bend<0?.24*bend:bend,.094*amount+.34*pressure);
      g.translate(1703,54);g.transform(1,.0,.024*pressure,1+nod,0,0);g.translate(-1703,-54);
      stem(pulse(t-.44)-.25*pressure);
      pivot(1260,277,amount*(.069*sin(t*2.15-1.68)+.022*p)-.098*tip+.021*dx);
      end(pulse(t-.73)-.18*tip);
      g.restore();
    };
  }
  const flowers=rig();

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
  // The fall has a short accelerating part, an aerodynamic flutter, and
  // a slower final turn flat to the water. Current takes over at contact.
  function drift(f){
    const list=[];
    const spawn=(birth,n,j,source)=>{
      const a=f.t-birth;
      if(a<0||a>8.8||list.length>=18)return;
      const r=hash(n+4.2),s=hash(n*1.243),z=hash(n+55.27);
      const pressed=!!source;
      const points=m?[[448,612],[280,576],[509,526],[772,478],[371,584],[579,457]]:
        [[1214,288],[1370,133],[1305,189],[1422,185],[1228,346],[1978,122]];
      let [u,v]=points[(j+floor(hash(n+.36)*3))%6];
      if(pressed){
        u=clip(source.x+(r-.5)*(m?121:107),m?112:1159,w-10);
        v=clip(source.y+(s-.4)*97,m?370:25,m?700:480);
        v+=(m?28:23)*ease((birth-source.t)/.15)*cos((birth-source.t-.19)*6.6);
      }
      const across=m?u>830:u>1640;
      const duration=(pressed?1.69:2.65)+s*(pressed?.82:.91)+(across?.56:0);
      const linger=3.6+1.08*r;
      const age=a-duration;
      if(age>linger)return;
      const life=clip(a/duration),p=.54*life+.46*life*life;
      const landX=m?91+z*348:(across?860:666)+z*(across?250:444);
      const landY=m?835+hash(n+12)*155:558+hash(n+12)*79;
      const flutter=sin(p*PI);
      const fall=v+(landY-v)*p;
      const oscillation=sin(a*(3.6+2*r)+s*8)*23+sin(a*2.41+r*13)*43;
      const arc=across?ease(life):.56*life+.44*ease(life);
      let x=u+(landX-u)*arc+(oscillation+f.dx*15)*flutter;
      let y=fall+(15*sin(4.8*a+7*s)+3*f.dy-(across?85:4))*flutter;
      // Preserve a free margin beyond the ink, including the underline.
      if(m)y=max(y,319-171*ease((x-857)/175));
      else {
        const gate=1005+z*74+14*sin(4*a+r*11)-532*ease((y-369)/226);
        x=max(x,gate)+max(0,42-abs(x-gate))**2/168;
      }
      const settled=ease((p-.867)/.133);
      const theta=a*(1.68+r)+z*9+sin(a*3.81)*.79;
      const spin=r+a*(.58+.38*z)+.099*sin(a*4.12);
      const atRest=duration*(1.68+r)+z*9+sin(duration*3.81)*.79;
      const lastTurn=r+duration*(.58+.38*z)+.099*sin(duration*4.12);
      const angle=theta+settled*(Math.round(atRest/(2*PI))*2*PI+.12-theta);
      const turn=spin+settled*(Math.round(lastTurn-.175)+.175-spin);
      const size=(pressed?(m?49:44):(m?42:36))*(.68+.54*r)*(1-.43*settled);
      const alpha=ease(a/.14)*(1-ease((age-1.06)/(linger-1.06)))*(.97-.33*max(0,-f.light));
      if(age>=0){
        if(age<.97&&f.waves.length<4)f.waves.push({x:landX,y:landY,power:.18,age});
        x-=age*(9+14*s);y+=age*(2.4+3*z);
        const offset=waveOffset(f,x,y);x+=offset[0];y+=offset[1]+sin(age*3.91)*1.35;
      }
      list.push({id:n,x,y,age,angle,turn,size,alpha,settled,depth:r<.24?1:0});
    };
    for(const e of events){
      if(e.kind!=='blossom')continue;
      for(let j=0;j<(m?11:9);j++)
        spawn(e.t+.023+j*.072+hash(j*10+e.id)*.055,e.id*100+j+1000,j,e);
    }
    for(let k=max(0,f.k-1);k<=f.k;k++){
      const count=4+floor(hash(k+22)*3);
      for(let j=0;j<count;j++)
        spawn(start(k)+.34+j*.221+.22*hash(k+j+11),k*11+j+1,j);
    }
    return list;
  }
  function airborne(items){
    if(!items.length)return;
    g.save();g.clip(behind,'evenodd');
    for(const {x,y,angle,turn,size,alpha,depth,settled} of items){
      if(settled){
        g.save();g.translate(x-2,y+3);g.scale(.93,-.62);
        floating(0,0,size,angle,turn,1,.28*alpha*settled);g.restore();
      }
      floating(x,y,size,angle,turn,depth,alpha);
    }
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
    const {t,p,phase:flow,stone:force,dx,dy}=f;
    for(let i=0;i<128;i++){
      const a=i*.51,b=i*.84, s=1.14*t+.26*sin(t*.639+a);
      const q=(3.25+4.6*p)*(1+.24*sin(a+.813*t));
      motions[4*i]=q*(sin(s+a)+.41*sin(1.78*t-b))+sin(flow*.69)*4.6+(7+3*cos(a))*force-5*dx;
      motions[4*i+1]=q*(.84*cos(1.25*t-a)+.41*sin(b+t*.78))+sin(flow*.73)*4.4+(4+3*sin(b))*force-4.6*dy;
      motions[4*i+2]=(2.16+3.6*p)*(sin(t*1.39+.5*b)+.37*cos(2.14*t+a))-cos(flow*.77)*5-(5+sin(b))*force-3.2*dx;
      motions[4*i+3]=(2.4+2.85*p)*cos(t*.837+b+.44*sin(t))+cos(flow*.70)*3+(4.8+cos(a))*force+2*dy;
    }
  }
  const motion=(i,r)=>motions[i]+r*(motions[i+4]-motions[i]);
  function receiver(step){
    // Project a common canopy onto four differently tilted receivers. Fold
    // its coordinates along the stone lip, spine and cream page block.
    const left=m?0:517,top=by-5,W=ceil((w-left)/step),H=ceil((h-top)/(step*.71));
    const ctx=surface(W,H),im=ctx.createImageData(W,H),out=im.data,table=[];
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const X=left+(x+.5)*(w-left)/W,Y=top+(y+.5)*(h-top)/H;
      const u=X-bx,v=Y-bb;
      let kind=0,U=u,V=v,level=0;
      if(onBook(X,Y)){
        kind=1;const side=max(0,X-br+(m?24:18));
        level=ease((bb-Y-8)/36)*ease((Y-by+3)/20)*ease((X-bx+5)/12)*ease((br+3-X)/10)*(.79+.18*sin(.06*u));
        U=.84*u-.38*v+side*.9;V=v-.08*u+side*.51;
      }else if(X>=br&&Y>rockY(X)&&Y<bb+.037*(X-br)){
        kind=2;
        U=.86*u-.28*v;V=v*1.27-.36*u+47*sin(u*.019)+16*sin(v*.032);
        level=.74*ease((Y-rockY(X))/35)*ease((X-br-5)/41);
      }else if(X<=ww&&Y>=wy&&Y<=shore(X)){
        kind=3;level=.47*ease((Y-wy-14)/79)*ease((u+(m?500:960))/392);
        U=.64*u-.22*v;V=3.26*v-.081*u;
      }else if(X<ww&&Y>=shore(X)||X>=ww&&Y>bb-6){
        U=.73*u+.43*v;V=3.25*v-.23*u+10*sin(.027*u);
        level=ease((Y-shore(X)+8)/31);
        const contact=ease((u+34)/38)*ease((br+75-X)/53);
        level*=1-contact*(1-ease((v-6)/28));
        if(X>=br)level*=ease((v-.037*(X-br))/17);
      }
      if(level<=.002)continue;
      const pos=61+U*.017+V*.009+.41*sin(U*.009);
      table.push(4*(y*W+x),X,Y,247+U*.134,243+V*.139,level,kind,(pos|0)*4,pos-floor(pos));
    }
    const points=new Float32Array(table);
    return f=>{
      const amber=clip(f.sun),shade=clip(-f.sun);
      const energy=f.rise*(.31+.72*amber-.22*shade+.34*f.wind);
      const drive=f.shake.reduce((a,e)=>max(a,ease(e.age/.17)*(1-ease((e.age-.36)/1.25))),0);
      const toss=drive*sin(f.t*4)*5;
      for(let i=0;i<points.length;i+=9){
        const k=points[i],X=points[i+1],Y=points[i+2],u=points[i+3],v=points[i+4];
        const weight=points[i+5],kind=points[i+6],n=points[i+7],d=points[i+8];
        const cloth=kind===1;
        let thrust=0,dx=0,dy=0;
        if(f.stone){
          const rx=(X-f.sx)*.64,ry=Y-f.sy;
          const dist=sqrt(rx*rx+ry*ry);
          const phase=f.age-.0015*dist;
          thrust=phase<=0?0:f.stone*ease(phase/.18)/(1+(dist/232)**2);
          dx=thrust*(13*sin(phase*6.7)+6);dy=thrust*12*sin(phase*4);
        }
        const a=density(near,u+motion(n,d)+dx+toss,v+motion(n+1,d)+dy);
        const b=density(farCanopy,u*.87+motion(n+2,d)-dy*.6,v*.81+motion(n+3,d)+dx*.56);
        const shadow=ease((a+.87*b-.14)*1.65);
        const val=weight*((energy+thrust*.93+drive*.29)*(.47-.95*shadow)
                   +thrust*(.21-.49*shadow)+.21*amber-.055*shade);
        const warm=val>0;
        out[k]=warm?(cloth?201:255):(cloth?5:39);
        out[k+1]=warm?(cloth?195:236):(cloth?10:40);
        out[k+2]=warm?(cloth?192:197):(cloth?25:79);
        out[k+3]=warm?min(cloth?33:112,val*(cloth?57:148)):min(124,-val*(cloth?139:143));
      }
      ctx.putImageData(im,0,0);g.drawImage(ctx.canvas,left,top,w-left,h-top);
    };
  }
  const detailShade=receiver(m?5.5:6.65),softShade=receiver(m?8:9.5);

  // Keep the cover rigid. A slit in the moving canopy reaches the weave,
  // the stamped letters and the vertical fore-edge at the same incidence.
  function gild(f){
    const W=br-bx,H=bb-by;
    const free=(.5+.5*sin(f.t*.81-.96));
    const phase=f.book?f.flash:free;
    const z=fw*(phase*1.36-.19);
    const center=fx-bx+z+.24*(fy-by+fh*.38);
    const gain=f.book?f.book*(m?1:.88):.28*clip(f.sun)*f.rise;
    if(gain<.006)return;
    const slit=(x,width,values)=>{
      const grad=g.createLinearGradient(x-width,0,x+width,.48*width);
      values.forEach(([v,c])=>grad.addColorStop(v,c));
      g.fillStyle=grad;
    };
    // The fixed binding can receive the same narrow slit directly. Keep
    // only the small foil mask offscreen, avoiding a full binding copy.
    g.save();g.globalAlpha=gain;g.clip(binding);g.translate(bx,by);
    slit(center,m?82:72,[[0,'transparent'],[.24,'rgba(2,7,24,.42)'],[.36,'rgba(3,8,24,.22)'],
      [.50,'rgba(246,225,189,.19)'],[.65,'rgba(225,208,176,.088)'],[1,'transparent']]);
    g.fillRect(0,0,W,H);
    glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);
    glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';
    const ref=z+.24*fh*.38,rad=fw*(m?.338:.31);
    const sheen=glint.createLinearGradient(ref-rad,0,ref+rad,.48*rad);
    for(const [u,tint] of [[0,'transparent'],[.19,'#ab6931'],[.31,'#b67934'],[.48,'#fff0b6'],
       [.58,'#fffef0'],[.68,'#fff6c8'],[.85,'rgba(255,244,183,.32)'],[1,'transparent']])sheen.addColorStop(u,tint);
    glint.fillStyle=sheen;glint.fillRect(0,0,fw,fh);
    g.drawImage(glint.canvas,fx-bx,fy-by);
    g.restore();
  }
  function typography(f){
    g.drawImage(print.canvas,ix,iy);
    for(const [i,v] of f.type){
      const mat=i<14?black:burnish;
      g.globalAlpha=v*(m?.995:.91);
      const [x,y,r,b]=i===letters.length?line:letters[i];
      g.drawImage(mat,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  function draw(t,q=1){
    if(!t&&!events.length){g.drawImage(photo,0,0);return;}
    const f=air(t),items=drift(f);
    skyLight(f);
    branches(f);
    // Use the lighter ripple and dapple grids during overlapping taps as
    // well as dense falls. Keep every input, its timing and the full print.
    const burst=events.length>=3&&t-events[events.length-3].t<.74;
    if(burst||f.waves.length+f.shake.length>3||items.length>=16)q=min(q,.63);
    river(f,q);
    (q<.7?softShade:detailShade)(f);
    flowers(f);
    airborne(items);
    gild(f);
    typography(f);
    if(t<.34){
      g.globalAlpha=1-ease(t/.34);g.drawImage(photo,0,0);g.globalAlpha=1;
    }
  }
  return {draw,layers,w,h,tap,brush,clear};
}

  async function samplingImage(small){
    const img=new Image();
    img.src='data:image/webp;base64,'+(small?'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':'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');
    await img.decode();
    return img;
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
      const path='still/bohumnote-hero-'+(small?'m':'pc')+'-20261123';
      const image=section.querySelector('picture img');
      async function still(){
        // A responsive picture may have selected the 560 or 760 pixel
        // resource. Reuse its decoded pixels instead of downloading twice.
        if(image){
          await image.decode();
          const chosen=image.currentSrc;
          if(chosen&&chosen.split('?')[0].replace(/-(560|760)\.webp$/,'.webp')===new URL(path+'.webp',base).href)return image;
        }
        return load(path+'.webp');
      }
      const plates=await Promise.all([still(),load('detail-'+k+'.webp')]);
      if(id!==ticket)return;
      const sample=await samplingImage(small);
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[442,577]:[1284,207]));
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
