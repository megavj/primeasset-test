import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {comparePlans, comparisonForDisplay} from './compare.mjs';
import {drawComparison} from './compare-art.mjs';

const fixture = name => JSON.parse(readFileSync(new URL('../../../ref/fixtures/' + name + '.json', import.meta.url), 'utf8')).final;
const modelOf = (...names) => comparePlans(names.map(fixture));

// 브라우저·원본 PDF 없이 그리기 명령과 저장 요청을 검사한다. 글꼴 너비는 근삿값이며 JPEG 인코딩은 흉내만 낸다.
function capture(t, onPage = () => {}) {
  const pages = [], canvases = [];
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'document');
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'document', previous);
    else delete globalThis.document;
    for (const canvas of canvases) assert.deepEqual([canvas.width, canvas.height], [1, 1]);
  });
  globalThis.document = {
    fonts: {async load() {}},
    createElement(tag) {
      assert.equal(tag, 'canvas');
      let entries = [];
      const ctx = {
        get size() { return Number(this.font.match(/(\d+)px/)[1]); },
        measureText(text) {
          const em = [...text].reduce((sum, ch) => sum + (/[가-힣]/.test(ch) ? .92 : /[ ,·.]/.test(ch) ? .28 : .64), 0);
          return {width: em * this.size};
        },
        fillRect(x, y, w, h) {
          assert.ok(x >= 0 && y >= 0 && x + w <= canvas.width && y + h <= canvas.height);
        },
        fillText(text, x, y) {
          const width = this.measureText(text).width;
          const left = x - width * ({left:0, center:.5, right:1})[this.textAlign];
          assert.ok(left >= 0 && left + width <= canvas.width, text);
          const top = y - this.size / 2, bottom = y + this.size / 2;
          assert.ok(top >= 0 && bottom <= canvas.height, text);
          for (const other of entries) {
            if (other.bottom > top && other.top < bottom) {
              assert.ok(other.right <= left || left + width <= other.left, text + ' / ' + other.text);
            }
          }
          entries.push({text, x, top, bottom, left, right:left + width});
        },
        drawImage(original) {
          assert.equal(canvas.width, 300);
          assert.ok(original.height > original.width);
        }
      };
      const canvas = {
        getContext(type) { assert.equal(type, '2d'); return ctx; },
        toBlob(callback, type) {
          assert.equal(type, 'image/jpeg');
          if (this.width > 300) {
            pages.push(entries);
            entries = [];
            onPage();
          }
          callback(new Blob(['가상 그림'], {type}));
        }
      };
      canvases.push(canvas);
      return canvas;
    }
  };
  return pages;
}

// 가로로 배치된 다른 안의 글자가 줄 사이에 들어오므로, x 좌표별로 이어서도 확인한다.
function contains(pages, text) {
  const entries = pages.flat();
  const columns = new Map();
  for (const e of entries) columns.set(e.x, (columns.get(e.x) || '') + e.text);
  return [...columns.values()].some(col => col.replace(/\s/g, '').includes(text.replace(/\s/g, '')));
}

test('4개 설계안의 견적비교 이미지에 모든 항목과 출처를 담고 장마다 큰 그림과 작은 그림을 만든다', async t => {
  const pages = capture(t);
  const model = modelOf('care','child','refund','text');
  const snapshot = structuredClone(model);
  const images = await drawComparison(model, {mode:'compare'});
  assert.deepEqual(model, snapshot);
  assert.ok(images.length > 1);
  assert.equal(images.length, pages.length);
  images.forEach(({title, blob, thumbBlob}, i) => {
    assert.equal(title, '견적비교 ' + (i + 1) + '장');
    assert.equal(blob.type, 'image/jpeg');
    assert.equal(thumbBlob.type, 'image/jpeg');
    assert.ok(contains([pages[i]], (i + 1) + ' / ' + pages.length));
  });
  for (const row of model.rows) {
    assert.ok(contains(pages, row.label), row.label);
    if (row.only) assert.ok(contains(pages, row.only));
    for (const cell of row.cells.filter(Boolean)) {
      assert.ok(contains(pages, cell.text), cell.text);
      if (cell.page) assert.ok(contains(pages, cell.page + '쪽'));
      if (cell.note) assert.ok(contains(pages, cell.note), cell.note);
    }
  }
  assert.ok(contains([pages[0]], '가장 낮음 · B안'));
  assert.ok(!contains(pages, model.premiumTotal));
  assert.ok(!contains(pages, '추천'));
});

test('조합견적은 월 합계·담보 합계·중복 주의·피보험자 경고를 보이고 최저가 표시는 하지 않는다', async t => {
  const pages = capture(t);
  const model = modelOf('care','text','child');
  await drawComparison(model, {mode:'combine'});
  assert.ok(contains([pages[0]], '합계 ' + model.premiumTotal));
  assert.ok(contains([pages[0]], '피보험자 정보가 달라'));
  assert.ok(!contains(pages, '가장 낮음'));
  assert.ok(contains(pages, '중복 주의'));
  for (const row of model.rows) {
    if (row.total) assert.ok(contains(pages, '합계 ' + row.total), row.label);
  }
});

test('한 장보다 긴 상품명, 분류, 담보명, 조건도 마지막 글자까지 이어 그린다', async t => {
  const pages = capture(t);
  const model = modelOf('care','text');
  const item = model.rows.find(row => row.only);
  model.rows.find(row => row.key === 'product').cells[0].text = '가상보험'.repeat(100) + '상품끝';
  item.label = '가상담보'.repeat(250) + '담보끝';
  item.section = '가상분류'.repeat(250) + '분류끝';
  item.cells.find(Boolean).note = '가상조건'.repeat(250) + '조건끝';
  await drawComparison(model, {mode:'combine'});
  for (const end of ['상품끝','담보끝','분류끝','조건끝']) assert.ok(contains(pages, end), end);
});

test('화면을 바꾸면 그리던 장에서 중단하고 사용한 캔버스를 해제한다', async t => {
  const controller = new AbortController();
  const pages = capture(t, () => controller.abort());
  await assert.rejects(drawComparison(modelOf('care','child'), {mode:'compare', signal:controller.signal}), {name:'AbortError'});
  assert.equal(pages.length, 1);
});

test('가림 자료 다섯 건의 상품명은 단어 중간에서 끊지 않고 원래 글자를 모두 담는다', async t => {
  const pages = capture(t);
  for (const [file, mode] of [['compare-3-45F','compare'], ['combine-2-30M','combine']]) {
    const path = new URL('../../../ref/real-masked/' + file + '.jobs.json', import.meta.url);
    const model = comparePlans(JSON.parse(readFileSync(path, 'utf8')));
    const start = pages.length;
    await drawComparison(model, {mode});
    const sheets = pages.slice(start), entries = sheets.flat();
    for (const {product} of model.plans) {
      assert.ok(contains(sheets, product));
      for (const word of product.match(/[가-힣a-zA-Z0-9.]+/g))
        assert.ok(entries.some(e => e.text.includes(word)), word);
    }
    for (const row of model.rows) {
      for (const cell of row.cells) {
        if (cell?.originalName) assert.ok(contains(sheets, cell.originalName), cell.originalName);
        if (cell?.note === '파일 이름 기준') assert.ok(contains(sheets, cell.note));
      }
    }
  }
});

test('두 모드의 그림에 세 안의 가입금액과 원명을 맞춰 넣고 조합에서만 합계를 표시한다', async t => {
  const pages = capture(t);
  const path = new URL('../../../ref/real-masked/compare-3-45F.jobs.json', import.meta.url);
  const model = comparisonForDisplay(JSON.parse(readFileSync(path,'utf8')));
  for (const mode of ['compare','combine']) {
    const start = pages.length;
    await drawComparison(model, {mode});
    const sheets = pages.slice(start), entries = sheets.flat();
    for (const value of ['1,000만원','2,000만원','100만원','53,000원','58,966원','질병수술비Ⅱ'])
      assert.ok(contains(sheets,value),value);
    assert.ok(!entries.some(e => /[12]천만원|1백만원|5만3,000원|5만8,966원/.test(e.text)));
    assert.equal(contains(sheets,'합계 3,000만원'),mode === 'combine');
    const heading = entries.findIndex(e => e.text === '질병수술비');
    assert.ok(heading >= 0);
    assert.deepEqual(entries.slice(heading + 1,heading + 1 + (mode === 'combine' ? 4 : 3)).map(e => e.text),
      [...(mode === 'combine' ? ['합계 40만원'] : []),'—','20만원','20만원']);
  }
});

test('담보 제목과 안별 원명은 가운뎃점·괄호·공백에서 줄을 바꾸고 칸에 맞는 단어는 보존한다', async t => {
  const pages = capture(t);
  const model = modelOf('care','text','child','refund');
  const names = ['갑상선암·기타피부암·유사암진단비(건강체할인형)', '건강고지 유사암진단비',
    '(기본계약)유사암진단비', '건강고지(뇌혈관질환진단비)'];
  const label = '갑상선암·기타피부암·유사암진단비·갑상선암·기타피부암·유사암진단비';
  model.rows = [{key:'coverage-0', section:'3대 진단', label,
    cells:names.map(originalName => ({text:'100만원', originalName}))}];
  for (const mode of ['compare','combine']) {
    const start = pages.length;
    await drawComparison(model, {mode});
    const entries = pages.slice(start).flat();
    function checkLines(value, lines) {
      assert.ok(lines.length > 1);
      assert.equal(lines.join('').replace(/\s/g,''), value.replace(/\s/g,''));
      assert.deepEqual(lines.join('\n').match(/[가-힣]+/g), value.match(/[가-힣]+/g));
    }
    const heading = entries.find(e => e.text.startsWith('갑상선암'));
    checkLines(label, entries.filter(e => e.x === heading.x).map(e => e.text));
    names.forEach((name, i) => {
      const header = entries.find(e => e.text === model.plans[i].label + '안');
      const amount = entries.find(e => e.x === header.x && e.text === '100만원');
      checkLines(name, entries.filter(e => e.x === header.x && e.top > amount.bottom).map(e => e.text));
    });
  }
});

test('두 모드 모두 금액 아래 같은 칸에 원명을 작게 넣고 조합 합계는 표 위 중앙에 한 번만 표시한다', async t => {
  const pages = capture(t);
  const model = modelOf('care','text');
  const row = model.rows.find(r => r.label === '골절진단비(치아제외)');
  model.rows = [model.rows.find(r => r.key === 'premium'), row];
  row.cells[0].originalName = '건강고지 골절진단비(치아제외)';
  row.cells[1].originalName = '골절진단비(치아제외)(건강체할인형)';
  for (const mode of ['compare','combine']) {
    const start = pages.length;
    await drawComparison(model, {mode});
    const entries = pages[start];
    const header = entries.find(e => e.text === 'A안');
    const monthly = entries.filter(e => e.text.includes(model.premiumTotal));
    assert.equal(monthly.length, mode === 'combine' ? 1 : 0);
    if (mode === 'combine') {
      assert.ok(monthly[0].bottom < header.top);
      assert.equal(monthly[0].x, 720);
      const sum = entries.find(e => e.text === '합계 ' + row.total);
      assert.equal(sum.x, monthly[0].x);
      assert.ok(sum.bottom < entries.find(e => e.text === row.cells[0].text).top);
    }
    row.cells.forEach((cell, i) => {
      const amount = entries.find(e => e.text === cell.text);
      assert.equal(amount.x, entries.find(e => e.text === model.plans[i].label + '안').x);
      const below = entries.filter(e => e.x === amount.x && e.top > amount.bottom);
      const source = below.find(e => e.text.includes(cell.note));
      const names = below.filter(e => e.bottom < source.top);
      assert.ok(names.every(e => e.bottom - e.top < amount.bottom - amount.top));
      assert.equal(names.map(e => e.text).join('').replace(/\s/g,''), cell.originalName.replace(/\s/g,''));
    });
  }
});
