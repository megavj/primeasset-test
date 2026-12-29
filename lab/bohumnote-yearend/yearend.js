/* 보험노트 | 연말정산 · 호두나무 주판과 서류 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

  const pc={"w":2172,"h":724,"abacus":[1000,518,0.947,-7.6],"papers":[1844,283,1.115,5],"ink":[94,74,1098,323],"underline":[660,315,1083,323],"letters":[[95,77,184,159],[188,74,271,168],[280,75,369,168],[396,75,476,168],[485,76,574,168],[577,75,670,168],[670,82,756,158],[762,138,784,172],[97,204,184,297],[183,204,266,296],[273,204,352,297],[383,204,458,297],[469,204,548,297],[554,205,637,297],[658,204,739,297],[743,204,823,297],[828,204,913,296],[918,206,990,297],[1000,206,1082,297],[1079,274,1097,292]],"glyphs":[[94,74,187,159],[185,74,271,171],[278,74,373,171],[394,74,479,172],[482,75,577,172],[575,74,673,171],[668,79,759,161],[759,134,786,175],[94,201,187,301],[181,201,269,300],[270,201,354,301],[379,202,462,301],[466,201,552,300],[552,202,640,300],[655,202,741,300],[740,202,826,300],[827,201,916,300],[915,203,993,300],[997,203,1085,301],[1076,270,1098,295],[657,311,1085,323]],"book":[1303,188,1829,662],"stamp":[1477,284,1696,395],"spine":[1491,188,1808,205,1825,224,1826,265,1730,618,1691,656,1653,662,1319,618,1302,599,1308,566,1450,201],"bookPad":126,"pen":[338,451,703,610],"tip":[340,608,681,472],"penPad":62,"sprites":{"bookShadow":[0,0,778,726],"book":[786,0,526,474],"abFrame":[0,734,750,455],"ppPaper":[758,734,352,336],"ppSlipB":[1118,734,118,303],"penShadow":[0,1197,489,283],"ppSlipA":[497,1197,115,270],"ppCast":[620,1197,180,180],"ppFoot":[808,1197,180,180],"ppClip":[996,1197,252,168],"ppHeel":[1256,1197,252,168],"pen":[0,1488,365,159],"ppMetalShadow":[373,1488,168,112],"stamp":[549,1488,219,111],"ch8":[776,1488,93,100],"ch10":[877,1488,84,100],"ch9":[969,1488,88,99],"ch11":[1065,1488,83,99],"ch12":[1156,1488,86,99],"ch16":[1250,1488,89,99],"ch3":[1347,1488,85,98],"ch13":[1440,1488,88,98],"ch14":[0,1655,86,98],"ch15":[94,1655,86,98],"ch18":[188,1655,88,98],"ch1":[284,1655,86,97],"ch2":[378,1655,95,97],"ch4":[481,1655,95,97],"ch5":[584,1655,98,97],"ch17":[690,1655,78,97],"ppTab":[776,1655,121,88],"ch0":[905,1655,93,85],"ch6":[1006,1655,91,82],"abCast":[1105,1655,84,62],"abWood0":[1197,1655,84,45],"abWood1":[1289,1655,84,45],"abWood2":[1381,1655,84,45],"abWood3":[0,1761,84,45],"abWood4":[92,1761,84,45],"abWood5":[184,1761,84,45],"abWood6":[276,1761,84,45],"ch7":[368,1761,27,41],"ch19":[403,1761,22,25],"ch20":[433,1761,428,12]}};
  const mobile={"w":1122,"h":1402,"abacus":[640,1170,1.036,-8.5],"papers":[825,680,1.005,6],"ink":[66,51,803,453],"underline":[67,444,600,452],"letters":[[68,56,167,144],[172,51,263,154],[270,53,365,154],[390,53,477,155],[485,55,579,155],[583,53,681,155],[681,62,772,143],[778,121,802,160],[72,186,168,288],[167,186,259,287],[267,187,355,288],[389,187,473,288],[486,187,574,288],[580,188,674,287],[68,319,166,424],[170,320,268,425],[275,318,377,424],[382,320,468,425],[482,320,579,425],[579,398,602,421]],"glyphs":[[68,56,168,145],[171,51,263,154],[270,52,366,154],[389,53,477,155],[485,55,580,155],[583,53,681,155],[681,62,772,143],[777,121,803,160],[72,186,169,289],[166,186,260,287],[266,186,355,289],[388,186,474,289],[485,186,574,289],[580,188,675,288],[67,318,166,425],[169,319,269,426],[275,317,377,425],[381,319,468,426],[481,319,580,426],[578,398,602,422],[66,444,601,453]],"book":[53,525,601,1019],"stamp":[235,625,462,740],"spine":[249,525,580,543,596,562,598,605,498,973,457,1012,417,1019,70,973,52,953,59,919,206,538],"bookPad":126,"pen":[79,1069,333,1270],"tip":[80,1268,319,1084],"penPad":62,"sprites":{"bookShadow":[0,0,800,746],"book":[808,0,548,494],"abFrame":[0,754,750,455],"ppPaper":[758,754,352,336],"penShadow":[1118,754,378,325],"ppSlipB":[0,1217,118,303],"ppSlipA":[126,1217,115,270],"pen":[249,1217,254,201],"ppCast":[511,1217,180,180],"ppFoot":[699,1217,180,180],"ppClip":[887,1217,252,168],"ppHeel":[1147,1217,252,168],"stamp":[0,1528,227,115],"ppMetalShadow":[235,1528,168,112],"ch16":[411,1528,102,108],"ch14":[521,1528,99,107],"ch15":[628,1528,100,107],"ch17":[736,1528,87,107],"ch18":[831,1528,99,107],"ch1":[938,1528,92,103],"ch8":[1038,1528,97,103],"ch10":[1143,1528,89,103],"ch11":[1240,1528,86,103],"ch12":[1334,1528,89,103],"ch2":[1431,1528,96,102],"ch3":[0,1651,88,102],"ch5":[96,1651,98,102],"ch9":[202,1651,94,101],"ch4":[304,1651,95,100],"ch13":[407,1651,95,100],"ch0":[510,1651,100,89],"ppTab":[618,1651,121,88],"ch6":[747,1651,91,81],"abCast":[846,1651,84,62],"abWood0":[938,1651,84,45],"abWood1":[1030,1651,84,45],"abWood2":[1122,1651,84,45],"abWood3":[1214,1651,84,45],"abWood4":[1306,1651,84,45],"abWood5":[1398,1651,84,45],"abWood6":[0,1761,84,45],"ch7":[92,1761,26,39],"ch19":[126,1761,24,24],"ch20":[158,1761,535,9]}};
  const {min,max,abs,sin,cos,exp,sqrt,PI,floor,hypot}=Math;
  const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x));
  const mod=(n,d)=>n-d*floor(n/d), pct=x=>100*x+'%';
  function surface(w,h) {
    const c=document.createElement('canvas');
    c.width=Math.ceil(w); c.height=Math.ceil(h);
    const g=c.getContext('2d');
    if (!g) throw Error('Canvas 2D unavailable');
    return g;
  }
  function ramp(p,stops) {
    for (const [at,color] of stops) p.addColorStop(at,color);
    return p;
  }
  function glow(stops,side=64) {
    const g=surface(side,side), r=side*.5;
    g.fillStyle=ramp(g.createRadialGradient(r,r,0,r,r,r),stops);
    g.fillRect(0,0,side,side);
    return g.canvas;
  }
  function spot(g,img,x,y,rx,ry,opacity) {
    if (opacity<=.001) return;
    g.globalAlpha=min(1,opacity);
    g.drawImage(img,x-rx,y-ry,rx*2,ry*2);
    g.globalAlpha=1;
  }
  function segment(x,y,x1,y1,x2,y2) {
    const u=x2-x1,v=y2-y1,l=clamp(((x-x1)*u+(y-y1)*v)/(u*u+v*v));
    return hypot(x-x1-l*u,y-y1-l*v);
  }
  function inside(x,y,polygon) {
    let yes=false;
    for (let i=0,j=polygon.length-2;i<polygon.length;j=i,i+=2) {
      const a=polygon[i],b=polygon[i+1],c=polygon[j],d=polygon[j+1];
      if ((b>y)!==(d>y) && x<(c-a)*(y-b)/(d-b)+a) yes=!yes;
    }
    return yes;
  }



  // Coordinates are in the plane of the desk with the origin at the hinge.
  // Each piece turns about the bite. Its free edges and cast shadow are
  // computed separately, keeping the pinched ends joined in strong gusts.
  function makePapers(sprite,m) {
    const sx=-.212,sy=.036,cx=278,cy=54;
    const leaves=[
      [-180,-4,357,338,-.091],[-181,-7,354,335,.081],
      [-175,-10,357,334,-.031],[-173,-12,346,329,.039],
      [-69,-10,113,270,.063],[-1,-11,118,303,-.152]
    ];
    const glow=surface(252,168);
    const beat=(age,start,rise,fall)=>ease((age-start)/rise)*ease((start+rise+fall-age)/fall);
    // Keep the last painted angles and curled lengths for a second touch.
    const angles=new Float32Array(6),reach=new Float32Array(6);
    let painted=-Infinity,offset=0;
    // Interpolate back from the sheared tabletop to an individual unrotated page.
    function identify(x,y,spread,fresh=false) {
      if(x>213&&x<351&&y>40&&y<103||x>245&&x<316&&y>0&&y<49)return 6;
      const a=x-cx,b=y-cy-(fresh?offset:0),u=(a-sx*b)/(1-sx*sy),v=(b-sy*a)/(1-sx*sy);
      for(let i=5;i>=0;--i) {
        const [l,r,w,h,f]=leaves[i],theta=fresh?angles[i]:f*(i>3?.67+spread*.48:spread);
        const X=u*cos(theta)+v*sin(theta)-l,Y=v*cos(theta)-u*sin(theta)-r;
        const tab=!i&&X<w+46&&Y>64&&Y<264;
        if(X>=-4&&(X<w+4||tab)&&Y>=-4&&Y<(fresh?reach[i]+10:h+(i>3?-16:5)))return i;
      }
      return -1;
    }
    function fan(t) {
      return .22+(.44+.39*cos(1.66*t-.14)+.08*cos(t*.89))*(.93+.22*sin(t*.71));
    }
    function pick(x,y,t){return identify(x,y,fan(t),painted===t);}
    function hit(x,y,t=0) {
      const i=pick(x,y,t);
      return i===6?'clip':i<0?null:'paper';
    }
    function forces(t,taps,trail) {
      let close=0,jaw=0,snap=0,align=0,wind=0,torque=0,press=0;
      const flash=[0,0,0,0,0,0];
      for(let k=taps.length-1;k>=0&&k>taps.length-10;k--) {
        const p=taps[k],age=(t-p.t)/(m?1.24:1);
        if(age<0||age>2.9)continue;
        const clip=p.kind==='clip';
        const slot=clip?6:Math.max(0,Math.min(5,p.slot??identify(p.x,p.y,fan(p.t))));
        const lift=beat(age,0,.226,.414);
        if(clip) {
          jaw+=beat(age,0,.213,.211);
          snap+=beat(age,.395,.059,.195);
          close+=beat(age,0,.106,.75);
        }
        torque+=(p.x>cx?-1:1)*lift*(clip?.63:1);
        press+=lift*(clip?.63:1);
        align+=beat(age,.264,.46,1.62);
        for(let i=0;i<6;i++){
          const q=clip?.46:i===slot?1:i>slot?.73:.28;
          const lag=clip?.14:.033*Math.abs(slot-i);
          flash[i]+=q*beat(age,lag,.208,.414);
        }
      }
      for(let k=trail.length-1;k>=0&&k>trail.length-13;--k) {
        const p=trail[k];
        const a=beat(t-p.t,0,.146,.638)*p.magnitude;
        if(a<.002||p.x<0||p.x>510||p.y<0||p.y>415)continue;
        wind+=a*.32;
        torque+=a*(p.vy*.5-p.vx)*.19;
      }
      return {flash:flash.map(clamp),close:clamp(close),jaw:clamp(jaw),snap:clamp(snap),
              wind:clamp(wind),turn:Math.max(-1,Math.min(1,torque)),press:clamp(press),align:clamp(align)};
    }
    function shadow(g,tex,x,y,w,h,alpha) {
      g.globalAlpha=alpha;
      g.drawImage(tex,x-w*.125,y-h*.125,w*1.25,h*1.25);
      g.globalAlpha=1;
    }
    function sheet(g,i,w,h,lift,hit) {
      // A lifted right corner shortens the side in perspective. The lower edge
      // follows a smooth cubic, with the physical cut of the sheet still visible.
      const d=lift,r=w-d*.15,b=h-d;
      const path=()=>{
        g.beginPath();g.moveTo(3,0);g.lineTo(w-3,0);
        g.bezierCurveTo(w-1,h*.42,w+4,h*.68,r,b);
        g.bezierCurveTo(w*.77,h+.9-d*.04,w*.52,h+1,0,h);
        g.closePath();
      };
      if(!i) {
        shadow(g,sprite.ppCast,-6,9,w+4,h+2,.32);
        shadow(g,sprite.ppFoot,-2,4,w,h,.47);
      }else{
        shadow(g,sprite.ppFoot,-2-d*.05,3,w,h-d*.13,.37);
      }
      // Subtle thickness and irregularly layered cut edges of the lower folio.
      const n=i===0?6:2;
      for(let j=n;j>=1;j--){
        g.save();g.translate(.06*j,j*1.19);
        g.fillStyle=j%2?'#d5c8b2':'#ae9c82';path();g.fill();g.restore();
      }
      g.save();path();g.clip();
      g.drawImage(sprite.ppPaper,-2,-1,w+5,h+4);
      let c=g.createLinearGradient(0,0,w,h*.56);
      c.addColorStop(0,'rgba(255,252,240,.43)');
      c.addColorStop(.39,'rgba(255,252,220,.18)');
      c.addColorStop(.72,'rgba(147,111,65,.03)');
      c.addColorStop(1,'rgba(95,63,37,'+(.08+(3-i)*.045+hit*.135)+')');
      g.fillStyle=c;g.fillRect(-2,-1,w+5,h+3);
      // A raking highlight rolls back across the curved stock.
      c=g.createLinearGradient(r-85-d*.5,b-120,r+3,b+9);
      c.addColorStop(.13,'rgba(143,108,69,0)');
      c.addColorStop(.71,'rgba(146,110,68,'+(.084+d*.002)+')');
      c.addColorStop(.92,'rgba(255,255,248,'+(.30+d*.007)+')');
      c.addColorStop(1,'rgba(255,251,233,.83)');
      g.fillStyle=c;g.fillRect(0,0,w+4,h+3);
      g.restore();
      path();g.lineWidth=.87;g.strokeStyle='#fffdf4';g.stroke();
      if(i===0){
        for(let j=0;j<3;j++){
          g.save();
          g.translate(w-20-d*.08*j,74+66*j-d*.075*j);
          g.rotate((.05*j-.044)*hit);
          shadow(g,sprite.ppFoot,-1,3,59,42,.41);
          g.drawImage(sprite.ppTab,0,0,59,42);
          g.restore();
        }
      }
    }
    // Orthographic projection of a loose receipt bent around a horizontal
    // cylinder. At the silhouette the tangent changes sign and the verso
    // rolls into view. No overlapping strips, stepped cuts or hinged corners.
    function slip(g,i,w,h,angle,hit) {
      const length=68+hit*39,limit=.956;
      const r=length/angle;
      const project=a=>r*(sin(a)-.705*(1-cos(a)));
      const peak=h-length+project(Math.min(angle,limit)),tip=h-length+project(angle);
      const edge=peak-tip,roll=angle/2.7;
      reach[i]=peak+3;
      const slope=(i===4?1:-1)*(1+roll*8),bow=1.3+roll*7;
      shadow(g,sprite.ppCast,-3-roll*5,3,w,h-2-15*roll,.30);
      shadow(g,sprite.ppFoot,-1.5,1.4,w,h-3-58*roll,.32);
      shadow(g,sprite.ppCast,-4-roll*12,peak-26,w,34+34*roll,.1+roll*.11);
      function curl(y) {g.bezierCurveTo(.77*w,y+slope+bow,.25*w,y+bow,0,y);}
      g.save();g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,peak+slope);
      curl(peak);g.closePath();
      g.fillStyle='#b7a790';g.fill();g.strokeStyle='#bdaa90';g.lineWidth=1.3;g.stroke();g.clip();
      g.drawImage(i===4?sprite.ppSlipA:sprite.ppSlipB,0,0,w,h-((h-peak)*.44));
      let c=g.createLinearGradient(0,0,w,18);
      c.addColorStop(0,'rgba(255,251,237,.26)');
      c.addColorStop(.2,'rgba(130,103,74,.022)');
      c.addColorStop(.67,'rgba(113,81,52,'+(.088+hit*.16)+')');
      c.addColorStop(1,'rgba(245,218,163,.046)');
      g.fillStyle=c;g.fillRect(0,0,w,h);
      c=g.createLinearGradient(0,h-length-68,-slope,peak+3);
      c.addColorStop(.15,'rgba(130,104,63,0)');
      c.addColorStop(.43,'rgba(139,101,61,.086)');
      c.addColorStop(.74,'rgba(233,206,162,.06)');
      c.addColorStop(.95,'rgba(119,83,39,'+(.20+roll*.24)+')');
      c.addColorStop(1,'rgba(255,255,254,.92)');
      g.fillStyle=c;g.fillRect(0,0,w,h+7);
      if(edge>1.5)shadow(g,sprite.ppCast,1,tip+4,w,edge+3,.42);
      g.restore();
      if(edge>.22){
        g.beginPath();g.moveTo(0,tip);
        for(let j=1;j<=42;j++){
          const u=j/42;
          g.lineTo(w*u,tip+u*slope+3*u*(1-u)*bow+(j%2)*Math.min(1.8,edge));
        }
        g.lineTo(w,peak+slope);curl(peak);g.closePath();
        c=g.createLinearGradient(0,tip,-slope,peak+2);
        c.addColorStop(0,'#fffef6');c.addColorStop(.17,'#f9f3e8');
        c.addColorStop(.58,'#eaddc5');c.addColorStop(.91,'#c1aa8b');
        c.addColorStop(1,'#fff9e6');
        g.fillStyle=c;g.fill();
        g.strokeStyle='rgba(164,139,103,.49)';g.lineWidth=.83;g.stroke();
      }
    }
    function metal(g,t,s){
      const {jaw,close,snap}=s;
      g.save();
      g.translate(0,4*jaw);
      g.globalAlpha=1-jaw*.61;
      g.drawImage(sprite.ppMetalShadow,-84-jaw*5,-52-jaw*4,168,112);
      g.globalAlpha=1;
      g.translate(0,-(m?20:19)*jaw+5*snap);
      g.rotate(.06*jaw);
      g.scale(1+.05*jaw,1-jaw*(m?.4:.38)+snap*.1);
      g.drawImage(sprite.ppClip,-84,-52,168,112);
      const x=((.79*t+.24)%4.67)*222-28;
      if(x<328||close>.001){
        glow.save();
        glow.clearRect(0,0,252,168);
        glow.drawImage(sprite.ppClip,0,0,252,168);
        glow.globalCompositeOperation='source-atop';
        if(close>.001){
          glow.fillStyle='rgba(90,49,12,'+(close*(m?.61:.49))+')';
          glow.fillRect(0,0,252,168);
        }
        const pos=close>.01?5+224*(1-jaw)+58*close:x;
        const c=glow.createLinearGradient(pos-39,0,pos+39,18);
        c.addColorStop(0,'rgba(255,249,205,0)');
        c.addColorStop(.37,'rgba(255,248,200,.31)');
        c.addColorStop(.52,'rgba(255,255,242,.92)');
        c.addColorStop(.65,'rgba(255,248,213,.42)');
        c.addColorStop(1,'rgba(255,249,205,0)');
        glow.fillStyle=c;glow.fillRect(0,0,252,168);glow.restore();
        g.drawImage(glow.canvas,-84,-52,168,112);
      }
      g.restore();
    }
    // A pre-lit plate per lower sheet avoids repainting all the hidden ink,
    // cut edges and tabs every frame. Tilt it about the bite as the corner
    // rises. The exposed top sheet and both curls use continuous paths.
    const lower=[0,1,2].map(i=>{
      const [, ,w,h]=leaves[i],g=surface(w+110,h+96);
      g.translate(50,46);sheet(g,i,w,h,6,0);
      return g.canvas;
    });
    function draw(g,t,taps,trail,budget){
      const s=forces(t,taps,trail),scale=m?1.25:1;
      const f=fan(t)*(1-s.align*.99);
      g.save();
      painted=t;offset=3*s.snap-2*s.jaw;
      g.translate(cx,cy+offset);
      g.transform(1,sy,sx,1,0,0);
      g.drawImage(sprite.ppHeel,-84,-52,168,112);
      let beneath=0;
      for(let i=0;i<6;i++) {
        const [x,y,w,h,a]=leaves[i],hit=s.flash[i],wave=.5+.5*sin(3.22*t-.81*i+.42);
        g.save();
        const swing=s.turn*scale*(.015+i*.008)+hit*(i%2?-.051:.059)*scale;
        angles[i]=a*(i>3?.67+f*.48:f)+swing+(i>3?.042:.012)*wave*(1-s.align);
        g.rotate(angles[i]);
        reach[i]=h;
        g.translate(x,y+2.5*s.snap-3*s.jaw);
        if(i<4) {
          const rise=(12+i*7)*wave*wave+hit*scale*36+s.wind*(11+2*i);
          const lift=2+Math.max(rise,beneath*.88);
          if(i===3)sheet(g,i,w,h,lift,hit);
          else{
            const z=lift-6;
            g.transform(1,-z*.46/w,-z*.17/h,1-z*.76/h,0,z*.23);
            g.drawImage(lower[i],-50,-46);
          }
          beneath=lift;
        }else{
          const base=.5+.5*cos(t*(i===4?3.17:2.71)+(i===4?1.04:-.32));
          const curl=.33+1.42*base+hit*scale*1.77+s.wind*.73;
          slip(g,i,w,h,Math.min(2.77,curl),hit);
        }
        g.restore();
      }
      metal(g,t,s);
      g.restore();
    }
    return {draw,hit,pick};
  }

    // One rack, nine independent rods. All coordinates are on its own
    // projected plane, including input samples and shadows.
    function makeAbacus(sprite,m) {
      const slope=.064, pitch=51;
      const rod=(i,y)=>56+pitch*i-slope*(y-140);
      const which=(x,y)=>max(0,min(8,Math.round((x-rod(0,y))/pitch)));
      function hit(x,y,t) {
        const u=x-rod(0,y);
        return u>=-48&&u<=456&&y>=0&&y<=284?'abacus':null;
      }
      // Each stroke moves a contiguous group. Deliberately offset the short
      // upper strokes from the long lower ones and pause between calculations.
      const start=[0,2,4,0,0,0,1,4,0], crowns=[0,0,1,0,0,0,1,1,0];
      const strokes=[
        [.085,3,4,1],[.382,4,4,1],[.68,5,4,1],
        [1.075,6,4,0],[1.48,2,0,0],[1.79,3,0,0],
        [2.13,4,1,0],[2.43,5,0,0],[2.81,7,1,0],
        [3.31,8,4,1],[3.68,1,4,1],[4.05,2,3,1],[4.63,0,3,0],
        [4.95,5,3,1],[5.26,4,4,1],[5.70,3,3,1],[6.27,2,1,0],
        [6.66,1,0,0],[6.97,0,0,0],[7.31,4,1,0],[7.66,5,0,1],
        [8.15,8,1,0],[8.51,7,4,1],[8.94,6,0,1],[9.25,5,4,0],
        [9.71,3,0,0],[10.13,4,4,1],[10.43,6,3,1],[10.75,7,1,0],
        [11.37,8,3,1],[11.75,2,0,0],[12.22,1,3,0],[12.66,0,4,1],
        [13.08,4,1,0],[13.56,5,0,1],[13.88,6,0,0],[14.43,7,4,1],
        [14.89,8,0,0],[15.27,6,4,0],[15.68,5,3,0],[16.14,4,4,1],
        [16.48,3,3,1],[16.96,0,0,0],[17.38,1,2,0],[17.82,2,4,1],
        [18.33,3,0,0],[18.62,4,0,0],[19.18,5,0,0],[19.63,6,1,1]
      ];
      const score=start.map((n,i)=>{
        let prev=n,top=crowns[i];
        return strokes.filter(s=>s[1]===i).map(([at,,next,cap],k)=>{
          const row=[at,prev,next,top,cap,.195+.017*((k+2*i)%4),.045+.039*((k+i)%3)];
          prev=next;top=cap;return row;
        });
      });
      // Fast onset, finite hard stop, then two tiny rebounds on the inside
      // of the stop. The returned travel never exceeds the available length.
      function stroke(a) {
        if(a<=0)return 0;
        if(a<=1)return a*(1.67-.67*a);
        if(a>=1.83)return 1;
        return 1-.119*exp(-4.8*(a-1))*abs(sin(9*(a-1)));
      }
      function idle(i,t,p,j) {
        const loop=mod(t,20.41),seq=score[i];
        let k=seq.length-1;
        while(k>=0&&seq[k][0]>loop)k--;
        if(k<0) {
          if(!p)return start[i];
          p[j]=crowns[i];
          for(let b=0;b<4;b++)p[j+b+1]=+(b<start[i]);
          return;
        }
        const [at,from,to,top,cap,duration,delay]=seq[k];
        const a=loop-at,lo=stroke(a/duration);
        if(!p)return from+(to-from)*lo;
        p[j]=top+(cap-top)*stroke((a-delay)/.173);
        for(let b=0;b<4;b++)p[j+b+1]=+(b<from)*(1-lo)+(b<to)*lo;
      }
      // All five displacements use the same convex blend. In particular
      // the four lower values remain ordered during intersecting gestures.
      function blend(p,j,amount,value) {
        if(amount<=0)return;
        for(let k=0;k<5;k++)p[j+k]+=(value-p[j+k])*amount;
      }
      const pos=new Float64Array(45),pulse=new Float64Array(9);
      const woods=Array.from({length:45},(_,j)=>sprite['abWood'+((floor(j/5)*4+j%5*3)%7)]);
      function position(t,taps,trail) {
        for(let i=0;i<9;i++) {
          const j=i*5;
          idle(i,t,pos,j);
          let force=0,hover=0,dest=0,weight=0;
          for(let k=trail.length-1;k>=0;k--) {
            const s=trail[k],a=t-s.t;
            if(a<0||a>.78||s.y<-70||s.y>337)continue;
            const dx=rod(i,s.y)-s.x,dist=abs(dx);
            if(dist>115)continue;
            const lead=dx*s.vx;
            const speed=clamp(s.magnitude);
            const u=a-max(0,lead)*(.0018-.001*speed);
            const q=ease(1-dist/115)*ease(u/.106)*ease((.77-a)/.62)*(.28+.68*speed);
            if(q<=.001)continue;
            const w=q*q*q,vertical=ease((abs(s.vy)-.26)/.46);
            hover=max(hover,q);
            dest+=w*(vertical*(s.vy<0)+(1-vertical)*(idle(i,s.t)<2.5));
            weight+=w;
          }
          if(weight>0)blend(pos,j,hover,dest/weight);
          force=hover;
          const unit=m?1.23:1;
          for(let k=0;k<taps.length;k++) {
            const s=taps[k];
            if(s.kind!=='abacus')continue;
            const d=abs(i-which(s.x,s.y));
            const onset=s.t+unit*d*(m?.083:.091);
            const a=(t-onset)/unit;
            if(a<0||a>1.81)continue;
            // A second finger can reverse an ongoing flick. The decision
            // belongs to its own event and survives the older event's end.
            const prev=taps[k-1];
            const repeat=prev&&prev.kind==='abacus'&&s.t-prev.t<.57;
            const to=repeat?floor(onset/.37)%2:+(idle(i,onset)<2.5);
            const lead=stroke(a/.155),follow=stroke((a-.46)/.205);
            const mix=lead*(1-ease((a-1.01)/.57));
            blend(pos,j,mix,to+follow*(1-2*to));
            force=max(force,mix*(1-.22*follow));
          }
          pulse[i]=force;
          pos[j]=38+30*pos[j];
          for(let b=0;b<4;b++)pos[j+1+b]=163.5+b*25-48*pos[j+1+b];
        }
        return pos;
      }
      const sheen=glow([[0,'#fffef2'],[.23,'#fff3cdcd'],[.59,'#ffde994e'],[1,'#ffdc9500']]);
      function draw(g,t,taps,trail,budget,fixed=false) {
        position(t,taps,trail);
        if(!fixed)g.drawImage(sprite.abFrame,-52,-24,600,364);
        for(let j=0;j<45;j++) {
          const y=pos[j],x=rod(floor(j/5),y);
          g.drawImage(sprite.abCast,x-50,y-24,84,62);
        }
        const sun=mod(t+.32,6.43);
        for(let i=0;i<9;i++) {
          const phase=sun-i*.096,p=pulse[i];
          if(phase>0&&phase<1.45||p>.02) {
            // Confine the shaft reflection to brass, behind the beads.
            const y=phase>0&&phase<1.45?34+phase*144:132+92*sin(t*7.2-i*.61);
            if(y>38&&y<237&&(y<71||y>113))
              spot(g,sheen,rod(i,y)+.18,y,2.15,12,.79);
            if(p>.01) {
              const u=rod(i,83);
              spot(g,sheen,u,83,30,1.83,p*(m?.92:.66));
              spot(g,sheen,rod(i,253),253,29,1.63,p*.68);
            }
          }
          for(let k=0;k<5;k++) {
            const j=5*i+k,y=pos[j],x=rod(i,y);
            g.drawImage(woods[j],x-28,y-15,56,30);
            const d=(k?163.5+25*(k-1)-y:y-38)/(k?48:30);
            const roll=4*d*(1-d);
            const sunbeam=max(0,1-abs(phase-y/161)*5.2);
            const gloss=min(.9,.6*roll+.45*sunbeam+p*(m?.55:.32));
            if(gloss>.018&&budget>.51||gloss>.32) {
              spot(g,sheen,x+5+6*sin((d-.43)*3.28),y-6.1+1.2*d,8.1,2.8,gloss);
            }
          }
        }
      }
      return {draw,hit};
    }

  function compose(cfg,desk,atlas) {
    const {w,h,letters,stamp,book,pen,ink,glyphs}=cfg;
    const m=h>w, [cx,cy]=cfg.abacus, amp=m?1.44:1;
    const layers=[],sprite={};
    function add(x=0,y=0,width=w,height=h,scale=1) {
      const g=surface(width*scale,height*scale),c=g.canvas;
      Object.assign(c.style,{left:pct(x/w),top:pct(y/h),width:pct(width/w),height:pct(height/h)});
      g.scale(c.width/width,c.height/height);
      g.translate(-x,-y);
      layers.push(c);
      return g;
    }
    function wipe(g){
      g.save();g.resetTransform();g.clearRect(0,0,g.canvas.width,g.canvas.height);g.restore();
    }
    for(const [name,[x,y,a,b]] of Object.entries(cfg.sprites)){
      const g=surface(a,b);
      g.drawImage(atlas,x,y,a,b,0,0,a,b);
      sprite[name]=g.canvas;
    }
    const baseLayer=add();baseLayer.drawImage(desk,0,0,w,h);
    const sun=add(0,0,w,h,.223),gusts=add(0,0,w,h,.53);
    let taps=[],trail=[];
    // Local artwork uses the same affine transform for sampling input,
    // moving sprites, and marking QA coordinates.
    function plane([x,y,k,deg],ox,oy,object,rigid=false) {
      const angle=deg*PI/180,C=cos(angle),S=sin(angle);
      const rx=Math.ceil(k*((ox+80)*abs(C)+(oy+82)*abs(S)));
      const ry=Math.ceil(k*((ox+80)*abs(S)+(oy+82)*abs(C)));
      function aligned(){
        const g=add(x-rx,y-ry,2*rx,2*ry);
        g.translate(x,y);g.rotate(angle);g.scale(k,k);g.translate(-ox,-oy);
        return g;
      }
      // The machined frame never moves. Transform and rasterize it once.
      if(rigid)aligned().drawImage(sprite.abFrame,-52,-24,600,364);
      const g=aligned();
      function local(p){
        const dx=p.x-x,dy=p.y-y;
        const r={...p,x:ox+(dx*C+dy*S)/k,y:oy+(dy*C-dx*S)/k};
        if(p.vx!==undefined){
          r.vx=C*p.vx+S*p.vy;r.vy=C*p.vy-S*p.vx;
        }
        return r;
      }
      function hit(X,Y,t){
        const p=local({x:X,y:Y});
        return object.hit(p.x,p.y,t);
      }
      function draw(t,events,budget){
        wipe(g);g.save();
        object.draw(g,t,events.map(local),trail.map(local),budget,rigid);
        g.restore();
      }
      function slot(p){
        const {x,y}=local(p);
        return object.pick(x,y,p.t);
      }
      return {hit,draw,slot};
    }
    const stack=plane(cfg.papers,250,205,makePapers(sprite,m));
    for(const n of ['book','pen']){
      const [x,y]=cfg[n],pad=cfg[n+'Pad'],s=sprite[n+'Shadow'];
      const g=add(x-pad,y-pad,s.width,s.height);
      g.drawImage(s,x-pad,y-pad);g.drawImage(sprite[n],x,y);
    }
    const cover=add(book[0],book[1],sprite.book.width,sprite.book.height);
    const nib=add(pen[0],pen[1],sprite.pen.width,sprite.pen.height);
    const rack=plane(cfg.abacus,260,142,makeAbacus(sprite,m),true);
    const type=add(ink[0]-20,ink[1]-20,ink[2]-ink[0]+40,ink[3]-ink[1]+40);

    // A stroke mask is a tight crop of the approved lettering, including
    // punctuation. The return stroke and highlight never need a substitute font.
    const shed=letters.map(()=>-Infinity);
    function glyph(x,y){
      let best=-1,distance=Infinity;
      for(let i=0;i<letters.length;i++){
        const [l,u,r,v]=letters[i],dx=max(0,l-x,x-r),dy=max(0,u-y,y-v);
        if(dx<(m?23:14)&&dy<(i>=14?35:(m?20:14))&&dx*dx+dy*dy<distance){
          best=i;distance=dx*dx+dy*dy;
        }
      }
      if(best<0){
        const [l,b,r,d]=cfg.underline;
        if(y>b-9&&y<d+17&&x>=l-9&&x<=r+8)
          return letters.findIndex(([a,,c],i)=>i>=14&&x>=a-10&&x<=c+10);
      }
      return best;
    }
    function spec(g,mid,y,wide,H,a,cool=false){
      const hue=cool?'#d3e1fa':'#ffe8a1';
      g.fillStyle=ramp(g.createLinearGradient(mid-wide,y+H*.5-wide*.34,mid+wide,y+H*.5+wide*.34),[
        [0,hue+'00'],[.32,hue+'37'],[.465,hue+'88'],[.51,'#fffcf3ed'],
        [.56,hue+'72'],[.73,hue+'2c'],[1,hue+'00']]);
      g.globalAlpha=clamp(a);g.fillRect(mid-wide-H*.4,y,wide*2+H*.8,H);g.globalAlpha=1;
    }
    const faces=glyphs.slice(0,20).map((box,i)=>{
      const im=sprite['ch'+i],W=im.width,H=im.height;
      const body=surface(W,H),rim=surface(W+12,H+12);
      const r=(i===7||i===19?1.88:1.43)*(m?1.58:1);
      for(let j=0;j<8;j++){
        const a=PI*j/4;
        rim.drawImage(im,6+r*cos(a),6+r*sin(a));
      }
      rim.globalCompositeOperation='destination-out';
      rim.drawImage(im,6,6);
      rim.globalCompositeOperation='source-in';
      rim.fillStyle='#be8e3f';rim.fillRect(0,0,W+12,H+12);
      return {im,W,H,body,rim:rim.canvas};
    });
    const grain=surface(152,154);
    let cleanInk=false;
    function lettering(t){
      const idle=mod(t-.39,8.21)/1.72;
      const life=m?1.62:1.18;
      const touched=shed.some(at=>t-at<life);
      if(cleanInk&&!touched&&idle>=1)return;
      cleanInk=!touched&&idle>=1;
      wipe(type);
      for(let i=0;i<21;i++){
        const [x,y]=glyphs[i],asset=sprite['ch'+i],age=t-shed[i];
        if(i===20||age>=life){
          type.drawImage(asset,x,y);continue;
        }
        const {im,W,H,body,rim}=faces[i],gold=i>=14,small=W<40;
        const u=age/life;
        const fade=ease(age/.065)*ease((1-u)*1.48);
        const load=ease(u/.092)*(1-ease((u-.19)/.19))-.27*sin(PI*ease((u-.345)/.195));
        const depth=m?.184:.131,dy=load*(small?(m?9:6):(m?11:7));
        type.save();
        type.translate(x+W*.5,y+H*.5+dy);
        type.scale(1-depth*.39*load,1-depth*load);
        type.translate(-W*.5,-H*.5);
        // Foil is struck out of the silhouette, so the travelling line
        // follows only the external contour of each depressed stroke.
        grain.clearRect(0,0,152,154);
        grain.drawImage(rim,0,0);
        grain.save();grain.globalCompositeOperation='source-atop';
        spec(grain,(W+12)*(u*2.02-.04),0,max(15,W*.48),H+12,1);
        grain.restore();
        type.globalAlpha=fade*.91;
        type.drawImage(grain.canvas,-6,-6);
        type.globalAlpha=1;
        body.clearRect(0,0,W,H);body.drawImage(im,0,0);
        body.save();body.globalCompositeOperation='source-atop';
        body.globalAlpha=fade;body.fillStyle=gold?(m?'#523008':'#65410d'):'#020716';
        body.fillRect(0,0,W,H);body.globalAlpha=1;
        spec(body,W*(u*2.13-.08),0,max(10,W*.21),H,fade*(gold?.34:.2),!gold);
        body.restore();type.drawImage(body.canvas,0,0);
        type.restore();
      }
      if(idle<1&&!touched){
        const [l,y]=letters[14],W=ink[2]-l,H=ink[3]-y;
        type.save();type.globalCompositeOperation='source-atop';
        type.beginPath();type.rect(l-3,y-4,W+5,H+4);type.clip();
        spec(type,l+W*(1.58*idle-.29),y-4,W*.24,H+4,.42*ease(idle*6)*ease((1-idle)*6));
        type.restore();
      }
    }
    const metals=[{g:cover,rect:book,name:'book',clean:true},{g:nib,rect:pen,name:'pen',clean:true}];
    function gild(t){
      for(const item of metals){
        const {g,name,rect:[x,y,r,b]}=item,isPen=name==='pen';
        const W=r-x,H=b-y,ttl=m?1.8:1.31;
        const id=mod(t-(isPen?1.84:3.55),isPen?6.83:8.31)/(isPen?1.16:1.37);
        let event;
        for(let i=taps.length-1;i>=0;i--)if(taps[i].kind===name&&t-taps[i].t<ttl){event=taps[i];break;}
        if(!event&&id>1&&item.clean)continue;
        wipe(g);item.clean=!event&&id>1;
        if(item.clean)continue;
        g.save();
        if(event){
          const age=t-event.t,u=age/ttl;
          const a=ease(age/.084)*ease((1-u)*1.35);
          const X=event.x+.34*(event.y-y-H*.5);
          const dir=event.x<(x+r)*.5?1:-1;
          const left=X-dir*min(230,W*.42),right=x+W*(dir>0?1.35:-.35);
          const mid=age<.28?left+(X-left)*ease(age/.28):X+(right-X)*ease((age-.28)/(ttl-.28)*1.42);
          g.globalAlpha=(isPen?(m?.63:.53):(m?.32:.23))*a;
          g.fillStyle=isPen?'#685018':'#03132f';g.fillRect(x,y,W,H);
          spec(g,mid,y,(isPen?W*.205:98)*(m?1.2:1),H,a*(isPen?.84:(m?.54:.44)),!isPen);
          if(!isPen){
            // The leather's reflection never crosses the hot-stamped lettering.
            g.globalCompositeOperation='destination-out';
            g.resetTransform();g.drawImage(sprite.stamp,stamp[0]-x,stamp[1]-y);
          }
          g.resetTransform();g.globalCompositeOperation='destination-in';g.drawImage(sprite[name],0,0);
        }else if(isPen){
          spec(g,x+W*(1.64*id-.32),y,W*.21,H,.68*ease(id*7)*ease((1-id)*6));
          g.resetTransform();g.globalCompositeOperation='destination-in';g.drawImage(sprite.pen,0,0);
        }else{
          const [l,top,end,d]=stamp;
          spec(g,l+(end-l)*(1.64*id-.32),top,(end-l)*.29,d-top,.72*ease(id*7)*ease((1-id)*6));
          g.resetTransform();g.globalCompositeOperation='destination-in';g.drawImage(sprite.stamp,l-x,top-y);
        }
        g.restore();
      }
    }

    // Prepaint the shaded and sunlit sides together. The ends taper to zero.
    const breeze=(()=>{
      const g=surface(320,112);
      const shade=ramp(g.createLinearGradient(0,0,320,0),[
        [0,'#8f7a5a00'],[.32,'#8266454e'],[.57,'#8d704d85'],[1,'#947c5900']]);
      const lit=ramp(g.createLinearGradient(0,0,320,0),[
        [0,'#fffae600'],[.33,'#fffee5ef'],[.57,'#ffffff'],[1,'#fffae600']]);
      for(const [l,y,len,bend,size,a] of [[58,30,150,-17,4,.3],[0,53,320,-38,11,.6],[150,88,138,-13,4,.26]]){
        for(const [dy,k,opacity] of [[8,2.6,.1],[6,1.5,.17],[0,1.7,.3],[0,.9,.8]]){
          const z=y+dy,w=size*k;
          g.globalAlpha=a*opacity;g.fillStyle=dy?shade:lit;
          g.beginPath();g.moveTo(l,z);
          g.bezierCurveTo(l+.35*len,z+bend-w,l+.65*len,z-bend-w,l+len,z);
          g.bezierCurveTo(l+.65*len,z-bend+w,l+.35*len,z+bend+w,l,z);g.fill();
        }
      }
      return g.canvas;
    })();
    function gust(g,x,y,angle,len,height,strength){
      if(strength<.01)return;
      g.save();g.translate(x,y);g.rotate(angle);
      spot(g,breeze,0,0,len*.5,height*.5,strength);g.restore();
    }
    let hasWind=false;
    function airInput(t,budget){
      if(hasWind)wipe(gusts);
      hasWind=false;
      for(const p of taps.slice(-5)){
        const u=(t-p.t)/(m?1.42:1.12);
        if(u>=1||p.kind!=='wall')continue;
        const a=ease(u/.077)*ease((1-u)*1.3);
        const {x,y}=p,scale=min(1,max(.62,min(y,h-y)/(72*amp)));
        const direction=x<cx?1:-1;
        const length=(141+196*ease(u*1.4))*amp*scale*(m?1.09:1);
        const high=(55+56*ease(u*1.85))*amp*scale*(m?1.28:1);
        const rx=min(w-length*.47,max(length*.47,x+direction*u*54*amp));
        const ry=min(h-high*.49,max(high*.49,y));
        gust(gusts,rx,ry,-.03*direction,length,high,a*(m?1:.88));
        if(budget>.55){
          const f=ease((t-p.t)/((p.delay||.2)+.26)),v=sin(f*PI);
          gust(gusts,x+(cx-x)*f,y+(cy-y)*f-19*v,Math.atan2(cy-y,cx-x),154*amp,48*amp,v*a*.56);
        }
        hasWind=true;
      }
      for(let i=max(1,trail.length-Math.round(4*budget));i<trail.length;i++){
        const p=trail[i],u=t-p.t;if(!p.magnitude)continue;
        const q=p.magnitude*amp,v=u*q*185;
        gust(gusts,p.x+p.vx*v,p.y+p.vy*v,Math.atan2(p.vy,p.vx),67+161*q,25+35*q,
          ease(1-u/.61)*(.19+q*.58)/(trail.length-i));
        hasWind=true;
      }

    }
    // Only the desk and plaster receive the travelling shade. All tangible
    // objects are above this plane, including the thin rods and type.
    function daylight(t){
      wipe(sun);
      const shift=(.62*sin(.58*t)+.38*sin(1.06*t))*(m?105:154);
      const y=(m?780:381)+shift*.55, x=(m?492:1198)+shift;
      const shade=ramp(sun.createLinearGradient(x-129,y-396,x+160,y+444),[
        [0,'#fff8ec00'],[.16,'#fff9e619'],[.26,'#fff9e728'],[.36,'#76748511'],
        [.416,'#50475814'],[.502,'#fffdec17'],[.658,'#fffdf433'],[.87,'#fff8e501'],[1,'#fff8ec00']]);
      sun.fillStyle=shade;sun.fillRect(0,0,w,h);
      const v=(m?910:1620)+shift*.73;
      sun.fillStyle=ramp(sun.createLinearGradient(v-280,0,v+150,72),[
        [0,'#fff5e500'],[.46,'#fffaed16'],[.66,'#fffdf335'],[.8,'#63482b12'],[1,'#fff5e500']]);
      sun.fillRect(0,0,w,h);
    }

    function locate(t,x,y){
      const letter=glyph(x,y);
      if(letter>=0)return {kind:'letter',letter};
      if(rack.hit(x,y,t))return {kind:'abacus'};
      if(inside(x,y,cfg.spine))return {kind:'book'};
      if(segment(x,y,...cfg.tip)<(m?53:36))return {kind:'pen'};
      const sheet=stack.hit(x,y,t);
      if(sheet)return {kind:sheet};
      return {kind:'wall'};
    }
    function tap(t,x,y,requested){
      if(requested==='abacus'){x=cx;y=cy;}
      const p={x,y,t,...locate(t,x,y)};
      if(p.kind==='paper')p.slot=stack.slot(p);
      if(p.kind==='letter')shed[p.letter]=t;
      if(p.kind==='wall')p.delay=min(.38,.04+hypot(cx-x,cy-y)/(m?2170:2760));
      taps.push(p);
      if(taps.length>32)taps.shift();
      return p.kind;
    }
    function brush(t,x,y,touch,start){
      if(start)trail=[{t:start.t,x:start.u,y:start.v,vx:0,vy:0,magnitude:0}];
      const prev=trail[trail.length-1];
      const dt=prev?t-prev.t:0,dist=prev?hypot(x-prev.x,y-prev.y):0;
      if(prev&&dt<.023&&dist<20)return;
      const linked=prev&&(start||dt<.19);
      const vx=linked?(x-prev.x)/max(1,dist):0,vy=linked?(y-prev.y)/max(1,dist):0;
      const magnitude=linked?clamp(dist/(max(.018,dt)*(touch?1030:1690))):0;
      trail.push({x,y,t,vx,vy,magnitude});
      if(trail.length>12)trail.shift();
    }
    let papersAt=-Infinity,lightAt=-Infinity;
    function clear(){taps=[];trail=[];shed.fill(-Infinity);papersAt=lightAt=-Infinity;}
    function draw(t,budget=1){
      taps=taps.filter(p=>t-p.t<5);
      trail=trail.filter(p=>t-p.t<.8);
      const q=budget*(1-.24*ease((taps.length-7)/10));
      // Under load, slow the light and the paper between taps. Keep the
      // short bead strokes, direct input and QA seeks at full resolution.
      if(q>.88||t-lightAt>1/18||t<lightAt){daylight(t);lightAt=t;}
      airInput(t,q);
      const ab=[],pp=[];
      for(const p of taps){
        if(p.kind==='paper'||p.kind==='clip')pp.push(p);
        if(p.kind==='abacus')ab.push(p);
        if(p.kind==='wall'||p.kind==='book'||p.kind==='pen'){
          // Carry the breeze to the nearest end of the counting frame.
          const start=p.t+(p.delay||.245);
          if(start<=t)ab.push({kind:'abacus',x:cx+(p.x>cx?183:-183),y:cy,t:start});
        }
      }
      if(q>.79||t-papersAt>=1/26||t<papersAt||pp.some(p=>t-p.t<.7)||trail.length){
        stack.draw(t,pp,q);papersAt=t;
      }
      rack.draw(t,ab.sort((a,b)=>a.t-b.t),q);
      gild(t);lettering(t);
    }
    return {draw,layers,w,h,tap,brush,clear,locate};
  }


  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="주판알을 움직여 셈하기"></button>'+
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
      const plates=await Promise.all(['desk-'+k+'.webp','yearend-'+k+'.webp'].map(load));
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
    if(active(e)&&e.detail===0)art.tap(t,0,0,'abacus');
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
