// All editor geometry uses the exported image's pixel coordinates.
export const WIDTH = 1600;
export const HEIGHT = 2000;
export const COLORS = {
  // hi·edge: 형광펜(밝은 칠)과 색깔펜 테두리(2026-12-07 이사님 '눈에 잘 띄게')
  yellow: { name: '노랑', paper: '#F8E2A7', ink: '#AE7A17', hi: '#FFE14D', edge: '#E03131' },
  green: { name: '연두', paper: '#D8E5CC', ink: '#608153', hi: '#B9F3A1', edge: '#2B8A3E' },
  purple: { name: '보라', paper: '#E2DCEE', ink: '#89689F', hi: '#E3D3FF', edge: '#7048E8' },
  pink: { name: '분홍', paper: '#F2D3C8', ink: '#AD6E5D', hi: '#FFCCDA', edge: '#D6336C' }
};
const ink = '#303B59';
const cream = '#FFF8EB';
const rule = '#D9D2BE';
const sans = '"Pretendard Variable", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const hand = '"Plan Memo Hand", ' + sans;
const pen = '"Plan Memo Pen", ' + hand;
export const clamp = (value, low, high) => Math.min(Math.max(value, low), high);

export async function loadArtworkFonts(sample) {
  const text = (sample || '') + '설계안 보험료 납입 보장 설계사 메모 확인 함께 볼 쪽 원문 만기 가입금액 자세한 내용은 PDF에서 확인해 주세요 0123456789%'
    + '나의 핵심 넣은 기타 특약 갱신 외 개 시점 환급률 기준 펼쳐';
  await Promise.all([
    document.fonts.load('48px "Plan Memo Pen"', text),
    document.fonts.load('48px "Plan Memo Hand"', text),
    document.fonts.load('48px "Pretendard Variable"', text)
  ]);
}

export function pageLayout(page) {
  const wide = page.width / page.height > 1.08;
  const area = wide ? {x:58,y:366,w:1484,h:797} : {x:58,y:366,w:917,h:1395};
  const scale = Math.min(area.w / page.width, area.h / page.height);
  const w = page.width * scale, h = page.height * scale;
  const source = {x:area.x + (area.w-w)/2, y:area.y, w, h};
  const margin = wide
    ? {x:58, y:source.y+h+52, w:1484, h:1790-source.y-h-52}
    : {x:1010,y:area.y,w:532,h:1424};
  return {source, margin, wide};
}

function fill(c, color, x, y, w, h) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function stroke(c, color, width, points) {
  c.beginPath();
  c.strokeStyle = color;
  c.lineWidth = width;
  points.forEach(([x,y],n) => n ? c.lineTo(x,y) : c.moveTo(x,y));
  c.stroke();
}
function box(c,color,b) { fill(c,color,b.x,b.y,b.w,b.h); }
function face(c, size, family, weight=400) { c.font = weight+' '+size+'px '+family; }
function label(c, value, x, y, {size=54, family=sans, weight=400, color=ink, align='left'}={}) {
  c.save(); face(c,size,family,weight); c.textAlign=align; c.textBaseline='top'; c.fillStyle=color;
  c.fillText(value,x,y); c.restore();
}
// Long product names such as '(무) ○○보험(1040형)[1종]2609' may also break before '(' or '[' and after ')' or ']'.
function pieces(word) {
  const out=[];let from=0;
  for (let i=1;i<word.length;i++) {
    if ('(['.includes(word[i]) && !'(['.includes(word[i-1]) || ')]'.includes(word[i-1]) && !')]'.includes(word[i])) {out.push(word.slice(from,i));from=i;}
  }
  out.push(word.slice(from));
  return out;
}
function wrap(c, value, width) {
  const out=[];
  for (const para of String(value).split('\n')) {
    let line='';
    for (const word of para.split(/(\s+)/).filter(Boolean).flatMap(w=>w.trim()&&(w.length>12||c.measureText(w).width>width)?pieces(w):[w])) {
      if (!word.trim()) { if (line) line+=word; continue; }
      if (line && c.measureText(line+word).width>width) {out.push(line.trimEnd());line='';}
      if (c.measureText(word).width<=width) {line+=word;continue;}
      for (const ch of word) {
        if (line && c.measureText(line+ch).width>width) {out.push(line);line='';}
        line+=ch;
      }
    }
    out.push(line.trimEnd());
  }
  return out;
}
// If text cannot fit, surface it in the editor and refuse to save a cut-off image.
function fit(c,text,b,{size=68,min=45,family=sans,weight=500,leading=1.14,color=ink,align='left',middle=false,words=false}={}) {
  if (!text) return true;
  if (words) {
    // 낱말(담보 이름·금액)이 줄 중간에서 끊기지 않게, 가장 긴 낱말이 한 줄에 들어갈 때까지 글자를 먼저 줄인다.
    const parts=String(text).split(/\s+/).filter(Boolean);
    for(;size>min;size-=2){face(c,size,family,weight);if(parts.every(w=>c.measureText(w).width<=b.w))break;}
  }
  let lines;
  for (; ; size=Math.max(min,size-2)) {
    face(c,size,family,weight); lines=wrap(c,text,b.w);
    if (lines.length * size * leading<=b.h || size<=min) break;
  }
  const lineH=size*leading, count=Math.floor((b.h+0.01)/lineH);
  const start=b.y+(middle ? Math.max(0,(b.h-lines.length*lineH)/2) : 0);
  c.save(); c.beginPath(); c.rect(b.x,b.y,b.w,b.h); c.clip(); c.textBaseline='top'; c.fillStyle=color; c.textAlign=align;
  const x=b.x+(align==='right'?b.w:align==='center'?b.w/2:0);
  lines.slice(0,count).forEach((line,i) => c.fillText(line,x,start+i*lineH));
  c.restore();
  return count>=lines.length;
}

function paper(c) {
  fill(c,cream,0,0,WIDTH,HEIGHT);
  for (let y=152;y<1805;y+=86) stroke(c,'#E9E2D1',1.6,[[48,y],[1552,y]]);
}
function book(c,x,y,scale=1) {
  c.save(); c.translate(x,y); c.scale(scale,scale);
  stroke(c,ink,3,[[0,0],[10,-1],[21,3],[33,-1],[43,0],[43,25],[31,24],[21,29],[9,24],[0,25],[0,0]]);
  stroke(c,ink,2,[[21,3],[21,28]]); c.restore();
}
function footer(c) {
  // 2026-12-07 이사님 지시: '담당 설계사가 설명을 위해…' 문구 삭제(지저분해 보임). 원본 함께 전달 안내는 설계안요약 첫 화면 문구로 옮김.
}
function notebook(c,x,y,scale=1) {
  c.save(); c.translate(x,y); c.rotate(.068); c.scale(scale,scale);
  fill(c,'#E0CDB6',12,16,270,288);
  fill(c,'#FFF9E8',6,4,270,288);
  c.strokeStyle=ink;c.lineWidth=4;c.strokeRect(6,4,270,288);
  fill(c,'#EAC0B5',0,0,266,282);c.strokeRect(0,0,266,282);
  fill(c,'#AC6867',8,2,29,278);
  for (let i=1;i<=5;i++) stroke(c,ink,4,[[-6,43*i+8],[-6,43*i],[17,43*i]]);
  ['yellow','green','purple'].forEach((color,i)=>{
    fill(c,COLORS[color].paper,262,54+i*45,24,28);c.strokeRect(262,54+i*45,24,28);
  });
  fill(c,cream,68,84,144,80);c.strokeRect(68,84,144,80);
  stroke(c,'#A47169',3,[[82,111],[191,111]]);stroke(c,'#A47169',3,[[82,132],[167,132]]);
  c.restore();
}

// 한 줄 글자: 자리에 맞게 조금 줄이고, 그래도 넘치면 끝을 '…'로 줄인다. 그린 너비를 돌려준다.
function oneLine(c,value,x,y,w,{size=54,min=36,family=sans,weight=400,color=ink,align='left'}={}) {
  let text=String(value??'');
  for(;;size-=2){face(c,size,family,weight);if(c.measureText(text).width<=w||size<=min)break;}
  if(c.measureText(text).width>w){while(text.length>1&&c.measureText(text+'…').width>w)text=text.slice(0,-1);text+='…';}
  const width=c.measureText(text).width;
  c.save();c.textAlign=align;c.textBaseline='top';c.fillStyle=color;
  c.fillText(text,align==='right'?x+w:align==='center'?x+w/2:x,y);c.restore();
  return {width,size};
}
function pill(c,x,y,w,h,r,{fillColor,strokeColor,line=2}={}) {
  c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
  if(fillColor){c.fillStyle=fillColor;c.fill();}
  if(strokeColor){c.strokeStyle=strokeColor;c.lineWidth=line;c.stroke();}
}
const muted='#5F6672';

// 목적 판단 방식의 표지: 맨 위에 설계 목적 한 줄, 그 아래 보험료·납입/만기, 목적의 핵심 분류(대표 담보와 금액),
// 환급형이면 환급률 줄(기준 이름표와 함께), '함께 넣은 보장'과 '기타 특약 N개'는 작게.
// 담보 수에 따라 글자 크기를 한꺼번에 맞추고(같은 비율), 가장 작게 해도 넘치면 false를 돌려줘 담는 양을 줄이게 한다.
function drawPurposeCover(c,state) {
  let valid=true;
  const write=(text,b,options)=>{if(!fit(c,text,b,options)) valid=false;};
  fill(c,cream,0,0,WIDTH,HEIGHT);   // 본문은 담보 줄마다 밑줄이 있어 공책 줄을 따로 긋지 않는다
  // ── 머리: 목적 한 줄 · 상품 · 보험료 ──
  fill(c,'#FBF2DB',48,48,1504,636);
  for(let y=158;y<452;y+=82) stroke(c,rule,1.7,[[58,y],[1542,y]]);
  stroke(c,'#E2A496',2.5,[[102,58],[102,446]]);
  book(c,136,84,.9);
  label(c,state.title||'나의 보장 메모',190,64,{size:50,family:pen});
  oneLine(c,state.insurer ? state.insurer+'  /  가입제안서' : '가입제안서',880,74,650,{size:40,min:30,color:muted,align:'right'});
  write(state.purpose||'보장 요약',{x:134,y:146,w:1100,h:196},{size:134,min:74,family:pen,leading:1.0,middle:true});
  notebook(c,1300,150,.64);
  write(state.product||'원본 설계서에서 확인해 주세요.',{x:136,y:352,w:1100,h:96},{size:46,min:33,weight:600,leading:1.12,middle:true});
  fill(c,COLORS.yellow.paper,55,462,1490,215);
  write(state.premiumLabel || '월 납입보험료',{x:100,y:470,w:762,h:70},{family:hand,size:60,min:38,weight:400});
  write(state.premium || '원본 PDF 참조',{x:95,y:530,w:775,h:142},{size:132,min:64,leading:1.02,weight:780});
  stroke(c,'#CFB977',2,[[875,490],[875,652]]);
  write([state.payment,state.maturity].filter(Boolean).join('\n'),{x:912,y:486,w:594,h:166},{size:58,min:38,middle:true});

  // ── 본문: 높이를 먼저 재고(비율 s), 들어가는 가장 큰 비율로 그린다 ──
  const groups=(state.groups||[]).filter(g=>g.items?.length), extras=(state.extras||[]).filter(g=>g.items?.length);
  const refund=state.refund&&state.refund.rate ? state.refund : null, others=Number(state.others)||0;
  const toc=state.toc||[], top=708, bottom=1846;
  const sizes=s=>({
    refund:refund ? (250+(refund.subs?.length||0)*56+26)*s+26 : 0,
    head:groups.length ? 104*s : 0,
    group:g=>(70+g.items.length*90+22)*s,
    extras:extras.length ? (66+(extras.length+(others?1:0))*62+10)*s : others ? 76*s : 0,
    toc:toc.length ? 78*s : 0, comment:state.comment ? 86*s : 0
  });
  const total=s=>{const z=sizes(s);return z.refund+z.head+groups.reduce((n,g)=>n+z.group(g),0)+z.extras+z.toc+z.comment;};
  let s=1.16;
  while(s>.8&&total(s)>bottom-top) s=Math.round((s-.02)*100)/100;
  if(total(s)>bottom-top) valid=false;
  const z=sizes(s), px=v=>v*s;
  let y=top;
  if(refund) {
    const h=z.refund-26;
    fill(c,COLORS.purple.paper,55,y,1490,h);fill(c,COLORS.purple.ink,55,y,5,h);
    oneLine(c,refund.line||'환급률',96,y+px(18),1400,{size:px(58),min:px(40),family:hand});
    const rate=oneLine(c,refund.rate,92,y+px(86),900,{size:px(140),min:px(96),weight:800});
    if(rate.width>900) valid=false;
    if(refund.basis) {
      face(c,px(42),sans,650);
      const text=refund.basis+' 기준'.repeat(/기준|가정|확인/.test(refund.basis)?0:1), w=Math.min(c.measureText(text).width+px(44),1420-rate.width);
      const bx=92+rate.width+px(34), by=y+px(136);
      pill(c,bx,by,w,px(72),px(14),{fillColor:'#FFFEFA',strokeColor:COLORS.purple.ink,line:2.5});
      oneLine(c,text,bx+px(22),by+px(13),w-px(44),{size:px(42),min:px(30),weight:650});
    }
    (refund.subs||[]).forEach((text,i)=>oneLine(c,text,98,y+px(250)+i*px(56),1400,{size:px(42),min:px(30),color:'#4A5264'}));
    y+=z.refund;
  }
  if(groups.length) { label(c,'핵심 보장',66,y-px(4),{size:px(92),family:pen}); y+=z.head; }
  const palette=Object.values(COLORS);
  groups.forEach((g,gi)=>{
    const color=palette[gi%4];
    face(c,px(46),sans,720);
    const tw=Math.min(c.measureText(g.label).width+px(52),900);
    fill(c,color.paper,65,y,tw,px(62));fill(c,color.ink,65,y,5,px(62));
    oneLine(c,g.label,65+px(28),y+px(8),tw-px(40),{size:px(46),min:px(34),weight:720});
    if(g.more>0) oneLine(c,'외 '+g.more+'개',1130,y+px(12),400,{size:px(40),min:px(30),color:muted,align:'right'});
    let ry=y+px(70);
    for(const item of g.items) {
      const amount=oneLine(c,item.amount||'',930,ry+px(12),600,{size:px(66),min:px(46),weight:740,align:'right'});
      if(amount.width>600) valid=false;
      const room=1530-92-amount.width-px(46)-(item.renewal?px(112):0);
      const name=oneLine(c,item.name,92,ry+px(10),room,{size:px(66),min:px(46),family:hand});
      if(item.renewal) {
        const bx=92+name.width+px(18);
        pill(c,bx,ry+px(24),px(92),px(48),px(12),{strokeColor:COLORS.pink.ink,line:2.5});
        oneLine(c,'갱신',bx,ry+px(30),px(92),{size:px(34),min:px(26),weight:650,color:COLORS.pink.ink,align:'center'});
      }
      stroke(c,rule,1.6,[[65,ry+px(88)],[1530,ry+px(88)]]);
      ry+=px(90);
    }
    y+=z.group(g);
  });
  if(z.extras&&!extras.length) {
    oneLine(c,'그 밖에 기타 특약 '+others+'개',92,y+px(8),1400,{size:px(44),min:px(32),color:muted});
    y+=z.extras;
  } else if(z.extras) {
    label(c,'함께 넣은 보장',70,y,{size:px(52),family:hand,color:muted});
    let ey=y+px(66);
    for(const g of extras) {
      const head=oneLine(c,g.label,92,ey,430,{size:px(44),min:px(32),weight:700});
      const item=g.items[0], text=[item.name,item.amount].filter(Boolean).join(' ')+(item.renewal?' (갱신)':'')+(g.more>0?' 외 '+g.more+'개':'');
      oneLine(c,text,92+head.width+px(30),ey,1530-92-head.width-px(30),{size:px(44),min:px(30),color:'#3F4960'});
      ey+=px(62);
    }
    if(others) oneLine(c,'기타 특약 '+others+'개',92,ey,1400,{size:px(44),min:px(32),color:muted});
    y+=z.extras;
  }
  if(toc.length) {
    const head=oneLine(c,'함께 펼쳐 볼 쪽',70,y+px(14),520,{size:px(50),min:px(36),family:hand,color:muted});
    oneLine(c,toc.map(p=>p.number+'쪽').join(' · '),70+head.width+px(34),y+px(12),1460-head.width-px(34),{size:px(50),min:px(34),weight:700});
    y+=z.toc;
  }
  if(state.comment) write(state.comment,{x:72,y:y+px(6),w:1444,h:px(76)},{size:px(56),min:px(40),family:hand,middle:true});
  fill(c,'#EAE5D5',54,1872,1492,84);
  write('자세한 내용은 함께 보낸 PDF에서 확인해 주세요.',{x:83,y:1874,w:1436,h:80},{size:58,min:46,leading:1.07,middle:true});
  return valid;
}

export function drawCover(c,state) {
  if(state.layout==='purpose') return drawPurposeCover(c,state);
  let valid=true;
  const write=(text,b,options)=>{if(!fit(c,text,b,options)) valid=false;};
  paper(c);
  fill(c,'#FBF2DB',48,48,1504,706);
  for(let y=165;y<525;y+=82) stroke(c,rule,1.7,[[58,y],[1542,y]]);
  stroke(c,'#E2A496',2.5,[[102,58],[102,508]]);
  write(state.insurer ? state.insurer+'   /   가입제안서' : '가입제안서',{x:136,y:92,w:920,h:62},{size:46,min:32});
  write(state.title,{x:135,y:190,w:900,h:290},{size:155,min:80,family:pen,leading:1.02});
  notebook(c,1172,120);
  fill(c,COLORS.yellow.paper,55,524,1490,223);
  // 월납이 아니거나 '할인 후'처럼 이름이 다른 보험료는 표지 글자도 그에 맞춘다(기본은 예전과 같은 글자).
  write(state.premiumLabel || '월 납입보험료',{x:100,y:533,w:762,h:76},{family:hand,size:66,min:40,weight:400});
  write(state.premium || '원본 PDF 참조',{x:95,y:596,w:775,h:149},{size:142,min:68,leading:1.02,weight:780});
  stroke(c,'#CFB977',2,[[875,552],[875,722]]);
  write([state.payment,state.maturity].filter(Boolean).join('\n'),{x:912,y:553,w:594,h:169},{size:59,min:40,middle:true});
  fill(c,'#FFFEFA',55,796,1490,243); c.strokeStyle=rule;c.lineWidth=2;c.strokeRect(55,796,1490,243);
  label(c,'가입 상품',90,810,{size:54,family:hand});
  stroke(c,rule,1.5,[[92,878],[1508,878]]);
  write(state.product||'원본 설계서에서 확인해 주세요.',{x:92,y:898,w:1416,h:121},{size:66,min:37,weight:620,middle:true});
  if(state.toc.length) label(c,'함께 펼쳐 볼 쪽',66,1073,{size:99,family:pen});
  const rows=state.toc;
  rows.forEach((p,i)=>{
    const y=1184+i*99;
    fill(c,Object.values(COLORS)[i%4].paper,65,y+5,180,72);
    write(p.number+'쪽',{x:72,y:y+7,w:167,h:66},{size:58,min:48,weight:730,align:'center'});
    write(p.title,{x:269,y:y+4,w:1244,h:80},{size:65,min:46,family:hand,middle:true});
    stroke(c,rule,1.6,[[65,y+89],[1530,y+89]]);
  });
  if (state.comment) write(state.comment,{x:72,y:1586,w:1444,h:103},{size:61,min:42,family:hand,middle:true});
  fill(c,'#EAE5D5',54,1708,1492,90);
  write('자세한 내용은 함께 보낸 PDF에서 확인해 주세요.',{x:83,y:1710,w:1436,h:86},{size:66,min:52,leading:1.07,middle:true});
  footer(c);
  return valid;
}

function renderMark(c,o) {
  const color=COLORS[o.color], {x,y,w,h}=o;
  c.save(); c.lineCap='round'; c.lineJoin='round';
  const sw=clamp(h/8,3,9);
  if(o.type==='highlight') {
    // 원문 글자를 가리지 않게 '곱하기'로 밝은 형광펜을 넓게 칠하고, 색깔펜 테두리를 둘러 멀리서도 보이게 한다.
    const p=clamp(h*.4,7,16), hx=x-p, hy=y-p*.6, hw=w+p*2, hh=h+p*1.2, rr=Math.min(12,hh/2);
    const path=()=>{c.beginPath();c.moveTo(hx+rr,hy);c.arcTo(hx+hw,hy,hx+hw,hy+hh,rr);c.arcTo(hx+hw,hy+hh,hx,hy+hh,rr);c.arcTo(hx,hy+hh,hx,hy,rr);c.arcTo(hx,hy,hx+hw,hy,rr);c.closePath();};
    c.globalCompositeOperation='multiply';c.globalAlpha=.9;c.fillStyle=color.hi||color.paper;path();c.fill();
    c.globalCompositeOperation='source-over';c.globalAlpha=1;c.strokeStyle=color.edge||color.ink;c.lineWidth=clamp(h/5,4,7);path();c.stroke();
  } else if(o.type==='circle') {
    c.strokeStyle=color.ink;c.lineWidth=sw;c.beginPath();
    c.moveTo(x+w*.54,y+2);
    c.bezierCurveTo(x+w*1.11,y-h*.03,x+w*1.12,y+h*.99,x+w*.51,y+h-1);
    c.bezierCurveTo(x-w*.14,y+h*1.08,x-w*.13,y+h*.02,x+w*.56,y+2);c.stroke();
  } else if(o.type==='underline') {
    stroke(c,color.ink,sw,[[x,y+h*.82],[x+w*.42,y+h*.92],[x+w,y+h*.8]]);
  } else if(o.type==='bracket') {
    stroke(c,color.ink,sw,[[x,y+2],[x+w,y+2],[x+w,y+h-2],[x,y+h-2]]);
  } else if(o.type==='line') {
    stroke(c,color.ink,4,[[x,y+h],[x+w*.55,y+h*.4],[x+w,y]]);
  }
  c.restore();
}

function renderNote(c,n,index) {
  const co=COLORS[n.color], pad=Math.min(22,n.w*.05);
  box(c,co.paper,n); fill(c,co.ink,n.x,n.y,4,n.h);
  if (index===0) {
    c.save();c.translate(n.x+n.w*.45,n.y);c.rotate(-.05);
    fill(c,'#D7BA8E',-40,-7,80,16);c.restore();
  }
  const numeric=/[0-9]/.test(n.text);
  const amount=/^\s*[\d,.]+\s*(?:억|천|백|만|원|%|세|년|회|개월|일|\s)+\s*$/.test(n.text);
  return fit(c,n.text,{x:n.x+pad,y:n.y+12,w:n.w-2*pad,h:n.h-25},
    {size:amount?119:numeric?70:77,min:54,family:numeric?sans:hand,weight:amount?750:numeric?550:400,middle:true,words:true});
}

export function drawPage(c,page,img,state,selection=null) {
  let valid=true;
  const {source}=pageLayout(page);
  paper(c);
  book(c,60,55,.97);
  label(c,'나의 보장 메모',118,34,{size:53,family:pen});
  label(c,'원문 '+page.number+'쪽',1538,38,{size:38,align:'right',color:'#596272'});
  if (!fit(c,state.title,{x:60,y:118,w:1480,h:166},{size:103,min:54,family:pen,leading:1.03,middle:true})) valid=false;
  fill(c,'#E6DECA',source.x-3,source.y-3,source.w+6,source.h+6);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  c.drawImage(img,source.x,source.y,source.w,source.h);
  label(c,'원문 '+page.number+'쪽',source.x,source.y-48,{size:37,color:'#697064'});
  const marks=state.objects.filter(o=>o.type!=='note');
  const notes=state.objects.filter(o=>o.type==='note');
  for(const o of marks) renderMark(c,o);
  // 자동·AI 요약의 메모: 표의 다른 숫자를 가로질러 취소선처럼 보이지 않게, 원문 가장자리와 메모 사이 여백에서만 잇는다.
  // 꺾이는 자리(세로선)는 선마다 다르게 두고, 아래 줄일수록 원문 쪽에서 꺾어 선끼리 만나지 않게 한다.
  const gutter=notes.map(n=>{
    const target=marks.find(o=>o.id===n.anchorId) || n.anchorArea;
    if(!(target && n.link && n.route==='gutter' && n.x>=source.x+source.w)) return null;
    const y0=clamp(target.y+target.h/2,source.y,source.y+source.h);
    return {n,y0,y1:clamp(y0,n.y+18,n.y+n.h-18)};
  }).filter(Boolean);
  const down=gutter.filter(g=>g.y1>g.y0+1).sort((p,q)=>q.y0-p.y0), up=gutter.filter(g=>g.y1<g.y0-1).sort((p,q)=>p.y0-q.y0);
  for(const g of gutter) {
    const color=COLORS[g.n.color].ink, x0=source.x+source.w+5, x1=g.n.x;
    const lanes=g.y1>g.y0?down:up, lane=lanes.indexOf(g);
    const turn=lane<0?(x0+x1)/2:x0+(x1-x0)*(lane+1)/(lanes.length+1);
    c.save();c.lineJoin='round';stroke(c,color,3.5,[[x0,g.y0],[turn,g.y0],[turn,g.y1],[x1,g.y1]]);
    c.fillStyle=color;c.beginPath();c.arc(x0,g.y0,6.5,0,Math.PI*2);c.fill();c.restore();
  }
  for(const n of notes) {
    const target=marks.find(o=>o.id===n.anchorId) || n.anchorArea;
    if(gutter.some(g=>g.n===n)) {
      // drawn above
    } else if(target && n.link) {
      // Join the closest two edges so the guide crosses as little of the PDF as possible.
      function closest(a,length,b,span) {
        if (a+length<b) return [a+length,b];
        if (b+span<a) return [a,b+span];
        const middle=(Math.max(a,b)+Math.min(a+length,b+span))/2;
        return [middle,middle];
      }
      const [x1,x2]=closest(target.x,target.w,n.x,n.w);
      const [y1,y2]=closest(target.y,target.h,n.y,n.h);
      stroke(c,COLORS[n.color].ink,4,[[x1,y1],[x2,y2]]);
    }
    if (!renderNote(c,n,notes.indexOf(n))) valid=false;
  }
  footer(c);
  const selected=state.objects.find(o=>o.id===selection);
  if(selected) {
    c.save();const {x,y,w,h}=selected;
    c.strokeStyle='#215A87';c.lineWidth=4;c.setLineDash([13,8]);c.strokeRect(x-3,y-3,w+6,h+6);c.setLineDash([]);
    fill(c,'#215A87',x+w-14,y+h-14,28,28);c.restore();
  }
  return valid;
}

function jpg(canvas) {
  return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('이미지를 저장할 수 없습니다.')),'image/jpeg',.88));
}


export async function exportJpegs(canvas) {
  const thumb=document.createElement('canvas');
  thumb.width=300;thumb.height=Math.round(canvas.height*thumb.width/canvas.width);
  try {
    const c=thumb.getContext('2d');
    c.imageSmoothingQuality='high';c.drawImage(canvas,0,0,thumb.width,thumb.height);
    const [blob,thumbBlob]=await Promise.all([jpg(canvas),jpg(thumb)]);
    return {blob,thumbBlob};
  } finally {
    thumb.width=1;thumb.height=1;
  }
}
