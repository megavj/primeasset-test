// Mac 처리기의 메일 첨부용. worker/render.cjs가 headless Chrome에서 이 모듈을 불러,
// 설계사 화면과 같은 코드(pdf.mjs → ai.mjs buildSummary → editor·artwork)로 요약 이미지를 만든다.
import {convertPdf, releasePdf} from './pdf.mjs?v=6040f09257';
import * as editor from './editor.mjs?v=bc78ec7a9b';
import {buildSummary, summaryFiles} from './ai.mjs?v=2ee78055f6';

export async function renderJob({bytes, name, password, result}) {
  const file = new File([bytes], name || '설계서.pdf', {type:'application/pdf'});
  let asked = 0;
  // 암호는 한 번만 넣어 본다. 틀리면 열지 않고 끝낸다(메일은 요약 글만 보낸다).
  const doc = await convertPdf(file, {onPassword:() => (asked++ || password == null ? null : password)});
  try {
    return summaryFiles(await buildSummary(doc, result, editor));
  } finally {
    releasePdf(doc);
  }
}
