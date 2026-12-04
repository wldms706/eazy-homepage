import 'server-only';
import { BRANDING_LESSONS } from './course';
export function buildBrandingWorkbook(slug?: string) {
 const lessons = slug ? BRANDING_LESSONS.filter(l=>l.slug===slug) : BRANDING_LESSONS;
 if (!lessons.length) return null;
 return [
 "# 찐이지 · 우리 샵 선택 이유 만들기\n",
 "샵 이름: \n작성자: \n작성일: \n",
 "## 사용 안내\n\n이 파일을 노션의 가져오기 → 텍스트 및 Markdown으로 불러오세요. 휴대폰에서 가져오기가 보이지 않으면 PC 웹 노션을 사용하세요. 메모 앱에서도 작성할 수 있습니다. 답변은 개인 공간에 저장되며 홈페이지로 자동 제출되지 않습니다. 검토가 필요하면 담당자에게 페이지를 공유하고 열람 권한을 확인하세요.\n\n고객 실명과 연락처 대신 A·B·C를 사용하고, 고객 자료의 공개 동의는 별도로 확인합니다. 실제 고객의 말과 원장님의 해석, 확인할 가설을 구분하세요. 예시는 모두 가상 사례입니다.\n",
 ...lessons.map(l=>[
  "## "+l.no+". "+l.title,
  l.subtitle+"\n\n남길 결과: "+l.output+"\n\n수업: https://www.jjeen-eazy.com/branding-class/"+l.slug,
  "### 오늘의 과제\n\n"+l.task,
  ...l.questions.map((q,i)=>"### "+(i+1)+". "+q+"\n\n답변: \n\n근거: 고객에게 직접 들음 / 기록 확인 / 원장 해석 / 확인할 가설\n"),
  "### 작성 힌트\n\n"+l.hint,
  "### 작성 예시 · 가상 사례\n\n처음 답: "+l.example.before+"\n\n구체화한 답: "+l.example.after+"\n\n"+l.example.note,
  "### 자료와 확인할 것\n\n| 자료 | 출처 / 날짜 | 상태 | 공개 동의 |\n| --- | --- | --- | --- |\n| 작성 | 작성 | 보유 / 추가 수집 / 미확인 | 해당 없음 / 확인 필요 / 확인 완료 |",
  "### 제출 전 확인\n\n"+l.check.map(c=>"- [ ] "+c).join("\n"),
  "### 검토 메모\n\n확인된 사실: \n\n더 물어볼 질문: \n\n사용할 메시지 / 자료: \n\n적용할 곳: \n\n다음 행동 / 담당 / 날짜: \n",
  "### 나의 최종 정리\n\n"+l.output+": \n"
 ].join("\n\n")),
 "## 완성본 · 우리 샵의 기준 한 장\n\n| 항목 | 확정한 내용 | 근거 / 확인 필요 |\n| --- | --- | --- |\n| 원하는 운영 모습 | 작성 | 작성 |\n| 고객 상황과 실제 질문 | 작성 | 작성 |\n| 관리 기준 3개 | 작성 | 작성 |\n| 선택 이유와 증거 | 작성 | 작성 |\n| 고객에게 전할 문장 | 작성 | 작성 |\n| 예약 흐름 | 작성 | 작성 |\n\n### 이번에 바꿀 한 가지\n\n확인된 문제: \n\n적용 내용: \n\n담당 / 적용일: \n\n쓸 수 있는 돈과 시간: \n\n비교할 기록과 기간: \n\n함께 바뀐 조건: \n\n재검토일: \n\n유지 / 수정 / 중단 판단: \n"
 ].join("\n\n---\n\n");
}
