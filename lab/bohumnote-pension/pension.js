/* 보험노트 | 시간이 쌓여 풍경이 된다. No dependencies. */
(() => {
  'use strict';
  const section = document.querySelector('section.bfp-hero--image');
  if (!section || document.querySelector('#bhnw')) return;
  const base = new URL('.', document.currentScript.src);
  const hero = document.createElement('div');
  hero.id = 'bhnw';
  hero.innerHTML = '<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="올리브 가지를 흔들어 잎과 금빛 모래 떨어뜨리기"></button>'+
    '<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
  section.appendChild(hero);
  const stage=hero.querySelector('.bhnw-stage'), control=hero.querySelector('.bhnw-control'), branch=hero.querySelector('.bhnw-branch');
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const {min,max,abs,sin,cos,exp,sqrt,PI,floor,hypot}=Math;
  const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x));
  const mod=(n,d)=>n-d*floor(n/d), pct=x=>100*x+'%';
  // Source pixels and packed mask windows [v, sw, sh, x, y, w, h].
  const pc={"w":2172,"h":724,"glass":[1300,47,258,492],"letters":[[74,186,177,281],[181,183,277,292],[288,184,390,292],[421,184,513,292],[523,185,626,292],[630,184,737,292],[737,192,836,280],[843,256,868,296],[77,333,177,441],[176,333,271,439],[279,333,370,440],[406,333,493,441],[505,333,597,440],[603,334,699,440],[723,333,816,440],[821,333,913,440],[919,333,1017,439],[1023,335,1105,440],[1117,335,1211,440],[1208,413,1229,434]],"stamp":[1698,271,1936,387],"spine":[1671,162,2059,179,2075,198,2081,248,1962,645,1935,673,1882,689,1527,643,1506,616,1512,584,1663,182],"tip":[1106,672,1425,575],"underline":[725,460,1212,470],"book":[1506,160,2082,690],"pen":[1104,557,1444,674],"ink":[73,183,1230,470],"branch":[1594,-42,578,193],"ridges":[[899,230,982,206,1042,184,1114,153,1176,137,1205,139,1293,164,1370,181,1413,183,1519,162,1641,122,1742,76,1822,43],[1128,273,1212,249,1311,220,1423,208,1576,225,1669,242,1805,235,1912,191,2029,132,2116,117,2172,119],[1208,421,1300,403,1392,366,1460,331,1517,314,1642,302,1801,262,1962,194,2093,157,2172,142],[472,602,552,588,641,557,706,536,775,529,901,542,983,533,1083,503,1205,485,1420,455,1561,428,1680,385,1784,341,1871,333,1956,342,2070,374,2172,395],[0,552,135,562,276,572,423,591,545,598,665,605,751,593,818,579,893,575,975,582,1101,592,1226,576]],"leaves":[[0,198,63,90,119,87,178.8,86.8,122.7,176.2],[68,198,83,89,419,89,501.1,90.5,424.2,177.8],[156,198,42,38,22,99,63.9,99.5,23.7,136.8],[203,198,44,44,29,54,71.6,96.6,26.1,55.1],[252,198,76,61,113,11,188.1,71.3,113.4,12.0]],"pile":[418,198,160,94],"masks":{"stamp":[0,238,116,1698,271,238,116],"pen":[124,340,117,1104,557,340,117],"type":[249,694,172,73,183,1157,287],"shadow":[429,160,80,1532,0,640,320],"objects":[517,520,350,1070,15,1040,700],"crystal":[875,163,310,1300,47,258,492]},"edges":[[0,93,12,93,19,93,26,61,31,32,36,61,41,32,47,32,54,32,61,61,66,61,70,93,76,93,83,61,90,61,102,80],[1,21,13,58,21,21,26,107,31,36,36,36,40,107,44,21,48,81,53,21,58,21,64,42,69,43,75,81,84,107,94,107],[0,43,16,29,23,33,30,35,35,14,39,37,44,55,49,72,54,88,58,88,63,72,68,72,73,88,80,33,87,88,101,54],[0,77,6,86,9,89,13,87,17,85,21,83,24,81,28,23,32,75,35,72,39,68,46,59,53,46,76,107,83,106,91,106],[1,68,15,48,21,87,27,68,33,87,38,68,43,12,49,30,55,68,60,30,65,30,70,68,76,30,82,30,88,48,102,68],[1,28,9,75,15,80,21,84,25,49,29,85,33,46,37,27,41,85,45,84,51,27,57,27,63,27,81,106,93,54,105,54],[0,73,11,13,17,86,23,13,29,13,35,86,41,13,47,86,53,86,59,86,65,86,70,86,75,86,81,59,87,86,98,82],[0,33,2,15,3,17,4,38,5,39,6,19,7,19,8,20,9,37,10,36,13,34,15,32,17,30,19,28,21,25,24,15],[0,54,12,54,19,54,25,18,29,105,34,106,38,54,42,75,46,53,50,107,55,106,60,50,68,104,76,59,84,91,99,22],[0,22,9,62,19,105,24,105,30,46,35,105,41,105,46,105,52,105,57,105,63,105,69,105,77,76,82,105,88,76,94,105],[1,84,7,87,13,53,19,86,23,86,27,86,30,19,34,19,38,85,42,85,46,85,51,54,57,83,63,34,77,106,89,106],[0,81,6,81,12,81,18,81,21,81,24,81,27,21,30,81,33,21,36,21,41,81,47,81,53,81,73,106,79,106,86,106],[1,83,5,83,10,83,15,83,18,21,21,83,24,22,29,50,34,81,39,80,50,101,60,101,68,53,76,106,85,106,91,7],[1,57,15,11,21,57,28,40,32,104,37,73,41,88,46,57,50,104,55,40,59,88,64,88,68,88,75,57,81,25,94,57],[0,42,18,50,24,105,30,105,36,105,41,45,45,87,50,50,55,87,59,27,62,42,67,27,71,70,77,87,84,87,91,105],[0,73,6,81,10,24,14,25,18,25,22,25,26,71,32,63,40,68,44,68,48,39,52,39,60,101,68,100,82,105,91,105],[0,10,11,22,18,58,23,38,28,61,32,22,36,60,39,105,44,84,48,105,53,105,57,84,64,105,73,105,82,60,97,34],[0,78,5,78,10,78,15,78,20,78,25,78,30,77,35,77,40,76,45,76,50,75,55,74,65,103,70,103,75,103,81,103],[1,79,9,79,17,79,21,22,26,22,30,22,34,22,38,78,42,77,46,77,50,76,63,104,72,104,80,52,88,52,93,37],[0,11,1,15,2,17,4,18,5,19,6,19,8,20,9,20,10,20,12,20,13,20,14,19,16,18,17,18,18,17,20,11]]};
  const mobile={"w":1122,"h":1402,"glass":[734,334,316,599],"letters":[[76,180,175,268],[180,175,271,278],[278,177,373,278],[398,177,485,279],[493,179,587,279],[591,177,689,279],[689,186,780,267],[786,245,810,284],[80,310,176,412],[175,310,267,411],[275,311,363,412],[397,311,481,412],[494,311,582,412],[588,312,682,411],[76,443,174,548],[178,444,276,549],[283,442,385,548],[390,444,476,549],[490,444,587,549],[587,522,610,545]],"stamp":[360,828,651,976],"spine":[378,700,801,723,823,748,826,803,696,1274,645,1325,594,1333,148,1275,126,1248,134,1205,323,717],"tip":[726,1232,1034,995],"underline":[75,568,608,576],"book":[127,700,829,1333],"pen":[725,976,1052,1235],"ink":[74,175,811,577],"branch":[567,-41,555,185],"ridges":[[644,475,716,445,782,408,870,334,948,287,1020,264,1122,272],[0,612,103,615,222,609,315,614,449,641,573,659,623,654,728,600,832,508,983,452,1122,418],[0,656,91,658,189,672,288,691,415,711,499,704,566,690,629,666,680,634,725,596,795,527,855,483,915,452,1000,440,1122,432],[0,778,176,764,384,742,537,724,627,702,743,645,913,546,1041,497,1122,476],[0,1223,67,1241,140,1266,222,1301,355,1336,567,1381,760,1406]],"leaves":[[0,190,62,85,114,84,171.7,83.3,117.8,169.2],[67,190,80,86,403,85,481.2,86.9,407.3,170.7],[152,190,40,37,21,95,61.3,95.6,22.7,131.3],[197,190,42,43,28,52,68.7,92.8,25.0,52.9],[244,190,74,58,108,11,180.7,68.5,108.9,11.5]],"pile":[363,190,192,113],"masks":{"stamp":[0,291,148,360,828,291,148],"pen":[156,327,259,725,976,327,259],"type":[423,442,241,74,175,737,402],"shadow":[672,160,80,482,0,640,320],"objects":[760,494,533,99,294,987,1066],"crystal":[1301,199,377,734,334,316,599]},"edges":[[1,87,12,57,19,57,26,57,31,30,35,57,40,30,46,30,53,87,59,57,63,57,68,57,73,87,80,87,86,87,98,87],[0,21,12,55,20,101,25,21,29,21,34,101,38,21,41,60,46,58,50,77,55,77,60,101,65,77,71,42,80,101,89,101],[1,52,14,99,21,32,28,34,32,52,37,99,41,36,45,36,50,83,54,52,59,68,63,83,68,99,74,52,81,52,94,52],[0,72,5,78,9,22,12,82,16,80,19,78,23,22,26,22,30,22,33,22,37,22,43,57,50,43,71,100,78,100,85,100],[0,62,13,43,19,11,24,44,29,27,34,81,39,62,44,27,50,11,55,44,60,11,64,62,69,27,75,27,80,44,93,62],[0,26,7,27,13,76,18,27,22,80,26,27,30,27,33,81,37,27,41,53,46,27,51,27,57,27,73,100,84,51,96,51],[0,79,8,7,13,12,19,12,25,12,31,12,36,80,42,80,48,12,54,12,59,12,64,80,69,54,75,80,80,80,89,80],[0,32,1,33,2,34,3,36,4,17,6,37,7,36,8,19,9,19,10,19,12,33,14,32,16,30,18,27,20,24,23,16],[0,7,11,52,18,52,24,52,28,75,32,51,36,51,40,19,44,19,48,50,53,49,58,72,66,57,74,95,82,57,95,33],[0,33,9,59,18,99,24,50,29,99,34,38,39,99,45,99,50,99,55,57,60,99,66,99,74,72,80,99,85,72,91,99],[0,72,7,81,12,81,18,53,22,81,26,55,29,81,33,56,37,19,40,80,44,28,49,51,55,78,60,77,75,100,86,100],[0,76,5,76,11,76,17,76,20,20,23,20,26,20,29,76,32,20,35,20,40,76,45,76,51,76,71,100,77,100,83,100],[0,20,4,20,8,20,12,20,17,20,19,20,22,77,26,77,31,76,35,47,40,74,51,95,60,95,68,50,77,100,86,100],[1,53,15,54,21,54,27,54,31,38,36,38,40,38,45,24,49,54,53,68,58,82,62,38,67,98,73,38,80,54,93,54],[0,43,19,50,25,104,32,104,38,104,43,45,48,69,52,104,57,69,61,104,65,69,70,86,75,27,81,52,88,52,96,104],[0,71,6,78,11,24,15,24,19,24,24,24,28,24,35,62,43,47,48,38,52,38,56,38,64,98,73,98,88,104,97,104],[1,22,12,56,19,22,24,22,29,61,33,36,37,61,41,84,45,22,50,84,54,105,59,84,66,105,75,61,84,61,100,38],[0,78,5,78,10,78,16,78,19,78,25,78,30,78,36,77,41,77,47,76,52,75,58,75,68,104,74,104,79,104,85,104],[0,80,8,80,17,80,22,80,26,23,30,80,35,79,39,23,43,79,48,23,53,77,68,104,77,104,82,103,87,53,96,53],[0,14,1,17,2,18,4,20,5,20,7,21,8,21,9,22,11,22,12,22,14,21,15,21,16,20,18,19,19,18,21,15]]};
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
  function glow(stops,side=136) {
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
  // Integrated drift and instantaneous wind come from the same smooth pulse.
  function wind(t) {
    let push=0, gust=0;
    const k=floor(t/5.7);
    for (let i=k-1;i<=k+1;i++) {
      const age=t-(5.7*i+.7*sin(i*4.6)+.37*sin(i*1.65));
      if (age<0||age>4.1) continue;
      const up=1.35+.31*sin(i*1.4), a=clamp(age/up), b=clamp((age-up)/2.44);
      const force=(i%3===1?1:-1)*(.86+.14*cos(i*1.8));
      push+=force*(ease(a)-ease(b));
      gust+=force*(4*a*(1-a)-1.75*b*(1-b));
    }
    return {push,gust};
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


  function compose(cfg,desk,olive,atlas) {
    const m=cfg===mobile, {w,h,letters,glass:[gx,gy,gw,gh],branch:[px,py,pw,ph]}=cfg;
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
    add().drawImage(desk,0,0);
    const light=add(0,0,w,h,.32);
    const landscape=add(0,0,w,h,.77);
    const timer=add(gx-75,gy-50,gw+150,gh+111);
    timer.translate(75-gx,50-gy);
    const margin=50, bough=add(px-margin,0,pw+margin,ph+py+96);
    const air=add(0,0,w,h,m?.82:.87);
    const shine=glow([[0,'#fffffa'],[.11,'#fffce9fc'],[.28,'#ffefae8c'],[.63,'#ffda771e'],[1,'#ffd39600']]);
    const halo=glow([[0,'#fffdec'],[.35,'#fff1c49e'],[.75,'#ffe19f22'],[1,'#ffdb8900']]);
    const gleam=glow([[0,'#fff'],[.19,'#fffde9fa'],[.56,'#fff2b754'],[1,'#ffe08900']],56);
    const repel=glow([[0,'#fff'],[.34,'#fffb'],[1,'#fff0']],64);
    const random=rng(713);
    const shed=letters.map(()=>-Infinity);
    let taps=[],trail=[],loose=[],serial=0;
    // A shared gust moves both the foliage and its projected shadow.
    function bend(u,t) {
      const s=t-.35*u, flex=u*(.46+.54*u), f=wind(s);
      let impulse=0;
      for(const p of taps) if(p.kind==='branch'){
        const a=t-p.t-.13*abs(u-(w-p.x)/pw);
        if(a>=0)impulse+=171*exp(-2.55*a)*sin(7.8*a);
      }
      const start=ease(t/.35);
      const dy=flex*(start*(82*f.gust+27*sin(s*3.25)+22*sin(1.74*s))+impulse);
      const limit=dy<0?66:m?50:74;
      return [flex*(19*f.push+start*6.5*sin(s*2.9))+dy*.045,limit*Math.tanh(dy/limit)];
    }
    const shadow=surface(160,80);
    shadow.drawImage(atlas,0,cfg.masks.shadow[0],160,80,0,0,160,80);tint(shadow,'#3d3536');
    function daylight(t,flow) {
      const on=ease(t/.85), breeze=(28*sin(t*1.64)+flow.push*50)*on;
      light.clearRect(0,0,w,h);
      const [a,b]=bend(.73,t);
      light.drawImage(shadow.canvas,w-640+a*1.4,1.3*b,640,320);
      // Sun through the window mullions, oblique to the ivory paper.
      const x=(m?780:1030)+breeze+128*sin(t*.72), y=m?270:122;
      const bar=light.createLinearGradient(x-685,y-610,x+685,y+610);
      light.fillStyle=ramp(bar,[[0,'#29335700'],[.22,'#44405904'],[.248,'#453f5523'],[.282,'#42435900'],
        [.33,'#fffbed27'],[.373,'#42374e00'],[.418,'#4a465222'],[.49,'#49465d00'],
        [.62,'#fffae264'],[.7,'#fff4cb13'],[.75,'#4a3e5215'],[.79,'#47445800'],[1,'#42435700']]);
      light.globalAlpha=on*(.84+.13*sin(t*.9));
      light.fillRect(0,0,w,h);
      light.globalAlpha=1;
      spot(light,halo,gx+10+breeze,gy+gh*.46,525,448,on*(.21+.12*sin(t*1.83)));
      mask(light,'objects');mask(light,'type');
    }
    // Prepare the individual leaf faces once. Rotate each about its own midrib.
    const blades=cfg.leaves.map(([x,y,a,b,left,top,u,v,tx,ty])=>{
      const face=surface(a,b), reverse=surface(a,b);
      for (const g of [face,reverse])g.drawImage(olive,x,y,a,b,0,0,a,b);
      reverse.globalCompositeOperation='source-atop';
      reverse.fillStyle=ramp(reverse.createLinearGradient(0,0,a,b),[[0,'#87907ede'],[.46,'#e5ebd9bb'],[1,'#acb7a3c7']]);
      reverse.fillRect(0,0,a,b);
      return {front:face.canvas,back:reverse.canvas,angle:Math.atan2(ty-v,tx-u),u,v,x:left-u,y:top-v};
    });
    function leaf(g,b,x,y,angle,roll,size) {
      const c=cos(roll);
      g.save();g.translate(x,y);g.rotate(angle+b.angle);
      g.scale(size,size*(c<0?-1:1)*(.18+.82*abs(c)));g.rotate(-b.angle);
      g.drawImage(c<0?b.back:b.front,b.x,b.y);g.restore();
    }
    function tree(t) {
      bough.resetTransform();
      bough.clearRect(0,0,pw+margin,ph+py+96);
      // Piecewise continuous curvature, with a stationary root and delayed tip.
      function project(x){
        let a=x;
        for(let n=0;n<2;n++)a=x-bend(clamp(1-a/pw),t)[0];
        return [a,bend(clamp(1-a/pw),t)[1]];
      }
      let [u,dy]=project(-margin);
      for(let a=-margin;a<pw;) {
        const b=min(pw,a+18),[v,ny]=project(b),slope=(ny-dy)/(b-a);
        // Source interval may cross the left boundary while the tip leans out.
        bough.setTransform(1,slope,0,1,margin,py+dy-slope*a);
        const left=max(0,u),right=min(pw,v), k=(b-a)/(v-u);
        if(right>left)bough.drawImage(olive,left,0,right-left,ph,a+(left-u)*k,0,(right-left)*k,ph);
        a=b;u=v;dy=ny;
      }
      bough.resetTransform();
      for(let i=0;i<blades.length;i++) {
        const z=blades[i], q=1-z.u/pw, [dx,dy]=bend(q,t), s=t-.32*q;
        let kick=0;
        for(const p of taps)if(p.kind==='branch')kick+=sin((t-p.t)*8.4)*exp(-2.8*(t-p.t));
        const on=ease(t/.36);
        const angle=on*(.115*sin(3.12*s+i*4.1)+.09*sin(s*1.84+i)+dy*.004)+.42*Math.tanh(kick);
        const roll=on*(.64*sin(s*2.21+2*i)+2.15*ease((cos(s*(1.58+i*.064)+i*2.8-1.63)-.33)/.66))+kick*4;
        leaf(bough,z,margin+z.u+dx,py+z.v+dy,angle,roll,1);
      }
    }
    // A small grain has a dark contact side and a lit face, so it remains
    // visible across white paper, the navy cover and the shaded sand.
    const gems=['#9e5c14','#c78c32','#ffdc80','#fff1bb','#ffffff'].map((color,i)=>{
      const g=surface(18,18);
      g.fillStyle=ramp(g.createRadialGradient(6,5,0,9,9,9),[[0,'#fffdef'],[.35,color],[.73,i>2?'#fff4b3':'#b17722'],[1,i>2?'#ffdc7f33':'#683608cf']]);
      g.beginPath();g.moveTo(1,9);g.lineTo(4,2);g.lineTo(12,1);g.lineTo(17,7);
      g.lineTo(14,15);g.lineTo(6,17);g.closePath();g.fill();
      return g.canvas;
    });
    function grain(g,x,y,d,angle,alpha) {
      if(alpha<=.009)return;
      const light=cos(angle),size=d*(.85+.15*sin(angle*1.3));
      if(light>.93 && d>3.9)spot(g,gleam,x,y,1.9*d,1.9*d,alpha*.79);
      g.globalAlpha=min(1,alpha);
      g.drawImage(gems[light<-.32?0:light<.32?1:light<.61?2:light<.94?3:4],x-size*.5,y-d*.5,size,d);
    }
    // Lookup tables for the actual five crests. A cubic Hermite fit avoids
    // angular changes in velocity as grains slide along the surface.
    function ridge(line,i) {
      const l=line[0],end=line[line.length-2],len=end-l, heights=new Float32Array(len+1);
      function slope(j){
        const a=max(0,j-2),b=min(j+2,line.length-2);
        return (line[b+1]-line[a+1])/(line[b]-line[a]);
      }
      for(let j=2;j<line.length;j+=2) {
        const a=line[j-2],b=line[j], d=b-a;
        for(let x=a;x<=b;x++) {
          const u=(x-a)/d;
          heights[x-l]=line[j-1]+(line[j+1]-line[j-1])*ease(u)+u*(1-u)*d*((1-u)*slope(j-2)-u*slope(j));
        }
      }
      return {l,end,len,height:x=>heights[min(len,max(0,Math.round(x-l)))],speed:[72,93,124,143,177][i]};
    }
    const dunes=cfg.ridges.map(ridge);
    // Wind carries dense packets of tiny, sharp grains along each tangent.
    // The dark grains slip under the light ones in the lee of the crest.
    const combs=Array.from({length:5},(_,n)=>{
      const g=surface(196,72);
      for(let i=0;i<1080;i++){
        const u=random(),v=random(),z=random(),x=u*196;
        const y=19+(random()-.5)*15+(v**2)*46+3*sin(4*u+n);
        g.globalAlpha=(.21+.74*z)*sin(PI*u)**.7*(1-.69*v);
        g.fillStyle=i%4===0?'#965d20':i%4===1?'#ffdc7a':'#fffef0';
        g.fillRect(x,y,(.7+z*2.3)*(v>.5?1.8:1),.85+1.55*random());
      }
      for(let n=0;n<74;n++){
        const u=random(),v=sin(u*PI);
        g.globalAlpha=.86*v;
        g.fillStyle=n%3?'#fff9d3':'#bc812c';
        g.fillRect(196*u,18-random()**1.8*v*16,random()*1.5+1,random()*1.5+1);
      }
      return g.canvas;
    });
    const crestDust=Array.from({length:m?134:170},(_,j)=>({i:j%5,x:random(),z:random(),p:random()*6.28,v:.6+random()}));
    // An uneven depression with two low, broken lips of displaced grains.
    const wave=(()=>{
      const side=336,g=surface(side,side),img=g.createImageData(side,side),rand=rng(2859);
      for(let i=0;i<side*side;i++){
        const u=(i%side)/168-1,v=floor(i/side)/168-1,s=Math.atan2(v,u);
        const grit=rand(),f=.024*sin(5*s)+.032*cos(3*s)+.013*sin(11*s);
        const r=hypot(u,v)*(1+f)+.047*(grit-.5);
        const ring=a=>exp(-a*a);
        const z=.8*ring((r-.7)/.13)*(.3+.8*grit)-.22*ring((r-.86)/.08);
        const a=4*i;
        img.data[a]=z>0?255:186;img.data[a+1]=z>0?246:138;img.data[a+2]=z>0?199:78;
        img.data[a+3]=min(z>0?196:104,abs(z)*(z>0?232:120))*(.69+.3*sin(2*s+.68));
      }
      g.putImageData(img,0,0);return g.canvas;
    })();
    function sand(t,flow,budget) {
      const g=landscape,on=ease(t/.64);
      g.clearRect(0,0,w,h);
      if(!on)return;
      for(let i=0;i<dunes.length;i++) {
        const {l,len,height,speed}=dunes[i];
        const phase=-t*speed+flow.push*(44+9*i)+i*207;
        const count=Math.ceil(len/118), step=len/count;
        for(let j=0;j<count;j++){
          const rel=mod(j*step+phase,len),x=l+rel,y=height(x);
          const v=.62+.38*cos(2*PI*(j/count*3+t*.34)+i);
          const fade=on*ease(min(rel,len-rel)/100);
          const slope=(height(x+32)-height(x-32))/64;
          const a=fade*(.44+.54*v)*(.66+.34*budget);
          const sky=16*(1+v*.43);
          if(v>.5)spot(g,halo,x,y,142,sky,a*.42);
          g.save();g.translate(x,y);g.transform(1,slope,0,1,0,0);
          g.globalAlpha=a*(i<2?.74:.91);
          g.drawImage(combs[(j+2*i)%5],-94,-17,188,68);
          g.restore();
        }
      }
      for(let j=0;j<crestDust.length*budget;j++){
        const {x:z,i,z:d,p,v}=crestDust[j],r=dunes[i];
        const dx=mod(z*r.len-t*r.speed*v+65*flow.push,r.len);
        const x=r.l+dx, jump=sin(t*3.1*v+p);
        const a=on*ease(min(dx,r.len-dx)/68);
        grain(g,x,r.height(x)-3-(6+29*d+12*abs(flow.gust))*jump**2,d*4.2+1.4,t*5.4+p,.89*a);
      }
      g.globalAlpha=1;
      for(const p of taps)if(p.kind==='dune') {
        const age=t-p.t, a=ease(age/.083)*ease((1.62-age)/1.25), r=42+274*(1-exp(-2.35*age));
        spot(g,wave,p.x,p.y,r,r*.48,a);
        for(let j=0;j<26;j++){
          const u=j*PI/13,rr=r*(.76+.04*sin(3*u));
          grain(g,p.x+cos(u)*rr,p.y+sin(u)*rr*.4,4+sin(u)*2,u+age*5,a);
        }
      }
      g.globalAlpha=1;
      g.globalCompositeOperation='destination-out';
      for(const v of trail)spot(g,repel,v.x,v.y,112,78,v.k*.89);
      g.globalCompositeOperation='source-over';
      mask(g,'objects');mask(g,'type');
    }
    // Source coordinates of the neck, upper reservoir and lower sand cone.
    const center=gx+gw*.5, neck=gy+gh*704/1505, peak=gy+gh*1195/1505;
    const scale=gw/258;
    // Reuse the actual grains inside the bottom globe. Feather the new
    // deposits into the original slope to preserve metal and glass reflections.
    const [tileX,tileY,tileW,tileH]=cfg.pile;
    const cone=surface(tileW,tileH);
    cone.drawImage(olive,tileX,tileY,tileW,tileH,0,0,tileW,tileH);
    cone.globalCompositeOperation='destination-in';
    cone.fillStyle=ramp(cone.createLinearGradient(0,0,0,tileH),[[0,'#fff'],[.53,'#fff'],[.76,'#ffffff85'],[.88,'#fff0'],[1,'#fff0']]);
    cone.fillRect(0,0,tileW,tileH);
    const streamBits=Array.from({length:121},(_,i)=>({p:random(),z:random(),side:i%2?1:-1,d:.8+2.15*random(),v:random()+.45}));
    const stripe=ramp(timer.createLinearGradient(center-4,0,center+4,0),[[0,'#86420b'],[.35,'#e5951c'],[.59,'#fffabd'],[1,'#af5b08']]);
    function hourglass(t,budget) {
      const g=timer;
      g.clearRect(gx-75,gy-50,gw+150,gh+111);
      let power=0,boost=0,since=Infinity;
      for(const p of taps)if(p.kind==='glass') {
        const a=t-p.t;
        since=min(since,a);
        power=max(power,ease(a/.08)*ease((1.73-a)/1.36));
        // Integral of a finite velocity pulse. The terminal offset is an
        // integer number of particle periods, also when a tap expires.
        boost+=3*ease(a/1.42);
      }
      const on=ease(t/.65), seconds=t*1.73+boost;
      // The incoming sand raises the tip. Excess flows sideways in alternate
      // avalanches. The cone has a bounded base; neither reservoir resets.
      const height=scale*((15.5+7.4*sin(t*1.31-.56)+3.8*sin(t*2.83))*ease(t/2.26)+power*10);
      const offset=scale*(sin(t*2.1)*2+sin(t*3.6)*1.35)*on;
      const tip=peak-height, mid=center+offset;
      const run=scale*62, slope=(run*.51+height)/run;
      const streamWidth=scale*(2.25+on*(5.4+.7*sin(t*6.2))+6*power);
      g.save();
      if(m) {
        g.beginPath();g.moveTo(gx-72,gy-50);g.lineTo(gx+gw+74,gy-50);g.lineTo(gx+gw+74,gy+gh+52);
        g.lineTo(797,gy+gh+52);g.lineTo(829,800);g.lineTo(825,739);g.lineTo(808,721);g.lineTo(gx-72,716);g.clip();
      }
      if(height>.03) {
        g.save();g.beginPath();g.moveTo(mid,tip);
        g.quadraticCurveTo(mid+run*.51,tip+run*slope*.58,center+run,peak+run*.51);
        g.quadraticCurveTo(center,peak+27*scale,center-run,peak+run*.51);
        g.quadraticCurveTo(mid-run*.55,tip+run*slope*.62,mid,tip);g.closePath();g.clip();
        g.globalAlpha=on;g.drawImage(cone.canvas,Math.round(center-tileW*.5),Math.round(peak-tileH*.51));g.restore();
      }
      g.fillStyle=stripe;
      g.beginPath();g.moveTo(center-streamWidth*.29,neck-6);g.lineTo(center+streamWidth*.29,neck-6);
      g.lineTo(center+streamWidth*.62,tip+2);g.lineTo(center-streamWidth*.62,tip+2);g.fill();
      const count=(47+power*33)*(.68+.32*budget);
      for(let j=0;j<count;j++) {
        const b=streamBits[j], frac=mod(b.p+seconds*(j%3===0?2:1),1);
        const u=.25*frac+.75*frac*frac;
        const x=center+b.side*b.z*streamWidth*(.16+u*.82);
        g.globalAlpha=on*(.65+.35*b.z);
        const width=scale*b.d*1.5;
        g.drawImage(gems[j%3===0?0:j%3===1?3:4],x-width*.5,neck+u*(tip-neck),width,width+u*3.2);
      }
      g.globalAlpha=1;
      // Incoming grains bounce and then slide down the local slope.
      for(let j=0;j<(61+power*49)*budget;j++) {
        const b=streamBits[j], u=mod(b.p+t*b.v*1.29+boost,1), l=u*u;
        const dx=run*l*b.side;
        const bounce=abs(sin(u*7.5))*(1-u)*(b.z*(13+power*32)+1);
        const x=mid+dx-offset*l;
        const y=tip+(run*slope+2)*l-bounce+2*b.z;
        grain(g,x,y,scale*b.d*1.21,6.2*t+9.6*b.z,on*(1-l));
      }
      // Glitter on the upper surface converges slightly towards the orifice.
      for(let j=0;j<44*budget;j++) {
        const b=streamBits[j],u=mod(b.p+t*.31,1);
        const angle=b.z*PI*2, dx=cos(angle)*(1-u)*gw*.35;
        const y=gy+gh*.247+sin(angle)*(1-u)*gh*.022;
        grain(g,center+dx,y,b.d*1.32,t*5.1+j*3.3,on*sin(PI*u));
      }
      g.globalAlpha=1;
      spot(g,shine,mid,tip,28+power*39,19+power*24,on*(.6+.28*sin(14*t)));
      spot(g,shine,center,neck,34,28,on*(.45+.34*sin(t*4.2)));
      // Reflection travels on the glass only. Keep the edge highlights local.
      const sweep=mod(t+.05,6.85)/2.22;
      for(const p of [sweep,since/1.35]){
        if(p>=1)continue;
        const x=gx+gw*(1.43*p-.23),y=gy+gh*.55;
        const d=74*scale;
        g.fillStyle=ramp(g.createLinearGradient(x-d,y-d*.23,x+d,y+d*.23),[[0,'#fff3be00'],[.35,'#ffefae47'],[.49,'#fffdf4bd'],[.65,'#ffecac35'],[1,'#fff8c700']]);
        g.globalAlpha=(.72*on+.22*power)*sin(p*PI);
        g.fillRect(gx,gy,gw,gh);g.globalAlpha=1;
      }
      mask(g,'crystal','destination-in');
      for(let j=0;j<3;j++){
        const f=on*max(0,sin(t*2.19-j*2.31))**5;
        const x=gx+gw*[.24,.86,.18][j], y=gy+gh*[.068,.915,.71][j];
        const r=52+power*75, k=.91*f+power*.83;
        spot(g,shine,x,y,r,r,k);
        spot(g,gleam,x,y,49+45*power,2.6,k);
      }
      if(power>0){
        spot(g,halo,center,neck,188*scale,273*scale,power*.34);
        spot(g,shine,center,neck,142*scale,41*scale,power*.7);
        spot(g,shine,center,tip,85,54,power*.59);
      }
      g.restore();
    }
    const metals=['stamp','pen','type'].map((name,i)=>{
      const [x,y,right,bottom]=i===2?[letters[14][0]-3,letters[14][1]-5,letters[19][2]+3,cfg.ink[3]+3]:cfg[name];
      const g=add(x,y,right-x,bottom-y);
      g.translate(-x,-y);
      return {name,x,y,W:right-x,H:bottom-y,g};
    });
    function glints(t) {
      for (let i=0;i<metals.length;i++) {
        const {name,x,y,W,H,g}=metals[i];
        let p;
        for(const hit of taps) if(hit.kind===['book','pen','letter'][i])p=hit;
        const touch=p && t-p.t<1.12 && (i!==2||p.letter>=14);
        const u=touch?(t-p.t)/1.12:mod(t-[3.2,.24,1.02][i],[9.1,8.13,11.8][i])/(i===2?1.9:1.48);
        if (u>=1) {g.canvas.style.opacity='0';continue;}
        // A pressed gold letter flashes in place instead of sweeping the word.
        const own=touch&&i===2&&letters[p.letter];
        const mid=own?(own[0]+own[2])/2:x+W*(-.24+1.48*u),width=W*(own ? .17:touch ? .39:.25);
        g.clearRect(x,y,W,H);
        g.fillStyle=ramp(g.createLinearGradient(mid-width,y+H*.5-width*.33,mid+width,y+H*.5+width*.33),[
          [0,'#fff2b200'],[.31,'#ffefa256'],[.46,'#fffddabf'],[.51,'#fffffaff'],[.55,'#fffdddbc'],[.7,'#fff2aa50'],[1,'#ffe09f00']]);
        g.fillRect(x,y,W,H);
        mask(g,name,'destination-in');
        const peak=i===2?(touch ? (p.repeat ? .4:.8):.41):(touch ? .97:.73);
        g.canvas.style.opacity=String(peak*ease(6*u)*ease(6-6*u));
      }
    }

    const motes=Array.from({length:m?218:282},(_,i)=>{
      const z=random(),phase=random()*PI*2;
      return {u:random(),v:random(),z,phase,d:(2.6+z*z*8.4)*(m?1.23:1),speed:30+random()*82+z*45,spin:3.7+random()*4.1};
    });
    function drift(t,flow,budget) {
      const on=ease(t/.85);
      for(let j=0;j<motes.length*budget;j++) {
        const b=motes[j],s=b.phase+t*b.spin,q=.64+b.z*.65;
        let x=mod(b.u*(w+80)-t*54*q+q*(42*sin(b.phase+t*1.47)+flow.push*156),w+80)-40;
        let y=mod(b.v*(h+90)+t*b.speed+21*sin(t*1.84+b.phase)-flow.gust*39*q,h+90)-45;
        for(const v of trail) {
          const dx=x-v.x,dy=y-v.y,d2=dx*dx+dy*dy;
          if(d2<17424){
            const dist=sqrt(d2)+.05,f=(132-dist)/dist*.75*v.k;
            x+=dx*f;y+=dy*f;
          }
        }
        let a=on*(.54+.43*b.z)*min(1,motes.length*budget-j);
        if(x>cfg.ink[0]-8&&x<cfg.ink[2]+6&&y>cfg.ink[1]-12&&y<cfg.ink[3]+10)a*=.3;
        if(x>cfg.stamp[0]&&x<cfg.stamp[2]&&y>cfg.stamp[1]&&y<cfg.stamp[3])a*=.1;
        if(x>gx&&x<gx+gw&&y>gy&&y<gy+gh)a*=.35;
        grain(air,x,y,b.d,s,a);
      }
      air.globalAlpha=1;
      // Occasional leaf: match the moving stem at the instant of release.
      const cycle=floor((t+5.13)/9.4), age=t+5.13-cycle*9.4;
      if(age<=5.1){
        const z=blades[cycle%2], [dx,dy]=bend(1-z.u/pw,t-age);
        const x=px+z.u+dx-78*age+54*sin(4*age),y=py+z.v+dy+47*age+49*age*age+21*sin(age*4);
        air.globalAlpha=ease(age/.34)*ease((5.1-age)/.79);
        leaf(air,z,x,y,1.2*age+sin(age*4),age*3.3,.65);
        air.globalAlpha=1;
      }
    }
    function emit(p,count) {
      const rand=rng(++serial*4721+98);
      const {x,y,kind,letter,t,repeat}=p;
      if(repeat)count=21;
      for(let i=0;i<count;i++){
        const angle=2*PI*rand(),speed=75+rand()*268;
        let dx=rand()*18-9,dy=rand()*18-9,vx=speed*cos(angle),vy=speed*sin(angle)-136;
        const twig=kind==='branch', blade=twig&&i%34===0;
        let d=3+rand()**1.38*8.1;
        if(kind==='letter'){
          const [l,a]=letters[letter],outline=cfg.edges[letter],j=2*(i%16);
          dx=l+outline[j]-x+dx*.36;dy=a+outline[j+1]-y+2;
          vx*=repeat?.63:.39;vy=rand()*194+26+(repeat?119:0);
          d*=.83;
        }else if(twig){
          dx*=9;dy*=2;vx*=.79;vy=rand()*211-65;
        }else if(kind==='pen'){
          const along=(rand()-.5)*142;
          dx+=along;dy-=along*(m?.77:.3);vy-=89;
        }else if(kind==='dune'){
          vx*=1.35;vy=rand()*-282-59;dx*=4;d*=.76;
        }else if(kind==='glass'){
          dx*=2.4;vy*=.48;vx*=.67;d*=.79;
        }
        loose.push({t:t+rand()*(twig?.41:kind==='letter'?.248:.09),x:x+dx,y:y+dy,vx,vy,kind,angle,
          d,spin:(rand()-.5)*16,life:(blade?2.24:1.14)+rand()*.63,blade});
      }
      const limit=m?251:316;
      if(loose.length>limit)loose.splice(0,loose.length-limit);
    }
    function bursts(t,flow) {
      for(const p of taps) {
        const age=t-p.t,k=ease(age/.092)*ease(1-age/.91);
        if(p.kind==='pen'||p.kind==='book'||p.kind==='branch'||p.kind==='glass'){
          spot(air,shine,p.x,p.y,133,111,.77*k);
          spot(air,shine,p.x,p.y,107,11,.95*k);
        }else if(p.kind==='letter'&&!p.repeat) {
          const [x,y,b,d]=letters[p.letter];
          spot(air,shine,(x+b)/2,(y+d)/2,118,128,k);
          spot(air,shine,(x+b)/2,d+4,96,16,k);
        }else if(p.kind==='wall')spot(air,shine,p.x,p.y,149,116,.76*k);
      }
      loose=loose.filter(p=>t-p.t<p.life);
      for(const p of loose) {
        const age=t-p.t;
        if(age<0)continue;
        const theta=p.angle+p.spin*age,opacity=ease(age/.05)*ease((1-age/p.life)*1.57);
        const travel=(1-exp(-1.94*age))/1.94;
        let x=p.x+p.vx*travel+19*sin(theta)*age+flow.gust*age*92;
        let y=p.y+p.vy*travel+age*age*(p.blade?146:326);
        if(p.kind==='letter')x=p.x+p.vx*travel*.87+44*age*age*flow.gust;
        if(p.kind==='book'&&y>cfg.stamp[1]&&y<cfg.stamp[3]&&x>cfg.stamp[0]&&x<cfg.stamp[2]){
          grain(air,x,y,p.d,theta,.46*opacity);continue;
        }
        if(p.kind==='wall'){
          const s=age*5.34+p.angle, r=(13+abs(p.vx)*.47)*ease(age/.32);
          x=p.x+cos(s)*r-age*47;y=p.y+sin(s)*r*.64-39*age;
        }
        if(p.blade){
          air.globalAlpha=opacity;
          leaf(air,blades[0],x+age*54*sin(4.41*age+p.angle),y,theta*.46,theta*.7,.46+.24*sin(p.angle));
        }else grain(air,x,y,p.d,theta,opacity);
      }
      air.globalAlpha=1;
      // On a sustained press let the extra grains travel below the character.
      for(const p of taps){
        if(!p.repeat||shed[p.letter]!==p.t||t-p.t>.82)continue;
        const [x,y,b,d]=letters[p.letter];
        air.globalCompositeOperation='destination-out';
        spot(air,repel,(x+b)/2,(y+d)/2,92,101,.84*ease((.84-t+p.t)/.38));
        air.globalCompositeOperation='source-over';
      }
      mask(air,'type');
    }
    function glyph(x,y) {
      let best=-1,distance=Infinity;
      for(let i=0;i<letters.length;i++){
        const [l,a,r,b]=letters[i],dx=max(0,l-x,x-r),dy=max(0,a-y,y-b);
        if(dx<17&&dy<(i>=14?39:14)&&dx*dx+dy*dy<distance){
          best=i;distance=dx*dx+dy*dy;
        }
      }
      return best;
    }
    function isBranch(x,y,t) {
      if(x<px-33||y>ph+py+60)return false;
      const u=clamp((w-x)/pw),[dx,dy]=bend(u,t);
      const a=(x-px-dx)/pw,b=(y-py-dy)/ph;
      return b<(a<.18?.85:a<.54?1.08:a<.78?.85:a<.9?1.04:.69);
    }
    function tap(t,x,y,requested) {
      const letter=glyph(x,y);
      const kind=requested||(letter>=0?'letter':isBranch(x,y,t)?'branch':
        segment(x,y,...cfg.tip)<(m?51:37)?'pen':inside(x,y,cfg.spine)?'book':
        x>=gx-13&&x<=gx+gw+13&&y>gy-11&&y<gy+gh+14?'glass':
        dunes.some(r=>x>=r.l&&x<=r.end&&y>r.height(x)-29&&y<r.height(x)+158)?'dune':'wall');
      const repeat=kind==='letter'&&t-shed[letter]<.49;
      if(kind==='letter')shed[letter]=t;
      const p={t,x,y,kind,letter,repeat};
      taps.push(p);if(taps.length>10)taps.shift();
      emit(p,{letter:107,glass:44,branch:165,book:86,pen:88,dune:101,wall:112}[kind]);
      return kind;
    }
    function brush(t,x,y,touch) {
      const prev=trail[trail.length-1];
      if(prev&&t-prev.t<.025)return;
      trail.push({t,x,y,k:1});if(trail.length>8)trail.shift();
      if(!prev||t-prev.t>.12||hypot(x-prev.x,y-prev.y)>19)emit({t,x,y,kind:'sweep'},touch?11:4);
    }
    function clear(){shed.fill(-Infinity);taps=[];trail=[];loose=[];serial=0;}
    function draw(t,budget=1) {
      taps=taps.filter(p=>t-p.t<2.38);
      trail=trail.filter(p=>t-p.t<.69);
      for(const p of trail)p.k=ease(1-(t-p.t)/.69);
      const flow=wind(t);
      const load=budget*(1-.27*clamp((loose.length-78)/162));
      daylight(t,flow);sand(t,flow,load);hourglass(t,budget);tree(t);
      air.clearRect(0,0,w,h);
      drift(t,flow,load);bursts(t,flow);glints(t);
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
      const plates=await Promise.all(['desk-'+k+'.avif','olive-'+k+'.webp','mattes-'+k+'.webp'].map(load));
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
    down={id:e.pointerId,x:e.clientX,y:e.clientY};
  },{passive:true});
  hero.addEventListener('pointermove',e=>{
    if(!active(e)||!e.isPrimary)return;
    if(down&&hypot(e.clientX-down.x,e.clientY-down.y)>10)cancel();
    art.brush(t,...point(e),e.pointerType!=='mouse');
  },{passive:true});
  hero.addEventListener('pointercancel',cancel);
  hero.addEventListener('pointerleave',cancel);
  hero.addEventListener('pointerup',e=>{
    if(active(e)&&down&&down.id===e.pointerId&&hypot(e.clientX-down.x,e.clientY-down.y)<=10)
      art.tap(t,...point(e));
    cancel();
  },{passive:true});
  branch.addEventListener('click',e=>{
    if(active(e)&&e.detail===0)art.tap(t,phone.matches?829:1860,phone.matches?93:99,'branch');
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
