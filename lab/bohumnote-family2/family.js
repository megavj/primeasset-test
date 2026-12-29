/* 보험노트 | 가족사진 실사 · 바닷가의 세 사람 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"line":[711,495,1200,506],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"frame":[1735,329,2111,643],"glass":[1769,364,307,241],"sea":[1769,364,307,241],"outline":"M1386 627L1401.1 194Q1401.4 182.3 1412 183L1651 185.3L1652 183L1664 183.2L1665 185.8L1679 186.1Q1698.4 186.3 1698.4 204L1691.8 618Q1692.1 644 1674.5 643.1L1659 642L1658 645L1646 644.6L1645 641.6L1393 630Q1386 630 1386 627Z","wall":[1320,0,852,623],"foil":[1430,292,0,293,209,124],"transmission":[1278,-157,1141,637,217,293,254,142]};
const mobile={"w":1122,"h":1192,"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"line":[40,442,575,451],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"frame":[413,562,1075,1036],"glass":[451,602,584,392],"sea":[469,593,523,407],"outline":"M62.4 1029L74.8 550Q74.6 539.7 84.2 540.3L329.8 540.3L331.6 538.2L345.2 538.2L346 540.7L360.8 541.2Q379 541 378.7 561L375.4 1008.7Q375.4 1033 357 1031.9L346 1031.9L345 1035L331 1035L330 1032L72 1032Q62.4 1032 62.4 1029Z","wall":[468,0,654,1020],"foil":[92,657,0,408,229,129],"transmission":[426,-157,943,841,237,408,210,187]};
// Registered in original photo coordinates. The print and the contact
// shadows are stationary. Only moving, cropped planes enter the paint loop.
function compose(c,photo,detail){
  const {w,h,ink,letters,parts,line,foil,glass,frame,sea}=c;
  const m=h>w,[fx,fy,fs,ft,fw,fh]=foil,[ix,iy,iw,ih]=ink;
  const {sin,cos,hypot,abs,min,max,ceil,floor,exp,PI,sqrt}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
  function surface(width,height,read=false){
    const el=document.createElement('canvas');el.width=width;el.height=height;
    return el.getContext('2d',read?{willReadFrequently:true}:undefined);
  }
  const layers=[];
  function layer(x,y,W,H,z=1,vertical=z){
    const a=surface(ceil(z*W),ceil(vertical*H)),el=a.canvas;
    Object.assign(el.style,{left:x*100/w+'%',top:y*100/h+'%',width:W*100/w+'%',height:H*100/h+'%'});
    layers.push(el);return a;
  }
  function stamp(sx,sy,W,H,color){
    const a=surface(W,H);a.drawImage(detail,sx,sy,W,H,0,0,W,H);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H);}
    return a.canvas;
  }
  const g=layer(0,0,w,h),black=stamp(0,0,iw,ih,'#000104'),burnish=stamp(0,0,iw,ih,'#461802');
  const metal=stamp(fs,ft,fw,fh),glint=surface(fw,fh);
  const cover=new Path2D(c.outline),sill=m?1021:623,lip=m?1108:678;
  const bx=m?60:1384,by=m?536:181,br=m?392:1717,bb=m?1038:650;
  const spine=y=>m?75-.025*(y-550):1401-.034*(y-194);
  const foot=x=>m?1037:638+.043*(x-1387);
  const [px,py,pw,ph]=glass,[xl,yt,xr,yb]=frame;
  const [wx,wy,ww]=c.wall,wh=m?720:501;
  const shore=makeShore(surface,photo,sea,m);
  let smallShore, useSmall=false;
  function hit(t,x,y){
    for(let i=letters.length-1;i>=0;--i)
      if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:20};
    if(inBox(x,y,frame,2))return {kind:'frame'};
    if(x>=spine(y)-2&&x<=br&&y>=by&&y<=foot(x)+3)return {kind:'book'};
    return {kind:y>=sill?'shelf':'wall'};
  }
  const events=[],trail=[];
  let prev=null,crest=-Infinity,following=-Infinity;
  function clear(){events.length=trail.length=0;prev=null;crest=following=-Infinity;}
  function tap(t,x,y){
    const e={...hit(t,x,y),t,x,y};
    if(e.kind==='frame'){
      // A second tap sends the next breaker. Never cut away mid-surge.
      if(t>=following&&following>crest)crest=following;
      if(t-crest>=2.94)crest=t;
      else following=crest+2.94;
    }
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
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
  }
  // Each breeze bends a branch first, then its sprigs. Both its arrival
  // and decay vary from one gust to the next. No repeating time window.
  const start=k=>k*6.63+(k?2.48*(hash(k+15)-.5):0);
  function air(t){
    let k=floor(t/6.63);
    if(start(k)>t)--k;else if(start(k+1)<=t)++k;
    const a=t-start(k),span=3.28+1.29*hash(k+3),tail=ease(a/span);
    const gust=ease(a/.98)*(1-ease((a-1)/max(2,span-1)))*(k?.71+.52*hash(k):1);
    const f={t,rise:ease(t/.86),gust,phase:t+.48*(k+tail),type:[],dx:0,dy:0,book:0,
      wall:0,shelf:0,wave:-1,flash:-1,light:0};
    const age=t-(following>crest&&t>=following?following:crest);
    if(age>=0&&age<2.96)f.wave=age;
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.6){trail.splice(n,1);continue;}
      const v=.48*ease(age/.14)*exp(-age*3.82);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],real=t-e.t,age=real/(m?1.15:1),{kind,i}=e;
      if(real<0)continue;
      if(real>3.4){events.splice(n,1);continue;}
      const pressed=ease(age/.12)*(1-ease((age-.34)/.82));
      if(kind==='letter'&&pressed)f.type.push([i,pressed]);
      const lift=ease(age/.305)*(1-ease((age-.34)/1.08));
      if(kind==='book'&&lift>f.book){f.book=lift;f.flash=age;}
      const swell=ease(age/.26)*(1-ease((age-.37)/1.87));
      if(kind==='wall'&&swell>f.wall){f.wall=swell;f.at=e;f.age=age;}
      if(kind==='shelf'&&swell>f.shelf){f.shelf=swell;f.sx=e.x;f.step=age;}
      if(kind==='frame')f.light=max(f.light,swell);
    }
    const u=f.phase;
    const gustSide=hash(k+6)>.49||!k?-1:1;
    const pressure=f.gust*gustSide;
    const side=f.wall?(f.at.x>w*.69?-1:1):0;
    f.bend=f.rise*(.57*sin(1.59*u+.31*sin(.55*t))+.39*sin(.85*u-.43)+.17*sin(2.82*u+.72)+pressure*1.55);
    f.turn=f.rise*(.51*sin(1.71*u+.76)+.24*sin(.51*u+1.6)+.8*pressure);
    f.push=side*f.wall*(m?1.85:1.36);
    return f;
  }

  // Two sets of openings, at different focal distances. The large, soft
  // shapes come from the sunlit plaster itself. Split at feathered diagonals
  // so adjacent boughs can open and close the space between them.
  const [ox,oy,ow,oh,tx,ty,tw,th]=c.transmission;
  const scan=stamp(tx,ty,tw,th,m?'#573c33':'#4a342a');
  const lobes=[];
  for(let i=0;i<5;i++){
    const a=surface(tw,th);
    a.drawImage(scan,0,0);
    const grad=a.createLinearGradient(0,0,.48*tw,th);
    for(const [y,v] of [[0,0],[.25,1],[.5,2],[.75,3],[1,4]])
      grad.addColorStop(y,i===v?'#000':'transparent');
    a.globalCompositeOperation='destination-in';a.fillStyle=grad;a.fillRect(0,0,tw,th);
    // Restrict resampling to this diagonal's nonzero support. The stops
    // above are at quarters of the projection along (.48*tw,th).
    const x=.48*tw,y=th,d=(x*x+y*y)*.25;
    const l=max(0,floor(((i-1)*d-y*th)/x)-2);
    const t=max(0,floor(((i-1)*d-x*tw)/y)-2);
    const W=min(tw,ceil((i+1)*d/x)+2)-l,H=min(th,ceil((i+1)*d/y)+2)-t;
    const region=surface(W,H);region.drawImage(a.canvas,-l,-t);
    lobes.push([region.canvas,ox-w+l*ow/tw,oy+t*oh/th,W*ow/tw,H*oh/th]);
  }
  // Tapered, curved blades in small, differently focused clusters. Cache
  // the optical penumbra at setup. No canvas filter or pixel read per frame.
  function sprig(seed,soft){
    const r=()=>hash(++seed),W=118,H=84;
    const a=surface(W,H,true);
    a.save();a.translate(107,39);
    a.strokeStyle=a.fillStyle='#352413';
    a.lineWidth=1.72;a.beginPath();a.moveTo(0,0);a.quadraticCurveTo(-29,-5,-70,4);a.stroke();
    function leaf(x,y,L,B,angle){
      a.save();a.translate(x,y);a.rotate(angle);
      a.beginPath();a.moveTo(0,0);a.lineTo(-5,.9);
      a.bezierCurveTo(-L*.37,B*.84,-L*.67,B,-L,.14*B);
      a.bezierCurveTo(-.69*L,-.57*B,-.49*L,-1.08*B,-5,-.39);
      a.closePath();a.fill();a.restore();
    }
    for(let n=0;n<8;n++){
      const d=n*8.7+4*r(),sgn=n%2===0?1:-1;
      leaf(-d,4*(d/68)**2-1.8*sin(d/24),20+17*r(),5+6*r(),sgn*(.39+.78*r()));
    }
    leaf(-64,3,29+r()*4,8.3,-.13);
    a.restore();
    const im=a.getImageData(0,0,W,H),D=im.data,s=new Float32Array(W*H),tmp=s.slice();
    for(let i=0;i<s.length;i++)s[i]=D[4*i+3];
    const R=ceil(soft*3),weights=[];let total=0;
    for(let j=-R;j<=R;j++){const v=exp(-j*j/(2*soft*soft));weights.push(v);total+=v;}
    for(let j=0;j<weights.length;j++)weights[j]/=total;
    for(let i=0;i<s.length;i++){
      const x=i%W;
      for(let k=max(-R,-x);k<=min(R,W-1-x);k++)tmp[i]+=weights[k+R]*s[i+k];
    }
    for(let i=0;i<s.length;i++){
      let v=0;
      for(let k=-R;k<=R;k++)v+=weights[k+R]*(tmp[i+k*W]||0);
      D[4*i]=59;D[4*i+1]=40;D[4*i+2]=27;D[4*i+3]=v*ease((W-i%W)/15);
    }
    a.putImageData(im,0,0);return a.canvas;
  }
  const twigs=[sprig(13,1.04),sprig(28,2.48),sprig(56,1.27),sprig(89,4)];
  const tips=m?[[1186,-42,-.54,3.65],[1146,103,-.94,3.06],[1221,189,-.52,4.1],
    [1129,314,-.91,3.36],[1074,307,-.57,3.92],[1182,544,-.94,4.6],[1031,-72,-.84,3.19]]:
    [[2200,-47,-.59,3.07],[2266,52,-.92,3.45],[2214,152,-.68,2.85],
    [2216,276,-.73,3.6],[1820,-45,-.54,3.66],[1878,-63,-.79,3.4],[2340,363,-.72,4.31]];
  function twig(a,i,x,y,r,s,p){
    a.save();a.globalAlpha=p;a.translate(x,y);a.rotate(r);a.scale(s,s);
    a.drawImage(twigs[i%4],-107,-39);a.restore();
  }
  const Z=m?.233:.258,sw=ceil(ww*Z),sh=ceil(wh*Z);
  const tree=surface(sw,sh),plaster=layer(wx,0,ww,wh,Z);
  const edgeFade=tree.createLinearGradient(0,sh-21,0,sh);
  edgeFade.addColorStop(0,'transparent');edgeFade.addColorStop(1,'#000');
  const wallGate=surface(sw,sh),paint=wallGate.createImageData(sw,sh);
  // The book shadows, the walnut, and the occluded edge behind the frame
  // stay in shadow even when a gap in the canopy passes directly over them.
  for(let j=0;j<sh;j++)for(let i=0;i<sw;i++){
    const x=wx+(i+.5)*ww/sw,y=(j+.5)*wh/sh;
    const inside=(x>xl-1&&x<xr+1&&y>=yt-1)||(!m&&x<br&&y>by&&x>spine(y));
    const side=m?ease((x-650+.21*y)/210):ease((x-1372+.37*y)/205);
    const bound=m?ease((x-(580+207*ease((264-y)/101)))/110):
        max(ease((by+3-y)/27),ease((x-1711)/37));
    const strength=inside?0:side*bound*ease((yt+132-y)/152);
    paint.data[4*(j*sw+i)+3]=strength*255;
  }
  wallGate.putImageData(paint,0,0);
  function crown(f,q){
    const {t,phase:u,rise,gust,bend,turn,dx,dy,push}=f;
    tree.setTransform(sw/ww,0,0,sh/wh,-wx*sw/ww,0);
    tree.clearRect(wx,0,ww,wh);
    tree.globalCompositeOperation='lighter';
    const scale=m?1.44:1;
    for(let j=0;j<5;j++){
      const i=j-2,delay=i*.74;
      const slip=rise*sin(1.93*u+delay+.46*sin(.83*t+2.7*i));
      const roll=rise*cos(2.19*u+delay+.16*sin(.74*t+i));
      const depth=scale*(.9+.11*i);
      const sx=depth*(bend*36+slip*(12+5*gust)+dx*28+push*(56-5*i));
      const sy=depth*(turn*28+roll*(11+6*gust)+dy*29+push*(24+4*i));
      tree.save();tree.translate(w+186*Math.tanh(sx/186),93*Math.tanh(sy/93));
      tree.transform(1+.063*slip+.034*push,.074*roll+.016*bend,-.062*slip,.99+.01*(1-rise)+.061*roll,0,0);
      tree.drawImage(...lobes[j]);
      tree.restore();
    }
    tree.globalCompositeOperation='source-over';
    if(!rise&&!f.wall)return;
    const economy=ease((q-.43)*3.7);
    for(let i=0;i<tips.length;i++){
      if((i===1||i===3||i===6)&&!economy)continue;
      const [x,y,r,s]=tips[i],z=i*2.82;
      const pulse=sin(2.24*u+z+sin(t*.81+i)*.4),wave=cos(1.49*u+.7*z);
      const str=scale*(1+.55*gust);
      const a=r+.096*bend+.081*wave+.052*pulse+.13*push;
      const focus=(i===4?.77:.38)+.12*sin(1.7*u+i)+.08*gust;
      twig(tree,i,x+scale*(38*bend+21*dx+46*push)+str*13*wave,
        y+scale*(21*turn+16*dy+29*push)+str*12*pulse,a,s*(1+.052*wave),
        clip((rise*focus+.29*f.wall)*(i===1||i===3||i===6?economy:1)));
    }
    tree.resetTransform();
    tree.globalCompositeOperation='destination-out';tree.fillStyle=edgeFade;
    tree.fillRect(0,sh-21,sw,21);tree.globalCompositeOperation='source-over';
  }
  function wall(f){
    plaster.clearRect(0,0,sw,sh);
    plaster.globalAlpha=(m?.263:.308)+f.wall*.066;
    plaster.drawImage(tree.canvas,0,0);
    plaster.globalAlpha=1;
    plaster.globalCompositeOperation='destination-in';plaster.drawImage(wallGate.canvas,0,0);
    plaster.globalCompositeOperation='source-over';
  }
  // Undo just the photographed loss of sunlight once. At t=0 the matching
  // alpha shadow puts it back. The fine plaster texture stays stationary.
  g.drawImage(photo,0,0);
  crown(air(0),1);wall(air(0));
  const sunlit=surface(sw,sh);sunlit.drawImage(plaster.canvas,0,0);
  sunlit.globalCompositeOperation='source-in';sunlit.fillStyle=m?'#a8bcb9':'#b1c2be';
  sunlit.fillRect(0,0,sw,sh);
  g.save();g.globalCompositeOperation='lighter';g.drawImage(sunlit.canvas,wx,0,ww,wh);g.restore();
  const litWall=surface(ww,wh);
  litWall.drawImage(g.canvas,-wx,0);
  // Each surface samples the same projected image. The tilt of the
  // notebook, inset glass and shallow angle of the shelf are all different.
  const wood=layer(xl,yt,xr-xl,yb-yt,.30),paper=layer(bx,by,br-bx,bb-by,.29);
  const ledge=layer(0,sill,w,h-sill,.22,.42);
  const glassPass=surface(wood.canvas.width,wood.canvas.height);
  const rimMask=new Path2D();
  rimMask.rect(xl,yt,xr-xl,yb-yt);rimMask.rect(px,py,pw,ph);
  const glassPath=new Path2D();glassPath.rect(px,py,pw,ph);
  function place(a,x,y,W,H){
    const u=a.canvas.width/W,v=a.canvas.height/H;
    a.setTransform(u,0,0,v,-u*x,-v*y);a.clearRect(x,y,W,H);
  }
  const glaze=surface(wood.canvas.width,wood.canvas.height);
  const shadowGate=surface(paper.canvas.width,paper.canvas.height);
  place(shadowGate,bx,by,br-bx,bb-by);
  shadowGate.fill(cover);
  shadowGate.resetTransform();shadowGate.globalCompositeOperation='destination-out';
  const su=shadowGate.canvas.width/(br-bx),sv=shadowGate.canvas.height/(bb-by);
  shadowGate.drawImage(metal,(fx-bx)*su,(fy-by)*sv,fw*su,fh*sv);
  place(glaze,xl,yt,xr-xl,yb-yt);
  const sheen=glaze.createLinearGradient(px,py,px+.18*pw,py+.76*ph);
  sheen.addColorStop(0,'#fff0cf5e');sheen.addColorStop(.43,'#ffeed538');sheen.addColorStop(.71,'#fff2da05');sheen.addColorStop(1,'transparent');
  glaze.fillStyle=sheen;glaze.fillRect(px,py,pw,ph);
  function reflect(f){
    const {rise,bend,turn,gust,wall,light}=f;
    place(wood,xl,yt,xr-xl,yb-yt);
    wood.save();wood.clip(rimMask,'evenodd');
    wood.globalAlpha=rise*(.23+.041*gust)+wall*.11;
    wood.transform(1,.019,.06,1,-64,-84);
    wood.drawImage(tree.canvas,wx,0,ww,wh);wood.restore();
    // An aperture in the branches is a faint warm reflection in the sky
    // side of the print. No glint is painted across the three walkers.
    place(glassPass,xl,yt,xr-xl,yb-yt);
    glassPass.drawImage(glaze.canvas,xl,yt,xr-xl,yb-yt);
    glassPass.save();glassPass.resetTransform();
    glassPass.globalCompositeOperation='destination-out';
    glassPass.drawImage(tree.canvas,-(ww-pw*1.1)*.31-bend*4,-.15*ph*.31+turn*2,ww*.33,wh*.33);
    glassPass.restore();
    wood.globalAlpha=clip(.78*rise+.19*gust+.28*light);
    wood.drawImage(glassPass.canvas,xl,yt,xr-xl,yb-yt);wood.globalAlpha=1;
    place(paper,bx,by,br-bx,bb-by);
    paper.save();
    paper.globalAlpha=rise*(m?.30:.28)+wall*.085;
    const lean=m?.13:.18;
    paper.transform(1,0,-lean,1.16,bx-wx-.42*ww+by*lean,by-12);
    paper.drawImage(tree.canvas,wx,0,ww,wh);paper.restore();
    paper.resetTransform();paper.globalCompositeOperation='source-in';
    paper.fillStyle='#020712';paper.fillRect(0,0,paper.canvas.width,paper.canvas.height);
    paper.globalCompositeOperation='destination-in';
    paper.drawImage(shadowGate.canvas,0,0);paper.globalCompositeOperation='source-over';
  }
  const stepMask=surface(ledge.canvas.width,ledge.canvas.height);
  const shad=stepMask.createImageData(stepMask.canvas.width,stepMask.canvas.height);
  for(let j=0;j<stepMask.canvas.height;j++)for(let i=0;i<stepMask.canvas.width;i++){
    const x=(i+.5)*w/stepMask.canvas.width,y=sill+(j+.5)*(h-sill)/stepMask.canvas.height;
    const contact=x>=bx-6&&x<br+6?foot(x):x>=xl-7&&x<xr+3?yb:sill;
    shad.data[4*(j*stepMask.canvas.width+i)+3]=255*ease((y-contact-2)/(m?20:14));
  }
  stepMask.putImageData(shad,0,0);
  // Sample an aperture from the original sunlit patch. Its edges taper
  // before reaching the rim of the tile, even on an outermost shelf tap.
  const pool=surface(152,83);
  const tint=pool.createLinearGradient(0,0,152,0);
  tint.addColorStop(0,'transparent');tint.addColorStop(.33,'#fff6da');
  tint.addColorStop(.64,'#fff6dc');tint.addColorStop(1,'transparent');
  pool.fillStyle=tint;pool.fillRect(0,0,152,83);
  pool.globalCompositeOperation='destination-out';
  pool.drawImage(scan,152-(w-ox+33)*.257,-(116-oy)*.263,ow*.257,oh*.263);
  pool.globalCompositeOperation='destination-in';
  const fade=pool.createLinearGradient(0,0,0,83);
  fade.addColorStop(0,'transparent');fade.addColorStop(.28,'#000');
  fade.addColorStop(.72,'#000');fade.addColorStop(1,'transparent');
  pool.fillStyle=fade;pool.fillRect(0,0,152,83);
  function shelf(f){
    const {bend,turn,shelf:p,rise,dx,dy,phase:u}=f;
    place(ledge,0,sill,w,h-sill);
    const span=m?1310:1620;
    for(let face=0;face<2;face++){
      ledge.save();ledge.beginPath();
      ledge.rect(0,face?lip:sill,w,face?h-lip:lip-sill);ledge.clip();
      const offset=w-span+136+24*dx+16*dy+32*bend+112*p;
      const depth=m?328:286;
      const yscale=face?.96:(lip-sill)/depth;
      ledge.translate(offset,lip);
      ledge.transform(1,0,face?-.23:-.96,yscale,0,0);
      ledge.globalAlpha=rise*(face?.16:.235)+p*.047;
      ledge.drawImage(tree.canvas,0,-depth-(m?103:28),span,m?706:696);
      for(let i=0;i<5;i++){
        if(i%2&&f.quality<=.44)continue;
        const x=span*(.17+.219*i)-85+32*sin(.84*u+i*1.7)+12*bend;
        const a=-.52+.1*turn+.117*cos(1.94*u+2.35*i);
        twig(ledge,i,x,8+39*sin(u+i)+16*turn,a,(m?4.4:4.9)+.46*sin(u+i),rise*.15*(i%2?ease((f.quality-.44)*4):1));
      }
      ledge.restore();
    }
    if(p){
      ledge.save();
      const x=f.sx+129*p-101*sin(f.step*3.4);
      ledge.translate(x,lip);ledge.transform(1,0,-.65,.43,0,0);
      for(let i=0;i<3;i++)twig(ledge,i,56+i*160,-101+(i%2)*98,-.51+.31*sin(f.step*4.1+i),m?4.2:4.65,p*(m?.30:.24));
      ledge.globalAlpha=p*(m?.85:.71);
      ledge.drawImage(pool.canvas,-383+93*sin(f.step*4.8+.32),-252+45*cos(f.step*5),600,449);
      ledge.restore();
    }
    ledge.resetTransform();ledge.globalCompositeOperation='destination-in';
    ledge.drawImage(stepMask.canvas,0,0);ledge.globalCompositeOperation='source-over';
  }

  // Keep just one opaque still. Local repairs to the book, sea and type
  // are repainted only during an interaction or when the gesture ends.
  const cloth=surface(br-bx,bb-by);
  cloth.translate(-bx,-by);cloth.clip(cover);cloth.drawImage(photo,0,0);
  const closed=surface(br-bx+10,bb-by+31);
  closed.drawImage(g.canvas,-bx+5,-by+26);
  const pages=surface(br-bx,bb-by);
  pages.translate(-bx,-by);pages.clip(cover);
  // Extend the real cream page edge under the cover, then shade the
  // narrow return along the bottom and the back of the elastic.
  pages.drawImage(photo,m?381:1701,m?592:305,5,m?360:261,bx,by,br-bx,bb-by);
  const rim=pages.createLinearGradient(br-32,by,br-8,by+.012*(br-bx));
  rim.addColorStop(0,'#1c110bd5');rim.addColorStop(.58,'#402a1d91');rim.addColorStop(1,'#9d74373b');
  pages.fillStyle=rim;pages.fillRect(bx,by,br-bx,bb-by);
  const loop=m?337:1652;
  pages.fillStyle='#101827';
  pages.beginPath();pages.moveTo(loop-17,bb-24);pages.lineTo(loop-3,bb-24);
  pages.lineTo(loop+8,bb);pages.lineTo(loop-6,bb);pages.fill();
  function board(f){
    const v=f.book;
    if(v<=0)return;
    g.save();g.globalAlpha=min(1,v*4);
    g.drawImage(pages.canvas,bx,by);
    g.restore();
    // The outer edge swings about the spine. Its shadow remains on the
    // page block. The lettering, rule and band undergo one rigid motion.
    const angle=v*(m?13.2:8.3)/(br-bx-21),loss=angle*.71,slope=m?.025:.034;
    g.save();g.translate(spine(by),by);
    g.transform(1-loss,-angle,-slope*loss,1-slope*angle,0,0);
    g.translate(-spine(by),-by);g.drawImage(cloth.canvas,bx,by);
    g.globalCompositeOperation='lighter';g.globalAlpha=(m?.29:.205)*v;
    g.drawImage(cloth.canvas,bx,by);
    g.globalCompositeOperation='source-over';
    const k=fw*(1.14-1.46*ease(f.flash/.751));
    const grad=glint.createLinearGradient(k-69,6,k+55,44);
    for(const [t,col] of [[0,'#a06a27'],[.23,'#d09744'],[.45,'#fff5b3'],[.56,'#ffffe9'],[.75,'#e7b659'],[1,'#bf8337']])grad.addColorStop(t,col);
    glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
    g.globalAlpha=v*(m?.99:.88);g.drawImage(glint.canvas,fx,fy);g.restore();
  }
  const local=surface(162,110);
  const glyphs=i=>parts[i]||[i===20?line:letters[i]];
  let wasOpen=false,wasWave=false,wasInk=[],lastLocal;
  function restore(x,y,a,b){
    g.drawImage(photo,x,y,a,b,x,y,a,b);
    const X=max(wx,x),W=x+a-X,H=min(wh-y,b);
    if(W>0&&H>0)g.drawImage(litWall.canvas,X-wx,y,W,H,X,y,W,H);
  }
  function inside(f){
    if(wasWave)restore(px,py+floor(ph*.45),pw,ceil(ph*.55));
    if(wasOpen)g.drawImage(closed.canvas,bx-5,by-26);
    if(lastLocal){restore(...lastLocal);lastLocal=null;}
    for(const [i] of wasInk)for(const [x,y,r,b] of glyphs(i))restore(x,y,r-x,b-y);
    // A touch beyond the large sun patch catches the next soft branch.
    if(f.wall&&f.at.x<(m?776:wx+135)){
      const D=m?567:630,Y=m?411:374;
      const x=clip(floor(f.at.x-D*.49),0,w-D),y=clip(floor(f.at.y-Y*.6),0,sill-Y);
      const u=f.age,z=f.wall;
      local.clearRect(0,0,162,110);
      local.save();local.scale(162/D,110/Y);local.translate(-x,-y);
      for(let i=0;i<3;i++)twig(local,i+1,f.at.x+119+i*79+89*sin(u*3.1+i)-72*z,
         f.at.y+14-i*77+15*cos(u*4+i),-.48-.19*i+.19*sin(3*u+i),3.1+i*.61,z*(m?.245:.208));
      local.globalCompositeOperation='destination-out';
      local.drawImage(black,ix,iy);
      const feather=(a,b)=>{
        const v=local.createLinearGradient(x,y,x+a,y+b);
        for(const [j,s] of [[0,'transparent'],[.25,'#000'],[.75,'#000'],[1,'transparent']])v.addColorStop(j,s);
        local.globalCompositeOperation='destination-in';local.fillStyle=v;local.fillRect(x,y,D,Y);
      };
      feather(D,0);feather(0,Y);local.restore();
      g.save();g.beginPath();g.rect(0,0,w,sill);
      g.rect(xl,yt,xr-xl,yb-yt);g.rect(bx,by,br-bx,bb-by);
      g.clip('evenodd');
      g.drawImage(local.canvas,x,y,D,Y);g.restore();lastLocal=[x,y,D,Y];
    }
    if(f.wave>0){
      if(!wasWave)useSmall=f.quality<.76;
      if(useSmall&&!smallShore)smallShore=makeShore(surface,photo,sea,m,.75);
      g.save();g.clip(glassPath);(useSmall?smallShore:shore)(g,f.wave);g.restore();
    }
    board(f);
    for(const [i,v] of f.type){
      g.globalAlpha=v*(m?1:.9);
      for(const [x,y,r,b] of glyphs(i))g.drawImage(i<14?black:burnish,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
    wasOpen=f.book>0;wasWave=f.wave>0;wasInk=f.type;
  }
  function draw(t,q=1){
    const f=air(t);
    f.quality=q;
    inside(f);crown(f,q);wall(f);reflect(f);shelf(f);
  }
  return {draw,layers,w,h,tap,brush,clear};
}

// The inset print has its own horizon, exposure and perspective. Only the
// water below the horizon is updated, and only for the duration of a tap.
function makeShore(surface, photo, box, mobile, scale=mobile?1.25:1) {
  const [left,top,width,height]=box, X=mobile?-16:0,Y=120;
  const W=(292-X)*scale,H=120*scale,step=1/scale;
  const {min,max,abs,floor}=Math, sat=x=>max(0,min(1,x)), smooth=x=>(x=sat(x),x*x*(3-2*x));
  const sea=surface(W,H,true);
  // Hold out the three walkers in coordinates of the original beach print.
  // Rasterise the matte locally, so file: previews never read the photo.
  sea.scale(scale,scale);sea.translate(-X,0);
  function hold(points) {
    sea.beginPath();sea.moveTo(points[0],points[1]-Y);
    for(let n=2;n<points.length;n+=2)sea.lineTo(points[n],points[n+1]-Y);
    sea.closePath();sea.fill();sea.stroke();
  }
  sea.lineJoin='round';sea.lineWidth=1.45;
  if(mobile) {
    hold([130,120,140,114,149,117,154,123,157,144,158,153,157,155,154,155,154,148,150,138,151,154,150,175,146,187,148,190,143,190,142,159,141,159,141,174,140,191,136,191,137,186,134,174,132,150,132,137,130,147,130,154,125,152,126,144,127,131]);
    hold([170,147,175,142,179,146,179,153,183,158,185,166,183,167,180,163,181,177,179,188,180,191,176,191,175,178,174,178,174,191,170,191,170,181,169,177,169,163,166,166,164,165,166,159,171,153]);
    hold([194,125,201,121,205,119,215,125,219,151,219,156,216,156,216,151,213,139,214,154,212,167,211,180,209,185,210,191,206,191,205,159,204,159,204,191,200,191,201,185,198,171,195,149,196,141,192,150,192,156,189,156,191,143]);
  } else {
    hold([130,119,139,114,147,116,154,121,157,135,157,147,158,152,155,155,153,151,153,145,148,134,151,149,149,160,148,173,145,185,147,189,142,190,142,160,141,160,140,172,140,190,136,190,136,184,133,171,133,164,131,149,132,140,130,144,130,152,127,152,125,150,126,145,126,134]);
    hold([169,145,172,142,177,142,179,146,177,152,183,156,185,166,183,167,180,162,180,177,178,186,179,191,175,191,175,177,173,177,173,191,170,191,169,175,169,161,166,166,164,165,166,157,171,152]);
    hold([193,125,200,121,202,118,207,118,215,124,219,149,218,155,216,155,214,143,212,138,213,153,210,172,209,188,210,191,205,191,205,159,203,159,203,172,204,191,199,190,200,184,197,169,195,149,196,139,193,154,189,155,190,147]);
  }
  sea.resetTransform();
  const matte=sea.getImageData(0,0,W,H).data;
  const image=sea.createImageData(W,H),data=image.data;
  // Refracting facets and flecks of surf move with different currents.
  const field=new Float32Array(65536);
  let seed=3741;
  for(let i=0;i<field.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    field[i]=seed/2147483648-1;
  }
  function noise(x,y) {
    const i=floor(x),j=floor(y),u=x-i,v=y-j,k=(i+256*j)&65535;
    const a=field[k],b=field[(k+256)&65535];
    return (a+(field[(k+1)&65535]-a)*u)*(1-v)+(b+(field[(k+257)&65535]-b)*u)*v;
  }
  // Row-dependent falloff of sky, glints and near-shore sand.
  const shallows=new Float32Array(H),shine=new Float32Array(H);
  for(let j=0;j<H;j++){
    shallows[j]=smooth((Y+j*step-138)/69);
    shine[j]=.37+.63*smooth((Y+j*step-121)/23);
  }
  return function drawShore(ctx,age) {
    if(!(age>0&&age<3))return;
    const t=age*(mobile ? .97 : 1.04),bore=smooth(t/.52);
    const gain=smooth(age/.21)*(1-smooth((age-1.78)/1.18));
    if(!gain)return;
    data.fill(0);
    for(let i=0;i<W;i++){
      const x=X+i*step;
      // Oblique run-up. The near part breaks first and travels farther.
      const a=max(0,t-.00068*x),push=1-(1-sat(a/.995))**2;
      const pull=smooth((a-.98)/1.73);
      const init=144-.057*x,peak=(mobile?232:228)-.06*x-.00050*x*x-37*smooth((x-189)/103);
      const run=(peak-init)*push-(peak-(177-.17*x))*pull;
      const u=x-.21*run,edge=.62+.4*push;
      const chop=4.4*noise(u/27,t*.87)+2.6*noise(u/9,10+1.5*t)+1.19*noise(u/3.8,36+2.2*t);
      const front=init+run+edge*chop;
      const foam=(mobile?20:17)*(.91+.46*noise(u*.057,4+t*1.38))*(1-.39*smooth((a-.54)/.69)-.23*pull)*(1-.38*smooth(x/250));
      const back=138-.042*x+23*t/(.84+t)+1.22*noise(x*.018,5+t);
      const breakage=bore*(1-smooth(x/202)),invDepth=1/(5.8-.014*x),invWidth=1/max(3,foam*.65);
      const warm=smooth(x/260),shade=1-smooth((x-X)/(mobile?12:10));
      const strength=gain*(1-smooth((x-195)/97))*(mobile?1:.95);
      const red=121+warm*64-26*shade,green=146+warm*40-23*shade,blue=161+warm*22-22*shade;
      const end=min(H,Math.ceil((front+4-Y)*scale));
      for(let j=1,k=(i+W)*4;j<end;j++,k+=W*4){
        if(matte[k+3]===255)continue;
        const y=Y+j*step,dist=front-y;
        const z=y+.028*x;
        const slow=noise(x*.038-t*.88,z*.178-t*2.48);
        const ripple=noise(x*.118+t*1.04,z*.43+slow*.44-t*3.16);
        const glint=noise(x*.291-t*.89,z*.816+t*2.41+.43*ripple);
        const fine=noise(u*.48*scale-t*.61,.65*dist*scale+slow*.3+t*1.77);
        const border=dist+fine*1.44+.76*ripple;
        const shadow=sat(1-abs(border+.4)*.36);
        const cap=sat((foam-dist)*invWidth+.52*slow+.48*ripple+.67*fine);
        const crest=sat(.76+border*.46)*sat(cap+.42*sat(1-dist/5.8));
        const light=sat((glint+.58*ripple+.36*slow-.65)*1.99);
        const sparkle=light*light*shine[j];
        const foam2=sat(1-abs(back-y+2*slow)*invDepth+ripple*.35+glint*.43)*breakage;
        const bubbles=sat(crest+.92*foam2);
        const flat=shallows[j];
        const sun=sat(.17*slow+.37*ripple+.59*glint+.23);
        // Glassy sky reflection, thin foam residue and the shadow under the lip.
        const tone=(19*slow+15*ripple+11*glint)*(1-bubbles)+bubbles*(-1+28*fine+9*slow)-40*shadow-13*sat(1-abs(back-y+6+slow)/7);
        const lightness=sat(bubbles*.90+sparkle*.89);
        const r=red+flat*24,g=green+flat*15,b=blue+flat*10;
        data[k]=r+(241-r)*lightness+tone;
        data[k+1]=g+(235-g)*lightness+tone*.92;
        data[k+2]=b+(226-b)*lightness+tone*.82;
        data[k+3]=(255-matte[k+3])*strength*smooth((y-Y-1-x*.009)/4)*sat((border+3)*.52)*
          sat(.93-.33*flat+.35*lightness+.23*shadow+.21*sun+.11*(1-smooth((z-162)/24)));
      }
    }
    sea.putImageData(image,0,0);
    ctx.drawImage(sea.canvas,left+X*width/307,top+Y*height/241,W*step*width/307,H*step*height/241);
  };
}
  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="액자 속 바닷가에 파도 일으키기"></button>'+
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[732,794]:[1923,487]));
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
