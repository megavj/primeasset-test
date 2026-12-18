// Theme choice is presentation only. Pagination and text fitting always use the
// original metrics; only the final paint uses the selected palette/typeface.
export const THEMES = Object.freeze(['classic', 'report', 'brochure']);
export const normalizeTheme = value => THEMES.includes(value) ? value : 'classic';
export const THEME_PALETTES = Object.freeze({
  classic: Object.freeze({paper:'#FFF8EB', ink:'#303B59', muted:'#5F6672', accent:'#AE7A17', tint:'#F8E2A7', rule:'#D9D2BE', inverse:'#FFFFFF'}),
  report: Object.freeze({paper:'#FFFFFF', ink:'#182B3B', muted:'#435969', accent:'#183B51', tint:'#EDF2F5', rule:'#BAC7CF', inverse:'#FFFFFF'}),
  brochure: Object.freeze({paper:'#F7F4EC', ink:'#1E3D37', muted:'#43594E', accent:'#1E3D37', tint:'#E7EBDF', rule:'#AFB9AA', inverse:'#F7F4EC'})
});
export const themePalette = value => THEME_PALETTES[normalizeTheme(value)];
const contexts = new WeakMap();
export const themeOf = c => contexts.get(c)?.theme || 'classic';
export const originalContext = c => contexts.get(c)?.target || c;

const papers = new Set(['#FFF8EB','#FFF9E8','#FBF2DB','#FFFEFA','#FCFBF8','#FFFFFF']);
const tints = new Set(['#F8E2A7','#D8E5CC','#E2DCEE','#F2D3C8','#EAE5D5','#F1EBDA','#EDF2FD']);
const rules = new Set(['#D9D2BE','#E9E2D1','#E6DECA','#CFB977','#E2A496','#C7C4BD']);
const accents = new Set(['#AE7A17','#608153','#89689F','#AD6E5D','#B79A4A']);
const muted = new Set(['#5F6672','#8B8674','#5A5646','#697064','#596272','#6A5A2E','#4A5264','#3F4960','#505764']);

function paintColor(value, palette, inverse) {
  const color = typeof value === 'string' ? value.toUpperCase() : value;
  if (papers.has(color)) return palette.paper;
  if (tints.has(color)) return inverse ? palette.accent : palette.tint;
  if (rules.has(color)) return palette.rule;
  if (accents.has(color)) return palette.accent;
  if (muted.has(color)) return palette.muted;
  if (color === '#303B59' || color === '#131824') return palette.ink;
  return value;
}

/** Classic returns the actual context without any wrapping or extra drawing. */
export function themeContext(context, value) {
  const theme = normalizeTheme(value), target = originalContext(context);
  if (theme === 'classic') return target;
  if (themeOf(context) === theme) return context;
  const palette = themePalette(theme), state = {target, theme, inverse:0};
  const proxy = new Proxy(target, {
    get(c, key) {
      if (key === 'fillText') return (text, x, y, maxWidth) => {
        // Retain classic line breaks, labels and page counts. A replacement
        // typeface can only consume the width already reserved for this text.
        const width = c.measureText(text).width;
        c.save();
        const handwritten = /Plan Memo/.test(c.font);
        c.font = c.font.replace(/"Plan Memo (?:Hand|Pen)",\s*/g, '');
        if (handwritten) c.font = c.font.replace(/^(?:normal|400)\s+/, theme === 'report' ? '600 ' : '450 ');
        if (state.inverse) c.fillStyle = palette.inverse;
        // All small copy uses AA dark ink, including former light pencil labels.
        else if (!Object.values(palette).includes(c.fillStyle.toUpperCase()) && c.fillStyle.toUpperCase() !== '#1043A8') c.fillStyle = palette.ink;
        const limit = Number.isFinite(maxWidth) ? Math.min(width, maxWidth) : width;
        if (limit > 0) c.fillText(text, x, y, limit);
        else c.fillText(text, x, y);
        c.restore();
      };
      const member = Reflect.get(c, key, c);
      return typeof member === 'function' ? member.bind(c) : member;
    },
    set(c, key, value) {
      return Reflect.set(c, key, key === 'fillStyle' || key === 'strokeStyle' ? paintColor(value, palette, state.inverse) : value, c);
    }
  });
  contexts.set(proxy, state);
  return proxy;
}

/** The brochure's premium panel is the only reversed (light on dark) text area. */
export function withThemeBand(c, draw) {
  const state = contexts.get(c);
  if (!state || state.theme !== 'brochure') return draw();
  state.inverse++;
  try { return draw(); } finally { state.inverse--; }
}

export function themeFrame(c, width, height) {
  const theme = themeOf(c);
  if (theme === 'classic') return;
  c.save(); c.fillStyle = themePalette(theme).accent;
  if (theme === 'report') c.fillRect(0, 0, width, 12);
  else c.fillRect(0, 0, 16, height);
  c.restore();
}
