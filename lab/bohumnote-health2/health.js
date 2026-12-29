/* 보험노트 | 건강 실사 · 물잔을 지난 아침 햇살 */
(() => {
'use strict';
const section=document.querySelector('section.bfp-hero--image');
if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
const base=new URL('.',document.currentScript.src);
const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"outline":"M1442 211Q1439 203 1452 194Q1461 187 1475 186L1721 162L1723 160L1737 159L1738 161L1752 159.5Q1770 158 1773 175L1843 548Q1844 564 1823 566L1813 567L1812 569L1798 571L1796 569L1537 600Q1527 601 1516 610Z","book":"M1441 210Q1440 203 1450 195Q1462 186 1475 185L1721 161L1722 159L1737 158L1739 160L1755 159Q1776 159 1780 179L1850 545Q1853 556 1846 565Q1839 582 1821 583L1529 618Q1515 620 1514 611Z","mat":"M1377 412L2176 288V484L1414 599C1370 605 1341 543 1335 498C1329 453 1351 415 1377 412Z","glass":"M1903 366C1904 347 2075 347 2076 366L2068 580Q2066 609 1988 610Q1908 609 1905 582Z","liquid":[1988,443,80,113],"curtain":431,"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"line":[711,495,1200,506],"foil":[1523,262,0,295,228,128],"folds":[236,295,545,108],"head":[0,0,420,83],"water":[0,88,148,157]};
const mobile={"w":1122,"h":1192,"outline":"M261 536C260 523 281 517 300 515L599 494L601 492L616 491L618 494L635 493Q654 493 658 513L728.5 947Q730 966 707 969L695 970L693 972L679 975L676 971L371 1002Q353 1005 339 1015Z","book":"M260 536C259 522 281 516 300 514L599 493L600 491L616 490L618 493L636 492Q661 492 666 516L736 943Q738 956 730 966Q723 983 706 986L354 1024Q337 1025 336 1015Z","mat":"M163 759Q656 683 1126 623V856Q655 937 202 995C152 998 118 937 109 868C102 804 130 762 163 759Z","glass":"M810 733C810 707 1011 707 1011 733L1005 979Q1004 1016 910 1016Q816 1016 813 979Z","liquid":[910,822,94,129],"curtain":653,"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"line":[40,442,575,451],"foil":[324,617,0,410,306,167],"folds":[314,410,294,171],"head":[0,0,226,132],"water":[0,137,176,171]};
function compose(c,photo,detail,sample=detail){
const {w,h,ink,letters,parts,line,foil,liquid:[cx,cy,rx,depth],curtain:H}=c;
const m=h>w,[fx,fy,fs,ft,fw,fh]=foil,[ix,iy,iw,ih]=ink;
const {sin,cos,hypot,abs,min,max,ceil,floor,exp,PI,sqrt}=Math;
const clip=(x,a=0,b=1)=>min(b,max(a,x)), ease=x=>(x=clip(x),x*x*(3-2*x));
const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
function surface(width,height,read=false){
const el=document.createElement('canvas');el.width=width;el.height=height;
return el.getContext('2d',read?{willReadFrequently:true}:undefined);
}
const layers=[],g=surface(w,h);
function mount(a,x=0,y=0,W=w,B=h){
const el=a.canvas;
el.style.left=x*100/w+'%';el.style.top=y*100/h+'%';
el.style.width=W*100/w+'%';el.style.height=B*100/h+'%';
layers.push(el);return a;
}
function stamp(s,t,W,B,color){
const a=surface(W,B);a.drawImage(detail,s,t,W,B,0,0,W,B);
if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,B);}
return a.canvas;
}
const black=stamp(0,0,iw,ih,'#000106'),burnish=stamp(0,0,iw,ih,'#421603');
const metal=stamp(fs,ft,fw,fh),glint=surface(fw,fh);
const cover=new Path2D(c.outline),book=new Path2D(c.book),mat=new Path2D(c.mat),glass=new Path2D(c.glass);
const events=[],trail=[];
let prev=null;
function clear(){events.length=trail.length=0;prev=null;}
function hit(x,y){
for(let i=letters.length-1;i>=0;--i)
if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
if(inBox(x,y,line,6))return {kind:'letter',i:20};
if(g.isPointInPath(glass,x,y))return {kind:'glass'};
if(g.isPointInPath(book,x,y))return {kind:'book'};
if(g.isPointInPath(mat,x,y))return {kind:'mat'};
return {kind:y<H||(!m&&x<1235&&y<515)?'curtain':'floor'};
}
function tap(t,x,y){
const e={...hit(x,y),t,x,y};
if(events.length>=30)events.shift();
events.push(e);return e.kind;
}
function brush(t,x,y,touch,down){
const last=down||prev;prev={u:x,v:y,t};
if(!last||!down&&t-last.t>.42)return;
const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
if(l<1.2)return;
const mag=clip(l/max(.017,t-last.t)/1550,.04,1)*(touch?1.45:1);
if(trail.length>=20)trail.shift();
trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
}

const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
const start=n=>6.57*n+.05+(n?(hash(n+31)-.5)*2.74:0);
function air(t){
let k=floor(t/6.57);
if(start(k)>t)k--;else if(start(k+1)<=t)k++;
const a=t-start(k),duration=3.7+hash(k+3)*1.1;
const p=(k?.62+.45*hash(k+42):1)*ease(a/1.14)*(1-ease((a-1.17)/(duration-1.17)));
const phase=t+.61*(k+ease(a/duration));
const f={t,p,phase,dx:0,dy:0,over:0,book:0,flash:0,wool:[],type:[],
rise:ease(t/.74),air:0,fx:w*.58,fy:H*.6,foot:0,x:0,y:0,tilt:0,swirl:0,pulse:0};
for(let n=trail.length-1;n>=0;n--){
const e=trail[n],age=t-e.t;
if(age>1.48){trail.splice(n,1);continue;}
const v=.44*ease(age/.13)*exp(-age*3.64);
f.dx+=v*e.u;f.dy+=v*e.v;
if(abs(e.x-cx)<rx*1.52&&abs(e.y-cy)<depth*1.4)f.over+=v*(e.u+.56*e.v);
}
for(const j of ['dx','dy','over'])f[j]=Math.tanh(f[j]);
for(let n=events.length-1;n>=0;n--){
const e=events[n],age=(t-e.t)/(m?1.14:1),{kind,i,x,y}=e;
if(age<0)continue;
if(age>4.3){events.splice(n,1);continue;}
const held=ease(age/.17)*(1-ease((age-.34)/.82));
if(kind==='letter'&&held)f.type.push([i,held]);
if(kind==='book'&&held>f.book){f.book=held;f.flash=age;}
if(kind==='mat'&&age<1.64&&f.wool.length<2&&!f.wool.some(a=>hypot(a.x-x,a.y-y)<98))
f.wool.push({x,y,p:ease(age/.22)*(1-ease((age-.37)/1.2))});
const gust=ease(age/.34)*(1-ease((age-.44)/2.05));
if(kind==='curtain'&&gust>f.air){f.air=gust;f.fx=x;f.fy=y;}
if(kind==='floor'&&gust>f.foot){f.foot=gust;f.x=x;f.y=y;}
if(kind==='glass'){
const time=t-e.t;
const amp=ease(time/.125)*exp(-.88*age)*(1-ease((age-2.68)/1.42));
const u=(x>cx+7?-1:1)*time;
f.tilt+=amp*sin(u*5.58);
f.swirl+=amp*cos(time*6.54-.48);
f.pulse+=amp;
}
}
f.tilt=Math.tanh(1.3*f.tilt);
f.swirl=Math.tanh(1.36*f.swirl);
f.pulse=Math.tanh(1.54*f.pulse);
f.lift=.48*sin(phase*1.32)+.39*sin(.83*t+.5)+.28*sin(.489*t-1.12)+p*.76;
f.draft=f.lift+.66*f.dx+.28*f.dy;
return f;
}

const curtains=(()=>{
const [s,t,W,B]=c.folds,cloth=mount(surface(W,B,true),0,0,w,H);
const front=mount(surface(w,h)),cut=surface(w,H);
const edge=cut.createLinearGradient(0,H-52,0,H);
edge.addColorStop(0,'black');edge.addColorStop(1,'transparent');
cut.fillStyle=edge;cut.fillRect(0,0,w,H);
cut.globalCompositeOperation='destination-out';
cut.fillStyle='#000';cut.lineWidth=2;
for(const p of [book,mat]){cut.fill(p);cut.stroke(p);}
for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[0,0]])cut.drawImage(black,ix+dx,iy+dy);
front.drawImage(photo,0,0);
front.globalCompositeOperation='destination-out';front.drawImage(cut.canvas,0,0);
const rgba=cloth.createImageData(W,B),out=rgba.data;
cloth.drawImage(sample,...(sample===detail?c.folds:c.head),0,0,W,B);
const rgb=cloth.getImageData(0,0,W,B).data;
const move=new Float32Array(W*4),d0=new Float32Array(W*4);
const uScale=W/w,vScale=B/H;
function row(f,y){
const b=y/B,amp=.51+.54*sin(2.43*b),time=f.phase-.57*b;
const press=(m?100:78)*f.air;
for(let j=0;j<W+4;j+=4){
const x=j/uScale,y0=y/vScale;
const peak=(x-f.fx)/(m?241:298),v=(y0-f.fy)/462;
const drag=press/(1+peak*peak+v*v);
const r=.48*sin(time*1.39+x*.009)+.31*sin(.0147*x-.74*time-2*b)+.36*sin(.83*time-.006*x);
const sway=(m?23:17)*f.draft+(m?24:15)*r*(.9+f.p*.47);
const d=amp*sway+drag*(f.fx>w*.53?-1:1)*(.73+.27*cos(4*b-2.6));
const green=ease((x-w*.46)/(.38*w))*(.71+.29*cos(x*.026));
const leaf=green*(4.5+4*f.p+drag*.12);
const u=leaf*sin(x*.016+time*1.5+4*b);
const lift=leaf*sin(x*.013-time*1.71+b*8)+.13*abs(d)*b;
const shade=(4.6*f.draft+drag*.38+f.p*4)*(.58*sin(x*.039-d*.022+2*b)+.56*cos(x*.021-1.3*b-d*.017)-.38);
const n=min(j,W-1)*4;
move[n]=(d+u)*uScale;
move[n+1]=(lift+f.dy*13)*vScale;
move[n+2]=shade;
}
}
return (f,q)=>{
cloth.canvas.style.opacity=String(max(f.rise,f.air));
const step=q<.7?14:8;
let ptr=0;row(f,0);
for(let y=0;y<B;y+=step){
d0.set(move);
row(f,y+step);
for(let j=y;j<min(B,y+step);j++){
const dy=(j-y)/step;
for(let x=0;x<W;x+=4){
const a=x*4,b=min(W-1,x+4)*4;
let dx=d0[a]+dy*(move[a]-d0[a]),v=d0[a+1]+dy*(move[a+1]-d0[a+1]);
let lum=d0[a+2]+dy*(move[a+2]-d0[a+2]);
const du=(d0[b]+dy*(move[b]-d0[b])-dx)*.25;
const dv=(d0[b+1]+dy*(move[b+1]-d0[b+1])-v)*.25;
const dl=(d0[b+2]+dy*(move[b+2]-d0[b+2])-lum)*.25;
for(let i=x;i<min(x+4,W);i++,dx+=du,v+=dv,lum+=dl,ptr+=4){
let X=i-dx,Y=j+v;
X=X<0?-X:X>W-1?2*(W-1)-X:X;
Y=clip(abs(Y),0,B-1.001);
const xx=X|0,yy=Y|0,o=4*(yy*W+xx),p=o+4*W;
const s=X-xx,l=Y-yy,tl=(1-s)*(1-l),tr=s*(1-l),bl=(1-s)*l,br=s*l;
out[ptr]=tl*rgb[o]+tr*rgb[o+4]+bl*rgb[p]+br*rgb[p+4]+lum*.93;
out[ptr+1]=tl*rgb[o+1]+tr*rgb[o+5]+bl*rgb[p+1]+br*rgb[p+5]+lum;
out[ptr+2]=tl*rgb[o+2]+tr*rgb[o+6]+bl*rgb[p+2]+br*rgb[p+6]+lum*1.08;
out[ptr+3]=255;
}
}
}
}
cloth.putImageData(rgba,0,0);
};
})();

const sunlight=(()=>{
const Y=H-24,D=h-Y,W=m?150:250,B=m?81:51;
const a=mount(surface(W,B),0,Y,w,D),mask=surface(W,B);
mask.scale(W/w,B/D);mask.translate(0,-Y);mask.lineWidth=22;
for(const p of [mat,glass,book]){mask.fill(p);mask.stroke(p);}
const stop=mask.getImageData(0,0,W,B).data;
const frame=a.createImageData(W,B),out=frame.data,grid=[];
for(let j=0;j<B;j++)for(let i=0;i<W;i++){
const x=(i+.5)*w/W,y=Y+(j+.5)*D/B,o=4*(j*W+i);
if(stop[o+3]||!m&&x<1235&&y<516)continue;
const z=m?(y-650):y-440;
const border=m?1:ease((y-516)/61)+ease((x-1235)/80);
let near=1;
for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)if(stop[o+4*(a*W+b)+3])near=min(near,ease((hypot(a,b)-1)/4));
const weight=near*min(1,border)*ease((y-Y-8)/54)*(m?1:.37+.63*ease(x/1024));
const u=z+(m?.258:.144)*x;
grid.push(o,weight,x,y,u);
}
const field=new Float32Array(grid);
const gap=x=>1/(1+x*x);
return f=>{
const t=f.phase;
const pressure=f.foot,carry=f.draft+.5*f.air;
const u0=f.y-(m?650:440)+(m?.258:.144)*f.x;
const delta=(m?24:18)*carry+14*f.dy;
const gust=(m?1.17:.92)*pressure;
for(let i=0;i<field.length;i+=5){
const k=field[i],x=field[i+2],y=field[i+3],u=field[i+4];
const fold=sin(.007*x-.93*t+.003*y)*.49+carry*.7+sin(.89*t+.009*x)*.32;
const edge=u+delta*.64+13*fold;
const A=gap((edge-(m?90:187)-x*.09)/16);
const B=gap((edge-(m?224:283)+.063*x)/(m?31:21));
const C=gap((edge-(m?477:390)-.062*x)/(m?38:21));
const D=gap((edge-(m?525:426)-.082*x)/(m?22:32));
const swing=(A+.95*B+1.31*C-.9*D)*fold;
const kx=(x-f.x)/(m?361:508);
const v=(u-u0-.03*(x-f.x)+pressure*20)/(m?30:24);
const strip=gust*(gap(v-1.94)-1.04*gap(v+.67)+.36*gap(v+3.66))*gap(kx);
const l=field[i+1]*max(f.rise,f.foot)*(swing*.16+.027*fold+strip*.49);
const up=l>0;
out[k]=up?255:92;out[k+1]=up?241:61;out[k+2]=up?215:37;
out[k+3]=min(170,abs(l)*(up?414:174));
}
a.putImageData(frame,0,0);
};
})();

function state(f){
const t=f.phase;
f.roll=(.71*sin(t*2.37)+.46*sin(3.61*t+.6))*(.81+.52*f.p)+f.over*3.67;
f.chop=.6*cos(2.26*t+.7)+.4*sin(3.75*t+.9);
f.angle=f.roll*(m?2.8:2.15)+f.tilt*(m?33:24);
f.bow=f.chop*1.4+(m?11:8)*f.swirl;
}
const water=(()=>{
const r0=rx+(m?4:2),W=2*r0,B=depth+61,x0=cx-r0,y0=cy-50;
const pane=mount(surface(W,B,true),x0,y0,W,B);
const frame=pane.createImageData(W,B),d=frame.data;
if(sample===detail)pane.drawImage(photo,x0,y0,W,B,0,0,W,B);
else pane.drawImage(sample,...c.water,0,0,W,B);
const src=pane.getImageData(0,0,W,B).data;
const columns=new Float32Array(5*W),rows=[];
for(let j=0;j<B;j++){
const y=j-50;
const edge=ease(j/46)*ease((B-j-1)/33),b=max(0,min(1,(y-7)/(depth-12)));
rows.push([edge,sin(b*PI),y,ease((y+38)/46)*ease((depth-y+8)/30)]);
}
return (f,q)=>{
state(f);
pane.canvas.style.opacity=String(max(f.rise,ease(f.pulse/.59)));
const {angle,bow,phase:t,pulse,tilt,swirl}=f;
const slosh=.78+.65*f.p+pulse*(m?5.9:4.9);
for(let x=0;x<W;x++){
const u=(x+.5)/r0-1,z=x*5;
const wall=ease((1-abs(u))/.045),bend=ease((1-abs(u))/.37);
const a=sin(u*4.71+2.76*t+swirl*1.9),b=cos(u*6.57-3.59*t+tilt*2.3);
const lobes=1-u*u;
const wave=.88*a+.45*b;
columns[z]=(angle*u*(1-.25*u*u)+bow*(lobes-.58)+wave*slosh*.82);
columns[z+1]=bend*((tilt*8+swirl*16)+(wave+f.roll)*1.75+slosh*b*1.25);
columns[z+2]=bend*(.56*a-.42*b+u*.4)*slosh*2.67;
columns[z+3]=wall;
columns[z+4]=(a*.65+b*.35)*slosh;
}
const stride=W*4;
for(let j=0,k=0;j<B;j++){
const [fade,mid,y,active]=rows[j];
const depthShift=sin(y*.081-2.1*t)*.57;
for(let x=0,z=0;x<W;x++,k+=4,z+=5){
const shift=columns[z],v=y-shift;
const V=clip(j-fade*shift*(1-mid*.48)-mid*columns[z+1],0,B-1.001);
const U=clip(x-mid*columns[z+2],0,W-1.001);
const i=U|0,b=V|0,u=U-i,l=V-b,o=b*stride+i*4,r=o+stride;
const a0=(1-u)*(1-l),a1=u*(1-l),b0=(1-u)*l,b1=u*l;
const light=columns[z+4];
const crest=1/(1+v*v*.004);
const caustic=active*(light*(mid*5.5+crest*12.9)+mid*depthShift*slosh*3+tilt*v*.12);
d[k]=src[o]*a0+src[o+4]*a1+src[r]*b0+src[r+4]*b1+caustic;
d[k+1]=src[o+1]*a0+src[o+5]*a1+src[r+1]*b0+src[r+5]*b1+caustic*.95;
d[k+2]=src[o+2]*a0+src[o+6]*a1+src[r+2]*b0+src[r+6]*b1+caustic*.84;
d[k+3]=255*columns[z+3]*active;
}
}
pane.putImageData(frame,0,0);
};
})();

const caustics=(()=>{
const [L,T,W,B,foot]=m?[504,986,234,103,1014]:[1644,584,207,70,609];
const a=mount(surface(W,B),L,T,W*2,B*2);
const frame=a.createImageData(W,B),d=frame.data;
const energy=new Float32Array(W*B),tmp=new Float32Array(W*B);
const highlights=new Float32Array(W*B),mask=[],bound=m?383:298;
const plate=surface(W,B,true);
plate.drawImage(photo,L,T,2*W,2*B,0,0,W,B);
let captured;
if(sample===detail)captured=plate.getImageData(0,0,W,B).data;
for(let j=2;j<B-2;j++)for(let i=2;i<W-2;i++){
const x=L+i*2,y=T+j*2,dist=cx-x,z=dist/bound;
const b=y-foot,base=foot-16*min(1,(dist/rx)**2);
const v=b-(m?.307:.288)*dist+8;
const fence=m?1041-.106*(x-344):637-.112*(x-1519);
const g=ease((y-base-1)/11)*ease((dist+42)/91)*ease((1.1-z)/.62)*ease((y-fence)/30);
const span=(m?23:17)+.124*dist;
const width=ease(1.62-abs(v)/max(12,span));
const e=g*width*ease(j/11)*ease((B-j-2)/16);
if(e<.001)continue;
const pos=j*W+i,k=pos*4;
const into=b-dist*(m?-.04:.01);
const upper=m?b-(-27+.46*(dist-83)):b-(-19+.36*(dist-74));
const lower=(m?.69:.58)*(dist+79)-20-b;
if(captured){
const fall=ease(upper/19)*ease(lower/27)*ease((into-1)/16);
const light=.32*captured[k]+.55*captured[k+1]+.13*captured[k+2];
highlights[pos]=fall*clip((light-(m?192:183)+.03*(147-dist))/49)*e;
}
mask.push(pos,e,ease(z*1.16),i,j);
}
const lut=new Float32Array(mask);
const waves=[
[.036,.263, .91,1.42,1.52,2.57],
[-.117,.098,-1.27,2.86,-4.81,1.22],
[.139,.172,-.81,.13,2.89,1.24],
[.026,.469,1.67,4.81,.44,1.04],
[-.199,.236,1.23,1.95,-1.92,.73],
[.21,.37,-1.37,3.26,1.79,.79],
[-.081,.421,-1.63,1.19,-.64,.87],
[.249,-.036,1.53,3.0,1.62,-.1],
[.32,.256,1.92,2.26,1.29,.32],
[.032,-.616,1.7,.52,.12,-.62],
[-.241,.54,2.24,5.1,-.53,.32],
[.464,.144,2.42,5.7,.49,.08]
];
const pitch=3,cols=ceil((W+44)/pitch)+2,rows=ceil((B+28)/pitch)+2;
const count=waves.length*2,cs=new Float32Array(count),sn=new Float32Array(count);
const nodes=new Float32Array(cols*rows*count);
const ux=new Float32Array(rows*cols),uy=new Float32Array(rows*cols);
for(let j=0,k=0;j<rows;j++)for(let i=0;i<cols;i++){
const x=i*pitch-22,y=j*pitch-14;
const u=(x-W*.75),z=.92+.44*clip(1-x/W);
for(const [dx,dy,,p] of waves){
const phase=dx*(u+.001*u*u)+dy*((y-18+.176*u)/z+u*.023)+p;
nodes[k++]=sin(phase);nodes[k++]=cos(phase);
}
}
return (f,q)=>{
const t=f.phase,p=f.pulse,s=f.swirl,r=f.tilt;
const kick=p*(m?1.34:1);
const bend=1+.071*f.p+.23*kick;
const offsetX=2.6*f.roll+(m?22:17)*r+4*s;
const offsetY=1.5*f.chop+(m?10:7)*s-3*r;
let n=0;
for(const [kx,ky,rate,,ax,ay] of waves){
const soft=1/(1+(hypot(kx,ky)/.3)**4),dx=ax*soft,dy=ay*soft;
const tick=t*rate+(.69*s+.58*r)*rate;
const c=cos(tick),v=sin(tick);
cs[n]=c*dx;sn[n++]=c*dy;
cs[n]=v*dx;sn[n++]=v*dy;
}
for(let i=0,l=0;i<ux.length;i++){
let u=0,v=0;
for(let k=0;k<count;k++){const z=nodes[l++];u+=z*cs[k];v+=z*sn[k];}
ux[i]=u*bend;uy[i]=(v-u*.17)*bend;
}
energy.fill(0);
const div=q<.7?3:4,inc=pitch/div;
for(let j=0;j<rows-1;j++)for(let b=0;b<div;b++){
const l=b/div,y=j*pitch-14+b*inc+offsetY;
let id=j*cols;
let x0=ux[id]+l*(ux[id+cols]-ux[id]),y0=uy[id]+l*(uy[id+cols]-uy[id]);
for(let i=0;i<cols-1;i++){
id++;
const x1=ux[id]+l*(ux[id+cols]-ux[id]),y1=uy[id]+l*(uy[id+cols]-uy[id]);
const dx=inc+(x1-x0)/div,dy=(y1-y0)/div;
let X=i*pitch-22+x0+offsetX,Y=y+y0;
for(let k=0;k<div;k++,X+=dx,Y+=dy){
if(X<0||X>=W-1||Y<0||Y>=B-1)continue;
const u=X|0,v=Y|0,h=X-u,l=Y-v,z=v*W+u;
energy[z]+=(1-h)*(1-l);energy[z+1]+=h*(1-l);
energy[z+W]+=(1-h)*l;energy[z+W+1]+=h*l;
}
x0=x1;y0=y1;
}
}
for(let i=2;i<energy.length-2;i++)tmp[i]=.0625*(energy[i-2]+energy[i+2]+4*(energy[i-1]+energy[i+1])+6*energy[i]);
for(let k=0;k<lut.length;k+=5){
const i=lut[k],fade=lut[k+1],far=lut[k+2],z=i*4;
const blur=(tmp[i-2*W]+tmp[i+2*W]+4*(tmp[i-W]+tmp[i+W])+6*tmp[i])*.0625;
const fine=energy[i]*.06+tmp[i]*.24+blur*.70;
const density=(fine+(blur-fine)*far)*inc*inc;
const X=lut[k+3],Y=lut[k+4],a0=(X+22)/pitch,b0=(Y+14)/pitch;
const j=(b0|0)*cols+(a0|0),n=j+cols,wx=a0-(a0|0),wy=b0-(b0|0);
const tl=(1-wx)*(1-wy),tr=wx*(1-wy),bl=(1-wx)*wy,br=wx*wy;
const u=clip(X-offsetX*.74-(ux[j]*tl+ux[j+1]*tr+ux[n]*bl+ux[n+1]*br)*.72,0,W-1.001);
const v=clip(Y-offsetY*.8-(uy[j]*tl+uy[j+1]*tr+uy[n]*bl+uy[n+1]*br)*.97,0,B-1.001);
const x0=u|0,y0=v|0,h=u-x0,b=v-y0,o=y0*W+x0;
const l=(1-b)*((1-h)*highlights[o]+h*highlights[o+1])+b*((1-h)*highlights[o+W]+h*highlights[o+W+1]);
const radiance=(density-1.04)*(.95+f.p*.17+kick*.94)+1.13*l-1.1*highlights[i];
const up=radiance>0,heat=clip((radiance-.4)*.54);
d[z]=up?255:109;d[z+1]=up?227+24*heat:75;d[z+2]=up?179+53*heat:42;
d[z+3]=min(1,fade*(1+.32*kick))*max(f.rise,ease(p/.56))*(1-.29*far)*(up?150*radiance/(.85+radiance):min(110,-radiance*90));
}
a.putImageData(frame,0,0);
};
})();

const touch=(()=>{
const [l,t,W,H,slope,bw]=m?[257,487,478,533,.158,394]:[1437,154,413,461,.18,329];
const binding=surface(W,H);
binding.translate(-l,-t);binding.clip(cover);binding.drawImage(photo,0,0);
const page=g.createLinearGradient(l,t,l+W,t-.16*W);
for(const [u,col] of [[0,'#493023'],[.53,'#876b4a'],[.88,'#c9ad81'],[1,'#f6e4c7']])page.addColorStop(u,col);
function open({book:p,flash}){
const v=-p*(m?15:9)/bw,u=.32*v;
const [X,Y,L]=m?[678,972,17]:[1797,570,15],d=-v*(X-l-7-slope*(Y-t-43));
g.save();g.clip(cover);g.fillStyle=page;g.fillRect(l,t,W,H);
const edge=g.createLinearGradient(X,Y-d-7,X+.105*(d+7),Y);
edge.addColorStop(0,'#30180100');edge.addColorStop(7/(d+7),'#30180191');edge.addColorStop(1,'#41281200');
g.fillStyle=edge;g.fillRect(l,t,W,H);
g.transform(1,-.11,.32,1,X-.32*d-1,Y-d-3);
g.drawImage(photo,X,Y-5,L,3,0,0,L,d+6);g.restore();
g.save();g.translate(l+7,t+43);g.transform(1+u,v,-slope*u,1-slope*v,0,0);g.translate(-l-7,-t-43);
g.drawImage(binding.canvas,l,t);
g.globalCompositeOperation='lighter';g.globalAlpha=p*(m?.3:.22);
g.drawImage(binding.canvas,l,t);
const x=fw*(1.2-1.6*ease(flash/.79));
const gold=glint.createLinearGradient(x-fw*.29,0,x+fw*.18,.35*fh);
for(const [d,col] of [[0,'#ad702c'],[.23,'#efb957'],[.51,'#fffef4'],[.69,'#fff4bd'],[1,'#995821']])gold.addColorStop(d,col);
glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
glint.globalCompositeOperation='source-in';glint.fillStyle=gold;glint.fillRect(0,0,fw,fh);
g.globalCompositeOperation='source-over';g.globalAlpha=p*(m?.97:.87);g.drawImage(glint.canvas,fx,fy);
g.restore();
}

const R=m?154:120,B=m?122:97,A=2*R,D=3*B;
const out=surface(A,D),frame=out.createImageData(A,D),dst=frame.data;
const center=x=>m?879-.145*(x-178):506-.155*(x-1388);
const memory=new Map();
function sample(x,y){
const key=x+' '+y;
if(memory.has(key))return memory.get(key);
const left=x-R,mid=Math.round(center(x)),top=mid-Math.round(1.7*B);
const z=clip((y-mid)/B,-.6,.45),depth=(m?53:34)*(1+.17*z);
const pad=surface(A,D,true);
pad.save();pad.translate(-left,-top);
pad.fillStyle='#444';pad.fillRect(left,top,A,D);
for(let i=9;i>0;i--){
pad.lineWidth=i*4;pad.strokeStyle='rgb('+(172-11*i)+',0,0)';pad.stroke(mat);
}
pad.fillStyle='#fff';pad.fill(mat);pad.strokeStyle=pad.fillStyle='#000';
pad.lineWidth=3;pad.fill(book);pad.stroke(book);pad.fill(glass);pad.stroke(glass);pad.restore();
const mask=pad.getImageData(0,0,A,D).data;
pad.clearRect(0,0,A,D);pad.drawImage(photo,-left,-top);
let data,edge;
try{data=pad.getImageData(0,0,A,D).data;}catch{
edge=surface(A,D);
for(let i=0;i<mask.length;i+=4)dst[i+3]=(mask[i]-68)*3;
edge.putImageData(frame,0,0);
pad.clearRect(0,0,A,D);pad.translate(-left,-top);
pad.clip(new Path2D('M0 0H'+w+'V'+h+'H0Z '+c.book+' '+c.glass),'evenodd');
pad.drawImage(photo,0,0);
}
const coords=new Float32Array(A*D*3),indices=[],strips=[];
for(let a=0;a<A;a++){
const u=a/R-1,load=(1-u*u)**2.3,cy=center(left+a)-top;
const gap=x<(m?380:1590)?(m?291:1475)-left-a:left+a-(m?693:1813);
const s=depth*load*ease(gap/(m?62:49));
if(!data){
const col=surface(1,D);col.drawImage(pad.canvas,a,0,1,D,0,0,1,D);
strips.push({col:col.canvas,a,cy,s});continue;
}
if(s<.03)continue;
for(let b=2;b<D-1;b++){
const v=(b-cy)/B;
if(v<-1.39||v>.95)continue;
const i=b*A+a,j=i*3;
if(mask[i*4]<62)continue;
const d=v-z+.075*u;
const pressure=min(b-1,s*ease((.94-v)/1.02)*(.79+.19*exp(-4*d*d)))*
ease((v+1.39)/.32)*ease((left+a-(m?75:1305))/25);
coords[j]=-pressure*(x<(m?380:1590)?.17:0);
coords[j+1]=-pressure;
coords[j+2]=load*(.17-.62*u+.48*d)*exp(-2.7*d*d);
indices.push(i);
}
}
const patch={left,top,data,mask,strips,edge,coords,idx:new Int32Array(indices)};
if(memory.size>=3)memory.delete(memory.keys().next().value);
memory.set(key,patch);return patch;
}
function press({x,y,p}){
const {left,top,data,mask,strips,edge:fade,coords,idx}=sample(Math.round(x),Math.round(y));
if(!data){
out.clearRect(0,0,A,D);
for(const {col,a,cy,s} of strips){
const foot=cy+B,dy=p*s*1.29;
out.drawImage(col,0,0,1,foot,a,dy,1,foot-dy);
}
out.globalCompositeOperation='destination-in';out.drawImage(fade.canvas,0,0);
out.globalCompositeOperation='source-over';g.drawImage(out.canvas,left,top);return;
}
dst.fill(0);
const stride=A*4;
for(let n=0;n<idx.length;n++){
const i=idx[n],k=i*3,o=i*4;
const dx=coords[k]*p,dy=coords[k+1]*p,a=floor(dx),b=floor(dy),u=dx-a,v=dy-b;
const j=o+4*a+b*stride,M=mask[j],edge=max(M,mask[o]);
if(edge<=68||M<62||mask[j+4]<62||mask[j+stride]<62||mask[j+stride+4]<62||
!data[j+3])continue;
const t=(1-u)*(1-v),s=u*(1-v),r=(1-u)*v,q=u*v;
const light=M>170?1-p*coords[k+2]:1;
for(let c=0;c<3;c++){
const z=j+c;
dst[o+c]=light*(t*data[z]+s*data[z+4]+r*data[z+stride]+q*data[z+stride+4]);
}
dst[o+3]=(edge-68)*3;
}
out.putImageData(frame,0,0);g.drawImage(out.canvas,left,top);
}
let previous=[],raised=false;
return f=>{
if(raised)g.clearRect(l,t-19,W,H+19);
for(const {x,y} of previous)g.clearRect(Math.round(x)-R,Math.round(center(Math.round(x)))-Math.round(1.7*B),A,D);
for(const e of f.wool)if(e.p)press(e);
if(f.book>0)open(f);
previous=f.wool;raised=f.book>0;
};
})();

mount(g);
let printed=false;
function typography(f){
if(!printed&&!f.type.length)return;
if(printed)g.clearRect(ix,iy,iw,ih);
for(const [i,v] of f.type){
const dye=i<14?black:burnish;
g.globalAlpha=v*(m?.99:.89);
for(const [x,y,r,b] of (parts[i]||[i===20?line:letters[i]]))
g.drawImage(dye,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
}
g.globalAlpha=1;printed=!!f.type.length;
}
function draw(t,q=1){
const f=air(t);
curtains(f,q);
sunlight(f,q);
water(f,q);
caustics(f,q);
touch(f);
typography(f);
}
return {draw,layers,w,h,tap,brush,clear};
}
async function samplingImage(photo,small){
if(base.protocol!=='file:')return photo;
const probe=document.createElement('canvas').getContext('2d');
probe.drawImage(photo,0,0,1,1);
try{probe.getImageData(0,0,1,1);return photo;}
catch{
const preview=new Image();
preview.src='data:image/webp;base64,'+(small?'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':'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');
try{await preview.decode();return preview;}catch{return photo;}
}
}
const hero=document.createElement('div');
hero.id='bhnw';
hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
'<button type="button" class="bhnw-branch" aria-label="물잔에 잔물결 일으키기"></button>'+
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
const sample=await samplingImage(plates[1],small);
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
if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[909,851]:[1988,469]));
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
