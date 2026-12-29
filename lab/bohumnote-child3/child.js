/* 보험노트 | 자녀 3판 · 현관에 드는 아침 햇살 */
(() => {
  'use strict';
  const section=document.querySelector('section.bfp-hero--image');
  if(!section||document.querySelector('#bhnw')||!('IntersectionObserver' in window))return;
  const base=new URL('.',document.currentScript.src);
  const phone=matchMedia('(max-width:767px)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');

const pc={"w":2172,"h":724,"ink":[60,219,1157,287],"letters":[[60,222,165,317],[168,219,264,328],[275,220,378,328],[407,219,501,328],[510,221,614,328],[617,219,724,328],[724,228,823,316],[830,291,855,333],[63,368,165,477],[162,368,259,476],[266,368,358,477],[392,368,481,477],[492,368,585,477],[590,369,686,476],[710,368,803,476],[807,369,901,476],[905,368,1004,476],[1009,370,1093,476],[1104,371,1199,477],[1194,449,1217,471]],"parts":{"8":[[63,368,165,407],[63,407,151,477]],"9":[[179,368,257,407],[162,407,259,476]],"18":[[1104,371,1199,437],[1104,437,1185,477]],"19":[[1194,449,1217,471]]},"gold":[710,368,1217,477],"line":[711,495,1200,506],"book":[1311,178,1655,629,1672],"foil":[1359,290,228,122],"shoes":[{"body":"M 1692 618 C 1687 614 1686 589 1690 581 L 1692 580 Q 1693 572 1699 572 C 1702 556 1718 549 1732 543 L 1752 537 C 1757 528 1770 522 1775 516 Q 1776 510 1792 504 L 1795 504 L 1808 492 L 1805 488 Q 1829 463 1847 451 C 1827 453 1806 451 1805 438 Q 1804 433 1813 421 C 1819 412 1841 416 1863 432 Q 1875 428 1884 435 L 1890 433 Q 1901 423 1909 424 Q 1919 424 1930 432 Q 1943 436 1949 451 Q 1962 446 1970 455 Q 1981 447 1989 445 Q 1986 428 1995 419 L 2021 420 Q 2034 421 2026 457 C 2034 480 2047 548 2045 579 Q 2054 602 2024 613 C 1946 620 1863 642 1787 637 Q 1723 628 1692 618 Z","toe":[1754,561,41,18],"knot":[1868,445],"bows":[{"path":"M 1863 433 C 1848 422 1829 415 1818 417 Q 1813 418 1810 426 C 1793 447 1822 455 1847 451 L 1859 446 Q 1859 439 1863 433 Z M 1810 434 Q 1813 430 1838 436 Q 1813 439 1810 434 Z","tip":[1806,436]},{"path":"M 1879 437 L 1890 433 Q 1900 423 1909 424 Q 1918 424 1930 432 Q 1944 436 1948 451 L 1945 456 Q 1924 439 1911 439 Q 1901 438 1895 446 Q 1888 441 1878 440 Z","tip":[1945,447]},{"path":"M 1859 445 Q 1832 459 1805 487 L 1807 491 Q 1836 469 1860 457 Z","tip":[1806,489]},{"path":"M 1874 444 C 1883 451 1888 455 1892 460 Q 1895 469 1900 472 L 1905 486 L 1901 490 Q 1888 467 1872 455 Q 1867 449 1874 444 Z","tip":[1903,487]}]},{"body":"M 1764 638 Q 1760 631 1762 606 Q 1763 601 1767 599 Q 1768 592 1775 591 C 1778 575 1798 566 1810 561 L 1813 561 L 1826 555 Q 1830 548 1850 537 Q 1852 533 1869 519 L 1876 518 L 1891 507 L 1887 505 Q 1902 489 1920 474 C 1900 474 1889 465 1891 451 C 1894 442 1903 435 1915 439 Q 1934 442 1944 452 Q 1960 445 1970 455 C 1983 447 1992 439 2013 453 C 2034 457 2041 477 2028 491 Q 2051 479 2076 472 Q 2070 445 2080 438 L 2105 440 C 2117 440 2112 460 2108 480 Q 2115 504 2117 519 L 2120 522 Q 2130 563 2128 586 Q 2133 589 2132 597 Q 2137 603 2133 628 C 2130 646 2064 641 1977 657 C 1912 669 1792 650 1764 638 Z","toe":[1852,581,57,22],"knot":[1958,465],"bows":[{"path":"M 1946 453 Q 1930 440 1913 439 C 1900 435 1888 447 1892 459 Q 1897 472 1921 473 L 1944 467 Q 1942 458 1946 453 Z M 1896 453 C 1901 453 1920 454 1935 458 Q 1901 464 1896 453 Z","tip":[1892,453]},{"path":"M 1964 455 L 1973 454 Q 1990 437 2013 453 C 2040 459 2042 486 2022 491 C 2005 499 1992 490 1980 485 L 1971 474 L 1962 465 Q 1962 460 1964 455 Z M 1981 467 Q 1996 470 2013 468 Q 2018 474 2010 481 Q 2005 484 1981 467 Z","tip":[2034,474]},{"path":"M 1945 465 C 1923 470 1910 483 1887 504 L 1888 507 Q 1914 490 1947 477 Z","tip":[1888,506]},{"path":"M 1959 466 Q 1978 474 1982 488 Q 1994 513 2001 538 C 1993 525 1973 491 1958 475 Q 1955 470 1959 466 Z","tip":[2000,536]}]}],"patch":[1790,404,260,145],"garden":[1918,445]};
const mobile={"w":1122,"h":1192,"ink":[40,49,737,402],"letters":[[42,54,142,143],[145,49,237,152],[244,50,340,152],[363,51,451,153],[459,53,554,153],[557,51,655,153],[655,60,746,141],[751,119,777,158],[46,184,143,287],[140,184,234,285],[240,184,329,287],[362,184,448,287],[459,184,548,287],[554,186,649,286],[41,316,140,423],[143,317,243,424],[249,315,351,423],[355,317,442,424],[455,317,554,424],[552,396,576,420]],"parts":{"8":[[46,184,143,220],[46,220,131,287]],"9":[[157,184,232,220],[140,220,234,285]],"18":[[455,317,554,385],[455,385,540,424]],"19":[[552,396,576,420]]},"gold":[41,315,576,424],"line":[40,442,575,451],"book":[111,490,509,986,525],"foil":[164,625,277,148],"shoes":[{"body":"M 530 971 Q 522 968 523 943 Q 522 928 527 924 Q 528 915 535 914 C 538 897 552 887 573 877 L 594 869 Q 602 858 620 846 Q 621 839 636 830 L 640 829 L 658 812 Q 641 823 642 812 L 662 793 C 672 783 684 776 696 765 C 674 772 644 770 641 754 C 637 727 673 713 713 745 Q 725 738 738 747 Q 757 734 772 736 C 798 736 818 748 821 765 L 826 768 Q 840 760 851 771 Q 858 765 872 761 Q 866 738 879 727 L 907 729 C 923 733 915 754 910 772 C 934 802 950 873 945 923 Q 953 941 922 964 C 827 972 749 1003 645 994 Q 554 984 530 971 Z","toe":[599,900,51,22],"knot":[719,757],"bows":[{"path":"M 713 745 C 675 716 644 723 641 749 C 639 770 669 776 707 760 Q 708 750 713 745 Z M 647 748 C 662 737 678 738 699 749 Q 661 760 647 748 Z","tip":[642,751]},{"path":"M 731 751 L 739 747 Q 762 731 782 737 Q 815 742 821 765 Q 798 752 779 751 Q 766 750 756 759 Q 745 754 728 753 Z","tip":[819,762]},{"path":"M 707 760 Q 681 770 642 812 Q 641 821 650 815 C 670 798 692 783 710 772 Z","tip":[644,816]},{"path":"M 724 759 Q 738 765 750 774 L 762 791 L 773 811 L 765 819 Q 741 785 725 771 Q 719 767 724 759 Z","tip":[769,814]}]},{"body":"M 616 993 Q 611 987 615 956 Q 616 950 621 947 Q 622 939 630 937 C 633 921 653 909 668 903 L 689 895 Q 695 886 720 870 Q 723 865 744 852 L 748 851 L 761 838 L 750 834 L 765 819 Q 781 802 799 791 C 773 794 750 789 750 772 C 750 757 764 750 776 751 Q 802 753 826 768 Q 840 760 851 771 C 874 757 885 760 905 771 C 932 775 945 795 926 811 Q 961 798 986 790 Q 975 759 992 750 L 1022 752 C 1040 753 1029 783 1027 800 Q 1038 828 1041 849 L 1045 853 Q 1059 904 1059 927 Q 1065 929 1064 939 Q 1068 947 1066 973 C 1065 1001 978 998 877 1019 C 799 1036 647 1016 616 993 Z","toe":[723,926,70,28],"knot":[837,780],"bows":[{"path":"M 826 768 C 801 752 772 745 758 757 Q 742 771 758 785 Q 774 798 806 790 L 820 784 Q 819 777 826 768 Z M 756 770 Q 775 764 801 775 Q 769 782 756 770 Z","tip":[750,771]},{"path":"M 847 772 L 852 770 Q 877 752 905 771 C 945 779 946 811 912 816 Q 894 820 868 805 L 857 793 L 839 784 Q 841 776 847 772 Z M 871 787 Q 899 785 917 794 Q 904 811 871 787 Z","tip":[934,797]},{"path":"M 820 782 C 795 792 777 804 750 834 Q 749 839 756 836 Q 789 809 824 796 Z","tip":[753,836]},{"path":"M 840 784 Q 860 792 874 816 Q 889 845 900 872 Q 898 879 891 870 Q 863 824 838 795 Q 836 791 840 784 Z","tip":[898,872]}]}],"patch":[631,720,320,164],"garden":[1002,686]};
// One exposure is the reference for every surface, including the first frame.
function compose(c,photo,detail,sample=photo) {
  const {w,h,ink,letters,parts,line,shoes,book,foil,patch,garden:[jamb,ledge]}=c;
  const m=h>w, [bx,by,br,bb,pages]=book, [fx,fy,fw,fh]=foil;
  const [ix,iy,iw,ih]=ink, [px,py,pw,ph]=patch;
  const {sin,cos,hypot,abs,min,max,ceil,floor,exp}=Math;
  const clip=(x,a=0,b=1)=>min(b,max(a,x)), ease=x=>(x=clip(x),x*x*(3-2*x));
  const inBox=(x,y,b,p=0)=>x>=b[0]-p&&y>=b[1]-p&&x<b[2]+p&&y<b[3]+p;
  function surface(width,height,read=false){
    const el=document.createElement('canvas');el.width=width;el.height=height;
    return el.getContext('2d',read?{willReadFrequently:true}:undefined);
  }
  const g=surface(w,h), layers=[g.canvas];
  g.canvas.style.width=g.canvas.style.height='100%';
  const bodies=shoes.map(s=>new Path2D(s.body));
  const bowList=shoes.flatMap(({knot:[x,y],bows},j)=>bows.map(({path,tip:[u,v]},i)=>{
    const shape=new Path2D(path);
    const X=u-x,Y=v-y,L=hypot(X,Y), r=ceil(L)+34;
    const a=surface(r*2,r*2);a.translate(r-x,r-y);
    a.clip(shape,'evenodd');a.drawImage(photo,0,0);
    return {j,i,x,y,u,v,X,Y,L,r,shape,cut:a.canvas};
  }));
  function stamp(sx,sy,W,H,color){
    const a=surface(W,H);a.drawImage(detail,sx,sy,W,H,0,0,W,H);
    if(color){a.globalCompositeOperation='source-in';a.fillStyle=color;a.fillRect(0,0,W,H);}
    return a.canvas;
  }
  const black=stamp(0,0,iw,ih,'#00020a'),burnish=stamp(0,0,iw,ih,'#552100');
  const metal=stamp(0,ih+4,fw,fh),glint=surface(fw,fh);
  // Re-register the printed strokes so a gust on a nearby blank spot cannot
  // lighten the navy type. Retain the original antialiasing at the edges.
  const print=surface(iw,ih);
  print.drawImage(photo,ix,iy,iw,ih,0,0,iw,ih);
  print.globalCompositeOperation='destination-in';print.drawImage(black,0,0);
  let events=[],trail=[],prev;
  function clear(){events.length=trail.length=0;prev=null;}
  function hit(t,x,y) {
    for(let i=letters.length-1;i>=0;--i) {
      if((parts[i]||[letters[i]]).some(r=>inBox(x,y,r)))return {kind:'letter',i};
    }
    if(inBox(x,y,line,4))return {kind:'letter',i:20};
    if(x>=bx-1&&x<pages+1&&y>=by-4&&y<=bb+1)return {kind:'book'};
    if(inBox(x,y,[px,py,px+pw,py+ph],12)){
      let best=1e5,id=-1;
      // A loop's hole belongs to it. At the knot, select by side of the touch.
      for(let n=bowList.length-1;n>=0;n--){
        const a=bowList[n],dx=x-a.x,dy=y-a.y;
        if(g.isPointInPath(a.shape,x,y,'evenodd'))return {kind:'lace',i:n,j:a.j};
        const p=clip((dx*a.X+dy*a.Y)/(a.L*a.L),.13,1);
        const d=hypot(dx-a.X*p,dy-a.Y*p)/(a.i<2?m?26:20:m?14:10);
        if(d<best){best=d;id=n;}
      }
      if(best<=1)return {kind:'lace',i:id,j:bowList[id].j};
    }
    for(let j=1;j>=0;--j)if(g.isPointInPath(bodies[j],x,y))return {kind:'shoe',j};
    return {kind:x>=jamb&&y<ledge+10?'window':'wall'};
  }
  function tap(t,x,y){
    const e=hit(t,x,y);
    if(events.length>=24)events.shift();
    events.push({...e,t,x,y});
    return e.kind;
  }
  function brush(t,x,y,touch,down){
    const last=down||prev;prev={u:x,v:y,t};
    if(!last||!down&&t-last.t>.42)return;
    const dx=x-last.u,dy=y-last.v,l=hypot(dx,dy);
    if(l<1.2)return;
    const mag=clip(l/max(.017,t-last.t)/1650,.04,1)*(touch?1.35:1);
    if(trail.length>=20)trail.shift();
    trail.push({t,x,y,u:mag*dx/l,v:mag*dy/l});
    if(touch&&(down||!events.length||t-events[events.length-1].t>.33))tap(t,x,y);
  }

  // One slowly changing pressure signal drives branches, their shadows and bows.
  function air(t){
    const s=t*.983+.36*sin(.538*t-.9)+.13*sin(1.31*t);
    const puff=(.5+.5*sin(s+.5))**3*(.75+.23*cos(.327*t));
    const breeze=.23+puff+.17*(.5+.5*sin(1.766*t-1.65))**4;
    const f={t,breeze,rise:ease(t/.93),dx:0,dy:0,push:0,sho:[0,0],stroke:[-1,-1],
      lace:new Float32Array(8),type:[],book:0,flash:-1,where:null};
    for(let n=trail.length-1;n>=0;n--){
      const e=trail[n],a=t-e.t;
      if(a>1.25){trail.splice(n,1);continue;}
      const v=.24*ease(a/.17)*exp(-a*3.7);
      f.dx+=v*e.u;f.dy+=v*e.v;
    }
    f.dx=clip(f.dx,-1,1);f.dy=clip(f.dy,-1,1);
    f.push=.42*hypot(f.dx,f.dy);
    for(let n=events.length-1;n>=0;--n){
      const e=events[n],a=(t-e.t)/(m?1.16:1),{kind,j,i}=e;
      if(a<0)continue;
      if(a>2.68){events.splice(n,1);continue;}
      const held=ease(a/.16)*(1-ease((a-.27)/.67));
      const gust=ease(a/.4)*(1-ease((a-.42)/1.92));
      const large=kind==='window'||kind==='wall';
      const p=(large?1:kind==='shoe'?.32:kind==='book'?.19:kind==='lace'?.14:.08)*gust;
      if(p>f.push){f.push=p;f.where=large?e:null;}
      if(kind==='letter'&&held)f.type.push([i,held]);
      if(kind==='book'&&held>f.book){f.book=held;f.flash=a;}
      if(kind==='shoe'&&a<1.13){
        f.sho[j]=max(f.sho[j],ease(a/.18)*(1-ease((a-.24)/.54)));
        if(f.stroke[j]<0)f.stroke[j]=a;
        else if(f.stroke[j]<.18&&a<.78)f.stroke[j]+=clip((.18-f.stroke[j])/.18)*(a-f.stroke[j]);
      }
      if(kind==='lace'){
        const pull=ease(a/.19)*(1-ease((a-.29)/.32))+
          .36*sin((a-.49)*14.8)*exp(-max(0,a-.49)*3.6)*ease((a-.46)/.13)*(1-ease((a-1.1)/.75));
        if(abs(f.lace[i])<abs(pull))f.lace[i]=pull;
      }
    }
    return f;
  }

  // Two overlapping screens of leaf clusters. Each ellipse is an optical
  // density kernel, never drawn in the scene. Soft shoulders make a penumbra.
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
    // Smooth interstices at the scale of the solar disc.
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
  const tilt=m?.19:.103;
  const motions=new Float32Array(4*128);
  function branches(f){
    const {t,dx,dy,breeze}=f,push=f.push*1.7;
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

  // The light field lives in projected coordinates. Rays meet the low floor,
  // then break over a vertical cover, an arched vamp or the two oak planes.
  function lightGrid(sx,sy){
    const W=ceil(w/sx),H=ceil(h/sy),n=W*H;
    const map=surface(W,H),image=map.createImageData(W,H),pixels=image.data;
    const sunny=surface(W,H),light=sunny.createImageData(W,H),sky=light.data;
    const tmp=surface(W,H,true);tmp.imageSmoothingQuality="high";
    tmp.scale(W/w,H/h);
    tmp.fillStyle='red';tmp.fill(bodies[0]);tmp.fillStyle='lime';tmp.fill(bodies[1]);
    const which=tmp.getImageData(0,0,W,H).data;
    tmp.drawImage(sample,0,0,w,h);
    let film;
    try{film=tmp.getImageData(0,0,W,H).data;}catch{/* Local files may disable canvas sampling. */}
    const U=new Float32Array(n),V=new Float32Array(n),part=new Uint8Array(n);
    const x0=new Float32Array(n),y0=new Float32Array(n),amp=new Float32Array(n),bias=new Float32Array(n);
    const index=new Uint32Array(n),branch=new Uint16Array(n),blend=new Float32Array(n);
    // Recover the photographed openings in the canopy. Only this low-frequency
    // illumination is resampled. The grain and the heavy architectural shadows stay put.
    const exposure=new Float32Array(n),span=new Float32Array(n),ceiling=new Float32Array(n);
    let count=0;
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const k=4*(j*W+i),x=(i+.5)*w/W,y=(j+.5)*h/H;
      const luma=film?film[k+1]:-1;
      const r=x-jamb;
      const ground=m?891-.018*x:598-.033*x;
      const foot=m?988:630;
      const shoe=which[k+1]>100?2:which[k]>100?1:0;
      let base=ground,height=0,kind=0,gain=1,offset=0;
      if(shoe){
        kind=3+shoe;
        const [tx,,rx]=shoes[shoe-1].toe;
        const z=(x-tx)/rx;
        base=foot+(shoe===2?(m?33:29):5)-max(0,z-1.1)*(m?12:9)-max(0,-z)*7;
        height=max(0,base-y);
        // The toe rolls away from the light. The upper has a steeper normal than the sole.
        const roll=exp(-.83*z*z)*ease((height-31)/61);
        base-=roll*16;
        height=height*(.86+.08*cos(z*1.55))+roll*14;
        gain=(.36+.58*ease(height/90))*(shoe===1?.94:1)*ease(height/24);
        offset=film?clip((225-luma)/234,-.04,.25):.13;
      }else if(x>=bx&&x<br+1&&y>=by&&y<bb){
        kind=3;base=bb;height=base-y;
        gain=.39+.60*ease((x-bx)/(br-bx))+.16*ease((y-by)/380);
        if(x<bx+26||x>br-50&&x<br-27)gain*=.60;
      }else if(x>br-1&&x<pages&&y>by&&y<bb){
        kind=2;base=bb;height=base-y;gain=.54;
      }else if(x>=jamb&&y<ledge){
        continue;
      }else if(x>=(m?817:1420)&&x<jamb&&y<(m?918:600)){
        kind=2;base=m?918:600;height=base-y;
        const strip=m?x-860:x-1701;
        gain=(.28+.79*ease(strip/30))*(1-.95*ease((x-jamb+66)/25));
        if(film){
          offset=.02;
          exposure[j*W+i]=clip((luma-119)/96);
          span[count]=.83*ease(strip/41)*ease((ledge-14-y)/76);
        }
      }else if(y>=ground){
        kind=1;base=y;
        const side=m?.85+.32*x/w:.28+.92*ease((x-100)/1410);
        gain=side*(.32+.68*ease((y-ground)/57));
        if(film){
          // Preserve the dark stationary cast shadows and their contact edges.
          gain*=ease((luma-77)/98);
          offset=.01;
          exposure[j*W+i]=clip((luma-(m?164:181))/62);
          span[count]=ease((y-(m?1010:614))/40)*ease((h-y)/19);
        }
        const under=ease((x-bx+45)/62)*(1-ease((x-br+20)/63));
        gain*=1-.96*under*ease((bb+25-y)/23);
        if(!m){
          const dist=y-(692-.048*x);
          gain*=1-.63*ease((dist+21)/10)*(1-ease((dist-4)/11));
        }
      }else{
        height=ground-y;
        gain=.017+.13*ease((y-ground+178)/165)+.036*ease((x/w-.42)/.25);
      }
      // Foreground lengthening, stronger defocus at the left edge.
      const d=base-foot+tilt*r;
      const stretch=(m?2.98:3.87)*(1-.17*clip(d/173,-1,1));
      const u=(.59+.000046*r)*r-.77*height-.11*d;
      const v=stretch*d-.83*height;
      const haze=m?1.06:.81+.29*ease((x-320)/1320);
      const pos=65+(u*.0032+v*.0046)+.31*sin(.008*u-.006*v);
      U[count]=277+u*.104;V[count]=277+v*.104;
      branch[count]=(pos|0)*4;blend[count]=pos-(pos|0);
      part[count]=kind;x0[count]=x;y0[count]=y;
      amp[count]=gain*haze;bias[count]=offset;index[count]=k;
      ceiling[count]=film?clip((249-luma)/62,.065,1.26):.53;
      count++;
    }
    for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){
      const p=i+W*j;
      exposure[p]=.42*exposure[p]+.14*(exposure[p-1]+exposure[p+1])+.15*(exposure[p-W]+exposure[p+W]);
    }
    function render(f){
      const force=f.where, boost=f.push*(m?1.24:1);
      for(let i=0;i<count;i++){
        const b=branch[i],r=blend[i],x=U[i],y=V[i],kind=part[i];
        const dx=leafMotion(b,r),dy=leafMotion(b+1,r),ax=leafMotion(b+2,r),ay=leafMotion(b+3,r);
        const d=density(near,x+dx,y+dy)+.76*density(far,x*1.23-38-ax,y*1.23-56+ay);
        let energy=1.53/(1+d*1.33)-.60;
        const k=index[i];
        if(span[i]>.001){
          const p=k>>2;
          // Cross the gradient of each photographed opening at a rate determined
          // by the same two sprays of leaves, compressed by the floor perspective.
          const off=(kind===1?(m?3.6:2.35):6.3)*(dy+.64*ax-.41*ay+.30*dx)/sy;
          const a=clip(((p/W)|0)+off,0,H-1.01);
          const lo=a|0,o=lo*W+p%W;
          const diff=(exposure[o]+(a-lo)*(exposure[o+W]-exposure[o]))-exposure[p];
          energy=energy*(1+(m?.16:-.12)*span[i])+(m?.86:1)*span[i]*diff*(kind===1?1.22:1.19);
        }
        let a=amp[i], extra=0;
        if(force){
          const u=(x0[i]-force.x)/(m?276:406),v=(y0[i]-force.y+.18*(x0[i]-force.x))/(m?170:150);
          const local=boost/(1+u*u+v*v);
          a+=local*(kind===0?.60:kind===1?.45:.26);
          // The gust opens the leaves: the flare follows the gaps, never a plain disc.
          extra=local*(.12+.42*clip(energy+.34))*(kind===1?min(1,2*amp[i]):1);
        }
        const z=(energy*(1+boost*.45)+bias[i])*a*f.rise+extra;
        // A lighter blend changes the exposure without flattening the stone or
        // cloth texture. Restrict it by the available headroom in this photograph.
        if(z<0){
          pixels[k]=kind===2?83:84;pixels[k+1]=kind===2?29:51;pixels[k+2]=kind===2?6:35;
          pixels[k+3]=min(kind===0?24:kind===2?151:107,-z*(kind===2?148:kind===1?108:103));
          sky[k+3]=0;
        }else{
          pixels[k+3]=0;
          const lum=kind===3?min(18,z*20):min(ceiling[i]*(58+110*extra),z*(kind===2?91:kind===1?71:kind===0?40:52));
          sky[k]=255;sky[k+1]=kind===3?242:kind===2?204:227;
          sky[k+2]=kind===3?248:kind===2?143:175;sky[k+3]=lum;
        }
      }
      map.putImageData(image,0,0);g.drawImage(map.canvas,0,0,w,h);
      sunny.putImageData(light,0,0);
      g.globalCompositeOperation='lighter';g.drawImage(sunny.canvas,0,0,w,h);
      g.globalCompositeOperation='source-over';
    }
    return render;
  }
  function sunOnShoe(f){
    for(let j=0;j<2;j++){
      const age=f.stroke[j];
      if(age<0)continue;
      const [tx,ty,rx]=shoes[j].toe;
      const e=ease(age/.18)*(1-ease((age-.44)/.52));
      const x=tx+rx*(3.45-age*11.9);
      const grad=g.createLinearGradient(x-1.96*rx,ty-rx,x+1.96*rx,ty+rx);
      grad.addColorStop(0,'rgba(249,212,152,.045)');
      grad.addColorStop(.29,'rgba(252,223,182,.104)');
      grad.addColorStop(.48,'rgba(255,229,184,.173)');
      grad.addColorStop(.64,'rgba(255,227,171,.16)');
      grad.addColorStop(1,'rgba(255,207,151,.04)');
      g.save();g.clip(bodies[j]);
      if(!j){const open=new Path2D();open.rect(0,0,w,h);open.addPath(bodies[1]);g.clip(open,'evenodd');}
      g.globalAlpha=e*(m?1:.95);g.globalCompositeOperation='lighter';g.fillStyle=grad;
      g.fillRect(px-190,py-40,w-px+190,h-py+40);g.restore();
    }
  }

  // Defocused garden. Advect the real colour samples with a coarse lattice
  // of independently bending leaf groups, including changes in aperture.
  function outside(scale){
    const W=ceil((w-jamb)*scale), H=ceil(ledge*scale);
    const tile=surface(W,H,true);
    tile.drawImage(sample,jamb*sample.width/w,0,(w-jamb)*sample.width/w,ledge*sample.height/h,0,0,W,H);
    if(!m){
      // Only the rear pull tab crosses the bottom of the garden. Extend the
      // foliage behind it before displacing light, then restore the tab.
      tile.drawImage(sample,(jamb+62)*sample.width/w,389*sample.height/h,59*sample.width/w,
                     26*sample.height/h,62*scale,415*scale,59*scale,H-415*scale);
    }
    let src;
    try{src=tile.getImageData(0,0,W,H).data;}
    catch{
      // file:// can prohibit pixel reads. Keep the photograph animated using
      // overlapping sections, with a feathered handoff well inside each cut.
      const strips=[];
      for(let y=0;y<ledge;y+=103){
        const z=surface(w-jamb,214);
        z.drawImage(photo,-jamb,53-y);z.globalCompositeOperation='destination-in';
        const grad=z.createLinearGradient(0,0,0,214);
        grad.addColorStop(0,'transparent');grad.addColorStop(.23,'#000');
        grad.addColorStop(.74,'#000');grad.addColorStop(1,'transparent');
        z.fillStyle=grad;z.fillRect(0,0,w-jamb,214);strips.push(z.canvas);
      }
      return f=>{
        g.save();g.beginPath();g.rect(jamb,0,w-jamb,ledge);g.clip();
        strips.forEach((a,i)=>{
          const r=f.rise*(.36+f.breeze*.55+f.push);
          const dx=r*(10*sin(.84*f.t+i)+4*sin(1.59*f.t+i*.43))+f.dx*5;
          const dy=r*7*cos(1.13*f.t+i*.91)+f.dy*4;
          g.drawImage(a,jamb+dx,i*103-53+dy,a.width*(1+.06*r),214);
        });
        g.restore();
      };
    }
    const image=tile.createImageData(W,H), out=image.data;
    const step=16, cols=ceil(W/step)+1,rows=ceil(H/step)+1;
    const dx=new Float32Array(cols*rows),dy=new Float32Array(dx.length),ap=new Float32Array(dx.length);
    return f=>{
      const {t,push,breeze,rise}=f;
      const wind=(.40+breeze*.64+push*(m?1.24:1))*rise;
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
        const n=j*cols+i;
        const local=f.where?.kind==='window'?push/(1+((j*step/scale-f.where.y)/141)**2+((i*step/scale+jamb-f.where.x)/139)**2):0;
        const r=(j*.397+i*.16)*.5/scale,s=(i*.383-j*.19)*.5/scale;
        const p=.96*t+.34*sin(t*.58+r),ang=t*1.44+s;
        dx[n]=scale*(wind*(10*sin(p+r)+4.6*cos(ang-s*.4+r*1.3)+3.8*sin(s*1.36+t*.8))+push*11+local*20+f.dx*11);
        dy[n]=scale*(wind*(6*cos(ang+r*.79)+3.7*sin(s*.96+.72*t-r*1.31))-push*4-local*3+f.dy*9);
        ap[n]=wind*(.65*sin(p*1.34+r*1.43)+.5*cos(ang+r*.8))+.42*push+.95*local;
      }
      for(let j=0;j<H;j++){
        const row=(j>>4)*cols,ty=(j&15)/16;
        const edge=clip((H-j-1)/(scale*23));
        for(let i=0;i<W;i+=step){
          const k=row+(i>>4),end=min(W,i+step),z=k+cols;
          let u=dx[k]*(1-ty)+dx[z]*ty,v=dy[k]*(1-ty)+dy[z]*ty,l=ap[k]*(1-ty)+ap[z]*ty;
          const du=(dx[k+1]*(1-ty)+dx[z+1]*ty-u)/step,dv=(dy[k+1]*(1-ty)+dy[z+1]*ty-v)/step;
          const dl=(ap[k+1]*(1-ty)+ap[z+1]*ty-l)/step;
          for(let x=i;x<end;x++,u+=du,v+=dv,l+=dl){
            const a=clip(x+u*edge*min(1,(u<0?x:W-x-1)/(abs(u)+scale*14)),0,W-1.001);
            const b=clip(j+v*edge*min(1,j/(abs(v)+scale*8)),0,H-1.001);
            const A=a|0,B=b|0;
            const p=a-A,q=b-B;
            const src1=(A+B*W)*4,src2=src1+W*4,to=(x+j*W)*4;
            const aa=(1-p)*(1-q),ab=p*(1-q),ac=(1-p)*q,ad=p*q;
            const R=src[src1]*aa+src[src1+4]*ab+src[src2]*ac+src[src2+4]*ad;
            const G=src[src1+1]*aa+src[src1+5]*ab+src[src2+1]*ac+src[src2+5]*ad;
            const Bc=src[src1+2]*aa+src[src1+6]*ab+src[src2+2]*ac+src[src2+6]*ad;
            const glow=l*edge*(7+clip((G-118)/85)*22);
            out[to]=R+glow*1.09;out[to+1]=G+glow;out[to+2]=Bc+glow*.67;out[to+3]=255;
          }
        }
      }
      tile.putImageData(image,0,0);
      g.globalAlpha=clip(f.rise*2+f.push);g.drawImage(tile.canvas,jamb,0,w-jamb,ledge);g.globalAlpha=1;
    };
  }
  const fine=lightGrid(6,4.5),coarse=lightGrid(8.8,6.3),garden=outside(.5),smallGarden=outside(.33);

  // A local squeeze is confined above the rand. The feathered patch narrows
  // downwards to keep the sole and the stone underneath exactly registered.
  const toes=shoes.map(({toe:[x,y,rx,ry]},j)=>{
    const r=ceil(rx*1.19),s=ceil(ry*1.65),a=surface(2*r,2*s);
    a.drawImage(photo,x-r,y-s,2*r,2*s,0,0,2*r,2*s);
    a.globalCompositeOperation='destination-in';
    a.scale(r,s);const grad=a.createRadialGradient(1,1,.38,1,1,1);
    grad.addColorStop(0,'black');grad.addColorStop(1,'transparent');
    a.fillStyle=grad;a.fillRect(0,0,2,2);
    return f=>{
      const p=f.sho[j];
      if(!p)return;
      const dy=(m?10:5.6)*p;
      g.save();g.clip(bodies[j]);
      g.drawImage(a.canvas,x-r,y-s+dy,2*r,2*s-dy);g.restore();
    };
  });
  function ribbons(f){
    const {rise,breeze,push,t}=f,force=(.19+breeze*.69)*rise+push*.75;
    const tug=f.lace.some(a=>abs(a)>.002);
    if(!force&&!tug&&!f.dx&&!f.dy)return;
    g.globalAlpha=tug?1:clip(force*4);
    g.drawImage(detail,300,ih+4,pw,ph,px,py,pw,ph);
    g.globalAlpha=1;
    for(let n=0;n<bowList.length;n++){
      const {cut,x,y,X,Y,r,L,i,j}=bowList[n],tail=i>1;
      const pull=f.lace[n],side=X>0?1:-1;
      const sway=(m?1.2:1)*force*(tail?3.6:2.3);
      const dx=sway*(.71*sin(1.91*t+n*.53)+.32*cos(3.18*t-n*.44))+2*f.dx;
      const dy=sway*(.63*cos(1.69*t+n*.72)+.33*sin(2.6*t+n))-.72*push+f.dy;
      const lift=pull*(m?26:18);
      const u=dx+side*lift*(tail?.58:.68),v=dy+lift*(tail?.83:-.94);
      // Displacement grows with distance along each strand, pinning the knot.
      g.save();g.translate(x,y);
      g.transform(1+u*X/(L*L),v*X/(L*L),u*Y/(L*L),1+v*Y/(L*L),0,0);
      g.drawImage(cut,-r,-r);g.restore();
    }
  }

  // Hinge the front board about its spine. A thin strip of page edges is
  // exposed as the board lifts, with the base of the book staying planted.
  const cover=new Path2D();
  cover.roundRect(bx,by,br-bx,bb-by,[11,19,17,7]);
  cover.rect(br-(m?63:50),by-3,m?20:16,bb-by+3);
  const cloth=surface(br-bx,bb-by);
  cloth.translate(-bx,-by);cloth.clip(cover);
  cloth.drawImage(photo,0,0);
  function hinge(p){
    const d=p*(m?9:6);
    g.translate(bx,bb);g.transform(1-d*.59/(br-bx),-d/(br-bx),0,1,0,0);g.translate(-bx,-bb);
  }
  function board(f){
    if(f.book<=0)return;
    g.save();
    const d=f.book*(m?9:6);
    // Uncovered paper follows the two curved corners of the board, narrowing
    // to zero at the binding. Its lower edge is in the shade of the cover.
    const edge=g.createLinearGradient(0,bb-d-9,0,bb);
    edge.addColorStop(0,'#ffedd3');edge.addColorStop(.53,'#bd9868');
    edge.addColorStop(.78,'#efcd9e');edge.addColorStop(1,'#714b2d');
    g.save();g.globalAlpha=f.book;
    g.beginPath();
    g.moveTo(bx+30,bb-2);g.lineTo(br-16,bb-2);
    g.quadraticCurveTo(br+3,bb-3,br+3,bb-24);
    g.lineTo(br+3,by+16);
    g.quadraticCurveTo(br+2,by+5,br-12,by+4);
    g.lineTo(br-d-10,bb-d-8);
    g.lineTo(bx+30,bb-2);g.closePath();g.fillStyle=edge;g.fill();
    g.restore();
    hinge(f.book);g.clip(cover);
    g.drawImage(photo,bx-2,by-4,br-bx+4,bb-by+6,bx-2,by-4,br-bx+4,bb-by+6);
    g.restore();
  }
  function reflection(f){
    g.save();hinge(f.book);
    // Grazing light brings up the real linen weave instead of painting a glint.
    const glow=clip((.087+.078*sin(f.t*1.38+.72*sin(.56*f.t))+.05*f.push)*f.rise+.20*f.book);
    if(glow>.002){
      g.globalCompositeOperation='lighter';g.globalAlpha=glow;
      g.drawImage(cloth.canvas,bx,by);
      g.globalAlpha=1;g.globalCompositeOperation='source-over';
    }
    if(f.flash>=0){
      const a=f.flash;
      const p=ease(a/.78);
      const center=fw*(1.17-1.56*p);
      const grad=glint.createLinearGradient(center-74,0,center+49,45);
      grad.addColorStop(0,'#ad6c2c');grad.addColorStop(.19,'#c78e3d');grad.addColorStop(.48,'#fffde4');
      grad.addColorStop(.64,'#fff6bc');grad.addColorStop(.94,'#aa6e23');grad.addColorStop(1,'#a16c32');
      glint.globalCompositeOperation='source-over';glint.clearRect(0,0,fw,fh);glint.drawImage(metal,0,0);
      glint.globalCompositeOperation='source-in';glint.fillStyle=grad;glint.fillRect(0,0,fw,fh);
      g.globalAlpha=f.book*(m?.77:.66);g.drawImage(glint.canvas,fx,fy);
    }
    g.restore();
  }
  function typography(f){
    g.drawImage(print.canvas,ix,iy);
    for(const [i,v] of f.type){
      const mat=i<14?black:burnish;
      g.globalAlpha=v*(m?.98:.89);
      for(const [x,y,r,b] of (parts[i]||[i===20?line:letters[i]]))
        g.drawImage(mat,x-ix,y-iy,r-x,b-y,x,y,r-x,b-y);
    }
    g.globalAlpha=1;
  }
  function draw(t,q=1){
    g.drawImage(photo,0,0,w,h);
    if(!t&&!events.length)return;
    const f=air(t);
    branches(f);
    const low=q<.70;
    (low?smallGarden:garden)(f);
    if(!m){
      g.save();g.clip(bodies[0]);g.drawImage(photo,jamb-5,400,w-jamb+5,56,jamb-5,400,w-jamb+5,56);g.restore();
    }
    board(f);
    toes[0](f);toes[1](f);
    ribbons(f);
    (low?coarse:fine)(f);
    sunOnShoe(f);reflection(f);
    typography(f);
  }
  return {draw,layers,w,h,tap,brush,clear};
}

// file: previews can display the local image but deny reads from its canvas.
// A miniature of just the sampled regions supplies illumination there.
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
    '<button type="button" class="bhnw-branch" aria-label="창밖에 산들바람 일으키기"></button>'+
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
      const sample=await samplingImage(plates[0],small);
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
    if(active(e)&&e.detail===0)art.tap(t,art.w*.965,art.h*.24);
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
