'use client';
import { useEffect, useState } from 'react';
import { getVibeReplayCountdown } from '@/lib/vibe-replay';
type Access = { status: 'not_started' | 'active' | 'expired'; expiresAt?: number; serverNow?: number; videoUrl?: string };
export default function ReplayVideo() {
  const [access, setAccess] = useState<Access | null>(null);
  const [remaining, setRemaining] = useState<ReturnType<typeof getVibeReplayCountdown> | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [offset, setOffset] = useState(0);
  async function load(start = false) {
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/live-reviews/vibe-coding/access', { method: start ? 'POST' : 'GET', cache: 'no-store' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || '시청 정보를 불러오지 못했어요.');
      setAccess(data); if (data.serverNow) setOffset(data.serverNow - Date.now());
    } catch (e) { setError(e instanceof Error ? e.message : '다시 시도해주세요.'); }
    finally { setBusy(false); }
  }
  useEffect(() => { void load(); }, []);
  useEffect(() => {
    if (access?.status !== 'active' || !access.expiresAt) return;
    const expiresAt = access.expiresAt;
    const update = () => {
      const now = Date.now() + offset;
      setRemaining(getVibeReplayCountdown(expiresAt, now));
      if (now >= expiresAt) setAccess({ status: 'expired', expiresAt });
    };
    update(); const timer = setInterval(update, 1000);
    const focus = () => { update(); void load(); };
    window.addEventListener('focus', focus);
    document.addEventListener('visibilitychange', update);
    return () => { clearInterval(timer); window.removeEventListener('focus', focus); document.removeEventListener('visibilitychange', update); };
  }, [access?.status, access?.expiresAt, offset]);
  return <section aria-label="무료 라이브 영상" style={{ marginBottom: 32 }}>
    {error && <p role="alert" style={{ color: '#b42318', lineHeight: 1.7 }}>{error}</p>}
    {!access && !error && <p role="status">시청 기간을 확인하고 있어요...</p>}
    {(!access || access.status === 'not_started') && <div style={{ padding: 24, background: '#F0F4FF', borderRadius: 12, lineHeight: 1.8 }}>
      <strong>준비되셨을 때 시청을 시작해주세요.</strong>
      <p>아래 버튼을 누른 시점부터 이 계정으로 7일(168시간) 동안 볼 수 있어요. 다시 접속하거나 다른 기기를 사용해도 종료 시각은 같아요.</p>
      <button onClick={() => void load(true)} disabled={busy} style={{ padding: '15px 22px', background: '#1744c9', color: '#fff', border: 0, borderRadius: 9, font: 'inherit', fontWeight: 800, cursor: 'pointer' }}>{busy ? '확인 중...' : '7일 무료 시청 시작하기'}</button>
    </div>}
    {access?.status === 'expired' && <div role="status" style={{ padding: 24, background: '#f5f5f5', borderRadius: 12, lineHeight: 1.8 }}><strong>7일간의 시청 기간이 종료되었습니다.</strong><p>아래 후기 작성과 자료 받기는 계속 이용할 수 있어요.</p></div>}
    {access?.status === 'active' && access.videoUrl && <>
      <div role="timer" aria-label="다시보기 종료까지 남은 시간" style={{ padding: 20, background: '#F0F4FF', borderRadius: 12, marginBottom: 16, lineHeight: 1.8 }}>
        <strong>남은 시청 시간: {remaining ? `${remaining.days}일 ${remaining.hours}시간 ${remaining.minutes}분 ${remaining.seconds}초` : '확인 중'}</strong>
        <p style={{ marginBottom: 0, fontSize: 13 }}>종료: {new Date(access.expiresAt!).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })} (한국 시간)</p>
      </div>
      <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#111', borderRadius: 12, overflow: 'hidden' }}><iframe title="바이브코딩 홈페이지 만들기 무료 라이브 다시보기" src={access.videoUrl} style={{ position: 'absolute', inset: 0, border: 0, width: '100%', height: '100%' }} allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /></div>
    </>}
  </section>;
}
