/* 보험노트 | 설날 아침, 모시 조각보를 통과한 빛. No dependencies. */
(() => {
  'use strict';
  const section = document.querySelector('section.bfp-hero--image');
  if (!section || document.querySelector('#bhnw')) return;
  const base = new URL('.', document.currentScript.src);
  const hero = document.createElement('div');
  hero.id = 'bhnw';
  hero.innerHTML = '<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="매화 가지를 흔들어 꽃잎 떨어뜨리기"></button>'+
    '<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
  section.appendChild(hero);
  const stage=hero.querySelector('.bhnw-stage'), control=hero.querySelector('.bhnw-control'), branch=hero.querySelector('.bhnw-branch');
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const {min,max,abs,sin,cos,exp,sqrt,PI,floor,hypot}=Math;
  const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x));
  const mod=(n,d)=>n-d*floor(n/d), pct=x=>100*x+'%';
  // Source pixels and packed mask windows [v, sw, sh, x, y, w, h].
  const pc={"ink":[77,182,1234,469],"book":[1490,160,2066,690],"pen":[1092,541,1423,685],"letters":[[78,185,181,280],[185,182,281,291],[292,183,394,291],[425,183,517,291],[527,184,630,291],[634,183,741,291],[741,191,840,279],[847,255,872,295],[81,332,181,440],[180,332,275,438],[283,332,374,439],[410,332,497,440],[509,332,601,439],[607,333,703,439],[727,332,820,439],[825,332,917,439],[923,332,1021,438],[1027,334,1109,439],[1121,334,1215,439],[1212,412,1233,433]],"stamp":[1682,271,1920,387],"spine":[1655,162,2043,179,2059,198,2065,248,1946,645,1919,673,1866,689,1511,643,1490,616,1496,584,1647,182],"tip":[1094,683,1404,559],"underline":[729,459,1216,469],"w":2172,"h":724,"cloth":[1134,0,1038,529],"branch":[1023,-40,1149,280],"tassel":[1374,120,74,354],"neck":189,"masks":{"type":[0,810,201,77,182,1157,287],"stamp":[207,205,100,1682,271,238,116],"pen":[313,331,144,1092,541,331,144],"book":[463,576,530,1490,160,576,530],"contact":[999,360,203,1010,69,1162,655],"bloom":[1208,331,91,1030,0,1142,313],"fringe":[1305,32,115,1380,139,112,397]},"flowers":[[1127,128],[1241,60],[1363,112],[1615,118],[1800,197],[1992,47]],"twig":[1028,86,1127,132,1206,124,1241,92,1297,121,1363,121,1430,118,1517,148,1632,148,1657,165,1761,152,1841,122,2001,142,2114,85,2172,60],"forks":[[1410,54,1430,121],[1463,213,1517,148],[1795,180,1880,218],[2012,70,2043,13]],"panels":[[1260,0,1403,0,1437,113,1273,66],[1272,69,1603,157,1605,257,1285,202],[1459,222,1535,235,1525,334,1453,327],[1603,0,1684,0,1703,243,1604,256],[1702,0,1833,0,1838,134,1710,211],[1833,48,1934,28,1938,89,1840,113],[1940,20,2172,0,2172,31,1940,92],[2054,302,2172,289,2172,524,2025,488]],"hem":[1140,0,1140,0,1150,19,1166,47,1182,72,1198,99,1214,124,1230,146,1246,166,1262,185,1278,204,1294,222,1310,239,1326,256,1342,271,1358,286,1374,299,1390,312,1406,323,1422,333,1438,343,1454,352,1470,361,1486,369,1502,377,1518,385,1534,392,1550,399,1566,405,1582,411,1598,417,1614,424,1630,429,1646,435,1662,440,1678,445,1694,449,1710,454,1726,456,1742,455,1758,452,1774,445,1790,438,1806,435,1822,435,1838,436,1854,441,1870,448,1886,455,1902,461,1918,467,1934,473,1950,479,1966,483,1982,488,1998,491,2014,495,2030,498,2046,500,2062,503,2078,505,2094,507,2110,509,2126,512,2142,515,2158,519,2172,519,2172,0],"edges":[[0,93,16,61,28,33,36,61,45,32,57,32,66,93,74,93,86,93,102,87],[1,21,19,107,28,37,36,36,42,39,50,59,58,21,67,107,78,62,94,107],[0,43,20,106,31,106,39,37,47,106,55,55,63,106,71,106,82,88,101,54],[0,77,8,89,14,87,21,83,27,23,33,23,39,68,51,51,78,107,91,107],[1,68,19,87,29,87,37,30,47,12,57,68,65,87,73,30,84,105,102,68],[1,28,13,27,22,55,29,28,36,86,42,85,50,81,60,27,84,106,105,54],[0,81,14,13,24,86,34,13,44,86,54,86,65,13,73,86,83,86,98,83],[0,33,2,36,4,18,6,19,8,37,10,20,13,34,16,31,20,26,24,15],[0,54,18,54,27,82,34,76,40,53,47,75,55,75,66,105,79,59,99,34],[0,27,16,59,26,105,35,41,44,105,53,58,63,54,75,76,84,105,94,105],[1,84,11,87,20,86,27,20,33,59,39,85,46,85,55,83,66,82,89,106],[0,81,10,81,19,81,24,81,29,21,34,21,41,81,51,81,75,106,86,106],[1,21,8,83,16,21,21,83,27,82,35,50,45,79,64,101,77,106,91,105],[1,57,19,104,29,104,37,40,44,104,52,104,59,88,67,88,77,104,94,57],[0,42,22,47,32,70,41,45,48,49,56,70,62,42,70,87,79,87,91,105],[0,73,8,84,15,80,22,75,30,66,41,68,48,39,57,101,77,105,91,105],[0,16,16,105,25,105,32,36,38,22,45,22,53,105,62,84,77,105,97,25],[0,78,8,78,16,78,25,78,33,77,42,76,50,75,64,103,72,103,81,103],[1,79,14,79,23,22,30,78,37,22,44,77,51,76,70,104,84,52,93,52],[0,12,2,17,4,18,6,19,8,20,11,20,13,20,15,19,17,18,20,11]]};
  const mobile={"ink":[74,197,811,599],"book":[116,695,818,1328],"pen":[712,993,1039,1252],"letters":[[76,202,175,290],[180,197,271,300],[278,199,373,300],[398,199,485,301],[493,201,587,301],[591,199,689,301],[689,208,780,289],[786,267,810,306],[80,332,176,434],[175,332,267,433],[275,333,363,434],[397,333,481,434],[494,333,582,434],[588,334,682,433],[76,465,174,570],[178,466,276,571],[283,464,385,570],[390,466,476,571],[490,466,587,571],[587,544,610,567]],"stamp":[349,823,640,971],"spine":[367,695,790,718,812,743,815,798,685,1269,634,1320,583,1328,137,1270,115,1243,123,1200,312,712],"tip":[713,1249,1021,1012],"underline":[75,590,608,598],"w":1122,"h":1402,"cloth":[387,0,735,887],"branch":[375,4,747,188],"tassel":[943,132,100,474],"neck":253,"masks":{"type":[0,516,281,74,197,737,402],"stamp":[287,250,127,349,823,291,148],"pen":[420,327,259,712,993,327,259],"book":[685,702,633,116,695,702,633],"contact":[1324,336,248,38,602,1084,800],"bloom":[1578,214,68,384,28,738,236],"fringe":[1652,39,150,951,150,135,518]},"flowers":[[437,91],[517,44],[594,91],[756,103],[871,164],[1007,80]],"twig":[377,43,438,91,489,79,519,59,572,89,639,95,685,121,758,121,783,132,850,129,902,116,991,136,1040,141,1122,103],"forks":[[631,59,639,95],[653,148,685,121],[869,154,922,182],[1009,85,1052,40]],"panels":[[863,306,923,194,941,322,874,425],[813,452,942,330,867,490,851,610,738,677,619,640],[950,328,1072,247,1005,579,852,614],[857,614,1020,573,1014,667,821,701],[824,702,1016,663,1075,664,1075,749,811,814],[1016,583,1122,521,1122,645,1016,664],[1072,654,1122,642,1122,733,1072,745]],"hem":[1015,0,1010,16,1004,32,998,48,992,64,985,80,978,96,970,112,963,128,956,144,950,160,944,176,937,192,930,208,923,224,914,240,906,256,897,272,888,288,880,304,871,320,862,336,853,352,845,368,836,384,827,400,818,416,809,432,801,448,792,464,783,480,773,496,762,512,750,528,736,544,721,560,703,576,682,592,656,608,624,624,569,640,501,656,473,672,450,688,433,704,420,720,409,736,400,752,394,768,394,772,403,773,419,766,435,760,451,756,467,753,483,751,499,753,515,756,531,760,547,767,563,778,579,789,595,800,611,809,627,818,643,826,659,831,675,833,691,834,707,834,723,828,739,810,755,803,771,799,787,797,803,799,819,803,835,810,851,821,867,834,883,846,899,855,915,862,931,868,947,873,963,876,979,878,995,880,1011,880,1027,879,1043,878,1059,875,1075,871,1091,865,1107,856,1122,856,1122,0],"edges":[[1,87,17,87,28,87,35,57,44,30,55,30,63,57,71,87,82,57,98,87],[0,21,17,58,26,21,34,101,40,60,47,21,55,77,63,20,74,60,89,101],[1,52,19,31,29,83,37,68,44,68,51,52,59,52,66,68,77,99,94,52],[0,72,8,22,14,22,19,78,25,22,31,22,37,22,47,50,73,100,85,100],[0,62,17,11,26,62,34,27,42,27,52,11,60,11,67,98,77,98,93,62],[0,26,11,74,20,80,26,27,32,27,38,27,46,27,55,27,77,100,96,51],[0,79,12,12,22,12,31,12,40,12,50,80,59,80,67,80,76,80,89,80],[0,32,2,15,4,37,6,37,7,19,9,35,12,33,15,31,19,26,23,16],[0,51,17,52,26,77,32,19,39,51,45,19,53,49,63,74,76,94,95,33],[0,33,16,56,26,99,34,38,43,99,52,99,61,52,72,99,81,72,91,99],[0,73,10,81,19,53,26,19,32,18,38,55,44,54,53,78,62,77,86,100],[0,76,9,76,18,20,23,20,28,20,33,20,40,76,49,76,73,100,83,100],[0,20,7,20,14,77,20,77,25,47,32,47,41,74,57,95,71,100,86,100],[1,54,19,38,28,54,36,98,43,38,50,68,58,38,65,54,75,98,93,54],[0,43,23,47,34,35,43,45,51,69,59,69,65,69,73,69,83,86,96,104],[0,71,9,82,17,79,24,24,32,65,45,41,52,38,61,98,82,104,97,104],[1,22,17,22,26,37,33,36,40,22,47,22,54,55,63,105,78,105,100,38],[0,78,9,78,18,78,25,78,34,77,43,76,52,75,61,74,75,104,85,104],[0,80,14,80,23,80,30,80,37,79,44,23,51,78,71,104,82,103,96,53],[0,14,2,18,4,20,7,21,9,22,11,22,14,21,16,20,18,19,21,15]]};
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


  function compose(cfg,desk,cloth,plum,atlas) {
    const m=cfg===mobile, {w,h,letters,branch:[bx,by,bw,bh],cloth:[cx,,cw,ch],
      tassel:[nx,ny,nw,nh],neck,flowers}=cfg;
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
    // The full resolution desk remains stationary. A second, permanently masked
    // copy isolates the notebook and pen above the illuminated moving fabric.
    const seed=rng(3706), tau=2*PI;
    const warm=glow([[0,'#fffce9'],[.42,'#ffe7a394'],[1,'#ffd47700']]);
    const flash=glow([[0,'#ffffff'],[.12,'#fffbeafc'],[.34,'#fff1b086'],[1,'#ffdf7c00']]);
    const foil=glow([[0,'#fff'],[.28,'#fffadcc8'],[1,'#ffe18c00']],52);
    const shade=glow([[0,'#53283a8a'],[.51,'#592d3c4a'],[1,'#53283a00']],64);
    const blue=glow([[0,'#25517896'],[.5,'#1d69714b'],[1,'#215c7600']]);
    const watch=glow([[0,'#fffef1'],[.44,'#fff6cfb0'],[1,'#ffe4be00']]);
    let taps=[],trail=[],loose=[],serial=0;
    const shed=letters.map(()=>-Infinity);
    function matte(key,color) {
      const [v,a,b,x,y,width,height]=cfg.masks[key];
      const g=surface(a,b);
      g.drawImage(atlas,0,v,a,b,0,0,a,b);
      if(color)tint(g,color);
      return {img:g.canvas,x,y,width,height};
    }
    const contact=matte('contact','#302031'),twigShadow=matte('bloom','#302134'),knotShadow=matte('fringe','#302134');
    const drawMat=(g,p,x=0,y=0)=>g.drawImage(p.img,p.x+x,p.y+y,p.width,p.height);
    add().drawImage(desk,0,0);
    const sw=cw,sh=ch;
    const fabric=add(cx,0,sw,sh), sky=add(0,0,w,h,.35);
    const objects=add();
    for(const key of ['type','book','pen'])drawMat(objects,matte(key));
    objects.globalCompositeOperation='source-in';
    objects.drawImage(desk,0,0);
    const guard=210;
    const clipLeft=min(nx-guard,bx-58), stageW=w-clipLeft,stageH=ny+nh+93;
    const flower=add(clipLeft,0,stageW,stageH);
    const air=add(0,0,w,h,.94);
    const field=surface(sw,sh);
    // The relief starts flat at t=0. A passing breeze pulls the free edge
    // up and to the right. The photographed top and right edges stay offscreen.
    // Skip the clear portion of each row before passing it to the second axis.
    function rowSpan(y) {
      const h=cfg.hem;
      let left=w,right=cx;
      for(let i=0;i<h.length;i+=2) {
        const a=(i+2)%h.length, y0=h[i+1],y1=h[a+1];
        if(max(y0,y1)<y-8||min(y0,y1)>y+24)continue;
        left=min(left,h[i],h[a]);right=max(right,h[i],h[a]);
      }
      return [max(0,left-cx-20),min(cw,right-cx+20)];
    }
    const spans=Array.from({length:Math.ceil(ch/16)},(_,i)=>rowSpan(16*i));
    // Delayed lateral excursion in the warp direction and vertical lift in the
    // weft direction. Each subpass is continuous and invertible, including on tap.
    function wind(t) { return (.71*sin(1.94*t+.12)+.24*sin(3.1*t-.49)+.31*sin(.74*t+.61))*ease(t/.43); }
    function breeze(t) {
      const start=ease(t/.45), breeze=wind(t);
      const strikes=taps.filter(p=>p.kind==='cloth');
      const shoves=trail.filter(p=>p.weave);
      function displacement(pos,horizontal) {
        let hit=0;
        for(const p of strikes) {
          const diff=pos-(horizontal?p.y:p.x), age=t-p.t;
          const u=age-abs(diff)/820;
          if(u>0)hit+=sin(7.7*u)*exp(-2.54*u-diff*diff/88000)*ease(u/.12);
        }
        for(const p of shoves) {
          const d=pos-(horizontal?p.y:p.x);
          hit+=p.k*exp(-d*d/17300)*(horizontal?p.vx:p.vy)*.22;
        }
        return Math.tanh(hit*1.7);
      }
      function across(y) {
        const v=clamp(y/ch), s=t-.95*v;
        const travel=(.35+.65*v)*(60*sin(s*2.26+.31)+29*sin(s*3.7-.95)+18*sin(2.3*v+s*1.27));
        const range=(.38+.62*v)*50;
        const pressure=strikes.length||shoves.length?displacement(y,true):0;
        return max(0,start*(range+range*Math.tanh(travel/range))+78*pressure);
      }
      function lift(x) {
        const q=(x-cx)/cw;
        const rise=(26*sin(2.08*t-6*q)+13*sin(3.19*t+7.1*q)+9*breeze)*start;
        const pressure=strikes.length||shoves.length?displacement(x,false):0;
        // The leftmost end of the mobile hem sits near the underline.
        const clearance=m?.09+.91*ease((x-620)/207):1;
        return clearance*min(0,rise*.82-36*start-62*pressure);
      }
      function uv(x,y) {
        const v=y-lift(x);
        return [x-across(v),v];
      }
      function project(x,y) {
        const u=x+across(y);
        return [u,y+lift(u)];
      }
      return {across,lift,uv,project,strikes,breeze,start};
    }
    function drape(t,f,budget) {
      const g=fabric;
      g.resetTransform();g.clearRect(0,0,sw,sh);
      field.resetTransform();field.clearRect(0,0,sw,sh);
      // Integer-aligned shared strip edges. No alpha overlaps, clip paths, or
      // independently displaced patches along a sewn seam.
      const pitch=budget<.7?32:16;
      let dx=f.across(0);
      for(let y=0;y<sh;){
        const end=min(sh,y+pitch),next=f.across(end),k=(next-dx)/(end-y);
        field.setTransform(1,0,k,1,dx-y*k,0);
        const [l,r]=spans[y>>4], [a,b]=spans[(end-1)>>4], start=min(l,a), len=max(r,b)-start;
        // The notebook is opaque. Even the largest lift cannot uncover the
        // central area between these two conservative inset cover edges.
        const row=(u,v)=>{if(v>u)field.drawImage(cloth,u,y,v-u,end-y,u,y,v-u,end-y);};
        if(!m&&y>=288){
          row(start,min(start+len,Math.ceil(1760-.34*y-cx-min(dx,next))));
          row(max(start,floor(2110-.31*end-cx-max(dx,next))),start+len);
        }else if(m&&y>=832)row(max(start,756-cx-Math.ceil(max(dx,next))),start+len);
        else row(start,start+len);
        dx=next;y=end;
      }
      // The crosswise wave is broader. Use finer intervals near a hand,
      // where the deflection has more curvature.
      let dy=f.lift(cx);
      const step=budget<.7?56:m?42:48;
      for(let x=0;x<sw;){
        const near=f.strikes.some(p=>t-p.t<.86&&abs(cx+x-p.x)<145);
        const end=min(sw,x+(near?30:step)),next=f.lift(cx+end),k=(next-dy)/(end-x);
        g.setTransform(1,k,0,1,0,dy-x*k);
        g.drawImage(field.canvas,x,0,end-x,sh,x,0,end-x,sh);
        dy=next;x=end;
      }
      g.setTransform(1,0,0,1,-cx,0);
      g.globalCompositeOperation='source-atop';
      const a=cx+cw*(.45+.21*sin(1.54*t))+f.breeze*71;
      const grad=ramp(g.createLinearGradient(a-570,0,a+560,278),
        [[0,'#63748c00'],[.17,'#20345929'],[.35,'#fffcf806'],[.46,'#fff9cf60'],[.61,'#fff5ce00'],[.73,'#25285025'],[.87,'#fffbc339'],[1,'#fff9cf00']]);
      g.globalAlpha=f.start*(.67+.24*f.breeze);
      g.fillStyle=grad;g.fillRect(cx,0,sw,sh);
      g.globalAlpha=1;
      // Soft folds of light travel down the silk with the wind.
      const fold=g.createLinearGradient(cx,0,cx+cw*.42,sh*.95);
      for(let i=0;i<25;i++){
        const c=sin(i/24*13.8-t*2.26+.4*sin(i/24*5+t*.8));
        const o=floor(Math.pow(abs(c),1.5)*87).toString(16).padStart(2,'0');
        fold.addColorStop(i/24,(c>0?'#fff8dc':'#1d2a4c')+o);
      }
      g.globalAlpha=f.start;g.fillStyle=fold;g.fillRect(cx,0,sw,sh);g.globalAlpha=1;
      for(const p of f.strikes){
        const age=t-p.t, k=ease(age/.076)*ease(1-age/1.58);
        if(k<=0)continue;
        const [x,y]=f.project(...p.uv);
        if(p.patch){
          g.beginPath();
          // Follow the curved stitches between corners, even during a ripple.
          for(let j=0;j<p.patch.length;j+=2){
            const a=p.patch[j],b=p.patch[j+1],c=(j+2)%p.patch.length;
            const du=p.patch[c]-a,dv=p.patch[c+1]-b;
            const steps=Math.ceil(hypot(du,dv)/20);
            for(let n=0;n<steps;n++){
              const q=f.project(a+du*n/steps,b+dv*n/steps);
              if(j||n)g.lineTo(...q);else g.moveTo(...q);
            }
          }
          g.closePath();
          g.fillStyle=ramp(g.createRadialGradient(x,y,0,x,y,158),
            [[0,'#fffbe4'],[.61,'#fff3c7aa'],[1,'#fff6da00']]);
          g.globalAlpha=k*.8;g.fill();
          // The pale silk needs its stitched outline lit as well.
          g.lineJoin='round';g.strokeStyle='#e0a631';g.globalAlpha=k*.38;g.lineWidth=15;g.stroke();
          g.strokeStyle='#fff0b8';g.globalAlpha=k*.95;g.lineWidth=4;g.stroke();g.globalAlpha=1;
        }
        spot(g,watch,x,y,135+68*age,95+90*age,.68*k);
        spot(g,warm,x-60*age,y+120*age,36+50*age,167,.45*k);
      }
      for(const p of trail)if(p.weave)spot(g,watch,p.x,p.y,122,152,.16*p.k);
      // The book casts a shadow on the lowest folds where they meet the desk.
      drawMat(g,contact);
      g.globalCompositeOperation='source-over';
      g.resetTransform();
    }
    function daylight(t,f,jewel) {
      const g=sky;
      g.clearRect(0,0,w,h);
      const s=f.start, shift=53*f.breeze+s*37*sin(1.12*t);
      const Y=m?970:618, X=m?345:990;
      const bar=ramp(g.createLinearGradient(shift-248,35,shift+1128,1004),
        [[0,'#312a4400'],[.17,'#43405517'],[.245,'#342b4e00'],[.33,'#fff7d65b'],[.46,'#fffbce00'],[.56,'#42458219'],[.63,'#42345800'],[.8,'#ffedbb45'],[1,'#fffcef00']]);
      g.globalAlpha=s*(.68+.23*cos(t*1.3));g.fillStyle=bar;g.fillRect(0,0,w,h);g.globalAlpha=1;
      g.save();g.translate(X+shift*1.6,Y);g.rotate(-.27);
      spot(g,blue,-137+shift,36,556,m?225:100,s*(.47+.21*sin(t*2-.5)));
      spot(g,warm,180,-6,512,126,s*(.68-.19*sin(t*2-.5)));
      spot(g,watch,485+shift,0,358,50,s*.65);
      g.restore();
      const [ux,uy]=bend(.7,t);
      drawMat(g,twigShadow,ux*1.16,uy*1.1);
      g.save();g.translate(jewel.x+25,jewel.y+38);g.rotate(jewel.angle);
      drawMat(g,knotShadow,-nx-nw/2-25,-ny-38);
      g.restore();
    }
    // A moving, tapered cantilever. The base is stationary at the right edge.
    function bend(q,t) {
      const s=t-.49*q, k=q*(.55+.45*q), on=ease(t/.43);
      let impulse=0;
      for(const p of taps)if(p.kind==='branch'){
        const a=t-p.t-.16*abs(q-(w-p.x)/bw);
        if(a>0)impulse+=exp(-2.17*a)*sin(a*7.7);
      }
      const r=on*(50*sin(s*2.2+.42)+24*sin(3.91*s)+17*sin(s*1.46-.1));
      const maxY=m?46:81;
      const dy=maxY*Math.tanh((k*r+(q*1.46)*117*impulse)/maxY);
      const dx=k*(on*(14*sin(1.71*s)+7*sin(3.42*s))+24*Math.tanh(impulse))-.082*dy;
      return [dx,dy];
    }
    function stem(x,y,t) {
      const [u,v]=bend(clamp((w-x)/bw),t);
      return [x+u,y+v];
    }
    function rocking(t) {
      let impulse=0, spread=0;
      const on=ease(t/.44);
      for(const p of taps)if(p.kind==='tassel'||p.kind==='branch'){
        const a=t-p.t, own=p.kind==='tassel';
        if(a<0)continue;
        const push=own?(m?.65:-.78):.2;
        impulse+=push*sin(5.5*a)*exp(-1.49*a);
        spread+=(own?1.56:.37)*ease(a/.22)*exp(-1.5*a)*(.7+.3*cos(a*4.7-1));
      }
      const drive=on*(m?.77:1)*(.172*sin(2.59*t-.14)+.058*sin(3.73*t+.36)+.059*sin(1.64*t+.29));
      const limit=drive+impulse>0&&!m?.33:.53;
      return [limit*Math.tanh((drive+impulse)/limit),min(1,spread)];
    }
    function pendulum(t){
      const [x,y]=stem(nx+nw*.5,ny,t),[angle,fan]=rocking(t);
      const lag=max(-.57,min(.57,rocking(t-.24)[0]-angle));
      return {x,y,angle,fan,lag};
    }
    const threads=surface(nw+248,nh), mid=nw/2+124;
    const yarn=Array.from({length:62},(_,i)=>({
      u:(i%2?1:-1)*(.56+seed()*.44),phase:seed()*tau,
      col:['#77172b','#a03442','#f09079','#95152d','#480918'][i%5],len:.88+seed()*.111
    }));
    function silk(t,p) {
      const g=threads;
      const height=nh-neck;
      const follow=u=>-p.lag*height*u*u*.68+sin(8*t-.7*u)*u*u*(2+3*p.fan)*ease(t/.5);
      g.resetTransform();g.clearRect(0,0,g.canvas.width,nh);
      g.drawImage(plum,bw+8,0,nw,neck,124,0,nw,neck);
      // The upper binding stays rigid. Each transverse section of the silk
      // trails the ferrule by a different amount and fans out progressively.
      for(let a=0;a<height;){
        const b=min(a+(p.fan>.04?4:10),height), u=a/height,v=b/height;
        const dx=follow(u), sk=(follow(v)-dx)/(b-a);
        const widen=1+p.fan*(.77*u*u+.18*u);
        g.setTransform(widen,0,sk,1,mid-nw*.5*widen+dx-sk*(neck+a),0);
        g.drawImage(plum,bw+8,neck+a,nw,b-a,0,neck+a,nw,b-a);
        a=b;
      }
      g.resetTransform();
      // Individual loose ends along the sides of the heavier photographed bundle.
      if(t>0){
        for(const s of yarn){
          const u=s.u, v=s.len, end=neck+height*v;
          const tip=mid+follow(v)+u*nw*(.437+p.fan*.5)+sin(5.16*t+s.phase)*(2+4*p.fan);
          g.beginPath();g.moveTo(mid+u*.115*nw,neck+2);
          g.quadraticCurveTo(mid+u*nw*(.278+p.fan*.136),neck+height*.51,tip,end);
          g.lineWidth=.76;g.strokeStyle=s.col;g.globalAlpha=ease(t/.45)*(.55+.31*p.fan);g.stroke();
        }
        g.globalAlpha=1;
      }
      const light=mod(t+2.6,5.75);
      if(light<.9||p.fan>.05){
        g.globalCompositeOperation='source-atop';
        spot(g,flash,mid,neck-7,nw*.38,nw*.23,max(p.fan,light<.9?sin(light*PI/.9)*.79:0));
        g.globalCompositeOperation='source-over';
      }
    }
    function tree(t,p) {
      const g=flower;
      g.resetTransform();g.clearRect(0,0,stageW,stageH);
      silk(t,p);
      g.translate(p.x-clipLeft,p.y);
      g.rotate(p.angle);g.drawImage(threads.canvas,-mid,0);
      g.resetTransform();
      function inverse(x) {
        let u=x;
        for(let i=0;i<2;i++)u=x-bend(clamp((w-u)/bw),t)[0];
        return [u,bend(clamp((w-u)/bw),t)[1]];
      }
      let [u,dy]=inverse(clipLeft);
      for(let a=clipLeft;a<w;){
        const b=min(w,a+18),[v,ny]=inverse(b), slope=(ny-dy)/(b-a);
        const l=max(bx,u),r=min(w,v), k=(b-a)/(v-u);
        if(r>l){
          g.setTransform(1,slope,0,1,-clipLeft,by+dy-slope*a);
          g.drawImage(plum,l-bx,0,r-l,bh,a+(l-u)*k,0,(r-l)*k,bh);
        }
        u=v;dy=ny;a=b;
      }
      g.resetTransform();
    }
    function onBranch(t,x,y) {
      if(x<bx-65||y>by+bh+96)return false;
      for(const [u,v] of flowers){
        const [a,b]=stem(u,v,t);
        if(hypot(x-a,y-b)<(m?49:58))return true;
      }
      const [dx,dy]=bend(clamp((w-x)/bw),t),u=x-dx,v=y-dy;
      const dist=m?32:29, line=cfg.twig;
      for(let i=0;i+3<line.length;i+=2)
        if(segment(u,v,line[i],line[i+1],line[i+2],line[i+3])<dist)return true;
      return cfg.forks.some(a=>segment(u,v,...a)<dist);
    }
    function onPendant(t,x,y) {
      const p=pendulum(t), dx=x-p.x,dy=y-p.y;
      const along=dy*cos(p.angle)-dx*sin(p.angle), tail=clamp((along-neck)/(nh-neck));
      const sideways=dx*cos(p.angle)+dy*sin(p.angle)+p.lag*(nh-neck)*tail*tail*.68;
      const r=nw*(along<nh*.266?.21:along<neck?.49:(.255+.21*tail)*(1+p.fan*tail));
      return along>15&&along<nh+17&&abs(sideways)<r+(m?21:17);
    }
    // Individual veined faces from the plum study. A reverse face, narrow
    // shaded lip and offset soft shadow keep a turning petal legible on ivory.
    const faces=Array.from({length:6},(_,i)=>{
      const front=surface(84,84), back=surface(84,84), deep=surface(84,84);
      for(const g of [front,back,deep]){
        g.drawImage(plum,i*84,bh+8,84,84,0,0,84,84);
        g.globalCompositeOperation='source-atop';
      }
      const wash=ramp(back.createLinearGradient(8,14,52,80),
        [[0,'#fff6ea28'],[.55,'#dcacaf75'],[1,'#c14a559a']]);
      back.fillStyle=wash;back.fillRect(0,0,84,84);
      deep.fillStyle='#81373c85';deep.fillRect(0,0,84,84);
      front.fillStyle=ramp(front.createLinearGradient(8,12,59,76),[[0,'#fffffb5d'],[.63,'#fffdf20a'],[1,'#f391851a']]);
      front.fillRect(0,0,84,84);
      return [front.canvas,back.canvas,deep.canvas];
    });
    function petal(g,i,x,y,size,angle,roll,a) {
      if(a<.014||x<-78||x>w+78||y<-78||y>h+78)return;
      const c=cos(roll), depth=.21+.79*abs(c);
      const side=faces[i%6], width=size*(.87+.13*sin(roll+.25));
      const flip=c<0?-1:1;
      a=clamp(a);
      spot(g,shade,x+size*.14,y+size*.24,size*.69,size*.44*depth+4,a*(.58+.2*abs(c)));
      g.save();g.translate(x,y);g.rotate(angle);
      g.transform(1,0,.24*sin(roll),flip*depth,0,0);
      g.globalAlpha=.8*a;
      g.drawImage(side[2],-.5*width,-.5*size+flip*size*.049/depth,width,size);
      g.globalAlpha=a;
      g.drawImage(side[c<0?1:0],-.5*width,-.5*size,width,size);
      g.restore();
    }
    const flecks=['#b78031','#d3a04d','#ffeea0','#fffcdd'].map((color,i)=>{
      const g=surface(20,20);
      g.fillStyle=ramp(g.createLinearGradient(4,2,15,17),[[0,'#fffbe0'],[.43,color],[1,i>1?'#d49323':'#965124']]);
      g.beginPath();g.moveTo(1,8);g.lineTo(8,1);g.lineTo(18,4);g.lineTo(16,14);g.lineTo(6,19);g.closePath();g.fill();
      return g.canvas;
    });
    function dust(x,y,sz,s,a) {
      const lum=cos(s), l=sz*(.75+.25*sin(s));
      if(lum>.91&&sz>4)spot(air,foil,x,y,sz*2.3,sz*2.3,.86*a);
      air.globalAlpha=clamp(a);
      air.drawImage(flecks[lum<-.42?0:lum<.31?1:lum<.84?2:3],x-l/2,y-sz/2,l,sz);
      air.globalAlpha=1;
    }
    const falling=Array.from({length:m?32:38},(_,i)=>{
      const z=seed(),phase=seed()*tau;
      return {i:i%6,z,u:seed(),v:seed(),phase,size:(m?1.24:1)*(23+29*z+(i%13===7?17:0)),
        vx:(74+82*seed()+58*z),vy:(63+seed()*67+z*71)*(m?1.33:1),speed:2.32+seed()*3.3};
    });
    const fleckData=Array.from({length:m?42:53},()=>({
      u:seed(),v:seed(),rate:48+seed()*118,phase:seed()*tau,sz:2.7+seed()**2*5.4
    }));
    function avoid(x,y) {
      for(const p of trail){
        const u=x-p.x,v=y-p.y,r=u*u+v*v;
        if(r<29241){
          const dist=sqrt(r)+.1, force=(171-dist)*p.k*.57/dist;
          x+=u*force;y+=v*force;
        }
      }
      return [x,y];
    }
    function hush(x,y) {
      const [i,j,r,b]=cfg.ink,[l,a,v,d]=cfg.stamp;
      const last=m&&y>j+109;
      const copy=ease(max(i-x,x-r+(last?(y>j+242?205:125):0),j-y,y-b,0)/68);
      const stamp=ease(max(0,l-x,x-v,a-y,y-d)/46);
      return (.29+.71*copy)*(.066+.934*stamp);
    }
    function float(t,f,budget) {
      const on=ease(t/.55);
      if(!on)return;
      for(let k=0;k<falling.length*budget;k++){
        const p=falling[k],z=p.z,s=t*p.speed+p.phase;
        const gust=f.breeze*(76+90*z), flutter=sin(s*.54);
        const x=mod(p.u*(w+178)-t*p.vx+gust+60*flutter+27*sin(t*1.68+p.phase),w+178)-89;
        const y=mod(p.v*(h+170)+t*p.vy+19*sin(s*.91)+29*cos(p.phase+t*1.47)-.28*gust,h+170)-85;
        const [u,v]=avoid(x,y);
        const opacity=on*(.71+.27*z)*hush(u,v)*min(1,falling.length*budget-k);
        petal(air,p.i,u,v,p.size,p.phase+t*(1.08+z)+flutter*.92,s+.71*cos(.95*t+p.phase),opacity);
      }
      // Flowers release from the displaced branch, then drift independently.
      for(let j=0;j<5*budget;j++) {
        const life=m?5.98:4.61, age=mod(t-.12-j*life/5,life);
        if(age>t)continue;
        const id=(j+floor((t-.12-j*life/5)/life)*5)%6;
        const [x,y]=stem(...flowers[id],t-age);
        const u=x-104*age+76*(sin(2.56*age+j)-sin(j))+age*f.breeze*33;
        const v=y+18+(m?144:99)*age+18*age*age+32*sin(age*3.26);
        const [ax,ay]=avoid(u,v);
        petal(air,id,ax,ay,42-2*j,j+age*1.86,age*4+j*.4,ease(age/.13)*ease((life-age)/.7)*hush(ax,ay));
      }
      for(let j=0;j<fleckData.length*budget;j++) {
        const b=fleckData[j];
        const x=mod(b.u*w-t*75+f.breeze*84+31*sin(b.phase+t*1.34),w+26)-13;
        const y=mod(b.v*h+t*b.rate+sin(b.phase+t*2.3)*28,h+50)-25;
        dust(x,y,b.sz,t*5.7+b.phase,on*.84*hush(x,y));
      }
    }
    function scatter(p) {
      const random=rng(++serial*3773+12511), {t,x,y,kind,letter,repeat}=p;
      const isTwig=kind==='branch', isType=kind==='letter', isGold=letter>=14;
      const count=repeat?3:({branch:29,wall:20,tassel:7,book:12,pen:11,letter:8,cloth:9,sweep:2}[kind]);
      const gold=repeat?4:({branch:12,wall:9,tassel:14,book:16,pen:14,letter:18,cloth:7,sweep:1}[kind]);
      for(let i=0;i<count+gold;i++){
        const grain=i>=count, a=random()*tau,speed=105+random()*287;
        let u=x+random()*21-10,v=y+random()*17-8,vx=cos(a)*speed,vy=sin(a)*speed*.84-190;
        let size=grain?3+random()*6.5:(20+random()*26)*(m?1.25:1);
        let wait=random()*(isTwig?.33:.095);
        if(isType) {
          const [l,top,r,b]=letters[letter],e=cfg.edges[letter],j=2*((i+1)%10);
          u=l+e[j];v=top+e[j+1]+4;
          if(repeat||!grain)v=max(v,b-(grain?18:9));
          vx*=.52;vy=56+random()*230+(repeat?110:0);size*=grain?1:isGold?.75:.72;
          wait*=1.28;
        } else if(isTwig) {
          if(i%3){
            const near=flowers.filter(([a])=>abs(a-x)<bw*.49);
            const bloom=near[floor(random()*near.length)]||flowers[2];
            [u,v]=stem(...bloom,t);v+=12;
          }
          vx*=.91;vy=285*random()-37;
        } else if(kind==='tassel'){
          vx*=.72;vy=282*random()-174;
        } else if(kind==='pen'){
          const along=(random()-.5)*108;
          u+=along;v-=along*(m?.76:.4);vy-=70;
        } else if(kind==='sweep') {
          size*=.67;vx*=.78;vy+=158;
        }
        loose.push({t:t+wait,kind,x:u,y:v,vx,vy,size,grain,angle:a,
          face:floor(random()*6),spin:(3.6+random()*4.65)*(random()>.5?1:-1),
          life:(grain?1.23:kind==='sweep'?.94:isTwig?2.95:1.95)+random()*.44});
      }
      const limit=m?94:111;
      if(loose.length>limit)loose.splice(0,loose.length-limit);
    }
    function shower(t,f) {
      for(const p of taps) {
        const age=t-p.t, a=ease(age/.065)*ease(1-age/.86);
        if(a<=0)continue;
        if(p.kind==='book'||p.kind==='pen'||p.kind==='tassel'||p.kind==='branch'){
          spot(air,flash,p.x,p.y,132,111,.82*a);
          spot(air,foil,p.x,p.y,119,8,.83*a);
        }else if(p.kind==='letter'){
          const [l,u,r,b]=letters[p.letter];
          spot(air,flash,(l+r)/2,b,82,38,(p.repeat?.29:.62)*a);
        }else if(p.kind==='wall')spot(air,warm,p.x,p.y,226,134,.54*a);
      }
      loose=loose.filter(p=>t-p.t<p.life);
      for(const p of loose){
        const age=t-p.t;
        if(age<0)continue;
        const angle=p.angle+age*p.spin,travel=(1-exp(-1.8*age))/1.8;
        const alpha=ease(age/.045)*ease((1-age/p.life)*1.78);
        let x=p.x+p.vx*travel+sin(angle)*age*24+age*f.breeze*64;
        let y=p.y+p.vy*travel+age*age*(p.grain?306:158);
        if(p.kind==='wall'){
          const r=(56+abs(p.vx)*.48)*ease(age/.35), u=age*4.57+p.angle;
          x=p.x+r*cos(u)-age*70;y=p.y+r*sin(u)*.63+age*(112*age-65);
        }
        if(p.kind==='letter')x=p.x+p.vx*travel+sin(angle)*age*23+f.breeze*age*age*95;
        if(p.grain)dust(x,y,p.size,angle,alpha);
        else {
          const [l,u,r,b]=cfg.stamp;
          const nearStamp=ease(max(0,l-x,x-r,u-y,y-b)/32);
          petal(air,p.face,x,y,p.size,angle*.65,angle,alpha*(.2+.8*nearStamp));
        }
      }
    }
    const metals=['stamp','pen','type'].map(name=>{
      const [x,y,right,bottom]=name==='type'?cfg.ink:cfg[name];
      const g=add(x,y,right-x,bottom-y);
      g.translate(-x,-y);
      return {name,x,y,W:right-x,H:bottom-y,g,clear:true};
    });
    function streak(g,mid,y,wide,h,a) {
      g.fillStyle=ramp(g.createLinearGradient(mid-wide,y+h*.5-wide*.27,mid+wide,y+h*.5+wide*.27),[
        [0,'#fff2b200'],[.31,'#ffefa256'],[.46,'#fffddabf'],[.51,'#fffffaff'],
        [.55,'#fffdddbc'],[.7,'#fff2aa50'],[1,'#ffe09f00']]);
      g.globalAlpha=clamp(a);g.fillRect(mid-wide-h*.2,y,wide*2+h*.4,h);g.globalAlpha=1;
    }
    function glints(t) {
      for(let i=0;i<metals.length;i++){
        const item=metals[i], {name,g,x,y,W,H}=item;
        const words=i===2,target=['book','pen','letter'][i];
        const relevant=taps.filter(p=>p.kind===target&&t-p.t<1.07);
        const phase=mod(t-[3.58,1.57,.36][i],[7.65,6.24,8.73][i])/[1.7,1.5,1.92][i];
        if(phase>1&&!relevant.length&&item.clear)continue;
        g.clearRect(x,y,W,H);item.clear=true;
        if(phase<=1&&!relevant.length){
          const l=words?letters[14][0]:x, top=words?letters[14][1]-4:y;
          g.save();g.beginPath();g.rect(l,top,x+W-l,y+H-top);g.clip();
          streak(g,l+(x+W-l)*(1.56*phase-.28),top,(x+W-l)*.27,y+H-top,
            (words?.54:.78)*ease(phase*6)*ease((1-phase)*6));
          g.restore();item.clear=false;
        }
        for(const hit of relevant){
          const u=(t-hit.t)/1.07;
          const a=ease(u/.104)*ease(1-u);
          if(words) {
            if(shed[hit.letter]!==hit.t)continue;
            const [l,b,r,d]=letters[hit.letter], gold=hit.letter>=14;
            g.save();g.beginPath();g.rect(l,b,r-l,d-b);g.clip();
            g.fillStyle=gold?'#ffe99b':'#65839e';g.globalAlpha=a*(gold?.51:.62);g.fillRect(l,b,r-l,d-b);
            streak(g,l+(r-l)*(u*1.33+.1),b,max(33,(r-l)*.82),d-b,a*(gold?.99:.46));
            g.restore();
          }else{
            if(hit!==relevant[relevant.length-1])continue;
            const peak=.68*ease(u/.47)+.64*u-.19;
            streak(g,x+W*peak,y,W*.46,H,1.14*a);
          }
          item.clear=false;
        }
        if(!item.clear)mask(g,name,'destination-in');
      }
    }
    function glyph(x,y) {
      let best=-1,distance=Infinity;
      for(let i=0;i<letters.length;i++){
        const [l,u,r,v]=letters[i],dx=max(0,l-x,x-r),dy=max(0,u-y,y-v);
        if(dx<(m?19:14)&&dy<(i>=14?39:14)&&dx*dx+dy*dy<distance){
          best=i;distance=dx*dx+dy*dy;
        }
      }
      return best;
    }
    function tap(t,x,y,requested) {
      const letter=glyph(x,y),uv=breeze(t).uv(x,y);
      const kind=requested||(letter>=0?'letter':onPendant(t,x,y)?'tassel':
        onBranch(t,x,y)?'branch':segment(x,y,...cfg.tip)<(m?51:37)?'pen':
        inside(x,y,cfg.spine)?'book':inside(...uv,cfg.hem)?'cloth':'wall');
      const repeat=kind==='letter'&&t-shed[letter]<.46;
      if(kind==='letter')shed[letter]=t;
      const p={t,x,y,kind,letter,repeat,uv};
      if(kind==='cloth')p.patch=cfg.panels.find(patch=>inside(...uv,patch));
      taps.push(p);
      if(taps.length>12)taps.shift();
      scatter(p);
      return kind;
    }
    function brush(t,x,y,touch) {
      const p=trail[trail.length-1];
      if(p&&t-p.t<.024&&hypot(x-p.x,y-p.y)<16)return;
      const vx=p?Math.tanh((x-p.x)*.046):.6,vy=p?Math.tanh((p.y-y)*.045)-.32:.45;
      const weave=inside(...breeze(t).uv(x,y),cfg.hem)&&!inside(x,y,cfg.spine);
      trail.push({t,x,y,vx,vy,k:1,weave});
      if(trail.length>8)trail.shift();
      if(!p||t-p.t>.13||hypot(x-p.x,y-p.y)>(touch?26:48))scatter({t,x,y,kind:'sweep'});
    }
    function clear(){
      taps=[];loose=[];trail=[];serial=0;shed.fill(-Infinity);
    }
    function draw(t,budget=1) {
      taps=taps.filter(p=>t-p.t<3.87);
      trail=trail.filter(p=>t-p.t<.64);
      for(const p of trail)p.k=ease(1-(t-p.t)/.64);
      const f=breeze(t), p=pendulum(t);
      drape(t,f,budget);daylight(t,f,p);tree(t,p);
      air.clearRect(0,0,w,h);
      float(t,f,budget*(1-.23*clamp((loose.length-65)/116)));
      shower(t,f);
      mask(air,'type');glints(t);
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
      const plates=await Promise.all(['desk-'+k+'.avif','ramie-'+k+'.webp','plum-'+k+'.webp','mattes-'+k+'.webp'].map(load));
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
    if(active(e)&&e.detail===0)art.tap(t,phone.matches?755:1613,phone.matches?102:117,'branch');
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
