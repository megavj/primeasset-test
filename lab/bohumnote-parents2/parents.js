/* 보험노트 | 어버이날 실사 · 오후의 카네이션 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"H":724,"cover":"M1372 580L1564 273Q1570 265 1586 266L1866 295L1870 293L1885 295L1887 298L1908 300Q1932 303 1926 321L1828 611Q1823 630 1791 627L1765 624L1764 627L1743 625L1743 622L1384 582Q1376 581 1372 585Z","volume":"M1365 583L1564 271Q1571 264 1590 266L1912 299Q1930 301 1928 320L1932 361L1832 663Q1827 685 1781 679L1390 635Q1365 634 1365 609Z","cloth":"M0 0H2172V260L2086 278L2074 281Q2034 272 1997 281L1985 290L1984 300L1927 315Q1928 303 1909 300L1886 298L1885 295L1870 293L1867 295L1585 266Q1570 265 1564 274L1392 542C1218 597 1164 646 1164 724H0Z","glass":"M1985 293Q1986 280 2030 279Q2076 279 2077 299L2064 313L2064 331Q2093 341 2094 367L2095 445Q2096 476 2036 476Q1967 475 1967 441L1966 365Q1965 341 1996 328L1996 309Q1986 308 1985 293Z","buds":[[2062,140,78,60,2034,301,2048,219,1978,71,167,151],[1952,198,66,58,2014,299,1993,253,1882,131,140,141],[2075,253,64,51,2046,301,2051,283,2006,195,139,117]],"rim":[2030,377,62,15],"table":[1152,246],"fix":[1970,251,187,60],"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"line":[711,495,1200,506],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"foil":[1544,341,0,295,303,105],"flowers":[[311,295,167,151],[486,295,140,141],[634,295,139,117]],"strips":[781,295,60,92],"back":[849,295,187,60],"air":[0,454,444,148]};
const mobile={"w":1122,"h":1192,"H":960,"cover":"M74 985L364 518Q371 504 393 508L714 564L717 562L736 566L737 569L762 573Q786 578 780 599L613 1059Q607 1085 573 1080L541 1074L540 1078L516 1074L516 1069L88 985Q80 983 74 990Z","volume":"M68 987L362 517Q372 504 394 508L766 572Q787 577 781 599L784 648L624 1111Q619 1143 563 1135L90 1042Q67 1039 68 987Z","cloth":"M0 0H1122V452C875 450 658 474 480 523L393 508Q372 505 364 518L341 554C151 629 13 765 0 955Z","glass":"M856 553Q856 527 915 527Q973 527 973 552Q974 572 959 579L959 603Q991 617 991 657L988 753Q985 801 915 801Q821 799 825 740L828 646Q831 613 867 600L867 576Q853 570 856 553Z","buds":[[972,335,110,82,917,573,945,448,854,239,232,215],[805,414,85,80,888,569,856,505,712,326,187,195],[982,494,89,73,935,572,946,550,887,414,190,165]],"rim":[909,667,79,26],"table":[0,440],"fix":[700,437,390,142],"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"line":[40,442,575,451],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"foil":[288,640,0,410,377,178],"flowers":[[385,410,232,215],[0,633,187,195],[195,633,190,165]],"strips":[393,633,60,92],"back":[0,836,390,142],"air":[398,836,282,240]};
// Coordinates stay in the space of the approved still throughout.
function compose(c,photo,detail,sample=detail,stage=null){
  const {w,h,H,ink,line,letters,parts,foil,buds,air:[ux,uy,U,V],rim:[cx,cy,r,ry]}=c;
  const m=h>w,[ix,iy,iw,ih]=ink,[fx,fy,fs,ft,fw,fh]=foil;
  const {min,max,floor,ceil,round,sin,cos,PI,abs,hypot,exp,sqrt,tanh}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const cover=new Path2D(c.cover),book=new Path2D(c.volume),glass=new Path2D(c.glass),cloth=new Path2D(c.cloth);
  function surface(width,height,read=false){
    const el=document.createElement('canvas');el.width=width;el.height=height;
    return el.getContext('2d',read?{willReadFrequently:true}:undefined);
  }
  const layers=[];
  function layer(x,y,W,B,nx=W,ny=B){
    const a=surface(nx,ny),s=a.canvas.style;
    s.left=x*100/w+'%';s.top=y*100/h+'%';s.width=W*100/w+'%';s.height=B*100/h+'%';
    layers.push(a.canvas);return a;
  }
  function cut([s,t,W,B],x,y,color){
    const a=surface(W,B);a.drawImage(detail,s,t,W,B,0,0,W,B);
    // The source photo already carries antialiasing on the lettering.
    // Keep that edge colour instead of applying its coverage twice.
    if(!color&&W===iw)for(let i=0;i<6;i++)a.drawImage(detail,s,t,W,B,0,0,W,B);
    a.globalCompositeOperation='source-in';
    if(color){a.fillStyle=color;a.fillRect(0,0,W,B);}
    else a.drawImage(photo,x,y,W,B,0,0,W,B);
    return a.canvas;
  }
  const veil=layer(0,0,w,H,U,V),g=layer(0,0,w,h);
  const original=cut([0,0,iw,ih],ix,iy),black=cut([0,0,iw,ih],ix,iy,'#000105'),
        ochre=cut([0,0,iw,ih],ix,iy,'#350f02');
  g.drawImage(photo,0,0);g.drawImage(detail,...c.back,...c.fix);
  g.globalCompositeOperation='destination-out';
  // The table edge behind the bottle is outside the camera's focus.
  g.save();g.clip(new Path2D(m?'M0 0H1122V418H692V1192H0Z':'M0 0H2172V225H1932V724H0Z'));
  g.fill(cloth);g.restore();
  g.save();g.beginPath();g.rect(m?692:1932,m?418:225,472,220);g.clip();
  g.filter=m?'blur(1.9px)':'blur(4px)';g.fill(cloth);g.restore();
  g.globalCompositeOperation='source-over';g.drawImage(original,ix,iy);
  const inside=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  function hit(t,x,y){
    for(let i=letters.length-1;i>=0;i--)
      if((parts[i]||[letters[i]]).some(b=>inside(x,y,b)))return {kind:'letter',i};
    if(inside(x,y,line,6))return {kind:'letter',i:20};
    if(g.isPointInPath(book,x,y))return {kind:'book'};
    if(x>buds[1][8]-67&&y<buds[0][5]+19){
      const f=air(t);
      let best=1.21,pick=-1;
      for(let i=2;i>=0;i--){
        const [a,b,rx,ry,px,py]=buds[i],p=pose(f,i);
        const dx=x-a-p.x,dy=y-b-p.y;
        const d=hypot(dx/rx,dy/ry);
        if(d<best){pick=i;best=d;}
        const s=clip((py-y)/(py-b-p.y));
        if(s>0&&s<.84&&abs(px+s*(a+p.x-px)-x)<(m?15:10)&&best>1){pick=i;best=1;}
      }
      if(pick>=0)return {kind:'flower',i:pick};
    }
    if(g.isPointInPath(glass,x,y))return {kind:'vase'};
    return {kind:g.isPointInPath(cloth,x,y)?'curtain':'table'};
  }
  const events=[],trail=[];
  let prev=null;
  function clear(){events.length=trail.length=0;prev=null;}
  function tap(t,x,y){
    const e={...hit(t,x,y),t,x,y};
    if(events.length>=30)events.shift();
    events.push(e);
    return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.42)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1.2)return;
    const mag=clip(l/max(.017,t-last.t)/1480,.04,1)*(touch?1.45:1);
    if(trail.length>=20)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
  }
  // Irregular gust arrival, strength, attack and decay. No repeating frame bank.
  const hash=k=>{const v=sin(17.12+k*79.156)*6412.23;return v-floor(v);};
  const start=k=>k*6.35+(k?(hash(k+31)-.5)*2.04:0);
  function wind(t){
    let k=floor(t/6.35);
    if(start(k)>t)--k;else if(start(k+1)<=t)++k;
    const a=t-start(k),duration=3.57+.58*hash(k+3);
    const p=(k?.72+.4*hash(k+6):1)*ease(a/(.8+.27*hash(k)))*(1-ease((a-1.05)/(duration-1.05)));
    const phase=t+.44*(k+ease(a/duration));
    return {p,phase,a};
  }
  function air(t){
    const {p,phase,a}=wind(t),rise=ease(t/.61);
    const f={p,t,phase,a,rise,dx:0,dy:0,gust:0,table:0,book:0,flash:0,vase:0,tilt:0,from:w*.46,level:H*.41,
      tx:cx,ty:cy,press:[0,0,0],after:[0,0,0],tuck:[0,0,0],type:[]};
    for(let j=trail.length-1;j>=0;j--){
      const e=trail[j],age=t-e.t;
      if(age>1.65){trail.splice(j,1);continue;}
      const amt=.44*ease(age/.14)*exp(-age*3.5);
      f.dx+=amt*e.u;f.dy+=amt*e.v;
      if(j===trail.length-1){f.from=e.x;f.level=e.y;}
    }
    f.dx=tanh(f.dx);f.dy=tanh(f.dy);
    for(let j=events.length-1;j>=0;j--){
      const e=events[j],age=t-e.t,{kind,i}=e;
      if(age<0)continue;
      if(age>4.25){events.splice(j,1);continue;}
      const s=age/(m?1.1:1),hold=ease(s/.14)*(1-ease((s-.36)/.83));
      const swell=ease(s/.33)*(1-ease((s-.44)/1.94));
      if(kind==='letter'&&hold)f.type.push([i,hold]);
      if(kind==='book'&&hold>f.book){f.book=hold;f.flash=s;}
      if(kind==='curtain'&&swell>f.gust){f.gust=swell;f.from=e.x;f.level=e.y;}
      if(kind==='table'&&swell>f.table){f.table=swell;f.tx=e.x;f.ty=e.y;}
      if(kind==='vase'){
        f.tilt+=sin(6.53*s)*exp(-max(0,s-.26)*1.13)*(1-ease((s-1.45)/1.35));
        f.vase=max(f.vase,swell);
      }
      if(kind==='flower'){
        // The leading petals compress, the stem bows and rebounds. The inner
        // whorl takes a little longer to catch up with the outside petals.
        const nod=u=>u<=0?0:sin(u*(5.42+i*.16))*exp(-.79*max(0,u-.27))*(1-ease((u-2.22)/1.31));
        f.tuck[i]=max(f.tuck[i],ease(age/.2)*(1-ease((age-.29)/.39)));
        f.press[i]+=nod(age);
        f.after[i]+=nod(age-.132);
      }
    }
    f.tilt=tanh(f.tilt*1.23);
    f.flow=rise*(.47*sin(1.64*phase+.28*sin(.81*t))+.24*sin(1.11*t-.53)
         +.11*sin(2.21*t+.84)+p*(.64*cos(2.35*(a-.86))+.14*sin(a*3.6)));
    f.shift=.42*f.dx+.22*f.dy+.29*f.table+.49*f.gust;
    return f;
  }

  // Transport the shallow-focus photograph in material coordinates. Each
  // fold catches a different part of the window as its normal turns. Compute
  // the field at knots, interpolate it across the threads, then sample RGB.
  const raw=surface(U,V,true);
  raw.drawImage(sample,sample===detail?ux:0,sample===detail?uy:0,U,V,0,0,U,V);
  const textile=raw.getImageData(0,0,U,V).data;
  const curtainImage=veil.createImageData(U,V),pixels=curtainImage.data;
  const dx=new Float32Array(2*U+64),dy=new Float32Array(dx.length),shine=new Float32Array(dx.length);
  function billow(f,q){
    const {t,phase,p,flow,level,from,gust,rise}=f,S=q<.72?16:9,step=q<.72?2:1;
    const lift=flow+.24*f.table+.23*f.dx+.12*f.dy;
    const side=from>.83*w?-1:1, reach=m?300:410;
    const knot=(j,b)=>{
      const y=j/V,Y=y*H,weight=.29+.65*sin(y*1.97)+.09*y;
      const surge=(m?61:77)*lift*weight;
      const scroll=phase*1.43-y*1.6;
      const dist=(Y-level)/(m?488:437);
      for(let i=0;i<U+S;i+=S){
        const u=i/U,X=u*w;
        const pull=(X-from)/reach;
        const touch=1/(1+pull*pull*1.71+dist*dist*1.05);
        const n=sin(X*.0079-scroll+.26*sin(X*.014+1.25*y));
        const edge=.15+.85*ease(min(u,1-u)*9);
        const push=touch*((m?149:153)*gust*side+49*f.dx+27*f.dy);
        const d=(surge*(1+.19*n)+weight*rise*(15+11*p)*n+push)*edge;
        const pos=(X-d)*.015+.42*sin(X*.022+y*1.44)+.23*y;
        const inclination=sin(pos+.38*sin(.96*phase-y));
        const slide=sin(pos*.55-scroll+y*.61);
        const amp=rise*(.46+.36*p)*weight;
        const shade=(12*inclination*lift+(10*slide-4)*amp
                +touch*(gust*(m?43:31)+abs(f.dx)*11+abs(f.dy)*6)*(inclination-.48));
        const k=b+i;
        dx[k]=-d*U/w;
        dy[k]=(lift*(m?18:21)*(1+.37*n)*weight+push*.21+4.2*amp*slide)*V/H;
        shine[k]=shade*(m?1.11:1)*(.86+.14*cos(y*2+u*3));
      }
    };
    let A=0,B=U+24;
    knot(0,A);
    for(let v=0;v<V;v+=S){
      knot(v+S,B);
      for(let j=v;j<min(V,v+S);j+=step){
        const a=(j-v)/S,b=1-a;
        let x0=dx[A]*b+dx[B]*a,y0=dy[A]*b+dy[B]*a,l0=shine[A]*b+shine[B]*a;
        let k=j*U*4;
        for(let u=0;u<U;u+=S){
          const i=A+u+S,z=B+u+S;
          const x1=dx[i]*b+dx[z]*a,y1=dy[i]*b+dy[z]*a,l1=shine[i]*b+shine[z]*a;
          const ex=1+(x1-x0)/S,ey=(y1-y0)/S,el=(l1-l0)/S;
          let x=u+x0,y=j+y0,l=l0;
          for(let h=u;h<min(U,u+S);h++,x+=ex,y+=ey,l+=el,k+=4){
            const X=abs(x)>U-1?2*(U-1)-x:abs(x),Y=abs(y)>V-1?2*(V-1)-y:abs(y);
            const C=min(U-2,X|0),R=min(V-2,Y|0),a=X-C,b=Y-R;
            const top=4*(R*U+C),bot=top+4*U;
            const f00=(1-a)*(1-b),f10=a*(1-b),f01=(1-a)*b,f11=a*b;
            for(let c=0;c<3;c++){
              const i=top+c,d=bot+c;
              const base=textile[i]*f00+textile[i+4]*f10+textile[d]*f01+textile[d+4]*f11;
              pixels[k+c]=base+l*(l>0?min(.92,(255-base)*.039):.82+c*.139);
            }
            pixels[k+3]=255;
          }
          x0=x1;y0=y1;l0=l1;
        }
        if(step>1&&j+1<V)pixels.copyWithin((j+1)*U*4,j*U*4,(j+1)*U*4);
      }
      const sw=A;A=B;B=sw;
    }
    veil.putImageData(curtainImage,0,0);
  }

  // Project the opening between folds onto the tabletop. Precompute the
  // foreshortening and the hard stops, including contact under the spine.
  const [left,top]=c.table,aw=w-left,ah=h-top;
  const nx=ceil(aw/5),ny=ceil(ah/5),wood=layer(left,top,aw,ah,nx,ny);
  wood.canvas.style.mixBlendMode='overlay';
  const baseY=m?796:470,sx0=m?800:1894,sy0=baseY-5;
  const shade=layer(sx0,sy0,w-sx0,h-sy0,72,68);
  shade.scale(72/(w-sx0),68/(h-sy0));shade.translate(-sx0,-sy0);
  shade.canvas.style.mixBlendMode='multiply';
  const exposure=wood.createImageData(nx,ny),field=exposure.data;
  const receiver=[],slope=m?.435:.364;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    const x=left+(i+.5)*aw/nx,y=top+(j+.5)*ah/ny;
    if(g.isPointInPath(book,x,y)||g.isPointInPath(glass,x,y)||g.isPointInPath(cloth,x,y))continue;
    const dx=x-cx,dy=y-baseY;
    const well=ease((hypot(dx,dy*2)-r*.74)/(r*.87));
    const root=m?ease((y-1040-.19*(x-85))/52):ease((y-634-.108*(x-1382))/46);
    const close=m?x-624+.339*(y-1110):x-1831+.332*(y-662);
    const off=m?x<357-.62*(y-525):x<1371;
    const joint=off?1:max(root,ease((close+1)/65),ease(((m?656:358)-y)/60));
    const tone=well*joint;
    if(tone<.005)continue;
    const sample=4*(i+j*nx);
    const u=dy-slope*dx+.000073*dx*dx+6*sin(.012*dx+.009*dy);
    receiver.push(sample,x,y,u,tone);
  }
  const plane=new Float32Array(receiver);
  const sun=new Float32Array(2000);
  function light(f,poses){
    const {t,phase,flow,p,shift,table,tx,ty,gust,rise,dx,dy}=f;
    const cross=flow+shift+.135*rise*sin(1.57*phase+1.6);
    const size=m?1.3:1;
    // Defocused edge profile. Opening and closing are independent of the
    // fixed direction of the window, so the grain itself never slides.
    const opening=rise*(.54*sin(1.82*phase-.75)+.19*sin(.746*t+.36))+.58*cross;
    const width=(64+23*opening)*size;
    for(let i=0;i<sun.length;i++){
      const q=i-700;
      const u=(q-69*size-29*cross)/width;
      const v=(q+112*size+36*cross)/(86*size);
      const a=1/(1+u*u*u*u),b=1/(1+v*v);
      sun[i]=(a*(.75*opening+.26*cross)+b*(.26*opening-.53*cross)+.21*cross
        +.19*rise*sin(.022*q-.94*phase)*a)*52;
    }
    const beam=ty-baseY-slope*(tx-cx)+.000073*(tx-cx)**2;
    for(let k=0;k<plane.length;k+=5){
      const j=plane[k],x=plane[k+1],y=plane[k+2],u=plane[k+3],weight=plane[k+4];
      const a=clip(u+700,0,1998)|0;
      let level=sun[a];
      if(table){
        const s=(u-beam+20*flow+13*sin((x-tx)*.008))/(size*74),z=(x-tx)/(size*419);
        level+=table*((m?106:89)/(1+s*s*s*s)-53/(1+(s+1.72)*(s+1.72)))/(1+z*z*z*z);
      }
      const up=level>0;
      field[j]=up?228:21;field[j+1]=up?227:13;field[j+2]=up?213:7;
      field[j+3]=min(115,abs(level)*weight);
    }
    wood.putImageData(exposure,0,0);
    shade.clearRect(sx0,sy0,w-sx0,h-sy0);
    for(let i=0;i<3;i++){
      const b=buds[i],z=poses[i];
      const x=cx+(m?176:135)+(b[0]-buds[0][0])*.66+z.x*.78-z.y*.49;
      const y=baseY+(m?135:97)+.29*(b[1]-buds[0][1])+z.y*.45+z.x*.29;
      shade.save();shade.translate(x,y);shade.transform(1.34,.49,-.61,.58,0,0);
      shade.globalAlpha=(.134+.018*cross)*rise;
      shade.drawImage(shadows[i],-b[2]*1.29,-b[3]*1.38,b[2]*2.58,b[3]*2.76);shade.restore();
    }
  }
  // Two photographic patches: the water surface and the concentrated
  // reflection on the wood. Their boundaries are feathered into the still.
  function patch(x,y,W,B,mask){
    const a=surface(W,B);a.drawImage(photo,x,y,W,B,0,0,W,B);
    for(let n=0;n<2;n++){
      const m=a.createLinearGradient(0,0,n?0:W,n?B:0);
      const [l,r]=mask[n];m.addColorStop(0,'transparent');m.addColorStop(l,'black');
      m.addColorStop(r,'black');m.addColorStop(1,'transparent');
      a.globalCompositeOperation='destination-in';a.fillStyle=m;a.fillRect(0,0,W,B);
    }
    return a.canvas;
  }
  const dx0=m?968:2079,dy0=m?805:482;
  const shimmer=layer(dx0-71,dy0-24,w-dx0+71,m?203:156);
  shimmer.translate(71,24);
  const track=patch(dx0-52,dy0-9,w-dx0+52,m?165:120,[[.31,.74],[.108,.40]]);
  const lake=layer(cx-r-4,cy-ry-27,2*r+8,2*ry+60);
  lake.translate(r+4,ry+27);
  const radius=r-2;
  const water=patch(cx-radius,cy-ry-16,radius*2,2*ry+32,[[.076,.918],[.224,.775]]);
  function glassLight(f){
    const {flow,phase,t,tilt,rise,vase,table}=f;
    const u=flow+f.shift;
    const tingle=.58*rise*sin(phase*2.4+.8)+.37*rise*sin(1.43*t-.2);
    const sway=1.7*u+1.03*tingle+tilt*(m?12.8:9.6);
    shimmer.clearRect(-71,-24,shimmer.canvas.width,shimmer.canvas.height);
    shimmer.save();
    shimmer.rotate(.008*sway);
    shimmer.transform(1+.027*u+.14*vase,.005*sway,.027*sway,1+.024*tingle,0,0);
    shimmer.translate(sway,.24*sway);
    shimmer.drawImage(track,-52,-9);
    shimmer.globalCompositeOperation='lighter';
    shimmer.globalAlpha=clip(.081*(u+tingle)+.075*rise+.3*vase+.18*table);
    shimmer.drawImage(track,-52,-9);shimmer.restore();
    lake.clearRect(-r-4,-ry-27,2*r+8,2*ry+60);
    if(!tilt&&!vase)return;
    lake.save();
    lake.transform(1,(m?.18:.147)*tilt,0,1+.072*tilt,0,0);
    lake.drawImage(water,-radius,-ry-16);
    lake.globalCompositeOperation='lighter';lake.globalAlpha=vase*(m?.227:.161);
    lake.drawImage(water,-radius,-ry-16);lake.restore();
  }

  // Three separate heads, from the back towards the lens. A flexible stem
  // joins each transformed calyx to a *fixed* point just inside the glass.
  function pose(f,i){
    const {t,phase,a,p,rise,shift}=f;
    const pressure=tanh(1.18*f.press[i])*1.2,late=tanh(1.18*f.after[i])*1.2;
    const fold=f.tuck[i],side=i===1?-1:1;
    const breeze=rise*(.45*sin(1.68*phase-i*.52-.43)+.27*sin(t*(1+i*.101)+.21-i)
      +.18*sin(2.26*t-.64*i)+p*.65*cos(2.49*(a-1.02-.108*i)));
    const air=breeze+shift*.67;
    const reach=(m?15:9)*[1,.84,.59][i], amount=m?1.66:1;
    const roll=side*(.129*pressure+.069*late)*(m?1.16:1)+air*[.058,.072,.081][i];
    const move=reach*air+amount*(i===0?-8:side*10)*pressure;
    const x=i===0&&move>0?26*tanh(move/26):move;
    const y=amount*((i===0?20:i===1?16:12)*pressure+fold*(i===2?4:6))
      +reach*(air*(i===1?-.42:.27)+.19*rise*sin(phase*2.41+1.58*i));
    return {x,y,roll,pressure,late,fold,air,side};
  }
  const floral=m?[630,156,492,491]:[1822,18,350,341];
  const stems=layer(...floral);
  stems.translate(-floral[0],-floral[1]);
  const heads=buds.map(([x,y,rx,ry,px,py,bx,by,l,t,W,B],i)=>{
    const img=cut(c.flowers[i],l,t);
    function whorl(X,Y,scale){
      const a=surface(W,B);
      a.drawImage(img,0,0);
      a.save();a.translate(X-l,Y-t);a.scale(rx,ry);
      const mask=a.createRadialGradient(0,0,scale*.64,0,0,scale);
      mask.addColorStop(0,'black');mask.addColorStop(1,'transparent');
      a.globalCompositeOperation='destination-in';a.fillStyle=mask;a.fillRect(-3,-3,6,6);a.restore();
      return a.canvas;
    }
    return {img,inner:whorl(x-rx*.06,y-ry*.085,.68),heart:whorl(x-rx*.08,y-ry*.12,.396)};
  });
  // Fill the hidden taper of the rear calyx in the same local frame as the
  // red flower. Only its tip is visible when that stem swings clear.
  const calyx=(()=>{
    const a=surface(70,78);
    const path=new Path2D('M6 1L65 5Q60 39 40 65L38 77L24 77L24 66Q-1 53 6 1Z');
    a.clip(path);
    const b=a.createLinearGradient(0,20,58,36);
    b.addColorStop(0,'#97924d');b.addColorStop(.13,'#545128');b.addColorStop(.39,'#3e3b0e');
    b.addColorStop(.67,'#39330a');b.addColorStop(1,'#241f0b');
    a.fillStyle=b;a.fillRect(0,0,70,78);
    a.globalAlpha=.56;
    if(m)a.drawImage(photo,927,404,41,14,-2,0,74,78);
    else a.drawImage(photo,2034,191,31,8,-2,0,74,78);
    return a.canvas;
  })();
  function stem(i,px,py,ex,ey,air,pressure){
    const g=stems,[sx,sy]=c.strips;
    const height=py-ey;
    if(height<=1)return;
    const count=i===2?1:4,span=height/count;
    const bend=(m?4.6:3.2)*(air*.46+pressure*(i===1?-1:1));
    const width=(m?[14.1,15.1,18.6]:[9.9,10.4,12.4])[i];
    let x=ex;
    for(let j=1;j<=count;j++){
      const a=j/count,u=ex+(px-ex)*a-bend*a*(1-a)*4;
      g.save();g.translate(x,ey+span*(j-1));
      g.transform(1,0,(u-x)/span,1,0,0);
      g.drawImage(detail,sx+20*i,sy+(j-1)*92/count,20,92/count,-width/2,-.56,width,span+.75);
      g.restore();x=u;
    }
  }
  function carnations(f,poses){
    const s=stems;s.clearRect(...floral);
    for(let i=0;i<3;i++){
      const [x,y,rx,ry,px,py,bx,by,l,t,W,B]=buds[i];
      const {img,inner,heart}=heads[i],p=poses[i],{roll,fold,late,pressure,side}=p;
      const stretch=1+.025*fold,shorten=1-(m?.118:.097)*fold-.027*pressure;
      const X=(bx-x)*stretch,Y=(by-y)*shorten;
      const ex=x+p.x+X*cos(roll)-Y*sin(roll),ey=y+p.y+X*sin(roll)+Y*cos(roll);
      stem(i,px,py,ex,ey,p.air,p.pressure);
      s.save();s.translate(x+p.x,y+p.y);s.rotate(roll);s.scale(stretch,shorten);
      if(i===0){
        if(m)s.drawImage(calyx,917-x,381-y,63,78);
        else s.drawImage(calyx,2029-x,177-y,44,51);
      }
      s.drawImage(img,l-x,t-y);
      if(abs(pressure)+abs(late)+fold>.001){
        // Diffuse and specular changes follow the photographed serrations.
        if(fold>0){
          s.globalAlpha=fold*(m?.172:.14);
          s.drawImage(shadeMasks[i],l-x,t-y);
        }
        const lag=late-pressure;
        s.rotate(.085*side*lag);s.translate(rx*.043*lag*side,ry*.088*lag);
        s.globalAlpha=.94;s.drawImage(inner,l-x,t-y);
        s.rotate(.064*side*lag);s.translate(-rx*.028*lag*side,ry*.045*lag);
        s.drawImage(heart,l-x,t-y);
        if(pressure<0){
          s.globalCompositeOperation='lighter';s.globalAlpha=-pressure*.19;
          s.drawImage(inner,l-x,t-y);
        }
      }
      s.restore();
    }
  }
  const shadeMasks=buds.map((b,i)=>cut(c.flowers[i],0,0,i===0?'#410307':'#8a2714'));

  const shadows=heads.map(({img})=>{
    const a=surface(46,44);a.filter='blur(4px)';a.drawImage(img,7,7,32,30);
    a.filter='none';a.globalCompositeOperation='source-in';a.fillStyle='#361204';a.fillRect(0,0,46,44);return a.canvas;
  });
  // Only restore the cover and printed areas after interaction. The rest
  // of this full-resolution canvas remains untouched between frames.
  const [bx,by,br,bb]=m?[62,476,793,1091]:[1357,245,1939,638];
  // The raised front board is composited over the fixed photograph. Its
  // resolution covers a double-density phone at the 390px viewing width.
  const rw=br-bx,rh=bb-by,n=ceil(rw*(m?.73:.86)),k=ceil(rh*n/rw);
  const lifted=layer(bx,by,rw,rh,n,k);
  lifted.scale(n/rw,k/rh);lifted.translate(-bx,-by);
  const board=surface(rw,rh);board.translate(-bx,-by);board.clip(cover);
  board.drawImage(photo,0,0);
  const pages=surface(br-bx,bb-by);
  pages.translate(-bx,-by);
  // Continue the paper block under the lifted board. The exposed front edge
  // has a soft shadow against the board and meets the actual paper grain.
  const paper=pages.createLinearGradient(bx,bb-64,br,bb-45);
  paper.addColorStop(0,'#785a3f');paper.addColorStop(.4,'#b69271');paper.addColorStop(1,'#d9b890');
  pages.lineWidth=4;pages.fillStyle=pages.strokeStyle=paper;
  pages.save();pages.clip(book);
  pages.clip(new Path2D(m?'M84 977L591 1013L760 585L787 581L788 1110H84Z':
    'M1383 577L1815 583L1910 311L1935 308V635H1383Z'));
  pages.fill(cover);pages.stroke(cover);
  const angle=m?.196:.108;
  const edge=pages.createLinearGradient(bx,bb-(m?105:53),bx+angle*44,bb-(m?149:97));
  edge.addColorStop(0,'#30120200');edge.addColorStop(.39,'#210e044a');
  edge.addColorStop(.57,'#210e04aa');edge.addColorStop(1,'#3012020c');
  pages.globalCompositeOperation='source-atop';pages.fillStyle=edge;
  pages.fillRect(bx,by,br-bx,bb-by);
  pages.globalCompositeOperation='source-over';
  const band=m?516:1743,B=m?24:21;
  pages.drawImage(photo,band,m?1081:631,B,17,band-1,bb-57,B+2,56);
  pages.restore();
  const foilMask=cut([fs,ft,fw,fh],fx,fy),glint=surface(fw,fh);
  let wasOpen=false;
  function binding(f){
    const g=lifted;
    if(wasOpen)g.clearRect(bx,by,rw,rh);
    wasOpen=f.book>0;
    if(!wasOpen)return;
    const d=f.book*(m?16:9.8),slope=m?.622:.635,v=d/(m?448:386);
    const axis=m?371:1567,Y=m?507:267;
    // Only the front board rotates. Carry the outside elastic to the same
    // point on the page block. The hinge at the spine is invariant.
    g.save();
    g.globalAlpha=ease(f.book*5);
    g.drawImage(pages.canvas,bx,by);
    g.restore();
    g.save();g.translate(axis,Y);g.transform(1,-v,0,1-slope*v,0,0);g.translate(-axis,-Y);
    g.drawImage(board.canvas,bx,by);
    g.globalCompositeOperation='lighter';g.globalAlpha=f.book*(m?.23:.185);g.drawImage(board.canvas,bx,by);
    g.globalCompositeOperation='source-over';
    const center=fw*(1.12-1.52*ease(f.flash/.74));
    const grad=glint.createLinearGradient(center-83,0,center+65,43);
    grad.addColorStop(0,'#a65c1b');grad.addColorStop(.17,'#c48837');grad.addColorStop(.46,'#ffffed');
    grad.addColorStop(.62,'#fff8bd');grad.addColorStop(.91,'#a97020');grad.addColorStop(1,'#996126');
    glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(foilMask,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
    g.globalAlpha=f.book*(m?.97:.93);g.drawImage(glint.canvas,fx,fy);g.restore();
  }
  const inkUpdates=new Set();
  function typography(f){
    for(const i of inkUpdates){
      for(const [x,y,r,b] of (parts[i]||[i===20?line:letters[i]])){
        g.clearRect(x,y,r-x,b-y);
        g.drawImage(original,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
      }
    }
    inkUpdates.clear();
    for(const [i,v] of f.type){
      if(inkUpdates.has(i))continue;
      inkUpdates.add(i);
      g.globalAlpha=v*(m?1:.93);
      for(const [x,y,r,b] of (parts[i]||[i===20?line:letters[i]]))
        g.drawImage(i<14?black:ochre,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  let startAlpha=0;
  function draw(t,q=1){
    // Keep the site's responsive picture visible through the first fraction
    // of a second while the full-size photograph and the gauze register.
    if(stage&&(t<.19||startAlpha<1)){
      startAlpha=ease(t/.19);stage.style.opacity=String(startAlpha);
    }
    const f=air(t),poses=[pose(f,0),pose(f,1),pose(f,2)];
    billow(f,q);
    light(f,poses);glassLight(f);carnations(f,poses);
    binding(f);typography(f);
  }
  return {draw,layers,w,h,tap,brush,clear};
}
async function samplingImage(photo,small){
  if(base.protocol!=='file:')return photo;
  const probe=document.createElement('canvas').getContext('2d');
  probe.drawImage(photo,0,0,1,1);
  try{probe.getImageData(0,0,1,1);return photo;}
  catch{
    const preview=new Image();
    preview.src='data:image/webp;base64,'+(small?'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':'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');
    try{await preview.decode();return preview;}catch{return photo;}
  }
}
  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="카네이션을 살짝 눌러 보기"></button>'+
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
      const sample=await samplingImage(plates[1],small);
      if(id!==ticket)return;
      const next=compose(small?mobile:pc,...plates,sample,stage);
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[975,325]:[2060,134]));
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
