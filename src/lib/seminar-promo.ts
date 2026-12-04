// 2차 세미나 시작 전까지 노출 (한국 시간). 종료 시각은 미포함.
export const SEMINAR_PROMO_END = Date.parse('2026-12-10T12:00:00+09:00');

export function isSeminarPromoActive(now = Date.now()): boolean {
  return now < SEMINAR_PROMO_END;
}
