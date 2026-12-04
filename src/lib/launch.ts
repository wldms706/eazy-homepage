// EAZY SETUP 공개 전 잠금 스위치
// 월요일 공개하려면 PUBLIC을 true로 바꾸고 배포하면 끝 (미들웨어·홈 카드·sitemap 모두 이 값을 봄)
export const EAZY_SETUP_PUBLIC = true;

// 비공개 상태에서 원장님이 미리 볼 때 쓰는 열쇠
// /coaching?preview=eazysetup2026 으로 한 번 들어가면 쿠키가 심겨 계속 열림
export const PREVIEW_KEY = 'eazysetup2026';
export const PREVIEW_COOKIE = 'es_preview';

// EAZY SETUP 신청서 마감 시각 (한국시간)
// 이 시각이 지나면 /coaching 의 탈리 신청서가 자동으로 '마감 안내'로 바뀐다.
// 날짜만 고치면 되고, 마감을 취소하려면 아주 먼 날짜로 바꾸면 된다.
export const APPLY_DEADLINE = '2026-08-25T15:00:00+09:00';

export function isApplyOpen(now: number = Date.now()): boolean {
  return now < new Date(APPLY_DEADLINE).getTime();
}

// 1:1 실전 클래스 예약 재오픈 시각 (한국시간)
// 이 시각 전까지는 /products/consulting 결제 폼 대신 '예약 마감' 안내가 뜬다.
// 날짜만 바꾸면 되고, 바로 열려면 지난 날짜로 바꾸면 된다.
// 2026-09-30: 원장 요청으로 신규 결제 중단. 재개는 명시적으로 이 스위치를 해제한다.
export const CONSULTING_SALES_PAUSED = true;
export const CONSULTING_REOPEN = '2026-09-28T00:00:00+09:00';

export function isConsultingOpen(now: number = Date.now()): boolean {
  return !CONSULTING_SALES_PAUSED && now >= new Date(CONSULTING_REOPEN).getTime();
}
