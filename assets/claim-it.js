/* 보상·전산 답변기의 질문 예시와 새 질문 확인. 서류 처리는 보상에서만 연결한다. */
(function () {
  'use strict';
  const MB = 1024 * 1024;
  const MAX_FILES = 10, FILE_MAX = 40 * MB, TOTAL_MAX = 120 * MB;
  const extension = name => name.slice(name.lastIndexOf('.')).toLowerCase();
  function size(bytes) {
    if (bytes && bytes < MB / 10) return Math.ceil(bytes / 1024) + 'KB';
    return Number((bytes / MB).toFixed(1)) + 'MB';
  }
  function kind(name) {
    if (/진단|소견/.test(name)) return '진단서/소견서';
    if (/손해사정|심사/.test(name)) return '손해사정보고서';
    if (/약관|증권/.test(name)) return '약관/증권';
    if (/검사|의무기록|진료/.test(name)) return '의무기록';
    return '기타 문서';
  }

  function claimAttachments(el, canEdit, mobile) {
    const file = el('file'), drop = el('drop'), picked = el('picked'), list = el('files');
    const files = [];
    const accept = new Set(file.accept.split(','));
    const totalBytes = () => files.reduce((sum, f) => sum + f.size, 0);
    function fileRow(f, index) {
      const row = document.createElement('li');
      const info = document.createElement('span');
      const title = document.createElement('b');
      title.textContent = f.name;
      info.append(title, document.createElement('br'), size(f.size) + ' · ' + kind(f.name));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'g-btn g-btn--ghost';
      remove.dataset.remove = index;
      remove.textContent = '빼기';
      remove.setAttribute('aria-label', f.name + ' 첨부 빼기');
      row.append(info, remove);
      return row;
    }
    function renderFiles(error = '') {
      list.replaceChildren(...files.map(fileRow));
      picked.hidden = !files.length;
      if (!files.length) picked.open = true;
      el('file-usage').textContent = files.length ? files.length + '개 · ' + size(totalBytes()) : '';
      el('file-error').textContent = error;
      file.value = '';
    }
    function addFiles(incoming) {
      if (!canEdit() || !incoming.length) return;
      const previousLength = files.length;
      const messages = [];
      for (const f of incoming) {
        if (files.length >= MAX_FILES) { messages.push('최대 10개까지 첨부할 수 있어요.'); break; }
        if (f.size > FILE_MAX) { messages.push(f.name + ': 파일당 40MB를 넘었어요.'); continue; }
        if (!accept.has(extension(f.name))) { messages.push(f.name + ': 지원하지 않는 형식이에요.'); continue; }
        files.push(f);
      }
      if (totalBytes() > TOTAL_MAX) {
        files.splice(previousLength);
        messages.push('전체 첨부 용량은 120MB까지예요.');
      }
      if (mobile.matches && previousLength < MAX_FILES && files.length === MAX_FILES) picked.open = false;
      el('form-msg').textContent = '';
      renderFiles(messages.join(' '));
    }
    file.addEventListener('change', () => addFiles(file.files));
    list.addEventListener('click', event => {
      const remove = event.target.closest('[data-remove]');
      if (!remove || !canEdit()) return;
      const index = Number(remove.dataset.remove);
      files.splice(index, 1);
      el('form-msg').textContent = '';
      renderFiles();
      (list.querySelector('[data-remove="' + Math.min(index, files.length - 1) + '"]') || file).focus();
    });
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(name => drop.addEventListener(name, event => {
      event.preventDefault();
      drop.classList.toggle('is-drag', canEdit() && (name === 'dragenter' || name === 'dragover'));
      if (name === 'drop') addFiles(event.dataTransfer.files);
    }));

    mobile.addEventListener('change', () => {
      if (mobile.matches && files.length === MAX_FILES) picked.open = false;
    });
    function reset() {
      files.length = 0;
      renderFiles();
    }
    function setBusy(on) {
      file.disabled = on;
      drop.setAttribute('aria-disabled', String(on));
      list.querySelectorAll('[data-remove]').forEach(button => { button.disabled = on; });
    }
    return {files, reset, setBusy};
  }

  window.paAnswerForm = function (prefix, canEdit, clearQuestion) {
    const el = name => document.getElementById(prefix + '-' + name);
    const form = el('form'), input = el('q'), dialog = el('clear-dialog');
    const mobile = matchMedia('(max-width:640px)');
    const upload = prefix === 'cl' ? claimAttachments(el, canEdit, mobile) : null;
    const suggestions = form.querySelector('.tool-suggestions');
    const examples = form.querySelector('.tool-examples');
    const group = examples.querySelector('[role="group"]');
    const firstThree = Array.from(group.children).slice(0, 3);

    // 같은 버튼을 옮겨 예시 문구와 키보드 순서가 화면 배치와 일치하도록 한다.
    function arrangeForm() {
      if (mobile.matches) group.prepend(...firstThree);
      else suggestions.append(...firstThree);
      examples.hidden = !group.childElementCount;
      examples.querySelector('summary').textContent = (mobile.matches ? '질문 예시 ' : '다른 질문 예시 ') + group.childElementCount + '개';
    }
    arrangeForm();
    mobile.addEventListener('change', arrangeForm);
    form.addEventListener('click', event => {
      const button = event.target.closest('[data-example]');
      if (!button || !canEdit()) return;
      const separator = input.value && !input.value.endsWith('\n') ? '\n' : '';
      const next = input.value + separator + button.dataset.example;
      if (next.length <= input.maxLength) {
        input.value = next;
        el('form-msg').textContent = '';
        examples.open = false;
      } else {
        el('form-msg').textContent = '글자 수 제한을 넘어 예시를 추가하지 못했습니다.';
      }
      input.focus();
    });

    el('clear').addEventListener('click', () => {
      if (!canEdit()) return;
      if (!input.value.trim() && !upload?.files.length) return clearQuestion();
      if (typeof dialog.showModal === 'function') {
        dialog.hidden = false;
        dialog.showModal();
      } else if (window.confirm(el('clear-title').textContent)) clearQuestion();
    });
    el('clear-cancel').addEventListener('click', () => dialog.close());
    el('clear-confirm').addEventListener('click', () => {
      dialog.close();
      if (canEdit()) clearQuestion();
    });

    function reset() {
      if (dialog.open) dialog.close();
      examples.open = false;
      upload?.reset();
    }
    function setBusy(on) {
      form.querySelectorAll('[data-example]').forEach(button => { button.disabled = on; });
      upload?.setBusy(on);
    }
    return upload ? {files:upload.files, reset, setBusy} : {reset, setBusy};
  };
})();
