/* 보험노트 | 연말정산 실사 · 저녁의 책상 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"paper":[1688,455,0.751],"count":[0.27,-0.0038,0.204,954,537],"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"line":[711,495,1200,506],"foil":[1480,295,0,295,177,116],"patch":[184,295,88,158],"glass":[1708,166,406,238,280,295,276,162],"sprites":[[0,464,69,37],[77,464,50,40],[135,464,67,38],[210,464,40,30],[258,464,33,27],[299,464,41,23]],"leaf":[348,464,202,141]};
const mobile={"w":1122,"h":1192,"paper":[478,733,0.914],"count":[0.351,-0.0103,0.2815,331.5,949.5],"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"line":[40,442,575,451],"foil":[174,640,0,410,240,141],"patch":[247,410,88,158],"glass":[500,554,568,244,343,410,386,166],"sprites":[[0,583,69,37],[77,583,50,40],[135,583,67,38],[210,583,40,30],[258,583,33,27],[299,583,41,23]],"leaf":[348,583,202,141]};
// All motion is registered to the native pixels of the selected still.
// Retain the stationary frame and repair only the exposed regions.
function compose(c,photo,detail){
  const {w,h,ink,letters,parts,line,paper:[px,py,ps]}=c,m=h>w;
  const [ix,iy,iw,ih]=ink;
  const {min,max,ceil,floor,round,sin,cos,hypot,exp,abs,PI}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
  function surface(width,height){
    const el=document.createElement('canvas');el.width=width;el.height=height;
    return el.getContext('2d');
  }
  function cut(img,x,y,W,H){
    const a=surface(W,H);a.drawImage(img,x,y,W,H,0,0,W,H);return a;
  }
  function mask(box,color){
    const a=cut(detail,...box);
    a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,...box.slice(2));
    return a.canvas;
  }
  const g=surface(w,h),layers=[g.canvas];
  g.drawImage(photo,0,0);
  const restore=(x,y,W,H)=>g.drawImage(photo,x,y,W,H,x,y,W,H);
  const cover=new Path2D(m?
    'M115 523Q114 513 126 513Q160 508 185 511L442 529Q460 531 460 551L460 964Q460 983 443 985L174 1004Q117 1006 117 991Z':
    'M1394 190Q1394 180 1406 180Q1435 176 1458 179L1680 198Q1696 198 1696 219L1695 591Q1695 612 1679 612L1448 635Q1390 637 1391 625Z');
  const lamp=new Path2D(m?
    'M1122 375Q965 375 925 552Q918 576 1058 579L1061 799L1047 832L984 863L979 929H1122Z':
    'M1976 0Q1934 40 1923 141Q1921 163 2100 164L2101 434L2078 477L2020 506L2018 568H2172V0Z');
  const pane=new Path2D(m?'M453 522H1122V802H454Z':'M1602 0H2172V410H1602Z');
  const inBox=(x,y,[l,t,r,b],pad=0)=>x>=l-pad&&y>=t-pad&&x<r+pad&&y<b+pad;
  const events=[],trail=[];
  let prev=null;
  function clear(){events.length=trail.length=0;prev=null;}
  function hit(x,y){
    for(let i=letters.length-1;i>=0;--i)
      if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:20};
    const row=counter.hit(x,y);
    if(row!==null)return {kind:'abacus',row};
    if(g.isPointInPath(cover,x,y)||inBox(x,y,m?[442,534,471,984]:[1676,205,1707,602]))return {kind:'book'};
    const a=(x-px)/ps,b=(y-py)/ps;
    if(a>31&&a<495&&b>(a>334?4:57)&&b<248)return {kind:'receipt'};
    if(g.isPointInPath(lamp,x,y))return {kind:'lamp'};
    if(g.isPointInPath(pane,x,y))return {kind:'window'};
    return {kind:'air'};
  }
  function tap(t,x,y){
    const e={...hit(x,y),t,x,y};
    if(events.length>=36)events.shift();
    events.push(e);return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.44)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1.2)return;
    const mag=clip(l/max(.017,t-last.t)/1490,.04,1)*(touch?1.5:1);
    if(trail.length>=18)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events.at(-1).t>.37))tap(t,x,y);
  }
  // Smooth asymmetric envelope shared by the street, lamp and free paper.
  function atmosphere(t){
    const start=k=>6.83*k+(k?hash(k+68)*2.54:0);
    let k=floor(t/6.83);if(start(k)>t)k--;
    const a=t-start(k),p=ease(a/1.48)*(1-ease((a-1.48)/(2.53+hash(k)*1.6)));
    const f={t,p,type:[],taps:[],win:[],lamp:0,book:0,flash:0,paper:[0,0,0],air:0,u:0,v:0,x:0,y:0};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.54){trail.splice(n,1);continue;}
      const v=.45*ease(age/.13)*exp(-age*3.45);
      f.u+=v*e.u;f.v+=v*e.v;
      if(n===trail.length-1){f.x=e.x;f.y=e.y;}
    }
    f.u=Math.tanh(f.u);f.v=Math.tanh(f.v);
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],age=(t-e.t)/(m?1.11:1),{kind,i}=e;
      if(age<0)continue;
      if(age>4.6){events.splice(n,1);continue;}
      const pulse=(up,hold,end)=>ease(age/up)*(1-ease((age-hold)/(end-hold)));
      if(kind==='letter'&&age<1.37)f.type.push([i,pulse(.13,.41,1.37)]);
      if(kind==='book'){
        const lift=pulse(.38,.46,1.56);
        if(lift>f.book){f.book=lift;f.flash=age;}
      }
      if(kind==='abacus'&&age<2.7)for(const d of [0,-1,1,-2,2])if(e.row+d>=0&&e.row+d<11)f.taps.push({row:e.row+d,t:e.t+.105*abs(d)});
      if(kind==='receipt')for(let j=0;j<3;j++){
        const z=age-.117*j;
        const fold=ease(z/.267)*(1-ease((z-.267)/.46))+.53*ease((z-.47)/.4)*(1-ease((z-.88)/.82));
        f.paper[j]=max(f.paper[j],fold);
      }
      if(kind==='window'&&f.win.length<6)f.win.push({...e,age});
      if(kind==='lamp')f.lamp=max(f.lamp,pulse(.31,.45,2.46));
      if(kind==='air'){
        const r=pulse(.35,.42,2.25);
        if(r>f.air){f.air=r;f.x=e.x;f.y=e.y;f.age=age;}
      }
    }
    return f;
  }

  // Each affected spindle is registered in its own tilted coordinate system.
  // Only these wells are replaced. Their dividing rail never moves.
  const counter=(()=>{
    const [a,b,d,X,Y]=c.count,[sx,sy,sw,sh]=c.patch;
    const rods=[267,379,492,603,713,823,931,1039,1145,1251,1358].map((x,i)=>
      [x,[310,301,291,282,272,262,252,243,233,224,214][i],.075+i*.0134]);
    function hit(x,y){
      const u=(x-X)/a,v=(y-Y-u*b)/d;
      if(v<267-u*.082-25||v>783-u*.084+17||u<107+.06*v||u>1442+.20*v)return null;
      let index=0,near=Infinity;
      rods.forEach(([r,s,h],i)=>{
        const diff=Math.abs(u-r-(v-s)*h);
        if(diff<near){index=i;near=diff;}
      });
      return index;
    }
    // Two pairs run up the rod in succession, stop against the beam
    // and separate in reverse order as they settle back into the tray.
    function draw(t,taps){
      const moving=[];
      for(const {row,t:at} of taps){
        const age=(t-at)/(m?1.11:1);
        if(age<=0||age>2.1)continue;
        const r=moving[row]??=[0,0,0];
        for(let k=0;k<3;++k){
          const z=age-[.054,0,.118][k];
          const slide=ease(z/.233)*(1-ease((z-[.71,.86,.56][k])/1.06));
          const bounce=ease((z-.233)/.065)*(1-ease((z-.298)/.111));
          r[k]=Math.max(r[k],slide-.062*bounce);
        }
      }
      moving.forEach(([top,first,last],i)=>{
        const [x,y,h]=rods[i],p=Math.max(top,first,last);
        if(!p)return;
        g.save();
        g.transform(a,b,0,d,X,Y);
        g.transform(1,-.08,h,1,x,y);
        g.beginPath();
        g.rect(-56,-33,112,89+i*.49);
        g.rect(-56,82+i*.65,112,281-i*.45);
        g.clip();
        g.drawImage(detail,sx,sy,sw/2,sh,-56,-34,112,400);
        function slide(from,height,at,light){
          g.drawImage(detail,sx+sw/2,sy+from*sh/200,sw/2,height*sh/200,-56,at,112,height*2);
          if(light>0){
            g.globalCompositeOperation='lighter';
            g.globalAlpha=light*(m?.35:.27);
            g.drawImage(detail,sx+sw/2,sy+from*sh/200,sw/2,height*sh/200,-56,at,112,height*2);
            g.globalCompositeOperation='source-over';g.globalAlpha=1;
          }
        }
        const gap=m?106:100;
        slide(0,40,-36+top*39,top);
        slide(41,71,173-gap*first,first);
        slide(113,71,265-gap*last,last);
        // Hand the final subpixel of travel back to the original grain.
        if(p<.03){
          const u=Math.floor(X+x*a)-24,v=Math.floor(Y+y*d+x*b)-14;
          g.setTransform(1,0,0,1,0,0);
          g.globalAlpha=1-ease(p/.03);
          g.drawImage(photo,u,v,78,121,u,v,78,121);
        }
        g.restore();
      });
    }
    return {hit,draw};
  })();

  // Window groups use the actual lens shapes recovered from the second
  // exposure. Their sizes track the distance of each apartment block.
  const [wx,wy,ww,wh,...night]=c.glass;
  const city=cut(photo,wx,wy,ww,wh);
  city.drawImage(detail,...night,0,0,ww,wh);
  const texture=c.sprites.map(b=>cut(detail,...b).canvas);
  const offices=(m?[
    [544,680,3,.71,.37],[580,650,2,.71,.55],[580,706,3,.77,.38],
    [707,642,2,.79,.72],[706,683,3,.98,.95],[728,660,3,.76,.71],
    [818,582,0,1,.94],[817,626,0,1,.82],[817,670,0,1,.97],
    [819,713,2,.92,.83],[820,747,1,.86,.43],[881,635,3,.91,.68],
    [949,629,1,1.06,.99],[948,673,1,.96,.85],[947,733,1,1,.92],
    [1035,666,2,1.05,.98],[1036,712,0,.91,.81],[1034,757,2,1,.69],
    [1033,620,1,.97,.71],[923,597,3,.82,.38],[882,681,3,.89,.64],
    [724,705,3,.58,.47],[545,754,2,.7,.37]
  ]:[
    [1763,196,0,1.28,.7],[1792,257,0,1.46,.97],[1766,314,2,1.26,.58],
    [1864,296,2,1.16,.72],[1869,333,1,.87,.29],
    [1964,261,1,1.31,.85],[1972,314,2,1.27,.85],[1971,207,3,1.39,.52],
    [2070,221,0,1.36,.84],[2076,300,1,1.43,.89],[2066,356,2,1.27,.52],
    [2013,261,3,1.04,.71],[1921,295,3,.96,.52],[1807,197,3,.83,.63],
    [2011,349,3,.79,.46],[1735,258,3,.73,.54]
  ]).map(([x,y,s,z,gain],i)=>{
    const cycle=3.9+hash(i+14)*4.4;
    const phase=[2.6,.54,-.36,3.15,-2.3,4,2.4,.25,1.39,-1.11,5.31,-3.6,3.91,-.66,2.76,2.4,-2.6,6.9,-.25][i]??hash(i)*cycle;
    return {x,y,s,z:m?z*1.13:z,gain,cycle,phase,i};
  });
  function emission(s,x,y,z,p){
    if(p<.007)return;
    const img=texture[s],W=img.width*z,H=img.height*z;
    g.globalAlpha=clip(p);
    g.drawImage(img,x-W*.5,y-H*.5,W,H);
  }
  // Ease into each change over 1.35-2.4 seconds. Vary the length of
  // both the occupied period and the quiet interval from cycle to cycle.
  function exterior(f,q=1){
    const {t}=f;
    g.save();g.beginPath();g.rect(wx,wy,ww,wh);g.clip();
    g.drawImage(city.canvas,wx,wy);
    g.globalCompositeOperation='lighter';
    const common=f.p*.064+f.air*.22;
    for(const {x,y,s,z,gain,cycle,phase,i} of offices){
      const k=floor((t+phase)/cycle),a=t+phase-k*cycle;
      const end=cycle*(.70+hash(i*389+k+30)*.265);
      const rise=1.24+hash(k+i*724)*.91;
      let p=ease(a/rise)*ease((end-a)/1.86);
      let level=gain*(.056+.97*p+common);
      if(f.u||f.v){
        const d=hypot(x-f.x-60*f.u,y-f.y-50*f.v);
        level+=.28*(abs(f.u)+abs(f.v))*ease(1-d/220);
      }
      for(const e of f.win){
        const dist=hypot(x-e.x,(y-clip(e.y,m?580:211,m?733:327))*.88);
        const range=ease(1.36-dist/(m?258:212));
        const age=e.age-.00085*dist-.079*hash(i+4);
        const up=ease(age/.192)*(1-ease((age-1.32)/2.12));
        level+=up*range*(m?1.07:.94)*(1-.76*level);
      }
      emission(s,x,y,z,level);
    }
    // Two lanes on the same receding road, with independent arrival times.
    // Each sprite is a single car including both defocused headlights.
    for(let lane=0;lane<2;lane++){
      const step=lane?2.62:2.17,clock=t+.23*sin(.64*t)+lane*3.4+1.84;
      const j=floor(clock/step);
      for(let i=j;i>j-6;i--){
        const start=step*(i+.48*hash(i+59*lane));
        const r=(clock-start)/(lane?6.9:6.1);
        if(r<=0||r>=1)continue;
        const u=lane?1-r:r,d=u*(.46+.54*u);
        const z=(.56+.83*d)*(m?1:1.1);
        const x=(lane?587:559)+d*(lane?234:198);
        const y=(lane?714:730)+d*(lane?77:62);
        const X=m?x:1724+(x-524)*1.214,Y=m?y:298+(y-690)*.99;
        const gain=(.73+.24*hash(i+26*lane))*ease(r*7)*ease((1-r)*8)*(.62+.42*d)*ease((786-y)/13);
        emission(4+lane,X,Y,z,gain);
        if(q>.53&&gain>.08)emission(4+lane,X-2,Y+10*z,z*1.18,(gain-.08)*.11*ease((775-y)/15)*ease((q-.53)/.3));
      }
    }
    g.restore();
  }

  // Keep the twine and the lower edges of the bundle registered. Sample the
  // original print and trace the folds to reconstruct unexposed fibres below.
  const paper=(()=>{
    const src=cut(detail,...c.leaf).canvas;
    const sheet='M286 123 L321 122 Q325 112 337 97 Q418 84 445 37.4 ';
    const lips=[
      'C464 98 432 149 333 153 L286 153',
      'C490 96 467 154 333 156 L286 156',
      'C511 105 470 163 333 160 L286 160'
    ];
    return lips.map((d,i)=>{
      const a=surface(src.width,src.height);
      a.save();a.translate(-283,-28);
      a.clip(new Path2D(sheet+d+'Z'));
      a.drawImage(src,283,28);
      if(i){
        const bounce=a.createLinearGradient(364,125,426,155);
        bounce.addColorStop(0,'#b59a84');bounce.addColorStop(.67,'#ead4bf');
        bounce.addColorStop(1,'#fff8e8');
        a.fillStyle=bounce;
        a.fill(new Path2D(sheet+'C467 105 430 149 333 154H286Z'));
        a.globalAlpha=.19;
        a.drawImage(src,185,46,4,63,286,39,164,115);
      }
      a.restore();
      const feather=a.createLinearGradient(0,0,43,0);
      feather.addColorStop(0,'transparent');feather.addColorStop(1,'black');
      a.globalCompositeOperation='destination-in';a.fillStyle=feather;a.fillRect(0,0,202,141);
      return a.canvas;
    });
  })();
  const paperX=round(px+283*ps),paperY=py+28*ps;
  // Continuous slope at the binding, then increasing curvature towards
  // the free edge. Integer screen-column boundaries prevent transparent gaps.
  function bend(img,up,q){
    if(up<.15)return;
    const width=round(202*ps);
    const step=round(width/(up>20?7:up>9?5:3)*(q<.68?1.5:1));
    g.save();
    g.globalAlpha=ease(up/1.44);
    const curve=x=>ps*up*(x/(162*ps))**1.72;
    for(let x=0;x<width;x+=step){
      const span=min(step,width-x),l=curve(x),r=curve(x+span);
      g.setTransform(1,(l-r)/span,0,1,paperX+x,paperY-l);
      g.drawImage(img,x*202/width,0,span*202/width,141,0,0,span,141*ps);
    }
    g.restore();
  }
  const leftEdge=new Path2D('M46 129L114 82L206 91Q208 107 227 116L210 147Q115 142 46 129Z');
  const left=surface(232,164);
  left.save();left.clip(leftEdge);left.translate(-px/ps,-py/ps);left.scale(1/ps,1/ps);left.drawImage(photo,0,0);left.restore();
  function pages(f,q){
    const {t,p}=f;
    const air=abs(f.u)+abs(f.v);
    const breath=ease(t/.86)*(.46+.53*p+.22*sin(1.76*t)+.12*sin(2.58*t+.47));
    const lift=clip(.95*breath+.67*f.air+.38*air,0,1.5);
    if(lift<=0&&!f.paper.some(Boolean))return;
    const free=f.paper[1];
    if(free>0){
      g.save();g.translate(px,py);g.scale(ps,ps);
      g.fillStyle='#70442a';g.globalAlpha=.45*free;g.fill(leftEdge);
      g.translate(219,121);g.transform(1,.001*free*(m?118:83),0,1,0,0);
      g.globalAlpha=ease(free/.11);g.drawImage(left.canvas,-219,-121);g.restore();
    }
    let under=0;
    for(let i=2;i>=0;i--){
      const base=lift*(m?8.2:6.2)*[1,.61,.16][i];
      const tap=(m?45:33)*[1,.64,.35][i]*f.paper[i];
      const up=max(base+tap,under*1.12+base*.2);
      under=up;
      bend(paper[i],up,q);
    }
  }

  // Each patch is lit with its own image. Original wood contrast, folds of
  // the paper and the dense contact shadows survive differences in exposure.
  const shade=new Path2D(m?
    'M1122 376C1016 375 935 454 925 557Q920 575 1071 578H1122Z':
    'M1978 0Q1936 50 1924 142Q1922 161 2115 162L2172 162V0Z');
  const stem=new Path2D(m?'M1060 547H1119L1103 576V805H1074V579Z':
    'M2101 123H2168L2145 164V442H2118V165Z');
  const side=new Path2D(m?'M424 531L453 535Q469 537 469 559L469 961Q468 974 451 982L424 985Z':
    'M1659 197L1686 199Q1705 202 1704 227L1704 586Q1704 604 1687 610L1658 613Z');
  function patch(box,path,falloff,weight,soft=0){
    const [x,y,W,H]=box;
    const a=surface(W,H);
    // Build the occlusion map only once, never read back cross-origin photos.
    if(soft){
      const matte=surface(W,H);
      matte.translate(-x,-y);matte.fill(path);
      a.globalCompositeOperation='lighter';a.globalAlpha=1/13;
      for(let i=0;i<13;i++){
        const radius=soft*Math.sqrt(i/13);
        const dx=radius*cos(i*2.4),dy=radius*sin(i*2.4);
        a.drawImage(matte.canvas,dx,dy);
        if(dx<0&&x+W===w)a.drawImage(matte.canvas,W-1,0,1,H,W+dx,dy,-dx,H);
        if(dy<0&&y+H===h)a.drawImage(matte.canvas,0,H-1,W,1,dx,H+dy,W,-dy);
        if(dy>0&&y===0)a.drawImage(matte.canvas,0,0,W,1,dx,0,W,dy);
      }
      a.globalCompositeOperation='source-in';a.globalAlpha=1;
      a.drawImage(photo,x,y,W,H,0,0,W,H);
    }else{
      a.save();a.translate(-x,-y);a.clip(path);a.drawImage(photo,0,0);a.restore();
    }
    if(falloff){
      const grad=a.createLinearGradient(falloff[0]-x,0,falloff[2]-x,0);
      for(const [u,k] of falloff.slice(4))grad.addColorStop(u,'rgba(0,0,0,'+k+')');
      a.globalCompositeOperation='destination-in';a.fillStyle=grad;a.fillRect(0,0,W,H);
    }
    const dim=surface(W,H);dim.drawImage(a.canvas,0,0);
    dim.globalCompositeOperation='source-in';dim.fillStyle='#422311';dim.fillRect(0,0,W,H);
    return {box,img:a.canvas,dim:dim.canvas,weight};
  }
  const hood=m?[904,354,218,240]:[1909,0,263,177];
  const brass=m?[1056,543,66,264]:[2097,117,75,327];
  const binding=m?[420,525,52,463]:[1653,195,54,422];
  const tabletop=m?[0,765,w,427]:[640,440,1532,284];
  const plane=new Path2D(m?
    'M0 895L119 889V989Q119 1010 177 1005L446 986Q469 982 469 966V894L507 894L530 838L655 819L666 798H791L890 775L920 834L930 890H975L1060 837L1068 807H1122V1192H0Z':
    'M657 600L1391 549L1391 624Q1391 638 1446 635L1684 612Q1704 607 1704 584V530H1717L1774 516L1864 503L1989 517L2013 480L2056 496L2109 437H2172V724H657Z');
  const spill=m?[0,0,w,0,[0,.43],[.28,.57],[.69,.75],[1,1]]:
    [657,0,w,0,[0,0],[.27,.47],[.65,.52],[1,1]];
  const surfaces=[patch(hood,shade,null,1.03,11),patch(brass,stem,null,.72,4),
    patch(binding,side,null,.93,3),patch(tabletop,plane,spill,.87,17)];
  function exposure(f){
    const {t,p}=f;
    const drift=sin(1.59*t-.48)*.034+.010*sin(.97*t)+.006*sin(2.13*t);
    const power=(drift+p*.135-.045)*ease(t/.96)+f.lamp*(m?.337:.279)+
      f.air*.158+.040*f.u-.028*f.v;
    if(!power)return;
    g.save();
    for(const {box,img,dim,weight} of surfaces){
      const silk=box===hood;
      const wood=box===tabletop;
      g.globalCompositeOperation=power<0?'multiply':silk||wood?'screen':'lighter';
      g.globalAlpha=clip(abs(power)*weight*(power<0?1.22:silk?2.44:wood?1.79:1));
      g.drawImage(power>0?img:dim,box[0],box[1]);
    }
    g.restore();
  }
  // A hand crossing the spill changes the reflected colour of the plaster.
  // Follow its velocity, fading into the existing light falloff and stopping
  // at the edge of the wall. The original ink is a knockout in this pass.
  const wallW=m?913:1387,wallH=m?483:552;
  let plaster,handBox;
  function wall(f){
    if(handBox){restore(...handBox);handBox=null;}
    const motion=min(1,hypot(f.u,f.v));
    const amount=(m?.16:.137)*f.air+.04*motion;
    if(amount<.002||f.x>wallW+95||f.y>wallH+64)return;
    if(!plaster){
      const a=surface(wallW,wallH);
      a.fillStyle='#9c582b';a.fillRect(0,0,wallW,wallH);
      a.globalCompositeOperation='destination-out';
      a.drawImage(black,ix,iy);
      a.globalCompositeOperation='destination-in';
      for(const [x,y] of [[wallW,0],[0,wallH]]){
        const l=a.createLinearGradient(0,0,x,y);
        l.addColorStop(0,'black');l.addColorStop(.81,'black');l.addColorStop(1,'transparent');
        a.fillStyle=l;a.fillRect(0,0,wallW,wallH);
      }
      plaster=a.canvas;
    }
    const span=m?428:524;
    const center=f.x+85*f.u+48*f.v+92*(f.age||0);
    const x=max(0,floor(center-span)),W=min(wallW,ceil(center+span))-x;
    if(W<1)return;
    handBox=[x,0,W,wallH];
    const a=reflection??=surface(m?861:1052,wallH);
    const l=a.createLinearGradient(center-x-span,0,center-x+span,wallH*.32);
    for(const [u,p] of [[0,0],[.13,.08],[.34,.75],[.5,1],[.73,.48],[.93,.04],[1,0]])
      l.addColorStop(u,'rgba(0,0,0,'+p+')');
    a.globalCompositeOperation='source-over';a.clearRect(0,0,W,wallH);
    a.drawImage(plaster,x,0,W,wallH,0,0,W,wallH);
    a.globalCompositeOperation='destination-in';a.fillStyle=l;a.fillRect(0,0,W,wallH);
    g.save();g.globalAlpha=amount;g.globalCompositeOperation='multiply';
    g.drawImage(a.canvas,0,0,W,wallH,x,0,W,wallH);g.restore();
  }
  let reflection;

  // Rigid front board, hinged at the spine. Only a narrow crescent of the
  // cream page block is revealed. Keep the elastic and the stamp registered.
  const [fx,fy,...metal]=c.foil;
  const [,,fw,fh]=metal,foil=mask(metal,'#fff'),glint=surface(fw,fh);
  const boardBox=m?[109,488,364,524]:[1386,160,324,482];
  const [bx,by,bw,bh]=boardBox;
  const cloth=surface(bw,bh);
  cloth.translate(-bx,-by);cloth.clip(cover);cloth.drawImage(photo,0,0);
  const backing=surface(bw,bh);
  backing.translate(-bx,-by);backing.clip(cover);
  const edge=backing.createLinearGradient(bx,by,bx+bw,by);
  edge.addColorStop(0,'#100e11');edge.addColorStop(.46,'#615041');
  edge.addColorStop(.91,'#ac8761');edge.addColorStop(1,'#eed3a9');
  backing.fillStyle=edge;backing.fillRect(...boardBox);
  const liftGain=m?.35:.25;
  const opened=surface(bw,bh);
  opened.drawImage(cloth.canvas,0,0);
  opened.globalCompositeOperation='lighter';opened.globalAlpha=liftGain;
  opened.drawImage(cloth.canvas,0,0);
  function board(f){
    if(!f.book)return;
    const p=f.book,drop=(m?14:9)*p;
    const pivot=m?151:1425;
    const width=m?309:271;
    g.drawImage(backing.canvas,bx,by);
    g.save();g.translate(pivot,by);
    g.transform(1-drop/width,-drop*.56/width,0,1,0,0);
    g.translate(-pivot,-by);
    if(p>=.975)g.drawImage(opened.canvas,bx,by);
    else{
      g.drawImage(cloth.canvas,bx,by);
      g.globalCompositeOperation='lighter';g.globalAlpha=p*liftGain;
      g.drawImage(cloth.canvas,bx,by);
    }
    const center=fw*(1.25-1.60*ease(f.flash/.74));
    const grad=glint.createLinearGradient(center-78,0,center+46,42);
    for(const [u,col] of [[0,'#a66322'],[.26,'#c78936'],[.50,'#fffde2'],[.66,'#ffefaf'],[1,'#a76c29']])grad.addColorStop(u,col);
    glint.globalCompositeOperation='source-over';
    glint.clearRect(0,0,fw,fh);glint.drawImage(foil,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
    g.globalCompositeOperation='source-over';g.globalAlpha=p*(m?.98:.89);
    g.drawImage(glint.canvas,fx,fy);g.restore();
  }
  const black=mask([0,0,iw,ih],'#000104'),burnish=mask([0,0,iw,ih],'#421a04');
  let printed=[],raised=false;
  const glyphs=i=>parts[i]||[i===20?line:letters[i]];
  function typography(f){
    for(const [i] of printed)for(const [x,y,r,b] of glyphs(i))restore(x,y,r-x,b-y);
    for(const [i,p] of f.type){
      g.globalAlpha=p*(m?1:.9);
      for(const [x,y,r,b] of glyphs(i))
        g.drawImage(i<14?black:burnish,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;printed=f.type;
  }
  // Keep all transparent-composite work inside the local dirty regions.
  const paperBox=m?[732,699,216,207]:[1890,427,177,169];
  function draw(t,q=1,bake=false){
    const f=atmosphere(t);
    if(raised)restore(...boardBox);
    for(const {box} of surfaces)restore(...box);
    restore(...paperBox);
    if(bake||t>0)exterior(f,q);
    if(!bake&&t<.35){
      g.globalAlpha=1-ease(t/.35);restore(wx,wy,ww,wh);g.globalAlpha=1;
    }
    wall(f);
    pages(f,q);
    board(f);
    raised=!!f.book;
    if(f.taps.length)counter.draw(t,f.taps);
    exposure(f);
    typography(f);
  }
  return {draw,layers,w,h,tap,brush,clear};
}
  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch bhnw-abacus" aria-label="주판 가운데 줄의 알 움직이기"></button>'+
    '<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
  section.appendChild(hero);
  const stage=hero.querySelector('.bhnw-stage'),control=hero.querySelector('.bhnw-control'),abacus=hero.querySelector('.bhnw-abacus');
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
    abacus.disabled=!ready||paused;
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
  abacus.addEventListener('click',e=>{
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[632,1075]:[1185,628]));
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
