// Keep only cumulative rendering time and page count on this device.
const key = 'plan.conversionTiming.v1';
function readTiming() {
  try {
    const sample = JSON.parse(localStorage.getItem(key));
    if (Number.isFinite(sample?.ms) && sample.ms > 0 &&
        Number.isSafeInteger(sample.pages) && sample.pages > 0) return sample;
  } catch { /* Storage may be unavailable in private browsing. */ }
  return {ms:0, pages:0};
}

export function recordTiming(pages, ms) {
  if (!Number.isSafeInteger(pages) || pages < 1 || !Number.isFinite(ms) || ms <= 0) return;
  const sample = readTiming();
  try { localStorage.setItem(key, JSON.stringify({ms:sample.ms + ms, pages:sample.pages + pages})); }
  catch { /* Estimates can still use the default. */ }
}

function duration(seconds) {
  return seconds < 60 ? seconds + '초' : Math.ceil(seconds / 60) + '분';
}
export function estimateTime(pages, bytes) {
  const sample = readTiming();
  const secondsPerPage = sample.pages ? sample.ms / sample.pages / 1000 : 1.5;
  // Allow extra time for large input files, in addition to page rendering.
  const seconds = pages * secondsPerPage + bytes / (5 * 1024 * 1024);
  const low = duration(Math.max(1, Math.floor(seconds * 0.75)));
  const high = duration(Math.max(1, Math.ceil(seconds * 1.4)));
  return '약 ' + (low === high ? high : low + '~' + high) + ' 걸립니다.';
}
