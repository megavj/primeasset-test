const endpoint = 'https://script.google.com/macros/s/AKfycbw5OEQznDQZZDmdFWFa7lqlnn2zHd8Fs9_iTbGKSJkoVE-vC4as3jvS-ltoqa_9SraJeQ/exec';
const mib = 1024 * 1024;
const downloadHint = '내려받기는 그대로 쓸 수 있어요.';
const $ = id => document.getElementById(id);

function sessionIssue(session) {
  if (!session?.user?.id || !session.access_token) return '내 메일로 받으려면 로그인해 주세요.';
  if (!session.user.email || !session.user.email_confirmed_at) return '가입 메일 인증을 마치면 내 메일로 받을 수 있어요.';
  return '';
}

function maskEmail(email) {
  const [local, domain] = email.split('@');
  return (local.length > 1 ? local.slice(0, Math.min(2, local.length - 1)) : '') + '***@' + domain;
}

function prepare(images, pdf) {
  const files = images.map(({name, blob}) => ({name, blob, type:'image/jpeg'}));
  if (pdf) files.push({name:pdf.name, blob:pdf, type:'application/pdf'});
  const size = files.reduce((sum, file) => sum + file.blob.size, 0);
  if (size > 20 * mib) throw new Error('첨부는 20 MB까지 보낼 수 있어요. 장수를 줄이거나 PDF를 빼 주세요.');
  if (files.length > 30) throw new Error('첨부는 한 번에 30개까지 보낼 수 있어요. 장수를 줄이거나 PDF를 빼 주세요.');
  return {files, size, imageCount:images.length, includesPdf:Boolean(pdf)};
}

function base64(blob, signal) {
  signal.throwIfAborted();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    const abort = () => reader.abort();
    signal.addEventListener('abort', abort, {once:true});
    reader.onloadend = () => {
      signal.removeEventListener('abort', abort);
      if (typeof reader.result === 'string') {
        resolve(reader.result.slice(reader.result.indexOf(',') + 1));
      } else {
        reject(new Error('첨부 파일을 읽지 못했어요.'));
      }
    };
    reader.readAsDataURL(blob);
  });
}

async function post(payload, signal) {
  const response = await fetch(endpoint, {
    method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, credentials:'omit',
    body:JSON.stringify(payload), signal
  });
  const result = await response.json();
  if (!response.ok || result?.ok !== true) {
    const error = new Error(result?.msg || '메일 창구에서 요청을 처리하지 못했어요.');
    error.code = result?.code;
    throw error;
  }
  return result;
}

export function createPlanMail({getSelection}) {
  const dialog = $('mail-dialog');
  let client, ownerId, email, reason = sessionIssue(null);
  let operation, pending;

  function status(message = '', state = '') {
    const el = $('mail-status');
    el.hidden = !message;
    el.dataset.state = state;
    el.textContent = message;
  }
  function failure(message) {
    status(message + ' ' + downloadHint, 'error');
  }
  function eligibility() {
    return {reason, maskedEmail:reason ? '' : maskEmail(email)};
  }
  function update() {
    $('mail-actions').hidden = Boolean(reason);
    $('mail-reason').hidden = !reason;
    $('mail-reason').textContent = reason;
    const {images, reviewed} = getSelection();
    $('mail-open').disabled = Boolean(reason || operation || !images.length || !reviewed);
    $('mail-pdf').disabled = Boolean(reason || operation);
    $('mail-confirm').disabled = Boolean(reason || operation);
  }
  function reset() {
    operation?.abort();
    operation = pending = null;
    if (dialog.open) dialog.close();
    $('mail-summary').textContent = '';
    $('mail-pdf').checked = false;
    status();
    update();
  }
  function setSession(sb, session) {
    client = sb;
    ownerId = session?.user?.id;
    email = session?.user?.email;
    reason = sessionIssue(session);
    reset();
  }
  function accountChanged() {
    return new Error('가입 계정이나 메일이 바뀌었어요. 화면을 다시 열어 주세요.');
  }
  async function freshToken(signal) {
    const {data, error} = await client.auth.getSession();
    signal.throwIfAborted();
    if (error) throw new Error('로그인 정보를 확인하지 못했어요.');
    const session = data?.session;
    reason = sessionIssue(session);
    if (reason) throw new Error(reason);
    if (session.user.id !== ownerId || session.user.email.toLowerCase() !== email.toLowerCase()) {
      reason = accountChanged().message;
      throw new Error(reason);
    }
    return session.access_token;
  }
  async function send(packet) {
    if (operation || reason) return;
    const controller = new AbortController(), signal = controller.signal;
    operation = controller;
    update();
    status('메일을 보내는 중이에요…', 'sending');
    const timer = setTimeout(() => controller.abort(), 120000);
    let submitted = false;
    try {
      const token = await freshToken(signal);
      const recipient = await post({token, ping:true}, signal);
      signal.throwIfAborted();
      if (typeof recipient.email !== 'string' || recipient.email.toLowerCase() !== email.toLowerCase()) {
        reason = accountChanged().message;
        throw new Error(reason);
      }
      const files = [];
      for (const {name, type, blob} of packet.files) {
        files.push({name, type, b64:await base64(blob, signal)});
      }
      const currentToken = await freshToken(signal);
      signal.throwIfAborted();
      submitted = true;
      await post({token:currentToken, title:'설계안 이미지', files}, signal);
      if (operation === controller) {
        const attachments = '이미지 ' + packet.imageCount + (packet.includesPdf ? '장과 원본 PDF를' : '장을');
        status(attachments + ' 보냈어요. 메일함을 확인하세요. 도착까지 몇 분 걸릴 수 있어요.', 'sent');
      }
    } catch (error) {
      if (operation !== controller) return;
      if (['login','email','member'].includes(error.code)) reason = error.message;
      if (signal.aborted || error instanceof TypeError || error instanceof SyntaxError) {
        failure(submitted ? '발송 결과를 확인하지 못했어요. 다시 보내기 전에 메일함을 확인해 주세요.' : '메일 창구에 연결하지 못했어요.');
      } else {
        failure(error.message || '메일을 보내지 못했어요.');
      }
    } finally {
      clearTimeout(timer);
      if (operation === controller) {
        operation = null;
        update();
      }
    }
  }
  $('mail-open').onclick = () => {
    const {images, pdf, reviewed} = getSelection();
    if (reason || operation || !images.length || !reviewed || dialog.open) return;
    const includePdf = $('mail-pdf').checked && pdf;
    try {
      pending = prepare(images, includePdf);
      const mb = Math.max(0.1, pending.size / mib).toFixed(1);
      const attachments = includePdf ? '장과 원본 PDF(총 약 ' + mb + ' MB)를' : '장(약 ' + mb + ' MB)을';
      $('mail-summary').textContent = '선택한 ' + images.length + attachments + ' 가입 메일 ' + maskEmail(email) + '로 보냅니다.';
      status();
      dialog.showModal();
    } catch (error) {
      failure(error.message);
    }
  };
  $('mail-cancel').onclick = () => dialog.close();
  dialog.addEventListener('close', () => {
    if (!dialog.open) {
      pending = null;
      $('mail-summary').textContent = '';
    }
  });
  $('mail-confirm').onclick = () => {
    if (!dialog.open || !pending) return;
    const packet = pending;
    pending = null;
    dialog.close();
    void send(packet);
  };
  async function autoSend({images, pdf}) {
    if (operation) return;
    if (reason) return failure(reason);
    if (!images.length) return status('추천 이미지가 없어 메일을 보내지 않았어요. 보낼 쪽을 고른 뒤 내 메일로 받기를 눌러 주세요.');
    try {
      await send(prepare(images, pdf));
    } catch (error) {
      failure(error.message);
    }
  }
  return {setSession, eligibility, update, reset, autoSend, get busy() { return Boolean(operation); }};
}
