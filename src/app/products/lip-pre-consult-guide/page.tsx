import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import CheckoutClient from './CheckoutClient';

export const metadata: Metadata = {
  title: '입술 반영구 사전상담지 | 33,000원 · EAZY',
  description: '입술 반영구 원장님을 위한 6페이지 사전상담지 · 입술문신의 이해 · 시술 전 체크리스트 · 중화작업 · 컬러 · 립쉐입 · 사후관리 타임라인. 33,000원 (부가세 포함).',
  alternates: { canonical: 'https://www.jjeen-eazy.com/products/lip-pre-consult-guide' },
  openGraph: {
    title: '입술 반영구 사전상담지 | EAZY',
    description: '입술 시술 전 컴플레인을 줄이는 6페이지 사전상담지',
    images: ['/files/lip-pre-consult-guide/05.jpg'],
  },
};

const PAGES = [
  { no: '01', file: '01.jpg', title: '입술문신의 이해', sub: '점막 특성과 시술 깊이의 이해' },
  { no: '02', file: '02.jpg', title: '시술 전 체크리스트', sub: '입술 시술 전 필수 확인 사항 5가지' },
  { no: '03', file: '03.jpg', title: '중화 작업', sub: '입술 톤 정리 · 색 중화 원리' },
  { no: '04', file: '04.jpg', title: '컬러', sub: '피부톤·라이프스타일별 립 컬러' },
  { no: '05', file: '05.jpg', title: '립 쉐입', sub: '본연 입술 라인을 살린 4가지 디자인' },
  { no: '06', file: '06.jpg', title: '사후관리 타임라인', sub: '시술 직후 ~ 4주까지 회복 관리' },
];

export default function LipPreConsultGuidePage() {
  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
          <Link href="/" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', textDecoration: 'none' }}>← 홈</Link>
        </div>
      </header>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #FFE3E3 0%, #FFC9C9 100%)',
        padding: '140px 24px 60px', textAlign: 'center',
      }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#B23A48', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: 16 }}>
            Lip · Pre-Consultation Guide
          </p>
          <h1 style={{ fontSize: 'clamp(1.7rem, 5vw, 2.6rem)', fontWeight: 900, lineHeight: 1.35, color: '#4A0E0E', marginBottom: 18, wordBreak: 'keep-all' }}>
            입술 시술 컴플레인,<br />
            <span style={{ color: '#B23A48' }}>상담지 한 장이면 반으로 줄어요</span>
          </h1>
          <p style={{ fontSize: 'clamp(0.95rem, 2.4vw, 1.1rem)', color: '#7A2222', lineHeight: 1.85, marginBottom: 26, wordBreak: 'keep-all', fontWeight: 600 }}>
            입술문신의 이해 · 체크리스트 · 중화 · 컬러 · 쉐입 · 사후관리<br />
            현장에서 바로 쓰는 <strong>6페이지 상담 자료</strong>.
          </p>

          <div style={{ display: 'inline-flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <div style={{ background: '#fff', border: '1px solid #FFB3B3', borderRadius: 100, padding: '10px 22px', fontSize: '0.9rem', fontWeight: 800, color: '#B23A48' }}>
              💋 6페이지 · 33,000원 (부가세 포함)
            </div>
          </div>
        </div>
      </section>

      {/* 페이지 미리보기 */}
      <section style={{ padding: '70px 24px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#B23A48', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            Inside · 6 Pages
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 40, wordBreak: 'keep-all' }}>
            상담지 안에 뭐가 들어있냐면요
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18 }}>
            {PAGES.map((p) => (
              <div key={p.no} style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 14px rgba(0,0,0,0.04)' }}>
                <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: '#F5F5F5' }}>
                  <Image
                    src={`/files/lip-pre-consult-guide/${p.file}`}
                    alt={p.title}
                    fill
                    style={{ objectFit: 'cover', filter: 'blur(4px)' }}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.65) 100%)', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-start', padding: 14 }}>
                    <span style={{ background: '#B23A48', color: '#fff', padding: '4px 10px', borderRadius: 100, fontSize: '0.72rem', fontWeight: 900, letterSpacing: '1px' }}>
                      {p.no}
                    </span>
                  </div>
                </div>
                <div style={{ padding: '18px 20px' }}>
                  <p style={{ fontSize: '1rem', fontWeight: 900, color: '#1a1a1a', marginBottom: 4 }}>{p.title}</p>
                  <p style={{ fontSize: '0.82rem', color: '#666', lineHeight: 1.6, wordBreak: 'keep-all' }}>{p.sub}</p>
                </div>
              </div>
            ))}
          </div>

          <p style={{ fontSize: '0.82rem', color: '#999', textAlign: 'center', marginTop: 24, letterSpacing: '0.3px' }}>
            🔒 결제 후 원본 이미지(고해상도) 전체를 내 강의실에서 열람하실 수 있어요.
          </p>
        </div>
      </section>

      {/* 이런 원장님께 추천 */}
      <section style={{ padding: '70px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#B23A48', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            For You
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 32, wordBreak: 'keep-all' }}>
            이런 원장님께 추천드려요
          </h2>

          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 12 }}>
            {[
              '입술 시술 후 컴플레인·재문의가 반복돼서 지친 원장님',
              '초심자에게 시술 설명이 매번 어렵고 시간이 오래 걸리는 원장님',
              '유지기간·색 빠짐·중화 원리를 쉽게 설명하고 싶은 원장님',
              '"쉐입 결정"을 고객이 스스로 편하게 고르게 만들고 싶은 원장님',
              '컨설테이션 = 신뢰라는 걸 알고 계신 원장님',
            ].map((s, i) => (
              <li key={i} style={{ background: '#FFF5F5', border: '1px solid #FFE0E0', borderRadius: 12, padding: '16px 18px', fontSize: '0.95rem', color: '#333', lineHeight: 1.7, paddingLeft: 42, position: 'relative', wordBreak: 'keep-all' }}>
                <span style={{ position: 'absolute', left: 16, top: 16, color: '#B23A48', fontWeight: 900 }}>✓</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 결제 폼 */}
      <section id="buy" style={{ padding: '70px 24px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#B23A48', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            Get It Now
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 8, wordBreak: 'keep-all' }}>
            지금 바로 소장하세요
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#666', textAlign: 'center', lineHeight: 1.8, marginBottom: 32, wordBreak: 'keep-all' }}>
            결제 후 내 강의실에서 즉시 열람·다운로드 가능해요.
          </p>

          <CheckoutClient />
        </div>
      </section>

      {/* 안심 안내 */}
      <section style={{ padding: '30px 24px 80px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <div style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 12, padding: '18px 22px', fontSize: '0.85rem', color: '#666', lineHeight: 1.85 }}>
            💡 <strong style={{ color: '#1a1a1a' }}>디지털 자료 특성상 결제 후 환불이 어렵습니다.</strong><br />
            상세 내용은 위 미리보기 6장 참고 부탁드려요.<br />
            💬 궁금하신 점은 카카오톡 채널로 문의해주세요.
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer style={{ background: '#0f0f0f', color: 'rgba(255,255,255,0.5)', padding: '30px 24px', textAlign: 'center', fontSize: '0.8rem', lineHeight: 1.8 }}>
        <p>EAZY · 대표 정지은 · 사업자등록번호: 542-02-03878</p>
        <p>전화: 010-3757-3918 · 이메일: wldms706@gmail.com</p>
        <p style={{ marginTop: 6 }}>
          <Link href="/refund-policy" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'underline' }}>환불 규정</Link>
        </p>
      </footer>
    </div>
  );
}
