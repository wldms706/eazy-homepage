import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from './CheckoutClient';
import { getPricingInfo } from '@/lib/pricing';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '컴플레인 줄이고 소개율 올리는 마법 사전상담지 | 55,000원',
  description: '반영구 원장님을 위한 고객 신뢰를 만드는 상담 프로세스 — 태블릿 상담 이미지 6페이지 + 실제 상담 녹화본. 가격을 높이고 컴플레인을 줄이고 소개를 받는 상담의 모든 것.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/products/pre-consult-guide' },
  openGraph: {
    title: '컴플레인 줄이고 소개율 올리는 마법 사전상담지 | EAZY',
    description: '반영구 원장님 고객 신뢰를 만드는 상담 프로세스 — 6페이지 PDF + 영상',
    images: ['https://www.jjeen-eazy.com/images/pre-consult-guide-cover.jpg'],
    type: 'website',
  },
};

const PAGE_PREVIEWS = [
  { src: '/images/pre-consult/01_반영구화장의이해.jpg', label: '반영구화장의 이해', locked: false },
  { src: '/images/pre-consult/02_유지기간.jpg', label: '유지기간', locked: true },
  { src: '/images/pre-consult/03_컬러.jpg', label: '컬러', locked: true },
  { src: '/images/pre-consult/04_브로우쉐입.jpg', label: '브로우 쉐입', locked: true },
  { src: '/images/pre-consult/05_얼굴구조.jpg', label: '얼굴 구조', locked: true },
  { src: '/images/pre-consult/06_페이스밸런스.jpg', label: '페이스 밸런스', locked: false },
];

const COMPLAINTS = [
  '"리터치는 언제 받아요?"',
  '"왜 양쪽이 짝짝이예요?"',
  '"제가 요청했던 색이 아닌데요."',
];

const RESULTS = [
  { icon: '💰', label: '가격을 높여도 선택받음' },
  { icon: '🛡️', label: '컴플레인이 줄어듦' },
  { icon: '🤝', label: '기존 고객의 소개로 이어짐' },
  { icon: '👑', label: '프리미엄샵으로 자리잡음' },
];

export default async function PreConsultGuidePage() {
  const pricing = await getPricingInfo('pre-consult-guide');

  return (
    <div style={{ background: '#fff', minHeight: '100vh', wordBreak: 'keep-all', overflow: 'hidden' }}>
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none' }}>EAZY.</Link>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <Link href="/products/pre-consult-guide-en" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', textDecoration: 'none' }}>🇬🇧 EN</Link>
            <Link href="/products/pre-consult-guide-ja" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', textDecoration: 'none' }}>🇯🇵 JP</Link>
            <Link href="/products/pre-consult-guide-de" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', textDecoration: 'none' }}>🇩🇪 DE</Link>
          </div>
        </div>
      </header>

      {/* SECTION 1: HERO — 페인포인트 인용 (편집 매거진 스타일) */}
      <section style={{ background: '#0a0a0a', color: '#fff', padding: '140px 24px 120px', position: 'relative', overflow: 'hidden' }}>
        {/* 배경 거대 타이포 */}
        <div aria-hidden style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 'clamp(8rem, 28vw, 22rem)',
          fontWeight: 900,
          color: 'rgba(255,255,255,0.025)',
          letterSpacing: '-0.05em',
          lineHeight: 1,
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          zIndex: 0,
        }}>
          PRE-CONSULT
        </div>

        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <p style={{ fontSize: '0.72rem', color: '#FFD700', letterSpacing: '4px', fontWeight: 800, marginBottom: 36, textTransform: 'uppercase' }}>
            For 반영구 원장님 · A Sales Solution
          </p>

          <h1 style={{
            fontSize: 'clamp(2.6rem, 9vw, 5rem)',
            fontWeight: 900,
            letterSpacing: '-0.04em',
            lineHeight: 0.95,
            marginBottom: 44,
          }}>
            상담이<br />
            <span style={{ color: '#FFD700' }}>매출을</span>
            <br />만든다.
          </h1>

          <div style={{
            display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 36,
            paddingTop: 36, borderTop: '1px solid rgba(255,255,255,0.15)',
          }}>
            {COMPLAINTS.map((c) => (
              <p key={c} style={{
                fontSize: 'clamp(1.05rem, 3.2vw, 1.4rem)',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.88)',
                lineHeight: 1.6,
                fontStyle: 'italic',
              }}>
                {c}
              </p>
            ))}
          </div>

          <p style={{ fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)', lineHeight: 1.8, color: 'rgba(255,255,255,0.55)', fontWeight: 500, letterSpacing: '0.02em' }}>
            반영구 원장님이라면 한 번쯤 들어본 말이죠.
          </p>
        </div>
      </section>

      {/* SECTION 2: 인식 전환 */}
      <section style={{ background: '#fff', padding: '100px 24px' }}>
        <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.3rem, 4vw, 1.8rem)', fontWeight: 800, lineHeight: 1.6, marginBottom: 40, color: '#1a1a1a' }}>
            그런데 이런 컴플레인을 줄이려면<br />
            시술을 더 잘해야 한다는 말일까요?
          </h2>

          <p style={{
            fontSize: 'clamp(3.5rem, 12vw, 5rem)',
            fontWeight: 900,
            color: '#2A5FFF',
            margin: '0 0 40px',
            letterSpacing: '-0.04em',
            lineHeight: 1,
          }}>
            아니요.
          </p>

          <p style={{ fontSize: 'clamp(1.1rem, 3vw, 1.35rem)', fontWeight: 700, lineHeight: 1.8, color: '#1a1a1a' }}>
            시술 전에 고객님께 충분히 설명해서<br />
            <span style={{ background: 'linear-gradient(120deg, transparent 0%, transparent 30%, #FFE600 30%, #FFE600 95%, transparent 95%)', padding: '2px 4px' }}>신뢰를 먼저 얻으라는 말이에요.</span>
          </p>
        </div>
      </section>

      {/* SECTION 3: 이유 — 사람이 하기 때문에 */}
      <section style={{ background: '#FAFAFA', padding: '80px 24px' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{
            background: '#fff', borderRadius: 20, padding: 'clamp(28px, 5vw, 44px)',
            border: '1px solid #EBEBEB',
            boxShadow: '0 12px 40px rgba(0,0,0,0.04)',
            textAlign: 'center',
          }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#888', letterSpacing: '2px', marginBottom: 16, textTransform: 'uppercase' }}>
              왜 그럴까요?
            </p>
            <p style={{ fontSize: 'clamp(1.05rem, 3vw, 1.25rem)', lineHeight: 1.9, color: '#1a1a1a', fontWeight: 600 }}>
              반영구 시술은 <strong style={{ color: '#FF4444' }}>사람이 하기 때문에</strong><br />
              고객님이 머릿속으로 생각한 결과를<br />
              <strong style={{ color: '#1a1a1a' }}>100% 똑같이 맞추기는 어렵습니다.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: 본인 솔루션 */}
      <section style={{ background: '#0a0a0a', color: '#fff', padding: '100px 24px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FFD700', letterSpacing: '3px', marginBottom: 20, textAlign: 'center', textTransform: 'uppercase' }}>
            My Solution
          </p>
          <h2 style={{ fontSize: 'clamp(1.3rem, 4vw, 1.9rem)', fontWeight: 900, lineHeight: 1.6, textAlign: 'center', marginBottom: 48 }}>
            그래서 저는 시술 전에<br />
            <span style={{ color: '#FFD700' }}>이미지로 충분히 설명하기 시작했어요.</span>
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 16, marginBottom: 48,
          }}>
            {[
              { emoji: '🎨', title: '디자인은\n어떻게 달라질 수 있는지' },
              { emoji: '🎨', title: '색은 피부에 따라\n어떻게 표현되는지' },
              { emoji: '📅', title: '리터치는\n언제 필요한지' },
            ].map((it, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: 16, padding: '28px 22px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '2.4rem', marginBottom: 12 }}>{it.emoji}</div>
                <p style={{ fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                  {it.title}
                </p>
              </div>
            ))}
          </div>

          <p style={{ fontSize: 'clamp(1.05rem, 3vw, 1.2rem)', lineHeight: 1.9, textAlign: 'center', color: 'rgba(255,255,255,0.85)' }}>
            그랬더니 고객님도<br />
            결과를 막연히 기대하는 게 아니라<br />
            <strong style={{ color: '#FFD700' }}>충분히 이해하고 시술을 선택</strong>하게 되더라고요.
          </p>
        </div>
      </section>

      {/* SECTION 5: 결과 4가지 */}
      <section style={{ background: '#fff', padding: '100px 24px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '3px', marginBottom: 12, textAlign: 'center', textTransform: 'uppercase' }}>
            Results
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', fontWeight: 900, lineHeight: 1.6, textAlign: 'center', marginBottom: 40 }}>
            저는 이 과정을 통해<br />
            <span style={{ color: '#2A5FFF' }}>프리미엄샵으로 자리잡았습니다</span>
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 14,
          }}>
            {RESULTS.map((r) => (
              <div key={r.label} style={{
                background: 'linear-gradient(135deg, #F0F4FF 0%, #fff 100%)',
                border: '1px solid #D8E2FF',
                borderRadius: 16, padding: '24px 20px',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '2.2rem', marginBottom: 10 }}>{r.icon}</div>
                <p style={{ fontSize: '0.98rem', fontWeight: 800, color: '#1a1a1a', lineHeight: 1.5 }}>
                  {r.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: 상품 소개 */}
      <section style={{ background: '#FAFAFA', padding: '100px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <p style={{ fontSize: 'clamp(1.05rem, 3vw, 1.2rem)', lineHeight: 1.9, textAlign: 'center', color: '#555', marginBottom: 48, fontWeight: 500 }}>
            그런데 이 상담을 원장님마다<br />
            처음부터 만들기는 어렵잖아요.<br />
            그래서 제가 실제로 사용하는 것을 그대로 정리했습니다.
          </p>

          <div style={{
            background: '#0a0a0a',
            color: '#fff', borderRadius: 20,
            padding: 'clamp(32px, 5vw, 48px) clamp(24px, 4vw, 40px)',
            marginBottom: 36,
          }}>
            <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#FFD700', letterSpacing: '3px', marginBottom: 16, textTransform: 'uppercase' }}>
              What you get
            </p>
            <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, marginBottom: 28, lineHeight: 1.5 }}>
              한 번 결제로<br />
              <span style={{ color: '#FFD700' }}>2가지 다 받으세요</span>
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 14, padding: '20px 22px' }}>
                <p style={{ fontSize: '0.78rem', fontWeight: 700, color: 'rgba(255,255,255,0.55)', marginBottom: 6, letterSpacing: '1px' }}>① TABLET</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 900, marginBottom: 8 }}>📄 태블릿 상담 이미지 6페이지 (PDF)</p>
                <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                  실제 매장에서 태블릿에 띄워놓고 상담할 때 보여주는 이미지. 인쇄해서 클리어파일에 넣어 보여드려도 OK.
                </p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 14, padding: '20px 22px' }}>
                <p style={{ fontSize: '0.78rem', fontWeight: 700, color: 'rgba(255,255,255,0.55)', marginBottom: 6, letterSpacing: '1px' }}>② VIDEO</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 900, marginBottom: 8 }}>📺 실제 상담 녹화본</p>
                <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>
                  어떤 순서로 설명하는지, 어떻게 말하면 고객이 신뢰하는지 그대로 보고 따라 할 수 있도록.
                </p>
              </div>
            </div>
          </div>

          {/* 6페이지 미리보기 */}
          <h3 style={{ fontSize: 'clamp(1.1rem, 3vw, 1.4rem)', fontWeight: 900, marginBottom: 8, textAlign: 'center' }}>
            📄 6페이지 미리보기
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#888', textAlign: 'center', marginBottom: 24 }}>
            이런 페이지들이 들어있어요
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 14,
          }}>
            {PAGE_PREVIEWS.map((p, i) => (
              <div key={p.src} style={{
                background: '#fff', borderRadius: 12,
                border: '1px solid #EBEBEB', overflow: 'hidden',
                boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
              }}>
                <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', userSelect: 'none' }}>
                  <img
                    src={p.src}
                    alt={p.label}
                    draggable={false}
                    style={{
                      width: '100%', height: '100%', display: 'block',
                      objectFit: 'cover', pointerEvents: 'none',
                      filter: p.locked ? 'blur(18px) brightness(0.85)' : 'none',
                      transform: p.locked ? 'scale(1.08)' : 'none',
                    }}
                  />
                  {p.locked ? (
                    <>
                      {/* 잠금 오버레이 */}
                      <div style={{
                        position: 'absolute', inset: 0,
                        background: 'rgba(20, 20, 30, 0.35)',
                        display: 'flex', flexDirection: 'column',
                        alignItems: 'center', justifyContent: 'center',
                        gap: 8, textAlign: 'center', padding: 12,
                      }}>
                        <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>🔒</span>
                        <span style={{
                          fontSize: '0.8rem', fontWeight: 900, color: '#fff',
                          letterSpacing: '0.5px',
                          textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                        }}>
                          구매 후 확인 가능
                        </span>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* 우측 상단 SAMPLE 배지 */}
                      <span style={{
                        position: 'absolute', top: 8, right: 8,
                        background: '#B91C1C', color: '#fff',
                        padding: '4px 10px', borderRadius: 6,
                        fontSize: '0.7rem', fontWeight: 900,
                        letterSpacing: '2px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                      }}>
                        SAMPLE
                      </span>
                      {/* 대각선 반복 워터마크 */}
                      <div
                        aria-hidden
                        style={{
                          position: 'absolute', inset: 0,
                          backgroundImage: `repeating-linear-gradient(-30deg, transparent 0 110px, rgba(255,255,255,0.85) 110px 195px)`,
                          mixBlendMode: 'overlay',
                          pointerEvents: 'none',
                        }}
                      />
                      {/* SAMPLE 텍스트 워터마크 (대각선) */}
                      <div
                        aria-hidden
                        style={{
                          position: 'absolute', inset: 0,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transform: 'rotate(-25deg)',
                          pointerEvents: 'none',
                        }}
                      >
                        <span style={{
                          fontSize: 'clamp(1.4rem, 4vw, 2rem)',
                          fontWeight: 900,
                          color: 'rgba(185,28,28,0.65)',
                          letterSpacing: '6px',
                          textShadow: '0 0 8px rgba(255,255,255,0.6)',
                        }}>
                          SAMPLE
                        </span>
                      </div>
                    </>
                  )}
                </div>
                <div style={{ padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: '#999' }}>{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1a1a1a', textAlign: 'right' }}>{p.label}</span>
                </div>
              </div>
            ))}
          </div>

          <p style={{ marginTop: 18, fontSize: '0.82rem', color: '#888', textAlign: 'center', lineHeight: 1.7 }}>
            ※ 미리보기는 워터마크가 포함된 샘플입니다.<br />
            결제 시 워터마크 없는 원본 PDF로 제공돼요.
          </p>
        </div>
      </section>

      {/* SECTION 5.5: 7년 10억 매출 증명 */}
      <section style={{ background: '#0a0a0a', color: '#fff', padding: '100px 24px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FFD700', letterSpacing: '3px', marginBottom: 16, textTransform: 'uppercase' }}>
            This isn't talk
          </p>
          <h2 style={{ fontSize: 'clamp(1.6rem, 5vw, 2.4rem)', fontWeight: 900, lineHeight: 1.5, marginBottom: 40 }}>
            이게 빈말이 아니에요.<br />
            <span style={{ color: '#FFD700' }}>제가 직접 만든 매출이에요.</span>
          </h2>

          <div style={{
            background: '#fff', color: '#1a1a1a',
            borderRadius: 20, padding: 'clamp(28px, 5vw, 44px) clamp(20px, 4vw, 32px)',
            marginBottom: 28,
            maxWidth: 540, marginLeft: 'auto', marginRight: 'auto',
            boxShadow: '0 30px 80px rgba(255,215,0,0.15)',
          }}>
            <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#888', letterSpacing: '2px', marginBottom: 10, textTransform: 'uppercase' }}>
              7년간 수입 총합
            </p>
            <p style={{
              fontSize: 'clamp(1.8rem, 6vw, 2.8rem)',
              fontWeight: 900,
              color: '#22A157',
              letterSpacing: '-0.02em',
              marginBottom: 4,
              lineHeight: 1.1,
            }}>
              1,073,255,990<span style={{ fontSize: '0.5em', color: '#1a1a1a', marginLeft: 4 }}>원</span>
            </p>
            <p style={{ fontSize: '1rem', fontWeight: 800, color: '#888' }}>
              총 <strong style={{ color: '#22A157' }}>10.7억원</strong>
            </p>
          </div>

          <p style={{ fontSize: 'clamp(1rem, 2.8vw, 1.15rem)', lineHeight: 1.9, color: 'rgba(255,255,255,0.85)' }}>
            7년 동안 매장을 운영하면서 모은 매출이고,<br />
            그 출발점은 <strong style={{ color: '#FFD700' }}>고객 신뢰를 만드는 상담 프로세스</strong>였어요.
          </p>

          <div style={{
            display: 'inline-block',
            marginTop: 28,
            padding: '8px 16px',
            border: '1px solid rgba(255,215,0,0.4)',
            borderRadius: 100,
            fontSize: '0.78rem', fontWeight: 700, color: '#FFD700',
            letterSpacing: '1px',
          }}>
            ✓ 7년 매장 운영 · 100명+ 원장님 교육
          </div>
        </div>
      </section>

      {/* SECTION 6.5: 권위 증명 — 50만원 눈썹문신 시술가 */}
      <section style={{ background: '#fff', padding: '80px 24px' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{
            background: '#0a0a0a', color: '#fff',
            borderRadius: 24, padding: 'clamp(32px, 5vw, 48px) clamp(24px, 4vw, 40px)',
            position: 'relative', overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
          }}>
            {/* 우측 상단 도장 */}
            <div style={{
              position: 'absolute', top: 'clamp(16px, 3vw, 24px)', right: 'clamp(16px, 3vw, 24px)',
              border: '2px solid #FFD700', color: '#FFD700',
              padding: '6px 12px', borderRadius: 8,
              fontSize: '0.7rem', fontWeight: 900, letterSpacing: '2px',
              transform: 'rotate(8deg)',
            }}>
              CHEONAN · ASAN
            </div>

            <p style={{ fontSize: '0.75rem', fontWeight: 800, color: '#FFD700', letterSpacing: '3px', marginBottom: 16, textTransform: 'uppercase' }}>
              Track Record
            </p>
            <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', fontWeight: 900, lineHeight: 1.5, marginBottom: 28 }}>
              저는 시술 외에 가치를 주어<br />
              천안·아산에서 <span style={{ color: '#FFD700' }}>눈썹문신 50만원</span>을 받았습니다.
            </h2>

            <div style={{
              textAlign: 'center',
              padding: 'clamp(24px, 5vw, 36px) 0',
              borderTop: '1px solid rgba(255,255,255,0.15)',
              borderBottom: '1px solid rgba(255,255,255,0.15)',
              marginBottom: 24,
            }}>
              <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.55)', marginBottom: 8, letterSpacing: '2px', textTransform: 'uppercase' }}>
                눈썹문신 1회 시술가
              </p>
              <p style={{
                fontSize: 'clamp(2.4rem, 8vw, 3.6rem)',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                color: '#FFD700',
                marginBottom: 8,
              }}>
                500,000<span style={{ fontSize: '0.45em', color: 'rgba(255,255,255,0.7)' }}>원</span>
              </p>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>
                · 일반 반영구 평균가의 3~5배 ·
              </p>
            </div>

            <p style={{ fontSize: 'clamp(0.95rem, 2.5vw, 1.05rem)', lineHeight: 1.9, color: 'rgba(255,255,255,0.85)' }}>
              50만원이라는 시술가를 받을 수 있었던 비밀은<br />
              <strong style={{ color: '#FFD700' }}>고객 신뢰를 만드는 상담 프로세스</strong>에 있었습니다.<br /><br />
              그 시스템을 그대로 정리해서<br />
              <strong style={{ color: '#fff' }}>{pricing.isLaunch ? `${pricing.price.toLocaleString()}원에 (런칭 한정)` : `${pricing.price.toLocaleString()}원에`}</strong> 공유합니다.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 7: 마지막 메시지 + 가격 */}
      <section style={{ background: 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)', color: '#fff', padding: '100px 24px' }}>
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', fontWeight: 900, lineHeight: 1.5, marginBottom: 28 }}>
            시스템이 아직 잡히지 않았거나<br />
            가격을 높이고 싶은<br />
            <span style={{ background: 'rgba(0,0,0,0.25)', padding: '4px 14px', borderRadius: 10, display: 'inline-block', marginTop: 8 }}>
              반영구 원장님이라면
            </span>
          </h2>

          <p style={{ fontSize: 'clamp(1.1rem, 3vw, 1.4rem)', lineHeight: 1.9, fontWeight: 700, marginBottom: 24, color: 'rgba(255,255,255,0.95)' }}>
            시술 가격부터 고민하지 마세요.
          </p>

          <p style={{ fontSize: 'clamp(1.15rem, 3.5vw, 1.55rem)', lineHeight: 1.7, fontWeight: 900, marginBottom: 40 }}>
            먼저 고객이 가격을 믿게 만드는<br />
            <span style={{ display: 'inline-block', borderBottom: '3px solid #FFD700', paddingBottom: 4, color: '#FFD700' }}>
              상담 시스템부터 만드세요.
            </span>
          </p>

          <div style={{
            background: 'rgba(0,0,0,0.25)',
            borderRadius: 20, padding: '32px 24px',
            backdropFilter: 'blur(10px)',
          }}>
            {pricing.isLaunch ? (
              <>
                <span style={{ display: 'inline-block', background: '#FFD700', color: '#1a1a1a', padding: '6px 14px', borderRadius: 100, fontSize: '0.78rem', fontWeight: 900, marginBottom: 14, letterSpacing: '1px' }}>
                  🔥 선착순 {pricing.limit}명 한정 런칭가
                </span>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.15rem', textDecoration: 'line-through', opacity: 0.65 }}>정상가 {pricing.originalPrice.toLocaleString()}원</span>
                  <span style={{ fontSize: 'clamp(2.2rem, 7vw, 3rem)', fontWeight: 900 }}>{pricing.price.toLocaleString()}<span style={{ fontSize: '1.1rem' }}>원</span></span>
                </div>
                <p style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 6 }}>
                  남은 자리 <strong>{pricing.remaining}명</strong> / 전체 {pricing.limit}명
                </p>
                <p style={{ fontSize: '0.85rem', opacity: 0.85 }}>📄 6페이지 PDF + 📺 상담 영상 · 평생 소장</p>
              </>
            ) : (
              <>
                <p style={{ fontSize: '0.85rem', opacity: 0.8, marginBottom: 8 }}>지금 단 하나의 가격</p>
                <p style={{ fontSize: 'clamp(2.2rem, 7vw, 3rem)', fontWeight: 900, marginBottom: 6 }}>{pricing.price.toLocaleString()}<span style={{ fontSize: '1.1rem' }}>원</span></p>
                <p style={{ fontSize: '0.85rem', opacity: 0.85 }}>📄 6페이지 PDF + 📺 상담 영상 · 평생 소장</p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 8: 결제 + 환불 안내 */}
      <section style={{ padding: '80px 24px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          {/* 환불 안내 */}
          <div style={{ background: '#FFF5F5', border: '1px solid #FFD0D0', borderRadius: 12, padding: 20, marginBottom: 24 }}>
            <p style={{ fontSize: '0.9rem', fontWeight: 800, color: '#B91C1C', marginBottom: 8 }}>⚠️ 환불 불가 안내</p>
            <ul style={{ paddingLeft: 18, fontSize: '0.85rem', color: '#444', lineHeight: 1.8, margin: 0 }}>
              <li><strong style={{ color: '#B91C1C' }}>결제와 동시에 자료가 즉시 제공</strong>되므로 환불이 불가합니다</li>
              <li>디지털 콘텐츠 특성상 한 번 결제하시면 취소·환불이 일체 불가능합니다</li>
              <li>결제 전 상품 내용을 충분히 확인하시고 신중히 결정해주세요</li>
              <li>자세한 내용은 <Link href="/refund-policy" style={{ color: '#2A5FFF', textDecoration: 'underline' }}>환불 규정</Link> 확인</li>
            </ul>
          </div>

          <CheckoutClient
            price={pricing.price}
            originalPrice={pricing.originalPrice}
            isLaunch={pricing.isLaunch}
          />
        </div>
      </section>

      {/* 푸터 */}
      <footer style={{ background: '#0a0a0a', color: 'rgba(255,255,255,0.5)', padding: '40px 24px', fontSize: '0.8rem', lineHeight: 1.8 }}>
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
