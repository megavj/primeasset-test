/* 보험노트 | 간병 실사 · 새벽빛이 드는 곁의 자리 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"line":[711,495,1200,506],"foil":[1546,343,264,117],"curtain":[1660,724,360,148],"opening":"M0 0H1659V23C1607 42 1581 83 1581 129Q1583 187 1599 265L1576 271C1396 312 1270 416 1269 548Q1269 608 1299 671V724H0Z","chair":"M1583 130C1587 50 1646 13 1732 14 C1873 9 1861 82 1921 108Q1988 130 1981 182L1966 296L1599 266Z","bed":"M2056 19L2172 18V452L2001 317Q2027 108 2080 118Z","cover":"M1389.5 586 Q1389 580 1396 570 L1587 270 Q1590 265 1603 267.6 L1845 304.2 L1847 302.6 L1861 305 L1860 306.8 L1881 310 Q1897 313 1892 328 L1757 631 Q1751 647 1731 645 L1709 641 L1709 644 L1692 641 L1692 638.5 L1403 583 Q1395 581 1389.5 586Z","book":"M1388 586L1588 266L1890 309L1895 363L1754 681L1392 617Z","blanket":"M1692 166Q1694 151 1714 149L1805 142Q1820 142 1836 149L1893 165Q1904 169 1899 188Q1911 203 1897 216L1743 236L1708 221Z","wool":[1688,116,225,128,1800,181,232],"cup":[2009,355,83,454,594],"caustic":[1922,542,250,164,2041,580],"table":"M1270 545C1270 392 1490 255 1730 255Q2072 257 2172 451V724H1340Q1267 642 1270 545Z","sheer":"UklGRgwKAABXRUJQVlA4IAAKAACwYQCdASpoAZQAPi0WiEOhoSEiJHUKAEAFiWltGciuK9kYAaIZiKKjDLpDprw93W2dKB970l9595f/a8kfojz46Avmvipvds6AIKFmmoJ++S8sDn4Zg/b68unirFLhDTJ8pPoMmbQfTzLT/USKHjtkzryRNhf/r5kYfsNxaYa9OBx7dnP1BgXzmKu+N3HUq3Lay3m3v7Uzy3ZOV7cNUHSPdUb8ONgyaauUCAzK3+K90lQuhsITdUfcrWgGtbS2bLycudBlkddYPw0eoq8b94aK0Ww5MQpAtJyA6p2hs7tAO9oe/Q3gvOh6F7uxgwbrZGAUweOCLXEhQXVjtiYD296rmrDHQREFnRdr7AlAKVvmBzZHAeivJu3N/NEMBMjftR7OD2ZnWj8BlwVAcFUvhPVJ6tQ1KtDkxUro9yB1Ibo/ejPHXTZ2sZXeA5QVHHdVpNjHXzvjOzUXioM3t7aqsDx+jTpukJCKZk2ZikgcMEm3JIQa5J7avSXhLG5FC6xSw4JFdJIvqtGekrtB7PLuPAfyHMlDB6kt/5lCnbwYuXTe/HdMY4LfGC5+bV3In9M/J+utr9Yh7qb8yra7CoEcQOO7QYIs7294elQeARdnMXLThW1fHH62WY4ryAQ5z/IHItLAV71Wv697DNp3W8P1QXfHA/IZ8WB2NMQQQaVlJsDRpECQEG77nntycar5h2kJyJmlKDa+jltbQgirXUZJaTvPq/75ElxqsGSk1M5cmH77QHDuyPpi792ZuPk79BLdtPkMchx4kuNcp0oZ9wvnp+SVyf/vRWpSp6Y6ntL1V/rEND/D46nNEQfJcvzHCALsw4a+eZVFDfwUamPcVVqBOK86maZ62T5OZzjGDRY11fNjd5EhcLQIK05YxFT7wcgo/LwJae6y4U+/aKB+un9LHLf4UH7+M01Mzwb4pH00e5ScKZBmDIeaxAZD62cOb/2r48fjKUVbypPkGQUcgh89N2A+SfnT80DU6oewYnwuCEvFmARUUxFNh9/awgFycLKbRru5EXdUHlnlgVabmYQY+Bv8L+f8XW+AAP7/u+xvPLvAV2r6OVeYXwPewx6LG0l6vqodU6h26GcJCN7pm4daXHd8G4lYWz9MbvmEGR9qSfVBBo7+FXYCjN/14YqrdjUt4gcg3OK9sz6XbhirPND+B+nJUziGOJo1mkxroyjB2jNI+yreZc4lDRXCb8qj2kL0EAy7OKnTxwTByzmnqeENVL+V0Rr/DIhiNXEqpf6cuo81CoqtUdvwX6liVNj6w80zKBSQT7/Hm5Sh1bFXzkJ52tzZWdhotkGv8fQhF7z58HXvlxGnX0B9FHLbBHrMIqSUWlWTNIGvHayTu3sIX+S7m1QvYAXetQbZzWC/PfBm6tyuK8zMNkKP5/AX/d6p+g7/dw1Dt2w5/d1LO5CsWPCkzD0PDdNj0lSqkcK8C0bLKIb1S4zy29tV/jn3YN509xFMkscpp5zFpbZvgXlr5iIehXTCu5qn4Osx1f7wAAPYx1TYMvLvYGYDIiwLI/GiP8uln0ypMCAfLaTa5VNGyzl57u//HC6u71pmIbpPH1NN5LHq+oQsyR8lRN9YCXZWzLo6fvGSyeUejFcMh//Kts8NqAQqeuzD9KWl3P9vri4ko3cy9i997g2mAyL2fGp5MIx6lfutUx5ZFPn4ef1ItYalLTcr9D2siv5W2KS9QlcBxhq1je17JuyZ7LEcifnqEdp1eQjAceWPpwX/WJWWIDnCJCH5d3tgSWJi44u8LBnBj9TBj9ioAAmKEnHZLbgr+hwrNQ74G24BUpcVsW10nOvRZmGieeGLmAqN/2hQrouJIyyd8UPhhNGDx3NYyzCOfIaG3HS+pH2pOAN9R8kVa/q1Omnem6uR7gWpGGV/yk8H2ezavd7lQXfMh5oteQ3COll4SD2jy906VhgcQHo8pwnrOBMsur17PflU3yE/jA4GTPowKsVo8S7uiLn/vtH8QZk9yS0bAze1AnjGXS+JdD/wHgdqoRhRlOy39HwGzweo99tyaJoRyqRD5mFzhdjPvN8exqtypDvzA/Iv2QVGiLMC49IuspzLGL1PTgcF3u/vIWhT0OYqNgbsHpJrPiROdAjNmBx+/67wSOJjzqwugUgebXbNr7akpby2V8hztoNphuJuviN0BxjPUM+AAY7RaoF4Z3ry+VXP63baMw/dxOiDP5DvqH2KIXhUxUq56xX43v+mk7PzbTO8B2LteCQoNEnRcsUqMMhSJQxmo5zVmcj3cUa/JzET+SXqCiwYBzJR0KaNdCDbIF6VS6NvXK3aW0TVzgYJPHDgdP+nBmrLGvucNlrsiTtbZfrk3w7HegJ/lya7rCCYWiQm2yz/qV4nuxGjyPNvmLrM7Y73oH2A5nof2JizBmtHIbIeg+f6Gb8zWNsyDBwJxHvofnV0cZwVqSPQsuymFN2DHaTjFkTGFOxmGrOF2AnpdaaCKSGutWvbueVskZI7cNKC6P+jwwOh2fLeF3fsjwxuKvh/fEtEpt2/h2Xumi1A1Zl47VkhsN8qseIZ8evguoXq+OB6GSKxxPPMGMXdnSuTIlNBgDLvyZZO+rOpCOWDR/1UDHWdzooE5iNV/eFyqn4D56VKWOfiDNC0OTH64ICRCLZDMyG+m/5vivT0Ubf8AJf210RXgRzSqrR4D5fr54jyfKUpI9NcwhTOGZSPC1A0nQGw5BXIg3H1GQO+Dq32mEVBLka6GR4CqoU5IMfeVFevGHGdJjPFDm6H/UQ6v5W6litrgjp83553Eu56U4Zx2cm6SWsxesVcHAgx1U8u0jpLbEvLsWWCSfyGGNPLlbrk4NpVejX8fFHKP0GUgRWX7JIc3Lew7pEafQO6JjkmenKmiaEccIDYzjkeCBBwKSPWPGRwEhHk5H3+1nE8sOr4GjSH3ko7pICM6+jzwchPhRT0+Obk+onY5hVPysYsbjsjUrQPZe7wH2wddkQ7Tdlhj9HYt1702UoG9hRhAcX85D+W+dsy1N3LeFQE6FxQJI+csv5HF6iW30HjoHCPU8czKZcN2K24x04rMOqPxd0tM/coaE/HH7x2XSdeuE0+EKcFdGtGyxwkYcDEeRgiLFm3ULlpLBHfC+JUJZOTn2vYofRRmNHXyyE0wzbSHaddLjtWGoit6c6t+g9DSJca7/c7mbwrIQ9232LBPbuE7OvCqAXAsyA+AXlgNPZ+aJJv5V5Qq00voPxyjXSBVs9oVGQiY2aYwaa6xLIq/aFApmMvykw7GIb9vAEVeGqO9uY1voKOwngjXDDM1PJYk+PfdsdRakBQwLuIR7PbwACTgJDpR4kQo05arKD8h3Mmj8r19HiH1XawbUTL/wl1w14CPKI86l55Z8uNCC2MhMBLKeqAfbxYLRLkrU606hFmHfqS+SBWQD7ZfuDXaq7VWgAA"};
const mobile={"w":1122,"h":1192,"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"line":[40,442,575,451],"foil":[269,868,258,119],"curtain":[1122,1044,268,230],"opening":"M0 0H1122V511L1000 520Q958 525 966 547L999 619L988 636Q949 653 949 659L875 624C828 603 829 578 792 553Q735 504 616 520Q488 536 495 643Q499 709 521 790Q429 780 343 795C211 816 119 850 62 920Q18 976 8 1044H0Z","chair":"M496 644C490 514 632 503 743 530C813 544 806 606 898 632Q988 653 953 826Q950 882 908 881L792 903L522 790Z","bed":"M972 537L1122 522V1165Q1043 1126 1048 1009C994 965 935 890 968 819L950 662L1006 621Z","cover":"M146.6 1077Q145 1071 154 1060L325 802Q328 795 339 797.7L558 827L559 825L569 826L569 828L589 830.8Q603 833 597 848L485 1112Q479 1129 460 1126L440 1123L440 1125L424 1122L424 1120L159 1071Q150 1069 146.6 1077Z","book":"M144 1075L327 795L598 831L601 875L490 1151Q481 1162 464 1157L148 1100Z","blanket":"M630 687Q628 672 650 669L744 657Q752 655 769 658L861 677Q890 684 878 714Q896 733 874 748L708 769Q689 771 651 747Z","wool":[623,625,276,157,754,705,767],"cup":[712,865,76,954,1074],"caustic":[620,1021,292,171,745,1062],"table":"M11 1055C12 910 209 788 448 788C738 787 1038 953 989 1192H52Q10 1122 11 1055Z","sheer":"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"};
// The still carries the foreground. Only the backing behind the printed
// words, the surfaces receiving light, and small touch areas are animated.
function compose(c,photo,detail,sample){
  const {w,h,ink,letters,parts,line,foil,curtain:[W,H,N,M]}=c;
  const m=h>w,[fx,fy,fw,fh]=foil,[ix,iy,iw,ih]=ink;
  const {sin,cos,hypot,abs,min,max,ceil,floor,exp,PI,sqrt,round}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clip(x),x*x*(3-2*x));
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  function surface(width,height,read){
    const el=document.createElement('canvas');el.width=width;el.height=height;
    return el.getContext('2d',read?{willReadFrequently:true}:undefined);
  }
  const layers=[];
  function place(ctx,x,y,n,r){
    Object.assign(ctx.canvas.style,{left:100*x/w+'%',top:100*y/h+'%',width:100*n/w+'%',height:100*r/h+'%'});
    layers.push(ctx.canvas);return ctx;
  }
  const veil=place(surface(N,M,true),0,0,W,H);
  const g=place(surface(w,h),0,0,w,h);
  const opening=new Path2D(c.opening),hem=new Path2D(c.blanket);
  const book=new Path2D(c.book),cover=new Path2D(c.cover),table=new Path2D(c.table);
  const [cx,top,rim,level,foot]=c.cup;
  function stamp(sx,sy,sw,sh,color){
    const b=surface(sw,sh);b.drawImage(detail,sx,sy,sw,sh,0,0,sw,sh);
    if(color){b.globalCompositeOperation='source-in';b.fillStyle=color;b.fillRect(0,0,sw,sh);}
    return b.canvas;
  }
  const black=stamp(0,0,iw,ih,'#000107'),burnish=stamp(0,0,iw,ih,'#4a1e03');
  const metal=stamp(0,ih+4,fw,fh),glint=surface(fw,fh);
  const print=surface(iw,ih);
  print.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  print.globalCompositeOperation='destination-in';print.drawImage(black,0,0);
  g.drawImage(photo,0,0);
  // Keep the last threads beside an occluder still. The soft aperture is
  // cut once; the print remains optically sharp in front of the fabric.
  const aperture=surface(N,M,true);
  aperture.scale(N/W,M/H);aperture.fill(opening);
  const matte=aperture.getImageData(0,0,N,M),alpha=matte.data,distance=new Float32Array(N*M);
  // A distance transform keeps the silhouette and soft optical penumbra of
  // the far pillow, chair and tabletop from the full-resolution plate.
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){
    const z=j*N+i;
    if(alpha[z*4+3]<250)continue;
    distance[z]=min(i?distance[z-1]+1:42,j?distance[z-N]+1:42);
  }
  for(let j=M-1;j>=0;j--)for(let i=N-1;i>=0;i--){
    const z=j*N+i;
    const d=distance[z]=min(distance[z],i+1<N?distance[z+1]+1:m?42:0,j+1<M?distance[z+N]+1:m?0:42);
    const edge=m?13+18*ease((i/N-.59)*4):11;
    const corner=m?ease((.53-i/N)*14)+ease((.68-j/M)*10):1;
    alpha[4*z+3]=255*ease((d-2)/edge)*min(1,corner);
  }
  aperture.resetTransform();aperture.putImageData(matte,0,0);
  g.globalCompositeOperation='destination-out';g.drawImage(aperture.canvas,0,0,W,H);
  g.globalCompositeOperation='source-over';g.drawImage(print.canvas,ix,iy);

  const events=[],trail=[];
  g.lineWidth=m?37:23;
  let prev=null;
  function clear(){events.length=trail.length=0;prev=null;}
  function hit(x,y){
    for(let i=letters.length-1;i>=0;--i)
      if((parts[i]||[letters[i]]).some(b=>inBox(x,y,b)))return {kind:'letter',i};
    if(inBox(x,y,line,6))return {kind:'letter',i:20};
    if(g.isPointInPath(book,x,y))return {kind:'book'};
    const u=(x-cx)/rim;
    if(abs(u)<1.055&&y>=top+27*u*u-5&&y<=foot-30*u*u+6)return {kind:'glass'};
    if(g.isPointInPath(hem,x,y)||g.isPointInStroke(hem,x,y))return {kind:'blanket'};
    return {kind:g.isPointInPath(opening,x,y)?'curtain':'table'};
  }
  function tap(t,x,y){
    const e={...hit(x,y),t,x,y};
    if(events.length>=26)events.shift();
    events.push(e);
    return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.4)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1.2)return;
    const mag=clip(l/max(.017,t-last.t)/1500,.04,1)*(touch?1.5:1);
    if(trail.length>=20)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.42))tap(t,x,y);
  }
  // A succession of unequal puffs, with softer return and two longer
  // oscillations. Use the same moment at the curtain and all receivers.
  const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
  const start=k=>6.51*k+.035+(k?(hash(k+89)-.5)*2.47:0);
  function air(t){
    let k=floor(t/6.51);
    if(start(k)>t)k--;else if(start(k+1)<=t)k++;
    const a=t-start(k),duration=3.35+hash(k+3)*1.25,peak=k?1.08+hash(k+7)*.55:1.12;
    const pulse=ease(a/peak)*(1-ease((a-peak)/(duration-peak)))*(k?.78+.45*hash(k+17):1);
    const phase=t+.53*(k+ease(a/duration)),rise=ease(t/.79);
    const f={t,phase,rise,pulse,dx:0,dy:0,press:0,open:0,cup:0,swash:0,type:[],book:0,flash:0,soft:0,
      at:W*.69,where:H*.65,side:1,air:0,near:0,land:0,litX:0,litY:0};
    let sum=0,x1=0,y1=0,load=0;
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],age=t-e.t;
      if(age>1.6){trail.splice(n,1);continue;}
      const v=.49*ease(age/.14)*exp(-age*3.42),mass=v*hypot(e.u,e.v);
      f.dx+=v*e.u;f.dy+=v*e.v;sum+=mass;x1+=e.x*mass;y1+=e.y*mass;
    }
    f.dx=Math.tanh(f.dx);f.dy=Math.tanh(f.dy);
    if(sum){f.at=x1/sum;f.where=y1/sum;f.near=Math.tanh(sum);}
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],age=(t-e.t)/(m?1.13:1),{kind,i}=e;
      if(age<0)continue;
      if(age>3.1){events.splice(n,1);continue;}
      const held=ease(age/.167)*(1-ease((age-.39)/.94));
      if(kind==='letter'&&held)f.type.push([i,held]);
      if(kind==='book'&&held>f.book){f.book=held;f.flash=age;}
      const weight=ease(age/.302)*(1-ease((age-.361)/1.17));
      if(kind==='blanket'&&weight){
        // Consecutive touches transfer pressure rather than jumping to a
        // fresh, unpressed patch midway through recovery.
        const z=weight*weight;
        load+=z;f.soft=max(f.soft,weight);
        f.px=(f.px||0)+(e.x-(f.px||0))*z/load;
        f.py=(f.py||0)+(e.y-(f.py||0))*z/load;
      }
      const swell=ease(age/.47)*(1-ease((age-.6)/2.12));
      if(kind==='glass'){
        const p=ease(age/.18)*(1-ease((age-.21)/1.82));
        if(p>f.cup){f.cup=p;f.swash=age;f.side=e.x<cx?1:-1;}
      }
      if(kind==='curtain'&&swell>f.open){
        f.open=swell;f.at=e.x;f.where=e.y;
      }
      if(kind==='table'&&swell>f.land){f.land=swell;f.litX=e.x;f.litY=e.y;}
    }
    f.breath=rise*(.38*sin(.91*phase+.15)+.28*sin(1.39*t-.63)+.19*sin(2.04*t+.12)-.12)+.77*pulse;
    f.air=f.breath+f.open*(m?1.51:1.24)+f.land*.72+f.near*.18;
    f.light=f.breath+.12*rise*sin(phase*1.72)+.19*f.dx+.13*f.dy+
        (m?1.12:1.0)*f.open+.79*f.land;
    return f;
  }

  // The fabric is rendered in material coordinates. Each vertical strip
  // responds to pressure at a different depth. Its neighbour constrains
  // the stretch so that no fold can invert or split in a sudden breeze.
  veil.drawImage(sample,0,0);
  const cloth=veil.getImageData(0,0,N,M).data;
  const exposed=veil.createImageData(N,M),out=exposed.data;
  const depth=new Float32Array(N*M);
  for(let y=0;y<M;++y)for(let x=0;x<N;++x){
    let l=0;
    for(let j=-10;j<=10;j++)l+=cloth[4*(N*y+clip(x+j,0,N-1))];
    const i=N*y+x;
    depth[i]=clip((cloth[i*4]-l/21)*.096,-1,1);
    out[4*i+3]=255;
  }
  const step=m?17:21,count=ceil(N/step),knots=[];
  for(let i=0;i<=count;i++){
    const u=i/count;
    knots.push({x:i*step,drag:.77+.33*hash(i+11),phase:.22+u*3.3+.56*hash(i),dx:0,y:0});
  }
  function billow(f,q){
    const {phase:t,rise,air,where,at}=f;
    const stride=q<.68?2:1,pull=m?1.13:1;
    for(const p of knots){
      const x=p.x*W/N;
      const reach=1/(1+((x-at)/(m?292:384))**2);
      p.y=where/H;p.touch=reach;
      p.dx=(.82*sin(t*1.49-p.phase)+.43*sin(t*.72+p.phase*1.61)+.32*sin(2.18*t+p.phase*.81))*rise;
      p.bend=rise*(.74*cos(t*1.17+p.phase)+.36*cos(t*.71-p.phase*.8));
      p.motion=air*(.67+.26*p.drag)+.49*p.dx+.38*f.dx+reach*(.59*f.open+f.dx*.36);
    }
    for(let y=0;y<M;y+=stride){
      const v=y/M,arch=sin(PI*(v*.98+.017)),u=sin(PI*(v*.99-.22));
      const weight=.22+.36*arch+.52*v;
      const focus=1/(1+((v-where/H)*2.12)**2);
      let prev=0,lift=0;
      for(let n=0;n<=count;n++){
        const p=knots[n],x0=p.x-step;
        const extra=p.touch*focus*(f.open+.51*f.near);
        const d=weight*p.motion+u*.16*p.bend+extra*.86+f.dy*(.39+.53*arch)*p.touch;
        let right=p.x-N/W*pull*(m?88:78)*Math.tanh(d*.71);
        if(n)right=clip(right,prev+step*.52,prev+step*1.52);
        const warm=weight*(air*3.6+4.2*p.bend+2.9*p.dx)+extra*8;
        if(n){
          const slope=(right-prev)/step,end=min(x0+step,N),r=y*N;
          const gain=clip(air*.54+p.dx*.45+extra*.39,-.4,1.35);
          let pos=prev;
          for(let x=x0;x<end;x++,pos+=slope){
            const xx=pos<0?-pos:pos>N-1?2*(N-1)-pos:pos;
            const a=min(N-2,xx|0),b=xx-a,i=r+a,j=4*i,k=4*(r+x);
            const ridge=depth[i]+b*(depth[i+1]-depth[i]);
            const t=lift+(warm-lift)*(x-x0)/step;
            const lum=ridge*gain*6.5;
            out[k]=cloth[j]+b*(cloth[j+4]-cloth[j])+t*1.19+lum;
            out[k+1]=cloth[j+1]+b*(cloth[j+5]-cloth[j+1])+t*.84+lum*.91;
            out[k+2]=cloth[j+2]+b*(cloth[j+6]-cloth[j+2])+t*.34+lum*.61;
          }
        }
        prev=right;lift=warm;
      }
      if(stride>1&&y+1<M)out.copyWithin(4*(y+1)*N,4*y*N,4*(y+1)*N);
    }
    veil.putImageData(exposed,0,0);
  }

  // Coordinates along the opening projected onto oak, linen and wool.
  // Project the same pair of moving edges onto the planes of the room.
  // Preserve the photographed depth of the seams and stop before contacts.
  const [lx,ly]=m?[0,496]:[1260,0],L=w-lx,D=h-ly;
  const nx=m?206:175,ny=m?133:137;
  const sun=place(surface(nx,ny,true),lx,ly,L,D);
  const radiant=sun.createImageData(nx,ny),rgb=radiant.data;
  const [wx,wy,ww,wh,mx,my,baseY]=c.wool;
  const planes=[];
  // The gradient of the photographic tone, sampled once, lets the light
  // follow the duvet pleats rather than crossing them in a straight line.
  const values=surface(nx,ny,true);
  values.drawImage(photo,lx,ly,L,D,0,0,nx,ny);
  let tones;
  try{tones=values.getImageData(0,0,nx,ny).data;}catch{}
  const chair=new Path2D(c.chair),bed=new Path2D(c.bed);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    const x=lx+L*(i+.5)/nx,y=ly+D*(j+.5)/ny,k=(j*nx+i)*4;
    if(g.isPointInPath(opening,x,y)||g.isPointInPath(book,x,y))continue;
    const lum=tones?tones[k+1]:184;
    const u=x-cx,v=y-foot;
    const rx=m?(x-495)/470:(x-1582)/399,ry=m?(y-518)/398:(y-14)/338;
    let z,gain,edge,kind;
    if(g.isPointInPath(table,x,y)){
      // Arms of the oak top either side of the notebook. The reflected
      // patch beyond the glass is animated in its own optical coordinates.
      const left=x<mx-(m?195:137);
      const dist=left?(m?331-.674*(y-798)-x:1588-.639*(y-268)-x):
                      (m?x-601+.412*(y-874):x-1896+.444*(y-360));
      const below=m?y-1101-.18*(x-155):y-616-.19*(x-1406);
      const free=max(dist,below);
      if(free<6)continue;
      const du=abs(u)-rim;
      const freeCup=max(du,top-y+16,v-5);
      if(freeCup<3)continue;
      const light=left?(m?y-953-.41*(x-143):y-434-.49*(x-1373)):v-.52*u-25;
      const floor=left?1:.74;
      z=light+(lum-185)*.19;
      edge=left?84:95;
      gain=floor*ease((free-6)/42)*ease(freeCup/29)*(.63+.37*ease((lum-64)/122));
      gain*=ease(((left?240:226)-abs(z))/94);
      gain*=left?ease(((m?313:1612)-x)/92):ease((x-(m?565:1785))/102);
      if(!left)gain*=.35+.65*ease((y-(m?985:512))/101);
      kind=0;
    }else if(g.isPointInPath(chair,x,y)){
      
      const arm=ease((.32-rx)/.20);
      const curve=arm*45-49*ease((rx-.77)/.20);
      z=(rx-.4)*249-(ry-.52)*92+curve+(lum-160)*.22;
      gain=(.49+.51*ease((.44-abs(ry-.5))/.30))*ease((1.03-rx)/.29)*ease((1.02-ry)/.22);
      gain*=.48+.52*ease((lum-78)/95);
      edge=95;
      kind=1;
    }else if(g.isPointInPath(bed,x,y)){
      const fold=m?x-973-48*ease((y-862)/155):x-1992-43*ease((233-y)/95);
      const start=m?520:18;
      z=.47*(y-start)-.65*fold-67+(lum-215)*.44;
      gain=.84*ease((y-start+28)/80)*ease((fold+25)/62)*(.56+.44*ease((lum-123)/92));
      edge=97;kind=2;
    }else continue;
    if(gain<.004)continue;
    const smooth=kind===0?44:63,mid=kind===0?48:53;
    const zero=ease((mid+smooth-abs(z))/(2*smooth));
    planes.push(k,z,gain,zero,edge,kind,x,y,smooth,mid);
  }
  // Penumbra on the outer edges. Do this once at registration so the
  // contrast of the soft-focus pillow never picks out its outline.
  const surfaceIds=new Uint8Array(nx*ny);
  for(let i=0;i<planes.length;i+=10)surfaceIds[planes[i]/4]=planes[i+5]+1;
  for(let i=0;i<planes.length;i+=10){
    const a=planes[i]/4,t=surfaceIds[a],x=a%nx,y=floor(a/nx);
    const size=t===3?7:t===2?5:3;
    let outer=0;
    for(let j=-size;j<=size;j++){
      const Y=clip(y+j,0,ny-1);
      for(let n=-size;n<=size;n++){
        if(surfaceIds[Y*nx+clip(x+n,0,nx-1)]!==t)outer++;
      }
    }
    planes[i+2]*=ease(1-2.12*outer/((2*size+1)**2));
  }
  const map=new Float32Array(planes);
  function light(f){
    const a=f.light,b=f.phase,s=f.rise;
    const flutter=s*(13*sin(1.41*b)+8*sin(1.93*b-.55));
    const extra=s*(.25*sin(b*1.28-.9)+.19*sin(b*.73));
    const width=clip(a*.74,-1.04,1.45);
    for(let i=0;i<map.length;i+=10){
      const k=map[i],z=map[i+1],gain=map[i+2],zero=map[i+3],edge=map[i+4],kind=map[i+5];
      const x=map[i+6],y=map[i+7],blur=map[i+8],mid=map[i+9];
      let touch=0;
      if(f.land||f.near){
        const X=x-(f.land?f.litX:f.at),Y=y-(f.land?f.litY:f.where);
        const d=kind===0?Y-.46*X:X-.26*Y;
        touch=(f.land*(m?1.46:1.19)+f.near*.35)*ease((242-abs(d))/204);
      }
      const slide=flutter*(kind===0?1:.69)+width*(kind===1?23:-18)+f.dy*22+f.dx*13;
      const border=mid+width*edge*.81+extra*21;
      const direct=ease((border+blur-abs(z-slide))/(2*blur));
      const response=(direct-zero)*.71+direct*width*.30+width*.16+touch*.67+extra*zero*.38;
      const high=response>0;
      // Paired material colours give lit fibres a warm highlight without
      // making the shadow side grey or altering a single contact pixel.
      const oak=kind===0,linen=kind===2;
      rgb[k]=high?255:oak?68:74;
      rgb[k+1]=high?oak?237:linen?247:242:oak?39:52;
      rgb[k+2]=high?oak?207:linen?226:213:oak?23:42;
      rgb[k+3]=min(high?(oak?109:95):72,abs(response)*gain*(high?(oak?125:linen?154:99):(oak?71:60)));
    }
    sun.putImageData(radiant,0,0);
  }

  // Local inverse mapping of the original photograph. The samples at
  // the patch boundary are stationary. No moving cut-out or duplicate edge.
  function patch(x,y,n,r){
    const a=surface(n,r,true);
    a.drawImage(photo,x,y,n,r,0,0,n,r);
    const px=a.createImageData(n,r),out=px.data;
    let src;
    try{src=a.getImageData(0,0,n,r).data;}catch{}
    const backing=surface(n,r);
    backing.drawImage(g.canvas,x,y,n,r,0,0,n,r);
    const paint=()=>{
      a.putImageData(px,0,0);
      if(y===wy){g.save();g.clip(chair);g.drawImage(a.canvas,x,y);g.restore();}
      else g.drawImage(a.canvas,x,y);
    };
    function sample(i,u,v,change){
      u=clip(u,0,n-1.001);v=clip(v,0,r-1.001);
      const l=u|0,t=v|0,j=(t*n+l)*4,k=j+4*n;
      const dx=u-l,dy=v-t,p=(1-dx)*(1-dy),q=dx*(1-dy),b=dy*(1-dx),d=dx*dy;
      for(let c=0;c<3;c++){
        const tone=p*src[j+c]+q*src[j+c+4]+b*src[k+c]+d*src[k+c+4];
        out[i+c]=tone*(1+change*(1.04-.146*c));
      }
      out[i+3]=255;
    }
    function reset(){g.clearRect(x,y,n,r);g.drawImage(backing.canvas,x,y);}
    return {sample,src,paint,reset};
  }

  const yarn=patch(wx,wy,ww,wh);
  function indent(f){
    const center=clip(f.px,mx-ww*.25,mx+ww*.24);
    const bias=clip((f.py-my)/wh,-.19,.21);
    const load=f.soft;
    if(!yarn.src){g.save();g.clip(chair);}
    for(let x=0;x<ww;x++){
      const X=wx+x,u=(X-center)/(ww*.51),d=(X-mx)/ww;
      const keep=ease((x-2)/(.18*ww))*ease((ww-7-x)/(.16*ww));
      const profile=keep*(.14+.86*exp(-3.94*u*u));
      // The folded lower edge lies on the cushion, the back ridge sinks
      // into it, and each stitch bends along that same fibre direction.
      const crest=(m?658:143)-wy+(d>0?50:30)*abs(d);
      const base=min(wh-1,baseY-wy-d*(m?32:27));
      const travel=load*profile*(m?47:32)*(.98-.41*bias);
      const down=crest+travel,ratio=(base-crest)/max(5,base-down);
      if(!yarn.src){
        const start=round(crest),to=round(down),end=round(base);
        g.drawImage(photo,X,wy,1,start,X,wy,1,to);
        g.drawImage(photo,X,wy+start,1,end-start,X,wy+to,1,end-to);
        continue;
      }
      const slope=load*profile*u;
      for(let y=0;y<wh;y++){
        const k=4*(y*ww+x);
        const v=y<down?y*crest/down:y<base?crest+(y-down)*ratio:y;
        const e=(v-crest)/(base-crest);
        const edge=ease((e+.27)/.42)*ease((1-e)/.38);
        const drag=edge*slope*(m?25:18);
        const fiber=edge*travel*(.054*sin(6.2*e+1.8*u)-.047*e);
        const fold=ease((.64-e)/.33);
        const relief=edge*(slope*.58+profile*load*(.077-.265*fold));
        yarn.sample(k,x-drag,v+fiber,relief);
      }
    }
    if(yarn.src)yarn.paint();else g.restore();
  }
  const [gx,gy,gw,gh,sx,sy]=c.caustic;
  const cut=round(rim*.92),tube=patch(cx-cut,level-48,cut*2,114);
  const pool=patch(gx,gy,gw,gh);
  
  function rock(f){
    const a=f.swash;
    const tilt=f.cup*f.side*(.89*sin(8.05*a+.43)+.28*sin(12.1*a+.08));
    const bend=f.cup*(.67*sin(6.55*a)+.35*sin(10.7*a+.39));
    const height=m?18:14;
    for(let x=0;x<cut*2;x++){
      const u=(x-cut)/cut;
      const gain=ease((1-abs(u))/.25);
      const column=height*gain*(1.46*tilt*u+bend*(.65-1.75*u*u));
      const edge=top+(m?39:44)*(1+sqrt(max(0,1-u*u*.85)))+5-level+48;
      if(!tube.src){
        const X=cx-cut+x,y0=level-48+round(edge),start=level+19-y0;
        const to=max(3,round(start+column));
        g.drawImage(photo,X,y0,1,start,X,y0,1,to);
        g.drawImage(photo,X,y0+start,1,45,X,y0+to,1,45+start-to);
        continue;
      }
      for(let y=0;y<114;y++){
        const v=(y-48)/52;
        const free=ease((y-edge)/22)*ease((111-y)/26);
        const rise=column*free*(.87+.13*v);
        const bendX=4.6*bend*gain*free*v;
        const tint=free*gain*(.11*tilt+.18*bend*u-.055*f.cup+.122*tilt*v);
        tube.sample(4*(y*cut*2+x),x+bendX,y-rise,tint);
      }
    }
    if(tube.src)tube.paint();
    return tilt;
  }
  // Only the light refracted through the base moves. Derive the strength
  // of each sample from the warm, bright caustic already in the oak.
  const field=[];
  for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){
    const X=x+gx,Y=y+gy,u=X-sx,v=Y-sy;
    const glassU=abs(X-cx)/rim;
    const lower=Y-foot-3+min(1.98,glassU*glassU)*38;
    const mid=v-.51*u,dist=ease((81-abs(mid))/53);
    const side=ease((u+107)/51)*ease((208-u)/94);
    const k=ease(lower/21)*ease(y/21)*ease((gh-y)/28)*ease(x/23)*ease((gw-x)/24)*side*dist;
    if(k>.002)field.push((y*gw+x)*4,x,y,k,u/90,mid);
  }
  const optics=new Float32Array(field);
  if(pool.src){
    // Preserve the grain away from the photographed return.
    for(let i=0;i<optics.length;i+=6){
      const k=optics[i],warm=pool.src[k]-pool.src[k+2];
      optics[i+3]*=.44+.56*ease((pool.src[k]+.28*warm-146)/82);
    }
  }
  
  let shine,stopper;
  if(!pool.src){
    // If a local file disallows pixel reads, move the photographed
    // refraction inside the same feathered footprint using Canvas alone.
    shine=surface(gw,gh);stopper=surface(gw,gh);
    const ink=stopper.createImageData(gw,gh);
    for(let i=0;i<optics.length;i+=6)ink.data[optics[i]+3]=255*optics[i+3];
    stopper.putImageData(ink,0,0);
  }
  function caustic(f,tilt){
    const t=f.phase,r=f.rise;
    const sweep=r*(.76*sin(1.97*t)+.45*sin(t*2.65+.58))+.38*f.air+tilt*(m?3.85:3.15);
    const splay=r*(.74*cos(t*1.79)+.46*sin(.85*t))+.31*f.air+f.cup*sin(f.swash*9.34)*(m?3.8:2.87);
    const gain=.074*sweep+.048*splay+.064*f.cup+.048*f.light;
    if(!pool.src){
      pool.reset();
      shine.globalCompositeOperation='source-over';shine.clearRect(0,0,gw,gh);
      shine.drawImage(photo,gx,gy,gw,gh,sweep*2.15,splay*2.22,gw,gh);
      if(gain>0){
        shine.globalCompositeOperation='lighter';shine.globalAlpha=min(.31,gain);
        shine.drawImage(photo,gx,gy,gw,gh,sweep*2.15,splay*2.22,gw,gh);
      }else{
        shine.globalAlpha=min(.23,-gain);shine.fillStyle='#533424';shine.fillRect(0,0,gw,gh);
      }
      shine.globalAlpha=1;shine.globalCompositeOperation='destination-in';shine.drawImage(stopper.canvas,0,0);
      g.drawImage(shine.canvas,gx,gy);return;
    }
    for(let i=0;i<optics.length;i+=6){
      const k=optics[i],x=optics[i+1],y=optics[i+2],a=optics[i+3],u=optics[i+4],d=optics[i+5];
      const dx=a*(sweep*(3.51+u*2.9)+splay*d*.075);
      const dy=a*(splay*(3.85+u*2.9)+sweep*(u*2.53-1.84));
      pool.sample(k,x-dx,y-dy,a*clip(gain+.065*splay*u,-.29,.32));
    }
    pool.paint();
  }

  // A single hinge through both ends of the spine carries the cloth, gold
  // and band together. Reveal the shaded top leaf only under the raised edge.
  const [bx,by,br,bb]=m?[142,794,604,1129]:[1386,264,1897,648];
  const boardWidth=m?272:304,slope=m?.66:.637,spine=y=>(m?329:1590)-slope*(y-by);
  const bound=surface(br-bx,bb-by);
  bound.translate(-bx,-by);bound.clip(cover);bound.drawImage(photo,0,0);
  const closed=surface(br-bx+16,bb-by+35);
  closed.drawImage(g.canvas,-bx+9,-by+30);
  function board(f){
    const d=f.book*(m?13.2:9.5),u=d*.22/boardWidth,v=d/boardWidth;
    g.save();g.clip(cover);
    const page=g.createLinearGradient(bx,bb-65,br,bb);
    page.addColorStop(0,'#302119');page.addColorStop(.44,'#725442');
    page.addColorStop(.8,'#ae8d70');page.addColorStop(1,'#eed5ae');
    g.fillStyle=page;g.globalAlpha=f.book;g.fillRect(bx,by,br-bx,bb-by);
    // The elastic crosses the newly exposed leaf and meets the board.
    const [x,y,n]=m?[424,1120,16]:[1692,638,17];
    const r=x-u*boardWidth*1.04;
    g.globalAlpha=1;g.beginPath();g.moveTo(x,y+7);g.lineTo(r,y-d-5);
    g.lineTo(r+n,y+1-d);g.lineTo(x+n,y+9);g.closePath();
    const tie=g.createLinearGradient(x-3,0,x+n,0);
    tie.addColorStop(0,'#101932');tie.addColorStop(.39,'#1a2e4d');tie.addColorStop(.54,'#0a1526');tie.addColorStop(.9,'#08101f');
    g.fillStyle=tie;g.fill();g.restore();
    g.save();g.translate(spine(by),by);g.transform(1-u,-v,-slope*u,1-slope*v,0,0);g.translate(-spine(by),-by);
    g.drawImage(bound.canvas,bx,by);
    g.globalCompositeOperation='lighter';g.globalAlpha=f.book*(m?.31:.22);
    g.drawImage(bound.canvas,bx,by);g.globalCompositeOperation='source-over';
    const center=fw*(1.23-1.54*ease(f.flash/.86));
    const grad=glint.createLinearGradient(center-76,0,center+57,52);
    grad.addColorStop(0,'#b47532');grad.addColorStop(.17,'#ce9038');
    grad.addColorStop(.48,'#fffff3');grad.addColorStop(.64,'#fffac7');
    grad.addColorStop(.93,'#b37829');grad.addColorStop(1,'#a76c32');
    glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
    glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
    g.globalAlpha=f.book*(m?.97:.88);g.drawImage(glint.canvas,fx,fy);g.restore();
  }
  let printed=[];
  function typography(f){
    if(!printed.length&&!f.type.length)return;
    for(const [i] of printed){
      for(const [x,y,r,b] of (parts[i]||[i===20?line:letters[i]])){
        g.clearRect(x,y,r-x,b-y);
        g.drawImage(print.canvas,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
      }
    }
    for(const [i,v] of f.type){
      const mat=i<14?black:burnish;g.globalAlpha=v*(m?.99:.92);
      for(const [x,y,r,b] of (parts[i]||[i===20?line:letters[i]]))
        g.drawImage(mat,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    printed=f.type;g.globalAlpha=1;
  }
  let raised=false,pressed=false,swirled=false;
  function draw(t,q=1){
    const f=air(t);
    // At rest the original picture shows through. Transfer the background
    // to the moving canvas while the first breeze is still gathering.
    if(t<.45||veil.canvas.style.opacity!=='1'){
      veil.canvas.style.opacity=String(ease((t-.045)/.38));
      g.canvas.style.opacity=String(ease((t-.018)/.062));
      sun.canvas.style.opacity=g.canvas.style.opacity;
    }
    billow(f,q);
    light(f);
    if(pressed&&!f.soft)yarn.reset();
    if(f.soft)indent(f);
    pressed=f.soft>0;
    if(swirled&&!f.cup)tube.reset();
    const tilt=f.cup?rock(f):0;
    swirled=f.cup>0;
    caustic(f,tilt);
    if(raised){
      g.clearRect(bx-9,by-30,br-bx+16,bb-by+35);
      g.drawImage(closed.canvas,bx-9,by-30);
    }
    if(f.book)board(f);
    raised=f.book>0;
    typography(f);
  }
  return {draw,layers,w,h,tap,brush,clear};
}
  const hero=document.createElement('div');
  hero.id='bhnw';
  hero.innerHTML='<div class="bhnw-stage" aria-hidden="true"></div>'+
    '<button type="button" class="bhnw-branch" aria-label="접힌 담요 눌러 보기"></button>'+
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
      const sample=new Image();sample.src="data:image/webp;base64,"+(small?mobile:pc).sheer;await sample.decode();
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?[756,701]:[1801,185]));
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
