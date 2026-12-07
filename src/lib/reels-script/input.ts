export const fields = [
  ['goal', '릴스 목적', '문의 늘리기 / 상담 예약 / 방문 유도 / 브랜드 신뢰'],
  ['target', '어떤 고객인가요?', '나이대, 성별, 현재 고민'],
  ['problem', '고객의 고민 한 문장', '~해서 스트레스예요'],
  ['solution', '고객이 얻는 변화', '기술명보다 어떤 결과를 얻는지 적어주세요'],
  ['questions', '고객이 자주 묻는 질문 3가지', '질문을 한 줄씩 적어주세요'],
  ['cta', '마지막에 원하는 행동', 'DM / 상담 링크 / 저장·팔로우 / 댓글'],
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
