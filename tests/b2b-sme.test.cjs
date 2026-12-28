// 2026-12-25 법인영업 업그레이드 1·2: 중소기업 사전 판단, 안내 문구 분리, 안 맞는 공고 제외
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const R = require('../assets/b2b-review.js'), M = require('../assets/b2b-consult.js');
const window = { B2BReview: R, B2BConsult: M, matchMedia: () => ({ matches: false }), addEventListener() {} };
vm.runInContext(fs.readFileSync(path.join(__dirname, '../assets/b2b.js'), 'utf8'),
  vm.createContext({ window, URL, document: { readyState: 'loading', addEventListener() {} }, setTimeout() {} }));
const C = window.B2BCore; C.S.day = '2026-12-25';
const base = { type: '법인', region: '서울', ind: '도·소매업', products: '화장품', emp: 7, rev: 58 };
const judge = (k, c = {}, title = '시험') => C.judge({ id: 'n', data: { title, regions: ['전국'], cond: { regions: ['전국'], confidence: 'high',
  evidence: [{ field: 'regions', quote: '전국 기업 신청 가능' }, ...(k.ev || [])], ...k } } }, { ...base, ...c });

test('중소기업: 업종별 가장 낮은 매출 기준 이하면 추정 통과, 넘거나 모르면 확인으로 남긴다', () => {
  const sme = c => judge({ targets: ['중소기업'] }, c);
  assert.equal(sme({}).bucket, 'ok');
  assert.ok(sme({}).pass.some(x => x.includes('추정')) && sme({}).note.some(x => x.includes('중소기업확인서')));
  assert.equal(sme({ rev: 1200 }).bucket, 'ok');
  assert.equal(sme({ rev: 1201 }).bucket, 'check');
  assert.equal(sme({ ind: '제조업', rev: 601 }).bucket, 'check');
  assert.equal(sme({ ind: '', rev: 401 }).bucket, 'check');
  assert.equal(sme({ assets: 5000 }).bucket, 'check');
  assert.ok(sme({ rev: null }).ask.includes('연매출(중소기업 여부 확인)'));
  assert.equal(R.group(sme({ rev: null })), 'near');
});
test('안내 문구만 자격에서 빼고, 조건이나 예외가 섞이면 그대로 확인시킨다', () => {
  for (const [text, kind] of [
    ['국세·지방세 체납 기업 제외', 'common'], ['신청일 현재 휴·폐업 중이 아닐 것', 'common'],
    ['제외: 국세·지방세 체납 기업. 단, 유예를 받은 경우는 신청 가능', 'ask'], ['최근 6개월 내 휴업한 화장품 업체 제외', 'ask'],
    ['중소기업확인서 제출 필수', 'sme'], ['중소기업기본법 제2조에 따른 중소기업으로 수출실적 보유', 'ask'],
    ['제출서류: 신청서, 사업자등록증', 'info'], ['제출서류: 화장품제조업 등록필증', 'ask'], ['제출서류: 특허 등록증', 'ask'],
    ['우대: 벤처기업', 'info'], ['자부담 20%', 'info'], ['자부담 30% 확보 증빙', 'ask'],
    ['선착순 60개사(조기 마감 가능)', 'info'], ['방문상담은 홈페이지(코참넷) 사전 예약 필요', 'info'], ['국세·지방세 완납증명서 제출', 'info'],
    ['기업부담금 10% 이상 부담', 'info'], ['선정평가 70점 이상 기업 중 고득점순으로 선정(모집 4개사)', 'info'],
    ['충북도 내 이차전지 관련 기업(모집 규모 5개사)', 'ask'], ['여행업 등록업체 온라인 신청', 'ask'], ['선착순, 신규 입점 기업', 'ask'],
    ['상시근로자 5인 이상, 온라인 신청', 'ask'], ['징수곤란한 부가가치세 체납액일 것', 'ask'], ['공장등록 필수', 'ask']]) assert.equal(C.requirement(text), kind, text);
  const j = judge({ other_required: ['국세·지방세 체납 기업 제외', '자부담 20%'] });
  assert.equal(j.bucket, 'ok'); assert.equal(j.note.length, 2);
  assert.equal(judge({ other_required: ['중소기업확인서 제출 필수'] }, { rev: null }).bucket, 'check');
});
test('업종: 분명히 다른 업종만 제외하고, 모르는 말·겹치는 품목·우대·진출 희망은 남긴다', () => {
  const on = (list, c, ev = [], title) => judge({ industries_include: list, ev }, c, title).bucket;
  assert.equal(on(['여행업']), 'no');
  assert.equal(on(['여행업'], { ind: '문화·콘텐츠·관광', products: '여행' }) === 'no', false);
  assert.equal(on(['여행업', '모르는업종']), 'check');
  assert.equal(on(['의료기기'], {}, [{ field: 'industries_include', quote: '의료기기 진출을 희망하는 기업' }]), 'check');
  assert.equal(on(['여행업'], {}, [{ field: 'industries_include', quote: '여행업 우대' }]), 'check');
  assert.equal(on(['여행업'], { products: '' }), 'check');
  assert.equal(on(['여행업'], { ind: '기타 서비스' }), 'check');
});
test('대상: 단체·기관이 섞이거나 원문에 기업이 있으면 제외하지 않는다', () => {
  assert.equal(judge({ targets: ['농어업인', '예비창업자'] }).bucket, 'no');
  assert.equal(judge({ targets: ['농어업인', '단체·협회'] }).bucket, 'check');
  assert.equal(judge({ targets: ['개인'] }, { type: '개인' }).bucket, 'check');
  assert.equal(judge({ targets: ['개인', '예비창업자'], ev: [{ field: 'targets', quote: '개인 또는 기업' }] }).bucket, 'check');
});
