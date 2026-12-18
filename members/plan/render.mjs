// Mac 처리기의 메일 첨부용. worker/render.cjs가 headless Chrome에서 이 모듈을 불러,
// 설계사 화면과 같은 코드(pdf.mjs → ai.mjs buildSummary → editor·artwork)로 요약 이미지를 만든다.
// 설계사가 결과 화면에서 목적을 바꿨으면 처리기가 그 이름을 result.purpose.pick 에 실어 준다(buildSummary가 그 목적을 먼저 따른다).
import {convertPdf, releasePdf} from './pdf.mjs?v=779deaaafb';
import * as editor from './editor.mjs?v=design3-20261218';
import {buildSummary, summaryFiles} from './ai.mjs?v=design3-20261218';

export async function renderJob({bytes, name, password, result, theme='classic'}) {
  const file = new File([bytes], name || '설계서.pdf', {type:'application/pdf'});
  let asked = 0;
  // 암호는 한 번만 넣어 본다. 틀리면 열지 않고 끝낸다(메일은 요약 글만 보낸다).
  const doc = await convertPdf(file, {onPassword:() => (asked++ || password == null ? null : password)});
  try {
    return summaryFiles(await buildSummary(doc, result, editor, {theme}));
  } finally {
    releasePdf(doc);
  }
}
