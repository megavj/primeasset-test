/* 보험노트 | 가족사진 · 저녁 물가의 세 사람 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"horizon":377,"foot":509,"seaEnd":1644,"centers":[1293,1431,1569],"cuts":[1366,1487],"shore":[[0,753],[114,721],[263,676],[414,634],[553,595],[704,565],[819,533],[922,509],[1039,485],[1153,468],[1262,455],[1370,447],[1494,437],[1644,427]],"coast":[[0,377],[1357,377],[1515,366],[1629,368],[1715,345],[1808,323],[2054,309],[2172,280]],"wood":[[0,740],[1420,740],[1636,593],[1684,567],[1662,548],[1709,505],[1737,470],[1793,455],[2060,431],[2172,395]],"book":[1747,225,2069,637],"cover":[1816,230,2056,227,1998,634,1746,614],"hair":[1580,142,1659,221],"hem":[1586,355,1688,461],"reflections":[1192,510,1634,724],"persons":[[1272,148,1278,142,1283,141,1282,133,1277,129,1271,104,1275,94,1284,84,1297,84,1305,78,1322,86,1331,97,1327,121,1320,138,1313,145,1338,157,1352,168,1363,230,1361,239,1369,251,1364,257,1371,296,1379,314,1375,326,1368,324,1359,327,1354,322,1357,298,1340,263,1334,250,1338,271,1344,301,1340,302,1337,354,1325,432,1322,441,1325,446,1322,456,1314,456,1305,484,1309,497,1323,503,1320,509,1289,510,1286,502,1291,477,1292,454,1286,452,1287,438,1291,425,1290,387,1287,401,1290,417,1286,430,1280,434,1282,448,1280,459,1282,484,1276,499,1267,497,1254,487,1253,479,1262,447,1256,431,1248,423,1247,399,1251,385,1245,321,1244,300,1240,298,1244,259,1236,266,1227,298,1232,303,1235,326,1229,327,1224,319,1222,324,1231,333,1227,337,1214,330,1211,319,1215,296,1217,260,1212,256,1214,245,1218,243,1226,200,1235,169,1244,161],[1355,316,1365,318,1377,331,1390,322,1402,312,1418,309,1414,302,1411,300,1404,280,1409,266,1421,263,1425,255,1439,256,1451,264,1459,278,1451,301,1446,302,1444,310,1461,315,1477,336,1484,325,1495,328,1491,347,1485,355,1478,357,1461,347,1466,397,1463,399,1462,431,1466,441,1459,445,1460,482,1466,503,1464,507,1450,509,1446,502,1446,480,1442,464,1444,444,1434,441,1434,426,1431,444,1427,449,1427,481,1431,502,1429,511,1409,511,1409,505,1416,492,1409,462,1411,446,1404,445,1405,398,1399,398,1399,345,1382,352,1379,348,1372,349,1360,328],[1544,179,1546,174,1541,173,1532,157,1534,132,1547,120,1561,116,1579,123,1596,155,1610,157,1638,145,1652,173,1631,191,1638,207,1613,218,1623,250,1629,263,1614,281,1624,325,1622,330,1638,349,1678,389,1679,405,1665,416,1659,431,1643,436,1622,449,1611,451,1602,444,1584,448,1573,481,1572,496,1581,504,1573,507,1540,511,1536,506,1545,489,1544,464,1535,438,1530,423,1531,398,1518,353,1518,311,1525,278,1498,311,1499,326,1492,334,1480,332,1478,319,1488,306,1503,273,1495,270,1505,247,1513,199,1522,188]],"w":2172,"h":724,"ink":[60,110,1095,235],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,202,164,314],[162,203,263,315],[274,203,374,316],[372,203,469,315],[508,203,598,315],[632,207,735,313],[736,207,839,313],[840,202,944,314],[951,203,1040,315],[1054,203,1155,315]],"parts":{},"line":[60,335,1155,345],"lines":[[60,335,1155,345]],"words":"보험노트는보험을기록합니다.함께라서더든든합니다","foil":[1804,332,0,241,184,92],"clouds":[186,[0,339,1221,260],[0,605,1221,260],[0,871,696,148],[0,1025,1042,260]],"figure":[1199,67,493,450,0,1291,493,450],"rim":[1199,67,493,450,500,1291,463,423],"shade":[0,52,2172,672,0,1747,825,255],"lit":[0,52,2172,672,0,2008,891,276],"refDark":[1192,510,442,214,0,2290,345,167],"refHot":[1192,510,442,214,352,2290,314,152],"crest":[0,2463,964,133]};
const mobile={"horizon":627,"foot":844,"seaEnd":727,"centers":[249,390,525],"cuts":[326,450],"shore":[[0,880],[70,850],[164,810],[246,782],[341,758],[451,735],[564,722],[712,694]],"coast":[[0,627],[576,627],[660,603],[760,593],[905,573],[1014,562],[1122,534]],"wood":[[0,1200],[414,1200],[548,1117],[578,996],[622,894],[675,841],[767,794],[976,723],[1122,669]],"book":[694,603,1050,1055],"cover":[784,611,1037,607,972,1050,697,1024],"hair":[551,416,646,522],"hem":[578,665,672,780],"reflections":[140,845,588,1158],"persons":[[235,427,244,426,242,416,237,403,232,380,235,370,246,362,253,362,262,355,281,356,295,370,295,385,288,403,282,420,276,431,283,436,311,448,319,464,329,526,335,540,332,553,331,554,337,598,341,619,336,630,327,634,316,628,313,619,318,602,304,562,300,552,301,586,305,598,300,603,302,630,296,680,292,691,290,729,286,758,292,762,290,778,280,778,269,821,275,836,285,840,283,845,248,846,249,827,254,779,247,774,247,758,251,736,248,711,245,688,242,704,247,733,244,749,239,751,245,797,244,831,238,843,226,841,216,836,214,820,224,795,205,751,199,748,196,719,202,700,196,696,199,682,194,620,198,603,191,599,197,558,177,604,184,621,179,624,174,619,174,626,182,636,179,641,163,637,156,623,159,598,164,555,159,551,163,538,166,536,177,486,187,454,202,445,231,435],[315,615,325,616,340,637,348,630,363,612,377,606,375,596,363,582,362,566,374,553,388,551,388,545,406,544,425,568,417,590,402,605,420,610,432,624,438,643,445,626,455,632,454,649,448,663,438,666,424,657,432,703,427,704,430,753,422,755,416,781,405,797,418,821,413,835,402,833,394,810,391,783,397,758,391,756,392,731,387,753,395,754,387,808,395,835,392,846,373,845,373,840,378,834,372,787,374,757,365,756,361,703,356,702,359,650,339,662,332,656,321,634],[503,448,500,438,499,420,509,404,525,399,539,400,558,435,590,426,612,437,633,443,644,460,626,480,611,508,587,513,603,557,589,576,593,609,599,635,615,659,655,687,665,706,664,718,650,735,639,737,625,751,604,764,575,772,566,764,550,766,535,805,534,827,542,836,529,840,517,846,495,846,494,842,506,808,499,770,490,744,484,716,474,666,470,619,480,581,456,624,459,636,452,645,440,636,437,625,446,613,460,573,454,569,460,551,464,530,475,491,480,480,498,474,512,471,511,461]],"w":1122,"h":1192,"ink":[40,54,963,213],"letters":[[40,58,92,105],[95,54,143,111],[149,59,201,105],[204,59,256,105],[258,56,310,110],[327,58,379,105],[382,54,430,111],[436,55,488,111],[505,54,553,111],[559,56,611,112],[614,54,667,111],[672,54,717,111],[726,54,777,112],[780,96,790,106],[40,142,132,240],[130,142,219,241],[228,142,316,241],[314,142,400,241],[434,142,514,241],[543,146,633,240],[635,146,725,240],[727,142,819,240],[824,142,902,241],[915,142,1003,241]],"parts":{},"line":[40,258,1003,267],"lines":[[40,258,1003,267]],"words":"보험노트는보험을기록합니다.함께라서더든든합니다","foil":[771,722,970,0,190,98],"clouds":[186,[0,219,866,357],[0,582,866,357],[0,945,494,203],[500,945,650,357]],"figure":[142,342,543,514,0,1308,543,514],"rim":[142,342,543,514,550,1308,510,483],"shade":[0,322,1122,870,0,1828,426,331],"lit":[0,322,1122,870,432,1828,460,357],"refDark":[140,845,448,313,0,2191,349,244],"refHot":[140,845,448,313,356,2191,318,222],"crest":[0,2441,964,133]};
// All measurements are in original print coordinates. No readback of
// local images is needed, including when previewing directly over file:.
function compose(c,photo,detail) {
  const {w,h,ink,letters,line,foil,horizon,foot,centers,seaEnd}=c;
  const m=h>w,[fx,fy,fs,ft,fw,fh]=foil,[ix,iy,iw,ih]=ink;
  const {sin,cos,hypot,abs,min,max,ceil,floor,exp,PI,sqrt,round}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  function surface(width,height){
    const el=document.createElement('canvas');el.width=width;el.height=height;
    return el.getContext('2d');
  }
  if(photo.width!==w||photo.height!==h){
    const full=surface(w,h);full.drawImage(photo,0,0,w,h);photo=full.canvas;
  }
  const g=surface(w,h),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  function stamp(sx,sy,W,H,color){
    const a=surface(W,H);a.drawImage(detail,sx,sy,W,H,0,0,W,H);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H);}
    return a.canvas;
  }
  function layer(reg,color){
    const [x,y,W,H,s,t,sw,sh]=reg;
    let image=stamp(s,t,sw,sh,color);
    // Resample the broad screen-blend mask once at registration.
    if(reg===c.lit){
      const full=surface(W,H);
      full.drawImage(image,0,0,W,H);image=full.canvas;
    }
    return {x,y,W,H,image,show(alpha=1){
      if(alpha<=.001)return;
      g.globalAlpha=min(1,alpha);g.drawImage(image,x,y,W,H);
    }};
  }
  function interpolate(x,points){
    for(let j=1;j<points.length;j++)if(x<=points[j][0]){
      const [a,b]=points[j-1],[d,e]=points[j];
      return b+(e-b)*clip((x-a)/(d-a));
    }
    return points[points.length-1][1];
  }
  function inside(x,y,path,slop=0){
    let yes=false;
    for(let j=0,k=path.length-2;j<path.length;k=j,j+=2){
      const u=path[k],v=path[k+1],dx=path[j]-u,dy=path[j+1]-v;
      if((v>y)!==(v+dy>y)&&x<u+dx*(y-v)/dy)yes=!yes;
      if(slop){
        const a=clip(((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy||1));
        if((x-u-a*dx)**2+(y-v-a*dy)**2<slop*slop)return true;
      }
    }
    return yes;
  }
  function hit(t,x,y) {
    for(const gap of [0,m?6:4])for(let i=letters.length-1;i>=0;--i)
      if(inBox(x,y,letters[i],gap))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:letters.length};
    if(inBox(x,y,c.book,4)&&(inside(x,y,c.cover,6)||inside(x-14,y-5,c.cover,5)))return {kind:'book'};
    for(let i=0;i<3;i++)if(inside(x,y,c.persons[i],m?12:8))return {kind:'family',i};
    if(y<horizon)return {kind:'sky'};
    return {kind:x<seaEnd&&y<interpolate(x,c.shore)+max(26,swash(t,x).lift*.96)?'wave':'sand'};
  }
  const events=[],trail=[];
  let prev=null;
  function clear(){events.length=trail.length=0;prev=null;skyTick=-1;}
  function tap(t,x,y){
    const e={...hit(t,x,y),t,x,y};
    if(events.length>=28)events.shift();
    events.push(e);return e.kind;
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
  // A band-limited stochastic texture, addressed in the local coordinates
  // of the ocean and of the column of rising air. No frame-to-frame randoms.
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
    const mag=clip(l/max(.017,t-last.t)/1600,.04,1)*(touch?1.45:1);
    if(trail.length>=24)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
  }

  function air(t){
    const {phase,p}=wind(t);
    const f={t,phase,rise:ease(t/.96),light:pulse(t-.32),dx:0,dy:0,breeze:p,type:[],
      family:0,seq:[0,0,0],rush:0,mirror:0,sky:0,book:0,flash:-1,waves:[],sands:[],banks:[]};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.54){trail.splice(n,1);continue;}
      const v=.46*ease(age/.12)*exp(-age*3.44);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],{kind,i,x,y}=e,actual=t-e.t;
      if(actual<0)continue;
      if(actual>4.4){events.splice(n,1);continue;}
      const a=actual/(m?1.14:1),gain=(u,inTime,hold,out)=>ease(u/inTime)*(1-ease((u-hold)/out));
      if(kind==='letter')f.type.push([i,gain(a,.135,.43,.86)]);
      if(kind==='book'){
        const v=gain(actual,.2,.89,.45);
        if(v>f.book){f.book=v;f.flash=actual;}
      }
      if(kind==='family'){
        const level=gain(a,.22,.81,1.68);
        f.family=max(f.family,level);
        for(let j=0;j<3;j++){
          const order=i===2?2-j:i===1?[1,0,2][j]:j;
          f.seq[j]=max(f.seq[j],gain(a-.195*order,.215,.52,1.05));
        }
        f.rush=max(f.rush,gain(a,.94,1.03,1.41));
        f.mirror=max(f.mirror,gain(a-.23,.68,1.74,1.65));
      }
      if(kind==='wave'&&a<2.95&&f.waves.length<2)f.waves.push({x,y,a,g:gain(a,.21,.74,2.21)});
      if(kind==='sand'&&a<2.65&&f.sands.length<2){
        const g=gain(a,.22,.88,1.77),last=f.sands.find(p=>abs(x-p.x)+abs(y-p.y)<40);
        if(!last)f.sands.push({x,y,a,g,source:e});
        else last.g=max(last.g,g);
      }
      if(kind==='sky'&&a<3&&f.banks.length<2){
        f.banks.push({x,y,a,g:gain(a,.24,.70,2.28)});
        f.sky=max(f.sky,gain(a-.18,.74,1.08,1.89));
      }
    }
    f.flow=phase+.056*f.dy;
    return f;
  }

  // Three banks of air at different depths. Slide through the margin,
  // dissolving between two continuations without reversing the drift.
  const [margin,shadeSky,sunSky,westSky,cutSky]=c.clouds;
  const sw=round(cutSky[2]*.58),sh=round(cutSky[3]*.67);
  const pad=round(margin*sw/w),skyScale=sw/w;
  const sky=surface(sw,sh),gold=surface(sw,sh),fire=surface(sw,sh);
  const opening=stamp(...cutSky);
  const strata=[1,0,2].map(i=>{
    const W=sw+2*pad;
    const profile=surface(W,sh),mask=profile.createImageData(W,sh);
    if(i!==1)for(let j=0,k=3;j<sh;j++)for(let a=0;a<W;a++,k+=4){
      const u=(a-pad)/sw,v=j/sh+(m?.32:.63)*(u-(m?.52:.71));
      const bend=.04*sin(15*u)+.024*cos(31*u);
      mask.data[k]=255*(i===0?ease((.47-v+bend)*6):ease((v-.58+bend)*6));
    }
    profile.putImageData(mask,0,0);
    const bank=rect=>{
      const b=surface(W,sh);
      b.drawImage(detail,...rect,0,0,W,sh);
      if(i!==1){b.globalCompositeOperation='destination-in';b.drawImage(profile.canvas,0,0);}
      return b.canvas;
    };
    return {i,cold:bank(shadeSky),warm:bank(sunSky),hot:bank(westSky)};
  });
  // A small travelling exposure field follows the slant of the real cloud
  // filaments. The light reaches the level sea after the higher clouds.
  const nx=72,ny=43;
  const beam=surface(nx,ny),flash=beam.createImageData(nx,ny),heat=surface(nx,ny),film=heat.createImageData(nx,ny);
  const folds=[];
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    const x=(i+.5)*w/nx,y=(j+.5)*horizon/ny;
    const z=y+.18*x;
    const u=noise(.012*x,.038*z),v=noise(.009*x,.149*z+u*.66);
    folds.push({x,y,u,v,d:clip(round((.91*(1-x/w)+.26*y/horizon+.1*u)*29),0,43)});
  }
  const lightLut=new Float32Array(44);
  let skyTick=-1;
  function cloudscape(f,q) {
    const {t,phase,dx,dy,banks}=f,active=banks.length!==0;
    const fps=q<.7?13:active&&f.sands.length?17:22;
    const tick=floor(t*fps)+fps*1e7;
    if(tick!==skyTick){
      skyTick=tick;
      for(let i=0;i<44;i++)lightLut[i]=pulse(t-i/29);
      for(let k=0;k<folds.length;k++){
        const {x,y,u,v,d}=folds[k];
        const moment=lightLut[d];
        let mix=.66+moment*(moment>0?.34:.66);
        let spark=0;
        for(const b of banks){
          const du=x-b.x-b.a*54,dv=y-b.y+du*.198-19*u;
          const wait=max(0,abs(du)-95)*(m?.00145:.00135)+max(0,abs(dv)-24)*.0068;
          const arriving=ease((b.a-wait+.085*v)/.24);
          const amp=arriving*b.g*(1-ease((wait-1)/.9));
          spark=max(spark,amp*(.59+.36*v)*(m?.95:.85));
          mix+=amp*(1-mix)*(.81+.16*u);
        }
        film.data[4*k+3]=255*clip(mix);
        if(active)flash.data[4*k+3]=255*clip(spark);
      }
      heat.putImageData(film,0,0);if(active)beam.putImageData(flash,0,0);
      for(const {i,cold,warm,hot} of strata){
        const speed=(m?[11,17,21]:[9,16,23])[i];
        const travel=(i===0?220:i===1?185:201)*skyScale;
        const distance=(phase*speed+3.1*sin(.51*t)+dx*(m?14:11)+dy*3.5)*skyScale;
        const u=distance/travel,d=u-floor(u),a=ease((d-.23)/.54);
        const x=d*travel-pad;
        const move=(ctx,tex)=>{
          if(a<1){ctx.globalAlpha=i===1?1:1-a;ctx.drawImage(tex,x,0);}
          if(a>0){ctx.globalAlpha=a;ctx.drawImage(tex,x-travel,0);}
          ctx.globalAlpha=1;
        };
        move(sky,cold);move(gold,warm);
        if(active)move(fire,hot);
      }
      const mask=(ctx,image)=>{
        ctx.globalCompositeOperation='destination-in';ctx.drawImage(image,0,0,sw,sh);ctx.globalCompositeOperation='source-over';
      };
      mask(gold,heat.canvas);sky.drawImage(gold.canvas,0,0);
      if(active){mask(fire,beam.canvas);sky.drawImage(fire.canvas,0,0);}
      mask(sky,opening);
    }
    g.globalAlpha=f.rise;g.drawImage(sky.canvas,0,0,w,horizon);g.globalAlpha=1;
  }

  // Shallow water gains speed and then thins out, with a different
  // run-up time in each section of the shore. New filaments move in as
  // the previous cap dissolves. Phase is continuous past the trough.
  function swash(t,x) {
    const coast=x/seaEnd,near=m?1:ease((x-438)/780);
    const z=t*.224+.034*sin(.86*t)+.051*sin(2.12*coast+1.1*t)-.116*coast+.049;
    const i=floor(z),p=z-i;
    const amp=(.91+.09*cos(i*2.5+.8))*(m?133:99)*(1.14-.21*coast);
    const push=ease(p/.395),pull=ease((p-.405)/.595);
    const lift=amp*(push-pull)*(.88+.12*near);
    return {lift,p,fade:1-ease((p-.43)/.52),rise:ease(p/.24)};
  }
  // Light, reflection and foam are kept apart. Once the froth breaks
  // it leaves a sharper, rippled image on sand for a little longer.
  const reflected=layer(c.refDark,'#351f18'),shine=layer(c.refHot,'#ffe2b0');
  const draining=layer(c.refDark,'#ebcdb0');
  function mirror(f){
    const u=swash(f.t,centers[1]).p;
    const wet=ease((u-.24)/.27)*(1-ease((u-.59)/.39));
    const clear=max(f.mirror,wet*f.rise*.73);
    draining.show(f.rise*(1-clear)*(.44+.08*sin(1.1*f.t))*(1-f.family));
    reflected.show(clear*(m?.19:.24));
    shine.show(.45*clear);
    g.globalAlpha=1;
  }
  const bodies=layer(c.figure);
  {
    const {x,y,W,H,image}=bodies,ctx=image.getContext('2d');
    ctx.globalCompositeOperation='source-in';ctx.drawImage(photo,x,y,W,H,0,0,W,H);
  }
  // Ocean swell has a much longer wavelength than the edge touching
  // the beach. A moving mesh advects the back wave without its horizon.
  const distant=(()=>{
    const W=m?694:1244,H=m?100:119,z=m?630:378;
    const surf=surface(W,H),film=surf.createImageData(W,H);
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const limit=m?H-15*i/W:H-60*ease((i-639)/502);
      film.data[(j*W+i)*4+3]=255*ease((W-i)/61)*ease(j/15)*ease((limit-j)/22);
    }
    surf.putImageData(film,0,0);
    surf.globalCompositeOperation='source-in';surf.drawImage(photo,0,z,W,H,0,0,W,H);
    return f=>{
      g.globalAlpha=.92*f.rise;
      const n=20,t=f.flow;
      let from=0,start=0;
      for(let i=1;i<=n;i++){
        const stop=round(i*W/n),u=stop/W;
        const d=(.4+.60*sin(u*7-t*1.55)+.41*sin(13*u+t*1.15))*(m?5:8);
        g.setTransform(1,(d-start)/(stop-from),0,1,from,z+start);
        g.drawImage(surf.canvas,from,0,stop-from,H,0,0,stop-from,H);
        start=d;from=stop;
      }
      g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
    };
  })();
  // The breaker is an unwrapped strip of the real foam in the photograph.
  // Opposed copies join at the same texel. Each new swell picks a different
  // part of this continuous strip while its travel is integrated forwards.
  const [surfX,surfY,stripWidth,stripHeight]=c.crest;
  function wavePiece(u,v,length,depth,span,x,y,slope,size){
    const j=floor(u/stripWidth),a=u-j*stripWidth;
    const part=min(stripWidth-a,length),end=span*part/length;
    const flip=j&1,dir=flip?-1:1;
    g.setTransform(dir,dir*slope,0,size,x+flip*end,y+flip*end*slope);
    g.drawImage(detail,surfX+(flip?stripWidth-a-part:a),surfY+v,part,depth,0,0,end,depth);
    if(part<length-.001)wavePiece((j+1)*stripWidth,v,length-part,depth,
      span-end,x+end,y+end*slope,slope,size);
  }
  const breakers=(f,q)=>{
    const t=f.flow,baseTime=f.t;
    const n=q<.68?(m?28:50):(m?48:85);
    // The oblique incoming front lengthens toward the viewer. Incoming
    // and spent waves have different shapes, transverse speeds and decay.
    const uv=baseTime*24+6*f.dx;
    let prevX,prevZ,prevY,prevD;
    for(let i=0;i<=n;i++){
      const x=round(i*seaEnd/n),r=x/seaEnd;
      const {p,lift,fade,rise}=swash(baseTime,x);
      const base=interpolate(x,c.shore);
      const thin=1-.54*r;
      const height=(m?.95:.9)*thin;
      const lobe=noise(x*.013-t*.36,t*.4);
      const chop=noise(x*.04+t*.51,t*.77);
      const run=.28+.72*rise*fade;
      let z=base+lift+run*((12*lobe+5*chop)*thin+6*f.dy);
      const family=ease((x-(m?-160:602))/(m?370:644));
      // A long shallow wave sweeps in from the left and wraps the ankles.
      const reach=foot+(m?85:62)-.139*(x-centers[1])+7*lobe+4*chop;
      z+=f.rush*family*(max(reach,z+16)-z);
      let boost=0;
      for(const e of f.waves){
        const a=e.g*(1-ease((abs(x-e.x)-46)/(m?380:510)));
        const run=(.43+.57*ease(e.a/.8))*(m?122:97);
        if(a>boost){z+=(a-boost)*(run+9*lobe);boost=a;}
      }
      z=min(z,m?1130-max(0,x-379)*1.07:1096-max(0,x-1044)*.85);
      // The trailing lip grows, runs out and dissipates independently.
      const tail=base-8+max(0,z-base)*(.21+.14*sin(t*1.85-r*3.4))+4*chop;
      const D=9+x*(m?1.51:1.08)+5*lobe;
      if(i){
        const span=x-prevX,du=D-prevD;
        const dissolve=ease((seaEnd-(x+prevX)*.5)/(m?121:110));
        const incoming=.30+.70*fade,appear=.30+.70*rise;
        const main=clip(incoming*appear+.38*f.rush*family+.62*boost)*dissolve;
        const draw=(left,right,size,offset,gain)=>{
          if(gain<.005||left-112*size>h&&right-112*size>h)return;
          const top=left-112*size;
          g.globalAlpha=gain;
          wavePiece(offset+prevD,0,du,stripHeight,span,prevX,top,(right-left)/span,size);
        };
        // The second breaker does not withdraw with the leading edge.
        draw(prevY,tail,height*.78,(2*stripWidth-uv*.5+693)%(2*stripWidth),
          dissolve*clip(.23+.41*(1-rise*fade)+.18*boost)*f.rise);
        draw(prevZ,z,height*(.93+.25*boost),uv,main*max(f.rise,f.family,boost));
      }
      prevZ=z;prevX=x;prevD=D;prevY=tail;
    }
    g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
  };
  function breakAt(e,f){
    const span=(m?183:205)+(m?162:203)*ease(e.a/1.42);
    const center=min(seaEnd-5,e.x+e.a*25);
    const n=30;
    const offset=(1359+f.t*16)%(2*stripWidth);
    let prevX,prevY;
    for(let i=0;i<=n;i++){
      const u=i*2/n-1,x=round(center+span*u);
      const k=noise(x*.023-f.t*.57,f.t*.89);
      const scale=.52+.21*(1-u*u);
      const front=max(e.y+18+30*e.a+6*k-23*u*u-.09*u*span,horizon+13);
      if(i&&prevX<seaEnd&&x>0){
        const size=x-prevX;
        const y=max(horizon+1,min(front,interpolate(x,c.wood)-4));
        const a=e.g*ease((1-abs(u))/ .47)*ease((seaEnd-x)/85);
        // Trim along the distant horizon at grazing angles.
        const length=min(112,(prevY-horizon-1)/scale);
        if(length>0&&a>.01){
          g.globalAlpha=a*(m?1:.89);
          wavePiece(offset+20*i,112-length,20,length+18,size,
            prevX,prevY-length*scale,(y-prevY)/size,scale);
        }
        prevY=y;
      }else prevY=front;
      prevX=x;
    }
    g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
  }
  // Cache the photograph-space grain and infiltration times on first
  // contact. Dark pores fill first; only the ridges catch the sky.
  const sandMap=surface(196,77),pool=sandMap.createImageData(196,77);
  function sandPatch(x0,y0,scale){
    const map=[];
    for(let j=0;j<77;j++){
      const y=y0+j*2.91*scale;
      if(y<=horizon||y>h)continue;
      for(let i=0;i<196;i++){
        const x=x0+i*3.85*scale;
        if(x<0||x>w)continue;
        const u=(x-x0)/scale-377,v=(y-y0)/scale-112+u*.16;
        const wide=noise(x*.013,(y+.15*x)*.089);
        const fine=noise(x*.044,(y+.14*x)*.54+wide*.37);
        const fluid=noise(.027*x,.196*v);
        const wait=(abs(u)/370+abs(v)/106-.23*wide-.19*fluid-.10*fine)*.91;
        if(wait>1.37)continue;
        const field=ease((1.37-wait)/.65)*ease((377-abs(u))/118)*ease((112-abs(v-u*.16))/35);
        const wet=field*ease((y-horizon)/30)*clip(.72+.3*wide+.27*fluid+.19*fine);
        if(wet>.015)map.push(4*(j*196+i),wait,wet*(m?144:117),fine+.57*fluid);
      }
    }
    return new Float32Array(map);
  }
  function percolate(e){
    const d=pool.data;
    d.fill(0);
    const scale=m?1.15:1;
    const x0=e.x-377*scale,y0=e.y-112*scale;
    const map=e.source.patch||(e.source.patch=sandPatch(x0,y0,scale));
    for(let i=0;i<map.length;i+=4){
      const at=map[i],time=e.a-map[i+1];
      if(time<-.128)continue;
      const tip=clip(1-abs(time-.08)/.21);
      const wet=map[i+3]+tip*1.25;
      const l=clip((wet-.31)*1.23);
      d[at]=54+183*l;d[at+1]=67+142*l;d[at+2]=83+85*l;
      d[at+3]=map[i+2]*ease((time+.128)/.28);
    }
    sandMap.putImageData(pool,0,0);
    g.globalAlpha=e.g;g.drawImage(sandMap.canvas,x0,y0,754*scale,224*scale);
  }
  const drySpine=new Path2D(m?'M784 610L1006 605Q1054 605 1047 648L995 1034Q992 1057 962 1054L704 1032Q694 1028 697 1016Z':
    'M1816 230L2041 226Q2072 233 2067 265L2015 614Q2010 639 1987 636L1750 615Z');
  function coast(f,q){
    distant(f);mirror(f);
    breakers(f,q);
    for(const wave of f.waves)breakAt(wave,f);
    if(f.sands.length){
      for(const e of f.sands)percolate(e);
      g.save();g.globalAlpha=1;g.clip(drySpine);
      g.drawImage(photo,0,0);g.restore();
    }
    bodies.show(1);
    g.globalAlpha=1;
  }

  // Register the return from the linen, the gold leaf and the curved binding
  // once, in print coordinates. The aperture moves, the threads stay put.
  const bookLight=(()=>{
    const [l,t,r,b]=c.book,W=r-l,H=b-t;
    const [ax,ay,bx,by,cx,cy,dx,dy]=c.cover;
    const cloth=surface(W,H),rim=surface(W,H);
    const face=cloth.createImageData(W,H),edge=rim.createImageData(W,H);
    for(let j=0,k=0;j<H;j++)for(let i=0;i<W;i++,k+=4){
      const x=l+i+.5,y=t+j+.5;
      const top=y-ay-(by-ay)*(x-ax)/(bx-ax);
      const bottom=dy+(cy-dy)*(x-dx)/(cx-dx)-y;
      const left=x-ax-(dx-ax)*(y-ay)/(dy-ay);
      const right=bx+(cx-bx)*(y-by)/(cy-by)-x;
      // Keep the rounded corners, page edges and weight-bearing foot clear.
      const side=min(left,right),end=min(top,bottom);
      if(side<1||end<1)continue;
      const soft=ease((min(side,end)-1)/3)*ease((side+end-10)/10)*ease(bottom/60);
      const u=left/(left+right),v=top/(top+bottom);
      const roll=.52*ease(1-top/14)*u+.34*ease(1-left/12)+
        (.92*ease(1-right/11)+.18*ease(1-right/28))*(1-.64*v);
      edge.data[k]=254;edge.data[k+1]=178;edge.data[k+2]=89;
      edge.data[k+3]=soft*roll*213;
      face.data[k+3]=soft*ease(side/16)*ease(top/18)*ease((1-v)/.34)*255;
    }
    rim.putImageData(edge,0,0);
    cloth.putImageData(face,0,0);
    cloth.globalCompositeOperation='source-in';
    cloth.drawImage(photo,l,t,W,H,0,0,W,H);
    cloth.globalCompositeOperation='source-atop';
    cloth.fillStyle='rgba(98,49,6,.36)';cloth.fillRect(0,0,W,H);
    const amber=stamp(fs,ft,fw,fh,'#8e5522');
    cloth.globalCompositeOperation='destination-out';
    cloth.drawImage(amber,fx-l,fy-t);
    cloth.globalCompositeOperation='source-over';
    cloth.drawImage(stamp(fs,ft,fw,fh,'#fff3ce'),fx-l,fy-t);

    // A narrow reflection, with the darker return just ahead of it. The
    // latter stays on the gold only, so even the brightest strokes read.
    const tilt=.34,mid=fy-t+fh*.36,sw=ceil(.54*fw+tilt*H);
    const slit=surface(sw,H),cut=surface(sw,H),mask=slit.createImageData(sw,H);
    for(let j=0,k=3;j<H;j++)for(let i=0;i<sw;i++,k+=4){
      const d=abs(i-sw*.5+tilt*(j-mid))/fw;
      mask.data[k]=255*(.76*ease(1-d/(m?.132:.111))+.24*ease(1-d/.215));
    }
    slit.putImageData(mask,0,0);
    function through(image,x,y,center,opacity,blend){
      const start=floor(center-sw*.5);
      cut.globalCompositeOperation='source-over';
      cut.clearRect(0,0,sw,H);
      cut.drawImage(image,x-start,y-t);
      cut.globalCompositeOperation='destination-in';
      cut.drawImage(slit.canvas,center-sw*.5-start,0);
      g.globalAlpha=opacity;g.globalCompositeOperation=blend;
      g.drawImage(cut.canvas,start,t);
    }
    return f=>{
      const reach=f.rise*max(0,f.light),p=f.book;
      if(!f.t||reach+p<.002)return;
      g.save();
      g.globalCompositeOperation='screen';
      g.globalAlpha=clip(.43*reach+(m?.64:.50)*p);
      g.drawImage(rim.canvas,l,t);
      if(p>.002&&f.flash>=0&&f.flash<1.58){
        const center=fx+fw*(-.116+1.095*f.flash);
        through(amber,fx,fy,center+fw*.117,p*(m?.68:.55),'source-over');
        through(cloth.canvas,l,t,center,p*(m?.91:.78),'screen');
      }
      g.restore();
    };
  })();
  function binding(f){bookLight(f);}

  // Only the loose ends take the breeze. Use a small registered crop so
  // the main canvas never needs pixel readback on the CPU.
  function looseEnd([x,y,r,b],hair){
    const width=r-x,height=b-y;
    const original=surface(width,height),bend=surface(width,height),fade=surface(width,height);
    const matte=fade.createImageData(width,height);
    for(let j=0,k=3;j<height;j++)for(let i=0;i<width;i++,k+=4){
      const u=i/width;
      // The hem rises towards the right. Keep the shore beyond it still.
      const upper=hair?0:height*(.20*ease((u-.48)/.45));
      const lower=hair?height:height*(1-.38*ease((u-.34)/.68));
      matte.data[k]=255*ease((j-upper)/12)*ease((lower-j-1)/12)*ease((width-i-1)/8);
    }
    fade.putImageData(matte,0,0);
    const count=6,columns=[];
    for(let n=1;n<=count;n++){
      const i=Math.round(n*width/count),u=i/width;
      columns.push([i,u,ease((u-(hair?.11:.04))/.87)]);
    }
    original.drawImage(photo,x,y,width,height,0,0,width,height);
    original.globalCompositeOperation='destination-in';
    original.drawImage(bodies.image,bodies.x-x,bodies.y-y);
    function paint(f){
      const wind=f.phase-(hair?0:.28),gust=f.family;
      const gain=f.rise*(m?1.34:1)*(hair?1.92:2.08)*(1+.64*gust);
      const push=.35*f.dy-.26*f.dx-.36*gust;
      bend.clearRect(0,0,width,height);
      // Match the shear exactly at the shared vertical edge of each pair.
      // The delay grows outwards from the fixed roots of the hair or folds.
      let start=0,v=0;
      for(const [end,u,move] of columns){
        const t=wind-u*(hair?.44:.61);
        const d=move*gain*(push+.66*sin((hair?3.4:2.6)*t)+
          .28*sin((hair?5.8:4.1)*t+.67)+.22*sin(1.34*t+1.81));
        const size=end-start,slope=(d-v)/size;
        bend.setTransform(1,slope,0,1,start,v);
        bend.drawImage(original.canvas,start,0,size,height,0,0,size,height);
        start=end;v=d;
      }
      bend.setTransform(1,0,0,1,0,0);
      bend.globalCompositeOperation='destination-in';
      bend.drawImage(fade.canvas,0,0);
      bend.globalCompositeOperation='source-over';
      g.drawImage(bend.canvas,x,y);
    }
    return {paint};
  }
  const looseHair=looseEnd(c.hair,true),looseHem=looseEnd(c.hem,false);
  function flutter(f){
    if(f.rise<.001)return;
    looseHair.paint(f);looseHem.paint(f);
  }

  // Reuse the original pigment through the exact alpha of every glyph.
  const black=stamp(0,0,iw,ih,'#000104'),burnish=stamp(0,0,iw,ih,'#411501');
  const print=surface(iw,ih);
  print.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  print.globalCompositeOperation='destination-in';print.drawImage(black,0,0);
  const cool=layer(c.shade,'#223d61'),lit=layer(c.lit,'#ffdb94');
  const rim=layer(c.rim,'#ffac51'),sunward=layer(c.figure,'#ffe5aa');
  // Split at the joins of the hands so the moving light is contiguous.
  const outlines=[0,1,2].map(i=>{
    const {x,y,W,H,image}=rim;
    const left=i?c.cuts[i-1]:x,right=i<2?c.cuts[i]:x+W;
    const panel=surface(right-left,H);
    panel.drawImage(sunward.image,x-left,0,W,H);
    panel.globalCompositeOperation='source-in';
    panel.drawImage(photo,left,y,right-left,H,0,0,right-left,H);
    panel.globalCompositeOperation='source-atop';
    panel.fillStyle='rgba(239,139,29,.42)';panel.fillRect(0,0,right-left,H);
    return level=>{
      if(level<.002)return;
      g.globalAlpha=level*(m?.38:.26);
      g.drawImage(panel.canvas,left,y);
      g.globalAlpha=level;
      g.drawImage(image,(left-x)*image.width/W,0,(right-left)*image.width/W,image.height,left,y,right-left,H);
    };
  });
  function balance(f){
    const light=pulse(f.t-.71);
    const lightOnWater=light+(1.08-light)*.81*f.sky;
    g.save();
    if(lightOnWater<0)cool.show(-lightOnWater*f.rise);
    g.globalCompositeOperation='screen';
    if(lightOnWater>0)lit.show(.72*lightOnWater*f.rise);
    const direct=clip(.73*max(0,f.light)+.64*f.sky);
    rim.show(direct*f.rise);
    for(let i=0;i<3;i++)outlines[i](f.seq[i]*(m?1:.91));
    g.restore();
  }
  function typography(f){
    g.globalAlpha=f.rise;
    g.drawImage(print.canvas,ix,iy);
    for(const [i,v] of f.type){
      const [x,y,r,b]=i===letters.length?line:letters[i];
      g.globalAlpha=v*(m?1:.93);
      g.drawImage(i<14?black:burnish,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  function draw(t,q=1){
    g.globalAlpha=1;
    g.drawImage(photo,0,0,w,h);
    if(!t&&!events.length)return;
    const f=air(t);
    // Overlapping gestures share the low-cost sky and foam mesh until
    // the burst eases. A single tap retains the full spatial sampling.
    if(f.waves.length+f.sands.length+f.banks.length+!!f.family+!!f.book>=5)q=min(q,.62);
    cloudscape(f,q);
    coast(f,q);
    flutter(f);
    balance(f);
    binding(f);
    typography(f);
  }
  return {draw,layers,w,h,tap,brush,clear};
}

  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="가족의 발치에 파도와 햇빛 보내기"></button>'+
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
      const still='still/bohumnote-hero-'+(small?'m':'pc')+'-20261123.webp';
      const poster=section.querySelector('picture img');
      if(small&&poster&&!poster.currentSrc&&poster.decode){
        try{await poster.decode();}catch{}
        if(id!==ticket)return;
      }
      const selected=poster&&poster.currentSrc;
      const useExisting=small&&selected&&/-20261123-(560|760)\.webp$/.test(selected)
        &&selected.replace(/-(560|760)\.webp$/,'.webp')===new URL(still,base).href;
      const plates=await Promise.all([load(useExisting?selected:still),load('detail-'+k+'.webp')]);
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[391,657]:[1430,355]));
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
