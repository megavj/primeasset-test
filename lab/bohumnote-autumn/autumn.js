/* 보험노트 | 가을 · 햇살이 낮게 드는 시간 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

  const pc={"w":2172,"h":724,"wall":389,"project":[1497,397],"maples":[[1014,585,130,-0.24],[1073,502,97,0.34]],"stems":[[-9,139,-18,-7,165,6,-1,0.93],[2,140,2,-4,177,1,1,0.99],[-13,94,-33,-9,147,3,1,0.73],[13,124,21,2,161,5,-1,0.87],[-6,122,-9,-2,172,0,-1,1.1],[16,97,38,11,150,4,-1,0.79],[5,78,15,3,152,2,1,1.09],[-4,88,-17,-14,129,5,1,0.95]],"ink":[84,125,1065,368],"underline":[637,360,1050,368],"letters":[[85,128,172,208],[176,125,257,217],[266,126,353,217],[379,126,457,217],[466,127,553,217],[556,126,647,217],[647,133,731,207],[737,187,758,221],[87,252,172,343],[171,252,252,342],[259,252,336,343],[366,252,440,343],[450,252,528,343],[533,253,615,343],[635,252,714,343],[718,252,796,343],[801,252,884,342],[889,254,959,343],[969,254,1049,343],[1046,320,1064,338]],"edges":[[0,68,14,0,24,28,31,16,38,16,47,79,55,40,62,52,72,52,86,68],[1,18,16,18,24,31,31,71,36,18,42,24,49,44,57,80,66,58,80,91],[1,47,18,47,27,75,34,75,40,10,47,52,53,80,60,75,70,36,86,46],[0,65,7,75,13,19,18,8,23,67,28,41,34,22,43,8,67,90,77,90],[1,58,16,47,25,16,32,47,40,58,48,25,55,1,63,25,71,64,86,47],[1,12,11,33,19,30,25,72,31,72,36,29,43,32,52,23,72,0,89,35],[1,73,13,0,21,62,30,30,38,11,47,73,56,11,63,73,71,0,83,64],[0,28,3,4,3,25,5,32,7,31,8,17,11,29,14,1,17,22,20,13],[0,46,15,46,23,35,28,4,34,34,40,64,46,53,55,54,66,59,83,29],[1,42,14,31,21,44,29,3,36,77,42,48,49,36,56,41,66,77,80,77],[1,71,8,73,16,7,21,18,25,62,31,49,36,48,41,60,48,13,57,67],[0,69,8,69,16,7,20,58,25,58,29,69,36,7,44,7,64,90,73,90],[1,18,7,7,13,18,17,32,21,69,27,7,33,7,47,86,59,33,77,39],[1,48,16,39,25,34,31,62,37,25,44,14,50,34,57,66,65,79,80,48],[0,36,19,89,27,3,35,89,41,74,47,23,53,59,59,59,68,45,77,89],[0,62,8,56,14,9,19,20,25,56,36,58,42,47,48,85,65,1,77,89],[1,8,14,24,21,41,28,51,34,19,40,24,46,8,53,62,64,1,82,25],[0,7,7,7,14,66,22,65,30,54,37,53,45,63,54,85,61,87,69,87],[1,67,12,7,20,66,25,7,31,7,36,54,42,14,59,88,70,44,79,38],[0,9,2,3,3,2,5,1,7,1,9,1,11,17,13,2,14,3,17,8]],"book":[1125,255,1576,670],"stamp":[1275,342,1462,432],"spine":[1255,257,1558,270,1571,285,1575,324,1482,634,1461,657,1420,669,1141,633,1125,612,1130,587,1247,272],"pen":[553,476,890,623],"tip":[555,621,870,495],"jar":[1704,345,269,278],"tie":[1838,358],"body":[1704,345,1973,623],"lip":[1704,345,1973,361],"nodes":[[21.64,0.083,0.245],[10.6,0.121,0.383],[18.15,0.081,0.278],[121.8,-0.095,-0.407],[168.07,-0.172,-0.654],[114.53,-0.084,-0.436],[7.25,0.083,0.297]],"masks":{"type":[0,981,243,84,125,981,243],"book":[247,451,415,1125,255,451,415],"pen":[666,337,147,553,476,337,147],"body":[817,269,278,1704,345,269,278],"lip":[1099,269,16,1704,345,269,16],"stamp":[1119,187,90,1275,342,187,90]},"sprites":{"head0":[0,0,80,191],"silk0":[86,0,80,191],"head1":[172,0,99,191],"silk1":[277,0,99,191],"head2":[382,0,77,191],"silk2":[465,0,77,191],"head3":[0,197,136,191],"silk3":[142,197,136,191],"head4":[284,197,177,191],"silk4":[467,197,177,191],"head5":[0,394,145,191],"silk5":[151,394,145,191],"head6":[302,394,83,191],"silk6":[391,394,83,191],"reflection":[480,394,98,125],"diffuse":[0,591,98,125],"shade0":[104,591,70,125],"shade1":[180,591,79,125],"shade2":[265,591,68,125],"shade3":[339,591,98,125],"shade4":[443,591,118,125],"shade5":[567,591,102,125],"shade6":[0,722,71,125],"under0":[77,722,170,110],"under1":[253,722,137,101],"leaf0":[396,722,130,70],"leaf1":[532,722,97,61]}};
  const mobile={"w":1122,"h":1402,"wall":751,"project":[456,789],"maples":[[675,1139,124,-0.32],[694,1032,86,0.18]],"stems":[[-11,138,-22,-6,178,5,1,0.87],[6,214,1,-3,223,1,1,0.97],[-19,166,-40,-8,208,3,1,0.85],[12,174,14,2,203,5,-1,0.81],[-10,184,-11,-5,198,0,-1,1.18],[16,128,27,5,167,6,1,0.86],[-2,126,-6,-3,173,2,-1,1.03],[7,106,4,5,173,3,-1,0.79]],"ink":[65,53,802,455],"underline":[66,446,599,454],"letters":[[67,58,166,146],[171,53,262,156],[269,55,364,156],[389,55,476,157],[484,57,578,157],[582,55,680,157],[680,64,771,145],[777,123,801,162],[71,188,167,290],[166,188,258,289],[266,189,354,290],[388,189,472,290],[485,189,573,290],[579,190,673,289],[67,321,165,426],[169,322,267,427],[274,320,376,426],[381,322,467,427],[481,322,578,427],[578,400,601,423]],"edges":[[1,74,19,74,31,87,37,18,45,30,54,44,62,18,68,44,79,74,98,87],[0,10,17,101,26,0,34,0,40,66,47,90,55,10,63,77,74,60,89,101],[1,41,19,58,29,14,37,52,44,88,51,83,59,83,66,83,77,83,94,41],[0,72,8,82,14,22,20,59,25,10,31,70,37,22,48,10,73,100,85,100],[0,52,17,43,26,62,34,1,43,62,52,1,60,51,67,51,77,34,93,62],[0,26,11,15,20,27,26,1,33,27,39,27,46,27,55,66,77,1,96,39],[0,67,10,12,20,12,31,33,41,33,51,12,61,12,68,67,79,67,89,80],[0,31,3,30,4,29,6,2,8,35,10,34,12,33,16,29,19,26,23,15],[0,35,16,52,25,62,32,7,39,7,45,101,53,49,63,61,76,67,95,47],[0,33,16,36,26,48,34,66,43,49,52,87,61,52,73,1,82,72,91,99],[0,71,9,47,17,53,24,68,29,43,34,18,40,80,46,67,54,78,64,73],[0,8,7,8,15,76,20,64,24,8,28,64,32,76,36,76,44,76,52,76],[0,36,6,36,12,20,17,77,22,47,27,76,33,64,40,63,58,94,70,37],[1,53,19,98,29,43,36,82,43,59,51,10,58,74,65,16,76,54,93,43],[0,43,22,75,33,4,41,104,49,58,57,104,63,45,70,75,79,92,96,104],[0,71,9,65,16,11,23,11,30,33,42,12,49,54,56,38,69,98,97,103],[1,22,17,66,25,66,34,93,40,38,47,105,55,105,63,22,79,105,100,38],[0,78,7,9,14,9,21,78,28,64,35,64,42,63,49,76,56,75,85,102],[0,80,12,10,21,80,27,67,33,10,39,23,45,23,51,64,84,53,96,41],[0,8,2,18,4,3,7,21,9,1,11,22,14,1,16,20,19,18,21,8]],"book":[49,835,628,1357],"stamp":[241,940,481,1063],"spine":[256,835,605,854,623,874,625,920,519,1309,476,1350,434,1357,67,1309,48,1287,55,1252,210,849],"pen":[665,1158,911,1353],"tip":[666,1351,898,1172],"jar":[704,744,320,331],"tie":[863,760],"body":[704,744,1024,1075],"lip":[704,744,1024,763],"nodes":[[28.95,0.083,0.246],[14.13,0.121,0.382],[24.28,0.082,0.279],[163.0,-0.095,-0.408],[225.05,-0.173,-0.656],[153.23,-0.084,-0.437],[9.7,0.083,0.297]],"masks":{"type":[0,737,402,65,53,737,402],"book":[406,579,522,49,835,579,522],"pen":[932,246,195,665,1158,246,195],"body":[1131,320,331,704,744,320,331],"lip":[1466,320,19,704,744,320,19],"stamp":[1489,240,123,241,940,240,123]},"sprites":{"head0":[0,0,107,255],"silk0":[113,0,107,255],"head1":[226,0,132,255],"silk1":[364,0,132,255],"head2":[502,0,103,255],"silk2":[0,261,103,255],"head3":[109,261,182,255],"silk3":[297,261,182,255],"head5":[485,261,194,255],"silk5":[0,522,194,255],"head6":[200,522,111,255],"silk6":[317,522,111,255],"shade0":[434,522,83,157],"shade1":[523,522,96,157],"shade2":[0,783,81,157],"shade3":[87,783,121,157],"shade5":[214,783,127,157],"shade6":[347,783,85,157],"reflection":[438,783,117,149],"diffuse":[561,783,117,149],"under0":[0,946,164,107],"under1":[170,946,126,94],"leaf0":[302,946,124,67],"leaf1":[432,946,86,54]}};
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
  function rng(seed) {
    return ()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  }
  function ramp(p,stops) {
    for (const [at,color] of stops) p.addColorStop(at,color);
    return p;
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
    const m=h>w, amp=m?1.47:1;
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
    let taps=[],trail=[],loose=[],serial=0;
    const shed=letters.map(()=>-Infinity);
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
    function wipe(g){g.save();g.resetTransform();g.clearRect(0,0,g.canvas.width,g.canvas.height);g.restore();}
    const latest=(t,name)=>{for(let i=taps.length-1;i>=0;i--)if(taps[i].kind===name)return t-taps[i].t;return 99;};
    const limit=(v,r)=>r*Math.tanh(v/r);

    const [jx,jy,jw,jh]=cfg.jar,[ox,oy]=cfg.project;
    const rad=PI/180;
    // Integrate the angle along two halves of a flexible culm. The root stays
    // behind the front lip. Strain arrives at the panicle after the lower joint.
    const pulse=(u,f)=>u<0?0:sin(f*u)*exp(-2.85*u)*ease(u*18);
    const delay=m?1.21:1;
    function wind(t,i){
      const drift=t-(7-i)*.059-.12*sin(i*2.3),phase=drift*1.64;
      return .27*sin(phase-.68+.35*sin(i*1.9))+.092*sin(3.39*drift+i*.48-.39)
        +.045*sin(4.45*drift-i*1.69)+.07*sin(2.27*t+i*1.98)
        +.031*sin(t*.74+1.27)+.044*sin(2.23*drift-.9)*sin(.79*t+.37);
    }
    function impulse(t,i,shadow){
      let strength=0;
      for(const p of taps.slice(-8)){
        const strong=p.kind==='plume'||p.kind==='shadow';
        const diff=strong?abs(p.i-i):0;
        const u=(t-p.t-(p.delay||0))/delay;
        if(u<0||u>2.1)continue;
        const side=p.x<cx?1:-1;
        if(strong){
          const weight=diff===0?1:.28+.16*cos(diff*.71);
          strength+=side*weight*(p.kind==='shadow'?(shadow?1.9:.75):1.4)
                    *pulse(u-.04*min(diff,4),7.3);
        }else if(p.kind==='jar'){
          strength+=.46*sin(1.8*i+1.01)*pulse(u-.013*(7-i),14.1);
          strength+=side*.21*pulse(u,6.25);
        }else{
          strength+=side*(p.kind==='wall'?.56:.24)*pulse(u-.016*(7-i),7.6);
        }
      }
      for(const p of trail){
        const u=t-p.t;
        if(u<0||u>.8)continue;
        const reach=.35+.65*ease(1-hypot(p.x-cx,p.y-cy+220)/(m?700:860));
        strength+=(p.vx-.35*p.vy)*reach*.165*p.magnitude*pulse(u,8);
      }
      return (m?1.24:1)*limit(strength,.8);
    }
    function pose(t,i,shadow=false){
      const [offset,len,angle,turn,ht,id,flip,wide]=cfg.stems[i];
      const [pivot,mid,tip]=cfg.nodes[id],q=angle*rad,k=turn*rad;
      const amp=(m?1.13:1)*(.91+.14*sin(i*3.8+.3));
      const A=wind(t,i)*amp+impulse(t,i,shadow);
      const B=wind(t-.106,i)*amp+impulse(t-.09,i,shadow);
      const C=wind(t-.199,i)*amp+impulse(t-.165,i,shadow);
      // Soft angular stops keep the outermost sprays inside the portrait crop.
      function travel(v){
        if(!m)return v;
        const bound=v>0?[.64,.34,.22,.145,.55,.155,.56,.45][i]:[.29,.52,.42,.59,.104,.68,.31,.65][i];
        return limit(v,bound);
      }
      const a=q+.21*k+.36*travel(A),b=q+.72*k+.71*travel(B);
      const dir=q+k+.55*travel(B)+.57*travel(C);
      const x=cx+offset,y=cy+5, r=len*.5;
      const x1=x+sin(a)*r,y1=y-cos(a)*r;
      const bx=x1+sin(b)*r,by=y1-cos(b)*r;
      const s=sin(dir),c=cos(dir),W=wide*flip;
      const spread=.018*sin(t*4.56+i*1.7)+.13*limit(B-C,.27)+.021*travel(A);
      function locus(h,z){
        return [bx+ht*(s*h+c*z*W),by+ht*(-c*h+s*z*W)];
      }
      const [mx,my]=locus(.55,mid),[tx,ty]=locus(.93,tip*.89);
      return {x,y,x1,y1,bx,by,dir,W,id,pivot,ht,mx,my,tx,ty,mid,tip,spread,A};
    }
    const projection=[m?1.15:1.22,m?.645:1.09];
    function project(x,y){
      const [sx,sy]=projection;
      return [ox+(x-cx)*sx+(y-cy)*.15,oy+(y-cy)*sy];
    }
    function distance(p,x,y,shadow){
      const pts=[[p.x,p.y],[p.x1,p.y1],[p.bx,p.by],[p.mx,p.my],[p.tx,p.ty]];
      if(shadow)for(let i=0;i<pts.length;i++)pts[i]=project(...pts[i]);
      let best=Infinity;
      for(let i=1;i<5;i++){
        const d=segment(x,y,...pts[i-1],...pts[i])/(i>=3?1.65:1);
        best=min(best,d);
      }
      return best;
    }
    function target(t,x,y,shadow){
      let nearest=Infinity,index=0;
      for(let i=7;i>=0;i--){
        const d=distance(pose(t,i,shadow),x,y,shadow);
        if(d<nearest){index=i;nearest=d;}
      }
      return nearest<(shadow?(m?38:27):(m?28:19))?index:-1;
    }

    const sun=patch(0,0,w,h,.24);
    const gusts=patch(0,0,w,h,.73);
    const shadowX=m?0:cfg.ink[2],shadowY=m?cfg.ink[3]:0;
    const edge=cfg.wall+(m?39:0),end=cfg.ink[2];
    const shadows=patch(shadowX,shadowY,w-shadowX,edge-shadowY,.5);
    // A fixed stencil. Shadow edges cannot tint the binding.
    const block=surface(shadows.canvas.width,shadows.canvas.height);
    block.scale(block.canvas.width/(w-shadowX),block.canvas.height/(edge-shadowY));
    block.translate(-shadowX,-shadowY);
    block.fillStyle=ramp(block.createLinearGradient(0,edge-(m?69:54),0,edge),[[0,'#0000'],[1,'#000']]);
    block.fillRect(0,0,w,edge);
    block.fillStyle=m
      ?ramp(block.createLinearGradient(0,cfg.ink[3]+54,0,cfg.ink[3]+136),[[0,'#000'],[1,'#0000']])
      :ramp(block.createLinearGradient(end+67,0,end+220,0),[[0,'#000'],[1,'#0000']]);
    block.fillRect(0,0,w,edge);
    for(const n of ['book','body','lip']){
      for(const x of [-2,0,2])for(const y of [-2,0,2])mask(block,n,'source-over',x,y);
    }
    const left=max(0,cx-(m?715:510)),top=max(0,cy-(m?621:445));
    const fan=patch(left,top,w-left,cy+20-top);
    const occlusion=surface(fan.canvas.width,fan.canvas.height);
    occlusion.translate(-left,-top);
    for(const n of ['type','book','body'])mask(occlusion,n,'source-over');
    let daylightAt=-100;
    function light(t,level){
      const cloud=.5-.32*cos(.68*t)-.18*cos(1.21*t),at=(m?650:1440)+105*sin(.42*t);
      if(level<.96&&abs(t-daylightAt)<.064)return cloud;
      daylightAt=t;wipe(sun);
      const g=sun.createLinearGradient(at-283,120,at+295,876);
      sun.fillStyle=ramp(g,[[0,'#6c4c2a00'],[.29,'#895a3155'],[.61,'#462e1a85'],[.72,'#634a385d'],[1,'#87562800']]);
      sun.globalAlpha=.36*cloud;sun.fillRect(0,0,w,h);sun.globalAlpha=1;
      if(cloud>0){
        sun.fillStyle=ramp(sun.createLinearGradient(at-51,112,at+283,514),
          [[0,'#fff4c200'],[.5,'#ffecb8'],[1,'#fffed900']]);
        sun.globalAlpha=.081*sin(t*.74)**2;sun.fillRect(0,0,w,h);sun.globalAlpha=1;
      }
      sun.save();sun.globalCompositeOperation='destination-out';
      const end=cfg.ink[3];
      sun.fillStyle=ramp(sun.createLinearGradient(0,end+8,0,end+138),[[0,'#000'],[1,'#0000']]);
      sun.fillRect(0,0,w,end+150);sun.restore();
      mask(sun,'book');mask(sun,'pen');mask(sun,'body');
      return cloud;
    }
    function stem(g,p,i,shade,t){
      const {x,y,x1,y1,bx,by,dir}=p;
      g.beginPath();g.moveTo(x,y);
      g.bezierCurveTo(x+(x1-x)*.7,y+(y1-y)*.7,bx-sin(dir)*24,by+cos(dir)*24,bx,by);
      if(shade){
        for(const [width,opacity] of (m?[[16,.026],[11,.045],[7,.054],[4,.067]]:[[14,.023],[9,.039],[5,.061]])){
          g.strokeStyle='#60432b';g.globalAlpha=opacity;g.lineWidth=width;g.stroke();
        }
      }else{
        const hit=taps.findLast ? taps.findLast(u=>u.kind==='plume'&&u.i===i)
          : taps.slice().reverse().find(u=>u.kind==='plume'&&u.i===i);
        const dt=hit?(t-hit.t)/delay:9;
        const accent=ease(dt*14)*ease((1.09-dt)*1.48);
        const grad=g.createLinearGradient(x,y,bx,by);
        g.lineWidth=(m?3.55:2.64)+.37*sin(i*3.2)+accent*(m?2.7:1.74);
        g.strokeStyle=ramp(grad,[[0,'#3c2415'],[.22,'#80562b'],[.74,'#a07340'],[1,'#875226']]);g.stroke();
        g.save();g.translate(.77,-.28);g.strokeStyle='#ffde93';g.lineWidth=m?1.31:.95;g.stroke();g.restore();
        if(accent>0){
          const ax=x+(bx-x)*dt,ay=y+(by-y)*dt;
          g.save();g.globalAlpha=accent;
          g.strokeStyle=ramp(g.createLinearGradient(ax-24*sin(dir),ay+24*cos(dir),ax+24*sin(dir),ay-24*cos(dir)),
            [[0,'#7e401300'],[.54,'#fffbea'],[1,'#fff9c900']]);
          g.lineWidth=m?3.5:2.5;g.stroke();g.restore();
        }
      }
    }
    function head(g,p,i,shade,t,level,cloud){
      const {bx,by,dir,ht,pivot,id,W,spread,mid,tip,A}=p;
      const core=sprite['head'+id],sz=ht/core.height;
      g.save();g.translate(bx,by);g.rotate(dir);
      g.scale(sz*W,sz);
      if(shade){
        g.globalAlpha=(.271-.081*cloud)*(1+.1*sin(i));
        const u=latest(t,'shadow');
        if(u<1.25*delay)g.globalAlpha+=.25*sin(PI*u/(1.25*delay))**.6;
        g.drawImage(sprite['shade'+id],-pivot-30,2-core.height-30,core.width+60,core.height+60);
      }else{
        g.drawImage(core,-pivot,2-core.height);
        g.save();g.transform(1,0,-spread/W,1,0,0);
        g.drawImage(sprite['silk'+id],-pivot,2-core.height);
        g.restore();
        const h=core.height;
        for(let j=0;j<Math.round(8*level);j++){
          const side=j%3===0?-1:1,z=.05+j*.052;
          const a=(.33+.17*sin(3.42*i+j*7.27)),x=mid*z*1.15;
          const end=tip*(z+a)**2+side*(.088+.053*sin(j*9.3))
            +.24*spread/W+.025*sin(t*5.17+j*.92+i);
          const col=.5+.5*sin(i+j*2.41+t*4.36+A*8);
          g.beginPath();g.moveTo(x*h,-z*h);
          g.quadraticCurveTo((x*.6+end*.4)*h,-(z+a*.78)*h,end*h,-(z+a)*h);
          g.globalAlpha=.33+.62*col;g.strokeStyle=j%4===0?'#bc833e':'#fff9db';
          g.lineWidth=.58+.72*col;g.stroke();
        }
      }
      g.restore();
    }
    let lastShade=-100;
    function reeds(t,level,cloud){
      const refresh=level>.72||abs(t-lastShade)>.041||latest(t,'shadow')<1.4;
      if(refresh){wipe(shadows);lastShade=t;}
      wipe(fan);
      const [sx,sy]=projection;
      shadows.save();shadows.translate(ox,oy);
      shadows.transform(sx,0,.15,sy,0,0);shadows.translate(-cx,-cy);
      const same=latest(t,'shadow')>2.7;
      for(let i=0;i<8;i++){
        const p=pose(t,i),v=same?p:pose(t,i,true);
        if(refresh){stem(shadows,v,i,true,t);head(shadows,v,i,true,t,level,cloud);}
        stem(fan,p,i,false,t);head(fan,p,i,false,t,level,cloud);
      }
      shadows.restore();
      if(!refresh)return;
      shadows.save();shadows.globalCompositeOperation='destination-out';
      shadows.resetTransform();shadows.drawImage(block.canvas,0,0);shadows.restore();
    }

    const glaze=patch(jx,jy,jw,jh);
    let lit=false;
    function windowLight(t){
      const dt=latest(t,'jar'),u=dt/(m?1.84:1.42);
      if(lit)wipe(glaze);
      lit=u<1;if(!lit)return;
      const g=glaze,k=ease(dt/.084)*ease((1-u)*1.55);
      const pt=taps.filter(p=>p.kind==='jar').at(-1);
      const u0=.28/(m?1.84:1.42),to=clamp((pt.x-jx)/jw)*.72+.14;
      const x=u<u0?.08+(to-.08)*ease(u/u0):to+(1.16-to)*ease((u-u0)*1.42);
      g.save();g.translate(jx,jy);g.scale(jw,jh);
      // The reflected window follows the belly. A dark grazing half tone
      // increases contrast across milky porcelain in direct sun.
      g.globalAlpha=k;
      g.drawImage(sprite.diffuse,.61,.075,.365,.45);
      g.globalAlpha=k*(m?.24:.181);
      g.fillStyle=ramp(g.createLinearGradient(0,0,.97,.5),[[0,'#71502d'],[.59,'#8d6131'],[1,'#ca8e51']]);
      g.fillRect(0,0,1,1);
      const y=.405+.37*(clamp((pt.y-jy)/jh)-.5)+.39*(x-.53)**2;
      g.translate(x,y);g.rotate((x-.5)*.85-.25);
      g.scale(.7+.30*sin(PI*x),1);
      g.globalAlpha=.88*k;
      g.fillStyle=ramp(g.createRadialGradient(0,0,.02,0,0,.39),
        [[0,'#ffffefec'],[.49,'#fff3ce9c'],[1,'#ffe7af00']]);
      g.fillRect(-.41,-.41,.82,.82);
      // Real uneven specular detail sampled from the thrown glaze.
      // It crosses the sphere in a shallow arc, with a softer reflected edge.
      g.globalAlpha=k*.86;
      g.rotate((x-.84)*.48);
      g.drawImage(sprite.reflection,-.19,-.236,.366,.458);
      g.restore();mask(g,'body','destination-in');
    }
    const spots=cfg.maples;
    const x0=min(...spots.map(a=>a[0]))-153,y0=min(...spots.map(a=>a[1]))-181;
    const leaves=patch(x0,y0,max(...spots.map(a=>a[0]))+162-x0,max(...spots.map(a=>a[1]))+115-y0);
    function leafPose(t,i){
      const [x,y,w,angle]=spots[i],v=wind(t-.28*i,6-i);
      const dt=t-(taps.slice().reverse().find(p=>p.kind==='leaf'&&p.i===i)?.t??-99);
      const u=clamp(dt/(m?1.29:.96));
      const jump=sin(PI*u**.78),force=ease((abs(v)-.141)/.145);
      const lift=jump*(m?41:30)+force*(4+2*sin(11*t+i));
      const shift=m?(i?-8:-23)*jump:(i?1:-1)*(jump*9+force*3);
      return {x:x+shift,y:y-lift,theta:angle+(i?1:-1)*(.11*force+.25*jump),lift,jump};
    }
    function maples(t){
      wipe(leaves);
      for(let i=0;i<2;i++){
        const {x,y,theta,lift,jump}=leafPose(t,i);
        const g=leaves,leaf=sprite['leaf'+i],sh=sprite['under'+i];
        g.save();g.translate(x-6-lift*.68,y+lift*1.14+7);g.rotate(theta);
        g.globalAlpha=.52-.32*jump;g.drawImage(sh,-sh.width/2,-sh.height/2);g.restore();
        g.save();g.translate(x,y);g.rotate(theta);g.scale(1,1+.18*jump);
        if(lift<5){
          g.globalAlpha=.55*clamp(1-lift/5);g.drawImage(sh,-sh.width/2-1,-sh.height/2+2);
        }
        g.globalAlpha=1;g.drawImage(leaf,-leaf.width/2,-leaf.height/2);g.restore();
      }
    }

    // The ink, pen, leather and foil have separate, registered coverage masks.
    const air=patch(0,0,w,cfg.ink[3]+100);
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

    function streak(g,mid,y,wide,H,a,leather=false){
      const hue=leather?'#e3f7ff':'#ffe198';
      g.fillStyle=ramp(g.createLinearGradient(mid-wide,y+H*.5-wide*.29,mid+wide,y+H*.5+wide*.29),[
        [0,hue+'00'],[.25,hue+'34'],[.438,hue+'88'],[.505,'#fffef5fc'],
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
        if(phase<=1&&!active.length){
          const l=words?letters[14][0]:x,top=words?letters[14][1]-4:y;
          g.save();g.beginPath();g.rect(l,top,x+W-l,y+H-top);g.clip();
          streak(g,l+(x+W-l)*(1.58*phase-.29),top,(x+W-l)*.27,y+H-top,
            (words?.39:.71)*ease(phase*6)*ease((1-phase)*6));
          g.restore();item.clear=false;
        }
        for(const p of active){
          const u=(t-p.t)/ttl,a=ease((t-p.t)/.082)*ease((1-u)*1.36);
          if(words){
            if(shed[p.letter]!==p.t)continue;
            const [l,b,r,d]=letters[p.letter],gold=p.letter>=14;
            g.save();g.beginPath();g.rect(l,b,r-l,d-b);g.clip();
            g.fillStyle=gold?(m?'#4d2a08':'#65410a'):(m?'#155490':'#17477a');g.globalAlpha=a;
            g.fillRect(l,b,r-l,d-b);
            streak(g,l+(r-l)*(u*2.02-.025),b,max(14,(r-l)*.24),d-b,a*(m?.39:.31),!gold);
            g.restore();
          }else if(i!==0&&p===active[active.length-1]){
            const at=p.x+.29*(p.y-y-H*.5),dir=p.x<x+W*.5?1:-1;
            const first=at-dir*min(197,W*.4),last=x+W*(dir>0?1.25:-.25);
            const u0=.28/ttl;
            const mid=u<u0?first+(at-first)*u/u0:at+(last-at)*ease((u-u0)/(1-u0)*1.31);
            if(i===3){
              streak(g,mid,y,92*amp,H,(m?.33:.36)*a,true);
              mask(g,'stamp');
            }else{
              g.fillStyle='#78570f';g.globalAlpha=(m?.56:.49)*a;
              g.fillRect(x,y,W,H);g.globalAlpha=1;
              streak(g,mid,y,W*(m?.21:.16),H,a*.83);
            }
          }
          item.clear=false;
        }
        if(!item.clear)mask(g,name,'destination-in');
      }
    }

    // Prepaint the shaded and sunlit sides together. The ends taper to zero.
    const breeze=(()=>{
      const g=surface(320,112);
      const shade=ramp(g.createLinearGradient(0,0,320,0),[
        [0,'#8f7a5a00'],[.32,'#90683c64'],[.57,'#80593292'],[1,'#9a866600']]);
      const lit=ramp(g.createLinearGradient(0,0,320,0),[
        [0,'#fffdf400'],[.33,'#fff9e3ed'],[.57,'#ffffff'],[1,'#fffdf400']]);
      for(const [l,y,len,bend,size,a] of [[58,30,150,-17,4,.42],[0,53,320,-38,11,.86],[150,88,138,-13,4,.36]]){
        for(const [dy,k,opacity] of [[8,2.6,.1],[6,1.5,.17],[0,1.7,.3],[0,.9,.8]]){
          const z=y+dy,w=size*k;
          g.globalAlpha=a*opacity;g.fillStyle=dy?shade:lit;
          g.beginPath();g.moveTo(l,z);
          g.bezierCurveTo(l+.35*len,z+bend-w,l+.65*len,z-bend-w,l+len,z);
          g.bezierCurveTo(l+.65*len,z-bend+w,l+.35*len,z+bend+w,l,z);g.fill();
        }
      }
      return g.canvas;
    })();
    function gust(g,x,y,angle,len,height,strength){
      if(strength<.01)return;
      g.save();g.translate(x,y);g.rotate(angle);
      spot(g,breeze,0,0,len*.5,height*.5,strength);g.restore();
    }
    let hasWind=false;
    function airInput(t,budget){
      if(hasWind)wipe(gusts);
      hasWind=false;
      for(const p of taps.slice(-5)){
        const u=(t-p.t)/(m?1.42:1.12);
        if(u>=1||p.kind!=='wall')continue;
        const a=ease(u/.077)*ease((1-u)*1.3);
        const {x,y}=p,scale=min(1,max(.62,min(y,h-y)/(72*amp)));
        const direction=x<cx?1:-1;
        const length=(131+173*ease(u*1.4))*amp*scale*(m?1.09:1);
        const high=(49+53*ease(u*1.85))*amp*scale*(m?1.28:1);
        const rx=min(w-length*.47,max(length*.47,x+direction*u*54*amp));
        const ry=min(h-high*.49,max(high*.49,y));
        gust(gusts,rx,ry,-.12*direction,length,high,a*(m?.68:.6));
        if(budget>.55){
          const f=ease((t-p.t)/((p.delay||.2)+.26)),v=sin(f*PI);
          gust(gusts,x+(cx-x)*f,y+(cy-y)*f-19*v,Math.atan2(cy-y,cx-x),154*amp,48*amp,v*a*.56);
        }
        hasWind=true;
      }
      for(let i=max(1,trail.length-Math.round(4*budget));i<trail.length;i++){
        const p=trail[i],u=t-p.t;if(!p.magnitude)continue;
        const q=p.magnitude*amp,v=u*q*185;
        gust(gusts,p.x+p.vx*v,p.y+p.vy*v,Math.atan2(p.vy,p.vx),67+161*q,25+35*q,
          ease(1-u/.61)*(.19+q*.58)/(trail.length-i));
        hasWind=true;
      }
      if(hasWind){mask(gusts,'type');mask(gusts,'body');mask(gusts,'lip');mask(gusts,'book');mask(gusts,'pen');}
    }

    // Narrow fibre bundles separate from seeds or the edge of a pressed stroke.
    const shaft=(bronze)=>{
      const g=surface(80,34);
      for(let i=0;i<5;i++){
        g.beginPath();g.moveTo(6,18);g.quadraticCurveTo(36,5+i*3,75-i*4,3+i*6);
        g.strokeStyle=i%2?(bronze?'#91602a91':'#b8814994'):'#fffbdfd4';
        g.lineWidth=i===0?2.6:1.6;g.stroke();
      }
      return g.canvas;
    };
    const looseSilk=shaft(false),typeSilk=shaft(true);
    function fiber(g,im,x,y,theta,size,a){
      if(a<.01)return;
      g.save();g.translate(x,y);g.rotate(theta);
      spot(g,im,0,0,size,size*.44,a);
      g.restore();
    }
    function fragments(p,repeat){
      const [l,u,r,b]=letters[p.letter],e=cfg.edges[p.letter],rand=rng(19*p.letter+serial++*4221);
      const count=repeat?1:3;
      for(let i=0;i<count;i++){
        const dir=i%2?1:-1;
        const j=2*floor(rand()*e.length/2);
        const x=l+e[j],y=u+e[j+1],fall=i===1||i===2;
        const dx=(dir*(19+rand()*38)+(dir<0?l-x:r-x)*.45)*amp;
        const dy=fall?b-y+11+rand()*12:u-y-12-rand()*16;
        loose.push({t:p.t,x,y,dx,dy,a:rand()*2,size:(8+rand()*5)*amp,ttl:(.79+rand()*.27)*delay});
      }
      if(loose.length>26)loose.splice(0,loose.length-26);
    }
    let hasAir=false;
    function drift(t,q){
      if(hasAir)wipe(air);
      loose=loose.filter(p=>t-p.t<p.ttl);
      hasAir=loose.length>0;
      for(const p of loose.slice(-Math.ceil(26*q))){
        const u=(t-p.t)/p.ttl,s=1-exp(-5*u);
        const x=p.x+p.dx*(s+u*.6),y=p.y+p.dy*s+19*u*u;
        const a=ease(8*u)*ease(1.35*(1-u))*ease((cfg.ink[3]+86-y)/36);
        if(!m&&y>cfg.pen[1]-12||y<8)continue;
        fiber(air,typeSilk,x,y,p.a-u*2.76+sin(7*u),p.size*(1-.22*u),a*.5);
      }
      if(hasAir)mask(air,'type');
      for(let j=0;j<3;j++){
        const age=mod(t-2.07-j*.55,9.86);
        if(age>2.69||q<.65&&j===1)continue;
        const u=age/2.69;
        const p=pose(t-age,[3,1,6][j]);
        const x=p.mx+(p.tx-p.mx)*.47-(160+91*j)*u+13*sin(10*u);
        const y=p.my+(p.ty-p.my)*.47-37*sin(PI*u)+102*u*u+j*8*sin(8*u);
        fiber(fan,looseSilk,x,y,2.4+1.4*u+.51*sin(11*u),amp*(14-j),ease(u*7)*ease(2.1*(1-u))*.83);
      }
      fan.save();fan.resetTransform();fan.globalCompositeOperation='destination-out';
      fan.drawImage(occlusion.canvas,0,0);fan.restore();
    }

    function locate(t,x,y){
      const letter=glyph(x,y);
      if(letter>=0)return {kind:'letter',letter};
      for(let i=1;i>=0;i--){
        const p=leafPose(t,i);
        if(hypot((x-p.x)/.71,(y-p.y)/.47)<spots[i][2])return {kind:'leaf',i};
      }
      if(inside(x,y,cfg.spine))return {kind:'book'};
      if(segment(x,y,...cfg.tip)<(m?46:31))return {kind:'pen'};
      const rx=abs((x-jx)/jw-.5),ry=(y-jy)/jh;
      if(abs(y-cy)<8&&abs(x-cx)<jw*.099){const i=target(t,x,y,false);return {kind:'plume',i:i>=0?i:6};}
      if(hypot(rx,ry-.5)<.53||rx<.22&&ry>=.041&&ry<1.02)return {kind:'jar'};
      const i=target(t,x,y,false);
      if(i!==-1)return {kind:'plume',i};
      const j=target(t,x,y,true);
      if(j!==-1&&y<edge-12&&(m?y>cfg.ink[3]+42:x>cfg.ink[2]+21))return {kind:'shadow',i:j};
      return {kind:'wall'};
    }
    function tap(t,x,y,requested){
      if(requested==='plume'){const p=pose(t,4);x=p.mx;y=p.my;}
      const p={x,y,t,...locate(t,x,y)};
      if(p.kind==='letter'){fragments(p,t-shed[p.letter]<.16);shed[p.letter]=t;}
      if(p.kind==='wall')p.delay=min(.36,.025+hypot(cx-x,cy-y)/(m?2260:2910));
      taps.push(p);if(taps.length>24)taps.shift();
      return p.kind;
    }
    function clear(){taps=[];trail=[];loose=[];serial=0;shed.fill(-Infinity);}
    function draw(t,budget=1){
      taps=taps.filter(p=>t-p.t<4);trail=trail.filter(p=>t-p.t<.78);
      const q=budget*(1-.27*ease((taps.length-6)/8));
      const cloud=light(t,q);
      airInput(t,q);reeds(t,q,cloud);windowLight(t);maples(t);drift(t,q);metals(t);
    }
    return {draw,layers,w,h,tap,brush,clear,locate,pose,project,leafPose};
  }


  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="억새에 바람 보내기"></button>'+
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
      const plates=await Promise.all(['desk-'+k+'.avif','autumn-'+k+'.webp','mattes-'+k+'.webp'].map(load));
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
    if(active(e)&&e.detail===0)art.tap(t,0,0,'plume');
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
