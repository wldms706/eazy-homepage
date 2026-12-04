'use client';

const CHANNEL_URL = 'http://pf.kakao.com/_yCZQn/friend';

export default function KakaoChannelButton({
  label = '카카오톡 채널 친구 추가',
  size = 'md',
  fullWidth = false,
}: {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}) {
  const sizes = {
    sm: { padding: '10px 16px', fontSize: '0.82rem' },
    md: { padding: '14px 22px', fontSize: '0.95rem' },
    lg: { padding: '18px 28px', fontSize: '1.05rem' },
  };
  const s = sizes[size];

  return (
    <a
      href={CHANNEL_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: fullWidth ? 'block' : 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        textAlign: 'center',
        background: '#FEE500',
        color: '#000000d9',
        padding: s.padding,
        borderRadius: 12,
        fontWeight: 800,
        fontSize: s.fontSize,
        textDecoration: 'none',
        boxShadow: '0 4px 12px rgba(254,229,0,0.4)',
        width: fullWidth ? '100%' : 'auto',
        fontFamily: 'inherit',
        border: 'none',
        cursor: 'pointer',
      }}
    >
      <svg width="20" height="20" viewBox="0 0 18 18" fill="none" style={{ flexShrink: 0 }}>
        <path fillRule="evenodd" clipRule="evenodd" d="M9 0.5C4.029 0.5 0 3.591 0 7.415c0 2.487 1.679 4.665 4.196 5.876-.136.479-.876 3.078-.907 3.291 0 0-.018.152.08.21.098.058.214.013.214.013.282-.04 3.269-2.14 3.783-2.5.538.076 1.093.116 1.634.116 4.971 0 9-3.091 9-6.915S13.971 0.5 9 0.5" fill="#000000" />
      </svg>
      {label}
    </a>
  );
}
