/* 보험노트 | 어버이날 실사 · 해 질 녘 창가의 카네이션 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"buds":[[1180,267,72,88,1429,441,1273,316,1],[1376,181,100,80,1449,441,1416,244,0],[1598,148,104,70,1475,441,1562,253,1],[1703,288,75,76,1503,441,1634,333,0],[1586,377,74,75,1503,441,1528,411,0],[1438,321,102,86,1453,441,1450,402,1]],"main":5,"rim":[1464,526,91,11,620],"mouth":[1464,441],"glass":"M1398 437Q1405 431 1464 431Q1531 430 1529 441Q1520 456 1524 469Q1575 494 1552 580Q1544 625 1505 624H1419Q1374 624 1370 552Q1364 492 1409 472L1408 453Z","specs":"M1541 605L1547 599C1557 590 1575 588 1589 591C1601 586 1614 602 1631 604C1649 603 1659 594 1674 604Q1698 610 1701 626L1699 636H1694C1684 667 1625 650 1629 619Q1621 603 1610 617C1601 649 1546 642 1546 613L1541 612Z","wood":"M0 575L1371 570Q1384 625 1422 625H1505Q1542 623 1554 569L2172 566V724H0Z","table":[[0,575],[1371,569],[2172,566]],"panes":[[1276,0,1615,142],[1706,0,1830,143],[1868,0,2133,142],[1272,176,1615,430],[1704,178,1831,419],[1871,177,2130,423]],"cover":"M1818 355Q1820 351 1825 351L2016 356Q2022 356 2021 360L1940 625Q1938 631 1932 630L1717 608Q1712 608 1714 602Z","volume":"M1818 355Q1820 351 1825 351L2016 356Q2020 356 2020 358L2022 361L2021 366L2027 382L2030 384L2032 387Q2032 388 2032 390L1954 656Q1952 663 1945 662L1732 638Q1729 638 1728 636L1714 606Q1713 604 1714 602Z","stand":"M2000 492L2015 496L2031 632L2014 636L2004 630L2000 536L1969 657L1946 661Z","box":[1709,348,316,285],"ink":[60,110,895,248],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,207,162,315],[164,211,267,303],[275,203,363,314],[374,294,399,329],[429,203,537,315],[540,203,640,315],[640,202,744,314],[751,203,840,315],[854,203,955,315]],"parts":{},"line":[60,348,955,358],"lines":[[60,348,955,358]],"words":"보험노트는보험을기록합니다.부모님,사랑합니다","w":2172,"h":724,"type":[0,0,895,248],"foil":[1774,410,901,0,183,87],"sun":[0,254,580,193],"rose":[586,254,580,193],"fix":[1090,61,708,400,0,453,581,328],"stem":[[1239,266,587,453,159,148],[0,0,752,453,1,1],[1458,206,759,453,155,238],[1607,270,920,453,43,75],[1532,371,969,453,164,53],[1390,270,0,787,225,174]],"flowers":[[1110,178,231,787,169,179],[1271,98,406,787,205,168],[1492,78,617,787,214,181],[1626,204,837,787,152,162],[1503,300,995,787,159,154],[1334,233,0,974,207,176]],"transmit":[213,974,538,304]};
const mobile={"buds":[[466,622,85,76,703,812,540,700,1],[603,488,97,72,718,812,658,574,0],[818,481,126,97,735,812,785,589,1],[996,602,96,78,762,812,933,672,0],[893,721,82,89,770,812,819,758,1],[665,686,118,103,717,812,684,787,0]],"main":2,"rim":[737,903,105,14,1034],"mouth":[737,813],"glass":"M662 811Q666 801 737 806Q810 801 811 811L798 836L799 850Q847 857 847 912V974Q847 1040 739 1038Q625 1038 626 975L627 909Q626 865 675 850L674 830Z","specs":"M304 1077Q305 1070 313 1067C324 1051 349 1046 372 1054Q395 1057 422 1040Q430 1038 431 1042Q462 1036 478 1051Q490 1054 490 1068H484C481 1104 408 1104 410 1059Q395 1054 384 1063C406 1101 332 1128 312 1085L305 1089Z","wood":"M0 892L626 944V975Q626 1038 738 1038Q847 1039 847 974V962L1122 985V1192H0Z","table":[[0,890],[627,932],[1122,980]],"panes":[[124,507,265,519],[299,491,495,501],[1015,436,1122,454],[123,558,267,778],[302,548,540,794],[573,525,974,792],[1020,506,1122,816]],"cover":"M420 1003Q422 1010 416 1010L199 1040Q192 1040 190 1034L94 727Q92 721 98 721L303 710Q309 709 311 715Z","volume":"M420 1003Q421 1007 419 1009L401 1030Q400 1031 398 1031L182 1061Q176 1062 174 1055L80 750Q79 748 80 746L82 744L86 741L93 730L92 726L94 723Q95 721 98 721L303 710Q309 709 311 715Z","stand":"M178 1056L157 1052L119 912L112 1025L102 1031L85 1027L104 872L119 868Z","box":[89,707,336,337],"ink":[40,54,787,226],"letters":[[40,58,92,105],[95,54,143,111],[149,59,201,105],[204,59,256,105],[258,56,310,110],[327,58,379,105],[382,54,430,111],[436,55,488,111],[505,54,553,111],[559,56,611,112],[614,54,667,111],[672,54,717,111],[726,54,777,112],[780,96,790,106],[40,146,130,241],[132,150,222,231],[229,143,306,241],[316,223,338,254],[365,142,460,241],[462,143,550,241],[551,142,643,240],[648,142,726,241],[739,142,827,241]],"parts":{},"line":[40,271,827,280],"lines":[[40,271,827,280]],"words":"보험노트는보험을기록합니다.부모님,사랑합니다","w":1122,"h":1192,"type":[0,0,787,226],"foil":[131,769,793,0,192,100],"sun":[0,232,295,313],"rose":[301,232,295,313],"fix":[362,355,748,485,602,232,479,310],"stem":[[530,691,1087,232,30,25],[0,0,1123,232,1,1],[721,574,0,551,183,244],[897,604,189,551,47,45],[735,675,242,551,110,143],[633,764,358,551,96,54]],"flowers":[[377,540,460,551,183,171],[498,411,649,551,213,171],[688,377,868,551,262,215],[889,525,0,801,209,168],[805,631,215,801,171,185],[547,582,392,801,245,212]],"transmit":[643,801,568,369]};
function compose(c,photo,detail,sample=detail,stage=null){
const {w,h,letters,line,buds,ink,foil,mouth:[mx,my],rim:[cx,cy,r,ry,baseY]}=c;
const m=h>w,[ix,iy,iw,ih]=ink,[fx,fy,fs,ft,fw,fh]=foil;
const {min,max,floor,ceil,round,sin,cos,PI,abs,hypot,exp,sqrt,tanh}=Math;
const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
const cover=new Path2D(c.cover),book=new Path2D(c.volume+c.stand),specs=new Path2D(c.specs),glass=new Path2D(c.glass);
function surface(width,height){
const el=document.createElement('canvas');el.width=width;el.height=height;
return el.getContext('2d');
}
const layers=[];
function layer(x,y,W,B,nx=W,ny=B){
const a=surface(nx,ny),s=a.canvas.style;
s.left=x*100/w+'%';s.top=y*100/h+'%';s.width=W*100/w+'%';s.height=B*100/h+'%';
layers.push(a.canvas);return a;
}
function stamp([s,t,W,B],x,y,color){
const a=surface(W,B);
a.drawImage(detail,s,t,W,B,0,0,W,B);
if(x==null)return a.canvas;
if(W===iw&&!color)for(let i=0;i<5;i++)a.drawImage(detail,s,t,W,B,0,0,W,B);
a.globalCompositeOperation='source-in';
if(color){a.fillStyle=color;a.fillRect(0,0,W,B);}
else a.drawImage(photo,x,y,W,B,0,0,W,B);
return a.canvas;
}
const g=layer(0,0,w,h);
g.drawImage(photo,0,0);
const [u0,v0,du,dv,...hidden]=c.fix;
const behind=layer(u0,v0,du,dv);
behind.drawImage(detail,...hidden,0,0,du,dv);
const onTable=(x,y)=>y>(m?890+x*.078:575-x*.004);
const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
function hit(t,x,y){
for(let i=letters.length-1;i>=0;i--)if(inBox(x,y,letters[i]))return {kind:'letter',i};
if(inBox(x,y,line,6))return {kind:'letter',i:letters.length};
if(g.isPointInPath(book,x,y))return {kind:'book'};
if(g.isPointInPath(glass,x,y))return {kind:'vase'};
if(x>=u0-24&&x<u0+du+32&&y>=v0-39&&y<=v0+dv+26){
const f=air(t);
let best=1.17,pick=-1;
for(let i=buds.length-1;i>=0;i--){
const [a,b,rx,ry,px,py]=buds[i],p=pose(f,i);
const dx=x-a-p.x,dy=y-b-p.y;
const d=hypot(dx/rx,dy/ry);
if(d<best){pick=i;best=d;}
const s=clip((py-y)/(py-b-p.y));
if(s>0&&s<.88&&abs(px+s*(a+p.x-px)-x)<(m?18:11)&&best>1){pick=i;best=1;}
}
if(pick>=0)return {kind:'flower',i:pick};
}
return {kind:onTable(x,y)?'table':'window'};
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
const a=field[k]+p*(field[k+1]-field[k]);
return a+q*(field[k+257]+p*(field[k+258]-field[k+257])-a);
}
const envelope=(s,up=.26,hold=.5,end=2.3)=>ease(s/up)*(1-ease((s-hold)/(end-hold)));
function air(t){
const {p,phase,a}=wind(t),rise=ease(t/.56);
const zeros=()=>[0,0,0,0,0,0];
const f={p,t,phase,a,rise,dx:0,dy:0,gust:0,table:0,book:0,flash:0,vase:0,tilt:0,
source:w*.68,level:my*.57,tx:cx,ty:baseY,type:[],arrival:[],press:zeros(),after:zeros(),tuck:zeros(),heat:zeros()};
for(let j=trail.length-1;j>=0;j--){
const e=trail[j],age=t-e.t;
if(age>1.65){trail.splice(j,1);continue;}
const amt=.44*ease(age/.14)*exp(-age*3.5);
f.dx+=amt*e.u;f.dy+=amt*e.v;
}
f.dx=tanh(f.dx);f.dy=tanh(f.dy);
for(let j=events.length-1;j>=0;j--){
const e=events[j],age=t-e.t,{kind,i}=e;
if(age<0)continue;
if(age>4.6){events.splice(j,1);continue;}
const s=age/(m?1.12:1),hold=envelope(s,.145,.38,1.25),swell=envelope(s,.25,.46,2.17);
if(kind==='letter'&&hold)f.type.push([i,hold]);
if(kind==='book'&&hold>f.book){f.book=hold;f.flash=s;}
if(kind==='window'){
if(f.arrival.length<5)f.arrival.push(s);
if(swell>f.gust){f.gust=swell;f.source=e.x;f.level=e.y;f.age=s;}
}
if(kind==='table'&&swell>f.table){f.table=swell;f.tx=e.x;f.ty=e.y;f.ageT=s;}
if(kind==='vase'){
f.tilt+=sin(6.44*s)*exp(-max(0,s-.24)*1.28)*(1-ease((s-1.4)/1.3));
f.vase=max(f.vase,swell);
}
if(kind==='flower'){
for(let k=0;k<buds.length;k++){
const d=hypot(buds[i][0]-buds[k][0],buds[i][1]-buds[k][1]);
const lag=i===k?0:.11+d*.0011,z=age-lag;
if(z<=0)continue;
const v=i===k?1:.50/(1+(d/344)**2);
const nod=u=>u<=0?0:sin(u*(5.44+k*.115))*exp(-.83*max(0,u-.27))*(1-ease((u-2.08)/1.21));
f.tuck[k]=max(f.tuck[k],v*envelope(z,.19,.29,.7));
f.press[k]+=v*nod(z);
f.after[k]+=v*nod(z-.136);
f.heat[k]=max(f.heat[k],(i===k?1:1.5*v)*envelope(z/(m?1.08:1),.255,.62,1.94));
}
}
}
f.tilt=tanh(f.tilt*1.23);
f.flow=rise*(.47*sin(1.64*phase+.28*sin(.81*t))+.24*sin(1.11*t-.53)
+.11*sin(2.21*t+.84)+p*(.64*cos(2.35*(a-.86))+.14*sin(a*3.6)));
f.shift=.5*f.dx+.28*f.dy+.37*f.table+.81*f.gust*(f.source>w*.65?-1:1);
f.boost=delay=>{
let b=0;
for(const s of f.arrival)b=max(b,envelope(s-delay,.31,.48,2.32));
return b;
};
f.light=delay=>{
const gain=pulse(t-delay);
return gain+((m?1.48:1.32)-gain)*f.boost(delay);
};
return f;
}

function patch(source,x,y,W,H,mask){
const a=surface(W,H);
a.drawImage(source,x,y,W,H,0,0,W,H);
for(let n=0;n<2;n++){
const v=a.createLinearGradient(0,0,n?0:W,n?H:0);
const [l,r]=mask[n];v.addColorStop(0,'transparent');v.addColorStop(l,'black');
v.addColorStop(r,'black');v.addColorStop(1,'transparent');
a.globalCompositeOperation='destination-in';a.fillStyle=v;a.fillRect(0,0,W,H);
}
return a.canvas;
}
const garden=(()=>{
const plate=surface(w,h);
plate.drawImage(photo,0,0);plate.drawImage(behind.canvas,u0,v0);
const L=m?100:1250,T=m?418:0,H=m?393:432;
const panes=layer(L,T,w-L,H,ceil((w-L)*.49),ceil(H*.49));
panes.scale(panes.canvas.width/(w-L),panes.canvas.height/H);
panes.translate(-L,-T);
const frames=[];
for(const [x,y,r,b] of c.panes){
let right=r,bottom=b;
if(!m&&x===1871)bottom=278;
if(m&&x===123)bottom=700;
if(m&&x===302)bottom=663;
if(!m&&x===1704)bottom=347;
const W=right-x,B=bottom-y;
if(B<40)continue;
const photo=patch(plate.canvas,x,y,W,B,[[.087,.915],[.105,.84]]);
const pieces=W>265?2:1;
for(let j=0;j<pieces;j++){
const a=max(0,floor(W*j/pieces)-36),u=min(W,ceil(W*(j+1)/pieces)+36);
frames.push({x:x+a,y,W:u-a,B,img:pieces===1?photo:patch(photo,a,0,u-a,B,[[.19,.84],[.018,.973]])});
}
}
return f=>{
panes.clearRect(L,T,w-L,H);
const {phase,p,gust,dx,dy,rise}=f;
for(let k=0;k<frames.length;k++){
const {x,y,W,B,img}=frames[k],z=phase*1.64-k*.78;
const d=abs(x+W*.5-f.source);
const reach=gust*(.5+1/(1+(d/214)**2));
const sway=rise*(sin(z)+.32*cos(2.14*phase+k)+.71*p)*.72;
const bend=sway*(m?10:7.8)+dx*8+reach*(m?17:13)*cos(.7*z);
panes.save();panes.translate(x+W*.5,y+B*.5);
panes.transform(1,.014*sway,.032*sway,1+.018*sway,bend,dy*6+sin(z+.62)*(3.7*rise+7*reach));
panes.drawImage(img,-W*.5,-B*.5);panes.restore();
}
};
})();
const radius=r-3,water=patch(photo,cx-radius,cy-ry-23,radius*2,2*ry+46,[[.048,.946],[.23,.77]]);
const lake=layer(cx-r-3,cy-ry-35,2*r+6,2*ry+70);
lake.translate(r+3,ry+35);
function glassLight(f){
const {flow,phase,tilt,rise,vase}=f;
lake.clearRect(-r-3,-ry-35,2*r+6,2*ry+70);
const shift=1.2*flow+.82*rise*sin(phase*2.26);
lake.save();lake.transform(1,shift*.004+tilt*(m?.168:.127),0,1+.067*tilt,0,shift);
lake.drawImage(water,-radius,-ry-23);
if(vase){
lake.globalCompositeOperation='screen';lake.globalAlpha=vase*(m?.65:.48);
lake.drawImage(water,-radius,-ry-23);
}
lake.restore();
}
const U=c.sun[2],V=c.sun[3],exposure=layer(0,0,w,h,U,V);
const sunny=stamp(c.sun),rose=stamp(c.rose);
const mask=surface(U,V);
const N=64,M=34,grid=surface(N,M),buf=grid.createImageData(N,M);
const delay=new Uint8Array(N*M);
for(let j=0;j<M;j++)for(let i=0;i<N;i++){
const x=(i+.5)*w/N,y=(j+.5)*h/M;
const t=g.isPointInPath(glass,x,y)?.5:g.isPointInPath(book,x,y)?1.08:onTable(x,y)?.52+.42*(1-x/w)+.21*(y-baseY)/150:
(m?y<513-.076*x:x<1140)?.49+.52*(1-x/w):.025+.14*(1-x/w);
delay[j*N+i]=round(clip(t,0,1.3)*32);
}
for(let n=0;n<3;n++){
const prev=delay.slice();
for(let j=0;j<M;j++)for(let i=0;i<N;i++){
const k=j*N+i;
delay[k]=round((4*prev[k]+prev[k-(i?1:0)]+prev[k+(i<N-1?1:0)]+
prev[k-(j?N:0)]+prev[k+(j<M-1?N:0)])/8);
}
}
const stations=new Float32Array(48);
function sky(f){
let high=-2,low=2;
for(let i=0;i<stations.length;i++){
const l=f.light(i/32);
stations[i]=l;high=max(high,l);low=min(low,l);
}
if(high<=0&&low>=0)exposure.clearRect(0,0,U,V);
function paint(image,sign){
for(let i=0;i<delay.length;i++){
let lag=delay[i];
if(f.gust&&lag<18){
const dx=abs(((i%N)+.5)*w/N-f.source),dy=abs(((i/N|0)+.5)*h/M-f.level);
lag=round(lag+(min(15,(dx+dy*.68)*.018)-lag*.64)*ease(f.gust*3));
}
buf.data[i*4+3]=stations[lag]*sign;
}
grid.putImageData(buf,0,0);
const dst=sign<0&&high>0?mask:exposure;
dst.globalCompositeOperation='source-over';dst.clearRect(0,0,U,V);
dst.drawImage(image,0,0);dst.globalCompositeOperation='destination-in';
dst.drawImage(grid.canvas,0,0,U,V);
dst.globalCompositeOperation='source-over';
if(dst===mask)exposure.drawImage(mask.canvas,0,0);
}
if(high>0)paint(sunny,255);
if(low<0)paint(rose,-255);
}
const cols=ceil(w/10),rows=ceil(h/10),plane=layer(0,0,w,h,cols,rows);
function receiver(cols,rows,direct=false){
const a=direct?plane:surface(cols,rows),frame=a.createImageData(cols,rows),out=frame.data;
const points=[];
for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
const x=(i+.5)*w/cols,y=(j+.5)*h/rows;
if(g.isPointInPath(book,x,y)||g.isPointInPath(glass,x,y)||g.isPointInPath(specs,x,y))continue;
const wood=onTable(x,y),wall=m?y<513-.076*x:x<1140;
const type=wood?2:wall?1:0;
const u=wood?x*.008:wall?x*.009:x*.028;
const v=wood?(y+.216*x)*.045:wall?(y+.9*x)*.021:y*.032;
const amount=wood?1:wall?.23+.58*ease((y-iy-ih+62)/232):.42;
let grip=1;
if(wood){
grip=ease((hypot(x-cx,(y-baseY)*2.5)-r*.79)/32);
if(m?x<510&&y<1122:x>1515&&x<2033&&y<664)grip*=.22;
}
points.push(j*cols+i,x,y,u,v,type,amount*grip);
}
const list=new Float32Array(points);
const pixel=new Uint32Array(out.buffer);
const color=(r,g,b)=>new Uint32Array(Uint8Array.of(r,g,b,0).buffer)[0];
const shift=new Uint8Array(Uint32Array.of(1).buffer)[0]?24:0;
const sunColor=color(255,228,183),shadowColor=color(54,26,50);

return f=>{
const {phase,flow,table,tx,ty,vase,tilt,rise,gust,source,level}=f;
const push=.5*f.dx+.4*f.dy;
const drift=.85*flow+push+.8*table+.71*gust;
const dark=clip(-f.light(.46)),sun=f.light(.82);
const movement=.7+.33*f.p+.39*abs(push);
const section=ty+.216*tx;
const size=m?1.29:1,swing=rise*movement*(1-.58*dark);
const du=-.81*phase,du2=.66*phase,dv2=.64*phase;
const bounce=rise*(34+sun*23)+vase*(m?205:163);
for(let k=0;k<list.length;k+=7){
const j=list[k],u=list[k+3],v=list[k+4],type=list[k+5];
const shade=noise(u+du,v+drift);
const breaks=noise(u*1.9+du2,v*1.64+dv2-.53*shade);
let weight=swing*(29*shade+12*breaks);
if(type===2){
const x=list[k+1],y=list[k+2];
if(table){
const d=y+.216*x-section,q=(d+18*shade+28*flow)/44,z=(x-tx)/382;
weight+=table*size*(73/(1+q*q*q*q)-44/(1+(q-1.58)**2))*(1+.54*breaks)/(1+z*z*z*z);
}
const span=baseY-y,side=cx-x;
if(span<3&&side>-46&&side<412){
const v0=side+1.65*span+12*shade+19*flow+67*tilt+7*breaks;
const q=(v0-7)/(9+.154*side),p=(v0-51)/(8+.081*side);
const light=bounce;
weight+=(light*(1+.46*breaks)/(1+q*q)+light*.72/(1+p*p))*ease((side+46)/65)*ease((412-side)/220);
}
}else if(gust){
const x=list[k+1],y=list[k+2],q=(x-source+.79*(y-level)+shade*58+122*(f.age-.28))/(type===1?135:153);
const z=(y-level)/362;
weight+=gust*(m?154:122)*(.92+.44*breaks)/((1+q*q*q*q)*(1+z*z));
weight-=gust*47/(1+(q-1.38)**2);
}
const lit=weight>0,amp=abs(weight)*list[k+6];
pixel[j]=(lit?sunColor:shadowColor)|((.5+amp/(1+amp/163))<<shift);
}
a.putImageData(frame,0,0);
if(direct)return;
plane.clearRect(0,0,plane.canvas.width,plane.canvas.height);
plane.drawImage(a.canvas,0,0,plane.canvas.width,plane.canvas.height);
};
}
const fine=receiver(cols,rows,true),coarse=receiver(ceil(w/13),ceil(h/13));

function pose(f,i){
const {t,phase,a,p,rise,shift}=f;
const [x,y,rx,ry,px,py,bx,by]=buds[i],side=x<mx?-1:1;
const pressure=tanh(1.18*f.press[i])*1.20,late=tanh(1.18*f.after[i])*1.20,fold=f.tuck[i];
const breeze=rise*(.45*sin(1.68*phase-i*.52-.43)+.27*sin(t*(1+i*.101)+.21-i)
+.18*sin(2.26*t-.64*i)+p*.65*cos(2.49*(a-1.02-.108*i)));
const air=breeze+shift*.75+.29*f.flow;
const reach=(m?17:11)*[.87,.91,1,.84,.63,.63][i];
const torque=(.046*air+.126*pressure*side)*(m?1.23:1);
const pitch=side*(.063*late+.031*pressure)+.016*rise*sin(1.87*phase-i*.79);
const roll=torque+pitch;
const X=reach*air+(m?13:8)*pressure*side;
const drop=(m?26:17)*(i>=4?.81:1)*pressure;
const Y=drop+fold*(m?9:6)+reach*(air*(x-px)/317+.19*rise*sin(phase*2.41+1.58*i));
const dx=i===3&&X>0?12*tanh(X/12):X;
const dy=Y;
const stretch=1+.036*fold,shorten=1-(m?.157:.123)*fold-.029*pressure;
const tx=(bx-x)*stretch,ty=(by-y)*shorten;
return {x:dx,y:dy,roll,pressure,late,fold,air,side,stretch,shorten,
endX:x+dx+tx*cos(roll)-ty*sin(roll),endY:y+dy+tx*sin(roll)+ty*cos(roll)};
}
const lightbox=surface(du,dv);
lightbox.drawImage(detail,...c.transmit,0,0,du,dv);
const heads=buds.map(([x,y,rx,ry,px,py,bx,by,red],i)=>{
const [l,t,...shape]=c.flowers[i],[a,b,...twig]=c.stem[i];
const img=stamp(shape,l,t),leaf=stamp(twig,a,b);
const W=img.width,B=img.height;
const hot=surface(W,B);hot.drawImage(img,0,0);
hot.globalCompositeOperation='source-in';hot.drawImage(lightbox.canvas,u0-l,v0-t);
const dim=surface(W,B);
dim.drawImage(img,0,0);dim.globalCompositeOperation='source-atop';
const hem=dim.createLinearGradient(0,B,W,0);
hem.addColorStop(0,red?'#350e21':'#5c2634');hem.addColorStop(.62,red?'#44091d':'#802b36');hem.addColorStop(1,'#a6403c96');
dim.fillStyle=hem;dim.fillRect(0,0,W,B);
function whorl(source,X,Y,scale){
const a=surface(W,B);a.drawImage(source,0,0);
a.save();a.translate(X-l,Y-t);a.scale(rx,ry);
const mask=a.createRadialGradient(0,0,scale*.60,0,0,scale);
mask.addColorStop(0,'black');mask.addColorStop(1,'transparent');
a.globalCompositeOperation='destination-in';a.fillStyle=mask;a.fillRect(-3,-3,6,6);a.restore();
return a.canvas;
}
const shadow=surface(60,54);
shadow.filter='blur(3.5px)';shadow.drawImage(img,7,7,46,40);shadow.filter='none';
shadow.globalCompositeOperation='source-in';shadow.fillStyle='#341324';shadow.fillRect(0,0,60,54);
return {img,leaf,l,t,a,b,dim:dim.canvas,hot:hot.canvas,shadow:shadow.canvas,
inner:whorl(img,x-rx*.06,y-ry*.085,.76),heart:whorl(hot.canvas,x-rx*.08,y-ry*.12,.49)};
});
const edgeY=m?899:564,shade=layer(0,edgeY,w,h-edgeY,ceil(w/4),ceil((h-edgeY)/4));
shade.scale(shade.canvas.width/w,shade.canvas.height/(h-edgeY));shade.translate(0,-edgeY);
shade.clip(new Path2D(c.wood+c.specs),'evenodd');
for(const shape of [c.volume,c.stand])shade.clip(new Path2D('M0 0H'+w+'V'+h+'H0Z'+shape),'evenodd');
function shadows(f,poses){
const {phase,t,table,flow,tx,ty}=f;
shade.clearRect(0,edgeY,w,h-edgeY);
const sun=f.light(.8);
for(let i=0;i<buds.length;i++){
const b=buds[i],p=poses[i],x0=cx-(m?233:480)+(b[0]-mx)*1.08;
const y0=baseY+(m?101:71)+(b[1]-my+164)*.21-(b[0]-mx)*.046;
const x=x0+p.x*1.42-p.y+21*flow+table*93*sin(phase*4.58+i*.73);
const y=y0+.43*p.y+p.x*.19+3.4*flow+table*22*cos(phase*4+i);
function cast(X,Y,s,level){
shade.save();shade.translate(X,Y);shade.transform(s,-.176*s,-1.12,.41,0,0);
shade.rotate(p.roll*.87);shade.globalAlpha=clip(level);
shade.drawImage(heads[i].shadow,-1.73*b[2],-1.5*b[3],3.46*b[2],3*b[3]);shade.restore();
}
cast(x,y,1.23,f.rise*(.076+.067*sun)+table*.06);
if(table&&i%2===0){
const d=(i-2)*72+(m?98:143)*sin(f.ageT*4.76+i*.74-.82);
cast(tx+d,ty-.16*d+14*sin(phase+i),1.08,table*(m?.41:.31));
}
}
}
const L=max(0,u0-46),T=max(0,v0-57),W=min(w-L,du+92),B=dv+v0-T+38;
const flowers=layer(L,T,W,B,round(W*(m?.79:.823)),round(B*(m?.79:.823)));
flowers.scale(flowers.canvas.width/W,flowers.canvas.height/B);
flowers.translate(-L,-T);
const stemInk=(()=>{
const width=m?13:10;
const ink=flowers.createLinearGradient(-width*.5,0,width*.5,0);
ink.addColorStop(0,'#413015');ink.addColorStop(.34,'#34310f');
ink.addColorStop(.72,'#635319');ink.addColorStop(.9,'#a19049');ink.addColorStop(1,'#f9d890');
return ink;
})();
function hiddenStem(i,p){
const [x,y,rx,ry,px,py,bx,by]=buds[i];
const s=flowers;
const ex=p.endX+(x-bx)*.23,ey=p.endY+(y-by)*.23;
const width=m?13:10;
const skew=(ex-px)/(py-ey);
const curve=p.air*3.8+p.pressure*p.side*4;
s.save();
s.translate(px,py);
s.transform(1,0,-skew,1,0,0);
s.strokeStyle=stemInk;s.lineWidth=width;s.lineCap='butt';
s.beginPath();s.moveTo(0,0);
s.quadraticCurveTo(curve,-(py-ey)*.57,0,ey-py);s.stroke();s.restore();
}
function branch(i,p){
const s=flowers,[x,y,rx,ry,px,py,bx,by]=buds[i],{leaf,a,b}=heads[i];
const vx=bx-px,vy=by-py,sq=vx*vx+vy*vy;
const dx=p.endX-bx,dy=p.endY-by;
const limit=min(1,sqrt(sq)/76);
const X=dx*limit,Y=dy*limit;
s.save();s.translate(px,py);
if(sq>13000&&leaf.height>100){
const knotY=py+vy*.43;
const bend=2.7*p.air+2*p.pressure*p.side;
const cut=clip(round(knotY-b),1,leaf.height-1);
const split=cut+b-py;
const q=split/vy,xx=q*X+bend;
s.save();s.transform(1,0,xx/split,1+Y/vy,0,0);
s.drawImage(leaf,0,cut,leaf.width,leaf.height-cut,a-px,split-.3,leaf.width,leaf.height-cut+.3);
s.restore();s.translate(xx,split*(1+Y/vy));
s.transform(1,0,(X-xx)/(vy-split),1+Y/vy,0,0);
s.drawImage(leaf,0,0,leaf.width,cut,a-px,-cut,leaf.width,cut+.38);
}else{
s.transform(1+X*vx/sq,Y*vx/sq,X*vy/sq,1+Y*vy/sq,0,0);
s.drawImage(leaf,a-px,b-py);
}
s.restore();
}
function revealLeaves(f,poses){
const s=flowers;
function blade(x,y,c,d,u,v,width){
const g=s.createLinearGradient(c-width,d,c+width,d);
g.addColorStop(0,'#3f3b11');g.addColorStop(.65,'#5b510f');g.addColorStop(1,'#383415');
s.beginPath();s.moveTo(x,y);
s.quadraticCurveTo(c-width,d+width*.43,u,v);
s.quadraticCurveTo(c+width,d-width*.43,x+width*.25,y);s.fillStyle=g;s.fill();
s.beginPath();s.moveTo(x+width*.25,y);s.quadraticCurveTo(c+width,d-width*.43,u,v);
s.strokeStyle='#dfba6d';s.lineWidth=1.35;s.stroke();
}
const h=poses[1].x*.47;
blade(686,697,646+h,599,580+h,532,17);
blade(716,675,712+h,569,663+h,509,12);
blade(712,668,723+h,562,746+h,523,16);
blade(727,811,533,671+f.flow*7,435,798+f.flow*8,22);
blade(716,811,592,763,535,845,18);
blade(794,814,869,774,918,846,16);
}
function carnations(f,poses,q){
const s=flowers;
s.clearRect(L,T,W,B);
for(const i of [0,1,3,4,5])hiddenStem(i,poses[i]);
if(m)revealLeaves(f,poses);
else{
s.beginPath();s.moveTo(1428,438);
s.quadraticCurveTo(1385+poses[0].x*.31,379+poses[0].y*.4,1306+poses[0].x*.73,338+poses[0].y*.7);
s.strokeStyle='#4b3b12';s.lineWidth=6;s.stroke();
}
for(let i=0;i<buds.length;i++)if(i!==1)branch(i,poses[i]);
for(const i of [0,1,3,2,4,5]){
const [x,y,rx,ry,px,py,bx,by,red]=buds[i],p=poses[i];
const {img,dim,hot,l,t,inner,heart}=heads[i];
const {roll,fold,late,pressure,side}=p;
const u=l-x,v=t-y;
const light=f.light(.24+.13*(i%2)+.08*(i===5))+.081*f.flow;
const flush=f.heat[i],shade=clip(-light)*.54*(1-flush)+.20*fold;
s.save();s.translate(x+p.x,y+p.y);s.rotate(roll);s.scale(p.stretch,p.shorten);
s.drawImage(img,u,v);
if(shade>.001){s.globalAlpha=shade;s.drawImage(dim,u,v);}
const bright=clip(light*(red?.62:.58)+flush*(m?1.11:.92));
if(bright>.001){s.globalAlpha=bright;s.drawImage(hot,u,v);}
if(abs(pressure)+abs(late)+fold>.024){
const lag=late-pressure;
s.rotate(.099*side*lag);s.translate(rx*.069*lag*side,ry*.117*lag);
s.globalAlpha=.86*(1-.64*flush);s.drawImage(inner,u,v);
if(q>.55&&flush>.06){
s.rotate(.074*side*lag);s.translate(-rx*.057*lag*side,ry*.07*lag);
s.globalAlpha=.82*flush;s.drawImage(heart,u,v);
}
}
s.restore();
}
}

const [bx,by,bw,bh]=c.box;
const board=layer(bx,by,bw,bh);
board.translate(-bx,-by);
const matte=stamp([fs,ft,fw,fh],fx,fy,'#955124');
const weave=surface(bw,bh);
weave.translate(-bx,-by);weave.clip(cover);weave.translate(bx,by);
weave.drawImage(photo,bx,by,bw,bh,0,0,bw,bh);
weave.globalCompositeOperation='screen';weave.fillStyle='#3d2918';weave.fillRect(0,0,bw,bh);
weave.globalAlpha=.38;weave.drawImage(photo,bx,by,bw,bh,0,0,bw,bh);weave.globalAlpha=1;
weave.globalCompositeOperation='source-over';
weave.drawImage(stamp([fs,ft,fw,fh],fx,fy,'#fff6ca'),fx-bx,fy-by);
const gold=stamp([fs,ft,fw,fh],fx,fy);
const shear=m?-.35:.36,axis=fy+fh*.43-by;
const gw=ceil(fw*.46)+2,slit=surface(gw,bh),reflection=surface(gw,bh);
{
const beam=slit.createImageData(gw,bh);
for(let y=0;y<bh;y++)for(let x=0;x<gw;x++){
const d=abs(x-gw*.5)/fw;
const spread=ease((y+by-fy+fh)/fh)*ease((fy+2*fh-by-y)/fh);
beam.data[(y*gw+x)*4+3]=255*(spread*.78*ease(1-d/.101)+.24*ease(1-d/.23));
}
slit.putImageData(beam,0,0);
}
function binding(f){
board.clearRect(bx,by,bw,bh);
const press=f.book,rake=f.light(1.18),gust=f.boost(1.15);
const pass=f.t-day(round((f.t-2.26)/9.5));
const free=envelope(pass+.64,.65,2.8,3.8)*(.24+.24*clip(rake));
function reflect(center,amount){
if(amount<.002)return;
const pos=fx+fw*center-gw*.5+shear*axis;
reflection.globalCompositeOperation='source-over';
reflection.clearRect(0,0,gw,bh);
reflection.setTransform(1,0,shear,1,bx-pos,0);
reflection.drawImage(weave.canvas,0,0);
reflection.resetTransform();
reflection.globalCompositeOperation='destination-in';
reflection.drawImage(slit.canvas,0,0);
board.globalAlpha=clip(amount);
board.save();board.transform(1,0,-shear,1,pos,by);
board.drawImage(reflection.canvas,0,0);board.restore();
}
board.save();
board.globalAlpha=clip(.66+.33*rake);
board.drawImage(gold,fx,fy);
board.globalAlpha=clip(f.rise*(.18-.16*rake)+.26*press);
board.drawImage(matte,fx,fy);
board.globalCompositeOperation='source-over';
const gleam=clip(f.rise*.095*max(0,rake)+gust*.16);
if(gleam){board.globalAlpha=gleam;board.drawImage(weave.canvas,bx,by);}
reflect(-.12+.49*pass,free*(1-press));
reflect(-.11+1.36*f.flash,press*(m?1:.93));
if(gust)reflect(-.24+.85*(f.arrival[0]-1.15),gust*.66*(1-press));
board.restore();
}
const words=layer(ix,iy,iw,ih);
words.drawImage(stamp(c.type,ix,iy),0,0);
const pressInk=layer(ix,iy,iw,ih),black=stamp(c.type,ix,iy,'#000105'),ochre=stamp(c.type,ix,iy,'#3c1001');
let dirty=false;
function typography(f){
if(dirty)pressInk.clearRect(0,0,iw,ih);
dirty=!!f.type.length;
for(const [i,v] of f.type){
const [x,y,r,b]=i===letters.length?line:letters[i];
pressInk.globalAlpha=v*(m?1:.94);
pressInk.drawImage(i<14?black:ochre,x-ix,y-iy,r-x,b-y,x-ix,y-iy,r-x,b-y);
}
}
let alpha=-1;
function draw(t,q=1){
const fade=stage?ease(t/.25):+(t>0);
if(alpha!==fade){
if(stage)stage.style.opacity=String(fade);
else for(let i=1;i<layers.length;i++)layers[i].style.opacity=String(fade);
alpha=fade;
}
if(t===0&&!events.length)return;
const f=air(t),poses=buds.map((_,i)=>pose(f,i));
garden(f);glassLight(f);sky(f);
(q<.73?coarse:fine)(f);
shadows(f,poses);carnations(f,poses,q);
binding(f);typography(f);
}
return {draw,layers,w,h,tap,brush,clear};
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
      const next=compose(small?mobile:pc,...plates,plates[1],stage);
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[818, 481]:[1438, 321]));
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
