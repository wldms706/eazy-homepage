'use client';

import { useEffect, useState } from 'react';
import { getVibeReplayCountdown, isVibeReplayAvailable, VIBE_REPLAY_END, VIBE_REPLAY_DEADLINE_LABEL } from '@/lib/vibe-replay';

export default function ReplayVideo({ initiallyAvailable }: { initiallyAvailable: boolean }) {
  const [available, setAvailable] = useState(initiallyAvailable);
  const [remaining, setRemaining] = useState<ReturnType<typeof getVibeReplayCountdown> | null>(null);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      clearTimeout(timer);
      const now = Date.now();
      setAvailable(initiallyAvailable && isVibeReplayAvailable(now));
      setRemaining(getVibeReplayCountdown(now));
      if (initiallyAvailable && isVibeReplayAvailable(now)) timer = setTimeout(update, Math.min(VIBE_REPLAY_END - now, 1000));
    };
    update();
    window.addEventListener('focus', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('focus', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [initiallyAvailable]);

  if (!available) return <div role="status" style={{ padding: 28, background: '#F5F5F5', borderRadius: 12, marginBottom: 24, lineHeight: 1.8 }}><strong>다시보기 제공이 종료되었습니다.</strong><p>3일간의 다시보기 제공 기간이 끝났습니다. 수업 후기 작성과 PDF 자료 이메일 발송은 아래에서 계속 이용하실 수 있습니다.</p></div>;
  return <>
    <p style={{ padding: '14px 16px', background: '#F0F4FF', color: '#1744c9', borderRadius: 10, lineHeight: 1.8, marginBottom: 16 }}><strong>다시보기는 3일간만 제공됩니다.</strong><br />{VIBE_REPLAY_DEADLINE_LABEL}</p>
    <div role="timer" aria-label="다시보기 종료까지 남은 시간" aria-live="off" style={{ padding: '20px 16px', marginBottom: 20, border: '1px solid #D6E0FF', borderRadius: 12, background: '#F7F9FF', textAlign: 'center' }}>
      <p style={{ fontSize: 14, fontWeight: 700, color: '#1744c9', marginBottom: 12 }}>다시보기 종료까지 남은 시간</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, fontVariantNumeric: 'tabular-nums' }}>
        {([['days', '일'], ['hours', '시간'], ['minutes', '분'], ['seconds', '초']] as const).map(([key, label]) => (
          <div key={key} style={{ minWidth: 52, padding: '10px 8px', borderRadius: 10, background: '#fff', border: '1px solid #E2E8FF' }}>
            <span style={{ display: 'block', fontSize: 'clamp(24px, 6vw, 34px)', lineHeight: 1.2, fontWeight: 900, color: '#1744c9' }}>{remaining ? String(remaining[key]).padStart(2, '0') : '--'}</span>
            <span style={{ display: 'block', marginTop: 6, fontSize: 12, color: '#555' }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
    <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#111', borderRadius: 12, overflow: 'hidden', marginBottom: 20 }}>
      <iframe title="2026년 11월 26일 바이브코딩 홈페이지 만들기 수업 다시보기"
        src="https://player.mediadelivery.net/embed/678577/f62a61ee-2251-46f5-8e3f-581de3316881?autoplay=false&loop=false&muted=false&preload=true&responsive=true"
        loading="lazy" style={{ border: 0, position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    </div>
  </>;
}
