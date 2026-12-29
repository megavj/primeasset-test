/* 보험노트 | 연금 · 노을이 번지는 저녁 정원 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,110,1300,233],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,202,154,314],[163,206,265,314],[267,209,370,302],[372,204,474,312],[505,202,598,314],[607,202,703,313],[710,204,812,314],[839,207,942,313],[948,202,1037,314],[1047,202,1153,314],[1150,202,1250,314],[1257,207,1360,302]],"parts":{},"line":[60,333,1360,343],"lines":[[60,333,1360,343]],"words":"보험노트는보험을기록합니다.여유로운내일을준비하세요","foil":[871,472,0,241,117,65],"hold":[[0,270,125,241,1086,182],[1086,270,0,431,1086,182]],"banks":[[0,621,1277,276],[0,905,1277,276],[0,1189,1277,276],[0,1473,1277,276]],"depth":452,"pad":156,"ridge":[418,418,418,417,416,416,415,414,413,413,411,411,411,411,412,413,414,415,416,417,418,419,419,419,420,421,422,423,424,425,425,427,428,429,430,431,431,431,432,433,434,435,436,437,438,438,438,438,438,438,438,437,437,436,435,434,433,433,432,431,431,430,429,428,428,428,429,428,429,429,430,432,434,435,437,437,437,437,436,436,435,434,435,436,436,437,438,438,438,438,437,438,438,439,439,440,440,439,439,440,441,442,443,443,444,445,444,444,444,444,444,444,444,444,443,444,444,445,444,443,443,444,445,445,444,443,443,444,444,443,443,442,441,442,442,443,443,444,444,443,443,443,442,441,441,441,441,441,441,441,441,441,441,441,441,441,441,441,441,441,440,440,440,440,440,440,440,440,440,440,440,440,440,440,440,440,440,440,440,439,438,439,440,440,440,440,439,439,438,437,437,438,439,439,439,440,440,440,439,438,436,435,434,433,434,435,436,436,436,435,434,432,433,433,434,434,433,433,433,433,434,434,434,434,434,434,434,430,426,426,428,431,423,418,414,408,409,402,405,405,407,409,412,411,414,404,401,402,395,396,396,406,406,404,407,397,387,387,392,391,384,382,385,385,392,391,390,397,398,411,402,401,398,397,403,401,401,408,407,407,392,393,384,384,377,379,379,375,379,379,393,394,392,395,395,392,390,386,387,387,386,387,387,388,384,384,385,382,380,382,375,375,370,369,367,369,367,368,371,369,368,370,362,364,365,363,365,364,359,355,354,351,349,350,352,354,354,352,349,346,337,331,331,330,331,331,334,333,334,322,317,309,307,306,303,303,303,304,303,306,300,295],"base":[1415,208,0,1757,689,467,749,508],"chairs":[[1430,229,697,1757,402,439],[1757,245,0,2232,388,444]],"shawl":[1467,229,396,2232,134,331],"shadows":[[1438,628,538,2232,376,72],[1741,643,922,2232,391,73]],"pivots":[[1692,668,205],[2005,688,217]],"land":[[0,235,0,2684,413,93,2172,489],[0,235,421,2684,521,117,2172,489]],"book":[858,399,1055,678],"lamps":[[162,539,51,47,0,[132,512,950,2684,61,55],[5,484,1019,2684,314,214]],[490,632,29,28,2,[473,616,1341,2684,35,33],[402,599,0,2906,178,121]],[577,585,18,22,3,[567,573,186,2906,21,25],[523,559,215,2906,110,87]],[1281,486,32,29,1,[1262,470,333,2906,39,34],[1174,452,380,2906,209,260]]],"grass":[[196,458,597,2906,195,97,349,174],[[221,601,208,467,800,2906,44,118],[246,610,228,469,852,2906,101,135],[318,617,275,468,961,2906,142,133],[373,626,331,469,1111,2906,197,146]]]};
const mobile={"w":1122,"h":1192,"ink":[40,46,765,338],"letters":[[40,50,93,98],[96,46,145,104],[151,51,204,98],[207,51,260,98],[262,48,315,103],[332,50,385,98],[388,46,437,104],[444,47,497,104],[514,46,562,104],[569,48,622,105],[625,46,679,104],[684,46,730,104],[738,46,790,104],[794,88,805,99],[40,128,128,234],[136,132,232,234],[234,135,330,222],[331,130,427,232],[456,128,543,233],[551,128,641,232],[648,130,744,233],[40,262,136,361],[143,257,226,362],[235,257,334,362],[331,257,425,362],[431,262,527,350]],"parts":{},"line":[40,375,527,384],"lines":[[40,375,527,384]],"words":"보험노트는보험을기록합니다.여유로운내일을준비하세요","foil":[105,813,773,0,175,99],"hold":[[0,457,0,346,1086,107],[1086,457,1094,346,36,107]],"banks":[[0,461,832,344],[0,813,832,344],[0,1165,832,344],[0,1517,832,344]],"depth":564,"pad":156,"ridge":[508,509,509,493,494,495,494,495,516,506,508,507,525,527,533,531,530,530,550,552,552,552,552,552,552,552,547,551,550,550,549,548,548,547,548,549,551,552,553,553,553,552,553,554,553,552,551,550,549,548,548,548,549,551,552,553,553,553,554,555,554,554,554,554,555,555,554,553,553,552,553,553,555,555,555,555,555,555,554,554,554,553,552,552,552,552,551,551,552,553,553,554,554,553,553,553,554,555,554,553,554,553,552,552,552,553,553,552,552,551,550,548,547,546,545,546,546,546,545,543,542,541,541,541,541,541,542,543,543,544,545,544,544,544,544,543,541,540,538,537,535,534,533,530,529,528,526,525,523,523,523,523,524,524,523,522,522,519,519,518,515,514,515,514,514,514,512,513,512,510,510,511,511,512,513,513,513,513,512,511,512,510,509,509,507,504,503],"base":[443,512,840,1517,460,344,667,498],"chairs":[[455,531,0,1869,348,412],[733,538,356,1869,360,441]],"shawl":[486,531,724,1869,117,302],"shadows":[[443,907,849,1869,317,65],[686,934,0,2318,364,73]],"pivots":[[642,941,212],[918,976,242]],"land":[[0,470,372,2318,213,137,1122,722],[0,470,593,2318,269,173,1122,722]],"book":[85,696,369,1122],"lamps":[[39,650,37,35,0,[17,631,870,2318,45,40],[0,608,923,2318,150,158]],[425,713,23,24,3,[412,701,1081,2318,27,27],[365,684,1116,2318,131,103]],[463,790,29,27,2,[446,775,1255,2318,35,31],[374,758,0,2499,179,126]],[1059,643,32,28,1,[1040,627,187,2499,39,33],[952,610,234,2499,170,259]]],"grass":[[67,530,412,2499,153,94,273,167],[[108,675,76,568,573,2499,55,95],[132,680,116,541,636,2499,84,122],[172,689,147,560,728,2499,97,124],[210,692,182,580,833,2499,148,105]]]};
function compose(c,photo,detail) {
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
  if(photo.width!==w||photo.height!==h){
    const enlarged=surface(w,h);enlarged.imageSmoothingQuality='high';
    enlarged.drawImage(photo,0,0,w,h);photo=enlarged.canvas;
  }
  const black=stamp(0,0,iw,ih,'#000105'),burnish=stamp(0,0,iw,ih,'#431803');
  // The letterpress, metal, and moving pieces share the original camera.
  function piece([x,y,s,t,W,H]){
    return {x,y,canvas:stamp(s,t,W,H)};
  }
  const put=(o,dx=0,dy=0)=>g.drawImage(o.canvas,o.x+dx,o.y+dy);
  const chairs=c.chairs.map(piece),rug=piece(c.shawl),shadows=c.shadows.map(piece);
  const still=surface(w,h),terrace=piece(c.base);
  still.drawImage(photo,0,0,w,h);
  still.drawImage(terrace.canvas,terrace.x,terrace.y,c.base[6],c.base[7]);
  function pivot(ctx,x,y,angle){
    ctx.translate(x,y);ctx.rotate(angle);ctx.translate(-x,-y);
  }
  const lampData=c.lamps.map(([x,y,width,height,order,a,b])=>
    ({x,y,width,height,order,dim:piece(a),shine:piece(b)}));
  const topAt=(data,x)=>data[clip(Math.round(x/6),0,data.length-1)];
  // Use a convex area around the thin slats so their gaps remain usable.
  // Inverse roll to test the moving silhouette in the rest frame.
  function hit(t,u,v){
    for(let i=letters.length-1;i>=0;i--)
      if(inBox(u,v,letters[i]))return {kind:'letter',i};
    for(let i=0;i<c.lines.length;i++)
      if(inBox(u,v,c.lines[i],6))return {kind:'letter',i:letters.length+i};
    if(inBox(u,v,c.book,3))return {kind:'book'};
    for(let j=1;j>=0;j--){
      const o=chairs[j];
      if(u<o.x-55||v<o.y-20||v>o.y+o.canvas.height+20||u>o.x+o.canvas.width+36)continue;
      const [px,py,R]=c.pivots[j],a=air(t).rock[j],ct=cos(a),st=sin(a);
      const X=u-px-R*a,Y=v-py+R;
      const x=px+X*ct+Y*st,y=py-R-X*st+Y*ct;
      const [l,T,r,b,arm,high,lx,rx,bot]=m?
        (j?[737,540,890,816,1058,689,735,1096,981]:[456,530,599,806,776,678,460,800,945]):
        (j?[1760,246,1948,545,2117,394,1756,2143,693]:[1430,229,1634,534,1802,395,1451,1831,673]);
      if(y<T-9||y>bot||x<l-29||x>rx+5)continue;
      const slant=clip((y-T)/(b-T))*(m?72:70);
      if(y<b&&x>l+(j?slant-12:min(24,slant)-13)&&
         (x<r+slant+9||y>high-6&&x<arm+4))return {kind:'chair',i:j};
      if(y>=b-5&&y<bot&&x>(y>bot-62?lx-4:l+44)&&x<rx+3)return {kind:'chair',i:j};
    }
    for(let i=0;i<lampData.length;i++){
      const a=lampData[i];
      if(abs(u-a.x)<a.width*.68+(m?15:8)&&v>a.y-1.54*a.height-7&&v<a.y+.84*a.height+9)
        return {kind:'lamp',i};
    }
    return {kind:v<topAt(c.ridge,u)+9?'sky':'garden'};
  }
  const events=[],trail=[],gusts=[],advance=[0,0,0];
  let prev=null;
  function clear(){
    events.length=trail.length=gusts.length=0;
    advance.fill(0);prev=null;cloudTime=-1;
  }
  function tap(t,x,y){
    const e={...hit(t,x,y),t,x,y};
    if(e.kind==='sky'){
      const last=gusts[gusts.length-1];
      if(!last||t-last.t>.56){
        const v=y+(m?.144*(x-580):.163*(x-1540));
        const shift=(m?[156,335,462]:[54,158,284]).map(z=>
          (m?84:67)*(.21+.79*(1-ease(abs(v-z)/(m?183:162)))));
        gusts.push({t,shift});
      }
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

  // The photograph sits part-way up the rising slope. Zero means the
  // light in the still, not the deepest shade. Smooth joins at both ends.
  const day=i=>2.26+i*9.5+(i?(hash(i+46)-.5)*1.45:0);
  const crest=i=>1-.11*hash(i+12);
  function pulse(time){
    if(time<=0)return 0;
    if(time<day(0))return crest(0)*sin(PI*.5*time/day(0));
    let j=floor((time-day(0))/9.5);
    if(time<day(j))j--;else if(time>=day(j+1))j++;
    const phase=(time-day(j))/(day(j+1)-day(j));
    const low=.45+.08*hash(j+57),shade=1-.095*hash(j+88);
    return phase<low?crest(j)-(crest(j)+shade)*ease(phase/low):
      -shade+(crest(j+1)+shade)*ease((phase-low)/(1-low));
  }

  function air(t){
    const {p,k,phase,a}=wind(t),rise=ease(t/.63);
    const f={t,p,k,phase,rise,dx:0,dy:0,type:[],leaf:0,where:null,flow:0,flap:0,flip:0,
      rock:[0,0],knock:[0,0],book:0,flash:0,press:[0,0,0,0],banks:[],shift:advance.slice()};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.4){trail.splice(n,1);continue;}
      const v=.52*ease(age/.135)*exp(-age*3.67);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=gusts.length-1;n>=0;n--){
      const {t:start,shift}=gusts[n],u=ease((t-start)/1.41);
      for(let i=0;i<3;i++){
        f.shift[i]+=u*shift[i];
        if(u===1)advance[i]+=shift[i];
      }
      if(u===1)gusts.splice(n,1);
    }
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],{kind,i}=e,s=t-e.t,age=s/(m?1.08:1);
      if(s<0)continue;
      if(s>5.7){events.splice(n,1);continue;}
      if(kind==='letter')f.type.push([i,ease(age/.14)*(1-ease((age-.35)/.87))]);
      if(kind==='book'&&age<1.39&&!f.book){
        f.book=ease(age/.18)*(1-ease((age-1.02)/.35));f.flash=age;
      }
      if(kind==='sky'&&f.banks.length<4)
        f.banks.push({x:e.x,y:e.y,age});
      if(kind==='garden'){
        const level=ease(age/.223)*(1-ease((age-.42)/1.8));
        if(level>f.leaf){f.leaf=level;f.where=e;}
      }
      if(kind==='lamp'){
        for(let j=0;j<4;j++){
          const u=age-abs(i-j)*.38;
          const flare=(.72*ease(u/(i===j?.34:.64))+.28*ease(u/1.06))*(1-ease((u-.78)/1.49));
          f.press[j]=max(f.press[j],flare*(i===j?1:.79));
        }
      }
      if(kind==='chair'){
        const knock=(d,rate)=>d<0?0:sin(d*rate)*exp(-.65*max(0,d-.32))*(1-ease((d-2.65)/1.31));
        f.knock[i]+=knock(s,m?4.56:4.69);
        f.knock[1-i]+=.63*knock(s-.32,m?4.12:4.39);
      }
    }
    // Each material receives light from the same sky at a different time.
    f.wave=delay=>{
      let peak=0;
      for(const bank of f.banks){
        const t=bank.age-delay;
        peak=max(peak,ease(t/.47)*(1-ease((t-.76)/1.93)));
      }
      return peak;
    };
    f.lux=delay=>{
      const free=pulse(t-delay),lit=f.wave(delay);
      return free+((m?1.59:1.42)-free)*lit;
    };
    f.flow=rise*(.38*sin(1.86*t+.31*sin(.736*t)+.25*sin(.399*t))+.19*sin(1.12*t+.62)
       +.12*sin(2.42*t-1.3)+p*(.73*cos(2.13*(a-.87))+.18*sin(3.53*a-1.57)));
    for(let j=0;j<2;j++){
      const d=f.knock[j];
      const shove=(m?.096:.079)*Math.tanh(d*1.32)/.866;
      const free=(.0091+.0078*p)*sin((j?2.62:2.24)*t-1.34*j+.32*sin(.78*t))+.0042*f.flow;
      f.rock[j]=clip(shove+rise*free*(1-min(1,abs(d)))+.003*f.dx,-.10,.10);
    }
    f.flip=Math.tanh(f.knock[0]+.4*f.leaf);
    f.flap=(m?11:8.5)*(.82*f.flow+.35*p*sin(a*4.14)+.32*rise*sin(2.4*t+.24)+.48*f.dx+.91*f.leaf)
      +(m?19:14)*f.flip;
    f.flap=clip(f.flap,-29,29);
    return f;
  }
  // A band-limited stochastic texture, addressed in the local coordinates
  // of the moving cloud layers. No frame-to-frame randoms.
  const field=(()=>{
    const a=new Float32Array(65536),b=new Float32Array(a.length);
    let seed=61426;
    function rnd(){seed=Math.imul(1664525,seed)+1013904223|0;return seed/2147483648;}
    for(let i=0;i<a.length;i++)a[i]=rnd()+rnd()+rnd();
    for(let i=0;i<a.length;i++){
      const row=i&65280;
      b[i]=a[i]*6+4*(a[row|((i-1)&255)]+a[row|((i+1)&255)])+a[row|((i-2)&255)]+a[row|((i+2)&255)];
    }
    for(let i=0;i<a.length;i++)a[i]=(b[i]*6+4*(b[(i-256)&65535]+b[(i+256)&65535])+b[(i-512)&65535]+b[(i+512)&65535])/70;
    // Duplicate the first column and row so all four neighbours of a
    // bilinear sample are contiguous even where the field wraps.
    const tile=new Float32Array(257*257);
    for(let y=0;y<=256;y++){
      const row=(y&255)<<8;
      tile.set(a.subarray(row,row+256),y*257);
      tile[y*257+256]=a[row];
    }
    return tile;
  })();
  function noise(x,y){
    const u=floor(x),v=floor(y),p=x-u,q=y-v;
    const k=(v&255)*257+(u&255);
    return (1-q)*(field[k]*(1-p)+field[k+1]*p)+q*(field[k+257]*(1-p)+field[k+258]*p);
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
      g.save();g.translate(R*a*.97,-a*R*.021);
      pivot(g,x,y,a*.94);put(shadows[j]);g.restore();
    }
  }
  const hem=surface(rug.canvas.width+100,rug.canvas.height);
  function shawl(ctx,f,q){
    const W=rug.canvas.width,H=rug.canvas.height,am=f.flap;
    const head=m?115:109;
    hem.clearRect(0,0,W+100,H);
    hem.drawImage(rug.canvas,0,0,W,head,50,0,W,head);
    // A fixed upper fold transitions into a trailing hem. Destination rows
    // share integer boundaries even during lift, before the chair is rotated.
    const lift=(m?11:7)*f.flip*f.flip+abs(am)*.072;
    const step=q<.7?6:3;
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
  // The right seat has
  // no loose fabric so reuse its varnish until the exposure changes.
  let varnish=-1000;
  const bodies=chairs.map(o=>surface(o.canvas.width+80,o.canvas.height+10));
  function swing(f,q){
    for(let j=0;j<2;j++){
      const o=chairs[j],ctx=bodies[j],x=o.x-40,y=o.y-5;
      const light=Math.round(64*(f.lux(.815+j*.175)+.08*f.flow+.046*f.dx));
      if(!j||light!==varnish){
        if(j)varnish=light;
        ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);
        ctx.save();ctx.translate(-x,-y);
        ctx.drawImage(o.canvas,o.x,o.y);
        if(!j)shawl(ctx,f,q);
        ctx.globalCompositeOperation='source-atop';
        ctx.globalAlpha=clip(abs(light)*(light<0?.97:.71)/64);
        ctx.drawImage(seatGlaze[j][light>0?1:0],x,y);
        ctx.restore();
      }
      g.save();roll(g,j,f.rock[j]);
      g.drawImage(ctx.canvas,x,y);g.restore();
    }
  }


  // Crossfade advancing clouds only in the extended margins.
  const {depth,pad,banks}=c,scaleSky=(m?.338:.240);
  const W=Math.round(w*scaleSky),H=Math.round(depth*(m?.41:.381));
  const total=Math.round((w+pad*2)*scaleSky);
  const display=surface(W,H),exposed=surface(W,H);

  function layerMask(i){
    const alpha=surface(total,H),a=alpha.createImageData(total,H);
    let top=H,end=0;
    for(let j=0;j<H;j++)for(let u=0;u<total;u++){
      const x=u/scaleSky-pad,y=j*depth/H;
      const slant=y+(m?.144*(x-580):.163*(x-1540))+11*sin(.012*x+i*.94);
      const fade=i===0?ease(((m?297:130)-slant)/79):ease((slant-(m?356:176))/90);
      if(fade>0){
        top=min(top,j);end=max(end,j+1);
        a.data[(j*total+u)*4+3]=255*fade;
      }
    }
    alpha.putImageData(a,0,0);return [alpha.canvas,top,end-top];
  }
  const masks=[layerMask(0),null,layerMask(2)];
  const strata=banks.map(rect=>{
    const base=surface(total,H);base.drawImage(detail,...rect,0,0,total,H);
    return masks.map(mask=>{
      if(!mask)return [base.canvas,0];
      const [alpha,y,h]=mask,a=surface(total,h);
      a.drawImage(base.canvas,0,-y);
      a.globalCompositeOperation='destination-in';a.drawImage(alpha,0,-y);
      return [a.canvas,y];
    });
  });
  // Omit the transparent upper rows of the fixed landscape.
  const horizon=c.hold[0][1],land=surface(w,h-horizon);
  land.drawImage(still.canvas,0,-horizon);
  land.globalCompositeOperation='destination-out';
  for(const [x,y,s,t,W,H] of c.hold)land.drawImage(detail,s,t,W,H,x,y-horizon,W,H);
  const cells=68,lines=43,exposure=surface(cells,lines),front=exposure.createImageData(cells,lines);
  const grid=()=>new Float32Array(cells*lines),fold=grid(),strand=grid(),peak=grid();
  const slant=m?.145:.164;
  for(let j=0;j<lines;j++)for(let i=0;i<cells;i++){
    const x=w*(i+.5)/cells,y=depth*(j+.5)/lines,n=j*cells+i,h=y+slant*x;
    fold[n]=12*noise(x*.006,h*.032);
    strand[n]=ease(.41+.86*noise(x*.006,(h+.41*fold[n])*.19));
    const free=m?max(ease((y-246+.13*x)/191),ease((x-614)/254)):
                 max(ease((y-302)/112),ease((x-1101)/300));
    peak[n]=255*(.42+.58*free);
  }
  function cloudLight(f){
    for(let j=0;j<lines;j++)for(let i=0;i<cells;i++){
      const n=j*cells+i,x=w*(i+.5)/cells,y=depth*(j+.5)/lines;
      let energy=0;
      for(const bank of f.banks){
        const u=x-bank.x-71*ease(bank.age/1.4),v=y-bank.y+u*slant+fold[n];
        const wait=max(0,abs(u)-(m?130:94))*(m?.00168:.00141)+max(0,abs(v)-21)*.008;
        const age=bank.age-wait+.24*(strand[n]-.25);
        if(age<=0)continue;
        const fade=ease(age/.28)*(1-ease((age-.52)/1.36));
        const striation=.33+.67*strand[n]+.39*ease(age/.65);
        energy=max(energy,fade*striation*(1-ease((wait-.42)/1.48)));
      }
      front.data[n*4+3]=peak[n]*clip(energy*(m?1.19:.98));
    }
    exposure.putImageData(front,0,0);
  }
  const speeds=m?[11.1,21.2,29.9]:[14.2,23.1,30.2],lengths=[193,170,160];
  function drawBanks(ctx,f,kind){
    for(const i of [1,0,2]){
      const travel=lengths[i];
      const distance=f.phase*speeds[i]+5.2*(sin(f.t*.52+i)-sin(i))
        +f.dx*(4.7+i*2.2)+f.dy*2.8+f.shift[i];
      const a=distance/travel,u=a-floor(a),blend=ease((u-.21)/.58);
      const x=(u*travel-pad)*scaleSky;
      const [im,y]=strata[kind][i];
      if(blend<1){ctx.globalAlpha=i===1?1:1-blend;ctx.drawImage(im,x,y);}
      if(blend>0){ctx.globalAlpha=blend;ctx.drawImage(im,x-travel*scaleSky,y);}
    }
    ctx.globalAlpha=1;
  }
  let cloudTime=-1;
  function sunset(f,q){
    const busy=f.banks.length>1||(f.banks.length&&events.length>3);
    const tick=floor(f.t*(q<.67?15:busy?17:24));
    if(tick!==cloudTime){
      cloudTime=tick;
      const noon=pulse(f.t-.095);
      drawBanks(display,f,0);
      drawBanks(exposed,f,noon>0?1:2);
      display.globalAlpha=abs(noon);display.drawImage(exposed.canvas,0,0);display.globalAlpha=1;
      if(f.banks.length){
        drawBanks(exposed,f,3);
        cloudLight(f);
        exposed.globalCompositeOperation='destination-in';
        exposed.drawImage(exposure.canvas,0,0,W,H);
        exposed.globalCompositeOperation='source-over';
        display.drawImage(exposed.canvas,0,0);
      }
    }
    g.drawImage(display.canvas,0,0,w,depth);
  }

  // Four independently rooted clumps. The atlas contains only a low-resolution
  // reveal plate and the feather masks. Recover the actual gold/green fibres
  // from the decoded photograph once, even on file: with canvas reads disabled.
  const [grassBack,grassRoots]=c.grass;
  const grassPlate=piece(grassBack);
  const grasses=grassRoots.map(([px,py,...rect])=>{
    const mask=piece(rect),{x,y,canvas}=mask;
    const cut=surface(canvas.width,canvas.height);
    cut.drawImage(still.canvas,x,y,canvas.width,canvas.height,0,0,canvas.width,canvas.height);
    cut.globalCompositeOperation='destination-in';cut.drawImage(canvas,0,0);
    return {x,y,canvas:cut.canvas,px,py};
  });
  // The front rail, notebook and garden lantern stay in front of the grass.
  const grassGate=new Path2D(m?
    'M63 490H404V692H182V670L63 673Z':
    'M199 421H565V614H516L501 600L494 589H487L480 600L462 614L384 627L310 601L218 608L212 586V568H199Z');
  // Smaller beds sit at different depths. Keep all their edges in foliage.
  // Co-ordinates are outside the solid silhouettes of posts, path and book.
  const shrubs=(m?[
    [0,531,82,61,5], [0,550,75,46,3],
    [0,702,83,144,10], [0,783,84,72,5],
    [303,620,108,72,7],
    [372,679,37,48,4], [371,735,47,75,6],
    [450,641,59,89,6], [482,720,58,89,5],
    [607,714,146,91,5], [704,717,142,104,7],
    [831,715,90,100,5], [945,698,72,110,5],
    [1057,699,65,119,8], [1012,736,99,86,5],
    [913,582,117,78,4], [1085,539,37,114,3]
  ]:[
    [0,466,125,116,5], [0,622,117,102,9],
    [200,592,201,132,9], [224,653,160,71,6], [368,657,103,67,6],
    [514,549,44,64,3], [596,519,113,92,9],
    [644,541,109,94,7], [715,499,136,124,8],
    [769,519,87,110,7], [711,449,134,77,4],
    [1058,478,142,116,6], [1152,496,91,101,4],
    [1305,522,152,52,4], [1310,445,150,53,5],
    [1581,417,128,53,3], [1805,408,135,61,4],
    [1970,380,153,52,4], [2073,375,99,96,3]
  ]).map(([x,y,W,H,s],i)=>{
    const ctx=surface(W,H);
    ctx.drawImage(still.canvas,x,y,W,H,0,0,W,H);
    ctx.globalCompositeOperation='destination-in';
    for(const edge of [ctx.createLinearGradient(0,0,W,0),ctx.createLinearGradient(0,0,0,H)]){
      edge.addColorStop(0,'transparent');edge.addColorStop(.19,'#000');
      edge.addColorStop(.73,'#000');edge.addColorStop(1,'transparent');
      ctx.fillStyle=edge;ctx.fillRect(0,0,W,H);
    }
    return {x,y,X:x+W*.5,Y:y+H*.37,H,s,i,canvas:ctx.canvas};
  });
  const bedEdges=new Path2D();
  for(const o of shrubs)bedEdges.rect(o.x,o.y,o.canvas.width,o.H);
  function garden(f,q){
    const {t,flow,rise,p,where,leaf,dx,dy}=f;
    // Distance controls the arrival of the front. Stalks remain rooted and
    // spring back a little behind the gust, with the same drift as the shawl.
    // Keep earlier gusts alive during rapid taps. Each clump takes the
    // strongest passing front locally, without jumping to a new origin.
    const fronts=[];
    if(leaf&&where){
      fronts.push([where,leaf]);
      for(const e of events){
        if(e===where||e.kind!=='garden')continue;
        const age=(t-e.t)/(m?1.08:1);
        if(age>0&&age<2.22)fronts.push([e,ease(age/.223)*(1-ease((age-.42)/1.8))]);
      }
    }
    function pressure(x,y){
      let push=0;
      for(const [e,level] of fronts){
        const d=hypot(x-e.x,(y-e.y)*.78);
        const age=t-e.t-min(.7,d/(m?690:785));
        if(age<=0)continue;
        const reach=.24+.76/(1+(d/240)**2);
        push=max(push,level*reach*ease(age/.22)*(.82+.29*cos(5.5*age-1.68)));
      }
      return push;
    }
    g.save();g.clip(bedEdges);
    for(const o of shrubs){
      const {x,y,X,Y,H,s,i}=o;
      if(q<.7&&s<=4&&!leaf)continue;
      const drag=pressure(X,Y),lag=1.38*t+X*.008+.44*i+.27*sin(t*.83+i);
      const gust=drag*(m?2.45:1.91),ambient=flow*.48+(.24+.32*p)*rise*sin(lag);
      // The lower edge stays fixed. The tips follow the breeze and drop
      // with increasing deflection. The darker undergrowth stays behind.
      const bend=clip((ambient+.54*dx+gust)*s/H,-.23,.36);
      const fall=1-.52*bend*bend+.013*dy;
      g.save();g.transform(1,0,-bend,fall,bend*(y+H),(1-fall)*(y+H));
      put(o);g.restore();
    }
    g.restore();
    g.save();g.clip(grassGate);
    g.drawImage(grassPlate.canvas,grassPlate.x,grassPlate.y,grassBack[6],grassBack[7]);
    for(let i=0;i<grasses.length;i++){
      const o=grasses[i],{px,py}=o;
      const push=pressure(px+(m?40:47),py-69);
      const phase=1.78*t-i*.41+.28*sin(t*.93+i);
      const flex=(.052*flow+.021*dx-.014*dy+
           rise*(.013+.012*p)*sin(phase)+.008*rise*sin(2.67*t-.87*i));
      const angle=clip(flex+push*(m?.405:.279)*(1.03-.049*i),-.09,m?.456:.327);
      g.save();pivot(g,px,py,angle);put(o);g.restore();
    }
    g.restore();
  }

  // Low frequency irradiance, computed on the actual leaves, joints and
  // surfaces of the deck. The original high-frequency grain remains in place.
  const reflections=c.land.map(a=>({...piece(a),width:a[6],height:a[7]}));
  function ground(f){
    const light=f.lux(.528)+.041*f.dx;
    const o=reflections[light<0?0:1];
    g.save();g.globalAlpha=clip(abs(light)*(light<0?1:.68));
    g.drawImage(o.canvas,o.x,o.y,o.width,o.height);
    g.restore();
  }
  const seatGlaze=chairs.map((o,j)=>{
    const x=o.x-40,y=o.y-5,w=o.canvas.width+80,h=o.canvas.height+10;
    const warm=surface(w,h),cool=surface(w,h);
    for(const ctx of [warm,cool]){
      const direct=ctx===warm;
      const tint=ctx.createLinearGradient(0,0,w*.24,h);
      if(direct){
        tint.addColorStop(0,'rgba(255,201,118,.41)');
        tint.addColorStop(.46,'rgba(244,132,42,.12)');
        tint.addColorStop(.60,'rgba(255,189,85,.24)');
        tint.addColorStop(.83,'rgba(205,81,23,.048)');
        tint.addColorStop(1,'rgba(249,152,68,.17)');
      }else{
        tint.addColorStop(0,'rgba(50,43,71,.38)');
        tint.addColorStop(.43,'rgba(24,28,56,.45)');
        tint.addColorStop(.80,'rgba(14,17,37,.38)');
        tint.addColorStop(1,'rgba(14,19,39,.48)');
      }
      ctx.fillStyle=tint;ctx.fillRect(0,0,w,h);
    }
    return [cool.canvas,warm.canvas];
  });
  function lanterns(f){
    for(let j=0;j<4;j++){
      const a=lampData[j],hot=f.press[j],delay=.19+a.order*.51;
      const daylight=f.lux(delay);
      // A real frosted pane keeps a soft core even before the wick rises.
      const fade=ease((daylight+.70)/1.50),night=1-fade;
      const dim=clip(.69*fade*f.rise*(1-hot*1.38));
      g.globalAlpha=dim;put(a.dim);
      const level=.68*night*f.rise+hot*(m?1.21:1.04);
      if(level>.001){
        g.globalAlpha=clip(level);
        put(a.shine);
        if(hot||night>.001){
          g.globalCompositeOperation='screen';
          g.globalAlpha=clip(.19*night*f.rise+hot*(m?.77:.61));put(a.shine);
          g.globalCompositeOperation='source-over';
        }
      }
    }
    g.globalAlpha=1;
  }
  // The book never lifts. A narrow, tilted aperture moves over the brass
  // tooling and picks out the ridges of blue cloth in the same passage.
  const [bx,by,br,bb]=c.book;
  const metal=stamp(fs,ft,fw,fh,'#9d5e24');
  const bw=br-bx,bh=bb-by,gw=ceil(fw*.84);
  const linen=surface(bw,bh),aperture=surface(gw,bh),glint=surface(gw,bh);
  const bookEdge=surface(bw,bh);
  {
    const edge=bookEdge.createLinearGradient(0,0,bw,0);
    edge.addColorStop(0,'rgba(255,190,117,.55)');
    edge.addColorStop(.055,'rgba(213,102,47,.08)');
    edge.addColorStop(.16,'rgba(225,125,42,0)');
    edge.addColorStop(.76,'rgba(202,135,63,0)');
    edge.addColorStop(.867,'rgba(247,149,60,.29)');
    edge.addColorStop(.94,'rgba(255,200,115,.11)');
    edge.addColorStop(1,'rgba(245,140,59,0)');
    bookEdge.fillStyle=edge;bookEdge.fillRect(0,10,bw,bh-28);
    linen.drawImage(photo,bx,by,bw,bh,0,0,bw,bh);
    linen.globalCompositeOperation='multiply';
    linen.fillStyle='#e39155';linen.fillRect(0,0,bw,bh);
    linen.globalCompositeOperation='source-over';
    linen.drawImage(bookEdge.canvas,0,0);
    linen.drawImage(stamp(fs,ft,fw,fh,'#f6bc7e'),fx-bx,fy-by);
    const pixels=aperture.createImageData(gw,bh);
    for(let y=0;y<bh;y++)for(let x=0;x<gw;x++){
      const v=y+by-fy-.4*fh;
      const u=abs(x-gw*.5+v*.246)/fw;
      const tail=ease((bh-y-15)/43)*ease((y-4)/28);
      const strength=tail*(.83*ease(1-u/.117)+.17*ease(1-u/.204));
      pixels.data[(y*gw+x)*4+3]=255*strength;
    }
    aperture.putImageData(pixels,0,0);
  }
  function glimmer(f){
    const light=f.lux(1.27),tapped=f.wave(1.27);
    g.save();
    if(light>0){
      g.globalAlpha=clip(light*.67);
      g.drawImage(bookEdge.canvas,bx,by);
    }
    g.globalAlpha=f.rise*clip(.34-.16*light)+f.book*.22;
    g.drawImage(metal,fx,fy);
    const strength=f.book||.73*tapped;
    if(strength>.01){
      let p=f.flash;
      if(!f.book)p=f.banks[0].age-1.27;
      const at=fx+fw*(-.157+1.21*p)-gw*.5,x=floor(at);
      glint.globalCompositeOperation='source-over';glint.clearRect(0,0,gw,bh);
      glint.drawImage(linen.canvas,bx-x,0);
      glint.globalCompositeOperation='destination-in';
      glint.drawImage(aperture.canvas,at-x,0);
      // Screen compresses the shoulder rather than clipping foil highlights.
      g.globalCompositeOperation='screen';
      g.globalAlpha=strength*(m?1:.92);g.drawImage(glint.canvas,x,by);
    }
    g.restore();
  }

  const print=surface(iw,ih);
  print.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  print.globalCompositeOperation='destination-in';print.drawImage(black,0,0);
  function typography(f){
    g.drawImage(print.canvas,ix,iy);
    for(const [i,v] of f.type){
      if(v<.001)continue;
      const mat=i<14?black:burnish;
      g.globalAlpha=v*(m?.99:.89);
      const [x,y,r,b]=i>=letters.length?c.lines[i-letters.length]:letters[i];
      g.drawImage(mat,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  function draw(t,q=1){
    if(!t){g.drawImage(photo,0,0,w,h);cloudTime=-1;return;}
    const f=air(t);
    sunset(f,q);
    g.drawImage(land.canvas,0,horizon);
    garden(f,q);
    cast(f);
    ground(f);
    lanterns(f);
    swing(f,q);
    glimmer(f);
    typography(f);
    if(t<.53){
      g.globalAlpha=1-ease(t/(events.length?.21:.53));
      g.drawImage(photo,0,0,w,h);g.globalAlpha=1;
    }
  }
  return {draw,layers,w,h,tap,brush,clear};
}

  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="노을빛을 정원에 비추기"></button>'+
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[829,335]:[1690,106]));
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
