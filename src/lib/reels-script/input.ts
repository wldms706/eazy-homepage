export const fields = [
  ['shop', '샵 이름과 확인된 강점', '샵 이름 / 실제 경력이나 상담 절차 등 확인된 사실만 적어주세요'],
  ['goal', '릴스 목적', '문의 늘리기 / 상담 예약 / 방문 유도 / 브랜드 신뢰'],
  ['target', '어떤 고객인가요?', '나이대, 성별, 현재 고민'],
  ['problem', '고객의 고민 한 문장', '~해서 스트레스예요'],
  ['solution', '고객이 얻는 변화', '기술명보다 어떤 결과를 얻는지 적어주세요'],
  ['questions', '고객 걱정 3가지와 실제 답변', '걱정과 실제 답변을 짝지어 3개 적어주세요. 모르는 답변은 미확인이라고 적어주세요.'],
  ['cta', '마지막에 원하는 행동', '예약 경로 하나만: 예) 네이버에서 샵 이름 검색 후 예약'],
] as const;
export type Answers = Record<(typeof fields)[number][0], string>;
export type Hook = { text: string; reason: string };
export type ScriptRow = { time: string; caption: string; scene: string; narration: string };
export function parseInput(value: unknown) {
  if (!value || typeof value !== 'object') throw new Error('입력 내용을 확인해 주세요.');
  const v = value as Record<string, unknown>;
  const answers = {} as Answers;
  for (const [key] of fields) {
    const text = (v.answers as Record<string, unknown> | undefined)?.[key];
    if (typeof text !== 'string' || !text.trim() || text.length > 1200) throw new Error('모든 항목을 1,200자 이내로 작성해 주세요.');
    answers[key] = text.trim();
  }
  if (v.action !== 'hooks' && v.action !== 'script') throw new Error('요청을 확인해 주세요.');
  const hook = typeof v.hook === 'string' ? v.hook.trim() : '';
  if (v.action === 'script' && (!hook || hook.length > 100)) throw new Error('후킹 문장을 선택해 주세요.');
  return { answers, action: v.action, hook };
}
