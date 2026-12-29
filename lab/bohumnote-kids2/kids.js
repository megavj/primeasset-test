/* 보험노트 | 어린이날 실사 · 잔디밭의 봄바람 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"top":522,"board":[1642,149,425,509,1717,171,0.157,325],"face":"M1649 608L1717 179Q1718 170 1729 171L1992 184L1995 182L2011 183L2011 185L2023 186Q2047 186 2041 214L1973 612Q1972 627 1957 627L1665 617Q1648 618 1649 608Z","book":"M1646 615L1716 177Q1718 169 1729 170L2025 185Q2068 193 2062 220L1991 616Q1989 633 1960 632Z","foot":[1650,610,1988,625,2010,504],"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"line":[711,495,1200,506],"type":[0,0,1157,287],"foil":[1725,285,1165,0,241,131],"lip":[0,295,360,77],"toy":{"bounds":[1230,400,413,208],"target":[1442,534],"axle":[1424,599],"hub":[1326,514,0.69],"crank":[1287,440,72,145],"body":"M1324 518C1325 496 1334 487 1347 484Q1394 474 1449 487C1485 494 1516 513 1527 504L1562 457C1570 446 1579 445 1588 447Q1607 451 1597 521L1625 528Q1632 532 1625 538.5L1595 538Q1594 548 1590 556C1599 561 1595 569 1584 569Q1531 583 1469 584Q1395 587 1350 564Q1321 551 1324 518Z","vane":"M1322 500Q1326 460 1344 446C1353 440 1359 452 1353 469L1337 505L1327 527C1322 553 1312 585 1299 580C1289 575 1301 542 1313 526Z","cap":"M1307 516Q1308 500 1320 500L1336 505Q1342 507 1341 515Q1339 533 1315 529Q1307 528 1307 516Z","front":"M1428 606C1429 586 1440 573 1456 574Q1491 574 1490 608L1427 608Z","wheels":"M1362 599Q1362 579 1377 576L1467 575C1498 582 1496 641 1463 639Q1434 637 1429 611L1411 608Q1408 620 1388 620Q1369 619 1362 599Z","port":"M1377 519Q1376.37 507.67 1360.04 503.12C1339.32 495.46 1264.59 484.87 1262.7 491.58Q1260.82 496.8 1275.89 500.89L1338.69 518.91Q1378.26 526.86 1377 519Z"},"patch":[368,295,489,208],"blades":[865,295,128,228],"leaves":[1001,295,129,90],"ground":[[0,531,1120,202],[0,741,1052,202]]};
const mobile={"w":1122,"h":1192,"top":923,"board":[518,458,495,632,615,496,0.164,361],"face":"M529 1024L616 504Q617 495 630 496L918 505L920 504L938 504L939 505L952 506Q979 506 974 535L894 1032Q891 1050 876 1050L546 1032Q527 1032 529 1024Z","book":"M527 1033L614 505Q616 495 630 495L953 505Q1003 512 997 545L920 1033Q918 1056 893 1055Z","foot":[529,1026,920,1048,944,876],"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"line":[40,442,575,451],"type":[0,0,737,402],"foil":[610,632,745,0,277,143],"lip":[0,410,413,84],"toy":{"bounds":[5,742,535,282],"target":[270,917],"axle":[248,1013],"hub":[115,891,0.74],"crank":[66,787,101,199],"body":"M112 898C114 869 133 856 150 851Q190 840 232 848C290 857 355 884 371 880C398 878 419 797 455 801C496 804 484 864 476 903Q514 912 516 917Q520 928 505 928L473 926Q469 944 464 950C480 956 480 970 451 970Q377 987 298 988Q183 981 128 942Q109 932 112 898Z","vane":"M111 871C114 830 142 781 156 796Q173 810 133 878L119 911C111 959 80 996 73 972Q65 948 97 907Z","cap":"M91 891Q94 868 111 870L134 877Q141 881 139 894Q137 919 104 909Q90 905 91 891Z","front":"M250 1024C251 996 272 971 297 975Q339 978 337 1024Z","wheels":"M155 1022Q154 973 178 969L322 979Q359 1029 309 1069L260 1060L246 1028L226 1025L215 1042L178 1044ZM190 995L258 1000L258 1024L189 1024Z","port":"M189 899Q190.3 883.68 168.91 878.13C144.94 868.46 57.46 856.6 39.96 858.81Q28.94 859.47 36.72 869.46Q43.85 879.21 130.03 896.12Q187.7 909.58 189 899Z"},"patch":[421,410,640,282],"blades":[1069,410,128,228],"ground":[[0,700,1120,269],[1128,700,2,269]]};
function compose(c,photo,detail){
const {w,h,top,ink,letters,parts,line,foil}=c, m=h>w;
const {min,max,ceil,floor,round,sin,cos,hypot,exp,abs,PI,tanh}=Math;
const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
function surface(w,h){
const el=document.createElement('canvas');el.width=w;el.height=h;
return el.getContext('2d');
}
const layers=[];
function layer(canvas,x,y,W=canvas.width,H=canvas.height){
Object.assign(canvas.style,{left:100*x/w+'%',top:100*y/h+'%',width:100*W/w+'%',height:100*H/h+'%'});
layers.push(canvas);return canvas.getContext('2d');
}
function stamp(rect,color){
const [s,t,W,H]=rect,a=surface(W,H);
a.drawImage(detail,s,t,W,H,0,0,W,H);
if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H);}
return a.canvas;
}
const base=surface(w,h);
base.drawImage(photo,0,0,w,h);
let x0=0;
for(const box of c.ground){
base.drawImage(detail,...box,x0,top,box[2],box[3]);x0+=box[2];
}
layer(base.canvas,0,0);
const toy=createToy(base.canvas,stamp(c.patch),c.toy,m);
const book=new Path2D(c.book),face=new Path2D(c.face);
const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
const events=[],trail=[];
let prev=null,spin=-Infinity;
function clear(){events.length=trail.length=0;prev=null;spin=-Infinity;toy.clear();}
function hit(x,y){
for(let i=letters.length-1;i>=0;i--)
if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
if(inBox(x,y,line,6))return {kind:'letter',i:20};
if(base.isPointInPath(book,x,y))return {kind:'book'};
if(toy.hit(x,y))return {kind:'plane'};
return {kind:y>(m?818-.052*x:607-.000019*x*x)?'grass':'sky'};
}
function tap(t,x,y){
const e={...hit(x,y),t,x,y};
if(e.kind==='plane'){spin=t;toy.trigger(t);}
if(events.length>=24)events.shift();
events.push(e);
return e.kind;
}
function brush(t,x,y,touch,down){
const last=down||prev;prev={u:x,v:y,t};
if(!last||!down&&t-last.t>.42)return;
const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
if(l<1.2)return;
const mag=clip(l/max(.017,t-last.t)/1440,.04,1)*(touch?1.55:1);
if(trail.length>=16)trail.shift();
trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
if(touch&&(down||!events.length||t-events[events.length-1].t>.48))tap(t,x,y);
}
function createToy(photo,patch,c,m){
const {bounds,axle:[u,v],hub:[x,y,r],crank:[sx,sy,sw,sh]}=c;
const [X,Y,W,H]=bounds,ctx=surface(W,H);
const body=surface(W,H),cut=d=>new Path2D(c[d]);
const airframe=cut('body'),wing=cut('port'),blades=cut('vane'),boss=cut('cap'),front=cut('front');
const mask=new Path2D();
mask.addPath(airframe);mask.addPath(wing);mask.addPath(blades);mask.addPath(boss);mask.addPath(cut('wheels'));
function part(path){
const a=surface(sw,sh);
a.translate(-sx,-sy);
a.clip(path);a.drawImage(photo,0,0);
return a.canvas;
}
const rotor=part(blades),cap=part(boss);
body.translate(-X,-Y);
for(const path of [wing,airframe]){
body.save();body.clip(path);body.drawImage(photo,0,0);body.restore();
}
body.save();body.clip(airframe);body.clip(front);body.drawImage(photo,0,m?14:11);body.restore();
body.clearRect(sx,sy,sw,sh);
body.drawImage(patch,W+4,0,sw,sh,sx,sy,sw,sh);
const duration=m?3.05:2.9, turns=2*Math.PI*(m?7:4),power=m?3.04:2.32;
let last=-Infinity,from=0,travel=turns,phase=0,dirty=false;
function angle(age){
const q=Math.min(age/duration,1);
return from+travel*(1-(1-q)**power);
}
function lean(age){
return age>duration?0:Math.sin(age*(m?5.18:5.7))*Math.exp(-age*1.27)*Math.min(1,age/.11)*(m?.155:.119);
}
function offset(age){return lean(age)+phase*Math.exp(-age*6);}
function trigger(t){
const age=Math.max(0,t-last);
from=angle(age)%(2*Math.PI);
travel=turns-from;
phase=offset(age);
last=t;
}
function clear(){last=-Infinity;phase=from=0;travel=turns;}
function draw(age){
if(age>=duration&&!dirty)return;
ctx.clearRect(0,0,W,H);
dirty=age<duration;
if(!dirty)return;
ctx.save();
ctx.drawImage(patch,0,0,W,H,0,0,W,H);
ctx.translate(u-X,v-Y);
ctx.rotate(Math.min(m?.125:.095,offset(age)));
ctx.translate(-u,-v);
ctx.drawImage(body.canvas,X,Y);
const theta=angle(age),width=angle(age+.007)-theta,n=Math.round(width*19);
for(let k=-n;k<=n;k++){
const j=Math.abs(k);
const a=theta+(n?k*width/n:0),sn=Math.sin(a),cs=Math.cos(a);
ctx.save();
ctx.globalAlpha=j?(.18*(1-j/(n+1))):1-width*.68;
ctx.translate(x,y);
ctx.transform(cs,sn/r,-sn*r,cs,0,0);
ctx.drawImage(rotor,sx-x,sy-y);
ctx.restore();
}
ctx.drawImage(cap,sx,sy);
ctx.restore();
ctx.save();ctx.translate(-X,-Y);ctx.clip(front);ctx.drawImage(photo,0,0);ctx.restore();
}
function hit(a,b){
ctx.lineWidth=m?32:18;ctx.lineJoin='round';
return ctx.isPointInPath(mask,a,b)||ctx.isPointInStroke(mask,a,b);
}
return {draw,hit,canvas:ctx.canvas,trigger,clear};
}
const hash=n=>{const a=sin(n*52.731+19)*42843.12;return a-floor(a);};
const starts=k=>k*4.67-.35+(k?(hash(k+1)-.5)*1.85:0);
function air(t){
const f={t,rise:ease(t/.61),book:0,flash:-1,type:[],bursts:[],trail:[],sky:0,dx:0,dy:0,hits:[]};
for(let k=floor(t/4.67)-2;k<=floor(t/4.67)+1;k++){
const age=t-starts(k);
if(age>-.25&&age<7.6)f.bursts.push({age,slow:k?1.03+hash(k-4)*.95:1.48,
pace:k?.98+hash(k+7)*.99:1.17,amp:k?.52+hash(k-6)*.48:1.08,dir:k&&hash(k+12)<.24?-1:1});
}
for(let n=trail.length-1;n>=0;n--){
const e=trail[n],age=t-e.t;
if(age>1.65){trail.splice(n,1);continue;}
const v=.57*ease(age/.16)*exp(-age*3.24);
f.dx+=v*e.u;f.dy+=v*e.v;
f.trail.push({x:e.x+e.u*age*160,dx:v*e.u,dy:v*e.v});
}
f.dx=tanh(f.dx);f.dy=tanh(f.dy);
for(let n=events.length-1;n>=0;n--){
const e=events[n],{kind,i}=e,age=(t-e.t)/(m?1.1:1);
if(age>3.56){events.splice(n,1);continue;}
if(age<0)continue;
const held=ease(age/.18)*(1-ease((age-.39)/.99));
if(kind==='letter'&&held)f.type.push([i,held]);
if(kind==='book'&&held>f.book){f.book=held;f.flash=age;}
if(kind==='sky')f.sky=max(f.sky,ease(age/.32)*(1-ease((age-.40)/1.64)));
if((kind==='sky'||kind==='grass'||kind==='plane')&&f.hits.length<5)
f.hits.push({x:e.x,age,kind,dir:e.x/w<.69?1:-1});
}
return f;
}
function breeze(f,x){
const u=x/w,t=f.t;
let a=.09+.129*sin(t*2.56-7.3*u+.84*sin(t*.93))+.105*sin(t*3.52-16*u+.6)+.043*cos(42*u+t*4.26);
for(const g of f.bursts){
const s=g.age-g.pace*(g.dir>0?u:1-u)-.11*sin(13*u+g.age);
const pulse=ease(s/.73)*(1-ease((s-.74)/g.slow));
const recoil=ease((s-1.35)/.81)*(1-ease((s-2.19)/1.37));
a+=g.dir*g.amp*(m?1.75:1.55)*(pulse-.27*recoil);
}
let force=(m?1.18:.98)*a*f.rise,extra=0;
for(const e of f.trail){
const r=(x-e.x)/(m?182:274);
extra+=.5*(e.dx+.28*e.dy)/(1+r*r);
}
for(const e of f.hits){
const d=x-e.x,k=abs(d),sky=e.kind==='sky',toy=e.kind==='plane';
const s=e.age-k/(sky?3250:toy?760:m?806:1110);
if(s<=0)continue;
const amp=sky?1/(1+k/w):toy?.84/(1+(k/240)**2):1/(1+(k/(m?561:896))**2);
const impulse=ease(s/(sky?.27:.155))*(1-ease((s-.34)/(sky?1.29:.94)));
const settle=ease((s-.84)/.43)*(1-ease((s-1.31)/.81));
const dir=sky?e.dir:toy?(d<-20?-1:1):(d<-39?-1:1);
const strength=(impulse-.31*settle)*amp*(m?1.98:1.6)*(toy?.59:1);
extra+=dir*strength;
}
return {a:1.95*tanh((force+extra)/1.95),push:tanh(extra),sun:a};
}
function fade(g,W,H,x0,y0,x1,y1,lo=0,hi=1){
const mask=g.createLinearGradient(x0,y0,x1,y1);
mask.addColorStop(0,'rgba(0,0,0,'+lo+')');mask.addColorStop(1,'rgba(0,0,0,'+hi+')');
g.save();g.globalCompositeOperation='destination-in';g.fillStyle=mask;g.fillRect(0,0,W,H);g.restore();
}
function cloudBank(x,y,W,H,L){
const cloud=surface(W,H);cloud.drawImage(photo,-x,-y);
fade(cloud,W,H,0,0,64,0);fade(cloud,W,H,W,0,W-76,0);
fade(cloud,W,H,0,0,0,41);fade(cloud,W,H,0,H,0,H-35);
const g=layer(surface(W,H).canvas,x,y);
let at;
return f=>{
const t=f.t,k=round(t*24)/24;
const shift=(L*sin(k*.033)+8*sin(k*.094)+.7*k/(1+k*.02))*(m?-1:1)+
(m?-72:42)*f.sky+f.dx*12;
if(at===shift)return;
at=shift;
g.clearRect(0,0,W,H);
g.globalAlpha=f.rise;
g.drawImage(cloud.canvas,shift,2.72*sin(k*.139)+f.dy*7+f.sky*7);
g.globalAlpha=1;
};
}
const drift=m?cloudBank(0,463,565,264,64):cloudBank(980,159,560,207,78);
function canopy(x,y,W,H){
const margin=94,sw=W+2*margin,sh=H+2*margin;
const a=surface(sw,sh);
a.translate(margin-x,margin-y);
a.drawImage(photo,0,0);
if(!m)a.drawImage(detail,...c.leaves,1620,102,516,360);
a.save();a.translate(0,0);a.scale(1,-1);a.drawImage(photo,0,0);a.restore();
a.save();a.translate(w*2,0);a.scale(-1,1);a.drawImage(photo,0,0);
a.scale(1,-1);a.drawImage(photo,0,0);a.restore();
if(m){
a.drawImage(photo,780,0,21,302,550,0,230,302);
}
const upper=surface(sw,sh);upper.drawImage(a.canvas,0,0);
fade(upper,sw,sh,0,margin+(m?92:72),0,margin+(m?188:153));
const edge=surface(W,H);edge.fillRect(0,0,W,H);
fade(edge,W,H,0,0,72,0);fade(edge,W,H,0,H,0,H-63);
if(!m){
const windowBook=new Path2D();
windowBook.addPath(book,{a:1,b:0,c:0,d:1,e:-x,f:-y});
edge.globalCompositeOperation='destination-out';
edge.fillStyle=edge.strokeStyle='black';edge.fill(windowBook);edge.lineWidth=5;edge.stroke(windowBook);
}else fade(edge,W,H,0,0,76,0);
const scale=.5,g=layer(surface(W*scale,H*scale).canvas,x,y,W,H);
const reduce=ctx=>{
const s=surface(ctx.canvas.width*scale,ctx.canvas.height*scale);
s.drawImage(ctx.canvas,0,0,s.canvas.width,s.canvas.height);return s.canvas;
};
const near=reduce(a),far=reduce(upper),matte=reduce(edge);
return f=>{
const t=f.t;
const p=breeze(f,w*.876).a;
const gust=(m?1.35:1.03)*f.sky;
const a1=f.rise*(.51*sin(t*1.82+.23)+.4*sin(t*.94+1)+.15*sin(t*3.56))+.56*p;
const a2=f.rise*(.54*sin(t*1.72-.88)+.42*sin(t*.69+1.5))+.65*p;
function limb(img,z,strength){
const u=z*.74+gust*strength+.35*f.dx,angle=u*(m?.045:.028);
g.save();
g.translate(scale*(W+u*(m?14:9)),scale*(f.rise*4*sin(1.57*t+strength*2)+f.dy*7));
g.rotate(-angle);
g.drawImage(img,scale*(-margin-W),-scale*margin);g.restore();
}
g.clearRect(0,0,W,H);
if(!f.rise)return;
limb(near,a1,.65);limb(far,a2,1.26);
g.globalCompositeOperation='destination-in';g.globalAlpha=f.rise;
g.drawImage(matte,0,0);
g.globalAlpha=1;g.globalCompositeOperation='source-over';
};
}
const rustle=m?canopy(778,0,344,368):canopy(1380,0,792,360);
function plant(m,w,top){
let state=96509;
function r(){state=(state*16807)%2147483647;return state/2147483647;}
let list=[];
for(let row=0;row<2;row++){
const step=(m?[27,50]:[43,81])[row];
for(let x=-17;x<w+30;x+=step*(.31+r()*1.35)){
const shade=m?(x>118&&x<339||x>520&&x<928):(x>1335&&x<1512||x>1620&&x<1992);
const close=row===1;
let y=m?(close?1098:1068):(close?669:646)-18*x/w;
y+=r()*(m?44:30)-(m?19:11);
if(!m&&x<1200)y+=15-15*x/1100;
const center=m?x>347&&x<516:x>526&&x<1220;
const blades=(close?1:3)+Math.floor(r()*2);
let len=(m?87:68)*(.45+.8*r())*(close?1.03:1);
if(center&&row===0)len*=1.33;
if(shade&&row===0)len*=m?.965:.84;
const depth=close?2:(r()>.68||(!m&&x<495)?1:0);
const spread=(r()-.49)*.86;
for(let j=0;j<blades;j++){
const a=(blades===1?0:j/(blades-1)-.5)*.78+spread+(r()-.5)*.32+.12*Math.sin(x*.13);
const X=x+(r()-.5)*8+4*a,Y=y+r()*12-top;
let L=len*(.46+r()*.59)*(1-.33*Math.abs(a));
if(m&&X<512)L=Math.min(L,Y+top-(X<54?959:X<124?994:X>150&&X<336?1030:992));
if(m&&X>545&&X<903)L*=.70+.31*Math.abs(Math.sin(X*.213));
if(!m&&X>1230&&X<1624)L=Math.min(L,Y+top-(X>1354&&X<1494?620:600));
const wide=(m?9.25:7.25)*(.69+.53*r())*(close?1.54:.95);
const color=shade&&(!m||x<430)?[1,2,5][Math.floor(r()*3)]:Math.floor(r()*8);
list.push({x:X,y:Y,l:Math.max(10,L),a,k:(r()-.5)*.54+.60*a,d:depth,w:wide,src:color,
alpha:(close?.42:depth===1?.67:.90)*(.67+.33*r()),phase:r()*6.28,n:close||L<28?1:L>67?4:L>47?3:2});
}
}
}
return list;
}
function bend(ctx,stems,b,force,lag,sun,q,left=0,up=0){
const {x,y,l,a,k,d,w,alpha,src}=b;
const n=q<.75&&b.n>1?b.n-1:b.n,ds=l/n,y0=d*78,sw=w/7.5;
const srcX=src*16;
let u=x,v=y;
ctx.globalAlpha=Math.min(1,alpha*(1-.12*sun));
for(let j=0;j<n;++j){
const z=(j+.5)/n;
const theta=a+(z-.38)*k+(.34+1.06*z-.26*z*z)*(force+z*lag);
const sn=Math.sin(theta),cs=Math.cos(theta);
const start=(n-j-1)*72/n;
const pad=j?.18:0;
ctx.setTransform(cs*sw,sn*sw,-sn,cs,u,v);
ctx.drawImage(stems,srcX+left,y0+start+up,16,72/n,-8,-ds,16,ds+pad);
u+=sn*ds;v-=cs*ds;
}
}
const [bx,by,bw,bh,sx,sy,slope,width]=c.board,[fl,fb,fr,fe]=c.foot;
const cloth=surface(bw,bh),board=layer(surface(bw,bh).canvas,bx,by);
cloth.save();cloth.translate(-bx,-by);cloth.clip(face);
cloth.drawImage(base.canvas,0,0);
const lip=stamp(c.lip);
const fold=surface(lip.width,lip.height);fold.drawImage(base.canvas,-fl+10,-fb+48+(m?70:53));
fold.globalCompositeOperation='destination-in';fold.drawImage(lip,0,0);
cloth.drawImage(fold.canvas,fl-10,fb-48);
cloth.strokeStyle='rgba(15,32,55,.83)';cloth.lineWidth=3.2;cloth.stroke(face);
cloth.restore();
const [fx,fy,fs,ft,fw,fh]=foil;
const metal=stamp([fs,ft,fw,fh]),glint=surface(fw,fh);
const leaf=surface(bw,bh);
leaf.translate(-bx,-by);leaf.clip(face);
const end=sx+width;
const edge=leaf.createLinearGradient(end-52,sy,end,sy+52*slope);
for(const [v,tone] of [[0,'#151a23'],[.57,'#594837'],[.72,'#997852'],[.82,'#b49466'],[.925,'#d8b684'],[.97,'#efd6a5'],[1,'#b49772']])edge.addColorStop(v,tone);
leaf.fillStyle=edge;leaf.fillRect(bx,by,bw,bh);
let open=false;
function lift(f){
if(!f.book&&!open)return;
board.clearRect(0,0,bw,bh);open=!!f.book;
if(!open)return;
board.save();board.globalAlpha=ease(f.book*5);
board.drawImage(leaf.canvas,0,0);
board.translate(sx-bx,sy-by);
const dx=f.book*(m?17:10)/width,dy=f.book*(m?15:9)/width;
board.transform(1-dx,-dy,-slope*dx,1-slope*dy,0,0);
board.translate(-sx,-sy);
board.drawImage(cloth.canvas,bx,by);
board.globalCompositeOperation='lighter';board.globalAlpha=f.book*(m?.31:.235);
board.drawImage(cloth.canvas,bx,by);
const at=fw*(1.27-1.65*ease(f.flash/.81));
const grad=glint.createLinearGradient(at-78,0,at+48,53);
for(const [p,col] of [[0,'#b57c36'],[.21,'#cd9748'],[.45,'#fffef3'],[.62,'#fff8bb'],[.9,'#d09a42'],[1,'#a96629']])grad.addColorStop(p,col);
glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
board.globalCompositeOperation='source-over';board.globalAlpha=f.book*(m?.97:.88);
board.drawImage(glint.canvas,fx,fy);board.restore();
board.globalCompositeOperation='destination-out';board.drawImage(lip,fl-10-bx,fb-48-by);
board.globalCompositeOperation='source-over';
}
const [ix,iy,iw,ih]=ink;
const type=layer(surface(iw,ih).canvas,ix,iy);
const black=stamp(c.type,'#000105'),burnish=stamp(c.type,'#491902');
let printed=[];
function typography(f){
for(const [x,y,r,b] of printed)type.clearRect(x-ix,y-iy,r-x,b-y);
printed=[];
for(const [i,v] of f.type){
const mat=i<14?black:burnish;
type.globalAlpha=v*(m?.99:.89);
for(const bounds of (parts[i]||[i===20?line:letters[i]])){
const [x,y,r,b]=bounds;
type.drawImage(mat,x-ix,y-iy,r-x,b-y,x-ix,y-iy,r-x,b-y);
printed.push(bounds);
}
}
}
layer(toy.canvas,...c.toy.bounds);
const H=h-top,field=layer(surface(w,H).canvas,0,top);
const blades=plant(m,w,top),stems=detail;
const blur=[];
const depth=m?127:76;
for(let a=0;a<w;a+=242){
const X=a-44,W=330,Y=h-depth;
const tuft=surface(W,depth);
tuft.drawImage(base.canvas,-X,-Y);
fade(tuft,W,depth,0,0,0,depth*.68);
fade(tuft,W,depth,0,0,55,0);fade(tuft,W,depth,W,0,W-55,0);
blur.push({X,img:tuft.canvas});
}
function sunlight(W,R){
const g=layer(surface(W,R).canvas,0,top,w,H),map=g.createImageData(W,R),d=map.data;
const mask=[],light=[];
const delta=w/W;
for(let j=0;j<R;j++)for(let i=0;i<W;i++){
const x=(i+.5)*delta,y=(j+.5)*H/R+top;
const boundary=m?(x<160?980:x<350?1060:x<520?993:x<941?1054:1042):
(x<1230?602-x*.012:x<1350?594:x<1503?637:x<1640?586:632);
const u=x/199+(y-top)*.001,v=(y-top)/46;
const noise=.27*cos(u*2.7+v)+.34*cos(6.3*u+.66*v)+.24*sin(u*1.91-v*2.5);
const z=(y-top)/H;
mask.push(ease((y-boundary+noise*26)/(m?42:32))*(.95-.25*z));
light.push([noise,.73*v+u*.37+noise*.51,u*1.53-.85*v+.34*noise]);
}
return (f,flow)=>{
const t=f.t;
if(!f.rise){g.clearRect(0,0,W,R);return;}
for(let i=0;i<W;i++){
const {a,push,sun}=flow[i];
const k=abs(push),v=sin(i/W*16-t*2.14)+a*1.6;
for(let j=0;j<R;j++){
const n=j*W+i,o=4*n;
if(!mask[n])continue;
const [b,c,diff]=light[n];
const gap=sin(c+.75*cos(t*.81)+a*1.38)+.8*sin(diff+.93*sin(t*1.33)+v*.49)+b;
const strength=.04+.077*gap+.125*sun+k*(.273+.086*gap);
const level=clip(strength,0,.43);
d[o]=28;d[o+1]=48;d[o+2]=10;d[o+3]=level*f.rise*mask[n]*255;
}
}
g.putImageData(map,0,0);
};
}
const cols=m?76:112;
const shade=sunlight(cols,18);
function lawn(f,q){
const flow=Array.from({length:cols},(_,j)=>breeze(f,(j+.5)*w/cols));
const sample=x=>flow[clip(floor(x*cols/w),0,cols-1)];
field.clearRect(0,0,w,H);
for(const b of blades){
const {a,push,sun}=sample(b.x);
const delay=f.rise*sin(b.phase+f.t*(2.89+.17*b.phase));
const v=(.86+.29*sin(b.phase)+.067*delay)*a+.115*delay;
const force=clip(v,-1.6,1.6)-(b.a+.07)*min(.76,.41*abs(a)+.36*abs(push));
bend(field,stems,b,force,.087*delay-.06*sin(b.x*.03)*a,sun*f.rise,q,c.blades[0],c.blades[1]);
}
field.setTransform(1,0,0,1,0,0);
if(f.rise){
field.globalAlpha=.93*f.rise;
for(const {X,img} of blur){
const v=sample(X+153).a;
const angle=v*(m?.39:.34);
field.setTransform(1,0,-sin(angle),cos(angle),X,H);
field.drawImage(img,0,-depth);
}
field.setTransform(1,0,0,1,0,0);
}
field.globalAlpha=1;
if(f.t<.29&&!events.length){
field.globalAlpha=1-ease(f.t/.29);field.drawImage(photo,0,top,w,H,0,0,w,H);field.globalAlpha=1;
}
shade(f,flow);
}
function draw(t,q=1){
const f=air(t);
drift(f);rustle(f);lift(f);typography(f);
toy.draw(t-spin);
lawn(f,q);
}
return {layers,w,h,draw,tap,brush,clear};
}
  const hero=document.createElement('div');
hero.id='bhnw';
hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
'<button type="button" class="bhnw-branch" aria-label="나무 비행기 프로펠러 돌리기"></button>'+
'<button type="button" class="bhnw-control" aria-label="움직임 멈춤" data-paused="false"></button>';
section.appendChild(hero);
const stage=hero.querySelector('.bhnw-stage'),control=hero.querySelector('.bhnw-control'),branch=hero.querySelector('.bhnw-branch');
let art,ticket=0,t=0,paused=false,visible=false,raf=0,last,due,down;
let budget=1,targetBudget=1,elapsed=0,samples=0,cost=0;
function animate(ms){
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
if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[270,917]:[1442,534]));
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
