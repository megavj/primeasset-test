/* 관리자 운영 설정. 인증·권한 판단과 변경 처리는 admin.js의 공용 컨텍스트를 사용합니다. */
(function () {
  "use strict";

  window.PA_ADMIN_SETTINGS = function (ctx) {
    const { sb, S, el, button, field, input, select, table, empty, toast, mutate, go, fmt, gname, confirmAction, errorText, remember } = ctx;
    const note = (text) => el("p", { class: "adm-note" }, text);
    const actions = (...children) => el("div", { class: "adm-actions" }, ...children);
    const panel = (...children) => el("div", { class: "adm-panel adm-stack" }, ...children);
    const cell = (...children) => el("td", {}, ...children);
    const check = (label, checked) => el("input", { type: "checkbox", "aria-label": label, "data-draft": "true", checked: !!checked });
    const sameId = (a, b) => String(a) === String(b);
    const changedFields = (before, after) => Object.fromEntries(Object.entries(after).filter(([key, value]) => value !== before[key]));
    const unchanged = () => { toast("변경한 내용이 없습니다."); return false; };
    const numberValue = (control) => control.value.trim() !== "" && Number.isSafeInteger(Number(control.value)) ? Number(control.value) : null;
    const nextSort = (rows) => Math.max(0, ...rows.map((row) => Number(row.sort) || 0)) + 10;
    const validUrl = (value) => {
      if (!value) return true;
      if (/^\/(?!\/)/.test(value) && !/[\\\s]/.test(value)) return true;
      try { return ["https:", "http:"].includes(new URL(value).protocol); } catch (_) { return false; }
    };
    const report = (message, control) => { toast(message, true); if (control) control.focus(); return false; };
    const failedRead = (error) => errorText(error) || "불러오지 못했습니다. 잠시 후 다시 시도해 주세요.";
    let reviewId = 0;
    function reviewChanges(title, changes, help) {
      const text = (value) => value === true ? "표시" : value === false ? "숨김" : value == null || value === "" ? "없음" : String(value);
      return new Promise((resolve) => {
        const id = "adm-settings-review-" + (++reviewId);
        const previous = document.activeElement;
        const dialog = el("dialog", { class: "adm-dialog adm-review", "aria-labelledby": id });
        const close = (accepted) => { if (dialog.open) dialog.close(); dialog.remove(); if (previous?.isConnected) previous.focus(); resolve(accepted); };
        dialog.append(el("h3", { id }, title), note(help),
          el("div", { class: "adm-review-list" }, ...changes.map(([label, before, after]) => el("div", { class: "adm-review-row" },
            el("strong", {}, label), el("p", { class: "before" }, el("span", {}, "변경 전 "), text(before)), el("p", { class: "after" }, el("span", {}, "변경 후 "), text(after))))),
          note("저장한 뒤 되돌리려면 변경 전 값을 다시 입력해 저장해 주세요."),
          actions(button("편집 계속하기", () => close(false)), button("확인하고 저장", () => close(true), "primary")));
        dialog.addEventListener("cancel", (event) => { event.preventDefault(); close(false); });
        document.body.append(dialog);
        if (typeof dialog.showModal === "function") { dialog.showModal(); dialog.querySelector("button").focus(); }
        else close(confirmAction(title + "\n\n" + changes.map(([label, before, after]) => `${label}: ${text(before)} → ${text(after)}`).join("\n") + "\n\n저장할까요?"));
      });
    }

    // 2026-12-03 이사님 승인(p28): 직접 쓴 소식 + 보이는 기간(관리자가 고름, 고정 아님) + 날짜에 맞춘 자동 문구 켜기/끄기 + 2주 미리보기
    function notice() {
      const N = window.PANotice;
      const content = input("새 소식 내용", "", { maxlength: "200", placeholder: "회원에게 전할 소식을 200자 이내로 입력하세요.", disabled: true });
      const period = select("보이는 기간", [["0", "오늘까지"], ["3", "3일"], ["7", "1주일"], ["14", "2주일"], ["30", "한 달"], ["date", "날짜 지정"], ["forever", "직접 내릴 때까지"]], "7");
      const untilDate = input("보이는 마지막 날", "", { type: "date", hidden: "" });
      const info = el("p", { class: "adm-note", role: "status" }, "현재 새 소식을 불러오는 중입니다.");
      const count = el("span", { class: "adm-note", "aria-live": "polite" }, "0 / 200자");
      const state = el("p", { class: "adm-notice-state" });
      const autoOn = el("input", { type: "checkbox", "data-draft": "true", checked: true });
      const kindBoxes = (N ? N.KINDS : []).map(([id, name, help]) => ({ id, box: el("input", { type: "checkbox", "data-draft": "true", checked: true }), name, help }));
      const kindList = el("div", { class: "adm-notice-kinds" }, ...kindBoxes.map((k) => el("label", { class: "adm-notice-kind" }, k.box, el("span", {}, el("strong", {}, k.name), el("small", {}, k.help)))));
      const week = el("ol", { class: "adm-notice-week" });
      let loaded = false, saving = false, row = null, original = "";
      const pad = (n) => String(n).padStart(2, "0");
      const today = () => N ? N.ymd(N.kst(new Date())) : new Date().toISOString().slice(0, 10);
      const addDays = (ymd, n) => { const [y, m, d] = ymd.split("-").map(Number); const x = new Date(Date.UTC(y, m - 1, d + n)); return `${x.getUTCFullYear()}-${pad(x.getUTCMonth() + 1)}-${pad(x.getUTCDate())}`; };
      const endOf = (ymd) => new Date(ymd + "T23:59:59+09:00").toISOString();
      const short = (ymd) => { const [, m, d] = ymd.split("-").map(Number); return `${m}/${d}`; };
      function draft() {
        const text = content.value.trim();
        let until = null;
        if (text && period.value === "date") until = untilDate.value ? endOf(untilDate.value) : undefined;
        else if (text && period.value !== "forever") until = endOf(addDays(today(), Number(period.value)));
        const kinds = {};
        kindBoxes.forEach((k) => { if (!k.box.checked) kinds[k.id] = false; });
        return { text, until, auto_on: autoOn.checked, auto_kinds: kinds };
      }
      function render() {
        count.textContent = `${content.value.length} / 200자`;
        untilDate.hidden = period.value !== "date";
        period.disabled = untilDate.disabled = !loaded || saving || !content.value.trim();
        kindBoxes.forEach((k) => { k.box.disabled = !loaded || saving || !autoOn.checked; });
        autoOn.disabled = !loaded || saving;
        save.disabled = !loaded || saving;
        clear.disabled = !loaded || saving || !original;
        if (!loaded || !N) { state.textContent = N ? "" : "자동 문구 파일을 불러오지 못했습니다. 새로고침해 주세요."; return; }
        const d = draft();
        const live = N.current(row || {});
        state.textContent = !live ? "지금 회원 화면에 새 소식 줄이 보이지 않습니다." :
          live.source === "manual" ? `지금 보이는 중: 직접 쓴 소식${row.until ? ` (${short(N.ymd(N.kst(new Date(row.until))))}까지, 그다음은 자동 문구)` : " (직접 내릴 때까지)"}` :
          `지금 보이는 중: 자동 문구 · ${live.label}`;
        const days = N.preview(d.until === undefined ? { ...d, until: null } : d, 14);
        week.replaceChildren(...days.map((x) => el("li", { class: "adm-notice-day" + (x.item ? " is-" + x.item.source : " is-none") },
          el("span", { class: "adm-notice-when" }, `${short(x.date)} (${x.dow})`),
          el("span", { class: "adm-badge" }, x.item ? x.item.label : "안 보임"),
          el("span", { class: "adm-notice-text" }, x.item ? x.item.text : "(자동 문구 꺼짐 — 새 소식 줄이 숨겨집니다)"))));
      }
      const save = button("저장", async () => {
        if (!loaded || saving) return;
        const d = draft();
        const keepUntil = row?.until && period.value === "date" && d.until && Date.parse(d.until) === Date.parse(endOf(N ? N.ymd(N.kst(new Date(row.until))) : String(row.until).slice(0, 10)));
        if (keepUntil) d.until = row.until;
        if (d.text.length > 200) return report("새 소식은 200자 이내로 입력해 주세요.", content);
        if (d.until === undefined) return report("보이는 마지막 날을 골라 주세요.", untilDate);
        if (!keepUntil && d.until && new Date(d.until) < new Date()) return report("보이는 마지막 날이 이미 지났습니다. 오늘이나 그 뒤로 골라 주세요.", untilDate);
        saving = true; content.disabled = true; retry.disabled = true; render();
        try {
          const saved = await mutate(async () => {
            const result = await sb.auth.getUser();
            if (result.error) return { error: result.error };
            if (!result.data || !result.data.user) return { error: new Error("로그인이 만료되었습니다. 다시 로그인해 주세요.") };
            const response = await sb.from("site_notice").update({ ...d, updated_at: new Date().toISOString(), updated_by: result.data.user.email || null }).eq("id", 1).select("id").maybeSingle();
            if (!response.error && !response.data) return { error: new Error("저장할 새 소식 항목을 찾지 못했습니다. 다시 불러온 뒤 확인해 주세요.") };
            return response;
          }, "새 소식 설정을 저장했습니다.", { reload: false });
          if (saved) await read();
        } finally {
          saving = false; content.disabled = !loaded; retry.disabled = false; render();
        }
      }, "primary", { disabled: true });
      const clear = button("직접 쓴 소식 내리기", () => {
        if (!confirmAction("직접 쓴 소식을 내릴까요? 자동 문구가 켜져 있으면 그날의 자동 문구가 대신 보입니다. 변경 기록에 남습니다.")) return;
        content.value = ""; render(); save.click();
      }, "secondary", { disabled: true });
      const retry = button("다시 불러오기", () => { read(); });
      async function read() {
        loaded = false; content.disabled = true; retry.disabled = true; render();
        info.textContent = "현재 새 소식을 불러오는 중입니다.";
        try {
          const { data, error } = await sb.from("site_notice").select("*").eq("id", 1).maybeSingle();
          if (error) throw error;
          if (!data) { info.textContent = "저장할 새 소식 항목이 없습니다. 서버의 기존 새 소식 설정을 확인한 뒤 다시 불러와 주세요."; return; }
          row = data; original = (data.text || "").trim();
          content.value = data.text || "";
          if (!original) period.value = "7";
          else if (!data.until) period.value = "forever";
          else { period.value = "date"; untilDate.value = N ? N.ymd(N.kst(new Date(data.until))) : String(data.until).slice(0, 10); }
          autoOn.checked = data.auto_on !== false;
          kindBoxes.forEach((k) => { k.box.checked = !(data.auto_kinds && data.auto_kinds[k.id] === false); });
          [content, period, untilDate, autoOn, ...kindBoxes.map((k) => k.box)].forEach((c) => remember(c));
          loaded = true;
          info.textContent = data.updated_at ? `마지막 수정 ${fmt(data.updated_at)}${data.updated_by ? " · " + data.updated_by : ""}` : "아직 수정 기록이 없습니다.";
        } catch (error) {
          info.textContent = failedRead(error);
        } finally {
          content.disabled = !loaded || saving; retry.disabled = saving; render();
        }
      }
      [content, period, untilDate, autoOn, ...kindBoxes.map((k) => k.box)].forEach((c) => { c.addEventListener("input", render); c.addEventListener("change", render); });
      const view = el("div", { class: "adm-stack adm-notice" },
        state,
        panel(el("h3", {}, "직접 쓴 소식"),
          field("새 소식 내용", content, "실적 반영·공지처럼 꼭 알릴 소식. 보이는 동안에는 자동 문구 대신 이 소식이 홈 맨 위에 나옵니다."),
          el("div", { class: "adm-notice-period" }, field("보이는 기간", period, "기간이 끝나면 저절로 자동 문구로 바뀝니다. 소식마다 알맞게 고르세요."), untilDate),
          actions(clear, count)),
        panel(el("h3", {}, "자동 문구"),
          el("label", { class: "adm-notice-kind adm-notice-master" }, autoOn, el("span", {}, el("strong", {}, "자동 문구 켜기"), el("small", {}, "직접 쓴 소식이 없을 때 날짜에 맞춰 응원·영업 도움 문구를 보여 줍니다(AI 비용 없음)."))),
          kindList),
        panel(el("h3", {}, "앞으로 2주 미리보기"), note("지금 입력한 내용 기준입니다(저장 전에도 바로 바뀝니다)."), week),
        actions(save, retry), info);
      read();
      return view;
    }

    function admins() {
      const list = S.members.filter((m) => m.is_admin);
      const candidates = S.members.filter((m) => !m.is_admin && m.status === "active");
      const pick = select("추가할 관리자", [["", "회원을 선택하세요"], ...candidates.map((m) => [m.id, `${m.name || "이름 없음"} · ${m.email || "이메일 없음"}`])], "");
      const add = button("관리자 추가", async () => {
        const member = candidates.find((m) => sameId(m.id, pick.value));
        if (!member) return report("추가할 회원을 선택해 주세요.", pick);
        if (!confirmAction(`${member.name || member.email} 회원에게 관리자 권한을 부여할까요? 회원·등급·메뉴 설정을 관리할 수 있습니다.`)) return;
        await mutate(() => sb.from("members").update({ is_admin: true }).eq("id", member.id), "관리자로 지정했습니다.");
      }, "primary", { disabled: !candidates.length });
      pick.disabled = !candidates.length;
      return el("div", { class: "adm-stack" },
        note(`관리자 ${list.length}명`),
        note("관리자 권한은 등급과 별개입니다. 등급을 바꿔도 유지되며, 마지막 관리자 1명은 해제할 수 없습니다."),
        list.length ? table(["이름", "이메일", "등급", "관리"], list.map((m) => el("tr", {},
          cell(m.name || "이름 없음", m.email && m.email === S.profile.email ? el("span", { class: "adm-badge" }, "내 계정") : null), cell(m.email || "—"), cell(gname(m.grade_id)),
          cell(button("관리자 해제", async () => {
            const own = m.email && m.email === S.profile.email;
            if (!confirmAction(`${m.name || m.email} 회원의 관리자 권한을 해제할까요?${own ? " 내 계정의 관리자 화면 접근도 종료됩니다." : ""}`)) return;
            await mutate(() => sb.from("members").update({ is_admin: false }).eq("id", m.id), "관리자 권한을 해제했습니다.");
          }, "danger", { disabled: list.length <= 1, "aria-label": `${m.name || m.email} 관리자 권한 해제` }))
        )), "관리자 목록") : empty("등록된 관리자가 없습니다", "새로고침해 현재 상태를 확인해 주세요."),
        panel(el("h3", {}, "관리자 추가"), field("사용 중인 회원", pick), actions(add),
          candidates.length ? null : note("관리자로 추가할 사용 중인 회원이 없습니다.")));
    }

    // 2026-12-10 '등급 관리' 화면 개선(이사님 승인 '추천대로 ㄱ'): 등급마다 볼 수 있는 메뉴·AI 질문을 이미 받아 온 권한표로 함께 보여 주고,
    //   고친 줄만 '저장 전'으로 표시(그 줄의 [저장]만 녹색으로 채움), 삭제·가입 기본 지정 전에 영향(몇 명·무엇)을 쉬운 말로 보여 준다.
    //   저장 요청(grades insert/update/delete)·저장 값·검사 순서·확인 창(window.confirm·변경 확인 창)은 그대로이고 글자·배치만 바꿨다.
    function grades() {
      const name = input("새 등급 이름", "", { maxlength: "100", placeholder: "예: 수습 설계사" });
      const count = (n) => Number(n || 0).toLocaleString("ko-KR");
      // 받침에 맞춘 조사(설계사로 · 본부장으로 · 설계사(정규)로): 끝의 괄호·숫자 밖 마지막 한글로 고른다
      const ro = (word) => { const last = (String(word || "").match(/[가-힣](?=[^가-힣]*$)/) || [""])[0]; const c = last ? last.charCodeAt(0) - 0xac00 : -1; return c >= 0 ? (c % 28 === 0 || c % 28 === 8 ? "로" : "으로") : "(으)로"; };
      // 메뉴는 회원 화면·메뉴 권한 표와 같은 순서(묶음 순서 → 순서 → 이름)로 적는다
      const groupAt = (name) => { const i = (S.groups || []).filter((x) => !x.system).findIndex((x) => x.name === name); return i < 0 ? 999 : i; };
      const tools = S.resources.filter((r) => r.active && r.kind !== "ai")
        .sort((a, b) => groupAt(a.category) - groupAt(b.category) || (a.sort || 0) - (b.sort || 0) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0) || a.id - b.id);
      const ai = S.resources.find((r) => r.kind === "ai");
      const scopeOf = (g) => ({ open: tools.filter((r) => S.perms.has(g.id + ":" + r.id)),
        aiText: ai && ai.active && S.perms.has(g.id + ":" + ai.id) ? `하루 ${count(g.ask_daily_limit ?? 20)}회` : "꺼짐" });
      const scopeLine = (s) => [el("span", {}, `볼 수 있는 메뉴 ${count(s.open.length)}개 / ${count(tools.length)}개`), el("span", {}, `AI 질문 ${s.aiText}`)];
      const menuList = (s) => s.open.length ? s.open.map((r) => r.name).join(", ") : "없음";
      // 저장하면 몇 번째 자리가 되는지(서버 정렬과 같은 순서: 표시 순서 → 번호)
      const place = (g, sort) => S.grades.map((x) => sameId(x.id, g.id) ? { ...x, sort } : x)
        .sort((a, b) => (Number(a.sort) || 0) - (Number(b.sort) || 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)).findIndex((x) => sameId(x.id, g.id)) + 1;
      const gradeError = (what, hint, kept) => (e) => {
        const base = errorText(e);
        if (/연결을 확인/.test(base)) return `연결이 끊겨 ${what} 못했습니다. 인터넷 연결을 확인한 뒤 다시 눌러 주세요.${kept ? " 입력한 내용은 그대로 있습니다." : ""}`;
        if (/현재 상태에서는/.test(base)) return `${what} 못했습니다. ${hint} 위 [새로고침]을 눌러 지금 상태를 확인해 주세요.`;
        if (/처리하지 못했습니다/.test(base)) return `${what} 못했습니다. 잠시 뒤 다시 시도해 주세요. 계속 안 되면 위 [새로고침]을 누른 뒤 시도해 주세요.`;
        return base;
      };
      // 칸 바로 아래에 이유를 적고 그 칸으로 초점(검사 조건·순서·문구는 그대로)
      const fail = (box, control, message) => { box.textContent = message; box.hidden = false; control.setAttribute("aria-invalid", "true"); control.setAttribute("aria-describedby", box.id); control.focus(); return false; };
      const clear = (box, ...controls) => { box.hidden = true; box.textContent = ""; controls.forEach((c) => { c.removeAttribute("aria-invalid"); if (c.getAttribute("aria-describedby") === box.id) c.removeAttribute("aria-describedby"); }); };
      const current = S.grades.find((x) => x.is_default);
      const rows = S.grades.map((g, index) => {
        const nameInput = input(`${g.name} 등급 이름`, g.name || "", { maxlength: "100" });
        const sortInput = input(`${g.name} 표시 순서`, String(g.sort ?? 0), { type: "number", step: "1", class: "adm-input adm-gm-sort" });
        const original = { name: (g.name || "").trim(), sort: Number(g.sort ?? 0) };
        const memberCount = S.members.filter((m) => sameId(m.grade_id, g.id)).length;
        const scope = scopeOf(g), position = index + 1;
        const id = "adm-gm-g" + String(g.id).replace(/[^A-Za-z0-9_-]/g, "_");
        const status = el("p", { class: "adm-gm-rowstatus", hidden: "" });
        const problem = el("p", { class: "adm-gm-error", id: id + "-error", hidden: "" });
        const why = memberCount > 0 ? `회원 ${count(memberCount)}명이 있어 지울 수 없습니다`
          : g.is_default ? "가입 기본 등급은 다른 등급을 기본으로 지정한 뒤 지울 수 있습니다" : null;
        const saveBtn = button("저장", async () => {
          const value = nameInput.value.trim(), sort = numberValue(sortInput);
          const patch = changedFields(original, { name: value, sort });
          if (!Object.keys(patch).length) return unchanged();
          if ("name" in patch && !value) return fail(problem, nameInput, "등급 이름을 입력해 주세요.");
          if ("sort" in patch && sort === null) return fail(problem, sortInput, "표시 순서는 정수로 입력해 주세요.");
          if ("name" in patch && S.grades.some((other) => !sameId(other.id, g.id) && other.name === value)) return fail(problem, nameInput, "이미 있는 등급 이름입니다.");
          const labels = { name: "등급 이름", sort: "표시 순서" };
          const to = "sort" in patch ? place(g, sort) : position;
          const help = ["name" in patch ? `이 등급 회원 ${count(memberCount)}명에게 등급 이름이 '${original.name}'에서 '${value}'${ro(value)} 바뀌어 보입니다.` : "",
            "sort" in patch ? (to === position ? `표시 순서 숫자만 바뀌고 목록의 자리(${position}번째)는 그대로입니다.` : `등급 목록에서 ${position}번째 → ${to}번째로 옮겨집니다.`) : "",
            "볼 수 있는 메뉴와 AI 질문 횟수는 그대로입니다."].filter(Boolean).join(" ");
          if (!await reviewChanges(`'${original.name}' 등급을 이렇게 바꿉니다`, Object.entries(patch).map(([key, next]) => [labels[key], key === "sort" ? `${original.sort} (${position}번째)` : original[key], key === "sort" ? `${next} (${to}번째)` : next]), help)) return;
          saveBtn.textContent = "저장하는 중…"; // 처리 중엔 실제 동작을 글자로(잠금은 공용 그대로)
          await mutate(() => sb.from("grades").update(patch).eq("id", g.id), "name" in patch ? `'${original.name}' 등급 이름을 '${value}'${ro(value)} 바꿨습니다.` : `'${original.name}' 등급을 ${to}번째로 옮겼습니다.`, { errorText: gradeError("등급 변경을 저장하지", "다른 창에서 먼저 바뀌었을 수 있습니다.", true) });
          if (saveBtn.isConnected) saveBtn.textContent = "저장";
        }, "secondary", { "aria-label": `${g.name} 등급 변경 저장`, class: "adm-button adm-button--secondary adm-gm-save" });
        const undoBtn = button("되돌리기", () => {
          nameInput.value = g.name || ""; sortInput.value = String(g.sort ?? 0);
          [nameInput, sortInput].forEach((c) => c.dispatchEvent(new Event("input", { bubbles: true })));
          nameInput.focus();
        }, "secondary", { hidden: "", "aria-label": `${g.name} 등급 고친 내용 되돌리기`, class: "adm-button adm-button--secondary adm-gm-textbtn" });
        const row = el("tr", { class: "adm-gm-row", "data-grade": String(g.id) });
        // 고친 줄: '저장 전 · 무엇이 어떻게' + 그 줄의 [저장]만 채운 녹색 + [되돌리기]
        const refresh = () => {
          const value = nameInput.value.trim(), sort = numberValue(sortInput);
          const nameChanged = value !== original.name, sortChanged = sort !== original.sort;
          const changed = nameChanged || sortChanged;
          row.classList.toggle("is-dirty", changed);
          saveBtn.className = "adm-button adm-button--" + (changed ? "primary" : "secondary") + " adm-gm-save";
          status.hidden = !changed; undoBtn.hidden = !changed;
          status.textContent = changed ? ["저장 전", nameChanged ? `이름 '${original.name}' → '${value || "(비어 있음)"}'` : "",
            sortChanged ? (sort === null ? "표시 순서 숫자를 확인해 주세요" : `자리 ${position}번째 → ${place(g, sort)}번째`) : ""].filter(Boolean).join(" · ") : "";
          clear(problem, nameInput, sortInput);
        };
        nameInput.addEventListener("input", refresh); sortInput.addEventListener("input", refresh);
        const defaultCell = g.is_default ? el("span", { class: "adm-gm-default" }, el("span", { class: "adm-gm-dot adm-gm-dot--success", "aria-hidden": "true" }), "가입 기본")
          : button("기본으로 지정", async () => {
            if (!confirmAction([`새로 가입하는 회원의 첫 등급을 '${g.name}'${ro(g.name)} 바꿀까요?`, "", `지금 가입 기본: ${current ? current.name : "없음"} → 바꾼 뒤: ${g.name}`,
              `새 회원이 처음 볼 수 있는 메뉴: ${menuList(scope)} (${count(scope.open.length)}개 / ${count(tools.length)}개)`, `AI 질문: ${scope.aiText}`, "", "지금 회원들의 등급은 그대로입니다."].join("\n"))) return;
            const self = row.querySelector(".adm-gm-quiet"); if (self) self.textContent = "지정하는 중…";
            await mutate(() => sb.from("grades").update({ is_default: true }).eq("id", g.id), `이제 새로 가입하는 회원은 '${g.name}' 등급으로 시작합니다.`, { errorText: gradeError("가입 기본 등급을 바꾸지", "다른 창에서 먼저 바뀌었을 수 있습니다.", false) });
            if (self?.isConnected) self.textContent = "기본으로 지정";
          }, "secondary", { "aria-label": `${g.name} 등급을 가입 기본으로 지정`, class: "adm-button adm-button--secondary adm-gm-quiet" });
        const delBtn = button("삭제", async () => {
          if (!confirmAction([`'${g.name}' 등급을 삭제할까요?`, "", `이 등급의 회원: ${count(memberCount)}명`, `지금 볼 수 있는 메뉴: ${menuList(scope)} (${count(scope.open.length)}개 / ${count(tools.length)}개)`,
            `AI 질문: ${scope.aiText}`, "", g.is_default ? "가입 기본 등급입니다. 지우기 전에 다른 등급을 가입 기본으로 지정해 주세요." : null,
            "삭제하면 되돌릴 수 없습니다. 같은 이름으로 다시 만들어도 볼 수 있는 메뉴와 AI 질문 횟수는 처음부터 다시 정해야 합니다."].filter((x) => x !== null).join("\n"))) return;
          delBtn.textContent = "삭제하는 중…";
          await mutate(() => sb.from("grades").delete().eq("id", g.id), `'${g.name}' 등급을 삭제했습니다.`, { errorText: gradeError(`'${g.name}' 등급을 삭제하지`, "가입 기본 등급이거나 회원이 있는 등급은 지울 수 없습니다.", false) });
          if (delBtn.isConnected) delBtn.textContent = "삭제";
        }, "danger", { disabled: memberCount > 0, "aria-label": `${g.name} 등급 삭제`, "aria-describedby": why ? id + "-why" : null, class: "adm-button adm-button--danger adm-gm-delete" });
        row.append(
          cell(el("span", { class: "adm-gm-k", "aria-hidden": "true" }, "순서"), sortInput, el("span", { class: "adm-gm-pos" }, `${position}번째`)),
          cell(el("span", { class: "adm-gm-k", "aria-hidden": "true" }, "등급 이름"), nameInput, status, problem),
          cell(memberCount ? button(`회원 ${count(memberCount)}명`, () => go("members", { grade: String(g.id) }), "secondary", { "aria-label": `${g.name} 등급 회원 ${count(memberCount)}명 보기(회원 관리)`, class: "adm-button adm-button--secondary adm-gm-textbtn adm-gm-members" })
            : el("span", { class: "adm-gm-members" }, "회원 0명")),
          cell(el("p", { class: "adm-gm-scope" }, scopeLine(scope)),
            button("메뉴 권한 바꾸기", () => go("matrix", { q: "", group: "", grade: String(g.id) }), "secondary", { "aria-label": `${g.name} 등급의 볼 수 있는 메뉴·AI 질문 바꾸기(메뉴 권한 화면)`, class: "adm-button adm-button--secondary adm-gm-textbtn" })),
          cell(defaultCell),
          cell(actions(undoBtn, saveBtn, delBtn), why ? el("p", { class: "adm-gm-why", id: id + "-why" }, why) : null));
        return row;
      });
      const addProblem = el("p", { class: "adm-gm-error", id: "adm-gm-add-error", hidden: "" });
      const addBtn = button("등급 추가", async () => {
        const value = name.value.trim();
        if (!value) return fail(addProblem, name, "새 등급 이름을 입력해 주세요.");
        if (S.grades.some((g) => g.name === value)) return fail(addProblem, name, "이미 있는 등급 이름입니다.");
        addBtn.textContent = "추가하는 중…";
        await mutate(() => sb.from("grades").insert({ name: value, sort: nextSort(S.grades) }), `'${value}' 등급을 추가했습니다. 볼 수 있는 메뉴와 AI 질문은 목록의 [메뉴 권한 바꾸기]에서 정해 주세요.`, { errorText: gradeError("등급을 추가하지", "다른 창에서 먼저 바뀌었을 수 있습니다.", true) });
        if (addBtn.isConnected) addBtn.textContent = "등급 추가";
      }, "secondary", { class: "adm-button adm-button--secondary adm-gm-add" });
      name.addEventListener("input", () => { addBtn.className = "adm-button adm-button--" + (name.value.trim() ? "primary" : "secondary") + " adm-gm-add"; clear(addProblem, name); });
      const list = rows.length ? el("div", { class: "adm-gm-gwrap" }, el("table", { class: "adm-gm-gtable" }, el("caption", { class: "sr" }, `회원 등급 ${rows.length}개`),
        el("thead", {}, el("tr", {}, ...["순서", "등급 이름", "회원", "볼 수 있는 메뉴 · AI 질문", "가입 기본", "관리"].map((h) => el("th", { scope: "col" }, h)))), el("tbody", {}, ...rows)))
        : el("div", { class: "adm-empty adm-gm-empty" }, el("h3", {}, "아직 등급이 없습니다"), el("p", {}, "아래 '등급 추가'에서 첫 등급을 만들어 주세요. 등급이 있어야 회원에게 메뉴를 열어 줄 수 있습니다."));
      return el("div", { class: "adm-stack adm-gm adm-gm-grades" },
        el("p", { class: "adm-gm-lead" }, "이름·순서를 고친 줄은 '저장 전'으로 표시되고, 그 줄의 [저장]을 눌러야 적용됩니다. 등급마다 볼 수 있는 메뉴와 AI 질문 횟수는 [메뉴 권한 바꾸기]에서 정합니다. 회원이 있는 등급은 회원 관리에서 다른 등급으로 옮긴 뒤 지울 수 있고, [삭제]는 실수를 막으려고 0.6초 길게 눌러야 실행됩니다."),
        list,
        panel(el("h3", {}, "등급 추가"), field("새 등급 이름", name, "새 등급은 목록 맨 뒤에 붙고, 볼 수 있는 메뉴 없이 만들어집니다. 추가한 뒤 [메뉴 권한 바꾸기]로 열어 주세요."), addProblem,
          actions(addBtn, button("메뉴 권한 화면으로", () => go("matrix"), "secondary", { class: "adm-button adm-button--secondary adm-gm-textbtn" }))));
    }

    function branches() {
      const no = input("추가할 본부 번호", "", { inputmode: "numeric", maxlength: "20", placeholder: "예: 227" });
      const url = input("추가할 본부 주소", "", { placeholder: "https://…", inputmode: "url" });
      const list = S.branches || [];
      return el("div", { class: "adm-stack" },
        note("메인 '함께하는 본부'에는 번호만 표시됩니다. 주소를 비우면 '연결 준비 중'으로 보입니다. 이름·전화번호는 입력하지 않습니다."),
        list.length ? table(["본부", "연결 주소", "표시 순서", "메인 표시", "관리"], list.map((branch) => {
          const link = input(`${branch.no}본부 연결 주소`, branch.url || "", { placeholder: "연결 준비 중", inputmode: "url" });
          const sort = input(`${branch.no}본부 표시 순서`, String(branch.sort ?? 0), { type: "number", step: "1" });
          const visible = check(`${branch.no}본부 메인 표시`, branch.visible);
          const original = { url: (branch.url || "").trim() || null, sort: Number(branch.sort ?? 0), visible: !!branch.visible };
          return el("tr", {}, cell(`${branch.no}본부`), cell(link), cell(sort), cell(field("표시", visible)),
            cell(actions(button("저장", async () => {
              const address = link.value.trim(), order = numberValue(sort);
              const patch = changedFields(original, { url: address || null, sort: order, visible: visible.checked });
              if (!Object.keys(patch).length) return unchanged();
              if ("url" in patch && !validUrl(address)) return report("주소는 https:// 또는 http://로 시작하거나 /로 시작하는 사이트 경로를 입력해 주세요.", link);
              if ("sort" in patch && order === null) return report("표시 순서는 정수로 입력해 주세요.", sort);
              const labels = { url: "연결 주소", sort: "표시 순서", visible: "메인 표시" };
              if (!await reviewChanges(`${branch.no}본부 설정 변경`, Object.entries(patch).map(([key, next]) => [labels[key], original[key], next]), "저장하면 '함께하는 본부' 화면에 바로 적용됩니다.")) return;
              await mutate(() => sb.from("branches").update({ ...patch, updated_at: new Date().toISOString() }).eq("no", branch.no), "본부 설정을 저장했습니다.");
            }, "primary", { "aria-label": `${branch.no}본부 설정 저장` }), button("삭제", async () => {
              if (!confirmAction(`${branch.no}본부를 목록에서 삭제할까요?`)) return;
              await mutate(() => sb.from("branches").delete().eq("no", branch.no), "본부를 삭제했습니다.");
            }, "danger", { "aria-label": `${branch.no}본부 삭제` }))));
        }), "본부 표시 설정") : empty("등록된 본부가 없습니다", "아래에서 본부 번호와 연결 주소를 추가해 주세요."),
        panel(el("h3", {}, "본부 추가"), el("div", { class: "adm-form-grid" }, field("본부 번호", no), field("연결 주소", url, "비워 두면 연결 준비 중으로 표시됩니다.")),
          actions(button("본부 추가", async () => {
            const number = no.value.trim(), address = url.value.trim();
            if (!/^\d+$/.test(number)) return report("본부 번호는 숫자로 입력해 주세요.", no);
            if (list.some((branch) => String(branch.no) === number)) return report("이미 있는 본부입니다. 위 목록에서 수정해 주세요.", no);
            if (!validUrl(address)) return report("올바른 본부 페이지 주소를 입력해 주세요.", url);
            await mutate(() => sb.from("branches").upsert({ no: number, url: address || null, sort: nextSort(list) }), "본부를 추가했습니다.");
          }, "primary"))));
    }

    // TASK-MENU(2026-11-09): 예전 '페이지·도구' 편집 목록은 새 '메뉴 관리'(admin-menus.js)로 바뀌었습니다.

    function audit() {
      const body = el("div", { class: "adm-stack" });
      const count = el("p", { class: "adm-note", role: "status" }, "변경 기록을 불러오는 중입니다.");
      const search = input("변경 기록 검색", "", { type: "search", placeholder: "처리자·대상·변경 내용 검색", "data-draft": "false" });
      const target = select("변경 기록 대상", [["", "모든 대상"], ["members", "회원"], ["grades", "등급"], ["grade_permissions", "메뉴 권한"], ["menu", "메뉴 관리"], ["resources", "메뉴(세부)"], ["menu_groups", "메뉴 묶음"], ["branches", "본부"], ["site_notice", "새 소식"], ["articles", "작성글모음"], ["article_claims", "작성글 보관 기록"]], "");
      target.setAttribute("data-draft", "false");
      // 2026-12-03 이사님 승인: 기간 고르기·더 오래된 기록·사람 이름·쉬운 한 줄 설명·삭제/자동 처리 구분·대상별 보기·CSV
      const period = select("변경 기록 기간", [["7", "최근 7일"], ["30", "최근 30일"], ["90", "최근 90일"], ["all", "전체"]], "30");
      period.setAttribute("data-draft", "false");
      const PAGE_SIZE = 300;
      let records = [], hasMore = false, onlyTarget = null;
      const tableNames = { members: "회원", grades: "등급", grade_permissions: "메뉴 권한", menu: "메뉴 관리", resources: "메뉴(세부)", menu_groups: "메뉴 묶음", branches: "본부", site_notice: "새 소식", articles: "작성글모음", article_claims: "작성글 보관 기록" };
      const actionNames = { insert: "추가", update: "변경", delete: "삭제", reject: "가입 거절", export: "내려받기", mark_uploaded: "올림 표시", unclaim: "보관 취소", sidebar_reorder: "사이드바 순서 변경",
        // TASK-MENU: 메뉴 관리 한 줄 기록
        menu_add: "메뉴 추가", menu_edit: "메뉴 수정", menu_hide: "메뉴 숨김", menu_show: "메뉴 다시 보이기", menu_move: "메뉴 순서 바꿈", menu_delete: "메뉴 삭제(지운 메뉴함)",
        menu_restore: "메뉴 되살림", menu_purge: "지운 메뉴 30일 자동 정리", menu_migrate: "메뉴 목록 정리", group_rename: "묶음 이름 바꿈", group_move: "묶음 순서 바꿈" };
      const fieldNames = { name: "이름", branch: "소속", phone: "연락처", email: "이메일", grade_id: "등급 ID", status: "상태", is_admin: "관리자", memo: "메모", suspend_reason: "정지 사유", suspended_at: "정지 시각", kind: "종류", category: "묶음", description: "설명", url: "주소", active: "사용", sort: "순서", is_default: "가입 기본", no: "본부 번호", visible: "메인 표시", text: "새 소식", grade_permissions: "메뉴 권한", resource_id: "메뉴 ID", ask_daily_limit: "AI 하루 질문 횟수", export_kind: "내려받은 파일", export_count: "인원 수", article_titles: "지운 글", claimed_count: "그중 보관된 글", open_new_tab: "새 창", admin_memo: "관리자 메모", grades: "볼 수 있는 등급", deleted: "상태" };
      const printable = (value) => value == null ? "없음" : Array.isArray(value) ? (value.join(", ") || "없음") : typeof value === "boolean" ? (value ? "켬" : "끔") : typeof value === "object" ? JSON.stringify(value) : String(value);
      const changes = (record) => {
        const detail = record.detail || {}, before = detail.before || {}, after = detail.after || {};
        return [...new Set([...Object.keys(before), ...Object.keys(after)])]
          .filter((key) => !["updated_at", "approved_at", "approved_by"].includes(key) && JSON.stringify(before[key]) !== JSON.stringify(after[key]))
          .map((key) => `${fieldNames[key] || key}: ${printable(before[key])} → ${printable(after[key])}`).concat(detail.note ? [`사유: ${detail.note}`] : []).join("\n") || "상세 변경 내용이 없습니다.";
      };
      const danger = new Set(["delete", "reject", "menu_delete", "menu_purge"]);
      const isAuto = (r) => !r.actor_email || /^auto:|^system|service_role|^timcook/i.test(r.actor_email);
      const memberBy = (key, value) => value ? S.members.find((m) => m[key] && String(m[key]) === String(value)) : null;
      const actorName = (r) => { const e = r.actor_email || "";
        if (!e) return "시스템(자동)"; if (/^auto:/i.test(e)) return "자동 처리 · " + e.slice(5).trim(); if (/^timcook/i.test(e)) return "팀쿡(이사님 지시 작업)"; if (isAuto(r)) return "시스템(자동)";
        const m = memberBy("email", r.actor_email); return m && m.name ? m.name : r.actor_email; };
      const targetLabel = (r) => {
        const d = r.detail || {}, b = d.before || {}, a = d.after || {};
        const who = a.name || b.name || (r.target_table === "members" && memberBy("id", r.target_id)?.name) || a.title || b.title || a.email || b.email || r.target_id || "";
        return `${tableNames[r.target_table] || r.target_table || "—"}${who ? " · " + who : ""}`;
      };
      const show = (key, v) => key === "grade_id" && v ? gname(v) : printable(v);
      const summaryLine = (r) => {
        const d = r.detail || {}, b = d.before || {}, a = d.after || {};
        const keys = [...new Set([...Object.keys(b), ...Object.keys(a)])].filter((k) => !["updated_at", "approved_at", "approved_by", "updated_by", "created_at"].includes(k) && JSON.stringify(b[k]) !== JSON.stringify(a[k]));
        if (r.action !== "update" || !keys.length) return d.note ? `사유: ${d.note}` : "";
        const k = keys[0], name = k === "grade_id" ? "등급" : (fieldNames[k] || k);
        return `${name}: ${show(k, b[k])} → ${show(k, a[k])}` + (keys.length > 1 ? ` 외 ${keys.length - 1}가지` : "");
      };
      const exportCsv = (list) => {
        const q = (v) => { let t = String(v ?? ""); if (/^[\s\u0000-\u001f]*[=+\-@]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; };
        const text = "\ufeff" + [["시각", "처리자", "대상", "작업", "변경 내용"], ...list.map((r) => [fmt(r.at), actorName(r), targetLabel(r), actionNames[r.action] || r.action || "", changes(r)])].map((row) => row.map(q).join(",")).join("\r\n");
        const url = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
        const link = el("a", { href: url, download: `변경기록_${new Date().toISOString().slice(0, 10)}.csv`, hidden: true });
        document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
      };
      const draw = () => {
        const query = search.value.trim().toLocaleLowerCase("ko-KR");
        const shown = records.filter((record) => (!onlyTarget || (record.target_table === onlyTarget.table && String(record.target_id) === String(onlyTarget.id))) && (!target.value || record.target_table === target.value) && (!query || [record.actor_email, actorName(record), targetLabel(record), tableNames[record.target_table] || record.target_table, record.target_id, changes(record)].join(" ").toLocaleLowerCase("ko-KR").includes(query)));
        const pname = { "7": "최근 7일", "30": "최근 30일", "90": "최근 90일", all: "전체 기간" }[period.value];
        count.textContent = `${pname} ${records.length}건${hasMore ? " 이상" : ""} 중 ${shown.length}건 표시` + (onlyTarget ? ` · ${onlyTarget.label}만 보는 중` : "");
        const more = hasMore ? button("더 오래된 기록 300건 더 보기", () => read(true)) : null;
        const csvBtn = shown.length ? button("보이는 기록 CSV로 받기", () => exportCsv(shown)) : null;
        const tools = (more || csvBtn || onlyTarget) ? el("div", { class: "adm-toolbar" }, onlyTarget ? button("모든 대상 다시 보기", () => { onlyTarget = null; draw(); }) : null, more, csvBtn) : null;
        const list = shown.length ? table(["시각", "처리자", "대상", "작업", "변경 내용"], shown.map((record) => {
          const kind = danger.has(record.action) ? "adm-audit--danger" : isAuto(record) ? "adm-audit--auto" : "";
          const label = targetLabel(record), sum = summaryLine(record);
          const targetCell = record.target_id ? button(label, () => { onlyTarget = { table: record.target_table, id: record.target_id, label }; draw(); }, "secondary", { class: "adm-button adm-button--secondary adm-audit-target", title: "이 대상의 기록만 보기" }) : label;
          return el("tr", { class: kind }, cell(fmt(record.at)), cell(actorName(record)), cell(targetCell),
            cell(el("span", { class: "adm-audit-action" }, actionNames[record.action] || record.action || "—")),
            cell(sum ? el("p", { class: "adm-audit-sum" }, sum) : null, el("details", {}, el("summary", {}, "자세히"), el("p", { class: "adm-audit-detail" }, changes(record)))));
        }), "변경 기록") : empty(records.length ? "조건에 맞는 기록이 없습니다" : "이 기간에 변경 기록이 없습니다", records.length ? "검색어나 대상·기간을 바꿔 주세요." : "기간을 늘려 보세요.");
        body.replaceChildren(...[list, tools].filter(Boolean));
      };
      const reload = button("기록 새로고침", () => read());
      async function read(append) {
        reload.disabled = true;
        search.disabled = true;
        target.disabled = true;
        period.disabled = true;
        count.textContent = "변경 기록을 불러오는 중입니다.";
        try {
          let query = sb.from("audit_log").select("*").order("id", { ascending: false }).limit(PAGE_SIZE + 1);
          if (period.value !== "all") query = query.gte("at", new Date(Date.now() - (+period.value) * 86400000).toISOString());
          if (append && records.length) query = query.lt("id", records[records.length - 1].id);
          const { data, error } = await query;
          if (error) throw error;
          const page = data || [];
          hasMore = page.length > PAGE_SIZE;
          records = (append ? records : []).concat(page.slice(0, PAGE_SIZE));
          draw();
        } catch (error) {
          count.textContent = "변경 기록을 불러오지 못했습니다.";
          body.replaceChildren(empty("기록을 확인할 수 없습니다", failedRead(error)), button("다시 시도", () => read()));
        } finally {
          reload.disabled = false;
          search.disabled = false;
          target.disabled = false;
          period.disabled = false;
        }
      }
      search.addEventListener("input", draw);
      target.addEventListener("change", draw);
      period.addEventListener("change", () => read());
      const view = el("div", { class: "adm-stack" }, el("div", { class: "adm-toolbar" }, field("기간", period), field("기록 검색", search), field("변경 대상", target), reload), count,
        el("p", { class: "adm-note" }, "빨간 줄은 삭제·거절, 회색 줄은 자동 처리입니다. 대상 이름을 누르면 그 대상의 기록만 봅니다."), body);
      read();
      return view;
    }

    function backup() {
      // 헤더(등급 이름 포함)와 값 모두 동일하게 처리합니다. 탭·CR/LF·수식 선행 문자는 엑셀 실행을 막습니다.
      const csvCell = (value) => {
        let text = String(value ?? "");
        if (/^[\t\r\n]/.test(text) || /^[\s\u0000-\u001f]*[=+\-@]/.test(text)) text = "'" + text;
        return '"' + text.replace(/"/g, '""') + '"';
      };
      const csv = (headers, rows) => "\ufeff" + [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
      const download = (name, content) => {
        let objectUrl;
        let anchor;
        try {
          objectUrl = URL.createObjectURL(new Blob([content], { type: "text/csv;charset=utf-8" }));
          anchor = el("a", { href: objectUrl, download: name, hidden: true });
          document.body.append(anchor);
          anchor.click();
          toast("CSV 파일 다운로드를 시작했습니다.");
        } catch (_) {
          toast("다운로드를 시작하지 못했습니다. 브라우저의 다운로드 설정을 확인해 주세요.", true);
        } finally {
          if (anchor) anchor.remove();
          if (objectUrl) setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
        }
      };
      const date = new Date().toISOString().slice(0, 10);
      return el("div", { class: "adm-stack" },
        panel(el("h3", {}, "회원 CSV"), note("이름·소속·연락처·이메일·등급·승인 상태와 관리 메모를 내려받습니다. 개인정보가 포함되므로 접근이 제한된 장소에 보관해 주세요."),
          actions(button("회원 CSV 내려받기", () => {
            const columns = ["name", "branch", "phone", "email", "grade", "status", "is_admin", "suspend_reason", "suspended_at", "approved_at", "created_at", "memo"];
            download(`회원_${date}.csv`, csv(columns, S.members.map((member) => columns.map((key) => key === "grade" ? gname(member.grade_id) : member[key]))));
            sb.rpc("log_admin_export", { p_kind: "backup_members_csv", p_count: S.members.length }).then(() => {}, () => {}); // TASK-ADM: 내려받은 기록 남김
          }, "primary"))),
        panel(el("h3", {}, "등급별 메뉴 권한 CSV"), note("전체 페이지·도구와 등급별 메뉴 권한을 내려받습니다. 허용한 항목은 O로 표시됩니다."),
          actions(button("권한표 CSV 내려받기", () => {
            const headers = ["category", "name", ...S.grades.map((grade) => grade.name)];
            const rows = S.resources.map((resource) => [resource.category, resource.name, ...S.grades.map((grade) => S.perms.has(grade.id + ":" + resource.id) ? "O" : "")]);
            download(`권한표_${date}.csv`, csv(headers, rows));
          }))),
        panel(el("h3", {}, "자동 백업 안내"), note("기존 운영 안내: Mac mini가 매일 새벽 회원·등급·권한 전체를 NAS 접근제한 폴더에 암호 파일로 저장하며 30일치를 보관합니다."),
          note("이 화면에는 자동 백업의 최근 실행 결과가 연결되어 있지 않습니다.")));
    }

    return { notice, admins, grades, branches, audit, backup };
  };
})();
