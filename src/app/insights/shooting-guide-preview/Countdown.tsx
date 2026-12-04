'use client';

import { useEffect, useState } from 'react';

// 만료 시간 · 2026-07-18 23:59:59 KST (원장님 요청 · 3일 한정)
const DEADLINE = new Date('2026-07-18T23:59:59+09:00').getTime();

function calcRemain() {
  const now = Date.now();
  const ms = DEADLINE - now;
  if (ms <= 0) return null;
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds };
}

export default function Countdown() {
  const [remain, setRemain] = useState<ReturnType<typeof calcRemain>>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setRemain(calcRemain());
    const t = setInterval(() => setRemain(calcRemain()), 1000);
    return () => clearInterval(t);
  }, []);

  // SSR 미리 렌더 (하이드레이션 매치용)
  if (!mounted) {
    return (
      <div className="ez-countdown" aria-live="polite">
        <span className="ez-cd-lab">D-3</span>
        <span className="ez-cd-txt">2026년 7월 18일 자정에 이 페이지는 사라집니다</span>
      </div>
    );
  }

  if (!remain) {
    return (
      <div className="ez-countdown expired" aria-live="polite">
        <span className="ez-cd-lab">CLOSED</span>
        <span className="ez-cd-txt">공개 기간이 종료되었습니다</span>
      </div>
    );
  }

  const { days, hours, minutes, seconds } = remain;
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="ez-countdown" aria-live="polite">
      <span className="ez-cd-lab">⏰ D-{days}</span>
      <span className="ez-cd-txt">
        <strong>{pad(hours)}:{pad(minutes)}:{pad(seconds)}</strong> 뒤 이 페이지는 사라집니다
      </span>
    </div>
  );
}

export function ExpiredGuard({ children }: { children: React.ReactNode }) {
  const [expired, setExpired] = useState<boolean | null>(null);

  useEffect(() => {
    const check = () => setExpired(Date.now() > DEADLINE);
    check();
    const t = setInterval(check, 1000);
    return () => clearInterval(t);
  }, []);

  if (expired === null) return <>{children}</>;
  if (expired) {
    return (
      <div style={{
        maxWidth: 640, margin: '0 auto', padding: '120px 32px', textAlign: 'center',
      }}>
        <div style={{ fontSize: '3rem', marginBottom: 20 }}>🔒</div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 12, color: '#131211' }}>
          공개 기간이 종료되었습니다
        </h1>
        <p style={{ fontSize: '0.95rem', color: 'rgba(19,18,17,0.62)', lineHeight: 1.85, marginBottom: 28 }}>
          3일 한정으로 공개했던 &lsquo;릴스 촬영 실전 가이드북 미리보기&rsquo;가 종료됐어요.<br />
          전체 20페이지는 릴스 강의 결제자에게만 제공됩니다.
        </p>
        <a href="/products/reels-class" style={{
          display: 'inline-block',
          background: '#131211', color: '#fff',
          padding: '14px 28px', borderRadius: 100,
          fontSize: '0.9rem', fontWeight: 800, letterSpacing: '0.05em',
          textDecoration: 'none',
        }}>
          릴스 강의 · 209,000원 →
        </a>
      </div>
    );
  }
  return <>{children}</>;
}
