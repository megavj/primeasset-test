/* 상품비교자료 탭 (2026-12-21 이사님 승인 시안2, 2026-12-22 표 찾기 개편 — 이사님 승인 '1': 큰 버튼 + 세부 담보 + 같은 뜻 찾기).
   목록은 tables.json(v2): 대리점 자료에서 비교표 쪽만 골라 꼬리표(큰 버튼 g, 세부 담보 d, 보종 bj, 자료 종류 kind)를 붙인 것.
   자료는 Supabase 비공개 버킷 compare-docs 에 있고 승인 회원만 읽는다.
   - 목록(index.json)은 탭을 처음 열 때 한 번 받는다.
   - 쪽 그림은 화면에 보일 때만 로그인 세션으로 받아 그 자리에서만 쓴다(그림 주소에 토큰을 싣지 않는다).
   - 원문 PDF 는 크게 보기를 열 때 1시간짜리 주소를 받아 새 창으로 연다(열어 둔 동안 5분마다 살펴, 받은 지 20분이 넘은 주소는 새로 받는다).
   innerHTML 과 인라인 스타일을 쓰지 않는다. 화면 요소가 없으면(다른 화면·시험 환경) 아무 일도 하지 않는다.
   setup() 으로 버킷·목록 파일·글귀를 바꿀 수 있게 열어 둔 부품이다(지금은 상품비교자료만 쓴다).
   상품비교자료 화면은 오류 안내(problem)만 setup() 으로 잇고 나머지는 아래 기본값 그대로 움직인다. */
(function () {
  'use strict';
  const BUCKET = 'compare-docs';
  const BATCH = 30;          // 한 번에 보여 주는 쪽 수
  const PARALLEL = 6;        // 그림을 동시에 받는 수
  const KEEP = { thumb: 240, big: 10 };
  const PDF_SECONDS = 3600;              // 원문 PDF 주소가 살아 있는 시간(초)
  const PDF_FRESH = 20 * 60 * 1000;      // 이보다 오래된 주소는 새로 받는다
  const PDF_ALIVE = (PDF_SECONDS - 60) * 1000;   // 이보다 오래된 주소는 죽은 것으로 본다
  const PDF_CHECK = 5 * 60 * 1000;       // 크게 보기를 열어 둔 동안 주소가 낡았는지 보는 간격
  /* 큰 그림·원문 PDF 는 맥미니에서 바로 받는다(2026-12-22 이사님 승인 '1'). 맥미니도 로그인 토큰으로 승인 회원인지 확인한다.
     맥미니가 응답하지 않으면 큰 그림 대신 작은 그림을 보여 준다. */
  const MAC = 'https://pa-compare.tail205942.ts.net';
  const MAC_WAIT = 30000;
  /* 연결이 막혔을 때(2026-12-30 이사님 승인 '1'): 작은 그림을 먼저 보여 주고, 크게 보기를 열어 둔 동안 간격을 늘려 가며 스스로 다시 받는다. */
  const MAC_SLOW = 4000;                          // 큰 그림이 이만큼 늦으면 안내를 띄운다
  const MAC_RETRY = [3000, 10000, 30000, 60000];  // 다시 받기 전 쉬는 시간(마지막 값을 되풀이)
  const retryIn = tries => MAC_RETRY[Math.min(tries, MAC_RETRY.length - 1)];
  async function macToken(from) {
    const res = from && from.auth && await from.auth.getSession();
    const token = res && res.data && res.data.session && res.data.session.access_token;
    if (!token) throw new Error('no session');
    return token;
  }
  async function macGet(from, path) {
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctl ? setTimeout(() => ctl.abort(), MAC_WAIT) : 0;
    try {
      const res = await fetch(MAC + path, { headers: { Authorization: 'Bearer ' + await macToken(from) }, signal: ctl ? ctl.signal : undefined, credentials: 'omit' });
      if (!res.ok) {
        const error = new Error('mac ' + res.status);
        error.final = res.status >= 400 && res.status < 500;      // 권한 없음·없는 자료는 다시 받아도 같다
        throw error;
      }
      return res;
    } finally { clearTimeout(timer); }
  }

  /* ── 찾기 규칙(화면 없이도 쓸 수 있는 순수 함수) ───────────────────────────── */
  const text = value => value == null ? '' : String(value);
  /* 띄어쓰기·전각·대소문자 차이를 없앤 비교용 글자 */
  const norm = value => text(value).normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  function queryWords(query) {
    const seen = new Set();
    return text(query).normalize('NFKC').trim().split(/\s+/).map(norm)
      .filter(word => word && !seen.has(word) && seen.add(word)).slice(0, 8);
  }
  const safePath = value => /^(?!\/)(?!.*\.\.)[\w.\/-]{1,200}$/.test(text(value)) ? text(value) : '';
  /* 달 표시: 보통은 '12월'. 목록에서 가장 최근 달과 해가 다르면 '2025년 12월'처럼 해를 붙인다. */
  function monthLabel(month, top) {
    const year = text(month).slice(0, 4), label = Number(text(month).slice(5, 7)) + '월';
    return top && text(top).slice(0, 4) !== year ? Number(year) + '년 ' + label : label;
  }
  const newest = pages => pages.reduce((top, page) => page.month > top ? page.month : top, '');
  const byOrder = (a, b) => a < b ? -1 : a > b ? 1 : 0;

  /* index.json → 화면이 쓰는 쪽 목록. 모양이 맞지 않는 줄은 버린다. */
  function prepare(index) {
    const pages = [], seen = new Set();
    for (const item of (index && Array.isArray(index.pages) ? index.pages : [])) {
      if (!item || typeof item !== 'object') continue;
      const id = text(item.id), page = Number(item.page), total = Number(item.pages), month = text(item.month);
      if (!/^[\w-]{1,80}-\d{1,4}$/.test(id) || !Number.isInteger(page) || page < 1 || !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) continue;
      if (seen.has(id)) continue;                              // 같은 쪽이 두 번 적혀 있으면 처음 것만
      seen.add(id);
      const list = value => (Array.isArray(value) ? value : []).map(text).filter(Boolean).slice(0, 12);
      const d = list(item.d), kw = d.length ? d : list(item.kw);
      const head = text(item.head).trim() || page + '쪽';
      const co = text(item.co).trim() || '기타', name = text(item.doc).trim();
      pages.push({
        id, key: id.replace(/-\d+$/, ''), co, month, doc: name, group: co + '\n' + norm(name),
        page, pages: Number.isInteger(total) && total >= page ? total : page,
        img: safePath(item.img), thumb: safePath(item.thumb) || safePath(item.img), pdf: safePath(item.pdf),
        head, kw, mixed:!!item.mixed, cos:list(item.cos), kind: text(item.kind), g: list(item.g), d, bj: list(item.bj),
        n: { head: norm(head), kw: kw.map(norm), text: norm(text(item.text) + ' ' + list(item.bj).join(' ') + ' ' + list(item.cos).join(' ')) }
      });
    }
    const top = newest(pages);
    for (const page of pages) page.when = monthLabel(page.month, top);
    return pages;
  }
  /* 자료(버킷 폴더)마다 쪽을 차례대로 묶는다. 앞/다음 쪽은 이 차례를 따른다(쪽 번호가 건너뛰어도 된다). */
  function byDoc(pages) {
    const docs = new Map();
    for (const page of pages) { if (!docs.has(page.key)) docs.set(page.key, []); docs.get(page.key).push(page); }
    docs.forEach(list => list.sort((a, b) => a.page - b.page));
    return docs;
  }
  function neighbor(docs, page, step) {
    const list = docs.get(page.key) || [], at = list.indexOf(page);
    return at < 0 ? null : list[at + step] || null;
  }
  /* 회사·자료마다 가장 최근 달. 같은 회사라도 자료 이름이 다르면 따로 본다(2026-12-21 이사님 변경2).
     예: A+에셋 '생명보험 라인업'은 12월이 최신, 12월 것이 아직 없는 A+에셋 '손해보험 라인업'은 11월이 최신. */
  function latestByDoc(pages) {
    const latest = new Map();
    for (const page of pages) if (!latest.has(page.group) || latest.get(page.group) < page.month) latest.set(page.group, page.month);
    return latest;
  }
  /* 버튼표(tables.json 의 tax) → 세부 담보마다 [이름, 같은 뜻 낱말들]. */
  function taxonomy(index) {
    const groups = [];
    for (const group of (index && Array.isArray(index.tax) ? index.tax : [])) {
      if (!group || !text(group.group)) continue;
      const subs = (Array.isArray(group.subs) ? group.subs : []).filter(sub => sub && text(sub.name))
        .map(sub => ({ name: text(sub.name), pages: Number(sub.pages) || 0, n: [norm(sub.name), ...(Array.isArray(sub.syn) ? sub.syn : []).map(norm)].filter(Boolean) }));
      groups.push({ group: text(group.group), pages: Number(group.pages) || 0, subs });
    }
    return groups;
  }
  /* 같은 뜻 찾기: 낱말이 세부 담보 이름이나 같은 뜻 낱말에 들어 있으면 그 세부 담보. 두 글자 이상만. */
  function expand(tax, word) {
    const out = new Set();
    if (!word || word.length < 2) return out;
    for (const group of tax || []) for (const sub of group.subs) if (sub.n.some(n => n.includes(word))) out.add(sub.name);
    return out;
  }
  /* 점수: 낱말마다 쪽 제목 +10(제목이 그 낱말로 시작하면 +2 더), 키워드 +4, 같은 뜻 세부 담보 +4, 본문 +1.
     낱말 하나라도 어디에도 없으면 0(결과에서 뺀다). same: 낱말마다 같은 뜻 세부 담보 묶음(없으면 생략). */
  function score(page, words, same) {
    let total = 0;
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      let hit = shortMatch(page,word)?1:0;
      if (same && same[i] && same[i].size && page.d && page.d.some(name => same[i].has(name)) && !page.n.kw.some(k => k === word || k.includes(word))) hit += 4;
      if (page.n.head.includes(word)) hit += page.n.head.startsWith(word) ? 12 : 10;
      if (page.n.kw.some(k => k === word || k.includes(word) || (k.length >= 2 && word.includes(k)))) hit += 4;
      if (page.n.text.includes(word)) hit += 1;
      if (page.tokens && word.length>=2 && page.tokens.some(k=>hasTerm(k,word))) hit+=2;
      if (!hit) return 0;
      total += hit;
    }
    return total;
  }
  /* 기본은 회사·자료별 최신 달만. pick: 큰 버튼(g)·세부 담보(d)·자료 종류(kind)·대리점(co)·보종(bj)으로 좁힌다.
     낱말도 고른 것도 없으면 자료의 표지(1쪽)만 보여 준다(옛 목록). 표 목록(꼬리표 있음)은 고른 것이 없어도 모든 쪽. */
  function search(pages, query, all, pick, tax) {
    const words = queryWords(query), latest = latestByDoc(pages), items = [], f = pick || {};
    const same = tax ? words.map(word => expand(tax, word)) : null;
    const tagged = pages.some(page => page.kind);
    for (const page of pages) {
      if (!all && latest.get(page.group) !== page.month) continue;
      if ((f.g && !page.g.includes(f.g)) || (f.d && !page.d.includes(f.d)) || (f.kind && page.kind !== f.kind)
        || (f.co && page.co !== f.co) || (f.bj && !page.bj.includes(f.bj))) continue;
      if (!words.length) { if (tagged || page.page === 1) items.push({ page, score: 0 }); continue; }
      const points = score(page, words, same);
      if (points > 0) items.push({ page, score: points });
    }
    items.sort((a, b) => byOrder(b.page.month, a.page.month) || b.score - a.score || byOrder(a.page.co, b.page.co)
      || byOrder(a.page.doc, b.page.doc) || a.page.page - b.page.page);
    return { words, items };
  }
  /* 제목에서 찾은 낱말 자리 표시: [{t, hit}] */
  function markParts(head, words) {
    const raw = text(head).normalize('NFC');
    if (!raw || !words.length) return [{ t: raw, hit: false }];
    let flat = ''; const start = [], end = [];
    let at = 0;
    for (const ch of raw) {
      const plain = norm(ch);
      for (let i = 0; i < plain.length; i++) { flat += plain[i]; start.push(at); end.push(at + ch.length); }
      at += ch.length;
    }
    const hit = new Array(raw.length).fill(false);
    for (const word of words) {
      let from = 0, found;
      while (word && (found = flat.indexOf(word, from)) !== -1) {
        for (let k = start[found]; k < end[found + word.length - 1]; k++) hit[k] = true;
        from = found + word.length;
      }
    }
    const parts = [];
    for (let i = 0; i < raw.length;) {
      let j = i;
      while (j < raw.length && hit[j] === hit[i]) j++;
      parts.push({ t: raw.slice(i, j), hit: hit[i] });
      i = j;
    }
    return parts;
  }
  function latestTag(pages) {
    const top = newest(pages);
    return top ? '최신 ' + Number(top.slice(0, 4)) + '년 ' + monthLabel(top) : '';
  }
  /* 출처 줄: 지금 보여 주는 자료의 회사·월을 목록에서 그대로 만든다. */
  function sourceLine(pages, all) {
    const latest = latestByDoc(pages), months = new Map(), newestMonth = newest(pages);
    for (const page of pages) {
      if (!all && latest.get(page.group) !== page.month) continue;
      if (!months.has(page.co)) months.set(page.co, new Set());
      months.get(page.co).add(page.month);
    }
    const rows = [...months].map(([co, set]) => { const list = [...set].sort(); return { co, list, top: list[list.length - 1] }; });
    rows.sort((a, b) => byOrder(b.top, a.top) || byOrder(a.co, b.co));
    return rows.length ? '자료: ' + rows.map(row => row.co + ' ' + row.list.map(month => monthLabel(month, newestMonth)).join('·')).join(' · ') : '';
  }
  const metaLine = page => page.co + (page.doc ? ' ' + page.doc : '') + ' · ' + (page.when || monthLabel(page.month)) + ' · ' + page.page + '/' + page.pages + '쪽';
  const viewerTitle = page => page.co + ' · ' + page.doc + ' (' + (page.when || monthLabel(page.month)) + ') — ' + page.head;
  function countLabel(query, count, hasWords, all, picked) {
    if (hasWords) return '‘' + text(query).trim() + '’ 관련 ' + count + '쪽';
    if (picked) return count + '쪽';
    return all ? '전체 자료 표지' : '최신 자료 표지';
  }
  /* 같은 뜻으로 함께 찾은 세부 담보 안내 */
  function sameLine(tax, query) {
    const names = new Set();
    for (const word of queryWords(query)) expand(tax, word).forEach(name => names.add(name));
    const list = [...names];
    return list.length ? '같은 뜻으로 함께 찾음: ' + list.slice(0, 6).join(', ') + (list.length > 6 ? ' 외 ' + (list.length - 6) + '개' : '') : '';
  }
  const metaKind = page => page.kind ? page.kind + ' · ' : '';
  function screen(base,selection,issue={}){
    const agencies=new Set(['프라임에셋','A+에셋','인카금융']);
    const pages=base.pages.filter(p=>{
      const ref=selection.rows[p.id] || issue.extra?.[p.id];
      return ref && agencies.has(p.co) && ref[0]===p.co && ref[1]===p.month && ref[2]===p.head && ref[3]===p.img && ref[4]===p.doc && ref[5]===p.page;
    }).map(p=>{
      const x=issue.pages?.[p.id];
      const valid=x && ['co','month','head','img','doc','page'].every((k,i)=>p[k]===x.ref[i]);
      const g=valid?x.g:[...(p.g||[])];
      if(!valid && /치아보험|임플란트|보철치료/.test(p.head) && !g.includes('치아'))g.push('치아');
      return {...p,g,head:valid?x.title:p.head,mixed:valid?x.mixed:!!p.mixed,cos:valid?x.cos:p.cos,
        kind:p.kind==='인수·한도'?'인수·한도':p.kind?'회사별 비교':''};
    });
    const count=(key,name)=>pages.filter(p=>p[key]?.includes(name)).length;
    const tax=base.tax.map(g=>({...g,pages:count('g',g.group),subs:g.subs.map(s=>({...s,pages:count('d',s.name)})).filter(s=>s.pages)})).filter(g=>g.pages);
    const bojong=base.bojong.map(b=>({...b,pages:count('bj',b.name)})).filter(b=>b.pages);
    return {...base,pages,tax,bojong};
  }
  const purposes=['보험료','보장내용','가입한도','인수기준','상품별 비교','환급률','고지조건'];
  function finderRow(raw,source){
    const x=source?.pages?.[raw.id];
    if(!Array.isArray(x?.ref)||!['co','month','head','img','doc','page'].every((k,i)=>raw[k]===x.ref[i]))return null;
    if(!Array.isArray(x.words)||!x.words.every(w=>typeof w==='string'&&w.length<=60)||!Array.isArray(x.tags)||!x.tags.length||!x.tags.every(t=>purposes.includes(t)))return null;
    return x;
  }
  function hasTerm(token,word){
    if(!/^\d+(?:년납|년만기|세만기|\.\d+\.\d+)$/.test(word))return token.includes(word);
    return token.split(/[^0-9.년납만기세]+/).some(v=>v===word||v.startsWith(word)&&!/[0-9.]/.test(v[word.length]||''));
  }
  function suggestCode(q){return q==='3105'?'3.10.5':q==='355'?'3.5.5':'';}
  function shortName(w){return w==='뇌혈관질환'?'뇌혈관':w==='허혈성심장질환'?'허혈성':'';}
  function shortMatch(p,w){const key=shortName(w);
    if(!key)return false;
    const pattern=new RegExp(key+'(?:진단|수술|치료|질환|심장|보장|입원|특약|담보)');
    return pattern.test(p.n?.head||'')||!!p.tokens?.some(k=>pattern.test(k))||!!p.d?.includes(key);}
  function clue(p,terms){
    if(!p.tokens)return '';
    for(const w of terms){
      if(w.length<2||hasTerm(p.n.head,w)||!/^(?:[가-힣]{2,14}|\d+년납|\d+\.\d+\.\d+)$/.test(w))continue;
      const label=p.tokens.find(k=>k.startsWith(w)&&/^(?:진단비|진단금|수술비|치료비|질환|심장질환|입원일당)$/.test(k.slice(w.length)));
      if(label)return label;
      if(p.tokens.includes(w))return w;
      if(shortMatch(p,w)&&!p.n.head.includes(shortName(w)))return shortName(w);
    }
    return '';
  }
  function priority(p,terms,kind){
    if(!p.purposes)return 0;
    const wanted=kind||terms.find(w=>purposes.includes(w)||w==='한도')||'';
    const main=terms.filter(w=>w!==wanted);
    let n=wanted&&p.n.head.includes(wanted)?9:wanted&&p.purposes.includes(wanted==='한도'?'가입한도':wanted)?2:0;
    for(const w of main)n+=hasTerm(p.n.head,w)?(wanted&&/^\d/.test(w)?4:8):p.tokens?.includes(w)?1:0;
    return n;
  }
  const core = { clue, suggestCode, priority, shortMatch, finderRow, hasTerm, screen, norm, queryWords, prepare, taxonomy, expand, byDoc, neighbor, latestByDoc, score, search, markParts, latestTag, sourceLine, metaLine, viewerTitle, countLabel, monthLabel, sameLine };

  /* 화면마다 다를 수 있는 값. 기본값 = 상품비교자료. 같은 종류(글자는 글자, 함수는 함수)의 값만 바꿀 수 있다. */
  const use = {
    bucket: BUCKET, index: 'tables.json', panel: 'panel-compare',
    prepare, search, tag: latestTag, source: sourceLine, meta: metaLine, title: viewerTitle, count: countLabel,
    loading: '상품비교자료를 불러오는 중입니다.',
    failed: '상품비교자료를 불러오지 못했습니다. 연결 상태를 확인한 뒤 잠시 후 다시 시도해 주세요.',
    none: '저장된 상품비교자료가 아직 없습니다.',
    problem: () => false      // 화면 공통 오류 안내가 있으면 글귀를 넘기고 true 를 받는다(빈 글귀 = 안내 거두기)
  };
  function setup(options) {
    if (!options || typeof options !== 'object') return;
    for (const key of Object.keys(use)) if (typeof options[key] === typeof use[key] && options[key]) use[key] = options[key];
  }

  /* ── 화면 ─────────────────────────────────────────────────────────────────── */
  const byId = id => document.getElementById(id);
  function el(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value != null && value !== '') node.textContent = text(value);
    return node;
  }
  const setText = (id, value) => { const node = byId(id); if (node) node.textContent = text(value); };
  const message = (host, value, error) => host.replaceChildren(el('p', error ? 'px-notice' : 'px-empty', value));

  let client = null, data = null, loading = null, bound = false;
  let epoch = 0;          // 로그아웃·계정 바뀜마다 올라간다(늦게 도착한 응답을 버린다)
  let listTurn = 0;       // 결과 목록을 새로 그릴 때마다 올라간다
  let viewTurn = 0;       // 크게 보기의 쪽이 바뀔 때마다 올라간다
  let found = [], drawn = 0, words = [];
  const pick = { g: '', d: '', kind: '', co: '', bj: '' };
  let counts = new Map();
  let current = null, returnTo = null, pushed = false, skipPop = false;

  /* 쪽 그림: 로그인 세션으로 받아 blob 주소로 만든다. 같은 그림은 한 번만 받는다. */
  const blobs = new Map();    // 경로 → { kind, url, promise, wants[], used, imgs }
  const pdfUrls = new Map();  // PDF 경로 → { url, at }
  const waiting = [];
  let running = 0, clock = 0, watcher = null, pdfTimer = 0, slowTimer = 0, bigRetry = 0, pdfRetry = 0;
  const late = { big: '', pdf: '' };   // 크게 보기 안내: '' | 'slow' | 'retry' | 'fail'
  function pump() {
    while (running < PARALLEL && waiting.length) {
      const job = waiting.shift();
      if (!job.entry.wants.some(want => !want || want())) {                              // 검색이 바뀌어 더는 필요 없는 그림
        if (blobs.get(job.path) === job.entry) blobs.delete(job.path);
        job.done(''); continue;
      }
      running++;
      job.run().then(job.done, job.fail).finally(() => { running--; pump(); });
    }
  }
  /* holder: 이 그림을 쓸 카드의 img. 그 카드가 화면에 붙어 있는 동안에는 그림을 놓아 주지 않는다. */
  function blobUrl(path, kind, want, first, holder) {
    const hit = blobs.get(path);
    if (hit) {
      hit.used = ++clock;
      if (holder) hit.imgs.add(holder);
      if (!hit.url) {
        hit.wants.push(want);
        const at = first ? waiting.findIndex(job => job.entry === hit) : -1;
        if (at > 0) waiting.unshift(waiting.splice(at, 1)[0]);       // 지금 볼 그림이면 줄 맨 앞으로
      }
      return hit.promise;
    }
    const entry = { kind, url: '', wants: [want], used: ++clock, imgs: new Set(holder ? [holder] : []) }, mine = epoch, from = client;
    entry.promise = new Promise((done, fail) => {
      const job = { entry, path, done, fail, run: async () => {
        let blob = null;
        if (kind === 'big' && MAC) blob = await (await macGet(from, '/f/' + path)).blob();
        else {
          const res = await from.storage.from(use.bucket).download(path);
          if (res.error || !res.data) throw res.error || new Error('no data');
          blob = res.data;
        }
        if (mine !== epoch) return '';
        entry.url = URL.createObjectURL(blob);
        return entry.url;
      } };
      if (first) waiting.unshift(job); else waiting.push(job);
    }).then(url => { if (url) trim(kind); else if (blobs.get(path) === entry) blobs.delete(path); return url; },
      error => { if (blobs.get(path) === entry) blobs.delete(path); throw error; });
    blobs.set(path, entry);
    pump();
    return entry.promise;
  }
  /* 쓰이는 중인 그림: 화면에 붙어 있는 카드의 그림(아직 src 를 넣기 전이어도), 지금 크게 보는 쪽의 그림. */
  function held(path, entry) {
    for (const img of entry.imgs) { if (img.isConnected) return true; entry.imgs.delete(img); }
    const shown = byId('cmp-img');
    return (!!current && (current.img === path || current.thumb === path)) || (!!shown && shown.getAttribute('src') === entry.url);
  }
  /* 오래 안 쓴 그림부터 놓아 준다(쓰이는 중인 그림은 그대로 둔다). */
  function trim(kind) {
    const list = [...blobs].filter(([, entry]) => entry.kind === kind && entry.url);
    let over = list.length - KEEP[kind];
    if (over <= 0) return;
    list.sort((a, b) => a[1].used - b[1].used);
    for (const [path, entry] of list) {
      if (over <= 0) break;
      if (held(path, entry)) continue;
      URL.revokeObjectURL(entry.url); blobs.delete(path); over--;
    }
  }
  function fill(img, path, turn) {
    blobUrl(path, 'thumb', () => turn === listTurn && img.isConnected, false, img)
      .then(url => { if (url && img.isConnected) img.src = url; })
      .catch(() => { /* 못 받은 그림은 빈 칸으로 둔다(제목·회사·쪽은 그대로 보인다) */ });
  }
  /* 화면에 가까이 왔을 때만 그림을 받는다. */
  function watch(img, path, turn) {
    if (!path) return;
    /* 오래된 브라우저: 카드가 화면에 붙은 다음(바로 뒤)에 받는다. */
    if (!('IntersectionObserver' in window)) { Promise.resolve().then(() => fill(img, path, turn)); return; }
    if (!watcher) watcher = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      watcher.unobserve(entry.target);
      fill(entry.target, entry.target.dataset.path, Number(entry.target.dataset.turn));
    }), { rootMargin: '400px 0px' });
    img.dataset.path = path; img.dataset.turn = turn;
    watcher.observe(img);
  }

  /* 목록 받기 */
  function load() {
    const host = byId('cmp-list'), mine = ++epoch;
    data = null; found = []; drawn = 0;
    host.setAttribute('aria-busy', 'true');
    setText('cmp-month', ''); setText('cmp-count', ''); setText('cmp-source', ''); setText('cmp-same', '');
    message(host, use.loading);
    use.problem('');
    loading = (async () => {
      try {
        const sb = await window.paClient();
        const res = await sb.storage.from(use.bucket).download(use.index);
        if (res.error || !res.data) throw res.error || new Error('no data');
        const blob = res.data;
        const base=JSON.parse(await blob.text());
        let selection=base.selection;
        if(!selection){
          const selected=await sb.storage.from(use.bucket).download('selection.json');
          if(selected.error||!selected.data)throw Error('비교표 선정 목록을 읽을 수 없습니다.');
          selection=JSON.parse(await selected.data.text());
        }
        const issue=window.paMonthly?.editorial?await window.paMonthly.editorial(sb):{};
        const raw=screen(base,selection,issue);
        const pages=use.prepare(raw);
        if(pages.length && window.paMonthly?.editorial){
          try{
            const file=await Promise.race([sb.storage.from(use.bucket).download('finder01.json'),new Promise(resolve=>setTimeout(()=>resolve(null),4500))]);
            if(file?.data&&!file.error){
              const source=JSON.parse(await file.data.text()),originals=new Map(base.pages.map(p=>[p.id,p]));
              for(const p of pages){
                const entry=finderRow(originals.get(p.id),source);
                if(!entry)continue;
                p.purposes=entry.tags;p.tokens=entry.words.map(norm);
                if(entry.title&&typeof entry.title==='string'){p.head=entry.title;p.n.head=norm(p.head);}

              }
            }
          }catch(_){/* 검색 자료가 없어도 원문 유지 */}
        }
        if (mine !== epoch) return;
        client = sb;

        data = { pages, byId: new Map(pages.map(page => [page.id, page])), docs: byDoc(pages), tax: taxonomy(raw) };
        setText('cmp-month', use.tag(pages));
        drawPickers(raw);
        run();
      } catch (_) {
        if (mine !== epoch) return;
        data = null;
        if (use.problem(use.failed)) {                          // 안내와 '다시 시도'는 화면 위 한 곳에만 둔다
          message(host, '위의 ‘다시 시도’를 누르면 이 자리에 비교자료를 표시합니다.');
          return;
        }
        setText('cmp-month', '불러오기 실패');
        message(host, use.failed, true);
        const retry = el('button', 'px-btn', '다시 불러오기');
        retry.type = 'button';
        retry.addEventListener('click', load);
        host.append(retry);
      } finally {
        if (mine === epoch) { loading = null; host.setAttribute('aria-busy', 'false'); }
      }
    })();
    return loading;
  }

  /* 찾기 → 결과 그리기 */
  let topMonth='', lastQuery='';
  function resetFilters(keep){
    for(const key of Object.keys(pick))pick[key]='';
    for(const id of ['cmp-co','cmp-bj'])byId(id).selectedIndex=0;
    if(!keep)byId('cmp-q').value='';
    byId('cmp-mixed').checked=keep;byId('cmp-related').checked=keep;byId('cmp-period').value=keep?'all':'';run();showResults();
  }
  function showResults(){
    if(window.matchMedia('(max-width: 700px)').matches){
      byId('cmp-q').blur();(byId('cmp-kinds')&&!byId('cmp-kinds').hidden?byId('cmp-kinds'):byId('cmp-active')).scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
  }
  let searchTimer=null,composing=false;
  function cancelSearch(){clearTimeout(searchTimer);searchTimer=null;}
  function queueSearch(){
    cancelSearch();
    if(composing)return;
    if(!byId('cmp-q').value.trim()){run();return;}
    searchTimer=setTimeout(run,250);
  }
  function run() {
    cancelSearch();
    if (!data) { if (!loading) load(); return; }
    const input = byId('cmp-q'), period = byId('cmp-period').value || '', all = !!period, host = byId('cmp-list');
    const query=norm(input.value);
    if(!query)byId('cmp-related').checked=false;
    const mixed=byId('cmp-mixed').checked, related=byId('cmp-related').checked;
    const exact=data.tax.find(g=>norm(g.group)===query || (query==='치아보험' && g.group==='치아'));
    const month=period==='all'?'':period;
    const available=data.pages.filter(p=>mixed || !p.mixed);
    const pool=month?available.filter(p=>p.month===month):available;
    const active=exact && !related?pool.filter(p=>p.g.includes(exact.group)):pool;
    data.docs=byDoc(pool);
    if(exact && query!==lastQuery){pick.g='';pick.d='';}
    const searchTerm=exact && !related?'':['실비','실비보험','실손보험'].includes(query)?'실손':input.value;
    if(query && query!==lastQuery && pick.g){
      const matches=data.tax.filter(g=>query.includes(norm(g.group)) || g.subs.some(s=>s.n.some(n=>n && (n===query || (query.length>1 && n.includes(query))))));
      if(matches.length && !matches.some(g=>g.group===pick.g))pick.g=pick.d='';
      else if(pick.d && !expand(data.tax,query).has(pick.d))pick.d='';
      if(pick.g && !use.search(pool,searchTerm,all,pick,data.tax).items.length)pick.g=pick.d='';
    }
    if(query!==lastQuery && purposes.includes(pick.kind))pick.kind='';
    lastQuery=query;
    const directSearch=(pages,across,selected=pick)=>{
      const result=use.search(pages,searchTerm,across,selected,data.tax);
      if(!related && searchTerm && data.tax.length){
        result.items=result.items.filter(({page:p})=>result.words.every(word=>
          ['실손','실손의료비','실비','실비보험','실손보험'].includes(word)?/실손|실비보험/.test(p.n.head):
          /^\d+(?:년납|년만기|세만기|\.\d+\.\d+)$/.test(word)&&p.tokens ? (p.tokens.includes(word)||hasTerm(p.n.head,word)):
          word==='임플란트'&&p.tokens?p.tokens.some(k=>k.includes(word))||p.n.head.includes(word):
          shortMatch(p,word)||p.n.head.includes(word)||p.n.kw.some(k=>k.includes(word))||p.d.some(k=>norm(k).includes(word))||
          (word.length>=2&&!['간병','치매','운전자'].includes(word)&&p.tokens?.some(k=>hasTerm(k,word)))||
          (!p.tokens&&data.tax.some(g=>g.subs.some(s=>p.d.includes(s.name)&&s.n.includes(word)&&!['실손','치아','간병','치매','운전자'].includes(word))))||
          (!['실손','간병','치매','운전자'].includes(word)&&p.n.text.includes(word))));
      }
      return result;
    };
    const result=directSearch(active,all,{...pick,kind:''});
    const options=new Map();
    for(const {page} of result.items)for(const k of page.purposes||[page.kind])if(k)options.set(k,(options.get(k)||0)+1);
    if(!options.has(pick.kind))pick.kind='';
    const bar=byId('cmp-kinds');
    if(bar){
      const focus=document.activeElement?.dataset?.kind;
      const labels=['',...purposes,...['인수·한도','회사별 비교'].filter(k=>options.has(k))];
      bar.replaceChildren(...labels.filter(k=>!k||options.has(k)).map(k=>{
        const b=el('button','px-seg-btn',k||'전체');b.type='button';b.dataset.kind=k;
        b.setAttribute('aria-pressed',String(k===pick.kind));return b;
      }));
      bar.hidden=!options.size||!(query||pick.g||pick.d||pick.kind);
      if(focus!==undefined)Array.from(bar.children).find(b=>b.dataset.kind===focus)?.focus({preventScroll:true});
    }
    if(pick.kind)result.items=result.items.filter(({page})=>(page.purposes||[page.kind]).includes(pick.kind));
    words = exact && !related?queryWords(input.value):result.words; found = result.items.map(item => item.page); drawn = 0; listTurn++;
    /* 버튼 옆 쪽 수: 지금 고른 조건(낱말·자료 종류·대리점·보종·지난 달)에서 큰 버튼·세부 담보만 뺀 결과로 센다. */
    counts = new Map();
    if (data.tax.length) for (const item of directSearch(pool,all,{...pick,g:'',d:'',kind:''}).items) {
      for (const name of item.page.g) counts.set('g:' + name, (counts.get('g:' + name) || 0) + 1);
      if (item.page.g.includes(pick.g)) for (const name of item.page.d) counts.set('d:' + name, (counts.get('d:' + name) || 0) + 1);
    }
    syncChips();
    setText('cmp-same','');
    topMonth=newest(available);
    setText('cmp-month','');
    const ranks=new Map(found.map(p=>[p,priority(p,words,pick.kind)]));
    found.sort((a,b)=>b.month.localeCompare(a.month)||Number(a.mixed)-Number(b.mixed)||ranks.get(b)-ranks.get(a));
    const older=found.filter(p=>p.month!==topMonth).length;
    setText('cmp-source',month||!found.length ? '' : topMonth ? `${Number(topMonth.slice(5))}월 ${found.length-older}쪽 · 이전 ${older}쪽` : '');
    const filters=[pick.g,pick.d,pick.co,pick.bj,mixed?'소개형 포함':'',related?'관련 문구 포함':''].filter(Boolean);
    setText('cmp-picked',filters.join(' · '));byId('cmp-reset').hidden=!(filters.length||query||period);
    if (!data.pages.length) { setText('cmp-count', ''); message(host, use.none); return; }
    setText('cmp-count', use.count(input.value, found.length, words.length > 0, all, Object.values(pick).some(Boolean) || data.tax.length > 0));
    const code=suggestCode(input.value.trim());
    const hint=byId('cmp-same');
    if(hint&&code&&pool.some(p=>p.tokens?.includes(code)||hasTerm(p.n.head,code))){
        const alt=el('button','px-btn',code+'로 검색');alt.type='button';
        alt.onclick=()=>{input.value=code;run();showResults();};hint.append(alt);
    }
    if (!found.length) { message(host, '선택한 조건에 맞는 자료가 없습니다.');
      if(period!=='all'){
      const wider=exact&&!related?available.filter(p=>p.g.includes(exact.group)):available;
      const count=directSearch(wider,true).items.length;
      const retry=el('button','px-btn',count?`전체 기간에서 ${count}쪽 보기`:'기간만 전체로 변경');retry.type='button';
      retry.onclick=()=>{byId('cmp-period').value='all';run();showResults();};host.append(retry);
    }else if(query&&!related){const more=el('button','px-btn','관련 문구까지 검색');more.type='button';more.onclick=()=>{byId('cmp-related').checked=true;run();showResults();};host.append(more);}
     return; }
    host.replaceChildren();
    more();
  }
  function more() {
    const host = byId('cmp-list'), turn = listTurn;
    const old = host.querySelector('.px-more');
    if (old) old.remove();
    let take = BATCH;
    if (found.length - drawn - take <= 5) take = found.length - drawn;    // 몇 쪽 안 남으면 한꺼번에
    const cards = found.slice(drawn, drawn + take).map(page => card(page, turn));
    cards.forEach((button,i)=>{
      const at=drawn+i, month=found[at].month;
      if(month!==topMonth && found[at-1]?.month!==month)host.append(el('h3','cmp-previous',month+' 발행 · 현재 판매조건과 다를 수 있습니다.'));
      host.append(button);
    });
    drawn += cards.length;
    if (drawn < found.length) {
      const button = el('button', 'px-more', '나머지 ' + (found.length - drawn) + '쪽 더 보기');
      button.type = 'button';
      button.addEventListener('click', () => { const first = more(); if (first) first.focus({ preventScroll: true }); });
      host.append(button);
    }
    return cards[0];
  }
  function card(page, turn) {
    const button = el('button', 'cmp-card'), img = el('img', 'cmp-thumb'), body = el('span', 'cmp-card-body'), title = el('strong', 'cmp-head');
    button.type = 'button'; button.dataset.id = page.id;
    img.alt = ''; img.decoding = 'async';                     // 제목이 바로 옆에 있어 그림 설명은 비운다
    markParts(page.head, words).forEach(part => title.append(part.hit ? el('mark', '', part.t) : document.createTextNode(part.t)));
    const reason=clue(page,words);
    body.append(title);
    if(reason)body.append(el('strong','cmp-meta','본문에 '+reason+' 포함'));
        body.append(el('span', 'cmp-meta', (page.purposes ? (pick.kind||page.purposes[0])+' · ' : metaKind(page)) + use.meta(page)));
    button.setAttribute('aria-label',page.head+(reason?" · 본문에 "+reason+" 포함":"")+' · '+use.meta(page)+' 원문 열기');
    if (page.kw.length && !page.purposes) {
      const tags = el('span', 'cmp-kw');
      page.kw.slice(0, 4).forEach(word => tags.append(el('span', 'px-badge px-badge--gold', word)));
      body.append(tags);
    }
    if(page.cos.length&&!page.purposes)body.append(el('span','cmp-meta',page.cos.join(' · ')));
    if(page.mixed)body.append(el('strong','cmp-old','상품 소개에 포함된 비교표'));
    if(page.month!==topMonth)body.append(el('strong','cmp-old','이전 자료 · '+page.month));
    button.append(img, body);
    watch(img, page.thumb, turn);
    return button;
  }
  function syncChips() {
    const chips = byId('cmp-chips');
    if (chips) { const now = norm(byId('cmp-q').value); chips.querySelectorAll('button[data-q]').forEach(chip => chip.setAttribute('aria-pressed', String(norm(chip.dataset.q) === now))); }
    const groups = byId('cmp-groups'), subs = byId('cmp-subs'), kinds = byId('cmp-kinds');
    if (groups) groups.querySelectorAll('button[data-g]').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.g === pick.g));
      const n = b.querySelector('.cmp-n');
      if (n) n.textContent = (counts.get('g:' + b.dataset.g) || 0) + '쪽';
    });
    if (kinds) kinds.querySelectorAll('button[data-kind]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.kind === pick.kind)));
    if (subs) {
      subs.replaceChildren();
      const group = pick.g && data && data.tax.find(item => item.group === pick.g);
      subs.hidden = !group;
      if (group) {
        const chip = (name, label, count) => {
          const b = el('button', 'px-jump-btn cmp-sub', label); b.type = 'button'; b.dataset.d = name;
          b.setAttribute('aria-pressed', String(pick.d === name));
          if (count) b.append(el('span', 'cmp-n', count));
          return b;
        };
        subs.append(chip('', '전체 ' + group.group, ''), ...group.subs.filter(sub => sub.pages >= 1 && (counts.get('d:' + sub.name) || pick.d === sub.name))
          .map(sub => chip(sub.name, sub.name, counts.get('d:' + sub.name) || 0)));
      }
    }
  }
  /* 큰 버튼·대리점·보종 고르기 칸을 목록에서 만든다(글자만 넣는다). */
  function drawPickers(raw) {
    const groups = byId('cmp-groups');
    if (groups) groups.replaceChildren(...data.tax.filter(group => group.pages > 0).map(group => {
      const b = el('button', 'cmp-group', group.group); b.type = 'button'; b.dataset.g = group.group; b.setAttribute('aria-pressed', 'false');
      b.append(el('span', 'cmp-n', group.pages + '쪽'));
      return b;
    }));
    const fillSelect = (id, first, values) => {
      const box = byId(id); if (!box) return;
      const keep = box.value;
      const option = (value, label) => { const node = el('option', '', label); node.value = value; return node; };
      box.replaceChildren(option('', first), ...values.map(([value, label]) => option(value, label)));
      box.value = values.some(([value]) => value === keep) ? keep : '';
    };
    fillSelect('cmp-period','자료별 최신판',[['all','전체 기간'], ...[...new Set(data.pages.map(p=>p.month))].sort().reverse().map(m=>[m,m+' 발행'])]);
    fillSelect('cmp-co', '전체 자료 출처', [...new Set(data.pages.map(page => page.co))].sort().map(co => [co, co]));
    const bojong = (raw && Array.isArray(raw.bojong) ? raw.bojong : []).filter(item => item && text(item.name) && Number(item.pages) >= 1);
    fillSelect('cmp-bj', '전체 보종', bojong.map(item => [text(item.name), text(item.name)]));
    syncChips();
  }

  /* ── 크게 보기 ─────────────────────────────────────────────────────────────── */
  const isOpen = dialog => !!dialog && (dialog.open || dialog.hasAttribute('open'));
  const sibling = (page, step) => data ? neighbor(data.docs, page, step) : null;
  function openViewer(id, opener) {
    const page = data && data.byId.get(id), dialog = byId('cmp-viewer');
    if (!page || !dialog) return;
    if (!isOpen(dialog)) {
      returnTo = opener || null;
      if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      document.documentElement.classList.add('cmp-lock');
      /* 휴대폰의 '뒤로'가 화면을 떠나지 않고 크게 보기만 닫게 한다. */
      try { window.history.pushState({ cmpViewer: 1 }, ''); pushed = true; } catch (_) { pushed = false; }
      pdfTimer = setInterval(renewPdf, PDF_CHECK);
    }
    paint(page);
    byId('cmp-viewer-title').focus({ preventScroll: true });
  }
  function paint(page) {
    const img = byId('cmp-img'), note = byId('cmp-viewer-note'), body = byId('cmp-viewer-body'), turn = ++viewTurn;
    current = page;
    setText('cmp-viewer-title', use.title(page));
    setText('cmp-viewer-page', page.page + ' / ' + page.pages + '쪽');
    byId('cmp-prev').setAttribute('aria-disabled', String(!sibling(page, -1)));
    byId('cmp-next').setAttribute('aria-disabled', String(!sibling(page, 1)));
    zoom(false);
    body.scrollTop = 0; body.scrollLeft = 0;
    note.hidden = true;
    img.alt = page.co + ' ' + page.doc + ' ' + page.page + '쪽';
    byId('cmp-zoom').setAttribute('aria-label', img.alt + ' 그림 확대');   // 버튼 이름에 어느 쪽인지도 담는다
    clearTimeout(slowTimer); clearTimeout(bigRetry); clearTimeout(pdfRetry);
    late.big = ''; late.pdf = '';
    const big = blobs.get(page.img), small = blobs.get(page.thumb);
    if (big && big.url) img.src = big.url;
    else if (small && small.url) img.src = small.url;          // 큰 그림이 오기 전까지 작은 그림을 먼저 보여 준다
    else {
      img.removeAttribute('src');
      if (page.thumb) blobUrl(page.thumb, 'thumb', () => turn === viewTurn, true, img)
        .then(url => { if (url && turn === viewTurn && !img.getAttribute('src')) { img.src = url; notice(); } }).catch(() => {});
    }
    if (!page.img) { late.big = 'fail'; notice(); }
    else bigImage(page, turn, 0);
    slowTimer = setTimeout(() => {
      if (turn !== viewTurn) return;
      const now = blobs.get(page.img);
      if (page.img && !late.big && !(now && now.url)) late.big = 'slow';
      if (page.pdf && !late.pdf && !pdfUrls.has(page.pdf)) late.pdf = 'slow';
      notice();
    }, MAC_SLOW);
    pdfLink(page, turn);
  }
  function bigImage(page, turn, tries) {
    blobUrl(page.img, 'big', null, true).then(url => {
      if (turn !== viewTurn || !url) return;
      byId('cmp-img').src = url;
      late.big = ''; notice();
      const next = sibling(page, 1);                            // 다음 쪽은 미리 받아 둔다
      if (next && next.img) blobUrl(next.img, 'big', () => turn === viewTurn, false).catch(() => {});
    }).catch(error => {
      if (turn !== viewTurn) return;
      late.big = error && error.final ? 'fail' : 'retry'; notice();
      if (late.big === 'retry') bigRetry = setTimeout(() => { if (turn === viewTurn) bigImage(page, turn, tries + 1); }, retryIn(tries));
    });
  }
  /* 크게 보기 안내 한 줄. 할 말이 없으면 숨긴다. */
  function notice() {
    const note = byId('cmp-viewer-note'), parts = [], small = !!byId('cmp-img').getAttribute('src');
    if (late.big === 'fail') parts.push('그림을 불러오지 못했습니다. 연결 상태를 확인한 뒤 잠시 후 다시 시도해 주세요.');
    else if (late.big) parts.push((small ? '미리보기를 먼저 보여 드립니다. ' : '') + (late.big === 'slow' ? '선명한 그림을 받고 있습니다.' : '연결이 늦어져 선명한 그림을 자동으로 다시 받고 있습니다.'));
    if (late.pdf === 'fail') { if (!late.big) parts.push('원문 PDF를 열지 못했습니다. 잠시 후 다시 시도해 주세요.'); }
    else if (late.pdf) parts.push('원문 PDF는 연결되면 다시 열 수 있습니다.');
    const words = parts.join(' ');
    if (note.textContent !== words) note.textContent = words;    // 같은 말을 되풀이해 읽지 않게 한다
    note.hidden = !words;
  }
  /* 원문 PDF 주소: 1시간짜리를 받아 두고, 받은 지 20분이 넘으면 새로 받는다.
     살아 있는 주소가 있으면 먼저 그것으로 열 수 있게 두고, 죽은 주소는 버튼째 숨긴다. */
  const pdfAge = path => { const hit = pdfUrls.get(path); return hit ? Date.now() - hit.at : Infinity; };
  async function pdfLink(page, turn, tries = 0) {
    clearTimeout(pdfRetry);
    const link = byId('cmp-pdf');
    const put = () => {
      const alive = !!page.pdf && pdfAge(page.pdf) < PDF_ALIVE;
      if (alive) link.href = pdfUrls.get(page.pdf).url + '#page=' + page.page; else link.removeAttribute('href');
      link.hidden = !alive;
    };
    put();
    if (!page.pdf || !client || pdfAge(page.pdf) < PDF_FRESH) return;
    try {
      const mine = epoch;
      let url = '';
      if (MAC) url = text((await (await macGet(client, '/sign?p=' + encodeURIComponent(page.pdf))).json()).url);
      else {
        const res = await client.storage.from(use.bucket).createSignedUrl(page.pdf, PDF_SECONDS);
        if (!res || res.error) return;
        url = text(res.data && res.data.signedUrl);
      }
      if (!/^https:\/\//.test(url) || mine !== epoch) return;
      pdfUrls.set(page.pdf, { url, at: Date.now() });
      if (turn === viewTurn) { put(); late.pdf = ''; notice(); }
    } catch (error) {
      /* 주소를 못 받으면 지금 상태(숨김 또는 살아 있는 주소) 그대로 두고 다시 받는다 */
      if (turn !== viewTurn) return;
      put();
      if (error && error.final) { late.pdf = 'fail'; notice(); return; }
      late.pdf = link.hidden ? 'retry' : ''; notice();
      clearTimeout(pdfRetry);
      pdfRetry = setTimeout(() => { if (turn === viewTurn) pdfLink(page, turn, tries + 1); }, retryIn(tries));
    }
  }
  /* 크게 보기를 오래 열어 두었을 때: 주소가 낡았으면 새로 받아 바꿔 둔다. */
  function renewPdf() {
    if (current && current.pdf && pdfAge(current.pdf) >= PDF_FRESH) pdfLink(current, viewTurn);
  }
  function step(by) {
    const next = current && sibling(current, by);
    if (next) paint(next);
  }
  /* 그림을 누르면 원래 크기로(다시 누르면 화면 맞춤). 누른 자리가 그대로 보이게 움직인다. */
  function zoom(on, event) {
    const button = byId('cmp-zoom'), body = byId('cmp-viewer-body'), img = byId('cmp-img');
    const was = button.getAttribute('aria-pressed') === 'true';
    if (on === was) return;
    let fx = 0.5, fy = 0, px = body.clientWidth / 2, py = 0;
    if (event && event.clientX != null && img.offsetWidth && img.offsetHeight && (event.clientX || event.clientY)) {
      const box = img.getBoundingClientRect(), frame = body.getBoundingClientRect();
      fx = (event.clientX - box.left) / box.width; fy = (event.clientY - box.top) / box.height;
      px = event.clientX - frame.left; py = event.clientY - frame.top;
    }
    button.setAttribute('aria-pressed', String(on));
    body.classList.toggle('is-zoomed', on);
    if (on) { body.scrollLeft = Math.max(0, img.offsetLeft + fx * img.offsetWidth - px); body.scrollTop = Math.max(0, img.offsetTop + fy * img.offsetHeight - py); }
    else { body.scrollLeft = 0; body.scrollTop = Math.max(0, img.offsetTop + fy * img.offsetHeight - py); }
  }
  function closeViewer(fromBack) {
    const dialog = byId('cmp-viewer');
    if (!isOpen(dialog) && !current) return;
    if (typeof dialog.close === 'function' && dialog.open) dialog.close(); else dialog.removeAttribute('open');
    document.documentElement.classList.remove('cmp-lock');
    viewTurn++; current = null;
    clearInterval(pdfTimer); pdfTimer = 0;
    clearTimeout(slowTimer); clearTimeout(bigRetry); clearTimeout(pdfRetry);
    late.big = ''; late.pdf = '';
    /* 닫힌 뒤에는 보던 자료의 이름·그림·주소를 남기지 않는다. */
    setText('cmp-viewer-title', ''); setText('cmp-viewer-page', '');
    byId('cmp-img').removeAttribute('src'); byId('cmp-img').alt = '';
    byId('cmp-zoom').setAttribute('aria-label', '그림 확대');
    byId('cmp-viewer-note').hidden = true; byId('cmp-viewer-note').textContent = '';
    byId('cmp-pdf').hidden = true; byId('cmp-pdf').removeAttribute('href');
    if (pushed) {
      pushed = false;
      const state = window.history.state;
      if (!fromBack && state && state.cmpViewer === 1) { skipPop = true; try { window.history.back(); } catch (_) { skipPop = false; } }
    }
    const back = returnTo && returnTo.isConnected ? returnTo : byId('cmp-q');
    returnTo = null;
    if (back && !byId(use.panel).hidden) back.focus({ preventScroll: true });
  }
  /* 크게 보기가 열려 있는 동안의 글쇠. 초점이 어디 있든 듣도록 문서에 건다(Safari 는 버튼을 눌러도 초점을 주지 않는다). */
  function viewerKeys(event) {
    const dialog = byId('cmp-viewer');
    if (!isOpen(dialog)) return;
    if (event.key === 'Escape') { event.preventDefault(); closeViewer(); return; }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;   // 브라우저의 뒤로·앞으로(Alt/⌘+화살표)는 그대로 둔다
      const body = byId('cmp-viewer-body');
      if (body.scrollWidth > body.clientWidth + 1) return;       // 확대해서 좌우로 넘칠 때는 화면을 움직이게 둔다
      event.preventDefault(); step(event.key === 'ArrowLeft' ? -1 : 1); return;
    }
    if (event.key !== 'Tab') return;
    /* 초점이 크게 보기 밖으로 나가지 않게 처음과 끝을 잇는다. */
    const stops = Array.from(dialog.querySelectorAll('a[href], button')).filter(node => !node.hidden && !node.disabled && node.offsetParent !== null);
    if (!stops.length) { event.preventDefault(); return; }
    const first = stops[0], last = stops[stops.length - 1], now = document.activeElement;
    if (event.shiftKey && (now === first || !stops.includes(now))) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (now === last || !stops.includes(now))) { event.preventDefault(); first.focus(); }
  }

  /* 화면 요소에 한 번만 연결한다. 요소가 없으면 false. */
  function bind() {
    if (bound) return true;
    if (typeof document === 'undefined' || !byId('cmp-list') || !byId('cmp-form') || !byId('cmp-viewer')) return false;
    bound = true;
    byId('cmp-form').addEventListener('submit', event => { event.preventDefault(); run(); showResults(); });
    const field=byId('cmp-q');
    field.addEventListener('compositionstart',()=>{composing=true;cancelSearch();});
    field.addEventListener('compositionend',()=>{composing=false;queueSearch();});
    field.addEventListener('input',event=>{if(!event?.isComposing)queueSearch();});
    for(const id of ['cmp-period','cmp-mixed','cmp-related'])byId(id).addEventListener('change',run);
    const on = (id, type, fn) => { const node = byId(id); if (node) node.addEventListener(type, fn); };
    on('cmp-reset','click',()=>resetFilters(false));
    on('cmp-chips', 'click', event => {
      const chip = event.target.closest('button[data-q]');
      if (!chip) return;
      pick.kind=pick.g=pick.d='';byId('cmp-related').checked=false;
      byId('cmp-q').value = chip.dataset.q;
      run();showResults();
    });
    on('cmp-groups', 'click', event => {
      const b = event.target.closest('button[data-g]');
      if (!b) return;
      if(Array.from(byId('cmp-chips')?.querySelectorAll('button[data-q]')||[]).some(c=>c.dataset.q===byId('cmp-q').value) || data.tax.some(g=>norm(g.group)===norm(byId('cmp-q').value)) || norm(byId('cmp-q').value)==='치아보험')byId('cmp-q').value='';
      pick.kind='';pick.g = pick.g === b.dataset.g ? '' : b.dataset.g; pick.d = '';
      run();
    });
    on('cmp-subs', 'click', event => {
      const b = event.target.closest('button[data-d]');
      if (!b) return;
      pick.d = b.dataset.d;
      run();showResults();
    });
    on('cmp-kinds', 'click', event => {
      const b = event.target.closest('button[data-kind]');
      if (!b) return;
      pick.kind = b.dataset.kind;
      run();showResults();
    });
    on('cmp-co', 'change', () => { pick.co = byId('cmp-co').value; run(); });
    on('cmp-bj', 'change', () => { pick.bj = byId('cmp-bj').value; run(); });
    byId('cmp-list').addEventListener('click', event => {
      const button = event.target.closest('button[data-id]');
      if (button) openViewer(button.dataset.id, button);
    });
    const dialog = byId('cmp-viewer');
    document.addEventListener('keydown', viewerKeys);
    dialog.addEventListener('cancel', event => { event.preventDefault(); closeViewer(); });
    dialog.addEventListener('close', () => { if (!isOpen(dialog)) closeViewer(); });   // 브라우저가 직접 닫았을 때의 뒤처리
    byId('cmp-close').addEventListener('click', () => closeViewer());
    byId('cmp-prev').addEventListener('click', () => step(-1));
    byId('cmp-next').addEventListener('click', () => step(1));
    byId('cmp-zoom').addEventListener('click', event => zoom(byId('cmp-zoom').getAttribute('aria-pressed') !== 'true', event));
    /* 원문 PDF 주소가 이미 죽었으면(1시간 지남) 오류 창을 여는 대신 새 주소부터 받는다. 다시 누르면 열린다. */
    byId('cmp-pdf').addEventListener('click', event => {
      if (current && current.pdf && pdfAge(current.pdf) >= PDF_ALIVE) { event.preventDefault(); renewPdf(); }
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) renewPdf(); });   // 다른 창에 다녀왔을 때
    window.addEventListener('popstate', () => {
      if (skipPop) { skipPop = false; return; }
      if (pushed) closeViewer(true);
    });
    return true;
  }
  /* 탭을 열 때 부른다. */
  function show() {
    if (!bind()) return;
    if (!data && !loading) load();
  }
  /* 로그아웃·계정 바뀜: 받은 자료와 그림을 모두 버린다. */
  function reset() {
    cancelSearch();composing=false;
    epoch++; listTurn++; viewTurn++;
    client = null; data = null; loading = null; found = []; drawn = 0; words = [];
    waiting.splice(0).forEach(job => job.done(''));
    blobs.forEach(entry => { if (entry.url) URL.revokeObjectURL(entry.url); });
    blobs.clear(); pdfUrls.clear();
    if (!bound) return;
    closeViewer();
    byId('cmp-list').replaceChildren();
    byId('cmp-q').value = ''; byId('cmp-period').value = '';byId('cmp-mixed').checked=byId('cmp-related').checked=false;lastQuery='';setText('cmp-picked','');byId('cmp-reset').hidden=true;
    Object.keys(pick).forEach(key => { pick[key] = ''; }); counts = new Map();
    ['cmp-co', 'cmp-bj'].forEach(id => { const box = byId(id); if (box) box.replaceChildren(); });
    ['cmp-groups', 'cmp-subs'].forEach(id => { const box = byId(id); if (box) box.replaceChildren(); });
    setText('cmp-month', ''); setText('cmp-count', ''); setText('cmp-source', ''); setText('cmp-same', '');
    syncChips();
  }

  /* 목록 파일을 바꾼 뒤(setup 의 index) 다시 받는다. 받아 둔 그림은 그대로 쓴다. */
  function reload() {
    if (!bind()) return;
    closeViewer();
    load();
  }

  /* 화면 위 '다시 시도': 이미 받는 중이면 그 요청을 같이 기다린다. */
  function retry() {
    if (!bind()) return Promise.resolve();
    return loading || load();
  }

  window.ProductCompare = { source:async path=>{if(!/^docs\/[0-9a-f]{12}\/p\/\d{3}\.webp$/.test(path))throw Error('원문 경로 오류');return (await macGet(await window.paClient(),'/f/'+path)).blob();}, show, reset, core, setup, reload, retry, refresh: run };
})();