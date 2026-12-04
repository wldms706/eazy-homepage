import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from './CheckoutClient';

export const metadata: Metadata = {
  title: '뷰티샵 홈페이지 만들기 · STANDARD 신청 | EAZY',
  description: '다페이지 구성 · 포트폴리오 · 브랜딩 디자인까지. 국내·해외 원장님 모두 신청 가능. 1,100,000원(부가세 포함) 신청 & 결제 페이지.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/products/homepage-standard' },
};

export const dynamic = 'force-dynamic';

const INCLUDED = [
  { icon: '📄', title: '다페이지 구성', desc: '메인 + 시술 소개 + 브랜드 스토리 등 여러 페이지로 구성' },
  { icon: '🎨', title: '브랜딩 디자인', desc: '템플릿이 아니라 원장님 샵 톤에 맞춘 전용 디자인' },
  { icon: '🖼', title: '포트폴리오 섹션', desc: '시술 전후 사진을 제대로 보여주는 갤러리 구성' },
  { icon: '🌐', title: '다국어 지원 가능', desc: '해외 고객을 받으신다면 영문 등 언어 전환까지' },
  { icon: '🔍', title: '구글·네이버 검색 최적화', desc: '"지역+시술" 키워드로 검색 노출되도록 세팅' },
  { icon: '💬', title: '카톡·전화·예약 연결', desc: '고객이 원하는 방식으로 문의·예약 가능' },
];

const PROCESS = [
  { step: '1', title: '결제 완료', desc: '이 페이지에서 1,100,000원 결제 (부가세 포함)', duration: '즉시' },
  { step: '2', title: '카톡 상담', desc: '24시간 내 원장님이 직접 연락 · 요구사항 정리', duration: '1~2일' },
  { step: '3', title: '기획안 확정', desc: '페이지 구성·톤&매너·콘텐츠 확정', duration: '5~7일' },
  { step: '4', title: '제작 & 배포', desc: '실제 제작 → 도메인 연결 → 오픈', duration: '3~4주' },
];

export default function HomepageStandardPage() {
  return (
    <div style={{
      background: '#FAFAFA',
      minHeight: '100vh',
      fontFamily: "'SUIT', -apple-system, BlinkMacSystemFont, 'Pretendard', sans-serif",
      WebkitFontSmoothing: 'antialiased',
      letterSpacing: '-0.012em',
      lineHeight: 1.7,
      color: '#1a1a1a',
      wordBreak: 'keep-all',
    }}>
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
          <Link href="/homepage-service" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', textDecoration: 'none' }}>← 제작 사례 보기</Link>
        </div>
      </header>

      <main style={{ maxWidth: 720, margin: '0 auto', padding: '100px 24px 80px' }}>
        {/* Hero */}
        <section style={{ textAlign: 'center', marginBottom: 40 }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2.5px', marginBottom: 14 }}>
            HOMEPAGE · STANDARD
          </p>
          <h1 style={{ fontSize: 'clamp(1.6rem, 5.5vw, 2.1rem)', fontWeight: 900, lineHeight: 1.4, letterSpacing: '-0.035em', marginBottom: 16 }}>
            제대로 보여주는<br />브랜드 홈페이지
          </h1>
          <p style={{ fontSize: '0.95rem', color: '#666', lineHeight: 1.9 }}>
            한 장짜리로는 담기 어려운 원장님 샵의 이야기를<br />
            여러 페이지에 나눠 제대로 보여드립니다.
          </p>
        </section>

        {/* 가격 */}
        <section style={{
          background: '#111', color: '#fff', borderRadius: 20,
          padding: '32px 24px', textAlign: 'center', marginBottom: 40,
        }}>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: 10 }}>STANDARD 플랜</p>
          <p style={{ fontSize: 'clamp(2rem, 8vw, 2.6rem)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.2 }}>
            1,100,000원
          </p>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', marginTop: 10, lineHeight: 1.8 }}>
            부가세 포함 · 세금계산서 발행 가능<br />
            착수 전까지 100% 환불 가능합니다.
          </p>
        </section>

        {/* 포함 내역 */}
        <section style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 900, marginBottom: 18, letterSpacing: '-0.03em' }}>이런 게 들어갑니다</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {INCLUDED.map((it) => (
              <div key={it.title} style={{
                background: '#fff', border: '1px solid #EBEBEB', borderRadius: 14,
                padding: '18px 20px', display: 'flex', gap: 14, alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: '1.3rem', flexShrink: 0, lineHeight: 1.3 }}>{it.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: 4 }}>{it.title}</p>
                  <p style={{ fontSize: '0.85rem', color: '#888', lineHeight: 1.7 }}>{it.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 진행 절차 */}
        <section style={{ marginBottom: 44 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 900, marginBottom: 18, letterSpacing: '-0.03em' }}>진행 절차</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {PROCESS.map((s) => (
              <div key={s.step} style={{
                display: 'flex', alignItems: 'flex-start', gap: 14,
                background: '#fff', border: '1px solid #EBEBEB', borderRadius: 12, padding: '16px 18px',
              }}>
                <span style={{
                  background: '#2A5FFF', color: '#fff', width: 24, height: 24, borderRadius: '50%',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 900, fontSize: '0.78rem', flexShrink: 0, marginTop: 2,
                }}>{s.step}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.93rem', fontWeight: 800 }}>{s.title}</p>
                  <p style={{ fontSize: '0.83rem', color: '#888', marginTop: 3, lineHeight: 1.7 }}>{s.desc}</p>
                </div>
                <span style={{ fontSize: '0.75rem', color: '#AAA', whiteSpace: 'nowrap', marginTop: 4 }}>{s.duration}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 완성 후 수정·유지 */}
        <section style={{
          background: '#fff', border: '1px solid #EBEBEB', borderRadius: 14,
          padding: '22px 24px', marginBottom: 40,
        }}>
          <p style={{ fontSize: '0.9rem', fontWeight: 800, marginBottom: 10 }}>🛠 완성 후 수정 · 유지</p>
          <p style={{ fontSize: '0.85rem', color: '#888', lineHeight: 1.8 }}>
            완성 후 <strong style={{ color: '#444' }}>6개월간 소소한 수정은 무료</strong>입니다.
            이후에는 간단 수정 30,000원 / 구조 변경 50,000원~ 으로 진행됩니다.
            <br />
            도메인 갱신은 원장님께서 직접 관리하시며, 만료 시 접속이 중단됩니다.
          </p>
        </section>

        {/* 결제 */}
        <section id="checkout">
          <CheckoutClient />
        </section>

        <p style={{ marginTop: 26, fontSize: '0.78rem', color: '#AAA', textAlign: 'center', lineHeight: 1.9 }}>
          궁금한 점이 있으시면 언제든 연락 주세요.<br />
          <Link href="/refund-policy" style={{ color: '#888', textDecoration: 'underline' }}>환불 규정 보기</Link>
        </p>
      </main>
    </div>
  );
}
