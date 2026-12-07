import { COLORS, WIDTH, HEIGHT, clamp, drawCover, drawPage, exportJpegs, loadArtworkFonts, pageLayout } from './artwork.mjs?v=49775c7881';
import { verifyNumbers } from './pdf.mjs?v=6040f09257';
import { coverState, coverMost, groupsToText, textToGroups } from './purpose.mjs?v=075a75f5b0';

const TYPES = {
  highlight:'형광펜', circle:'동그라미', underline:'밑줄', bracket:'괄호', note:'포스트잇 메모', line:'연결선'
};
const copy = value => JSON.parse(JSON.stringify(value));

function el(tag, className, value) {
  const node=document.createElement(tag);
  if(className) node.className=className;
  if(value!==undefined) node.textContent=value;
  return node;
}
function button(text, action, cls='') {
  const b=el('button',cls,text);b.type='button';b.addEventListener('click',action);return b;
}
function field(title,node) {
  const row=el('label','pe-field');row.append(el('span','',title),node);return row;
}
function section(parent,title) {
  const s=el('section','pe-section');s.append(el('h3','',title));parent.append(s);return s;
}

function shell(title, context, saveLabel) {
  const dialog=el('dialog','plan-editor');
  dialog.setAttribute('aria-label', title);
  const head=el('header','pe-head'), close=button('닫기',()=>dialog.close(),'pe-close');
  const heading=el('div');heading.append(el('span','pe-context',context),el('h2','',title));head.append(heading,close);
  const body=el('div','pe-body'), art=el('div','pe-art'), controls=el('div','pe-controls');
  const canvas=el('canvas','pe-canvas');canvas.width=WIDTH;canvas.height=HEIGHT;
  const canvasFrame=el('div','pe-paper');canvasFrame.append(canvas);art.append(canvasFrame);
  body.append(art,controls);
  const foot=el('footer','pe-foot'), message=el('span','pe-message');
  message.setAttribute('role','status'); const save=el('button','pe-save',saveLabel);save.type='button';save.disabled=true;
  foot.append(message,save);dialog.append(head,body,foot);
  let result=null;
  const done=new Promise(resolve=>{
    dialog.addEventListener('close',()=>{dialog.remove();canvas.width=1;canvas.height=1;resolve(result);},{once:true});
  });
  document.body.append(dialog);dialog.showModal();
  function finish(value){if(dialog.open){result=value;dialog.close();}}
  return {dialog,art,canvas,canvasFrame,ctx:canvas.getContext('2d'),controls,message,save,done,finish};
}
async function sourceImage(page) {
  const image=new Image();image.src=page.url;await image.decode();return image;
}
function numberMessage(values,source,node) {
  const {missing,numbers}=verifyNumbers(values,source);
  node.classList.toggle('pe-warning',missing.length>0);
  node.textContent=missing.length ? '원문에서 찾지 못한 숫자 · '+missing.join(', ')+' — PDF와 대조해 주세요.'
    : numbers.length ? '숫자 확인됨 · 원문 글자층에서 찾았어요.' : '';
}
function listenSave(ui,save) {
  ui.save.addEventListener('click',async()=>{
    if(!ui.dialog.open || ui.save.disabled) return;
    ui.save.disabled=true;ui.controls.inert=true;ui.art.inert=true;
    try {const result=await save();if(result) ui.finish(result);}
    catch {if(ui.dialog.open) ui.message.textContent='이미지를 만들 수 없습니다. 다시 시도해 주세요.';}
    finally {if(ui.dialog.open) {ui.controls.inert=false;ui.art.inert=false;ui.save.disabled=false;}}
  });
}
function warnLoad(ui) {
  if(ui.dialog.open) ui.message.textContent='미리보기를 불러오지 못했습니다. 창을 닫고 다시 열어 주세요.';
}
// Placement rules shared by the editor and the automatic summary.
function boundsIn(layout,o) {
  const {margin,source}=layout;
  return o.type==='note'?margin:o.type==='line'?{x:50,y:source.y,w:1498,h:1800-source.y}:source;
}
function constrainIn(layout,o,resize=false) {
  const b=boundsIn(layout,o), minW=Math.min(b.w,o.type==='note'?132:12), minH=Math.min(b.h,o.type==='note'?102:12);
  if(resize) {
    o.w=clamp(o.w,minW,b.x+b.w-o.x);o.h=clamp(o.h,minH,b.y+b.h-o.y);
  } else {
    o.w=clamp(o.w,minW,b.w);o.h=clamp(o.h,minH,b.h);
    o.x=clamp(o.x,b.x,b.x+b.w-o.w);o.y=clamp(o.y,b.y,b.y+b.h-o.h);
  }
  return o;
}
function placeNote(state,layout,{anchor=null,text='',color,id}) {
  const {margin,source,wide}=layout;
  const w=wide?Math.min(650,margin.w):margin.w, h=clamp(145+Math.ceil(text.length/9)*54,186,Math.min(margin.h,580));
  let x=wide&&anchor?anchor.x:margin.x;
  x=clamp(x,margin.x,margin.x+margin.w-w);
  const desired=wide?margin.y:anchor?anchor.y:margin.y;
  const existing=state.objects.filter(o=>o.type==='note'&&o.x<x+w&&o.x+o.w>x);
  const positions=[desired,margin.y,...existing.map(o=>o.y+o.h+22),...existing.map(o=>o.y-h-22)];
  const ys=positions.map(y=>clamp(y,margin.y,margin.y+margin.h-h)).sort((a,b)=>Math.abs(a-desired)-Math.abs(b-desired));
  const y=ys.find(v=>existing.every(o=>v>=o.y+o.h+5||v+h+5<=o.y))??ys[0];
  const note=constrainIn(layout,{id,type:'note',color,text,x,y,w,h,anchorId:anchor?.id??null,link:true});
  if(!note.anchorId) {
    // For a standalone note, point a short distance into the adjacent source edge.
    note.anchorArea=anchor || {
      x:wide?clamp(x+w/2,source.x,source.x+source.w):source.x+source.w-Math.min(24,source.w/2),
      y:wide?source.y+source.h-Math.min(24,source.h/2):clamp(y+h/2,source.y,source.y+source.h),
      w:0,h:0
    };
  }
  return note;
}
function fullTitle(page) {
  return page.title && page.title!=='원문 '+page.number+'쪽' ? String(page.title) : '보장 내용 메모';
}

export function editPage(page, documentText='', previous=null) {
  const ui=shell(page.number+'쪽 꾸미기','보장 메모 편집','꾸민 이미지 적용');
  const state=previous ? copy(previous) : {title:fullTitle(page),objects:[]};
  const layout=pageLayout(page), {source}=layout;
  const history=[];
  let active=null, color='yellow', nextId=Math.max(0,...state.objects.map(o=>o.id))+1, drag=null, src=null;
  let valid=true, placement=null;
  function remember() {
    history.push(copy(state));if(history.length>80) history.shift();
    undo.disabled=false;
  }
  function redraw(selection=true) {
    if(!src) return;
    valid=drawPage(ui.ctx,page,src,state,selection?active:null);
    if(selection && placement) {
      const {x,y,w,h}=placement, ctx=ui.ctx;
      ctx.save();ctx.strokeStyle='#215a87';ctx.lineWidth=4;ctx.setLineDash([12,6]);
      if(w || h) ctx.strokeRect(x,y,w,h);
      else {ctx.beginPath();ctx.arc(x,y,15,0,2*Math.PI);ctx.stroke();}
      ctx.restore();
    }
  }
  const info=el('p','pe-art-tip','표시를 끌어 옮기고 오른쪽 아래 손잡이로 크기를 조절하세요.');
  const zoom=button('미리보기 확대',()=>{
    const enlarged=ui.canvasFrame.classList.toggle('pe-enlarged');
    zoom.textContent=enlarged?'미리보기 축소':'미리보기 확대';zoom.setAttribute('aria-pressed',String(enlarged));
    info.textContent=enlarged?'원문을 눌러 위치를 고르거나 빈 곳을 끌어 화면을 이동하세요.':'표시를 끌어 옮기고 오른쪽 아래 손잡이로 크기를 조절하세요.';
    if(enlarged){
      const o=current()||source, view=ui.canvas.getBoundingClientRect();
      ui.canvasFrame.scrollLeft=(o.x+o.w/2)*view.width/WIDTH-ui.canvasFrame.clientWidth/2;
      ui.canvasFrame.scrollTop=(o.y+o.h/2)*view.height/HEIGHT-ui.canvasFrame.clientHeight/2;
    }
  },'pe-zoom');
  zoom.setAttribute('aria-pressed','false');
  const caption=el('div','pe-preview-controls');caption.append(info,zoom);ui.art.append(caption);
  ui.canvas.tabIndex=0;ui.canvas.setAttribute('aria-label','꾸민 쪽 미리보기. 방향키로 선택 표시 이동, Shift와 방향키로 크기 조절.');
  const titleBox=section(ui.controls,'쪽 제목');
  const title=el('input');title.value=state.title;title.setAttribute('aria-label','쪽 제목');titleBox.append(title);
  title.addEventListener('focus',remember);
  title.addEventListener('input',()=>{state.title=title.value;redraw();numericStatus();});

  const suggest=section(ui.controls,'원문에서 찾은 표시 후보');
  const suggestions=page.suggestions || [];
  if(suggestions.length) {
    suggest.append(el('p','pe-hint','여기 표시할까요? 원문 글자를 여백 메모에 그대로 옮깁니다.'));
    const list=el('div','pe-suggestions');suggest.append(list);
    let shown=0;
    const more=button('후보 더 보기',showMore,'pe-more');
    function showMore() {
      for(const s of suggestions.slice(shown,shown+6)) {
        const b=button(s.text,()=>accept(s),'pe-suggest');
        b.title='형광펜과 메모 추가 · '+s.text;list.append(b);
      }
      shown+=6;more.hidden=shown>=suggestions.length;
    }
    suggest.append(more);showMore();
  } else suggest.append(el('p','pe-hint','표시 후보가 없어요. ① 원문에서 표시할 곳을 누르거나 범위를 끌어 고르세요. ② 형광펜이나 메모를 추가하세요.'));
  const tools=section(ui.controls,'표시 도구');
  const palette=el('div','pe-colors');palette.setAttribute('aria-label','표시 색상');
  for(const [key,co] of Object.entries(COLORS)) {
    const b=button(co.name,()=>{
      color=key;const obj=current();if(obj && obj.color!==key){remember();obj.color=key;}
      sync();
    },'pe-color');
    b.dataset.color=key;b.style.setProperty('--pe-swatch',co.paper);palette.append(b);
  }
  tools.append(palette);
  const buttons=el('div','pe-tools');
  for(const [type,name] of Object.entries(TYPES)) buttons.append(button(name+' 추가',()=>add(type)));
  tools.append(buttons,el('p','pe-hint','한 쪽에는 표시를 두 개 정도 권합니다. 메모는 원문 바깥 여백에 놓입니다.'));

  const props=section(ui.controls,'선택한 표시');
  const selection=el('select');props.append(field('편집할 표시',selection));
  selection.addEventListener('change',()=>{placement=null;active=Number(selection.value)||null;sync();});
  const noteText=el('textarea');noteText.rows=2;noteText.placeholder='짧은 담보명이나 조건을 입력하세요';
  const noteRow=field('메모 문구',noteText);props.append(noteRow);
  noteText.addEventListener('focus',remember);
  noteText.addEventListener('input',()=>{const o=current();if(o?.type==='note'){o.text=noteText.value;redraw();numericStatus();}});
  const linkToggle=el('input');linkToggle.type='checkbox';
  const linkRow=el('label','pe-inline');linkRow.append(linkToggle,document.createTextNode(' 메모와 원문 표시 연결'));props.append(linkRow);
  linkToggle.addEventListener('change',()=>{if(current()){remember();current().link=linkToggle.checked;redraw();}});
  const nudge=el('div','pe-nudge');props.append(nudge);
  for(const [label,dx,dy] of [['←',-1,0],['↑',0,-1],['↓',0,1],['→',1,0]]) {
    const b=button(label,()=>changeSizeOrPosition(dx*18,dy*18,false));
    b.setAttribute('aria-label',{ '←':'왼쪽으로 이동','↑':'위로 이동','↓':'아래로 이동','→':'오른쪽으로 이동'}[label]);
    nudge.append(b);
  }
  for(const [label,d] of [['크게',1],['작게',-1]]) {
    nudge.append(button(label,()=>changeSizeOrPosition(d*32,d*22,true)));
  }
  const actions=el('div','pe-actions');
  const remove=button('선택 표시 삭제',erase), undo=button('되돌리기',revert);
  actions.append(remove,undo);ui.save.before(actions);
  const numbers=el('p','pe-verified');numbers.setAttribute('role','status');ui.controls.append(numbers);
  function numericStatus() {
    numberMessage([state.title,...state.objects.filter(o=>o.type==='note').map(o=>o.text)].join('\n'),documentText,numbers);
  }
  function current() {return state.objects.find(o=>o.id===active);}
  const constrain=(o,resize=false)=>constrainIn(layout,o,resize);
  function sync() {
    const o=current();active=o?.id??null;
    selection.replaceChildren(new Option('표시 선택', ''));
    for(const [i,item] of state.objects.entries()) {
      const text=(i+1)+'. '+TYPES[item.type]+(item.type==='note'&&item.text?' · '+item.text.slice(0,20):'');
      selection.add(new Option(text,String(item.id)));
    }
    selection.value=active===null?'':String(active);
    noteRow.hidden=o?.type!=='note';noteText.value=o?.text||'';
    linkRow.hidden=o?.type!=='note'||!(o.anchorArea || state.objects.some(m=>m.id===o.anchorId));
    linkToggle.checked=!!o?.link;remove.disabled=!o;undo.disabled=!history.length;
    for(const b of nudge.children) b.disabled=!o;
    for(const b of palette.children) b.setAttribute('aria-pressed',String((o?.color || color)===b.dataset.color));
    title.value=state.title;redraw();numericStatus();
  }
  function mark(type,x,y,w,h) {return constrain({type,id:nextId++,x,y,w,h,color});}
  function marginNote(anchor,text='') {
    return placeNote(state,layout,{anchor,text,color,id:nextId++});
  }
  function add(type) {
    remember();const selected=current(), area=placement;placement=null;let o;
    if(type==='note') {
      o=marginNote(area || (selected&&selected.type!=='note'?selected:null));
    } else {
      const w=type==='bracket'?28:type==='circle'?177:195,h=type==='circle'||type==='bracket'?93:type==='line'?67:46;
      if(area && (area.w || area.h)) o=mark(type,area.x,area.y,area.w,area.h);
      else if(area) o=mark(type,area.x-w/2,area.y-h/2,w,h);
      else o=mark(type,source.x+source.w*.5-w/2,source.y+source.h*.48,w,h);
    }
    state.objects.push(o);active=o.id;sync();
    if(type==='note') noteText.focus();
    else ui.canvas.focus({preventScroll:true});
  }
  function accept(s) {
    remember();placement=null;
    const o=mark('highlight',source.x+s.x*source.w,source.y+s.y*source.h,s.w*source.w,s.h*source.h);
    const n=marginNote(o,s.text);state.objects.push(o,n);active=n.id;sync();
    ui.message.textContent='형광펜과 원문 메모를 추가했습니다.';
  }
  function erase() {
    if(!current()) return;
    remember();state.objects=state.objects.filter(o=>o.id!==active);
    for(const o of state.objects) if(o.anchorId===active){o.anchorId=null;o.link=false;}
    active=null;sync();
  }
  function revert() {
    if(!history.length) return;
    const before=history.pop();state.title=before.title;state.objects=before.objects;placement=null;sync();
  }
  function changeSizeOrPosition(dx,dy,resize) {
    const o=current();if(!o) return;remember();
    if(resize){o.w+=dx;o.h+=dy;} else{o.x+=dx;o.y+=dy;}
    constrain(o,resize);redraw();
  }
  function coords(e) {
    const r=ui.canvas.getBoundingClientRect();
    return {x:(e.clientX-r.left)*WIDTH/r.width,y:(e.clientY-r.top)*HEIGHT/r.height,px:WIDTH/r.width};
  }
  ui.canvas.addEventListener('pointerdown',e=>{
    if(drag || !src || e.button!==0) return;const p=coords(e), old=current();
    const handle=!!old&&Math.abs(p.x-old.x-old.w)<Math.min(63,p.px*16)&&Math.abs(p.y-old.y-old.h)<Math.min(63,p.px*16);
    const pad=Math.min(24,p.px*4);
    const o=handle?old:[...state.objects].reverse().find(o=>p.x>=o.x-pad&&p.x<=o.x+o.w+pad&&p.y>=o.y-pad&&p.y<=o.y+o.h+pad);
    placement=null;active=o?.id??null;sync();
    if(!o) {
      const inSource=p.x>=source.x && p.x<=source.x+source.w && p.y>=source.y && p.y<=source.y+source.h;
      if(inSource) placement={x:p.x,y:p.y,w:0,h:0};
      if(ui.canvasFrame.classList.contains('pe-enlarged')) {
        drag={id:e.pointerId,pan:true,px:e.clientX,py:e.clientY,l:ui.canvasFrame.scrollLeft,t:ui.canvasFrame.scrollTop};
      } else if(inSource) drag={id:e.pointerId,place:true,p,clientX:e.clientX,clientY:e.clientY};
      if(drag) ui.canvas.setPointerCapture(e.pointerId);
      redraw();
      return;
    }
    drag={id:e.pointerId,p,start:{...o},resize:handle,changed:false};
    ui.canvas.setPointerCapture(e.pointerId);
  });
  ui.canvas.addEventListener('pointermove',e=>{
    if(drag?.id!==e.pointerId) return;
    if(drag.pan){
      if(placement && Math.hypot(e.clientX-drag.px,e.clientY-drag.py)>4){placement=null;redraw();}
      ui.canvasFrame.scrollLeft=drag.l+drag.px-e.clientX;ui.canvasFrame.scrollTop=drag.t+drag.py-e.clientY;return;
    }
    if(drag.place) {
      // Deselecting a note can resize the dialog mid-gesture. Measure physical pointer travel.
      const dx=e.clientX-drag.clientX, dy=e.clientY-drag.clientY;
      const x=clamp(drag.p.x+dx*drag.p.px,source.x,source.x+source.w);
      const y=clamp(drag.p.y+dy*drag.p.px,source.y,source.y+source.h);
      if(Math.hypot(dx,dy)>4) {
        placement={x:Math.min(x,drag.p.x),y:Math.min(y,drag.p.y),w:Math.abs(x-drag.p.x),h:Math.abs(y-drag.p.y)};
      } else placement={x:drag.p.x,y:drag.p.y,w:0,h:0};
      redraw();return;
    }
    if(!current())return;
    const p=coords(e),dx=p.x-drag.p.x,dy=p.y-drag.p.y,o=current();
    if(!drag.changed && Math.hypot(dx,dy)<2) return;
    if(!drag.changed){remember();drag.changed=true;}
    if(drag.resize){o.w=drag.start.w+dx;o.h=drag.start.h+dy;}
    else{o.x=drag.start.x+dx;o.y=drag.start.y+dy;}
    constrain(o,drag.resize);redraw();
  });
  for(const name of ['pointerup','pointercancel','lostpointercapture']) ui.canvas.addEventListener(name,e=>{if(drag?.id===e.pointerId)drag=null;});
  ui.canvas.addEventListener('keydown',e=>{
    if(['Delete','Backspace'].includes(e.key)){e.preventDefault();erase();return;}
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();revert();return;}
    const dir={ArrowUp:[0,-12],ArrowDown:[0,12],ArrowLeft:[-12,0],ArrowRight:[12,0]}[e.key];
    if(dir){
      if(current()){e.preventDefault();changeSizeOrPosition(...dir,e.shiftKey);}
      else if(ui.canvasFrame.classList.contains('pe-enlarged')){
        e.preventDefault();ui.canvasFrame.scrollBy(dir[0]*4,dir[1]*4);
      }
    }
  });
  listenSave(ui,async()=>{
    if(state.objects.some(o=>o.type==='note'&&!o.text.trim())) {ui.message.textContent='빈 메모에 문구를 입력하거나 그 메모를 삭제해 주세요.';return;}
    if(!state.title.trim()){ui.message.textContent='쪽 제목을 입력해 주세요.';return;}
    await loadArtworkFonts([state.title,...state.objects.map(o=>o.text||'')].join(''));
    if(!ui.dialog.open)return;
    redraw(false);
    if(!valid){ui.message.textContent='글이 영역을 넘습니다. 제목이나 메모를 줄이거나 메모를 키워 주세요.';redraw();return;}
    return {...await exportJpegs(ui.canvas),state:copy(state),title:state.title};
  });
  sync();
  Promise.all([sourceImage(page),loadArtworkFonts(state.title)]).then(([image])=>{
    if(ui.dialog.open){src=image;sync();ui.save.disabled=false;}
  }).catch(()=>warnLoad(ui));
  return ui.done;
}

export function editCover(prefills={}, selectedPages=[], documentText='', previous=null, {insurers=[]}={}) {
  const ui=shell('요약 표지 만들기','보장 메모 편집','요약 표지 적용');
  const candidates=new Map(selectedPages.map(p=>[p.number,{number:p.number,title:fullTitle(p)}]));
  for(const p of previous?.toc || []) if(!candidates.has(p.number)) candidates.set(p.number,p);
  const defaults=[...selectedPages].filter(p=>p.selected!==false).sort((a,b)=>Number(b.recommended)-Number(a.recommended)).slice(0,3);
  const state=previous?copy(previous):{
    title:'나의 보장 메모', insurer:prefills.insurer||'', product:prefills.product||'', premium:prefills.premium||'',
    premiumLabel:prefills.premiumLabel||'', payment:prefills.payment||'', maturity:prefills.maturity||'', comment:'',
    toc:defaults.sort((a,b)=>a.number-b.number).map(p=>({...candidates.get(p.number)}))
  };
  const available=[...candidates.values()].sort((a,b)=>a.number-b.number);
  const entries=new Map(), checks=new Map();
  ui.canvas.setAttribute('aria-label','요약 표지 미리보기');
  const group=section(ui.controls,'표지에 담을 내용');
  group.append(el('p','pe-hint','원문에서 읽은 값은 보험료 항목명과 함께 대조해 주세요. 빈 칸은 직접 입력할 수 있어요.'));
  function input(parent,key,name,placeholder='') {
    const node=el('input');node.type='text';node.value=state[key]??'';node.placeholder=placeholder;
    if(key==='comment') node.maxLength=40;
    node.addEventListener('input',()=>{state[key]=node.value;refresh();});
    parent.append(field(name,node));return node;
  }
  const purposeCover=state.layout==='purpose';
  input(group,'title','표지 제목');
  if(purposeCover) input(group,'purpose','목적 한 줄','예: 간병인 일당 중심 설계');
  const insurerInput=input(group,'insurer','보험사',insurers.length?'목록에서 고르거나 직접 입력':'');
  if(insurers.length) {
    // Choose from the list or type a name; the insurer is never guessed for the planner.
    const options=el('datalist');options.id='pe-insurers-'+Date.now().toString(36);
    for(const name of insurers) options.append(new Option(name));
    insurerInput.setAttribute('list',options.id);group.append(options);
  }
  input(group,'product','상품명');
  input(group,'premiumLabel','보험료 이름','비우면 ‘월 납입보험료’');
  input(group,'premium',state.premiumLabel||'월 납입보험료','금액과 단위');input(group,'payment','납입기간','원문에 적힌 납입기간');
  input(group,'maturity','만기','원문에 적힌 만기');
  if(purposeCover) {
    // 핵심 보장·함께 넣은 보장은 글로 고친다: '[분류]' 줄 아래에 '이름 | 금액 | 갱신'을 한 줄씩.
    const area=(parent,name,value,rows,apply,hint)=>{
      const node=el('textarea');node.rows=rows;node.value=value;node.setAttribute('aria-label',name);
      node.addEventListener('input',()=>{apply(node.value);refresh();});
      parent.append(field(name,node));if(hint) parent.append(el('p','pe-hint',hint));return node;
    };
    const core=section(ui.controls,'핵심 보장');
    area(core,'핵심 보장',groupsToText(state.groups),Math.min(9,Math.max(4,groupsToText(state.groups).split('\n').length)),
      value=>{state.groups=textToGroups(value);},'[분류] 줄 아래에 ‘이름 | 금액’을 한 줄씩 적어요. 갱신형은 끝에 ‘| 갱신’을 붙여요.');
    if(state.refund) {
      const refund=section(ui.controls,'환급률 줄');
      const part=(key,name)=>{
        const node=el('input');node.type='text';node.value=state.refund[key]??'';
        node.addEventListener('input',()=>{state.refund[key]=node.value;refresh();});refund.append(field(name,node));
      };
      part('line','설명');part('rate','환급률');part('basis','기준(이율) 이름표');
      area(refund,'아래에 덧붙일 줄',(state.refund.subs||[]).join('\n'),3,value=>{state.refund.subs=value.split('\n').map(t=>t.trim()).filter(Boolean);},
        '환급률은 반드시 기준(이율) 이름표와 함께 보여 주세요.');
    }
    const extra=section(ui.controls,'함께 넣은 보장');
    area(extra,'함께 넣은 보장',groupsToText(state.extras),Math.min(7,Math.max(3,groupsToText(state.extras).split('\n').length)),
      value=>{state.extras=textToGroups(value);});
    const others=el('input');others.type='number';others.min='0';others.max='300';others.value=String(state.others||0);
    others.addEventListener('input',()=>{state.others=Math.max(0,Math.floor(Number(others.value)||0));refresh();});
    extra.append(field('기타 특약 수',others));
  }
  const toc=section(ui.controls,'꼭 볼 쪽 목차');
  const count=el('p','pe-hint');toc.append(count);
  const list=el('div','pe-toc');toc.append(list);
  for(const p of available) {
    const row=el('div','pe-toc-row'),box=el('input');box.type='checkbox';box.setAttribute('aria-label',p.number+'쪽 목차에 넣기');
    const short=el('input');short.type='text';short.value=state.toc.find(x=>x.number===p.number)?.title??p.title;
    short.setAttribute('aria-label',p.number+'쪽 목차 제목');
    short.addEventListener('input',()=>{
      const item=state.toc.find(x=>x.number===p.number);if(item)item.title=short.value;
      refresh();
    });
    box.addEventListener('change',()=>{
      if(box.checked && state.toc.length<4) state.toc.push({number:p.number,title:short.value});
      if(!box.checked)state.toc=state.toc.filter(x=>x.number!==p.number);
      state.toc.sort((a,b)=>a.number-b.number);refresh();
    });
    const checkLabel=el('label','pe-toc-check');checkLabel.append(box,document.createTextNode(p.number+'쪽'));
    checks.set(p.number,box);entries.set(p.number,short);row.append(checkLabel,short);list.append(row);
  }
  const optional=section(ui.controls,'설계사 한마디');
  const comment=input(optional,'comment','설계사 한마디','선택 입력 · 40자 이내');
  const charCount=el('small','pe-char');optional.append(charCount);
  const numbers=el('p','pe-verified');numbers.setAttribute('role','status');ui.controls.append(numbers);
  function refresh() {
    drawCover(ui.ctx,state);
    charCount.textContent=comment.value.length+' / 40자';
    count.textContent=available.length?'표지에 넣을 쪽을 최대 4장 고르고 제목을 다듬으세요. ('+state.toc.length+'/4)':'목차에 넣을 쪽이 없습니다. 쪽을 먼저 선택하면 목차에 넣을 수 있어요.';
    for(const [n,box] of checks) {
      box.checked=state.toc.some(p=>p.number===n);box.disabled=!box.checked&&state.toc.length>=4;
      entries.get(n).disabled=!box.checked;
    }
    const extraText=purposeCover ? [state.purpose,groupsToText(state.groups),groupsToText(state.extras).replace(/외\s*\d+\s*개/g,''),
      state.refund ? [state.refund.line,state.refund.rate,state.refund.basis,...(state.refund.subs||[])].join('\n') : ''] : [];
    numberMessage([state.title,state.insurer,state.product,state.premiumLabel,state.premium,state.payment,state.maturity,state.comment,
      ...(purposeCover ? [] : state.toc.map(p=>p.title)),...extraText].join('\n').replace(/외\s*\d+\s*개/g,''),documentText,numbers);
  }
  listenSave(ui,async()=>{
    if(!state.title.trim()||state.toc.some(p=>!p.title.trim())){ui.message.textContent='표지 제목과 선택한 쪽의 목차 제목을 입력해 주세요.';return;}
    await loadArtworkFonts(JSON.stringify(state));
    if(!ui.dialog.open)return;
    if(!drawCover(ui.ctx,state)) {ui.message.textContent=purposeCover?'표지 글이 영역을 넘습니다. 핵심 보장 줄 수나 긴 문구를 줄여 주세요.':'표지 글이 영역을 넘습니다. 긴 상품명·제목·문구를 줄여 주세요.';return;}
    return {...await exportJpegs(ui.canvas),state:copy(state),title:state.title};
  });
  refresh();loadArtworkFonts(JSON.stringify(state)).then(()=>{
    if(ui.dialog.open){refresh();ui.save.disabled=false;}
  }).catch(()=>warnLoad(ui));
  return ui.done;
}

// ── Automatic summary (no dialog) ──────────────────────────────────────────
// Same drawing and placement rules as the editor; the planner only reviews the result.
const PRIORITY=[
  [/(?:월|합계|총|계약|1회|초회)\s*(?:납입)?\s*보험료|보험료\s*(?:합계|계)/,60],
  [/암|뇌|심장|심근|허혈|급성|중대한/,32],[/진단/,22],[/수술/,14],[/입원/,10],[/사망|후유장해/,10],
  [/환급/,8],[/갱신/,6],[/가입금액/,4]
];
const cleanLabel=text=>String(text||'').normalize('NFKC')
  .replace(/^[\s\d.)\]①-⑳·•\-–|:：]+/,'').replace(/[|:：·\s]+$/,'').replace(/\s+/g,' ').trim();
const AMOUNT=/\d+(?:,\d{3})*(?:\.\d+)?\s*(?:조|억|천만|백만|십만|만|천|백)?\s*(?:원|%|년|세|회|일)?/g;
// Coverage-name wording, not payment conditions ('진단확정 시 (최초 1회한)').
const ITEM=/진단비|수술비|입원|일당|사망|후유장해|장해|치료비|배상|지원금|보험료|환급금|가입금액/;
const CONDITION=/\s시\b|시\s*\(|경우|이후|이내|미만|이상|최초|한도/;
function labelFor(s) {
  // Text just before the amount on the same line, without other numbers (e.g. '5,000만원 3,615원').
  const own=cleanLabel(String(s.before||'').replace(AMOUNT,' ').replace(/[/()]+\s*$/,''));
  const row=(s.rowLabels||[]).map(cleanLabel); // nearest cell first, leftmost last
  // Neighbouring cells can arrive merged ('허혈성…진단비 허혈성…으로 진단확정 시'); keep the item-name word.
  const split=t=>CONDITION.test(t)?(t.split(' ').find(w=>ITEM.test(w)&&!CONDITION.test(w))||t):t;
  const named=[own,...row].map(split).filter(t=>/[가-힣A-Za-z]{2}/.test(t));
  let label=named.find(t=>ITEM.test(t)&&!CONDITION.test(t))||named.find(t=>!CONDITION.test(t))||'';
  if(label.length>18) {const cut=label.slice(-18);label=cut.includes(' ')?cut.slice(cut.indexOf(' ')+1):cut;}
  return label;
}
function scoreSuggestion(s) {
  const context=[s.line,...(s.rowLabels||[])].join(' ');
  const premium=PRIORITY[0][0].test(context);
  let score=/원/.test(s.text)?6:0;
  for(const [re,w] of PRIORITY) if(re.test(context)) score+=w;
  // Coverage amounts (만원·억원) matter more than each row's small premium.
  if(/(?:억|만)\s*원/.test(s.text)) score+=8;
  else if(/^[\d,]+\s*원$/.test(s.text)&&!premium) score-=12;
  if(/^0\s*원$/.test(s.text)) score=0;
  if(/유사암|소액암|경계성/.test(context.replace(/유사암\s*제외/g,''))) score-=12;
  // Larger coverage first when the wording ties (3,000만원 before 600만원).
  const value=Number((s.text.match(/[\d,]+/)||['0'])[0].replaceAll(',',''))*(/억/.test(s.text)?10000:1);
  if(/(?:억|만)\s*원/.test(s.text)&&value>0) score+=Math.min(6,Math.log10(value)*1.5);
  if(/^\d+\s*(?:회|일|년|세)/.test(s.text)) score-=3;
  return score;
}
function refundPick(page,payment) {
  // Refund table: the refund at the end of the payment period (else the last row), rightmost 원 amount.
  const rows=new Map();
  for(const s of page.suggestions||[]) if(/원$/.test(s.text)) {
    const key=Math.round((s.y+s.h/2)*200);(rows.get(key)||rows.set(key,[]).get(key)).push(s);
  }
  const list=[...rows.values()].filter(r=>r.length>=2).sort((a,b)=>a[0].y-b[0].y);
  if(!list.length) return [];
  const years=(String(payment||'').match(/\d+\s*년/)||[''])[0].replace(/\s/g,'');
  const rowName=r=>cleanLabel((r[0].rowLabels||[]).at(-1)||'').replace(/\s/g,'');
  const row=(years&&list.find(r=>rowName(r).startsWith(years)))||list.at(-1);
  const s=row.reduce((a,b)=>b.x>a.x?b:a);
  const when=String((s.rowLabels||[]).at(-1)||'').trim();
  return [{...s,memo:(/^\d+\s*(?:년|개월)/.test(when)?when+' 시점 ':'')+'해약환급금 '+s.text}];
}
export function pickHighlights(page,limit=2,{payment='',used=new Set()}={}) {
  if(page.category==='환급금') { const r=refundPick(page,payment); if(r.length) return r; }
  const ranked=(page.suggestions||[]).map((s,i)=>({s,i,score:scoreSuggestion(s)}))
    .filter(r=>r.score>0&&/원|%/.test(r.s.text)&&!(String(r.s.line).length>40&&!(r.s.rowLabels||[]).length)&&labelFor(r.s)&&!used.has(labelFor(r.s)+' '+r.s.text)).sort((a,b)=>b.score-a.score||a.i-b.i);
  const picked=[];
  for(const r of ranked) {
    const s=r.s;
    if(picked.some(p=>Math.abs(p.y-s.y)<Math.max(p.h,s.h)*1.2)) continue; // one mark per row
    picked.push(s);if(picked.length>=limit) break;
  }
  return picked.sort((a,b)=>a.y-b.y||a.x-b.x).map(s=>{
    const label=labelFor(s);
    return {...s,memo:label?label+' '+s.text:s.text};
  });
}
async function offscreen(draw) {
  const canvas=document.createElement('canvas');canvas.width=WIDTH;canvas.height=HEIGHT;
  try {
    const ok=draw(canvas.getContext('2d'));
    if(!ok) return null;
    return await exportJpegs(canvas);
  } finally {canvas.width=1;canvas.height=1;}
}
const PALETTE=['yellow','green','purple','pink'];
// Notes for a portrait page: one per mark, in the order of the source rows and level with their row where possible.
// Keeping the order means the guides never cross; each guide stays in the gutter (see drawPage 'gutter').
function stackNotes(state,layout,items,nextId) {
  const {margin,source}=layout, gap=20;
  const rows=items.map(item=>{
    const h=clamp(145+Math.ceil(item.memo.length/9)*54,186,Math.min(margin.h,580));
    const center=item.mark?item.mark.y+item.mark.h/2:Infinity;
    return {...item,h,center,want:center-h/2};
  }).sort((a,b)=>a.center-b.center);   // by the row itself: notes of different heights must not swap places (the guides would cross)
  let y=margin.y;
  for(const r of rows) { r.y=Math.max(y,clamp(Number.isFinite(r.want)?r.want:y,margin.y,margin.y+margin.h-r.h)); y=r.y+r.h+gap; }
  let limit=margin.y+margin.h;
  for(const r of [...rows].reverse()) { r.y=Math.max(margin.y,Math.min(r.y,limit-r.h)); limit=r.y-gap; }
  for(const r of rows) {
    const note=constrainIn(layout,{id:nextId(),type:'note',color:r.color,text:r.memo,x:margin.x,y:r.y,w:margin.w,h:r.h,
      anchorId:r.mark?.id??null,link:true,route:'gutter'});
    if(!r.mark) note.anchorArea={x:source.x+source.w-Math.min(24,source.w/2),y:clamp(note.y+note.h/2,source.y,source.y+source.h),w:0,h:0};
    state.objects.push(note);
  }
}
// One composer for both sources of marks: the rule-based picks and the AI's verified highlights.
// Each mark is {x,y,w,h (page fractions), memo, color}; a mark without a box becomes a standalone note.
// A mark with an empty memo is a highlight only (the other key rows of a group whose lead carries the note).
async function composePage(page,title,marks) {
  const layout=pageLayout(page), {source}=layout;
  const src=await sourceImage(page);
  await loadArtworkFonts([title,...marks.map(m=>m.memo)].join(''));
  const noted=marks.filter(m=>m.memo).length;
  // Fewer notes when the memo text does not fit (the highlights stay); the planner can add more by hand.
  for(let n=noted;n>=0;n--) {
    const state={title,objects:[]};let id=1,notes=0;
    const items=marks.map((m,i)=>{
      // A different colour for each mark ties a highlight to its note without drawing across the table.
      const color=COLORS[m.color]?m.color:PALETTE[i%PALETTE.length];
      const keep=Boolean(m.memo)&&notes++<n;
      if(m.memo&&!keep&&!(m.w>0&&m.h>0)) return null;   // a note without a place on the page and no room: drop it
      const mark=m.w>0&&m.h>0?constrainIn(layout,{type:'highlight',id:id++,x:source.x+m.x*source.w,y:source.y+m.y*source.h,w:m.w*source.w,h:m.h*source.h,color}):null;
      if(mark) state.objects.push(mark);
      return keep?{mark,memo:m.memo,color}:null;
    }).filter(Boolean);
    if(layout.wide) for(const item of items) state.objects.push(placeNote(state,layout,{anchor:item.mark,text:item.memo,color:item.color,id:id++}));
    else stackNotes(state,layout,items,()=>id++);
    const out=await offscreen(ctx=>drawPage(ctx,page,src,state,null));
    if(out) return {...out,state:copy(state),title,auto:true,marks:marks.length-(noted-n)};
  }
  return null;
}
export async function autoPage(page,{payment='',used=new Set()}={}) {
  // Skip memos already shown on an earlier page (the same 3,000만원 twice adds nothing).
  const marks=pickHighlights(page,2,{payment,used});
  const out=await composePage(page,fullTitle(page),marks);
  if(out) for(const m of marks.slice(0,out.marks)) used.add(m.memo);
  return out;
}
export function aiPage(page,{title='',marks=[]}={}) {
  return composePage(page,String(title||'').trim()||fullTitle(page),marks);
}
// Redraw a cover from its saved state, e.g. after the planner chooses the insurer on the result screen.
export async function redrawCover(state) {
  await loadArtworkFonts(JSON.stringify(state));
  const out=await offscreen(ctx=>drawCover(ctx,state));
  return out?{...out,state:copy(state),title:state.title,auto:true}:null;
}
// model: the purpose-first cover content (purpose.mjs coverModel). The cover then leads with the purpose and its key coverage;
// when the page is too full the content is reduced step by step (fewer coverages per group, fewer side notes).
export async function autoCover(prefills={}, picks=[], {model=null}={}) {
  const base={title:'나의 보장 메모',insurer:prefills.insurer||'',product:prefills.product||'',premium:prefills.premium||'',
    premiumLabel:prefills.premiumLabel||'',payment:prefills.payment||'',maturity:prefills.maturity||'',comment:'',
    toc:picks.slice(0,4).map(p=>({number:p.number,title:fullTitle(p)}))};
  if(model) {
    await loadArtworkFonts(JSON.stringify([base,model.headline,model.groups.map(g=>[g.label,g.items.map(c=>[c.short,c.display])]),
      model.extras.map(g=>[g.label,g.items.map(c=>[c.short,c.display])]),model.refund&&[model.refund.line,model.refund.rate,model.refund.basis,model.refund.subs]]));
    // Fit to one page: every key group first gets one row and as many side notes as fit; then, group by group from the
    // first, one more row at a time while the page still holds (up to coverMost rows a group). Too long a product name is cut last.
    const probe=document.createElement('canvas');probe.width=WIDTH;probe.height=HEIGHT;
    try {
      const pc=probe.getContext('2d'), most=coverMost(model);
      const products=[...new Set([base.product,base.product.length>44?base.product.slice(0,43)+'…':base.product,''])];
      for(const product of products) {
        const fits=(perGroup,extras)=>drawCover(pc,coverState(model,{...base,product},{perGroup,extras,subs:extras?3:1}));
        let rows=model.groups.map(()=>1), extras=Math.min(3,model.extras.length);
        while(extras>0&&!fits(rows,extras)) extras--;
        if(!fits(rows,extras)) continue;
        for(let grown=true;grown;) {
          grown=false;
          for(let i=0;i<rows.length;i++) {
            if(rows[i]>=Math.min(most,model.groups[i].items.length)) continue;
            const next=rows.map((n,k)=>k===i?n+1:n);
            if(fits(next,extras)) {rows=next;grown=true;}
          }
        }
        const state=coverState(model,{...base,product},{perGroup:rows,extras,subs:extras?3:1});
        const out=await offscreen(ctx=>drawCover(ctx,state));
        if(out) return {...out,state:copy(state),title:state.title,auto:true};
      }
    } finally {probe.width=1;probe.height=1;}
  }
  await loadArtworkFonts(Object.values(base).filter(v=>typeof v==='string').join('')+base.toc.map(p=>p.title).join(''));
  const tries=[base,{...base,product:base.product.length>26?base.product.slice(0,25)+'…':base.product},{...base,product:''},
    {...base,product:'',premiumLabel:'',payment:base.payment.slice(0,14),maturity:base.maturity.slice(0,14)}];
  for(const state of tries) {
    const out=await offscreen(ctx=>drawCover(ctx,state));
    if(out) return {...out,state:copy(state),title:state.title,auto:true};
  }
  return null;
}
