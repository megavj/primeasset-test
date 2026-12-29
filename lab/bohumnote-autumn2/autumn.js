/* 보험노트 | 가을 실사 · 단풍나무 아래 낮은 햇살 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"cover":[[1560,182],[1886,188],[1804.4,626.6],[1464.4,621.8]],"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"line":[711,495,1200,506],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"foil":[1576,296,0,293,215,105],"flying":[[221,293,112,112],[339,293,112,112]],"leaves":{"point":[1429,590],"leafBounds":[1160,67,2172,724],"groups":[{"box":[1300,500,250,155],"tile":[680,293,183,113],"slices":[{"box":[1303,509,238,136],"tile":[457,293,217,124],"cx":1420,"cy":588,"l":129,"dx":-66,"r":-0.64,"dur":1.97,"gold":0}]},{"box":[1804,549,260,108],"tile":[0,423,159,66],"slices":[{"box":[1937,577,126,49],"tile":[869,293,86,33],"cx":1998,"cy":606,"l":88,"dx":53,"r":0.61,"dur":1.76,"gold":0},{"box":[1810,557,176,91],"tile":[961,293,160,83],"cx":1899,"cy":607,"l":113,"dx":65,"r":0.71,"dur":1.93,"gold":1}]},{"box":[1869,474,177,84],"tile":[223,423,71,34],"slices":[{"box":[1884,483,154,70],"tile":[165,423,52,24],"cx":1971,"cy":523,"l":69,"dx":36,"r":0.58,"dur":1.7,"gold":0}]},{"box":[2032,507,140,101],"tile":[379,423,66,47],"slices":[{"box":[2039,521,138,79],"tile":[300,423,73,42],"cx":2123,"cy":571,"l":78,"dx":-41,"r":-0.5,"dur":1.64,"gold":0}]},{"box":[1865,290,231,105],"tile":[551,423,81,37],"slices":[{"box":[1955,298,136,84],"tile":[451,423,46,29],"cx":2027,"cy":350,"l":65,"dx":33,"r":0.55,"dur":1.58,"gold":0},{"box":[1857,310,123,68],"tile":[503,423,42,23],"cx":1926,"cy":350,"l":57,"dx":22,"r":-0.47,"dur":1.48,"gold":1}]},{"box":[1940,184,160,86],"tile":[693,423,53,28],"slices":[{"box":[1948,192,143,69],"tile":[638,423,49,23],"cx":2027,"cy":232,"l":47,"dx":-28,"r":0.34,"dur":1.49,"gold":0}]}]}};
const mobile={"w":1122,"h":1192,"cover":[[185,562],[547,546],[621,1046],[249.5,1082]],"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"line":[40,442,575,451],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"foil":[252,688,743,0,250,128],"flying":[[999,0,112,112],[0,408,112,112]],"leaves":{"point":[775,997],"leafBounds":[0,302,1122,1192],"groups":[{"box":[558,858,382,250],"tile":[424,408,195,128],"slices":[{"box":[587,879,330,206],"tile":[118,408,300,187],"cx":768,"cy":995,"l":219,"dx":116,"r":0.83,"dur":2.39,"gold":0}]},{"box":[32,1015,264,164],"tile":[825,408,135,84],"slices":[{"box":[62,1030,213,128],"tile":[625,408,194,116],"cx":170,"cy":1097,"l":155,"dx":-52,"r":-0.82,"dur":2.11,"gold":1}]},{"box":[577,642,308,126],"tile":[0,601,151,62],"slices":[{"box":[743,654,131,78],"tile":[966,408,69,41],"cx":805,"cy":700,"l":122,"dx":91,"r":0.87,"dur":1.89,"gold":1},{"box":[586,673,188,81],"tile":[1041,408,128,55],"cx":682,"cy":719,"l":133,"dx":52,"r":-0.73,"dur":2.06,"gold":0}]},{"box":[942,517,177,94],"tile":[237,601,69,37],"slices":[{"box":[963,529,140,68],"tile":[157,601,74,36],"cx":1047,"cy":573,"l":74,"dx":-53,"r":-0.61,"dur":1.87,"gold":0}]},{"box":[961,862,146,76],"tile":[381,601,55,29],"slices":[{"box":[979,879,118,47],"tile":[312,601,63,25],"cx":1037,"cy":904,"l":69,"dx":20,"r":0.58,"dur":1.7,"gold":0}]}]},"stone":[[0,682,24,43,"LLMMMMMMMMMMMLLLKKKJ0000LLLLLMMMMMLLLLKKKJJJ0000LLLLLLLLLLLLLLLLKKLL8000JJJJJKKKKMMLLMNNNNMM=000JIIKJLMLMNLMLKHFCA=<4000HHIJIHFGHECB><:954587000BDADCACCBBCB@>@>?<>>;000CBDEHJHHJFFEFFGIGIHGH000GFFDEBA=::8;:9544100000053232545643200112100000089;;<<?=<;>::;8964620000BCDDA@CAFFBCCAA664000000HFFECCB@B?=:976220000000GFGIF@B@:386050020000000MMIH@;<77078220030000000GEAC80079025561000000000>??;80009087587000000000=2773000537<79620000000093700234;28:264000000000500216<;<26:85100000000000027;B=?7:7832000000000100:;=BD<790622200000000003?;ED@9<;6613000000000114=:EFA7?>993000200000066=B6CI@>?=;32000000000078AA:GEC;:<;23100000000076A@F?>?<;;4142000000000<:?<C@=:3962151000000000A9:4;98;8;30203000000000@6827>8>@600430100000000<:<8;99C?523210000000000>;A@@<=@<103300000000000>=FEG@=<4001030000000000AF<FE?520000000000000000DCFEC:200000000000000000CCGB93000000000000000000@DD601000000000000000000ECA210000000000000000000B<<200000000000000000000@<3000000000000000000000610000000000000000000000000000000000002134799:9700000000034468;>BEFEDBC@"],[592,560,53,49,"MLMLMMLLLLLKKKKJJJJJJKKKKIGECBA?>@ABA><:8888764421000LLLLLLLLLLKKJKKLLLKKJHEB@=;;:99899;<<>ABDEDBA====<=>@LLLLKKKKKKJD<9=?>??ABBDDCBB?>>@CFFDDGHHFEEGHHHIHGFEGIKKKKKKKKJJF600222029;@EGIJKLMNOOOOOOMKJIHHIKLMNOOOOOOJJJJJJJJJI=20000001100004036=?FHKLMOMLKIEBA@@CBBDEIJLIIIIIIIIIG71000000220000000010121544556;AHKMMMLIIIMLNIIHHHHHHHE3000000000000000000000000000000366AGE?89:8>HHHHHHHGGA000000000000000000000000000002005:FC:211102GFFFFGFEE:00000000000000000000000000000006<DE801<5000>>>>>??AA50000000000000000000000000000105C<:201:>4001>?ABAA?>:0000000000000000000000000001:<;C=1000;;30200<:8653000000000000000000000000000000@HGD>000024300101>;7653200000000000000000000000000008CC;4000000001021==987544310000000000000000000000000184100002000013619J=<<==<;9753111000000000000000000000000003010025<@76GLDEFEFFEDC@=:987664320000000000000000000013200:BJ@3AIB=@CDEEGHGGFEDDDDDA><:86644531000011213220101=LLH<?IG;<<;<>@?>???>??@BBCEHIIGD@>=>;::;9:6523000204IKFGCILA8HHDB?>>=?>>?@CEFIJIFEC@@=@EH?746743401101637?<@KILJ<C@?>???@CEFIHKLMNLIE<::57::CB633422412321660243=CIIBAJ;DDGGJKMOOOMCF?DC8;66859?GD965430424148A:3020248>A=GDCJKEJKMOMNLFA?B?8663:<>EGJA6::6232235:EG733011006==G=:@<99GGJNEHEHHG>6745<CFLJEBC?6625435=IK962523121??>;B=44<?HFKKIGJKJG;8455>CKNNFEC73526629GMH625513435>68;DA29@HLKKJHGLMHC95567:GNOMH>543436565@FD85:625144123:CE1:HKKKJHJLNKF;77767<KMLE?56225464665=>4>>367592008D@J6EIILLLDJLNE;77558=CKHC432:844687;?BC87@9497;;101?B8N:IHJNLKHLHF?46749?AHG=405:D<65479HKJC58=58A=E:004:85NBJIJIHHIKC;552447?DG>4305AKC6206@MNF?6?=7ABIK;135412MCIJICFGGB43734376?IG;242<II;4202>ILB:>E;>IINJ=010000GCDIGFGH?:238:9756CFB4336BF@41215AHI?7FGCJJLNC2000000AEFIJJHG=515=B=86=ED<2268@A80245?@IA7<FFLLDHH500000009IAGIIF=65;@?A948:?=630776:4226:BB?94<BEKIED7000049<;1O@HHG?339<A?:43;:=454364454016?GE9004<<FCEE@ABCDECBA0OCFDA747@>?4734897553412520034;C:200278<=AB?>>>=>===0NAF?;324::753337>824231230000036738:;96975554669;;?>0IA<:60346545313:;41211000000017:;<<;87543443557789<=0CB832124354350285000000005866464354269;<=<:999:=CFGF0<G50013427323024000028;@=;644236999:;;9:<>><9:889:<;04L0102221200001379<@CB@;9997::;:;:;=975535434667887800N0000000000379=>>?>;=@FFHIIIHID@>;8778675586679979:00N40000257=>AA?A<:8;<?DIMMLGHB?>@@BBCECA?>ABAA@BCFGH00K:09=>@@><;;;=;<>=>=>>@BA@?@@FILMMMIHGHIKMLMLKJKKML00E@97:;889::<<@CBA=;99=<<?AADGJJLKJJKKLILKJFAAB?=?>@00=D2887<>DDHGGFFBB@>;;;<>?>?@ACEGJKLKJIHFFC@;97:::==007H465;?ABECECB===999::<?=>@DCEGIGDB?>=;9998689:<?@B002D04688::9;;;;::;;==?:<>AAFHFGFB@;88697:989::=@BDFF005089999:::;9;<>@??><;>@?@DDBCDB>;;:9;9;;==BIJLJJIKK0005<=AAC@AA?CBFEDHGEECB@<==<=;=:;957:769<>EJKMNNNMKI"]]};
// Full-resolution registration is shared by the poster, hit tests and motion.
function compose(c,photo,detail){
  const {w,h,ink,letters,line,parts,foil,cover}=c;
  const [ix,iy,iw,ih]=ink,[fx,fy,fs,ft,fw,fh]=foil,m=h>w;
  const {min,max,ceil,floor,sin,cos,hypot,exp,abs,sqrt,PI}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const hash=n=>{const x=sin(n*74.338+7.15)*78104.21;return x-floor(x)};
  function surface(W,H,read=false){
    const el=document.createElement('canvas');el.width=W;el.height=H;
    return el.getContext('2d',read?{willReadFrequently:true}:undefined);
  }
  const g=surface(w,h),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  g.drawImage(photo,0,0);
  function stamp(s,t,W,H,color){
    const a=surface(W,H);a.drawImage(detail,s,t,W,H,0,0,W,H);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H);}
    return a.canvas;
  }
  const black=stamp(0,0,iw,ih,'#000104'),burnish=stamp(0,0,iw,ih,'#4a1d03');
  const metal=stamp(fs,ft,fw,fh),glint=surface(fw,fh);
  const board=new Path2D(m?
    'M187.5 580 Q185 563 206 561.5 L493 548 L495 545 L510 545 L513 547 L524 547 Q546 547 550 568 L617 1016 Q622 1049 594 1050 L582 1052 L581 1056 L565 1057 L562 1054 L262 1079 Q250 1080 249 1073 Z':
    'M1558 192 Q1559 182 1571 182.4 L1835 187 L1837 185 L1852 185 L1853 187 L1865 187.5 Q1886 188 1881 211 L1807 603 Q1803 626 1781 626 L1769 626 L1768 628 L1752 628 L1750 626 L1471 622 Q1464 620 1466 610 Z');
  const onBoard=(x,y)=>g.isPointInPath(board,x,y)||g.isPointInPath(board,x-(m?17:19),y-2);
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  const events=[],trail=[],released=[];
  let prev=null;
  function clear(){events.length=trail.length=released.length=0;prev=null;}
  function hit(x,y){
    for(let i=letters.length-1;i>=0;i--)if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:20};
    if(leafHit(x,y))return {kind:'leaf'};
    if(onBoard(x,y))return {kind:'book'};
    if(m?x>795&&y<246:x>1090&&y<190)return {kind:'tree'};
    return {kind:'step'};
  }
  function tap(t,x,y){
    const e={...hit(x,y),x,y,t};
    // A second touch bends the same branch, while the leaves it has
    // already shed keep their trajectories all the way to the stone.
    if(e.kind==='tree'&&(!released.length||t-released[released.length-1].t>2.6)){
      if(released.length>3)released.shift();
      released.push(e);
    }
    if(events.length>=30)events.shift();
    events.push(e);return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.42)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1.2)return;
    const mag=clip(l/max(.017,t-last.t)/1540,.04,1)*(touch?1.47:1);
    if(trail.length>=20)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.43))tap(t,x,y);
  }
  // Nonuniform spacing and a slower release. An integrated phase carries
  // the gust from a fork into each tip and then into its cast shadow.
  const start=k=>6.83*k+.08+(k?(hash(k+9)-.5)*2.61:0);
  function air(t){
    let k=floor(t/6.83);if(start(k)>t)k--;else if(start(k+1)<=t)k++;
    const a=t-start(k),span=3.38+hash(k+28)*.96;
    const p=(k?.68+hash(k+10)*.44:1)*ease(a/1.03)*(1-ease((a-1.07)/(span-1.07)));
    const phase=t+.41*(k+ease(a/span)),rise=ease(t/.72);
    const f={t,p,phase,rise,dx:0,dy:0,wave:0,tree:[],leaves:[],spots:[],type:[],book:0,flash:0};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.43){trail.splice(n,1);continue;}
      const v=.45*ease(age/.16)*exp(-age*3.47);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=events.length-1;n>=0;n--){
      const e=events[n],dt=t-e.t,age=dt/(m?1.14:1),{kind,i,x,y}=e;
      if(dt<0)continue;
      if(dt>9.65){events.splice(n,1);continue;}
      const held=ease(age/.157)*(1-ease((age-.37)/.84));
      if(kind==='letter'&&held)f.type.push([i,held]);
      if(kind==='book'&&held>f.book){f.book=held;f.flash=age;}
      if(kind==='leaf'&&dt<3.45&&f.leaves.length<8)f.leaves.push({x,y,t:e.t,age:dt});
      const v=ease(age/.303)*(1-ease((age-.4)/1.97));
      if(kind==='tree'&&v&&f.tree.length<4)
        f.tree.push({x,y,v,age:dt});
      if((kind==='step'||kind==='leaf'||kind==='tree')&&v&&f.spots.length<3){
        const strength=v*(kind==='leaf'?.24:kind==='tree'?.55:1);
        f.wave=max(f.wave,strength);
        // Couple open sky to the nearest receiving face.
        const nearY=m?686-.09*x:522-.14*max(0,x-1130);
        f.spots.push({x:m?x:max(677,x),y:max(nearY,y),v:strength,age});
      }
    }
    f.flow=rise*((.51+.57*p)*sin(1.49*phase+.13+.27*sin(.82*t))+.29*sin(.93*phase+.4)+.14*sin(2.55*t))-.51*f.dx;
    return f;
  }

  // Split at the soft gaps between actual sprays. The overlap is feathered
  // inside the distance blur. A reflected overscan continues leaves off screen.
  const crown=m?[782,0,1122,303]:[1032,0,2172,267];
  const sprigs=(m?[
    [790,1122,302,1106,0,1.04],[976,1122,255,1146,15,.76]
  ]:[
    [1085,1516,254,1519,-9,1.15],[1330,1699,174,1699,-58,.91],
    [1471,1948,178,1840,-63,.86],[1809,2172,154,2087,-84,.68]
  ]).map(([x,r,H,ax,ay,scale])=>{
    const W=r-x+(r===w?70:0),a=surface(W,H+85);
    for(let i=0;i<2;i++)for(let j=0;j<=(r===w?1:0);j++){
      a.setTransform(j?-1:1,0,0,i?-1:1,j?2*w-x:-x,85);
      a.drawImage(photo,0,0);
    }
    a.setTransform(1,0,0,1,0,0);a.globalCompositeOperation='destination-in';
    for(const [u,v,d] of [[W,0,m?47:89],[0,H+85,m?62:47]]){
      const q=a.createLinearGradient(0,0,u,v);
      if(u){q.addColorStop(0,'transparent');q.addColorStop(d/u,'#000');}
      q.addColorStop(1-d/(u+v),'#000');q.addColorStop(1,'transparent');
      a.fillStyle=q;a.fillRect(0,0,W,H+85);
    }
    return {sheet:a.canvas,x,X:(x+r)*.5,ax,ay,scale};
  });
  // A soft stationary holdout follows the remote stone and keeps the
  // original comma, top edge of the notebook and the rear stair immobile.
  const [startX,,endX,endY]=crown,spanX=endX-startX;
  const scaleSky=m?.79:.63,W=ceil(scaleSky*spanX),H=ceil(scaleSky*endY);
  const sky=surface(W,H),matte=surface(W,H),mask=matte.createImageData(W,H);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    const x=startX+(i+.5)*spanX/W,y=(j+.5)*endY/H;
    const bottom=m?295:262-82*ease((x-1460)/93)-75*ease((x-1935)/155)-21*ease((x-2083)/80);
    mask.data[4*(j*W+i)+3]=255*ease((bottom-y)/(m?36:28))*ease((x-startX)/(m?39:68));
  }
  matte.putImageData(mask,0,0);
  function canopy(f){
    const {phase,flow,dx,dy,rise,wave}=f;
    sky.clearRect(0,0,W,H);
    sky.save();sky.scale(W/spanX,H/endY);sky.translate(-startX,0);
    for(let i=0;i<sprigs.length;i++){
      const {sheet,x,X,ax,ay,scale}=sprigs[i];
      let shake=0;
      for(const e of f.tree){
        if(!e.v)continue;
        const d=abs(e.x-X)/(m?134:209);
        shake+=e.v*(.25+.93/(1+d*d))*cos(5.25*e.age-.96-d*.32);
      }
      shake=Math.tanh(shake*1.38);
      const sway=(.57+.55*f.p)*rise*sin(1.87*phase+.61*i+.42*sin(.67*phase+i));
      const pressure=flow+.41*wave+.24*sway;
      const theta=((m?.068:.042)*pressure+(m?.185:.108)*shake+.015*sway-.022*dy)*scale;
      const x0=clip((-10*pressure+4*dx-13*shake)*scale,-27,30),y0=-3*flow+dy*7;
      sky.save();sky.translate(ax+x0,ay+y0);sky.rotate(theta);sky.translate(-ax,-ay);
      sky.drawImage(sheet,x,-85);sky.restore();
    }
    sky.restore();
    sky.globalCompositeOperation='destination-in';sky.drawImage(matte.canvas,0,0);
    sky.globalCompositeOperation='source-over';
    g.globalAlpha=ease(f.t/.21);g.drawImage(sky.canvas,startX,0,spanX,endY);g.globalAlpha=1;
  }

  // Two screens of palmate leaves in sun space. This is an optical-depth
  // map only. Seven lobes share a petiole and each twig has its own angle.
  // Convolution with a finite sun disc softens the small interstices.
  function foliage(seed,spread){
    const D=new Float32Array(65536),T=new Float32Array(65536);
    const rand=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
    for(let k=0;k<52;k++){
      const px=rand()*256,py=rand()*256,branch=rand()*6.28;
      for(let i=0;i<4;i++){
        const a=branch+i*1.91+.57*rand(),length=10+7*rand();
        const x=px+cos(a)*rand()*25,y=py+sin(a)*rand()*25;

        const steps=1+ceil(hypot(x-px,y-py));
        for(let e=0;e<=steps;e++){
          const t=e/steps,p=floor(px+(x-px)*t),r=floor(py+(y-py)*t);
          for(let j=0;j<2;j++)for(let i=0;i<2;i++){
            const u=((p+i)&255)+(((r+j)&255)<<8);
            D[u]=max(D[u],.74-.29*t);
          }
        }
        const light=.72+.46*rand();
        for(let l=-3;l<4;l++){
          const angle=a+.641*l+.18*rand(),u=cos(angle),v=sin(angle);
          const r=length*(1-.052*l*l),z=r*(.15+.062*rand());
          for(let j=floor(y-r);j<=y+r;j++)for(let h=floor(x-r);h<=x+r;h++){
            const t=((h-x)*u+(j-y)*v)/r;
            if(t<=0||t>=1)continue;
            if(abs((j-y)*u-(h-x)*v)<z*(1-abs(2*t-1)*.89)){
              const p=(h&255)+((j&255)<<8);D[p]=min(1.8,max(D[p],light)+.06);
            }
          }
        }
      }
    }
    for(let n=0;n<spread;n++){
      for(let i=0;i<65536;i++){
        const h=i&65280;
        T[i]=.28*(D[h|((i-1)&255)]+D[h|((i+1)&255)])+.44*D[i];
      }
      for(let i=0;i<65536;i++)D[i]=.28*(T[(i-256)&65535]+T[(i+256)&65535])+.44*T[i];
    }
    return D;
  }
  const bough=foliage(77186,2),grove=foliage(12649,7);
  const density=(A,x,y)=>{
    const s=floor(x),t=floor(y),u=x-s,v=y-t,l=s&255,r=(s+1)&255,a=(t&255)<<8,b=((t+1)&255)<<8;
    return (1-v)*((1-u)*A[a+l]+u*A[a+r])+v*((1-u)*A[b+l]+u*A[b+r]);
  };
  // The projection is continuous at both creases of a step. Only the
  // derivative changes as a ray reaches the face, then the next tread.
  function stone(x,y){
    let z,amount;
    if(m){
      const rear=576+.066*(x-716),edge=799-.073*x,base=1117-.211*x;
      const rim=1244-.166*x;
      const back=clip(y-rear,0,max(0,741-.068*x-rear))*ease((x-660)/55);
      z=back+clip(y-edge,0,base-edge)+max(0,y-rim);
      amount=ease((y-681+.069*x+ease((x-666)/58)*65+ease((x-971)/65)*78)/59);
      amount*=1-.65*ease((y-rim+6)/27);
      // All three contact edges and the linen are stationary.
      const left=187+.122*(y-571),right=562+.146*(y-571),bottom=1105-.092*x;
      amount*=ease((max(left-x,x-right,y-bottom)-8)/39);
    }else{
      const edge=408+.007*(x-1645),base=506+.077*(x-1600);
      const rim=637+.085*(2172-x);
      z=clip(y-edge,0,base-edge)+max(0,y-rim)+clip(y-(264-.065*(x-1885)),0,94);
      const start=534-174*ease((x-1302)/125)-127*ease((x-1800)/159);
      const focus=.5+.65*ease((x-630)/555);
      amount=ease((y-start)/73)*ease((x-280)/555)*focus;
      amount*=1-.72*ease((535-y)/48)*(1-ease((x-1340)/111));
      const left=1559-.216*(y-182),right=1903-.183*(y-182),bottom=620+.015*(x-1464);
      amount*=ease((max(left-x,x-right,y-bottom)-5)/26);
      const b=621-.091*(x-1460);
      amount*=1-.82*ease((y-b+12)/22)*(1-ease((y-b-22)/22))*ease((1828-x)/47);
      amount*=1-.43*ease((y-rim)/22);
    }
    if(amount<.002)return;
    return [(x+z*(m?.77:.56)+y*.38)*(m?.164:.147), (y-z*.56+x*(m?.157:.094))*(m?.238:.287),amount];
  }
  const planes=m?[[0,640,258,h],[258,1032,581,h],[581,474,w,h]]:
    [[265,515,1480,h],[1227,326,1540,515],[1480,620,1816,h],[1816,207,w,h]];
  const shift=new Float32Array(128*4);
  function shadeMotion(f){
    const {phase:t,p,flow,wave,dx,dy}=f;
    for(let j=0;j<128;j++){
      const a=j*.67,b=j*.46,k=j*4,S=2.19+2.34*p;
      shift[k]=6.6*flow+S*sin(t*1.21+a)+2.51*wave-2.4*dx;
      shift[k+1]=3.2*flow+S*cos(t*1.42-b)+1.23*sin(t*.71+a)+1.6*wave-3*dy;
      shift[k+2]=3.6*flow+S*cos(t*1.46+b)+1.2*wave-dx;
      shift[k+3]=1.7*flow-S*sin(t*1.11-a)-2.19*wave-1.6*dy;
    }
  }
  const bend=(n,q)=>shift[n]+q*(shift[n+4]-shift[n]);
  function residual([X,Y,W,H,data]){
    const light=Float32Array.from(data,a=>(a.charCodeAt(0)-48)/31);
    return (x,y)=>{
      const u=clip((x-X-5)*.1,0,W-1.001),v=clip((y-Y-5)*.1,0,H-1.001);
      const i=u|0,j=v|0,z=i+j*W,r=u-i,s=v-j;
      return (light[z]*(1-r)+light[z+1]*r)*(1-s)+(light[z+W]*(1-r)+light[z+W+1]*r)*s;
    };
  }
  const incident=c.stone?.map(residual);
  function receiver([X,Y,R,B],sx,sy){
    const W=R-X,H=B-Y,cols=ceil(W/sx),rows=ceil(H/sy);
    const a=surface(cols,rows),im=a.createImageData(cols,rows),D=im.data;
    const sky=surface(cols,rows,true);
    sky.drawImage(photo,X,Y,W,H,0,0,cols,rows);
    let orig;
    try{orig=sky.getImageData(0,0,cols,rows).data;}catch{} // file: colour-independent mapping
    const grid=[],sun=m&&(X===0||X===581)?incident[+!!X]:null;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const x=X+(i+.5)*W/cols,y=Y+(j+.5)*H/rows,P=stone(x,y);
      if(!P)continue;
      const [u,v,weight]=P,id=(i+j*cols)*4,k=9+u*.133+v*.121;
      const light=orig?(orig[id]*.38+orig[id+1]*.62):182;
      const open=ease((light-42)/120);
      const top=799-.073*x,end=1117-.211*x;
      const window=sun?ease((y-top+10)/32)*ease((end-y)/42)*ease((x>550?x-610:217-x)/43):0;
      grid.push(id,u,v,weight*(.46+open*.54),4*floor(k),k-floor(k),x,y,clip((241-light)/80,.12,1),window,window?sun(x,y):0);
    }
    const table=new Float32Array(grid);
    return f=>{
      const spots=f.spots;
      const base=f.rise*(1+.083*f.p);
      for(let i=0;i<table.length;i+=11){
        const id=table[i],x=table[i+1],y=table[i+2],b=table[i+4],r=table[i+5];
        let local=0;
        for(let j=0;j<spots.length;j++){
          const point=spots[j];
          const dx=table[i+6]-point.x,dy=table[i+7]-point.y;
          local=max(local,point.v*(m?1.26:1)/(1+dx*dx*.000014+dy*dy*.000049));
        }
        const tx=bend(b,r)+local*13,ty=bend(b+1,r)-local*8;
        const l=density(bough,x+tx,y+ty)+.64*density(grove,x*.726+bend(b+2,r)-local*12,y*.842+bend(b+3,r));
        const gap=table[i+9];
        let energy=((.437-.743*l)*base+local*(.32-.56*l))*(1-.58*gap);
        if(gap){
          const d=4.6*tx+1.6*ty;
          const next=sun(table[i+6]+d,table[i+7]-d*.22+ty*2);
          energy+=(next-table[i+10])*gap*f.rise*1.18;
        }
        const shade=energy<0,strength=table[i+3];
        D[id]=shade?91:255;D[id+1]=shade?50:222;D[id+2]=shade?32:162;
        D[id+3]=shade?min(138,-energy*(m?116:127)*strength):min(146,energy*193*strength*table[i+8]);
      }
      a.putImageData(im,0,0);g.drawImage(a.canvas,X,Y,W,H);
    };
  }
  const fine=planes.map(b=>receiver(b,6.68,4.61)),coarse=planes.map(b=>receiver(b,9.3,6.65));


  // A leaf consists of a real photographic face and the softer reverse,
  // lit through the veins. Both are cropped from the resting exposure.
  const litter=c.leaves.groups.map(({tile,box,slices},k)=>{
    const leaves=slices.map(a=>{
      const [x,y,W,H]=a.box, face=surface(W,H), back=surface(W,H);
      face.drawImage(stamp(...a.tile),0,0,W,H);
      face.globalCompositeOperation='source-in';
      face.drawImage(photo,x,y,W,H,0,0,W,H);
      back.drawImage(face.canvas,0,0);
      back.globalCompositeOperation='source-atop';
      back.fillStyle=a.gold?'rgba(176,74,6,.29)':'rgba(255,157,44,.27)';
      back.fillRect(0,0,W,H);
      const shade=surface(W+24,H+24);
      shade.filter='blur('+(k>1?3:5)+'px)';
      shade.drawImage(face.canvas,12,12);
      shade.filter='none';shade.globalCompositeOperation='source-in';
      shade.fillStyle=a.gold?'#974000':'#612208';
      shade.fillRect(0,0,W+24,H+24);
      // The curled profile is still visible when the broad faces go edge-on.
      const fold=surface(W,H);
      const ridge=a.cy-y;
      for(let u=0;u<W;u+=3){
        const v=u/W,bend=H*(.049*sin(v*5.8)+.021*cos(v*12.1));
        fold.drawImage(face.canvas,u,0,3,H,u,ridge*.86+bend,3,H*.14);
      }
      return {...a,face:face.canvas,back:back.canvas,shade:shade.canvas,fold:fold.canvas};
    });
    return {base:stamp(...tile),box,leaves};
  });
  function leafHit(x,y){
    return litter.some(({leaves})=>leaves.some(({box:[u,v,W,H]})=>{
      const a=(x-u-W*.5)/(W*.56+(m?17:8)),b=(y-v-H*.5)/(H*.55+(m?14:6));
      return a*a+b*b<=1;
    }));
  }
  // An impulse adds one turn around the blade's local axis. Pitch determines
  // foreshortening. A lagging rotation about the eye creates the final roll.
  function drawLeaves(f){
    if(!f.leaves.length)return;
    const poses=[];
    // Carry the same impulse to just one neighbouring cluster. A leaf in
    // the next plane tips into the gust, without mirroring the full turn.
    const gusts=f.leaves.map(e=>{
      const near=litter.map(({box:[x,y,W,H]},k)=>{
        const d=hypot(max(0,x-e.x,e.x-x-W),max(0,y-e.y,e.y-y-H));
        return {k,d:d+(m&&k===4&&d>30?90:0)};
      }).sort((a,b)=>a.d-b.d);
      return {e,near};
    });
    for(let k=0;k<litter.length;k++){
      const {base,box,leaves}=litter[k];
      let air=0,slide=0,turn=0,spin=0,force=0,last=-100;
      for(let n=gusts.length-1;n>=0;n--){
        const {e,near:[first,second]}=gusts[n],other=first.k!==k;
        if(other&&(second.k!==k||second.d>545))continue;
        const d=other?second.d:first.d;
        const a=e.age-min(.24,d*.00041),p=clip(a/leaves[0].dur);
        const repeat=e.t-last<.77;
        last=e.t;
        if(p===0||p===1)continue;
        const scale=(other?.72-.22*ease(d/360):1)*(repeat?.51:1);
        const s=sin(PI*p),r=s**1.36;
        air+=scale*r;slide+=scale*(.6*r+.4*sin(PI*ease(p**.79)));
        turn+=scale*s*(sin(PI*(.14+1.45*p))+.17*sin(PI*4*p));
        spin+=repeat?.091*r:other?.202*r:ease(p/(m&&!k?.68:.82));
        force=max(force,ease(s/(m&&k<2?.026:.065)));
      }
      if(force<.0001)continue;
      const [mx,my,mw,mh]=box;
      // Include a long, low shadow and the lifted tip without invalidating
      // quiet areas outside the two selected clusters.
      const reach=leaves[0].l;
      mark(mx-reach*1.58-54,my-1.51*reach-72,mx+mw+reach+86,my+mh+79);
      g.globalAlpha=force;g.drawImage(base,...box);g.globalAlpha=1;
      for(let j=0;j<leaves.length;j++){
        const leaf=leaves[j],{box:[x,y,W,H],cx,cy,l,dx,r,gold}=leaf;
        // The stem at the foot of the book first slides clear of the
        // corner. The whole blade then climbs and turns in the open air.
        const q=min(1.07,air),u=min(1,slide);
        const s=m&&!k?.61*(1-(1-u)**17)+.39*u:!k?1-(1-u)**2:m&&k===1?1-(1-u)**4:u;
        const pitch=-(gold?.87:.68),theta=pitch+2*PI*spin-(j?1.51*q:0);
        const roll=r*clip(turn,-1,1.1),vx=cos(roll),vy=sin(roll);
        const depth=cos(theta)/cos(pitch),sy=abs(depth)<.025?(depth<0?-.025:.025):depth;
        const X=cx+dx*s,Y=cy-l*q;
        const T=.22*(sin(theta)-sin(pitch));
        poses.push({leaf,X,Y,A:vx,B:vy,C:T*vx-sy*vy,D:T*vy+sy*vx,rev:depth<0,q,force,k,profile:1-ease(abs(depth)/.31)});
      }
    }
    for(const {leaf,X,A,B,C,D,q,force,profile,k} of poses){
      const {box:[x,y,W,H],cx,cy,shade,l}=leaf;
      g.save();
      g.globalCompositeOperation='multiply';
      g.globalAlpha=force*(.69-.39*q)*(1-profile*.74);
      const sx=X-q*l*.54,sy=y+H-(k<2?11:7)+q*5;
      g.translate(sx,sy);g.transform(A+B*.5,B*.19-A*.054,C+D*.5,D*.19-C*.054,0,0);
      g.drawImage(shade,x-cx-12,y-cy-12);
      g.restore();
    }
    poses.sort((a,b)=>b.k-a.k);
    for(const {leaf,X,Y,A,B,C,D,rev,force,profile} of poses){
      const {box:[x,y],cx,cy,face,back,fold}=leaf;
      g.save();g.globalAlpha=force*(1-profile);g.transform(A,B,C,D,X,Y);
      g.drawImage(rev?back:face,x-cx,y-cy);g.restore();
      if(profile>.001){
        g.save();g.globalAlpha=force*profile;g.transform(A,B,-B,A,X,Y);
        g.drawImage(fold,x-cx,y-cy);g.restore();
      }
    }
  }

  // Faces are projected about the midrib in 3D. Foreshortening and transmitted
  // colour change continuously with the normal, including the edge-on pose.
  const papery=c.flying.map(tile=>{
    const source=stamp(...tile);
    function face(color,blur){
      const a=surface(128,128);
      if(blur)a.filter='blur('+blur+'px)';
      a.drawImage(source,8,8);a.filter='none';
      a.globalCompositeOperation='source-atop';a.fillStyle=color;a.fillRect(0,0,128,128);
      return a.canvas;
    }
    return [face('#94431c73',.82),face('#ffb24673',.82),face('#af6e4393',2.65),
        face('#f7b26899',2.65),face('#57240aff',3.5),face('#58220cff',1.26)];
  });
  const flights=m?[
    [943,112,941,704,141],[1066,107,791,567,123],[999,80,959,965,165],
    [926,96,886,711,136],[1042,115,901,577,130]
  ]:[
    [1379,107,1227,625,132],[1974,58,2041,563,99],[1315,117,1366,390,94],
    [1415,85,1302,673,123],[2018,54,2120,383,84]
  ];
  function flight(f,lane,age,seed,kind,isTap){
    const [ax,ay,bx,by,length]=flights[lane];
    const duration=(2.97+hash(seed+10)*.92)*(by-ay+392)/(m?1007:894)*(isTap?.83:1);
    const s=clip(age/duration),after=age-duration;
    const alpha=ease(age/(isTap?.25:.46))*(1-ease((after-2.35)/.55));
    if(!alpha)return;
    const root=hash(seed+4)*6.28,freq=4.62+hash(seed+6)*1.73;
    const theta=s*freq*PI+root,q=.46*sin(PI*s)+.54*sin(PI*ease(s));
    const path=s*(.7+.3*s);
    const targetX=bx+(hash(seed+113)-.5)*47;
    const tone=m?1.44:1;
    const y=ay+(by-ay)*path+q*(13*sin(2*theta+.3)-7*f.p);
    // Open air between type and binding, then a longer sweep after
    // clearing the underline. Ease into the wind corridor at either side.
    const driftX=tone*(59*sin(theta)-22*f.flow+11*sin(3.14*s+root));
    let x=ax+(targetX-ax)*ease(s)+q*driftX;
    if(!m&&ax<1600){
      const left=1357+(ax-1357)*(1-s)+65*Math.tanh(driftX/62)*q;
      const landAt=by>550?ease((y-507)/(by-507)):ease(s);
      x=left+(targetX-left)*landAt;
    }
    if(m)x=max(x,868-148*ease((y-172)/192));
    const gone=clip((after-1.85)/1.05);x+=(bx>(m?400:1680)?1:-1)*(!m&&lane===2?18:118)*gone*gone;
    const land=ease((s-.84)/.16),drift=exp(-11*max(0,after))*sin(21*max(0,after));
    const size=length*(.688+.312*s)*(isTap?.89:1);
    const pitch=(.27+7.18*s+.78*sin(theta+.83))*(1-land)+7.47*land+.19*drift;
    const bank=(.48*cos(theta)+.25*sin(1.52*theta))*(1-land)+.09*land;
    const azimuth=root+sin(theta)*.85+1.58*s;
    const u=cos(azimuth),v=sin(azimuth),cx=cos(bank),cz=cos(pitch),sz=sin(pitch);
    const turn=sin(bank)*sz;
    const A=u*cx+v*turn,B=v*cz,C=-v*cx+u*turn,D=u*cz;
    const tex=papery[kind],r=size/112;
    // Record the swept box including the stem and its projected contact.
    mark(x-1.44*size,y-size,x+size,y+size);
    const level=clip((by-y)/(size*.86));
    if(level<1){
      g.save();g.globalCompositeOperation='multiply';
      g.globalAlpha=alpha*.82*(1-ease(level));
      g.translate(x-size*(level*.75+.018),by+size*.054);
      g.transform(u*r,v*.23*r,-v*r,.23*u*r,0,0);
      g.drawImage(tex[level<.24?5:4],-64,-64);g.restore();
    }
    // As the leaf lies down, azimuth stays in the tread and the vertical
    // component of the whole blade foreshortens against the contact plane.
    const dark=cx*cz<0?1:0;
    const sharp=ease((s-.29)/.64);
    g.save();g.translate(x,y);
    g.rotate((.59*sin(theta-.41)-.33)*(1-land)+(m?-.095:-.043)*land);
    // Two slightly cupped sides meet along the central vein. At grazing
    // incidence each half still has a visible edge, avoiding a flash.
    const camber=.21*(1-ease((abs(cz)-.07)/.34));
    if(camber){
      for(const sign of [-1,1]){
        const slope=sin(pitch)*camber*sign,offset=sign<0?0:64;
        g.save();g.transform(r*A,r*(B+slope),r*C,r*D,0,0);
        g.globalAlpha=alpha;
        g.drawImage(tex[dark+(sharp<.52?2:0)],offset,0,64,128,offset-64,-64,64,128);
        g.restore();
      }
    }else{
      g.transform(r*A,r*B,r*C,r*D,0,0);
      if(sharp<1){g.globalAlpha=alpha*(1-sharp**3);g.drawImage(tex[dark+2],-64,-64);}
      if(sharp){g.globalAlpha=alpha*sharp;g.drawImage(tex[dark],-64,-64);}
    }
    g.restore();
  }
  function falling(f){
    const k=floor(f.t/10);
    for(let n=max(0,k-1);n<=k;n++){
      const t0=n*10+(n?.31+hash(n+201)*1.86:.395);
      if(f.t>=t0)flight(f,n?floor(hash(73+n)*flights.length):0,f.t-t0,17*n+1,n%2,false);
    }
    for(const e of released){
      if(f.t-e.t>9.65)continue;
      const right=e.x>1650;
      const path=m?(e.x>1001?[2,1,0]:[3,1,2]):right?[1,4]:[0,2,3];
      for(let j=0;j<path.length;j++){
        const age=f.t-e.t-.04-[0,.316,.78][j];
        if(age>0)flight(f,path[j],age,floor(e.x+e.y)+j*41,j%2,true);
      }
    }
  }

  // Move only the front cover around the photographed spine. The paper,
  // the resting edge of the binding, and the contact shadow stay fixed.
  const [bx,by,br,bb]=m?[173,523,633,1098]:[1454,161,1899,644];
  const cloth=surface(br-bx,bb-by),paper=surface(br-bx,bb-by);
  cloth.translate(-bx,-by);cloth.clip(board);cloth.drawImage(photo,0,0);
  paper.translate(-bx,-by);paper.clip(board);
  const edge=paper.createLinearGradient(bx,bb-13,br,bb-35);
  edge.addColorStop(0,'#221712');edge.addColorStop(.21,'#553825');
  edge.addColorStop(.78,'#b58148');edge.addColorStop(1,'#fbe3b2');
  paper.fillStyle=edge;paper.fillRect(bx,by,br-bx,bb-by);
  function notebook(f){
    if(!f.book)return;
    mark(bx,by,br,bb);
    const [[x,y],[r],,[l,b]]=cover,h=(l-x)/(b-y);
    const d=f.book*(m?14.3:8.3)/(r-x);
    g.save();g.globalAlpha=f.book;g.drawImage(paper.canvas,bx,by);
    g.globalAlpha=1;
    g.translate(x,y);g.transform(1-d*.59,-d,h*d*.59,1+h*d,0,0);g.translate(-x,-y);
    g.drawImage(cloth.canvas,bx,by);
    g.globalCompositeOperation='lighter';g.globalAlpha=f.book*(m?.33:.23);
    g.drawImage(cloth.canvas,bx,by);
    const center=fw*(1.18-1.65*ease(f.flash/.68));
    const grad=glint.createLinearGradient(center-74,0,center+43,39);
    for(const [s,c] of [[0,'#aa6725'],[.23,'#cd8841'],[.48,'#fffadb'],[.62,'#fff5ae'],[1,'#ac6c31']])grad.addColorStop(s,c);
    glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
    g.globalCompositeOperation='source-over';
    g.globalAlpha=f.book*(m?.97:.88);g.drawImage(glint.canvas,fx,fy);g.restore();
  }
  function typography(f){
    for(const [i,v] of f.type){
      g.globalAlpha=v*(m?.99:.89);
      for(const [x,y,r,b] of (parts[i]||[i===20?line:letters[i]])){
        mark(x,y,r,b);g.drawImage(i<14?black:burnish,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
      }
    }
    g.globalAlpha=1;
  }
  // Restore only the rectangles painted on the previous frame. Glyphs,
  // sky, notebook and stationary objects are retained between interactions.
  let dirty=[];
  function mark(l,t,r,b){dirty.push([max(0,floor(l)),max(0,floor(t)),min(w,ceil(r)),min(h,ceil(b))]);}
  function draw(t,q=1){
    for(const [x,y,r,b] of dirty)g.drawImage(photo,x,y,r-x,b-y,x,y,r-x,b-y);
    dirty=[];
    if(!t&&!events.length)return;
    const f=air(t);
    dirty.push(crown,...planes);
    canopy(f);
    notebook(f);
    if(f.leaves.length)drawLeaves(f);
    shadeMotion(f);
    for(const plane of (q<.68?coarse:fine))plane(f);
    falling(f);
    typography(f);
  }
  return {draw,layers,w,h,tap,brush,clear};
}
  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="낙엽에 산들바람 일으키기"></button>'+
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[775,997]:[1429,590]));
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
