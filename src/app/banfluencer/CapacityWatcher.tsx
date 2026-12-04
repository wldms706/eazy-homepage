'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
export default function CapacityWatcher({ soldOut = false }: { soldOut?: boolean }) {
  const router = useRouter();
  useEffect(() => {
    let active = true;
    let refreshed = false;
    const check = async () => {
      try {
        const res = await fetch('/api/seminar/availability', { cache: 'no-store' });
        if (res.ok && (await res.json()).soldOut && active && !soldOut && !refreshed) {
          refreshed = true;
          router.refresh();
        }
      } catch { /* The checkout rechecks availability and fails closed. */ }
    };
    void check();
    const timer = setInterval(check, 15000);
    window.addEventListener('focus', check);
    return () => { active = false; clearInterval(timer); window.removeEventListener('focus', check); };
  }, [router, soldOut]);
  return null;
}
