import {themeContext, themeOf, themeFrame, withThemeBand, originalContext} from './theme.mjs?v=design3-20261218';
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

// 그림에 그리는 글자의 글꼴 조각을 미리 불러 둔다. 고정 문구는 모두 여기에 넣는다: 빠진 글자는 그 글자만 대체 글꼴로 그려져
// 화면에서 만든 이미지와 Mac이 만든 메일 이미지가 달라진다(실제로 '전체 보장 목록'의 묶음 안내 줄에서 '묶·뉜·셉' 같은 글자가 그랬다).
export async function loadArtworkFonts(sample) {
  const text = (sample || '') + '설계안 보험료 납입 보장 설계사 메모 확인 함께 볼 쪽 원문 만기 가입금액 자세한 내용은 함께 보낸 PDF에서 확인해 주세요. 0123456789%'
    + '나의 핵심 넣은 기타 특약 갱신 외 개 시점 환급률 기준 펼쳐 알아둘 조건 그 밖에 월 참조 본 › · ~ … 가입제안서 가입 상품'
    + '전체 보장 목록 담보 일찍 끝나는 장 (이어서) 서비스 특약 개 · 보장 금액 없음 있음 ※ / ' + TWIN_NOTE + GROUP_NOTE + LIST_FOOT + LIST_SHORT;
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
      // 한 줄보다 긴 낱말은 글자 단위로 나눈다. 닫는 괄호나 글자 한둘만 다음 줄에 남지 않게, 앞줄의 끝 글자를 내려 세 글자를 채운다('…건물 / )' → '… / 건물)').
      const start=out.length;
      for (const ch of word) {
        if (line && c.measureText(line+ch).width>width) {out.push(line);line='';}
        line+=ch;
      }
      while (out.length>start && [...line].length<3 && [...out.at(-1)].length>4) { const prev=[...out.pop()]; line=prev.pop()+line; out.push(prev.join('')); }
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
  if (themeOf(c)!=='classic') { themeFrame(c,WIDTH,HEIGHT); return; }
  for (let y=152;y<1805;y+=86) stroke(c,'#E9E2D1',1.6,[[48,y],[1552,y]]);
}
function book(c,x,y,scale=1) {
  if (themeOf(c)!=='classic') return;
  c.save(); c.translate(x,y); c.scale(scale,scale);
  stroke(c,ink,3,[[0,0],[10,-1],[21,3],[33,-1],[43,0],[43,25],[31,24],[21,29],[9,24],[0,25],[0,0]]);
  stroke(c,ink,2,[[21,3],[21,28]]); c.restore();
}
function footer(c) {
  // 2026-12-07 이사님 지시: '담당 설계사가 설명을 위해…' 문구 삭제(지저분해 보임). 원본 함께 전달 안내는 설계안요약 첫 화면 문구로 옮김.
}
function notebook(c,x,y,scale=1) {
  if (themeOf(c)!=='classic') return;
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
  let cut=false;
  if(c.measureText(text).width>w){cut=true;while(text.length>1&&c.measureText(text+'…').width>w)text=text.slice(0,-1);text+='…';}
  const width=c.measureText(text).width;
  c.save();c.textAlign=align;c.textBaseline='top';c.fillStyle=color;
  c.fillText(text,align==='right'?x+w:align==='center'?x+w/2:x,y);c.restore();
  return {width,size,cut};
}
function pill(c,x,y,w,h,r,{fillColor,strokeColor,line=2}={}) {
  c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
  if(fillColor){c.fillStyle=fillColor;c.fill();}
  if(strokeColor){c.strokeStyle=strokeColor;c.lineWidth=line;c.stroke();}
}
const muted='#5F6672';

// ── 목적·보종 표지 ──────────────────────────────────────────────────────────────
// 맨 위에 설계 목적 한 줄, 그 아래 보험료(시점에 따라 달라지면 단계로)·납입/만기, 보종 기준의 칸(쉬운 한 줄 + 담보 두세 개와 금액),
// 환급형이면 환급률 줄(기준 이름표와 함께), '알아둘 조건'(일찍 끝나는 보장 포함)·'함께 넣은 보장'·'기타 특약 N개'는 작게.
// 본문은 블록(높이를 재는 함수 + 그리는 함수)으로 나누고, 한꺼번에 같은 비율(s)로 맞춘다. 가장 작은 비율로도 넘치면 false를 돌려줘 담는 양을 줄이게 한다.
export const MIN_SCALE = .78;
const MAX_SCALE = 1.16, BODY_BOTTOM = 1846, X0 = 92, X1 = 1530;
const soft = '#8B8674', tagPaper = '#F1EBDA';
// 줄 치수: 보통 / 촘촘(dense — 칸이 많아 칸마다 두세 줄씩 넣을 자리가 모자랄 때). 글자 크기는 여기에 비율(s)을 곱한 값이다.
const METRICS = {
  normal:{head:66, chip:58, label:44, easy:36, row:76, two:126, name:58, nameMin:44, amount:60, amountMin:44, ladder:40, ladderMin:34, ladderTwoMin:27, tag:30, tagH:44, gap:12,
    factHead:54, fact:40, factLine:50, extraHead:58, extra:40, extraLine:52, toc:74},
  dense:{head:56, chip:50, label:39, easy:32, row:62, two:104, name:48, nameMin:38, amount:50, amountMin:38, ladder:35, ladderMin:30, ladderTwoMin:24, tag:26, tagH:38, gap:8,
    factHead:48, fact:36, factLine:45, extraHead:50, extra:36, extraLine:46, toc:64}
};
// 머리(목적 한 줄·상품·보험료)의 자리: 보통 / 낮게(tight — 본문에 담을 것이 많을 때 머리를 낮춰 본문 자리를 넓힌다)
const HEADS = {
  normal:{band:636, lines:[158,240,322,404], margin:446, headline:{y:146,h:196,size:134,min:74}, notebook:[1300,150,.64], product:{y:352,h:96,size:46,min:33}, prem:{y:462,h:215}, top:708},
  tight:{band:518, lines:[150,224,298], margin:336, headline:{y:136,h:130,size:104,min:64}, notebook:[1338,130,.5], product:{y:270,h:74,size:40,min:30}, prem:{y:354,h:196}, top:590}
};
const metricsOf = state => METRICS[state.dense ? 'dense' : 'normal'], headOf = state => HEADS[state.tight ? 'tight' : 'normal'];
const widthOf = (c,text,size,family=sans,weight=400) => { face(c,size,family,weight); return c.measureText(String(text ?? '')).width; };
function chevron(c,x,y,h,color) { c.save(); c.lineCap='round'; c.lineJoin='round'; stroke(c,color,3.2,[[x-h*.2,y-h/2],[x+h*.2,y],[x-h*.2,y+h/2]]); c.restore(); }
// '1종 20만 · 2종 50만 · … · 매회' → 종 이름은 옅게, 금액은 굵게. 오른쪽 끝(right)에 맞춰 그리고, 자리에 맞게 글자를 줄인다. 넘치면 false.
function ladderParts(text) {
  const parts=[];
  for (const piece of String(text ?? '').split(/( · | ~ )/)) {
    if (piece===' · '||piece===' ~ ') { parts.push({t:piece,weight:500,color:soft}); continue; }
    const m=piece.match(/^(\d+\s*(?:종|급))\s+(.+)$/);
    if (m) parts.push({t:m[1]+' ',weight:520,color:muted},{t:m[2],weight:740,color:ink});
    else if (piece) parts.push({t:piece,weight:620,color:muted});
  }
  return parts;
}
function ladderWidth(c,text,size) { return ladderParts(text).reduce((n,p)=>n+widthOf(c,p.t,size,sans,p.weight),0); }
function drawLadder(c,text,right,y,room,size,min,align='right') {
  while (size>min && ladderWidth(c,text,size)>room) size-=1;
  const parts=ladderParts(text), total=ladderWidth(c,text,size);
  let x=align==='right'?right-total:right;
  c.save(); c.textBaseline='top'; c.textAlign='left';
  for (const p of parts) { face(c,size,sans,p.weight); c.fillStyle=p.color; c.fillText(p.t,x,y); x+=c.measureText(p.t).width; }
  c.restore();
  return total<=room+1;
}
// 이름 옆의 작은 표시('6세까지', '최초 1회', '갱신'). 그린 너비를 돌려준다.
function tagWidths(c,item,s,m=METRICS.normal) {
  // 자리가 모자라면 뒤에서부터 빼므로, 꼭 알려야 하는 '갱신'을 맨 앞에 둔다.
  const tags=(item.tags||[]).filter(Boolean).map(t=>({t,w:widthOf(c,t,m.tag*s,sans,600)+24*s}));
  if (item.renewal) tags.unshift({t:'갱신',w:(m.tag*2.2+22)*s,renewal:true});
  return tags;
}
function drawTags(c,tags,x,y,s,m=METRICS.normal) {
  const h=m.tagH*s, r=h/4;
  for (const tag of tags) {
    if (tag.renewal) { pill(c,x,y,tag.w,h,r,{strokeColor:COLORS.pink.ink,line:2.4}); oneLine(c,tag.t,x,y+(h-m.tag*s*1.2)/2,tag.w,{size:(m.tag+1)*s,min:(m.tag-6)*s,weight:650,color:COLORS.pink.ink,align:'center'}); }
    else { pill(c,x,y,tag.w,h,r,{fillColor:tagPaper}); oneLine(c,tag.t,x,y+(h-m.tag*s*1.2)/2,tag.w,{size:m.tag*s,min:(m.tag-8)*s,weight:600,color:'#5A5646',align:'center'}); }
    x+=tag.w+9*s;
  }
}
// 3차 수정(2026-12-08): 조건·금액 글은 말줄임표로 줄이거나 자르지 않는다. 온전히 들어가지 않으면 그리지 않고(그 조건은 전체 보장 목록 장에 온전히 적혀 있다),
// 꼭 그려야 하는 글(금액)이 넘치면 false를 돌려줘 담는 양을 줄이게 한다.
const NAME_SHRINK = 10;     // 담보 이름이 자리보다 길면 보통의 최소 크기보다 이만큼 더 줄여 본다(그 뒤에야 말줄임)
const FACT_SHRINK = 8;      // 알아둘 조건이 두 줄을 넘으면 이만큼까지 글자를 줄여 본다(그래도 넘으면 그 조건은 표지에 싣지 않는다)
/** 알아둘 조건 한 줄을 두 줄까지 줄을 바꿔 온전히 담는 모양({lines, size}). 담을 수 없으면 null. */
function factPlan(c,text,s,m) {
  for (let z=m.fact; z>=m.fact-FACT_SHRINK; z-=2) {
    face(c,z*s,sans,400);
    const lines=wrap(c,text,X1-122);
    if (lines.length<=2) return {lines,size:z*s};
  }
  return null;
}
// 담보 한 줄. 사다리(1종~N종)는 이름 옆에 한 줄로 들어가면 한 줄, 아니면 이름 아래에 한 줄 더 쓴다.
function itemPlan(c,item,s,m) {
  const W=X1-X0;
  if (!item.ladder) return {h:m.row*s,two:false};
  const nameW=widthOf(c,item.name,m.name*s,hand), tags=tagWidths(c,item,s,m).reduce((n,t)=>n+t.w+9*s,0);
  const one=nameW+tags+44*s+ladderWidth(c,item.amount,m.ladder*s)<=W;
  return {h:(one?m.row:m.two)*s,two:!one};
}
function drawItem(c,item,y,s,m) {
  const W=X1-X0, plan=itemPlan(c,item,s,m), k=m.row/76;
  let ok=true, tags=tagWidths(c,item,s,m);
  if (item.ladder) {
    const lw=plan.two?0:ladderWidth(c,item.amount,m.ladder*s)+44*s;
    let room=W-lw-tags.reduce((n,t)=>n+t.w+9*s,0);
    const name=oneLine(c,item.name,X0,y+9*k*s,Math.max(200,room),{size:m.name*s,min:(m.nameMin-NAME_SHRINK)*s,family:hand});
    drawTags(c,tags,X0+name.width+14*s,y+19*k*s,s,m);
    if (plan.two) ok=drawLadder(c,item.amount,X1,y+(m.two-m.ladder-14)*s,W-6,m.ladder*s,m.ladderTwoMin*s);
    else ok=drawLadder(c,item.amount,X1,y+21*k*s,W,m.ladder*s,m.ladderMin*s);
  } else {
    const amount=oneLine(c,item.amount||'',X1-640,y+10*k*s,640,{size:m.amount*s,min:m.amountMin*s,weight:740,align:'right'});
    if (amount.cut) ok=false;              // 금액이 말줄임표로 잘리면 그리지 않은 것으로 본다(넘침)
    const room=W-amount.width-(item.amount?40*s:0);
    // 이름이 줄어들 만큼 좁으면 작은 표시부터 뒤에서 뺀다(이름이 먼저다).
    const need=widthOf(c,item.name,(m.nameMin+2)*s,hand);
    while (tags.length && need+tags.reduce((n,t)=>n+t.w+9*s,0)+14*s>room) tags.pop();
    const used=tags.reduce((n,t)=>n+t.w+9*s,0);
    const name=oneLine(c,item.name,X0,y+9*k*s,room-used-(used?14*s:0),{size:m.name*s,min:(m.nameMin-NAME_SHRINK)*s,family:hand});
    drawTags(c,tags,X0+name.width+14*s,y+19*k*s,s,m);
  }
  stroke(c,rule,1.6,[[65,y+plan.h-2*s],[X1,y+plan.h-2*s]]);
  return ok;
}
function purposeBlocks(c,state) {
  const groups=(state.groups||[]).filter(g=>g.items?.length), extras=(state.extras||[]).filter(g=>g.items?.length);
  const refund=state.refund&&state.refund.rate ? state.refund : null, others=Number(state.others)||0, m=metricsOf(state);
  const facts=(state.facts||[]).filter(Boolean), early=String(state.early||'').trim(), toc=state.toc||[], palette=Object.values(COLORS), blocks=[];
  let valid=true;
  if (refund) blocks.push({h:s=>(250+(refund.subs?.length||0)*56+(state.caution?62:0)+26)*s+26, draw(y,s) {
    const px=v=>v*s, h=this.h(s)-26;
    fill(c,COLORS.purple.paper,55,y,1490,h);fill(c,COLORS.purple.ink,55,y,5,h);
    oneLine(c,refund.line||'환급률',96,y+px(18),1400,{size:px(58),min:px(40),family:hand});
    const rate=oneLine(c,refund.rate,92,y+px(86),900,{size:px(140),min:px(96),weight:800});
    if(rate.cut) valid=false;
    if(refund.basis) {
      face(c,px(42),sans,650);
      const text=refund.basis+' 기준'.repeat(/기준|가정|확인/.test(refund.basis)?0:1), w=Math.min(c.measureText(text).width+px(44),1420-rate.width);
      const bx=92+rate.width+px(34), by=y+px(136);
      pill(c,bx,by,w,px(72),px(14),{fillColor:'#FFFEFA',strokeColor:COLORS.purple.ink,line:2.5});
      if(oneLine(c,text,bx+px(22),by+px(13),w-px(44),{size:px(42),min:px(22),weight:650}).cut) valid=false;
    }
    (refund.subs||[]).forEach((text,i)=>{ if(oneLine(c,text,98,y+px(250)+i*px(56),1400,{size:px(42),min:px(24),color:'#4A5264'}).cut) valid=false; });
    if(state.caution) oneLine(c,state.caution,98,y+px(250)+(refund.subs?.length||0)*px(56)+px(4),1400,{size:px(42),min:px(30),weight:650,color:'#7A4B3A'});
  }});
  if (groups.length&&!state.plain) blocks.push({h:s=>78*s, draw(y,s) {
    const head=oneLine(c,'핵심 보장',66,y-6*s,520,{size:72*s,min:58*s,family:pen});
    if(state.lead&&widthOf(c,state.lead,26*s)<=X1-66-head.width-30*s) oneLine(c,state.lead,66+head.width+30*s,y+24*s,X1-66-head.width-30*s,{size:36*s,min:26*s,color:muted});
  }});
  groups.forEach((g,gi)=>blocks.push({h:s=>m.head*s+g.items.reduce((n,item)=>n+itemPlan(c,item,s,m).h,0)+m.gap*s, draw(y,s) {
    const color=palette[gi%4];
    const tw=Math.min(widthOf(c,g.label,m.label*s,sans,720)+50*s,860);
    fill(c,color.paper,65,y,tw,m.chip*s);fill(c,color.ink,65,y,5,m.chip*s);
    oneLine(c,g.label,65+26*s,y+(m.chip-m.label*1.2)/2*s,tw-38*s,{size:m.label*s,min:(m.label-12)*s,weight:720});
    let right=X1;
    // 줄인 담보가 있으면 '외 N개'와, 그 담보를 모두 적은 '전체 보장 목록' 장을 가리키는 말을 함께 적는다.
    if(g.more>0) {
      const text='외 '+g.more+'개'+(state.listNote?' · '+state.listNote:'');
      const more=oneLine(c,text,X1-520,y+(m.chip-m.easy*1.2)/2*s,520,{size:m.easy*s,min:(m.easy-8)*s,color:muted,align:'right'}); right=X1-more.width-26*s;
    }
    // 쉬운 한 줄: 칸 이름 옆에 작게. 글자를 조금 줄여도 다 들어가지 않으면 쓰지 않는다(끊긴 설명은 넣지 않는다).
    const ex=65+tw+22*s, room=right-ex;
    if(g.easy) for(let size=m.easy*s;size>=(m.easy-10)*s;size-=1) if(widthOf(c,g.easy,size)<=room) { oneLine(c,g.easy,ex,y+(m.chip-m.easy*1.2)/2*s+(m.easy*s-size)/2,room,{size,min:size,color:muted}); break; }
    let ry=y+m.head*s;
    for(const item of g.items) { if(!drawItem(c,item,ry,s,m)) valid=false; ry+=itemPlan(c,item,s,m).h; }
  }}));
  // 알아둘 조건: 맨 위에 '일찍 끝나는 보장'(두 줄까지), 그 아래 원문에서 확인한 조건들
  const earlyLines=s=>{ if(!early) return []; face(c,m.fact*s,sans,400); return wrap(c,early,X1-122); };
  // 조건 한 줄은 두 줄까지 줄을 바꿔 온전히 적는다. 글자를 조금 줄여도 두 줄에 다 들어가지 않는 조건은 그리지 않고 넘침으로 알린다
  // (말줄임표로 줄이거나 자르지 않는다. 부르는 쪽이 그 조건을 표지에서 뺀다 — 전체 보장 목록 장에는 온전히 적혀 있다).
  const factPlans=s=>facts.map(text=>factPlan(c,text,s,m));
  if (facts.length||early) blocks.push({h:s=>(m.factHead+(Math.min(2,earlyLines(s).length)+factPlans(s).reduce((n,plan)=>n+(plan?plan.lines.length:0),0))*m.factLine+8)*s, draw(y,s) {
    label(c,'알아둘 조건',70,y,{size:46*(m.factHead/54)*s,family:hand,color:muted});
    // 표지에 싣지 못한 조건이 있으면 그 수와, 모든 조건을 온전히 적은 '전체 보장 목록' 장을 가리키는 말을 함께 적는다.
    if(Number(state.factsMore)>0) oneLine(c,'외 '+Number(state.factsMore)+'개'+(state.listNote?' · '+state.listNote:''),X1-520,y+(m.factHead-m.easy*1.2)/2*s,520,{size:m.easy*s,min:(m.easy-8)*s,color:muted,align:'right'});
    let fy=y+m.factHead*s;
    const dot=()=>{ c.fillStyle=soft;c.beginPath();c.arc(102,fy+m.fact*.55*s,5*s,0,Math.PI*2);c.fill(); };
    const lines=earlyLines(s);
    if(lines.length>2) valid=false;           // 두 줄에 다 들어가지 않으면 담는 조각 수를 줄여 다시 맞춘다
    if(lines.length) dot();
    for(const line of lines.slice(0,2)) { label(c,line,122,fy,{size:m.fact*s,color:'#3F4960',weight:line===lines[0]?560:400}); fy+=m.factLine*s; }
    for(const plan of factPlans(s)) {
      if(!plan) { valid=false; continue; }
      dot();
      for(const line of plan.lines) { label(c,line,122,fy,{size:plan.size,color:'#3F4960'}); fy+=m.factLine*s; }
    }
  }});
  if (extras.length||others) blocks.push({h:s=>extras.length ? (m.extraHead+(extras.length+(others?1:0))*m.extraLine+8)*s : 70*s, draw(y,s) {
    if(!extras.length) { oneLine(c,'그 밖에 기타 특약 '+others+'개'+(state.listNote?' · '+state.listNote:''),X0,y+8*s,1400,{size:42*s,min:32*s,color:muted}); return; }
    label(c,'함께 넣은 보장',70,y,{size:46*(m.extraHead/58)*s,family:hand,color:muted});
    let ey=y+m.extraHead*s;
    for(const g of extras) {
      const head=oneLine(c,g.label,X0,ey,430,{size:m.extra*s,min:(m.extra-10)*s,weight:700});
      // 한 줄에 다 들어가지 않으면 뒤의 담보부터 '외 N개'로 넘긴다(이름·금액·조건을 말줄임표로 자르지 않는다). 하나만 남아도 넘치면 작은 표시를 빼고, 그래도 넘치면 넘침으로 알린다.
      const room=X1-X0-head.width-28*s, min=(m.extra-11)*s;
      const part=(item,tags)=>[item.name,item.amount].filter(Boolean).join(' ')+(tags?[...(item.tags||[]),item.renewal?'갱신':''].filter(Boolean).map(t=>' ('+t+')').join(''):'');
      let text='';
      for(let n=g.items.length,tags=true;;) {
        const more=(Number(g.more)||0)+g.items.length-n;
        text=g.items.slice(0,n).map(item=>part(item,tags)).join(' · ')+(more>0?' 외 '+more+'개':'');
        if(widthOf(c,text,min)<=room) break;
        if(n>1) n--; else if(tags) tags=false; else { valid=false; break; }
      }
      oneLine(c,text,X0+head.width+28*s,ey,room,{size:m.extra*s,min,color:'#3F4960'});
      ey+=m.extraLine*s;
    }
    if(others) oneLine(c,'기타 특약 '+others+'개'+(state.listNote?' · '+state.listNote:''),X0,ey,1400,{size:m.extra*s,min:(m.extra-10)*s,color:muted});
  }});
  if (toc.length) blocks.push({h:s=>m.toc*s, draw(y,s) {
    const k=m.toc/74, head=oneLine(c,'함께 펼쳐 볼 쪽',70,y+12*k*s,520,{size:48*k*s,min:36*k*s,family:hand,color:muted});
    oneLine(c,toc.map(p=>p.number+'쪽').join(' · '),70+head.width+32*s,y+10*k*s,1460-head.width-32*s,{size:48*k*s,min:34*k*s,weight:700});
  }});
  if (state.comment) blocks.push({h:s=>86*s, draw(y,s) { if(!fit(c,state.comment,{x:72,y:y+6*s,w:1444,h:76*s},{size:56*s,min:40*s,family:hand,middle:true})) valid=false; }});
  return {blocks, total:s=>blocks.reduce((n,b)=>n+b.h(s),0), ok:()=>valid};
}
/** 표지 본문이 한 장에 들어가는 가장 큰 비율(1.16~0.78). 가장 작게 해도 넘치면 0. */
export function coverScale(c,state) {
  if (state.layout!=='purpose') return 1;
  const body=purposeBlocks(c,state), room=BODY_BOTTOM-headOf(state).top;
  for (let s=MAX_SCALE; s>=MIN_SCALE-1e-9; s=Math.round((s-.02)*100)/100) if (body.total(s)<=room) return s;
  return 0;
}
/** 이 표지 상태의 알아둘 조건 가운데, 그려질 크기에서 두 줄에 온전히 들어가지 않는 것(글). 자동 표지는 이 조건을 표지에서 빼고 다시 맞춘다. */
export function coverFactsCut(c,state) {
  if (state.layout!=='purpose') return [];
  const s=coverScale(c,state)||MIN_SCALE, m=metricsOf(state);
  return (state.facts||[]).filter(Boolean).filter(text=>!factPlan(c,text,s,m));
}
function drawPurposeCover(c,state) {
  let valid=true;
  const write=(text,b,options)=>{if(!fit(c,text,b,options)) valid=false;};
  const G=headOf(state);
  fill(c,cream,0,0,WIDTH,HEIGHT);   // 본문은 담보 줄마다 밑줄이 있어 공책 줄을 따로 긋지 않는다
  themeFrame(c,WIDTH,HEIGHT);
  // ── 머리: 목적 한 줄 · 상품 · 보험료 ──
  fill(c,'#FBF2DB',48,48,1504,G.band);
  if (themeOf(c)==='classic') {
    for(const y of G.lines) stroke(c,rule,1.7,[[58,y],[1542,y]]);
    stroke(c,'#E2A496',2.5,[[102,58],[102,G.margin]]);
  } else stroke(c,rule,2,[[134,128],[1530,128]]);
  book(c,136,84,.9);
  label(c,state.title||'나의 보장 메모',190,64,{size:50,family:pen});
  oneLine(c,state.insurer ? state.insurer+'  /  가입제안서' : '가입제안서',880,74,650,{size:40,min:30,color:muted,align:'right'});
  write(state.purpose||'보장 요약',{x:134,y:G.headline.y,w:1100,h:G.headline.h},{size:G.headline.size,min:G.headline.min,family:pen,leading:1.0,middle:true});
  notebook(c,...G.notebook);
  write(state.product||'원본 설계서에서 확인해 주세요.',{x:136,y:G.product.y,w:1100,h:G.product.h},{size:G.product.size,min:G.product.min,weight:600,leading:1.12,middle:true});
  const P=G.prem.y, f=G.prem.h/215;
  withThemeBand(c,()=>{
  fill(c,COLORS.yellow.paper,55,P,1490,G.prem.h);
  const steps=(state.steps||[]).filter(step=>step&&step.amount).slice(0,4);
  if (steps.length>=2) {
    // 보험료가 시점에 따라 달라지는 설계: 달라지는 순서대로 나란히(출생 전 › 출생 후 › 13회차부터). 바뀌는 이유가 원문에 있으면 금액 아래에 작게.
    const term=[state.payment,state.maturity].filter(Boolean).join(' · '), why=steps.some(step=>step.why);
    const head=oneLine(c,state.stepsLabel||'보험료',100,P+6*f,560,{family:hand,size:52*f,min:38*f});
    if (term) oneLine(c,term,100+head.width+40,P+16*f,1406-head.width-40,{size:42*f,min:30*f,color:'#6A5A2E',align:'right'});
    const n=steps.length, gap=54, cell=(1410-gap*(n-1))/n, big=((n===2?100:n===3?88:70)-(why?12:0))*f;
    const ly=P+(why?62:70)*f, ay=P+(why?98:110)*f;
    steps.forEach((step,i)=>{
      const x=96+i*(cell+gap);
      oneLine(c,step.label,x,ly,cell,{size:38*f,min:28*f,weight:650,color:'#6A5A2E'});
      const amount=oneLine(c,step.amount,x,ay,cell,{size:big,min:50*f,weight:780});
      if (amount.cut) valid=false;
      // 바뀌는 이유는 한 줄에 온전히 들어갈 때만 적는다(말줄임표로 줄이지 않는다. 전체 보장 목록 장에는 온전히 적혀 있다)
      if (step.why&&widthOf(c,step.why,21*f)<=cell-8) oneLine(c,step.why,x+2,ay+big*1.04,cell-8,{size:27*f,min:21*f,color:'#6A5A2E'});
      if (i<n-1) chevron(c,x+cell+gap/2,ay+big*.56,32*f,'#B79A4A');
    });
  } else {
    write(state.premiumLabel || '월 납입보험료',{x:100,y:P+8*f,w:762,h:70*f},{family:hand,size:60*f,min:38*f,weight:400});
    write(state.premium || '원본 PDF 참조',{x:95,y:P+68*f,w:775,h:142*f},{size:132*f,min:64*f,leading:1.02,weight:780});
    stroke(c,'#CFB977',2,[[875,P+28*f],[875,P+190*f]]);
    write([state.payment,state.maturity].filter(Boolean).join('\n'),{x:912,y:P+24*f,w:594,h:166*f},{size:58*f,min:38*f,middle:true});
  }
  });
  // ── 본문: 높이를 먼저 재고, 들어가는 가장 큰 비율로 그린다 ──
  const body=purposeBlocks(c,state);
  let s=coverScale(c,state);
  if (!s) { valid=false; s=MIN_SCALE; }
  let y=G.top;
  for (const block of body.blocks) { block.draw(y,s); y+=block.h(s); }
  if (!body.ok()) valid=false;
  fill(c,'#EAE5D5',54,1872,1492,84);
  write('자세한 내용은 함께 보낸 PDF에서 확인해 주세요.',{x:83,y:1874,w:1436,h:80},{size:58,min:46,leading:1.07,middle:true});
  return valid;
}

export function drawCover(c,state) {
  c=themeContext(c,state.theme);
  if(state.layout==='purpose') return drawPurposeCover(c,state);
  let valid=true;
  const write=(text,b,options)=>{if(!fit(c,text,b,options)) valid=false;};
  paper(c);
  fill(c,'#FBF2DB',48,48,1504,706);
  if (themeOf(c)==='classic') {
    for(let y=165;y<525;y+=82) stroke(c,rule,1.7,[[58,y],[1542,y]]);
    stroke(c,'#E2A496',2.5,[[102,58],[102,508]]);
  } else stroke(c,rule,2,[[136,170],[1530,170]]);
  write(state.insurer ? state.insurer+'   /   가입제안서' : '가입제안서',{x:136,y:92,w:920,h:62},{size:46,min:32});
  write(state.title,{x:135,y:190,w:900,h:290},{size:155,min:80,family:pen,leading:1.02});
  notebook(c,1172,120);
  withThemeBand(c,()=>{
  fill(c,COLORS.yellow.paper,55,524,1490,223);
  // 월납이 아니거나 '할인 후'처럼 이름이 다른 보험료는 표지 글자도 그에 맞춘다(기본은 예전과 같은 글자).
  write(state.premiumLabel || '월 납입보험료',{x:100,y:533,w:762,h:76},{family:hand,size:66,min:40,weight:400});
  write(state.premium || '원본 PDF 참조',{x:95,y:596,w:775,h:149},{size:142,min:68,leading:1.02,weight:780});
  stroke(c,'#CFB977',2,[[875,552],[875,722]]);
  write([state.payment,state.maturity].filter(Boolean).join('\n'),{x:912,y:553,w:594,h:169},{size:59,min:40,middle:true});
  });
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

// ── 전체 보장 목록(표지 다음 장) ──────────────────────────────────────────────────
// 표지의 '외 N개'에 가려진 담보까지 하나도 빼지 않고 칸별로 적는 장. 담보명(짧은 이름)·가입금액(원문 그대로)·작은 표시(매회·최초 1회·6세까지·갱신).
// 1종~N종 묶음은 사다리 한 줄(길면 줄을 나눠 모두 적는다), 부모 담보·납입면제는 따로 묶음, 서비스 특약은 맨 끝 한 줄.
// 담보가 적으면 한 단으로 크게, 많으면 두 단, 한 장에 읽을 만한 크기로 들어가지 않으면 두 장으로 나눈다(listLayout).
const LIST_TOP = 304, LIST_BOTTOM = 1846, LIST_X = 60, LIST_W = 1480, LIST_GAP = 44;
const LM = {head:60, chip:48, label:35, count:29, row:54, name:35, amount:37, line:43, tag:23, tagH:33, ladder:31, ladderLine:41, note:29, noteLine:40, gap:18, cond:27, condLine:37};
const TWIN_NOTE = '※ 표시는 이름이 비슷한 담보예요. 함께 받는 보장인지는 약관에서 확인해 주세요.';
function listTags(c,row,s) {
  const tags=(row.tags||[]).filter(Boolean).map(t=>({t,w:widthOf(c,t,LM.tag*s,sans,600)+20*s}));
  if (row.renewal) tags.unshift({t:'갱신',w:widthOf(c,'갱신',LM.tag*s,sans,650)+22*s,renewal:true});
  if (row.twin) tags.unshift({t:'※',w:widthOf(c,'※',LM.tag*1.2*s,sans,700)+4*s,mark:true});
  return tags;
}
// 작은 표시를 줄에 나눠 담는다: 이름 마지막 줄 옆(first)에 모두 들어가면 그 줄에, 아니면 다음 줄부터 줄 너비(full)에 맞춰 여러 줄로.
// 한 줄보다 넓은 표시가 있으면 null(그 크기로는 온전히 그릴 수 없다 — 더 작은 크기로 다시 맞춘다. 표시의 글자를 줄이거나 자르지 않는다).
function tagRows(tags,first,full,gap) {
  if (!tags.length) return {rows:[],inline:true};
  if (tags.some(tag=>tag.w>full)) return null;
  if (tags.reduce((n,tag)=>n+tag.w+gap,0)<=first) return {rows:[tags],inline:true};
  const rows=[[]]; let used=0;
  for (const tag of tags) {
    if (rows.at(-1).length && used+tag.w>full) { rows.push([]); used=0; }
    rows.at(-1).push(tag); used+=tag.w+gap;
  }
  return {rows,inline:false};
}
// 한 줄(담보 하나)의 모양과 높이. 이름이 길면 괄호·띄어쓰기 자리에서 줄을 나눈다(글자를 자르거나 '…'로 줄이지 않는다).
// 그 담보에 걸린 조건(notes — 표지에 다 싣지 못한 조건까지)은 그 줄 아래에 줄을 바꿔 온전히 적는다.
function listRowPlan(c,row,W,s) {
  const tags=listTags(c,row,s), gap=8*s, tagsW=tags.reduce((n,t)=>n+t.w+gap,0), pad=10*s;
  face(c,LM.cond*s,sans,400);
  const notes=(row.notes||[]).filter(Boolean).map(text=>wrap(c,text,W-pad*2-22*s));
  const notesH=notes.reduce((n,lines)=>n+lines.length*LM.condLine*s,0)+(notes.length?8*s:0);
  if (row.ladder) {
    const lines=[]; let line='';
    for (const piece of String(row.amount||'').split(' · ')) {
      const next=line ? line+' · '+piece : piece;
      if (line && ladderWidth(c,next,LM.ladder*s)>W-pad-30*s) { lines.push(line); line=piece; } else line=next;
    }
    if (line) lines.push(line);
    // 작은 표시가 많아 이름 옆에 두면 이름 자리가 반도 남지 않을 때는 이름 아래 줄로 내린다
    const below=tagsW>(W-pad*2)*.5;
    face(c,LM.name*s,sans,560);
    const names=wrap(c,row.name,W-pad*2-(below?0:tagsW));
    const placed=below ? tagRows(tags,0,W-pad*2-4*s,gap) : {rows:tags.length?[tags]:[],inline:true};
    if (!placed) return {bad:true,h:0};
    const tagLines=placed.inline?0:placed.rows.length;
    const baseH=(LM.row+(names.length-1+tagLines)*LM.line+lines.length*LM.ladderLine+8)*s;
    return {kind:'ladder',names,tags,tagRows:placed.rows,inline:placed.inline,tagLines,lines,notes,baseH,h:baseH+notesH};
  }
  const amountW=widthOf(c,row.amount||'',LM.amount*s,sans,720), room=W-pad*2-amountW-(row.amount?26*s:0);
  face(c,LM.name*s,sans,520);
  const names=wrap(c,row.name,Math.max(200,room));
  const placed=tagRows(tags,room-c.measureText(names.at(-1)).width-12*s,W-pad*2-4*s,gap);
  if (!placed) return {bad:true,h:0};
  const tagLines=placed.inline?0:placed.rows.length;
  const baseH=(LM.row+(names.length-1+tagLines)*LM.line)*s;
  return {kind:'one',names,tags,tagRows:placed.rows,inline:placed.inline,tagLines,notes,baseH,h:baseH+notesH};
}
const GROUP_NOTE = '1종·2종…(1급·2급…)으로 나뉜 담보는 한 줄로 묶어 적었어요. 담보 수는 종마다 셉니다.';
const LIST_FOOT = '가입금액은 설계서 원문 그대로예요. 지급 여부는 약관과 보험사 심사에 따라요.';
// 대조에 실패해 뺀 담보가 있는 목록: 고객이 '전부'라고 읽지 않게 맨 먼저 알린다.
const LIST_SHORT = '설계서의 담보 가운데 {n}개는 금액을 원문에서 확인하지 못해 이 목록에 적지 않았어요. 설계서 원문에서 확인해 주세요.';
const shortNote = short => LIST_SHORT.replace('{n}', short.missing);
// 목록 끝의 줄들: 뺀 담보 안내 → 알아둘 조건(어느 한 담보에 걸리지 않은 조건과 보험료가 바뀌는 이유를 온전히) → 서비스 특약 → 안내 주석.
// kind: strong(굵은 안내) · head(작은 제목) · fact(조건 한 줄, 점을 찍고 들여 쓴다) · plain(옅은 주석)
const TAIL = {strong:{gap:14,weight:600,color:'#4A5264',indent:0}, head:{gap:14,weight:650,color:'#4A5264',indent:0}, fact:{gap:3,weight:400,color:'#3F4960',indent:22}, plain:{gap:6,weight:400,color:muted,indent:0}};
function listTail(model) {
  const facts=[...(model.facts||[]),...(model.reasons||[])].filter(Boolean);
  return [...(model.short ? [{kind:'strong',text:shortNote(model.short)}] : []),
    ...(facts.length ? [{kind:'head',text:'알아둘 조건'},...facts.map(text=>({kind:'fact',text}))] : []),
    ...(model.services ? [{kind:'strong',text:'서비스 특약 '+model.services+'개 · 보장 금액 없음'}] : []), ...(model.twins ? [{kind:'plain',text:TWIN_NOTE}] : []),
    ...(model.grouped ? [{kind:'plain',text:GROUP_NOTE}] : [])];
}
// 목록 끝 줄들의 모양(줄바꿈)과 높이. 줄을 바꿔 온전히 적는다(자르지 않는다).
function tailPlan(c,model,W,s) {
  const notes=listTail(model).map(note=>{ const style=TAIL[note.kind]; face(c,LM.note*s,sans,style.weight); return {...note,style,lines:wrap(c,note.text,W-20*s-style.indent*s)}; });
  return {notes,h:notes.reduce((n,note)=>n+(note.lines.length*LM.noteLine+note.style.gap)*s,0)};
}
/** 줄들을 열(단)에 차례로 흘려 넣는다. 칸 머리만 열 끝에 남지 않게 하고, 한 칸이 다음 열로 이어지면 '(이어서)' 머리를 다시 단다.
 *  cols: 열 수(쪽 수 × 쪽당 단 수) · W·H: 열의 너비·높이 · even: 열 높이를 고르게. 다 들어가면 열 목록, 아니면 null. */
function flowList(c,model,cols,W,H,s,even) {
  const plans=model.sections.map(sec=>sec.rows.map(row=>listRowPlan(c,row,W,s)));
  if (plans.some(rows=>rows.some(plan=>plan.bad))) return null;      // 이 크기로는 온전히 그릴 수 없는 줄이 있다
  const tail=tailPlan(c,model,W,s), tailH=tail.h;
  const total=plans.reduce((n,rows)=>n+(LM.head+LM.gap)*s+rows.reduce((k,p)=>k+p.h,0),0)+tailH;
  const target=even ? Math.min(H,total/cols+LM.row*2.4*s) : H;
  const out=[{items:[],h:0}]; let y=0;
  const open=()=>{ out.push({items:[],h:0}); y=0; };
  for (const [si,sec] of model.sections.entries()) for (const [ri] of sec.rows.entries()) {
    const plan=plans[si][ri], first=ri===0, rest=plans[si].slice(ri+1);
    const headPart=first ? (y>0?LM.gap*s:0)+LM.head*s : 0;
    // 칸 머리 아래에 한 줄만 남거나 다음 열에 한 줄만 넘어가지 않게: 머리는 첫 두 줄과 함께, 끝에서 둘째 줄은 마지막 줄과 함께 둔다.
    const pair=first&&rest.length ? rest[0].h : rest.length===1 ? rest[0].h : 0;
    const hard=y+headPart+plan.h+pair>H;
    const soft=out.length<cols && y+headPart+plan.h>target && (first || (ri>=2 && rest.length>=1));
    if (y>0 && (hard||soft)) {
      if (out.length>=cols) return null;
      open();
      out.at(-1).items.push({type:'head',y:0,si,cont:!first}); y=LM.head*s;
    } else if (first) {
      y+=y>0?LM.gap*s:0;
      out.at(-1).items.push({type:'head',y,si,cont:false}); y+=LM.head*s;
    }
    if (y+plan.h>H) return null;
    out.at(-1).items.push({type:'row',y,si,ri}); y+=plan.h; out.at(-1).h=y;
  }
  if (tail.notes.length) {
    if (y+tailH>H) { if (out.length>=cols) return null; open(); }
    if (y+tailH>H) return null;
    out.at(-1).items.push({type:'tail',y:y+(y>0?8*s:0)}); out.at(-1).h=y+tailH;
  }
  return out;
}
/** 전체 보장 목록을 장과 단에 나눠 담는다 → [{…, layout:'list', page, pages, s, per, cols}] (장마다의 그림 상태). 담을 수 없으면 [].
 *  한 장에 읽을 만한 크기(비율 0.9 이상)로 들어가면 한 장, 아니면 두 장(그래도 넘치면 세 장). 줄이 적으면 한 단으로 크게 쓴다. */
export function listLayout(c,model,base={}) {
  const H=LIST_BOTTOM-LIST_TOP, W2=(LIST_W-LIST_GAP)/2, count=model.sections.reduce((n,sec)=>n+sec.rows.length,0);
  const pack=(cols,per,s)=>{ const W=per===1?LIST_W:W2; return flowList(c,model,cols,W,H,s,true) || flowList(c,model,cols,W,H,s,false); };
  let found=null;
  const scan=(pages,per,from,to)=>{ for (let s=from; !found && s>=to-1e-9; s=Math.round((s-.02)*100)/100) { const cols=pack(pages*per,per,s); if (cols) found={pages,per,s,cols}; } };
  if (count<=14) scan(1,1,1.36,1.0);
  scan(1,2,1.3,.9); scan(2,2,1.2,.84); scan(3,2,1.1,.8); scan(4,2,1,.6);
  if (!found) return [];
  const {pages,per,s,cols}=found;
  while (cols.length<pages*per) cols.push({items:[],h:0});
  return Array.from({length:pages},(_,k)=>({...base,layout:'list',model,page:k+1,pages,s,per,cols:cols.slice(k*per,(k+1)*per).map(col=>col.items)}));
}
export function drawList(c,state) {
  c=themeContext(c,state.theme);
  const model=state.model, s=state.s||1, per=state.per||2, W=per===1?LIST_W:(LIST_W-LIST_GAP)/2, palette=Object.values(COLORS);
  let valid=true;
  fill(c,cream,0,0,WIDTH,HEIGHT);
  themeFrame(c,WIDTH,HEIGHT);
  // ── 머리 ──
  fill(c,'#FBF2DB',48,48,1504,232);
  if (themeOf(c)==='classic') {
    for(const y of [158,240]) stroke(c,rule,1.7,[[58,y],[1542,y]]);
    stroke(c,'#E2A496',2.5,[[102,58],[102,270]]);
  } else stroke(c,rule,2,[[134,128],[1530,128]]);
  book(c,136,84,.9);
  label(c,'나의 보장 메모',190,64,{size:50,family:pen});
  oneLine(c,state.insurer ? state.insurer+'  /  가입제안서' : '가입제안서',880,74,650,{size:40,min:30,color:muted,align:'right'});
  const title=oneLine(c,state.title||'전체 보장 목록',134,144,760,{size:104,min:72,family:pen});
  const counts='담보 '+model.total+'개'+(state.pages>1 ? '   '+state.page+' / '+state.pages : '');
  oneLine(c,counts,134+title.width+40,204,1380-title.width-40,{size:42,min:30,weight:650,color:'#4A5264',align:'right'});
  oneLine(c,state.product||'',134+title.width+40,152,1380-title.width-40,{size:36,min:26,weight:560,color:muted,align:'right'});
  // ── 본문: 열마다 칸 머리와 담보 줄 ──
  (state.cols||[]).forEach((items,ci)=>{
    const x=LIST_X+ci*(W+LIST_GAP);
    for (const item of items) {
      const y=LIST_TOP+item.y;
      if (item.type==='head') {
        const sec=model.sections[item.si], color=palette[item.si%4], text=sec.label+(item.cont?' (이어서)':'');
        const tw=Math.min(widthOf(c,text,LM.label*s,sans,720)+44*s,W-150*s);
        fill(c,color.paper,x,y,tw,LM.chip*s);fill(c,color.ink,x,y,5,LM.chip*s);
        oneLine(c,text,x+22*s,y+(LM.chip-LM.label*1.2)/2*s,tw-32*s,{size:LM.label*s,min:(LM.label-9)*s,weight:720});
      } else if (item.type==='row') {
        const row=model.sections[item.si].rows[item.ri], plan=listRowPlan(c,row,W,s), pad=10*s, ty=y+(LM.row-LM.name*1.22)/2*s;
        if (plan.bad) { valid=false; continue; }
        const tagsAt=(list,tx,tyy)=>{ for (const tag of list) {
          if (tag.mark) label(c,tag.t,tx,tyy-2*s,{size:LM.tag*1.2*s,weight:700,color:COLORS.pink.ink});
          else if (tag.renewal) { pill(c,tx,tyy,tag.w,LM.tagH*s,8*s,{strokeColor:COLORS.pink.ink,line:2}); oneLine(c,tag.t,tx,tyy+(LM.tagH-LM.tag*1.2)/2*s,tag.w,{size:LM.tag*s,min:LM.tag*s,weight:650,color:COLORS.pink.ink,align:'center'}); }
          else { pill(c,tx,tyy,tag.w,LM.tagH*s,8*s,{fillColor:tagPaper}); if(oneLine(c,tag.t,tx,tyy+(LM.tagH-LM.tag*1.2)/2*s,tag.w,{size:LM.tag*s,min:(LM.tag-6)*s,weight:600,color:'#5A5646',align:'center'}).cut) valid=false; }
          tx+=tag.w+8*s; } };
        const tagY=line=>y+(LM.row-LM.tagH)/2*s+line*LM.line*s;
        const weight=plan.kind==='ladder'?560:520;
        plan.names.forEach((line,i)=>label(c,line,x+pad,ty+i*LM.line*s,{size:LM.name*s,weight}));
        // 작은 표시: 이름 마지막 줄 옆에, 다 들어가지 않으면 이름 아래 줄들에(줄을 바꿔 모두 그린다)
        if (plan.inline) { if (plan.tagRows.length) tagsAt(plan.tagRows[0],x+pad+widthOf(c,plan.names.at(-1),LM.name*s,sans,weight)+12*s,tagY(plan.names.length-1)); }
        else plan.tagRows.forEach((list,i)=>tagsAt(list,x+pad+4*s,tagY(plan.names.length+i)));
        if (plan.kind==='ladder') {
          plan.lines.forEach((line,i)=>{ if(!drawLadder(c,line,x+pad+20*s,y+(LM.row+(plan.names.length-1+plan.tagLines)*LM.line+i*LM.ladderLine-4)*s,W-pad-30*s,LM.ladder*s,(LM.ladder-8)*s,'left')) valid=false; });
        } else {
          const amount=oneLine(c,row.amount||'',x+W-pad-560*s,y+(LM.row-LM.amount*1.22)/2*s,560*s,{size:LM.amount*s,min:(LM.amount-9)*s,weight:720,align:'right'});
          if (amount.cut) valid=false;
        }
        // 그 담보에 걸린 조건: 줄 아래에 옅은 세로줄을 긋고 온전히 적는다
        if (plan.notes.length) {
          let ny=y+plan.baseH+2*s;
          const top=ny;
          for (const lines of plan.notes) for (const line of lines) { label(c,line,x+pad+22*s,ny,{size:LM.cond*s,color:'#4A5264'}); ny+=LM.condLine*s; }
          stroke(c,soft,2.4*s,[[x+pad+8*s,top+4*s],[x+pad+8*s,ny-6*s]]);
        }
        stroke(c,rule,1.4,[[x,y+plan.h-1],[x+W,y+plan.h-1]]);
      } else {
        let ny=y;
        for (const note of tailPlan(c,model,W,s).notes) {
          const {style}=note;
          ny+=style.gap*s;
          if (note.kind==='fact') { c.fillStyle=soft;c.beginPath();c.arc(x+10*s+8*s,ny+LM.note*.6*s,4*s,0,Math.PI*2);c.fill(); }
          note.lines.forEach((line,i)=>label(c,line,x+10*s+style.indent*s,ny+i*LM.noteLine*s,{size:LM.note*s,color:style.color,weight:style.weight}));
          ny+=note.lines.length*LM.noteLine*s;
        }
      }
    }
  });
  fill(c,'#EAE5D5',54,1872,1492,84);
  if(!fit(c,LIST_FOOT,{x:83,y:1874,w:1436,h:80},{size:50,min:38,leading:1.07,middle:true})) valid=false;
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
  if (index===0 && themeOf(c)==='classic') {
    c.save();c.translate(n.x+n.w*.45,n.y);c.rotate(-.05);
    fill(c,'#D7BA8E',-40,-7,80,16);c.restore();
  }
  const numeric=/[0-9]/.test(n.text);
  const amount=/^\s*[\d,.]+\s*(?:억|천|백|만|원|%|세|년|회|개월|일|\s)+\s*$/.test(n.text);
  return fit(c,n.text,{x:n.x+pad,y:n.y+12,w:n.w-2*pad,h:n.h-25},
    {size:amount?119:numeric?70:77,min:54,family:numeric?sans:hand,weight:amount?750:numeric?550:400,middle:true,words:true});
}

export function drawPage(c,page,img,state,selection=null) {
  c=themeContext(c,state.theme);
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
  for(const o of marks) renderMark(originalContext(c),o);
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
