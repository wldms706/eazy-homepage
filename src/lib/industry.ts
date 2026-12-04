// 뷰티샵 업종 분류 (라이브 후기, 향후 다른 게시판에도 공용 사용)
export type Industry = 'esthetic' | 'hair' | 'nail' | 'waxing' | 'pmu' | 'eyelash';

export const INDUSTRY_LABELS: Record<Industry, { label: string; emoji: string; bg: string; color: string }> = {
  esthetic: { label: '에스테틱', emoji: '✨', bg: '#FFF1F8', color: '#C0237A' },
  hair: { label: '헤어', emoji: '💇‍♀️', bg: '#FFF1E5', color: '#C0571A' },
  nail: { label: '네일', emoji: '💅', bg: '#FCE7F3', color: '#B91C5C' },
  waxing: { label: '왁싱', emoji: '🪒', bg: '#F0F4FF', color: '#2A5FFF' },
  pmu: { label: '반영구', emoji: '🖋️', bg: '#FFFBE6', color: '#7A5B00' },
  eyelash: { label: '속눈썹', emoji: '👁️', bg: '#E6F7EC', color: '#1F8A4D' },
};

export const INDUSTRY_ORDER: Industry[] = ['esthetic', 'hair', 'nail', 'waxing', 'pmu', 'eyelash'];

export function getIndustryLabel(industry?: string | null) {
  if (!industry || !(industry in INDUSTRY_LABELS)) return null;
  return INDUSTRY_LABELS[industry as Industry];
}
