/* 보험노트 | 가을 · 황금 들녘과 감나무 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"cover":[[1351.85,333.57],[1584.79,329.88],[1584.75,667.28],[1346.28,664.31]],"wall":[[993,724],[1010,702],[1056,678],[1095,670],[1110,662],[1165,652],[1211,643],[1296,629],[1332,626],[1340,608],[1362,596],[1593,506],[1621,517],[1640,530],[1672,537],[1719,555],[1735,577],[1765,596],[1776,617],[1826,603],[1871,601],[1908,606],[1944,596],[1970,600],[2033,593],[2063,588],[2114,588],[2153,582],[2172,581]],"rice":[0,467,2172,257],"paddy":"M0 467L215 474L538 481L869 483L1140 490L1347 488L1344 604L1338 608L1331 626L1296 628L1210 642L1165 651L1110 661L1095 669L1056 677L1010 701L992 724H0Z M1595 488L2172 486V580L2153 581L2114 587L2063 587L2033 592L1970 599L1944 595L1908 605L1871 600L1826 602L1776 616L1766 595L1736 576L1720 554L1673 536L1641 529L1622 516L1595 505Z","ink":[60,110,982,233],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,202,149,314],[164,202,253,314],[263,202,367,312],[388,202,494,314],[498,204,600,314],[625,209,728,302],[734,202,827,314],[832,202,932,314],[939,207,1042,302]],"parts":{},"line":[60,333,1042,343],"lines":[[60,333,1042,343]],"words":"보험노트는보험을기록합니다.넉넉한가을보내세요","foil":[1370,423,0,241,173,95],"shadow":[993,732,-0.081,118,18,"1<63:5001048>64;FE?>75=E?:@D=HE?@GM200000000000000000000000500000000000000000>=?EDE@?<BHIFGIIJFBGHFGHKIKDFMKFLMLHKJIKL1;46:4001023743>@EAA?CJI<3426<668DE1000000000000000000000005000000000000000005?A>@;AC?AJBDDG?IFEAD@@DIFIDDHJBHJIDKEELH0657540102257=9IHKG735?983327549<=;0000000000000000000000005000000000000000001DD:;;H?CFHBBFB>EBBC@?@DFC?AH@EDDBHFIFEHD0593130104GJJJCCCIF?@@@>:@B?C?BB<520000000000000000000000003000000000000000000?>4126=CC<<97;ECH?G?9?A@>>>?<BA;<HBDF><<05:1058?BHIJKGBFEIHJLJFGBGFEHHHHG?<000000000000000000000000400000000000000000000000000100019FLKE911?G6000001100123110002:2:IEEIHJJD@GLKKKDFB:CDLMJID;@B@B100000000000000000000000400000000000000000000000000005>DIHC80011DH1000000000000000000DCFG;CMDA628CC8EI@?48:DINMJGEIKJJ300000000000000000000000300000000000000000000000000001122110005DI70000000000134:>=?4@<5A9BMI65002256?JBBFC>MJL@;3<D?AJ?50000000000000000000000100000000000000000000000000000000002:??:4010399@B>DEDIKIFIF9K60?FLN@0010007<7914>844<B3312410297=DD?=50000000000000000000000000000000000000000000001000000110000000016>BJIHIE@CIFDI?9@JFJ700001033351132108713501000503436B9158;30000000000000000000111110000000058741000000001367210000000000112100023IDC7FJCI8100110004632110025135110058111004100@JBC@70000000000000232002000000017CMMLMK?2000000017@BGGGC9300000000000000@JA:DJCJ500022010548600001?312111287143014000:IKHH<22;=610000000000001021111;EMJJEHGJMD73100001204>=KKDD<30000111310007K81?IFH91001101052<5010018100000283131011007;MK@@5A@AD;6=900000000002:@CIHKHJNK<1101872BE30000000004<;FFBFD<6300100003=:2@CLM:000010005686010004003001032121000017=F;01034=<23B<6200000000001BKJI;5@82000005BJMD?30000000012:EE>GBB5000000000D@C:CME10100022363310001;10100101421300100135600002;:42330310000000000011200140000003JCGHE=200000000000003010000000003<8CJ<FK86000079351111001=30000125212200100210100004>?80001:A;100000000000000000000004KD:6;0000000000000000000000000005:14EDDLHA404459:;1363105402412129413101000123300002<5610118=6610000000000000000000001H701200000000000000000000000000159205;GJGKF78C=3@L@:E:20:9147010057242010017;>600005>;71011<<0220000000000000000000000;000000000000000000000000000000"],"joints":[[1569,21,1562,116,91,0.68,1460,21,182,241,202,177,392,241,101,88],[1660,145,1657,265,88,0.9,1563,141,502,241,188,196,698,241,94,98],[1831,102,1825,180,87,1,1733,90,800,241,186,161,994,241,93,80],[1936,222,1933,332,90,1.22,1839,222,0,445,188,184,196,445,94,92],[1417,53,1317,66,-1,0.83,1182,21,298,445,242,113],[1453,46,1391,126,-1,0.68,1301,30,548,445,181,221],[1942,212,2076,261,-1,1,1941,204,738,445,222,158],[2172,13,2172,0,0,0,1414,-18,0,674,766,244]],"clouds":[425,0,926,934,230,0,1164,934,230],"stalks":[[0,441,891,283],[0,1402,891,283],[[268,637,0.89,243,524,134,142,900,1402,134,142],[730,725,0.9,690,570,136,138,0,1693,136,138],[438,704,0.83,371,534,172,189,144,1693,172,189],[424,734,1.26,367,609,134,115,324,1693,134,115],[98,714,0.84,60,473,231,210,466,1693,231,210],[492,755,1.13,487,484,169,239,706,1693,169,239],[604,741,0.91,610,643,165,81,884,1693,165,81],[0,727,1.05,3,495,179,229,0,1940,179,229],[239,780,1.17,220,612,243,112,188,1940,243,112]]]};
const mobile={"w":1122,"h":1192,"cover":[[134.78,656.93],[376.36,655.43],[382.89,1025.63],[135.28,1027.65]],"wall":[[0,920],[23,919],[53,930],[64,903],[85,866],[103,852],[136,840],[393,997],[436,1006],[472,1017],[532,1029],[562,1039],[588,1057],[622,1066],[660,1084],[678,1102],[695,1131],[696,1156],[719,1154],[770,1164],[807,1179],[826,1192]],"rice":[0,731,1122,461],"paddy":"M0 726L134.8 725V840L103 851L84 865L63 902L52 929L23 918L0 919Z M388.6 743L594 752L815 751L1122 741V1192H827L807 1178L770 1163L719 1153L697 1155L696 1130L679 1101L661 1083L622 1065L588 1056L562 1038L532 1028L472 1016L436 1005L393.6 996Z","ink":[40,54,863,213],"letters":[[40,58,92,105],[95,54,143,111],[149,59,201,105],[204,59,256,105],[258,56,310,110],[327,58,379,105],[382,54,430,111],[436,55,488,111],[505,54,553,111],[559,56,611,112],[614,54,667,111],[672,54,717,111],[726,54,777,112],[780,96,790,106],[40,142,118,241],[132,142,210,241],[218,142,310,240],[328,142,422,241],[426,144,516,241],[537,148,627,230],[633,142,715,241],[719,142,807,241],[813,146,903,229]],"parts":{},"line":[40,258,903,267],"lines":[[40,258,903,267]],"words":"보험노트는보험을기록합니다.넉넉한가을보내세요","foil":[155,757,872,0,185,102],"shadow":[0,956,0.148,82,27,"@@@F>61000000000000000000000000000000040025954127EII@4235731?F7310649=611007562000B@>@C;000000000000000000000000000000000002574744322220000013F812028216321005252000858>C90000000000000000000000000000000000000001111001238778?FKD=307702220001413400065:=E600000000000000000000000000000000000000007952269@FJMMONLMLH=973201000132450005443;000000000000000000000000000000000000000005?BJH>622<KONF:88:877550000002132000000010000000000000000000000000000000000000005=BKMLH?4115:;95200000112000000114100010100000000000000000000000000000000000000006AMOOOOD41422211241000000100000002510002000110002;=5000000000000000000000200000000124<ELKC7211567@CC;10000014000000221000000430010000003::5125761211000014=EE@921210000013:HKB:7:<=@??40000000410000020000001332100000000368BFMOONMJF;5533001;HKKEIKG920000125@EMNKC500000000000100000020010048:333210016652009DHKMOOL915>=800012778AFD>500233102=LN>50000000000000000000100300FLG76:662356421000122=JLI<101000016FJMKKB78:<HMMK@622;;100000000000000000000000300OON8672746:2000000000134=<1000001;IOOOOONLNNOOOOOF?5473000000000000000021000000200OOG932874BD3000000001000000000001:BGLNNJECKLMOLKD::33200000000000000001CF>>GD96200<<;20065<MM;101112101000000000000111577222348:98220000000000000000000001119HNNKC30220000006MO@D??3:C:400000000065100200000000011100000000000000000000000000028<<:310210000000@MLOONDDMLD8;=500002FG>;8810000000010000000000000000000000000000110100000000000000=BBOOONKOONJMM;00004JJKJK@21000000110000000000000000110000000000000000010000000000;77KOOOOOONOME20000=MNONOD70000000000000000000000000000000000000000117930000000100211FNOOOOKIOG1000004DKNMNM>0000000000000000000000231123310000000113>IJ=00000000100006CDINMMKJH80000000;DNNONC4000000000000000000112;B@98930000000004FNI;10000000000000695>@9G=A=200000001?MLNL?93000000000000001521019A<4100000000000<IB00200000000000002217;59204200000000;GDLLFG:00000000000000241112640000000000017<73000300000000100000017<520000000000002@>HHFH5000000000000001301000000100000000CA200000300000000100000013;<1000000000000068HJA:000000000000000000000000000000000020000100100000000100010000272000000000000008IL:0000000000000000000000000000000000000000200000000000000000001321000000000000003BE70000000000000000000000000000000000000000201000"],"joints":[[505,418,449,528,73,0.79,373,418,0,221,164,185,172,221,82,92],[684,366,652,483,79,1.07,571,362,262,221,166,191,436,221,83,95],[865,376,823,595,57,0.67,758,374,528,221,125,274,662,221,62,137],[870,372,924,509,73,0.9,847,367,732,221,153,210,894,221,76,105],[998,253,1016,354,82,0.43,927,252,0,503,170,176,178,503,85,88],[592,380,490,372,-1,1,400,339,272,503,196,85],[864,365,821,434,-1,0.71,778,361,476,503,92,147],[1122,236,1122,0,0,0,366,190,0,687,764,264]],"clouds":[655,0,959,482,354,490,959,482,354],"stalks":[[396,750,726,442],[0,1321,465,283],[[541,1020,0.82,447,949,103,57,474,1321,64,35],[626,1057,0.95,529,902,137,130,546,1321,85,81],[756,1077,0.84,636,864,133,151,640,1321,82,94],[900,1070,0.79,792,881,119,81,730,1321,74,50],[1102,1004,1.04,1050,768,58,199,812,1321,36,123],[929,1096,0.88,680,860,217,181,856,1321,135,112],[706,1116,1.34,593,1016,118,75,1000,1321,73,46],[1096,1089,1.13,920,888,165,107,0,1612,102,66],[1083,1101,0.8,947,854,148,142,110,1612,92,88],[1130,1202,0.8,741,949,381,243,210,1612,236,151]]]};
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
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  const events=[],trail=[],released=[];
  let prev=null;
  const paddy=new Path2D(c.paddy);
  const stones=new Path2D('M'+c.wall.join(' L')+' L'+c.wall.at(-1)[0]+','+h+' L'+c.wall[0][0]+','+h+'Z');
  const bookArea=new Path2D('M'+cover.join(' L')+'Z');
  const onBook=(x,y)=>g.isPointInPath(bookArea,x,y)||g.isPointInPath(bookArea,x-(m?11:10),y);
  function clear(){
    events.length=trail.length=released.length=0;prev=null;
  }
  function hit(x,y){
    for(let i=letters.length-1;i>=0;i--)
      if(inBox(x,y,letters[i]))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:letters.length};
    if(onBook(x,y))return {kind:'book'};
    if(g.isPointInPath(stones,x,y))return {kind:'wall'};
    if(g.isPointInPath(paddy,x,y)||y>c.rice[1]+9)return {kind:'field'};
    let d=Infinity,idx=-1,branch=false;
    for(let i=0;i<c.joints.length-1;i++){
      const [a,b,u,v,r,,l,t,,,W,H]=c.joints[i];
      if(r>0){
        const rr=hypot(x-u,y-v)/r;
        if(rr<d){d=rr;idx=i;}
      }else if(inBox(x,y,[l,t,l+W,t+H]))branch=true;
      if(hypot(x-a,y-b)<46)branch=true;
    }
    if(d<1.15||branch||(m?x>365&&y>215&&abs(y-548+.282*x)<48:
      x>1350&&(y<77||x>1895&&y<225||x>1625&&x<1790&&y<150)))
      return {kind:'persimmon',i:idx};
    return {kind:'sky'};
  }
  function tap(t,x,y){
    const e={...hit(x,y),x,y,t};
    if(e.kind==='persimmon'&&(!released.length||t-released[released.length-1].t>1.24)){
      if(released.length>=4)released.shift();
      released.push(e);
    }
    if(events.length>=28)events.shift();
    events.push(e);
    return e.kind;
  }

  const day=i=>2.26+i*9.5+(i?(hash(i+46)-.5)*1.45:0);
  const crest=i=>1-.11*hash(i+12);
  function pulse(time){
    if(time<=0)return 0;
    // The tail of one last patch of shade crosses the near rice before
    // the first full sun break. Thereafter the cloud cycle is 8–11 s.
    if(time<day(0)){
      const u=time/day(0);
      return crest(0)*ease(u)-.70*sin(PI*u)**2*(1-u);
    }
    let j=floor((time-day(0))/9.5);
    if(time<day(j))j--;else if(time>=day(j+1))j++;
    const phase=(time-day(j))/(day(j+1)-day(j));
    const low=.45+.08*hash(j+57),shade=1-.095*hash(j+88);
    return phase<low?crest(j)-(crest(j)+shade)*ease(phase/low):
      -shade+(crest(j+1)+shade)*ease((phase-low)/(1-low));
  }
  // All receivers query the same travelling front. Tabulate its smooth
  // time profile once instead of evaluating a pulse for every row.
  const delays=new Float32Array(64);
  // A band-limited stochastic texture, addressed in the local coordinates
  // of the field and of the column of rising air. No frame-to-frame randoms.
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
    const f={t,p,phase,rise,dx:0,dy:0,tree:[],field:[],wall:[],sky:[],type:[],book:0,flash:-1};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.43){trail.splice(n,1);continue;}
      const v=.45*ease(age/.16)*exp(-age*3.47);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],dt=t-e.t,age=dt/(m?1.10:1),{kind,i,x,y}=e;
      if(dt<0)continue;
      if(age>4){events.splice(n,1);continue;}
      const held=ease(age/.135)*(1-ease((age-.42)/.89));
      if(kind==='letter'){
        if(held)f.type.push([i,held]);
      }else if(kind==='book'){
        if(held>f.book){f.book=held;f.flash=age;}
      }else{
        const hits=kind==='persimmon'?f.tree:f[kind];
        const v=ease(age/.21)*(1-ease((age-.56)/2.13));
        if(hits.length<4)hits.push({x,y,i,v,age});
        f.rise=max(f.rise,ease(dt/.21));
      }
    }
    f.flow=rise*((.51+.57*p)*sin(1.49*phase+.13+.27*sin(.82*t))+.29*sin(.93*phase+.4)+.14*sin(2.55*t))+.51*f.dx;
    for(let i=0;i<delays.length;i++)delays[i]=pulse(t-i/24);
    f.light=d=>{
      const u=clip(d*24,0,delays.length-1.01),n=u|0;
      return delays[n]+(delays[n+1]-delays[n])*(u-n);
    };
    return f;
  }

  // Two photographs of the same sky. Cross-fade the advancing cirrus at
  // the end of the overscan. The wind never runs the cloud bank backwards.
  function setupSky(){
    const [height,x,y,W,H,X,Y]=c.clouds;
    const day=stamp(x,y,W,H),shadow=stamp(X,Y,W,H);
    // Keep the stationary clear plate at atlas resolution. Only the diffuse
    // moving cirrus need an intermediate surface, sampled on a coarser grid.
    const cw=ceil(W*.67),ch=ceil(H*.69),wind=surface(cw,ch);
    const across=ceil(W*.112),rows=ceil(H*.176),film=surface(across,rows);
    const frame=film.createImageData(across,rows),pixels=frame.data;
    const glow=surface(across,rows),aperture=glow.createImageData(across,rows);
    const opening=new Path2D(m?
      'M0 0H1122V655H0Z':
      'M0 0H2172V425H1594V350Q1594 332 1576 332L1568 330L1554 330V328H1541V330L1357 333Q1350 333 1350 341L1348.5 425H0Z');
    // Separate local circulation along the direction of the cirrus fibres
    // from the sweep of the larger shadow front going down to the ridge.
    const profile=[];
    for(let j=0;j<rows;j++)for(let i=0;i<across;i++){
      const u=(i+.5)*w/across,v=(j+.5)*height/rows,fiber=v+u*.206;
      const fold=noise(u*.011,fiber*.10)*26+noise(u*.004,fiber*.025)*43;
      profile.push(u,v,fold,.07+.58*u/w+.22*v/height,ease(.46+.53*noise(u*.005,fiber*.042)),ease((height-v-6)/(m?161:125)));
    }
    const lut=Float32Array.from(profile);
    return f=>{
      const n=f.t*(m?.058:.043);
      const shift=(n-floor(n))*.18,blend=ease((shift-.119)/.061);
      const move=(b,offset)=>b.drawImage(shadow,((-.19+offset)+f.dx*3/W)*cw,0,1.27*cw,ch);
      wind.globalAlpha=1;move(wind,shift);
      if(blend){wind.globalAlpha=blend;move(wind,shift-.18);}
      for(let k=0,z=0;k<lut.length;k+=6,z+=4){
        const u=lut[k],v=lut[k+1],grain=lut[k+2],level=f.light(lut[k+3]),relief=lut[k+4];
        let shade=clip(.18-.55*level+.08*relief+.09*noise(u*.004-f.t*.49,v*.013));
        let breakSun=0;
        for(const e of f.sky){
          const d=u-e.x,t=v-e.y+d*.205+grain;
          const age=e.age-max(0,abs(d)-54)*.00127-max(0,abs(t)-32)*.0027;
          const p=ease((age+.02)/.25)*(1-ease((e.age-1)/1.55));
          breakSun=max(breakSun,p*(.64+.36*relief));
        }
        pixels[z+3]=255*shade*(1-breakSun)*lut[k+5];
        if(f.sky.length){
          const a=aperture.data;
          a[z]=255;a[z+1]=244;a[z+2]=217;
          a[z+3]=(m?168:138)*breakSun*lut[k+5];
        }
      }
      film.putImageData(frame,0,0);
      wind.globalAlpha=1;wind.globalCompositeOperation='destination-in';
      wind.drawImage(film.canvas,0,0,cw,ch);wind.globalCompositeOperation='source-over';
      g.save();g.clip(opening);g.drawImage(day,0,0,w,height);
      g.drawImage(wind.canvas,0,0,w,height);
      if(f.sky.length){
        glow.putImageData(aperture,0,0);g.drawImage(glow.canvas,0,0,w,height);
      }
      g.restore();
    };
  }

  function setupRice(){
    const [X,Y,W,H]=c.rice,outline=new Path2D(c.paddy),dir=m?-1:1;
    const depth=y=>Math.log1p(2.6*clip((y-Y)/H))*.78068;
    const [[left,top,bw,bh],back,panicles]=c.stalks;
    // Build the occluded stand once. The same clean texture is used below
    // the jointed foreground and on every moving tuft in the middle distance.
    const bed=surface(W,H);
    bed.drawImage(photo,X,Y,W,H,0,0,W,H);
    bed.drawImage(detail,...back,left-X,top-Y,bw,bh);
    // Feather the photographed limits before rotation. In particular the
    // lower edge must never swing up out of the frame as a straight cut.
    const stand=surface(W,H);
    stand.translate(-X,-Y);stand.clip(outline);stand.drawImage(bed.canvas,X,Y);
    stand.globalCompositeOperation='destination-out';
    for(const width of [46,31,21,14,9,6]){
      stand.globalAlpha=width===6?1:.33;
      stand.lineWidth=width;stand.stroke(outline);
    }
    const tufts=[];
    function add(l,t,tw,th,mask,px,py,size,id,near){
      const tuft=surface(tw,th);
      if(!near)tuft.drawImage(stand.canvas,X-l,Y-t);
      else if(m)tuft.drawImage(photo,l,t,tw,th,0,0,tw,th);
      else tuft.drawImage(mask,0,0);
      if(m||!near){
        tuft.globalCompositeOperation='destination-in';
        tuft.drawImage(mask,0,0,tw,th);
      }
      tufts.push({l,t,a:l+tw*.5,b:t+th*(near?.49:.44),px,py,
        tex:tuft.canvas,size,seed:hash(id+927)});
    }
    // Feather between straw clusters, not across the ridges at the horizon.
    const masks=[];
    for(let k=0;k<7;k++){
      const a=surface(96,96),frame=a.createImageData(96,96);
      const slant=(hash(13+k)-.45)*.47;
      for(let j=0;j<96;j++)for(let i=0;i<96;i++){
        const u=(i-47.5)/48,v=(j-47.5)/48,t=u+v*slant;
        const edge=.12*noise(15*t,k*19+2*v)+.16*noise(39*t,k*23+2*v);
        frame.data[(j*96+i)*4+3]=255*ease((1-max(abs(u),abs(v)))*4)
          *ease((1-.4*t*t-.19*v*v-.45*max(abs(t),abs(v))+edge)*2.15);
      }
      a.putImageData(frame,0,0);masks.push(a.canvas);
    }
    let n=0;
    for(let y=Y+19;y<Y+H+26;){
      const size=clip((y-Y)/H),width=98+size*91,height=34+size*(m?163:113);
      for(let x=X;;){
        const id=++n,tw=ceil(width*(.79+.4*hash(id))),th=ceil(height*(.89+.27*hash(id+21)));
        const l=floor(x-.5*tw),t=floor(y+(.15*hash(id+94)-.59)*th);
        if(l>=X+W)break;
        const a=l+.50*tw,b=t+.52*th;
        x+=tw*(.55+.16*hash(id+47));
        if(!g.isPointInPath(outline,a,b)&&!g.isPointInPath(outline,a+tw*.29,b)
          &&!g.isPointInPath(outline,a-tw*.29,b))continue;
        // Compress the angular range in the distance. The terraced edges
        // of the fields stay horizontal even during a hard gust.
        const freedom=ease((t-Y-(m?38:32))/(m?93:65));
        if(freedom<.015)continue;
        add(l,t,tw,th,masks[id%7],tw*.5,th*.98,freedom*(.13+.11*size),id,false);
      }
      y+=height*.62;
    }
    const distant=tufts.length;
    for(const [x,y,flex,l,t,tw,th,...mask] of panicles){
      add(l,t,tw,th,stamp(...mask),x-l,y-t,(m?.395:.415)*flex,++n,true);
    }

    // A travelling change in leaf angle exposes the gold side, followed
    // by the darker gaps between stems. The two fronts share the same
    // perspective and local deviations, including at low rendering budgets.
    function pass(scale){
      const cols=ceil(W*scale/10.2),rows=ceil(H*scale/5.3);
      const layer=surface(cols,rows),frame=layer.createImageData(cols,rows),out=frame.data;
      const beam=surface(cols,rows),beams=beam.createImageData(cols,rows),sun=beams.data;
      const bends=new Float32Array(cols*rows),offsets=new Float32Array(cols);
      const dx=W/cols,dy=H/rows;
      const zs=Array.from({length:rows},(_,j)=>depth(Y+(j+.5)*dy));
      const pos=tufts.map(({a,b,seed},id)=>{
        const u=clip((a-X)/dx-.5,0,cols-1.001);
        const v=clip((b-Y)/dy-.5+(id>=distant?(seed+.24)*1.45*scale:0),0,rows-1.001);
        return [floor(v)*cols+floor(u),u%1,v%1];
      });
      for(let i=0;i<sun.length;i+=4){
        sun[i]=239;sun[i+1]=217;sun[i+2]=220;
      }
      return (f,q)=>{
        const t=f.phase+.13*f.dy,push=dir*f.dx*1.37;
        const travel=.349*t-.043*sin(t*1.13)+.037*push;
        const wind=.95+.18*f.p+.10*sin(.81*t);
        const gusts=f.field.filter(e=>e.v).map(e=>({...e,z:depth(e.y),dir:e.x<X+W*.72?1:-1}));
        for(let k=0;k<cols;k++){
          const u=(k+.5)/cols;
          offsets[k]=(m?.54*(.73-u):.67*(u-.30))+.095*sin(u*7.53-.53*t)+.046*sin(u*15.1+.79*t);
        }
        let i=0;
        for(let j=0;j<rows;j++){
          const z=zs[j],fade=ease(z*9);
          const far=f.light(.33+.72*z),slope=f.light(.89+.72*z)-far;
          const phase=z-travel;
          for(let k=0;k<cols;k++,i++){
            const x=(k+.5)*dx+X,u=(x-X)/W;
            const a=noise(x*.0052-.27*t,z*4.1-.91*t);
            const b=noise(x*.019-.66*t,16*z-4.21*t+.55*a);
            const d=noise(x*.047-.81*t+push,44*z-6.1*t+.6*b);
            let r=phase+.081*a+.038*b+.016*d+offsets[k];
            r-=1.08*floor(r/1.08+.5);
            const bow=ease(1-abs(r)*3.49);
            const recovery=ease(1-abs(r+.245)*4.6);
            const peak=ease(1-abs(r-.018)*4.55),shade=ease(1-abs(r+.183)*4.28);
            let force=wind*(1.24*bow-.34*recovery+.12*a+.11*b+.07*d)+.37*push;
            let light=far+u*slope+.11*a+.115*b+.055*d;
            if(f.t<3.08){
              const edge=f.t-.69*z-.71*u+.059*b;
              light-=.70*ease(edge/.78)*(1-ease((edge-.79)/.88));
            }
            light+=(1.04-.35*light)*peak-(1.01+.56*light)*shade;
            for(const e of gusts){
              const age=e.age,along=e.dir*(x-e.x);
              const lateral=abs(along-132*age+39*b+16*d);
              const across=z-e.z+.00021*along+.034*b+.019*d;
              const lead=across-age*(.42-.35*e.z);
              const amp=e.v*ease((246+age*294-lateral)/175);
              const tip=amp*ease(1-abs(lead)*3.42);
              const back=amp*ease(1-abs(lead+.19)*4.96);
              force+=(m?2.83:2.46)*(tip-.34*back);
              light+=tip*((m?2.65:2.36)-.63*light)-1.42*back;
            }
            for(const e of f.sky){
              const lag=e.age-.68*z-.55*abs(e.x-x)/W+.063*a+.021*b;
              const v=ease(lag/.24)*(1-ease((lag-1.01)/1.51));
              light+=v*(1.75+.20*b-light);
              force+=v*(.46+.17*b);
            }
            bends[i]=force;
            const bright=light>=0,o=i*4,gain=255*f.rise*fade;
            // Muted warm skylight in the shadow. Add a little diffuse
            // reflection on the exposed side before the high-contrast glint.
            out[o]=bright?254:24;out[o+1]=bright?225:23;out[o+2]=bright?151:31;
            out[o+3]=gain*(bright?min(.067,.047*light):min(.61,-.55*light/(1-.32*light)));
            sun[o+3]=bright?gain*min(.64,.46*light/(1+.26*light)):0;
          }
        }
        layer.putImageData(frame,0,0);beam.putImageData(beams,0,0);
        g.save();g.clip(outline);g.drawImage(bed.canvas,X,Y);
        const reach=ease((q-.42)/.31);
        for(let k=reach?0:distant;k<tufts.length;k++){
          const {l,t,px,py,tex,size,seed}=tufts[k];
          const [i,x,y]=pos[k],j=i+cols;
          const force=(1-y)*((1-x)*bends[i]+x*bends[i+1])+y*((1-x)*bends[j]+x*bends[j+1]);
          const sway=.082*sin(f.phase*(3+seed)+seed*31);
          const angle=dir*Math.tanh(.94*(force+sway))*size*f.rise*(k<distant?reach:1);
          const a=cos(angle),b=sin(angle);
          g.setTransform(a,b,-b,a,l+px-px*a+py*b,t+py-px*b-py*a);
          g.drawImage(tex,0,0);
        }
        g.setTransform(1,0,0,1,0,0);
        g.drawImage(layer.canvas,X,Y,W,H);
        g.globalCompositeOperation='overlay';
        g.drawImage(beam.canvas,X,Y,W,H);g.restore();
      };
    }
    const fine=pass(.84),coarse=pass(.55);
    return (f,q=1)=>(q<.71?coarse:fine)(f,q);
  }

  function setupStone(){
    // A stationary light receiver. Keep the fore-edge, spine, paper block
    // and occlusion under the binding registered to the original plate.
    const [[xl,yt],[xr,yr],[xb,yb],[xa,ya]]=cover;
    const tint=surface(fw,fh),gold=stamp(fs,ft,fw,fh,'#fff');
    const block=new Path2D(m?
      'M135 665Q135 657 145 657L362 656Q371 656 374 665Q387 666 387 682L394 1005Q394 1023 374 1026L146 1028Q136 1028 135 1022Z':
      'M1352 341Q1352 333 1361 333L1571 330Q1575 330 1578 333Q1594 333 1594 349L1594 648Q1594 668 1572 668L1356 665Q1346 665 1346 659Z');
    // The upper shoulder sees the open sky. At the foot, the two stones
    // shelter the cloth and the paper from much of the travelling light.
    function exposure(color){
      const wash=g.createLinearGradient(xl,yt,xl+48,ya);
      wash.addColorStop(0,color+'ff');
      wash.addColorStop(.62,color+'df');
      wash.addColorStop(.90,color+'b5');
      wash.addColorStop(1,color+'38');
      return wash;
    }
    const warm=exposure('#ffebbb'),cold=exposure('#050d25');
    function binding(f,sun){
      g.save();
      if(sun){
        if(sun>0)g.globalCompositeOperation='overlay';
        g.globalAlpha=abs(sun)*(sun>0?.30:.32);
        g.fillStyle=sun>0?warm:cold;g.fill(block);
      }
      // The aperture travels in one direction. At the same angle the
      // cloth shows a diffuse reflection, the stamped foil a sharp one.
      const age=f.t%10.2-2.53;
      const power=f.book||.28*ease(age/.29)*(1-ease((age-.91)/.38))*clip(.58+sun);
      if(power>.001){
        const p=f.book?f.flash:age*.79;
        const x=fw*(-.106+p*1.17+.04*sin(PI*p)),k=(m?.37:.31)*fw;
        function slit(a,u,v){
          const l=u+x-k,v0=v+fh*.5;
          return a.createLinearGradient(l,v0+k*.28,l+2*k,v0-k*.28);
        }
        const cloth=slit(g,fx,fy);
        for(const [s,a] of [[0,0],[.29,.19],[.49,.72],[.75,.15],[1,0]])
          cloth.addColorStop(s,'rgba(255,226,187,'+a+')');
        g.globalCompositeOperation='overlay';g.globalAlpha=power*(m?1:.83);
        g.fillStyle=cloth;g.fill(block);
        tint.globalCompositeOperation='source-over';
        tint.clearRect(0,0,fw,fh);tint.drawImage(gold,0,0);
        const glint=slit(tint,0,0);
        for(const [s,z] of [[.02,'#98500900'],[.30,'#995415cd'],[.43,'#fff2aaee'],
          [.515,'#fffde8ff'],[.60,'#fffad9ef'],[.74,'#995418d9'],[.97,'#99541800']])
          glint.addColorStop(s,z);
        tint.globalCompositeOperation='source-in';tint.fillStyle=glint;tint.fillRect(0,0,fw,fh);
        g.globalCompositeOperation='source-over';g.globalAlpha=power*(m?.98:.86);
        g.drawImage(tint.canvas,fx,fy);
      }
      g.restore();
    }

    // Advance the photographed penumbra independently of the grain. Its
    // coordinates follow the top plane, with weaker motion on the front.
    const [bx,by,tilt,nx,ny,code]=c.shadow;
    const veil=Float32Array.from(code,a=>(a.charCodeAt(0)-48)/31);
    function light(u,v){
      u=clip(u,0,nx-1.001);v=clip(v,0,ny-1.001);
      const i=u|0,j=v|0,k=i+nx*j,r=u-i,s=v-j;
      return (1-s)*((1-r)*veil[k]+r*veil[k+1])+s*((1-r)*veil[k+nx]+r*veil[k+nx+1]);
    }
    const X=c.wall[0][0],Y=min(...c.wall.map(p=>p[1])),R=c.wall[c.wall.length-1][0],W=R-X,H=h-Y;
    const outline=new Path2D('M'+c.wall.join(' L')+' L'+R+','+h+' L'+X+','+h+'Z');
    function map(step){
      const cw=ceil(W/step),ch=ceil(H/(step*.69));
      const a=surface(cw,ch),b=surface(cw,ch),night=a.createImageData(cw,ch),day=b.createImageData(cw,ch);
      const D=night.data,E=day.data,grid=[];
      for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){
        const x=X+(i+.5)*W/cw,y=Y+(j+.5)*H/ch;
        if(!g.isPointInPath(outline,x,y+step))continue;
        const u=(x-bx)*.1-.5,v=(y-by-tilt*x)/7-.5;
        const sole=ya+(yb-ya)*(x-xa)/(xb-xa);
        const d=(y-yt)/(ya-yt),end=xr+d*(xb-xr)+(m?14:13);
        const gap=max(xl+d*(xa-xl)-x,x-end,y-sole);
        // Neither a moving twig nor a wall tap can displace the stationary
        // occlusion under the foot and against the upright supporting stone.
        const weight=ease((gap-3)/10);
        if(!weight)continue;
        const top=ease(v/5)*ease((ny-v-1)/6);
        const rough=noise(x*.037,y*.091)+.4*noise(x*.105,y*.29);
        const k=4*(i+cw*j);
        D[k]=17;D[k+1]=21;D[k+2]=34;E[k]=255;E[k+1]=233;E[k+2]=199;
        grid.push(k,u,v,weight,top*ease((gap-9)/29),light(u,v),x-y*.74+rough*36,x*.005+y*.012,rough);
      }
      const table=new Float32Array(grid);
      return (f,sun,wind)=>{
        const t=f.phase,base=sun*(sun>0?.30:.44);
        const push=(m?2.3:1.56)*wind-1.4*f.dx;
        const roll=(m?1.21:.79)*wind-.88*f.dy;
        const strength=.81+.15*sun;
        for(const e of f.wall){
          const a=e.age,dir=e.x<X+.66*W?1:-1;
          e.center=e.x-.74*e.y+dir*(154*a-41);
          e.radius=316+123*a;
          e.gradient=1/(207+65*a);
          e.phase=cos(4.94*a-1.17);
        }
        for(let i=0;i<table.length;i+=9){
          const k=table[i],u=table[i+1],v=table[i+2],edge=table[i+6],phase=table[i+7];
          let gust=0,swing=0;
          for(const e of f.wall){
            const pressure=e.v*ease((e.radius-abs(edge-e.center))*e.gradient);
            gust=max(gust,pressure);
            swing+=pressure*e.phase;
          }
          const turn=Math.tanh(swing)*(m?8:5);
          const x=push+turn+1.16*sin(t*1.77+phase);
          const y=roll-.4*turn+.59*sin(t*1.36-phase*.85);
          const next=light(u+x,v+y);
          const d=table[i+4]*(next-table[i+5])*strength;
          const glow=(m?.54:.41)*gust*(.61+.52*next+.22*table[i+8]);
          const q=f.rise*table[i+3]*(base+glow+d);
          D[k+3]=q<0?min(148,-235*q):0;
          E[k+3]=q>0?min(219,262*q):0;
        }
        a.putImageData(night,0,0);b.putImageData(day,0,0);
        g.save();g.clip(outline);g.drawImage(a.canvas,X,Y,W,H);
        g.globalCompositeOperation='overlay';g.drawImage(b.canvas,X,Y,W,H);g.restore();
      };
    }
    const fine=map(7.2),coarse=map(10.7);
    return function stone(f,q){
      let sun=f.light(1.22),wind=f.flow;
      for(const e of f.sky){
        const d=e.age-.99;
        sun+=(1.38-sun)*ease(d/.57)*(1-ease((d-.88)/1.63));
      }
      for(const e of f.tree)wind+=1.6*e.v*cos(5.09*e.age-1.04);
      (q<.7?coarse:fine)(f,sun,wind);
      binding(f,sun*f.rise);
    };
  }

  // The bough carries the weight of all the fruit. A shorter, damped
  // pendulum hangs from each fork. All coordinates are in the plate plane.
  function setupTree(){
    const limbs=c.joints.map(([a,b,x,y,r,gain,l,t,sx,sy,W,H,...spec],i)=>{
      const tex=stamp(sx,sy,W,H),dark=surface(W,H),light=surface(W,H);
      dark.drawImage(tex,0,0);light.drawImage(tex,0,0);
      dark.globalCompositeOperation='source-atop';
      const soft=dark.createLinearGradient(0,0,W,H);
      soft.addColorStop(0,'#26324274');soft.addColorStop(.85,'#271c2972');
      dark.fillStyle=soft;dark.fillRect(0,0,W,H);
      light.globalCompositeOperation='source-atop';
      const sun=light.createLinearGradient(0,H*.05,W*.97,H*.74);
      sun.addColorStop(0,'#ffefb458');sun.addColorStop(.52,'#ffbd522e');sun.addColorStop(1,'#e8771f19');
      light.fillStyle=sun;light.fillRect(0,0,W,H);
      const gloss=r>0?stamp(...spec,'#fff3c9'):null;
      return {i,a,b,x,y,r,gain,l,t,W,H,tex,dark:dark.canvas,light:light.canvas,gloss};
    });
    const base=limbs.at(-1),leaves=limbs.filter(o=>o.r<0);
    const swing=(t,s)=>t<=0?0:sin(t*s)*exp(-.91*t)*ease(t/.14);
    const direction=i=>m?(i===2||i===4?1:-1):(i===1||i===2?-1:1);
    const anchor=(b,k)=>{
      g.translate(b.a,b.b);g.rotate(k);g.translate(-b.a,-b.b);
    };
    // The lower mobile stem passes in front of the red leaf.
    const order=m?[7,5,4,3,6,2,1,0]:[7,6,5,4,3,2,1,0];
    function branch(f){
      let kick=0;
      for(const e of f.tree)kick+=swing(e.age-.039,4.5)*1.5;
      let sway=f.flow+.23*sin(f.phase*2.9)*f.rise+.36*f.dy;
      const turn=.017*Math.tanh(.55*sway+kick);
      g.save();anchor(base,turn);
      for(const j of order){
        const o=limbs[j],{a,b,x,y,gain,r,l,t,tex,gloss}=o;
        const leaf=r<0;
        let push=0,shine=0,roll=0,pluck=0;
        for(const e of f.tree){
          const self=e.i===j,d=abs(e.x-x);
          const u=e.age-(self?0:.092+min(.36,d*.00058));
          if(u<0)continue;
          push+=(self?1:.46*exp(-d*.0014))*swing(u,5.8+j*.11)*direction(e.i);
          const v=ease(u/.18)*(1-ease((u-.39)/1.84))*(self?1:.30);
          if(v>shine){shine=v;roll=(u*4.4-.64);}
          pluck=max(pluck,v);
        }
        const idle=.67*f.flow+.36*sin(f.phase*2.18-j*.9)+.21*sin(f.t*3.7+j*.58);
        let tilt=gain*((m?.063:.052)*idle*f.rise+(m?.378:.31)*Math.tanh(push));
        if(leaf){
          tilt+=gain*(.033+.028*f.p)*sin(5.2*f.phase+j)*f.rise;
          if(m&&j===6)tilt*=.09;
        }
        let energy=f.light(1.16+.18*x/w)*f.rise;
        for(const e of f.sky){
          const age=e.age-1.03;
          energy+=(1-energy)*ease(age/.41)*(1-ease((age-.97)/1.35));
        }
        energy=clip(energy+(leaf?.43:.87)*shine,-1,1);
        g.save();
        if(gain){
          if(m&&j===4){
            // Fork held in two places. The secondary support constrains
            // rotation at the root, while the heavy end travels in an arc.
            const q=tilt*.74,ax=a;
            g.translate(ax,b);g.transform(cos(q),sin(q)*.82,-sin(q),cos(q),0,0);g.translate(-ax,-b);
          }else anchor(o,tilt);
          if(leaf&&(!m||j!==6)){
            const twist=f.rise*(.18*sin(f.phase*4+j)+.25*idle+pluck*.45);
            g.translate(a,b);g.scale(1,cos(twist));g.translate(-a,-b);
          }
        }
        const intensity=abs(energy);
        if(intensity<.999)g.drawImage(tex,l,t);
        if(intensity>.001){
          g.globalAlpha=intensity;g.drawImage(energy<0?o.dark:o.light,l,t);
        }
        if(gloss){
          const u=clip(.12+.15*idle+.09*energy)*f.rise;
          const d=.052*sin(f.phase*2.31-j)+.113+shine*(.137+.126*sin(roll));
          g.globalAlpha=clip(u+shine*(m?.74:.61));
          g.drawImage(gloss,l+r*d,t+r*(.072*cos(roll)*shine+.03*idle),o.W,o.H);
        }
        g.restore();
      }
      g.restore();
    }
    // Tumble a photographed persimmon leaf on its midrib. The drift
    // accelerates with the gust and then decays as the leaf drops away.
    function drop(f,k,age,pressed,origin){
      const span=(m?3.55:3.92)*(.93+.27*hash(k+47));
      if(age<=0||age>=span)return;
      const u=age/span;
      const o=leaves[m?(k&1):((k&1)?0:2)];
      const phase=hash(k+7)*5.9,air=age*3.55+phase;
      const t0=m?max(592,min(982,origin)):origin<1660?1290:1940;
      const y0=m?(t0>800?338:399):t0<1500?77:223;
      const side=t0>(m?801:1680)?1:-1;
      const x=t0+side*(m?93:155)*u+56*sin(air)*sin(PI*u)+f.dx*22*u;
      const y=y0+(h+118-y0)*(.51*u+.49*u**1.41)+17*sin(air*1.66)*sin(PI*u);
      const size=(m?77:67)*(pressed?1.13:.89)*(.78+.32*hash(k+42));
      const theta=1.07*sin(air)+u*4.1+phase,depth=cos(age*4.8+phase);
      const edge=.23+.77*abs(depth),r=size/max(o.W,o.H);
      g.save();g.translate(x,y);g.rotate(theta);
      g.transform(r,0,r*.13*sin(air),r*edge,0,0);
      g.globalAlpha=ease(age/.22)*.98;
      g.drawImage(o.tex,-o.W/2,-o.H/2);
      g.globalAlpha*=ease(.44-.68*depth-.25*f.light(1.17));
      g.drawImage(o.dark,-o.W/2,-o.H/2);
      g.restore();
    }
    return f=>{
      const n=floor(f.t/11);
      const age=f.t-n*11-(n?1.04+hash(n+37)*4.13:1.87);
      if(age>0)drop(f,n,age,false,m?(n%2?956:655):1900);
      for(const e of released){
        const k=(e.x+e.t*8)|0;
        for(let i=0;i<2;i++){
          const dt=f.t-e.t-.075-i*.382;
          drop(f,k+i,dt,true,m?e.x+83*(i?1:-1):(i?(e.x>1660?1250:1800):e.x));
        }
      }
      branch(f);
    };
  }

  const rice=setupRice(),sky=setupSky(),stone=setupStone(),tree=setupTree();
  const copy=surface(iw,ih);
  copy.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  copy.globalCompositeOperation='destination-in';copy.drawImage(black,0,0);
  function typography(f){
    g.drawImage(copy.canvas,ix,iy);
    for(const [i,v] of f.type){
      g.globalAlpha=v*(m?1:.93);
      const [x,y,r,b]=i===letters.length?line:letters[i];
      g.drawImage(i<14?black:burnish,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  function draw(t,q=1){
    g.drawImage(photo,0,0);
    if(!t&&!events.length)return;
    const f=air(t);
    if(f.tree.length+f.sky.length+f.wall.length+f.field.length>=4)q=min(q,.67);
    sky(f);
    rice(f,q);
    stone(f,q);
    tree(f);
    typography(f);
    if(t<.38&&!events.length){
      g.globalAlpha=1-ease(t/.38);
      g.drawImage(photo,0,0);g.globalAlpha=1;
    }
  }
  return {draw,layers,w,h,tap,brush,clear};
}
  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="감나무 가지에 산들바람 일으키기"></button>'+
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[651,479]:[1658,269]));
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
