import {themeContext, themeFrame} from './theme.mjs?v=design3-20261218';
// 비교 화면과 같은 표시값으로 조판한다. 숫자 해석과 합산은 compare.mjs에서만 한다.
import {exportJpegs} from './artwork.mjs?v=design3-20261218';

const WIDTH = 1440, HEIGHT = 2360, MARGIN = 64, RIGHT = WIDTH - MARGIN;
const ROOM = RIGHT - MARGIN, TOP = 164, BOTTOM = HEIGHT - 192, COLUMNS = 102;
const FONT = '"Pretendard Variable", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
const PAPER = '#fcfbf8', INK = '#131824', SUB = '#505764', BLUE = '#1043a8';
const RULE = '#c7c4bd', TINT = '#edf2fd';
const font = (size, weight) => weight + ' ' + size + 'px ' + FONT;
const footer = {
  compare: ['파란 선은 차이, ‘—’는 설계서에서 찾지 못한 항목입니다.', '쪽 번호는 각 설계서 기준입니다. 지급 조건은 약관을 확인해 주세요.'],
  combine: ['보장별 합계는 가입금액입니다. 지급 조건은 약관을 확인해 주세요.', '쪽 번호는 각 설계서 기준입니다. ‘—’는 미기재입니다.']
};

// 공백을 우선하고, 붙여 쓴 담보명은 괄호 경계나 가운뎃점에서 나눈다.
function wrap(c, value, width) {
  const lines = [];
  let line = '';
  for (const word of value.trim().split(/\s+/)) {
    const next = line ? line + ' ' + word : word;
    if (c.measureText(next).width <= width) { line = next; continue; }
    if (line) lines.push(line);
    line = '';
    // 괄호나 가운뎃점을 포함해 길어도, 안쪽 단어 자체가 칸에 들어가면 쪼개지 않는다.
    const parts = word.split(/(?=[(（\[])|(?<=[)）\]·])/)
      .flatMap(part => c.measureText(part).width <= width ? part : part.split(/([()（）\[\]·])/));
    for (const part of parts) {
      if (line && c.measureText(line + part).width > width) { lines.push(line); line = ''; }
      if (c.measureText(part).width <= width) { line += part; continue; }
      for (const ch of part) {
        if (line && c.measureText(line + ch).width > width) { lines.push(line); line = ''; }
        line += ch;
      }
    }
  }
  if (line) lines.push(line);
  return lines;
}

function column(c, value, x, width, size, weight, color, align = 'left', min = size) {
  if (!value) return [];
  c.font = font(size, weight);
  while (size > min && c.measureText(value).width > width) {
    size = Math.max(min, size - 2);
    c.font = font(size, weight);
  }
  return wrap(c, value, width).map(text => ({text, x, align, color, weight, size}));
}

// 가장 긴 칸만큼 줄을 잡아 가입금액과 근거가 섞이지 않도록 한다.
function band(...columns) {
  return Array.from({length: Math.max(...columns.map(col => col.length))}, (_, i) => {
    const parts = columns.map(col => col[i]).filter(Boolean);
    return {parts, height: Math.ceil(Math.max(...parts.map(p => p.size)) * 1.32)};
  });
}

// 전체 폭을 써서 합계가 마지막 안의 금액처럼 보이지 않게 한다.
function totalLines(c, total, monthly = false) {
  const label = (monthly ? '월 보험료 합계 ' : '합계 ') + total;
  const lines = band(column(c, label, WIDTH / 2, ROOM - 48, monthly ? 64 : 48, 740, BLUE, 'center', 42));
  return lines.map(line => ({...line, sum:true, height:line.height + (monthly ? 32 : 16)}));
}

// 긴 상품명은 안별로 한 줄씩 넓게 쓰고, 양옆에 안과 출처를 남긴다.
function productLines(c, row, plans, commonNote) {
  return row.cells.flatMap((cell, i) => {
    const name = column(c, cell.text, MARGIN + 136, ROOM - 320, 44, 560, INK);
    if (!commonNote && cell.note) name.push(...column(c, cell.note, MARGIN + 136, ROOM - 320, 42, 500, SUB));
    const plan = column(c, plans[i].label + '안', MARGIN + 24, 96, 46, 700, BLUE);
    const page = column(c, cell.page ? cell.page + '쪽' : '', RIGHT - 16, 150, 42, 500, SUB, 'right');
    const lines = band(plan, name, page);
    if (i < plans.length - 1) lines.at(-1).height += 16;
    return lines;
  });
}

// 한 안에만 적힌 담보는 공란 세 칸을 두는 대신 출처·금액을 이름 옆에 함께 싣는다.
function singleRow(c, row, combine) {
  const cell = row.cells.find(Boolean);
  const source = [row.only, cell.page ? cell.page + '쪽' : '', cell.note].filter(Boolean).join(' · ');
  const total = combine && row.total ? '합계 ' + row.total : '';
  c.font = font(50, 720);
  const amountWidth = Math.min(ROOM * .46, Math.max(c.measureText(cell.text).width, c.measureText(total).width) + 20);
  const leftWidth = ROOM - amountWidth - 78;
  const name = column(c, row.label, MARGIN + 24, leftWidth, 48, 640, INK);
  const amount = column(c, cell.text, RIGHT - 16, amountWidth, 50, 720, INK, 'right', 42);
  const note = column(c, source, MARGIN + 24, leftWidth, 44, 540, SUB);
  const sum = column(c, total, RIGHT - 16, amountWidth, 44, 700, BLUE, 'right', 42);
  return [...band(name, amount), ...band(note, sum)];
}

function rowLines(c, row, model, combine) {
  const premium = row.key === 'premium';
  const lowest = model.plans.filter((_, i) => row.cells[i]?.lowest).map(p => p.label + '안');
  const firstNote = row.cells[0]?.note;
  const commonNote = firstNote && !premium && !row.total && row.cells.every(cell => cell?.note === firstNote) ? firstNote : '';
  const highlight = !combine && premium && lowest.length ? '가장 낮음 · ' + lowest.join(' · ') : commonNote;
  c.font = font(46, 740);
  const titleWidth = highlight ? ROOM - Math.min(ROOM * .52, c.measureText(highlight).width + 20) : ROOM;
  const heading = column(c, row.label, MARGIN + 24, titleWidth - 36, 50, 700, INK);
  const summary = column(c, highlight, RIGHT - 16, ROOM - titleWidth - 16, 46, 740, commonNote ? SUB : BLUE, 'right', 42);
  const lines = band(heading, summary);
  lines.at(-1).height += 10;
  if (row.key === 'product') return [...lines, ...productLines(c, row, model.plans, commonNote)];
  if (combine && !premium && row.total) lines.push(...totalLines(c, row.total));
  const width = ROOM / model.plans.length;
  const values = [], names = [], notes = [];
  row.cells.forEach((cell, i) => {
    const x = MARGIN + width * (i + .5);
    const note = !commonNote && cell?.note, page = cell?.page ? cell.page + '쪽' : '';
    values.push(column(c, cell?.text || '—', x, width - 28, premium ? 60 : 50, premium ? 740 : 560,
      cell ? (!combine && cell.lowest ? BLUE : INK) : SUB, 'center', 42));
    names.push(column(c, cell?.originalName, x, width - 28, 40, 500, SUB, 'center'));
    const annotation = text => column(c, text, x, width - 28, 44, 500, SUB, 'center');
    const source = annotation([note, page].filter(Boolean).join(' · '));
    notes.push(source.length <= 1 ? source : [...annotation(note), ...annotation(page)]);
  });
  lines.push(...band(...values), ...band(...names), ...band(...notes));
  return lines;
}

// 보통 한 항목을 통째로 다음 장에 넘긴다. 한 장보다 긴 경우에만 줄 사이에서 나눈다.
function layout(c, model, combine) {
  const pages = [];
  let page, y, section;
  function newPage() {
    page = {rows: []};
    pages.push(page);
    y = TOP;
    section = '';
  }
  newPage();
  if (combine) {
    page.total = totalLines(c, model.premiumTotal, true);
    y += page.total.reduce((sum, line) => sum + line.height, 0) + 16;
  }
  for (const warning of model.warnings) {
    for (const line of band(column(c, warning, MARGIN, ROOM, 44, 620, BLUE))) {
      if (y + line.height + 18 > BOTTOM) newPage();
      (page.warnings ??= []).push({line, y: y + 10});
      y += line.height;
    }
    y += 18;
  }
  const byPremium = row => Number(row.key === 'premium');
  for (const row of [...model.rows].sort((a, b) => byPremium(b) - byPremium(a))) {
    const lines = row.only ? singleRow(c, row, combine) : rowLines(c, row, model, combine);
    if (combine && row.caution) {
      lines.push(...band(column(c, row.caution, MARGIN + 24, ROOM - 48, 44, 620, BLUE)));
    }
    const category = band(column(c, row.section, MARGIN, ROOM, 46, 720, BLUE));
    // 유난히 긴 분류명은 반복해서 넣지 않고 본문과 함께 나눈다.
    if (category.length > 3) lines.unshift(...category);
    const height = lines.reduce((sum, line) => sum + line.height, 0) + 44;
    const categoryHeight = category.length > 3 ? 0 : category.reduce((sum, line) => sum + line.height, 0) + 34;
    const header = row.only ? 'single' : 'matrix';
    const head = (page.header === header ? 0 : COLUMNS) + (section === row.section ? 0 : categoryHeight);
    if (y > TOP && y + head + height > BOTTOM) newPage();
    let i = 0;
    while (i < lines.length) {
      if (page.header !== header) {
        page.header = header;
        page.rows.push({header, y});
        y += COLUMNS;
      }
      if (section !== row.section) {
        section = row.section;
        if (categoryHeight) page.rows.push({y, height: categoryHeight, lines: category, category: true});
        y += categoryHeight;
      }
      const start = i;
      const top = y;
      y += 44;
      while (i < lines.length && y + lines[i].height <= BOTTOM) y += lines[i++].height;
      if (i === start) throw new Error('항목이 너무 길어 이미지를 만들 수 없어요.');
      page.rows.push({y: top, height: y - top, lines: lines.slice(start, i),
        different: !combine && row.different, premium: row.key === 'premium'});
      if (i < lines.length) newPage();
    }
  }
  return pages;
}

function paint(c, page, plans, mode, title, index, count) {
  function rect(color, x, y, w, h) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function label(text, x, y, size, weight, color, align = 'left') {
    c.font = font(size, weight);
    c.fillStyle = color;
    c.textAlign = align;
    c.fillText(text, x, y);
  }
  function drawLines(lines, y) {
    for (const {parts, height, sum} of lines) {
      if (sum) rect(TINT, MARGIN, y, ROOM, height);
      for (const p of parts) label(p.text, p.x, y + height / 2, p.size, p.weight, p.color, p.align);
      y += height;
    }
  }
  c.textBaseline = 'middle';
  rect(PAPER, 0, 0, WIDTH, HEIGHT);
  themeFrame(c, WIDTH, HEIGHT);
  label(title, MARGIN, 88, 80, 760, INK);
  label(plans.length + '개 설계안   ·   ' + index + ' / ' + count, RIGHT, 94, 46, 580, SUB, 'right');
  rect(INK, MARGIN, TOP - 5, ROOM, 5);
  if (page.total) drawLines(page.total, TOP);
  for (const {line, y} of page.warnings || []) drawLines([line], y);
  for (const row of page.rows) {
    if (row.header) {
      rect(TINT, MARGIN, row.y, ROOM, COLUMNS);
      const y = row.y + COLUMNS / 2;
      if (row.header === 'single') {
        label('한 설계안에만 적힌 보장', MARGIN + 24, y, 46, 700, BLUE);
        label('가입금액', RIGHT - 16, y, 46, 700, BLUE, 'right');
      } else {
        const width = ROOM / plans.length;
        plans.forEach((plan, i) => label(plan.label + '안', MARGIN + width * (i + .5), y, 52, 740, BLUE, 'center'));
      }
      continue;
    }
    if (row.premium) rect('#ffffff', MARGIN, row.y, ROOM, row.height);
    if (row.different) rect(BLUE, MARGIN, row.y + 20, 7, row.height - 40);
    drawLines(row.lines, row.y + (row.category ? 17 : 22));
    rect(row.category ? INK : RULE, MARGIN, row.y + row.height - 2, ROOM, 2);
  }
  rect(INK, MARGIN, BOTTOM + 20, ROOM, 3);
  footer[mode].forEach((text, i) => label(text, MARGIN, BOTTOM + 73 + i * 57, 42, 500, SUB));
}

export async function drawComparison(model, {mode = 'compare', signal, theme='classic'} = {}) {
  signal?.throwIfAborted();
  const combine = mode === 'combine', title = combine ? '조합견적' : '견적비교';
  // 글꼴 조각을 먼저 불러온 다음 같은 글꼴로 줄 수를 재고 그린다.
  const sample = [title, 'ABCD안 개 설계안 월 합계 가장 낮음 한 설계안에만 적힌 보장 가입금액 · 0123456789 / 쪽 —', ...footer[mode], ...model.warnings];
  for (const r of model.rows) {
    sample.push(r.section, r.label, r.only, r.total, r.caution);
    for (const cell of r.cells) if (cell) sample.push(cell.text, cell.note, cell.originalName);
  }
  await document.fonts.load('48px "Pretendard Variable"', [...new Set(sample.join(''))].join(''));
  signal?.throwIfAborted();
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  try {
    const raw = canvas.getContext('2d');
    const c = raw && themeContext(raw, theme);
    if (!c) throw new Error('이미지를 만들 메모리가 부족해요. 다른 창을 닫고 다시 시도해 주세요.');
    const pages = layout(c, model, combine), files = [];
    for (let i = 0; i < pages.length; i++) {
      signal?.throwIfAborted();
      paint(c, pages[i], model.plans, mode, title, i + 1, pages.length);
      files.push({title: title + ' ' + (i + 1) + '장', ...await exportJpegs(canvas)});
    }
    signal?.throwIfAborted();
    return files;
  } finally {
    canvas.width = canvas.height = 1;
  }
}
