/* 보험노트 | 간병 · 두 잔의 유자차 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

  const pc={"w":2172,"h":724,"lamp":[1423,25,332,362],"tie":[1224,191],"horizon":266,"air":[814,3,742,508],"ink":[77,83,1029,319],"underline":[614,311,1014,319],"letters":[[78,86,162,164],[166,83,245,172],[254,84,338,172],[363,84,439,172],[448,85,532,172],[535,84,623,172],[623,91,705,163],[711,143,731,176],[80,206,162,295],[161,206,240,294],[247,206,322,295],[351,206,422,295],[432,206,508,295],[513,207,592,295],[612,206,688,295],[692,206,768,295],[773,206,853,294],[858,208,926,295],[936,208,1013,295],[1011,272,1028,290]],"book":[1544,262,2000,682],"stamp":[1696,350,1884,442],"spine":[1675,264,1981,277,1995,292,1999,332,1905,646,1883,669,1842,681,1561,645,1544,623,1549,598,1668,280],"pen":[358,462,704,613],"tip":[360,611,683,482],"hem":221,"knit":[1854,257,350,343],"fold":[[158,186],[126,228],[116,241],[105,251],[101,261],[96,271],[92,283],[90,292],[86,305],[83,317],[80,328],[79,335],[77,340],[78,343],[76,341],[76,337],[78,333],[78,331],[79,329],[79,326],[79,323],[78,322],[77,320],[75,318],[73,317],[68,314],[62,312],[56,310],[48,309],[41,307]],"cups":[{"x":1014,"y":472,"rx":116.1,"ry":43.6,"foot":633,"box":[877,403,342,233],"dish":[834,522,359,163],"lip":452,"back":[887,404],"tea":[895,426],"front":[877,435]},{"x":1384,"y":389,"rx":95.08,"ry":33.8,"foot":526,"box":[1209,333,288,196],"dish":[1234,433,300,136],"lip":374,"back":[1279,333],"tea":[1287,353],"front":[1209,360]}],"masks":{"type":[0,952,236,77,83,952,236],"book":[240,456,420,1544,262,456,420],"pen":[664,346,151,358,462,346,151],"stamp":[819,188,92,1696,350,188,92],"shade":[915,332,196,1423,25,332,196]},"sprites":{"knit":[0,0,350,343],"front0":[356,0,342,200],"front1":[0,349,288,169],"back0":[294,349,254,96],"tea0":[554,349,238,92],"back1":[0,524,212,81],"yuzu":[218,524,154,77],"tea1":[378,524,196,73]}};
  const mobile={"w":1122,"h":1402,"lamp":[699,235,373,482],"tie":[407,601],"horizon":644,"air":[12,463,749,519],"ink":[62,50,799,452],"underline":[63,443,596,451],"letters":[[64,55,163,143],[168,50,259,153],[266,52,361,153],[386,52,473,154],[481,54,575,154],[579,52,677,154],[677,61,768,142],[774,120,798,159],[68,185,164,287],[163,185,255,286],[263,186,351,287],[385,186,469,287],[482,186,570,287],[576,187,670,286],[64,318,162,423],[166,319,264,424],[271,317,373,423],[378,319,464,424],[478,319,575,424],[575,397,598,420]],"book":[417,927,905,1367],"stamp":[579,1016,781,1119],"spine":[591,927,886,943,901,960,903,998,813,1326,777,1361,742,1367,432,1326,416,1308,422,1278,553,939],"pen":[71,1147,320,1344],"tip":[72,1342,307,1161],"hem":496,"knit":[752,709,402,335],"fold":[[155,182],[124,221],[114,235],[104,243],[100,252],[95,262],[90,273],[89,282],[86,292],[83,306],[80,315],[78,323],[76,329],[76,334],[76,334],[74,332],[75,328],[76,325],[77,323],[77,321],[78,318],[78,316],[77,314],[76,313],[74,311],[72,310],[68,307],[63,306],[57,304],[50,302],[43,301],[37,299],[33,297],[30,295]],"cups":[{"x":224,"y":873,"rx":119.15,"ry":44.75,"foot":1038,"box":[84,803,351,239],"dish":[40,924,369,167],"lip":852,"back":[94,804],"tea":[102,826],"front":[84,836]},{"x":582,"y":745,"rx":90.3,"ry":32.1,"foot":876,"box":[416,692,273,187],"dish":[440,788,285,129],"lip":730,"back":[482,692],"tea":[489,711],"front":[416,718]}],"masks":{"type":[0,737,402,62,50,737,402],"book":[406,488,440,417,927,488,440],"pen":[850,249,197,71,1147,249,197],"stamp":[1051,202,103,579,1016,202,103],"shade":[1158,373,261,699,235,373,261]},"sprites":{"knit":[0,0,402,335],"front0":[408,0,351,205],"front1":[0,341,273,161],"back0":[279,341,261,98],"tea0":[546,341,244,95],"back1":[0,508,201,78],"yuzu":[207,508,154,77],"tea1":[367,508,186,70]}};
  const {min,max,abs,sin,cos,exp,sqrt,PI,floor,hypot}=Math;
  const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x));
  const mod=(n,d)=>n-d*floor(n/d), pct=x=>100*x+'%';
  // Source pixels and packed mask windows [v, sw, sh, x, y, w, h].
  function surface(w,h) {
    const c=document.createElement('canvas');
    c.width=Math.ceil(w); c.height=Math.ceil(h);
    const g=c.getContext('2d');
    if (!g) throw Error('Canvas 2D unavailable');
    return g;
  }
  function ramp(p,stops) {
    for (const [at,color] of stops) p.addColorStop(at,color);
    return p;
  }
  function glow(stops,side=64) {
    const g=surface(side,side), r=side*.5;
    g.fillStyle=ramp(g.createRadialGradient(r,r,0,r,r,r),stops);
    g.fillRect(0,0,side,side);
    return g.canvas;
  }
  function spot(g,img,x,y,rx,ry,opacity) {
    if (opacity<=.001) return;
    g.globalAlpha=min(1,opacity);
    g.drawImage(img,x-rx,y-ry,rx*2,ry*2);
    g.globalAlpha=1;
  }
  function segment(x,y,x1,y1,x2,y2) {
    const u=x2-x1,v=y2-y1,l=clamp(((x-x1)*u+(y-y1)*v)/(u*u+v*v));
    return hypot(x-x1-l*u,y-y1-l*v);
  }
  function inside(x,y,polygon) {
    let yes=false;
    for (let i=0,j=polygon.length-2;i<polygon.length;j=i,i+=2) {
      const a=polygon[i],b=polygon[i+1],c=polygon[j],d=polygon[j+1];
      if ((b>y)!==(d>y) && x<(c-a)*(y-b)/(d-b)+a) yes=!yes;
    }
    return yes;
  }


  function compose(cfg,desk,paper,atlas) {
    const {w,h,letters,stamp,book,tie:[cx,cy]}=cfg;
    const m=h>w, tau=PI*2, amp=m?1.47:1;
    const layers=[];
    function add(x=0,y=0,width=w,height=h,scale=1) {
      const g=surface(width*scale,height*scale), c=g.canvas;
      Object.assign(c.style,{left:pct(x/w),top:pct(y/h),width:pct(width/w),height:pct(height/h)});
      g.scale(c.width/width,c.height/height);
      layers.push(c);return g;
    }
    function mask(g,key,mode='destination-out',dx=0,dy=0) {
      const [v,a,b,x,y,c,d]=cfg.masks[key];
      // Apply the matte in device coordinates, independent of the local
      // plate origin. All masking passes use axis-aligned scales.
      const tr=g.getTransform();
      g.save();g.resetTransform();
      g.globalCompositeOperation=mode;
      g.drawImage(atlas,0,v,a,b,(x+dx)*tr.a+tr.e,(y+dy)*tr.d+tr.f,c*tr.a,d*tr.d);
      g.restore();
    }
    let taps=[],trail=[];
    const shed=letters.map(()=>-Infinity);
    // Use the decoded atlas directly, also for the many thin strips of wool.
    function tile(g,key,dx,dy,dw,dh) {
      const [x,y,a,b]=cfg.sprites[key];
      g.drawImage(paper,x,y,a,b,dx,dy,dw||a,dh||b);
    }
    const baseLayer=add();baseLayer.drawImage(desk,0,0);
    function patch(x,y,a,b,k=1,display=true){
      const g=display?add(x,y,a,b,k):surface(a*k,b*k);
      g.translate(-x,-y);return g;
    }
    function wipe(g){g.save();g.resetTransform();g.clearRect(0,0,g.canvas.width,g.canvas.height);g.restore();}
    const limit=(v,r)=>r*Math.tanh(v/r);
    const gusts=patch(0,0,w,h,.6);

    const [lx,ly,lw,lh]=cfg.lamp, bulb=lx+lw*.5,hem=cfg.hem;
    const [kx,ky,kw,kh]=cfg.knit;
    const veil=patch(0,0,w,h,.42);
    const wool=patch(max(0,kx),ky-40,min(w,kx+kw)-max(0,kx),kh+73);
    const shine=glow([[0,'#fffae2'],[.36,'#fff0beba'],[.77,'#ffe4a546'],[1,'#ffdf9b00']],144);
    const umber=glow([[0,'#523929d5'],[.49,'#50322a81'],[1,'#50312b00']],128);
    const daylight=glow([[0,'#fffffe'],[.48,'#fffcf8a3'],[1,'#fff8e500']],128);
    const safe=surface(veil.canvas.width,veil.canvas.height);
    safe.scale(safe.canvas.width/w,safe.canvas.height/h);
    for(const n of ['book','pen','type'])for(const v of [-3,0,3])for(const z of [-3,0,3])mask(safe,n,'source-over',v,z);
    // Allow the shade's pleats to show through even at maximum brightness.
    function light(t){
      let ignite=0;
      for(const p of taps)if(p.kind==='lamp'){
        const u=(t-p.t)/(m?1.26:1);
        ignite=max(ignite,ease(u/.19)*ease(1-u/3.08));
      }
      const slow=.49+.34*sin(.99*t-.57)+.155*sin(1.46*t+.15);
      const lamp=slow*(1-ignite*.53)+ignite*1.12;
      const dim=max(0,.82-lamp),hot=clamp(.85*lamp-.106);
      wipe(veil);
      veil.globalAlpha=dim*.265;veil.fillStyle='#784724';
      veil.fillRect(lx,ly,lw,hem-ly);
      veil.globalAlpha=hot*.25+ignite*.097;veil.fillStyle='#fff9ce';
      veil.fillRect(lx,ly,lw,hem-ly);
      veil.globalAlpha=1;
      spot(veil,daylight,bulb,hem-lh*.255,lw*.374,lh*.37,.37+.35*hot);
      mask(veil,'shade','destination-in');
      spot(veil,umber,bulb,ly+lh*.45,lw*1.62,lh*1.08,dim*.12);
      spot(veil,shine,bulb,hem-14,lw*(1.18+.55*lamp),lh*1.19,hot*.26);
      spot(veil,daylight,bulb,hem-27,.64*lw,.39*lh,hot*.15+ignite*.184);
      spot(veil,shine,bulb-lw*.59,cfg.horizon+52,lw*1.96,185,hot*.37+ignite*.14);
      for(const c of cfg.cups){
        const [x,y,a,b]=c.dish;
        spot(veil,umber,c.x-a*(.17+.1*lamp),y+b*.84,a*.66,b*.48,.19*lamp);
        spot(veil,shine,c.x+a*.31,y+b*.53,a*.48,b*.61,.32*lamp);
      }
      veil.save();veil.resetTransform();veil.globalCompositeOperation='destination-out';
      veil.drawImage(safe.canvas,0,0);veil.restore();
      return lamp;
    }
    function knit(t,lamp,budget){
      wipe(wool);
      const [srcX,srcY]=cfg.sprites.knit;
      const press=taps.filter(p=>p.kind==='blanket'&&t-p.t<2.18).slice(-4);
      const step=press.length?(budget>.65?2:5):(budget>.65?5:9);
      // Move each stitch with the nearby fold. The bottom course stays on the table.
      for(let i=0;i<kw;i+=step){
        const len=min(step,kw-i),x=i+len*.5;
        const curve=sin(2.19*x/kw+1.33*t+.24)+.42*sin(1.9*t-.022*x);
        let top=(m?5.5:4.7)*curve,base=.17*top;
        for(const p of press){
          const age=(t-p.t)/(m?1.3:1.4),v=(p.y-ky)/kh;
          const d=abs(x+kx-p.x+(v-.55)*32),a=ease(age/.118)*ease((1.53-age)/1.25);
          const r=exp(-((d/(m?96:78))**2)),delay=age-d/(m?534:474);
          const wave=delay<0?0:sin(10.8*delay-2.05)*ease(delay/.21)*exp(-2.08*delay);
          top+=a*(r*41+wave*24)*(m?1.28:1.5);
          base+=a*(r*10+wave*8)*(m?1.66:1.6);
        }
        const dy=limit(top,68),z=limit(base,22);
        wool.drawImage(paper,srcX+i,srcY,len,kh,kx+i,ky+dy,len,kh-dy+z);
      }
      wool.save();wool.globalCompositeOperation='source-atop';
      spot(wool,shine,kx+kw*.42,ky+kh*.2,kw*1.2,kh*1.1,lamp*.34);
      for(const p of press){
        const u=(t-p.t)/(m?1.3:1.4),a=ease(u/.11)*ease((1.49-u)/1.24);
        const q=52+u*138;
        const tone=ramp(wool.createLinearGradient(p.x-q,0,p.x+q,0),[
          [0,'#f6ffda00'],[.2,'#f9eed177'],[.36,'#35463166'],[.5,'#23342eab'],
          [.68,'#414f3666'],[.81,'#fff4d999'],[1,'#fff6e100']]);
        wool.globalAlpha=a*.69;wool.fillStyle=tone;
        wool.fillRect(kx,ky-34,kw,kh+65);
      }
      wool.restore();
      mask(wool,'book');mask(wool,'pen');
    }

    const cups=cfg.cups;
    const leftCup=min(...cups.map(c=>c.box[0]))-66,rightCup=max(...cups.map(c=>c.box[0]+c.box[2]))+66;
    const highest=min(...cups.map(c=>c.box[1]))-66;
    const china=patch(leftCup,highest,rightCup-leftCup,h-highest);
    const amber=glow([[0,'#f6990cef'],[.59,'#ffab1461'],[1,'#ffbf2600']]);
    const relit=cups.map((c,i)=>{
      const [,,width,height]=cfg.sprites['front'+i],g=surface(width,height);
      tile(g,'front'+i,0,0);g.globalCompositeOperation='source-in';
      g.fillStyle=ramp(g.createLinearGradient(0,height*.67,width,0),[
        [0,'#ad865512'],[.39,'#f6d59018'],[.74,'#ffdf9b78'],[1,'#fffacbdb']]);
      g.fillRect(0,0,width,height);return g.canvas;
    });
    function pose(t,i,wind){
      const c=cups[i],dir=i===0?-1:1;
      let roll=0,swirl=0,slosh=0,disturb=0;
      for(const p of taps){
        if(p.kind!=='cup'||p.index!==i)continue;
        const u=(t-p.t)/(m?1.25:1),a=ease(u/.2)*exp(-2.54*max(0,u-.26));
        if(u<0||u>2.65)continue;
        const side=abs(p.x-c.x)>.29*c.rx?Math.sign(p.x-c.x):dir;
        roll+=side*a*cos(9.47*(u-.234));
        slosh+=side*ease(u/.1)*exp(-1.81*max(0,u-.32))*cos(13.5*(u-.197));
        swirl+=side*sin(5*u)*ease(u/.14)*ease(1-u/2.42);
        disturb+=a;
      }
      const angle=limit(roll,1.17)*(m?.234:.188);
      const lift=c.rx*.093*abs(angle);
      const push=c.foot-c.y;
      const x=c.x+push*sin(angle),y=c.foot-push*cos(angle)-lift;
      return {x,y,lift,angle,slosh:limit(slosh,1.3),swirl:limit(swirl,1.5),
        disturb:Math.tanh(disturb),drift:wind.dx*.46+wind.heat*.36};
    }
    function liquid(t,i,g,c,p,lamp,budget){
      const {x,y,rx,ry}=c,phase=(i?2.38:0)+t*(i?2.69:2.32);
      const a=p.slosh,force=p.disturb;
      const slope=-p.angle*.66-.035*a+.009*sin(phase)+.014*p.drift;
      g.save();
      // Keep the sloshing tea inside the porcelain, even with rapid repeat taps.
      g.beginPath();g.ellipse(x,c.lip,rx*1.051,ry*(i?1.04:.986),0,PI,tau);
      g.lineTo(x+rx*1.051,y+ry*1.6);g.lineTo(x-rx*1.051,y+ry*1.6);g.clip();
      g.translate(x,y);g.transform(1,slope,0,1,0,1.12*sin(phase+.72)+a*1.16);
      tile(g,'tea'+i,c.tea[0]-x,c.tea[1]-y);
      g.beginPath();g.ellipse(0,0,rx-.9,ry-.43,0,0,tau);g.clip();
      spot(g,amber,rx*.12,ry*.27,rx*.87,ry,.32+lamp*.2);
      // Half a citron wheel floats on the same foreshortened plane as the ripples.
      if(i===0){
        const u=.56*t+2.61+.68*p.swirl;
        const bx=rx*limit(-.24+.17*sin(.71*t-1.69)+.25*a,.51),by=-.21+.097*cos(.92*t)+a*.12;
        const r=rx*.427;
        g.save();g.translate(bx,by*ry);g.scale(1,ry/rx);
        g.rotate(u);spot(g,umber,0,r*.32,r*1.23,r*.91,.69);
        g.globalAlpha=.92;tile(g,'yuzu',-r,-r*.4,2*r,r*1.02);g.restore();
      }
      // The warm reflection is broken by travelling elliptical capillary waves.
      const tx=rx*(.405+.094*sin(phase)+.19*a),ty=ry*(-.44+.14*sin(1.4*phase-.7));
      spot(g,shine,tx,ty,rx*.38,ry*.6,.43+lamp*.28);
      for(let k=0;k<5;k++){
        const v=k*.221,glint=phase*1.76+k*.9;
        const len=(.077+.034*cos(glint*1.14)+.033*lamp)*rx;
        const X=tx+rx*(.092*sin(glint)+v*.16),Y=ty+v*ry+2.1*sin(glint*.71);
        spot(g,daylight,X,Y,len,ry*(.059+.064*force),(.78+.21*cos(glint))*(1-v*.57));
      }
      g.lineCap='round';
      for(let j=0;j<(budget<.55?2:4);j++){
        const q=mod(.39*t+(.035*sin(phase)+.084*a)+j*.263+i*.422,1);
        const r=.14+.88*q,opacity=sin(PI*q)*(.46+.23*lamp+.59*force);
        const edge=phase*.66+j*2.65+sin(j+phase*.38)*.87;
        const half=.64+.28*cos(j*2.1+phase);
        for(const dark of [true,false]){
          g.beginPath();g.ellipse(5*sin(phase*.7)+8*a,(dark?1.8:0)+1.8*sin(edge),r*rx,r*ry,0,edge-half,edge+half);
          g.lineWidth=(dark?1.56:1.59)*(1+force*.58);
          const z1=rx*r*cos(edge-half),z2=rx*r*cos(edge+half);
          const shade=dark?'#8a3f00':'#fff6c9';
          g.strokeStyle=ramp(g.createLinearGradient(z1,ry*r*sin(edge-half),z2,ry*r*sin(edge+half)),[
            [0,shade+'00'],[.43,shade],[.58,shade+'ea'],[1,shade+'00']]);
          g.globalAlpha=opacity*(dark?.56:.81);g.stroke();
        }
      }
      g.restore();
    }
    function brew(t,budget,wind,lamp){
      const poses=[pose(t,0,wind),pose(t,1,wind)];
      const g=china;wipe(g);
      for(const i of [1,0]){
        const c=cups[i],p=poses[i],{x,y,rx,ry,foot}=c;
        spot(g,umber,x-rx*.24+rx*p.angle,foot-ry*.51,rx*(.99+lamp*.22),ry*.97,.33+lamp*.15);
        g.save();g.translate(x,foot-p.lift);g.rotate(p.angle);g.translate(-x,-foot);
        tile(g,'back'+i,...c.back);
        liquid(t,i,g,c,p,lamp,budget);
        tile(g,'front'+i,...c.front);
        g.globalAlpha=clamp(lamp*.38+.38*p.disturb);g.drawImage(relit[i],...c.front);
        g.restore();
      }
      return poses;
    }

    // Two thermal currents. Fold a translucent sheet across each streamline.
    // The concave side of a fold is cooler than the rim facing the lamp.
    const [sx,sy,sw,sh]=cfg.air;
    const vapor=patch(sx,sy,sw,sh,.66);
    const grids=[.42,.66].map(k=>{
      const g=surface(sw*k,sh*k),im=g.createImageData(g.canvas.width,g.canvas.height);
      return {g,im,curve:[new Float32Array(im.height),new Float32Array(im.height)],scratch:new Float32Array(im.data.length/4),field:new Float32Array(im.width*im.height),pixels:new Uint32Array(im.data.buffer)};
    });
    const profile=Float32Array.from({length:1025},(_,i)=>exp(-.000021*i*i));
    const colors=Uint32Array.from({length:1025},(_,i)=>{
      const f=(i-512)/380;
      return f>0?(min(214,232*f)<<24)|0xf6feff:(min(121,-f*212)<<24)|0x615d69;
    });
    function currents(t){
      let dx=0,dy=0,heat=0,lean=0;
      const pulse=[0,0];
      for(const p of trail){
        const a=t-p.t,k=p.magnitude*ease(1-a/.66);
        dx+=k*p.vx*.56;dy+=k*p.vy*.46;heat+=k*.28;
      }
      for(let j=max(0,taps.length-7);j<taps.length;j++){
        const p=taps[j],u=(t-p.t-(p.delay||0))/(m?1.26:1);
        if(u<0||u>2.3)continue;
        const a=ease(u/.19)*exp(-1.07*max(u-.25,0))*ease((2.3-u)*1.8);
        if(p.kind==='cup'){
          pulse[p.index]+=a;lean+=(p.index?1:-1)*a*1.44;
          heat+=a*.68;
        }else{
          const g=p.kind==='wall'?1.45:.82;
          heat+=a*g;
          dx+=(p.x>cx?-1:1)*a*g*cos(3.55*(u-.21));
          dy+=a*clamp((cy-p.y)/413)*.57;
        }
      }
      return {dx:Math.tanh(dx),dy:Math.tanh(dy),heat:Math.tanh(heat),
        lean:Math.tanh(lean),pulse:pulse.map(x=>Math.tanh(x*1.45))};
    }
    function steam(t,budget,wind,poses){
      const {g,im,field,pixels,scratch,curve}=grids[budget<.68?0:1],W=im.width,H=im.height;
      const k=W/sw,iy=sh/H,thick=m?1.23:1;
      const {dx,dy,heat,lean,pulse}=wind;
      field.fill(0);pixels.fill(0);curve[0].fill(0);curve[1].fill(0);
      // A small radial-density table avoids per-pixel transcendentals.
      function sheet(row,x,r,a){
        const p=(x-sx)*k,z=max(1.24,r*k),b=354/z;
        const l=max(0,Math.ceil(p-z*2.85)),h=min(W-1,floor(p+z*2.85));
        for(let j=l;j<=h;j++)field[row+j]+=profile[abs(j-p)*b|0]*a;
      }
      const rise=t*2.65;
      const joinY=cy+12*sin(t*1.6-.31)+dy*21-heat*14;
      const jx=cx+41*sin(t*1.59-.93)+18*sin(t*2.81+.52)+limit((m?68:49)*dx+lean*(m?82:68),96);
      const topY=sy+6;
      const elbow=m?0:cfg.ink[2]+24;
      for(let r=0;r<H;r++){
        const y=sy+r*iy,row=r*W;
        if(y<topY)continue;
        const q=(joinY-y)/(joinY-topY),join=ease((joinY-y+38)/79);
        const fade=ease((y-topY)/((joinY-topY)*.71));
        const a0=(joinY-y)/thick*.026-rise-.25;
        const common=jx+(36*sin(a0-.6)+11*cos(a0*1.38+.74*t)+22*dx+29)*ease(q*2.19)
          +5*sin(a0*1.95+1.76)*ease(q*4);
        for(let i=0;i<2;i++){
          const C=poses[i],dir=i?1:-1,v=C.y-y;
          if(v<0)continue;
          const u=clamp(v/(C.y-joinY)),s=ease(m&&!i?u*(.72+.28*u):u);
          const reach=clamp((abs(jx-C.x)/(C.y-joinY)-.74)*1.12);
          const seed=i?3.32:1.42,ph=v*.028/thick-rise*(i?.88:1.14)+seed;
          const twist=ph*1.22+.78*sin(ph*.54+.81*t+seed)+.26*sin(ph*2.46+1.34*t);
          const f=ease(v/54),inside=f*(1-ease((u-.57)*2.28));
          const curl=sin(ph+.51*cos(t*1.73+seed))*(28+9*sin(ph*.74+t*.51))
            +cos(twist*1.04+.37*t-.5)*5+3*sin(ph*2.12+.7);
          const birth=C.x+dir*(-15+13*sin(1.93*t+seed));
          const tug=(lean*23+dx*(m?27:25)+pulse[i]*14*sin(twist))*sin(u*PI);
          const wave=sin(v*.061/thick-t*4.29+seed)*sin(u*PI);
          let x=birth+(jx-birth)*(s+.41*reach*(u-s))
            +thick*((curl+tug)*inside*(1-.52*reach)+dir*11*sin(u*PI)+wave*(i?9:7));
          if(m&&i===0){
            const bound=cups[1].box[0]-54+260*ease((cups[1].y+32-y)/151);
            x=.5*(x+bound-hypot(x-bound,34));
          }
          const wrap=dir*(12+heat*8)*sin(a0+.6*t+1.8);
          x+=(common+wrap-x)*join;
          if(!m){
            const bound=elbow+48-212*ease((y-cfg.ink[3]+8)/172);
            x=.5*(x+bound+hypot(x-bound,40));
          }
          curve[i][r]=(x-sx)*k;
          const length=(m?42:32)+9*cos(t*1.8+seed);
          const strength=fade*ease(v/length)*(.94+.13*sin(twist+.64)+.1*cos(ph*.58))*
            (1-.45*join)*(1+pulse[i]*.2+heat*.1);
          const angle=twist*.89+.7*sin(ph*.43+1.8)+join*dir*.8,fold=sin(angle);
          // Broaden the cross section when a gust pulls a plume sideways.
          const shear=clamp(abs(jx-birth)/(C.y-joinY)-.58);
          const radius=thick*(18+12*f+9*sin(ph+.9)+11*u)*
            (1+.28*pulse[i]+.1*heat+.57*shear*sin(u*PI));
          const A=radius*(.82+.15*cos(angle*1.71))*(1+.44*reach*sin(u*PI));
          const ridge=x+fold*A*.86,edge=x+cos(twist*1.04+1.31)*A*.78;
          // Translucent core with a rolling edge. The two opposing crests
          // pass each other and gradually lose density in the common plume.
          sheet(row,x-A*.86,A*.95,-(i?.19:.158)*strength);
          sheet(row,x+.21*A,A*1.05,.30*strength);
          sheet(row,ridge-A*.29,A*.5,-.12*strength);
          sheet(row,ridge,A*(.36+.12*abs(cos(angle))),(.35+.12*fold)*strength);
          sheet(row,edge,A*.48,.25*strength);
          if(budget>.58){
            sheet(row,x+A*sin(angle+.78)*1.35,A*.25,.14*strength);
            sheet(row,x-A*cos(angle*.68-ph*.4)*1.46,A*.33,.16*strength*f);
          }
        }
      }
      // Advect local eddies upwards at different speeds. Rotate the density
      // within a compact core, continuously matching the unaffected flow.
      function eddy(i,period,shift,spin,radius){
        const p=period?mod(t/period+shift,1):shift;
        const Y=(poses[i].y-sy-44)*(1-p)*k;
        const j=floor(Y),frac=Y-j;
        const X=curve[i][j]*(1-frac)+curve[i][j+1]*frac+k*radius*(.24*sin(7*p+shift)-.12);
        const R=radius*k,inv=1/(R*R);
        const a=spin*ease(p*5)*ease((min(X,Y,W-X,H-Y)-R-2)/42);
        if(a===0)return;
        const l=floor(X-R),r=Math.ceil(X+R),top=floor(Y-R),bot=Math.ceil(Y+R);
        for(let y=top;y<=bot;y++){
          const b=y-Y;
          for(let x=l;x<=r;x++){
            const c=x-X,z=1-(c*c+b*b)*inv;
            if(z<=0)continue;
            // tan(angle/2) for an orthogonal rotation without per-pixel sin/cos.
            const v=a*z*z*z,cs=1/(1+v*v),co=(1-v*v)*cs,si=2*v*cs;
            const u=X+co*c-si*b,w=Y+si*c+co*b;
            const m=u|0,n=w|0,fx=u-m,fy=w-n,j=m+n*W;
            scratch[y*W+x]=field[j]*(1-fx)*(1-fy)+field[j+1]*fx*(1-fy)+field[j+W]*(1-fx)*fy+field[j+W+1]*fx*fy;
          }
        }
        for(let y=top;y<=bot;y++){
          const d=sqrt(max(0,R*R-(y-Y)**2));
          for(let x=floor(X-d)+1;x<X+d;x++)field[y*W+x]=scratch[y*W+x];
        }
      }
      if(heat>.012){
        eddy(1,0,.217+.042*cos(2.8*t),1.43*heat,63*thick);
        eddy(0,0,.315+.049*sin(2.2*t),-.88*heat,58*thick);
      }
      eddy(0,4.03,.267,.93,75*thick);
      eddy(1,3.58,.535,-1.12,70*thick);
      if(budget>.61){
        eddy(0,4.36,.70,-.91,65*thick);
        eddy(1,3.44,.067,1.1,56*thick);
      }
      for(let r=0;r<H;r++){
        const y=sy+r*iy,row=r*W;
        const v=m?0:max(0,y-cfg.ink[3]);
        const end=m?0:Math.ceil((cfg.ink[2]+55-sx)*k);
        const l=max(0,floor((min(curve[0][r],curve[1][r])-192*k)));
        const b=min(W,Math.ceil((max(curve[0][r],curve[1][r])+192*k)));
        for(let j=l;j<b;j++){
          let f=field[row+j];
          if(f<=.003&&f>=-.003)continue;
          if(j<end&&v<55)f*=ease((sqrt(max(0,sx+j/k-cfg.ink[2])**2+v*v)-23)/31);
          f*=clamp(min(j,W-j-1, r, H-1-r)/19);
          pixels[row+j]=colors[min(1024,max(0,512+f*380))|0];
        }
      }
      g.putImageData(im,0,0);wipe(vapor);vapor.drawImage(g.canvas,sx,sy,sw,sh);
    }

    // Full-resolution masks keep the reflection and the steam off the paper.
    const air=patch(0,0,cfg.ink[2]+54,cfg.ink[3]);
    const glints=['stamp','pen','type','book'].map((name,i)=>{
      const [x,y,x1,y1]=i===2?cfg.ink:cfg[name];
      return {name,g:patch(x,y,x1-x,y1-y),x,y,W:x1-x,H:y1-y,clear:true};
    });
    function glyph(x,y){
      let best=-1,distance=Infinity;
      for(let i=0;i<letters.length;i++){
        const [l,u,r,v]=letters[i],dx=max(0,l-x,x-r),dy=max(0,u-y,y-v);
        if(dx<(m?22:14)&&dy<(i>=14?35:(m?19:14))&&dx*dx+dy*dy<distance){
          best=i;distance=dx*dx+dy*dy;
        }
      }
      return best;
    }
    const within=(x,y,[l,u,a,b],pad=0)=>x>l-pad&&x<a+pad&&y>u-pad&&y<b+pad;
    function brush(t,x,y,touch,start){
      if(start)trail=[{t:start.t,x:start.u,y:start.v,vx:0,vy:0,magnitude:0}];
      const prev=trail[trail.length-1];
      const dt=prev?t-prev.t:0,dist=prev?hypot(x-prev.x,y-prev.y):0;
      if(prev&&dt<.023&&dist<20)return;
      const linked=prev&&(start||dt<.19);
      const vx=linked?(x-prev.x)/max(1,dist):0,vy=linked?(y-prev.y)/max(1,dist):0;
      const magnitude=linked?clamp(dist/(max(.018,dt)*(touch?1030:1690))):0;
      trail.push({x,y,t,vx,vy,magnitude});
      if(trail.length>12)trail.shift();
    }

    // One wisp per struck glyph. Register its foot on a top stroke, even for punctuation.
    const plume=letters.map(([l,b,r],i)=>{
      const x=l+(r-l)*[.21,.37,.5,.87,.37,.37,.64,.55,.75,.37,.37,.44,.64,.42,.38,.56,.36,.13,.77,.5][i];
      let y=3;
      for(const [a,,c,d] of letters)if(d<b&&a<x+12&&c>x-12)y=max(y,d+1);
      return [x,b+6,min(b-y+9,66*amp)];
    });
    function breath(i,u){
      const [x,y,len]=plume[i],dir=i%2?1:-1;
      const z=len*ease(u*3.1+.15),k=min(amp,len/36);
      const a=ease(u*17)*ease((.83-u)*2.1);
      if(a<.006)return;
      const b=21*k*dir*sin(9*u),c=k*dir*(8+14*cos(9*u-1)),drift=dir*k*17*sin(8*u-1);
      const lift=.54*ease((u-.19)*1.56);
      air.save();
      air.translate(x,y-z*lift);
      air.scale(1,1-lift);
      for(const [dx,r,alpha,hue] of [[-2,8,.06,'#a08f7d'],[-1,5,.09,'#a08f7d'],[1,5.2,.62,'#fffefa']]){
        const d=dx*amp,q=r*amp;
        air.fillStyle=ramp(air.createLinearGradient(0,0,0,-z),[
          [0,hue+'00'],[.34,hue],[.62,hue+'ec'],[1,hue+'00']]);
        air.globalAlpha=alpha*a;
        air.beginPath();air.moveTo(0,0);
        air.bezierCurveTo(b+d-q,-z*.24,-c+d-q,-z*.76,drift,-z);
        air.bezierCurveTo(-c+d+q,-z*.76,b+d+q,-z*.24,0,0);
        air.fill();
      }
      air.restore();
    }
    function streak(g,mid,y,wide,H,a,leather=false){
      const hue=leather?'#f3efdd':'#ffe39f';
      g.fillStyle=ramp(g.createLinearGradient(mid-wide,y+H*.5-wide*.29,mid+wide,y+H*.5+wide*.29),[
        [0,hue+'00'],[.25,hue+'33'],[.438,hue+'86'],[.505,'#fffef5fc'],
        [.588,hue+'94'],[.74,hue+'3e'],[1,hue+'00']]);
      g.globalAlpha=clamp(a);g.fillRect(mid-wide-H*.35,y,wide*2+H*.7,H);g.globalAlpha=1;
    }
    function metals(t){
      for(let i=0;i<glints.length;i++){
        const item=glints[i],{name,g,x,y,W,H}=item;
        const words=i===2,target=['book','pen','letter','book'][i];
        const phase=i===3?10:mod(t-[3.8,1.93,.31][i],[7.63,6.37,8.35][i])/[1.47,1.49,1.78][i];
        const ttl=m?1.76:1.26,active=taps.filter(p=>p.kind===target&&t-p.t<ttl);
        if(phase>1&&!active.length&&item.clear)continue;
        wipe(g);item.clear=true;
        if(words)wipe(air);
        if(phase<=1&&!active.length){
          const l=words?letters[14][0]:x,top=words?letters[14][1]-4:y;
          g.save();g.beginPath();g.rect(l,top,x+W-l,y+H-top);g.clip();
          streak(g,l+(x+W-l)*(1.58*phase-.29),top,(x+W-l)*.27,y+H-top,
            (words?.39:.71)*ease(phase*6)*ease((1-phase)*6));
          g.restore();item.clear=false;
        }
        for(const p of active){
          const u=(t-p.t)/ttl,a=ease((t-p.t)/.067)*ease((1-u)*1.42);
          if(words){
            if(shed[p.letter]!==p.t)continue;
            const [l,b,r,d]=letters[p.letter],gold=p.letter>=14;
            g.save();g.beginPath();g.rect(l,b,r-l,d-b);g.clip();
            g.fillStyle=gold?(m?'#543307':'#66400a'):(m?'#000411':'#010717');g.globalAlpha=a;
            g.fillRect(l,b,r-l,d-b);
            // A narrow warm reflection follows the change in ink density.
            const lit=ease((u-.19)/.36)*ease((1-u)*2.28);
            g.fillStyle=gold?'#ffd583':'#b29159';g.globalAlpha=lit*(m?.52:.4);
            g.fillRect(l,b,r-l,d-b);
            streak(g,l+(r-l)*(u*2.27-.095),b,max(14,(r-l)*.34),d-b,a*(m?.46:.38));
            g.restore();breath(p.letter,u);
          }else if(p===active[active.length-1]){
            const at=!i&&!within(p.x,p.y,stamp)?x+.5*W:p.x+.29*(p.y-y-H*.5);
            const dir=at<x+W*.5?1:-1,first=at-dir*min(197,W*.44),last=x+W*(dir>0?1.25:-.25);
            const u0=.28/ttl;
            const mid=u<u0?first+(at-first)*u/u0:at+(last-at)*ease((u-u0)/(1-u0)*1.31);
            if(i===3){
              streak(g,mid,y,89*amp,H,(m?.47:.39)*a,true);
              mask(g,'stamp');
            }else{
              g.fillStyle='#67490c';g.globalAlpha=(i?(m?.57:.49):.24)*a;
              g.fillRect(x,y,W,H);g.globalAlpha=1;
              streak(g,mid,y,W*(m?.20:.16),H,a*(i?.76:.64));
            }
          }
          item.clear=false;
        }
        if(!item.clear)mask(g,name,'destination-in');
        if(words&&active.length)mask(air,'type');
      }
    }

    // Pair a broad, low-contrast shadow with a narrow light-facing edge.
    const breeze=(()=>{
      const g=surface(320,128);
      for(const [l,y,len,bend,drop,size,a] of [[60,38,150,-17,4,4,.3],[0,60,320,-38,8,11,.62],[150,98,138,-13,-5,4,.26]]){
        const shade=ramp(g.createLinearGradient(l,0,l+len,0),[
          [0,'#89786700'],[.32,'#877766a1'],[.57,'#897865d0'],[1,'#94806a00']]);
        const lit=ramp(g.createLinearGradient(l,0,l+len,0),[
          [0,'#fffdf400'],[.33,'#fffdf4ee'],[.57,'#ffffff'],[1,'#fffdf400']]);
        for(const [dy,k,opacity] of [[9,2.6,.08],[7,1.6,.13],[2,1.7,.3],[0,.9,.8]]){
          const z=y+dy,w=size*k;
          g.globalAlpha=a*opacity;g.fillStyle=dy>2?shade:lit;
          g.beginPath();g.moveTo(l,z);
          g.bezierCurveTo(l+.35*len,z+bend-w,l+.65*len,z-bend-w,l+len,z+drop);
          g.bezierCurveTo(l+.65*len,z-bend+w,l+.35*len,z+bend+w,l,z);g.fill();
        }
      }
      return g.canvas;
    })();
    function gust(x,y,angle,len,height,strength){
      if(strength<.01)return;
      gusts.save();gusts.translate(x,y);gusts.rotate(angle);
      spot(gusts,breeze,0,0,len*.5,height*.5,strength);gusts.restore();
    }
    let hasWind=false;
    function airInput(t,budget){
      if(hasWind)wipe(gusts);
      hasWind=false;
      for(const p of taps.slice(-5)){
        const u=(t-p.t)/(m?1.48:1.13);
        if(u>=1||p.kind!=='wall')continue;
        const a=ease(u/.077)*ease((1-u)*1.3);
        const {x,y}=p,scale=min(1,max(.62,min(y,h-y)/(72*amp)));
        const direction=x<cx?1:-1;
        const length=(148+168*ease(u*1.4))*amp*scale*(m?1.08:1);
        const high=(79+54*ease(u*1.85))*amp*scale*(m?1.23:1);
        const rx=min(w-length*.47,max(length*.47,x+direction*u*52*amp));
        const ry=min(h-high*.45,max(high*.45,y));
        gust(rx,ry,-.03*direction,length,high,a*(m?1:.9));
        const f=ease((t-p.t)/((p.delay||.2)+.31)),v=sin(f*PI);
        gust(x+(cx-x)*f,y+(cy-y)*f-19*v,Math.atan2(cy-y,cx-x),173*amp,70*amp,v*a*.66);
        hasWind=true;
      }
      for(let i=max(1,trail.length-Math.round(4*budget));i<trail.length;i++){
        const p=trail[i],u=t-p.t;if(!p.magnitude)continue;
        const q=p.magnitude*amp,v=u*q*185;
        gust(p.x+p.vx*v,p.y+p.vy*v,Math.atan2(p.vy,p.vx),67+161*q,25+42*q,
          ease(1-u/.61)*(.19+q*.54)/(trail.length-i));
        hasWind=true;
      }
      if(hasWind){mask(gusts,'type');mask(gusts,'book');mask(gusts,'pen');}
    }

    function locate(t,x,y){
      const letter=glyph(x,y);
      if(letter>=0)return {kind:'letter',letter};
      if(inside(x,y,cfg.spine))return {kind:'book'};
      if(segment(x,y,...cfg.tip)<(m?46:34))return {kind:'pen'};
      for(let index=0;index<2;index++){
        const c=cups[index], [x0,y0,W,H]=c.box,[ax,ay,aw,ah]=c.dish;
        const pad=m?20:10;
        if(hypot((x-ax-aw*.5)/(aw*.5+pad),(y-ay-ah*.5)/(ah*.5+pad))<1||
          within(x,y,[x0,y0,x0+W,y0+H],pad)&&
            (abs(x-c.x)<c.rx*1.17+pad||abs(y-c.y-H*.21)<H*.24+pad))
          return {kind:'cup',index};
      }
      const f=cfg.fold[min(cfg.fold.length-1,max(0,Math.round((x-kx-1)/12)))];
      if(x>=kx-12&&x<=kx+kw+12&&y>=ky+f[0]-22&&y<=ky+f[1]+22)return {kind:'blanket'};
      if(y>ly-25&&y<ly+lh+18&&abs(x-bulb)<lw*(y<hem+16?.215+.29*clamp((y-ly)/(hem-ly)):y>ly+lh*.85?.23:.056)+(m?29:15))
        return {kind:'lamp'};
      return {kind:'wall'};
    }
    function tap(t,x,y,requested){
      if(requested==='cup'){x=cups[0].x;y=cups[0].y;}
      const p={x,y,t,...locate(t,x,y)};
      if(p.kind==='letter')shed[p.letter]=t;
      if(p.kind==='wall')p.delay=min(.31,.022+hypot(cx-x,cy-y)/(m?2100:3140));
      taps.push(p);if(taps.length>24)taps.shift();
      return p.kind;
    }
    function clear(){taps=[];trail=[];shed.fill(-Infinity);}
    function draw(t,budget=1){
      taps=taps.filter(p=>t-p.t<4.1);trail=trail.filter(p=>t-p.t<.71);
      const q=budget*(1-.27*ease((taps.length-6)/8));
      const wind=currents(t),lamp=light(t);
      airInput(t,q);knit(t,lamp,q);
      steam(t,q,wind,brew(t,q,wind,lamp));
      metals(t);
    }
    return {draw,layers,w,h,tap,brush,clear,locate};
  }


  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="찻잔을 살짝 기울여 김 피우기"></button>'+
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
      const plates=await Promise.all(['desk-'+k+'.avif','care-'+k+'.webp','mattes-'+k+'.webp'].map(load));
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
  const active=e=>art&&!paused&&visible&&!document.hidden&&!reduced.matches&&e.target!==control;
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
    if(active(e)&&e.detail===0)art.tap(t,0,0,'cup');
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
  new IntersectionObserver(entries=>{visible=entries[entries.length-1].isIntersecting;sync();}).observe(hero);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',prepare);
  phone.addEventListener('change',prepare);
  prepare();
})();
