/* 보험노트 | 자녀 · 열린 현관과 등굣길의 아침 햇살 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const pc={"w":2172,"h":724,"ink":[60,110,977,234],"letters":[[60,114,120,168],[124,110,180,176],[187,116,247,170],[250,115,310,169],[313,113,373,175],[393,114,453,168],[456,110,512,176],[519,112,579,176],[599,110,654,176],[662,112,722,176],[725,110,786,176],[792,110,844,176],[854,110,913,176],[918,158,930,170],[60,202,150,315],[159,202,253,314],[287,202,389,314],[394,202,490,313],[497,204,599,313],[601,204,703,314],[730,204,832,314],[834,202,932,312],[939,202,1037,314]],"parts":{},"line":[60,334,1037,344],"lines":[[60,334,1037,344]],"words":"보험노트는보험을기록합니다.너의첫걸음을응원해","stamp":[1136,255],"foil":[1136,255,193,110],"patch":[1500,288,400,244],"strips":[[0,490,160,121,1782,418],[166,490,183,147,1544,506]],"shoes":[{"body":"M1681 471 Q1682 444 1686 433 Q1686 428 1690 426 Q1690 405 1701.5 394 C1696 385 1696 362.3 1706 361.5 L1728 363.6 Q1731 364 1733 367 Q1745 351 1761 342.2 Q1785 335 1789 329 Q1791 308 1813.5 319.5 L1811 332 Q1830 340 1845 352 Q1861 361 1866 368 Q1882 375 1890 381.4 C1912 383 1929 396 1932 416 Q1938 424 1937.4 442.4 C1935.6 481 1910 487.3 1878.2 496.2 C1846 505 1836 509 1815 521 C1789 535 1745 536 1715 531 C1694 527 1677 517 1681 471 Z","box":[1679,301,1938,535],"heel":[1753,534],"toe":[1906,425,27,22],"flex":[1781,20],"knot":[1800,330],"bows":[{"path":"M1793.5 316.7 Q1788 328 1791.8 339.8 C1760 343 1736 349 1731.6 325.7 C1728 310 1741 302 1753 301.6 Q1772 300 1793.5 316.7 Z M1744 326 C1754 330 1763 327 1779 322.7 C1765 316 1754 311 1746 318 Q1742 321 1744 326 Z","tip":[1732,323]},{"path":"M1810.5 318.9 L1813.5 319.5 C1833 311 1845 309 1859 312.2 C1882 317 1885 344 1865 351 Q1856 355 1845 352 Q1823 342 1806 332 Q1807 325 1810.5 318.9 Z M1827 329 Q1867 345 1866.2 334 Q1864 318 1827 329 Z","tip":[1877,335]},{"path":"M1791 337.6 Q1797 341 1785 341.6 Q1760 354 1733 369 L1733 367 Q1747 350 1761 342 Q1770 342.8 1791 337.6 Z","tip":[1734,368]},{"path":"M1805 333 Q1807 329 1812 330 C1826 336 1838 346 1847 364 C1856 389 1863 418 1860 435 L1858 435 Q1852 383 1836 364 Q1829 350 1806 337 Z","tip":[1859,435]}]},{"body":"M1435.8 622 Q1433.8 614 1434.2 594 Q1434.3 591 1435.5 589 Q1433.9 579 1438.8 574 Q1438.7 548 1444 531 Q1443 521 1449.5 519.5 Q1450 493 1461.5 482.4 C1454 467 1454.3 442 1465 440.5 Q1481.5 441 1493.5 444 Q1500 445 1500 460 Q1510 455 1520 440 L1524 437 Q1529 428 1538 422 Q1562 416 1578 412 Q1580 386 1605.3 402.7 L1602 416 Q1617 427 1631 439.3 Q1639 448 1650 455 L1670 469 Q1699 472 1713 500 Q1723.6 512 1723 535 Q1722.7 565 1706 580 C1691 594 1669 600 1640 608.5 C1617 615.4 1588 636.9 1560 642 C1542 646 1528 647 1514 646.8 C1475 645.4 1439 639 1435.8 622 Z","box":[1434,377,1724,648],"heel":[1510,646],"toe":[1685,521,32,25],"flex":[1543,21],"knot":[1588,412],"bows":[{"path":"M1584.4 397.6 Q1578 406 1580 420 Q1560 423 1549 423 C1528 423 1519.8 416 1519.8 399 C1519.6 385 1534 376.6 1549 378 C1563 378 1577 386.5 1584.4 397.6 Z M1532.7 405 Q1540 411 1569.5 404 Q1551 386 1537 397 Q1531 400 1532.7 405 Z","tip":[1520,401]},{"path":"M1600 400.4 Q1603 401 1605.3 402.7 C1627 393 1645 391.3 1660 400.6 C1684 416.3 1670.5 450 1631 439.3 Q1614 433 1594.5 418.5 Q1593 408.6 1600 400.4 Z M1617 412.7 Q1657 438 1660 418 Q1656 403 1617 412.7 Z","tip":[1672,420]},{"path":"M1580 420 L1582 424 Q1562 422 1524 437 Q1529.6 426 1539 422 Q1552 424 1580 420 Z","tip":[1524,437]},{"path":"M1594 419 Q1594 412 1598 412 C1618 422 1630 437 1635 457 C1640 475 1647 505 1647.5 514 L1646 517 Q1644 517 1643 512 Q1637 482 1622 446 Q1613 432 1594 421Z","tip":[1646,516]}]}],"road":[1824,267]};
const mobile={"w":1122,"h":1192,"ink":[40,54,859,213],"letters":[[40,58,92,105],[95,54,143,111],[149,59,201,105],[204,59,256,105],[258,56,310,110],[327,58,379,105],[382,54,430,111],[436,55,488,111],[505,54,553,111],[559,56,611,112],[614,54,667,111],[672,54,717,111],[726,54,777,112],[780,96,790,106],[40,142,119,241],[127,142,210,241],[240,142,330,241],[334,142,418,240],[424,144,514,240],[516,144,606,241],[630,144,720,241],[722,142,809,239],[813,142,899,241]],"parts":{},"line":[40,258,899,267],"lines":[[40,258,899,267]],"words":"보험노트는보험을기록합니다.너의첫걸음을응원해","stamp":[108,587],"foil":[108,587,223,131],"patch":[440,628,504,330],"strips":[[0,555,205,163,801,780],[211,555,246,199,496,896]],"shoes":[{"body":"M 677.5 850.5 Q 679 819 685 805 Q 684 800 690 798 Q 690 777 704 759 C 694 741 697 715.5 710 717.5 L 737 720.5 Q 745 722 746 730 Q 761 718 774 705 Q 781 699 787 696 Q 800 686 813 684 Q 816 652 843.5 669 Q 846 682 855 688 Q 867 694 881.5 705.5 Q 904 721 928 739 L 938 743 C 968 748 991 757 995.5 790 Q 1000 794 998.5 805 C 1003 811 1002 838 991 854 C 980 872 953 880 911 892 Q 880 901 852 917 C 826 932 786 936 737 932 Q 737.5 915 731 905 Q 720 859 677.5 850.5 Z","heel":[766,934],"toe":[966,800,27,35],"box":[677,646,1002,935],"flex":[800,32],"knot":[826,681],"bows":[{"path":"M 820.5 666 C 778 636.5 746 642 740.5 667 C 736.5 690 759 701 787 696 Q 805 692 817.5 689 Q 814 678 820.5 666 Z M 756 670 C 765 658 780 659 806.5 673 Q 796 674 776 679 Q 751 683 756 670 Z","tip":[741,672]},{"path":"M 843.5 669 C 874 650 907 652 920.5 673 C 934 695 912 716 881.5 705.5 Q 855 689 833 681 Q 835 674 843.5 669 Z M 860 678 Q 871 675 880 673 Q 908 668 910.5 685 C 905 694 886 690 860 678 Z","tip":[923,687]},{"path":"M 817.5 689 Q 796 690 778 703 L 764 715 L 786 708 Q 802 698 819 695 Z","tip":[765,714]},{"path":"M 833 681 Q 855 689 866 696 C 890 712 898 740 906.5 795 L 905 796 L 907.5 808 Q 906 812 904 809 L 901 797 Q 897 778 891 754 C 881 715 870 715 833 691 Z","tip":[906,808]}]},{"body":"M 349 1021 Q 348 1012 351 1005 Q 349 992 356 984 Q 356 950 364.5 922 Q 363 916 371 912 Q 373 884 385.5 867 C 370 839 376 807 392 809.5 L 426 815 C 436 816 438 826 437 842 Q 455 833 480 813 Q 489 806 502 794 Q 520 784 543 780 Q 546 747 579.5 766 L 576 783 Q 595 793 612 812 Q 636 831 662 848 C 698 854 724 871 731 905 Q 737.5 915 737 932 Q 737 965 719 989 C 699 1016 639 1024 574 1059 C 515 1094 426 1093 377 1071 Q 349 1059 349 1021 Z","heel":[455,1087],"toe":[698,913,28,36],"box":[348,734,738,1089],"flex":[495,36],"knot":[558,777],"bows":[{"path":"M 553.5 760 C 507 717 468 736 465.5 762 C 463 784 479 794 501 794 Q 523 789 546 786 Q 545 770 553.5 760 Z M 484 764 C 493 747 517 750 536 767.5 Q 520 770 506 774 C 493 777 477 775 484 764 Z","tip":[466,766]},{"path":"M 579.5 766 C 612 749 645 749 662 769 C 684 796 658 829 612 812 C 598 807 584 783 566 780 Q 570 771 579.5 766 Z M 594 778 Q 647 764 653 790 C 647 803 627 795 594 778 Z","tip":[668,790]},{"path":"M 546 786 Q 523 789 502 794 Q 489 806 480 813 L 494 808 Q 517 794 550 793 Z","tip":[481,813]},{"path":"M 566 780 C 610 793 633 859 638 909 L 636.5 911 L 640 939 Q 638 944 636 940 L 632 911 C 621 854 601 807 566 790 Z","tip":[638,941]}]}],"road":[650,692]};
function compose(c,photo,detail,sample=photo,pixels=c.w) {
  const {w,h,ink,letters,line,shoes,foil,patch}=c;
  const m=h>w,[fx,fy,fw,fh]=foil,[ix,iy,iw,ih]=ink,[px,py,pw,ph]=patch;
  const {sin,cos,hypot,abs,min,max,ceil,floor,exp,PI}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)), ease=x=>(x=clip(x),x*x*(3-2*x));
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  function surface(width,height,read=false,alpha=true){
    const el=document.createElement('canvas');el.width=width;el.height=height;
    return el.getContext('2d',read?{willReadFrequently:true}:{alpha});
  }
  const g=surface(1,1,false,false),layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  let sx,sy,plate,lit,litAt=-1,level;
  function resize(width){
    const W=width>=.9*w||!width?w:ceil(width),H=Math.round(h*W/w);
    if(W===g.canvas.width)return false;
    g.canvas.width=W;g.canvas.height=H;sx=W/w;sy=H/h;
    plate=photo;
    if(W<w){
      const back=surface(W,H,false,false);
      back.imageSmoothingQuality='high';
      back.drawImage(photo,0,0,W,H);plate=back.canvas;
    }
    lit=null;return true;
  }
  resize(pixels);
  const [bx,by,br,bb]=m?[72,449,413,942]:[1101,155,1410,575];
  const cover=new Path2D(m?
    'M73 474 Q72 465 93 464 L318 451 L321 449 L336 449 L338 451 L350 451 Q368 452 370 472 L402 815 L368 913 L120 941 Q110 942 109 932 Z':
    'M1103 176 Q1103 169 1118 168 L1321 158 L1323 156 L1335 156 L1337 158 L1352 158 Q1363 158 1366 177 L1397 526 Q1399 545 1381 547 L1368 549 L1366 551 L1355 552 L1352 550 L1147 573 Q1136 574 1136 566 Z');
  const [left,right,vanish,horizon,sill]=m?[0,1057,751,592,820]:[1425,2019,1826,211,411];
  const door=new Path2D(m?
   'M1057 0H1122V883L1057 834Z':
   'M2019 0H2172V546L2019 438Z M1307 0H1425V430L1398 433L1307 200Z');
  const arch=new Path2D(m?
    'M0 0H1057V820L411 815L380 477L352 450V436H364V413L0 398Z':
    'M1425 0H2019V421L1425 410Z');
  const bodies=shoes.map(s=>new Path2D(s.body));
  const bowList=shoes.flatMap(({knot:[x,y],bows},j)=>bows.map(({path,tip:[u,v]},i)=>{
    const shape=new Path2D(path);
    const X=u-x,Y=v-y,L=hypot(X,Y);
    const l=min(u,x)-23,t=min(v,y)-41,W=ceil(abs(X)+46),H=ceil(abs(Y)+82);
    const a=surface(W,H);a.translate(-l,-t);a.clip(shape,'evenodd');
    a.drawImage(photo,l,t,W,H,l,t,W,H);
    return {j,i,x,y,u,v,X,Y,L,ox:l-x,oy:t-y,shape,cut:a.canvas};
  }));
  function stamp(sx,sy,W,H,color){
    const a=surface(W,H);a.drawImage(detail,sx,sy,W,H,0,0,W,H);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H);}
    return a.canvas;
  }
  const black=stamp(0,0,iw,ih,'#000109'),burnish=stamp(0,0,iw,ih,'#371501');
  const print=surface(iw,ih);
  print.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  print.globalCompositeOperation='destination-in';print.drawImage(black,0,0);
  const metal=stamp(0,ih+6,fw,fh,'#ae722b'),repair=stamp(fw+8,ih+6,pw,ph);
  function hit(t,x,y) {
    for(let i=letters.length-1;i>=0;--i)if(inBox(x,y,letters[i],1))return {kind:'letter',i};
    if(inBox(x,y,line,5))return {kind:'letter',i:letters.length};
    if(inBox(x,y,[px,py,px+pw,py+ph],14)){
      let best=1e5,id=-1;
      for(let n=bowList.length-1;n>=0;n--){
        const a=bowList[n],dx=x-a.x,dy=y-a.y;
        if(g.isPointInPath(a.shape,x,y,'evenodd'))return {kind:'lace',i:n,j:a.j};
        const p=clip((dx*a.X+dy*a.Y)/(a.L*a.L),.11,1);
        const d=hypot(dx-a.X*p,dy-a.Y*p)/(a.i<2?(m?31:23):(m?13:9));
        if(d<best){best=d;id=n;}
      }
      if(best<1)return {kind:'lace',i:id,j:bowList[id].j};
    }
    for(let j=1;j>=0;j--)if(g.isPointInPath(bodies[j],x,y,'evenodd'))return {kind:'shoe',j};
    if(g.isPointInPath(cover,x,y)||g.isPointInPath(cover,x-(m?12:10),y))return {kind:'book'};
    if(g.isPointInPath(door,x,y)||(m&&x>right-30&&y<sill))return {kind:'door'};
    return {kind:'path'};
  }
  let events=[],trail=[],prev;
  function clear(){events.length=trail.length=0;prev=null;lit=null;}
  function tap(t,x,y){
    const e=hit(t,x,y);
    if(e.kind==='path'||e.kind==='door')lit=null;
    if(events.length>=30)events.shift();
    events.push({...e,t,x,y});return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.42)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1.2)return;
    const mag=clip(l/max(.017,t-last.t)/1580,.04,1)*(touch?1.42:1);
    if(trail.length>=20)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.39))tap(t,x,y);
  }
  const hash=n=>{const q=sin(n*84.157+17.6)*8463.37;return q-floor(q);};
  const start=n=>6.72*n+.08+(n?(hash(n+31)-.5)*2.84:0);
  function wind(t){
    let k=floor(t/6.72);
    if(start(k)>t)k--;else if(start(k+1)<=t)k++;
    const a=t-start(k),duration=2.86+hash(k+3)*1.36;
    const p=(k?.65+.46*hash(k+42):1)*ease(a/.93)*(1-ease((a-.97)/(duration-.97)));
    return {p,k,phase:t+.54*(k+ease(a/duration))};
  }
  const day=i=>2.02+i*9.82+(i?(hash(i+46)-.5)*1.35:0);
  const crest=i=>1-.11*hash(i+12);
  function pulse(time){
    if(time<=0)return 0;
    if(time<day(0))return crest(0)*sin(PI*.5*time/day(0));
    let j=floor((time-day(0))/9.82);
    if(time<day(j))j--;else if(time>=day(j+1))j++;
    const phase=(time-day(j))/(day(j+1)-day(j));
    const low=.45+.08*hash(j+57),shade=1-.095*hash(j+88);
    return phase<low?crest(j)-(crest(j)+shade)*ease(phase/low):
      -shade+(crest(j+1)+shade)*ease((phase-low)/(1-low));
  }
  const light=new Float32Array(65),press=new Float32Array(65),side=new Float32Array(65);
  function air(t){
    const {p,phase}=wind(t);
    const f={t,breeze:.29+.84*p+.18*sin(.75*t)**4,phase,rise:ease(t/.71),
      dx:0,dy:0,push:0,sho:[0,0],type:[],lace:new Float32Array(8),book:0,flash:0,
      road:0,start:vanish,origin:horizon,door:0,opening:0};
    for(let i=0;i<65;i++){
      const d=i/32;
      light[i]=pulse(t-d*.79);
    }
    press.fill(0);side.fill(0);
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],a=t-e.t;
      if(a>1.4){trail.splice(n,1);continue;}
      const v=.42*ease(a/.13)*exp(-a*3.4);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=clip(f.dx,-1,1);f.dy=clip(f.dy,-1,1);
    f.push=.38*hypot(f.dx,f.dy);
    for(let n=events.length-1;n>=0;n--){
      const e=events[n],a=(t-e.t)/(m?1.09:1),{kind,j,i}=e;
      if(a<0)continue;
      if(a>3.9){events.splice(n,1);continue;}
      if(kind==='letter'){
        const held=ease(a/.13)*(1-ease((a-.36)/.73));
        if(held)f.type.push([i,held]);
      }else if(kind==='book'){
        const v=ease(a/.16)*(1-ease((a-.86)/.34));
        if(v>f.book){f.book=v;f.flash=a;}
      }else if(kind==='shoe'){
        f.sho[j]=max(f.sho[j],ease(a/.29)*(1-ease((a-.34)/.69)));
      }else if(kind==='lace'){
        const pull=ease(a/.18)*(1-ease((a-.3)/.30))+
          .42*sin((a-.51)*15.5)*exp(-max(0,a-.51)*3.42)*ease((a-.45)/.15)*(1-ease((a-1.2)/.6));
        if(abs(f.lace[i])<abs(pull))f.lace[i]=pull;
      }else{
        const road=kind==='path';
        const gust=ease(a/.28)*(1-ease((a-.52)/2.29));
        f.push=max(f.push,road?gust:gust*.5);
        if(road&&gust>f.road){f.road=gust;f.start=e.x;f.origin=e.y;}
        if(!road&&gust>f.door){f.door=gust;f.opening=e.x;}
        const lut=road?press:side;
        for(let k=0;k<65;k++){
          const b=a-max(0,k/32-(road?.29:.47))*(road?.67:.51);
          const value=ease(b/.28)*(1-ease((b-(road?.49:.41))/(road?1.71:1.31)));
          lut[k]=max(lut[k],value);
        }
      }
    }
    return f;
  }
  function canopy(seed){
    const grid=new Float32Array(512*512);
    const random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
    for(let b=0;b<440;b++){
      const x=random()*512,y=random()*512,a=random()*6.28;
      const count=3+floor(random()*5);
      for(let k=0;k<count;k++){
        const angle=a+(random()-.5)*2.3;
        const X=x+(random()-.5)*36,Y=y+(random()-.5)*34;
        const length=6+random()*10,width=length*(.43+random()*.52);
        const u=cos(angle),v=sin(angle),power=.44+random()*.67;
        for(let j=max(0,floor(Y-length));j<min(512,Y+length);j++)
          for(let i=max(0,floor(X-length));i<min(512,X+length);i++){
            const p=((i-X)*u+(j-Y)*v)/length,q=((j-Y)*u-(i-X)*v)/width;
            const d=1-p*p-q*q;
            if(d>0)grid[i+(j<<9)]+=d*d*power;
          }
      }
    }
    const tmp=new Float32Array(grid.length);
    for(let n=0;n<2;n++){
      for(let i=1;i<grid.length-1;i++)tmp[i]=.25*(grid[i-1]+grid[i+1])+.5*grid[i];
      for(let i=512;i<grid.length-512;i++)grid[i]=.25*(tmp[i-512]+tmp[i+512])+.5*tmp[i];
    }
    return grid;
  }
  const near=canopy(6927),far=canopy(43237);
  function density(a,x,y){
    const i=x|0,j=y|0,n=i+(j<<9),dx=x-i,dy=y-j;
    return (a[n]*(1-dx)+a[n+1]*dx)*(1-dy)+(a[n+512]*(1-dx)+a[n+513]*dx)*dy;
  }
  const motions=new Float32Array(4*128);
  function branches(f){
    const {phase:t,dx,dy,breeze}=f,push=f.push*1.7;
    for(let i=0;i<128;i++){
      const a=i*.47,b=i*.81, p=.92*t+.27*sin(t*.639+a);
      const bend=(2.3+3.9*breeze)*(1+.33*sin(a+.813*t));
      motions[i*4]=bend*(sin(p+a)+.41*sin(1.78*t-b))+(4.2+2.5*cos(a))*push+4.4*dx;
      motions[i*4+1]=bend*(.72*cos(1.26*t-a)+.41*sin(b+t*.77))-(3+2.9*sin(b))*push+4.6*dy;
      motions[i*4+2]=(2.16+3.4*breeze)*(sin(t*1.39+.5*b)+.37*cos(2.14*t+a))-(3.6+sin(b))*push-3.2*dx;
      motions[i*4+3]=(2.4+2.85*breeze)*cos(t*.837+b+.44*sin(t))+(3.8+1.1*cos(a))*push+2*dy;
    }
  }
  const leafMotion=(i,r)=>motions[i]+r*(motions[i+4]-motions[i]);
  function trees(){
    const start=m?line[3]+38:0, end=horizon-9;
    const beds=m?[0,174,364,517,662,781,891,990,1057]:
                 [1425,1512,1614,1702,1773,1848,1932,2019];
    const sprays=[];
    for(let n=0;n<beds.length-1;n++){
      const edge=beds[n], farEdge=beds[n+1],center=(edge+farEdge)/2;
      const remote=1-ease(abs(center-vanish)/(m?315:237));
      const anchor=min(end,m&&center<365?399:end-(m?8:5)*remote);
      const x=edge-24,y=start-26,W=farEdge-x+24,H=anchor-y;
      const a=surface(W,H);
      a.save();a.translate(-x,-y);a.clip(arch);
      a.drawImage(photo,x,y,W,H,x,y,W,H);a.restore();
      a.globalCompositeOperation='destination-in';
      const ramp=a.createLinearGradient(0,0,W,0);
      for(const [k,v] of [[0,0],[28/W,1],[1-28/W,1],[1,0]])ramp.addColorStop(k,'rgba(0,0,0,'+v+')');
      a.fillStyle=ramp;a.fillRect(0,0,W,H);
      const grad=a.createLinearGradient(0,0,0,H);
      grad.addColorStop(0,m?'transparent':'#000');
      grad.addColorStop(.14,'#000');grad.addColorStop(.62,'#000');grad.addColorStop(1,'transparent');
      a.fillStyle=grad;a.fillRect(0,0,W,H);
      sprays.push({im:a.canvas,x,y,anchor,H,center,amt:1-.69*remote});
    }
    return f=>{
      if(!f.rise)return;
      const t=f.phase;
      g.save();g.clip(arch);g.globalAlpha=f.rise;
      for(let i=0;i<sprays.length;i++){
        const {im,x,y,anchor,H,center,amt}=sprays[i];
        const a=1.14*t+i*.72+.21*sin(.72*t-.6*i);
        const force=(.49+f.breeze*.68+f.push*1.04)*amt*(m?1.32:1);
        const dx=force*(4.9*sin(a)+2.21*sin(1.78*t-.61*i)+1.37*cos(.67*t+i*2.13))
                +f.dx*6+f.push*(m?10:6)*amt;
        const dy=force*(2.5*cos(a+.93)+1.67*sin(1.3*t+1.9*i))+f.dy*4;
        g.save();g.transform(1,0,-dx/H,1-dy/H,dx*anchor/H,dy*anchor/H);
        g.drawImage(im,x,y);
        g.restore();
      }
      g.restore();
    };
  }
  const leaves=trees();
  function field(sx,sy,foot=-1,fromX=0,fromY=0,width=w,height=h){
    const W=ceil(width/sx),H=ceil(height/sy);
    const z=surface(W,H,true),map=surface(W,H);
    const image=map.createImageData(W,H),out=image.data;
    z.scale(W/width,H/height);z.translate(-fromX,-fromY);
    const mask=new Uint8Array(W*H);
    if(foot<0){
      for(const [id,p] of [arch,door,cover].entries()){
        z.clearRect(0,0,w,h);z.fill(p,'evenodd');
        const alpha=z.getImageData(0,0,W,H).data;
        for(let i=0;i<mask.length;i++)if(alpha[i*4+3]>127)mask[i]=id+1;
      }
    }
    z.imageSmoothingQuality='high';
    z.drawImage(sample,0,0,w,h);
    if(foot<0&&photo===sample){
      for(const [a,d,u,v,x,y] of c.strips)z.drawImage(detail,a,d,u,v,x,y,u,v);
    }
    let film;
    try{film=z.getImageData(0,0,W,H).data;}catch{/* The poster remains drawable without readback. */}
    const grid=[];
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const k=(i+j*W)*4,x=fromX+(i+.5)*width/W,y=fromY+(j+.5)*height/H;
      const part=foot>=0?4+foot:mask[k>>2];
      let r=film?film[k]:183,l=film?film[k+1]:159,b=film?film[k+2]:130;
      if(x<ix+iw+14&&y<iy+ih+14&&l<192){
        [r,l,b]=m?[203,224,252]:[227,199,168];
      }
      if(foot<0&&inBox(x,y,[px,py,px+pw,py+ph],9)&&y<sill+10){
        const q=.62*ease((y-horizon-52)/45);
        r+=(216-r)*q;l+=(201-l)*q;b+=(184-b)*q;
      }
      if(foot>=0&&y<shoes[foot].knot[1]+28){
        r=245;l=225;b=201;
      }
      const opening=clip((l-(m?103:94))/128);
      const z0=m?919-.24*x:653-.116*x;
      let ground=y,high=0,depth,gain,leaf,slide=0,kind=part,beam=0;
      let u=x-vanish,v=y-sill;
      if(part===1){
        const sky=ease((b-l+3)/33)*ease((horizon-y)/53);
        const pavement=ease((y-horizon+4)/31)*ease((8+2.91*(y-horizon)-abs(x-vanish))/51);
        depth=.07+clip((y-horizon+71)/(sill-horizon+71))*.55;
        kind=1;
        gain=(.66+.28*opening)*(1-.59*sky)+.31*pavement;
        leaf=(1-sky)*(.30+.17*opening)+.41*pavement;
        beam=.26+.74*pavement;
        u=(x-vanish)*(.9+.85*pavement);
        v=(y-horizon)*(1.22+pavement*2.61);
        if(m){
          const air=ease((y-272)/98);
          gain=.36+(gain-.36)*air;
          leaf*=air;beam*=air;
        }
      }else if(part===2){
        depth=.44+.24*y/sill;
        const edge=x>right?x-right:left-x;
        high=sill-y;ground=sill;
        gain=.41+.32*opening+.19*(1-ease(edge/68));
        leaf=.31+.47*opening;
        slide=1-.71*ease(abs(edge)/(m?62:141));
        u=(x-right)*1.14;v=1.14*(y-horizon);
      }else if(part===3){
        ground=bb-(x-bx)*.094;
        high=max(0,ground-y);
        depth=1.16+.24*(br-x)/(br-bx)-.19*high/(bb-by);
        const spine=x-bx-(y-by)*.081;
        gain=.29+.39*ease((x-bx)/(br-bx))+.38*(1-ease(spine/30));
        leaf=.39;beam=.69;
      }else if(part===4||part===5){
        const {heel:[hx,hy],toe:[tx,ty,rx],box:[lft,,end]}=shoes[part-4];
        const along=clip((x-hx)/(end-hx));
        const round=ease((x-tx+rx*1.8)/(rx*3));
        ground=hy-(hy-ty-rx*2.25)*along-18*round;
        high=max(0,ground-y);
        const arching=sin(PI*clip((x-lft)/(end-lft)));
        high=high*(.85+.12*arching)+round*ease(high/46)*17;
        depth=(part===4?.76:.93)+.15*(1-along)-.08*clip(high/180);
        gain=(.48+.26*opening+.17*along)*(.59+.41*ease(high/25));
        leaf=(.23+.55*ease(high/46))*(.47+.53*opening);
        beam=.68+.14*along;slide=.17;
      }else if(y>=z0||x>=(m?400:1405)&&y>sill){
        kind=6;
        const run=clip(.49*(y-sill)/(h-sill)+.69*(vanish-x)/(m?910:1700));
        depth=.61+1.36*run;
        const contact=ease((l-29)/74);
        const edge=x-right+(y-sill)*(m?1.33:1.57)-(m?24:41);
        slide=ease((edge+113)/94)*(1-ease((edge-55)/(m?226:303)));
        const through=1-ease((edge-17)/74);
        gain=(.47+.61*opening+.13*through)*(.12+.88*contact);
        leaf=contact*(.23+.81*through)*(.44+.63*opening);
        beam=through*contact*(.42+.69*opening);
      }else{
        kind=0;
        ground=z0;high=max(0,ground-y);
        const fall=m?.67:.11+.72*ease((x-591)/635)+.15*ease((y-322)/245);
        const lum=m?.46+.47*opening:.51+.50*ease((l-162)/73);
        gain=fall*lum;leaf=(m?.56:.85)*gain;depth=1.45+.31*clip((br-x)/w);
        beam=gain*.42;
        if(!m){
          const room=max(ease((y-287)/213),ease((x-966)/234));
          gain*=.39+.61*room;leaf*=.21+.79*room;
        }
      }
      if(kind!==1&&kind!==2){
        const offset=x-vanish;
        const d=ground-sill+(m?.24:.145)*offset;
        u=offset*.77-high*.68-.20*d;
        v=d*(m?2.27:3.27)-high*.98;
      }
      if(!m&&y<z0&&x<520)continue;
      if(!m&&y<z0&&x<655){const weight=ease((x-520)/135);gain*=weight;leaf*=weight;beam*=weight;}
      const pos=57+.004*u+.003*v+.53*sin(.008*u-.006*v);
      const U=300+u*(m?.115:.103),V=228+v*(m?.115:.103);
      const scale=kind===3?.19:kind===0&&!m?.72:1;
      const cr=max(4,r*(kind===6?.346:.27)),cg=l*.37+4,cb=min(254,b*.47+min(25,l*.26));
      const wr=min(255,r+min(135,r*.70+6)*scale);
      const wg=min(244,l+min(79,l*.51+6)*scale);
      const wb=kind===3?b+4:kind===2?b*1.17+5:kind===1&&l>b+20?b*.87+8:b+.31*(149-b);
      grid.push(k,x,y,kind,depth*32,gain,leaf,beam,slide,U,V,(pos|0)*4,pos%1,
        cr,cg,cb,wr,wg,wb,opening);
    }
    const data=new Float32Array(grid);
    function render(f){
      const {rise,road,door,push}=f;
      const amount=m?1.22:1,focusX=f.start-vanish;
      for(let i=0;i<data.length;i+=20){
        const k=data[i],x=data[i+1],y=data[i+2],kind=data[i+3],d=data[i+4],s=d|0;
        const gain=data[i+5],shadow=data[i+6],beam=data[i+7],slip=data[i+8];
        const u=data[i+9],v=data[i+10],j=data[i+11],p=data[i+12],lit=data[i+19];
        const a=leafMotion(j,p),b=leafMotion(j+1,p),c=leafMotion(j+2,p),e=leafMotion(j+3,p);
        const occlusion=density(near,u+a,v+b)+.81*density(far,u*1.1-17-c,v*1.15-30+e);
        const gaps=1/(1+1.75*occlusion);
        const reach=light[s]+(d-s)*(light[s+1]-light[s]);
        const low=kind===6||kind===1;
        const dapple=(gaps-.76)*(.71+.17*push)*shadow*(.82+.15*reach)*rise;
        let z=reach*gain*(reach>0?(kind===3?.37:kind===0?.23:.315):.52);
        if(low)z+=.108*beam*(ease((reach+.32)*1.56)-.50)*rise;
        z+=dapple;
        if(kind===6){
          const penumbra=ease((reach+.29-(d-20)*.012+(gaps-.53)*.56)*1.72);
          z+=(penumbra-.58)*rise*.32*beam;
        }
        if(road||press[s]){
          let local=0;
          if(kind===1){
            const depth=max(0,(y-horizon)/(sill-horizon));
            const across=x-vanish-focusX*(.81+depth*.27);
            const half=88+depth*257;
            const patch=1-ease((abs(across)-.28*half)/(.75*half));
            const band=1-ease((abs(y-f.origin+.045*across)-15)/117);
            local=road*patch*band*(.61+.47*gaps);
            z-=road*(1-patch)*.21*(1.12-.42*lit)*ease((y-horizon+208)/198);
          }
          const front=press[s]+(d-s)*(press[s+1]-press[s]);
          const extra=(front*beam*(.59+.18*gaps)+.54*local)*amount;
          z+=extra*(.94-.64*max(0,z));
        }
        if(door||side[s]){
          const wide=side[s]+(d-s)*(side[s+1]-side[s]);
          const edge=kind===2&&abs(x-f.opening)<288;
          const amountDoor=(edge?(.31+.18*gaps+.46*slip)*door:wide*(slip*.78+.17*beam));
          z+=amountDoor*amount*(1-.51*max(0,z));
        }
        if(kind===3)z*=.74;
        const warm=z>=0,t=warm?i+16:i+13;
        out[k]=data[t];out[k+1]=data[t+1];out[k+2]=data[t+2];
        out[k+3]=warm?min(foot>=0?97:kind===2?112:144,z*229):min(155,-z*243);
      }
      map.putImageData(image,0,0);
      return map.canvas;
    }
    return render;
  }
  const fine=field(m?7.1:7.2,m?6.7:5.25),coarse=field(11.2,8.9);
  const feet=shoes.map((s,j)=>{
    const [l,t,r,b]=s.box;
    const x=l-3,y=t-36,W=r-l+6,H=b-t+40;
    const board=surface(W,H),frame=surface(W,H);
    board.translate(-x,-y);
    board.save();board.clip(bodies[j],'evenodd');
    board.drawImage(photo,l-2,t-2,r-l+4,b-t+4,l-2,t-2,r-l+4,b-t+4);
    board.drawImage(repair,px,py);board.restore();
    if(!j){
      const end=m?739:1725, level=m?932:532;
      board.save();
      board.clip(new Path2D(m?'M711 882L739 882V932Q722 931 711 925Z':
        'M1702 488L1725 488V532Q1704 530 1702 522Z'));
      board.transform(1,.125,0,1,0,-end*.125);
      board.drawImage(photo,end+2,level-50,30,51,end-30,level-50,30,51);
      board.restore();
    }
    const [axis,rise]=s.flex;
    const [a,d,u,v,X,Y]=c.strips[j];
    const under=stamp(a,d,u,v);
    return {x,y,W,H,body:board.canvas,frame,X,Y,under,
       axis,rise,span:r-axis,
       full:field(8.7,7.2,j,x,y,W,H),low:field(12,9,j,x,y,W,H)};
  });
  function ribbons(g,f,j) {
    const {rise,breeze,push,phase:t}=f,force=(.25+breeze*.62)*rise+push*.69;
    for(let n=4*j;n<4*j+4;n++){
      const {cut,x,y,X,Y,ox,oy,L,i}=bowList[n],tail=i>1;
      const pull=f.lace[n],side=X>0?1:-1;
      const sway=(m?1.29:1)*force*(tail?3.92:2.68);
      const dx=sway*(.71*sin(1.91*t+n*.53)+.32*cos(3.18*t-n*.44))+2*f.dx;
      const dy=sway*(.63*cos(1.69*t+n*.72)+.33*sin(2.6*t+n))-.72*push+f.dy;
      const stretch=pull*(m?30:17);
      const u=dx+side*stretch*(tail?.57:.68);
      const v=dy+stretch*(tail?.36:-.94)-f.sho[j]*(tail?-2:2);
      g.save();g.translate(x,y);
      g.transform(1+u*X/(L*L),v*X/(L*L),u*Y/(L*L),1+v*Y/(L*L),0,0);
      g.drawImage(cut,ox,oy);g.restore();
    }
  }
  function ground(f){
    g.save();
    for(let j=0;j<2;j++){
      const p=f.sho[j];
      if(!p)continue;
      const {X,Y,under}=feet[j];
      const a=ease(p/.18);
      g.globalAlpha=a;g.drawImage(under,X,Y);
    }
    g.restore();
  }
  function sneakers(f,fresh){
    for(let j=0;j<2;j++){
      const p=f.sho[j],foot=feet[j];
      const {x,y,W,H,body,frame,axis,span,rise}=foot;
      const pull=f.lace[4*j]||f.lace[4*j+1]||f.lace[4*j+2]||f.lace[4*j+3];
      if(fresh||pull||foot.pull||!!p!==!!foot.lift){
        const partial=!fresh&&!!p===!!foot.lift;
        const arm=partial?Math.min(H,py+ph+16-y):H;
        frame.save();
        if(partial){
          const l=shoes[j].knot[0]-x-(m?145:110);
          frame.beginPath();frame.rect(l,0,m?290:220,arm);frame.clip();
        }
        frame.clearRect(0,0,W,arm);
        frame.drawImage(body,0,0);
        frame.save();frame.translate(-x,-y);ribbons(frame,f,j);frame.restore();
        frame.globalCompositeOperation='source-atop';
        frame.drawImage(foot.light,0,0,W,H);
        if(p){
          frame.globalAlpha=(partial?foot.lift:p)*.73;
          const edge=frame.createLinearGradient(axis-x,0,W,0);
          edge.addColorStop(0,'rgba(255,216,141,0)');
          edge.addColorStop(.68,'rgba(255,216,141,.37)');
          edge.addColorStop(1,'rgba(255,224,166,.08)');
          frame.fillStyle=edge;frame.fillRect(axis-x,0,W-axis+x,H);
        }
        frame.restore();
        if(!partial)foot.lift=p;
        foot.pull=pull;
      }
      g.save();
      g.globalAlpha=max(f.rise,ease(p/.11));
      if(!p)g.drawImage(frame.canvas,x,y);
      else{
        const mid=axis+Math.round(span*.30),lift=p*rise/(span-(mid-axis)/2);
        const strip=(l,r,tilt,offset)=>{
          g.save();
          const y0=l*tilt-offset;
          g.transform(1-tilt*.21,-tilt,0,1,y0*.21,y0);
          g.drawImage(frame.canvas,l-x,0,r-l,H,l,y,r-l,H);
          g.restore();
        };
        strip(x,axis+1,0,0);
        strip(axis,mid+1,lift/2,0);
        strip(mid,x+W,lift,(mid-axis)*lift/2);
      }
      g.restore();
    }
  }
  const gw=ceil(fw*.76),gh=fh*2,gy=fy-floor(fh*.5);
  const grain=surface(br-bx,gh);
  grain.translate(-bx,-gy);grain.clip(cover);grain.drawImage(photo,bx,gy,br-bx,gh,bx,gy,br-bx,gh);
  grain.globalCompositeOperation='multiply';grain.fillStyle='#ffc07c';grain.fillRect(bx,gy,br-bx,gh);
  grain.globalCompositeOperation='source-over';
  grain.drawImage(stamp(0,ih+6,fw,fh,'#916a44'),fx,fy);
  const slit=surface(gw,gh),glint=surface(gw,gh);
  {
    const alpha=slit.createImageData(gw,gh);
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){
      const d=abs(x-gw*.5+.34*(y-gh*.5))/fw;
      const v=ease(min(y,gh-y)/(fh*.61));
      alpha.data[(y*gw+x)*4+3]=255*v*(.79*ease(1-d/.092)+.21*ease(1-d/.183));
    }
    slit.putImageData(alpha,0,0);
  }
  function sweep(phase,level){
    if(level<.003)return;
    const pos=fx+fw*phase-gw*.5,x=floor(pos);
    glint.globalCompositeOperation='source-over';
    glint.clearRect(0,0,gw,gh);glint.drawImage(grain.canvas,bx-x,0);
    glint.globalCompositeOperation='destination-in';
    glint.drawImage(slit.canvas,pos-x,0);
    g.globalAlpha=level;g.drawImage(glint.canvas,x,gy);
  }
  function reflection(f){
    const a=light[37],p=f.book;
    g.save();
    g.globalAlpha=min(.89,.19*f.rise+.24*max(0,-a)+.55*p);
    g.drawImage(metal,fx,fy);
    g.globalCompositeOperation='lighter';
    const free=(1-p)*f.rise;
    sweep(.51+.55*a,free*(.19+.12*a+.15*press[38]));
    if(p)sweep(-.085+1.25*f.flash,p*(m?.97:.84));
    g.restore();
  }
  function typography(f){
    g.drawImage(print.canvas,ix,iy);
    for(const [i,v] of f.type){
      const mat=i<14?black:burnish;
      g.globalAlpha=v*(m?.99:.88);
      const [x,y,r,b]=i===letters.length?line:letters[i];
      g.drawImage(mat,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  const fieldBox=m?[0,269,1060,1130]:[1060,0,2024,685];
  const crowns=m?[0,269,1060,592]:[1420,0,2024,216];
  function region([x,y,r,b]){
    const l=floor(x*sx),a=floor(y*sy);
    g.beginPath();g.rect(l,a,ceil(r*sx)-l,ceil(b*sy)-a);
    g.clip();
  }
  const bookBox=[bx-1,gy-1,br+1,gy+gh+1];
  let wasType=false;
  function draw(t,q=1){
    if(!t&&!events.length){g.drawImage(plate,0,0);lit=null;return;}
    const f=air(t);
    const low=q<.70;
    const fresh=!lit||t<litAt||low!==level||t-litAt>=(low?.047:.031);
    g.save();
    if(fresh){
      branches(f);
      lit=(low?coarse:fine)(f);
      for(const foot of feet)foot.light=(low?foot.low:foot.full)(f);
      litAt=t;level=low;
    }else if(!wasType&&!f.type.length){
      if(!feet.some(foot=>foot.lift||foot.pull)&&!f.sho[0]&&!f.sho[1]&&!f.lace.some(Boolean)){
        for(const box of [crowns,bookBox]){
          g.save();region(box);
          g.drawImage(plate,0,0);g.scale(sx,sy);
          if(box===crowns||m)leaves(f);
          g.drawImage(lit,0,0,w,h);
          if(box===bookBox)reflection(f);
          g.restore();
        }
        g.restore();
        return;
      }
      region(fieldBox);
    }
    g.drawImage(plate,0,0);
    g.scale(sx,sy);
    leaves(f);
    g.globalAlpha=f.rise;g.drawImage(repair,px,py);g.globalAlpha=1;
    if(f.sho[0]||f.sho[1])ground(f);
    g.drawImage(lit,0,0,w,h);
    sneakers(f,fresh);
    reflection(f);
    if(fresh||wasType||f.type.length)typography(f);
    wasType=!!f.type.length;
    g.restore();
  }
  return {draw,layers,w,h,tap,brush,clear,resize};
}
// file: previews can display the local image but deny reads from its canvas.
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
    '<button type="button" class="bhnw-branch" aria-label="등굣길에 햇살과 산들바람 일으키기"></button>'+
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
  const displayWidth=()=>hero.clientWidth*(window.devicePixelRatio||1);
  function fit(){
    try{if(art&&art.resize(displayWidth()))art.draw(t,budget);}
    catch{fallback();}
  }
  if(window.ResizeObserver)new window.ResizeObserver(fit).observe(hero);
  window.addEventListener('resize',fit);
  async function prepare(){
    const id=++ticket,small=phone.matches,k=small?'mobile':'pc';
    fallback();budget=targetBudget=1;
    if(reduced.matches)return;
    try{
      await new Promise(requestAnimationFrame);
      if(id!==ticket)return;
      const plates=await Promise.all(['still/bohumnote-hero-'+(small?'m':'pc')+'-20261123.webp','detail-'+k+'.webp'].map(load));
      if(id!==ticket)return;
      const sample=await samplingImage(plates[0],small);
      if(id!==ticket)return;
      const next=compose(small?mobile:pc,...plates,sample,displayWidth());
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
    if(active(e)&&e.detail===0)art.tap(t,...(phone.matches?mobile:pc).road);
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
      if(paused){t+=.30;art.draw(t,1);}
      return hit;
    }
  };
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync();}).observe(hero);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',prepare);
  phone.addEventListener('change',prepare);
  prepare();
})();
