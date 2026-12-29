/* 보험노트 | 간병 · 새벽빛이 스며드는 곁의 자리 */
(() => {
'use strict';
const section=document.querySelector('section.bfp-hero--image');
if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
const base=new URL('.',document.currentScript.src);
const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const pc={"w":2172,"h":724,"sky":[1164,0,1760,293],"opening":[941,0,2045,545],"sheer":"M943 0H1164V539 L950 558 Z M1760 0 H2040 V222 L1970 232 V277 L1948 278 Q1913 296 1860 370 L1759 376 Z","drapes":[[946,0,250,543,1164,1],[1735,0,305,376,1760,-1]],"bed":"M1580 385L1860 369 Q1911 295 1949 277 L1971 278 L1971 231 L2172 193 V724 H1590Z","chair":"M1207 390 Q1195 302 1351 309 Q1456 310 1535 356 L1630 403 L1638 535 L1520 650 Q1258 677 1235 591Z","blanket":"M1381 475 C1419 456 1443 459 1460 407 Q1469 359 1503 340 Q1559 350 1596 388 C1645 426 1651 488 1700 480 C1766 470 1791 406 1859 408 Q1990 412 2136 436 Q2146 447 2067 446 C1880 451 1740 524 1701 724 H1542 Q1469 705 1493 631 L1512 523 Q1523 477 1460 482 Z M1541 534 Q1555 402 1598 420 Q1620 426 1635 518 Q1569 493 1541 534Z","table":"M0 593 C331 502 933 527 1149 596 Q1250 644 1192 724 H0Z","lamp":"M954 405 L1018 244 Q1080 233 1145 244 L1209 405 Q1200 415 1098 416 L1098 429 H1090 V502 L1101 507 C1173 514 1160 616 1107 618 Q1019 630 1015 568 Q1009 519 1063 508 L1075 501 V431 H1068 V416 Q964 415 954 405Z","book":"M543 437 Q545 415 557 416 L757 410 Q778 410 780 433 L842 630 L585 654Z","glass":"M361 487 C361 469 489 469 489 487 L485 623 Q483 650 427 650 Q365 652 363 623Z","area":[0,0,2172,724],"lampBox":[1081,332,268,183],"spots":{"letter":[555,256],"window":[1456,180],"blanket":[1652,556],"lamp":[1081,331],"glass":[425,537],"book":[664,493]},"ink":[60,110,870,233],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,208,163,302],[164,204,266,314],[269,210,372,302],[398,212,500,302],[506,202,607,313],[607,204,709,314],[717,202,806,314],[820,202,921,314]],"line":[60,333,921,343],"foil":[576,450,0,241,174,85],"fire":[182,241,749,250],"warm":[0,499,1292,431],"cool":[0,938,869,290]};
const mobile={"w":1122,"h":1192,"sky":[241,365,874,625],"opening":[30,345,1089,840],"sheer":"M39 345 H240 L242 846 H40Z M875 345 H1086 V560 L989 578 V622 L962 619 Q911 684 899 720 H867Z","drapes":[[38,345,245,500,241,1],[835,345,248,375,870,-1]],"bed":"M701 744 Q747 712 906 714 Q971 610 988 619 L989 578 L1122 557 V1192 H705Z","chair":"M277 738 Q264 644 402 640 Q517 632 607 690 L790 792 L792 907 L681 1059 Q547 1100 337 996 Z","blanket":"M466 815 C495 777 508 803 560 769 C586 743 566 681 604 673 Q697 689 753 745 C805 791 780 856 817 862 Q847 874 876 854 C931 812 959 744 1122 751 L1122 816 C934 838 797 979 782 1192 H717 Q635 1128 629 998 C634 956 621 877 588 865 Q456 843 466 815Z M693 824 C700 776 740 733 760 786 Q783 829 781 854 Q743 829 717 868 Z","table":"M0 850 Q108 838 243 860 L370 947 Q630 1029 605 1131 L597 1192 H0Z","lamp":"M6 687 L57 559 Q108 550 159 559 L215 687 Q205 697 125 697 L124 712 H117 V778 L128 786 C197 804 183 890 114 891 C26 891 32 797 94 786 V780 L104 779 V712 H97 V697 Q6 696 6 687Z","book":"M193 842 Q194 823 206 823 L397 817 Q413 817 421 836 L491 1078 L481 1091 L237 1118Z","glass":"M59 923 C60 905 173 905 173 923 L169 1054 Q168 1091 115 1093 Q61 1091 61 1054Z","area":[0,320,1122,872],"lampBox":[110,631,222,155],"spots":{"letter":[478,190],"window":[544,516],"blanket":[809,888],"lamp":[111,628],"glass":[116,975],"book":[306,922]},"ink":[40,54,757,213],"letters":[[40,58,92,105],[95,54,143,111],[149,59,201,105],[204,59,256,105],[258,56,310,110],[327,58,379,105],[382,54,430,111],[436,55,488,111],[505,54,553,111],[559,56,611,112],[614,54,667,111],[672,54,717,111],[726,54,777,112],[780,96,790,106],[40,147,130,230],[132,143,222,240],[224,149,314,231],[337,150,427,229],[432,142,521,240],[521,143,611,240],[618,142,696,241],[709,142,797,241]],"line":[40,258,797,267],"foil":[216,870,0,221,184,96],"fire":[192,221,387,301],"warm":[0,530,539,419],"cool":[0,957,370,288]};
function compose(c,photo,detail){
const {w,h,letters,line}=c,m=h>w;
const {abs,sin,cos,exp,hypot,PI,ceil,floor,min,max,round,sqrt}=Math;
const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
const box=(x,y,b,p=0)=>x>=b[0]-p&&x<b[2]+p&&y>=b[1]-p&&y<b[3]+p;
const pulse=(s,rise,hold,tail)=>ease(s/rise)*(1-ease((s-hold)/tail));
function surface(width,height,read=false){
const el=document.createElement('canvas');el.width=width;el.height=height;
return el.getContext('2d',read?{willReadFrequently:true}:undefined);
}
const g=surface(w,h),layers=[g.canvas];
const paths={};
for(const k of ['lamp','book','glass','blanket','chair','bed','table','sheer'])
paths[k]=new Path2D(c[k]);
const point=(k,x,y)=>g.isPointInPath(paths[k],x,y,'evenodd');
g.lineWidth=m?28:18;
function hit(x,y){
for(let i=letters.length-1;i>=0;--i)if(box(x,y,letters[i]))return {kind:'letter',i};
if(box(x,y,line,7))return {kind:'letter',i:letters.length};
for(const kind of ['book','glass','lamp','blanket']){
if(point(kind,x,y)||g.isPointInStroke(paths[kind],x,y))return {kind};
}
return {kind:'window'};
}
const events=[],trail=[];
let prev=null;
function clear(){events.length=trail.length=0;prev=null;}
function tap(t,x,y){
const e={...hit(x,y),x,y,t};
if(events.length>=48)events.shift();
events.push(e);
return e.kind;
}
function brush(t,x,y,touch,down){
const last=down||prev;prev={u:x,v:y,t};
if(!last||!down&&t-last.t>.42)return;
const dx=x-last.u,dy=y-last.v,d=hypot(dx,dy);
if(d<1.2)return;
const speed=clip(d/max(.017,t-last.t)/1500,.04,1)*(touch?1.4:1);
if(trail.length>=30)trail.shift();
trail.push({t,u:speed*dx/d,v:speed*dy/d});
if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
}
const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
const noon=i=>2.95+i*9.8+(i?1.49*(hash(i+46)-.5):0);
const crest=i=>i?.74+.10*hash(i+12):.81;
function day(t){
if(t<=.025)return 0;
if(t<noon(0))return crest(0)*sin(PI*.5*(t-.025)/(noon(0)-.025))*ease(t/.55);
let i=floor((t-noon(0))/9.8);
if(t<noon(i))i--;else if(t>=noon(i+1))i++;
const u=(t-noon(i))/(noon(i+1)-noon(i));
const low=.44+.068*hash(i+57),night=.89+.11*hash(i+88);
return u<low?crest(i)-(crest(i)+night)*ease(u/low):
-night+(crest(i+1)+night)*ease((u-low)/(1-low));
}
function air(t){
const f={t,day:day(t),rise:ease((t-.03)/.58),dx:0,dy:0,cup:0,
sloshes:[],presses:[],waves:[],books:[],type:[],fires:[],lamp:0,wind:0};
for(let n=trail.length-1;n>=0;n--){
const e=trail[n],s=t-e.t;
if(s>1.6){trail.splice(n,1);continue;}
const v=.44*ease(s/.13)*exp(-s*3.55);
f.dx+=v*e.u;f.dy+=v*e.v;
}
f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
for(let j=events.length-1;j>=0;j--){
const e=events[j],{x,y,kind,i}=e;
const s=(t-e.t)/(m&&kind!=='window'?1.1:1);
if(s<0)continue;
if(s>5.6){events.splice(j,1);continue;}
if(kind==='letter'){
const p=pulse(s,.19,.42,m?1.16:.96);
if(p)f.type[i]=max(f.type[i]||0,p);
}
if(kind==='book'&&s<1.43)f.books.push(s);
if(kind==='glass'){
const p=pulse(s,.19,.34,1.9);
if(p){
f.cup=max(f.cup,p);
f.sloshes.push({p,s,side:x<c.spots.glass[0]?1:-1});
}
}
if(kind==='blanket'){
const load=pulse(s,.32,.52,1.54)-.035*pulse(s-1.78,.26,.26,.21);
if(load)f.presses.push({e,load});
}
if(kind==='window'&&s<5.2){
const p=pulse(s,.57,.83,2.45);
f.wind=max(f.wind,p);
f.waves.push({x:clip(x,c.opening[0],c.opening[2]),y:clip(y,c.sky[1],c.sky[3]),s});
}
if(kind==='lamp'&&s<3.9){
f.lamp=max(f.lamp,pulse(s,.64,.8,1.94));
f.fires.push(s);
}
}
return f;
}
const [ax,ay,aw,ah]=c.area, [skyL,skyT,skyR,skyB]=c.sky;
const [lampX,lampY]=c.lampBox;
const cols=ceil(aw/10),rows=ceil(ah/10);
const screen=surface(cols,rows),maps=[];
for(const name of ['warm','cool','fire']){
const [x,y,width,height]=c[name];
const tint=surface(width,height);
const image=screen.createImageData(cols,rows);
Object.assign(tint.canvas.style,{left:100*ax/w+'%',top:100*ay/h+'%',width:100*aw/w+'%',height:100*ah/h+'%'});
layers.push(tint.canvas);
maps.push({tint,x,y,width,height,image,data:image.data,visible:false});
}
const cells=[];
const quiet=(x,y)=>m?y<325:x<930&&y<378;
const measure=surface(cols,rows,true);
measure.drawImage(photo,ax,ay,aw,ah,0,0,cols,rows);
let levels;
try{levels=measure.getImageData(0,0,cols,rows).data;}catch{}
for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
const x=ax+(i+.5)*aw/cols, y=ay+(j+.5)*ah/rows,k=j*cols+i;
if(quiet(x,y))continue;
const dx=(x-skyL)/(skyR-skyL),v=(y-skyT)/(skyB-skyT);
const outdoor=box(x,y,c.sky,6),fabric=point('sheer',x,y);
const lamp=point('lamp',x,y),book=point('book',x,y),wood=point('table',x,y);
const wool=point('blanket',x,y),seat=point('chair',x,y);
let d=1;
const center=levels?levels[4*k+1]:121;
const local=levels&&i>2&&i<cols-3&&j>1&&j<rows-2?
levels[4*k+1]-.25*(levels[4*(k+3)+1]+levels[4*(k-3)+1]+levels[4*(k+cols*2)+1]+levels[4*(k-cols*2)+1]):0;
const rough=clip(local/53,-1,1);
const face=clip((center-102)/106,-1,1);
let grain=.035*sin(x*.037+.013*y)+.028*cos(.029*y-x*.019)-.105*rough;
if(outdoor)grain=.041*cos(y*.124+.7*sin(x*.013))-.092*rough;
if(fabric)grain=.071*cos(.143*x+.004*y)-.131*rough;
if(book){grain=.025*rough;d=1.62+.18*clip((y-c.spots.book[1]+74)/274);}
else if(lamp)d=.76;
else if(wood||point('glass',x,y)){
d=1.19+.32*clip((lampX-x+143)/860)+.18*y/h;
grain=.018*rough+.025*cos((x*.27+y)*.074);
}
else if(outdoor)d=.06+.32*abs(.9-v)+.11*abs(.59-dx);
else if(fabric)d=.26+.22*abs(v-.56);
else if(point('bed',x,y)||wool||seat){
const t=clip((y-(m?626:285))/(m?540:414));
d=(wool?.67:seat?.91:.39)+t*(seat?.44:.62)-.13*face;
if(wool)d-=(m?.085:.071)*ease((x-(m?642:1470))/100)*ease(((m?1007:1853)-x)/130);
if(!seat)d+=.14*ease((x-skyR)/361);
}else if(x<skyL&&y>skyB)d=1.2+.2*clip(y/h);
const fromLamp=lamp?0:clip(hypot(x-lampX,1.2*(y-lampY))*.00094,0,1.25);
const skyOrVeil=!lamp&&(outdoor||fabric);
cells.push(k*4+3,x,y,clip(d+grain,0,2.1),round(52*fromLamp),skyOrVeil?1:0,grain,lamp?1:0);
}
const arrival=new Float32Array(cells);
const N=128, free=new Float32Array(N),push=new Float32Array(N),bulb=new Float32Array(N);
function cast(f,q){
const [morning,dusk,honey]=maps;
const rate=m?1.08:1,flame=f.fires.length,wave=f.waves.length;
let lampPulse=0;
for(const e of f.waves)lampPulse=max(lampPulse,pulse(e.s-.43,1.08,1.12,2.14));
for(let i=0;i<N;i++){
const time=i/52;
free[i]=day(f.t-time*1.12);
if(!wave&&!flame)continue;
let amt=0,heat=0;
for(const e of f.waves)amt=max(amt,pulse(e.s-time,m?.44:.51,.77,m?2.34:2.08));
for(const s of f.fires)heat=max(heat,pulse(s-time,.57,.84,1.98));
push[i]=amt;bulb[i]=heat;
}
let light=false,shade=false,glow=false;
const wind=.098*f.dx+.069*f.dy;
const knotA=sin(.87*f.t),knotB=cos(1.29*f.t+.55);
for(let i=0;i<arrival.length;i+=8){
const k=arrival[i],x=arrival[i+1],y=arrival[i+2];
const delay=arrival[i+3],l=arrival[i+4],r=arrival[i+6];
const ripple=(knotA*r+knotB*(x/aw-.5))*f.rise;
const offset=clip(52*(delay+.20*ripple+wind),0,N-1.001),index=offset|0,knot=offset-index;
let exposure=free[index]+knot*(free[index+1]-free[index]);
const onLamp=arrival[i+7];
if(wave){
let pressed=push[index]+knot*(push[index+1]-push[index]);
if(onLamp)pressed=lampPulse;
else if(arrival[i+5]){
pressed=0;
for(const e of f.waves){
const dist=abs(x-e.x)+.53*abs(y-e.y);
const s=e.s-max(0,.00075*dist+r*.71-.059);
pressed=max(pressed,pulse(s,m?.43:.48,.72,m?2.32:2.1));
}
}
exposure+=(1-exposure)*pressed*(m?1:.91);
}
if(flame){
const heat=bulb[l],b=heat*rate*224;
if(onLamp)exposure*=1-heat;
honey.data[k]=b;
if(b>1)glow=true;
}
if(!onLamp)exposure+=wind*.6*f.rise+.032*ripple*f.rise;
const v=exposure*255;
morning.data[k]=v;dusk.data[k]=-v;
if(v>1)light=true;
if(v< -1)shade=true;
}
function show(p,active){
if(!active){
if(p.visible)p.tint.clearRect(0,0,p.width,p.height);
p.visible=false;return;
}
p.visible=true;
screen.putImageData(p.image,0,0);
const {tint,x,y,width,height}=p;
tint.globalCompositeOperation='copy';
tint.drawImage(screen.canvas,0,0,width,height);
tint.globalCompositeOperation='source-in';
tint.drawImage(detail,x,y,width,height,0,0,width,height);
}
show(morning,light);
show(dusk,shade);
show(honey,glow);
}
function distanceField(x,y,W,H,draw){
const mask=surface(W,H,true);
mask.save();mask.fillStyle="white";mask.translate(-x,-y);draw(mask);mask.restore();
const alpha=mask.getImageData(0,0,W,H).data;
const depth=new Float32Array(W*H);
for(let j=0;j<H;j++)for(let i=0;i<W;i++){
const k=j*W+i;
if(alpha[k*4]>130)depth[k]=1+min(i?depth[k-1]:0,j?depth[k-W]:0);
}
for(let j=H-1;j>=0;j--)for(let i=W-1;i>=0;i--){
const k=j*W+i;
depth[k]=min(depth[k],i+1<W?depth[k+1]+1:0,j+1<H?depth[k+W]+1:0);
}
return depth;
}
function panel([x,y,W,H,edge,side],n){
const depth=distanceField(x,y,W,H,a=>{
a.fillRect(x,y,W,H);
a.fillStyle='black';
for(const name of ['lamp','bed','book','chair'])a.fill(paths[name]);
if(!m&&n===0)a.fillRect(1205,0,29,H);
if(!m&&n===1)a.fillRect(1700,0,35,H);
});
const cut=surface(W,H),matte=cut.createImageData(W,H),result=surface(W,H);
for(let i=0;i<depth.length;i++){
const row=floor(i/W),col=i%W;
const border=min(col,W-1-col);
const w=ease((depth[i]-21)/24);
matte.data[i*4+3]=255*w*ease(border/23)*ease(row/15);
}
cut.putImageData(matte,0,0);
const N=round(W*.55),M=round(H*.55);
const texture=surface(N,M,true);
texture.drawImage(photo,x,y,W,H,0,0,N,M);
const buffer=texture.createImageData(N,M),pixels=buffer.data;
const load=new Float32Array(N*M),opacity=new Uint8ClampedArray(N*M);
let yarn;
try{yarn=texture.getImageData(0,0,N,M).data;}catch{}
if(yarn)for(let j=0;j<M;j++)for(let i=0;i<N;i++){
const p=j*N+i;
const fixed=depth[floor((j+.5)*H/M)*W+floor((i+.5)*W/N)];
const lip=ease(1-abs(x+(i+.5)*W/N-edge)/92);
load[p]=ease((fixed-2)/(99-55*lip));
opacity[p]=255*ease((fixed-2)/14);
}
if(yarn){
const blur=new Float32Array(load.length);
for(let pass=0;pass<5;pass++){
for(let j=0;j<M;j++)for(let i=0;i<N;i++){
const a=j*N+i;
blur[a]=.5*load[a]+.25*(load[j*N+max(0,i-4)]+load[j*N+min(N-1,i+4)]);
}
for(let j=0;j<M;j++)for(let i=0;i<N;i++){
const a=j*N+i;
load[a]=min(load[a]*1.3,.5*blur[a]+.25*(blur[max(0,j-5)*N+i]+blur[min(M-1,j+5)*N+i]));
}
}
}
const src=yarn&&new Uint32Array(yarn.buffer),out=new Uint32Array(pixels.buffer);
return (f,q)=>{
const t=f.t,r=f.rise;
const span=q<.63?9:q<.84?6:3;
const tau=t+1.47*n;
const a=sin(1.23*tau+.48*sin(t*.55)),b=cos(.83*tau+.61),d=sin(2.02*tau);
const go=(m?1.15:1)*(.62*a+.33*b+.22*d);
const breeze=(m?18:16)*f.wind;
if(yarn){
const skip=q<.63?2:1;
for(let j=0;j<M;j+=skip){
const u=(j+.5)/M,arch=sin(PI*u),lift=arch*(.51+.49*arch);
const bow=r*(go*12+5*sin(1.93*tau-u*4.5))+breeze+.73*side*f.dx*13;
const delta=lift*19*Math.tanh((bow+f.dy*5)/19)*side*N/W;
const stretch=lift*(.049*go*r+.026*f.wind+.014*r*cos(2*tau-u*6));
const bias=(side===1?.38:.62)*N;
for(let i=0;i<N;i++){
const p=j*N+i,a=opacity[p];
if(!a){out[p]=0;continue;}
const loc=clip(i-load[p]*(delta+stretch*(i-bias)),0,N-1.001);
const i0=loc|0,z=j*N+i0,v=((loc-i0)*256+.5)|0;
const u=src[z],b=src[z+1];
const rb=(((u&0xff00ff)*(256-v)+(b&0xff00ff)*v+0x800080)>>>8)&0xff00ff;
const green=((u>>8&255)*(256-v)+(b>>8&255)*v+128)&0xff00;
out[p]=(a<<24)|rb|green;
}
if(skip>1&&j+1<M)pixels.copyWithin(4*N*(j+1),4*N*j,4*N*(j+1));
}
texture.putImageData(buffer,0,0);
g.globalAlpha=max(r,f.wind);g.drawImage(texture.canvas,x,y,W,H);g.globalAlpha=1;
return;
}
result.globalCompositeOperation='source-over';
result.clearRect(0,0,W,H);
for(let j=0;j<H;j+=span){
const h=min(span,H-j),u=(j+.5*h)/H,arch=sin(PI*u);
const lift=arch*(.51+.49*arch);
const bow=r*(go*10+4*sin(1.98*tau-u*4.5))+breeze+.73*side*f.dx*13;
const delta=lift*19*Math.tanh((bow+f.dy*5)/19)*side;
const stretch=lift*(.046*go*r+.028*f.wind+.014*r*cos(2*tau-u*6));
const bias=(side===1?.38:.62)*W;
result.drawImage(photo,x,y+j,W,h,delta-stretch*bias,j,W*(1+stretch),h);
}
result.globalCompositeOperation='destination-in';
result.drawImage(cut.canvas,0,0);
g.globalAlpha=max(r,f.wind);g.drawImage(result.canvas,x,y);g.globalAlpha=1;
};
}
const drapes=c.drapes.map(panel);
const indent=(()=>{
const [x,y,W,H]=m?[429,632,693,560]:[1342,307,830,417];
const mask=distanceField(x,y,W,H,a=>a.fill(paths.blanket,'evenodd'));
const source=surface(W,H,true);source.drawImage(photo,x,y,W,H,0,0,W,H);
let tex;
try{tex=source.getImageData(0,0,W,H).data;}catch{}
if(tex){
const b=tex.slice(),n=4*W;
for(let i=n*3+12;i<tex.length-n*3-12;i+=4){
const v=.54*(b[i+1]-.25*(b[i-11]+b[i+13]+b[i-3*n+1]+b[i+3*n+1]));
tex[i]+=v;tex[i+1]+=v;tex[i+2]+=v;
}
}
const N=232,M=192,rx=m?192:157,ry=m?155:130;
const patch=surface(N,M),frame=patch.createImageData(N,M),data=frame.data;
const dx=new Float32Array(N*M),dy=dx.slice(),tone=dx.slice(),alpha=dx.slice();
for(let j=0;j<M;j++)for(let i=0;i<N;i++){
const p=j*N+i,v=(j+.5)*2/M-1,u=(i+.5)*2/N-1+.23*v;
const r=sqrt(u*u+v*v+.14*u*u*v+.21*u*u*v*v);
if(r>=.96)continue;
const core=ease(1-r/.83),lip=ease(1-abs(r-.56)/.34);
const fall=ease((.96-r)/.21);
dx[p]=rx*((.057+.44*u)*core-(.064*u+.018)*lip);
dy[p]=ry*(-.242*ease(1-r/1.02)+.13*v*core+(.057+.072*v)*lip);
const slope=.56*u+v;
tone[p]=-.80*ease(1-r/.605)+1.15*slope*ease(1-abs(r-.364)/.25)
+(.315-.36*slope)*lip-.31*ease(1-abs(r-.785)/.20)
+.246*ease(1-abs(v-.395)/.21)*ease(1-abs(u+.08)/.67);
alpha[p]=fall;
}
const edge=new Float32Array(mask.length);
for(let j=0;j<H;j++)for(let i=0;i<W;i++){
const a=x+i,b=y+j;
const free=.84*ease((a-(m?738:1611))/53)*ease(((m?946:1796)-a)/75)
*ease((b-(m?775:382))/78)*ease(((m?982:615)-b)/68);
edge[j*W+i]=free+(1-free)*ease((mask[j*W+i]-4)/58);
}
let local,matte;
if(!tex){
local=surface(rx*2,ry*2);matte=surface(W,H);
const a=matte.createImageData(W,H);
for(let i=0;i<edge.length;i++)a.data[4*i+3]=255*edge[i];
matte.putImageData(a,0,0);
}
function anchor(p){
const u=clip(round(p.x-x),1,W-2),v=clip(round(p.y-y),1,H-2);
if(mask[v*W+u]>70)return [u,v];
let score=-1e6,xy=[u,v];
for(let a=max(0,v-70);a<min(v+71,H);a+=4)
for(let b=max(0,u-70);b<min(u+71,W);b+=4){
const rank=1.56*min(m?69:72,mask[a*W+b])-hypot(a-v,1.13*(b-u));
if(rank>score){score=rank;xy=[b,a];}
}
return xy;
}
return (f,q)=>{
if(!f.presses.length)return;
let cx=0,cy=0,amount=0,weight=0;
for(const p of f.presses){
const [a,b]=p.e.center||(p.e.center=anchor(p.e)),mass=p.load*p.load;
weight+=mass;
cx+=(a-cx)*mass/weight;cy+=(b-cy)*mass/weight;
if(abs(p.load)>abs(amount))amount=p.load;
}
const l=round(cx)-rx,t=round(cy)-ry,step=q<.61?2:1,opacity=min(1,.06+abs(amount)*1.41);
if(!tex){
local.globalCompositeOperation='source-over';
local.clearRect(0,0,2*rx,2*ry);
for(let i=0;i<2*rx;i+=2){
const u=abs((i+1-rx)/rx),X=x+l+i;
const drop=round(ry*amount*(.235*ease(1-u/.86)-.05*ease(1-abs(u-.58)/.33)));
const puff=round(ry*amount*.09*ease(1-u/.66));
if(!drop&&!puff)continue;
const mid=round(.54*ry),base=y+t;
local.drawImage(photo,X,base,2,ry, i,0,2,ry+drop);
local.drawImage(photo,X,base+ry,2,mid, i,ry+drop,2,mid-drop-puff);
local.drawImage(photo,X,base+ry+mid,2,ry-mid, i,ry+mid-puff,2,ry-mid+puff);
}
local.globalCompositeOperation='destination-in';
local.drawImage(matte.canvas,-l,-t);
g.drawImage(local.canvas,x+l,y+t);
}
for(let j=0;j<M;j+=step){
const Y=t+(j+.5)*2*ry/M-.5,row=round(Y)*W;
for(let i=0;i<N;i++){
const p=j*N+i,k=p*4,X=l+(i+.5)*2*rx/N-.5;
const e=X<0||X>=W-1||Y<0||Y>=H-1?0:edge[row+round(X)];
if(!e||!alpha[p]){data[k+3]=0;continue;}
const gain=e*amount,shade=tone[p]*gain*min(1,mask[row+round(X)]/18);
if(!tex){
data[k]=shade>0?255:12;data[k+1]=shade>0?221:9;data[k+2]=shade>0?174:10;
data[k+3]=abs(shade)*255;continue;
}
const A=clip(X+dx[p]*gain,0,W-1.001),B=clip(Y+dy[p]*gain,0,H-1.001);
const ix=A|0,iy=B|0,a=A-ix,b=B-iy,z=4*(iy*W+ix),z2=z+4*W;
const d=(1-a)*(1-b),r=a*(1-b),h=(1-a)*b,s=a*b;
const light=shade>0?shade*(.57+.0034*tex[z+1]):0,mul=1+min(0,shade)-light*.62;
data[k]=(d*tex[z]+r*tex[z+4]+h*tex[z2]+s*tex[z2+4])*mul+light*241;
data[k+1]=(d*tex[z+1]+r*tex[z+5]+h*tex[z2+1]+s*tex[z2+5])*mul+light*221;
data[k+2]=(d*tex[z+2]+r*tex[z+6]+h*tex[z2+2]+s*tex[z2+6])*mul+light*191;
data[k+3]=255*alpha[p]*min(1,e*4)*opacity;
}
if(step>1)data.copyWithin((j+1)*4*N,j*4*N,(j+1)*4*N);
}
patch.putImageData(frame,0,0);
g.globalAlpha=min(1,abs(amount)*9);
g.drawImage(patch.canvas,x+l,y+t,2*rx,2*ry);g.globalAlpha=1;
};
})();
const water=(()=>{
const [cx,level,r,top,bottom]=m?[115,976,55,938,1046]:[425,536,62,499,605];
const x0=cx-r,n=r*2,height=bottom-top,mid=level-top;
const liquid=surface(n,height,true);
liquid.drawImage(photo,x0,top,n,height,0,0,n,height);
const frame=liquid.createImageData(n,height);
let source;
try{source=liquid.getImageData(0,0,n,height).data;}catch{}
function rock(tilt,bow,waveX,waveY,f,q){
const data=frame.data,stride=4*n;
const span=m?16:13.5;
for(let x=0;x<n;x++){
const u=(x+.5)/r-1;
const edge=ease((1-abs(u))/.024);
const d=edge*span*(sin(1.58*u)*tilt+.43*cos(3.14*u)*bow);
const crest=mid+d;
if(!source){
const to=round(crest),X=x0+x;
g.drawImage(photo,X,top,1,mid,X,top,1,to);
g.drawImage(photo,X,level,1,height-mid,X,top+to,1,height-to);
continue;
}
const half=13*sqrt(max(0,1-u*u));
const upper=(mid-half)/(crest-half),lower=(height-mid-half)/(height-crest-half);
const ridge=1/(15-7*u*u),wave=sin(4.2*u)*waveX-cos(4.2*u)*waveY;
const tint=edge*(.12*tilt*u+.08*bow-.045*f.cup);
const specular=edge*f.cup*(wave*.33+.075)*(.75+q*.25);
for(let y=0;y<height;y++){
const z=y-crest;
const v=z>half?half+(z-half)*lower:z< -half?(z+half)*upper-half:z;
const sy=clip(mid+v,0,height-1.001),row=sy|0,p=sy-row;
const i=(row*n+x)*4,k=(y*n+x)*4;
const a=(source[i+stride]-source[i])*p+source[i];
const b=(source[i+stride+1]-source[i+1])*p+source[i+1];
const c=(source[i+stride+2]-source[i+2])*p+source[i+2];
const s=1/(1+v*v*ridge*ridge);
const light=(tint+specular*s)*s;
const gain=light>0?light*(1-a/255):light;
data[k]=a*(1+gain);
data[k+1]=b*(1+gain*.91);
data[k+2]=c*(1+gain*.78);
data[k+3]=255;
}
}
if(source){liquid.putImageData(frame,0,0);g.drawImage(liquid.canvas,x0,top);}
}
const [left,y0,W,H,X,Y]=m?[0,1077,110,105,70,1093]:[135,622,282,102,370,648];
const base=surface(W,H,true),light=surface(W,H),pool=surface(W,H);
base.drawImage(photo,left,y0,W,H,0,0,W,H);
const glint=light.createImageData(W,H),oak=m?[143,99,66]:[138,103,82];
let wood;
try{wood=base.getImageData(0,0,W,H);}catch{}
for(let j=0;j<H;j++)for(let i=0;i<W;i++){
const u=X-i-left,v=j+y0-Y,k=(j*W+i)*4;
const edge=ease((v+min(14,.62*u-1))/9)*ease((H-j)/24)*ease((u+30)/19)*
(m?1:ease(i/57));
const fall=ease((v+12-.046*u)/9)*ease((21+.12*u-v)/13);
const branch=ease((34-abs(v-.53*u))/24)*ease((123-u)/50);
const foot=ease((21-abs(u))/13)*ease((77-v)/31);
const mask=edge*max(fall,branch,foot);
if(wood){
const b=wood.data,l=glint.data;
const strength=.89*mask*ease((b[k]+.34*(b[k]-b[k+2])-(m?179:170))/89);
for(let c=0;c<3;c++){
const val=b[k+c];
const dark=val-strength*max(0,val-oak[c]);
b[k+c]=dark;
l[k+c]=255*(val-dark)/max(1,255-dark);
}
l[k+3]=255;
}else glint.data[k+3]=round(255*mask);
}
light.putImageData(glint,0,0);
if(wood)base.putImageData(wood,0,0);
return function water(f,q=1){
if(!f.rise&&!f.cup)return;
const t=f.t;
let weight=0,tilt=0,bow=0,waveX=0,waveY=0;
for(const {s,p,side} of f.sloshes){
tilt+=side*p*(.93*sin(6.62*s+.04)+.14*sin(10.56*s));
bow+=p*sin(8.55*s-.9);
waveX+=p*cos(9.3*s);waveY+=p*sin(9.3*s);
weight+=p;
}
if(weight){
const z=max(1,weight);
tilt/=z;bow/=z;
rock(tilt,bow,waveX/weight,waveY/weight,f,q);
}
const shift=f.rise*(.56*sin(1.87*t)+.37*sin(2.57*t+.3))+(m?5.4:4.2)*tilt;
const flare=f.rise*(.63*cos(t*1.45)+.34*sin(t*.84))+(m?4.8:3.7)*bow;
const pivot=X-left,baseY=Y-y0;
pool.save();
if(wood){
pool.drawImage(base.canvas,0,0);
pool.globalCompositeOperation='screen';
pool.globalAlpha=1-clip(.045*f.rise*(1-f.day)+.047*shift+.025*flare,0,.33);
}else pool.clearRect(0,0,W,H);
pool.translate(pivot,baseY);
pool.transform(1+.025*shift,-.022*shift,.039*flare,1+.041*flare,0,0);
pool.translate(-pivot,-baseY);
if(wood)pool.drawImage(light.canvas,0,0);
else pool.drawImage(photo,-left,-y0);
pool.restore();
if(!wood){
pool.save();pool.globalCompositeOperation='destination-in';
pool.drawImage(light.canvas,0,0);pool.restore();
}
g.save();g.globalAlpha=max(f.rise,f.cup);
g.drawImage(pool.canvas,left,y0);g.restore();
};
})();
const [ix,iy,iw,ih]=c.ink;
const [fx,fy,fs,ft,fw,fh]=c.foil;
function stamp(sx,sy,W,H,ink){
const a=surface(W,H);
a.drawImage(detail,sx,sy,W,H,0,0,W,H);
a.globalCompositeOperation='source-in';a.fillStyle=ink;a.fillRect(0,0,W,H);
return a.canvas;
}
const black=stamp(0,0,iw,ih,'#000006'),burnish=stamp(0,0,iw,ih,'#391600');
const dark=stamp(fs,ft,fw,fh,'#995e1d'),sun=stamp(fs,ft,fw,fh,'#fff7d9');
const slit=surface(fw,fh),cover=surface(fw+160,fh+240);
cover.translate(80-fx,102-fy);cover.clip(paths.book);
cover.drawImage(photo,0,0);
cover.globalCompositeOperation='multiply';cover.fillStyle='#f89c4a';cover.fillRect(fx-80,fy-102,fw+160,fh+240);
const copper=surface(cover.canvas.width,cover.canvas.height);
function gleam(pos,gain){
const u=pos*fw,sw=fw*.13;
const ramp=slit.createLinearGradient(u-sw,0,u+sw,.78*sw);
ramp.addColorStop(0,'transparent');
ramp.addColorStop(.23,'rgba(255,221,153,.32)');
ramp.addColorStop(.49,'#fffbed');
ramp.addColorStop(.72,'rgba(255,245,207,.63)');
ramp.addColorStop(1,'transparent');
slit.globalCompositeOperation='copy';slit.drawImage(sun,0,0);
slit.globalCompositeOperation='destination-in';slit.fillStyle=ramp;
slit.fillRect(0,0,fw,fh);
const wide=copper.createLinearGradient(u+80-sw*3.4,102,u+80+sw*3.4,102+2.65*sw);
wide.addColorStop(0,'transparent');wide.addColorStop(.29,'rgba(255,255,255,.25)');
wide.addColorStop(.49,'#fff');wide.addColorStop(.71,'rgba(255,255,255,.29)');wide.addColorStop(1,'transparent');
copper.globalCompositeOperation='copy';copper.drawImage(cover.canvas,0,0);
copper.globalCompositeOperation='destination-in';copper.fillStyle=wide;
copper.fillRect(0,0,cover.canvas.width,cover.canvas.height);
g.save();
g.globalCompositeOperation='screen';g.globalAlpha=gain*(m?.9:.74);
g.drawImage(copper.canvas,fx-80,fy-102);
g.globalCompositeOperation='source-over';g.globalAlpha=gain;g.drawImage(slit.canvas,fx,fy);
g.restore();
}
function binding(f){
const background=day(f.t-1.76),ambient=f.rise*(.40-.24*background);
let glancing=0;
for(const e of f.waves)glancing=max(glancing,pulse(e.s-1.44,.4,.74,1.27));
g.globalAlpha=ambient*(1-.59*glancing)*(1-.31*f.lamp);g.drawImage(dark,fx,fy);
g.globalAlpha=1;
let remaining=1;
for(const s of f.books){
const power=pulse(s,.14,.84,.42);
if(power*remaining>.004)gleam(-.025+1.22*s,power*remaining);
remaining*=1-power;
if(remaining<.004)break;
}
if(glancing&&remaining>.004){
for(const e of f.waves){
const power=pulse(e.s-1.43,.35,.88,.48);
if(power*remaining>.004)gleam(-.11+(e.s-1.43)*1.17,power*remaining*.73);
remaining*=1-power;
if(remaining<.004)break;
}
}
}
function typography(f){
f.type.forEach((v,i)=>{
const a=i<14?black:burnish;
const [x,y,r,b]=i===letters.length?line:letters[i];
g.globalAlpha=v*(m?1:.91);
g.drawImage(a,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
});
g.globalAlpha=1;
}
function draw(t,q=1){
g.drawImage(photo,0,0,w,h);
if(t<=.025&&!events.length){
for(const p of maps)if(p.visible){p.tint.clearRect(0,0,p.width,p.height);p.visible=false;}
return;
}
const f=air(t);
indent(f,q);
water(f,q);
cast(f,q);
for(const billow of drapes)billow(f,q);
binding(f);
typography(f);
}
return {draw,layers,w,h,tap,brush,clear};
}
const hero=document.createElement('div');
hero.id='bhnw';
hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
'<button type="button" class="bhnw-branch" aria-label="창가에서 새벽빛 들이기"></button>'+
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
if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?mobile:pc).spots.window);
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
