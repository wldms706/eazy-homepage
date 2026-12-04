import type { Metadata } from 'next';
import Link from 'next/link';
import WriteForm from './WriteForm';

export const metadata: Metadata = {
  title: '실전 클래스 후기 작성 | EAZY',
  description: 'EAZY 1:1 뷰티샵 매출 구조 실전 클래스 후기를 남겨주세요.',
  robots: { index: false, follow: false },
};

export default function ConsultingWriteReviewPage() {
  return (
    <div style={{
      background: '#0a0a0a',
      color: '#fff',
      minHeight: '100vh',
      fontFamily: "'SUIT', -apple-system, BlinkMacSystemFont, 'Pretendard', sans-serif",
      WebkitFontSmoothing: 'antialiased',
      letterSpacing: '-0.012em',
    }}>
      {/* Header */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)', height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.05rem', fontWeight: 900, color: '#fff', textDecoration: 'none', letterSpacing: '0.05em' }}>EAZY.</Link>
          <Link href="/products/consulting" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', textDecoration: 'none' }}>← 실전 클래스 페이지</Link>
        </div>
      </header>

      <main style={{ maxWidth: 620, margin: '0 auto', padding: 'clamp(120px,18vw,160px) clamp(24px,6vw,48px) 80px' }}>
        <div style={{ marginBottom: 'clamp(40px,6vw,56px)', textAlign: 'center' }}>
          <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#2A5FFF', marginBottom: 'clamp(20px,3vw,28px)' }}>
            Write a Review
          </span>
          <h1 style={{ fontSize: 'clamp(28px,6vw,42px)', fontWeight: 800, lineHeight: 1.18, letterSpacing: '-0.04em', wordBreak: 'keep-all', marginBottom: 20 }}>
            원장님의 <span style={{ color: '#2A5FFF' }}>진짜 후기</span>를<br />
            남겨주세요
          </h1>
          <p style={{ fontSize: 'clamp(14px,2.9vw,17px)', lineHeight: 1.85, color: 'rgba(255,255,255,0.6)', wordBreak: 'keep-all', maxWidth: 480, margin: '0 auto' }}>
            실전 클래스가 원장님 매장·매출에 어떤 도움이 됐는지<br />
            다음 원장님을 위해 솔직하게 나눠주세요.
          </p>
        </div>

        <WriteForm />
      </main>

      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '32px 24px', textAlign: 'center', fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)' }}>
        <p>EAZY · 대표 정지은</p>
      </footer>
    </div>
  );
}
