/* 새 소식 자동 문구 (2026-12-03 이사님 승인: 추천안 + 직접 쓴 소식 기간은 고정하지 않고 고를 수 있게 + 유머 추가).
   AI 호출 없이 미리 써 둔 문구 중 날짜(한국 시간)로 하나를 고른다. 같은 날에는 모든 회원이 같은 문구를 본다.
   우선순위: 직접 쓴 소식(보이는 기간 안) > 명절·기념일 > 계절(연말연초·장마·휴가철 등) > 마감일 > 월말 > 월초 > 요일 > 오늘의 한마디·웃음 한 스푼 */
(function () {
  "use strict";

  const KINDS = [
    ["holiday", "명절·기념일", "설·추석 연휴 앞뒤, 크리스마스, 어버이날 같은 날"],
    ["season", "계절·연말연초", "연말 감사 인사, 새해, 연말정산, 새 학기, 장마, 휴가철"],
    ["deadline", "마감 응원", "그달 마지막 영업일"],
    ["monthend", "월말 점검", "마감 2~4영업일 전"],
    ["monthstart", "월초 할 일", "그달 첫 1~3영업일"],
    ["weekday", "요일 인사", "월요일·금요일·주말"],
    ["motto", "오늘의 한마디", "평일 응원·속담"],
    ["humor", "웃음 한 스푼", "가볍게 웃고 힘내는 한 줄(평일에 한마디와 번갈아)"],
  ];
  const SEASONAL = ["yearend", "newyear", "taxseason", "school", "rainy", "vacation", "autumn"];
  const LABEL = Object.fromEntries(KINDS.map(([id, name]) => [id, name]));

  // 음력 명절(연휴 3일의 가운데 = 당일). 2029년부터는 이 표를 늘려야 명절 문구가 나온다.
  const LUNAR = {
    seol: ["2026-02-17", "2027-02-07", "2028-01-26"],
    chuseok: ["2026-09-25", "2027-09-15", "2028-10-03"],
    buddha: ["2026-05-24", "2027-05-13", "2028-05-02"],
  };
  const FIXED_OFF = ["01-01", "03-01", "05-05", "06-06", "08-15", "10-03", "10-09", "12-25"];

  const L = {
    seol_before: [
      "설 연휴가 다가와요. 올해 아직 연락 못 드린 고객님께 명절 인사부터 건네 보세요.",
      "고향 가시는 고객님께 '운전 조심하세요' 한 줄이면 충분해요. 마음이 먼저 닿습니다.",
      "설 선물 고민 중이세요? 고객님께는 진심 담긴 안부 문자가 최고의 선물이에요 🎁",
      "연휴 전에 서명·서류 남은 건 없는지 한 번 확인해요.",
    ],
    seol: [
      "새해 복 많이 받으세요! 🧧 가족과 따뜻한 설 보내세요.",
      "떡국 한 그릇에 나이도 한 살, 실력도 한 뼘! 즐거운 설 연휴 보내세요 😄",
      "설 연휴엔 충분히 쉬세요. 쉬는 것도 영업의 일부입니다 🙂",
    ],
    seol_after: [
      "연휴 잘 보내셨나요? 오늘은 '명절 잘 보내셨어요?' 안부로 가볍게 시작해요.",
      "명절에 가족 모임에서 보험 이야기 나온 고객님, 이번 주가 연락하기 좋은 때예요.",
    ],
    chuseok_before: [
      "풍성한 한가위가 다가와요. 귀성길 떠나는 고객님께 '운전 조심하세요' 한 줄이 오래 기억됩니다.",
      "추석 전 안부 문자, 보험 이야기 없이 마음만 담아 보내 보세요 🌕",
      "연휴 앞이에요. 처리 중인 청구·서류가 연휴에 멈추지 않게 오늘 챙겨요.",
      "송편 빚듯 고객 명단도 하나하나 정성껏! 연휴 전 연락할 분을 골라 둬요.",
    ],
    chuseok: [
      "풍성한 한가위 보내세요! 🌕 보름달처럼 넉넉한 연휴 되세요.",
      "송편은 많이, 걱정은 조금만! 즐거운 추석 보내세요 😄",
      "연휴엔 푹 쉬세요. 다음 주의 나에게 주는 가장 좋은 준비예요.",
    ],
    chuseok_after: [
      "추석 잘 보내셨나요? 오늘은 '명절 잘 보내셨어요?' 안부로 시작해 봐요.",
      "연휴 동안 다치거나 아프셨던 고객님은 없는지, 청구할 일은 없는지 물어봐 주세요.",
    ],
    newyear_day: ["새해 복 많이 받으세요! 🎍 올해도 함께 힘차게 달려 봐요."],
    xmas_eve: ["내일은 크리스마스! 🎄 고객님께 따뜻한 안부 한 줄 미리 보내 볼까요?"],
    xmas: ["메리 크리스마스에요! 🎄 고객에게도 안부를 보내요^^"],
    children: ["어린이날이에요 🎈 자녀 있는 고객님께 '아이들과 즐거운 하루 되세요' 한 줄 어떠세요?"],
    parents: ["오늘은 어버이날이에요 💐 고객님 부모님 건강 안부를 여쭙는 것도 좋은 대화의 시작이에요."],
    teacher: ["스승의날이에요. 나를 키워 준 선배·매니저님께도 감사 인사 한 줄 보내 볼까요? 🙂"],
    buddha: ["부처님오신날이에요. 마음 편히 쉬어 가는 하루 되세요 🪷"],
    holiday_rest: [
      "오늘은 쉬는 날이에요. 충분히 쉬고 내일 반갑게 만나요 🙂",
      "휴일엔 나를 먼저 챙기기! 내일 다시 힘차게 시작해요.",
    ],
    yearend: [
      "한 해 마무리 시기예요. 올해 계약해 주신 고객님께 감사 인사를 전해 보세요.",
      "올해 가장 고마웠던 고객님 세 분, 오늘 감사 문자 어떠세요? 🙏",
      "연말엔 모임이 많죠. 건강 챙기시고, 모임에서 만난 인연도 메모해 두세요.",
      "올해 상담만 하고 마무리 못 한 고객님, 해가 바뀌기 전에 안부 한 번 전해요.",
      "한 해 동안 정말 수고 많으셨어요. 스스로에게도 박수 한 번 👏",
      "새해 계획에 '고객 연락 습관' 하나 넣어 보는 건 어떨까요?",
    ],
    newyear: [
      "새해 첫 연락은 안부와 함께 보장 점검을 제안해 보세요.",
      "새해 목표, 크게 하나보다 매일 할 작은 습관 하나가 더 힘이 세요.",
      "올해 첫 달이에요. 작년에 계약하신 고객님께 '올해도 잘 부탁드려요' 인사부터!",
      "새해 다이어트는 3일, 고객 연락 습관은 365일! 💪",
    ],
    taxseason: [
      "연말정산 시즌이에요. 고객님께 보험료 납입증명서 확인 방법을 안내해 드리면 도움이 됩니다.",
      "연말정산 서류 챙기시는 고객님 많아요. 필요한 서류가 있는지 먼저 여쭤봐 주세요.",
    ],
    school: ["새 학기예요 🎒 입학·진학한 자녀가 있는 고객님께 축하 인사를 건네 보세요."],
    rainy: [
      "장마철이에요 ☔ 고객님 댁에 누수·침수 걱정은 없는지 안부와 함께 물어봐 주세요.",
      "비 오는 날엔 운전도 조심! 고객님께 '빗길 운전 조심하세요' 한 줄이면 충분해요.",
    ],
    vacation: [
      "휴가철이에요 ✈️ 여행 떠나는 고객님께 여행 전 보장 한 번 점검해 드리면 반가운 연락이 됩니다.",
      "휴가 다녀오신 고객님께 '잘 다녀오셨어요?' 안부, 다친 곳은 없는지도 살짝 물어봐요.",
      "더위 조심하세요 🌞 물 자주 드시고, 고객님께도 건강 안부 한 줄!",
    ],
    autumn: ["환절기예요 🍂 감기 조심하시고, 고객님께도 건강 안부 한 줄 전해 보세요."],
    deadline: [
      "오늘 마감일! 마지막 한 건까지 응원합니다 💪 서둘러도 설명·확인 절차는 꼼꼼히요.",
      "한 달 동안 정말 수고 많으셨어요. 오늘 마무리 잘하시고 다음 달도 함께 달려요!",
      "마감일엔 서명·서류 빠진 것 없는지 한 번 더! 꼼꼼함이 최고의 마무리예요.",
      "오늘은 마감일. 결과와 상관없이 이번 달 애쓴 나에게 박수 👏",
    ],
    monthend: [
      "월말이 다가와요. 서명 누락·미비 서류가 없는지 오늘 한 번 점검해요.",
      "상담 중인 고객님께 다시 연락할 날짜를 정해 두셨나요?",
      "마감까지 며칠 남았어요. 고민 중이신 고객님께 궁금한 점이 남았는지 여쭤봐요.",
      "이번 달 청구 도와드린 고객님, 지급은 잘 되었는지 확인 연락 한 통 어떠세요?",
      "월말엔 해야 할 일 목록을 짧게! 오늘 꼭 할 세 가지만 적어 봐요 📝",
    ],
    monthstart: [
      "새 달이 시작됐어요! 이번 달 갱신·만기 고객 명단부터 확인해 볼까요?",
      "지난달 계약하신 고객님께 증권 잘 받으셨는지 안부 전화 한 통, 소개로 이어집니다.",
      "이번 달 목표를 숫자 하나로 적어 두면 길이 보여요. 오늘 정해 볼까요? 🎯",
      "이번 달 생일인 고객님 미리 표시해 두기! 생일 축하 문자는 기억에 오래 남아요 🎂",
      "새 달 첫 주에는 지난달 상담만 하고 끝난 고객님께 다시 안부를 전해 보세요.",
    ],
    monday: [
      "월요병 치료제: 첫 통화는 제일 반가운 고객님께 🙂",
      "이번 주 약속 몇 개 잡혀 있나요? 빈칸이 있다면 오늘 하나 채워 봐요.",
      "새로운 한 주! 이번 주에 꼭 연락할 고객님 세 분만 정해 봐요.",
      "월요일 아침 커피 한 잔과 함께, 이번 주도 힘차게 출발! ☕",
    ],
    friday: [
      "금요일엔 마음도 퇴근 준비… 그 전에 다음 주 약속 하나만 잡아 둘까요? 😄",
      "한 주 수고 많으셨어요! 이번 주 고마웠던 고객님께 짧은 인사 남기고 퇴근해요.",
      "불금 전에 체크! 이번 주 서류·청구 남은 건 없는지 한 번만 확인해요.",
      "금요일 오후엔 '주말 잘 보내세요' 문자가 제일 자연스러운 안부예요 🙂",
    ],
    weekend: [
      "주말엔 충분히 쉬어요. 쉼도 실력입니다 🙂",
      "좋은 주말 보내세요! 월요일에 반갑게 만나요.",
      "주말엔 나를 위한 시간! 가족과 따뜻한 시간 보내세요.",
    ],
    motto: [
      "거절은 '지금은 아니에요'라는 뜻이에요. 다음 연락 날짜를 메모해 두세요.",
      "하루 세 통의 안부 전화가 한 달 뒤 상담이 됩니다.",
      "고객이 기억하는 건 상품보다 나를 챙겨 준 순간이에요.",
      "천 리 길도 한 걸음부터, 오늘 한 통의 전화가 시작입니다.",
      "티끌 모아 태산! 작은 안부가 쌓여 큰 신뢰가 됩니다.",
      "가는 말이 고와야 오는 말이 곱다. 오늘도 따뜻한 말 한마디로 시작해요.",
      "구슬이 서 말이라도 꿰어야 보배. 모아 둔 명함, 오늘 한 장만 연락해 봐요.",
      "낙숫물이 바위를 뚫어요. 꾸준함은 결국 이깁니다.",
      "좋은 설명은 쉬운 말에서 나와요. 오늘은 고객 눈높이로 한 번 더!",
      "고객의 말을 끝까지 듣는 것만으로도 반은 해결돼요.",
      "오늘 못 한 계약보다 오늘 쌓은 신뢰가 더 오래 남아요.",
      "소개는 만족한 고객에게서 와요. 계약 뒤 첫 안부가 가장 중요해요.",
      "완벽한 준비보다 오늘의 첫 연락이 더 큰 힘이 있어요.",
      "청구를 잘 도와드린 경험이 가장 강한 영업이 됩니다.",
      "서두르지 않되 멈추지 않기. 오늘도 한 걸음!",
      "급할수록 돌아가라. 설명·확인 절차는 언제나 꼼꼼히요.",
      "오늘 만나는 고객님께 '요즘 어떠세요?' 한마디로 시작해 보세요.",
      "고객 명단은 보물 지도예요. 오래 연락 못 한 분부터 찾아봐요.",
      "어제보다 한 통 더, 그게 성장이에요 🌱",
      "웃는 얼굴에 침 못 뱉어요. 목소리에도 미소를 담아요 🙂",
      "정성은 통해요. 오늘 쓴 문자 한 줄이 내일의 상담이 됩니다.",
      "모르는 건 모른다고, 확인해서 다시 연락드린다고. 그게 신뢰예요.",
    ],
    humor: [
      "'생각해 볼게요'는 거절이 아니라 '다시 연락 주세요'의 줄임말이래요 😄",
      "커피는 식어도 고객 관리는 식지 않게! ☕",
      "보험은 미리, 점심 메뉴는 천천히. 오늘 점심은 뭐 드세요? 🍱",
      "통화 연결음이 길어질수록 내 인내심 근육도 자랍니다 💪",
      "오늘의 운세: 미뤄 둔 연락 한 통에 행운이 있음 🍀",
      "명함이 줄어드는 속도 = 영업 근육이 자라는 속도! 😆",
      "'바빠요'는 '나중에 다시'라는 뜻. 메모장에 날짜만 적어 두면 우리가 이깁니다 😉",
      "물 한 잔, 스트레칭 한 번, 전화 한 통. 오늘 할 일 셋 끝! 😄",
      "상담 가방 점검: 충전기, 펜, 그리고 미소. 셋 다 챙기셨죠? 🔌🖊️🙂",
      "'보험 얘기 말고 그냥 안부예요' 문자, 의외로 답장이 잘 와요 😆",
      "오늘 거절 세 번 받으면 레벨 업! 게임처럼 즐겨 봐요 🎮",
      "휴대폰 사진첩 정리하듯 고객 명단도 정리하면 숨은 보석이 나와요 💎",
      "다이어트는 내일부터, 고객 연락은 오늘부터! 😄",
      "점심 먹고 졸릴 땐? 반가운 고객님께 전화 한 통이 커피보다 잘 깨요 ☎️",
      "알림 0개인 날도 괜찮아요. 내가 먼저 보내면 되니까요 😉",
      "오늘 하루 '네, 맞습니다'를 몇 번 들었는지 세어 보기. 생각보다 많을걸요? 😄",
    ],
  };

  const pad = (n) => String(n).padStart(2, "0");
  const ymd = (d) => `${d.y}-${pad(d.m)}-${pad(d.d)}`;
  function kst(date) {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date || new Date()).map((x) => [x.type, x.value]));
    return { y: +p.year, m: +p.month, d: +p.day };
  }
  const toUtc = (d) => Date.UTC(d.y, d.m - 1, d.d);
  const fromUtc = (t) => { const x = new Date(t); return { y: x.getUTCFullYear(), m: x.getUTCMonth() + 1, d: x.getUTCDate() }; };
  const add = (d, n) => fromUtc(toUtc(d) + n * 864e5);
  const dow = (d) => new Date(toUtc(d)).getUTCDay();
  const dayNo = (d) => Math.round(toUtc(d) / 864e5);
  const diff = (a, b) => dayNo(a) - dayNo(b);   // a - b (일)
  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return { y, m, d }; };

  function isHoliday(d) {
    const s = ymd(d), md = s.slice(5);
    if (FIXED_OFF.includes(md)) return true;
    if (LUNAR.buddha.includes(s)) return true;
    return [...LUNAR.seol, ...LUNAR.chuseok].some((c) => Math.abs(diff(d, parse(c))) <= 1);
  }
  const workday = (d) => dow(d) !== 0 && dow(d) !== 6 && !isHoliday(d);
  function workdaysOfMonth(d) {
    const out = [];
    for (let x = { y: d.y, m: d.m, d: 1 }; x.m === d.m; x = add(x, 1)) if (workday(x)) out.push(ymd(x));
    return out;
  }

  // 날짜 하나에 해당하는 [종류, 문구 묶음 이름] 후보(우선순위 순서)
  function candidates(d) {
    const s = ymd(d), md = s.slice(5), out = [];
    for (const [name, list] of [["seol", LUNAR.seol], ["chuseok", LUNAR.chuseok]]) {
      for (const c of list) {
        const k = diff(d, parse(c));
        if (k >= -1 && k <= 1) out.push(["holiday", name]);
        else if (k >= -5 && k <= -2) out.push(["holiday", name + "_before"]);
        else if (k >= 2 && k <= 4 && workday(d)) out.push(["holiday", name + "_after"]);
      }
    }
    const days = { "01-01": "newyear_day", "05-05": "children", "05-08": "parents", "05-15": "teacher", "12-24": "xmas_eve", "12-25": "xmas" };
    if (days[md]) out.push(["holiday", days[md]]);
    if (LUNAR.buddha.includes(s)) out.push(["holiday", "buddha"]);
    if (isHoliday(d)) out.push(["holiday", "holiday_rest"]);
    // 계절 문구는 기간 안에서도 이틀에 한 번만(매일 같은 계절 이야기로 지루하지 않게)
    const mmdd = d.m * 100 + d.d, alt = dayNo(d) % 2 === 0;
    let major = null, minor = null;
    if (mmdd >= 1215) major = "yearend";
    else if (mmdd >= 102 && mmdd <= 110) major = "newyear";
    else if (mmdd >= 111 && mmdd <= 125) major = "taxseason";
    else if (mmdd >= 302 && mmdd <= 310) minor = "school";
    else if (mmdd >= 625 && mmdd <= 719) minor = "rainy";
    else if (mmdd >= 720 && mmdd <= 815) minor = "vacation";
    else if (mmdd >= 1015 && mmdd <= 1031) minor = "autumn";
    const w = workday(d) ? workdaysOfMonth(d) : [], i = w.indexOf(s);
    if (i >= 0 && i === w.length - 1) out.push(["deadline", "deadline"]);
    if (i >= 0 && i >= w.length - 5 && i <= w.length - 2) out.push(["monthend", "monthend"]);
    if (major && (alt || md === "12-31" || md === "01-02")) out.push(["season", major]);
    if (i >= 0 && i <= 2) out.push(["monthstart", "monthstart"]);
    if (minor && alt) out.push(["season", minor]);
    const wd = dow(d);
    if (wd === 1 && workday(d)) out.push(["weekday", "monday"]);
    if (wd === 5 && workday(d)) out.push(["weekday", "friday"]);
    if (wd === 0 || wd === 6) out.push(["weekday", "weekend"]);
    // 평일 기본: 한마디와 웃음을 번갈아(대략 반반). 한쪽이 꺼져 있으면 다른 쪽
    const humorDay = Math.floor(dayNo(d) / 2) % 2 === 0;
    out.push(humorDay ? ["humor", "humor"] : ["motto", "motto"]);
    out.push(humorDay ? ["motto", "motto"] : ["humor", "humor"]);
    return out;
  }

  // 같은 묶음 안에서는 날마다 다음 문구로(어제와 같은 문구가 바로 다시 나오지 않게)
  function line(group, d) {
    const list = L[group] || [];
    if (!list.length) return "";
    let h = 0; for (const c of group) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const step = SEASONAL.includes(group) ? 2 : 1;   // 이틀에 한 번 나오는 묶음은 이틀 단위로 넘긴다(같은 문구만 돌지 않게)
    return list[(Math.floor(dayNo(d) / step) + h) % list.length];
  }

  // settings: { auto_on, auto_kinds: { kind: false } } → { kind, label, text } 또는 null
  function pick(date, settings) {
    const st = settings || {};
    if (st.auto_on === false) return null;
    const off = st.auto_kinds || {};
    const d = date && date.y ? date : kst(date);
    for (const [kind, group] of candidates(d)) {
      if (off[kind] === false) continue;
      const text = line(group, d);
      if (text) return { kind, group, label: LABEL[kind], text };
    }
    return null;
  }

  // 직접 쓴 소식이 지금 보이는지(until 이 없으면 직접 내릴 때까지)
  function manualActive(row, now) {
    const t = String((row && row.text) || "").trim();
    if (!t) return false;
    if (!row.until) return true;
    const u = new Date(row.until);
    return isNaN(u) || u > (now || new Date());
  }

  // 회원 홈에 보일 한 줄: { source:'manual'|'auto', label, text, date? } 또는 null
  function current(row, now) {
    now = now || new Date();
    if (manualActive(row, now)) return { source: "manual", label: "새 소식", text: String(row.text).trim(), date: row.updated_at };
    const a = pick(now, row || {});
    return a ? { source: "auto", label: a.label, text: a.text, kind: a.kind, group: a.group } : null;
  }

  function preview(row, days, from) {
    const start = kst(from || new Date()), out = [];
    for (let k = 0; k < (days || 14); k++) {
      const d = add(start, k);
      // 그날 정오(한국 시간)를 기준으로 직접 쓴 소식 기간을 본다
      const noon = new Date(toUtc(d) + 3 * 3600e3);
      const c = manualActive(row, noon) ? { source: "manual", label: "새 소식", text: String(row.text).trim() } : (() => { const a = pick(d, row || {}); return a ? { source: "auto", label: a.label, text: a.text, kind: a.kind } : null; })();
      out.push({ date: ymd(d), dow: "일월화수목금토"[dow(d)], item: c });
    }
    return out;
  }

  window.PANotice = { KINDS, LINES: L, pick, current, preview, manualActive, candidates, kst, ymd };
})();
