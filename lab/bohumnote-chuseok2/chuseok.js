/* 보험노트 | 추석 실사 · 달빛 아래 억새와 밤바람 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,219,1157,287],"type":[0,0,648,161],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"line":[711,495,1200,506],"foil":[1424,283,656,0,200,112,222,124],"outdoor":[1857,0,315,486],"back":139,"moon":[2044.5,95.2,32.7],"cake":[1814,388,236,82],"cut":"M1857 0H2172V477H2078V416H2042Q2027 384 1985 384Q1958 384 1935 411L1924 411Q1903 377 1857 387Z","cover":"M1349 610 Q1349 609 1350 601 L1419.4 183 Q1420 178 1428 178 L1669 179 L1673 177 H1685 L1688 179.2 L1703 179.4 Q1721 181 1719 199 L1666 606 Q1664 628 1644 628 L1629 627 L1626 632 L1612 630 L1610 627 L1354 612Z","book":"M1349 612 L1419 182 Q1420 176 1434 177 L1705 179 Q1740 192 1739 209 L1687 611 Q1683 638 1664 634 L1361 623Z","board":[1344,154,401,488,1420,178,0.166,299],"reeds":[{"join":[2016,344],"stem":[2058,405,2081,474,6],"tile":[1860,269,173,95,0,169,144,79]},{"join":[2096,339],"stem":[2130,401,2155,497,5.4],"tile":[1948,218,167,140,152,169,139,116]},{"join":[2214,297],"stem":[2266,376,2291,480,5],"tile":[2034,188,198,125,299,169,164,104]},{"join":[2256,236],"stem":[2313,338,2356,486,5],"tile":[2096,138,176,121,471,169,146,100]}],"fog":[864,0,145,160]};
const mobile={"w":1122,"h":1192,"ink":[40,49,737,402],"type":[0,0,413,225],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"line":[40,442,575,451],"foil":[148,658,421,0,235,127,261,141],"outdoor":[865,0,257,872],"back":313,"moon":[995,226,63.4],"cake":[531,777,267,94],"cut":"M865 0H1122V871H865Z","cover":"M71.4 1046L147.4 553Q149 540 165 540.3L431 540.6L434 538.5L449 538.4L452 540.7L465 541Q489 542 486.7 567L430.5 1038Q428 1066 403 1065L386 1064L382 1068L369 1067L367 1062L80 1048Z","book":"M71 1046L147 551Q149 539 163 540H467Q487 540 502 560L509 577L452 1044Q450 1075 417 1074L87 1059Z","board":[63,503,451,583,149,540,0.153,338],"reeds":[{"join":[975,683],"stem":[1030,782,1052,871,6.1],"tile":[782,575,206,124,790,0,179,108]},{"join":[1059,649],"stem":[1094,731,1114,871,5],"tile":[863,495,210,172,0,265,183,150]},{"join":[1105,557],"stem":[1144,662,1166,871,4.6],"tile":[900,411,221,167,191,265,192,145]},{"join":[1145,464],"stem":[1205,571,1239,871,4.5],"tile":[965,320,201,160,391,265,175,139]}],"fog":[664,0,118,257]};
// Coordinates are in the two still masters, never CSS pixels.
function compose(c,photo,detail){
  const {w,h,letters,parts,line,reeds,back,cake}=c,m=h>w;
  const {min,max,ceil,floor,sin,cos,hypot,exp,abs,sqrt,PI}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const hash=n=>{const p=sin(32.561*n+21.05)*64438.1;return p-floor(p);};
  function surface(w,h){
    const el=document.createElement('canvas');el.width=w;el.height=h;
    return el.getContext('2d');
  }
  const [X,Y,W,H]=c.outdoor,[mx,my,r]=c.moon,[cx,cy,cw,ch]=cake;
  const [ix,iy,iw,ih]=c.ink,[fx,fy,fs,ft,sw,sh,fw,fh]=c.foil;
  const [bx,by,bw,bh,spine,top,slope,boardWidth]=c.board;
  const windowPath=new Path2D(c.cut),cover=new Path2D(c.cover),book=new Path2D(c.book);
  const g=surface(w,h),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  g.drawImage(photo,0,0);
  const inBox=(x,y,box,p=0)=>x>=box[0]-p&&y>=box[1]-p&&x<box[2]+p&&y<box[3]+p;
  function stamp([u,v,a,b],width,height,color){
    const s=surface(width,height);
    s.drawImage(detail,u,v,a,b,0,0,width,height);
    if(color){s.globalCompositeOperation='source-in';s.fillStyle=color;s.fillRect(0,0,width,height);}
    return s.canvas;
  }
  const events=[],trail=[];
  let prev=null;
  function clear(){events.length=trail.length=0;prev=null;for(const item of litObjects)item.last=-1;}
  function hit(x,y){
    for(let i=letters.length-1;i>=0;i--)
      if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:20};
    if(hypot(x-mx,y-my)<r*(m?1.49:1.52))return {kind:'moon'};
    if(g.isPointInPath(book,x,y))return {kind:'book'};
    if(x>cx-cw*.08&&x<cx+cw*1.08&&y>cy-12&&y<cy+ch*1.34)return {kind:'songpyeon'};
    if(x>X-8&&y>back-6&&y<H-6&&g.isPointInPath(windowPath,x,y))return {kind:'reed'};
    return {kind:'floor'};
  }
  function tap(t,x,y){
    const e={...hit(x,y),t,x,y};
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
  // Uneven fronts with a short attack and a long relaxation. All four
  // stems sample this field with their own travel time and elastic delay.
  const start=n=>n*6.24+(n?(hash(n+6)-.5)*2.65:0);
  function breeze(t){
    let k=floor(t/6.24);
    if(t<start(k))k--;else if(t>=start(k+1))k++;
    const a=t-start(k),d=k?1.05+.46*hash(k+11):.91;
    const peak=ease(a/d)*(1-ease((a-d)/(1.85+.82*hash(k+25))));
    return (k?.69+.46*hash(k+38):1.07)*peak;
  }
  function air(t){
    const f={t,wind:breeze(t),touch:[],type:[],steam:[],book:0,flash:0,moon:0,floor:0,dx:0,dy:0,px:0,py:0};
    for(let i=trail.length-1;i>=0;i--){
      const e=trail[i],a=t-e.t;
      if(a>1.74){trail.splice(i,1);continue;}
      const v=.46*ease(a/.14)*exp(-3.4*a);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=events.length-1;n>=0;n--){
      const e=events[n],dt=t-e.t,{kind,i}=e;
      if(dt>4.1){events.splice(n,1);continue;}
      if(dt<0)continue;
      const a=dt/(m?1.16:1);
      const heat=(on,hold,end)=>ease(a/on)*(1-ease((a-hold)/(end-hold)));
      if(kind==='letter'&&a<1.28)f.type.push([i,heat(.14,.42,1.28)]);
      if(kind==='book'){
        const v=heat(.36,.49,1.39);
        if(v>f.book){f.book=v;f.flash=a;}
      }
      if(kind==='songpyeon'&&dt<3.6&&f.steam.length<2)f.steam.push(dt);
      if(kind==='moon')f.moon=max(f.moon,heat(.41,.79,2.83));
      if(kind==='floor'&&heat(.28,.53,2.18)>f.floor){
        f.floor=heat(.28,.53,2.18);f.px=e.x;f.py=e.y;
      }
      if((kind==='reed'||kind==='floor'||kind==='moon')&&a<3.25&&f.touch.length<6)f.touch.push({...e,a});
    }
    return f;
  }

  const stalks=reeds.map(({join:[x,y],stem:[u,v,l,b,s],tile:[a,d,width,height,...sample]},i)=>{
    const tuft=stamp(sample,width,height);
    return {x,y,u,v,l,b,s,tuft,ox:a-x,oy:d-y,
      tipX:x-(m?103:83),tipY:y-(m?84:65),i};
  });
  // The foot stays planted. The control point moves less than the shoulder.
  // The weighted flower lags the stalk, then overshoots as the wind lifts.
  function pose(z,f){
    const {i,tipX,tipY}=z,{t,dx,dy}=f,lag=[.36,.21,.088,0][i];
    const u=t-lag,period=1.76+i*.173,phase=i*1.37;
    const gust=breeze(u),late=breeze(u-.19);
    const slow=sin(period*u+phase+.38*sin(t*.57))*.49+.27*sin(u*3.02-phase)+.38*sin(u*.92+.77*i);
    const swing=ease(t/.86)*slow;
    let lean=0,toss=0;
    for(const e of f.touch){
      const focus=e.kind==='reed',dist=hypot(tipX-e.x,tipY-e.y);
      const near=focus?1/(1+(dist/(m?103:78))**2):0;
      const a=e.a-(focus?min(.54,dist/(m?520:410)):.073*(3-i));
      const power=focus?.55+near*.85:e.kind==='floor'?.58:.27;
      const push=ease(a/.47)*(1-ease((a-.51)/1.43));
      const tail=ease((a-1.04)/.77)*(1-ease((a-1.81)/1.17));
      lean=max(lean,power*push);toss=max(toss,power*tail);
    }
    const height=z.b-z.y, travel=m?[33,53,56,47][i]:[28,37,40,37][i];
    const p=gust*.77+swing*.67-.26*dx+.17*dy;
    const storm=(m?1.60:1.85)*(lean-.31*toss);
    const bend=travel*(p+storm*(1-.36*gust));
    const d=clip(bend/height,-.24,.55);
    const tx=height*sin(d),ty=height*(1-cos(d))+(z.l-z.x)*sin(d)*.77;
    const force=.8*p+.34*(late-gust)+storm*(1-.38*gust);
    const turn=clip(force*(m?.245:.285)+.063*ease(t/.66)*sin(u*2.62+phase-.7),-.23,.54);
    return {x:z.x-tx,y:z.y+ty,a:-turn,fold:.05*(late-gust)+.012*sin(t*3.43+phase)*ease(t/.7),
      u:z.u-.32*tx,v:z.v+.12*ty,force};
  }
  const branches=surface(ceil(W*.63),ceil((H-back)*.63));
  function grass(s,f,q){
    const a=branches,ps=stalks.map(z=>pose(z,f));
    a.setTransform(1,0,0,1,0,0);a.clearRect(0,0,a.canvas.width,a.canvas.height);
    a.scale(a.canvas.width/W,a.canvas.height/(H-back));a.translate(-X,-back);
    a.lineCap='round';
    for(const z of stalks){
      const {x,y,u,v}=ps[z.i];
      a.beginPath();a.moveTo(z.l,z.b);a.quadraticCurveTo(u,v,x,y);
      const shade=a.createLinearGradient(x,y,z.l,z.b);
      shade.addColorStop(0,'#a98360');shade.addColorStop(.46,'#645137');shade.addColorStop(1,'rgba(56,42,26,.23)');
      a.strokeStyle=shade;
      a.globalAlpha=m?.47:.31;a.lineWidth=z.s*.75;a.stroke();
      a.globalAlpha=.122;a.lineWidth=z.s*1.37;a.stroke();
      if(q>.65){a.globalAlpha=.06;a.lineWidth=z.s*2.25;a.stroke();}
    }
    s.drawImage(a.canvas,X,back,W,H-back);
    for(const z of stalks){
      const {x,y,a,fold,force}=ps[z.i];
      s.save();s.translate(x,y);s.rotate(a);
      s.transform(1,fold,0,1-.06*force,0,0);
      s.drawImage(z.tuft,z.ox,z.oy);
      const light=.092*f.light+.25*f.moon+.12*f.floor+.064*max(0,force);
      if(light>.003){
        s.globalCompositeOperation='lighter';s.globalAlpha=light;
        s.drawImage(z.tuft,z.ox,z.oy);
      }
      s.restore();
    }
  }

  // Two thin, irregular layers of cirrus drift across the disc. The light
  // received inside is calculated from the optical depth over the moon.
  const night=surface(W,H);
  night.drawImage(photo,X,0,W,H,0,0,W,H);
  const field=stamp(c.fog,W,H-back);
  const edge=field.getContext('2d');
  const horizon=edge.createLinearGradient(0,0,0,10);
  horizon.addColorStop(0,'transparent');horizon.addColorStop(1,'black');
  edge.globalCompositeOperation='destination-in';edge.fillStyle=horizon;edge.fillRect(0,0,W,H-back);
  night.drawImage(field,0,back);
  const windowRect=new Path2D();windowRect.rect(X,0,W,H);
  function mist(seed){
    const size=768,rows=78,s=surface(size,rows),im=s.createImageData(size,rows),d=im.data;
    const rand=Float32Array.from({length:4096},(_,i)=>hash(i+seed)-.5);
    const noise=(x,y)=>{
      let l=floor(x),j=floor(y),u=ease(x-l),v=ease(y-j);
      const at=k=>rand[(k*256+(l&255))&4095]*(1-u)+rand[(k*256+((l+1)&255))&4095]*u;
      return at(j)*(1-v)+at(j+1)*v;
    };
    const depth=new Float32Array(size);
    for(let x=0;x<size;x++){
      const offset=21*noise(x/96,4)+5*noise(x/32,7);
      for(let y=0;y<rows;y++){
        const i=(y*size+x)*4;
        const v=y-39+offset+2.6*noise(x/12,y/9);
        const a=noise(x/96,v/14),b=noise(x/32,v/6.7+a*.56);
        const n=noise(x/12,v/3.5-b*.8),z=noise(x/4,v/1.62+n*.25);
        const fog=ease(.36+1.19*a+.63*b+.43*n+.22*z)*ease((32-abs(v))/19);
        d[i]=149+43*a;d[i+1]=168+31*a;d[i+2]=193+22*a;d[i+3]=fog*99;
        if(abs(y-39)<12)depth[x]+=fog/24;
      }
    }
    // Dissolve the last 128 samples into the lead-in of this layer.
    for(let x=0;x<128;x++){
      const k=ease(x/127);
      depth[x+640]+=k*(depth[x]-depth[x+640]);
      for(let y=0;y<rows;y++){
        const i=(x+y*size)*4;
        for(let j=i;j<i+4;j++)d[j+2560]+=k*(d[j]-d[j+2560]);
      }
    }
    s.putImageData(im,0,0);
    const wind=surface(1024,rows);
    wind.drawImage(s.canvas,576,0,192,rows,0,0,192,rows);
    wind.drawImage(s.canvas,128,0,640,rows,192,0,640,rows);
    wind.drawImage(s.canvas,128,0,192,rows,832,0,192,rows);
    return {map:wind.canvas,depth};
  }
  const veil=mist(712),scud=mist(415);
  // Wide-angle scattering in moist air. The soft shoulder has no stroked
  // circumference. The photographed lunar surface shows through the light.
  function scatter(){
    const rows=ceil((back+64)*.62),cols=ceil(W*.62),a=surface(cols,rows);
    const src=a.createImageData(cols,rows),d=src.data;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=i*W/cols+X-mx,y=j/.62-my,index=(j*cols+i)*4;
      const scale=.98+.05*sin(x*.086+y*.033)+.06*sin(x*.029-y*.072);
      const p=(x*x+y*y)/(r*r),z=max(0,sqrt(p)-.8);
      const light=(.39*exp(-z*1.57)+.24*exp(-.23*p)+.035)*scale*ease((rows-j)/27);
      d[index]=220;d[index+1]=218;d[index+2]=206;d[index+3]=255*light;
    }
    a.putImageData(src,0,0);return a.canvas;
  }
  const bloom=scatter();
  function outside(f,q){
    const airLayers=[];
    const {t,moon,dx,dy}=f;
    const age=t+.75*sin(.44*t)+.39*sin(.25*t);
    const veiling=ease(t/1.83);
    let cloud=0;
    for(let j=0;j<2;j++){
      const {map,depth}=j?scud:veil;
      const z=r/(j?19:16),drift=age*(j?2.57:4.09)+f.wind*.43;
      const origin=(drift+(j?248:37)+.4*moon+640)%640;
      const sample=floor(origin),part=origin-sample;
      const k=j?.5:.82;
      cloud+=k*((1-part)*depth[128+sample]+part*depth[128+(sample+1)%640]);
      const y=my-z*(j?47:34)+z*(1.35*sin(.41*age+j)+.5*dy);
      airLayers.push([map,192+origin+(X-mx)/z,z,y,k*veiling*(1-moon*.99)]);
    }
    const trans=clip(1-1.33*cloud);
    f.light=veiling*(.18+.73*trans+.12*cos(age*.8))+.15*abs(dx);

    lighting(f);
    g.globalCompositeOperation='source-over';
    g.save();g.clip(m?windowRect:windowPath);
    g.drawImage(night.canvas,X,0);
    for(const [map,u,z,y,k] of airLayers){
      g.globalAlpha=k;g.drawImage(map,u,0,W/z,78,X,y,W,z*78);
    }
    g.globalCompositeOperation='screen';
    g.globalAlpha=clip(.058*f.light+(m?.93:.81)*moon+.177*f.floor+.11*abs(dx));
    g.drawImage(bloom,X,0,W,bloom.height/.62);
    g.globalAlpha=1;g.globalCompositeOperation='source-over';
    grass(g,f,q);
    g.restore();
  }

  // Two folds of rising vapour and a fainter, wisp from the far cake.
  // Like the tea, sample a fixed smooth field in the moving air's coordinates.
  const vapor=(()=>{
    let seed=61347,planes;
    function prepare(){
      const a=new Float32Array(4096),b=new Float32Array(4096);
      for(let i=0;i<4096;i++){
        seed=Math.imul(seed,1664525)+1013904223|0;
        a[i]=seed/2147483648;
      }
      for(let i=0;i<4096;i++)b[i]=2*a[i]+a[(i&4032)|((i+1)&63)]+a[(i&4032)|((i-1)&63)];
      for(let i=0;i<4096;i++)a[i]=(2*b[i]+b[(i+64)&4095]+b[(i-64)&4095])/7;
      function air(x,y){
        const u=floor(x),v=floor(y),p=x-u,q=y-v,i=u&63,j=(u+1)&63,k=(v&63)*64,l=((v+1)&63)*64;
        return (a[k+i]*(1-p)+a[k+j]*p)*(1-q)+(a[l+i]*(1-p)+a[l+j]*p)*q;
      }
      function sheet(W,H){
        const g=surface(W,H),frame=g.createImageData(W,H),d=frame.data;
        for(let i=0;i<d.length;i+=4){d[i]=255;d[i+1]=246;d[i+2]=224;}
        return (ctx,[x,y,w,h],t,wind)=>{
          const gain=ease(t/.19)*ease((3.6-t)/.65)*(m?1.47:1.1),lift=t*.63,drift=clip(wind,-1,1)*.22-.03;
          for(let j=0;j<H;j++){
            const v=1-(j+.5)/H,offset=lift-v,front=offset+.31;
            const alpha=gain*ease(front/.33)*ease((1.56-offset)/1.02)*ease((1-v)/.65)*ease(v/.17);
            const shift=v*(drift+.21*air(6+offset*3,2+v*4)),eddy=.052+.17*v;
            const spread=.024+.051*v,len=v*6.5-lift*5.3;
            const left=-.21+.044*sin(13*offset+.2)+.04*air(29,len);
            const mid=.006+.059*sin(10*offset+2)+.055*air(48,len),right=.22+.04*sin(12*offset+.77)+.06*air(37,len);
            for(let i=0;i<W;i++){
              const X=(i+.5)/W-.5,u=X-shift,p=(j*W+i)*4+3;
              if(alpha<.003){d[p]=0;continue;}
              const n=air(7+u*10,len),q=air(2+u*19-1.4*n,len*1.96+.5*n);
              const r=air(18+u*37+q,len*3.63+.5*n);
              const U=u+eddy*(n+.51*q+.21*r),a=(U-left-.048*n)/spread,b=(U-mid+.056*q)/spread,c=(U-right-.032*n)/(spread*.94);
              const folds=1/(1+a*a)+.8/(1+b*b)+.62/(1+c*c);
              const density=(194*folds+12/(1+16*u*u))*alpha*clip(.98+.51*n+.43*q+.3*r,.12,1.64)*ease((.49-abs(X))/.15);
              d[p]=density/(1+density/218);
            }
          }
          g.putImageData(frame,0,0);
          ctx.drawImage(g.canvas,x,y-.77*w,w,.77*w+.42*h);
        };
      }
      return [sheet(57,52),sheet(88,80)];
    }
    return (ctx,box,age,wind=0,quality=1)=>{
      if(age<=0||age>=3.6)return;
      if(!planes)planes=prepare();
      planes[quality<.7?0:1](ctx,box,age,wind);
    };
  })();

  // Cache small patches of the actual floor, binding, plate and wood.
  // The returned light inherits their grain and falls off before the joins.
  function patch([x,y,a,b],amount,mask,pad=.17){
    const s=surface(a,b);
    s.drawImage(photo,x,y,a,b,0,0,a,b);
    const restore=s.canvas;
    const e=surface(a,b);
    e.save();
    if(mask){e.translate(-x,-y);e.clip(new Path2D(mask));e.translate(x,y);}
    e.drawImage(restore,0,0);e.restore();
    e.globalCompositeOperation='destination-in';
    for(const [u,v] of [[a,0],[0,b]]){
      const plank=pad>.36&&y>(m?855:560);
      const grad=e.createLinearGradient(0,0,u,v||(plank?a*.33:0));
      grad.addColorStop(0,'transparent');grad.addColorStop(pad,'black');
      grad.addColorStop(1-pad,'black');grad.addColorStop(1,plank&&u&&x+a===w?'#000':'transparent');
      e.fillStyle=grad;e.fillRect(0,0,a,b);
    }
    return {x,y,a,b,amount,lit:e.canvas,restore};
  }
  const lantern=m?[
    patch([18,452,523,87],1,null,.43),patch([548,293,267,434],.82,null,.43),patch([8,754,66,366],.77,null,.43)
  ]:[
    patch([1219,4,123,545],1,null,.43),patch([67,8,1126,209],.81,null,.43),patch([223,508,985,73],.84,null,.43)
  ];
  const floorLight=m?[patch([866,874,256,318],.41,null,.42),patch([123,1093,655,99],.23,null,.38)]:
    [patch([1757,655,415,69],.32,null,.39),patch([723,584,616,140],.24,null,.42)];
  const surfaces=m?[
    patch([418,548,90,538],.26,'M484 554 Q507 565 502 586 L448 1043 Q445 1068 407 1066 Q428 1064 431 1038 L486 570Z',.078),
    patch([474,866,408,82],.33,'M481 892 L506 890 L558 884 L783 878 Q863 884 864 908 Q860 927 793 930 Q570 949 470 919Z'),
    patch([518,766,304,111],.21,'M532 831 C560 822 561 777 604 777 Q627 777 654 810 L643 819 Q608 782 552 829Z M663 813 Q731 734 790 825 L778 826 Q723 764 663 822Z M656 869 Q727 766 793 841 L777 855 Q733 789 663 869Z M552 854 Q611 786 680 833 L659 847 Q615 807 552 861Z',.12)
  ]:[
    patch([1644,184,103,457],.23,'M1717 189 Q1737 196 1734 213 L1682 610 Q1679 635 1644 629 Q1664 628 1666 606 L1719 200Z',.085),
    patch([1752,467,396,70],.29,'M1753 490 Q1776 479 1819 479L2055 473Q2122 481 2122 494Q2122 512 2001 514Q1789 516 1751 497Z'),
    patch([1790,379,289,98],.19,'M1813 435 Q1868 346 1924 418 L1911 422 Q1868 372 1820 436Z M1930 419 Q1991 353 2042 430 L2032 432 Q1999 378 1931 424Z M1837 458 Q1893 380 1947 437 L1940 448 Q1901 401 1846 458Z M1932 464 Q1989 377 2048 445 L2034 453 Q1995 394 1941 465Z',.13)
  ];
  // Exposed plank on the far side of the soban. Foreground occlusions
  // are excluded; the attachment shadows never translate or brighten.
  if(!m)floorLight.push(patch([1843,539,329,87],.32,'M1853 547 H1869L1876 601H1851Z M1913 548 L2004 546 L2009 601 L1909 604Z M2042 543L2050 541 L2063 605 L2042 606Z M2102 541L2124 523 H2172 V614H2096Z'));
  const litObjects=[...surfaces,...floorLight,...lantern];
  // Reuse constant exposures; only invalidate regions reached by foreground
  // gestures. An eight-bit alpha step is below the WebP quantization error.
  const intensity=(ref,value,force,soft)=>{
    const a=Math.round(255*clip(value));
    if(!force&&a===ref.last)return;
    const {x,y,lit,restore}=ref;
    ref.last=a;g.globalCompositeOperation='source-over';g.globalAlpha=1;
    g.drawImage(restore,x,y);
    if(a>0){
      g.globalAlpha=a/255;g.globalCompositeOperation=soft?'screen':'lighter';
      g.drawImage(lit,x,y);
    }
  };
  function lighting(f){
    const lamp=ease(f.t/1.74)*(.011+.005*sin(f.t*.87)+.004*sin(f.t*1.56+.8)+.004*f.wind);
    for(const ref of litObjects){
      const {x,y,a,b,lit,amount}=ref;
      const d=hypot(f.px-x-a/2,f.py-y-b/2);
      let alpha;
      if(lantern.includes(ref))alpha=amount*(lamp+.013*abs(f.dx)+f.floor*(.004+.055/(1+(d/324)**2)));
      else alpha=amount*(f.light*.206+f.moon*(m?1.18:1.02)+f.floor*(.34+1/(1+(d/387)**2))+.15*abs(f.dx));
      const paper=ref===surfaces[0],front=ref===surfaces[1]||ref===surfaces[2];
      const touched=opened&&paper||steam&&(front||lantern.includes(ref));
      const affected=front||opened&&lantern.includes(ref);
      const soft=front||paper;
      intensity(ref,soft?alpha*(paper?2.2:1.44):alpha,affected||touched,soft);
    }
    g.globalAlpha=1;
  }
  const plate=stamp([fs,ft,sw,sh],fw,fh),flash=surface(fw,fh),cloth=surface(bw,bh);
  cloth.translate(-bx,-by);cloth.clip(cover);cloth.drawImage(photo,0,0);
  const closed=surface(bw,bh);closed.drawImage(photo,bx,by,bw,bh,0,0,bw,bh);
  const paper=surface(bw,bh);
  // Only the cloth follows the shape of the elastic. The unbound page
  // block is slightly inset along its foot, overlapping the real paper at
  // its outer edge so the old binding cannot show through the seam.
  paper.translate(-bx,-by);
  paper.fillStyle='#171419';paper.fill(cover);
  const leaf=new Path2D(m?
    'M79 1045L157 548H471Q490 549 488.8 571L432.7 1037Q429 1063 404 1062Z':
    'M1356 610L1423 183L1706 184Q1721 185 1721 200L1668 605Q1665 627 1643 625Z');
  const ivory=paper.createLinearGradient(bx,by+bh,bx+bw,by+bh);
  ivory.addColorStop(0,'#151518');ivory.addColorStop(.29,'#64503d');
  ivory.addColorStop(.81,'#c59b72');ivory.addColorStop(1,'#f8daba');
  paper.fillStyle=ivory;paper.fill(leaf);
  const pageShade=paper.createLinearGradient(0,m?1045:610,0,m?1064:627);
  pageShade.addColorStop(0,'rgba(61,28,10,0)');
  pageShade.addColorStop(.7,'rgba(61,28,10,.12)');
  pageShade.addColorStop(1,'rgba(61,28,10,.42)');
  paper.fillStyle=pageShade;paper.fill(leaf);
  function open(f){
    const rise=f.book*(m?19:10.5),p=rise/boardWidth;
    g.save();
    g.globalAlpha=ease(f.book/.22);g.drawImage(paper.canvas,bx,by);
    g.globalAlpha=1;
    g.translate(spine,top);
    g.transform(1-.41*p,-p,-slope*.41*p,1-slope*p,0,0);
    g.translate(-spine,-top);
    g.drawImage(cloth.canvas,bx,by);
    g.globalAlpha=(m?.35:.26)*f.book;
    g.globalCompositeOperation='lighter';g.drawImage(cloth.canvas,bx,by);
    g.globalCompositeOperation='source-over';
    const x=fw*(-.17+1.48*ease(f.flash/.96));
    const shine=flash.createLinearGradient(x-69,0,x+55,47);
    shine.addColorStop(0,'#a56d28');shine.addColorStop(.19,'#c88a31');
    shine.addColorStop(.48,'#fff6ab');shine.addColorStop(.62,'#fffef3');
    shine.addColorStop(.95,'#d0a04b');shine.addColorStop(1,'#c69032');
    flash.globalCompositeOperation='source-over';flash.clearRect(0,0,fw,fh);
    flash.drawImage(plate,0,0);flash.globalCompositeOperation='source-in';
    flash.fillStyle=shine;flash.fillRect(0,0,fw,fh);
    g.globalAlpha=(m?.98:.89)*f.book;g.drawImage(flash.canvas,fx,fy);
    g.restore();
  }
  const black=stamp(c.type,iw,ih,'#000002'),ochre=stamp(c.type,iw,ih,'#381404');
  let printed=[],opened=false,steam=false;
  function reset(){
    if(opened)g.drawImage(closed.canvas,bx,by);
    if(steam){
      const a=floor(cy-.77*cw)-3,b=ceil(.77*cw+.42*ch)+8;
      g.drawImage(photo,cx-2,a,cw+4,b,cx-2,a,cw+4,b);
    }
    for(const [l,t,u,v] of printed)g.drawImage(photo,l,t,u-l,v-t,l,t,u-l,v-t);
    printed=[];
  }
  function draw(t,q=1){
    const f=air(t);
    reset();outside(f,q);
    g.globalCompositeOperation='source-over';
    opened=f.book>0;steam=f.steam.length>0;
    if(opened)open(f);
    for(const age of f.steam)vapor(g,cake,age,-.21-f.wind*.59+.52*f.dx,q);
    for(const [i,k] of f.type){
      g.globalAlpha=k*(m?1:.93);
      for(const b of (parts[i]||[i===20?line:letters[i]])){
        const [l,t,r,d]=b;
        g.drawImage(i<14?black:ochre,l-ix,t-iy,r-l,d-t,l,t,r-l,d-t);
        printed.push(b);
      }
    }
    g.globalAlpha=1;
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[995,226]:[2044,95]));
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
