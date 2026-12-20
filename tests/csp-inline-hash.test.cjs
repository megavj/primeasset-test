'use strict';
// 재발 방지(2026-12-20 디자인 재검수 4번): 404.html 의 화면 안 스크립트가 보안 설정(CSP)의 해시와 어긋나 막혔던 문제.
// 모든 html 에서 '화면 안에 직접 적힌 스크립트'의 sha256 이 같은 파일 CSP 의 script-src 에 들어 있는지 확인한다.
// 스크립트 안의 ?v= 값 등 한 글자라도 바뀌면 해시가 달라지므로, html 을 고치면 이 검사가 먼저 알려 준다.
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const ROOT = path.join(__dirname, '..');
const SKIP_DIRS = new Set(['.git', 'node_modules', 'tests']);

function htmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) { if (!SKIP_DIRS.has(entry.name)) htmlFiles(path.join(dir, entry.name), out); }
    else if (entry.name.endsWith('.html')) out.push(path.join(dir, entry.name));
  }
  return out;
}
// 주석 안의 예시 코드는 실행되지 않으므로 뺀다.
const stripComments = html => html.replace(/<!--[\s\S]*?-->/g, '');
// 실행되는 화면 안 스크립트만 고른다: src 가 없고, type 이 없거나 자바스크립트·module 인 것(JSON 같은 자료 묶음은 CSP 대상이 아님).
function inlineScripts(html) {
  const found = [];
  for (const m of stripComments(html).matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    const attrs = m[1];
    if (/(^|\s)src\s*=/i.test(attrs)) continue;
    const type = (attrs.match(/(?:^|\s)type\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i) || []).slice(1).find(v => v != null);
    const kind = (type || '').trim().toLowerCase();
    if (kind && kind !== 'module' && !/^(text|application)\/(java|ecma)script$/.test(kind)) continue;
    found.push(m[2]);
  }
  return found;
}
function cspOf(html) {
  const m = stripComments(html).match(/<meta\b[^>]*http-equiv\s*=\s*["']?Content-Security-Policy["']?[^>]*>/i);
  if (!m) return null;
  const content = m[0].match(/\scontent\s*=\s*"([^"]*)"/i) || m[0].match(/\scontent\s*=\s*'([^']*)'/i);
  return content ? content[1] : '';
}
// script-src-elem → script-src → default-src 순으로 실제 적용되는 목록을 찾는다.
function scriptSources(csp) {
  const directives = new Map(csp.split(';').map(part => part.trim().split(/\s+/)).filter(tokens => tokens[0]).map(tokens => [tokens[0].toLowerCase(), tokens.slice(1)]));
  return directives.get('script-src-elem') || directives.get('script-src') || directives.get('default-src') || null;
}
const sha256 = text => "'sha256-" + createHash('sha256').update(text, 'utf8').digest('base64') + "'";

const files = htmlFiles(ROOT);

test('모든 html 의 화면 안 스크립트 해시가 같은 파일 CSP script-src 에 들어 있다', () => {
  assert.ok(files.length > 300, 'html 파일을 찾지 못했습니다: ' + files.length);
  const problems = [];
  let checked = 0;
  for (const file of files) {
    const html = fs.readFileSync(file, 'utf8');
    const scripts = inlineScripts(html);
    if (!scripts.length) continue;
    const csp = cspOf(html);
    if (csp == null) continue; // CSP 가 없는 화면은 막히지 않는다(이 검사의 대상 아님)
    const sources = scriptSources(csp);
    if (!sources || sources.includes("'unsafe-inline'") && !sources.some(s => /^'(sha(256|384|512)|nonce)-/.test(s))) continue;
    const rel = path.relative(ROOT, file);
    for (const body of scripts) {
      checked++;
      const hash = sha256(body);
      if (!sources.includes(hash)) problems.push(rel + ' → 필요한 해시 ' + hash);
    }
  }
  assert.ok(checked > 300, '검사한 화면 안 스크립트 수가 너무 적습니다: ' + checked);
  assert.deepEqual(problems, [], '화면 안 스크립트가 CSP 에 막힙니다(해시를 갱신하세요):\n' + problems.slice(0, 20).join('\n'));
});

test('404.html: /wiki/ 아래 없는 주소를 처리하는 화면 안 스크립트가 CSP 해시와 맞는다', () => {
  const html = fs.readFileSync(path.join(ROOT, '404.html'), 'utf8');
  const scripts = inlineScripts(html);
  assert.equal(scripts.length, 1);
  assert.match(scripts[0], /\/wiki\/assets\/access\.js\?v=[0-9a-f]{10}/);
  // 스크립트 안의 access.js 버전은 실제 파일과 같아야 한다(버전만 바꾸고 해시를 안 바꾸는 실수를 함께 막는다).
  const version = scripts[0].match(/access\.js\?v=([0-9a-f]{10})/)[1];
  assert.equal(version, createHash('sha256').update(fs.readFileSync(path.join(ROOT, 'wiki/assets/access.js'))).digest('hex').slice(0, 10));
  assert.ok(scriptSources(cspOf(html)).includes(sha256(scripts[0])));
});

test('검사 도구 자체 확인: 자료 묶음(JSON)·주석·외부 스크립트는 세지 않고, 해시가 다르면 잡아낸다', () => {
  const sample = '<meta http-equiv="Content-Security-Policy" content="default-src \'self\'; script-src \'self\' ' + sha256('a()') + '">' +
    '<!-- <script>skip()</script> --><script src="/x.js"></script><script type="application/json">{"a":1}</script><script>a()</script><script type="module">b()</script>';
  assert.deepEqual(inlineScripts(sample), ['a()', 'b()']);
  const sources = scriptSources(cspOf(sample));
  assert.equal(sources.includes(sha256('a()')), true);
  assert.equal(sources.includes(sha256('b()')), false);
});
