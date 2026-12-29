/* 보험노트 | 자녀 2판 · 첫 등교 아침 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,281,1217,568],"letters":[[60,284,165,379],[168,281,264,390],[275,282,378,390],[407,281,501,390],[510,283,614,390],[617,281,724,390],[724,290,823,378],[830,353,855,395],[63,430,165,539],[162,430,259,538],[266,430,358,539],[392,430,481,539],[492,430,585,539],[590,431,686,538],[710,430,803,538],[807,431,901,538],[905,430,1004,538],[1009,432,1093,538],[1104,433,1199,539],[1194,511,1217,533]],"gold":[710,430,1217,539],"underline":[711,557,1200,568],"parts":{"8":[[63,430,165,469],[63,469,151,539]],"9":[[179,430,257,469],[162,469,259,538]],"18":[[1104,433,1199,499],[1104,499,1185,539]],"19":[[1194,511,1217,533]]},"shoes":[[1427,393,554,3],[1729,352,554,9]],"book":[1076,199,317,-12],"hub":[2031,315,107,61,211,22],"deskPoint":[0.29558,0.803867]};
const mobile={"w":1122,"h":1192,"ink":[59,49,796,451],"letters":[[61,54,161,143],[164,49,256,152],[263,50,359,152],[382,51,470,153],[478,53,573,153],[576,51,674,153],[674,60,765,141],[770,119,796,158],[65,184,162,287],[159,184,253,285],[259,184,348,287],[381,184,467,287],[478,184,567,287],[573,186,668,286],[60,316,159,423],[162,317,262,424],[268,315,370,423],[374,317,461,424],[474,317,573,424],[571,396,595,420]],"gold":[60,315,595,424],"underline":[59,442,594,451],"parts":{"8":[[65,184,162,220],[65,220,150,287]],"9":[[176,184,251,220],[159,220,253,285]],"18":[[474,317,573,385],[474,385,559,424]],"19":[[571,396,595,420]]},"shoes":[[556,840,610,6],[886,744,610,11]],"book":[202,862,375,-11],"hub":[913,250,108,-170,127,22],"deskPoint":[0.187166,0.475671]};
const sprites={"s0base":[5,5,286,657,-145,-334],"s1base":[301,5,288,656,-155,-334],"base":[599,5,364,490,0,0],"cover":[973,5,357,477,0,0],"paper":[5,672,297,311,-148,-155],"s0tailL":[312,672,149,118,-147,-5],"foil":[471,672,229,118,44,119],"s1tailR":[710,672,135,114,-2,-6],"s1tailL":[855,672,156,109,-154,-7],"s0tailR":[1021,672,139,106,-1,-6],"s1loopR":[1170,672,172,89,-3,-42],"s0loopL":[1352,672,172,88,-169,-43],"s0loopR":[5,993,148,81,-3,-38],"s1loopL":[163,993,153,75,-150,-38],"s1knot":[326,993,48,57,-25,-28],"s0knot":[384,993,45,54,-23,-28],"pin":[439,993,36,36,-18,-18],"band":[485,993,38,21,6,4]};
// Light, cast shadows, objects and original lettering share one coordinate system.
// A frame at time t is a pure function of t and the recent input envelopes.
function compose(c,stone,kit,words) {
  const {w,h,ink,letters,gold,parts,underline,shoes,book,hub:[cx,cy,r,ax,ay,heading]}=c;
  const {sin,cos,abs,max,min,hypot,exp,PI}=Math, rad=PI/180, m=h>w;
  const clamp=(n,l=0,u=1)=>min(u,max(l,n)),ease=x=>(x=clamp(x),x*x*(3-2*x));
  function surface(width,height) {
    const out=document.createElement('canvas');out.width=width;out.height=height;
    return out.getContext('2d');
  }
  const g=surface(w,h),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  // Precache each cutout, never sample a neighbouring atlas cell during motion.
  const cut={};
  for(const [name,[x,y,width,height,left,top]] of Object.entries(sprites)){
    const z=surface(width,height);z.drawImage(kit,x,y,width,height,0,0,width,height);
    cut[name]={im:z.canvas,left,top};
  }
  const paint=(q,v,x=0,y=0)=>q.drawImage(v.im,v.left+x,v.top+y,v.width||v.im.width,v.height||v.im.height);
  function shade(v,color,blur=0) {
    const pad=Math.ceil(blur*2+2),w=v.im.width+pad*2,h=v.im.height+pad*2;
    let z=surface(w,h);
    z.drawImage(v.im,pad,pad);z.globalCompositeOperation='source-in';z.fillStyle=color;z.fillRect(0,0,w,h);
    z.globalCompositeOperation='source-over';
    // Blur the premultiplied mask in a smaller buffer, once, before animation.
    if(blur){
      const r=max(1,blur/3),p=Math.ceil(w/r),q=Math.ceil(h/r);
      let a=surface(p,q),b=surface(p,q);
      a.imageSmoothingQuality='high';a.drawImage(z.canvas,0,0,p,q);
      for(const [dx,dy] of [[1.35,0],[0,1.35],[.73,.73],[.73,-.73]]){
        b.clearRect(0,0,p,q);b.globalCompositeOperation='lighter';b.globalAlpha=.5;
        b.drawImage(a.canvas,-dx,-dy);b.drawImage(a.canvas,dx,dy);
        b.globalAlpha=1;b.globalCompositeOperation='source-over';[a,b]=[b,a];
      }
      return {im:a.canvas,left:v.left-pad,top:v.top-pad,width:w,height:h};
    }
    return {im:z.canvas,left:v.left-pad,top:v.top-pad};
  }
  const copies=(v,...values)=>values.map(([color,b])=>shade(v,color,b));
  const soles=shoes.map((p,j)=>{
    const z=cut['s'+j+'base'];
    return copies(z,['#371f19',5],['#4b3128',18],['#4a3331',39],['#4b3531',9]);
  });
  const board=copies(cut.base,['#29171f',3],['#2c1f24',10],['#352536',25],['#503633',7]);
  const rotorShadow=copies(cut.paper,['#5a3728',10],['#4e3528',30]);
  const pinShade=shade(cut.pin,'#723c15',6);
  // The angle-dependent highlights of folded paper are baked in four directions.
  const folds=Array.from({length:4},(_,i)=>{
    const z=surface(320,320);paint(z,cut.paper,160,160);
    const a=i*PI/2,dx=cos(-.83-a)*149,dy=sin(-.83-a)*149;
    const light=z.createLinearGradient(160-dx,160-dy,160+dx,160+dy);
    light.addColorStop(0,'rgba(68,31,30,.39)');light.addColorStop(.45,'rgba(81,40,24,.03)');
    light.addColorStop(.58,'rgba(255,235,182,.02)');light.addColorStop(1,'rgba(255,251,218,.33)');
    z.globalCompositeOperation='source-atop';z.fillStyle=light;z.fillRect(0,0,320,320);
    return z.canvas;
  });
  const dark={},laces=['tailL','tailR','loopL','loopR','knot'];
  for(let j=0;j<2;j++)for(const n of laces){
    const k='s'+j+n;
    dark[k]=shade(cut[k],'#4d2918',n==='knot'?4:6);
    cut[k+'warm']=shade(cut[k],'#a9652f');
  }
  const [ix,iy,ix2,iy2]=ink,tw=ix2-ix,th=iy2-iy;
  const type=surface(tw,th);type.drawImage(words,0,0,tw,th);
  const cobalt=shade({im:type.canvas,left:ix,top:iy},'#000414'),brown=shade({im:type.canvas,left:ix,top:iy},'#502307');
  const inkLight=surface(tw,th),lid=surface(364,490);
  let events=[],trail=[],prev=null,revolutions=0;
  function clear(){events=[];trail=[];prev=null;revolutions=0;}
  function breeze(t,q){
    // The opening pivots around the jamb. A gust arrives at the paper sooner than at the soles.
    const f={door:.78*sin(1.08*t)+.22*sin(2.15*t),spin:0,angle:0,dx:0,dy:0,puff:0,
      book:0,heat:0,letters:[],wind:[],steps:[0,0],kick:[0,0],follow:[0,0],ties:[0,0,0,0]};
    const gust=t=>1.09*t+.41*sin(1.73*t-.31)+.11*sin(2.41*t+1.35)+.028*sin(3.6*t);
    f.angle=heading*rad+gust(t)-gust(0)+revolutions;
    f.spin=1.09+.7093*cos(1.73*t-.31)+.2651*cos(2.41*t+1.35)+.1008*cos(3.6*t);
    for(let i=events.length-1;i>=0;i--){
      const e=events[i],a=(t-e.t)/(m?1.14:1);
      if(a<0)continue;
      const v=clamp(a/2.12),speed=4*e.turn*(1-v)**3/2.12;
      f.angle+=e.turn*(1-(1-v)**4);f.spin+=speed;
      if(a>=2.12){revolutions=(revolutions+e.turn)%(2*PI);events.splice(i,1);continue;}
      const tap=e.kind,k=e.index;
      const impact=ease(a/.18)*(1-ease((a-.28)/.84)),burst=sin(PI*clamp(a/.87))**2;
      const hard=tap==='shoe',tie=tap==='lace',bare=tap==='wall';
      if(bare)f.wind.push({...e,age:a});
      f.puff=max(f.puff,impact*(bare?1:tap==='pinwheel'?.6:.23));
      if(tap==='letter'&&impact>0)f.letters.push([k,impact,a]);
      if(tap==='book')f.book=max(f.book,impact);
      if(tap==='pinwheel')f.heat=max(f.heat,impact);
      for(let j=0;j<2;j++){
        const lead=e.j===j;
        const p=(a-(lead?0:.32))*(lead?1:1.08);
        // Toe folds up first. The loaded sole rolls down before the heel comes home.
        const lift=ease(p/.195)*(1-ease((p-.27)/.25))+.53*ease((p-.55)/.16)*(1-ease((p-.73)/.32));
        const step=ease((p-.095)/.355)*(1-ease((p-.56)/.42));
        const energy=hard?(lead?1:.74):tie?(lead?.67:.34):bare?.8:.48;
        f.kick[j]=max(f.kick[j],lift*energy);
        f.steps[j]=max(f.steps[j],step*energy);
        f.follow[j]=max(f.follow[j],burst*energy);
      }
      if(tie){
        const idx=e.j*2+(e.side>0?1:0);
        const pull=ease(a/.165)*(1-ease((a-.32)/.37))+.35*sin((a-.52)*17)*ease((a-.48)/.15)*(1-ease((a-.55)/.86));
        f.ties[idx]=abs(f.ties[idx])>abs(pull)?f.ties[idx]:pull;
      }
    }
    for(let i=trail.length-1;i>=0;i--){
      const e=trail[i],a=t-e.t;
      if(a>1.1){trail.splice(i,1);continue;}
      const v=exp(-3.7*a)*ease(a/.085);
      f.dx+=e.dx*v;f.dy+=e.dy*v;f.puff=max(f.puff,v*1.35);
      f.kick[e.j]=max(f.kick[e.j],.56*v*e.strength);
      if(e.age===0&&f.wind.length<3)f.wind.push({...e,age:a*1.2,swipe:true});
    }
    f.dx=clamp(f.dx,-1,1);f.dy=clamp(f.dy,-1,1);
    f.door+=.33*f.dx+f.puff*(m?.48:.34);
    f.q=q;return f;
  }
  // Project the front of each shoe about a planted heel, with an independent roll of the toe.
  function pose(j,t,f){
    const [x,y,height,angle]=shoes[j],side=j?1:-1;
    const cycle=u=>{
      const phase=3.06*u+.09*sin(1.81*u+.6)+(j?-3.80:-1.14);
      return ((1+sin(phase))*.5)**1.65*(.9+.095*cos(.97*u+2*j));
    };
    const idle=cycle(t),kick=f.kick[j],step=f.steps[j],lift=idle*(1-kick)+1.4*kick;
    const reach=step*(m?(j?43:53):45);
    const a=angle*rad,scale=height/652;
    const yaw=side*(.016*lift+.041*kick)+.022*f.dx;
    const short=(m?.114:.106)*lift+(m?.061:.049)*kick;
    return {x:x-sin(a)*(.466*height-reach)-side*step*9,y:y+cos(a)*(.466*height-reach)+f.dy*6,angle:a+yaw,
      lift,short,scale,step,kick,idle,side,lag:cycle(t-.126)-idle,follow:f.follow[j]};
  }
  function heel(z){g.translate(z.x,z.y);g.rotate(z.angle);g.scale(z.scale*1.035,z.scale);}
  function loopPose(j,t,z,f,n){
    const side=n.endsWith('L')?-1:1,idx=j*2+(side>0?1:0);
    const tug=f.ties[idx],other=f.ties[idx^1],tail=n.startsWith('tail');
    const natural=.044*sin(4.9*t+idx*1.54)+.018*sin(8.23*t-2.2*j)+.19*z.lag;
    const air=natural+.11*f.dx+.065*side*f.puff+.097*z.follow*sin(14*t+idx);
    return [(tail?1.28:1)*air-side*tug*(tail?-.245:.215)*(m?1.32:1),
      1+(tail?.045:.036)*z.lift+(tail?-.13:(j===0&&side<0?.125:.182))*tug-(tail?-.05:.085)*other];
  }
  // Paint the stationary and lifted illumination once. Mask the gradient to leather only.
  const lit=shoes.map((_,j)=>{
    const v=cut['s'+j+'base'],b=surface(v.im.width,v.im.height);
    b.drawImage(v.im,0,0);b.globalCompositeOperation='source-in';
    b.fillStyle=gradient(b,245,0,81,550,[[0,'rgba(255,254,236,.56)'],[.38,'rgba(255,228,176,.16)'],
      [.55,'rgba(119,66,24,.081)'],[1,'rgba(66,39,35,.21)']]);
    b.fillRect(0,0,b.canvas.width,b.canvas.height);return b.canvas;
  });
  function shoe(j,t,z,f){
    const key='s'+j,[u,y,width,height,l,a]=sprites[key+'base'];
    g.save();heel(z);g.translate(0,-305);
    const k=z.short,map=y=>y+k*max(0,285-y)**1.38/(640**.38);
    // Ankle and heel stay planted. The toe folds around the ball of the foot.
    const toe=map(a),split=map(-101),seam=-101-a;
    g.drawImage(kit,u,y,width,seam,l,toe,width,split-toe+.65);
    g.drawImage(kit,u,y+seam,width,height-seam,l,split,width,a+height-split);
    g.globalAlpha=clamp(.065+.79*z.lift+.103*f.door);
    g.drawImage(lit[j],0,0,width,seam,l,toe,width,split-toe+.65);
    g.drawImage(lit[j],0,seam,width,height-seam,l,split,width,a+height-split);g.globalAlpha=1;
    g.translate(0,map(0));g.scale(1,1-.8*k);
    for(const n of laces){
      const name=key+n;g.save();
      if(n!=='knot'){
        const [a,s]=loopPose(j,t,z,f,n);g.rotate(a);g.scale(s,1);
      }
      const both=max(f.ties[j*2],f.ties[j*2+1]);
      const pull=n==='knot'?both:f.ties[2*j+(n.endsWith('L')?0:1)];
      if(n==='knot'||f.q>.55||pull>0){
        g.globalAlpha=.41+.11*z.lift;
        paint(g,dark[name],-4-5*max(0,pull),5+5*max(0,pull));
      }
      g.globalAlpha=1;paint(g,cut[name]);
      if(pull>0){g.globalAlpha=pull*(m?.42:.32);paint(g,cut[name+'warm']);}
      g.restore();
    }
    g.restore();
  }
  function shadow(z,j,f){
    const [tight,mid,soft,far]=soles[j],d=f.door;
    g.save();heel(z);g.translate(0,-305);
    g.save();
    const drop=1+z.step*.18;
    g.translate((-64-10*d)*drop-16*z.lift,(53-5*d)*drop+19*z.lift);
    g.transform(.986,0,.069*z.lift,1-.079*z.lift,0,0);
    g.globalAlpha=.235+.032*d;paint(g,far);g.restore();
    if(f.q>.52){g.globalAlpha=.32-.094*z.kick;paint(g,soft,-22-7*d,21);}
    g.save();
    g.translate(0,296);g.scale(1-(.033*z.lift),1-z.lift*.15);
    g.translate(0,-296);
    g.globalAlpha=.46-.19*z.kick;paint(g,mid,-8,11);
    g.globalAlpha=.69-.25*z.kick;paint(g,tight,-3,4);g.restore();g.restore();
  }
  function gradient(q,x,y,u,v,points){
    const a=q.createLinearGradient(x,y,u,v);
    for(const [stop,col] of points)a.addColorStop(stop,col);
    return a;
  }
  // Shadow and penumbra run on separate rays. At the hinge they meet the edge of the sill.
  function ground(t,f){
    g.drawImage(stone,0,0,w,h);
    const d=f.door, skew=(m?.685:.785)-.105*d+.028*sin(.51*t);
    const line=(x,slope,span,stops)=>{
      const dx=span/(1+slope*slope);
      return gradient(g,x,0,x+dx,dx*slope,stops);
    };
    const A=(m?1005:1610)-(m?185:250)*d,B=(m?1274:2190)+(m?70:95)*d;
    const left=line(A-(m?600:690),skew, m?1240:1420,[
      [0,'rgba(97,80,76,0)'],[.32,'rgba(93,73,68,.135)'],[.435,'rgba(100,73,54,.262)'],
      [.467,'rgba(117,85,54,.215)'],[.484,'rgba(227,155,73,.09)'],[.501,'rgba(255,250,222,.48)'],
      [.57,'rgba(255,252,230,.34)'],[.88,'rgba(255,254,244,.34)'],[1,'rgba(255,255,246,.1)']]);
    g.fillStyle=left;g.fillRect(0,0,w,h);
    const right=line(B-(m?290:390),skew*(m?.64:.83)-.024*d,m?620:830,[
      [0,'rgba(255,244,208,0)'],[.385,'rgba(255,239,192,.16)'],[.453,'rgba(255,226,166,.16)'],
      [.477,'rgba(127,84,54,.125)'],[.505,'rgba(102,74,55,.238)'],[.65,'rgba(81,62,64,.128)'],[1,'rgba(97,87,92,.07)']]);
    g.fillStyle=right;g.fillRect(0,0,w,h);
    if(f.wind.length){
      let q=airspace;
      q.clearRect(0,0,w,h);
      for(const e of f.wind.slice(0,Math.max(1,Math.round(3*f.q))))draft(q,e);
      // Attenuate the breeze on its approach to each line of the headline.
      q.save();q.globalCompositeOperation='destination-out';
      for(const [x,y] of protectedRows) {
        q.fillStyle=gradient(q,x+14,0,x+66,0,[[0,'#000'],[1,'rgba(0,0,0,0)']]);
        q.fillRect(0,0,x+68,y+14);
        q.fillStyle=gradient(q,0,y+13,0,y+57,[[0,'#000'],[1,'rgba(0,0,0,0)']]);
        q.fillRect(0,y+13,x+28,45);
      }
      q.restore();
      g.drawImage(q.canvas,0,0,w,h);
    }
  }
  const protectedRows=[letters[7].slice(2),...(m?[letters[13].slice(2)]:[]),[gold[2],underline[3]]];
  const airspace=surface(w/2,h/2);airspace.scale(.5,.5);
  function draft(q,e){
    // Below the PC headline the breeze runs along the clear strip of floor, then reaches the soles.
    const under=!m&&e.x<1290&&e.y>500,{x,age:a,j}=e,y=under?max(e.y,655):e.y;
    const target=shoes[j],dx=target[0]-x,dy=(under?640:target[1])-y;
    const len=max(210,hypot(dx,dy)),u=clamp(a/1.17);
    if(!u||u>=1)return;
    const power=ease(u/.14)*(1-ease((u-.4)/.6))*(e.swipe?.68:1);
    q.save();q.translate(x,y);q.rotate(Math.atan2(dy,dx));q.scale(1,j?1:-1);
    for(let i=0;i<2;i++){
      const p=u*(1.42-.18*i)-.068*i,start=max(-.165,p-.51)*len,end=min(len*1.15,len*p+.34*len);
      const span=end-start,lift=(m?41:under?30:65)*sin(u*5+1.96*i);
      if(span<=0)continue;
      q.save();q.translate(start,i?-21:4);q.scale(span,m?1.35:1);
      // A soft warm crest with one feathered edge, no hard outline.
      for(const [offset,width,alpha,color] of [[13,32,m?.12:.17,'116,83,48'],[11,16,m?.22:.32,'128,95,58'],[1,44,.21,'255,236,191'],[0,23,.41,'255,252,229'],[0,9,.88,'255,255,251']]){
        q.save();q.translate(0,offset);q.globalAlpha=power*alpha*(i?.56:1);
        q.fillStyle=gradient(q,0,0,1,0,[[0,'rgba('+color+',0)'],[.23,'rgba('+color+',.78)'],[.51,'rgb('+color+')'],[1,'rgba('+color+',0)']]);
        q.beginPath();q.moveTo(0,i?-7:13);
        q.bezierCurveTo(.33,lift-width*.6,.54,-lift-width*.42,1,i?24:-13);
        q.bezierCurveTo(.54,-lift+width*.42,.33,lift+width*.6,0,i?-7:13);
        q.fill();q.restore();
      }
      q.restore();
    }
    q.restore();
  }
  function sweep(q,x,y,width,height,at,span,alpha,color){
    if(at<=0||at>=1)return;
    const dx=(width+height*.4+2*span)*at-span;
    q.save();q.translate(x,y);q.globalAlpha=alpha;
    q.fillStyle=gradient(q,dx-span,0,dx+span,.69*span,[
      [0,'rgba('+color+',0)'],[.43,'rgba('+color+',.31)'],[.53,'rgb('+color+')'],[.78,'rgba('+color+',.2)'],[1,'rgba('+color+',0)']]);
    q.fillRect(0,0,width,height);q.restore();
  }
  // Two cloth lighting states, both with unmodified embossed strokes.
  function binding(lit){
    const q=surface(364,490);paint(q,cut.cover);q.save();
    q.globalCompositeOperation='source-atop';
    q.fillStyle=gradient(q,68,25,246,400,[[0,lit?'rgba(255,223,173,.18)':'rgba(255,223,173,.03)'],[.64,'rgba(255,248,233,0)'],[1,'rgba(4,7,23,.14)']]);
    q.fillRect(0,0,364,490);q.restore();return q.canvas;
  }
  const bindingShade=binding(false),bindingSun=binding(true),foilCanvas=surface(244,125);
  const stamp=surface(244,125);
  paint(stamp,cut.foil,-35,-116);stamp.globalCompositeOperation='source-in';paint(stamp,cut.cover,-35,-116);
  function notebook(t,f){
    const [x,y,hei,angle]=book,s=hei/490;
    g.save();g.translate(x,y);g.rotate(angle*rad);g.scale(s,s);g.translate(-182,-245);
    const d=f.door;
    for(const [i,a,u,v] of [[3,.265,-39-10*d,29+4*d],[2,.31,-22-7*d,20],[1,.47,-9,10],[0,.74,-4,4]]){
      g.globalAlpha=a;paint(g,board[i],u,v);
    }
    g.globalAlpha=1;paint(g,cut.base);
    const k=f.book*(m?1.27:1),sx=1-k*.056,ky=-k*.025;
    g.save();g.translate(15.4,0);g.transform(sx,ky,0,1,0,0);g.translate(-15.4,0);
    g.drawImage(bindingShade,0,0);
    g.globalAlpha=clamp(.5+.47*d);g.drawImage(bindingSun,0,0);g.globalAlpha=1;
    if(k){
      lid.clearRect(0,0,364,490);lid.save();
      lid.fillStyle='rgba(4,13,31,'+(.34*k)+')';lid.fillRect(0,0,364,490);
      for(const e of events)if(e.kind==='book'){sweep(lid,0,0,364,490,(t-e.t)/(m?1.12:.97),79,.51,'255,227,173');break;}
      lid.globalCompositeOperation='destination-in';paint(lid,cut.cover);
      lid.clearRect(357,0,7,490);lid.clearRect(0,477,364,13);
      lid.restore();g.drawImage(lid.canvas,0,0);
    }
    const turn=((t+4.92)%6.36)/1.32,fc=foilCanvas;
    if(turn<1||k){
      fc.clearRect(0,0,244,125);fc.drawImage(stamp.canvas,0,0);
      fc.save();fc.globalCompositeOperation='source-atop';
      sweep(fc,0,0,244,125,turn,39,.8,'255,255,244');
      for(const e of events)if(e.kind==='book'){sweep(fc,0,0,244,125,(t-e.t)/.86,47,.86,'255,255,238');break;}
      fc.restore();g.drawImage(fc.canvas,35,116);
    }else g.drawImage(stamp.canvas,35,116);
    g.restore();
    g.translate(.7*(22+411*sx),.7*(674+411*ky));g.scale(sx,1-411*ky/24);
    paint(g,cut.band,-19.6,-7.7);g.restore();
  }
  function windmill(t,f){
    const rscale=r/152,theta=f.angle,a=hypot(ax,ay)/rscale,tilt=Math.atan2(-ax,ay);
    g.save();g.translate(cx,cy);g.scale(rscale,rscale);
    g.save();g.rotate(tilt);
    for(const [u,v,w,color] of [[-7,8,7,'rgba(72,47,33,.20)'],[-3,4,6,'rgba(86,53,28,.26)']]){
      g.fillStyle=color;g.beginPath();g.moveTo(2*u-w,2*v);g.lineTo(2*u+w,2*v);
      g.lineTo(u*.4+w,a+v*.5);g.lineTo(u*.4-w,a+v*.5);g.closePath();g.fill();
    }
    g.fillStyle=gradient(g,-6,0,6,0,[[0,'#925325'],[.14,'#bc8349'],[.55,'#ebbd7b'],[.78,'#ffe2af'],[1,'#c49152']]);
    g.fillRect(-6,0,12,a);g.fillStyle='#bf8750';g.beginPath();g.ellipse(0,a,6,2.1,0,0,PI*2);g.fill();g.restore();
    g.save();g.translate(-32-5*f.door,31);g.rotate(theta);
    g.globalAlpha=.26;paint(g,rotorShadow[0]);g.globalAlpha=.20;paint(g,rotorShadow[1],9,-8);g.restore();
    const samples=min(5,1+Math.floor(abs(f.spin)*.15*f.q));
    for(let n=0;n<samples;n++){
      const angle=theta-f.spin*.008*n/samples;
      g.save();g.rotate(angle);
      const s=((angle/(PI*.5))%4+4)%4,i=Math.floor(s);
      g.globalAlpha=1/(n+1);g.drawImage(folds[i],-160,-160);
      g.globalAlpha=(s-i)/(n+1);g.drawImage(folds[(i+1)%4],-160,-160);g.restore();
    }
    g.globalAlpha=.56;paint(g,pinShade,-4,5);g.globalAlpha=1;paint(g,cut.pin);
    if(f.heat){g.globalAlpha=.83*f.heat;g.fillStyle='#fff1bf';g.beginPath();g.arc(6,-7,4.5,0,2*PI);g.fill();}
    g.restore();
  }
  function lettering(t,f){
    const s=((t+4.39)%7.43)/1.73;
    if(s<1||f.letters.length){
      const q=inkLight;
      q.clearRect(0,0,tw,th);q.drawImage(type.canvas,0,0);
      q.save();q.globalCompositeOperation='source-atop';
      sweep(q,gold[0]-ix,gold[1]-iy,gold[2]-gold[0],underline[3]-gold[1],s,59,.59,'255,232,159');
      q.restore();
      for(const [k,p,a] of f.letters){
        if(!p)continue;
        const [l,y,x,b]=letters[k],rects=parts[k]||[letters[k]];
        q.save();q.translate(-ix,-iy);
        q.beginPath();for(const [l,y,x,b] of rects)q.rect(l,y,x-l,b-y);q.clip();
        q.globalAlpha=clamp((m?1.32:1)*p);paint(q,k>=14?brown:cobalt);
        q.globalCompositeOperation='source-atop';
        sweep(q,l,y,x-l,b-y,(a-.29)/.64,21,.42,'255,219,146');
        q.restore();
      }
      g.drawImage(q.canvas,ix,iy);
    }else g.drawImage(type.canvas,ix,iy);
  }
  function draw(t,q=1){
    const density=q<.61?.55:q<.82?.77:1;
    if(g.canvas.width!==Math.round(w*density)){
      g.canvas.width=Math.round(w*density);g.canvas.height=Math.round(h*density);
      g.setTransform(g.canvas.width/w,0,0,g.canvas.height/h,0,0);
    }
    const f=breeze(t,q),z=shoes.map((_,j)=>pose(j,t,f));
    ground(t,f);shadow(z[1],1,f);shadow(z[0],0,f);
    notebook(t,f);windmill(t,f);
    shoe(0,t,z[0],f);shoe(1,t,z[1],f);lettering(t,f);
  }
  function hit(t,x,y){
    const j=hypot(x-shoes[0][0],y-shoes[0][1])<hypot(x-shoes[1][0],y-shoes[1][1])?0:1;
    const match=(kind,index=-1,side=1,which=j)=>({kind,index,side,j:which,x,y,t});
    let best=1e9,index=-1;
    for(const [i,[l,a,b,d]] of letters.entries()){
      const dist=hypot(x-clamp(x,l,b),y-clamp(y,a,d));
      if(dist<best){index=i;best=dist;}
    }
    if(best<(m?14:8))return match('letter',index);
    if(x>=underline[0]&&x<=underline[2]&&abs(y-underline[1])<20)
      return match('letter',min(18,14+Math.floor(5*(x-underline[0])/(underline[2]-underline[0]))));
    const u=x-cx,v=y-cy,lambda=clamp((ax*u+ay*v)/(ax*ax+ay*ay));
    if(hypot(u,v)<r+4||hypot(u-ax*lambda,v-ay*lambda)<(m?29:18))return match('pinwheel');
    const [bx,by,bh,ba]=book,theta=-ba*rad,dx=x-bx,dy=y-by;
    if(abs(cos(theta)*dx-sin(theta)*dy)<.38*bh&&abs(sin(theta)*dx+cos(theta)*dy)<.508*bh)return match('book');
    const f=breeze(t,1);
    for(const side of [j,1-j]){
      const z=pose(side,t,f),a=z.angle,X=x-z.x,Y=y-z.y;
      const l=(cos(a)*X+sin(a)*Y)/(1.035*z.scale);
      const vert=305+(cos(a)*Y-sin(a)*X)/z.scale;
      let b=vert;
      for(let k=0;k<4;k++)b=vert-z.short*max(0,285-b)**1.38/640**.38;
      if((abs(l)<179&&b>-54&&b<56)||(b>=50&&b<131&&abs(abs(l)-b*1.25)<45)||
        (abs(l)<84&&b>-167&&b<-67))return match('lace',-1,l<0?-1:1,side);
      if((abs(l)<138&&b>-234&&b<197)||hypot(l,b+203)<135||hypot(l,b-184)<133)return match('shoe',-1,1,side);
    }
    return match('wall');
  }
  function tap(t,x,y){
    const e=hit(t,x,y);
    e.turn=({pinwheel:8.4,wall:2.36,shoe:.9,lace:1.2,book:.88,letter:.79})[e.kind]*(m?1.22:1);
    e.turn/=1+.42*events.filter(n=>t-n.t<.86).length;
    if(events.length>=16){
      const old=events.shift(),v=clamp((t-old.t)/2.12);
      revolutions=(revolutions+old.turn*(1-(1-v)**4))%(2*PI);
    }
    events.push(e);return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||t-last.t>.52&&!down)return;
    const d=x-last.u,b=y-last.v,l=hypot(d,b);
    if(l<1.5)return;
    const speed=clamp(l/max(.016,t-last.t)/1700,.16,1)*(touch?1.38:1);
    const e=hit(t,x,y);
    const prevT=trail.length?trail[trail.length-1].t:-1;
    const gust=down||t-prevT>.14;
    const strength=speed*min(1,l/(touch?40:20));
    if(trail.length>=16)trail.shift();
    trail.push({...e,dx:d/l*strength,dy:b/l*strength,strength,age:gust?0:-1});
    if(gust&&(e.kind==='pinwheel'||e.kind==='lace'||e.kind==='book'||e.kind==='letter'||touch))
      tap(t,x,y);
  }
  return {draw,layers,w,h,tap,brush,clear};
}


  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="운동화 한 걸음 내딛기"></button>'+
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
      const plates=await Promise.all(['floor-'+k+'.webp','kit.webp','ink-'+k+'.webp'].map(load));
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?mobile:pc).shoes[0].slice(0,2).map((v,i)=>v-i*200));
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
