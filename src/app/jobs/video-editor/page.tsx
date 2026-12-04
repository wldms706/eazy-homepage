import type { Metadata } from 'next';
import Link from 'next/link';
import ApplyButtons from './ApplyButtons';
import ApplyForm from './ApplyForm';

export const metadata: Metadata = {
  title: '영상 편집자를 찾습니다 | EAZY',
  description: '단순 편집이 아니라, 콘텐츠를 같이 고민할 분을 찾습니다. 뷰티샵 마케팅 숏폼 + 브랜딩 콘텐츠 · 장기 협업 · 경력보다 콘텐츠를 보는 눈.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/jobs/video-editor' },
  openGraph: {
    title: '🎬 영상 편집자를 찾습니다',
    description: '“이건 이렇게 만들면 더 재밌겠는데요?” 라고 같이 이야기할 수 있는 분을 찾고 있어요.',
    url: 'https://www.jjeen-eazy.com/jobs/video-editor',
    images: ['https://www.jjeen-eazy.com/about-hero.png'],
    type: 'website',
  },
};

const WORK = [
  {
    icon: '📱',
    title: '고객 홍보용 숏폼',
    desc: '뷰티샵 마케팅 서비스 고객사의 홍보 영상. 시술 결과와 매장의 강점이 드러나는 숏폼을 만듭니다.',
  },
  {
    icon: '✨',
    title: '개인 브랜딩 콘텐츠',
    desc: '@jjeen_eazy 인스타그램에 꾸준히 올라갈 브랜딩 · 정보 · 세일즈 콘텐츠.',
  },
];

const WANT = [
  '콘텐츠를 보는 눈',
  '말귀가 빠른 것',
  '약속을 잘 지키는 것',
  '서로 일하기 편한지',
];

const SEND = [
  '간단한 이력 및 경력',
  '형식 없는 자기소개',
  '포트폴리오 + 각 작업에서 담당한 역할',
  '숏폼 편집 / 기획+편집 단가',
  '월 작업 가능 수량',
  '@jjeen_eazy 계정을 보고 떠오른 간단한 콘텐츠 아이디어 1개',
];

export default function VideoEditorJobPage() {
  return (
    <div style={{
      background: '#0a0a0a',
      color: '#fff',
      minHeight: '100vh',
      fontFamily: "'SUIT', -apple-system, BlinkMacSystemFont, 'Pretendard', sans-serif",
      WebkitFontSmoothing: 'antialiased',
      letterSpacing: '-0.015em',
      lineHeight: 1.75,
      wordBreak: 'keep-all',
    }}>
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(10,10,10,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 680, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.05rem', fontWeight: 900, color: '#fff', textDecoration: 'none', letterSpacing: '0.05em' }}>EAZY.</Link>
          <a href="https://www.instagram.com/jjeen_eazy" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', textDecoration: 'none' }}>@jjeen_eazy →</a>
        </div>
      </header>

      <main style={{ maxWidth: 680, margin: '0 auto', padding: '96px 24px 80px' }}>

        {/* Hero */}
        <section style={{ marginBottom: 56 }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2.5px', marginBottom: 16, textTransform: 'uppercase' }}>
            We&rsquo;re Hiring
          </p>
          <h1 style={{ fontSize: 'clamp(1.9rem, 7vw, 2.6rem)', fontWeight: 900, lineHeight: 1.32, letterSpacing: '-0.04em', marginBottom: 24 }}>
            🎬<br />
            영상 편집자를<br />
            <span style={{ color: '#2A5FFF' }}>찾습니다</span>
          </h1>
          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.95 }}>
            단순히 제가 찍은 영상을 예쁘게 편집해주실 분을 찾는 건 아닙니다.
          </p>
          <p style={{ fontSize: '1.05rem', color: '#fff', lineHeight: 1.95, marginTop: 18, fontWeight: 700 }}>
            제가 하는 사업과 콘텐츠를 이해하고,<br />
            <span style={{ color: '#FFE082' }}>&ldquo;이건 이렇게 만들면 더 재밌겠는데요?&rdquo;</span><br />
            라고 같이 이야기할 수 있는 분을 찾고 있어요.
          </p>

          {/* 조건 요약 — 지원 여부를 3초 안에 판단할 수 있게 */}
          <div style={{
            marginTop: 28,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.14)',
            borderRadius: 16,
            padding: '20px 22px',
          }}>
            {[
              { k: '작업량', v: '월 8~20편' },
              { k: '단가', v: '편당 5~15만원 선에서 협의' },
              { k: '형태', v: '장기 협업 · 원격' },
            ].map((r, i) => (
              <div key={r.k} style={{
                display: 'flex', gap: 14, alignItems: 'baseline',
                paddingTop: i === 0 ? 0 : 12,
                marginTop: i === 0 ? 0 : 12,
                borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.08)',
              }}>
                <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', minWidth: 52, flexShrink: 0 }}>{r.k}</span>
                <span style={{ fontSize: '0.97rem', fontWeight: 800, color: '#fff', wordBreak: 'keep-all' }}>{r.v}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 저는 이런 일을 합니다 */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 900, marginBottom: 16, letterSpacing: '-0.03em' }}>저는 이런 일을 합니다</h2>
          <p style={{ fontSize: '0.97rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.95, marginBottom: 20 }}>
            1인 뷰티샵 원장님들의 <strong style={{ color: '#fff' }}>매출 구조를 설계하는 일</strong>을 합니다.
            홈페이지 · 네이버 검색 · 메타 광고 · 콘텐츠까지 직접 세팅해드리고,
            실제로 문의와 예약이 들어오게 만드는 게 제 일이에요.
            <br /><br />
            그래서 영상은 <strong style={{ color: '#fff' }}>&lsquo;예쁘게&rsquo;보다 &lsquo;문의가 오게&rsquo;</strong>가 기준입니다.
          </p>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 20,
          }}>
            {[
              { n: '7년+', l: '뷰티샵 운영' },
              { n: '100+', l: '함께한 원장님' },
              { n: '5곳', l: '현재 진행 고객사' },
            ].map((x) => (
              <div key={x.l} style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 14, padding: '18px 10px', textAlign: 'center',
              }}>
                <p style={{ fontSize: '1.25rem', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: 4 }}>{x.n}</p>
                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', wordBreak: 'keep-all' }}>{x.l}</p>
              </div>
            ))}
          </div>

          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', marginBottom: 12, lineHeight: 1.7 }}>
            지원 전에 아래 두 개만 보고 오시면 어떤 결이 맞는지 감이 오실 거예요.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <a
              href="https://www.instagram.com/jjeen_eazy"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 14, padding: '18px 20px',
                textDecoration: 'none', color: '#fff',
              }}
            >
              <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>📸</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontSize: '0.97rem', fontWeight: 800 }}>@jjeen_eazy</span>
                <span style={{ display: 'block', fontSize: '0.83rem', color: 'rgba(255,255,255,0.55)', marginTop: 3 }}>
                  같이 만들게 될 콘텐츠의 톤 · 지금 올리는 것들
                </span>
              </span>
              <span style={{ color: 'rgba(255,255,255,0.4)', flexShrink: 0 }}>↗</span>
            </a>
            <Link
              href="/"
              style={{
                display: 'flex', alignItems: 'center', gap: 14,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 14, padding: '18px 20px',
                textDecoration: 'none', color: '#fff',
              }}
            >
              <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>🏠</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontSize: '0.97rem', fontWeight: 800 }}>jjeen-eazy.com</span>
                <span style={{ display: 'block', fontSize: '0.83rem', color: 'rgba(255,255,255,0.55)', marginTop: 3 }}>
                  제가 하는 일 전체 · 고객사 홈페이지 제작 사례
                </span>
              </span>
              <span style={{ color: 'rgba(255,255,255,0.4)', flexShrink: 0 }}>→</span>
            </Link>
          </div>
        </section>

        {/* 하게 될 일 */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 900, marginBottom: 18, letterSpacing: '-0.03em' }}>어떤 걸 만드나요</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {WORK.map((w) => (
              <div key={w.title} style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.09)',
                borderRadius: 16, padding: '22px 24px',
                display: 'flex', gap: 16, alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: '1.5rem', flexShrink: 0, lineHeight: 1.3 }}>{w.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '1rem', fontWeight: 800, marginBottom: 6 }}>{w.title}</p>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p style={{
            marginTop: 16, padding: '18px 22px',
            background: 'rgba(42,95,255,0.1)',
            border: '1px solid rgba(42,95,255,0.28)',
            borderRadius: 14,
            fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.9,
          }}>
            단발성 외주보다는 서로 스타일이 맞는다면
            <strong style={{ color: '#fff' }}> 장기적으로 꾸준히 함께하고 싶습니다.</strong>
          </p>
        </section>

        {/* 중요하게 보는 것 */}
        <section style={{ marginBottom: 48 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 900, marginBottom: 8, letterSpacing: '-0.03em' }}>경력보다 이걸 봅니다</h2>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', marginBottom: 18 }}>
            화려한 경력이 아니어도 괜찮아요.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {WANT.map((w, i) => (
              <div key={w} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                background: 'rgba(255,255,255,0.04)',
                borderRadius: 12, padding: '16px 20px',
              }}>
                <span style={{
                  minWidth: 26, height: 26, borderRadius: '50%',
                  background: '#2A5FFF', color: '#fff',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 900, flexShrink: 0,
                }}>{i + 1}</span>
                <span style={{ fontSize: '0.98rem', fontWeight: 700 }}>{w}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 지원 시 보낼 것 */}
        <section style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 900, marginBottom: 18, letterSpacing: '-0.03em' }}>지원 시 보내주실 내용</h2>
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.09)',
            borderRadius: 16, padding: '24px 26px',
          }}>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 13 }}>
              {SEND.map((t) => (
                <li key={t} style={{ display: 'flex', gap: 11, fontSize: '0.95rem', color: 'rgba(255,255,255,0.82)', lineHeight: 1.75 }}>
                  <span style={{ color: '#2A5FFF', fontWeight: 900, flexShrink: 0 }}>•</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.9, marginTop: 18 }}>
            거창한 자기소개서나 기획서는 필요 없습니다.<br />
            오히려 <strong style={{ color: '#fff' }}>어떤 사람인지, 콘텐츠를 어떻게 바라보는지</strong>가 궁금합니다.
          </p>
        </section>

        {/* CTA */}
        <section style={{
          background: 'linear-gradient(135deg, rgba(42,95,255,0.16) 0%, rgba(42,95,255,0.04) 100%)',
          border: '1px solid rgba(42,95,255,0.3)',
          borderRadius: 20, padding: '32px 26px', marginBottom: 32,
        }}>
          <p style={{ fontSize: '1.08rem', fontWeight: 800, lineHeight: 1.7, marginBottom: 8, textAlign: 'center' }}>
            서로 잘 맞는 분을 만나면<br />오래 같이 일하고 싶어요.
          </p>
          <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.55)', textAlign: 'center', marginBottom: 24, lineHeight: 1.8 }}>
            아래 지원서를 작성해주세요 · <strong style={{ color: 'rgba(255,255,255,0.8)' }}>2~3분이면 됩니다</strong>
          </p>
          <ApplyForm />
        </section>

        {/* 보조 경로 */}
        <section style={{ marginBottom: 32 }}>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.45)', textAlign: 'center', marginBottom: 14, lineHeight: 1.8 }}>
            지원서 작성이 번거로우시면 이렇게 보내주셔도 됩니다.
          </p>
          <ApplyButtons compact />
        </section>

        <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', textAlign: 'center', lineHeight: 1.9 }}>
          EAZY · 찐이지 뷰티샵 비지니스 컨설팅<br />
          지원해주신 내용은 채용 검토 목적으로만 사용됩니다.
        </p>
      </main>
    </div>
  );
}
