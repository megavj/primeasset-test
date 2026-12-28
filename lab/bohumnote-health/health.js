/* 보험노트 | 아침 물 한 잔 · 수면, 굴절과 투영. No dependencies. */
(() => {
  'use strict';
  const section = document.querySelector('section.bfp-hero--image');
  if (!section || document.querySelector('#bhnw')) return;
  const base = new URL('.', document.currentScript.src);
  const hero = document.createElement('div');
  hero.id = 'bhnw';
  hero.innerHTML = '<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="새잎을 흔들어 물방울 떨어뜨리기"></button>'+
    '<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
  section.appendChild(hero);
  const stage=hero.querySelector('.bhnw-stage'), control=hero.querySelector('.bhnw-control'), branch=hero.querySelector('.bhnw-branch');
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const {min,max,abs,sin,cos,exp,sqrt,PI,floor,hypot}=Math;
  const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x));
  const mod=(n,d)=>n-d*floor(n/d), pct=x=>100*x+'%';
  // Source pixels and packed mask windows [v, sw, sh, x, y, w, h].
  const pc={"ink":[65,174,1222,461],"book":[1412,156,1988,686],"pen":[1026,550,1357,694],"letters":[[66,177,169,272],[173,174,269,283],[280,175,382,283],[413,175,505,283],[515,176,618,283],[622,175,729,283],[729,183,828,271],[835,247,860,287],[69,324,169,432],[168,324,263,430],[271,324,362,431],[398,324,485,432],[497,324,589,431],[595,325,691,431],[715,324,808,431],[813,324,905,431],[911,324,1009,430],[1015,326,1097,431],[1109,326,1203,431],[1200,404,1221,425]],"stamp":[1604,267,1842,383],"spine":[1577,158,1965,175,1981,194,1987,244,1868,641,1841,669,1788,685,1433,639,1412,612,1418,580,1569,178],"tip":[1028,692,1338,568],"underline":[717,451,1204,461],"w":2172,"h":724,"scope":[1932,72,2132,549],"paths":[[1986,475,2033,527,2035,529,2053,535,2073,532,2091,521,2104,507,2113,489,2117,470,2118,450,2116,430,2111,412,2103,394,2094,378,2084,362,2073,347,2062,331,2053,315,2049,306,2039,270],[2039,270,2006,251,1982,222,1958,178,1947,143,1946,112,1954,98,1968,91,1993,89,2004,89],[2039,270,2060,252,2077,210,2087,158,2085,115,2078,101,2064,88,2051,84,2023,86]],"bell":[1986,475,50,49],"glass":[1281,208,1538,518],"leaf":[1201,36,1531,298],"wet":[1409,295],"drip":[1491,203],"bud":[1333,76],"base":[1409,517],"deskPoint":[0.39,0.89],"masks":{"type":[0,983,244,65,174,1157,287],"stamp":[249,224,109,1604,267,238,116],"pen":[363,331,144,1026,550,331,144],"scope":[512,200,477,1932,72,200,477],"book":[994,576,530,1412,156,576,530],"veins":[1529,251,199,1201,36,330,262],"contact":[1733,450,257,991,64,1153,660]},"wall":[1290,0,2172,567,520,335],"edges":[[0,91,12,1,20,93,29,19,36,80,44,48,54,47,63,61,70,80,78,80,87,1,102,80],[1,21,17,21,25,107,31,63,37,51,42,69,48,69,55,69,62,95,70,30,81,107,94,107],[1,55,18,42,28,106,35,88,42,94,48,37,55,72,61,78,68,106,76,94,85,30,101,51],[0,77,10,9,18,84,26,9,34,73,43,9,58,21,84,106,91,87,91,32,91,64,91,106],[1,68,18,48,26,55,34,30,40,55,48,19,57,30,64,1,71,75,78,37,87,68,102,58],[1,14,11,77,20,27,26,33,32,33,38,33,43,68,51,27,60,47,77,1,89,1,105,54],[1,73,14,0,22,73,30,1,38,1,47,13,55,0,63,13,70,73,78,0,86,86,98,73],[0,33,2,15,4,4,5,30,7,38,9,1,10,23,13,0,16,1,19,2,22,22,24,14],[0,8,1,5,18,41,26,54,33,106,39,62,45,40,51,94,59,63,70,59,80,72,98,34],[1,50,19,104,27,105,35,69,43,91,51,104,58,104,66,49,75,76,82,104,89,1,94,102],[1,84,10,86,19,8,25,43,31,19,36,72,42,6,49,84,57,70,72,106,81,1,89,106],[0,24,0,22,0,76,15,81,25,21,33,81,47,81,75,0,86,89,86,31,86,66,86,106],[1,8,9,83,17,8,23,83,30,82,39,80,58,101,74,92,80,105,88,0,91,63,91,84],[1,46,17,73,26,40,32,93,39,78,45,57,51,40,57,88,63,16,70,1,79,0,94,46],[0,42,20,48,29,58,37,105,43,93,50,58,56,105,62,76,68,58,75,0,82,87,91,105],[0,73,10,24,18,11,26,12,39,51,47,68,57,100,79,105,91,91,91,30,91,64,91,105],[1,21,16,66,23,60,29,105,34,104,39,1,45,105,51,10,57,21,67,104,78,104,97,29],[0,62,0,72,0,14,12,78,28,77,43,76,64,102,73,0,81,99,81,71,81,15,81,103],[1,8,13,78,22,78,28,78,35,78,41,77,47,21,63,103,71,103,80,37,92,39,93,82],[0,11,2,16,4,18,6,1,8,19,9,19,10,20,12,1,13,1,15,2,17,18,20,10]],"blades":[[1255,40,1274,101,24],[1279,45,1272,110,24],[1209,87,1283,125,23],[1284,118,1378,46,33],[1270,80,1408,291,20],[1235,213,1325,173,29],[1345,176,1413,137,25],[1398,239,1496,199,36]]};
  const mobile={"ink":[67,104,804,506],"book":[150,673,852,1306],"pen":[756,1024,1083,1283],"letters":[[69,109,168,197],[173,104,264,207],[271,106,366,207],[391,106,478,208],[486,108,580,208],[584,106,682,208],[682,115,773,196],[779,174,803,213],[73,239,169,341],[168,239,260,340],[268,240,356,341],[390,240,474,341],[487,240,575,341],[581,241,675,340],[69,372,167,477],[171,373,269,478],[276,371,378,477],[383,373,469,478],[483,373,580,478],[580,451,603,474]],"stamp":[383,801,674,949],"spine":[401,673,824,696,846,721,849,776,719,1247,668,1298,617,1306,171,1248,149,1221,157,1178,346,690],"tip":[757,1280,1065,1043],"underline":[68,497,601,505],"w":1122,"h":1402,"scope":[38,652,286,1157],"paths":[[142,1061,101,1132,99,1134,82,1140,66,1135,57,1120,54,1100,54,1079,58,1060,64,1043,73,1028,83,1015,96,1002,111,990,125,977,138,965,148,951,155,935,156,927,161,882],[161,882,132,848,120,806,113,748,116,705,129,671,143,660,163,658,190,666,202,672],[161,882,192,872,228,834,261,782,278,736,276,717,267,696,255,687,224,677]],"bell":[142,1061,58,57],"glass":[745,534,1074,931],"leaf":[723,263,1075,654],"wet":[909,646],"drip":[1027,585],"bud":[918,350],"base":[909,930],"deskPoint":[0.8,0.675],"masks":{"type":[0,626,342,67,104,737,402],"stamp":[347,274,139,383,801,291,148],"pen":[491,327,259,756,1024,327,259],"scope":[755,248,505,38,652,248,505],"book":[1265,702,633,150,673,702,633],"veins":[1903,268,297,723,263,352,391],"contact":[2205,429,301,2,629,1100,773]},"wall":[721,0,1122,783,237,462],"edges":[[1,74,14,87,22,74,30,30,37,44,46,87,56,44,63,44,70,30,79,74,87,0,98,87],[0,20,13,56,23,66,29,66,34,21,39,101,45,21,51,10,58,90,66,101,76,66,89,101],[1,41,17,74,27,2,33,52,39,0,45,58,51,83,57,1,63,41,70,58,79,99,94,42],[0,72,7,10,12,65,16,22,21,22,26,22,31,10,35,22,43,57,52,10,76,1,85,100],[0,52,15,81,23,1,30,81,36,43,44,18,52,81,58,33,65,62,72,34,80,62,93,57],[0,20,7,15,15,27,22,80,27,69,32,1,37,33,42,27,50,27,58,27,80,100,96,39],[0,78,10,67,18,0,26,12,33,12,41,80,49,0,56,79,64,79,71,0,79,55,89,80],[0,31,2,30,4,37,5,3,7,26,8,1,10,34,13,1,16,29,19,3,22,7,23,14],[0,35,9,7,20,64,27,40,33,51,39,51,44,101,50,59,57,88,68,98,80,89,95,29],[0,25,9,59,21,99,28,99,36,41,44,50,51,36,59,99,68,87,78,72,85,1,91,99],[0,71,9,47,17,8,24,55,29,55,35,19,40,7,46,79,54,14,70,100,78,1,86,100],[0,46,0,57,0,8,17,51,25,76,34,76,49,8,73,0,82,99,83,38,83,16,83,100],[0,36,0,12,2,77,10,20,17,20,22,21,30,76,37,63,56,2,71,100,79,1,86,100],[1,53,17,38,26,74,32,98,38,59,44,74,50,68,56,23,62,23,69,97,78,1,93,51],[0,43,22,103,32,75,40,92,46,69,53,75,60,86,65,27,72,27,79,0,87,0,96,104],[0,71,11,11,20,11,29,11,44,43,52,54,65,1,83,104,92,1,97,25,97,79,97,58],[1,22,16,104,24,66,30,104,35,22,40,26,46,22,53,32,59,84,69,73,81,104,100,38],[0,28,0,30,0,58,14,78,31,77,47,76,68,0,76,104,85,69,85,54,85,9,85,85],[0,55,0,39,0,67,15,10,24,80,33,23,41,79,49,23,67,0,76,0,85,53,96,50],[0,13,0,12,2,4,4,3,6,2,9,22,10,21,12,22,14,21,16,2,19,18,21,8]],"blades":[[837,278,848,357,31],[842,352,877,292,24],[768,308,845,377,31],[849,381,985,333,44],[846,343,906,642,28],[739,466,854,459,41],[883,467,979,454,34],[912,582,1052,557,44]]};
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


// Directional waves displace a sheet of rays. Accumulate their density in
// the plane of the desk, where neighboring rays actually fold over each other.
function makeCaustic(w,h,cx,cy,m){
  const {cos,sin,exp,round,max,min}=Math;
  const sat=x=>x<0?0:x>1?1:x;
  const smooth=x=>(x=sat(x),x*x*(3-2*x));
  const L=m?-34:cx-1300,T=cy-(m?174:38);
  const W=m?w+68:1590,H=h-T+18;
  const stretch=m?.51:.31;
  const waves=[];
  for(let j=0;j<20;j++){
    const dir=j*2.399+.78*cos(j*.85);
    const k=(m?6.89:6.11) / (j<6?221:j<12?113:j<17?81:42) * (1+.18*cos(j*97));
    const a=(j<6?.43:j<12?.364:j<17?.288:.25)/k;
    waves.push({x:cos(dir)*k+sin(dir)*k*(m?.73:.564),y:sin(dir)*k/stretch,amp:a,f:cos(j*5.97+1)*.53+.892+8*k,p:j*3.74+.39*sin(j*1.2)});
  }
  const canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d');
  let quality,gx,gy,sx,sy,dest,light,blur,mask,disx,disy,cols,rows;
  const step=5,pad=7;
  function allocate(high){
    quality=high;
    const pitch=Math.sqrt(W*H/(high?80800:29700));
    gx=canvas.width=step*round(W/(pitch*step*1.23));
    gy=canvas.height=step*round(H*1.23/(pitch*step));
    sx=W/gx;sy=H/gy;
    dest=ctx.createImageData(gx,gy);
    light=new Float32Array(gx*gy+gx+1);
    blur=new Float32Array(light.length+gx*3);
    mask=new Float32Array(gx*gy);
    cols=gx/step+2*pad+1;
    rows=gy/step+2*pad+1;
    disx=new Float32Array(cols*rows);disy=new Float32Array(cols*rows);
    for(let j=0,i=0;j<gy;j++){
      const y=T+sy*j,v=y-cy;
      for(let k=0;k<gx;k++,i++){
        const x=L+sx*k,u=cx-x;
        const a=(u-60)/600,b=(v-u*.163)/106;
        const t=m ? 1 : exp(-a*a*.83-b*b*.50);
        mask[i]=m ?
          smooth((y-T)/186) * (.10+.85*exp(-.0000022*(u-240)**2-.0000042*(v-.36*u-90)**2))
          : t*smooth((y-T)/86)*smooth((x-L)/240)*smooth((u+286)/243);
      }
    }
  }
  // Keep the same world-space waves when dropping the sampling density.
  return function(g,t,budget=1,shock=0,trail=[]){
    const high=quality?budget>.62:budget>.76;
    if(high!==quality) allocate(high);
    // A complex rotation advances each wave across a row, so there is
    // no per-ray trigonometry. Frequency groups have separate phase speeds.
    disx.fill(0);disy.fill(0);
    for(let z=0;z<waves.length;z++){
      const a=waves[z];
      const kx=a.x*step*sx,ky=a.y*step*sy;
      const q=cos(kx),r=sin(kx);
      const phase=a.p+t*a.f*1.24 - pad*(kx+ky);
      const amp=a.amp*(1.0+.24*sin(a.p*8+t*.65));
      const len=amp/Math.hypot(a.x,a.y*stretch);
      const u=len*a.x/sx,v=len*a.y*stretch*stretch/sy;
      for(let j=0,i=0;j<rows;j++){
        let co=cos(phase+ky*j),si=sin(phase+ky*j);
        for(let k=0;k<cols;k++,i++){
          disx[i]+=u*co;disy[i]+=v*co;
          const f=co*q-si*r;si=si*q+co*r;co=f;
        }
      }
    }
    // Refract the *same* rays away from a gesture, across its path.
    // The drop displaces the field radially about the foot of the glass.
    if(shock>0||trail.length){
      const end=trail.length,start=max(0,end-5);
      const tail=trail[start],head=trail[end-1];
      const angle=head?Math.atan2(head.y-tail.y,head.x-tail.x):0;
      const ax=cos(angle),ay=sin(angle);
      for(let j=0,i=0;j<rows;j++){
        const y=T+sy*step*(j-pad);
        for(let k=0;k<cols;k++,i++){
          const x=L+sx*step*(k-pad);
          let u=0,v=0;
          if(shock){
            u=shock*(x-cx+disx[i]*sx)*.116;
            v=shock*(y-cy+disy[i]*sy)*.46;
          }
          let tx=0,ty=0;
          for(let n=end-1;n>=start;n--){
            const b=trail[n],dx=x-b.x,dy=y-b.y;
            if(dx*dx+dy*dy>65000)continue;
            const len=dx*ax+dy*ay,wid=-dx*ay+dy*ax;
            const f=b.k*exp(-len*len*.000055-wid*wid*.000223);
            tx+=f*len*.44;
            ty+=f*wid*1.5;
          }
          const strength=1/Math.sqrt(1+.00029*(tx*tx+ty*ty));
          disx[i]+=(u+(ax*tx-ay*ty)*strength)/sx;
          disy[i]+=(v+(ay*tx+ax*ty)*strength)/sy;
        }
      }
    }
    // Interpolate the surface slopes. Distribute a ray over its four
    // nearest receivers to keep very thin caustic lines moving smoothly.
    light.fill(0);
    for(let j=0;j<rows-1;j++){
      for(let y=0;y<step;y++){
        const v=y/step,offY=(j-pad)*step+y;
        let ax=0,ay=0;
        for(let k=0,i=j*cols;k<cols;k++,i++){
          const bx=disx[i]+v*(disx[i+cols]-disx[i]);
          const by=disy[i]+v*(disy[i+cols]-disy[i]);
          if(k>0){
            let u=(k-pad-1)*step+ax,v0=offY+ay;
            const dx=1+(bx-ax)/step,dy=(by-ay)/step;
            for(let x=0;x<step;x++,u+=dx,v0+=dy){
              if(u<0||u>=gx-1||v0<0||v0>=gy-1)continue;
              const p=u|0,q=v0|0,r=u-p,s=v0-q,idx=p+gx*q;
              light[idx]+=(1-r)*(1-s);light[idx+1]+=r*(1-s);
              light[idx+gx]+=(1-r)*s;light[idx+gx+1]+=r*s;
            }
          }
          ax=bx;ay=by;
        }
      }
    }
    // Finite solar disc, mild chromatic dispersion at the defocused edges.
    const pix=dest.data;
    for(let i=2;i<gx*gy-2;i++)blur[i]=(light[i-2]+4*light[i-1]+6*light[i]+4*light[i+1]+light[i+2])*0.0625;
    for(let i=3*gx;i<gx*gy;i++){
      const l=blur[i-gx],r=blur[i+gx];
      const d=(l+1.65*blur[i]+r)*.2739726*(1+shock*.45);
      const b=blur[i-4]+blur[i+4]+blur[i-3*gx]+blur[i+3*gx];
      const j=i*4,col=max(-29,min(29,(r-l)*8));
      const c=sat((d-.49)*.412+.043*b);
      pix[j]=50+c*229+col;
      pix[j+1]=136+c*120;
      pix[j+2]=137+c*100-col;
      pix[j+3]=mask[i]*(1+.5*shock)*(83+169*sat((d-1.6)*.245+.0175*b));
    }
    ctx.putImageData(dest,0,0);
    g.drawImage(canvas,L,T,W,H);
  };
}

  function compose(cfg,desk,spring,atlas) {
    const m=cfg===mobile,{w,h,letters,base:[cx,cy],glass:[gx,gy,gr,gb],leaf:[lx,ly,lr,lb],
      bell:[bx,by,br,bs],wet:[wx,wy],stamp,scope,paths}=cfg;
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
    const gw=gr-gx,gh=gb-gy,lw=lr-lx,lh=lb-ly,scale=gw/632, tau=2*PI;
    const [left,top,right,bottom,aw,ah]=cfg.wall;
    const seed=rng(217212);
    let taps=[],trail=[],loose=[],serial=0;
    const shed=letters.map(()=>-Infinity);
    const warm=glow([[0,'#fffdec'],[.33,'#ffecaaad'],[1,'#ffde8b00']]);
    const shine=glow([[0,'#fff'],[.2,'#fffbeffb'],[.47,'#ffefa57a'],[1,'#ffe08200']]);
    const pool=glow([[0,'#17b0c6'],[.46,'#28999e8c'],[1,'#44cdde00']]);
    const opal=glow([[0,'#ffffff'],[.28,'#f2fff9db'],[.51,'#7de6e995'],[1,'#93e3ee00']]);
    const deep=glow([[0,'#237385ce'],[.48,'#08678672'],[1,'#33677c00']]);
    function isolated(x,y,width,height) {
      const g=surface(width,height);
      g.drawImage(spring,x,y,width,height,0,0,width,height);
      return g.canvas;
    }
    const crystal=isolated(0,0,gw,gh);

    const table=add();table.drawImage(desk,0,0);
    // Displace the reflected light alone, never the ink or the solid objects.
    const wallLight=add(left,0,w-left,bottom,.64);
    const y0=cy-(m?188:60);
    const waterLight=add(0,y0,w,h-y0,.79);waterLight.translate(0,-y0);
    const caustic=makeCaustic(w,h,cx,cy,m);
    const glass=add(gx-18,gy-16,gw+36,gh+32);glass.translate(18-gx,16-gy);
    const pad=100;
    const plant=add(lx-pad,ly-pad,lw+2*pad,lh+2*pad);
    const foreground=add();
    // Occlusion is a single stationary plate. Fine edges and contact shadows
    // cannot accumulate a second residual silhouette as the light changes.
    mask(foreground,'contact','source-over');
    for(const name of ['book','scope','pen','type'])mask(foreground,name,'source-over');
    foreground.globalCompositeOperation='source-in';foreground.drawImage(desk,0,0);
    foreground.globalCompositeOperation='source-over';
    const air=add();
    const windowLight=(t,hit,open)=>{
      const g=wallLight, width=w-left;
      const sx=g.canvas.width/width,sy=g.canvas.height/bottom;
      g.clearRect(0,0,width,bottom);
      const shift=y=>open*(25*sin(1.43*t+.012*y)+17*sin(2.03*t-.018*y)+11*cos(.9*t-y*.023)+hit*28);
      g.save();
      // Extra margin on the side facing the window keeps the outside edge covered.
      const pitch=22,height=g.canvas.height;
      let a=shift(0)*sx;
      for(let y=0;y<height;y+=pitch){
        const b=min(y+pitch,height),z=shift(b/sy)*sx;
        g.setTransform(1,0,(z-a)/(b-y),1,a-y*(z-a)/(b-y),0);
        g.drawImage(spring,0,spring.height-ah+y*ah/height,aw,(b-y)*ah/height,0,y,(width+open*76)*sx,b-y);
        a=z;
      }
      g.setTransform(sx,0,0,sy,0,0);
      g.globalCompositeOperation='source-atop';
      spot(g,pool,width*.8+130*cos(t*1.54),147+100*sin(t),380,247,open*(.21+.07*sin(2*t)));
      spot(g,warm,width*.63+150*sin(t*1.43+.8),82+54*sin(t*1.91),330,130,open*(.51+.17*sin(2*t)));
      // The wall only receives a faint, distant reflection.
      g.globalCompositeOperation='destination-in';g.globalAlpha=.42;g.fillStyle='#000';
      g.fillRect(-9,-9,width+18,bottom+18);
      g.restore();
    };
    function crest(u) {return u>0?ease(u/.15)*exp(-1.68*u):0;}
    const autocycle=6.7;
    function motion(t) {
      const open=ease(t/.43);
      // Petiole and blade follow a delayed gust. The foot is anchored at
      // the same point used for the surface and refracted stem.
      const touches=taps.filter(p=>p.kind==='leaf'&&t-p.t<2.7).slice(-3);
      const knocks=taps.filter(p=>p.kind==='glass'&&t-p.t<2.7).slice(-3);
      const falls=[mod(t-1.36,autocycle)];
      for(const p of touches)falls.push(t-p.t-.46);
      let hit=0,push=0,lift=0,flex=0;
      for(const u of falls) {
        if(u>=0&&u<2.4) {
          hit+=crest(u)*.94;push+=sin(12*u)*exp(-2.6*u)*.71;
        }
      }
      for(const p of knocks){
        const u=t-p.t;
        hit+=1.41*crest(u);push+=1.76*sin(8*u)*exp(-1.95*u);lift+=ease(u/.08)*ease(1-u/1.37);
      }
      for(const p of touches){
        const u=t-p.t;
        flex+=(p.x<wx?-1:1)*sin(7.5*u)*exp(-1.92*u);
      }
      hit=clamp(hit);push=Math.tanh(push);flex=Math.tanh(flex*1.6);
      let brush=0;
      for(const p of trail)if(p.y<wy&&p.x>lx-42&&p.x<lr+40)
        brush+=p.k*p.vx;
      const bow=Math.tanh(brush*.31);
      const gust=(s)=>open*(.77*sin(2.49*s-.28)+.38*sin(3.87*s+.41)+.27*sin(1.28*s+.3));
      function bend(y) {
        const q=clamp((wy-y)/(wy-ly)),delay=t-.38*q;
        return q*(.65+.35*q)*(gw*.135*gust(delay)+(m?52:77)*flex+25*bow);
      }
      const yaw=gust(t-.39)*.084+.153*flex;
      const pin=wetHeight(wx);
      function wetHeight(x){
        const u=(x-wx)/gw;
        return open*(3.95*sin(u*5.1+3.87*t)+1.94*sin(8.5*u-4.66*t))*gw/275+push*(21*sin(5.1*u+.34)+7);
      }
      function pos(x,y){
        return [x+bend(y),y+pin+(x+bend(y)-wx)*yaw];
      }
      return {open,push,lift:clamp(lift),hit,falls,knocks,touches,flex,bend,pin,yaw,pos,wetHeight};
    }
    const sway=surface(lw+2*pad,lh);
    function leaves(t,f,budget){
      const g=plant,l=lx-pad,u=ly-pad;
      g.resetTransform();g.clearRect(0,0,g.canvas.width,g.canvas.height);
      // Integer row boundaries meet on the same scanline. A second affine
      // pass tilts the blades without seams. No readback from the page.
      sway.resetTransform();sway.clearRect(0,0,sway.canvas.width,lh);
      const [row,sw,sh]=cfg.masks.veins;
      const through=f.open*(.5+.5*sin(2.72*t-1.61));
      const transmit=.72*through*through+.18*abs(f.flex);
      const step=budget>.7?(m?25:19):35;
      let a=f.bend(ly);
      for(let y=0;y<lh;y+=step){
        const end=min(y+step,lh),b=f.bend(ly+end),k=(b-a)/(end-y);
        sway.setTransform(1,0,k,1,pad+a-k*y,0);
        sway.drawImage(spring,gw+8,y,lw,end-y,0,y,lw,end-y);
        if(transmit>.025) {
          sway.globalAlpha=transmit;
          sway.drawImage(atlas,0,row+sh*y/lh,sw,sh*(end-y)/lh,0,y,lw,end-y);
          sway.globalAlpha=1;
        }
        a=b;
      }
      g.setTransform(1,f.yaw,0,1,0,pad+f.pin+(l-wx)*f.yaw);
      g.drawImage(sway.canvas,0,0);
      g.resetTransform();g.translate(-l,-u);
      g.globalCompositeOperation='source-atop';
      const glowX=lw*(.5+.51*sin(2.35*t));
      spot(g,shine,lx+glowX,ly+.29*lh,.48*lw,.69*lh,through*.37);
      spot(g,warm,lx+lw-glowX*.86,ly+.74*lh,.39*lw,.48*lh,(1-through)*.33*f.open);
      if(f.touches.length) {
        const p=f.touches.at(-1),age=t-p.t;
        spot(g,warm,p.x+f.bend(p.y),p.y,172,134,.77*ease(age/.08)*ease(1-age/1.22));
      }
      g.globalCompositeOperation='source-over';
      // Each drop accelerates to the water surface. Keep the pendant bead
      // attached to the moving leaf until detachment.
      const fallTime=.342;
      for(let j=0;j<f.falls.length;j++){
        let age=f.falls[j];
        if(j===0&&age>autocycle-2.4)age-=autocycle;
        if(age>=0||age< -2.4)continue;
        const v=clamp(1+age/fallTime),r=gw*(j?.037:.031)*ease((age+2.4)/1.64);
        const [x,y]=f.pos(...cfg.drip);
        const dx=x+(v*(wx-x)*.19);
        const dy=y+r*.76+(wy+f.wetHeight(dx)-y-r*.76)*v*v;
        const a=r*(1-.26*sin(PI*v)),b=r*(1.09+.42*sin(PI*v));
        if(a>.1)g.drawImage(spring,spring.width-44,spring.height-45,42,43,dx-a,dy-b,2*a,2*b);
      }
    }
    // Specular core, refracted shadow and a warm secondary reflection at the
    // foot of a bead. One raster shared by falling drops and microbubbles.
    const jewel=surface(72,72);
    jewel.beginPath();jewel.arc(36,36,32,0,tau);
    jewel.fillStyle=ramp(jewel.createLinearGradient(12,9,56,65),[
      [0,'#fcfffee8'],[.12,'#78aeafa0'],[.22,'#226778be'],[.44,'#4f969962'],
      [.61,'#ffefc556'],[.78,'#fffbe7ee'],[.92,'#135565c6'],[1,'#fffde7ee']]);
    jewel.fill();jewel.lineWidth=2;jewel.strokeStyle='#3669749a';jewel.stroke();
    spot(jewel,shine,48,17,13,11,1);spot(jewel,shine,23,52,14,6,1);
    jewel.fillStyle='#fff';jewel.beginPath();jewel.ellipse(46,16,7,4,.6,0,tau);jewel.fill();
    const bead=(g,x,y,rx,ry,a=1)=>spot(g,jewel.canvas,x,y,rx*1.11,ry*1.11,a);
    const refract=surface(gw,gh),rim=surface(gw,gh);
    // Reapply the stationary near rim over the moving surface. The transparent
    // lip and the waterline are different ellipses in the photograph.
    const band=surface(gw,gh);
    band.drawImage(crystal,0,0);
    band.globalCompositeOperation='destination-in';
    band.lineWidth=22*scale;band.beginPath();band.ellipse(gw/2,137*scale,303*scale,138*scale,0,.12,PI-.12);
    band.stroke();
    const dropoff=surface(gw,gh);
    dropoff.fillStyle=ramp(dropoff.createLinearGradient(0,0,gw,0),
      [[0,'#0000'],[.065,'#0000'],[.135,'#000'],[.865,'#000'],[.935,'#0000'],[1,'#0000']]);
    dropoff.fillRect(0,0,gw,gh);
    dropoff.globalCompositeOperation='destination-in';
    dropoff.fillStyle=ramp(dropoff.createLinearGradient(0,0,0,gh),
      [[0,'#0000'],[.085,'#0000'],[.16,'#000'],[.7,'#000'],[.82,'#0000'],[1,'#0000']]);
    dropoff.fillRect(0,0,gw,gh);
    rim.drawImage(crystal,0,0);
    rim.globalCompositeOperation='destination-out';rim.drawImage(dropoff.canvas,0,0);
    const fizz=Array.from({length:43},()=>({x:(seed()-.52)*gw*.65,y:seed(),r:1.4+seed()*2.35,s:.29+seed()*.38}));
    // A narrow crest deflects light to either side. Vary the focal distance
    // and the sun-facing slope around its circumference, leaving gaps in
    // both reflections. Render this radial profile once, in water space.
    function reflectionBand() {
      const g=surface(248,248),data=g.createImageData(248,248),p=data.data;
      for(let y=-124,j=0;y<124;y++)for(let x=-124;x<124;x++,j+=4){
        const r=hypot(x,y)*1.59677;
        if(r<109||r>197)continue;
        const u=Math.atan2(y,x);
        const side=cos(u+.55);
        const d=r-157-4*sin(3*u+.6)-2.7*sin(5*u)-1.3*sin(10*u-.4);
        const lens=.57+.30*sin(3*u+2)+.11*cos(7*u-.61)+.11*sin(14*u);
        const k=d/(.82+.43*cos(2*u+1.5)+.17*sin(5*u));
        const focus=exp(-k*k*.028)+.24*exp(-k*k*.0024);
        const shadow=exp(-((k-9*side)**2)*.0078)+.16*exp(-((k+16*side)**2)*.008);
        const v=clamp(focus*1.44);
        p[j]=27+v*231;p[j+1]=127+v*134;p[j+2]=140+v*103;
        p[j+3]=clamp(lens+.07)*min(255,focus*249+shadow*159);
      }
      g.putImageData(data,0,0);
      return g.canvas;
    }
    const halo=reflectionBand();
    function wave(g,x,y,r,squash,a,small=false) {
      if(a<.008||r<1)return;
      g.save();g.translate(x,y);g.scale(1,squash);g.rotate(.52+.0039*r);
      spot(g,halo,0,0,1.26*r,1.26*r,a);
      g.rotate(1.67);
      spot(g,halo,0,0,.883*r,.883*r,a*(small?.81:.69));
      if(!small){g.rotate(2.32);spot(g,halo,0,0,.597*r,.597*r,a*.71);}
      g.restore();
    }
    function liquid(t,f,budget){
      const g=glass;
      g.clearRect(gx-18,gy-16,gw+36,gh+32);
      g.drawImage(spring,0,0,gw,gh,gx,gy,gw,gh);
      const amt=f.open;
      if(amt>0){
        // Bend the optical axis with depth, then change the water height
        // along the other axis. Continuous affine intervals share all edges.
        const dx=y=>{const q=y/gh;
          return ease((.81-q)/.34)*ease((q-.28)/.16)*
            (amt*(6.6*sin(t*3.8-q*11.1)+2.8*cos(t*2.04+q*15.4))+
            f.push*19*sin(6.9*q-1.56));};
        refract.resetTransform();refract.clearRect(0,0,gw,gh);
        const pitch=budget>.7?(m?25:18):31;
        let a=dx(0);
        for(let y=0;y<gh;y+=pitch){
          const end=min(y+pitch,gh),b=dx(end),k=(b-a)/(end-y);
          refract.setTransform(1,0,k,1,a-k*y,0);
          refract.drawImage(spring,0,y,gw,end-y,0,y,gw,end-y);
          a=b;
        }
        g.save();g.translate(gx,gy);g.beginPath();g.rect(gw*.082,gh*.112,gw*.836,gh*.689);g.clip();
        a=f.wetHeight(gx);
        for(let x=0;x<gw;x+=pitch){
          const end=min(x+pitch,gw),b=f.wetHeight(gx+end),k=(b-a)/(end-x);
          g.setTransform(1,k,0,1,18,16+a-k*x);
          g.drawImage(refract.canvas,x,0,end-x,gh,x,0,end-x,gh);a=b;
        }
        g.restore();
        g.drawImage(rim.canvas,gx,gy);
      }
      const rx=.422*gw,ry=.176*gw,surfaceY=wy+10*scale+f.pin;
      const k=f.lift;
      const quantity=min(fizz.length,(10+28*k)*budget);
      for(let i=0;i<quantity;i++) {
        const b=fizz[i],z=mod(b.y+t*b.s,1);
        const v=i<10?z:mod(b.y+max(0,t-f.knocks.at(-1).t)*(1.2+b.s),1);
        const x=wx+b.x+sin(t*3+i+v*4)*(4+f.lift*6);
        const yy=wy+ry*sqrt(max(0,1-(b.x/rx)**2))*.73+f.wetHeight(x);
        const y=yy+(1-v)*(gy+gh*.76-yy);
        const r=b.r*(1+.67*v)*(m?1.11:1);
        bead(g,x,y,r,r*.98,ease(v*6)*ease((1-v)*8)*(i<10?amt:k));
      }
      g.save();
      g.beginPath();g.ellipse(wx,surfaceY,rx,ry,0,0,tau);g.clip();
      for(let i=0;i<3;i++){
        const x=wx+.31*gw*cos(2.61*t+i*1.98);
        const y=surfaceY+.098*gw*sin(3.4*t+i*2.27);
        spot(g,opal,x,y,gw*.31,gw*.07,.57*amt);
        spot(g,shine,x-20,y,gw*.22,4,.82*amt);
      }
      for(const age of f.falls)if(age>=0&&age<1.21){
        const point=f.pos(...cfg.drip);
        wave(g,wx+(point[0]-wx)*.81,surfaceY,gw*age*.88,.41,ease(1-age/1.2),true);
      }
      for(const p of f.knocks){
        const age=t-p.t;
        wave(g,wx,surfaceY,gw*.77*age,.42,ease(1-age/.93),true);
      }
      g.restore();g.drawImage(band.canvas,gx,gy);
      // Warm highlights travel at the foot of the thick, fixed glass.
      spot(g,warm,wx+.26*gw*sin(2.8*t),gy+gh*.928,gw*.22,gh*.056,.54*amt);
      spot(g,opal,gx+gw*.108,gy+gh*(.7+.17*cos(t*2.28)),gw*.046,gh*.12,.54*amt);
      if(k>0){
        g.save();g.globalCompositeOperation='source-atop';
        const last=f.knocks.at(-1);
        spot(g,pool,last.x,last.y,gw*.5,gh*.39,k*.63);
        spot(g,shine,last.x,last.y,gw*.29,gh*.27,k*.74);
        const phase=6*(t-last.t);
        // Follow the meniscus with narrow coloured edge light. Keep the
        // outer glass and the thin far edge separate from the disturbance.
        for(let i=0;i<2;i++){
          const side=i?1:-1;
          spot(g,deep,wx+side*rx*.89,surfaceY,gw*.13,ry*1.4,.85*k);
          spot(g,opal,wx+side*rx*.94,surfaceY+14*sin(phase),gw*.07,ry*1.1,k);
          spot(g,shine,wx+side*rx*.89,surfaceY-7,gw*.046,ry*.43,k);
        }
        spot(g,halo,wx,surfaceY,gw*.55,gw*.222,k*.89);
        g.restore();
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
            g.fillStyle=gold?'#c25f00':'#2f9fb4';g.globalAlpha=a*(gold?.85:.8);g.fillRect(l,b,r-l,d-b);
            streak(g,l+(r-l)*(u*1.33+.1),b,max(24,(r-l)*.42),d-b,a*(gold?.99:.46));
            g.restore();
          }else{
            if(hit!==relevant[relevant.length-1])continue;
            const peak=.68*ease(u/.47)+.64*u-.19;
            if(name==='pen'){g.fillStyle='#b65a08';g.globalAlpha=.6*a;g.fillRect(x,y,W,H);g.globalAlpha=1;}
            streak(g,x+W*peak,y,W*(name==='pen'?.24:.46),H,1.14*a);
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
    const pulse=add(scope[0]-32,scope[1]-32,scope[2]-scope[0]+64,scope[3]-scope[1]+64);
    pulse.translate(32-scope[0],32-scope[1]);
    function measure(path){
      const arr=[];let length=0;
      for(let i=2;i<path.length;i+=2){
        const a=path[i-2],b=path[i-1],u=path[i]-a,v=path[i+1]-b;
        const l=hypot(u,v);if(l>0)arr.push({a,b,u,v,l,start:length});length+=l;
      }
      return {arr,length};
    }
    const [main,side,other]=paths.map(measure);
    function along(g,line,head,power) {
      for(const {a,b,u,v,l,start} of line.arr) {
        const tail=112;
        if(head<start||head-tail>start+l)continue;
        for(let z=max(0,Math.ceil((head-start-l)/7)*7);z<tail&&head-z>=start;z+=7){
          const t=(head-start-z)/l;
          const x=a+u*t,y=b+v*t,k=power*(1-z/tail);
          spot(g,opal,x,y,21,21,k*.64);spot(g,shine,x,y,11,11,k*.51);
        }
      }
    }
    function heart(t) {
      const g=pulse;
      g.clearRect(scope[0]-32,scope[1]-32,g.canvas.width,g.canvas.height);
      const q=mod(t-.53,3.54);
      const beat=(age)=>exp(-((age-.21)**2)/.014)+.75*exp(-((age-.607)**2)/.012);
      let level=beat(q)*.62,hit=0;
      const pressed=taps.filter(p=>p.kind==='scope'&&t-p.t<1.74).slice(-2);
      g.save();for(const p of pressed) {
        const age=t-p.t;
        level+=beat(age)*.95;
        hit=max(hit,ease(age/.06)*ease(1-age/1.21));
        for(let i=0;i<2;i++){
          const d=(age-.02-.36*i)*(main.length+side.length+110);
          const amp=i?.79:.98;
          if(d<=0)continue;
          along(g,main,d,amp);along(g,side,d-main.length,amp);along(g,other,d-main.length,amp);
        }
      }
      g.restore();if(pressed.length)mask(g,'scope','destination-in');
      if(level>.003||hit>.001){
        level=clamp(level);
        g.save();g.translate(bx,by);g.scale(1,bs/br);
        spot(g,deep,0,0,br*1.37,br*1.38,.66*hit);
        g.beginPath();g.arc(0,0,br*.904,0,tau);g.clip();
        g.rotate(-.52);
        const grad=ramp(g.createLinearGradient(-br,0,br,0),
          [[0,'#176481b0'],[.36,'#9dc8cd96'],[.59,'#fffff9'],[.72,'#fffdec'],[.92,'#73bcd6e0'],[1,'#2a7083bf']]);
        g.globalAlpha=clamp(.96*level+.39*hit);
        g.fillStyle=grad;g.fillRect(-br,-br,2*br,2*br);
        g.restore();
        spot(g,shine,bx+.42*br,by-.64*br,br*.56,br*.57,level);
        g.save();g.globalAlpha=clamp(.46*level+hit);
        g.beginPath();g.ellipse(bx,by,br*.86,bs*.86,0,0,tau);
        g.lineWidth=3+hit*4;g.strokeStyle=pressed.length?'#4d98a3ab':'#fffbe3';g.stroke();
        g.lineWidth=1.5;g.strokeStyle='#fffbe8';g.stroke();g.restore();
      }
    }
    function overLeaf(t,x,y) {
      if(x<lx-80||x>lr+70||y<ly-60||y>wy+14)return false;
      const f=motion(t);
      const v=y-f.pin-(x-wx)*f.yaw, u=x-f.bend(v);
      for(const [ax,ay,bx,by,r] of cfg.blades){
        if(segment(u,v,ax,ay,bx,by)<r)return true;
      }
      return false;
    }
    const aboveScope=(x,y)=>hypot((x-bx)/br,(y-by)/bs)<1.22||
      paths.some(path=>{
        for(let i=2;i<path.length;i+=2)
          if(segment(x,y,path[i-2],path[i-1],path[i],path[i+1])<(m?38:26))return true;
        return false;
      });
    function overGlass(x,y){
      const r=gw*.52;
      return abs(x-wx)<r && (y>gy+gh*.18||hypot((x-wx)/r,(y-gy-gh*.18)/(gh*.206))<1) &&
        (y<gb-gh*.21||hypot((x-wx)/r,(y-gb+gh*.21)/(gh*.225))<1);
    }
    function tap(t,x,y,requested){
      const letter=glyph(x,y);
      const kind=requested||(letter>=0?'letter':inside(x,y,cfg.spine)?'book':
        overLeaf(t,x,y)?'leaf':overGlass(x,y)?'glass':aboveScope(x,y)?'scope':
        segment(x,y,...cfg.tip)<(m?46:35)?'pen':'wall');
      const repeat=taps.some(p=>p.kind===kind&&p.letter===letter&&t-p.t<.21);
      if(kind==='letter')shed[letter]=t;
      const p={t,x,y,kind,letter,repeat};
      taps.push(p);if(taps.length>12)taps.shift();
      const count=kind==='wall'?6:kind==='scope'?4:kind==='glass'?12:kind==='leaf'?8:kind==='pen'?9:kind==='book'?11:18;
      scatter(p,repeat?5:count);
      return kind;
    }
    function brush(t,x,y,touch) {
      const p=trail.at(-1);
      if(p&&t-p.t<.022&&hypot(x-p.x,y-p.y)<13)return;
      const vx=p?Math.tanh((x-p.x)*.049):.6,vy=p?Math.tanh((y-p.y)*.042):.32;
      trail.push({t,x,y,vx,vy,k:1});
      if(trail.length>8)trail.shift();
      if(!p||t-p.t>.12||hypot(x-p.x,y-p.y)>(touch?30:51))scatter({kind:'sweep',x,y,t},3);
    }
    function scatter(p,count) {
      const random=rng(++serial*9377+34+floor(p.x+p.y*11));
      const text=p.kind==='letter', tiny=p.kind==='sweep',edge=cfg.edges[p.letter];
      for(let i=0;i<count;i++){
        let {x,y,t}=p;
        const dust=i%3===1||i%5===4;
        if(text) {
          const j=2*(floor(random()*edge.length/2));
          x=letters[p.letter][0]+edge[j];y=letters[p.letter][1]+edge[j+1];
        }
        const energy=tiny?.49:p.kind==='scope'?.6:1;
        const vy=(90+random()*402)*energy;
        const vx=(random()-.5)*(text?563:680)*energy;
        const r=energy*(dust?2.3+random()*3.1:3.4+random()*6.5);
        loose.push({x,y,t:t+.087*random(),r,vx,vy,dust,ttl:.64+.77*random()});
      }
      if(loose.length>78)loose.splice(0,loose.length-78);
    }
    const airDrops=Array.from({length:13},(_,i)=>({
      x:(m?46:479)+seed()*(m?986:1553),y:(m?842:707)-seed()*(m?95:50),
      seed:seed(),r:(3.3+5.3*seed())*(m?1.14:1),speed:.135+.12*seed(),
      range:225+seed()*(m?597:395)
    }));
    function offText(x,y,pad){
      for(let i=0;i<letters.length;i++) {
        const [l,b,r,d]=letters[i];
        if(x>l-pad&&x<r+pad&&y>b-pad&&y<d+pad+(i>=14?25:0))return false;
      }
      return true;
    }
    const clearFoil=(x,y,r)=>x<stamp[0]-r||x>stamp[2]+r||y<stamp[1]-r||y>stamp[3]+r;
    function droplets(t,f,budget){
      const g=air;g.clearRect(0,0,w,h);
      for(let i=0;i<airDrops.length*budget;i++){
        const d=airDrops[i],q=mod(t*d.speed+d.seed,1);
        const x=d.x+39*sin(q*6.3+d.seed*8),y=d.y-d.range*q;
        const r=d.r*(.77+.28*sin(t*1.78+i));
        if(!offText(x,y,27)||!clearFoil(x,y,r*3)||inside(x,y,cfg.spine)||overGlass(x,y))continue;
        const a=ease((q-.15)/.24)*ease((1-q)/.19)*.75*f.open;
        bead(g,x,y,r*.91,r*1.04,a);
      }
      // Impulses use uneven reflected wave fronts on the wall and tabletop.
      for(const p of taps) {
        const u=t-p.t,light=ease(u/.065)*ease(1-u/1.19);
        if(!light||u<0)continue;
        const {x,y,kind}=p;
        if(kind==='wall'){
          const desk=y>(m?713:489);
          const squash=desk?.49:.82;
          wave(g,x,y,20+u*205,squash,light,false);
          spot(g,pool,x-26*u,y,112,86*squash,.32*light);
          spot(g,opal,x+15*u,y-4,62,49*squash,.7*light);
        }else if(kind==='pen'||kind==='book'){
          spot(g,pool,x,y,121,92,.36*light);
          spot(g,shine,x,y,70,64,(kind==='book'?.38:.7)*light);
          if(kind==='book'){
            g.save();g.translate(x,y);g.rotate(-.52);
            spot(g,warm,0,0,12+u*19,154,.65*light);
            g.restore();
          }
        }else if(kind==='scope'||kind==='leaf'){
          spot(g,kind==='leaf'?warm:opal,x,y,68,65,.61*light);
        }
      }
      for(const p of trail){
        if(!clearFoil(p.x,p.y,36))continue;
        spot(g,opal,p.x,p.y,75,47,.24*p.k);
      }
      loose=loose.filter(p=>t-p.t<p.ttl);
      for(let i=loose.length-1;i>=max(0,loose.length-78*budget);i--){
        const p=loose[i],q=(t-p.t)/p.ttl,u=t-p.t;
        if(q<0)continue;
        const v=(1-exp(-1.27*u))*.787;
        const x=p.x+p.vx*v,y=p.y-p.vy*v+(p.dust?119:370)*u*u;
        const r=p.r*(1-.46*q),a=ease((1-q)*1.68);
        if(!clearFoil(x,y,r*2))continue;
        if(p.dust){
          spot(g,warm,x,y,r*2.5,r*2.5,a*.7);
          g.fillStyle='#d7ae66';g.globalAlpha=a;g.beginPath();g.arc(x,y,r*.65,0,tau);g.fill();g.globalAlpha=1;
          spot(g,shine,x+1,y-1,r*.97,r*.95,a);
        }else{
          bead(g,x,y,r,r*(1+.19*abs(q-.5)),a);
          if(r>6)spot(g,shine,x+r*.41,y-r*.43,r*.97,r*.81,a);
        }
      }
      if(taps.length||trail.length||loose.length)mask(g,'type');
    }
    function clear(){taps=[];trail=[];loose=[];serial=0;shed.fill(-Infinity);}
    function draw(t,budget=1) {
      taps=taps.filter(p=>t-p.t<3.2);
      trail=trail.filter(p=>t-p.t<.78);
      for(const p of trail)p.k=ease(1-(t-p.t)/.78);
      const f=motion(t);
      windowLight(t,f.hit,f.open);
      waterLight.clearRect(0,y0,w,h-y0);
      caustic(waterLight,t,budget,f.hit,trail);
      const load=budget*(1-.28*ease((taps.length-4)/6));
      liquid(t,f,load);leaves(t,f,load);
      droplets(t,f,load);heart(t);glints(t);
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
      const plates=await Promise.all(['desk-'+k+'.avif','spring-'+k+'.webp','mattes-'+k+'.webp'].map(load));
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?mobile:pc).bud,'leaf');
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
