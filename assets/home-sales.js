/* Signed-in intranet home. Read the same approved edition as /product/#now. */
(function(){
  'use strict';
  const make=(tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e;};
  const url=id=>'/product/'+(id?'?brief='+encodeURIComponent(id):'')+'#now';
  const link=(id,cls,text)=>{const a=make('a',cls,text);a.href=url(id);return a;};
  const localDay=()=>new Date(Date.now()+32400000).toISOString().slice(0,10);
  async function ownerKey(owner){
    if(!owner||owner==='local'||!crypto.subtle)return '';
    const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('daily:'+owner));
    return 'pa.brief.v1.'+Array.from(new Uint8Array(bytes).slice(0,12),v=>v.toString(16).padStart(2,'0')).join('');
  }
  window.mountDailySales=function(options,toolsSection){
    const {sb,owner,profile,tools}=options;
    const canOpen=tools.some(x=>x.unlocked&&x.url==='/product/#now');
    if(profile?.status!=='active'||!canOpen||!window.renderBrief56||!sb?.storage)return;
    const section=make('section','nx-sales');section.hidden=true;section.setAttribute('aria-labelledby','nx-sales-title');toolsSection.before(section);
    let closed=false,busy=false,last=0,previous=null,saved=null,remembered='',timer,monthPack,monthVersion;
    const alive=()=>!closed&&section.isConnected;
    function changeLabel(text){
      if(/아님|아니|철회|취소|검토|미정|보류|연기|제외|없|불가|않|미확정|유지|여부|가능성|문의|[?？]/.test(text))return '';
      const hits=text.match(/판매\s*종료|한도\s*(?:축소|확대)|인수\s*완화|특별우대|신설|신상품/g)||[];
      return hits.length===1?hits[0].replace(/^(판매|한도|인수)\s*/,'$1 '):text.includes('개정')?'개정':'';
    }
    function draw(result,key){
      const {highlights,checked,counts,all}=result;
      const stale=checked.slice(0,10)!==localDay()||result.incomplete;
      if(previous===null){try{const state=key&&JSON.parse(localStorage.getItem(key));previous=Array.isArray(state?.ids)?new Set(state.ids):false;}catch(_){previous=false;}}
      const header=make('div','sx-head'),title=make('h3','sx-title');title.id='nx-sales-title';title.append(link('','','지금 중요한 영업정보'));
      const stamp=make('time','sx-stamp',checked.slice(5,10).replace('-','/')+' '+checked.slice(11,16)+' 기준');stamp.dateTime=checked;
      header.append(title,stamp,link('','sx-all','전체보기 ›'));
      const body=make('ul','sx-list');
      for(const row of highlights){
        const li=make('li',''),a=link(row.id,'sx-line'),meta=make('span','sx-meta');
        const fresh=!stale&&previous&&!previous.has(row.id);
        meta.append(make('strong','sx-company',row.company));
        if(fresh){const note=make('span','sx-new','NEW');note.setAttribute('aria-label','지난 방문 이후 새 소식');meta.append(note);}
        const short=row.title.length>30&&row.title.includes(': ')&&row.title.split(': ')[1].includes(',')?row.title.split(': ')[0]+' · '+row.title.split(': ')[1].split(',')[0]+' 등':row.title;
        const kind=changeLabel(row.title);
        const tone=row.urgent?' sx-hot':/축소|종료/.test(kind)?' sx-risk':/확대|완화|특별우대/.test(kind)?' sx-benefit':'';
        const badge=make('span','sx-tag'+tone,row.urgent?row.tag:kind||'주목');
        const timing=make('span','sx-when');
        const match=/^(오늘|D-\d+) (.+)$/.exec(row.tag);
        if(match&&/^\d{4}-\d\d-\d\d$/.test(row.date)){
          const date=make('time','sx-date',row.date.slice(5).replace('-','/'));date.dateTime=row.date;
          timing.append(date,make('span','sx-role',match[2]),make('b','sx-left',match[1]));
        }else if(!row.urgent&&row.tag!=='주목')timing.textContent=row.tag;
        if(row.urgent&&match)badge.textContent=match[2];
        if(row.urgent&&match)timing.querySelector('.sx-role')?.remove();
        const message=make('span','sx-subject',short);
        a.append(badge,meta,message,timing);li.append(a);body.append(li);
      }
      const nav=make('nav','sx-stats');nav.setAttribute('aria-label','영업정보 바로가기');
      for(const [id,name] of [['new','신규'],['changed','변경'],['ideas','영업 포인트'],['schedule','일정']]){
        if(!counts[id])continue;
        const a=link(id,'sx-stat',name+' ');a.append(make('b','',counts[id]+'건'));nav.append(a);
      }
      section.replaceChildren(header);
      if(stale)section.append(make('p','sx-note','일부 정보가 아직 갱신되지 않았습니다.'));
      if(highlights.length)section.append(body);
      if(nav.childElementCount)section.append(nav);
      section.hidden=!highlights.length&&!nav.childElementCount;
      if(!section.hidden&&!stale&&key&&remembered!==checked&&!document.hidden&&section.getClientRects().length){
        try{localStorage.setItem(key,JSON.stringify({ids:all}));remembered=checked;}catch(_){}
      }
    }
    async function get(name){
      const res=await sb.storage.from('compare-docs').download(name);
      if(res.error||!res.data)throw res.error||Error('unavailable');
      return JSON.parse(await res.data.text());
    }
    async function refresh(){
      if(!alive()||document.hidden||busy||document.body.classList.contains('nx-talk')||Date.now()-last<60000)return;
      busy=true;last=Date.now();
      try{
        const [report,key]=await Promise.all([get('brief56.json'),ownerKey(owner).catch(()=>'')]);
        if(!alive())return;
        const v=report?.brief56;
        if(!v?.checked_at||v.test||v.status==='failed'){section.hidden=true;return;}
        if(!monthPack||monthVersion!==v.checked_at){
          const pack=await get('monthly.json');if(!alive())return;
          if(!pack.month||pack.month!==v.month||pack.report?.month!==v.month){section.hidden=true;return;}
          monthPack=pack.report;monthVersion=v.checked_at;
        }
        const view=window.renderBrief56(report,{preview:true,monthly:monthPack});if(!view||!alive())return;
        if(saved?.checked===view.checked&&!section.hidden&&saved?.incomplete===view.incomplete&&remembered===view.checked)return;
        saved=view;draw(view,key);
      }catch(err){
        if(!alive())return;
        const denied=err?.statusCode||err?.status;
        if(!saved||!navigator.onLine&&saved.checked.slice(0,10)!==localDay()||![0,500,502,503,504].includes(Number(denied??-1))){section.hidden=true;return;}
        remembered='';draw({...saved,incomplete:true},'');
      }finally{busy=false;}
    }
    const onPage=e=>{if(e.persisted){last=0;previous=null;remembered='';section.hidden=true;}refresh();};
    const tick=()=>{refresh();timer=setTimeout(tick,300000);};
    document.addEventListener('visibilitychange',refresh);window.addEventListener('pageshow',onPage);window.addEventListener('focus',refresh);tick();
    return ()=>{closed=true;clearTimeout(timer);document.removeEventListener('visibilitychange',refresh);window.removeEventListener('pageshow',onPage);window.removeEventListener('focus',refresh);section.remove();};
  };
})();
