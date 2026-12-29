/* 보험노트 | 간병 · 등불 아래 돌봄 기록 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

  const pc={"w":2172,"h":724,"lamp":[1104,26,431,228,1293,456],"parts":{"type":[83,143,952,236],"book":[967,450,309,245],"foil":[984,482,224,112],"cup":[1924,289,231,170],"sheet":[1297,250,642,419],"bookCast":[870,414,173,150,432,375],"cupCast":[1976,404,63,38,157,96],"sheetCast":[1298,563,283,70,707,175],"glass":[1104,26,431,228],"water":[0,0,184,29]},"letters":[[84,146,168,224],[172,143,251,232],[260,144,344,232],[369,144,445,232],[454,145,538,232],[541,144,629,232],[629,151,711,223],[717,203,737,236],[86,266,168,355],[167,266,246,354],[253,266,328,355],[357,266,428,355],[438,266,514,355],[519,267,598,355],[618,266,694,355],[698,266,774,355],[779,266,859,354],[864,268,932,355],[942,268,1019,355],[1017,332,1034,350]],"underline":[620,371,1020,379],"tea":[2016.9,323.7,69.5,10.6],"rows":[[[392.6,141.64],[429.66,140.32],[396.93,168.9]],[[404.68,217.69],[444.17,216.22],[409.61,248.7]],[[418.14,302.38],[460.33,300.74],[423.78,337.85]]],"sprite":{"sheet":[0,0],"book":[650,0],"type":[0,427],"glass":[0,671],"cup":[439,671],"bookCast":[678,671],"foil":[0,907],"sheetCast":[232,907],"cupCast":[523,907],"water":[594,907]}};
  const mobile={"w":1122,"h":1192,"lamp":[643,183,420,241,850,587],"parts":{"type":[53,26,737,402],"book":[20,488,272,427],"foil":[29,568,220,143],"cup":[855,684,251,185],"sheet":[213,588,732,569],"bookCast":[-89,800,155,81,387,202],"cupCast":[911,814,66,38,164,96],"sheetCast":[190,1024,317,80,792,200],"glass":[643,183,420,241],"water":[0,0,184,29]},"letters":[[55,31,154,119],[159,26,250,129],[257,28,352,129],[377,28,464,130],[472,30,566,130],[570,28,668,130],[668,37,759,118],[765,96,789,135],[59,161,155,263],[154,161,246,262],[254,162,342,263],[376,162,460,263],[473,162,561,263],[567,163,661,262],[55,294,153,399],[157,295,255,400],[262,293,364,399],[369,295,455,400],[469,295,566,400],[566,373,589,396]],"underline":[54,419,587,427],"tea":[955.9,721.7,75.5,11.6],"rows":[[[447.64,192.35],[489.9,190.55],[452.57,229.36]],[[461.42,295.63],[506.44,293.63],[467.03,337.73]],[[476.76,410.63],[524.87,408.4],[483.19,458.81]]],"sprite":{"sheet":[0,0],"book":[0,577],"type":[0,1012],"glass":[0,1422],"cup":[428,1422],"foil":[687,1422],"bookCast":[0,1671],"sheetCast":[163,1671],"cupCast":[488,1671],"water":[562,1671]}};
// A narrow sheet of backlit vapour. The long folds travel up faster than
// the cross-draft. A second, thinner sheet separates as the tea is disturbed.
function vapor(m) {
  const {sin,cos,abs,min,max,floor,sqrt}=Math;
  const smooth=u=>u<=0?0:u>=1?1:u*u*(3-2*u);
  const grids=[.38,.66].map(k=>{
    const c=document.createElement('canvas');
    c.width=Math.round(292*k);c.height=Math.round(300*k);
    const ctx=c.getContext('2d'),w=c.width,h=c.height,im=ctx.createImageData(w,h);
    const density=new Float32Array(w*h);
    return {ctx,im,w,h,density,temp:new Float32Array(w*h),p:new Uint32Array(im.data.buffer),spine:new Float32Array(h)};
  });
  const profile=Float32Array.from({length:1025},(_,i)=>Math.exp(-.000005*i*i));
  const colors=Uint32Array.from({length:768},(_,i)=>((174*i/(i+268))<<24)|0xedf8ff);
  return function paint(g,t,x,y,heat,wind,budget) {
    const {ctx,im,w,h,density,temp,p,spine}=grids[budget<.68?0:1];
    const high=min(y-(m?420:21),300);
    if(high<20)return;
    const k=w/292,room=(m?1122:2172)-x;
    density.fill(0);
    // Rasterise just the cross section of each fold into a small opacity map.
    function fold(row,c,s,a){
      c=w*.5+c*k;s=max(1.42,s*k);
      const inv=410/s,stop=min(w-1,floor(c+s*2.49));
      for(let j=max(0,Math.ceil(c-s*2.49));j<=stop;j++)
        density[row+j]+=profile[abs(c-j)*inv|0]*a;
    }
    for(let r=0;r<h;r++){
      const row=r*w,u=1-(r+.5)/h,v=u*high,f=smooth(v/94);
      const phase=.033*v-2.46*t+.35*sin(.014*v-.96*t)+.35;
      const shear=sin(.048*v-3.14*t+.73)+.58*sin(.076*v-4.49*t);
      const drift=(m?46*smooth(v/161):-22*u)+wind*(m?32:39)*smooth(u*1.65);
      const line=drift+f*((20+7*heat)*sin(phase)+6*shear)+8*sin(phase*.47+t*.24);
      const twist=phase*1.32+.43*shear+.47*cos(t*1.11);
      const width=(m?1.13:1)*(22+16*u+6*cos(phase+.39*t))*(1+.39*heat);
      const power=(m?1.18:.96)*(1+.66*heat)*smooth(v/32)*smooth((1-u)/.57)*
        (.85+.14*sin(phase*.81+.41)+.12*cos(shear+phase));
      const tip=line+.62*width*sin(twist);
      const rim=line-.72*width*cos(phase*1.15+.29*shear-.61);
      spine[r]=w*.5+k*line;
      fold(row,line,.93*width,.31*power);
      fold(row,tip,width*(.17+.13*abs(cos(twist))),(.42+.1*cos(phase+.25))*power);
      fold(row,rim,.38*width,.26*power);
      if(budget>.58)fold(row,tip+width*.29*cos(twist+.4),.12*width,.10*power);
      const split=.032*v-2.01*t+.49;
      const side=drift+24+f*(22*sin(split+.85)+7*sin(2.34*split))+.3*(line-drift);
      fold(row,side+.36*width*cos(1.42*split),width*.43,(.20+.11*heat)*power);
      if(budget>.58||heat>.1)
        fold(row,side-.61*width*sin(split+.7),width*.18,(.11+.09*heat)*power);
    }
    // Rotate only a compact drifting core, fading its velocity to zero at
    // its edge. Bilinear sampling keeps the light filaments continuous.
    function curl(q,radius,strength,offset){
      q-=floor(q);
      const cy=(1-q)*h,cx=spine[cy|0]+offset*k,R=radius*k,rr=R*R;
      const spin=strength*smooth((min(cy,h-cy,cx,w-cx)-R-2)/(24*k));
      if(!spin)return;
      const start=Math.ceil(cy-R),end=floor(cy+R);
      for(let j=start;j<=end;j++){
        const b=j-cy,d=sqrt(max(0,rr-b*b));
        const l=Math.ceil(cx-d),r=floor(cx+d);
        for(let i=l;i<=r;i++){
          const a=i-cx,e=1-(a*a+b*b)/rr;
          const z=spin*e*e*e,inv=1/(1+z*z),s=2*z*inv,c=(1-z*z)*inv;
          const tx=cx+c*a-s*b,ty=cy+s*a+c*b;
          const u=tx|0,v=ty|0,dx=tx-u,dy=ty-v,n=v*w+u;
          temp[j*w+i]=(density[n]*(1-dx)+density[n+1]*dx)*(1-dy)
                     +(density[n+w]*(1-dx)+density[n+w+1]*dx)*dy;
        }
      }
      for(let j=start;j<=end;j++){
        const d=sqrt(max(0,rr-(j-cy)**2)),r=floor(cx+d);
        for(let i=Math.ceil(cx-d);i<=r;i++)density[j*w+i]=temp[j*w+i];
      }
    }
    curl(.53+t/4.12,64,1.33,8);
    curl(.08+t/3.69,56,-1.25,-7);
    if(heat>.01)curl(.32+.063*sin(3.8*t),65,-1.27*heat,12);
    for(let j=0;j<w;j++){
      const a=310*smooth(min(j,w-1-j,k*(room-8)+w*.5-j)/(31*k));
      for(let n=j;n<p.length;n+=w)p[n]=colors[min(767,density[n]*a)|0];
    }
    ctx.putImageData(im,0,0);
    g.save();
    g.imageSmoothingEnabled=true;
    g.drawImage(ctx.canvas,x-146,y-high,292,high);
    g.restore();
  };
}

function compose(cfg,desk,atlas) {
  const {w,h,letters,rows,parts:P,lamp:[lx,ly,lw,lh,stem,foot],tea:[tx,ty,rx,ry]}=cfg;
  const {sin,cos,abs,exp,PI,hypot,min,max,floor}=Math;
  const mobile=h>w, gain=mobile?1.32:1, duration=mobile?1.32:1;
  const clamp=v=>max(0,min(1,v)), ease=v=>(v=clamp(v),v*v*(3-2*v));
  function canvas(a,b,reads=false){
    const c=document.createElement('canvas'); c.width=a;c.height=b;
    const g=c.getContext('2d',reads?{willReadFrequently:true}:{});
    if(!g)throw Error('No Canvas 2D');
    return g;
  }
  function ramp(g,stops){
    for(const [v,c] of stops)g.addColorStop(v,c);
    return g;
  }
  const data={},mask={};
  for(const [k,[u,v]] of Object.entries(cfg.sprite)){
    const [x,y,a,b]=P[k],q=canvas(a,b);
    q.drawImage(atlas,u,v,a,b,0,0,a,b);
    data[k]=q.canvas;
    if(['sheet','book','cup','glass'].includes(k)){
      // The alpha also supplies the hit geometry (a coarser copy is enough for pointing).
      const hit=canvas(Math.ceil(a/5),Math.ceil(b/5));
      hit.drawImage(q.canvas,0,0,hit.canvas.width,hit.canvas.height);
      try{
        mask[k]=hit.getImageData(0,0,hit.canvas.width,hit.canvas.height).data;
      }catch{/* Local-file previews can use opaque bounds instead. */}
    }
  }
  function within(n,x,y,pad=0){
    const [l,t,a,b]=P[n];
    if(x<l-pad||x>=l+a+pad||y<t-pad||y>=t+b+pad)return false;
    if(!mask[n]){
      const u=(x-l)/a,v=(y-t)/b;
      if(n==='sheet')return u>.077*(1-v)-.012&&u<.825+v*.197&&v>.05-.05*u&&v<1-.041*u;
      if(n==='glass')return hypot((u-.5)*1.9,(v-.84)*1.15)<1||v>.82;
      if(n==='book'&&!mobile)return u>v*.11-.03&&u<.77+v*.33;
      return true;
    }
    const A=Math.ceil(a/5),B=Math.ceil(b/5);
    const u=floor((x-l)*A/a),v=floor((y-t)*B/b),r=Math.ceil(pad/5);
    for(let j=max(0,v-r);j<=min(B-1,v+r);j++)
      for(let i=max(0,u-r);i<=min(A-1,u+r);i++)
        if(mask[n][4*(j*A+i)+3]>80)return true;
    return false;
  }
  const [sx,sy,sw,sh]=P.sheet,[bx,by,bw,bh]=P.book,[ux,uy,uw,uh]=P.cup;
  const [ix,iy,iw,ih]=P.type,[fx,fy,fw,fh]=P.foil;
  const steam=vapor(mobile),cx=lx+lw*.5,cy=ly+lh*.63;
  const layers=[];
  function layer(x=0,y=0,a=w,b=h,k=1) {
    const g=canvas(Math.ceil(a*k),Math.ceil(b*k)),c=g.canvas;
    Object.assign(c.style,{left:100*x/w+'%',top:100*y/h+'%',width:100*a/w+'%',height:100*b/h+'%'});
    g.scale(c.width/a,c.height/b);g.translate(-x,-y);layers.push(c);
    return g;
  }
  const base=layer();base.drawImage(desk,0,0);
  const room=layer(0,0,w,h,.432);
  const left=mobile?0:850,top=mobile?387:0;
  const g=layer(left,top,w-left,h-top);
  const title=layer(ix,iy,iw,ih);
  title.drawImage(data.type,ix,iy);
  function tinted(n,color) {
    const q=canvas(data[n].width,data[n].height);
    q.drawImage(data[n],0,0);
    q.globalCompositeOperation='source-in';
    q.fillStyle=color;q.fillRect(0,0,q.canvas.width,q.canvas.height);
    q.globalCompositeOperation='source-over';
    return q.canvas;
  }
  function radial(stops){
    const q=canvas(180,180);
    q.fillStyle=ramp(q.createRadialGradient(90,90,0,90,90,90),stops);
    q.fillRect(0,0,180,180);return q.canvas;
  }
  function spot(ctx,blob,x,y,a,b,amount){
    if(amount<.001)return;
    ctx.globalAlpha=clamp(amount);ctx.drawImage(blob,x-a,y-b,2*a,2*b);ctx.globalAlpha=1;
  }
  const warm=radial([[0,'#fff3bd'],[.3,'#ffd992ac'],[.64,'#ffbb630e'],[1,'#ffb44400']]);
  const amber=radial([[0,'#f0a63cd0'],[.4,'#f0ac4c78'],[.75,'#f2b65a1c'],[1,'#f2b65a00']]);
  const pale=radial([[0,'#fffbe6'],[.35,'#fff6d8a8'],[.7,'#fff0c428'],[1,'#fff0c400']]);
  const shade=radial([[0,'#100917'],[.52,'#180c1c99'],[1,'#1d0e1e00']]);
  const glassDim=tinted('glass','#b3621b'),glassLit=tinted('glass','#fff7cf');
  const cupGold=tinted('cup','#ffda86');

  const night=canvas(Math.ceil(w/3),Math.ceil(h/3));

  night.fillStyle=ramp(night.createRadialGradient(cx/3,cy/3,0,cx/3,cy/3,mobile?333:470),[
    [0,'#51221042'],[.25,'#3820364a'],[.59,'#0d1c45b0'],[1,'#041939df']]);
  night.fillRect(0,0,night.canvas.width,night.canvas.height);
  // Leave most of the headline light, even during the low part of the lamp cycle.
  night.globalCompositeOperation='destination-out';
  night.fillStyle=ramp(night.createLinearGradient(0,0,mobile?0:411,mobile?180:0),
    [[0,'#0009'],[.76,'#000c'],[1,'#0000']]);
  night.fillRect(0,0,night.canvas.width,night.canvas.height);
  let events=[],trail=[],lastHit=[],clean=true;
  function locate(t,x,y){
    let best=Infinity,letter=-1;
    for(let i=0;i<letters.length;i++){
      const [l,b,r,d]=letters[i],dx=max(l-x,0,x-r),dy=max(b-y,0,y-d);
      if(dx<(mobile?20:12)&&dy<(i>=14?33:16)&&dx*dx+dy*dy<best){
        best=dx*dx+dy*dy;letter=i;
      }
    }
    if(letter>=0)return {kind:'letter',letter};
    if(within('sheet',x,y,5)){
      const dist=rows.map(([[a,b],[c,d]])=>abs(y-sy-b-(x-sx-a)*(d-b)/(c-a)));
      return {kind:'record',row:dist.indexOf(min(...dist))};
    }
    if(within('cup',x,y,12)||abs(x-tx)<rx*1.18&&y<ty&&y>ty-119)return {kind:'cup'};
    if(within('book',x,y,6))return {kind:'book'};
    if(within('glass',x,y,12)||y>ly-9&&y<ly+29&&abs(x-cx)<64||y>ly+lh-15&&y<foot+11&&abs(x-stem)<(y<foot-79?53:126))
      return {kind:'lamp'};
    return {kind:'wall'};
  }
  function tap(t,x,y,kind){
    const e={t,x,y,...locate(t,x,y)};
    if(kind==='record')Object.assign(e,{kind,row:2,x:sx+rows[2][0][0],y:sy+rows[2][0][1]});
    if(e.kind==='letter')lastHit[e.letter]=t;
    events.push(e);if(events.length>18)events.shift();
    return e.kind;
  }
  function brush(t,x,y,touch,anchor){
    const a=anchor?{t:anchor.t,x:anchor.u,y:anchor.v}:trail.at(-1);
    let dx=0,dy=0,speed=0;
    if(a&&t-a.t<.27){
      const diff=t-a.t,d=hypot(x-a.x,y-a.y);
      if(d<9&&diff<.03)return;
      speed=clamp(d/(max(.017,diff)*(touch?960:1540)));
      dx=(x-a.x)/max(d,1);dy=(y-a.y)/max(d,1);
    }
    trail.push({x,y,t,dx,dy,speed,touch});if(trail.length>14)trail.shift();
  }
  function clear(){events=[];trail=[];lastHit=[];}
  function response(t){
    let push=0,lift=0,light=0,heat=0,wind=0,pressure=0,tilt=0,book,record;
    const ls=[null,null,null],walls=[];
    for(const a of trail){
      const d=(t-a.t)/.73,q=a.speed*ease(1-d)*(a.touch?1.45:1);
      wind+=a.dx*q*.48;lift+=(.24-a.dy*.35)*q;push+=q*.14;
      heat+=q*.14;tilt+=a.dx*q*.075;
    }
    for(const a of events){
      const u=(t-a.t)/duration;
      const r=ease(u/.125)*ease(1-(u-.24)/1.22);
      const side=a.x<cx?1:-1;
      if(a.kind==='wall'&&u<1.42)walls.push(a);
      if(a.kind==='record'){
        ls[a.row]=a;record=a;
        lift+=r*.34;pressure=r;
      }
      if(a.kind==='book')book=a;
      if(a.kind==='cup'){
        const sign=a.x<tx?1:-1;
        heat+=r*1.7;tilt+=sign*ease(u/.2)*cos(7.8*(u-.21))*exp(-2.51*max(0,u-.22))*ease(2.1-u);
        wind-=r*sign*.71;
      }
      if(a.kind==='lamp'){
        light+=1.3*ease(u/.24)*ease((3.75-u)/2.3);
        wind+=r*.38;heat+=r*.27;
      } else {
        push+=r*(a.kind==='wall'?.81:.52);
        wind+=r*side*.31;
      }
      lift+=r*.25;
    }
    return {push:Math.tanh(push),lift:Math.tanh(lift),light:Math.tanh(light),
      heat:Math.tanh(heat),wind:Math.tanh(wind),tilt:Math.tanh(tilt*1.23),pressure,ls,book,record,walls};
  }
  // Warm wavefront with a narrow trailing penumbra. Each strand has a tapered head and tail.
  function caress(t,e){
    const u=(t-e.t)/duration,d=hypot(cx-e.x,cy-e.y),strength=ease(u/.13)*ease((1.41-u)/.63);
    const angle=Math.atan2(cy-e.y,cx-e.x);
    room.save();room.translate(e.x,e.y);room.rotate(angle);
    // A broad pool of lamplight, feathered on every side, glides from the touch to the lamp.
    const at=d*ease((u+.05)/1.2),long=max(150,d*.34)*gain;
    spot(room,amber,at-long*.3,0,long*1.25,112*gain,strength*.5);
    spot(room,pale,at+long*.12,0,long*.72,58*gain,strength*.85);
    room.restore();
  }
  function lighting(t,v,L){
    room.clearRect(0,0,w,h);
    const bright=v.light,move=bright*.86+v.push*.63;
    room.globalAlpha=clamp(.20-.24*L-.135*move);
    room.drawImage(night.canvas,0,0,w,h);
    room.globalAlpha=clamp(.175-.25*L-.24*move);
    room.drawImage(glassDim,lx,ly);
    room.globalAlpha=clamp(.48*bright+.17*v.push+max(0,L)*.085);
    room.drawImage(glassLit,lx,ly);
    room.globalAlpha=1;
    spot(room,warm,cx+v.wind*47,cy,lw*1.47,lh*2.18,.04+.11*L+.165*move);
    spot(room,warm,stem+58,foot-82,560,382,max(0,L*.087+move*.17));
    for(const a of v.walls.slice(-3))caress(t,a);
    for(const [n,dir,bias] of [['bookCast',-1,0],['cupCast',1,0],['sheetCast',mobile?-.6:.8,.24]]){
      const [x,y,,,a,b]=P[n],travel=L*.52+move;
      room.globalAlpha=clamp(.67+travel*.32+bias);
      room.drawImage(data[n],x+dir*travel*29,y+16*travel,a,b+12*travel);
    }
    room.globalAlpha=1;
  }
  function streak(ctx,mid,y,a,b,amount){
    if(amount<=.001)return;
    const grad=ctx.createLinearGradient(mid-a,y+b*.5-a*.25,mid+a,y+b*.5+a*.25);
    ctx.fillStyle=ramp(grad,[[0,'#ffca6600'],[.26,'#ffe19828'],[.45,'#ffe4a6c6'],[.507,'#fffdf3fb'],[.59,'#fff4bf85'],[.85,'#f9d88a0a'],[1,'#ffd58600']]);
    ctx.globalAlpha=clamp(amount);ctx.fillRect(mid-a-b*.36,y,2*a+b*.72,b);ctx.globalAlpha=1;
  }
  const leather=canvas(bw,bh),foil=canvas(fw,fh);
  function binding(t,v,L){
    const u=v.book?(t-v.book.t)/(duration*1.32):2,auto=((t+4.07)%7.12)/1.5;
    const k=leather;
    k.clearRect(0,0,bw,bh);k.drawImage(data.book,0,0);
    k.globalCompositeOperation='source-atop';
    k.globalAlpha=clamp(.11-L*.085+.59*ease(u/.085)*ease((1-u)*1.47)-v.light*.14);
    k.fillStyle='#041027';k.fillRect(0,0,bw,bh);k.globalAlpha=1;
    if(u<1){
      const a=ease(u/.17)*ease((1-u)*1.97),at=v.book.x-bx+(v.book.y-by-bh*.5)*.25;
      const pos=u<.17?-80+(at+80)*u/.17:at+(bw*1.55-at)*ease((u-.17)*1.36);
      streak(k,pos,0,61,bh,a*(mobile?.51:.43));
    }
    k.globalCompositeOperation='source-over';g.drawImage(k.canvas,bx,by);
    // Restore the registered foil over the cloth and confine specular highlights to the lettering.
    if(u<1||auto<1||v.light>0){
      foil.clearRect(0,0,fw,fh);foil.drawImage(data.book,bx-fx,by-fy);
      const p=u<1?u:auto;
      if(p<1)streak(foil,fw*(1.58*p-.29),0,55,fh,.91);
      foil.globalCompositeOperation='destination-in';foil.drawImage(data.foil,0,0);
      foil.globalCompositeOperation='source-over';
      g.drawImage(foil.canvas,fx,fy);
    }
  }
  function lettering(t){
    const auto=((t+7.97)%8.56)/1.84;
    const lettersActive=events.filter(a=>a.kind==='letter'&&t-a.t<duration*1.4&&a.t===lastHit[a.letter]);
    if(clean&&auto>=1&&!lettersActive.length)return;
    title.clearRect(ix,iy,iw,ih);title.drawImage(data.type,ix,iy);
    clean=auto>=1&&!lettersActive.length;
    title.globalCompositeOperation='source-atop';
    if(auto<1){
      const [x,y]=letters[14],a=ix+iw-x,b=iy+ih-y;
      title.save();title.beginPath();title.rect(x,y-3,a,b+3);title.clip();
      streak(title,x+a*(auto*1.62-.31),y-4,a*.21,b+4,.37*ease(auto*7)*ease((1-auto)*6));
      title.restore();
    }
    for(const a of lettersActive){
      const u=(t-a.t)/(duration*1.4),i=a.letter,[x,y,r,b]=letters[i];
      const gold=i>=14,q=ease(u/.045)*ease((1-u)*1.67);
      title.save();title.beginPath();title.rect(x,y,r-x,b-y);title.clip();
      title.globalAlpha=q;title.fillStyle=gold?(mobile?'#492702':'#58330a'):'#000109';
      title.fillRect(x,y,r-x,b-y);
      title.fillStyle=gold?'#ffd789':'#936f3b';
      title.globalAlpha=ease((u-.205)/.19)*ease((1-u)*2.06)*(mobile?.73:.56);
      title.fillRect(x,y,r-x,b-y);
      streak(title,x+(r-x)*(u*2.35-.14),y,max(10,(r-x)*.3),b-y,q*(mobile?.67:.49));
      title.restore();
    }
    title.globalCompositeOperation='source-over';
  }
  function brew(t,v,L,q){
    const a=.124*gain*(v.tilt>0?v.tilt*(mobile?.81:.92):v.tilt*.86),px=tx,py=uy+uh-6;
    // Roll about the foot. Keep the free surface almost horizontal while the bowl rotates.
    g.save();g.translate(px,py-abs(a)*31);g.rotate(a);g.translate(-px,-py);
    g.drawImage(data.cup,ux,uy);
    g.globalAlpha=clamp(.062*(L+1)+v.light*.16+v.heat*.18);
    g.drawImage(cupGold,ux,uy);g.globalAlpha=1;
    const bob=sin(2.04*t)*.66+v.heat*gain*3*sin(14*t);
    const slope=-a*.78+v.heat*sin(19*t+.31)*.045;
    g.save();g.translate(tx,ty);g.beginPath();
    // The near porcelain lip hides the front of the moving tea.
    g.moveTo(-rx-8,3);g.quadraticCurveTo(0,ry*2.05,rx+8,3);
    g.lineTo(rx-2,-2);g.quadraticCurveTo(0,-ry*4.5,-rx+2,-3);
    g.closePath();g.clip();
    g.rotate(slope);g.translate(0,bob);
    g.beginPath();g.ellipse(0,0,rx,ry*1.18,0,0,PI*2);g.clip();
    g.drawImage(data.water,-rx,-ry*1.18,2*rx,ry*2.36);
    g.fillStyle=ramp(g.createLinearGradient(-rx,0,rx,0),[[0,'#e990245b'],[.38,'#d16a082c'],[.85,'#61260d11'],[1,'#55350c22']]);
    g.fillRect(-rx,-25,rx*2,50);
    for(let j=0;j<3;j++){
      const y=(j-1)*ry*.56+v.heat*sin(13*t+j*1.75)*3;
      const x=rx*(.39*sin(t*2.43+.73*j)-.23);
      const wide=rx*(j===1?.46:.31);
      g.fillStyle=ramp(g.createLinearGradient(x-wide,0,x+wide,0),[[0,'#ffc34d00'],[.55,'#ffe8a5'],[1,'#ffd18800']]);
      g.globalAlpha=.26+.13*L+v.heat*.53;
      g.beginPath();g.moveTo(x-wide,y);
      g.bezierCurveTo(x-wide*.25,y-2-v.heat*6,x+wide*.55,y+2,x+wide,y);
      g.quadraticCurveTo(x,y+3+v.heat*4,x-wide,y);g.fill();
    }
    g.restore();g.restore();
    steam(g,t,tx+(py-ty)*sin(a),py-(py-ty)*cos(a)-abs(a)*31,v.heat,v.wind,q);
  }
  // Two changes of pen pressure and a dry, fine upstroke. Project each stroke into its row.
  function check(c,i,progress,dark) {
    if(progress<.001)return;
    const [[x,y],[a,b],[d,f]]=rows[i],r=[
      [-25,-2,-14,1,-9,12,-4,20,8,1,28,-36,54,-39],
      [-25,-10,-17,-7,-7,10,-2,18,8,3,17,-24,47,-40],
      [-26,-6,-17,-6,-11,13,-5,21,4,6,31,-38,56,-44]][i];
    const n=48,stop=progress*n,inner=[],outer=[];
    c.save();c.transform((a-x)/50,(b-y)/50,(d-x)/50,(f-y)/50,x,y);
    for(let j=0;j<=Math.ceil(stop);j++){
      const u=min(j,stop)/n,k=u<.35?0:6,v=k?(u-.35)/.65:u/.35,z=1-v;
      const C=j=>z*z*z*r[k+j]+3*z*z*v*r[k+j+2]+3*z*v*v*r[k+j+4]+v*v*v*r[k+j+6];
      const D=j=>z*z*(r[k+j+2]-r[k+j])+2*z*v*(r[k+j+4]-r[k+j+2])+v*v*(r[k+j+6]-r[k+j+4]);
      const dx=D(0),dy=D(1),w0=(1+.49*dark)*(.92+4.64*sin(PI*(.06+.94*Math.pow(u,.72))))*(1+.044*sin(39*u+i));
      const s=w0/hypot(dx,dy);
      inner.push([C(0)-s*dy,C(1)+s*dx]);outer.push([C(0)+s*dy,C(1)-s*dx]);
    }
    c.fillStyle=dark>.16?'#0b203c':i===2?'#1e4463':'#264868';
    c.globalAlpha=.94+dark*.06;
    c.beginPath();
    for(let j=0;j<inner.length;j++){
      if(j===17&&inner.length>19)c.quadraticCurveTo(-3.5,28,...inner[++j]);
      else c.lineTo(...inner[j]);
    }
    for(let j=outer.length-1;j>=0;j--)c.lineTo(...outer[j]);
    c.closePath();c.fill();
    if(dark>.1&&progress<.98){
      const a=inner.at(-1),b=outer.at(-1);
      c.fillStyle='#102c42';c.beginPath();c.arc((a[0]+b[0])/2,(a[1]+b[1])/2,4.6,0,PI*2);c.fill();
    }
    c.restore();
  }
  const card=canvas(sw,sh,true);
  // The bent tip occupies less than a tenth of the sheet. Integrate only that patch.
  const cornerW=Math.round(sw*.238),cornerH=Math.round(sh*.248);
  const bottom=sh-cornerH,tip=canvas(cornerW,cornerH);
  const out=tip.createImageData(cornerW,cornerH),project=new Float32Array(cornerW);
  const patch=canvas(284,190),pressOut=patch.createImageData(284,190);
  card.drawImage(data.sheet,0,0);
  let pixels=null;
  try{pixels=card.getImageData(0,0,sw,sh);}catch{/* file:// may disallow pixel reads */}
  const joined=canvas(sw,sh);
  const paperShade=tinted('sheet','#895420');
  const sheetShadow=paperShade.getContext('2d');
  sheetShadow.clearRect(0,bottom,cornerW,cornerH);
  function paperSurface(rise,push,press,q,dim){
    // Sample along the tangents of the free edge, compressing the paper as it rises.
    if(pixels){
      const a=pixels.data,d=out.data;
      for(let x=0;x<cornerW;x++)project[x]=rise*ease(1-x/cornerW);
      const step=q<.6?2:1;
      for(let y=0;y<cornerH;y+=step){
        const f=y/cornerH,z=f*f;
        for(let x=0;x<cornerW;x++){
          const dy=project[x]*z*(1+project[x]*f*1.6/cornerH),k=(y*cornerW+x)*4;
          const v=y+dy,l=v|0;
          if(l>=cornerH-1){d[k+3]=0;continue;}
          const alpha=v-l,src=((bottom+l)*sw+x)*4;
          // The bent part faces the lamp and picks up a little more direct illumination.
          const gain=1+dy*.0014-dim;
          for(let j=0;j<3;j++)d[k+j]=(a[src+j]+(a[src+j+sw*4]-a[src+j])*alpha)*gain+dim*(j===0?137:j===1?84:32);
          d[k+3]=a[src+3]+(a[src+3+sw*4]-a[src+3])*alpha;
        }
        if(step===2&&y+1<cornerH)d.copyWithin((y+1)*cornerW*4,y*cornerW*4,(y+1)*cornerW*4);
      }
      tip.putImageData(out,0,0);
    }else{
      tip.clearRect(0,0,cornerW,cornerH);
      for(let j=0;j<12;j++){
        const l=Math.round(cornerW*j/12),a=Math.round(cornerW*(j+1)/12)-l;
        tip.drawImage(data.sheet,l,bottom,a,cornerH,l,0,a,cornerH-rise*ease(1-j/12));
      }
    }
    // Rejoin in paper coordinates before rotation. Sampling two coincident
    // semi-transparent edges after the rotation would expose a hairline of wood.
    const target=push>0?joined:g;
    if(push>0)joined.clearRect(0,0,sw,sh);
    target.drawImage(card.canvas,0,0);
    target.drawImage(tip.canvas,0,bottom);
    if(push>.005&&pixels){
      // Local deflection and shading follow the gradient of the dent. Ink shares the paper's depth.
      const x0=Math.round(press.x-sx),y0=Math.round(press.y-sy);
      const x1=x0-142,y1=y0-95,src=pixels.data,d=pressOut.data;
      d.fill(0);
      for(let j=0;j<190;j++){
        const y=y1+j;
        if(y<0||y>=sh-1)continue;
        const b=(j-95)/95;
        for(let i=0;i<284;i++){
          const x=x1+i;
          if(x<0||x>=sw||(x<cornerW&&y>=bottom))continue;
          const a=(i-142)/142,v=b+.12*a,z=1-a*a-v*v;
          if(z<=0)continue;
          const depth=push*z*z,sy0=y-9.2*depth;
          if(sy0<0)continue;
          const l=sy0|0,f=sy0-l,s=(l*sw+x)*4,k=(j*284+i)*4;
          const light=1+depth*(.17*a+.18*v);
          for(let u=0;u<3;u++)d[k+u]=(src[s+u]+(src[s+sw*4+u]-src[s+u])*f)*light;
          d[k+3]=255*ease(z*4);
          if(src[s+3]<250||src[s+sw*4+3]<250)d[k+3]=0;
        }
      }
      patch.putImageData(pressOut,0,0);
      target.drawImage(patch.canvas,x1,y1);
    }
    if(dim>.002){target.globalAlpha=dim;target.drawImage(paperShade,0,0);target.globalAlpha=1;}
    if(push>0)g.drawImage(joined.canvas,0,0);
  }
  let lastInk='';
  function record(t,v,L,q){
    const phase=t%5.22;
    const fade=1-ease((phase-.26)/.5),start=ease((phase-1.03)/1.43);
    const tick=max(fade,start);
    const marks=rows.map((r,i)=>{
      const u=v.ls[i]?(t-v.ls[i].t)/duration:6,normal=i===2?tick:1;
      if(u>=2.6)return [normal,0];
      const show=max(1-ease(u/.102),ease((u-.033)/.482)),mix=ease((u-1.97)/.63);
      return [show+(normal-show)*mix,1-mix];
    });
    const key=marks.flat().map(x=>Math.round(x*160)).join('.');
    if(key!==lastInk){
      lastInk=key;card.clearRect(0,0,sw,sh);card.drawImage(data.sheet,0,0);
      marks.forEach(([u,d],i)=>check(card,i,u,d));
      if(pixels&&v.pressure>.005)pixels=card.getImageData(0,0,sw,sh);
      card.clearRect(0,bottom,cornerW,cornerH);
    }
    // Curl only the free lower-left corner, preserving the stationary contact further right.
    const cycle=ease((phase-.01)/.52)*ease((1.39-phase)/.91);
    const rise=gain*(3.1+2.93*sin(2.69*t-.92)+cycle*23.4+11*v.lift);
    const push=v.pressure*gain,press=v.record,xx=press?clamp((press.x-sx)/sw):.5;
    const bend=push*6.5;
    const rot=bend*(xx-.5)*.0053;
    spot(g,shade,sx+75,sy+sh-17+rise*.33,146,27+rise*.66,.57);
    g.save();
    g.translate(sx+sw*.5,sy+bend);g.rotate(rot);g.translate(-sw*.5,0);
    g.scale(1,1-.62*bend/sh);
    const dim=clamp(.087-.08*L-.105*v.light-.064*v.push);
    paperSurface(rise,push,press,q,dim);
    g.restore();
  }
  function draw(t,budget=1){
    events=events.filter(e=>t-e.t<5.1);trail=trail.filter(e=>t-e.t<.74);
    const v=response(t),q=clamp(budget-.028*max(0,events.length-5));
    const L=.86*sin(t*1.44+.46)+.14*sin(.97*t+.22);
    lighting(t,v,L);g.clearRect(left,top,w-left,h-top);
    binding(t,v,L);brew(t,v,L,q);record(t,v,L,q);lettering(t);
  }
  return {draw,layers,w,h,locate,clear,tap,brush};
}


  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="돌봄 기록지의 저녁 체크 다시 그리기"></button>'+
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
      const plates=await Promise.all(['desk-'+k+'.webp','care-'+k+'.webp'].map(load));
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
    if(active(e)&&e.detail===0)art.tap(t,0,0,'record');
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
