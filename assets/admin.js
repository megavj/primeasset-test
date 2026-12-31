/* 관리자 업무 공간. 권한은 기존 my_profile + 서버 RLS/트리거로 판정한다.
   승인·권한 변경은 기존 테이블/API, 요청 완료는 기존 RPC를 사용한다. */
/* AUDIT-20261103: 다른 사이트가 이 화면을 보이지 않는 액자(iframe)로 띄워 클릭을 유도하는 것(클릭재킹) 방지.
   GitHub Pages는 X-Frame-Options 헤더를 못 주므로, 다른 출처 액자 안이면 화면을 숨긴다. 같은 사이트 안 액자는 허용. */
(function () { try { if (window.top !== window.self && window.top.location.origin !== window.location.origin) throw 0; } catch (e) { document.documentElement.style.display = 'none'; } })();
(function () {
  'use strict';
  const C = window.PA_AUTH || {}, box = document.getElementById('pa-app');
  const originals = new WeakMap(), edited = new Set();
  let actionScope = null, savesDraft = false;
  const controlValue = e => e.type === 'checkbox' ? e.checked : e.value;
  const el = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v == null) return;
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (['checked', 'selected', 'value', 'disabled', 'indeterminate'].includes(k)) e[k] = v;
      else e.setAttribute(k, v);
    });
    kids.flat().forEach(k => { if (k != null) e.append(k.nodeType ? k : document.createTextNode(String(k))); });
    if (e.matches('input,select,textarea')) originals.set(e, controlValue(e));
    return e;
  };
  const button = (text, onclick, variant = 'secondary', attrs = {}) => el('button', {type:'button', class:'adm-button adm-button--' + variant, onclick, ...attrs}, text);
  const input = (label, value = '', attrs = {}) => el('input', {class:'adm-input', 'aria-label':label, 'data-draft':'true', value, ...attrs});
  const select = (label, options, value) => el('select', {class:'adm-input', 'aria-label':label, 'data-draft':'true'}, ...options.map(([v, t]) => el('option', {value:String(v), selected:String(v) === String(value)}, t)));
  const filter = e => { e.classList.add('adm-filter'); e.removeAttribute('data-draft'); return e; };
  const field = (label, control, help) => el('label', {class:'adm-field'}, el('span', {}, label), control, help ? el('small', {class:'adm-note'}, help) : null);
  const empty = (title, desc) => el('div', {class:'adm-empty'}, el('h3', {}, title), desc ? el('p', {}, desc) : null);
  const fmt = t => t && !Number.isNaN(Date.parse(t)) ? new Date(t).toLocaleString('ko-KR', {dateStyle:'short',timeStyle:'short'}) : '—';
  const num = n => Number(n || 0).toLocaleString('ko-KR');
  const table = (heads, rows, caption = '관리 목록') => {
    rows.forEach(row => [...row.children].forEach((cell,i) => cell.setAttribute('data-label', typeof heads[i] === 'string' ? heads[i] : '')));
    return el('div', {class:'adm-table-scroll', tabindex:'0', role:'region', 'aria-label':caption + ' · 표는 좌우로 스크롤할 수 있습니다'},
      el('table', {class:'adm-table'}, el('caption', {class:'sr'}, caption), el('thead', {}, el('tr', {}, ...heads.map(h => el('th', {scope:'col'}, h)))), el('tbody', {}, ...rows)));
  };
  const toast = (text, bad = false) => {
    const region = document.getElementById('admin-feedback');
    region.setAttribute('role', bad ? 'alert' : 'status');
    region.replaceChildren(el('div', {class:'adm-feedback' + (bad ? ' adm-feedback--error' : '')}, el('span',{},text), button('닫기',() => region.replaceChildren(),'secondary',{'aria-label':'알림 닫기'})));
  };
  const errorText = e => {
    const m = String(e?.message || e || '');
    if (/fetch|network|timeout|abort|Failed/i.test(m)) return '연결을 확인하고 다시 시도해 주세요.';
    if (e?.hint === 'pa-menu' && /[가-힣]/.test(m)) return m; // TASK-MENU: 메뉴 관리 서버 함수의 안내 문구는 그대로 보여 줌
    if (/JWT|token|session|401/i.test(m)) return '로그인이 만료되었습니다. 인트라넷에서 다시 로그인해 주세요.';
    if (/permission|denied|42501|관리자|권한/i.test(m)) return '관리자 권한을 확인하지 못했습니다. 다시 로그인한 뒤 시도해 주세요.';
    if (/가입 정보|정보 미입력/i.test(m)) return '이름·휴대폰·소속 본부가 있어야 승인할 수 있습니다. 회원이 입력하지 않았으면 [정보 직접 입력]으로 넣어 주세요.';
    if (/duplicate|unique|23505/i.test(m)) return '이미 등록된 내용입니다. 목록을 새로고침해 확인해 주세요.';
    if (/마지막|기본 등급|회원이|pending|대기/i.test(m)) return '현재 상태에서는 처리할 수 없습니다. 마지막 관리자·기본 등급·소속 회원 여부를 확인해 주세요.';
    if (/23503|foreign key/i.test(m)) return '다른 자료에서 사용 중입니다. 연결된 회원과 권한을 먼저 확인해 주세요.';
    return '처리하지 못했습니다. 입력 내용과 연결 상태를 확인하고 다시 시도해 주세요.';
  };
  if (!C.url || !C.anonKey || !window.supabase) { box.replaceChildren(empty('로그인 서버를 연결하지 못했습니다', '잠시 후 새로고침해 주세요.')); return; }
  const sb = window.supabase.createClient(C.url, C.anonKey);
  window.PA_SB = sb; // 공통 상단 메뉴도 기존 인증 클라이언트를 재사용합니다.
  const S = {grades:[],members:[],resources:[],trash:[],groups:[],branches:[],perms:new Set(),profile:null,requests:[],requestError:null,loadedAt:null}; // TASK-MENU: resources=지우지 않은 메뉴, trash=지운 메뉴함(30일), groups=묶음
  const gname = id => S.grades.find(g => g.id === id)?.name || '등급 없음';
  let askClient = null, sessionOwner;
  let tab = 'tasks', busy = false, dirty = false, ready = false, loadVersion = 0;
  let menusReady = false, requestsReady = false;
  const filters = {members:{q:'',grade:'',status:'',page:1},pending:{q:'',complete:'yes',page:1},requests:{q:'',page:1},matrix:{q:'',grade:''},resources:{q:'',view:'list',open:null}};
  const TABS = {tasks:['업무 요약','승인할 회원과 필요한 관리 업무를 한눈에 확인하세요.'],pending:['가입 승인','신청자 정보를 확인하고 등급을 골라 승인합니다.'],requests:['지난 요청','예전에 회원이 보낸 이용 요청 중 아직 정리하지 않은 것입니다. 이제 회원 화면에는 요청 버튼이 없습니다.'],members:['회원 관리','이름을 누르면 상세 창이 열리고, 여러 명을 고르면 등급 변경·정지·정지 풀기를 한 번에 할 수 있습니다.'],matrix:['메뉴 권한','등급마다 회원이 볼 수 있는 메뉴와 AI 질문 횟수를 정합니다.'],grades:['등급 관리','가입 기본 등급과 등급 이름·순서를 관리합니다.'],admins:['관리자 관리','관리자 권한은 회원 등급과 별도로 관리합니다.'],notice:['새 소식','인트라넷 상단에 표시할 한 줄 소식을 작성합니다.'],hits:['방문 합계','날짜별 방문·문의 클릭 현황'],resources:['메뉴 관리','회원 업무 도구 화면의 메뉴를 추가·수정·숨김·삭제하고, 지운 메뉴를 30일 안에 되살립니다.'],branches:['본부 관리','함께하는 본부의 번호·주소·표시 순서를 관리합니다.'],audit:['변경 기록','최근 변경 내역을 확인합니다.'],articles:['작성글모음','AI가 쓴 글의 남은 수·보관 기록을 보고, 필요 없는 글을 지웁니다.'],backup:['백업','회원과 권한표를 파일로 내려받습니다.']};

  const confirmAction = message => window.confirm(message);
  const discard = () => !dirty || confirmAction('저장하지 않은 변경이 있습니다. 변경을 버리고 이동할까요?');
  function go(next, values = {}) {
    if (busy || !TABS[next] || !discard()) return false;
    dirty = false; edited.clear(); tab = next;
    if (filters[next]) {
      if (values.q !== undefined && next === 'members') Object.assign(filters[next],{grade:'',status:''});
      // 숫자·전체 목록·개별 검토 어느 경로든 이전 검색 조건을 물려받지 않는다.
      if (next === 'pending') Object.assign(filters[next], {q:'',complete:'yes'});
      Object.assign(filters[next], {page:1}, values);
    }
    history.replaceState(null, '', '#' + tab); render(true); return true;
  }
  function setBusy(value) {
    busy = value; box.setAttribute('aria-busy', String(value));
    const lock = document.getElementById('admin-lock'); if (lock) lock.disabled = value;
  }
  async function mutate(action, success, options = {}) {
    if (busy) return false;
    if (dirty && [...edited].some(e => !savesDraft || !actionScope?.contains(e)) && !confirmAction('다른 항목에 저장하지 않은 입력이 있습니다. 이 작업을 진행하면 다른 입력은 저장되지 않습니다. 계속할까요?')) return false;
    setBusy(true);
    let saved = false;
    try {
      const result = await action();
      if (result?.error) throw result.error;
      saved = true; dirty = false; edited.clear();
      if (options.reload !== false) await load();
      document.getElementById('admin-view-title')?.focus({preventScroll:true});
      if (success) toast(success);
      return true;
    } catch(e) {
      if (saved) { gate('저장은 완료됐지만 목록을 다시 확인하지 못했습니다','새로 불러온 뒤 결과를 확인해 주세요. 같은 작업을 다시 저장하지 않아도 됩니다.',true); }
      else toast((options.errorText || errorText)(e), true); // 2026-12-10: 가입 승인 탭만 상황별 안내 문구를 넘긴다(다른 탭은 그대로)
      return saved;
    }
    finally { setBusy(false); }
  }
  async function checkedUpdate(id, values, pending = false) {
    const member = S.members.find(m => m.id === id);
    if (values.status === 'active' && !approvable(member)) return {error:{message:'가입 정보 미입력'}};
    let query = sb.from('members').update(values).eq('id', id);
    // 확인 뒤 다른 창에서 가입 정보가 바뀌면 승인하지 않는다. 서버 제약은 별도 SQL 초안 참조.
    if (values.status === 'active') ['name','phone','branch','consent_at'].forEach(key => { query = member[key] == null ? query.is(key,null) : query.eq(key,member[key]); });
    if (pending) query = query.eq('status', 'pending');
    const r = await query.select('id');
    if (!r.error && !r.data?.length) return {error:{message:'상태 변경: 대기 회원을 새로 확인해 주세요'}};
    return r;
  }
  async function readAll(name, orders = []) {
    const rows = [];
    for (let start = 0; ; start += 1000) {
      let q = sb.from(name).select('*');
      orders.forEach(([key, opt]) => { q = q.order(key, opt); });
      const r = await q.range(start, start + 999);
      if (r.error) throw r.error;
      rows.push(...(r.data || []));
      if ((r.data || []).length < 1000) return rows;
    }
  }
  async function requestData(version) {
    try {
      const r = await sb.rpc('list_access_requests');
      if (version !== loadVersion) return;
      if (r.error) throw r.error;
      if (!Array.isArray(r.data)) throw new Error('invalid response');
      // 예전 서버에 남은 미입력 가입 요청도 실제 승인 요청 수에서 제외한다.
      S.requests = r.data.filter(r => {
        const member = S.members.find(m => m.email && m.email === r.member_email);
        return member && member.status !== 'incomplete' && (member.status !== 'pending' || profileComplete(member));
      }); S.requestError = null;
    } catch (e) {
      if (version !== loadVersion) return;
      S.requests = []; S.requestError = e;
    }
    requestsReady = true;
    window.PA_ADMIN_NAV.updateRequests(requestCount());
    const old = document.getElementById('admin-request-callout');
    if (old) old.replaceWith(requestCallout());
    fillWaitingView();
  }
  const requestCount = () => requestsReady && !S.requestError ? S.requests.length : '—';
  function requestCallout() {
    return el('p',{id:'admin-request-callout',class:'adm-callout',hidden:!S.requests.length || null},
      S.requests.length ? [`정리하지 않은 지난 이용 요청 ${num(S.requests.length)}건이 남아 있습니다. `,button('지난 요청 정리',() => go('requests'))] : []);
  }
  async function loadMenus(version) {
    const [allMenus,perms,groups] = await Promise.all([
      readAll('resources',[['kind'],['category'],['sort'],['id']]),
      readAll('grade_permissions',[['grade_id'],['resource_id']]),readAll('menu_groups',[['sort'],['name']])]);
    if (version !== loadVersion) return;
    Object.assign(S,{resources:allMenus.filter(r => !r.deleted_at),trash:allMenus.filter(r => r.deleted_at),groups,perms:new Set(perms.map(p => p.grade_id + ':' + p.resource_id))});
    menusReady = true;
    fillWaitingView();
  }
  async function load(recheck = true) {
    const version = ++loadVersion;
    if (recheck) {
      const p = await sb.rpc('my_profile');
      if (version !== loadVersion) return;
      if (p.error) throw p.error;
      if (!p.data?.[0]?.is_admin || p.data[0].status !== 'active') { gate('관리자만 볼 수 있습니다','현재 계정은 이 화면에 접근할 수 없습니다.',false,false,true); return; }
      const session = await sb.auth.getSession();
      const profile = await window.PA_SIGNUP.resolveProfile(sb,p.data[0],session.data?.session);
      if (version !== loadVersion) return;
      if (!window.PA_SIGNUP.complete(profile)) { gate('가입 정보를 먼저 입력해 주세요','이름·휴대폰·소속 본부와 개인정보 동의를 입력한 뒤 이용해 주세요.',false,true); return; }
      S.profile = profile;
    }
    const [grades,members,branches] = await Promise.all([
      readAll('grades',[['sort'],['id']]),readAll('members',[['created_at',{ascending:false}],['id']]),
      readAll('branches',[['sort'],['no']])]);
    if (version !== loadVersion) return;
    Object.assign(S,{grades,members,branches,requests:[],requestError:null});
    menusReady = false; requestsReady = false;
    S.loadedAt = new Date(); ready = true; render();
    const remaining = Promise.all([loadMenus(version),requestData(version)]);
    // 저장 뒤에는 호출자가 목록 갱신 결과까지 확인하고 기존 처리 잠금을 푼다.
    if (recheck) await remaining;
    else remaining.catch(e => { if (version === loadVersion) gate('관리 화면을 불러오지 못했습니다',errorText(e),true); });
  }
  function gate(title, description, retry = false, signup = false, home = false) {
    if (askClient) { askClient.dispose(); askClient = null; }
    loadVersion++; ready = false; dirty = false; edited.clear(); S.profile = null;
    Object.assign(S,{grades:[],members:[],resources:[],trash:[],groups:[],branches:[],perms:new Set(),requests:[],requestError:null});
    document.getElementById('admin-feedback')?.replaceChildren();
    document.querySelectorAll('.admin-command,.adm-dialog,.adm-drawer').forEach(d => { if (d.open) d.close(); d.remove(); });
    box.replaceChildren(el('section',{class:'adm-gate'},empty(title,description),el('div',{class:'adm-actions'},el('a',{class:'adm-button',href:home ? '/members/#home' : signup ? '/members/#signup' : '/members/#login'},home ? '인트라넷으로' : signup ? '가입 정보 입력' : '인트라넷 로그인'),retry ? button('다시 시도',boot,'primary') : null),window.PA_SIGNUP?.guide()));
  }
  async function boot() {
    if (busy) return;
    const attempt = ++loadVersion;
    setBusy(true);
    try {
      const session = await sb.auth.getSession();
      if (attempt !== loadVersion) return;
      if (session.error) throw session.error;
      sessionOwner = session.data?.session?.user?.id || null;
      if (!session.data?.session) { gate('로그인이 필요합니다','인트라넷에서 로그인한 뒤 관리자 화면을 열어 주세요.'); return; }
      const p = await sb.rpc('my_profile');
      if (attempt !== loadVersion) return;
      if (p.error) throw p.error;
      const profile = await window.PA_SIGNUP.resolveProfile(sb,p.data?.[0],session.data.session);
      if (attempt !== loadVersion) return;
      if (!window.PA_SIGNUP.complete(profile)) { gate('가입 정보를 먼저 입력해 주세요','이름·휴대폰·소속 본부와 개인정보 동의를 입력한 뒤 이용해 주세요.',false,true); return; }
      if (!profile?.is_admin || profile.status !== 'active') { gate(profile?.status === 'pending' ? '가입 승인 대기 중' : '관리자만 볼 수 있습니다',profile?.status === 'pending' ? '가입 승인 후에도 관리자 권한이 있어야 이 화면을 볼 수 있습니다.' : '현재 계정은 이 화면에 접근할 수 없습니다.',false,false,true); return; }
      S.profile = profile;
      const hash = location.hash.slice(1).split('?')[0]; if (TABS[hash]) tab = hash; // #members?filter=… 처럼 화면 조건이 붙을 수 있음
      await load(false);
    } catch(e) { gate('관리 화면을 불러오지 못했습니다',errorText(e),true); }
    finally { setBusy(false); }
  }
  const badge = (text, state) => el('span',{class:state ? 'adm-badge adm-badge--' + state : 'adm-badge'},text);
  // 신규/기존 미입력 계정은 승인할 신청과 구분한다. DB 원본에는 profile_done 열이 없다.
  const profileComplete = m => !!window.PA_SIGNUP?.complete(m);
  // 2026-11-19: 관리자가 이름·휴대폰·소속을 직접 넣은 신청도 승인할 수 있다. 개인정보 동의는 대신하지 않고, 회원이 첫 로그인 때 직접 체크한다.
  const adminFilled = m => { const P = window.PA_SIGNUP; return !!(P && m && m.status === 'pending' && !m.consent_at && P.validName(m.name) && P.validPhone(m.phone) && P.validBranch(m.branch, S.branches)); };
  const approvable = m => profileComplete(m) || adminFilled(m);
  const signupBadge = (m, ready) => ready
    ? badge(adminFilled(m) ? '관리자 입력' : '정보 입력 완료','active')
    : badge('정보 미입력','incomplete');
  const unapprovedMembers = () => S.members.filter(m => ['pending','incomplete'].includes(m.status)).sort((a,b) => String(a.created_at).localeCompare(String(b.created_at)) || String(a.id).localeCompare(String(b.id)));
  const pendingMembers = () => unapprovedMembers().filter(m => m.status === 'pending' && approvable(m));
  const incompleteMembers = () => unapprovedMembers().filter(m => m.status === 'incomplete' || !approvable(m));
  function joinSettings() {
    const heading=el('summary',{},'자동승인 설정 · 처리 이력');
    const content=el('div',{},'설정을 불러오는 중입니다.');
    const panel=el('details',{class:'adm-panel',id:'join56'},heading,content);
    let loaded=false;
    function render(c) {
      const enabled=select('신규 신청 자동승인',[['on','사용'],['off','사용 안 함']],c.enabled?'on':'off');
      const branches=input('본부 번호',c.branches.join(', '),{required:true});
      const hours=input('미입력 거절 기한',c.hours,{type:'number',min:1,max:168,required:true});
      const time=input('메일 발송 시각',c.time,{type:'time',required:true});
      const email=input('보고 메일 주소',c.email||'',{type:'email',maxlength:254,placeholder:'기존 관리자 수신 주소'});
      const controls=[enabled,branches,hours,time,email];
      const save=button('자동승인 설정 저장',async()=>{
        if(controls.some(x=>!x.reportValidity()))return;
        const numbers=[...new Set(branches.value.trim().split(/[,\s]+/))];
        if(!numbers.every(x=>/^\d{1,4}$/.test(x)))return toast('본부 번호를 쉼표로 구분해 주세요.',true);
        if(!confirm('신규 신청에 적용합니다. 기한을 줄이면 이미 대기 중인 미입력 신청도 거절될 수 있습니다. 저장할까요?'))return;
        save.disabled=true;controls.forEach(e=>e.disabled=true);
        try {
          const {data,error}=await sb.rpc('join56_admin',{p:{enabled:enabled.value==='on',branches:numbers,hours:Number(hours.value),time:time.value,email:email.value.trim()}});
          if(error||!data)throw error;
          controls.forEach(remember);render(data);toast('자동승인 설정을 저장했습니다.');
        }catch(_){toast('저장 결과를 확인할 수 없습니다. 새로고침 후 본부 번호와 설정을 확인하세요.',true);}
        finally{save.disabled=false;controls.forEach(e=>e.disabled=false);}
      },'primary');
      heading.textContent=`자동승인 ${c.enabled?'사용':'꺼짐'} · ${c.branches.length}개 본부 · ${c.hours}시간 · ${c.time} 메일 | 설정과 처리 이력`;
      content.replaceChildren(el('p',{class:'adm-note'},'설계사 명단 대조 없이 입력 정보로 승인합니다. 다른 본부·중복·정지 의심은 직접 확인해 주세요.'),
        field('신규 신청 자동승인',enabled,'승인 시 설계사 등급만 부여합니다.'),field('본부 번호',branches,'공개된 본부 번호를 쉼표로 구분하세요.'),
        field('미입력 자동거절까지 시간',hours,'1~168시간. 미입력 신청은 기한 경과 후 삭제됩니다.'),field('매일 보고 시각 (한국시간)',time,'승인·미승인·거절 내역이 없으면 보내지 않습니다.'),field('보고 메일 주소',email,'비워 두면 기존 관리자 주소로 보냅니다.'),save,
        el('p',{class:'adm-note'},'최근 메일 집계: '+(c.lastMail||'첫 집계 전')),el('h3',{},'가입 처리 이력 · 최근 100건'),
        c.history.length?table(['일시','처리','신청자','사유'],c.history.map(r=>el('tr',{},...[r.stamp,r.kind,r.line,r.reason||'—'].map(x=>el('td',{},x)))),'가입 처리 이력'):el('p',{},'아직 처리 이력이 없습니다.'));
    }
    panel.addEventListener('toggle',async()=>{
      if(!panel.open||loaded)return;loaded=true;
      try{const {data,error}=await sb.rpc('join56_admin');if(error||!data)throw error;render(data);}
      catch(_){loaded=false;content.textContent='설정을 불러오지 못했습니다. 닫았다가 다시 열어 주세요.';}
    });return panel;
  }  const viewReady = () => tab === 'tasks' || tab === 'pending' || (tab === 'requests' ? requestsReady : menusReady);
  const currentView = () => (modules[tab] || views[tab] || settings[tab])();
  function fillWaitingView() {
    const waiting = document.getElementById('admin-view-loading');
    if (waiting && viewReady()) waiting.replaceWith(currentView());
  }
  function render(focus = false) {
    const nav = window.PA_ADMIN_NAV.create(tab, go, {pending:pendingMembers().length,requests:requestCount()});
    const view = viewReady() ? currentView() : el('div',{id:'admin-view-loading',class:'adm-loading',role:'status'},'불러오는 중…');
    const main = el('section',{class:'adm-content','aria-labelledby':'admin-view-title','data-admin-view':tab},
      el('div',{class:'adm-section-head'},el('div',{},el('h2',{id:'admin-view-title',tabindex:'-1'},TABS[tab][0]),el('p',{class:'adm-note'},TABS[tab][1])),button('새로고침',() => { if (discard()) { dirty = false; edited.clear(); boot(); } },'secondary',{'aria-label':'관리 자료 새로고침'})),el('p',{id:'admin-draft-note',class:'adm-draft-note',role:'status',hidden:true},'저장하지 않은 변경이 있습니다. 이 화면의 저장 버튼으로 적용해 주세요.'),tab==='pending'?joinSettings():null,view);
    box.replaceChildren(el('fieldset',{id:'admin-lock',class:'adm-lock adm-shell',disabled:busy},el('legend',{class:'sr'},'관리자 업무'),nav,el('div',{class:'adm-layout'},main)));
    if (tab === 'tasks' && window.PA_ADMIN_SUMMARY && window.PA_ASK) {
      if (!askClient) askClient = window.PA_ASK.create(sb);
      window.PA_ADMIN_SUMMARY.mount(document.getElementById('admin-ai-summary'), askClient);
    }
    if (focus) document.getElementById('admin-view-title').focus({preventScroll:false});
    document.getElementById('admin-updated').textContent = S.loadedAt ? '마지막 확인 ' + S.loadedAt.toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit'}) : '';
  }
  const matches = (q, ...values) => values.join(' ').toLocaleLowerCase().replace(/\s/g,'').includes(q.toLocaleLowerCase().replace(/\s/g,''));
  function pager(list, f, draw) {
    const pages = Math.max(1,Math.ceil(list.length / 20)); f.page = Math.min(f.page,pages);
    const move = step => {if(!discard())return;dirty=false;edited.clear();f.page+=step;draw();};
    return el('div',{class:'adm-pagination'},el('span',{class:'adm-note','role':'status'},`${num(list.length)}건 · ${f.page} / ${pages}페이지`),button('이전',() => move(-1),'secondary',{disabled:f.page <= 1}),button('다음',() => move(1),'secondary',{disabled:f.page >= pages}));
  }
  const pageRows = (rows,f) => rows.slice((f.page - 1) * 20,f.page * 20);
  function fillSignup(m) {
    const P = window.PA_SIGNUP; if (!P) return toast('가입 정보 도구를 불러오지 못했습니다. 새로고침해 주세요.',true);
    const previous = document.activeElement;
    const name = el('input',{class:'adm-input',value:m.name || '',maxlength:'60',autocomplete:'off'});
    const branch = el('select',{class:'adm-input'},el('option',{value:''},'소속 본부 선택'),...S.branches.filter(b => b.visible !== false).map(b => { const v = String(b.no).trim() + '본부'; return el('option',{value:v,selected:v === String(m.branch || '').trim()},v); }));
    const phone = el('input',{class:'adm-input',value:m.phone || '',type:'tel',inputmode:'tel',maxlength:'13',placeholder:'01012345678',autocomplete:'off'});
    // 2026-12-10 화면 개선(가입 승인 탭): 칸마다 이름표·도움말, 잘못된 칸 바로 아래에 이유. 검사 순서·문구·저장 값·조건은 그대로.
    const problem = {}, typed = String(m.branch || '').trim(), listed = !typed || [...branch.options].some(o => o.value === typed);
    const box = (key, label, control, help) => {
      problem[key] = el('small',{class:'adm-ap-field-error',id:'adm-fill-' + key + '-error',hidden:true});
      control.setAttribute('aria-describedby','adm-fill-' + key + '-error');
      return el('label',{class:'adm-field'},el('span',{},label),control,help ? el('small',{class:'adm-note'},help) : null,problem[key]);
    };
    const d = el('dialog',{class:'adm-dialog adm-ap-dialog','aria-labelledby':'adm-fill-title','aria-describedby':'adm-fill-desc'},el('h3',{id:'adm-fill-title'},adminFilled(m) ? '입력 정보 고치기' : '가입 정보 직접 입력'),
      el('p',{id:'adm-fill-desc',class:'adm-note'},`로그인 계정 ${m.email || '이메일 없음'} · ${apDate(m.created_at)} 신청 · 세 칸 모두 필수`),
      box('name','이름',name),box('branch','소속 본부',branch,listed ? null : `회원이 쓴 값: ${typed} — 목록에서 맞는 본부를 골라 주세요.`),box('phone','휴대폰 번호',phone,'010으로 시작하는 11자리. 숫자만 넣어도 됩니다.'),
      el('p',{class:'adm-ap-privacy'},el('strong',{},'개인정보 동의는 대신할 수 없어 비워 둡니다.'),' 승인 후 회원이 처음 로그인할 때 입력된 정보를 확인하고 동의에 체크하면 바로 이용할 수 있습니다.'));
    const close = () => { if (d.open) d.close(); d.remove(); if (previous?.isConnected) previous.focus(); };
    const show = (key, text, control) => {
      Object.entries(problem).forEach(([k, e]) => { e.hidden = k !== key; e.textContent = k === key ? text : ''; });
      [name, branch, phone].forEach(c => c.removeAttribute('aria-invalid')); control.setAttribute('aria-invalid','true');
      return control.focus();
    };
    const save = button('저장',async () => {
      const v = {name:name.value.trim(),branch:branch.value,phone:String(phone.value).replace(/\D/g,'')};
      if (!P.validName(v.name)) return show('name','이름을 2자 이상 입력해 주세요.',name);
      if (!P.validBranch(v.branch, S.branches)) return show('branch','소속 본부를 목록에서 골라 주세요.',branch);
      if (!P.validPhone(v.phone)) return show('phone','010으로 시작하는 휴대폰 번호 11자리를 입력해 주세요.',phone);
      const who = S.profile?.name || S.profile?.email || '관리자';
      const stamp = `[${new Date().toLocaleString('sv-SE',{timeZone:'Asia/Seoul'}).slice(0,16)} ${who} 가입 정보 직접 입력]`;
      const values = {...v,memo:(m.memo ? m.memo + '\n' : '') + stamp};
      close();
      // 저장되면 '정보 미입력' 목록에서 빠지므로, 그 사람을 승인 대기 목록에서 바로 보이게 한다(화면 조건만 바꿈).
      mutate(async () => { const r = await sb.from('members').update(values).eq('id',m.id).eq('status','pending').is('consent_at',null).select('id'); if (!r.error && !r.data?.length) return {error:{message:'상태 변경: 대기 회원을 새로 확인해 주세요'}}; if (!r.error && filters.pending.complete === 'no') Object.assign(filters.pending,{complete:'yes',q:m.email || v.name,page:1}); return r; },`${v.name} 님의 가입 정보를 저장했습니다. 이제 승인할 수 있습니다.`,{errorText:e => apError(e,'저장',m)});
    },'primary');
    d.append(el('div',{class:'adm-actions adm-dialog-actions'},button('취소',close,'secondary'),save));
    d.addEventListener('cancel',e => { e.preventDefault(); close(); });
    document.body.append(d); if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open','');
    name.focus();
  }
  function person(m) { return el('div',{class:'adm-person'},el('strong',{},m.name || '이름 미입력'),el('span',{},m.branch || '소속 미입력'),el('span',{},m.phone || '연락처 미입력'),el('small',{},m.email || '이메일 없음')); }
  function check(label, checked, onchange) { return el('label',{class:'adm-check'},el('input',{type:'checkbox',checked,'aria-label':label,onchange}),el('span',{class:'sr'},label)); }
  const defaultGrade = () => S.grades.find(g => g.name === '설계사')?.id || S.grades[0]?.id || '';
  function gradeSelect(label, value) { return select(label,S.grades.map(g => [g.id,g.name]),value); }
  // 2026-12-10: text = {confirm, progress, done(성공 수, 실패 목록)} — 가입 승인 탭만 쉬운 문구를 넘긴다. 확인·처리 순서는 그대로.
  async function bulk(items, action, label, after, text = {}) {
    if (!items.length || busy || !confirmAction(text.confirm || `${items.length}건을 ${label}할까요?\n${items.map(x => x.name || x.member_name || x.email || '회원').slice(0,8).join(', ')}${items.length > 8 ? ' 외' : ''}`)) return;
    setBusy(true); let done = 0; const failed = [];
    if (text.start) text.start();
    toast(text.progress || `${label} 처리 중… 화면을 닫지 말고 기다려 주세요.`);
    for (const item of items) {
      try { const r = await action(item); if (r?.error) throw r.error; done++; }
      catch(e) { failed.push(item); }
    }
    dirty = false;
    try { await load(); document.getElementById('admin-view-title')?.focus({preventScroll:true}); if (after) after(failed); }
    catch(e) { gate('처리 후 목록을 확인하지 못했습니다','일부 처리가 반영되었을 수 있습니다. 새로 불러온 뒤 확인해 주세요.',true); }
    finally { setBusy(false); }
    toast(text.done ? text.done(done, failed) : `${label}: 성공 ${done}건${failed.length ? ` · 실패 ${failed.length}건. 목록에서 상태를 확인하고 실패한 항목만 다시 처리해 주세요.` : ''}`,!!failed.length);
  }
  // ── 2026-12-10 '가입 승인' 탭 표시 도구(이사님 승인 '11-2'): 화면에 보이는 글자·배치만 만든다. 서버 요청·저장 값 없음. ──
  const apWho = m => m.name || m.email || '이름 없는 신청';
  const apKey = m => String(m.id).replace(/[^A-Za-z0-9_-]/g,'_');
  const apPhone = v => { const d = String(v || '').replace(/\D/g,''); return d.length === 11 ? d.replace(/^(\d{3})(\d{4})(\d{4})$/,'$1-$2-$3') : String(v || '').trim(); };
  function apDate(t, long = false) {
    const d = new Date(t); if (!t || Number.isNaN(d.getTime())) return '—';
    const now = new Date(), day = x => x.toLocaleDateString('ko-KR'), time = d.toLocaleTimeString('ko-KR',{hour:'numeric',minute:'2-digit'});
    if (long) return d.toLocaleDateString('ko-KR',{year:'numeric',month:'long',day:'numeric'}) + ' ' + time;
    const yesterday = new Date(now); yesterday.setDate(now.getDate() - 1);
    if (day(d) === day(now)) return '오늘 ' + time;
    if (day(d) === day(yesterday)) return '어제 ' + time;
    return d.toLocaleDateString('ko-KR',d.getFullYear() === now.getFullYear() ? {month:'long',day:'numeric'} : {year:'numeric',month:'long',day:'numeric'});
  }
  function apAgo(t) {
    const ms = Date.now() - Date.parse(t); if (!(ms >= 0)) return '';
    const min = Math.floor(ms / 60000); if (min < 1) return '방금';
    if (min < 60) return min + '분 전';
    const h = Math.floor(min / 60); return h < 24 ? h + '시간 전' : Math.floor(h / 24) + '일 전';
  }
  // 승인할 수 없는 신청에서 무엇이 모자란지(판정은 기존 approvable 그대로, 여기서는 설명만)
  function apInfo(m) {
    const P = window.PA_SIGNUP, branch = String(m.branch || '').trim();
    const fields = [['이름',m.name,!!P?.validName(m.name)],['휴대폰',m.phone,!!P?.validPhone(m.phone)],['소속 본부',branch,!!branch && !!(P?.validBranch(branch) || P?.validBranch(branch,S.branches))]];
    const empty = fields.filter(([,v]) => !String(v || '').trim()).map(([k]) => k), wrong = fields.filter(([,v,ok]) => String(v || '').trim() && !ok).map(([k]) => k);
    return {empty, wrong};
  }
  function apState(m) {
    if (m.status === 'pending' && approvable(m)) return adminFilled(m) ? {key:'filled',text:'관리자 입력',note:'개인정보 동의 전'} : {key:'ready',text:'입력 완료',note:''};
    const {empty, wrong} = apInfo(m), notes = [];
    if (empty.length) notes.push('없는 정보: ' + empty.join(' · '));
    if (wrong.includes('소속 본부')) notes.push('소속 본부가 목록에 없음');
    if (wrong.some(k => k !== '소속 본부')) notes.push('형식 확인: ' + wrong.filter(k => k !== '소속 본부').join(' · '));
    if (!notes.length) notes.push(m.status === 'incomplete' ? '회원이 가입 신청을 마치지 않음' : '가입 정보를 다시 확인해 주세요');
    return {key:'incomplete',text:'정보 미입력',note:notes.join(' · ')};
  }
  const apLine = m => [String(m.branch || '').trim() || '소속 본부 없음',apPhone(m.phone) || '휴대폰 없음',m.email].filter(Boolean).join(' · ');
  const apAfter = (count, filled) => !filled ? '승인하면 바로 인트라넷을 이용할 수 있습니다.'
    : filled === count ? '승인한 뒤 회원이 처음 로그인할 때 개인정보 동의에 체크하면 이용할 수 있습니다.'
    : `승인하면 바로 인트라넷을 이용할 수 있습니다. 관리자가 정보를 넣은 ${num(filled)}명은 처음 로그인할 때 개인정보 동의에 체크한 뒤 이용할 수 있습니다.`;
  const apApproveText = (m, gid) => `${apWho(m)} 님의 가입을 승인할까요?\n\n${apLine(m)}\n승인 등급: ${gname(gid)}\n\n${apAfter(1,adminFilled(m) ? 1 : 0)}`;
  const apRejectText = m => `${apWho(m)} 님의 가입 신청을 거절할까요?\n\n${apLine(m)}\n\n거절하면 이 신청은 지워지고 되돌릴 수 없습니다.`;
  function apBulkText(chosen, gid, rowGrades) {
    const g = gname(gid), few = list => list.slice(0,3).map(apWho).join(', ') + (list.length > 3 ? ` 외 ${num(list.length - 3)}명` : '');
    const people = chosen.slice(0,8).map(m => `${apWho(m)}(${String(m.branch || '').trim() || '본부 없음'})`).join(', ') + (chosen.length > 8 ? ` 외 ${num(chosen.length - 8)}명` : '');
    const other = chosen.filter(m => rowGrades.has(m.id) && +rowGrades.get(m.id) !== gid);
    return {
      confirm: `선택한 ${num(chosen.length)}명의 가입을 ‘${g}’ 등급으로 승인할까요?\n\n${people}` +
        (other.length ? `\n\n줄에서 다른 등급을 고른 ${num(other.length)}명(${few(other)})도 모두 ‘${g}’ 등급으로 승인됩니다.` : '') +
        `\n\n${apAfter(chosen.length,chosen.filter(adminFilled).length)}`,
      progress: `${num(chosen.length)}명을 승인하는 중입니다. 끝날 때까지 이 화면을 닫지 마세요.`,
      done: (done, failed) => !failed.length ? `${num(done)}명의 가입을 ${g} 등급으로 승인했습니다.`
        : done ? `${num(done)}명은 승인했고 ${num(failed.length)}명(${few(failed)})은 승인하지 못했습니다. 목록에 남아 있으면 다시 승인해 주세요.`
        : `승인하지 못했습니다(${num(failed.length)}명). 인터넷 연결을 확인하고 위 [새로고침]을 누른 뒤 다시 시도해 주세요.`
    };
  }
  // 승인·거절·정보 저장이 안 됐을 때: 무엇이 안 됐는지 + 다음에 할 일(기존 errorText는 다른 탭 그대로)
  function apError(e, verb, m) {
    const msg = String(e?.message || e || '');
    if (/가입 정보|정보 미입력/.test(msg)) return errorText(e);
    // 정보 직접 입력은 '개인정보 동의 전' 신청만 저장된다(저장 조건 consent_at is null — 그대로). 동의를 마친 신청이면 그 이유를 먼저 말한다.
    if (/대기 회원을 새로 확인|pending|대기/i.test(msg)) return verb === '저장'
      ? `저장되지 않았습니다. ${apWho(m)} 님의 신청이 이미 처리됐거나${m.consent_at ? ', 회원이 개인정보 동의까지 마쳐 관리자가 대신 고칠 수 없는 신청' : ' 가입 정보가 바뀐 경우'}입니다. 위 [새로고침]을 눌러 목록을 다시 확인해 주세요.`
      : `${apWho(m)} 님의 신청은 이미 처리됐거나 가입 정보가 바뀌었습니다. 위 [새로고침]을 눌러 목록을 다시 확인해 주세요.`;
    if (/fetch|network|timeout|abort|Failed/i.test(msg)) return `연결이 끊겨 ${verb}하지 못했을 수 있습니다. 인터넷 연결을 확인하고 위 [새로고침]으로 목록을 다시 본 뒤, 필요하면 다시 시도해 주세요.`;
    if (/JWT|token|session|401|permission|denied|42501|관리자|권한/i.test(msg)) return errorText(e);
    return `${verb}하지 못했습니다. 잠시 뒤 다시 시도해 주세요. 계속 안 되면 위 [새로고침]을 누른 뒤 시도해 주세요.`;
  }
  // 누른 버튼에 지금 하는 일을 적고(처리 중), 실패하면 원래대로 돌린다. 성공하면 목록을 새로 그리므로 버튼이 사라진다.
  async function apRun(btn, text, row, run) {
    const label = btn.textContent;
    btn.textContent = text; btn.classList.add('is-working'); row?.setAttribute('aria-busy','true'); row?.classList.add('is-working');
    try { return await run(); }
    finally { if (btn.isConnected) { btn.textContent = label; btn.classList.remove('is-working'); row?.removeAttribute('aria-busy'); row?.classList.remove('is-working'); } }
  }
  // 처리 뒤 키보드 초점: 같은 자리의 다음 신청자 이름(누르면 자세히 보기만 열림 — 실수로 승인되지 않음)
  function apFocusNext(index) {
    const rows = [...document.querySelectorAll('[data-admin-view="pending"] tbody tr[data-signup-state]')];
    rows[Math.min(index,rows.length - 1)]?.querySelector('.adm-ap-name')?.focus({preventScroll:true});
  }
  const apEmpty = (title, desc, action) => el('div',{class:'adm-empty adm-ap-empty'},el('h3',{},title),desc ? el('p',{},desc) : null,action || null);
  const apRejectNote = () => el('p',{id:'adm-ap-reject-note',class:'sr'},'거절하면 이 신청은 지워지고 되돌릴 수 없습니다. 마우스나 손가락으로는 0.6초 길게 눌러야 실행됩니다.');
  function apChevron() {
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns,'svg'), path = document.createElementNS(ns,'path');
    svg.setAttribute('viewBox','0 0 16 16'); svg.setAttribute('aria-hidden','true'); svg.setAttribute('focusable','false'); svg.setAttribute('class','adm-ap-chev');
    path.setAttribute('d','M4 6l4 4 4-4'); svg.append(path); return svg;
  }
  // 신청자 1명 자세히 보기(펼침): 줄 바로 아래에 신청 시각·개인정보 동의·가입 정보·관리 메모
  function apDetail(m, id, cols) {
    const ready = m.status === 'pending' && approvable(m), {empty, wrong} = apInfo(m);
    const consent = m.consent_at ? '회원이 동의함 · ' + apDate(m.consent_at,true) : ready ? '아직 없음 — 승인 뒤 회원이 처음 로그인할 때 직접 체크합니다.' : '아직 없음';
    const filled = ready || (!empty.length && !wrong.length && m.status === 'pending') ? '이름 · 휴대폰 · 소속 본부 모두 있음' : apState(m).note;
    const items = [['신청 시각',`${apDate(m.created_at,true)} (${apAgo(m.created_at)})`],['개인정보 동의',consent],['가입 정보',filled],m.memo ? ['관리 메모',m.memo] : null].filter(Boolean);
    const fix = m.status === 'pending' && !profileComplete(m) && adminFilled(m) ? button('입력 정보 고치기',() => fillSignup(m),'secondary',{class:'adm-ap-textbtn'}) : null;
    return el('tr',{class:'adm-ap-more',id},el('td',{colspan:String(cols)},el('dl',{class:'adm-ap-dl'},...items.flatMap(([k,v]) => [el('dt',{},k),el('dd',{},v)])),fix));
  }
  function apToggle(tr, toggle, m, opened, open = toggle.getAttribute('aria-expanded') !== 'true') {
    const id = 'adm-ap-more-' + apKey(m);
    document.getElementById(id)?.remove();
    toggle.setAttribute('aria-expanded',String(open)); tr.classList.toggle('is-open',open);
    if (!open) { toggle.removeAttribute('aria-controls'); opened.delete(m.id); return; }
    opened.add(m.id); toggle.setAttribute('aria-controls',id);
    tr.after(apDetail(m,id,tr.children.length));
  }
  const views = {
    tasks() {
      const pending = pendingMembers(), preview = pending.slice(0,20), incomplete = incompleteMembers();
      const stat = (label,value,next,detail,values = {}) => {
        const card = button(el('span',{class:'adm-stat-inner'},el('span',{},label),el('strong',{},num(value)),el('small',{},detail)),() => go(next,values),'stat');
        card.classList.toggle('adm-button--stat-empty', value === 0);
        return card;
      };
      const featured = el('div',{class:'adm-task-panel' + (pending.length ? '' : ' adm-task-panel--empty')},el('div',{class:'adm-panel-heading'},el('div',{},el('h3',{},pending.length ? `가입 승인 대기 ${num(pending.length)}명` : '가입 승인 대기를 모두 확인했습니다')),button('대기 목록 보기',() => go('pending'),pending.length ? 'primary' : 'secondary')),
        pending.length ? el('div',{},el('p',{class:'adm-note',role:'status'},`가입 승인 대기 전체 ${num(pending.length)}명 · 현재 ${num(preview.length)}명 표시${pending.length > preview.length ? ` · 나머지 ${num(pending.length - preview.length)}명은 가입 승인 전체 목록에서 확인할 수 있습니다(첫 화면 최대 20명).` : ''}`),el('div',{class:'adm-task-list'},...preview.map(m => el('div',{class:'adm-task-row'},person(m),el('div',{class:'adm-task-meta'},signupBadge(m,true),el('span',{class:'adm-note'},fmt(m.created_at)),button('검토',() => go('pending',{q:m.email || m.name}))))))) : el('p',{class:'adm-note'},'새 가입 신청이 도착하면 이곳에서 확인할 수 있습니다.'));
      return el('div',{class:'adm-stack adm-overview'},el('div',{class:'adm-stats'},stat('가입 승인 대기',pending.length,'pending','가입 정보를 확인하고 승인'),stat('사용 중인 회원',S.members.filter(m => m.status === 'active').length,'members',`전체 회원 ${num(S.members.length)}명`,{status:'active',q:'',grade:''}),stat('정보 미입력',incomplete.length,'pending','정보 입력 후 승인 가능',{complete:'no'})),featured,incomplete.length ? el('section',{class:'adm-panel'},el('h3',{},`정보 미입력 ${num(incomplete.length)}명`),el('p',{class:'adm-note'},'가입 정보를 아직 완료하지 않은 계정입니다. 승인 대기 인원에 포함하지 않으며 승인할 수 없습니다.'),button('미입력 계정 보기',() => go('pending',{complete:'no'}))) : null,
        // TASK-ADM: 회원 요청 버튼을 없앴으므로 요청 카드 대신, 예전 요청이 남아 있을 때만 정리 안내를 보여 준다.
        requestCallout(),
        el('section',{id:'admin-ai-summary',class:'adm-panel','aria-label':'이번 달 AI 이용 현황'}),el('div',{},el('section',{class:'adm-panel'},el('h3',{},'자주 하는 관리'),el('div',{class:'adm-quick-links'},...[[ 'matrix','메뉴 권한 조정','등급별 페이지·도구 접근'],['resources','메뉴 추가·정리','이름·주소·순서·지운 메뉴'],['articles','작성글모음 현황','남은 글·보관 기록'],['notice','새 소식 작성','인트라넷에 보일 한 줄'],['hits','방문 합계 확인','날짜별 방문·문의 클릭']].map(([key,title,detail]) => button(el('span',{},el('strong',{},title),el('small',{},detail)),() => go(key),'quick'))))));
    },
    pending() {
      // 2026-12-10 화면 개선(이사님 승인 '11-2'): 모양·배치·문구·순서만 바꿨다. 승인 가능 판정(canApprove)·검색·필터·쪽 나누기(20명)·
      // 고르기 규칙, 서버 요청(checkedUpdate·reject_member·bulk), 확인 창(confirm) 순서는 예전과 같다.
      const f = filters.pending, selected = new Set(), rowGrades = new Map(), opened = new Set();
      const everyone = unapprovedMembers(), waiting = pendingMembers(), unfinished = incompleteMembers();
      const q = filter(input('대기 회원 검색',f.q,{type:'search',placeholder:'이름 · 본부 · 이메일 · 휴대폰'}));
      const complete = filter(select('가입 정보 입력 여부',[['yes',`승인 대기 · 입력 완료 ${num(waiting.length)}명`],['no',`정보 미입력 ${num(unfinished.length)}명`],['',`전체 ${num(everyone.length)}명`]],f.complete));
      const grade = filter(gradeSelect('일괄 승인 등급',defaultGrade()));
      const body = el('div',{class:'adm-ap-body'}), summary = el('span',{class:'adm-ap-count','role':'status'});
      const live = el('p',{class:'sr','role':'status'}); // 검색·필터 결과 인원을 한 번씩 읽어 줌(목록은 새로 그려도 이 칸은 그대로)
      const root = el('div',{class:'adm-stack adm-ap'});
      const approve = button('선택 회원 승인',() => {
        const chosen = pendingMembers().filter(m => selected.has(m.id));
        if (!grade.value) return toast('승인 등급을 먼저 선택해 주세요.',true);
        if (chosen.length !== selected.size) return toast('정보 미입력 계정은 승인할 수 없습니다. 목록을 새로고침해 주세요.',true);
        const text = apBulkText(chosen,+grade.value,rowGrades), label = approve.textContent;
        text.start = () => { approve.textContent = `${num(chosen.length)}명 승인하는 중…`; };
        bulk(chosen,m => checkedUpdate(m.id,{status:'active',grade_id:+grade.value},true),`${gname(+grade.value)} 등급으로 승인`,undefined,text)
          .finally(() => { if (approve.isConnected) approve.textContent = label; });
      },'primary',{disabled:true});
      let syncSelection = () => {};
      const clear = button('선택 해제',() => { selected.clear(); body.querySelectorAll('tr[data-signup-state] .adm-check input').forEach(box => { box.checked = false; }); syncSelection(); },'secondary',{class:'adm-ap-textbtn'});
      const bulkBar = el('div',{class:'adm-bulk adm-ap-bulk',hidden:true},el('div',{class:'adm-ap-bulk-head'},summary,clear),field('승인 등급',grade),approve);
      const sync = () => { summary.textContent = `${selected.size}명 선택`; approve.disabled = !selected.size || !grade.value; bulkBar.hidden = !selected.size; root.classList.toggle('has-bulk',selected.size > 0); };
      const reset = button('조건 지우기',() => go('pending'),'secondary');
      const showIncomplete = () => { complete.value = 'no'; complete.dispatchEvent(new Event('change')); };
      const draw = () => {
        const pending = pendingMembers(), incomplete = incompleteMembers(), allMembers = unapprovedMembers();
        const canApprove = m => m.status === 'pending' && approvable(m);
        const list = allMembers.filter(m => matches(f.q,m.name,m.branch,m.email,m.phone) && (!f.complete || (f.complete === 'yes') === canApprove(m)));
        const paging = pager(list,f,() => {selected.clear();draw();});
        const slice = pageRows(list,f), eligible = slice.filter(canApprove);
        const all = el('input',{type:'checkbox','aria-label':'현재 페이지 승인 가능한 회원 모두 선택',disabled:!eligible.length});
        syncSelection = () => {
          all.checked = eligible.length > 0 && selected.size === eligible.length;
          all.indeterminate = selected.size > 0 && selected.size < eligible.length;
          sync();
        };
        all.addEventListener('change',() => {
          for (const m of eligible) {
            if (all.checked) selected.add(m.id);
            else selected.delete(m.id);
          }
          for (const box of body.querySelectorAll('[data-signup-state="ready"] input[type="checkbox"]')) box.checked = all.checked;
          syncSelection();
        });
        reset.hidden = !(f.q || f.complete !== 'yes');
        // 결과 줄: 메뉴 '가입 승인' 옆 숫자(= 승인 대기 인원)와 같은 수를 먼저 보여 준다.
        const pages = Math.max(1,Math.ceil(list.length / 20));
        const range = pages > 1 ? ` · ${num((f.page - 1) * 20 + 1)}~${num((f.page - 1) * 20 + slice.length)}번째` : '';
        const count = (label, n) => [label + ' ',el('strong',{},num(n)),'명' + range];
        let main, help, jump = null;
        if (f.q) { main = count(`‘${f.q}’ 찾은 결과`,list.length); help = `승인 대기 ${num(pending.length)}명 · 정보 미입력 ${num(incomplete.length)}명 가운데에서 찾았습니다.`; }
        else if (f.complete === 'no') { main = count('정보 미입력',list.length); help = '이름·휴대폰·소속 본부가 모두 있어야 승인할 수 있습니다. 회원의 입력을 기다리거나 [정보 직접 입력]으로 넣어 주세요. 개인정보 동의는 회원이 첫 로그인 때 직접 체크합니다.'; }
        else if (!f.complete) { main = count('전체',list.length); help = `승인 대기 ${num(pending.length)}명 · 정보 미입력 ${num(incomplete.length)}명. 먼저 신청한 사람부터 보여 줍니다.`; }
        else {
          main = count('승인 대기',list.length);
          help = '먼저 신청한 사람부터 보여 줍니다. [거절]은 실수를 막으려고 0.6초 길게 눌러야 실행됩니다.';
          if (incomplete.length) jump = button(`정보 미입력 ${num(incomplete.length)}명 보기`,showIncomplete,'secondary',{class:'adm-ap-textbtn'});
        }
        const result = el('div',{class:'adm-ap-result'},el('p',{class:'adm-ap-result-main'},...main),jump,el('p',{class:'adm-ap-result-help'},help));
        live.textContent = result.firstChild.textContent;
        if (!list.length) {
          const action = (label, run) => button(label,run,'secondary');
          const box = !allMembers.length ? apEmpty('새 가입 신청이 없습니다','새로 신청이 들어오면 이 목록과 메뉴 ‘가입 승인’ 옆에 숫자로 표시됩니다. 방금 들어온 신청은 위 [새로고침]으로 확인할 수 있습니다.')
            : f.q ? apEmpty(`‘${f.q}’에 맞는 신청자가 없습니다`,'이름·본부·이메일·휴대폰의 일부만 넣어 보거나 검색어를 지워 주세요.',action('검색어 지우기',() => { q.value = ''; q.dispatchEvent(new Event('input')); }))
            : f.complete === 'yes' ? apEmpty('승인할 신청이 없습니다',`정보 미입력 ${num(incomplete.length)}명은 아직 승인할 수 없습니다. 회원이 가입 정보를 마저 넣으면 이 목록에 나타납니다.`,action(`정보 미입력 ${num(incomplete.length)}명 보기`,showIncomplete))
            : f.complete === 'no' ? apEmpty('정보 미입력 계정이 없습니다','가입 정보를 다 넣은 신청은 ‘승인 대기 · 입력 완료’에서 볼 수 있습니다.',action('승인 대기 보기',() => { complete.value = 'yes'; complete.dispatchEvent(new Event('change')); }))
            : apEmpty('가입 신청이 없습니다','');
          live.textContent = box.firstChild.textContent;
          body.replaceChildren(box,bulkBar,apRejectNote());
          syncSelection();
          return;
        }
        const heads = ['선택','신청자','본부·휴대폰','신청일','입력 상태','승인 등급','처리'];
        const rows = slice.map((m,index) => {
          const eligibleMember = canApprove(m);
          const gs = filter(gradeSelect(`${m.name || m.email} 승인 등급`,rowGrades.get(m.id) ?? defaultGrade()));
          gs.disabled = !eligibleMember;
          gs.addEventListener('change',()=>rowGrades.set(m.id,gs.value));
          const selection = check(`${m.name || m.email} 선택`,selected.has(m.id),e => {
            if (e.target.checked) selected.add(m.id);
            else selected.delete(m.id);
            syncSelection();
          });
          selection.querySelector('input').disabled = !eligibleMember;
          const key = apKey(m), nameId = 'adm-ap-name-' + key, orgId = 'adm-ap-org-' + key, st = apState(m);
          const branch = String(m.branch || '').trim(), phone = apPhone(m.phone);
          const toggle = el('button',{type:'button',class:'adm-ap-name','aria-expanded':'false'},el('span',{class:'adm-ap-name-line'},el('strong',{id:nameId},m.name || '이름 미입력'),apChevron()),m.email ? el('small',{},m.email) : null,el('span',{class:'sr'},' 자세히 보기'));
          // [정보 직접 입력](승인할 수 없는 신청)은 상태 칸에, [입력 정보 고치기](관리자 입력)는 자세히 보기 안에. 버튼 조건은 예전과 같다.
          const fill = m.status === 'pending' && !profileComplete(m) && !adminFilled(m) ? button('정보 직접 입력',() => fillSignup(m),'secondary',{class:'adm-button adm-button--secondary adm-ap-fill'}) : null;
          let tr;
          const approveBtn = button('승인',async () => {
            if (!canApprove(m)) return toast('정보 미입력 계정은 승인할 수 없습니다.',true);
            if (!confirmAction(apApproveText(m,+gs.value))) return;
            if (await apRun(approveBtn,'승인하는 중…',tr,() => mutate(() => checkedUpdate(m.id,{status:'active',grade_id:+gs.value},true),`${apWho(m)} 님의 가입을 ${gname(+gs.value)} 등급으로 승인했습니다.`,{errorText:e => apError(e,'승인',m)}))) apFocusNext(index);
          },'secondary',{class:'adm-button adm-button--secondary adm-ap-approve',disabled:!eligibleMember || !S.grades.length,'aria-describedby':`${nameId} ${orgId}`});
          const rejectBtn = m.status === 'pending' ? button('거절',async () => {
            if (!confirmAction(apRejectText(m))) return;
            if (await apRun(rejectBtn,'거절하는 중…',tr,() => mutate(() => sb.rpc('reject_member',{p_id:m.id}),`${apWho(m)} 님의 가입 신청을 거절했습니다.`,{errorText:e => apError(e,'거절',m)}))) apFocusNext(index);
          },'danger',{'aria-describedby':`${nameId} ${orgId} adm-ap-reject-note`}) : null;
          tr = el('tr',{'data-signup-state':eligibleMember ? 'ready' : 'incomplete',class:'adm-ap-row'},
            el('td',{class:'adm-ap-pick'},selection),
            el('td',{class:'adm-ap-who'},toggle),
            el('td',{class:'adm-ap-org'},el('span',{id:orgId,class:branch ? 'adm-ap-main' : 'adm-ap-main is-empty'},branch || '소속 본부 없음'),el('span',{class:phone ? 'adm-ap-sub' : 'adm-ap-sub is-empty'},phone || '휴대폰 없음')),
            el('td',{class:'adm-ap-when'},el('span',{class:'adm-ap-main'},apDate(m.created_at)),el('span',{class:'adm-ap-sub'},apAgo(m.created_at))),
            el('td',{class:'adm-ap-info'},el('span',{class:'adm-badge adm-ap-state adm-ap-state--' + st.key},el('span',{class:'adm-ap-dot','aria-hidden':'true'}),st.text),st.note ? el('span',{class:'adm-ap-sub'},st.note) : null,fill),
            el('td',{class:'adm-ap-grade'},gs),
            el('td',{class:'adm-ap-do'},el('div',{class:'adm-actions adm-ap-actions'},approveBtn,rejectBtn)));
          toggle.addEventListener('click',() => apToggle(tr,toggle,m,opened));
          return tr;
        });
        const caption = f.q ? '가입 신청 검색 결과' : f.complete === 'no' ? '정보 미입력 계정' : f.complete ? '가입 승인 대기' : '가입 신청 전체';
        const grid = table(heads,rows,caption);
        // 이 화면의 표는 좌우로 넘치지 않게 그리므로(넓으면 표, 좁으면 한 사람 한 칸) '좌우 스크롤' 안내와 빈 Tab 정지를 뺀다.
        grid.setAttribute('aria-label',`${caption} ${num(list.length)}명`); grid.removeAttribute('tabindex');
        const head = el('div',{class:'adm-ap-listhead'},el('label',{class:'adm-select-page'},all,el('span',{},'현재 페이지 승인 가능한 회원 선택')),
          eligible.length > 1 ? el('p',{class:'adm-ap-listhint'},'여러 명을 고르면 한 번에 승인할 수 있습니다.') : null,bulkBar);
        if (pages > 1) paging.firstElementChild.removeAttribute('role');
        if (pages > 1) paging.firstElementChild.textContent = `${num((f.page - 1) * 20 + 1)}~${num((f.page - 1) * 20 + slice.length)}번째 · 전체 ${num(list.length)}명`;
        body.replaceChildren(result,el('div',{class:'adm-ap-panel'},head,grid),pages > 1 ? paging : el('span'),apRejectNote());
        slice.forEach((m,index) => { if (list.length === 1 || opened.has(m.id)) apToggle(rows[index],rows[index].querySelector('.adm-ap-name'),m,opened,true); });
        syncSelection();
      };
      q.addEventListener('input',() => { f.q = q.value; f.page = 1; selected.clear(); draw(); }); complete.addEventListener('change',() => {f.complete = complete.value;f.page = 1;selected.clear();draw();});
      draw();
      root.append(everyone.length ? el('div',{class:'adm-ap-tools'},field('대기 회원 검색',q),field('가입 정보',complete),reset) : el('span'),body,live);
      return root;
    },
    requests() {
      if (S.requestError) return el('div',{class:'adm-panel'},empty('승인 요청을 불러오지 못했습니다','연결 상태 또는 승인 요청 기능의 서버 설정을 확인해 주세요. 다른 관리 기능은 계속 사용할 수 있습니다.'),button('요청 다시 불러오기',() => mutate(async () => {
        const version = loadVersion;
        await requestData(version);
        if (version !== loadVersion) throw new Error('session');
        if (S.requestError) throw S.requestError;
        render(); return {};
      },'요청 목록을 확인했습니다.',{reload:false})));
      const f = filters.requests, chosen = new Set();
      const q = filter(input('승인 요청 검색',f.q,{type:'search',placeholder:'회원 · 소속 · 등급 · 요청 메뉴'}));
      const body = el('div'), note = el('span',{class:'adm-note','role':'status'},'0건 선택');
      const done = button('선택 요청 완료 표시',() => bulk(S.requests.filter(r => chosen.has(r.id)),r => sb.rpc('resolve_access_request',{p_id:r.id}),'완료 표시 (메뉴 권한은 변경되지 않음)'),'primary',{disabled:true});
      const sync = () => {done.disabled = !chosen.size;note.textContent = `${chosen.size}건 선택`;};
      const draw = () => {
        const list = S.requests.filter(r => matches(f.q,r.member_name,r.member_email,r.member_branch,r.grade,r.resource_name,r.resource_category)).sort((a,b) => String(a.created_at).localeCompare(String(b.created_at)));
        const paging = pager(list,f,() => {chosen.clear();draw();});
        const slice = pageRows(list,f), all = check('현재 페이지 요청 모두 선택',slice.length > 0 && slice.every(r => chosen.has(r.id)),e => {slice.forEach(r => e.target.checked ? chosen.add(r.id) : chosen.delete(r.id));draw();});
        body.replaceChildren(list.length ? el('div',{class:'adm-select-page'},all,el('span',{},'현재 페이지 모두 선택')) : el('span'),list.length ? table(['선택','요청 회원','요청 내용','접수일','처리'],slice.map(r => {
          const member = S.members.find(m => m.email && m.email === r.member_email);
          return el('tr',{},el('td',{},check(`${r.member_name || '회원'} ${r.resource_name || '가입'} 요청 선택`,chosen.has(r.id),e => {e.target.checked ? chosen.add(r.id) : chosen.delete(r.id);sync();all.querySelector('input').checked=slice.every(a=>chosen.has(a.id));})),el('td',{},person({name:r.member_name,branch:r.member_branch,email:r.member_email,phone:member?.phone}),badge(r.grade || '등급 미지정')),el('td',{},el('strong',{},r.resource_name || '가입 승인 요청'),el('small',{class:'adm-note'},r.resource_category || '가입')),el('td',{},fmt(r.created_at)),el('td',{},el('div',{class:'adm-actions'},button(member?.status === 'pending' ? '가입 검토' : '권한 검토',() => member?.status === 'pending' ? go('pending',{q:r.member_email}) : go('matrix',{q:r.resource_name || '',grade:member?.grade_id || ''})),button('회원 보기',() => go('members',{q:r.member_email || r.member_name})),button('완료 표시',() => {if(confirmAction('이 요청을 완료로 표시할까요? 메뉴 권한은 바뀌지 않습니다.'))mutate(() => sb.rpc('resolve_access_request',{p_id:r.id}),'요청을 완료로 표시했습니다.');}))));
        }),'열린 승인 요청') : empty('열린 요청이 없습니다','권한이 열린 요청은 서버에서 자동으로 정리됩니다.'),paging);sync();
      };
      q.addEventListener('input',() => {f.q=q.value;f.page=1;chosen.clear();draw();});draw();
      return el('div',{class:'adm-stack'},el('p',{class:'adm-callout'},'이제 회원 화면에는 요청 버튼이 없고, 이용 범위는 등급으로만 정합니다. 남은 옛 요청은 확인한 뒤 완료 표시로 정리하세요. 완료 표시는 권한을 바꾸지 않습니다.'),field('승인 요청 검색',q),el('div',{class:'adm-bulk'},note,done),body,el('p',{class:'adm-note'},'서버에서 반환한 열린 요청을 최대 300건 표시합니다. 처리한 뒤 새로고침하면 다음 요청을 확인할 수 있습니다.'));
    },
    hits() {
      // 2026-12-03 이사님 승인: 페이지별 방문·지난 기간 대비·문의 비율·요일별 평균 추가(기존 날짜별 그래프·표 유지)
      const body=el('div'),days=filter(select('방문 집계 기간',[[7,'최근 7일'],[30,'최근 30일'],[90,'최근 90일']],30));let sequence=0;
      const barStyle=(node,pct)=>{node.style.setProperty('--bar',pct+'%');return node;};
      const PAGE={'/':'메인','/members/':'설계사 인트라넷','/story/':'성장 스토리','/privacy/':'개인정보처리방침','/qa/':'보험자료 목록','qa-posts':'보험자료 글(전체 합계)'};
      const isPost=p=>/^\/qa\/p\//.test(p);
      const delta=(cur,prev)=>{if(!prev)return el('span',{class:'adm-hit-delta'},cur?'새로 집계':'—');const d=Math.round((cur-prev)/prev*100);return el('span',{class:'adm-hit-delta '+(d>0?'is-up':d<0?'is-down':'')},(d>0?'▲ ':d<0?'▼ ':'')+Math.abs(d)+'%');};
      const draw=async()=>{
        const seq=++sequence,period=+days.value;body.replaceChildren(el('div',{class:'adm-loading',role:'status'},'방문 합계를 불러오는 중…'));
        try{
          const [r,pg]=await Promise.all([sb.rpc('site_hit_summary',{p_days:period}),sb.rpc('site_hit_pages',{p_days:period})]);if(r.error)throw r.error;if(seq!==sequence)return;
          if(!Array.isArray(r.data))throw new Error('invalid response');
          const rows=r.data; if(!rows.length){body.replaceChildren(empty('집계 자료가 없습니다','기록이 쌓이면 이곳에서 확인할 수 있습니다.'));return;}
          const views=rows.reduce((a,x)=>a+(+x.views||0),0),joins=rows.reduce((a,x)=>a+(+x.join_clicks||0),0);
          const pages=!pg.error&&Array.isArray(pg.data)?pg.data:null;
          const sum=(kind,key,page)=>(pages||[]).filter(x=>x.kind===kind&&(!page||x.page===page||(page==='qa-posts'&&isPost(x.page)))).reduce((a,x)=>a+(+x[key]||0),0);
          const chart=(key,label,total)=>{
            const max=Math.max(1,...rows.map(x=>+x[key]||0));
            return el('div',{class:'adm-hit-chart',role:'img','aria-label':`최근 ${period}일 날짜별 ${label}. 합계 ${num(total)}회. 아래 날짜별 표에서 모든 값을 확인할 수 있습니다.`},...rows.map(r=>barStyle(el('span',{class:'adm-hit-bar',title:`${r.day} · ${label} ${num(r[key])}`}),Math.max(0,+r[key]||0)/max*100)));
          };
          const card=(label,value,extra)=>el('div',{class:'adm-panel'},el('span',{},label),el('strong',{},value),extra||null);
          const homeV=sum('view','cur','/'),homeJ=sum('join_click','cur','/');
          const summary=el('div',{class:'adm-hit-summary'},
            card('방문 합계',num(views),pages?el('small',{},'지난 '+period+'일 대비 ',delta(sum('view','cur'),sum('view','prev'))):null),
            card('합류 문의 클릭',num(joins),pages?el('small',{},'지난 '+period+'일 대비 ',delta(sum('join_click','cur'),sum('join_click','prev'))):null),
            pages&&homeV?card('메인 방문 중 문의 클릭',(Math.round(homeJ/homeV*1000)/10)+'%',el('small',{},`메인 방문 ${num(homeV)}회 중 ${num(homeJ)}회`)):null);
          const names=pages?[...new Set(pages.filter(x=>x.kind!=='tool_click').map(x=>isPost(x.page)?'qa-posts':x.page))].sort((a,b)=>sum('view','cur',b)-sum('view','cur',a)):[];
          const pageTable=pages?el('section',{class:'adm-panel'},el('h3',{},`페이지별 방문 · 최근 ${period}일`),table(['페이지','방문','지난 기간','변화','합류 문의 클릭'],names.map(n=>{const c=sum('view','cur',n),pv=sum('view','prev',n);return el('tr',{},el('td',{},PAGE[n]||n),el('td',{},num(c)),el('td',{},num(pv)),el('td',{},delta(c,pv)),el('td',{},num(sum('join_click','cur',n))));}),'페이지별 방문'),el('p',{class:'adm-note'},'지난 기간 = 바로 앞의 같은 길이 기간입니다. 집계는 2026-11-02부터 쌓였습니다.')):null;
          // 2026-12-31 이사님 승인: 도구별 클릭 합계. 한 번도 안 눌린 도구도 0으로 보여 준다.
          const toolTable=pages?(()=>{
            const list=[...S.resources.filter(r=>r.active&&!['보험위키','보험노트'].includes(r.name)&&r.kind!=='ai').map(r=>['/tool/menu-'+r.id+'/',r.name]),['/tool/site-0/','보험위키'],['/tool/site-2/','보험노트'],['/tool/product-now/','지금 중요한 내용']]
              .map(([p,n])=>[n,sum('tool_click','cur',p),sum('tool_click','prev',p)]).sort((a,b)=>b[1]-a[1]);
            const total=list.reduce((a,x)=>a+x[1],0);
            return el('section',{class:'adm-panel',id:'adm-tool-clicks'},el('h3',{},`도구별 클릭 · 최근 ${period}일`),
              table(['순위','도구','클릭','비중','지난 기간'],list.map(([n,c,pv],i)=>el('tr',{},el('td',{},String(i+1)),el('td',{},n),el('td',{},num(c)),el('td',{},total?Math.round(c/total*100)+'%':'—'),el('td',{},num(pv)))),'도구별 클릭'),
              el('p',{class:'adm-note'},'인트라넷 홈에서 도구를 누른 횟수입니다(같은 사람이 여러 번 누르면 여러 번). 주소를 직접 입력하거나 즐겨찾기로 연 것은 들어가지 않습니다. 2026-12-31 저녁부터 집계.'));
          })():null;
          const wd=['일','월','화','수','목','금','토'],acc=wd.map(()=>[0,0]);rows.forEach(x=>{const k=new Date(x.day+'T12:00:00Z').getUTCDay();acc[k][0]+=+x.views||0;acc[k][1]++;});
          const avg=acc.map(([v,n])=>n?Math.round(v/n):0),amax=Math.max(1,...avg);
          const week=el('section',{class:'adm-panel'},el('h3',{},'요일별 하루 평균 방문'),el('div',{class:'adm-hit-week',role:'img','aria-label':'요일별 하루 평균 방문 '+wd.map((d,i)=>d+' '+avg[i]+'회').join(', ')},...wd.map((d,i)=>el('div',{class:'adm-hit-wd'},barStyle(el('span',{class:'adm-hit-wd-bar'}),avg[i]/amax*100),el('b',{},num(avg[i])),el('span',{},d)))));
          const qaTop=pages?(()=>{const ps=[...new Set(pages.filter(x=>x.kind==='view'&&isPost(x.page)).map(x=>x.page))].sort((a,b)=>sum('view','cur',b)-sum('view','cur',a)).slice(0,30);
            const sec=el('section',{class:'adm-panel'},el('h3',{},`보험자료 많이 본 글 · 최근 ${period}일`));
            if(!ps.length){sec.append(el('p',{class:'adm-note'},'아직 집계된 글 조회가 없습니다. 2026-12-17부터 쌓입니다.'));return sec;}
            const tb=table(['순위','글','조회','지난 기간'],ps.map((p,i)=>{const slug=p.slice(6,-1);const a=el('a',{href:'/qa/?p='+slug,target:'_blank',rel:'noopener'},slug);a.dataset.slug=slug;return el('tr',{},el('td',{},String(i+1)),el('td',{},a),el('td',{},num(sum('view','cur',p))),el('td',{},num(sum('view','prev',p))));}),'보험자료 글별 조회');
            sec.append(tb,el('p',{class:'adm-note'},'회원이 글을 연 횟수입니다(같은 사람이 여러 번 열면 여러 번). 2026-12-17부터 집계.'));
            sb.from('qa_member_posts').select('slug,question').then(({data})=>{if(!Array.isArray(data))return;const m=new Map(data.map(x=>[x.slug,x.question]));sec.querySelectorAll('a[data-slug]').forEach(a=>{const q=m.get(a.dataset.slug);if(q)a.textContent=q;});});
            return sec;})():null;
          body.replaceChildren(el('div',{class:'adm-stack'},summary,toolTable,pageTable,qaTop,
            ...[['views','방문',views],['join_clicks','합류 문의 클릭',joins]].map(([key,label,total])=>el('section',{class:'adm-panel'},el('h3',{},`날짜별 ${label} · 최근 ${period}일`),chart(key,label,total),el('div',{class:'adm-chart-range'},el('span',{},rows[0].day),el('span',{},rows.at(-1).day)))),
            week,
            el('details',{class:'adm-panel adm-edit'},el('summary',{},'날짜별 방문·문의 클릭 표'),table(['날짜','방문','합류 문의 클릭'],rows.map(r=>el('tr',{},el('td',{},r.day),el('td',{},num(r.views)),el('td',{},num(r.join_clicks)))),'날짜별 방문 합계'))));
        }catch(e){if(seq!==sequence)return;body.replaceChildren(empty('방문 합계를 불러오지 못했습니다','연결 상태 또는 방문 집계 기능의 서버 설정을 확인해 주세요.'),button('다시 불러오기',draw));}
      };days.addEventListener('change',draw);draw();
      return el('div',{class:'adm-stack'},el('div',{class:'adm-toolbar'},field('집계 기간',days)),el('p',{class:'adm-note'},'메인·성장 스토리·인트라넷·개인정보처리방침·보험자료(목록·글별)의 페이지 방문 횟수입니다. 방문자 수와 다르며, IP·쿠키·기기 식별값은 저장하지 않습니다.'),body);
    }
  };
  const updateDraftNotice = () => { const note = document.getElementById('admin-draft-note'); if (note) note.hidden = !dirty; };
  const remember = control => {originals.set(control,controlValue(control));edited.delete(control);dirty=edited.size>0;updateDraftNotice();};
  // TASK-ADM: 메뉴 권한(admin-matrix.js)·회원 관리(admin-members.js)는 따로 둔 화면 모듈이 같은 공용 도구를 씁니다.
  const ctx = {sb,S,el,button,field,input,select,table,empty,toast,mutate,go,fmt,gname,confirmAction,errorText,remember,num,badge,person,filters,profileComplete,approvable,checkedUpdate,load,
    setDirty:value => { dirty = !!value; updateDraftNotice(); }, isBusy:() => busy, askClient:() => { if (!askClient && window.PA_ASK) askClient = window.PA_ASK.create(sb); return askClient; }};
  const settings = window.PA_ADMIN_SETTINGS ? window.PA_ADMIN_SETTINGS(ctx) : {};
  const modules = Object.assign({}, window.PA_ADMIN_MATRIX ? window.PA_ADMIN_MATRIX(ctx) : {}, window.PA_ADMIN_MEMBERS ? window.PA_ADMIN_MEMBERS(ctx) : {}, window.PA_ADMIN_ARTICLES ? window.PA_ADMIN_ARTICLES(ctx) : {}, window.PA_ADMIN_MENUS ? window.PA_ADMIN_MENUS(ctx) : {}); // TASK-ART: 작성글모음(admin-articles.js) · TASK-MENU: 메뉴 관리(admin-menus.js)
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(b){actionScope=b.closest('tr,details,.adm-panel') || b.closest('.adm-content');savesDraft=/저장|추가/.test(b.textContent);}},true);
  const trackDraft = e => {if(e.target.matches('[data-draft="true"]:not(.adm-filter)')){controlValue(e.target)===originals.get(e.target)?edited.delete(e.target):edited.add(e.target);dirty=edited.size>0;updateDraftNotice();}};
  box.addEventListener('input',trackDraft);
  box.addEventListener('change',trackDraft);
  window.addEventListener('beforeunload',e=>{if(dirty || busy){e.preventDefault();e.returnValue='';}});
  document.addEventListener('keydown',e=>{if(e.key==='/' && ready && !e.isComposing && !document.querySelector('dialog[open]') && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.closest('input,textarea,select,[contenteditable]')){const q=box.querySelector('input[type="search"]');if(q){e.preventDefault();q.focus();}}});
  window.addEventListener('hashchange', () => { const next = location.hash.slice(1).split('?')[0]; if (ready && TABS[next] && next !== tab) { go(next); if (tab !== next) history.replaceState(null,'','#' + tab); } });
  sb.auth.onAuthStateChange?.((event,session)=>{if(event==='SIGNED_OUT'||(event!=='INITIAL_SESSION'&&sessionOwner!==undefined&&(session?.user?.id||null)!==sessionOwner)){loadVersion++;setBusy(false);gate('로그인 정보가 바뀌었습니다','다른 계정의 관리 정보가 남지 않도록 화면을 비웠습니다. 인트라넷에서 다시 로그인해 주세요.');}});
  boot();
})();
