export default function MaterialLinks() {
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18 }}>
    <a href="/api/live-reviews/vibe-coding/material?kind=intake" style={{ padding: 14, border: '1px solid #CAD5FF', borderRadius: 9, color: '#1744c9', fontWeight: 700 }}>사전 인터뷰 작성지 PDF 받기 · 6페이지</a>
    <a href="/api/live-reviews/vibe-coding/material?kind=guide" style={{ padding: 14, border: '1px solid #CAD5FF', borderRadius: 9, color: '#1744c9', fontWeight: 700 }}>홈페이지 제작 실습 가이드 PDF 받기 · 18페이지</a>
  </div>;
}
