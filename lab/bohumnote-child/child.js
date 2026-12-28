/* 보험노트 | 자녀 · 종이 바람개비와 새 학기의 봄바람. No dependencies. */
(() => {
  'use strict';
  const section = document.querySelector('section.bfp-hero--image');
  if (!section || document.querySelector('#bhnw')) return;
  const base = new URL('.', document.currentScript.src);
  const hero = document.createElement('div');
  hero.id = 'bhnw';
  hero.innerHTML = '<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="바람개비를 더 빠르게 돌리기"></button>'+
    '<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
  section.appendChild(hero);
  const stage=hero.querySelector('.bhnw-stage'), control=hero.querySelector('.bhnw-control'), branch=hero.querySelector('.bhnw-branch');
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const {min,max,abs,sin,cos,exp,sqrt,PI,floor,hypot}=Math;
  const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x));
  const mod=(n,d)=>n-d*floor(n/d), pct=x=>100*x+'%';
  // Source pixels and packed mask windows [v, sw, sh, x, y, w, h].
  const pc={"w":2172,"h":724,"hub":[1424,211,191],"angle":14,"deskPoint":[0.218,0.812],"ink":[65,152,1222,439],"underline":[717,429,1204,439],"letters":[[66,155,169,250],[173,152,269,261],[280,153,382,261],[413,153,505,261],[515,154,618,261],[622,153,729,261],[729,161,828,249],[835,225,860,265],[69,302,169,410],[168,302,263,408],[271,302,362,409],[398,302,485,410],[497,302,589,409],[595,303,691,409],[715,302,808,409],[813,302,905,409],[911,302,1009,408],[1015,304,1097,409],[1109,304,1203,409],[1200,382,1221,403]],"book":[1533,137,2109,667],"stamp":[1725,248,1963,364],"spine":[1698,139,2086,156,2102,175,2108,225,1989,622,1962,650,1909,666,1554,620,1533,593,1539,561,1690,159],"pen":[685,528,1016,672],"tip":[687,670,997,546],"cup":[1363,398,1527,578],"mouth":[1445,420,77.08,20.828],"back":[1072,482,1226,670],"shoe":[1200,499,1354,686],"shoeShade":[1077,525,1361,724],"sprites":{"blade0":[0,0,382,382],"blade1":[388,0,382,382],"blade2":[0,388,382,382],"blade3":[388,388,382,382],"sil":[776,388,162,162],"pin":[944,388,24,24],"back":[0,776,154,188],"shoe":[160,776,154,187],"pencil":[320,776,19,295],"sun":[345,776,679,298],"sole":[0,1080,202,141]},"pinwheel":[1233,20,1615,402],"shadowSize":488,"pencil":[1590,324,1485,442],"stem":[1431,442],"sun":[560,0,1742,764],"masks":{"type":[0,1157,287,65,152,1157,287],"book":[291,576,530,1533,137,576,530],"pen":[825,331,144,685,528,331,144],"cup":[973,164,180,1363,398,164,180],"stamp":[1157,238,116,1725,248,238,116]},"edges":[[0,80,16,0,28,33,36,19,45,19,56,93,65,47,73,61,85,61,102,80],[1,21,19,21,28,37,36,84,42,21,49,28,58,52,67,95,78,69,94,107],[1,55,21,55,32,88,40,88,47,12,55,61,63,94,71,88,82,42,101,54],[0,77,8,88,15,23,21,9,27,79,33,49,40,26,51,9,79,106,91,106],[1,68,19,55,30,19,38,55,47,68,57,30,65,1,74,29,84,75,102,56],[1,14,13,39,22,35,29,85,36,85,42,34,51,38,61,27,85,0,105,41],[1,86,15,0,25,73,35,36,45,13,55,86,66,13,74,86,84,0,98,76],[0,33,3,5,4,30,6,38,8,37,10,20,13,34,17,1,20,26,24,15],[0,54,18,54,27,41,33,5,40,40,47,75,54,63,65,64,78,70,98,34],[1,50,17,37,25,52,34,4,42,91,50,57,58,43,66,49,78,91,94,91],[1,84,10,86,19,8,25,21,30,73,36,58,42,57,48,71,57,15,67,79],[0,81,10,81,19,8,24,68,29,68,34,81,42,8,52,8,76,106,86,106],[1,21,8,8,15,21,20,38,25,82,32,8,39,8,56,101,70,39,91,46],[1,57,19,46,29,40,37,73,44,30,52,16,59,40,67,78,77,93,94,57],[0,42,22,105,32,3,41,105,48,87,56,27,62,70,70,70,80,53,91,105],[0,73,9,66,16,11,22,24,30,66,42,68,49,55,57,100,77,1,91,105],[1,10,16,28,25,48,33,60,40,22,47,28,54,10,63,73,76,1,97,29],[0,8,8,8,17,78,26,77,35,64,44,63,53,74,64,100,72,103,81,103],[1,79,14,8,23,78,30,8,36,8,43,64,50,17,70,104,83,52,93,45],[0,11,2,4,4,2,6,1,8,1,11,1,13,20,15,2,17,4,20,10]]};
  const mobile={"w":1122,"h":1402,"hub":[879,493,210],"angle":14,"deskPoint":[0.08,0.899],"ink":[65,88,802,490],"underline":[66,481,599,489],"letters":[[67,93,166,181],[171,88,262,191],[269,90,364,191],[389,90,476,192],[484,92,578,192],[582,90,680,192],[680,99,771,180],[777,158,801,197],[71,223,167,325],[166,223,258,324],[266,224,354,325],[388,224,472,325],[485,224,573,325],[579,225,673,324],[67,356,165,461],[169,357,267,462],[274,355,376,461],[381,357,467,462],[481,357,578,462],[578,435,601,458]],"book":[182,701,884,1334],"stamp":[415,829,706,977],"spine":[433,701,856,724,878,749,881,804,751,1275,700,1326,649,1334,203,1276,181,1249,189,1206,378,718],"pen":[766,1042,1093,1301],"tip":[767,1298,1075,1061],"cup":[809,734,1029,976],"mouth":[919,764,103.39999999999999,27.94],"back":[71,587,240,793],"shoe":[185,625,354,830],"shoeShade":[53,655,361,874],"sprites":{"blade0":[0,0,420,420],"blade1":[426,0,420,420],"blade2":[0,426,420,420],"blade3":[426,426,420,420],"sil":[0,852,179,179],"pin":[185,852,28,28],"back":[219,852,169,206],"shoe":[394,852,169,205],"pencil":[569,852,25,396],"sun":[600,852,387,562],"sole":[0,1420,219,155]},"pinwheel":[669,283,1089,703],"shadowSize":538,"pencil":[1060,625,972,793],"stem":[901,793],"sun":[260,0,992,1442],"masks":{"type":[0,737,402,65,88,737,402],"book":[406,702,633,182,701,702,633],"pen":[1043,327,259,766,1042,327,259],"cup":[1306,220,242,809,734,220,242],"stamp":[1552,291,148,415,829,291,148]},"edges":[[1,74,19,74,31,87,37,18,45,30,54,44,62,18,68,44,79,74,98,87],[0,10,17,101,26,0,34,0,40,66,47,90,55,10,63,77,74,60,89,101],[1,41,19,58,29,14,37,52,44,88,51,83,59,83,66,83,77,83,94,41],[0,72,8,82,14,22,20,59,25,10,31,70,37,22,48,10,73,100,85,100],[0,52,17,43,26,62,34,1,43,62,52,1,60,51,67,51,77,34,93,62],[0,26,11,15,20,27,26,1,33,27,39,27,46,27,55,66,77,1,96,39],[0,67,10,12,20,12,31,33,41,33,51,12,61,12,68,67,79,67,89,80],[0,31,3,30,4,29,6,2,8,35,10,34,12,33,16,29,19,26,23,15],[0,35,16,52,25,62,32,7,39,7,45,101,53,49,63,61,76,67,95,47],[0,33,16,36,26,48,34,66,43,49,52,87,61,52,73,1,82,72,91,99],[0,71,9,47,17,53,24,68,29,43,34,18,40,80,46,67,54,78,64,73],[0,8,7,8,15,76,20,64,24,8,28,64,32,76,36,76,44,76,52,76],[0,36,6,36,12,20,17,77,22,47,27,76,33,64,40,63,58,94,70,37],[1,53,19,98,29,43,36,82,43,59,51,10,58,74,65,16,76,54,93,43],[0,43,22,75,33,4,41,104,49,58,57,104,63,45,70,75,79,92,96,104],[0,71,9,65,16,11,23,11,30,33,42,12,49,54,56,38,69,98,97,103],[1,22,17,66,25,66,34,93,40,38,47,105,55,105,63,22,79,105,100,38],[0,78,7,9,14,9,21,78,28,64,35,64,42,63,49,76,56,75,85,102],[0,80,12,10,21,80,27,67,33,10,39,23,45,23,51,64,84,53,96,41],[0,8,2,18,4,3,7,21,9,1,11,22,14,1,16,20,19,18,21,8]]};
  function surface(w,h) {
    const c=document.createElement('canvas');
    c.width=Math.ceil(w); c.height=Math.ceil(h);
    const g=c.getContext('2d');
    if (!g) throw Error('Canvas 2D unavailable');
    return g;
  }
  function rng(seed) {
    return ()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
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
  function tint(g,color) {
    g.globalCompositeOperation='source-in';
    g.fillStyle=color;
    g.fillRect(0,0,g.canvas.width,g.canvas.height);
    g.globalCompositeOperation='source-over';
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
    const {w,h,letters,hub:[cx,cy,r],mouth:[mx,my,mw,mh],stamp,pencil,shoe,back}=cfg;
    const m=h>w, tau=PI*2;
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
    let taps=[],trail=[],loose=[],serial=0,carry=0,kicks=[];
    const seed=rng(1303),shed=letters.map(()=>-Infinity);
    const warm=glow([[0,'#fffef7'],[.32,'#ffedbecc'],[1,'#ffdd8e00']]);
    const shine=glow([[0,'#fff'],[.18,'#fffdf4ff'],[.49,'#ffdb8b8c'],[1,'#ffcc6200']]);
    const apricot=glow([[0,'#ba633b'],[.52,'#e2855160'],[1,'#ed976000']]);
    const shadow=glow([[0,'#47282ee6'],[.52,'#5a384865'],[1,'#5a384800']]);
    const sprite={};
    for(const [name,[x,y,a,b]] of Object.entries(cfg.sprites)) {
      const g=surface(a,b);g.drawImage(paper,x,y,a,b,0,0,a,b);
      sprite[name]=g.canvas;
    }
    const baseLayer=add();baseLayer.drawImage(desk,0,0);
    function patch(x,y,a,b,k=1,display=true){
      const g=display?add(x,y,a,b,k):surface(a*k,b*k);
      g.translate(-x,-y);return g;
    }
    const skyLayer=add(0,0,w,h,.55);
    const legs=patch(mx-mw-132,cy-10,2*mw+260,my-cy+105);
    const wheel=patch(cx-r-54,cy-r-54,2*r+108,2*r+108);
    const soles=patch(back[0]-92,back[1]-61,shoe[2]-back[0]+339,shoe[3]-back[1]+140);
    const [bookX,bookY,bookR,bookB]=cfg.book;
    const band=patch(bookX-46,bookB-116,273,208);
    const planeLayer=add();
    const guard=surface(skyLayer.canvas.width,skyLayer.canvas.height);
    guard.scale(guard.canvas.width/w,guard.canvas.height/h);
    for(const key of ['book','type','pen','cup'])mask(guard,key,'source-over');
    // Leave a soft margin beyond the farthest ink edge.
    const rows=m?[[811,205],[684,339],[615,506]]:[[870,283],[1232,452]];
    for(const [a,b] of rows){
      const f=surface(a+96,b+96);
      f.fillStyle=ramp(f.createLinearGradient(a,0,a+96,0),[[0,'#fff'],[1,'#fff0']]);
      f.fillRect(0,0,a+96,b+96);f.globalCompositeOperation='destination-in';
      f.fillStyle=ramp(f.createLinearGradient(0,b,0,b+96),[[0,'#fff'],[1,'#fff0']]);
      f.fillRect(0,0,a+96,b+96);guard.drawImage(f.canvas,0,0);
    }
    function wipe(g){g.save();g.resetTransform();g.clearRect(0,0,g.canvas.width,g.canvas.height);g.restore();}
    const latest=(t,name)=>{for(let j=taps.length-1;j>=0;j--)if(taps[j].kind===name)return t-taps[j].t;return 99;};
    const impulse=u=>u<0?0:ease(u/.1)*exp(-1.72*u);
    // Integrate variable angular velocity. Completed impulses retain their
    // angular distance, including during long sessions with many pointer events.
    function wind(t){
      const open=ease(t/.52);
      let angle=cfg.angle*PI/180+2.60*t+sin(1.36*t)+.28*sin(2.48*t)+.37*(1-cos(.77*t));
      let speed=2.60+1.36*cos(1.36*t)+.6944*cos(2.48*t)+.2849*sin(.77*t),hit=0;
      while(kicks.length&&t-kicks[0].t>6)carry=mod(carry+kicks.shift().a,tau);
      angle+=carry;
      for(const k of kicks){
        const u=t-k.t;
        if(u<=0)continue;
        const a=exp(-1.56*u),b=exp(-13*u);
        angle+=k.a*(1-(13*a-1.56*b)/11.44);
        speed+=k.a*1.77273*(a-b);
        hit+=k.a*.15*impulse(u);
      }
      const breeze=.54*sin(2.56*t)+.36*sin(4.1*t-.35)+.20*sin(1.04*t);
      const flex=trail.reduce((s,p)=>s+p.vx*p.magnitude*impulse(t-p.t),0);
      return {angle:mod(angle,tau),speed,open,hit:clamp(hit),
        push:open*breeze+1.1*Math.tanh(flex*.42)+.94*clamp(hit)};
    }
    function sky(t,f){
      const g=skyLayer;wipe(g);
      if(f.open>0){
        const [x,y,W,H]=cfg.sun;
        // Maintain overscan even at the maximum shear during a gesture.
        const sx=32*Math.tanh((23*sin(1.34*t)+13*sin(1.97*t)+13*f.push)/32);
        g.save();
        g.globalAlpha=.93*f.open;
        g.translate(-sx-64,-30-5*sin(t*.84));
        g.transform(1,.009*sin(.9*t),.017*sin(1.19*t),1,0,0);
        g.drawImage(sprite.sun,x,y,W,H+25);
        g.restore();
        spot(g,warm,cx+250*cos(1.14*t),my+70*sin(t),424,310,f.open*(.23+.088*sin(1.6*t)));
        spot(g,shadow,cx-358+137*sin(.98*t),cy-162,376,164,.074*f.open);
      }
      // Wall projection. A soft, oblique image of the same silhouette rotates
      // at precisely the angular velocity of the brass axle.
      const size=cfg.shadowSize;
      g.save();g.translate(cx-(m?69:91),cy+(m?68:33));g.transform(.90,-.075,-.20,.77,0,0);
      g.rotate(f.angle);g.globalAlpha=m?.225:.211;
      g.drawImage(sprite.sil,-size/2,-size/2,size,size);g.restore();
      g.save();g.resetTransform();g.globalCompositeOperation='destination-out';g.drawImage(guard.canvas,0,0);g.restore();
    }
    function stand(t,f){
      const g=legs;wipe(g);
      const [x0,y0]=cfg.stem,[tx,ty,px,py]=pencil;
      // Allow the shafts to disappear inside the opening, just under its gold front lip.
      g.save();g.beginPath();g.moveTo(mx-mw-180,cy-20);g.lineTo(mx+mw+180,cy-20);
      g.lineTo(mx+mw+180,my);g.ellipse(mx,my,mw,mh,0,0,PI);g.lineTo(mx-mw-180,my);g.closePath();g.clip();
      const radius=m?9:7.3,grad=ramp(g.createLinearGradient(x0-radius,my,x0+radius,my),[
        [0,'#794024'],[.18,'#ba7d48'],[.49,'#f0c18a'],[.76,'#ffe2ad'],[1,'#be793f']]);
      const skew=(x0-cx)/(y0-cy);
      g.save();g.transform(1,0,skew,1,-skew*y0,0);
      g.beginPath();g.moveTo(x0,cy);g.quadraticCurveTo(x0+f.push*3.2,(cy+y0)*.5,x0,y0+15);
      g.lineWidth=radius*2;g.strokeStyle=grad;g.stroke();
      g.strokeStyle='#87562c61';g.lineWidth=1.3;g.stroke();g.restore();
      spot(g,shadow,x0-2,y0,29,46,.63);
      const u=latest(t,'pencil');
      const kick=u<2.5?(m?.254:.28)*sin(6.6*u)*exp(-2.17*u):0;
      const theta=Math.atan2(tx-px,py-ty)+kick;
      const d=hypot(tx-px,ty-py);
      g.save();g.translate(px,py);g.rotate(theta);
      const pen=sprite.pencil;
      g.drawImage(pen,-pen.width/2,-d);spot(g,shadow,0,2,pen.width*.88,61,.67);
      if(u<1.24){
        const a=ease(u/.08)*ease(1-u/1.24);
        g.globalAlpha=.86*a;g.fillStyle='#ac4214';
        g.fillRect(-pen.width*.46,32-d,pen.width*.89,d);
        g.globalAlpha=1;spot(g,shine,0,-d+u*d,27,40,a);
      }
      g.restore();g.restore();
      if(u<1.3){
        const x=px+d*sin(theta),y=py-d*cos(theta),q=ease(u/.37),fade=ease((1.3-u)/.63);
        const length=(m?131:105)*q;
        g.save();g.globalAlpha=fade;g.beginPath();g.moveTo(x,y);
        g.bezierCurveTo(x-21*q,y-51*q,x-49*q,y-5*q,x-length,y-46*q);
        g.strokeStyle='#bc522a';g.lineCap='round';g.lineWidth=m?9:6;g.stroke();
        g.strokeStyle='#ffba7b';g.lineWidth=m?4.3:3;g.stroke();
        spot(g,shine,x,y,32,30,fade);g.restore();
      }
    }
    const rotor=surface(r*2,r*2);
    function spinner(t,f,budget){
      const g=wheel;wipe(g);
      const q=f.angle/(.5*PI),i=floor(q),mix=q-i;
      // Interpolate two adjacent light directions in premultiplied alpha.
      const z=rotor;wipe(z);
      z.globalAlpha=1-mix;z.drawImage(sprite['blade'+i],0,0);
      z.globalCompositeOperation='lighter';z.globalAlpha=mix;z.drawImage(sprite['blade'+((i+1)%4)],0,0);
      z.globalAlpha=1;z.globalCompositeOperation='source-over';
      g.save();g.translate(cx,cy);
      g.transform(.976,.018,-.031,.951,0,0);
      const shutter=min(.149,max(0,(f.speed-2.3)*.012))*f.open;
      const steps=shutter>.012&&budget>.62?(shutter>.051&&budget>.86?5:1):0;
      g.rotate(f.angle);
      // Sub-frame exposure samples. No accumulated frame history.
      if(steps){
        g.globalCompositeOperation='lighter';
        const b=min(.51,shutter*4.6);g.rotate(-shutter*.55);
        for(let k=0;k<steps*2+1;k++){
          g.globalAlpha=k===steps?1-b:b/(steps*2);
          g.drawImage(z.canvas,-r,-r);
          g.rotate(shutter*.55/steps);
        }
      }else g.drawImage(z.canvas,-r,-r);
      g.restore();
      const pin=sprite.pin,pr=pin.width/2;
      spot(g,shadow,cx-3,cy+4,pr*1.75,pr*1.78,.92);
      g.drawImage(pin,cx-pr,cy-pr);
      const a=max(f.hit,ease(1-abs(mod(t,4.64)-1.63)*3));
      spot(g,shine,cx+pr*.31,cy-pr*.42,pr*2.6,pr*2.3,a*.87);
    }
    const shoeTint=surface(sprite.shoe.width,sprite.shoe.height);
    shoeTint.drawImage(sprite.shoe,0,0);tint(shoeTint,'#b35029');
    function shoes(t,f){
      const g=soles;wipe(g);
      const u=latest(t,'shoe'),hit=ease(u/.12)*ease(1-u/1.11);
      const x=shoe[0],y=shoe[1],width=shoe[2]-x,height=shoe[3]-y;
      const lift=hit*(m?-.2:-.165),px=x+.23*width,py=y+height-5;
      const [l,b,R,B]=cfg.shoeShade;
      g.save();g.globalAlpha=1-hit*.69;g.translate(px,py);g.rotate(lift*.51);
      g.drawImage(sprite.sole,l-px,b-py,R-l,B-b);g.restore();
      if(hit)spot(g,shadow,x+width*.48-15*hit,y+height*.77,width*.78,height*.34,.73*hit);
      g.drawImage(sprite.back,back[0],back[1]);
      g.save();g.translate(px,py);g.rotate(lift);g.translate(-px,-py);
      g.drawImage(sprite.shoe,x,y);
      if(hit){
        g.globalAlpha=hit*(m?.58:.5);g.drawImage(shoeTint.canvas,x,y);g.globalAlpha=1;
        spot(g,shine,x+width*(.09+u),y+height*.41,44,55,hit*.89);
      }
      g.restore();
      // One end remains tucked under the knot. The free aglet trails the gust.
      const ax=x+.48*width-px,ay=y+.337*height-py;
      const sx=px+ax*cos(lift)-ay*sin(lift),sy=py+ax*sin(lift)+ay*cos(lift);
      const left=m&&x<500?-1:1;
      function move(l){
        const age=t-l*.31;
        return l*(f.open*(8*sin(age*3.23)+6*sin(age*5.36)+8*f.push)+
          (m?58:37)*sin(10*(u-l*.21))*exp(-1.77*u)*ease(u/.09));
      }
      const drop=move(.56),end=(m?42:29)*Math.tanh(move(1)/(m?42:29));
      const midX=x+(left>0?.95:.025)*width,midY=y+.858*height+drop*.48;
      const outX=midX+left*(60+.4*end),outY=midY+10+end*.8;
      const cord=(dx,dy,color,lw,part=false)=>{
        g.save();g.translate(dx,dy);g.beginPath();g.moveTo(sx,sy);
        if(part)g.moveTo(midX,midY);
        else g.bezierCurveTo(sx+left*width*.4,sy+14+drop*.28,midX-34*left,midY-11,midX,midY);
        g.bezierCurveTo(midX+left*19,midY+9,midX+left*34,outY-13-end*.45,outX,outY);
        g.lineWidth=lw;g.strokeStyle=color;g.lineCap='round';g.stroke();g.restore();
      };
      g.shadowBlur=3;g.shadowColor="#33232d92";cord(-4,6,'#52313b18',9,true);g.shadowBlur=0;g.shadowColor="transparent";cord(-2,4,'#39222b43',8,true);
      cord(-1.1,2,'#482a2688',8);cord(0,0,'#ad8462',8.1);cord(.4,-.4,'#f4e2cd',6.9);
      cord(1,-1.65,'#fffcf1',3.2);
      g.save();g.setLineDash([.69,2.5]);cord(.45,.12,'#9867443b',3.5);g.restore();
      g.save();g.translate(outX,outY);g.rotate(Math.atan2(13+end*.45,left*(26+end*.4)));
      g.fillStyle='#b98a52';g.fillRect(-2,-3,11,6);g.fillStyle='#e9c48a';g.fillRect(-1,-1.9,9,1.6);g.restore();
    }
    function bookmark(t,f){
      const g=band;wipe(g);
      const x=bookX+(m?121:96),y=bookB-(m?80:63);
      const tap=latest(t,'book'),lift=impulse(tap)*sin(7.25*tap);
      const wave=f.open*(sin(t*3.33)+.42*sin(4.32*t))+.38*f.push+2.6*lift;
      g.save();g.translate(x,y);
      const tip=-77-6*f.push,tail=75-8*wave;
      const ribbon=(shadowMode)=>{
        g.save();g.beginPath();g.moveTo(0,0);
        g.bezierCurveTo(-16,37,-42,tail-11,tip,tail-6);
        g.lineTo(tip+8,tail-14);g.lineTo(tip-6,tail-23);
        g.bezierCurveTo(-41,tail-26,-35,23,-23,-2);g.closePath();
        if(shadowMode){g.shadowColor='#302021b8';g.shadowBlur=5;g.fillStyle='#39243430';}
        else g.fillStyle=ramp(g.createLinearGradient(0,0,-56,tail),[
          [0,'#141626'],[.24,'#243153'],[.42,'#42506d'],[.54,'#16243f'],[.78,'#26395a'],[1,'#54617a']]);
        g.fill();
        if(!shadowMode){
          g.clip();g.lineWidth=.65;g.strokeStyle='#c7bc9554';
          for(let j=-112;j<0;j+=3){g.beginPath();g.moveTo(j,0);g.lineTo(j+56,tail+15);g.stroke();}
          g.fillStyle=ramp(g.createLinearGradient(0,-2,0,12),[[0,'#0b0d1ccf'],[1,'#10091700']]);
          g.fillRect(-48,-3,59,21);
        }
        g.restore();
      };
      g.save();g.translate(-3,6+.84*wave);ribbon(true);g.restore();ribbon(false);g.restore();
    }

    // A single glider banks in the clear strip of air above the table.
    let paperShadow;
    function fly(g,t) {
      const u=mod(t-(m?6.4:5.76),17.6)/(m?3.35:3.95);
      if(u>=1)return;
      const phase=2*PI*u;
      const x=w+120-(w+240)*(u-.016*sin(phase));
      const y=(m?591:565)+(m?8:24)*sin(phase+.36)+(m?4:8)*sin(phase*2-.8);
      const yaw=.43-.08*cos(phase-.15),bank=(m?.61:.73)+(m?.11:.16)*sin(phase+.4);
      const lift=-.165-.092*cos(phase+.15)-.047*cos(phase*2-.75);
      // Project both wings and the lowered keel together as the bank angle changes.
      const pt=(a,b,c=0)=>[a*cos(yaw)-b*sin(yaw)-59,
        (m?.79:1)*((a*sin(yaw)+b*cos(yaw))*sin(bank)-c*cos(bank)+a*lift-8)];
      const tip=pt(0,0),far=pt(141,-68,6),near=pt(141,68,6);
      const f=pt(114,-5),n=pt(114,5),k=pt(128,1,-36);
      g.save();
      g.translate(x,y);
      g.lineJoin='round';g.globalAlpha=ease(u*16)*ease((1-u)*16);
      const s=(m?.83:1)+.095*sin(phase+.3);
      g.scale(s,s);
      const height=sin(phase+.36);
      g.save();g.translate(-49+height*10,(m?110:79)-height*18);
      if(!paperShadow){
        paperShadow=document.createElement('canvas');
        paperShadow.width=240;paperShadow.height=216;
        const z=paperShadow.getContext('2d');
        z.shadowOffsetX=-250;z.shadowBlur=21;z.shadowColor='#42293c';
        z.beginPath();z.moveTo(294,108);z.lineTo(444,44);
        z.lineTo(413,108);z.lineTo(444,172);z.closePath();z.fill();
      }
      g.globalAlpha*=.19+.028*height;
      g.transform(1,.03,-.60,.43,0,0);
      g.drawImage(paperShadow,-120,-108);g.restore();
      function facet(a,b,c,d,e,end=a){
        // Fade perpendicular to the crease from the tip to the wing root.
        const dx=end[0]-tip[0],dy=end[1]-tip[1];
        const length=((b[1]-a[1])*dx-(b[0]-a[0])*dy)/(dx*dx+dy*dy);
        const color=g.createLinearGradient(...a,a[0]-length*dy,a[1]+length*dx);
        color.addColorStop(0,c);color.addColorStop(.83,d);color.addColorStop(1,e);
        g.beginPath();g.moveTo(...tip);g.lineTo(...a);g.lineTo(...b);g.closePath();
        g.fillStyle=color;g.fill();g.strokeStyle='#6b412258';g.lineWidth=.93;g.stroke();
      }
      facet(far,f,'#fffef6','#dfc8ab','#ad9678',f);
      facet(n,k,'#8c6040','#d6946f','#f1b78c');
      facet(f,n,'#394765','#25344f','#1b2a4a');
      facet(n,near,'#fffbef','#f2e1c7','#faedd5');
      g.beginPath();g.moveTo(...tip);g.lineTo(...pt(138,61,5));
      g.strokeStyle='#d48654cc';g.lineWidth=1.5;g.stroke();
      g.restore();
    }

    const air=add(),gusts=add(),amp=m?1.34:1;
    const scraps=['#b36540','#efaa75','#b4833a','#294065','#fff8dd'];
    const glints=['stamp','pen','type','book'].map((name,i)=>{
      const [x,y,x1,y1]=i===2?cfg.ink:cfg[name];
      return {name,g:patch(x,y,x1-x,y1-y),x,y,W:x1-x,H:y1-y,clear:true};
    });
    function glyph(x,y){
      let best=-1,distance=Infinity;
      for(let i=0;i<letters.length;i++){
        const [l,u,r,v]=letters[i],dx=max(0,l-x,x-r),dy=max(0,u-y,y-v);
        if(dx<(m?19:14)&&dy<(i>=14?39:14)&&dx*dx+dy*dy<distance){
          best=i;distance=dx*dx+dy*dy;
        }
      }
      return best;
    }
    const within=(x,y,[l,u,a,b],pad=0)=>x>l-pad&&x<a+pad&&y>u-pad&&y<b+pad;
    function kick(t,strength){
      const recent=kicks.reduce((s,p)=>s+p.a*exp(-1.63*max(0,t-p.t)),0);
      if(recent>=14)return;
      kicks.push({t,a:min(strength,14-recent)});
    }
    function tap(t,x,y,requested){
      const letter=glyph(x,y);
      const dist=hypot(x-cx,y-cy);
      const kind=requested||(letter>=0?'letter':
        inside(x,y,cfg.spine)?'book':
        (within(x,y,shoe,9)||within(x,y,back,8)||within(x,y,[shoe[0]-(m?127:0),shoe[3]-61,shoe[2]+(m?0:129),shoe[3]+20]))?'shoe':
        segment(x,y,...pencil)<(m?48:29)&&dist>r*.86?'pencil':
        dist<r+6||segment(x,y,cx,cy,...cfg.stem)<24?'pinwheel':
        within(x,y,cfg.cup,3)?'pencil':
        segment(x,y,...cfg.tip)<(m?45:32)?'pen':'wall');
      const p={t,x,y,kind,letter};
      if(kind==='letter'){
        const repeat=t-shed[letter]<.18;
        shed[letter]=t;fragments(p,repeat?4:13);
      }
      if(kind==='pinwheel')kick(t,m?10.8:9.7);
      if(kind==='wall'){
        p.delay=min(.67,.102+dist/(m?1470:1870));
        kick(t+p.delay,m?7.7:6.9);
      }
      taps.push(p);if(taps.length>13)taps.shift();
      return kind;
    }
    function brush(t,x,y,touch,start){
      if(start)trail=[{t:start.t,x:start.u,y:start.v,vx:0,vy:0,magnitude:0}];
      const prev=trail[trail.length-1];
      const dt=prev?t-prev.t:0,dist=prev?hypot(x-prev.x,y-prev.y):0;
      if(prev&&dt<.023&&dist<20)return;
      const linked=prev&&(start||dt<.19);
      const vx=linked?(x-prev.x)/max(1,dist):0,vy=linked?(y-prev.y)/max(1,dist):0;
      const magnitude=linked?clamp(dist/(max(.018,dt)*(touch?1150:1850))):0;
      trail.push({x,y,t,vx,vy,magnitude});
      if(trail.length>12)trail.shift();
      if(magnitude>.05){
        const d=hypot(cx-x,cy-y);
        const dot=(vx*(cx-x)+vy*(cy-y))/max(1,d);
        kick(t+min(.38,d/2840),magnitude*(.55+max(0,dot)*.8+1.32*exp(-d/270)));
      }
    }
    function fragments(p,count){
      const random=rng(3781+floor(p.x*13+p.y*79)+serial++*93);
      const edge=cfg.edges[p.letter], [x0,y0]=letters[p.letter];
      for(let i=0;i<count;i++){
        const j=floor(random()*edge.length/2)*2;
        const x=x0+edge[j],y=y0+edge[j+1],q=random();
        loose.push({x,y,t:p.t+random()*.055,vx:(random()-.52)*536*amp,vy:-(114+random()*288)*amp,
          ttl:.64+.53*random(),size:(3.8+q*5.3)*amp,z:q*6.28,color:scraps[i%5],light:i%3===0});
      }
      if(loose.length>53)loose.splice(0,loose.length-53);
    }
    function streak(g,mid,y,wide,h,a){
      g.fillStyle=ramp(g.createLinearGradient(mid-wide,y+h*.5-wide*.29,mid+wide,y+h*.5+wide*.29),[
        [0,'#ffdb8000'],[.29,'#ffdb803b'],[.458,'#fff1b3bb'],[.509,'#fffffbff'],
        [.553,'#fffacfbf'],[.7,'#ffd89455'],[1,'#ffd98000']]);
      g.globalAlpha=clamp(a);g.fillRect(mid-wide-h*.35,y,wide*2+h*.7,h);g.globalAlpha=1;
    }
    function metals(t){
      for(let i=0;i<glints.length;i++){
        const item=glints[i],{name,g,x,y,W,H}=item;
        const words=i===2,target=['book','pen','letter','book'][i];
        const phase=i===3?10:mod(t-[3.25,1.63,.21][i],[7.63,6.27,8.35][i])/[1.47,1.49,1.78][i];
        const active=taps.filter(p=>p.kind===target&&t-p.t<1.23);
        if(phase>1&&!active.length&&item.clear)continue;
        wipe(g);item.clear=true;
        if(phase<=1&&!active.length){
          const l=words?letters[14][0]:x,top=words?letters[14][1]-4:y;
          g.save();g.beginPath();g.rect(l,top,x+W-l,y+H-top);g.clip();
          streak(g,l+(x+W-l)*(1.58*phase-.29),top,(x+W-l)*.27,y+H-top,
            (words?.57:.85)*ease(phase*6)*ease((1-phase)*6));
          g.restore();item.clear=false;
        }
        for(const p of active){
          const u=(t-p.t)/1.23, a=ease(u/.068)*ease((1-u)*1.34);
          if(words){
            if(shed[p.letter]!==p.t)continue;
            const [l,b,r,d]=letters[p.letter],gold=p.letter>=14;
            g.save();g.beginPath();g.rect(l,b,r-l,d-b);g.clip();
            g.fillStyle=gold?(m?'#843711':'#92400d'):'#0a3570';g.globalAlpha=a*(m?1:.96);
            g.fillRect(l,b,r-l,d-b);
            streak(g,l+(r-l)*(u*1.93-.05),b,max(14,(r-l)*.24),d-b,a*(m?.72:.55));
            g.restore();
          }else if(p===active[active.length-1]){
            const peak=.68*ease(u/.42)+.66*u-.18;
            if(i===3){
              spot(g,warm,p.x,p.y,145*amp,118*amp,.62*a);
              streak(g,x+W*peak,y,123*amp,H,.5*a);
              mask(g,'stamp');
            }else{
              g.fillStyle=i===1?'#a94e11':'#ab6025';g.globalAlpha=(i===1?.4:.49)*a;
              g.fillRect(x,y,W,H);g.globalAlpha=1;
              streak(g,x+W*peak,y,W*(i===1?.16:.42),H,a*(i===1?.85:1.15));
              if(i===1)spot(g,shine,p.x,p.y,44,41,a*.35);
            }
          }
          item.clear=false;
        }
        if(!item.clear)mask(g,name,'destination-in');
      }
    }
    const motes=Array.from({length:15},()=>({x:seed(),y:seed(),speed:seed(),q:seed(),s:seed()}));
    let flying=false;
    function atmosphere(t,f,budget){
      const g=air;wipe(g);
      if(flying)wipe(planeLayer);
      flying=mod(t-(m?6.4:5.76),17.6)<(m?3.35:3.95);
      if(flying){
        fly(planeLayer,t);
        mask(planeLayer,'book');
      }
      for(let i=0;i<motes.length*budget;i++){
        const p=motes[i],k=mod(t*(.123+.068*p.speed)+p.q,1);
        const x=cx+(p.x-.52)*(m?520:1130)+(1-k)*247;
        const y=cy+(p.y-.39)*(m?1080:624)-63*sin(k*3.2+p.x*4)+f.push*4;
        if(glyph(x,y)!==-1||inside(x,y,cfg.spine)||within(x,y,cfg.cup)||within(x,y,shoe)||hypot(x-cx,y-cy)<r*.77)continue;
        const alpha=ease(k*7)*ease((1-k)*5)*f.open*(.51+.39*sin(11*k));
        const size=1.35+2.1*p.s;
        spot(g,warm,x,y,size*3.6,size*3.6,alpha);
        g.globalAlpha=alpha;g.fillStyle=i%4?'#ffffff':'#d1a054';g.beginPath();g.arc(x,y,size,0,tau);g.fill();g.globalAlpha=1;
      }

      loose=loose.filter(p=>t-p.t<p.ttl);
      for(let j=loose.length-1;j>=max(0,loose.length-46*budget);j--){
        const p=loose[j],u=t-p.t;
        if(u<0)continue;
        const a=ease((1-u/p.ttl)*1.95), travel=(1-exp(-1.7*u))/1.7;
        const x=p.x+travel*p.vx+14*sin(u*4),y=p.y+p.vy*travel+331*u*u;
        if(within(x,y,stamp,22))continue;
        const z=p.size*(1-.39*u);
        if(p.light){
          spot(g,apricot,x,y,z*2.1,z*2.1,a*.72);spot(g,shine,x,y,z*1.66,z*1.66,a);
        }else{
          g.save();g.translate(x,y);g.rotate(8*u+p.z);g.scale(z,z*(.18+.63*abs(cos(12*u+p.z))));
          g.fillStyle=p.color;g.globalAlpha=a;g.beginPath();g.moveTo(-1,-.6);g.lineTo(.81,-.54);
          g.lineTo(.61,.68);g.lineTo(-.73,.48);g.closePath();g.fill();
          g.fillStyle='#ffecc6';g.fillRect(-.7,-.54,1.36,.26);g.restore();
        }
      }
    }
    // Tapered strokes trace the stream of air; the same impulse reaches the
    // rotor at p.delay. The local spread shrinks near the edges of the wall.
    function gust(g,x,y,angle,length,spread,strength){
      if(strength<.01||length<1)return;
      g.save();g.translate(x,y);g.rotate(angle);
      for(let j=-1;j<=1;j++){
        const a=length*(j===1?.68:j===-1?.93:1.06),z=j*spread;
        const l=-a*.43+j*9,W=(j?2.2:4.2)*amp;
        const grad=ramp(g.createLinearGradient(l,0,l+a,0),[
          [0,'#d8925900'],[.34,'#c57a41c8'],[.65,'#b46c36e6'],[1,'#efb37100']]);
        g.beginPath();g.moveTo(l,z*.37);
        g.bezierCurveTo(l+a*.35,z*.25-a*.21-W,l+a*.69,z*1.62+a*.24-W,l+a,z*.73-a*.035);
        g.bezierCurveTo(l+a*.69,z*1.62+a*.24+W,l+a*.35,z*.25-a*.21+W,l,z*.37);
        g.globalAlpha=clamp(strength)*(j?.74:1);g.fillStyle=grad;g.fill();
        g.translate(0,-W*.65);g.strokeStyle='#fffbe9';g.lineWidth=1.62*amp;g.stroke();g.translate(0,W*.65);
      }
      g.restore();
    }
    let hasWind=false;
    function airInput(t,f){
      const g=gusts;
      if(hasWind)wipe(g);
      hasWind=false;
      for(const p of taps){
        const u=t-p.t;
        if(u>=1.22||p.kind==='letter'||p.kind==='pencil')continue;
        const a=ease(u/.067)*ease(1-u/1.22);
        const {x,y,kind}=p;
        if(kind==='wall'){
          const size=min(1,max(.21,min(y,h-y)/95)),d=hypot(cx-x,cy-y);
          const z=Math.atan2(cy-y,cx-x);
          const theta=(cos(z)<0?PI:0)+.23*sin(2*z);
          const rise=min(77*amp,(8+u*152)*amp);
          spot(g,apricot,x,y,rise*1.24,rise*size*.83,a*.59);
          spot(g,shine,x,y,rise*.8,rise*size*.64,a*.98);
          gust(g,x,min(h-13,max(13,y)),theta,rise*2.85*size,rise*.54*size,a);
          const v=ease(u/(p.delay+.1));
          if(d>130)gust(g,x+(cx-x)*v,y+(cy-y)*v-29*sin(PI*v),z,168*amp,17*amp,a*sin(PI*v));
        }else if(kind==='pinwheel'){
          const rr=r*(.51+ease(u/.91)*.63);
          g.save();g.translate(cx,cy);
          for(let i=0;i<3;i++){
            g.rotate(tau/3+.52*u);
            const m0=rr+i*5,arcColor=ramp(g.createLinearGradient(0,-m0,0,m0),[
              [0,'#b2713600'],[.34,'#ad6633b8'],[.58,'#ffdb90e1'],[.80,'#fffbe985'],[1,'#ffdc9300']]);
            g.beginPath();g.moveTo(.29*m0,-m0);
            g.bezierCurveTo(1.13*m0,-.78*m0,1.26*m0,.46*m0,.37*m0,.997*m0);
            g.bezierCurveTo(1.26*m0-9*amp,.46*m0,1.13*m0-7*amp,-.78*m0,.29*m0,-m0);
            g.globalAlpha=a*ease((1.04-u)/.56);g.fillStyle=arcColor;g.fill();
          }
          g.restore();spot(g,shine,x,y,59*amp,59*amp,a*.55);
        }else if(kind==='shoe'){
          spot(g,apricot,x-3,y+6,69*amp,58*amp,a*.56);
          spot(g,shine,x,y,34*amp,37*amp,a*.88);
        }else if(kind==='pen'){
          spot(g,shine,x,y,44*amp,34*amp,a*.42);
        }
        hasWind=true;
      }
      for(let j=1;j<trail.length;j++){
        const p=trail[j],u=t-p.t;if(!p.magnitude||j!==trail.length-1)continue;
        const q=p.magnitude*amp,v=u*q*210;
        gust(g,p.x+p.vx*v,p.y+p.vy*v,Math.atan2(p.vy,p.vx),56+176*q,11+12*q,
          ease(1-u/.6)*(.42+q*.68));
        hasWind=true;
      }
      if(hasWind){
        mask(g,'type');mask(g,'book');
      }
    }
    function clear(){
      taps=[];trail=[];loose=[];serial=carry=0;kicks=[];shed.fill(-Infinity);
    }
    function draw(t,budget=1){
      taps=taps.filter(p=>t-p.t<2.7);
      trail=trail.filter(p=>t-p.t<.62);
      const f=wind(t),quality=budget*(1-.24*ease((taps.length-5)/7));
      sky(t,f);stand(t,f);spinner(t,f,quality);shoes(t,f);bookmark(t,f);
      atmosphere(t,f,quality);airInput(t,f);metals(t);
    }
    return {draw,layers,w,h,tap,brush,clear};
  }
  let art, ticket=0,t=0,paused=false,visible=false,raf=0,last,down;
  let budget=1,targetBudget=1,elapsed=0,samples=0;
  function animate(ms) {
    if (last===undefined||ms-last>=14) {
      if(last!==undefined) {
        const dt=min(80,ms-last);
        t+=dt/1000;elapsed+=dt;samples++;
        if(elapsed>=930) {
          const fps=samples*1000/elapsed;
          if(fps<39)targetBudget=max(.42,targetBudget-.19);
          if(fps>52)targetBudget=min(1,targetBudget+.055);
          elapsed=samples=0;
        }
        budget+=max(-.009,min(.003,targetBudget-budget));
      }
      last=ms;
      try { art.draw(t,budget); }
      catch { art=null;stage.replaceChildren();sync();return; }
    }
    raf=requestAnimationFrame(animate);
  }
  function sync() {
    const ready=!!art&&!reduced.matches;
    hero.classList.toggle('ready',ready);
    hero.classList.toggle('running',ready&&!paused);
    branch.disabled=!ready||paused;
    control.setAttribute('data-paused',String(paused));
    control.setAttribute('aria-label',paused?'움직임 재생':'움직임 멈춤');
    if(ready&&!paused&&visible&&!document.hidden) {
      if(!raf)raf=requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(raf);raf=0;last=undefined;down=null;elapsed=samples=0;
    }
  }
  async function load(name) {
    const img=new Image();
    img.src=new URL(name,base).href;
    await img.decode();
    return img;
  }
  async function prepare() {
    const id=++ticket, small=phone.matches;
    art=null;stage.replaceChildren();
    budget=targetBudget=1;
    sync();
    if(reduced.matches)return;
    const k=small?'mobile':'pc';
    try {
      await new Promise(requestAnimationFrame);
      if(id!==ticket)return;
      const plates=await Promise.all(['desk-'+k+'.avif','paper-'+k+'.webp','mattes-'+k+'.webp'].map(load));
      if(id!==ticket)return;
      const next=compose(small?mobile:pc,...plates);
      next.draw(t);
      stage.replaceChildren(...next.layers);
      art=next;sync();
    } catch {
      // Never replace or remove the underlying responsive picture.
      if(id===ticket){art=null;stage.replaceChildren();sync();}
    }
  }
  control.addEventListener('click',()=>{paused=!paused;sync();});
  const active=e=>art&&!paused&&!reduced.matches&&e.target!==control;
  function point(e) {
    const b=hero.getBoundingClientRect();
    return [(e.clientX-b.left)*art.w/b.width,(e.clientY-b.top)*art.h/b.height];
  }
  const cancel=()=>{down=null;};
  hero.addEventListener('pointerdown',e=>{
    cancel();
    if(!active(e)||!e.isPrimary||e.button!==0)return;
    const [u,v]=point(e);down={id:e.pointerId,x:e.clientX,y:e.clientY,u,v,t};
  },{passive:true});
  hero.addEventListener('pointermove',e=>{
    if(!active(e)||!e.isPrimary)return;
    const anchor=down;
    if(down&&hypot(e.clientX-down.x,e.clientY-down.y)<=10)return;
    cancel();
    art.brush(t,...point(e),e.pointerType!=='mouse',anchor);
  },{passive:true});
  hero.addEventListener('pointercancel',cancel);
  hero.addEventListener('pointerleave',cancel);
  hero.addEventListener('pointerup',e=>{
    if(active(e)&&down&&down.id===e.pointerId) {
      if(hypot(e.clientX-down.x,e.clientY-down.y)<=10)art.tap(t,...point(e));
      else art.brush(t,...point(e),e.pointerType!=='mouse',down);
    }
    cancel();
  },{passive:true});
  branch.addEventListener('click',e=>{
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?mobile:pc).hub.slice(0,2),'pinwheel');
  });
  window.__layers={
    seek(seconds) {
      if(!Number.isFinite(seconds)||seconds<0||seconds>Number.MAX_SAFE_INTEGER)throw RangeError('Invalid time');
      t=seconds;paused=true;sync();
      if(art){art.clear();art.draw(t);}
    },
    tap(x,y) {
      if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>1||y<0||y>1)throw RangeError('Expected fractions from 0 to 1');
      if(!art)return null;
      const hit=art.tap(t,x*art.w,y*art.h);
      if(paused){t+=.28;art.draw(t);}
      return hit;
    }
  };
  if('IntersectionObserver' in window) {
    new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();}).observe(hero);
  } else return;
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',prepare);
  phone.addEventListener('change',prepare);
  prepare();
})();
