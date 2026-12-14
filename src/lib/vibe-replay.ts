export const VIBE_REPLAY_SLUG = 'vibe-coding-20261126-seven-days';
export const VIBE_REPLAY_PATH = '/live-reviews/vibe-coding-20261126';
export const VIBE_REPLAY_DURATION_MS = 7 * 24 * 60 * 60 * 1000;

export function getVibeReplayEnd(firstViewedAt: string) {
  return Date.parse(firstViewedAt) + VIBE_REPLAY_DURATION_MS;
}
export function isVibeReplayAvailable(firstViewedAt: string, now = Date.now()) {
  const start = Date.parse(firstViewedAt);
  return Number.isFinite(start) && now >= start && now < getVibeReplayEnd(firstViewedAt);
}
export function getVibeReplayCountdown(expiresAt: number, now = Date.now()) {
  const total = Math.max(0, Math.ceil((expiresAt - now) / 1000));
  return { days: Math.floor(total / 86400), hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60, seconds: total % 60 };
}
