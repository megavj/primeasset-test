/* 보험노트 | 여름 실사 · 바닷바람과 밀짚모자 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"horizon":532,"cover":"M1631 293 Q1642 301 1664 298 L1905 248 L1908 246 L1921 244 L1923 245 L1941 241 Q1957 240 1955 257 L1847 635 Q1841 656 1823 658 L1813 659 L1810 661 L1798 662 L1795 661 L1544 683 Q1525 686 1514 675 Q1533 640 1631 293Z","book":"M1626 295 Q1628 287 1639 285 L1878 235 Q1888 230 1898 232 L1911 229 Q1922 227 1927 234 L1944 240 Q1958 242 1955 259 L1846 638 Q1841 655 1823 659 L1538 686 Q1500 687 1506 657Z","hat":"M1835 681 L1835 652 L1845 640 L1920 381 C1944 387 1989 418 2009 444 C2031 471 2035 503 2044 565 C2068 571 2117 582 2131 598 Q2138 609 2128 618 C2101 654 1938 679 1835 681Z","wet":"M0 532 H1546 L1526 590.7 L0 647.3 Z M1962 532 H2172 V596 L1962 605Z","deck":[1835,580,310,141],"pivot":[1835,681,0.285],"crown":[1835,374,309,311],"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"line":[711,495,1200,506],"foil":[1605,336,0,293,267,168],"tile":[273,293]};
const mobile={"w":1122,"h":1192,"horizon":536,"cover":"M321 632 Q336 644 360 642 L609 587 L643 580 L648 577 L663 574 L668 576 L688 572 Q710 571 704 597 L590 1047 Q583 1068 565 1070 L551 1072 L548 1074 L529 1076 L526 1074 L221 1106 Q195 1109 187 1091 Q207 1011 321 632Z","book":"M316 637 Q318 628 330 626 L610 565 L613 562 L625 560 L630 562 L650 558 Q658 556 667 561 L692 572 Q710 576 704 596 L590 1048 Q585 1068 563 1072 L228 1108 Q173 1111 181 1071Z","hat":"M576 1104 L576 1060 L589 1045 L669 736 C710 748 761 782 785 819 C811 855 819 913 827 953 C882 966 938 989 943 1010 Q947 1033 905 1049 C819 1091 685 1102 576 1104Z","wet":"M0 536 H1122 V959 L759 968 L672 734 L706 596 Q711 575 692 571 L667 560 Q659 555 650 557 L630 561 L625 559 L613 561 L608 564 L330 625 Q317 627 315 637 L210 973 L0 983 Z","deck":[576,947,386,188],"pivot":[576,1104,0.252],"crown":[576,729,378,383],"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"line":[40,442,575,451],"foil":[254,643,0,408,340,238],"tile":[346,408]};
// The browser never reads the photographic canvas. This also allows an
// offline file: preview with two opaque-origin WebPs and no CORS exception.
function compose(c,photo,detail,sample){
  const {w,h,horizon,letters,parts,line,ink,foil}=c,m=h>w;
  const {min,max,abs,sin,cos,exp,hypot,ceil,floor}=Math;
  const [ix,iy,iw,ih]=ink,[fx,fy,fs,ft,fw,fh]=foil;
  const clip=(x,a=0,b=1)=>max(a,min(x,b)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  function surface(W,H){
    const el=document.createElement('canvas');el.width=W;el.height=H;
    return el.getContext('2d');
  }
  const g=surface(w,h),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  const [book,hat,wet,cover]=[c.book,c.hat,c.wet,c.cover].map(v=>new Path2D(v));
  g.drawImage(photo,0,0);
  function stamp(s,t,W,H,color){
    const a=surface(W,H);a.drawImage(detail,s,t,W,H,0,0,W,H);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H);}
    return a.canvas;
  }
  const black=stamp(0,0,iw,ih,'#000105'),burnish=stamp(0,0,iw,ih,'#401503');
  const metal=stamp(fs,ft,fw,fh),glint=surface(fw,fh);
  const events=[],trail=[];
  let prev=null;
  const edgeAt=x=>m?982-.021*x:x>1830?597:647-.037*x;
  function hit(t,x,y){
    for(let i=letters.length-1;i>=0;i--)
      if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:20};
    if(g.isPointInPath(book,x,y))return {kind:'book'};
    // Account for the current outer rim when a second press arrives
    // while the first gust is still lifting it.
    if(x>=px&&y>=hy-5){
      const a=breeze(air(t)),u=a*(.12+.61*a);
      const d=(x-px+slant*(y-py))/(1-u-slant*a);
      if(g.isPointInPath(hat,x+u*d,y+a*d))return {kind:'hat'};
    }
    if(g.isPointInPath(hat,x,y)||g.isPointInPath(hat,x,y+(m?9:6))||
       (m?x>451&&x<581&&y>1072&&y<1105:x>1740&&x<1836&&y>660&&y<=682))return {kind:'hat'};
    if(y>=edgeAt(x))return {kind:'deck'};
    if(y>=horizon-2)return {kind:'sea'};
    return {kind:'sky'};
  }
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
    return {p,k,phase:t+.54*(k+ease(a/duration))};
  }
  function air(t){
    const {p,phase}=wind(t);
    const f={t,p,flow:phase,dx:0,dy:0,rise:ease(t/.94),gust:0,hat:0,book:0,flash:0,
      type:[],swells:[],wash:[],near:0};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],a=t-e.t;
      if(a>1.6){trail.splice(n,1);continue;}
      const v=.36*ease(a/.16)*exp(-a*3.4);
      f.dx+=v*e.u;f.dy+=v*e.v;
      if(n===trail.length-1)f.mouse=e;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=events.length-1;n>=0;n--){
      const {kind,x,y,i,t:start}=events[n],a=(t-start)/(m?1.13:1);
      if(a>3.6){events.splice(n,1);continue;}
      if(a<0)continue;
      const held=ease(a/.14)*(1-ease((a-.36)/.8));
      if(kind==='letter'&&held)f.type.push([i,held]);
      if(kind==='book'&&held>f.book){f.book=held;f.flash=a;}
      const v=ease(a/.21)*(1-ease((a-.42)/1.71));
      if(kind==='sky')f.gust=max(f.gust,v);
      if(kind==='hat'||kind==='sky'){
        // Start by transferring the load to the crown. The free brim
        // lifts, settles, then responds once more to the dying gust.
        const l=ease(a/.425)*(1-ease((a-.485)/.76))+.28*ease((a-1.07)/.41)*(1-ease((a-1.48)/.78));
        f.hat=max(f.hat,l*(kind==='sky'?.5:1));
      }
      if((kind==='sea'||kind==='sky')&&v&&f.swells.length<3){
        let X=x;
        if(kind==='sky'&&!m&&X>1526&&X<2050)X=X<1800?1450:2090;
        const Y=kind==='sky'?horizon+(m?88:31):y;
        f.swells.push({x:X,y:Y,a,force:v*(kind==='sky'?.68:1)});
        f.near=max(f.near,v);
      }
      if(kind==='deck'&&v&&f.wash.length<4)f.wash.push({x,y,a,v});
    }
    f.speed=hypot(f.dx,f.dy);
    f.breeze=p+.41*f.speed+.72*f.gust;
    if(f.mouse&&f.speed>.03){
      const x=f.mouse.x+f.dx*48,y=f.mouse.y+f.dy*14;
      if(y>edgeAt(x))f.wash.push({x,y,a:.18,v:.26*f.speed});
      else f.swells.push({x,y:clip(y,horizon+19,edgeAt(x)-6),a:.19,force:.24*f.speed});
    }
    f.flow+=.086*f.dy;
    f.rise=max(f.rise,f.near*.85);
    return f;
  }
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
    return a;
  })();
  function noise(x,y){
    const u=floor(x),v=floor(y),p=x-u,q=y-v;
    const i=u&255,j=(u+1)&255,a=(v&255)<<8,b=((v+1)&255)<<8;
    return (1-q)*(field[a+i]*(1-p)+field[a+j]*p)+q*(field[b+i]*(1-p)+field[b+j]*p);
  }

  // Short waves ride a longer swell. Integrating the foreshortening in v
  // keeps the crests continuous as they approach the edge of the boards.
  // At load time extract a signed microrelief from the original portrait.
  // Padding makes vertical interpolation continuous over the rear boundary.
  const relief=new Float32Array(256*193);
  if(sample){
    const r=surface(256,192);
    r.drawImage(sample,0,0);
    const data=r.getImageData(0,0,256,192).data;
    for(let i=0;i<relief.length;i++)relief[i]=(data[(i%49152)*4]-128)/37;
  }else relief.set(field.subarray(0,relief.length));
  function ripple(x,y){
    const Y=y|0,v=y-Y,X=floor(x),u=x-X;
    const s=(Y%192)<<8,i=s+(X&255),j=s+((X+1)&255);
    return (1-v)*(relief[i]*(1-u)+relief[j]*u)+v*(relief[i+256]*(1-u)+relief[j+256]*u);
  }
  const depth=m?450:118;
  function patch(x0,width,height,W,H){
    const a=surface(W,H),image=a.createImageData(W,H),px=image.data;
    const dx=width/W,dy=height/H,rows=[];
    const xs=new Float32Array(W),light=new Float32Array(W);
    for(let i=0;i<W;i++){
      const x=xs[i]=x0+(i+.5)*dx;
      light[i]=m?.15+.85*ease((x-514)/454):.06+.94*ease((x-879)/681);
    }
    for(let j=0;j<H;j++){
      const y=(j+.5)*dy,z=y/depth,Y=y+horizon;
      const v=depth*Math.log1p(1.47*z)/1.47;
      const k=m?1:.87,far=ease(y/(m?25:18));
      const red=m?149-40*ease(z*1.6)-9*z:165-22*ease(z*1.83);
      const end=m&&Y>647?ceil((531-Y*.31)/dx):W;
      const start=m&&Y>647?floor((Y<737?661:659+.44*(Y-737))/dx):W;
      rows.push({j,y,Y,z,v:v/k,far,end,start,red,
        blue:m?231-25*z-7*ease(z*2):228-17*z,gr:m?202-27*ease(z*1.45)-4*z:206-15*ease(z*1.8),
        lane:m?.39+.61/(1+((z-.138)*5.25)**2):.96,
        amp:(m?13.6:9.25)*(.62+.64*ease(z*2)),fade:ease(y/(m?9:11))});
    }
    return f=>{
      const {flow:t,breeze,dx:wind,swells}=f;
      let energy=0,count=0;
      for(const r of rows){
        const {j,Y,v,far,red,blue,gr,lane,amp,end,start,fade}=r;
        const drift=t*.37+wind*.19,R=384+v*1.16-(t*10.7)%192,D=384+v*.578-(t*6.39)%192;
        const gloss=noise(154+t*.31,v/5.1-t*1.77);
        const undulation=noise(83+t*.13,v/13-t*1.07);
        const V=v/15.2-t*.83+32,B=v/4.7-t*1.74+101,F=v/2.46-t*1.83+16;
        const level=amp*(.89+.22*breeze);
        const tint=.31*undulation+.25*gloss;
        const shine=lane*far*(.96+.16*breeze);
        const range=swells.length?swells.map(s=>{
          const u=s.a,D=Y-s.y;
          const lateral=(m?126:133)+(m?216:149)*u;
          const along=(m?71:31)+(m?60:27)*u;
          return {x:s.x,side:1/lateral,d:D/along,amp:s.force*(m?1.27:1.05),
            wave:(D-u*(m?86:38))/(m?16:8.6)};
        }):null;
        for(let i=0;i<W;i++){
          if(i===end)i=start;
          if(i>=W)break;
          const X=xs[i],sun=light[i],x=X-(m?560:974);
          const long=noise(24+x/184-drift*.52,V+x*.0006);
          const chop=noise(15+x/41+drift*.87,B+.52*long);
          const short=noise(61+x/18-drift*1.54,F+.58*chop+.29*long);
          let pulse=0,front=0;
          if(range)for(let b=0;b<range.length;b++){
            const e=range[b],d=(X-e.x)*e.side;
            if(abs(d)>2.1)continue;
            // Agitate the photographed direction of travel in a growing
            // patch. A broken crest outruns the trough, never a drawn ring.
            const fall=1+d*d*1.64+e.d*e.d*1.87;
            const power=e.amp/(fall*fall);
            pulse+=power;
            front+=power*cos(e.wave+.59*long+.57*chop+1.46*d*d);
          }
          const push=front*(m?9.3:6.2)+pulse*(1.85*long+.87*chop);
          const low=ripple(531-x*.32+drift*12,D+long*3.7+chop*.54+push*.55);
          const high=ripple(x*.63+drift*13,R+long*5.06+chop*2.89+short*.86+push);
          const face=long*.50+chop*.50+short*.28+tint*.65+.46*low+.63*high;
          const small=short*.51+.44*high;
          const shade=(face+small*.17)*level*(1+pulse*1.25)+front*51-pulse*(m?30:32);
          const s=shine*sun;
          let shineMask=0;
          if(s>.026||pulse>.015){
            const facet=noise(86+x/3.8-t*.63,22+v/1.86-1.82*t+short*.47);
            // Surface normals aligned with the sun are compressed into
            // a small, bright lobe with a softer tail through the lens.
            const slope=.31*long+.39*chop+.35*short+.14*gloss+.52*high+.47*low+.39*front;
            const ridge=clip(1.21-abs(slope-1.32)*1.19);
            const hot=.84*facet+.46*small+.19*short+.14*chop;
            const glint=ease((hot+ridge*.98+s*.76+pulse*.49-1.33)/1.28);
            shineMask=clip((s*(.049+.089*ridge)+pulse*.064)*(.93+.39*short)+
              glint*(.16+1.108*s+1.05*pulse)*(.21+.83*ridge)+max(0,front)*.18);
          }
          const index=(j*W+i)*4,lum=1-shineMask;
          const haze=(m?6:11)*sun*far;
          px[index]=(red+shade+haze)*lum+258*shineMask;
          px[index+1]=(gr+.52*shade+haze*.61)*lum+258*shineMask;
          px[index+2]=(blue+.52*shade+haze*.47)*lum+257*shineMask;
          px[index+3]=255*fade;
          if(sun>.7){energy+=shineMask;count++;}
        }
      }
      f.light+=energy;f.samples+=count;
      a.putImageData(image,0,0);
      g.drawImage(a.canvas,x0,horizon,width,height);
    };
  }
  function passage(q){
    const make=(l,w,h,u,v)=>patch(l,w,h,ceil(u*q),ceil(v*q));
    return m?[make(0,1122,450,278,137)]:[make(0,1550,118,346,39),make(1960,212,78,68,28)];
  }
  const fine=passage(1),coarse=passage(.69);
  function water(f,q){
    f.light=f.samples=0;
    g.save();g.clip(wet);g.globalAlpha=f.rise;
    for(const wave of (q<.71?coarse:fine))wave(f);
    g.restore();
    f.glow=clip((f.light/(f.samples||1)-.2)*4,-.65,.88);
  }

  const [px,py,slant]=c.pivot,[hx,hy,hw,hh]=c.crown,[ux,uy,uw,uh]=c.deck;
  const straw=surface(hw,hh);
  straw.translate(-hx,-hy);straw.clip(hat);straw.drawImage(photo,0,0);
  const bare=stamp(...c.tile,uw,uh);
  const weave=surface(uw,uh);
  weave.drawImage(bare,0,0);
  weave.globalCompositeOperation='destination-in';
  // Retain the tip's wood grain even where the projected shadow contracts.
  const fade=weave.createLinearGradient(0,0,uw,0);
  fade.addColorStop(0,'transparent');fade.addColorStop(.22,'black');
  fade.addColorStop(.73,'black');fade.addColorStop(.96,'transparent');
  weave.fillStyle=fade;weave.fillRect(0,0,uw,uh);
  const fieldOfView=new Path2D(m?
    'M576 1104 L576 1063 Q587 1056 591 1042 L672 726 H958 V1133 H576Z':
    'M1835 682 V652 Q1844 647 1847 635 L1924 367 H2146 V721 H1835Z');
  function under(){
    // Disocclude a small piece of sky and the strip under the brim. Do
    // this behind the stationary cover. No duplicate of the hat underneath.
    if(m)return;
    g.save();g.clip(fieldOfView);
    g.drawImage(photo,2050,367,35,165,1920,367,125,165);
    g.restore();
  }
  function breeze(f){
    const t=f.flow,base=.50+.26*sin(1.93*t-.8)+.18*sin(1.21*t+.18)+.06*sin(2.87*t+1);
    const drift=(.009+.014*f.p)*base+.006*f.p+.013*f.speed+.006*f.dx;
    return f.rise*max(0,drift)*(1-f.hat*.84)+(m?.170:.200)*f.hat;
  }
  function panama(f){
    const lift=breeze(f);
    // Sun from above right, projected weave withdrawing left and forward
    // across the boards. The shadow vanishes gradually at the raised tip.
    const q=lift*.205;
    // Extend the clean strip through the entire travel of the brim.
    g.drawImage(bare,ux,uy);
    // A few pixels of parallax in the dappled light. Keep both board
    // seams and the deepest contact in place under the rotating layer.
    g.save();
    g.translate(px,py);g.transform(1-q,q*.19,0,1,0,0);
    g.drawImage(weave.canvas,ux-px,uy-py);g.restore();
    // All points on x = px + slant*(py-y) remain fixed: the same cloth
    // touches the same straw even with the far edge several cm in the air.
    g.save();g.clip(fieldOfView);
    g.translate(px,py);
    const pull=lift*(.12+.61*lift);
    g.transform(1-pull,-lift,-slant*pull,1-slant*lift,0,0);
    g.drawImage(straw.canvas,hx-px,hy-py);
    g.restore();
  }
  // Signed reflected irradiance. Interpolate on each actual receiving
  // plane. The trough is blue shade; its rising face returns sun to the wood.
  function receiver(x0,y0,W,H,n,k,locate){
    const a=surface(n,k),im=a.createImageData(n,k),out=im.data;
    const samples=[];
    for(let j=0;j<k;j++)for(let i=0;i<n;i++){
      const x=x0+(i+.5)*W/n,y=y0+(j+.5)*H/k;
      const uv=locate(x,y);
      if(uv&&uv[2]>.01)samples.push(4*(j*n+i),x,y,...uv);
    }
    const grid=new Float32Array(samples);
    return f=>{
      const T=f.flow,bright=.31*f.glow+.10*f.p;
      for(let j=0;j<grid.length;j+=6){
        const d=grid[j],X=grid[j+1],Y=grid[j+2],u=grid[j+3]-.44*f.dx,v=grid[j+4];
        let extra=0,drag=0;
        for(let i=0;i<f.wash.length;i++){
          const r=f.wash[i],du=(X-r.x)/((m?211:228)+r.a*197),dv=(Y-r.y)/(m?134:92);
          const power=r.v/(1+du*du+dv*dv)*(W<220?.34:1);
          extra+=power;drag+=power*r.a;
        }
        const move=clip(extra,0,1.22),vel=T+drag*.76;
        const A=noise(142+u-vel*.41,v-vel*1.17);
        const B=noise(u*2.44+.81*vel,2.29*v-vel*1.93+.61*A);
        const amount=(.75*A+.49*B+bright)*(.84+.27*f.breeze+f.near*.53);
        const value=grid[j+5]*f.rise*(amount+(m?4.8:4.2)*move*(.67*amount+.56*B-.68));
        // Cooler low exposure reveals more of the original grain than
        // overlaying a bright translucent reflection on whitewashed wood.
        const hot=value>0;
        out[d]=hot?255:34;out[d+1]=hot?251:97;out[d+2]=hot?233:128;
        out[d+3]=min(113,abs(value)*(hot?2.15:1));
      }
      a.putImageData(im,0,0);g.drawImage(a.canvas,x0,y0,W,H);
    };
  }
  const planks=receiver(...(m?[0,954,w,238,96,37]:[0,588,w,136,150,26]),(x,y)=>{
    const s=y-edgeAt(x);
    if(s<1)return;
    const free=m?max(181-x,(y-1113+.091*(x-201))*1.5,x-961):
                       max(1500-x,(y-689+.068*(x-1534))*1.5,x-2145);
    const shade=ease((x-px+42)/68)*ease((hx+hw-x)/46);
    const above=py-(m?.00062:.0007)*(x-px)**2;
    const gap=ease((y-above-5)/20);
    const amount=ease((s-2)/15)*ease(free/22)*(1-shade+shade*gap);
    if(!amount)return;
    return [x*.009+y*.005,s*.045,(10.9+shade*3.2)*amount];
  });
  const spine=y=>m?316.6-.312*(y-635):1626.7-.33*(y-294);
  const binding=receiver(...(m?[175,650,205,438,40,49]:[1496,308,190,364,37,45]),(x,y)=>{
    const d=x-spine(y);
    return [d*.022+5,(y-horizon)*.017+d*.007,9*ease((d-4)/10)*ease((47-d)/31)*
      ease((y-(m?655:313))/64)*ease(((m?1075:666)-y)/68)];
  });

  const [bx,by,br,bb]=m?[173,553,713,1118]:[1498,224,1962,691];
  const slope=m?.312:.33,boardWidth=m?363:312;
  const foot=x=>m?1107-.09*(x-219):684-.079*(x-1532);
  const cloth=surface(br-bx,bb-by);
  cloth.translate(-bx,-by);cloth.clip(cover);
  cloth.drawImage(photo,0,0);
  function hinge(p){
    const d=p*(m?10:6.6),u=d*.64/boardWidth,v=d/boardWidth;
    g.translate(spine(by),by);
    g.transform(1-u,-v,-slope*u,1-slope*v,0,0);
    g.translate(-spine(by),-by);
  }
  // Build the narrow exposed paper block once, graduating the edges
  // of the leaves into the shade under the bottom board.
  const pages=surface(br-bx,bb-by);
  pages.translate(-bx,-by);pages.clip(cover);
  const rim=m?705:1955,top=m?591:253,angle=m?.253:.286;
  const edge=pages.createLinearGradient(0,by,0,bb);
  edge.addColorStop(0,'#fff2d6');edge.addColorStop(.37,'#d5b798');
  edge.addColorStop(.72,'#ac8969');edge.addColorStop(.94,'#675041');
  edge.addColorStop(.987,'#251e1a');edge.addColorStop(1,'#0d1019');
  pages.fillStyle='#151929';pages.fillRect(bx,by,br-bx,bb-by);
  pages.save();pages.translate(rim,top);pages.transform(1,0,-angle,1,0,0);
  pages.fillStyle=edge;pages.fillRect(-30,-32,27,bb-top+36);
  for(let i=3;i<31;i++){
    pages.fillStyle=i%3?'#fff9d72b':'#6b492e50';
    pages.fillRect(-i,-32,.74,bb-top+32);
  }
  pages.restore();
  const bound=pages.createLinearGradient(0,foot(bx)-15,1.2,foot(bx));
  bound.addColorStop(0,'#473931');bound.addColorStop(1,'#141421');
  pages.fillStyle=bound;
  pages.beginPath();pages.moveTo(bx,foot(bx)-20);pages.lineTo(br,foot(br)-20);
  pages.lineTo(br,bb);pages.lineTo(bx,bb);pages.closePath();pages.fill();
  function board(f){
    if(f.book<=0)return;
    g.save();g.globalAlpha=f.book;
    g.drawImage(pages.canvas,bx,by);g.restore();
    g.save();hinge(f.book);g.drawImage(cloth.canvas,bx,by);g.restore();
  }
  function reflection(f){
    if(f.book<=0)return;
    g.save();hinge(f.book);
    const center=fw*(1.12-1.4*ease(f.flash/.8));
    const grad=glint.createLinearGradient(center-74,0,center+49,45);
    grad.addColorStop(0,'#a76b28');grad.addColorStop(.19,'#c78e3d');grad.addColorStop(.48,'#fffde4');
    grad.addColorStop(.64,'#fff6bc');grad.addColorStop(.94,'#aa6e23');grad.addColorStop(1,'#a76c31');
    glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
    g.globalAlpha=f.book*(m?.93:.84);g.drawImage(glint.canvas,fx,fy);g.restore();
  }
  function typography(f){
    for(const [i,v] of f.type){
      const mat=i<14?black:burnish;
      g.globalAlpha=v*(m?1:.89);
      for(const [x,y,r,b] of (parts[i]||[i===20?line:letters[i]])){
        g.drawImage(mat,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
        imprints.add(i);
      }
    }
    g.globalAlpha=1;
  }
  const imprints=new Set();
  let turned=false;
  function restore(x,y,W,H){g.drawImage(photo,x,y,W,H,x,y,W,H);}
  function reset(){
    for(const i of imprints){
      const [x,y,r,b]=i===20?line:letters[i];restore(x,y,r-x,b-y);
    }
    imprints.clear();
    if(turned&&!m){restore(bx,by-20,br-bx,bb-by+20);turned=false;}
    if(m)restore(0,horizon,w,h-horizon);
    else{
      restore(0,horizon,1565,h-horizon);
      restore(1565,303,132,h-303);
      restore(1697,589,138,h-589);
      restore(1835,366,337,h-366);
      restore(1496,306,69,horizon-306);
    }
  }
  function draw(t,q=1){
    reset();
    if(t===0&&!events.length)return;
    const f=air(t);
    under();
    water(f,q);
    panama(f);
    planks(f);binding(f);
    board(f);reflection(f);turned=f.book>0;
    typography(f);
    if(t<.58&&!events.length){
      g.save();g.globalAlpha=1-ease(t/.58);
      restore(0,m?horizon:302,w,h-(m?horizon:302));g.restore();
    }
  }
  return {draw,layers,w,h,tap,brush,clear};
}
  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="밀짚모자에 바닷바람 일으키기"></button>'+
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
      let sample;
      try{sample=await load('data:image/webp;base64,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');}catch{}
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[752,909]:[1968,538]));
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
