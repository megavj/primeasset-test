/* TASK-ADM 메뉴 권한(2026-11-09). 사이트 메뉴 순서대로 묶은 권한표: 줄마다 쉬운 설명·미리보기, 등급 머리에 볼 수 있는 메뉴 수와
   [이 등급으로 보기], 바뀐 칸 색 표시, 저장 전 '무엇이 바뀌는지' 확인. 휴대폰은 등급을 고르면 메뉴가 켜기/끄기 스위치 목록.
   'AI 질문' 줄은 켜기/끄기와 등급별 하루 질문 횟수를 함께 둔다(서버도 같은 값으로 검사). 저장은 기존 표(grade_permissions·grades)를 그대로 쓴다.
   2026-12-10 화면 개선(이사님 승인 '추천대로 ㄱ'): 칸마다 모양(체크)+글자(열림/닫힘·켜짐/꺼짐), 저장 전 칸·막대 표시,
   줄어드는 변경은 몇 명에게 무엇이 닫히는지 미리 보기(이미 받아 온 권한표·회원 수로만 계산). 표가 넘칠 폭(휴대폰·좁은 화면·등급이 많을 때)에서는
   '등급별 보기' — 모든 등급의 요약은 고르기 칸에 그대로 보이고, 메뉴마다 다른 등급에서 열린 곳도 적는다. 저장 요청·값·시점·확인 절차는 그대로. */
(function () {
  'use strict';
  // TASK-MENU(2026-11-09): 묶음·쉬운 설명·주소·관리자 메모는 DB(메뉴 관리 화면에서 정함)를 그대로 쓴다. 회원 화면(my_menu)과 같은 목록·같은 순서.
  //   예전에 이 파일에 있던 메뉴 이름 사전(묶음·설명)과 주소 바꾸기 규칙은 DB로 옮겼다(작업 폴더 sql/menu02_data.sql).
  const route = r => {
    if (r.kind === 'ai') return { group: 'ai', url: '/members/#home' };
    if (!r.active) return { group: 'hidden', url: r.url || null, why: '숨김으로 설정됨 — 메뉴 관리에서 켤 수 있음' };
    return { group: r.category, url: r.url || null };
  };
  // 선형 아이콘(16px, 글자색). 뜻은 옆 글자·aria-label이 전한다.
  const SVG = 'http://www.w3.org/2000/svg';
  const ICON = { open: 'M9.5 3.5h3v3M12.5 3.5 7.5 8.5M11 9.5v3H3.5V5h3', lock: 'M4.5 7.5h7v5h-7zM6 7.5V5.8a2 2 0 0 1 4 0v1.7' };
  function icon(d) {
    const svg = document.createElementNS(SVG, 'svg'), path = document.createElementNS(SVG, 'path');
    svg.setAttribute('viewBox', '0 0 16 16'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    svg.setAttribute('class', 'adm-gm-icon'); path.setAttribute('d', d); svg.append(path);
    return svg;
  }

  window.PA_ADMIN_MATRIX = function (ctx) {
    const { sb, S, el, button, input, empty, toast, mutate, num, setDirty, filters, go, errorText } = ctx;
    const media = window.matchMedia('(max-width: 800px)');
    const descOf = r => r.description || (r.kind === 'ai' ? '인트라넷 첫 화면 맨 위 질문창' : r.url ? '설명이 비어 있습니다 — 메뉴 관리에서 한 줄 적어 주세요' : '아직 주소가 없는 준비 중 메뉴');
    const editLink = r => r.kind === 'ai' ? null : el('button', { type: 'button', class: 'adm-mx-edit', onclick: () => go('resources', { open: r.id }), 'aria-label': `${r.name} 메뉴 수정(메뉴 관리)` }, '메뉴 수정');
    const memberCount = g => S.members.filter(m => m.grade_id === g.id).length;
    const dot = kind => el('span', { class: 'adm-gm-dot adm-gm-dot--' + kind, 'aria-hidden': 'true' });
    let uid = 0;

    function matrix() {
      const f = filters.matrix;
      // 묶음 순서 = DB 묶음 순서(회원 화면과 같음). 'AI 질문' 맨 위, 숨김 메뉴 맨 아래. 불러올 때마다 다시 계산.
      // 2026-12-10: 묶음 이름을 두 번 쓰지 않음('업무 도구 · 업무 도구' → '업무 도구'). 묶음이 정해지지 않은 메뉴도 표에서 빠지지 않게 따로 모음.
      const WORK = (S.groups || []).filter(g => !g.system).map(g => g.name);
      const GROUPS = [['ai', 'AI 질문', '인트라넷 첫 화면 맨 위 질문창'], ...WORK.map(w => [w, w, '']),
        ['other', '묶음이 정해지지 않은 메뉴', '메뉴 관리에서 묶음을 정해 주세요'], ['hidden', '회원 화면에 안 보이는 메뉴', '숨김 메뉴 — 켜 두어도 회원에게 보이지 않습니다']];
      const known = new Set(GROUPS.map(x => x[0]));
      const want = new Set(S.perms), limits = new Map(S.grades.map(g => [g.id, Number(g.ask_daily_limit ?? 20)]));
      // 묶음 안 순서는 회원 메뉴(my_menu: 묶음 순서·순서·이름)와 같게 — 글자 코드 순으로 비교한다.
      const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
      const rows = S.resources.map(r => { const x = { r, ...route(r) }; if (!known.has(x.group)) x.group = 'other'; return x; })
        .sort((a, b) => GROUPS.findIndex(x => x[0] === a.group) - GROUPS.findIndex(x => x[0] === b.group) || cmp(String(a.r.category), String(b.r.category)) || (a.r.sort || 0) - (b.r.sort || 0) || cmp(String(a.r.name), String(b.r.name)) || a.r.id - b.r.id);
      const key = (g, r) => g.id + ':' + r.id;
      const visible = row => row.group !== 'hidden';
      const ai = rows.find(x => x.group === 'ai');
      const diff = () => {
        const add = [...want].filter(k => !S.perms.has(k)), del = [...S.perms].filter(k => !want.has(k));
        const lim = S.grades.filter(g => limits.get(g.id) !== Number(g.ask_daily_limit ?? 20)).map(g => [g.id, limits.get(g.id)]);
        return { add, del, limits: lim, count: add.length + del.length + lim.length };
      };
      // 회원 관리 탭과 같은 말: '볼 수 있는 메뉴 N개 / M개 · AI 질문 하루 N회(꺼짐)'. 메뉴 수에는 AI 질문·숨김 메뉴를 넣지 않는다.
      const tools = rows.filter(x => visible(x) && x.group !== 'ai');
      const seeCount = g => tools.filter(x => want.has(key(g, x.r))).length;
      const times = v => Number.isInteger(v) ? `하루 ${num(v)}회` : '하루 ?회';
      const aiNow = g => !ai ? null : want.has(key(g, ai.r)) ? times(limits.get(g.id)) : '꺼짐';
      const scopeText = g => `볼 수 있는 메뉴 ${num(seeCount(g))}개 / ${num(tools.length)}개` + (ai ? ` · AI 질문 ${aiNow(g)}` : '');
      const counters = new Map(), cells = new Map(), limitInputs = new Map(), pickers = new Map();
      const shown = () => {
        const q = (f.q || '').toLocaleLowerCase('ko-KR').replace(/\s/g, '');
        return rows.filter(x => (!f.group || x.group === f.group) && (!q || [x.r.name, descOf(x.r), x.r.admin_memo, GROUPS.find(g => g[0] === x.group)?.[1]].join(' ').toLocaleLowerCase('ko-KR').replace(/\s/g, '').includes(q)));
      };
      // 등급마다 저장하면 달라지는 것(이미 받아 온 권한표로만 계산, 서버 요청 없음)
      function changesOf(g, d) {
        const mine = k => k.split(':')[0] === String(g.id);
        const name = k => rows.find(x => String(x.r.id) === k.split(':')[1]);
        const opened = d.add.filter(mine).map(name).filter(Boolean), closed = d.del.filter(mine).map(name).filter(Boolean);
        const aiWas = !!ai && S.perms.has(key(g, ai.r)), aiIs = !!ai && want.has(key(g, ai.r));
        const limWas = Number(g.ask_daily_limit ?? 20), limIs = limits.get(g.id), limChanged = limIs !== limWas;
        const aiBefore = aiWas ? times(limWas) : '꺼짐', aiAfter = aiIs ? times(limIs) : '꺼짐';
        const lostTools = closed.filter(x => x.group !== 'ai' && x.group !== 'hidden');
        const aiDown = aiWas && (!aiIs || (Number.isInteger(limIs) && limIs < limWas));
        const down = lostTools.length > 0 || aiDown;
        const count = d.add.filter(mine).length + d.del.filter(mine).length + (limChanged ? 1 : 0);
        return { g, members: memberCount(g), opened: opened.filter(x => x.group !== 'ai'), closed: closed.filter(x => x.group !== 'ai'), lostTools,
          aiBefore, aiAfter, aiChanged: aiBefore !== aiAfter, aiDown, limOnly: limChanged && !aiWas && !aiIs ? [limWas, limIs] : null, down, count };
      }
      const changedGrades = d => S.grades.map(g => changesOf(g, d)).filter(c => c.count > 0);
      const names = list => list.map(x => x.r.name + (x.group === 'hidden' ? '(지금은 숨김 메뉴)' : '')).join(', ');
      // 받침에 맞춘 조사(작성글모음을 · 상담코치를)
      const eul = word => { const c = String(word || '').trim().slice(-1).charCodeAt(0) - 0xac00; return c >= 0 && c < 11172 ? (c % 28 ? '을' : '를') : '을(를)'; };
      const warnText = c => [c.lostTools.length ? `회원 ${num(c.members)}명이 ${names(c.lostTools)}${eul(c.lostTools.at(-1).r.name)} 더 이상 볼 수 없습니다.` : '',
        c.aiDown ? (c.aiAfter === '꺼짐' ? `회원 ${num(c.members)}명이 AI 질문을 더 이상 쓸 수 없습니다.` : `회원 ${num(c.members)}명의 AI 질문이 ${c.aiBefore}에서 ${c.aiAfter}로 줄어듭니다.`) : ''].filter(Boolean).join(' ');

      // 저장 전 막대(기존 저장 방식 그대로: 모아 두었다가 [바뀐 내용 확인 후 저장] → 확인 창 → 저장)
      const bar = el('div', { class: 'adm-mx-savebar adm-gm-savebar', role: 'region', 'aria-label': '바뀐 내용 저장', hidden: '' });
      const barText = el('p', { class: 'adm-mx-savebar-text', role: 'status' });
      const barMore = el('p', { class: 'adm-gm-savebar-more' });
      const saveBtn = button('바뀐 내용 확인 후 저장', () => confirmSave(), 'primary');
      const undoBtn = button('모두 되돌리기', () => { want.clear(); S.perms.forEach(k => want.add(k)); S.grades.forEach(g => limits.set(g.id, Number(g.ask_daily_limit ?? 20))); draw(); sync(); });
      bar.append(el('div', { class: 'adm-gm-savebar-text' }, el('p', { class: 'adm-gm-savebar-title' }, dot('wait'), barText), barMore), el('div', { class: 'adm-actions' }, undoBtn, saveBtn));
      function sync() {
        const d = diff();
        setDirty(d.count > 0);
        bar.hidden = !d.count;
        // 처리 결과 알림(화면 아래 고정)이 저장 막대를 가리지 않게 막대 높이를 알려 둔다(모양만, 이 화면에서만 씀)
        requestAnimationFrame(() => document.documentElement.style.setProperty('--gm-savebar-h', (bar.isConnected && !bar.hidden ? Math.round(bar.getBoundingClientRect().height) : 0) + 'px'));
        barText.textContent = d.count ? `저장하지 않은 변경 ${num(d.count)}곳` : '';
        const touched = d.count ? changedGrades(d) : [];
        const down = touched.filter(c => c.down && c.members > 0);
        barMore.className = 'adm-gm-savebar-more' + (down.length ? ' is-down' : '');
        // 등급 이름 뒤에 인원(일반 회원(6명)) — '일반 회원 회원 6명'처럼 말이 겹치지 않게
        barMore.textContent = !d.count ? '' : `바뀌는 등급: ${touched.map(c => `${c.g.name}(${num(c.members)}명)`).join(' · ')}. `
          + (down.length ? `${down.map(c => `${c.g.name}(${num(c.members)}명)`).join(' · ')}은 볼 수 있는 범위가 줄어듭니다. ` : '') + '저장해야 회원 화면에 적용됩니다.';
        S.grades.forEach(g => {
          const c = counters.get(g.id); if (c) c.forEach(node => { node.textContent = node.dataset.short ? `메뉴 ${num(seeCount(g))}/${num(tools.length)}개` : scopeText(g); });
          const p = pickers.get(g.id); if (p) {
            const n = d.count ? changesOf(g, d).count : 0;
            p.menus.textContent = `메뉴 ${num(seeCount(g))}/${num(tools.length)}개`; if (p.ai) p.ai.textContent = `AI ${aiNow(g)}`;
            p.changed.hidden = !n; p.changed.textContent = n ? `저장 전 ${num(n)}곳` : '';
          }
        });
        cells.forEach((nodes, k) => {
          const on = want.has(k), changed = on !== S.perms.has(k);
          nodes.forEach(n => {
            n.classList.toggle('is-changed', changed); n.classList.toggle('is-on', on);
            const state = n.querySelector('.adm-gm-state'); if (state) state.textContent = state.dataset.ai ? (on ? '켜짐' : '꺼짐') : (on ? '열림' : '닫힘');
            const tag = n.querySelector('.adm-mx-changed'), box = n.querySelector('input[type="checkbox"]');
            if (tag) tag.hidden = !changed;
            if (box && tag) { if (changed) box.setAttribute('aria-describedby', tag.id); else box.removeAttribute('aria-describedby'); }
          });
        });
        limitInputs.forEach((nodes, gid) => {
          const g = S.grades.find(x => x.id === gid), on = ai && want.has(gid + ':' + ai.r.id), v = limits.get(gid);
          const bad = !(Number.isInteger(v) && v >= 1 && v <= 1000);
          nodes.forEach(n => {
            n.input.disabled = !on; n.wrap.classList.toggle('is-changed', v !== Number(g.ask_daily_limit ?? 20));
            n.wrap.classList.toggle('is-invalid', !!on && bad);
            if (on && bad) n.input.setAttribute('aria-invalid', 'true'); else n.input.removeAttribute('aria-invalid');
          });
        });
      }
      const remember = (map, k, node) => { if (!map.has(k)) map.set(k, []); map.get(k).push(node); };
      const toggle = (g, row, on) => { const k = key(g, row.r); if (on) want.add(k); else want.delete(k); sync(); };
      const previewLink = row => row.url ? el('a', { class: 'adm-mx-preview', href: row.url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${row.r.name} 열어 보기 (새 창)` }, '열어 보기', icon(ICON.open)) : el('span', { class: 'adm-mx-nourl' }, '주소 없음');
      // 칸 하나(등급 × 메뉴): 체크(모양) + '열림/닫힘'(글자) + 저장 전 표시. 이름은 '등급 · 메뉴 볼 수 있음'(표·등급별 보기 같음)
      function toggleParts(g, row) {
        const k = key(g, row.r), on = want.has(k), isAi = row.group === 'ai';
        const box = el('input', { type: 'checkbox', checked: on, 'aria-label': `${g.name} · ${row.r.name} 볼 수 있음`, onchange: e => toggle(g, row, e.target.checked) });
        const state = el('span', { class: 'adm-gm-state', 'aria-hidden': 'true', 'data-ai': isAi ? '1' : null }, isAi ? (on ? '켜짐' : '꺼짐') : (on ? '열림' : '닫힘'));
        const tag = el('span', { class: 'adm-mx-changed', id: 'adm-gm-chg-' + (++uid), hidden: '' }, '저장 전');
        return { k, on, label: el('label', { class: 'adm-mx-check adm-gm-toggle' }, box, state), tag };
      }
      function limitField(g) {
        const box = input(`${g.name} AI 하루 질문 횟수`, String(limits.get(g.id)), { type: 'number', min: '1', max: '1000', step: '1', inputmode: 'numeric', class: 'adm-input adm-mx-limit-input' });
        box.removeAttribute('data-draft');
        box.addEventListener('input', () => { const v = Number(box.value); limits.set(g.id, Number.isInteger(v) ? v : box.value); sync(); });
        const wrap = el('label', { class: 'adm-mx-limit' }, el('span', { class: 'adm-gm-unit' }, '하루'), box, el('span', {}, '회'));
        remember(limitInputs, g.id, { input: box, wrap });
        return wrap;
      }
      // 메뉴 이름 줄에 [열어 보기]·[메뉴 수정], 아래에 설명·메모(접지 않고 늘 보임)
      const aiDesc = r => [r.description && r.description !== GROUPS[0][2] ? r.description : '', '켜면 회원 첫 화면에 질문창이 보이고, 칸 아래 숫자만큼 하루에 질문할 수 있습니다.'].filter(Boolean).join(' · ');
      const menuText = (row, extra) => el('div', { class: 'adm-gm-menu' },
        el('div', { class: 'adm-gm-menu-top' }, el('strong', { class: 'adm-gm-menu-name' }, row.r.name), el('span', { class: 'adm-gm-links' }, previewLink(row), editLink(row.r))),
        el('p', { class: 'adm-gm-desc' }, row.group === 'ai' ? aiDesc(row.r) : descOf(row.r)),
        row.r.admin_memo ? el('p', { class: 'adm-gm-memo' + (/^⚠/.test(row.r.admin_memo) ? ' is-warn' : '') }, '메모: ' + row.r.admin_memo) : null,
        row.why ? el('p', { class: 'adm-gm-desc' }, row.why) : null,
        extra || null);
      const memberNote = el('p', { class: 'adm-note adm-gm-count', role: 'status' });

      // 넓은 화면: 표(줄 = 메뉴, 칸 = 등급). 표는 화면 폭 안에 들어가게 칸 너비를 나눈다(넘칠 폭이면 등급별 보기).
      function desktop(list) {
        const grades = S.grades.filter(g => !f.grade || String(g.id) === String(f.grade));
        const head = el('tr', {}, el('th', { scope: 'col', class: 'adm-mx-corner' }, el('span', {}, '메뉴'), el('small', {}, '열림 = 그 등급 회원이 볼 수 있음')),
          ...grades.map(g => {
            const count = el('span', { class: 'adm-mx-count', 'data-short': '1' });
            remember(counters, g.id, count);
            return el('th', { scope: 'col' }, el('div', { class: 'adm-mx-head' }, el('strong', {}, g.name), el('span', {}, `회원 ${num(memberCount(g))}명`), count,
              button('미리 보기', () => previewGrade(g), 'secondary', { class: 'adm-button adm-button--secondary adm-gm-textbtn adm-gm-preview', 'aria-label': `${g.name} 등급 회원에게 보이는 화면 미리 보기` })));
          }));
        const body = [];
        GROUPS.forEach(([gk, title, sub]) => {
          const items = list.filter(x => x.group === gk);
          if (!items.length) return;
          body.push(el('tr', { class: 'adm-mx-group' + (gk === 'hidden' ? ' is-hidden-group' : '') }, el('th', { scope: 'rowgroup', colspan: String(grades.length + 1) }, el('span', {}, title), el('small', {}, ` · ${items.length}개` + (sub ? ` · ${sub}` : '')))));
          items.forEach(row => body.push(el('tr', { class: gk === 'hidden' ? 'is-muted' : '' },
            el('th', { scope: 'row' }, menuText(row)),
            ...grades.map(g => {
              const t = toggleParts(g, row);
              const td = el('td', { class: 'adm-mx-cell' + (t.on ? ' is-on' : '') }, t.label, row.group === 'ai' ? limitField(g) : null, t.tag);
              remember(cells, t.k, td);
              return td;
            }))));
        });
        return el('div', { class: 'adm-gm-tablewrap' },
          el('table', { class: 'adm-gm-table' + (grades.length >= 8 ? ' is-many' : '') }, el('caption', { class: 'sr' }, `등급별 메뉴 권한표 · 등급 ${grades.length}개, 메뉴 ${list.length}개`),
            el('colgroup', {}, el('col', { class: 'adm-gm-namecol' }), ...grades.map(() => el('col', {}))), el('thead', {}, head), el('tbody', {}, ...body)));
      }

      // 좁은 화면: 등급 고르기(모든 등급의 회원 수·볼 수 있는 메뉴·AI 질문이 늘 보임) → 그 등급의 메뉴 목록
      const picker = el('div', { class: 'adm-gm-picker', role: 'group', 'aria-label': '등급 고르기' });
      function stackedView(list) {
        const pick = String(f.grade || f.pick || '');
        const g = S.grades.find(x => String(x.id) === pick) || S.grades[0];
        picker.replaceChildren(...S.grades.map(x => {
          // '메뉴 16/24개 · AI 하루 10회' — 줄이 바뀌어도 'AI 하루 10회'는 한 덩어리로
          const menus = el('span', { class: 'adm-gm-nowrap' }), aiPart = ai ? el('span', { class: 'adm-gm-nowrap' }) : null;
          const scope = el('span', { class: 'adm-gm-pick-meta' }, menus, aiPart ? ' · ' : null, aiPart), changed = el('span', { class: 'adm-gm-pick-changed', hidden: '' });
          pickers.set(x.id, { menus, ai: aiPart, changed });
          // 칸 사이 빈칸(' ')은 화면낭독에서 '설계사 회원 38명 …'처럼 띄어 읽게 한다(화면에는 줄로 나뉨)
          return button([el('span', { class: 'adm-gm-pick-name' }, x.name), ' ', el('span', { class: 'adm-gm-pick-meta' }, `회원 ${num(memberCount(x))}명`), ' ', scope, ' ', changed], () => {
            f.pick = String(x.id); f.grade = ''; draw(); picker.querySelector('[aria-pressed="true"]')?.focus();
          }, 'secondary', { 'aria-pressed': String(x === g), class: 'adm-gm-pick' });
        }));
        const count = el('span', { class: 'adm-mx-count' }); remember(counters, g.id, count);
        const others = S.grades.filter(o => o.id !== g.id);
        const elsewhere = row => {
          if (!others.length) return null;
          if (row.group === 'ai') return el('p', { class: 'adm-gm-others' }, '다른 등급: ' + others.map(o => `${o.name} ${aiNow(o)}`).join(' · '));
          const open = others.filter(o => want.has(key(o, row.r)));
          return el('p', { class: 'adm-gm-others' }, open.length ? `다른 등급 ${num(others.length)}개 중 ${num(open.length)}개 열림: ${open.map(o => o.name).join(', ')}` : `다른 등급 ${num(others.length)}개 모두 닫힘`);
        };
        const sections = GROUPS.map(([gk, title, sub]) => {
          const items = list.filter(x => x.group === gk);
          if (!items.length) return null;
          const listNode = el('ul', { class: 'adm-mx-list' }, ...items.map(row => {
            const t = toggleParts(g, row);
            const li = el('li', { class: 'adm-mx-item adm-mx-cell' + (t.on ? ' is-on' : '') + (gk === 'hidden' ? ' is-muted' : '') },
              el('div', { class: 'adm-mx-item-text' }, menuText(row, elsewhere(row))), t.label, row.group === 'ai' ? limitField(g) : null, t.tag);
            remember(cells, t.k, li);
            return li;
          }));
          const section = el('section', { class: 'adm-mx-section' }, el('h4', {}, title, el('small', {}, ` · ${items.length}개`)), sub ? el('p', { class: 'adm-note' }, sub) : null, listNode);
          return gk === 'hidden' ? el('details', { class: 'adm-mx-hidden' }, el('summary', {}, `${title} ${items.length}개 펼치기`), section) : section;
        });
        return el('div', { class: 'adm-mx-mobile' }, el('div', { class: 'adm-mx-gradehead' },
          el('div', {}, el('h3', {}, `${g.name} 등급`), el('p', { class: 'adm-note' }, `회원 ${num(memberCount(g))}명 · `, count)),
          button('이 등급 회원 화면 미리 보기', () => previewGrade(g), 'secondary', { class: 'adm-button adm-button--secondary adm-gm-textbtn' })), ...sections);
      }

      const emptyState = (title, desc, action, run) => el('div', { class: 'adm-empty adm-gm-empty' }, el('h3', {}, title), el('p', {}, desc), button(action, run, 'secondary'));
      function content(list) {
        if (!S.grades.length) return emptyState('아직 등급이 없습니다', '등급을 먼저 만들어야 메뉴를 열고 닫을 수 있습니다.', '등급 관리로 가기', () => go('grades'));
        if (!rows.length) return emptyState('아직 메뉴가 없습니다', '메뉴 관리에서 메뉴를 추가하면 여기에서 등급마다 열고 닫을 수 있습니다.', '메뉴 관리로 가기', () => go('resources'));
        if (!list.length) return emptyState(f.q ? `'${f.q}'에 맞는 메뉴가 없습니다` : '고른 묶음에 메뉴가 없습니다', '검색어를 줄이거나 조건을 지워 보세요.', '조건 지우고 모든 메뉴 보기', () => resetBtn.click());
        return stacked ? stackedView(list) : desktop(list);
      }
      const body = el('div', { class: 'adm-mx-body' });
      // 표가 화면 폭 안에 들어가는지(메뉴 칸 + 등급 칸 × 72px). 휴대폰(800px 이하)은 늘 등급별 보기.
      let stacked = media.matches, measured = 0, frame = 0;
      const shownGrades = () => S.grades.filter(g => !f.grade || String(g.id) === String(f.grade)).length;
      const tableFits = width => width >= (shownGrades() >= 8 ? 200 : 220) + shownGrades() * 72;
      function draw() {
        counters.clear(); cells.clear(); limitInputs.clear(); pickers.clear();
        stacked = media.matches || (measured > 0 && !tableFits(measured));
        const nav = document.querySelector('.g-nav'), navStyle = nav && getComputedStyle(nav);
        body.style.setProperty('--gm-top', (navStyle && navStyle.position === 'sticky' ? Math.round(nav.getBoundingClientRect().height + (parseFloat(navStyle.top) || 0)) : 0) + 'px');
        const list = shown();
        body.replaceChildren(content(list));
        picker.hidden = !stacked || !S.grades.length || !rows.length;
        // 등급이나 메뉴가 하나도 없으면 쓸 수 없는 찾기 칸·개수 줄을 숨기고 빈 상태 안내와 다음 행동만
        toolbar.hidden = memberNote.hidden = !S.grades.length || !rows.length;
        gradeField.hidden = stacked;
        gradeSelect.value = f.grade || '';
        resetBtn.hidden = !f.q && !f.group && (stacked || !f.grade);
        memberNote.textContent = `메뉴 ${num(rows.length)}개 중 ${num(list.length)}개 표시 · 회원 화면에 보이는 메뉴 ${num(rows.filter(visible).length)}개 · 숨김 ${num(rows.length - rows.filter(visible).length)}개`;
        sync();
      }
      const fit = typeof ResizeObserver === 'function' ? new ResizeObserver(() => {
        if (!body.isConnected) return;
        const w = Math.round(body.getBoundingClientRect().width);
        if (!w || w === measured) return;
        measured = w;
        if ((media.matches || !tableFits(w)) !== stacked) { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => { if (body.isConnected) draw(); }); }
      }) : null;
      if (fit) fit.observe(body);

      // 저장 전 확인: 등급별로 무엇이 열리고 닫히는지, 몇 명에게 적용되는지
      function summary(d) {
        const name = id => S.resources.find(r => String(r.id) === String(id))?.name || '메뉴';
        return S.grades.map(g => {
          const on = d.add.filter(k => k.split(':')[0] === String(g.id)).map(k => name(k.split(':')[1]));
          const off = d.del.filter(k => k.split(':')[0] === String(g.id)).map(k => name(k.split(':')[1]));
          const lim = d.limits.find(x => x[0] === g.id);
          if (!on.length && !off.length && !lim) return null;
          return { g, on, off, lim };
        }).filter(Boolean);
      }
      function confirmSave() {
        const d = diff();
        if (!d.count) return toast('바뀐 곳이 없습니다.');
        const badLimit = d.limits.find(([, v]) => !Number.isInteger(v) || v < 1 || v > 1000);
        if (badLimit) { toast('AI 하루 질문 횟수는 1~1000 사이 숫자로 적어 주세요.', true); limitInputs.get(badLimit[0])?.[0]?.input.focus(); return; }
        const parts = summary(d);
        const touched = changedGrades(d), people = touched.reduce((n, c) => n + c.members, 0);
        const dialog = el('dialog', { class: 'adm-dialog adm-gm-dialog', 'aria-labelledby': 'adm-mx-confirm-title', 'aria-describedby': 'adm-mx-confirm-desc' });
        const close = () => { dialog.close(); dialog.remove(); saveBtn.focus(); };
        const line = (kind, label, text) => el('li', { class: 'is-' + kind }, dot(kind === 'off' ? 'danger' : kind === 'on' ? 'success' : 'muted'), el('span', {}, el('b', {}, label), text));
        dialog.append(el('h3', { id: 'adm-mx-confirm-title' }, `메뉴 권한 ${num(d.count)}곳을 바꿉니다`),
          el('p', { id: 'adm-mx-confirm-desc' }, `저장하면 아래 등급의 회원 ${num(people)}명에게 바로 적용됩니다.`),
          ...touched.map(c => el('section', { class: 'adm-mx-change' + (c.down ? ' is-down' : '') }, el('h4', {}, `${c.g.name} · 회원 ${num(c.members)}명`),
            el('ul', {}, c.closed.length ? line('off', '닫히는 메뉴: ', names(c.closed)) : null,
              c.opened.length ? line('on', '새로 열리는 메뉴: ', names(c.opened)) : null,
              c.aiChanged ? line(c.aiDown ? 'off' : 'on', 'AI 질문: ', `${c.aiBefore} → ${c.aiAfter}`) : null,
              c.limOnly ? line('same', 'AI 하루 질문 횟수: ', `${num(c.limOnly[0])}회 → ${Number.isInteger(c.limOnly[1]) ? num(c.limOnly[1]) + '회' : '?'} (지금은 AI 질문이 꺼져 있어 회원에게 보이지 않음)`) : null),
            c.down && c.members > 0 ? el('p', { class: 'adm-gm-warn' }, dot('danger'), warnText(c)) : null)),
          el('p', { class: 'adm-note' }, '저장한 뒤 되돌리려면 이 화면에서 다시 바꿔 저장하면 됩니다.'),
          el('div', { class: 'adm-actions adm-dialog-actions' }, button('편집 계속하기', close), button(`${num(d.count)}곳 확인하고 저장`, async () => {
            close(); saveBtn.textContent = '저장하는 중…'; barText.textContent = `${num(d.count)}곳을 저장하는 중입니다…`; // 처리 중엔 실제 동작을 글자로(잠금은 공용 그대로)
            await save(d);
            if (saveBtn.isConnected) { saveBtn.textContent = '바뀐 내용 확인 후 저장'; sync(); }
          }, 'primary')));
        dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
        document.body.append(dialog);
        if (typeof dialog.showModal === 'function') { dialog.showModal(); dialog.querySelector('.adm-dialog-actions button:first-child')?.focus(); }
        else { dialog.remove(); if (window.confirm(parts.map(p => `${p.g.name}: 켬 ${p.on.length} · 끔 ${p.off.length}${p.lim ? ' · 하루 ' + p.lim[1] + '회' : ''}`).join('\n') + '\n저장할까요?')) save(d); }
      }
      // 처리 결과 알림 문구(저장 요청과 무관): 누구에게 몇 곳 / 실패하면 바꾼 칸이 그대로 있다는 것과 다음 행동
      const savedText = d => `메뉴 권한 ${num(d.count)}곳을 저장했습니다. ${changedGrades(d).map(c => `${c.g.name}(${num(c.members)}명)`).join(' · ')}에게 바로 적용됩니다.`;
      const saveError = e => {
        const base = errorText(e);
        if (/연결을 확인/.test(base)) return '연결이 끊겨 메뉴 권한을 저장하지 못했습니다. 바꾼 칸은 화면에 그대로 있으니 인터넷 연결을 확인한 뒤 [바뀐 내용 확인 후 저장]을 다시 눌러 주세요.';
        if (/처리하지 못했습니다/.test(base)) return '메뉴 권한을 저장하지 못했습니다. 바꾼 칸은 화면에 그대로 있습니다. 잠시 뒤 [바뀐 내용 확인 후 저장]을 다시 눌러 주세요.';
        return base;
      };
      async function save(d) {
        let done = 0;
        const ok = await mutate(async () => {
          try {
            for (const k of d.del) { const [g, r] = k.split(':'); const res = await sb.from('grade_permissions').delete().eq('grade_id', +g).eq('resource_id', +r); if (res.error) throw res.error; done++; }
            if (d.add.length) { const res = await sb.from('grade_permissions').insert(d.add.map(k => { const [g, r] = k.split(':'); return { grade_id: +g, resource_id: +r }; })); if (res.error) throw res.error; done += d.add.length; }
            for (const [gid, v] of d.limits) { const res = await sb.from('grades').update({ ask_daily_limit: v }).eq('id', gid); if (res.error) throw res.error; done++; }
            return {};
          } catch (e) { return { error: e }; }
        }, savedText(d), { errorText: saveError });
        if (!ok && done) toast(`${num(d.count)}곳 중 ${num(done)}곳만 저장됐습니다. 위 [새로고침]을 눌러 지금 상태를 확인한 뒤 남은 곳을 다시 저장해 주세요.`, true);
      }

      // 이 등급으로 보기: 그 등급 회원의 인트라넷 첫 화면이 어떻게 보이는지(저장 전 변경 포함)
      function previewGrade(g) {
        const opener = document.activeElement;
        const aiOn = ai && want.has(key(g, ai.r));
        const tools = rows.filter(x => visible(x) && x.group !== 'ai');
        const dialog = el('dialog', { class: 'adm-dialog adm-dialog--wide adm-mx-preview-dialog adm-gm-dialog', 'aria-labelledby': 'adm-mx-preview-title' });
        const close = () => { dialog.close(); dialog.remove(); if (opener?.isConnected) opener.focus(); };
        const unsaved = diff().count > 0;
        const groupsOf = [...WORK, 'other'].filter(w => tools.some(x => x.group === w));
        dialog.append(el('div', { class: 'adm-dialog-head' }, el('h3', { id: 'adm-mx-preview-title' }, `'${g.name}' 등급 회원에게 보이는 화면`), button('닫기', close)),
          el('p', { class: 'adm-note' }, unsaved ? '아직 저장하지 않은 변경도 반영한 미리 보기입니다.' : '지금 저장된 설정 그대로의 미리 보기입니다.', ' 실제 화면은 회원 인트라넷 첫 화면입니다.'),
          el('section', { class: 'adm-mx-pv-ai' + (aiOn ? '' : ' is-locked') }, el('h4', {}, 'AI 질문'),
            aiOn ? el('p', {}, dot('success'), `질문창이 보입니다 · 하루 ${num(limits.get(g.id))}회`) : el('p', {}, icon(ICON.lock), '이 등급은 AI 질문을 쓸 수 없습니다')),
          el('h4', {}, `업무 도구 · 볼 수 있는 메뉴 ${tools.filter(x => want.has(key(g, x.r))).length}개 / ${tools.length}개`),
          ...groupsOf.map(w => {
            const items = tools.filter(x => x.group === w);
            return el('section', { class: 'adm-mx-pv-group' }, el('h5', {}, w === 'other' ? '묶음이 정해지지 않은 메뉴' : w), el('ul', {}, ...items.map(x => {
              const on = want.has(key(g, x.r));
              return el('li', { class: on ? 'is-open' : 'is-locked' }, el('strong', {}, on ? dot('success') : icon(ICON.lock), x.r.name, el('span', { class: 'adm-gm-pv-state' }, on ? ' · 열림' : ' · 닫힘')),
                el('small', {}, on ? descOf(x.r) : '회원 화면에는 잠금 표시와 "관리자가 등급에 따라 열어 드립니다"가 보입니다'));
            })));
          }),
          el('p', { class: 'adm-note' }, '보험위키·보험노트 바로가기는 모든 회원에게 보입니다. 숨김 메뉴는 회원 화면에 나오지 않습니다.'));
        dialog.addEventListener('cancel', e => { e.preventDefault(); close(); });
        document.body.append(dialog);
        if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      }

      const q = input('메뉴 검색', f.q || '', { type: 'search', placeholder: '메뉴 이름이나 설명으로 찾기' });
      q.removeAttribute('data-draft'); q.classList.add('adm-filter');
      q.addEventListener('input', () => { f.q = q.value; draw(); });
      const gradeSelect = el('select', { class: 'adm-input adm-filter', 'aria-label': '표에 보일 등급' }, el('option', { value: '' }, '모든 등급'), ...S.grades.map(g => el('option', { value: String(g.id), selected: String(g.id) === String(f.grade) }, g.name)));
      gradeSelect.addEventListener('change', () => { f.grade = gradeSelect.value; draw(); });
      const gradeField = el('label', { class: 'adm-field' }, el('span', {}, '보일 등급'), gradeSelect);
      const groupSelect = el('select', { class: 'adm-input adm-filter', 'aria-label': '메뉴 묶음' },
        el('option', { value: '' }, '모든 묶음'), ...GROUPS.filter(([id]) => rows.some(row => row.group === id)).map(([id, title]) => el('option', { value: id, selected: f.group === id }, title)));
      if (f.group && !GROUPS.some(([id]) => id === f.group)) f.group = '';
      groupSelect.value = f.group || '';
      groupSelect.addEventListener('change', () => { f.group = groupSelect.value; draw(); });
      const resetBtn = button('조건 지우기', () => { f.q = ''; f.group = ''; f.grade = ''; q.value = ''; groupSelect.value = ''; gradeSelect.value = ''; draw(); q.focus(); }, 'secondary', { class: 'adm-button adm-button--secondary adm-gm-textbtn' });
      const toolbar = el('div', { class: 'adm-toolbar adm-mx-filters' }, el('label', { class: 'adm-field' }, el('span', {}, '메뉴 찾기'), q),
        el('label', { class: 'adm-field' }, el('span', {}, '메뉴 묶음'), groupSelect), gradeField, resetBtn,
        el('div', { class: 'adm-gm-tools' }, button('메뉴 관리', () => go('resources'), 'secondary', { class: 'adm-button adm-button--secondary adm-gm-textbtn' }),
          button('메뉴 추가', () => go('resources', { open: 'new' }), 'secondary', { class: 'adm-button adm-button--secondary adm-gm-textbtn' })));
      const onMedia = () => { if (body.isConnected) draw(); else { media.removeEventListener('change', onMedia); if (fit) fit.disconnect(); } };
      media.addEventListener('change', onMedia);
      draw();
      return el('div', { class: 'adm-stack adm-mx-view adm-gm' },
        el('p', { class: 'adm-gm-lead' }, '칸을 눌러 등급마다 볼 수 있는 메뉴를 열고 닫은 뒤, [바뀐 내용 확인 후 저장]을 눌러야 회원에게 적용됩니다. 관리자는 등급과 관계없이 모든 메뉴를 봅니다.'),
        toolbar, picker, memberNote, body, bar);
    }
    return { matrix };
  };
})();
