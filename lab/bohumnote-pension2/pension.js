/* 보험노트 | 연금 실사 · 저녁 정원의 바람 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"line":[711,495,1200,506],"pivots":[[1834,514,195],[2006,532,213]],"foil":[1360,318,0,295,182,108],"base":[1682,198,190,295,486,387],"chairs":[[1693,214,684,295,251,304],[1860,234,943,295,270,302]],"shawl":[1727,214,0,690,89,234],"shadows":[[1683,494,97,690,256,82],[1810,512,361,690,283,70]]};
const mobile={"w":1122,"h":1192,"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"line":[40,442,575,451],"pivots":[[643,893,273],[906,921,302]],"foil":[103,687,745,0,229,131],"base":[436,475,0,410,676,513],"chairs":[[465,504,684,410,330,391],[729,522,0,931,340,403]],"shawl":[495,504,348,931,115,292],"shadows":[[437,867,471,931,317,108],[654,889,796,931,367,97]],"sprays":[[760,0,0,1342,362,434],[851,0,370,1342,174,152],[839,147,552,1342,140,130],[803,294,700,1342,139,136]]};
// All coordinates refer to the approved full-resolution still.
function compose(c,photo,detail,sample=detail) {
  const {w,h,ink,letters,parts,line,foil}=c;
  const m=h>w,[fx,fy,fs,ft,fw,fh]=foil,[ix,iy,iw,ih]=ink;
  const {sin,cos,hypot,abs,min,max,ceil,floor,exp,PI,sqrt}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)), ease=x=>(x=clip(x),x*x*(3-2*x));
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  function surface(width,height,read=false){
    const el=document.createElement('canvas');el.width=width;el.height=height;
    return el.getContext('2d',read?{willReadFrequently:true}:undefined);
  }
  const g=surface(w,h),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  function stamp(sx,sy,W,H,color){
    const a=surface(W,H);a.drawImage(detail,sx,sy,W,H,0,0,W,H);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H);}
    return a.canvas;
  }
  const original=photo;
  if(photo.width!==w||photo.height!==h){
    const enlarged=surface(w,h);enlarged.imageSmoothingQuality='high';
    enlarged.drawImage(photo,0,0,w,h);photo=enlarged.canvas;
  }
  const black=stamp(0,0,iw,ih,'#000105'),burnish=stamp(0,0,iw,ih,'#431803');
  const metal=stamp(fs,ft,fw,fh),glint=surface(fw,fh);
  const print=surface(iw,ih);
  print.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  print.globalCompositeOperation='destination-in';print.drawImage(black,0,0);
  // Full-size coordinates refer to the two registered prints. All the
  // independent moving pieces are local crops in the same coordinate system.
  function piece([x,y,s,t,W,H]){
    return {x,y,canvas:stamp(s,t,W,H)};
  }
  const put=(o,dx=0,dy=0)=>g.drawImage(o.canvas,o.x+dx,o.y+dy);
  const chairs=c.chairs.map(piece),rug=piece(c.shawl),shadows=c.shadows.map(piece);
  const terrace=piece(c.base),sprigs=(c.sprays||[]).map(piece);
  const deck=x=>m?796+x*.018:454+.045*(x-1680);
  const end=x=>m?1095+.048*(x-76):638+.052*(x-1318);
  const [bx,by,br,bb,pages]=m?[76,562,392,1110,428]:[1318,195,1606,654,1645];
  const boardWidth=br-bx;
  const top=x=>m?570.4-.025*(x-81):206.6-.034*(x-1327);
  const onBook=(x,y)=>x>bx-2&&x<pages+2&&y>top(min(x,br))-4+max(0,x-br)*.26&&y<end(min(x,br))+2-max(0,x-br)*.41;
  const cover=new Path2D(m?
    'M76.6 1082 L76.6 586 Q76.6 570 91 570.3 L336 564 L340 562 L350 562 L354 564 L368 564 Q391 564 391.7 586 L392.7 1084 Q392 1110 371 1110 L350 1109 L347 1110.6 L337 1109.9 L334 1108 L90 1096 Q76 1095 76.6 1082Z':
    'M1318.3 627 L1318.3 218 Q1318 207 1329 206.6 L1552 198.3 L1556 195.5 L1570 195.5 L1574 197.7 L1587 197.7 Q1606 198 1606 220 L1606 629 Q1606 653 1586 652.3 L1572 651.7 L1568 653.4 L1555 653.2 L1551 651.5 L1329 639 Q1318 639 1318.3 627Z');
  const table=x=>m?max(1019,1027+(x-694)*1.05):max(591,605+(1122-x)*.78,602+(x-1940)*.76);
  const leafEdge=(x,y)=>m?(y<428?x>=(y<154?845:828-max(0,y-230)*.27):
      y>max(396,645-.59*(x-435))||x<76&&y>637):x>1679;
  // Coarse touch maps follow the slat gaps as a single usable target.
  // Inverse roll into each chair's own frame when testing a second press.
  function furniture(f,u,v){
    for(let j=1;j>=0;j--){
      const [px,py,R]=c.pivots[j],a=f.rock[j],ct=cos(a),st=sin(a);
      const X=u-px-R*a,Y=v-py+R;
      const x=px+X*ct+Y*st,y=py-R-X*st+Y*ct;
      if(!j){
        const drift=f.flap*ease((y-(m?610:298))/(m?180:145));
        if(m?y>503&&y<796&&x-drift>515-.087*(y-520)&&x-drift<589+.099*(y-522)
            :y>217&&y<448&&x-drift>1741-.055*(y-220)&&x-drift<1798+.058*(y-222))
          return {kind:'shawl'};
      }
      const bounds=m?(j?[730,524,869,788,1029,669,738,1069,925]:[465,506,617,773,768,664,472,793,898]):
                        (j?[1862,236,1969,440,2099,347,1870,2131,538]:[1694,218,1816,434,1925,340,1712,1943,520]);
      const [l,T,r,b,arm,high,lx,rx,bot]=bounds;
      if(y<T-6||y>bot||x<l-3||x>rx+2)continue;
      const q=clip((y-T)/(b-T)),slant=q*(m?68:68),post=l+slant;
      const back=y<b+7&&x>=post-10&&x<=r+slant*(j?.78:.71)+8;
      const side=y>=high-10&&y<=b+6&&x>=post-5&&x<=arm+5;
      const leg=y>b&&x>=post-17&&x<=arm+(y-b)*.21+5&&y<bot;
      const rail=y>=bot-(m?61:51)&&x>=lx-8&&x<rx&&y<=bot-((x-px)**2)/(2*R)*.6+4;
      if(back||side||leg||rail)return {kind:'chair',i:j};
    }
  }
  function hit(t,x,y){
    for(let i=letters.length-1;i>=0;--i)
      if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:20};
    if(onBook(x,y))return {kind:'book'};
    if(x>(m?426:1668)){
      const object=furniture(air(t),x,y);
      if(object)return object;
    }
    return {kind:y<deck(x)&&leafEdge(x,y)?'garden':'floor'};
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
    const mag=clip(l/max(.017,t-last.t)/1600,.04,1)*(touch?1.45:1);
    if(trail.length>=24)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
  }
  const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
  // An uneven series of gusts with a steep attack and a longer tail.
  // The integrated phase advances continuously instead of replaying a loop.
  const start=n=>6.72*n+.08+(n?(hash(n+31)-.5)*2.84:0);
  function wind(t){
    let k=floor(t/6.72);
    if(start(k)>t)k--;else if(start(k+1)<=t)k++;
    const a=t-start(k),duration=2.86+hash(k+3)*1.36;
    const p=(k?.65+.46*hash(k+42):1)*ease(a/.93)*(1-ease((a-.97)/(duration-.97)));
    return {p,k,a,phase:t+.54*(k+ease(a/duration))};
  }

  function air(t){
    const {p,k,phase,a}=wind(t),rise=ease(t/.59);
    const f={t,p,k,rise,phase,dx:0,dy:0,where:null,push:0,storm:0,flow:0,force:0,
             leaf:0,flap:0,flip:0,type:[],book:0,flash:-1,rock:[0,0],knock:[0,0]};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.4){trail.splice(n,1);continue;}
      const v=.52*ease(age/.135)*exp(-age*3.67);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    let tail=0;
    for(let n=events.length-1;n>=0;n--){
      const e=events[n],s=t-e.t,age=s/(m?1.1:1),{kind,i}=e;
      if(s<0)continue;
      if(s>4.35){events.splice(n,1);continue;}
      const held=ease(age/.16)*(1-ease((age-.32)/.77));
      if(kind==='letter'&&held)f.type.push([i,held]);
      if(kind==='book'&&held>f.book){f.book=held;f.flash=age;}
      if(kind==='chair'){
        const frequency=m?4.45:4.6;
        const env=exp(-.62*max(0,s-.3))*(1-ease((s-2.75)/1.3));
        // A damped torsional impulse. Limit simultaneous pushes smoothly.
        f.knock[i]+=env*sin(s*frequency);
        if(!i)tail+=env*sin((s-.148)*frequency)*ease(s/.16);
      }
      if(kind==='shawl'){
        const d=sin(age*6.34)*exp(-max(0,age-.258)*1.64)*(1-ease((age-1.75)/1.1));
        f.flip+=d;
      }
      if(kind==='floor'||kind==='garden'){
        const leaf=kind==='garden',delay=leaf?.133:0;
        const level=ease(age/.205)*(1-ease((age-.33)/1.76));
        const press=ease((age-delay)/.235)*(1-ease((age-.43)/1.63));
        if(level>f.storm){f.storm=level;f.where=e;}
        f.push=max(press,f.push);
        if(leaf)f.leaf=max(f.leaf,level);
      }
    }
    const cursor=hypot(f.dx,f.dy);
    f.force=f.push*(m?1.18:1)+cursor*.21;
    f.flow=rise*(.38*sin(1.86*t+.31*sin(.736*t)+.25*sin(.399*t))+.19*sin(1.12*t+.62)
       +.12*sin(2.42*t-1.3)+p*(.73*cos(2.13*(a-.87))+.18*sin(3.53*a-1.57)));
    const small=p*.0107*sin(3.25*a-.79);
    for(let j=0;j<2;j++){
      const d=f.knock[j];
      const shove=(m?.078:.074)*Math.tanh(d*1.32)/.866;
      f.rock[j]=clip(shove+(j?0:small*(1-min(1,abs(d)))), -.08,.08);
    }
    f.flip=Math.tanh(f.flip*1.31)/.864;
    f.flap=(m?12:7.5)*(.8*f.flow+.35*p*sin(a*4.14)+.32*rise*sin(2.4*t+.24)+.48*f.dx+.32*f.leaf)
      +(m?32:21)*f.flip+(m?19:13)*Math.tanh(tail*1.29);
    f.flap=clip(f.flap,m?-40:-28,m?40:28);
    return f;
  }

  // The sky, garden, and boards form the background of both rockers.
  const still=surface(w,h);
  still.drawImage(photo,0,0,w,h);
  still.drawImage(terrace.canvas,terrace.x,terrace.y);
  if(m)still.drawImage(sprigs[0].canvas,760,0);
  function distant(x,y,W,H){
    const a=surface(W,H);
    a.drawImage(still.canvas,x,y,W,H,0,0,W,H);
    a.globalCompositeOperation='destination-in';
    for(const [dx,dy] of [[W,0],[0,H]]){
      const edge=a.createLinearGradient(0,0,dx,dy);
      edge.addColorStop(0,'transparent');edge.addColorStop(.22,'black');
      edge.addColorStop(.74,'black');edge.addColorStop(1,'transparent');
      a.fillStyle=edge;a.fillRect(0,0,W,H);
    }
    return {x,y,canvas:a.canvas};
  }

  // These are real out-of-focus sprays. Soft meeting edges stay in deep
  // foliage. The post, roof line, sun, book and the plank seams stay put.
  const patches=(m?[
    [443,482,268,306,6.5],[565,427,300,255,8.2],[699,484,345,265,7.5],
    [856,476,266,315,9],[748,612,374,192,4],[441,622,359,177,4.6],
    [0,607,74,188,3.2],[781,436,182,165,4.8],[983,32,139,245,6]
  ]:[
    [1682,0,176,231,5],[1721,0,251,151,10],[1836,0,257,151,11],
    [1950,0,222,120,9.8],[1801,75,224,179,6],[1681,167,261,264,4.9],
    [1892,200,280,229,7.7],[1916,337,256,127,4.6],[1690,304,294,150,3.6]
  ]).map(([x,y,W,H,travel])=>({...distant(x,y,W,H),travel,X:x+W/2,Y:y+H/2}));
  if(m){
    // At the top border only, the photographed edge continues out of view.
    const o=sprigs[1],top=surface(o.canvas.width,o.canvas.height+30);
    top.drawImage(o.canvas,0,30);
    top.translate(0,30);top.scale(1,-1);top.drawImage(o.canvas,0,0);
    o.canvas=top.canvas;o.y-=30;
  }
  function pivot(ctx,x,y,angle){
    ctx.translate(x,y);ctx.rotate(angle);ctx.translate(-x,-y);
  }
  function garden(f){
    const {t,p,flow,rise,leaf,where}=f;
    const near=(x,y)=>!leaf?0:leaf/(1+((where.x-x)/210)**2+((where.y-y)/176)**2);
    for(let i=0;i<patches.length;i++){
      const patch=patches[i],{X,Y,travel}=patch;
      const spring=sin(1.26*t+2.32*i+.29*sin(.73*t+i)),gust=near(X,Y);
      const pull=travel*rise*(.54+p*.57);
      const direct=where?Math.tanh((X-where.x)/90+.61):1;
      const x=travel*flow*.81+pull*(.67*spring+.32*cos(.82*t+i))
             +direct*(m?24:15)*gust+f.dx*9+leaf*4;
      const y=pull*(.56*cos(t*1.56+i*.86)+.24*sin(.89*t+i))-.38*travel*flow
             -gust*8+f.dy*6;
      g.save();pivot(g,X,Y,x*.0007);
      put(patch,x,y);g.restore();
    }
    if(!m)return;
    // Three separate leaf tips pivot about their own forks. Extra pressure
    // affects the tapped side first, then the smaller leaves underneath it.
    const roots=[[987,53,908,68],[977,184,918,217],[931,307,882,365]];
    for(let i=0;i<3;i++){
      const [x,y,tx,ty]=roots[i],d=near(tx,ty),s=t*(1.61+i*.146)+i*1.95;
      const a=(.062*flow+rise*(.026+.03*p)*sin(s)+.015*rise*sin(1.07*t+i*2.65))
           +(i===0?-.121:.154)*d+.047*leaf-.035*f.dx-.049*f.dy;
      g.save();
      pivot(g,x,y,a);
      put(sprigs[i+1],-4*flow-d*6,flow*1.6);g.restore();
    }
  }

  // The virtual wheel that is tangent to the bentwood moves by R * theta.
  // Its centre stays level. Only the contact point advances along the floor.
  function roll(ctx,i,angle){
    const [x,y,R]=c.pivots[i];
    ctx.translate(x+R*angle,y-R);ctx.rotate(angle);ctx.translate(-x,R-y);
  }
  function cast(f){
    for(let j=0;j<2;j++){
      const [x,y,R]=c.pivots[j],a=f.rock[j];
      g.save();g.translate(R*a*.86,-a*R*.093);
      pivot(g,x,y,a*.26);put(shadows[j]);g.restore();
    }
  }
  const hem=surface(rug.canvas.width+100,rug.canvas.height);
  function shawl(ctx,f,q){
    const W=rug.canvas.width,H=rug.canvas.height,am=f.flap;
    const head=m?104:78;
    hem.clearRect(0,0,W+100,H);
    hem.drawImage(rug.canvas,0,0,W,head,50,0,W,head);
    // A fixed upper fold transitions into a trailing hem. Destination rows
    // share integer boundaries even during lift, before the chair is rotated.
    const lift=(m?11:7)*f.flip*f.flip+abs(am)*.072;
    const step=q<.7?5:2;
    const profile=d=>head+(H-head)*d+lift*d*d;
    for(let row=head;row<H;row+=step){
      const size=min(step,H-row),r=(row+size*.5-head)/(H-head),tail=ease((r-.43)/.57);
      const lag=(m?2.85:1.6)*(sin(3.5*f.t-r*4)+.47*sin(f.t*6.2-r*5))*(.2+f.p+abs(f.flip))*f.rise;
      const u=profile((row-head)/(H-head)),v=min(H,profile((row+size-head)/(H-head)));
      if(u>=H)break;
      const shift=am*(.46*r+.54*r*r)+(.3*r+.7*tail)*lag+(m?5.5:3.6)*f.flip*sin(5.2*r-5.6*f.t)*r;
      const tuck=W*(.064*f.flip*f.flip+.012*abs(f.flow))*r*r;
      hem.drawImage(rug.canvas,0,u,W,v-u,50+shift+tuck*.5,row,W-tuck,size);
    }
    ctx.drawImage(hem.canvas,rug.x-50,rug.y);
  }
  const bodies=chairs.map(o=>surface(o.canvas.width+80,o.canvas.height+10));
  function swing(f,q,light){
    for(let j=0;j<2;j++){
      const o=chairs[j],ctx=bodies[j],x=o.x-40,y=o.y-5;
      ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);
      ctx.save();ctx.translate(-x,-y);
      ctx.drawImage(o.canvas,o.x,o.y);
      if(!j)shawl(ctx,f,q);
      ctx.globalCompositeOperation='source-atop';
      light[j+1](ctx,f);
      ctx.restore();
      g.save();roll(g,j,f.rock[j]);
      g.drawImage(ctx.canvas,x,y);g.restore();
    }
  }

  // Two overlapping screens of leaf clusters. Each ellipse is an optical
  // density kernel, never drawn in the scene. Soft shoulders make a penumbra.
  function canopy(seed){
    const grid=new Float32Array(512*512);
    const random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
    for(let b=0;b<457;b++){
      const x=random()*512,y=random()*512,a=random()*6.28;
      const count=3+floor(random()*5);
      for(let k=0;k<count;k++){
        const angle=a+1.257*k+(random()-.5)*.63;
        const X=x+(random()-.5)*36,Y=y+(random()-.5)*34;
        const length=7+random()*8,width=length*(.49+random()*.34);
        const u=cos(angle),v=sin(angle),power=.44+random()*.67;
        for(let j=max(0,floor(Y-length));j<min(512,Y+length);j++)
          for(let i=max(0,floor(X-length));i<min(512,X+length);i++){
            const p=((i-X)*u+(j-Y)*v)/length,q=((j-Y)*u-(i-X)*v)/width;
            const d=1-p*p-q*q;
            if(d>0)grid[i+(j<<9)]+=d*d*power;
          }
      }
    }
    // Smooth interstices at the scale of the solar disc.
    const tmp=new Float32Array(grid.length);
    for(let n=0;n<2;n++){
      for(let i=1;i<grid.length-1;i++)tmp[i]=.25*(grid[i-1]+grid[i+1])+.5*grid[i];
      for(let i=512;i<grid.length-512;i++)grid[i]=.25*(tmp[i-512]+tmp[i+512])+.5*tmp[i];
    }
    return grid;
  }
  const near=canopy(6927),farCanopy=canopy(43237);
  function density(a,x,y){
    x=clip(x,1,510);y=clip(y,1,510);
    const i=x|0,j=y|0,n=i+(j<<9),dx=x-i,dy=y-j;
    return (a[n]*(1-dx)+a[n+1]*dx)*(1-dy)+(a[n+512]*(1-dx)+a[n+513]*dx)*dy;
  }
  const motions=new Float32Array(4*128);
  function branches(f){
    const {t,p,flow,force,dx,dy}=f;
    for(let i=0;i<128;i++){
      const a=i*.51,b=i*.84, s=1.14*t+.26*sin(t*.639+a);
      const q=(3.25+4.6*p)*(1+.24*sin(a+.813*t));
      motions[4*i]=q*(sin(s+a)+.41*sin(1.78*t-b))+flow*4.6+(7+3*cos(a))*force-5*dx;
      motions[4*i+1]=q*(.84*cos(1.25*t-a)+.41*sin(b+t*.78))+flow*4.4+(4+3*sin(b))*force-4.6*dy;
      motions[4*i+2]=(2.16+3.6*p)*(sin(t*1.39+.5*b)+.37*cos(2.14*t+a))-flow*5-(5+sin(b))*force-3.2*dx;
      motions[4*i+3]=(2.4+2.85*p)*cos(t*.837+b+.44*sin(t))+flow*3+(4.8+cos(a))*force+2*dy;
    }
  }
  const motion=(i,r)=>motions[i]+r*(motions[i+4]-motions[i]);

  // Two changing layers of foliage, projected from the low sun at right.
  // Each receiver has its own height and depth. The photographed daylight
  // in the boards is sampled only as diffuse light, never as moving grain.
  function grid(sx,sy,j){
    const obj=chairs[j],seat=j>=0;
    const X=seat?obj.x-40:0,Y=seat?obj.y-5:0;
    const width=seat?bodies[j].canvas.width:w,height=seat?bodies[j].canvas.height:h;
    const W=ceil(width/sx),H=ceil(height/sy),n=W*H;
    const tex=surface(W,H),film=tex.createImageData(W,H),rgba=film.data;
    const source=surface(W,H,true);
    source.drawImage(!seat&&sample===original?still.canvas:sample,-X*W/width,-Y*H/height,w*W/width,h*H/height);
    let photograph;
    try{photograph=source.getImageData(0,0,W,H).data;}catch{}
    // Eliminate empty receiver cells at setup. The fringe has its full
    // travel allowance even where it is not covering a slat at rest.
    let occupied;
    if(seat&&sample===original){
      source.clearRect(0,0,W,H);
      source.drawImage(obj.canvas,40*W/width,5*H/height,obj.canvas.width*W/width,obj.canvas.height*H/height);
      try{occupied=source.getImageData(0,0,W,H).data;}catch{}
    }
    const u=new Float32Array(n),v=new Float32Array(n),amp=new Float32Array(n),branch=new Uint16Array(n),
      blend=new Float32Array(n),gx=new Float32Array(n),gy=new Float32Array(n),grain=new Float32Array(n),
      index=new Uint32Array(n),kind=new Uint8Array(n),zone=new Uint8Array(n),headroom=new Float32Array(n),
      before=new Uint16Array(n),after=new Uint16Array(n);
    let count=0;
    for(let row=0;row<H;row++)for(let i=0;i<W;i++){
      const l=row*W+i,x=X+(i+.5)*width/W,y=Y+(row+.5)*height/H;
      const L=photograph?photograph[4*l+1]:148;
      let part=0,G=0,z=0,b=y,d=0,turn=0;
      if(seat){
        if(j||x<rug.x-45||x>rug.x+rug.canvas.width+45||y>rug.y+rug.canvas.height+7){
          if(x<obj.x-7||x>obj.x+obj.canvas.width+7)continue;
          if(occupied){
            let present=0;
            for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++)present|=occupied[4*(l+v*W+u)+3];
            if(!present)continue;
          }
        }
        const [cx,cy]=c.pivots[j],at=cy-(m?147:98);
        const r=x-cx,raised=at-y;
        part=5;b=cy;
        // Uprights and seat are separate receivers. The slats bow back,
        // with the wrapped fabric sitting a little in front of their plane.
        const arm=r>(m?24:16)&&raised<(m?115:75)&&raised>0;
        const fold=!j&&x<(m?605:1805)&&raised>0;
        turn=arm?0:fold?9*sin(.136*x+.007*y):4*sin(.31*x-.074*y);
        z=cy-y+turn;
        d=arm?.20*r:raised<0?.075*r:raised*.071;
        if(arm){
          d+=.27*raised;
          z=cy-at+.55*raised;
        }
        G=(arm?.70:fold?.70:.67)*ease((cy-y)/38)*(.57+.45*ease((L-25)/84));
      }else if(onBook(x,y)){
        part=x>br?4:3;b=end(x);z=b-y;
        const rim=ease((x-br+44)/45);
        d=.24*max(0,x-br);
        z+=6*ease((bx+25-x)/23)+3*rim;
        // The cloth is in shade. Light reaching the leaves of the book
        // reflects from the rounded page edge beside the elastic.
        G=(part===4?.91*(.74+.26*cos((x-br)*.16)):.09+.15*rim)*ease((z-5)/24);
        G*=ease((y-top(x)-17)/37)*ease((pages-x-1)/7);
        if(inBox(x,y,[fx,fy,fx+fw,fy+fh],3))G*=.28;
      }else if(y>=table(x)){
        part=2;
        const under=ease((x-bx+42)/31)*ease((pages+33-x)/35);
        const castEdge=m?1108-.2*(x-366):652-.156*(x-1570);
        const castSide=ease((castEdge-y+8)/15)*ease((br+8-x)/19)*ease((x-bx+196)/85);
        G=(.84+.11*ease((x-br)/93))*(1-under*(1-ease((y-end(min(x,br))-7)/32)));
        G*=1-.74*castSide;
        G*=ease((L-42)/74)*ease((y-table(x)-3)/17);
        if(!m&&y>702)G*=1-.66*ease((y-702)/12);
      }else if(y>=deck(x)&&(m||x>1676)){
        part=1;
        G=.88*ease((y-deck(x)+3)/31)*(.36+.64*ease((L-43)/82));
        for(const [px,py] of c.pivots){
          G*=1-.80*ease((37-abs(y-py))/30)*ease((125-abs(x-px))/52);
        }
      }else if(leafEdge(x,y)){
        continue;
      }else{
        part=0;
        b=m?840:584;z=b-y;
        const jamb=!m&&x>1406&&x<1679;
        if(jamb)part=6;
        G=jamb?.47*ease((x-1406)/19)*ease((1679-x)/16):m?.014+.048*ease((y-305)/282):.024+.16*ease((x-740)/584);
      }
      const dx=x-(m?705:1711),horizon=m?900:519;
      let r=b-horizon+d;
      if(part===2||part===3||part===4)r-=(m?191:124);
      const plank=part===1||part===2;
      // Rays project the leaves along the long axis of the existing pools
      // of sunlight. At an upright surface height replaces ground depth.
      const skew=part===1?(m?.248:.17):part===2?.128:.052;
      const surfaceU=.773*dx-.51*z+.18*r+turn+(part===4?(x-br)*.85:0);
      const surfaceV=plank?(r+dx*skew)*(part===2?3.03:3.77)/(1+.00075*r):.91*r-.93*z+dx*skew;
      const scale=part===0?.077:part===5?.184:part===2?.141:part===1?.161:.147;
      const U=245+surfaceU*scale,V=245+surfaceV*scale;
      const mix=57+.0071*surfaceU+.0056*surfaceV+.36*sin(.011*surfaceU-.007*surfaceV);
      u[count]=U;v[count]=V;branch[count]=(mix|0)*4;blend[count]=mix-(mix|0);
      index[count]=l;gx[count]=x;gy[count]=y;kind[count]=part;amp[count]=G;
      headroom[count]=clip((250-L)/65,.12,1);zone[l]=part;
      grain[l]=clip((L-(part===1?90:part===2?85:117))/(part===1?125:137));
      count++;
    }
    for(let n=0;n<2;n++)for(let k=W+1;k<grain.length-W-1;k++)
      grain[k]=grain[k]*.38+(grain[k-1]+grain[k+1])*.175+(grain[k-W]+grain[k+W])*.135;
    for(let l=W;l<n;l++)if(zone[l]===zone[l-W])before[l]=before[l-W]+1;
    for(let l=n-W-1;l>=0;l--)if(zone[l]===zone[l+W])after[l]=after[l+W]+1;
    return (ctx,f)=>{
      const point=f.where?.kind==='floor'?f.where:null;
      const focusX=point?point.x:0,focusY=point?point.y:0;
      for(let i=0;i<count;i++){
        const l=index[i],k=l<<2,p=kind[i],gain=amp[i];
        if(!p&&gain<.046&&!point){rgba[k+3]=0;continue;}
        const b=branch[i],r=blend[i];
        let local=0;
        if(point){
          const xx=gx[i]-focusX,yy=gy[i]-focusY;
          const a=xx/(m?251:332),c=(yy+.21*xx)/(m?141:119);
          const range=a*a+c*c;
          if(!p&&gain<.046&&range>4.8){rgba[k+3]=0;continue;}
          local=f.push/(1+range);
          if(!p)local*=ease((4.8-range)*.41);
        }
        const dx=motion(b,r)+19*local,dy=motion(b+1,r)-12*local,
              ax=motion(b+2,r)-6*local,ay=motion(b+3,r);
        const x=u[i],y=v[i];
        const d=density(near,x+dx,y+dy)+.78*density(farCanopy,x*1.16-24-ax,y*1.16-34+ay);
        let energy=1.64/(1+d*1.44)-.734;
        if(p===1||p===2||p===6){
          const shift=(dy-.35*ax+.21*ay+.14*dx)*(p===1?2.35:p===2?2.99:4)/sy;
          const s=clip(shift,-before[l],after[l]),o=floor(s),idx=l+W*o;
          const moved=grain[idx]+(s===o?0:(s-o)*(grain[idx+W]-grain[idx]));
          energy+=((moved-grain[l])*(p===1?1.21:p===2?1.08:.88))*clip(1-abs(s-shift)*.13);
        }
        const strength=gain*(1+.21*f.force+local*.65)+(!p?local*1.23:0);
        const val=(energy*strength+local*.38*(.57+energy)*gain)*f.rise;
        // A low-sun shadow is a deeper colour of the material beneath it.
        // Protect specular highlights, the joint under the book and dark ink.
        if(val<0){
          rgba[k]=p===3?4:!p?118:p===5?36:77;
          rgba[k+1]=p===3?6:!p?62:p===5?14:34;
          rgba[k+2]=p===3?15:!p?29:p===5?3:16;
          rgba[k+3]=min(!p?75:p===5?110:128,-val*(!p?104:p===4?158:141));
        }else{
          rgba[k]=255;rgba[k+1]=p===5?203:224;rgba[k+2]=p===5?132:169;
          rgba[k+3]=min(120,val*(p===3?29:p===5?82:!p?74:122))*headroom[i];
        }
      }
      tex.putImageData(film,0,0);
      ctx.drawImage(tex.canvas,X,Y,width,height);
    };
  }
  const pass=(sx,sy)=>[grid(sx,sy,-1),grid(sx*.81,sy,0),grid(sx*.81,sy,1)];
  const fine=m?pass(6.45,4.68):pass(6.16,4.52),coarse=pass(8.9,6.3);

  const cloth=surface(br-bx+6,bb-by+8);
  cloth.translate(3-bx,4-by);cloth.clip(cover);cloth.drawImage(photo,0,0);
  function hinge(p){
    const d=p*(m?14:9.25);
    g.translate(bx,by);
    g.transform(1-d*.54/boardWidth,-d/boardWidth,0,1,0,0);
    g.translate(-bx,-by);
  }
  function board(f){
    if(!f.book)return;
    // Only the front board lifts. The text block remains seated in the
    // original footprint with an increasingly narrow reveal at the hinge.
    g.save();g.clip(cover);
    const paper=g.createLinearGradient(br-28,by,br,by);
    paper.addColorStop(0,'#50311d');paper.addColorStop(.68,'#906344');
    paper.addColorStop(1,'#ebc89b');
    g.fillStyle=paper;g.globalAlpha=f.book;
    g.fillRect(bx-1,by-2,boardWidth+4,bb-by+5);g.restore();
    g.save();hinge(f.book);
    g.drawImage(cloth.canvas,bx-3,by-4);
    g.globalCompositeOperation='lighter';g.globalAlpha=f.book*(m?.37:.29);
    g.drawImage(cloth.canvas,bx-3,by-4);g.restore();
    g.save();hinge(f.book);
    const center=fw*(1.14-1.52*ease(f.flash/.69));
    const grad=glint.createLinearGradient(center-74,0,center+49,45);
    grad.addColorStop(0,'#a16122');grad.addColorStop(.19,'#c78e3d');grad.addColorStop(.48,'#fffde4');
    grad.addColorStop(.64,'#fff6bc');grad.addColorStop(.94,'#aa6e23');grad.addColorStop(1,'#a16c32');
    glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
    g.globalAlpha=f.book*(m?.94:.86);g.drawImage(glint.canvas,fx,fy);g.restore();
  }
  function typography(f){
    g.drawImage(print.canvas,ix,iy);
    for(const [i,v] of f.type){
      const mat=i<14?black:burnish;
      g.globalAlpha=v*(m?.99:.88);
      for(const [x,y,r,b] of (parts[i]||[i===20?line:letters[i]]))
        g.drawImage(mat,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }

  function draw(t,q=1){
    if(!t){g.drawImage(photo,0,0);return;}
    const f=air(t),light=q<.7?coarse:fine;
    branches(f);
    g.drawImage(still.canvas,0,0);
    garden(f);
    cast(f);
    light[0](g,f);
    swing(f,q,light);
    board(f);
    typography(f);
    if(t<.37&&!events.length){
      g.globalAlpha=1-ease(t/.37);g.drawImage(photo,0,0);g.globalAlpha=1;
    }
  }
  return {draw,layers,w,h,tap,brush,clear};
}
// file: previews can display the local image but deny reads from its canvas.
// A miniature of just the sampled regions supplies illumination there.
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
    '<button type="button" class="bhnw-branch" aria-label="정원에 저녁 바람 일으키기"></button>'+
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
      // Reuse the decoded responsive poster where possible, even on 1x.
      const poster=section.querySelector('picture img');
      const same=poster&&poster.currentSrc&&poster.currentSrc.includes(small?'hero-m-20261123':'hero-pc-20261123');
      const src=same?poster.currentSrc:'still/bohumnote-hero-'+(small?'m':'pc')+'-20261123.webp';
      const plates=await Promise.all([src,'detail-'+k+'.webp'].map(load));
      if(id!==ticket)return;
      const sample=await samplingImage(plates[0],small);
      if(id!==ticket)return;
      const next=compose(small?mobile:pc,...plates,sample);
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[879,359]:[1930,70]));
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
