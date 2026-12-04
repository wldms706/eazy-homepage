// 무료 라이브 강의 영상 — 2주 한정 오픈
// 2026-05-21 ~ 2026-06-04 23:59:59 (KST)
export const PROMO_OPEN_UNTIL = new Date('2026-06-04T23:59:59+09:00');

export function isPromoOpen(now: Date = new Date()): boolean {
  return now.getTime() < PROMO_OPEN_UNTIL.getTime();
}

export function getRemainingDays(now: Date = new Date()): number {
  const ms = PROMO_OPEN_UNTIL.getTime() - now.getTime();
  return Math.max(0, Math.ceil(ms / (1000 * 60 * 60 * 24)));
}

// "6월 4일" 형식
export const PROMO_CLOSE_LABEL = '6월 4일';

// ─────────────────────────────────────────────────────
// 다가오는 무료 라이브 (사전 홍보용)
// ─────────────────────────────────────────────────────
export const UPCOMING_LIVE = {
  date: new Date('2026-07-23T20:00:00+09:00'),
  dateLabel: '7월 23일 (수) 저녁 8시',
  shortLabel: '7/23 (수) 20:00',
  title: 'GPT로 매장 홍보 이미지 만들기',
  subtitle: '핀터레스트 감성 사진에 내 얼굴 넣고, 간지나는 매장 콘텐츠 뚝딱',
  ctaHref: '/live-reviews',
  ctaLabel: '후기 남기고 노션 자료 3종 받기 →',
};

export function isUpcomingLiveActive(now: Date = new Date()): boolean {
  // 라이브 당일 자정까지 배너 노출 (라이브 끝난 후에도 그날 하루는 유지)
  const cutoff = new Date(UPCOMING_LIVE.date);
  cutoff.setHours(23, 59, 59, 999);
  return now.getTime() < cutoff.getTime();
}
