'use client';

import { useEffect, useState } from 'react';
import { SECOND_SEMINAR_ADDITIONAL_CAPACITY } from '@/lib/seminar-survey';
import { useRouter } from 'next/navigation';

export type EarlyBirdAvailability = { soldOut: boolean; paidCount: number; capacity: number; remaining: number };

export default function SecondEarlyBird({ initial }: { initial: EarlyBirdAvailability | null }) {
  const [availability, setAvailability] = useState(initial);
  const router = useRouter();
  useEffect(() => {
    setAvailability(initial);
    let active = true;
    let refreshing = false;
    const check = async () => {
      try {
        const response = await fetch('/api/seminar/availability?session=2', { cache: 'no-store' });
        if (!response.ok) throw new Error('unavailable');
        const next: EarlyBirdAvailability = await response.json();
        if (!active) return;
        setAvailability(next);
        if ((!initial || next.soldOut !== initial.soldOut) && !refreshing) {
          refreshing = true;
          router.refresh();
        }
      } catch { if (active) setAvailability(null); }
    };
    const timer = setInterval(check, 15000);
    window.addEventListener('focus', check);
    return () => { active = false; clearInterval(timer); window.removeEventListener('focus', check); };
  }, [initial, router]);

  return <div aria-label="2차 추가 모집 잔여석" style={{ margin: '20px 0', padding: '22px 18px', border: '1px solid #a48539', borderRadius: 16, background: '#1b1810', textAlign: 'center' }}>
    <p style={{ color: '#ead38b', fontSize: 13, fontWeight: 800, letterSpacing: 1 }}>2차 추가 모집 · 추가 100명</p>
    <div aria-live="polite" aria-atomic="true">
      {availability ? <>
        <p style={{ color: '#fff', fontSize: 'clamp(26px,7vw,38px)', fontWeight: 900, lineHeight: 1.4, margin: '12px 0' }}>
          {availability.soldOut ? '추가 모집 마감' : <>마감까지 <strong style={{ color: '#f2d578' }}>{availability.remaining}자리</strong></>}
        </p>
        <p style={{ color: '#ccc', fontSize: 14 }}>추가 {SECOND_SEMINAR_ADDITIONAL_CAPACITY}명 중 {Math.max(0, SECOND_SEMINAR_ADDITIONAL_CAPACITY - availability.remaining)}명 결제 완료</p>
      </> : <p style={{ color: '#ddd', marginTop: 14 }}>잔여석을 확인 중입니다. 잠시 후 다시 확인해주세요.</p>}
    </div>
    {availability && <div role="progressbar" aria-label="2차 추가 모집 신청 현황" aria-valuemin={0} aria-valuemax={SECOND_SEMINAR_ADDITIONAL_CAPACITY} aria-valuenow={Math.max(0, SECOND_SEMINAR_ADDITIONAL_CAPACITY - availability.remaining)} style={{ height: 8, background: '#ffffff22', borderRadius: 8, marginTop: 16, overflow: 'hidden' }}>
      <div style={{ height: '100%', width: `${Math.min(100, Math.max(0, SECOND_SEMINAR_ADDITIONAL_CAPACITY - availability.remaining) / SECOND_SEMINAR_ADDITIONAL_CAPACITY * 100)}%`, background: '#e8c455', borderRadius: 8, transition: 'width 0.4s' }} />
    </div>}
    <p style={{ color: '#aaa', fontSize: 12, lineHeight: 1.7, marginTop: 12 }}>결제 완료 기준 · 15초마다 갱신<br />추가 100명 모집 · 할인가 199,000원</p>
  </div>;
}
