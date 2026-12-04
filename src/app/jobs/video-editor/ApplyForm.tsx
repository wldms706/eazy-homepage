'use client';

import { useEffect } from 'react';
import { fbqTrack } from '@/lib/fbq';

// 지원서 (탈리 임베드)
// 페이지 배경이 어두워서 흰 카드 위에 올린다 — transparentBackground 라 그냥 올리면 글씨가 안 보인다.
const EMBED_SRC =
  'https://tally.so/embed/J9PXPo?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1';
const SCRIPT_SRC = 'https://tally.so/widgets/embed.js';

export default function ApplyForm() {
  useEffect(() => {
    // 폼이 화면에 뜬 시점 = 지원 의향 → 메타 광고 성과로 잡는다
    fbqTrack('Lead', {
      content_name: '영상 편집자 채용 · 지원서 열람',
      content_category: 'recruit',
    });

    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div style={{
      background: '#fff',
      borderRadius: 16,
      padding: '10px 12px',
      overflow: 'hidden',
    }}>
      <iframe
        src={EMBED_SRC}
        title="영상 편집자 지원서 (@jjeen_eazy)"
        width="100%"
        height="900"
        style={{
          border: 0,
          display: 'block',
          width: '100%',
          // 자동 높이가 실패해도 작성은 가능하게 최소 높이 확보
          minHeight: 760,
          background: 'transparent',
        }}
      />
    </div>
  );
}
