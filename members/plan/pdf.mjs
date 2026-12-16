// Only static, same-origin PDF.js resources are fetched. Document bytes enter via File.arrayBuffer().
import {
  getDocument, GlobalWorkerOptions, PasswordResponses, Util, VerbosityLevel
} from '../../assets/vendor/pdfjs/5.6.205/pdf.min.mjs';

const assets = new URL('../../assets/vendor/pdfjs/5.6.205/', import.meta.url);
GlobalWorkerOptions.workerSrc = new URL('pdf.worker.min.mjs', assets).href;
const amountUnit = '(?:조|억|천만|백만|십만|만|천|백)?[^\\S\\n]*원';
const quantity = '\\d+(?:,\\d{3})*(?:\\.\\d+)?';
const terms = new RegExp(
  quantity + '\\s*(?:' + amountUnit + '|%\\s*(?:지급)?|회(?:\\s*한도)?|일(?:\\s*(?:이후|이내|이상|미만))?|년(?:\\s*(?:미만|이상|납입|납|만기))?|세\\s*만기)|갱신(?:형)?|만기', 'g'
);
const units = new RegExp('(' + quantity + ')(?:[^\\S\\n]*(' + amountUnit + '|%|개월|년|일|회|세|종|배|건|명|억|만|천))?', 'g');

function numericTokens(value) {
  return Array.from(String(value || '').normalize('NFKC').matchAll(units), match => ({
    label: match[0].trim(), digits: match[1].replaceAll(',', ''), unit: (match[2] || '').replace(/\s/g, '')
  }));
}

export function verifyNumbers(value, sourceText) {
  const tokens = numericTokens(value);
  if (!tokens.length) return {numbers: [], missing: [], verified: false};
  const source = numericTokens(sourceText);
  const numbers = [...new Set(tokens.map(t => t.label))];
  const missing = [...new Set(tokens.filter(t =>
    !source.some(s => s.digits === t.digits && (!t.unit || t.unit === s.unit))
  ).map(t => t.label))];
  return {numbers, missing, verified: numbers.length > 0 && !missing.length};
}

const groups = [
  {title: '가입담보 요약', wording: /가입\s*담보\s*(?:요약|목록|내역)?|담보\s*요약/},
  {title: '가입조건', wording: /가입\s*조건|계약\s*사항|보험료\s*구성/},
  {title: '보장내용', wording: /보장\s*내용|지급\s*(?:기준|조건|사유)/},
  {title: '환급금', wording: /(?:해약|해지|만기)\s*환급/},
  {title: '가입제안서', wording: /가입\s*(?:제안서|설계서)|보험\s*설계서/}
];
const keywords = ['보험료', '지급', '진단', '수술', '갱신', '환급', '가입금액'];

function assessPage(text, number) {
  const head = text.slice(0, 240);
  const matches = groups.map(g => ({...g, hit: text.match(g.wording), inHead: g.wording.test(head)}))
    .filter(g => g.hit).sort((a,b) => Number(b.inHead) - Number(a.inHead)
      // A running header such as '가입설계서' on every page should not hide the page's own topic.
      || Number(a.title === '가입제안서') - Number(b.title === '가입제안서') || a.hit.index - b.hit.index);
  const words = keywords.filter(word => text.includes(word));
  const first = matches[0];
  const keyword = first?.hit[0] || words[0];
  return {
    title: first?.title || (words.length ? words.slice(0, 2).join(' · ') : '원문 ' + number + '쪽'),
    category: first?.title || words[0],
    score: (first?.inHead ? 35 : first ? 15 : 0) + words.length + (keyword ? 1 : 0),
    reason: keyword ? '원문에서 ‘' + keyword + '’ 확인' : text.trim() ? '원문으로 보관한 쪽' : '글자층이 없어 원문으로 보관'
  };
}

function recommend(pages) {
  const ranked = pages.filter(p => !p.excluded && p.score > 0)
    .sort((a,b) => b.score - a.score || a.number - b.number);
  const categories = new Set();
  const firstOfCategory = ranked.filter(p => {
    if (categories.has(p.category)) return false;
    categories.add(p.category);
    return true;
  });
  for (const page of [...new Set([...firstOfCategory, ...ranked])].slice(0,4)) page.recommended = true;
}

export function inferCoverFields(pages) {
  const text = pages.map(p => p.text).join('\n');
  const line = (expression) => text.match(expression)?.[1]?.trim() || '';
  const insurer = line(/(?:보험회사|보험사|회사명)[ \t]*[:：][ \t]*([^\n|]{2,35})/)
    || line(/(?:^|[\s(])([A-Za-z가-힣0-9]{1,15}(?:손해보험|생명보험|화재해상보험|화재|생명))(?:[\s(·/]|$)/m);
  const product = line(/(?:보험\s*상품명|상품명|보험명)[ \t]*[:：]?[ \t]*(?:\n[ \t]*)?([^\n|:：]{3,75})/)
    || line(/(?:^|\n)[ \t]*((?:무배당|\(무\))[^\n|]{2,65}보험[^\n|]{0,15})/);
  // Do not label a single or annual premium as monthly. Require nearby wording for monthly payment.
  const monthlyLabel = '(?:월\\s*(?:납입|납)?\\s*보험료|월납[ /·|\\t]*납입\\s*보험료|보험료\\s*\\(월납\\))';
  const premium = line(new RegExp(monthlyLabel + '[\\s:：]*(?:\\(원\\)\\s*)?(' + quantity + '\\s*' + amountUnit + ')'));
  const payment = line(/(\d+\s*년\s*(?:납입|납))/) || line(/납입\s*기간[\s:：]*(\d+\s*년)/);
  const maturity = line(/(\d+\s*(?:세|년)\s*만기)/) || line(/보험\s*기간[\s:：]*(\d+\s*(?:년|세))/);
  return {insurer,product,premium,payment,maturity};
}

// Project each matched substring along the PDF text baseline, including rotated pages.
function runGeometry(item, style, viewport) {
  const [a,b,c,d,x,y] = Util.transform(viewport.transform, item.transform);
  const angle = Math.atan2(b,a) + (style.vertical ? Math.PI / 2 : 0);
  const height = Math.hypot(c,d);
  return {
    x,y,cos: Math.cos(angle),sin: Math.sin(angle),height,
    advance: (style.vertical ? item.height : item.width) * viewport.scale,
    // Some embedded fonts report no ascent (NaN); fall back so the mark box stays valid.
    ascent: height * Math.min(1.2, Math.max(.5, Number.isFinite(style.ascent) ? style.ascent : .85)),
    family: style.fontFamily || 'sans-serif'
  };
}

function fragmentBounds(run, start, end, measure, viewport) {
  // Some PDFs map an unavailable glyph to U+0000. Native font engines can reject it.
  const str = run.str.replaceAll('\u0000','\uFFFD');
  const g = run.geometry;
  measure.font = '32px ' + g.family;
  const total = measure.measureText(str).width || 1;
  const at = i => g.advance * measure.measureText(str.slice(0,i)).width / total;
  const from = at(start);
  const to = at(end);
  const points = [];
  for (const along of [from,to]) {
    for (const down of [-g.ascent, g.height - g.ascent]) {
      points.push([(g.x + along*g.cos - down*g.sin) / viewport.width,
        (g.y + along*g.sin + down*g.cos) / viewport.height]);
    }
  }
  return points;
}

function extractLayer(layer, viewport) {
  const measure = document.createElement('canvas').getContext('2d');
  const lines = [];
  const found = [];
  const cells = [];
  let runs = [], line = '';
  function finishLine() {
    if (line.trim()) lines.push(line.trim());
    if (line.trim() && runs.length) {
      // Upright text boxes (page fractions) let a table amount find the item name in its row.
      // Trailing blank runs can stretch across the next cell, so measure to the last visible run.
      const a = runs[0].geometry, b = (runs.findLast(r => r.str.trim()) || runs.at(-1)).geometry;
      if (Math.abs(a.sin) < .05) cells.push({text:line.trim(), x0:a.x/viewport.width, x1:(b.x+b.advance)/viewport.width,
        y0:(a.y-a.ascent)/viewport.height, y1:(a.y-a.ascent+a.height)/viewport.height});
    }
    for (const match of line.matchAll(terms)) {
      if (found.length >= 64) break;
      const end = match.index + match[0].length;
      const points = runs.filter(r => r.end > match.index && r.start < end)
        .flatMap(r => fragmentBounds(r, Math.max(0,match.index-r.start), Math.min(r.str.length,end-r.start), measure, viewport));
      if (!points.length) continue;
      const x = Math.max(0, Math.min(...points.map(p=>p[0])));
      const y = Math.max(0, Math.min(...points.map(p=>p[1])));
      const w = Math.min(1, Math.max(...points.map(p=>p[0]))) - x;
      const h = Math.min(1, Math.max(...points.map(p=>p[1]))) - y;
      // The line text lets the automatic summary label a mark (e.g. 암진단비 3,000만원).
      if (w > 0 && h > 0) found.push({text:match[0], x,y,w,h, line:line.trim().slice(0,160),
        before:line.slice(Math.max(0,match.index-40), match.index)});
    }
    runs = [];
    line = '';
  }
  for (const item of layer.items) {
    // Some PDF makers encode word spaces as control glyphs; keep length (geometry) but read them as spaces.
    if (item.str) item.str = item.str.replace(/[\u0001-\u0008\u000b-\u001f\u007f]/g, ' ');
    if (item.str) {
      const geometry = runGeometry(item, layer.styles[item.fontName] || {}, viewport);
      const prev = runs.at(-1)?.geometry;
      if (prev) {
        const dx = geometry.x - (prev.x + prev.advance * prev.cos);
        const dy = geometry.y - (prev.y + prev.advance * prev.sin);
        const across = Math.abs(dy*prev.cos - dx*prev.sin);
        const gap = dx*prev.cos + dy*prev.sin;
        // Separate cells and unrelated text blocks. Closely spaced PDF glyph runs can form one amount.
        if (across > prev.height*.4 || Math.abs(gap) > prev.height*1.8) finishLine();
        else if (gap > prev.height*.16 && !line.endsWith(' ') && !item.str.startsWith(' ')) line += ' ';
      }
      const start = line.length;
      line += item.str;
      runs.push({str:item.str, start, end:line.length, geometry});
    }
    if (item.hasEOL) finishLine();
  }
  finishLine();
  for (const s of found) {
    // Same-row cell to the left whose text contains letters (the item name of a table row).
    const mid = s.y + s.h/2;
    const pad = s.h*.6; // vertically centred cells beside a wrapped neighbour
    const left = cells.filter(c => c.y0 - pad <= mid && c.y1 + pad >= mid && c.x1 <= s.x + .002 && /[가-힣A-Za-z]{2}|^\d+\s*(?:년|개월|세)/.test(c.text))
      .sort((p,q) => q.x1 - p.x1);
    s.rowLabels = left.slice(0,4).map(c => c.text.slice(0,40));
  }
  return {text:lines.join('\n'), suggestions:found};
}

async function readTextLayer(page, signal) {
  // Older WebKit supports stream readers but cannot use PDF.js's for-await over ReadableStream.
  const reader = page.streamTextContent().getReader();
  const layer = {items: [], styles: Object.create(null)};
  try {
    while (true) {
      signal?.throwIfAborted();
      const chunk = await reader.read();
      if (chunk.done) return layer;
      Object.assign(layer.styles, chunk.value.styles);
      layer.items.push(...chunk.value.items);
    }
  } finally {
    reader.releaseLock();
  }
}

function encode(canvas, quality) {
  return new Promise((resolve,reject) => canvas.toBlob(blob =>
    blob ? resolve(blob) : reject(new Error('이미지를 저장할 기기 메모리가 부족합니다.')), 'image/jpeg', quality));
}

async function hashPixels(data) {
  if (!globalThis.crypto?.subtle) return null;
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2,'0')).join('');
}

function nearlyBlank(pixels) {
  // A single small number or mark is a reason to retain the page. Tolerate only a few stray pixels.
  let nonwhite = 0;
  for (let i=0; i<pixels.length; i+=4) {
    if ((pixels[i] < 250 || pixels[i+1] < 250 || pixels[i+2] < 250) && ++nonwhite > 12) return false;
  }
  return true;
}

async function convertPage(page, number, fingerprints, signal) {
  const natural = page.getViewport({scale:1});
  // Bound unusually tall pages to a mobile-safe canvas area while retaining their full aspect ratio.
  const scale = Math.min(1600 / natural.width, 8192 / natural.height,
    Math.sqrt(12_000_000 / (natural.width * natural.height)));
  const viewport = page.getViewport({scale});
  const canvas = document.createElement('canvas');
  const small = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(viewport.width));
  canvas.height = Math.max(1, Math.round(viewport.height));
  const ctx = canvas.getContext('2d', {alpha:false,willReadFrequently:true});
  const rendering = page.render({canvasContext:ctx,viewport,background:'white'});
  const cancel = () => rendering.cancel();
  signal?.addEventListener('abort',cancel,{once:true});
  try {
    await rendering.promise;
    signal?.throwIfAborted();
    let content = {text:'',suggestions:[]};
    let layerReadable = true;
    try {
      content = extractLayer(await readTextLayer(page,signal),viewport);
    } catch {
      signal?.throwIfAborted();
      // A broken text layer does not invalidate the rendered source image.
      layerReadable = false;
    }
    const rating = assessPage(content.text,number);
    if (!layerReadable) rating.reason = '글자층을 읽지 못해 원문으로 보관';
    small.width = Math.min(300, canvas.width);
    small.height = Math.max(1,Math.round(canvas.height * small.width / canvas.width));
    const tiny = small.getContext('2d',{alpha:false,willReadFrequently:true});
    tiny.drawImage(canvas,0,0,small.width,small.height);
    const thumbHash = await hashPixels(tiny.getImageData(0,0,small.width,small.height).data);
    const fullPixels = ctx.getImageData(0,0,canvas.width,canvas.height).data;
    const blank = layerReadable && !content.text.trim() && nearlyBlank(fullPixels);
    let duplicate = 0;
    if (layerReadable && !blank && thumbHash) {
      // A thumbnail match is only a candidate. Compare full-resolution pixels and text before exclusion.
      const fullHash = await hashPixels(fullPixels);
      const key = [canvas.width,canvas.height,thumbHash,fullHash].join('/');
      const previous = fingerprints.get(key) || [];
      duplicate = previous.find(p => p.text === content.text)?.number || 0;
      if (!duplicate) previous.push({number,text:content.text});
      fingerprints.set(key,previous);
    }
    const [blob,thumb] = await Promise.all([encode(canvas,.88),encode(small,.76)]);
    signal?.throwIfAborted();
    return {number,width:canvas.width,height:canvas.height,blob,url:URL.createObjectURL(blob),
      thumbUrl:URL.createObjectURL(thumb), ...content,...rating,recommended:false,excluded:blank || Boolean(duplicate),
      reason:blank ? '글자와 표시가 거의 없는 쪽' : duplicate ? duplicate + '쪽과 이미지와 글자가 동일' : rating.reason};
  } finally {
    signal?.removeEventListener('abort',cancel);
    canvas.width = canvas.height = small.width = small.height = 0;
    page.cleanup();
  }
}

export function releasePdf(result) {
  for (const page of result?.pages || []) {
    URL.revokeObjectURL(page.url);
    URL.revokeObjectURL(page.thumbUrl);
  }
}

// Scanned PDFs have no text layer. A quick look at a few pages decides this before anything is uploaded.
// The first three pages can be picture-only covers or brochures, so the middle and the last page are checked too.
async function probeText(doc, signal) {
  try {
    const total = doc.numPages;
    for (const n of new Set([1,2,3,Math.ceil(total/2),total])) {
      if (n > total) continue;
      const page = await doc.getPage(n);
      try {
        const layer = await readTextLayer(page,signal);
        if (layer.items.reduce((sum,item) => sum + (item.str || '').replace(/\s/g,'').length, 0) >= 20) return true;
      } finally { page.cleanup(); }
    }
    return false;
  } catch {
    signal?.throwIfAborted();
    return true; // Unknown: let the full conversion decide.
  }
}

export async function convertPdf(file, {onReady, onProgress, onPassword, onPage, signal, inspectOnly = false, sourcePage} = {}) {
  const data = await file.arrayBuffer();
  signal?.throwIfAborted();
  const task = getDocument({
    data,
    cMapUrl:new URL('cmaps/',assets).href, cMapPacked:true,
    standardFontDataUrl:new URL('standard_fonts/',assets).href,
    iccUrl:new URL('iccs/',assets).href, wasmUrl:new URL('wasm/',assets).href,
    isEvalSupported:false, enableXfa:false, verbosity:VerbosityLevel.ERRORS,
    // 쪽 그림이 실행할 때마다 똑같이 나오게 한다. 켜 두면 표의 가는 선(그림 마스크)을 작업 스레드가 따로 그려 보내는데, 도착 순서에 따라
    // 같은 PDF의 같은 쪽이 화소 몇 개씩 다르게 그려졌다(하나손보 설계서: 화면 이미지와 메일 첨부가 바이트까지 같지 않았음). 끄면 모든 쪽이 늘 같게 그려진다.
    isOffscreenCanvasSupported:false
  });
  const pages = [];
  let cancelLoad;
  const aborted = new Promise((_,reject) => {
    cancelLoad = () => reject(new DOMException('변환을 취소했습니다.', 'AbortError'));
  });
  signal?.addEventListener('abort',cancelLoad,{once:true});
  task.onPassword = (update,reason) => {
    Promise.resolve().then(() => onPassword?.(reason === PasswordResponses.INCORRECT_PASSWORD))
      .then(password => update(typeof password === 'string' ? password : new Error('PDF 암호 입력을 취소했습니다.')),
        error => update(error instanceof Error ? error : new Error('암호를 확인해 주세요.')));
  };
  try {
    const doc = await Promise.race([task.promise,aborted]);
    // 여러 파일은 접수 전에 글자층과 쪽 수만 보고, 원문을 열 때에만 해당 쪽을 그린다.
    if (inspectOnly) return {pages:doc.numPages, hasText:await probeText(doc,signal)};
    if (sourcePage !== undefined) {
      if (!Number.isInteger(sourcePage) || sourcePage < 1 || sourcePage > doc.numPages) throw new RangeError('원문 쪽을 찾지 못했어요.');
      const page = await doc.getPage(sourcePage);
      pages.push(await convertPage(page,sourcePage,new Map(),signal));
      return {pages};
    }
    if (onReady) await Promise.race([Promise.resolve(probeText(doc,signal)).then(hasText => onReady(doc.numPages,{hasText})),aborted]);
    signal?.throwIfAborted();
    const fingerprints = new Map();
    onProgress?.(0,doc.numPages);
    for (let n=1; n<=doc.numPages; n++) {
      signal?.throwIfAborted();
      const page = await doc.getPage(n);
      pages.push(await convertPage(page,n,fingerprints,signal));
      onPage?.(pages.at(-1));
      onProgress?.(n,doc.numPages);
    }
    recommend(pages);
    return {pages, coverFields:inferCoverFields(pages), text:pages.map(p=>p.text).join('\n')};
  } catch (error) {
    releasePdf({pages});
    signal?.throwIfAborted();
    throw error;
  } finally {
    signal?.removeEventListener('abort',cancelLoad);
    await task.destroy();
  }
}
