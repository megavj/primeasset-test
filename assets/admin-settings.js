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

    // ── 2026-12-10 '본부 관리'·'관리자 관리' 화면 개선(이사님 승인 '11-5,11-6 ㄱ')의 표시 도구: 글자·배치만 만든다(서버 요청·저장 값 없음). ──
    const baCount = (n) => Number(n || 0).toLocaleString("ko-KR");
    const baDot = (kind) => el("span", { class: "adm-ba-dot adm-ba-dot--" + kind, "aria-hidden": "true" });
    const baKey = (prefix, value) => prefix + String(value).replace(/[^A-Za-z0-9_-]/g, "_");
    // 칸 바로 아래에 이유를 적고 그 칸으로 초점(검사 조건·순서·문구는 그대로, 보여 주는 곳만 알림 → 칸 아래)
    const baFail = (box, control, message) => { box.textContent = message; box.hidden = false; control.setAttribute("aria-invalid", "true"); control.setAttribute("aria-describedby", box.id); control.focus(); return false; };
    const baClear = (box, ...controls) => { box.hidden = true; box.textContent = ""; controls.forEach((c) => { c.removeAttribute("aria-invalid"); if (c.getAttribute("aria-describedby") === box.id) c.removeAttribute("aria-describedby"); }); };
    // 저장이 안 됐을 때: 무엇이 안 됐는지 + 다음에 할 일(판정은 공용 errorText 그대로)
    const baError = (what, hint, kept) => (e) => {
      const base = errorText(e), keep = kept ? " 입력한 내용은 그대로 있습니다." : "";
      if (/연결을 확인/.test(base)) return `연결이 끊겨 ${what} 못했습니다. 인터넷 연결을 확인한 뒤 다시 눌러 주세요.${keep}`;
      if (/현재 상태에서는|이미 등록된/.test(base)) return `${what} 못했습니다. ${hint} 위 [새로고침]을 눌러 지금 상태를 확인해 주세요.`;
      if (/처리하지 못했습니다/.test(base)) return `${what} 못했습니다. 잠시 뒤 다시 시도해 주세요. 계속 안 되면 위 [새로고침]을 누른 뒤 시도해 주세요.${keep}`;
      return base;
    };
    const baHold = (id, what) => el("p", { id, class: "sr" }, `${what}는 실수를 막으려고 마우스나 손가락으로는 0.6초 길게 눌러야 실행됩니다. 키보드로는 바로 실행되고, 실행 전에 확인 창이 뜹니다.`);
    const BA_STATES = { active: ["사용 중", "success"], pending: ["승인 대기", "wait"], suspended: ["정지", "danger"], incomplete: ["정보 미입력", "info"] };
    // 관리자가 이 화면에서 할 수 있는 일(탭 목록 그대로) — 지정·해제 전에 쉬운 말로 보여 준다
    const BA_POWERS = "가입 승인, 회원 등급·이용 정지, 메뉴·메뉴 권한·등급·본부 설정, 새 소식, 작성글 정리, AI 질문·비용 보기, 변경 기록, 회원 CSV(개인정보) 내려받기";

    // 2026-12-10 '관리자 관리' 화면 개선(이사님 승인 '11-5,11-6 ㄱ'): 관리자마다 본부·등급·상태(점+글자)를 한 줄로, 내 계정·마지막 관리자를 글자로 구분하고,
    //   지정·해제 전에 무엇을 할 수 있게/못 하게 되는지 쉬운 말로 보여 준다(이미 받아 온 회원 자료로만).
    //   저장 요청(members.update({is_admin}).eq(id))·대상 목록·확인 창(window.confirm)·해제 단추가 꺼지는 조건(관리자 1명 이하)·검사 문구는 그대로이고 글자·배치·순서만 바꿨다.
    function admins() {
      const list = S.members.filter((m) => m.is_admin);
      const candidates = S.members.filter((m) => !m.is_admin && m.status === "active");
      const who = (m) => m.name || m.email || "이름 없는 회원";
      const mine = (m) => !!(m.email && m.email === S.profile.email);
      const branchOf = (m) => String(m.branch || "").trim() || "본부 없음";
      const stateOf = (m) => BA_STATES[m.status] || [m.status || "상태 없음", "muted"];
      const line = (m) => `${branchOf(m)} · ${gname(m.grade_id)} · ${m.email || "이메일 없음"}`;
      const names = (rows) => rows.slice(0, 4).map(who).join(", ") + (rows.length > 4 ? ` 외 ${baCount(rows.length - 4)}명` : "");
      // 보는 순서: 내 계정 → 사용 중(이름순) → 정지·대기 등(이름순)
      const rank = (m) => mine(m) ? 0 : m.status === "active" ? 1 : 2;
      const shown = list.slice().sort((a, b) => rank(a) - rank(b) || who(a).localeCompare(who(b), "ko-KR"));
      const working = list.filter((m) => m.status === "active");
      const grantText = (m) => [`${who(m)} 님을 관리자로 지정할까요?`, "", line(m), "",
        `지정하면 이 관리자 화면의 모든 일을 할 수 있습니다: ${BA_POWERS}.`,
        "회원의 이름·휴대폰·이메일 같은 개인정보도 보고 내려받을 수 있으니 믿을 수 있는 분만 지정해 주세요.",
        `회원 등급(${gname(m.grade_id)})과 볼 수 있는 메뉴는 그대로이고, 관리자는 ${baCount(list.length + 1)}명이 됩니다.`].join("\n");
      const revokeText = (m) => {
        const rest = shown.filter((x) => x !== m), restWorking = rest.filter((x) => x.status === "active"); // 남는 관리자는 화면과 같은 순서로
        return [mine(m) ? `내 계정(${who(m)})의 관리자 권한을 해제할까요?` : `${who(m)} 님의 관리자 권한을 해제할까요?`, "", line(m), "",
          mine(m) ? "해제를 저장하면 바로 이 관리자 화면에서 나가게 되고, 다시 들어오려면 다른 관리자가 관리자로 다시 지정해 주어야 합니다."
            : "해제하면 이 관리자 화면에 들어올 수 없어 아래 일을 더 이상 할 수 없습니다.",
          `할 수 없게 되는 일: ${BA_POWERS}`,
          `회원 등급(${gname(m.grade_id)})과 볼 수 있는 메뉴는 그대로입니다.`, "",
          `해제 뒤 남는 관리자: ${baCount(rest.length)}명${rest.length ? `(${names(rest)})` : ""}${restWorking.length !== rest.length ? ` · 그중 관리자 화면을 쓸 수 있는 '사용 중' 관리자 ${baCount(restWorking.length)}명` : ""}`,
          restWorking.length ? null : "주의: 해제하면 관리자 화면을 쓸 수 있는 '사용 중' 관리자가 한 명도 남지 않습니다."].filter((x) => x !== null).join("\n");
      };
      const rows = shown.map((m) => {
        const own = mine(m), [stateText, stateKind] = stateOf(m), key = baKey("adm-ba-a", m.id);
        const why = list.length <= 1 ? "마지막 관리자라 해제할 수 없습니다. 다른 회원을 먼저 관리자로 지정해 주세요."
          : own ? "내 계정입니다. 해제하면 바로 이 관리자 화면에서 나가게 됩니다." : null;
        const off = button("관리자 해제", async () => {
          if (!confirmAction(revokeText(m))) return;
          off.textContent = "해제하는 중…"; // 처리 중엔 실제 동작을 글자로(잠금은 공용 그대로)
          await mutate(() => sb.from("members").update({ is_admin: false }).eq("id", m.id),
            own ? "내 계정의 관리자 권한을 해제했습니다. 다시 관리자 화면을 쓰려면 다른 관리자에게 지정을 부탁해 주세요." : `${who(m)} 님의 관리자 권한을 해제했습니다. 회원 등급과 메뉴는 그대로입니다.`,
            { errorText: baError(`${who(m)} 님의 관리자 권한을 해제하지`, "관리자는 1명 이상 남아 있어야 합니다.", false) });
          if (off.isConnected) off.textContent = "관리자 해제";
        }, "danger", { disabled: list.length <= 1, "aria-label": `${m.name || m.email} 관리자 권한 해제`, "aria-describedby": [why ? key + "-why" : null, "adm-ba-revoke-note"].filter(Boolean).join(" "),
          class: "adm-button adm-button--danger adm-ba-revoke" });
        return el("tr", { class: "adm-ba-arow" + (own ? " is-me" : "") },
          cell(el("strong", { class: "adm-ba-name" }, m.name || "이름 없음"), own ? el("span", { class: "adm-ba-me" }, "내 계정") : null, el("span", { class: "adm-ba-sub" }, m.email || "이메일 없음")),
          cell(el("span", { class: "adm-ba-k", "aria-hidden": "true" }, "본부 · 등급"), el("span", { class: "adm-ba-main" }, branchOf(m)), el("span", { class: "adm-ba-sub" }, gname(m.grade_id))),
          cell(el("span", { class: "adm-ba-state adm-ba-state--" + stateKind }, baDot(stateKind), stateText),
            m.status === "active" ? null : el("span", { class: "adm-ba-sub" }, "관리자 화면에 들어올 수 없음")),
          cell(off, why ? el("p", { class: "adm-ba-why", id: key + "-why" }, why) : null));
      });
      // 관리자 지정: 회원을 고르면 무엇을 할 수 있게 되는지 바로 보여 주고, [관리자 추가]만 녹색으로
      const sorted = candidates.slice().sort((a, b) => who(a).localeCompare(who(b), "ko-KR"));
      const pick = select("관리자로 지정할 회원", [["", candidates.length ? `회원 고르기 (사용 중 ${baCount(candidates.length)}명, 이름순)` : "고를 수 있는 회원 없음"],
        ...sorted.map((m) => [m.id, `${m.name || "이름 없음"} · ${branchOf(m)} · ${m.email || "이메일 없음"}`])], "");
      const problem = el("p", { class: "adm-ba-error", id: "adm-ba-pick-error", hidden: "" });
      const preview = el("div", { class: "adm-ba-preview", role: "status", hidden: "" });
      const add = button("관리자 추가", async () => {
        const member = candidates.find((m) => sameId(m.id, pick.value));
        if (!member) return baFail(problem, pick, "추가할 회원을 선택해 주세요.");
        if (!confirmAction(grantText(member))) return;
        add.textContent = "추가하는 중…";
        await mutate(() => sb.from("members").update({ is_admin: true }).eq("id", member.id), `${who(member)} 님을 관리자로 지정했습니다. 이제 관리자 화면의 모든 일을 할 수 있습니다.`,
          { errorText: baError(`${who(member)} 님을 관리자로 지정하지`, "회원 상태가 바뀌었을 수 있습니다.", false) });
        if (add.isConnected) add.textContent = "관리자 추가";
      }, "secondary", { disabled: !candidates.length, class: "adm-button adm-button--secondary adm-ba-grant" });
      pick.disabled = !candidates.length;
      pick.addEventListener("change", () => {
        const chosen = candidates.find((m) => sameId(m.id, pick.value)); // 미리 보기만(저장은 위 [관리자 추가]의 같은 찾기 그대로)
        add.className = "adm-button adm-button--" + (chosen ? "primary" : "secondary") + " adm-ba-grant";
        baClear(problem, pick);
        preview.hidden = !chosen;
        preview.replaceChildren(...(chosen ? [el("p", { class: "adm-ba-preview-state" }, baDot("wait"), "아직 지정 전 — [관리자 추가]를 눌러야 적용됩니다."),
          el("p", {}, el("strong", {}, who(chosen)), ` · ${line(chosen)}`),
          el("p", {}, `지정하면 할 수 있는 일: ${BA_POWERS}. 회원 등급(${gname(chosen.grade_id)})은 그대로입니다.`)] : []));
      });
      const stopped = list.filter((m) => m.status === "suspended").length, others = list.length - working.length - stopped;
      const split = (kind, text) => el("span", { class: "adm-ba-split" }, baDot(kind), text);
      const total = el("p", { class: "adm-ba-total" }, el("span", {}, "관리자 ", el("strong", {}, baCount(list.length)), "명"),
        working.length ? split("success", `사용 중 ${baCount(working.length)}명`) : null,
        stopped ? split("danger", `정지 ${baCount(stopped)}명`) : null,
        others ? split("wait", `승인 대기 등 ${baCount(others)}명`) : null);
      const listBox = list.length ? el("div", { class: "adm-ba-wrap" }, el("table", { class: "adm-ba-table adm-ba-atable" }, el("caption", { class: "sr" }, `관리자 ${baCount(list.length)}명`),
        el("thead", {}, el("tr", {}, ...["관리자", "본부 · 등급", "상태", "관리"].map((h) => el("th", { scope: "col" }, h)))), el("tbody", {}, ...rows)))
        : el("div", { class: "adm-empty adm-ba-empty" }, el("h3", {}, "등록된 관리자가 없습니다"), el("p", {}, "위 [새로고침]을 눌러 현재 상태를 확인해 주세요."));
      return el("div", { class: "adm-stack adm-ba adm-ba-admins" },
        el("p", { class: "adm-ba-lead" }, "관리자는 이 관리자 화면의 모든 일(가입 승인, 회원 등급·정지, 메뉴·등급·본부 설정, 회원 CSV 내려받기 등)을 할 수 있습니다. 관리자 권한은 회원 등급과 따로라 등급을 바꿔도 유지됩니다. 마지막 남은 관리자는 해제할 수 없고, [관리자 해제]는 실수를 막으려고 0.6초 길게 눌러야 실행됩니다."),
        el("div", { class: "adm-ba-summary" }, total, list.length > working.length ? el("p", { class: "adm-ba-order" }, "정지·승인 대기 상태인 관리자는 관리자 권한이 있어도 관리자 화면에 들어올 수 없습니다.") : null),
        listBox, baHold("adm-ba-revoke-note", "[관리자 해제]"),
        panel(el("h3", {}, "관리자 추가"),
          field("관리자로 지정할 회원", pick, candidates.length ? "가입 승인을 마친 '사용 중' 회원만 고를 수 있습니다. 이름 · 본부 · 이메일로 확인하세요." : null),
          problem, preview, actions(add),
          candidates.length ? null : el("div", { class: "adm-ba-none" }, el("p", {}, "지금 관리자로 지정할 수 있는 '사용 중' 회원이 없습니다. 가입 승인을 마친 회원만 관리자로 지정할 수 있습니다."),
            button("가입 승인 화면으로", () => go("pending"), "secondary", { class: "adm-button adm-button--secondary adm-ba-textbtn" }))));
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

    // 2026-12-10 '본부 관리' 화면 개선(이사님 승인 '11-5,11-6 ㄱ'): 본부마다 보임·숨김을 모양(체크)과 글자로, 소속 회원 수·자리(N번째)를 함께 보여 주고,
    //   고친 줄만 '저장 전'으로 표시(그 줄의 [저장]만 녹색으로 채움), 숨김·삭제 전에 이미 받아 온 회원·본부 자료로 영향(몇 명 · 어느 목록에서 빠지는지)을 쉬운 말로 보여 준다.
    //   저장 요청(branches update·delete·upsert)·저장 값·검사 조건·순서·문구·확인 창(변경 확인 창 · window.confirm)은 그대로이고 글자·배치만 바꿨다.
    function branches() {
      const no = input("추가할 본부 번호", "", { inputmode: "numeric", maxlength: "20", placeholder: "예: 227" });
      const url = input("추가할 본부 주소", "", { placeholder: "https://…", inputmode: "url" });
      const list = S.branches || [];
      const nameOf = (value) => `${value}본부`;
      const people = new Map();
      S.members.forEach((m) => { const key = String(m.branch || "").trim(); if (key) people.set(key, (people.get(key) || []).concat(m)); });
      const membersOf = (b) => people.get(nameOf(b.no)) || [];
      const waitingOf = (b) => membersOf(b).filter((m) => m.status === "pending");
      const breakdown = (rows) => Object.entries(BA_STATES).map(([k, [t]]) => [t, rows.filter((m) => m.status === k).length]).filter(([, n]) => n).map(([t, n]) => `${t} ${baCount(n)}`).join(" · ");
      const shownNow = list.filter((b) => b.visible);
      // 저장하면 몇 번째 자리가 되는지(서버 정렬과 같은 순서: 표시 순서 → 번호)
      const place = (b, sort) => list.map((x) => x === b ? { ...x, sort } : x)
        .sort((x, y) => (Number(x.sort) || 0) - (Number(y.sort) || 0) || (String(x.no) < String(y.no) ? -1 : String(x.no) > String(y.no) ? 1 : 0)).findIndex((x) => x.no === b.no) + 1;
      // 숨기면 무엇이 바뀌는지(이미 받아 온 회원·본부 자료로만 계산). down = 줄어드는 영향(적색) · brief = 줄 안에 짧게(확인 창에는 자세히)
      const hideImpact = (b, brief) => {
        const rows = membersOf(b), waiting = waitingOf(b).length, active = rows.filter((m) => m.status === "active").length;
        return [{ down: true, text: brief ? "숨기면 메인과 가입 신청서 목록에서 빠집니다." : `숨기면 메인 '함께하는 본부'와 가입 신청서 '소속 본부' 목록에서 ${nameOf(b.no)}가 빠집니다.` },
          waiting ? { down: true, text: brief ? `승인 대기 ${baCount(waiting)}명은 본부를 다시 고르기 전에는 승인할 수 없게 됩니다. 먼저 가입 승인에서 처리해 주세요.`
            : `이 본부로 신청해 승인을 기다리는 ${baCount(waiting)}명은 소속 본부가 목록에 없어 '정보 미입력'으로 옮겨지고, 본부를 다시 고르기 전에는 승인할 수 없습니다. 먼저 가입 승인에서 처리해 주세요.` } : null,
          active ? { text: brief ? `사용 중 ${baCount(active)}명은 그대로 이용합니다.` : `사용 중인 회원 ${baCount(active)}명은 소속이 그대로이고 계속 이용합니다.` } : rows.length ? null : { text: "이 본부에 소속된 회원은 없습니다." },
          shownNow.some((x) => x !== b) ? null : { down: true, text: brief ? "보이는 본부가 하나도 남지 않습니다." : "보이는 본부가 하나도 남지 않습니다. 메인에는 '함께하는 0개 본부'로 나오고, 가입 신청서에는 예전 기본 본부 목록이 대신 나옵니다." }].filter(Boolean);
      };
      const showImpact = (b, brief) => [{ text: brief ? "보이게 하면 메인과 가입 신청서 목록에 다시 나옵니다." : `보이게 하면 메인 '함께하는 본부'와 가입 신청서 '소속 본부' 목록에 ${nameOf(b.no)}가 다시 나옵니다.` }];
      const lines = (items) => items.map((x) => el("span", { class: "adm-ba-line" + (x.down ? " is-down" : "") }, x.text));
      // 칸에 다 안 보이는 주소는 칸 아래에 글자로 모두 보여 준다(실제 너비로 판단 · 입력할 때와 화면 폭이 바뀔 때 다시 잼)
      const fulls = [];
      const fitFull = (control, line) => { const v = control.value.trim(), over = !!v && control.isConnected && control.scrollWidth > control.clientWidth + 1; line.hidden = !over; line.textContent = over ? "전체 주소: " + v : ""; };
      const fitAll = () => fulls.forEach(([control, line]) => fitFull(control, line));
      const deleteText = (b, position) => {
        const rows = membersOf(b), waiting = waitingOf(b).length, detail = breakdown(rows);
        return [`${nameOf(b.no)}를 목록에서 삭제할까요?`, "",
          `지금: ${b.visible ? "보임" : "숨김"} · ${position}번째 · 주소 ${b.url || "없음(연결 준비 중)"}`,
          `이 본부 회원: ${baCount(rows.length)}명${detail ? ` (${detail})` : ""}`, "",
          b.visible ? "삭제하면 메인 '함께하는 본부'와 가입 신청서 '소속 본부' 목록에서 빠집니다." : "지금도 숨김이라 메인과 가입 신청서에는 보이지 않습니다.",
          waiting && b.visible ? `이 본부로 신청해 승인을 기다리는 ${baCount(waiting)}명은 소속 본부가 목록에 없어 '정보 미입력'으로 옮겨지고, 본부를 다시 고르기 전에는 승인할 수 없습니다. 먼저 가입 승인에서 처리해 주세요.` : null,
          rows.length ? `회원 ${baCount(rows.length)}명의 소속(${nameOf(b.no)}) 글자는 회원 정보에 그대로 남습니다.` : null,
          "삭제하면 주소·순서 기록이 지워집니다. 같은 번호로 다시 추가할 수는 있지만 주소와 순서를 새로 넣어야 합니다.",
          b.visible ? "잠시 빼 두려면 삭제 대신 '보이기'를 끄고 저장해 숨겨 주세요." : null].filter((x) => x !== null).join("\n");
      };
      // 여러 줄을 고쳤을 때: 줄마다 따로 저장되고, 한 줄을 저장하면 다른 줄의 고친 내용은 저장되지 않는다(공용 저장 규칙 그대로 — 그 전에 확인 창이 뜸)
      const edited = new Set();
      const multi = el("p", { class: "adm-ba-multi", role: "status", hidden: "" });
      const syncMulti = () => {
        const names = list.filter((b) => edited.has(b.no)).map((b) => nameOf(b.no));
        multi.hidden = names.length < 2;
        multi.textContent = names.length < 2 ? "" : `고친 줄 ${baCount(names.length)}개(${names.join(" · ")})는 줄마다 [저장]을 따로 눌러야 합니다. 한 줄을 저장하면 다른 줄의 고친 내용은 저장되지 않으니 한 줄씩 저장해 주세요.`;
      };
      const rows = list.map((branch, index) => {
        const label = nameOf(branch.no), key = baKey("adm-ba-b", branch.no), position = index + 1;
        const link = input(`${label} 연결 주소`, branch.url || "", { placeholder: "주소 없음 · 연결 준비 중", inputmode: "url" });
        const sort = input(`${label} 표시 순서`, String(branch.sort ?? 0), { type: "number", step: "1", class: "adm-input adm-ba-sort" });
        const visible = check(`${label} 보이기`, branch.visible);
        const original = { url: (branch.url || "").trim() || null, sort: Number(branch.sort ?? 0), visible: !!branch.visible };
        const all = membersOf(branch), waiting = waitingOf(branch).length;
        const stateText = el("span", { class: "adm-ba-vis-text" });
        const toggle = el("label", { class: "adm-ba-vis" }, visible, stateText);
        const status = el("p", { class: "adm-ba-rowstatus", id: key + "-status", hidden: "" });
        const impact = el("p", { class: "adm-ba-impact", hidden: "" });
        const problem = el("p", { class: "adm-ba-error", id: key + "-error", hidden: "" });
        const full = el("p", { class: "adm-ba-full", hidden: "" });
        const pos = el("span", { class: "adm-ba-pos" }, `${position}번째`);
        const row = el("tr", { class: "adm-ba-brow", "data-branch": String(branch.no) });
        const saveBtn = button("저장", async () => {
          const address = link.value.trim(), order = numberValue(sort);
          const patch = changedFields(original, { url: address || null, sort: order, visible: visible.checked });
          if (!Object.keys(patch).length) return unchanged();
          if ("url" in patch && !validUrl(address)) return baFail(problem, link, "주소는 https:// 또는 http://로 시작하거나 /로 시작하는 사이트 경로를 입력해 주세요.");
          if ("sort" in patch && order === null) return baFail(problem, sort, "표시 순서는 정수로 입력해 주세요.");
          const labels = { url: "연결 주소", sort: "표시 순서", visible: "보이기" };
          const to = "sort" in patch ? place(branch, order) : position;
          const shownAs = (k, v, at) => k === "visible" ? (v ? "보임" : "숨김") : k === "sort" ? `${v} (${at}번째)` : v || "없음(연결 준비 중)";
          const willShow = "visible" in patch ? patch.visible : original.visible;
          const help = ["visible" in patch ? (patch.visible ? showImpact(branch) : hideImpact(branch)) : [],
            "sort" in patch ? [{ text: to === position ? `표시 순서 숫자만 바뀌고 목록의 자리(${position}번째)는 그대로입니다.` : `목록에서 ${position}번째 → ${to}번째로 옮겨집니다.${willShow ? " 가입 신청서 목록에서도 이 순서로 보입니다." : ""}` }] : [],
            "url" in patch ? [{ text: address ? `메인 '함께하는 본부'의 ${label} 연결 주소가 바뀝니다.${willShow ? "" : " (숨김인 동안은 보이지 않습니다.)"}` : `주소를 비우면 메인에서 ${label}가 '연결 준비 중'으로 보입니다.` }] : [],
            [{ text: "저장하면 바로 적용됩니다." }]].flat();
          if (!await reviewChanges(`${label}를 이렇게 바꿉니다`, Object.entries(patch).map(([k, next]) => [labels[k], shownAs(k, original[k], position), shownAs(k, next, to)]), lines(help))) return;
          const parts = ["visible" in patch ? (patch.visible ? "보임" : "숨김") : null, "sort" in patch ? `${to}번째` : null, "url" in patch ? (address ? "주소 바꿈" : "주소 비움") : null].filter(Boolean);
          const done = parts.length > 1 ? `${label} 설정을 저장했습니다(${parts.join(" · ")}).`
            : "visible" in patch ? (patch.visible ? `${label}를 다시 보이게 했습니다. 메인과 가입 신청서 목록에 나옵니다.` : `${label}를 숨겼습니다. 메인과 가입 신청서 목록에서 빠졌습니다.`)
            : "sort" in patch ? `${label}를 ${to}번째로 옮겼습니다.` : address ? `${label} 연결 주소를 저장했습니다.` : `${label} 연결 주소를 비웠습니다. 메인에서 '연결 준비 중'으로 보입니다.`;
          saveBtn.textContent = "저장하는 중…"; // 처리 중엔 실제 동작을 글자로(잠금은 공용 그대로)
          await mutate(() => sb.from("branches").update({ ...patch, updated_at: new Date().toISOString() }).eq("no", branch.no), done,
            { errorText: baError(`${label} 설정을 저장하지`, "다른 창에서 먼저 바뀌었을 수 있습니다.", true) });
          if (saveBtn.isConnected) saveBtn.textContent = "저장";
        }, "secondary", { "aria-label": `${label} 설정 저장`, class: "adm-button adm-button--secondary adm-ba-save" });
        const undoBtn = button("되돌리기", () => {
          link.value = branch.url || ""; sort.value = String(branch.sort ?? 0); visible.checked = !!branch.visible;
          [link, sort, visible].forEach((c) => { c.dispatchEvent(new Event("input", { bubbles: true })); c.dispatchEvent(new Event("change", { bubbles: true })); });
          link.focus();
        }, "secondary", { hidden: "", "aria-label": `${label} 고친 내용 되돌리기`, class: "adm-button adm-button--secondary adm-ba-textbtn" });
        const delBtn = button("삭제", async () => {
          if (!confirmAction(deleteText(branch, position))) return;
          delBtn.textContent = "삭제하는 중…";
          await mutate(() => sb.from("branches").delete().eq("no", branch.no), `${label}를 삭제했습니다.${branch.visible ? " 메인과 가입 신청서 목록에서 빠졌습니다." : ""}`,
            { errorText: baError(`${label}를 삭제하지`, "다른 창에서 먼저 바뀌었을 수 있습니다.", false) });
          if (delBtn.isConnected) delBtn.textContent = "삭제";
        }, "danger", { "aria-label": `${label} 삭제`, "aria-describedby": "adm-ba-delete-note", class: "adm-button adm-button--danger adm-ba-delete" });
        // 고친 줄: '저장 전 · 무엇이 어떻게' + 숨기려는 줄은 영향 + 그 줄의 [저장]만 채운 녹색 + [되돌리기]
        const refresh = () => {
          const address = link.value.trim(), order = numberValue(sort), on = visible.checked;
          const urlChanged = (address || null) !== original.url, sortChanged = order !== original.sort, visChanged = on !== original.visible;
          const changed = urlChanged || sortChanged || visChanged;
          row.classList.toggle("is-dirty", changed); row.classList.toggle("is-hidden", !on); toggle.classList.toggle("is-on", on);
          if (changed) edited.add(branch.no); else edited.delete(branch.no);
          syncMulti();
          stateText.textContent = on ? "보임" : "숨김";
          saveBtn.className = "adm-button adm-button--" + (changed ? "primary" : "secondary") + " adm-ba-save";
          if (changed) saveBtn.setAttribute("aria-describedby", status.id); else saveBtn.removeAttribute("aria-describedby");
          status.hidden = !changed; undoBtn.hidden = !changed;
          status.textContent = changed ? ["저장 전", visChanged ? (on ? "숨김 → 보임" : "보임 → 숨김") : "",
            sortChanged ? (order === null ? "표시 순서 숫자를 확인해 주세요" : `자리 ${position}번째 → ${place(branch, order)}번째`) : "", urlChanged ? (address ? "주소 바꿈" : "주소 비움") : ""].filter(Boolean).join(" · ") : "";
          const effect = visChanged ? (on ? showImpact(branch, true) : hideImpact(branch, true)) : [];
          impact.replaceChildren(...lines(effect)); impact.hidden = !effect.length;
          fitFull(link, full);
          baClear(problem, link, sort);
        };
        [link, sort, visible].forEach((c) => { c.addEventListener("input", refresh); c.addEventListener("change", refresh); });
        fulls.push([link, full]);
        const k = (text) => el("span", { class: "adm-ba-k", "aria-hidden": "true" }, text);
        row.append(
          cell(el("strong", { class: "adm-ba-no" }, label)),
          cell(toggle),
          cell(k("연결 주소"), link, full, status, impact, problem),
          cell(k("순서"), el("div", { class: "adm-ba-sortline" }, sort, pos)),
          cell(k("소속 회원"), all.length ? button(`회원 ${baCount(all.length)}명`, () => go("members", { q: label }), "secondary", { "aria-label": `${label} 회원 ${baCount(all.length)}명 보기(회원 관리)`, class: "adm-button adm-button--secondary adm-ba-textbtn adm-ba-members" })
            : el("span", { class: "adm-ba-members" }, "회원 0명"), waiting ? el("span", { class: "adm-ba-sub is-wait" }, `승인 대기 ${baCount(waiting)}명`) : null),
          cell(actions(undoBtn, saveBtn, delBtn)));
        refresh();
        return row;
      });
      const addProblem = el("p", { class: "adm-ba-error", id: "adm-ba-add-error", hidden: "" });
      const addBtn = button("본부 추가", async () => {
        const number = no.value.trim(), address = url.value.trim();
        if (!/^\d+$/.test(number)) return baFail(addProblem, no, "본부 번호는 숫자로 입력해 주세요.");
        if (list.some((branch) => String(branch.no) === number)) return baFail(addProblem, no, "이미 있는 본부입니다. 위 목록에서 수정해 주세요.");
        if (!validUrl(address)) return baFail(addProblem, url, "올바른 본부 페이지 주소를 입력해 주세요.");
        addBtn.textContent = "추가하는 중…";
        await mutate(() => sb.from("branches").upsert({ no: number, url: address || null, sort: nextSort(list) }), `${nameOf(number)}를 추가했습니다. 목록 맨 아래에서 보임·숨김과 순서를 확인해 주세요.`,
          { errorText: baError(`${nameOf(number)}를 추가하지`, "같은 번호가 이미 있을 수 있습니다.", true) });
        if (addBtn.isConnected) addBtn.textContent = "본부 추가";
      }, "secondary", { class: "adm-button adm-button--secondary adm-ba-add" });
      const addFull = el("p", { class: "adm-ba-full", hidden: "" });
      no.addEventListener("input", () => { addBtn.className = "adm-button adm-button--" + (no.value.trim() ? "primary" : "secondary") + " adm-ba-add"; baClear(addProblem, no, url); });
      url.addEventListener("input", () => { fitFull(url, addFull); baClear(addProblem, no, url); });
      fulls.push([url, addFull]);
      const hidden = list.length - shownNow.length;
      const summary = list.length ? el("div", { class: "adm-ba-summary" },
        el("p", { class: "adm-ba-total" }, el("span", {}, "본부 ", el("strong", {}, baCount(list.length)), "개"),
          el("span", { class: "adm-ba-split" }, baDot("on"), `보임 ${baCount(shownNow.length)}개`), el("span", { class: "adm-ba-split" }, baDot("off"), `숨김 ${baCount(hidden)}개`),
          // 목록이 길어도 한 번에 추가 칸으로(아래 '본부 추가'의 번호 칸으로 초점만 옮김)
          button("새 본부 추가", () => { no.scrollIntoView({ block: "center" }); no.focus({ preventScroll: true }); }, "secondary", { class: "adm-button adm-button--secondary adm-ba-textbtn adm-ba-jump" })),
        el("p", { class: "adm-ba-order" }, shownNow.length ? `가입 신청서 '소속 본부' 목록(이 순서): ${shownNow.map((b) => nameOf(b.no)).join(" · ")}`
          : "지금 보이는 본부가 없습니다. 메인에는 '함께하는 0개 본부'로 나오고, 가입 신청서에는 예전 기본 본부 목록이 대신 나옵니다.")) : null;
      const listBox = rows.length ? el("div", { class: "adm-ba-wrap" }, el("table", { class: "adm-ba-table adm-ba-btable" }, el("caption", { class: "sr" }, `본부 ${baCount(rows.length)}개 · 보임 ${baCount(shownNow.length)}개 · 숨김 ${baCount(hidden)}개`),
        el("thead", {}, el("tr", {}, ...["본부", "보이기", "연결 주소", "순서", "소속 회원", "관리"].map((h) => el("th", { scope: "col" }, h)))), el("tbody", {}, ...rows)))
        : el("div", { class: "adm-empty adm-ba-empty" }, el("h3", {}, "아직 본부가 없습니다"),
          el("p", {}, "아래 '본부 추가'에 본부 번호를 넣어 첫 본부를 만들어 주세요. 보이는 본부가 하나도 없으면 가입 신청서에는 예전 기본 본부 목록이 대신 나오고, 메인에는 '함께하는 0개 본부'로 보입니다."));
      const view = el("div", { class: "adm-stack adm-ba adm-ba-branches" },
        el("p", { class: "adm-ba-lead" }, "'보임'인 본부만 메인 '함께하는 본부'와 가입 신청서의 '소속 본부' 목록에 나옵니다. 고친 줄은 '저장 전'으로 표시되고 그 줄의 [저장]을 눌러야 적용됩니다. 번호와 주소만 공개되며(이름·전화번호는 넣지 않음), [삭제]는 실수를 막으려고 0.6초 길게 눌러야 실행됩니다."),
        summary, multi, listBox, baHold("adm-ba-delete-note", "[삭제]"),
        panel(el("h3", {}, "본부 추가"),
          el("div", { class: "adm-ba-addgrid" }, field("본부 번호", no, "숫자만 넣어 주세요."), el("div", { class: "adm-ba-addurl" }, field("연결 주소 (선택)", url, "https://로 시작하는 본부 홈페이지 주소. 비워 두면 메인에서 '연결 준비 중'으로 보입니다."), addFull)),
          addProblem,
          actions(addBtn),
          note(list.length ? `새 본부는 목록 맨 아래(${baCount(list.length + 1)}번째)에 붙습니다. 추가한 뒤 목록에서 보임·숨김을 확인해 주세요.` : "추가한 뒤 목록에서 보임·숨김을 확인해 주세요.")));
      // 화면에 붙은 뒤 한 번 재고, 목록 칸 너비가 바뀌면 다시 잰다(다른 탭으로 가면 멈춤)
      requestAnimationFrame(fitAll);
      if (typeof ResizeObserver === "function") {
        let width = -1;
        const watch = new ResizeObserver((entries) => {
          if (!view.isConnected) { watch.disconnect(); return; }
          const next = Math.round(entries[0].contentRect.width);
          if (next !== width) { width = next; requestAnimationFrame(fitAll); } // 너비가 바뀔 때만(높이 변화로 다시 부르지 않음)
        });
        watch.observe(view);
      }
      return view;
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
