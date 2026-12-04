import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "뷰티샵 홈페이지 만들기 - 네이버 검색되는 살롱 홈페이지",
  description:
    "네일샵·반영구·피부관리실 원장님을 위한 뷰티샵 홈페이지 만들기. 네이버 검색 잘 되는 1인샵 홈페이지, 모바일 반응형, 예약·문의까지 한 번에.",
  alternates: {
    canonical: "https://www.jjeen-eazy.com/homepage-service",
  },
  openGraph: {
    title: "뷰티샵 홈페이지 만들기 - 네이버 검색되는 살롱 홈페이지",
    description: "네이버 검색 잘 되는 1인샵 홈페이지 만들기.",
    url: "https://www.jjeen-eazy.com/homepage-service",
    images: ["https://www.jjeen-eazy.com/about-hero.png"],
    type: "website",
  },
};

const BASIC_KR = [
  { name: '뷰티크러쉬', url: 'https://www.beautycrushbyliz.com', domain: 'beautycrushbyliz.com' },
  { name: '753', url: 'https://www.md-aruem753.co.kr', domain: 'md-aruem753.co.kr' },
  { name: '소브 스튜디오', url: 'https://www.sovstudio.com', domain: 'sovstudio.com' },
  { name: '오르다브로우', url: 'https://www.ordabrow.co.kr', domain: 'ordabrow.co.kr' },
  { name: '아이립', url: 'https://www.aelip.co.kr', domain: 'aelip.co.kr' },
  { name: '순결브로우', url: 'https://www.sgbrow.co.kr', domain: 'sgbrow.co.kr' },
  { name: '붕어뷰티', url: 'https://www.boonga-brow.co.kr', domain: 'boonga-brow.co.kr' },
  { name: '래쉬코드', url: 'https://www.lashcode.co.kr', domain: 'lashcode.co.kr' },
];
const BASIC_GLOBAL = [
  { name: '미니라움', url: 'https://www.miniraum-kosmetik.com/', domain: 'miniraum-kosmetik.com' },
  { name: 'Emma', url: 'https://www.designedbyemma-nz.com', domain: 'designedbyemma-nz.com' },
];
const STANDARD = [
  { name: '하임뷰티', url: 'https://www.haimbeauty.com', domain: 'haimbeauty.com' },
  { name: '키아라천안점', url: 'https://www.browartist-kwon.co.kr', domain: 'browartist-kwon.co.kr' },
  { name: '앙비떼', url: 'https://www.invite-beauty.co.kr', domain: 'invite-beauty.co.kr' },
  { name: '그린결', url: 'https://www.hanibrowglobal.com', domain: 'hanibrowglobal.com' },
  { name: '핌브로우', url: 'https://www.fimbrow.co.kr', domain: 'fimbrow.co.kr' },
  { name: '래쉬가든', url: 'https://www.lash-garden.com', domain: 'lash-garden.com' },
  // 호주 · 3페이지 구성 + 영문/국문 이중언어
  { name: '아틀리에 솔 (호주)', url: 'https://www.atelier-sor.com', domain: 'atelier-sor.com' },
];

const ACCENT = '#2A5FFF'; // 브랜드 블루

function PortfolioCard({ p }: { p: { name: string; url: string; domain: string } }) {
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer" style={{
      display: 'block', textDecoration: 'none', color: 'inherit',
    }}>
      <div style={{
        width: '100%', aspectRatio: '4/5', background: '#F5F5F5',
        overflow: 'hidden', position: 'relative',
        borderRadius: '4px',
      }}>
        <iframe src={p.url} loading="lazy" style={{
          width: '200%', height: '200%', border: 'none', pointerEvents: 'none',
          transform: 'scale(0.5)', transformOrigin: 'top left',
        }} />
      </div>
      <div style={{ paddingTop: '14px' }}>
        <p style={{ fontSize: '0.78rem', fontWeight: 700, color: ACCENT, letterSpacing: '2px', marginBottom: '6px' }}>SITE</p>
        <p style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '4px' }}>{p.name}</p>
        <p style={{ fontSize: '0.85rem', color: '#999' }}>{p.domain} →</p>
      </div>
    </a>
  );
}

export default function HomepageServicePage() {
  return (
    <>
      <style>{`
        @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css');
        .hp-page { color: #000; line-height: 1.8; -webkit-font-smoothing: antialiased; overflow-x: hidden; word-break: keep-all; background: #fafafa; font-family: 'Pretendard', var(--font-noto-sans-kr), 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans', sans-serif; }
        .hp-page a { text-decoration: none; color: inherit; }
        .hp-h { letter-spacing: -0.02em; }
      `}</style>

      <div className="hp-page">
        {/* Header - 다크 */}
        <header style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(20px)',
        }}>
          <div style={{
            maxWidth: 1200, margin: '0 auto', padding: '0 32px',
            height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <a href="/" style={{ fontSize: '1.1rem', fontWeight: 900, color: '#fff', letterSpacing: '0.02em' }}>EAZY.</a>
            <a href="/" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', fontWeight: 500 }}>← 돌아가기</a>
          </div>
        </header>

        {/* Hero - 검정 배경 */}
        <section style={{
          background: '#000',
          color: '#fff',
          padding: '180px 32px 160px',
        }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <p style={{
              fontSize: '0.75rem', fontWeight: 700, color: ACCENT,
              letterSpacing: '3px', textTransform: 'uppercase',
              marginBottom: '32px',
            }}>
              EAZY · Homepage Build
            </p>
            <h1 className="hp-h" style={{
              fontSize: 'clamp(2rem, 5vw, 3.4rem)',
              fontWeight: 800, lineHeight: 1.3,
              marginBottom: '32px',
            }}>
              검색되는 홈페이지가<br />
              <span style={{ color: ACCENT }}>매출을 만듭니다.</span>
            </h1>
            <p style={{
              fontSize: '0.95rem', color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.8, maxWidth: '460px',
            }}>
              검색되고, 신뢰되고, 예약까지 이어지는<br />
              뷰티샵 홈페이지 솔루션
            </p>
          </div>
        </section>

        {/* Why Section - 흰 배경, 상세 콘텐츠 */}
        <section style={{ background: '#fff', color: '#1a1a1a', padding: '140px 32px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <p style={{
              fontSize: '0.75rem', fontWeight: 700, color: ACCENT,
              letterSpacing: '3px', textTransform: 'uppercase',
              marginBottom: '24px',
            }}>
              WHY HOMEPAGE
            </p>
            <h2 className="hp-h" style={{
              fontSize: 'clamp(1.8rem, 4.5vw, 2.6rem)',
              fontWeight: 800, lineHeight: 1.4,
              marginBottom: '32px',
            }}>
              인스타·블로그가 있어도,<br />
              <span style={{ color: ACCENT }}>왜 홈페이지가 따로 필요할까요?</span>
            </h2>
            <p style={{
              fontSize: '1.02rem', color: '#555', lineHeight: 1.9,
              maxWidth: 720, marginBottom: '90px',
            }}>
              고객이 처음 매장을 알아보는 순서는 <strong style={{ color: '#1a1a1a' }}>검색 → 발견 → 신뢰 → 예약</strong>입니다.
              인스타와 블로그만으로는 이 흐름 어딘가에서 반드시 끊어집니다.
              실제 매장 케이스를 보면 이유는 보통 세 가지로 나뉩니다.
            </p>

            {/* 3가지 이유 — 자세한 카드 */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px', marginBottom: '100px',
            }}>
              {[
                {
                  num: '01',
                  title: '검색이 안 됩니다',
                  body: '인스타그램·블로그는 네이버/구글 정식 검색에서 점점 밀려납니다. "지역명 + 반영구", "동네 + 속눈썹" 같은 실제 구매 의도 키워드에서 상위에 노출되는 건 결국 자기 도메인을 가진 홈페이지입니다.',
                },
                {
                  num: '02',
                  title: '정보가 흩어져 있습니다',
                  body: '가격은 블로그, 후기는 인스타, 위치는 네이버 플레이스, 예약은 카카오톡… 고객은 이걸 하나하나 찾기 귀찮아지면 그냥 다른 매장으로 넘어갑니다. 한 페이지에 정리된 정보 = 예약률.',
                },
                {
                  num: '03',
                  title: '신뢰가 만들어지지 않습니다',
                  body: '"@instagram.com/yourshop" 과 "yourshop.co.kr". 같은 가격, 같은 시술이어도 첫인상이 다릅니다. 특히 고가 시술일수록 자기 도메인 = 전문성 = 결제 확률.',
                },
              ].map((it) => (
                <div key={it.num} style={{
                  background: '#fafafa', padding: '36px 28px',
                  borderTop: `3px solid ${ACCENT}`,
                }}>
                  <p style={{
                    fontSize: '0.75rem', fontWeight: 800, color: ACCENT,
                    letterSpacing: '2px', marginBottom: '16px',
                  }}>{it.num}</p>
                  <h3 style={{
                    fontSize: '1.18rem', fontWeight: 800,
                    marginBottom: '14px', color: '#1a1a1a',
                  }}>{it.title}</h3>
                  <p style={{ fontSize: '0.92rem', color: '#555', lineHeight: 1.85 }}>
                    {it.body}
                  </p>
                </div>
              ))}
            </div>

            {/* 검색 결과 시나리오 비교 */}
            <div style={{ marginBottom: '40px' }}>
              <p style={{
                fontSize: '0.75rem', fontWeight: 700, color: '#999',
                letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '16px',
              }}>SEARCH SCENARIO</p>
              <h3 className="hp-h" style={{
                fontSize: 'clamp(1.3rem, 3vw, 1.9rem)',
                fontWeight: 800, lineHeight: 1.5, marginBottom: '40px',
              }}>
                고객이 매장 이름을 검색했을 때 보이는 것
              </h3>
            </div>

            <div style={{ display: 'grid', gap: '0' }}>
              {[
                {
                  label: 'WORST',
                  title: '아무것도 안 나온다',
                  desc: '검색 결과에 매장 자체가 없거나 SNS만 단편적으로 노출. 고객은 "실제로 운영 중인 곳이 맞나?" 의심부터 시작합니다.',
                  rate: '95%', rateLabel: '이탈',
                },
                {
                  label: 'NORMAL',
                  title: '블로그·플레이스만 나온다',
                  desc: '정보가 여러 채널에 흩어져 있어 한눈에 안 잡힘. 시술 가격, 후기, 예약 방법을 따로 찾아야 해서 중도 이탈 발생.',
                  rate: '70%', rateLabel: '이탈',
                },
                {
                  label: 'BEST',
                  title: '전문 홈페이지가 1순위에 뜬다',
                  desc: '자기 도메인 + 시술/가격/후기/예약이 한 페이지에 정리. "여기 제대로 운영하는 곳이구나" 첫인상 → 바로 예약 폼으로 연결.',
                  rate: '15%', rateLabel: '이탈',
                },
              ].map((row, i) => (
                <div key={i} style={{
                  display: 'grid', gridTemplateColumns: '100px 1fr auto',
                  alignItems: 'flex-start', gap: '32px',
                  padding: '32px 0', borderBottom: '1px solid rgba(0,0,0,0.12)',
                  ...(i === 0 ? { borderTop: '1px solid rgba(0,0,0,0.12)' } : {}),
                }}>
                  <span style={{
                    fontSize: '0.72rem', fontWeight: 800, letterSpacing: '2px',
                    color: row.label === 'BEST' ? ACCENT : '#999',
                    paddingTop: '6px',
                  }}>{row.label}</span>
                  <div>
                    <p style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '8px', color: '#1a1a1a' }}>{row.title}</p>
                    <p style={{ fontSize: '0.92rem', color: '#666', lineHeight: 1.85 }}>{row.desc}</p>
                  </div>
                  <div style={{ textAlign: 'right', paddingTop: '6px' }}>
                    <p style={{
                      fontSize: '1.6rem', fontWeight: 800,
                      color: row.label === 'BEST' ? ACCENT : '#1a1a1a',
                      lineHeight: 1,
                    }}>{row.rate}</p>
                    <p style={{ fontSize: '0.72rem', color: '#999', marginTop: '4px', letterSpacing: '1px' }}>{row.rateLabel}</p>
                  </div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: '0.78rem', color: '#999', marginTop: '16px', textAlign: 'right' }}>
              * EAZY 진단 매장 평균 이탈률 기준
            </p>
          </div>
        </section>

        {/* EAZY 홈페이지에 들어가는 것 — 다크 */}
        <section style={{ background: '#000', color: '#fff', padding: '120px 32px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <p style={{
              fontSize: '0.75rem', fontWeight: 700, color: ACCENT,
              letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '24px',
            }}>WHAT'S INCLUDED</p>
            <h2 className="hp-h" style={{
              fontSize: 'clamp(1.7rem, 4vw, 2.4rem)',
              fontWeight: 800, lineHeight: 1.4, marginBottom: '60px',
            }}>
              EAZY 홈페이지에는<br />
              <span style={{ color: ACCENT }}>이런 것들이 기본으로 들어갑니다.</span>
            </h2>

            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1px', background: 'rgba(255,255,255,0.12)',
            }}>
              {[
                { t: '검색 노출 세팅', d: '네이버 서치어드바이저, 구글 서치콘솔 등록 + 사이트맵 자동 생성. 만들고 끝이 아니라 검색되도록 세팅까지.' },
                { t: '모바일 최적화', d: '전체 트래픽의 80% 이상이 모바일. 모바일에서 가장 보기 좋게 먼저 디자인합니다.' },
                { t: '시술/가격/후기 구조화', d: '고객이 찾는 정보를 한 페이지에 깔끔하게. 스크롤만으로 결제까지 이어지는 흐름.' },
                { t: '무료상담·예약 폼', d: '카카오톡, 폼 제출, 전화 연결까지. 고객이 원하는 방식으로 바로 연결되도록.' },
                { t: '광고 픽셀 설치', d: '메타 픽셀 + 구글 애널리틱스. 이후에 광고 돌릴 때 재타겟팅 데이터가 자동으로 쌓입니다.' },
                { t: '도메인 + SSL', d: '자기 도메인(yourshop.co.kr) 연결 + HTTPS 보안. 신뢰도의 기본.' },
              ].map((it) => (
                <div key={it.t} style={{ background: '#000', padding: '32px 28px' }}>
                  <h3 style={{
                    fontSize: '1.05rem', fontWeight: 800, color: '#fff',
                    marginBottom: '12px',
                  }}>
                    <span style={{ color: ACCENT, marginRight: '8px' }}>✓</span>
                    {it.t}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.85 }}>{it.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section style={{ background: '#fafafa', padding: '120px 32px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <p style={{
              fontSize: '0.75rem', fontWeight: 700, color: '#999',
              letterSpacing: '3px', textTransform: 'uppercase',
              marginBottom: '24px',
            }}>
              PORTFOLIO
            </p>
            <h2 className="hp-h" style={{
              fontSize: 'clamp(1.6rem, 3.8vw, 2.4rem)',
              fontWeight: 800, lineHeight: 1.4,
              marginBottom: '80px',
            }}>
              실제로 만든 <span style={{ color: ACCENT }}>홈페이지</span>
            </h2>

            {/* BASIC */}
            <div style={{ marginBottom: '100px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '16px', marginBottom: '8px', flexWrap: 'wrap', paddingBottom: '20px', borderBottom: '1px solid #1a1a1a' }}>
                <h3 className="hp-h" style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '0.05em' }}>BASIC</h3>
                <span style={{ fontSize: '1rem', fontWeight: 700, color: ACCENT }}>550,000원~ <span style={{ fontSize: '0.75em', color: '#888', fontWeight: 600 }}>(부가세 포함)</span></span>
              </div>
              <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '40px' }}>원페이지 랜딩 · 시술 소개 · 모바일 최적화 · 도메인 연결</p>

              <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#999', letterSpacing: '2px', marginBottom: '20px' }}>국내</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '32px', marginBottom: '60px' }}>
                {BASIC_KR.map((p) => <PortfolioCard key={p.url} p={p} />)}
              </div>

              <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#999', letterSpacing: '2px', marginBottom: '20px' }}>해외</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '32px', marginBottom: '48px' }}>
                {BASIC_GLOBAL.map((p) => <PortfolioCard key={p.url} p={p} />)}
              </div>

              {/* BASIC 결제 CTA */}
              <div style={{
                background: '#fff',
                border: `1px solid ${ACCENT}`,
                borderRadius: '4px',
                padding: '36px 32px',
                textAlign: 'center',
              }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 800, color: ACCENT, letterSpacing: '3px', marginBottom: '12px' }}>
                  APPLY BASIC · 지금 신청
                </p>
                <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1a1a1a', lineHeight: 1.6, marginBottom: '8px', wordBreak: 'keep-all' }}>
                  BASIC 플랜 신청 & 결제
                </p>
                <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: 1.7, marginBottom: '24px', wordBreak: 'keep-all' }}>
                  결제 완료 후 24시간 이내에 카톡으로 원장님이 직접 상담드립니다.
                </p>
                <Link
                  href="/products/homepage-basic"
                  style={{
                    display: 'inline-block',
                    background: `linear-gradient(135deg, ${ACCENT} 0%, #5B82FF 100%)`,
                    color: '#fff',
                    padding: '16px 38px',
                    borderRadius: '100px',
                    textDecoration: 'none',
                    fontWeight: 900,
                    fontSize: '1rem',
                    boxShadow: '0 10px 24px rgba(42,95,255,0.28)',
                  }}
                >
                  🏠 550,000원 신청하기 →
                </Link>
                <div style={{ marginTop: 24 }}>
                  <p style={{ fontSize: '0.9rem', color: '#536277', marginBottom: 10, lineHeight: 1.6 }}>해외결제도 가능해요</p>
                  <Link href="/products/homepage-basic#paypal" style={{
                    display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 8,
                    width: '100%', maxWidth: 340, boxSizing: 'border-box', padding: '16px 20px',
                    background: '#FFC439', color: '#003087', borderRadius: 100,
                    textDecoration: 'none', fontWeight: 800, fontSize: '0.95rem',
                  }}>
                    <span style={{ fontWeight: 900, fontStyle: 'italic', fontSize: '1.2rem' }}>PayPal</span>
                    <span>$406.23 USD 결제하기 →</span>
                  </Link>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#999', marginTop: '16px' }}>
                  · 착수 전 100% 환불 가능 · 토스페이먼츠 안전결제
                </p>
              </div>
            </div>

            {/* STANDARD */}
            <div style={{ marginBottom: '100px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '16px', marginBottom: '8px', flexWrap: 'wrap', paddingBottom: '20px', borderBottom: '1px solid #1a1a1a' }}>
                <h3 className="hp-h" style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '0.05em' }}>STANDARD</h3>
                <span style={{ fontSize: '1rem', fontWeight: 700, color: ACCENT }}>1,100,000원 <span style={{ fontSize: '0.75em', color: '#888', fontWeight: 600 }}>(부가세 포함)</span></span>
              </div>
              <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '40px' }}>다페이지 구성 · 포트폴리오 · 브랜딩 디자인</p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '32px', marginBottom: '48px' }}>
                {STANDARD.map((p) => <PortfolioCard key={p.url} p={p} />)}
              </div>

              {/* STANDARD 결제 CTA */}
              <div style={{
                background: '#fff',
                border: `1px solid ${ACCENT}`,
                borderRadius: '4px',
                padding: '36px 32px',
                textAlign: 'center',
              }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 800, color: ACCENT, letterSpacing: '3px', marginBottom: '12px' }}>
                  APPLY STANDARD · 지금 신청
                </p>
                <p style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1a1a1a', lineHeight: 1.6, marginBottom: '8px', wordBreak: 'keep-all' }}>
                  STANDARD 플랜 신청 &amp; 결제
                </p>
                <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: 1.7, marginBottom: '24px', wordBreak: 'keep-all' }}>
                  결제 완료 후 24시간 이내에 카톡으로 원장님이 직접 상담드립니다.
                </p>
                <Link
                  href="/products/homepage-standard"
                  style={{
                    display: 'inline-block',
                    background: `linear-gradient(135deg, ${ACCENT} 0%, #5B82FF 100%)`,
                    color: '#fff',
                    padding: '16px 38px',
                    borderRadius: '100px',
                    textDecoration: 'none',
                    fontWeight: 900,
                    fontSize: '1rem',
                    boxShadow: '0 10px 24px rgba(42,95,255,0.28)',
                  }}
                >
                  💻 1,100,000원 신청하기 →
                </Link>
                <div style={{ marginTop: 24 }}>
                  <p style={{ fontSize: '0.9rem', color: '#536277', marginBottom: 10, lineHeight: 1.6 }}>해외결제도 가능해요</p>
                  <Link href="/products/homepage-standard#paypal" style={{
                    display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 8,
                    width: '100%', maxWidth: 340, boxSizing: 'border-box', padding: '16px 20px',
                    background: '#FFC439', color: '#003087', borderRadius: 100,
                    textDecoration: 'none', fontWeight: 800, fontSize: '0.95rem',
                  }}>
                    <span style={{ fontWeight: 900, fontStyle: 'italic', fontSize: '1.2rem' }}>PayPal</span>
                    <span>$812.46 USD 결제하기 →</span>
                  </Link>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#999', marginTop: '16px' }}>
                  · 착수 전 100% 환불 가능 · 토스페이먼츠 안전결제
                </p>
              </div>
            </div>

            {/* PREMIUM */}
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '16px', marginBottom: '8px', flexWrap: 'wrap', paddingBottom: '20px', borderBottom: '1px solid #1a1a1a' }}>
                <h3 className="hp-h" style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '0.05em' }}>PREMIUM</h3>
                <span style={{ fontSize: '1rem', fontWeight: 700, color: ACCENT }}>200만원~</span>
              </div>
              <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '40px' }}>풀 커스텀 · 결제 시스템 · 관리자 대시보드 · 유지보수 포함</p>
              <div style={{ padding: '80px 40px', border: '1px dashed #DDD', textAlign: 'center' }}>
                <p style={{ color: '#999', fontSize: '0.9rem' }}>프리미엄 포트폴리오 준비 중</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA - 검정 */}
        <section style={{ background: '#000', color: '#fff', padding: '140px 32px' }}>
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <p style={{
              fontSize: '0.75rem', fontWeight: 700, color: ACCENT,
              letterSpacing: '3px', textTransform: 'uppercase',
              marginBottom: '24px',
            }}>
              LET&apos;S START
            </p>
            <h2 className="hp-h" style={{
              fontSize: 'clamp(2rem, 5vw, 3.2rem)',
              fontWeight: 800, lineHeight: 1.3,
              marginBottom: '32px',
            }}>
              내 샵에 맞는 구조,<br />
              <span style={{ color: ACCENT }}>제안드립니다.</span>
            </h2>
            <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.9, marginBottom: '48px' }}>
              홈페이지 제작부터 검색 노출 세팅까지.<br />
              상담은 무료입니다.
            </p>

            <a
              href="http://pf.kakao.com/_yCZQn"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '12px',
                fontSize: '1rem', fontWeight: 700, color: '#1a1a1a',
                background: ACCENT, padding: '18px 32px',
                borderRadius: '4px',
              }}
            >
              무료 상담 신청 →
            </a>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '20px' }}>카카오톡으로 편하게 문의하세요</p>
          </div>
        </section>
      </div>
    </>
  );
}
