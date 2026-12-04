'use client';

import { fbqTrack } from '@/lib/fbq';

const KAKAO = 'http://pf.kakao.com/_yCZQn';
const EMAIL = 'wldms706@gmail.com';

// 지원 CTA — 메타 광고 성과 측정을 위해 Lead 이벤트를 보낸다
export default function ApplyButtons({ compact = false }: { compact?: boolean }) {
  const track = (via: string) => {
    fbqTrack('Lead', {
      content_name: '영상 편집자 채용',
      content_category: 'recruit',
      channel: via,
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <a
        href={KAKAO}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('kakao')}
        style={{
          display: 'block', textAlign: 'center',
          background: '#FEE500', color: '#181600',
          padding: compact ? '16px 24px' : '19px 28px',
          borderRadius: 14,
          fontSize: compact ? '1rem' : '1.05rem', fontWeight: 900,
          textDecoration: 'none', letterSpacing: '-0.02em',
        }}
      >
        💬 카카오톡으로 지원하기
      </a>
      <a
        href={`mailto:${EMAIL}?subject=${encodeURIComponent('[영상 편집자 지원] 성함')}`}
        onClick={() => track('email')}
        style={{
          display: 'block', textAlign: 'center',
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.18)',
          color: 'rgba(255,255,255,0.9)',
          padding: compact ? '15px 24px' : '18px 28px',
          borderRadius: 14,
          fontSize: '0.95rem', fontWeight: 700,
          textDecoration: 'none', letterSpacing: '-0.01em',
        }}
      >
        ✉️ 이메일로 지원하기 · {EMAIL}
      </a>
    </div>
  );
}
