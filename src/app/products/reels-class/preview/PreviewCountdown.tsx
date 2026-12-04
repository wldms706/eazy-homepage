'use client';

import { useEffect, useState } from 'react';

function calc(deadlineMs: number) {
  const now = Date.now();
  const ms = deadlineMs - now;
  if (ms <= 0) return null;
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds };
}

export default function PreviewCountdown({ deadline }: { deadline: string }) {
  const deadlineMs = new Date(deadline).getTime();
  const [remain, setRemain] = useState<ReturnType<typeof calc>>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setRemain(calc(deadlineMs));
    const t = setInterval(() => {
      const r = calc(deadlineMs);
      setRemain(r);
      if (!r) {
        // 만료 시 페이지 새로고침 → 서버에서 만료 UI 렌더
        window.location.reload();
      }
    }, 1000);
    return () => clearInterval(t);
  }, [deadlineMs]);

  if (!mounted) {
    return (
      <div style={{
        background: '#E23434', color: '#fff',
        padding: '12px 20px', textAlign: 'center',
        fontSize: 12, fontWeight: 700, letterSpacing: 0.5,
      }}>
        ⏰ 원장님 계정 · 3일 무료 열람 진행 중
      </div>
    );
  }

  if (!remain) return null;

  const { days, hours, minutes, seconds } = remain;
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div style={{
      background: '#E23434', color: '#fff',
      padding: '12px 20px', textAlign: 'center',
      fontSize: 12, letterSpacing: 0.5, fontWeight: 600,
      position: 'sticky', top: 0, zIndex: 20,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      gap: 14, flexWrap: 'wrap',
    }}>
      <span style={{
        background: 'rgba(0,0,0,0.22)',
        padding: '4px 10px', borderRadius: 100,
        fontWeight: 800, letterSpacing: '0.14em',
      }}>
        ⏰ D-{days}
      </span>
      <span>
        원장님 계정 · 남은 시간{' '}
        <strong style={{
          fontVariantNumeric: 'tabular-nums',
          background: 'rgba(0,0,0,0.22)',
          padding: '2px 8px', borderRadius: 4,
          margin: '0 2px', fontWeight: 800,
        }}>
          {pad(hours)}:{pad(minutes)}:{pad(seconds)}
        </strong>
      </span>
    </div>
  );
}
