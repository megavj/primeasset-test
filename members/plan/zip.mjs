// ZIP "store" records, UTF-8 names, no document bytes leave the browser.
const table = Uint32Array.from({length:256}, (_, value) => {
  for (let bit = 0; bit < 8; bit++) value = (value >>> 1) ^ ((value & 1) ? 0xedb88320 : 0);
  return value >>> 0;
});
async function checksum(blob) {
  let crc = 0xffffffff;
  for (let offset = 0; offset < blob.size; offset += 1024 * 1024) {
    const bytes = new Uint8Array(await blob.slice(offset, offset + 1024 * 1024).arrayBuffer());
    for (const byte of bytes) crc = (crc >>> 8) ^ table[(crc ^ byte) & 255];
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function record(size, signature) {
  const view = new DataView(new ArrayBuffer(size));
  view.setUint32(0, signature, true);
  return view;
}
export async function storeZip(entries, signal) {
  const limit = 0xffffffff;
  if (entries.length >= 65535) throw new Error('선택한 쪽 수를 줄여 주세요.');
  const files = [], directory = [];
  let offset = 0, directorySize = 0;
  for (const {name, blob} of entries) {
    signal?.throwIfAborted();
    const label = new TextEncoder().encode(name);
    const size = blob.size;
    if (offset + size + 30 + label.length >= limit) throw new Error('ZIP 용량이 커서 한 번에 담을 수 없어요. 나누어 선택해 주세요.');
    const crc = await checksum(blob);
    signal?.throwIfAborted();
    const local = record(30, 0x04034b50), central = record(46, 0x02014b50);
    central.setUint16(4, 20, true);
    for (const [view, base] of [[local, 4], [central, 6]]) {
      view.setUint16(base, 20, true);       // extraction version
      view.setUint16(base + 2, 0x0800, true); // UTF-8
      view.setUint16(base + 8, 33, true);  // 1980-01-01 (DOS date)
      view.setUint32(base + 10, crc, true);
      view.setUint32(base + 14, size, true);
      view.setUint32(base + 18, size, true);
      view.setUint16(base + 22, label.length, true);
    }
    central.setUint32(42, offset, true);
    files.push(local.buffer, label, blob);
    directory.push(central.buffer, label);
    offset += 30 + label.length + size;
    directorySize += 46 + label.length;
  }
  if (offset + directorySize >= limit) throw new Error('선택한 쪽을 나누어 저장해 주세요.');
  const end = record(22, 0x06054b50);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return new Blob([...files, ...directory, end.buffer], {type:'application/zip'});
}

export function jpgName(page, order) {
  const pageLabel = page.number + '쪽';
  // 쪽 번호: 0 = 요약 표지, 음수 = 우리가 그린 전체 보장 목록 장(원문 쪽이 아니다), 양수 = 원문 쪽
  const label = !page.number ? '요약표지' : page.number < 0 ? page.title : page.title.endsWith(pageLabel) ? page.title : page.title + '_' + pageLabel;
  const clean = label.normalize('NFC').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '').replace(/\s+/g, '_').slice(0,64);
  return String(order).padStart(2,'0') + '_' + clean + '.jpg';
}
