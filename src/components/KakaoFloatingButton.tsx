'use client';

import { useEffect, useState } from 'react';

const CHANNEL_URL = 'http://pf.kakao.com/_yCZQn/friend';
const DISMISS_KEY = 'kakao_floating_dismissed_at';
const DISMISS_HOURS = 24; // 닫고 24시간 동안 안 보임

export default function KakaoFloatingButton() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || 0);
    const hoursAgo = (Date.now() - dismissedAt) / (1000 * 60 * 60);
    if (hoursAgo < DISMISS_HOURS) return;
    const t = setTimeout(() => {
      setVisible(true);
      // 자동으로 5초 후 expand
      setTimeout(() => setExpanded(true), 5000);
    }, 2500);
    return () => clearTimeout(t);
  }, []);

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        right: 16,
        bottom: 16,
        zIndex: 950,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 8,
        pointerEvents: 'auto',
      }}
    >
      {expanded && (
        <div
          style={{
            background: '#fff',
            border: '1px solid #FFE38A',
            borderRadius: 14,
            padding: '12px 14px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
            maxWidth: 280,
            position: 'relative',
            animation: 'kakaoFloatIn 0.35s ease-out',
          }}
        >
          <button
            onClick={dismiss}
            aria-label="닫기"
            style={{
              position: 'absolute', top: 6, right: 6,
              background: 'transparent', border: 'none',
              fontSize: 14, color: '#888', cursor: 'pointer',
              padding: 4, lineHeight: 1,
              fontFamily: 'inherit',
            }}
          >
            ✕
          </button>
          <p style={{
            fontSize: '0.7rem', fontWeight: 800, color: '#B91C1C',
            letterSpacing: '1px', marginBottom: 4, textTransform: 'uppercase',
          }}>
            🎁 무료 자료 알림
          </p>
          <p style={{
            fontSize: '0.85rem', fontWeight: 700, color: '#1a1a1a',
            lineHeight: 1.5, marginRight: 12,
          }}>
            카톡 채널 친구 추가하시면<br />
            <strong style={{ color: '#B91C1C' }}>신규 자료·런칭 정보</strong>를 가장 먼저 받아보세요
          </p>
        </div>
      )}
      <a
        href={CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setExpanded(true)}
        style={{
          background: '#FEE500',
          color: '#000000d9',
          padding: '14px 18px',
          borderRadius: 100,
          fontWeight: 800,
          fontSize: '0.92rem',
          textDecoration: 'none',
          boxShadow: '0 8px 24px rgba(254,229,0,0.6)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          fontFamily: 'inherit',
        }}
      >
        <svg width="20" height="20" viewBox="0 0 18 18" fill="none">
          <path fillRule="evenodd" clipRule="evenodd" d="M9 0.5C4.029 0.5 0 3.591 0 7.415c0 2.487 1.679 4.665 4.196 5.876-.136.479-.876 3.078-.907 3.291 0 0-.018.152.08.21.098.058.214.013.214.013.282-.04 3.269-2.14 3.783-2.5.538.076 1.093.116 1.634.116 4.971 0 9-3.091 9-6.915S13.971 0.5 9 0.5" fill="#000000" />
        </svg>
        카톡 친구 추가
      </a>

      <style>{`
        @keyframes kakaoFloatIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
