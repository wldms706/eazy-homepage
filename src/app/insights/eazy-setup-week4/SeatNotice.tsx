'use client';
import { useEffect, useState } from 'react';

type Availability = { soldOut: boolean; paidCount: number; capacity: number; remaining: number };
export default function SeatNotice() {
  const [seats, setSeats] = useState<Availability | null>(null);
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const check = async () => {
      try {
        const response = await fetch('/api/seminar/availability', { cache: 'no-store', signal: controller.signal });
        if (!response.ok) throw new Error('Availability unavailable');
        const result = await response.json();
        if (!Number.isInteger(result.remaining) || !Number.isInteger(result.paidCount)) throw new Error('Invalid availability');
        if (active) setSeats(result);
      } catch { if (active) setSeats(null); }
    };
    void check();
    const timer = setInterval(check, 30000);
    window.addEventListener('focus', check);
    return () => { active = false; controller.abort(); clearInterval(timer); window.removeEventListener('focus', check); };
  }, []);
  return <p aria-live="polite" style={{ color: '#ffe082', fontWeight: 800 }}>
    {!seats ? '신청 페이지에서 남은 자리를 확인해주세요.' : seats.soldOut
      ? '10/26 1차 세미나가 마감되었습니다.'
      : <>{seats.capacity}석 중 {seats.paidCount}명 결제 완료<br/>현재 {seats.remaining}자리 남았습니다.</>}
  </p>;
}
