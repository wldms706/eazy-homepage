import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from './CheckoutClient';

export const metadata: Metadata = {
  title: 'EAZY SETUP 신청 | 300만원~ (부가세 별도)',
  description: '뷰티샵 12주 매출 구조 실행 패키지 — 촬영·노출·광고·블로그·홈페이지·실행관리까지 한 번에. 토스 결제 가능.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/products/silhang-making' },
  openGraph: {
    title: 'EAZY SETUP 신청 | EAZY',
    description: '뷰티샵 매출 구조 실행 패키지 — 300만원~ (부가세 별도) · 10월 모집 마감',
    images: ['https://www.jjeen-eazy.com/about-hero.png'],
    type: 'website',
  },
};

export default function SilhangMakingProductPage() {
  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
          <Link href="/coaching" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', textDecoration: 'none' }}>← 프로그램 소개</Link>
        </div>
      </header>

      {/* Hero */}
      <section style={{ background: '#111111', color: '#fff', padding: '140px 24px 60px', textAlign: 'center' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}>Coaching Program</p>
          <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.6rem)', fontWeight: 900, lineHeight: 1.4, marginBottom: 16, wordBreak: 'keep-all' }}>
            EAZY SETUP<br /><span style={{ color: '#2A5FFF' }}>매출 구조 실행 패키지</span>
          </h1>
          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, wordBreak: 'keep-all' }}>
            12주 매출 구조 실행 패키지<br />
            촬영·노출·광고·블로그·홈페이지·실행관리까지
          </p>
        </div>
      </section>

      {/* Product info */}
      <section style={{ padding: '60px 24px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          {/* 가격 */}
          <div style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 16, padding: 24, marginBottom: 24 }}>
            <p style={{ fontSize: '0.85rem', color: '#888', marginBottom: 4 }}>이번 기수 오픈가</p>
            <p style={{ fontSize: '2rem', fontWeight: 900, color: '#1a1a1a' }}>300만원~</p>
            <p style={{ fontSize: '0.8rem', color: '#666', marginTop: 10, lineHeight: 1.8 }}>
              공급가 3,000,000원 + 부가세 300,000원 · 총 3,300,000원<br />
              추가요금이 발생될 수 있습니다.<br />
              홈페이지·릴스 언어 추가 등 요청 범위에 따라 별도 견적이 안내됩니다.
            </p>
            <p style={{ fontSize: '0.85rem', color: '#888', marginTop: 4 }}>12주 과정 · 1:1 밀착 · 정상가 10,000,000원 상당</p>
          </div>

          {/* 패키지 안내 */}
          <h2 style={{ fontSize: '1.3rem', fontWeight: 900, marginBottom: 16 }}>이 프로그램에 포함된 것</h2>
          <ul style={{ listStyle: 'none', padding: 0, marginBottom: 32 }}>
            {[
              '① 인스타그램 광고 & 콘텐츠 (매장 방문 촬영 + 광고 집행)',
              '② 홈페이지 제작 + 네이버 검색 노출 등록',
              '③ 블로그 매출 시스템 (주 2회 피드백 + 기자단 15명 + 블로그 라이터 1년)',
              '④ 실행관리 & 코칭 (12주 매일 관리 + 그룹 줌 8주 + 1:1 미팅 + 릴스 6개)',
            ].map((item, i) => (
              <li key={i} style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 12, padding: '14px 18px', marginBottom: 8, fontSize: '0.95rem', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <span style={{ width: 24, height: 24, background: '#2A5FFF', color: '#fff', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.75rem', flexShrink: 0, marginTop: 2 }}>✓</span>
                <span style={{ lineHeight: 1.7 }}>{item}</span>
              </li>
            ))}
          </ul>

          {/* 환불 안내 */}
          <div style={{ background: '#F0F4FF', border: '1px solid #C8D6FF', borderRadius: 12, padding: 20, marginBottom: 32 }}>
            <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1a1a1a', marginBottom: 8 }}>📌 결제 전 안내</p>
            <ul style={{ paddingLeft: 18, fontSize: '0.85rem', color: '#444', lineHeight: 1.8, margin: 0 }}>
              <li>프로그램 시작 전이면 100% 환불 가능</li>
              <li>프로그램 시작 후에는 환불 불가</li>
              <li>자세한 내용은 <Link href="/refund-policy" style={{ color: '#2A5FFF', textDecoration: 'underline' }}>환불 규정</Link>을 확인해주세요</li>
            </ul>
          </div>

          {/* 결제 컴포넌트 */}
          <CheckoutClient />
        </div>
      </section>

      {/* 푸터 */}
      <footer style={{ background: '#111111', color: 'rgba(255,255,255,0.5)', padding: '40px 24px', fontSize: '0.8rem', lineHeight: 1.8 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p style={{ fontWeight: 700, color: '#fff', marginBottom: 8 }}>판매자 정보</p>
          <p>상호명: 찐이지 뷰티샵 비지니스 컨설팅 | 대표자명: 정지은</p>
          <p>사업자등록번호: 542-02-03878 | 통신판매업: 제 2025-서울종로-1362 호</p>
          <p>주소: 충청남도 천안시 동남구 풍세면 풍세산단로 290, 104동 504호</p>
          <p>전화번호: 010-3757-3918 | 이메일: wldms706@gmail.com</p>
          <p style={{ marginTop: 12 }}>
            <Link href="/refund-policy" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'underline' }}>환불 규정</Link>
            <span style={{ margin: '0 8px' }}>|</span>
            <Link href="/" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'underline' }}>홈으로</Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
