const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createHash } = require('node:crypto');
const read = name => fs.readFileSync(path.resolve(__dirname, '..', name), 'utf8');
const css = read('assets/claim.css');
const shared = read('assets/claim-it.js');
const pages = ['claim', 'it'].map(name => ({
  name, key:name==='claim'?'cl':'it',
  html:read('members/'+name+'/index.html'), js:read('assets/'+name+'.js')
}));

test('두 폼이 질문·전송·오른쪽 카드와 답변·근거에 같은 배치를 쓴다', () => {
  for (const {html} of pages) {
    const classes = [...html.matchAll(/class="([^"]+)"/g)].flatMap(m=>m[1].split(' '));
    const form = ['tool-form','tool-entry','tool-submit','tool-side','tool-progress','tool-suggestions','tool-examples'];
    const result = ['tool-result','tool-answer','tool-review','tool-evidence-line','tool-references'];
    for (const name of form) assert.equal(classes.filter(c=>c===name).length,1,name);
    assert.deepEqual(classes.filter(name=>result.includes(name)),result);
    assert.match(html,/<main class="[^"]*answer-tool"/);
    assert.match(html,/href="\/assets\/claim\.css\?v=/);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size, ids.length);
    for (const [,refs] of html.matchAll(/aria-(?:describedby|labelledby)="([^"]+)"/g)) {
      for (const id of refs.split(' ')) assert.ok(ids.includes(id), id);
    }
  }
});

test('로고와 같은 1200px 틀과 좌우 16px, 가용 폭 1120px부터 두 칸', () => {
  assert.match(read('assets/intranet-tokens.css'),/\.g-nav\.pa-site-nav \.g-bar\s*\{[^}]*max-width:1200px;[^}]*padding:8px 16px/);
  assert.match(read('assets/glass.css'),/\.g-sec\{[^}]*margin:0 auto;padding:var\(--sec-y\) 16px/);
  assert.match(css,/\.answer-tool\s*\{\s*max-width:1200px/);
  assert.match(css,/\.tool-app \{container-type:inline-size/);
  assert.match(css,/@container \(min-width:1120px\)\s*\{\s*\.answer-tool :is\(\.tool-form,\.tool-result\)[^{]*\{\s*display:grid;grid-template-columns:var\(--tool-columns\)/);
  assert.match(css,/--tool-columns:minmax\(0,1fr\) 300px;/);
  assert.match(css,/--tool-gap:20px;/);
  assert.match(css,/\.tool-references \{grid-area:1\/2\/4\/3/);
  assert.match(css,/\.tool-side \{\s*grid-area:1\/2\/4\/3/);
  assert.match(css,/\.tool-form :is\(\.tool-entry,\.tool-submit,\.tool-side\) \{[^}]*border:1px solid var\(--p7-line\)/);
  assert.match(css,/\.tool-upload \{\s*display:grid;grid-template-columns:minmax\(0,1fr\)/);
  assert.match(css,/@media \(max-width:640px\)[\s\S]*grid-template-columns:1.35fr 1fr/);
  assert.match(css,/\.tool-result :is\(p,ul,[^)]+\) \{max-width:640px/);
  assert.match(css,/\.tool-result :is\(\.cl-table,\.it-table\) \{[^}]*overflow-x:auto/);
});

test('버전은 파일 내용과 일치하고 공용 폼이 각 전송 스크립트보다 먼저 실행된다', () => {
  for (const {html,name} of pages) {
    const refs = [...html.matchAll(/\/assets\/((?:claim(?:-it)?|it)\.(?:css|js))\?v=([^"]+)/g)];
    assert.deepEqual(refs.map(m=>m[1]),name==='claim'?['claim.css','claim-it.js','claim.js']:['claim.css','it.css','claim-it.js','it.js']);
    for (const [,file,version] of refs) {
      assert.equal(version,createHash('sha256').update(read('assets/'+file)).digest('hex').slice(0,10), file);
    }
  }
});

test('경과·작업 문구·네 단계, 복사 주의·근거 이동·표 접근성과 전송 권한을 유지한다', () => {
  for (const {name,key,html,js} of pages) {
    assert.match(html,/경과 <span id="\w+-elapsed">00:00[\s\S]+?role="status" aria-live="polite"[^>]*>질문을 보내는 중…[\s\S]+?<ol/);
    assert.deepEqual([...html.matchAll(/data-step="(\d)"/g)].map(m=>m[1]),['0','1','2','3']);
    assert.match(html,/aria-describedby="\w+-review"[^>]*>답변 복사<\/button>\s*<\/div>\s*<p [^>]*>실무 검토용/);
    assert.ok(html.includes('href="#'+key+'-evidence" hidden>근거 보기'));
    assert.ok(html.includes('id="'+key+'-evidence" class="pa-h3" tabindex="-1"'));
    assert.match(js,/-jump'\)\.hidden = !(cases|manuals)\.length/);
    assert.match(js,/role="region" tabindex="0" aria-label="답변 표/);
    assert.match(js,/prof\.status !== 'active'/);
    assert.match(js,/paToolSession\(S\.sb, clearSession\)/);
    assert.match(js,/S\.guard\.check\(generation\)/);
    assert.match(js,/if \(S\.busy \|\| !S\.open\) return/);
    assert.match(js,/const link = await S\.connecting; S\.guard\.check\(generation\);\s+if \('error' in link\) throw/); // 서버가 확인하기 전에는 질문을 보내지 않는다
    assert.match(js,/navigator\.clipboard\.writeText\((plain|S\.answer)\)/);
    assert.equal((html.match(/data-example=/g)||[]).length,name==='claim'?3:12);
  }
  assert.match(pages[0].js,/isDoc \? await askDocs\(q, generation\) : await askText\(q, generation\)/);
  assert.match(pages[1].js,/api\('submit', \{ question: q, insurer, task \}, generation\)/);
  assert.doesNotMatch(pages[1].js,/upStart|upChunk|upFinish|docAnswer|editor\.files/);
});

// 파일 본문은 만들지 않고 용량과 파일명으로 실제 첨부 이벤트 처리기를 실행한다.
function makeEditor({html,key}, phone=true) {
  const nodes = new Map();
  let enabled=true;
  function node() {
    return {
      children:[],dataset:{},events:{},open:true,hidden:false,value:'',classList:{toggle(){}},
      get childElementCount(){return this.children.length},
      setAttribute(k,v){this[k]=v}, addEventListener(k,fn){this.events[k]=fn},
      querySelector(k){return get(k)}, querySelectorAll(k){return k==='[data-example]'?buttons:[]},
      append(...items){this.children.push(...items)}, prepend(...items){this.children.unshift(...items)},
      replaceChildren(...items){this.children=items},focus(){},close(){this.open=false}
    };
  }
  function get(k){if(!nodes.has(k)) nodes.set(k,node());return nodes.get(k)}
  const field=suffix=>get(key+'-'+suffix);
  if (key==='cl') field('file').accept=html.match(/multiple accept="([^"]+)"/)[1];
  field('q').maxLength=Number(html.match(/maxlength="(\d+)"/)[1]);
  const buttons=[...html.matchAll(/data-example="([^"]+)"/g)].map(m=>({dataset:{example:m[1]}}));
  get('[role="group"]').children=buttons.slice();
  const media={matches:phone,addEventListener(){}};
  const window={};
  vm.runInNewContext(shared,{
    window,document:{getElementById:id=>html.includes('id="'+id+'"')?get(id):null,createElement:node},matchMedia:()=>media
  });
  const editor=window.paAnswerForm(key,()=>enabled,()=>{});
  function add(...files) {
    field('file').files=files;
    field('file').events.change();
  }
  return {editor,field,add,buttons,disable(){enabled=false;editor.setBusy(true)}};
}
const file=(name,size=1024)=>({name,size});
test('보상 첨부 열 개는 휴대폰에서 접고 PC에서 펼친다. 개수·용량·오류는 계속 보인다',()=>{
  for (const phone of [true,false]) {
    const {editor,field,add}=makeEditor(pages[0],phone);
    add(file('긴_이름_시험.TXT'));
    assert.ok(field('picked').open);
    add(...Array.from({length:9},(_,i)=>file('예시'+i+'.txt')));
    assert.equal(field('picked').open,!phone);
    assert.equal(field('file-usage').textContent,'10개 · 10KB');
    add(file('초과.txt'));
    assert.match(field('file-error').textContent,/10개/);
    assert.equal(field('picked').open,!phone);
    assert.equal(editor.files.length,10);
    const remove=field('files').children[0].children[1];
    assert.equal(remove['aria-label'],'긴_이름_시험.TXT 첨부 빼기');
    field('files').events.click({target:{closest:()=>remove}});
    assert.equal(field('file-usage').textContent,'9개 · 9KB');
    editor.reset();
    assert.equal(editor.files.length,0);
    assert.ok(field('picked').hidden);
  }
});

test('보상 형식·40MB·120MB 경계 검사, 합계 초과 시 기존 파일 보존, 처리 중 추가 금지',()=>{
  const {editor,add,field,disable}=makeEditor(pages[0]);
  const mb=1024*1024;
  add(file('예시.exe'),file('큼.pdf',40*mb+1));
  assert.match(field('file-error').textContent,/형식.*40MB/);
  add(file('1.pdf',40*mb));
  add(file('2.pdf',40*mb),file('3.pdf',40*mb),file('4.pdf',1));
  assert.equal(editor.files.length,1);
  assert.match(field('file-error').textContent,/120MB/);
  add(file('2.pdf',40*mb),file('3.pdf',40*mb));
  assert.equal(field('file-usage').textContent,'3개 · 120MB');
  editor.reset();
  disable();
  add(file('추가.pdf'));
  assert.equal(editor.files.length,0);
  assert.equal(field('file').disabled,true);
});

test('전산 보조 칸은 직접 선택과 예시 12개만 제공하고 파일 입력을 초기화하지 않는다',()=>{
  const {html,js}=pages[1];
  const side=html.match(/<section class="tool-side"[^>]*>([\s\S]*?)<\/section>/)[1];
  assert.match(side,/보험사·업무 직접 선택[\s\S]+id="it-insurer"[\s\S]+id="it-task"/);
  assert.equal((side.match(/data-example=/g)||[]).length,12);
  assert.doesNotMatch(html,/type="file"|참고 파일|it-(?:file|drop|picked)|tool-upload|질문과 첨부/);
  assert.doesNotMatch(js,/it-(?:file|drop|picked)|data-remove/);
  assert.doesNotMatch(shared,/localOnly|createObjectURL|revokeObjectURL|내 기기에서/);
  const {editor,buttons}=makeEditor(pages[1]);
  assert.ok(!('files' in editor));
  editor.reset();
  editor.setBusy(true);
  assert.ok(buttons.every(b=>b.disabled));
  editor.setBusy(false);
  assert.ok(buttons.every(b=>!b.disabled));
});

test('전산 예시는 원문을 덧붙이고 800자 초과·대기 중에는 입력을 보존한다',()=>{
  const {field,buttons,disable}=makeEditor(pages[1]);
  assert.equal(new Set(buttons.map(b=>b.dataset.example)).size,12);
  const input=field('q');
  const click=b=>field('form').events.click({target:{closest:()=>b}});
  for (const button of buttons) {
    input.value='작성 중';
    click(button);
    assert.equal(input.value,'작성 중\n'+button.dataset.example);
  }
  input.value='가'.repeat(800);
  click(buttons[0]);
  assert.equal(input.value,'가'.repeat(800));
  assert.match(field('form-msg').textContent,/글자 수 제한/);
  disable();
  input.value='질문';
  click(buttons[0]);
  assert.equal(input.value,'질문');
});
