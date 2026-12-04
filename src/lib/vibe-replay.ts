// 11월 27~29일, 한국 시간. 종료 시각은 미포함.
export const VIBE_REPLAY_END = Date.parse('2026-11-30T00:00:00+09:00');
export const VIBE_REPLAY_DEADLINE_LABEL = '11월 29일(일) 밤 11시 59분까지 (한국 시간)';
export function isVibeReplayAvailable(now = Date.now()) {
  return now < VIBE_REPLAY_END;
}

export function getVibeReplayCountdown(now: number) {
  const total = Math.max(0, Math.ceil((VIBE_REPLAY_END - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  };
}
