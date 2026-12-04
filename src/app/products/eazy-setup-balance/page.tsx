import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from './CheckoutClient';

export const metadata: Metadata = {
  title: 'EAZY SETUP 잔금 결제 | EAZY',
  description: '1:1 컨설팅을 먼저 진행하신 원장님을 위한 EAZY SETUP 잔금 결제 페이지.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/products/eazy-setup-balance' },
  // 신청 확정자에게 개별 안내하는 결제 링크 — 검색 노출 차단
  robots: { index: false, follow: false },
};

export const dynamic = 'force-dynamic';

const PACKAGES = [
  {
    num: '01',
    title: '인스타그램 광고 & 콘텐츠',
    items: ['광고용 콘텐츠 기획 (주제 · 구성 · 대사)', '원장님이 찍어 보내주신 소재 편집', '메타 광고 집행 및 운영'],
  },
  {
    num: '02',
    title: '홈페이지 제작 + 네이버 검색 노출',
    items: ['매장 홈페이지 제작', '네이버 검색 노출 등록', '메타 광고 전환 추적 픽셀 · 이벤트 세팅'],
  },
  {
    num: '03',
    title: '블로그 매출 시스템',
    items: ['블로그 주 2회 피드백', '블로그 기자단 15명 운영', '블로그 라이터 1년 무료 이용권'],
  },
];

const PROCESS = [
  { step: '01', title: '결제 완료', desc: '이 페이지에서 결제 (카드 할부 가능)', duration: '즉시' },
  { step: '02', title: '담당자 연락', desc: '원장님께 직접 연락 · 진행 일정과 준비물 안내', duration: '1~2일 내' },
  { step: '03', title: '세팅 착수', desc: '홈페이지 · 네이버 · 광고 · 블로그 순차 세팅', duration: '모집 마감 후' },
  { step: '04', title: '운영 & 리포트', desc: '광고 운영 · 블로그 피드백 · 결과 공유', duration: '진행 중' },
];

export default function EazySetupBalancePage() {
  return (
    <div style={{
      background: '#0a0a0a',
      color: '#fff',
      minHeight: '100vh',
      fontFamily: "'SUIT', -apple-system, BlinkMacSystemFont, 'Pretendard', sans-serif",
      WebkitFontSmoothing: 'antialiased',
      letterSpacing: '-0.012em',
      lineHeight: 1.7,
      wordBreak: 'keep-all',
    }}>
      {/* Header */}
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', padding: '0 clamp(24px,6vw,48px)', height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.05rem', fontWeight: 900, color: '#fff', textDecoration: 'none', letterSpacing: '0.05em' }}>EAZY.</Link>
          <Link href="/coaching" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', textDecoration: 'none' }}>프로그램 다시 보기 →</Link>
        </div>
      </header>

      <main style={{ maxWidth: 680, margin: '0 auto', padding: '110px clamp(20px,5vw,24px) 80px' }}>
        {/* Hero */}
        <section style={{ textAlign: 'center', marginBottom: 48 }}>
          <p style={{ fontSize: '0.7rem', fontWeight: 700, color: '#2A5FFF', letterSpacing: '2.5px', marginBottom: 14, textTransform: 'uppercase' }}>Eazy Setup · Payment</p>
          <h1 style={{ fontSize: 'clamp(1.6rem, 5.5vw, 2.2rem)', fontWeight: 900, lineHeight: 1.4, letterSpacing: '-0.035em', marginBottom: 16 }}>
            EAZY SETUP<br />
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.68em', fontWeight: 700 }}>뷰티샵 매출 구조 실행 패키지</span>
          </h1>
          <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.9 }}>
오늘 1:1 컨설팅을 진행하신 원장님을 위한 결제 페이지입니다.<br />
            <strong style={{ color: '#fff' }}>이미 결제하신 1:1 금액을 빼고</strong> 잔금만 받습니다.
          </p>
          <div style={{
            display: 'inline-block', marginTop: 18,
            background: 'rgba(42,95,255,0.14)',
            border: '1px solid rgba(42,95,255,0.35)',
            borderRadius: 999, padding: '9px 20px',
            fontSize: '0.85rem', fontWeight: 700, color: '#8FAEFF', letterSpacing: '-0.01em',
          }}>
1:1 컨설팅 차감 적용 · 8주 프로젝트
          </div>
        </section>

        {/* 가격 카드 */}
        <section style={{
          background: 'linear-gradient(135deg, rgba(42,95,255,0.14) 0%, rgba(42,95,255,0.04) 100%)',
          border: '1px solid rgba(42,95,255,0.3)',
          borderRadius: 20,
          padding: '32px 24px',
          textAlign: 'center',
          marginBottom: 40,
        }}>
          <p style={{ fontSize: '0.78rem', color: '#FFE082', marginBottom: 14, letterSpacing: '1px', fontWeight: 800 }}>잔금 결제</p>

          <div style={{ maxWidth: 320, margin: '0 auto 18px', textAlign: 'left' }}>
            {[
              { k: 'EAZY SETUP 공급가', v: '3,000,000원', c: 'rgba(255,255,255,0.7)' },
              { k: '1:1 컨설팅 기결제', v: '− 165,000원', c: '#8FE0A8' },
              { k: '차감 후 공급가', v: '2,835,000원', c: 'rgba(255,255,255,0.7)' },
              { k: '부가세 (10%)', v: '+ 283,500원', c: 'rgba(255,255,255,0.7)' },
            ].map((r) => (
              <div key={r.k} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: '5px 0' }}>
                <span style={{ fontSize: '0.83rem', color: 'rgba(255,255,255,0.5)' }}>{r.k}</span>
                <span style={{ fontSize: '0.86rem', fontWeight: 700, color: r.c, whiteSpace: 'nowrap' }}>{r.v}</span>
              </div>
            ))}
          </div>

          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', marginBottom: 6, letterSpacing: '1px', fontWeight: 700 }}>오늘 결제하실 금액</p>
          <p style={{ fontSize: 'clamp(2rem, 8vw, 2.6rem)', fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.2 }}>3,118,500원</p>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', marginTop: 10, lineHeight: 1.8 }}>
            부가세 포함 · 카드 할부 가능<br />
            촬영 대행을 원하시면 출장비가 별도로 더해집니다.
          </p>
        </section>

        {/* 포함 내역 */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: 18, letterSpacing: '-0.03em' }}>패키지 포함 내역</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {PACKAGES.map((p) => (
              <div key={p.num} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 14,
                padding: '20px 22px',
              }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 12 }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '1px' }}>{p.num}</span>
                  <h3 style={{ fontSize: '1rem', fontWeight: 800, letterSpacing: '-0.02em' }}>{p.title}</h3>
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {p.items.map((it) => (
                    <li key={it} style={{ fontSize: '0.87rem', color: 'rgba(255,255,255,0.62)', display: 'flex', gap: 9, lineHeight: 1.7 }}>
                      <span style={{ color: '#2A5FFF', flexShrink: 0, fontWeight: 800 }}>✓</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: 12,
            background: 'rgba(255,255,255,0.03)',
            border: '1px dashed rgba(255,255,255,0.18)',
            borderRadius: 14,
            padding: '18px 22px',
          }}>
            <p style={{ fontSize: '0.87rem', fontWeight: 700, color: 'rgba(255,255,255,0.8)', marginBottom: 6 }}>
              촬영은 패키지에 포함되지 않습니다
            </p>
            <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8 }}>
              원장님이 찍어 보내주신 소재로 편집·광고를 진행합니다.
              촬영까지 맡기고 싶으시면 아래 결제 단계에서 <strong style={{ color: 'rgba(255,255,255,0.75)' }}>선택 옵션</strong>으로 추가하실 수 있어요.
            </p>
          </div>
        </section>

        {/* 진행 절차 */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: 18, letterSpacing: '-0.03em' }}>결제 후 진행 절차</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {PROCESS.map((s) => (
              <div key={s.step} style={{
                display: 'flex', alignItems: 'flex-start', gap: 14,
                background: 'rgba(255,255,255,0.03)',
                borderRadius: 12,
                padding: '16px 18px',
              }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '1px', marginTop: 3, flexShrink: 0 }}>{s.step}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '0.93rem', fontWeight: 700 }}>{s.title}</p>
                  <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', marginTop: 3, lineHeight: 1.7 }}>{s.desc}</p>
                </div>
                <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', whiteSpace: 'nowrap', marginTop: 4 }}>{s.duration}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 결제 폼 */}
        <section id="checkout">
          <CheckoutClient />
        </section>

        <p style={{ marginTop: 28, fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)', textAlign: 'center', lineHeight: 1.9 }}>
이 페이지는 1:1 컨설팅을 진행하신 원장님께만 안내되는 링크입니다.<br />
          궁금한 점이 있으시면 언제든 연락 주세요.<br />
          <Link href="/refund-policy" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'underline' }}>환불 규정 보기</Link>
        </p>
      </main>
    </div>
  );
}
