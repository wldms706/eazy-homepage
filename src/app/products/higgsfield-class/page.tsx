import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from './CheckoutClient';
import { getPricingInfo } from '@/lib/pricing';

// 결제 건수(선착순)를 실시간 반영하기 위해 매 요청마다 새로 계산
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '힉스필드로 이미지→영상 만들기 · 4강 | EAZY',
  description: '사진 한 장으로 릴스 영상 만드는 힉스필드 AI 활용 완전 정복. 단독 64,900원 · 릴스 강의 세트 253,900원 (2만원 할인). 부가세 포함.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/products/higgsfield-class' },
  openGraph: {
    title: '힉스필드로 이미지→영상 만들기 · 4강 | EAZY',
    description: '사진 한 장으로 릴스 영상 만드는 AI 활용법',
    images: ['/about-hero.png'],
  },
};

const LESSONS = [
  { no: '01', title: '힉스필드 활용 예시', sub: '이렇게 나오면 뭘 만들 수 있는지 먼저 감 잡기' },
  { no: '02', title: '힉스필드 가입 & 이미지→영상 변환', sub: '가입부터 첫 영상 뽑기까지 처음부터 끝까지' },
  { no: '03', title: '내 모습도 이미지에서 영상으로', sub: '원장님 얼굴 사진으로 영상 만드는 방법' },
  { no: '04', title: '눈썹은 그대로, 얼굴만 바꾸기', sub: '시술 자체는 유지하면서 모델만 바꾸는 활용' },
];

export default async function HiggsfieldClassPage() {
  // 세트 선착순 특가 현황 (결제 건수 실시간 반영)
  const bundlePricing = await getPricingInfo('higgsfield-plus-reels');
  const bundleDeal = {
    price: bundlePricing.price,
    originalPrice: bundlePricing.originalPrice,
    isLaunch: bundlePricing.isLaunch,
    remaining: bundlePricing.remaining,
    limit: bundlePricing.limit,
  };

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
        background: 'linear-gradient(135deg, #0F1830 0%, #2A5FFF 100%)',
        color: '#fff', padding: '140px 24px 70px', textAlign: 'center',
      }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <p style={{ fontSize: '0.78rem', color: '#FFE082', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 800, marginBottom: 20 }}>
            Higgsfield · Image to Video
          </p>
          <h1 style={{ fontSize: 'clamp(1.7rem, 5vw, 2.7rem)', fontWeight: 900, lineHeight: 1.35, marginBottom: 20, wordBreak: 'keep-all' }}>
            사진 한 장으로<br />
            <span style={{ color: '#FFE082' }}>움직이는 릴스 영상</span> 만들기
          </h1>
          <p style={{ fontSize: 'clamp(0.95rem, 2.4vw, 1.1rem)', color: 'rgba(255,255,255,0.85)', lineHeight: 1.85, marginBottom: 30, wordBreak: 'keep-all', fontWeight: 600 }}>
            모델도 촬영도 없이 · 시술 사진 한 장이면 끝<br />
            <strong style={{ color: '#FFE082' }}>제가 직접 써보고 검증한 AI 활용 순서 4강</strong>으로 정리했어요.
          </p>

          <div style={{ display: 'inline-flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
            <div style={{ background: 'rgba(255,224,130,0.15)', border: '1px solid rgba(255,224,130,0.4)', borderRadius: 100, padding: '10px 22px', fontSize: '0.9rem', fontWeight: 800, color: '#FFE082' }}>
              🎬 단독 · 64,900원
            </div>
            {bundleDeal.isLaunch ? (
              <div style={{ background: '#FF3B30', color: '#fff', borderRadius: 100, padding: '10px 22px', fontSize: '0.9rem', fontWeight: 900 }}>
                🔴 라이브 특가 · 릴스 세트 {bundleDeal.price.toLocaleString()}원 (선착순 {bundleDeal.limit}명)
              </div>
            ) : (
              <div style={{ background: '#FFE082', color: '#0F1830', borderRadius: 100, padding: '10px 22px', fontSize: '0.9rem', fontWeight: 900 }}>
                ✨ + 릴스 세트 · 253,900원 (2만원 ↓)
              </div>
            )}
          </div>
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.55)', marginTop: 10, letterSpacing: '0.3px' }}>
            모두 부가세 포함 · 결제 즉시 시청 가능
          </p>
        </div>
      </section>

      {/* 강의 맛보기 영상 */}
      <section style={{ padding: '60px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            Preview
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 24, wordBreak: 'keep-all' }}>
            강의 맛보기 · 1강 미리보기
          </h2>
          <div style={{ aspectRatio: '16/9', borderRadius: 16, overflow: 'hidden', border: '1px solid #EBEBEB', background: '#000', boxShadow: '0 10px 30px rgba(0,0,0,0.12)' }}>
            <iframe
              src="https://iframe.mediadelivery.net/embed/678577/88236b22-241b-4c90-b7f8-844fe4b4230c"
              loading="lazy"
              style={{ width: '100%', height: '100%', border: 'none' }}
              allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
              allowFullScreen
            />
          </div>
          <p style={{ fontSize: '0.85rem', color: '#888', marginTop: 14, textAlign: 'center', wordBreak: 'keep-all' }}>
            힉스필드로 뭘 만들 수 있는지 · 먼저 눈으로 확인해보세요.
          </p>
        </div>
      </section>

      {/* 커리큘럼 */}
      <section style={{ padding: '70px 24px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            Curriculum · 4 Lessons
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 40, wordBreak: 'keep-all' }}>
            처음부터 끝까지 · 4강으로 쉽게
          </h2>

          <div style={{ display: 'grid', gap: 14 }}>
            {LESSONS.map((l) => (
              <div key={l.no} style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 14, padding: '22px 24px', display: 'flex', alignItems: 'flex-start', gap: 18 }}>
                <div style={{ background: 'linear-gradient(135deg, #0F1830 0%, #2A5FFF 100%)', color: '#fff', width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.95rem', flexShrink: 0 }}>
                  {l.no}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '1.05rem', fontWeight: 900, color: '#1a1a1a', marginBottom: 4 }}>{l.title}</p>
                  <p style={{ fontSize: '0.9rem', color: '#555', lineHeight: 1.7, wordBreak: 'keep-all' }}>{l.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 실제 결과 예시 · Before → After (힉스필드 현장노트에서) */}
      <section style={{ padding: '70px 24px', background: '#0F1830' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#FFE082', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            Before → After
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 12, color: '#fff', wordBreak: 'keep-all' }}>
            실제로 이런 영상을 만들어요
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)', textAlign: 'center', lineHeight: 1.8, marginBottom: 44, wordBreak: 'keep-all' }}>
            시술 사진 한 장이 · 움직이는 릴스 영상이 되는 실제 결과예요.
          </p>

          <div style={{ display: 'grid', gap: 28 }}>
            {[
              { no: '01', title: '속눈썹펌 사진 → 눈 깜빡이는 영상', before: '/insights/photo-to-video/lash-before.jpeg', after: '/insights/photo-to-video/lash-after.mp4' },
              { no: '02', title: '눈 감은 사진 → 눈뜨고 미소 짓는 영상', before: '/insights/photo-to-video/brow-before.jpeg', after: '/insights/photo-to-video/brow-after.mp4' },
              { no: '03', title: '얼굴만 바꿔서 → 시술 결과는 그대로 영상', before: '/insights/photo-to-video/face-original.jpeg', after: '/insights/photo-to-video/face-after.mp4' },
            ].map((c) => (
              <div key={c.no} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 18, padding: '22px 22px 26px' }}>
                <p style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', marginBottom: 16, wordBreak: 'keep-all' }}>
                  <span style={{ color: '#FFE082', marginRight: 8 }}>{c.no}</span>{c.title}
                </p>
                <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', alignItems: 'start' }}>
                  <div>
                    <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)', background: '#000' }}>
                      <img src={c.before} alt={`${c.title} 원본 사진`} loading="lazy" style={{ width: '100%', height: 'auto', display: 'block' }} />
                    </div>
                    <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)', marginTop: 8, textAlign: 'center', letterSpacing: '1px', fontWeight: 700 }}>BEFORE · 사진</p>
                  </div>
                  <div>
                    <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(255,224,130,0.3)', background: '#000' }}>
                      <video src={c.after} controls playsInline preload="metadata" style={{ width: '100%', height: 'auto', display: 'block', background: '#000' }} />
                    </div>
                    <p style={{ fontSize: '0.72rem', color: '#FFE082', marginTop: 8, textAlign: 'center', letterSpacing: '1px', fontWeight: 700 }}>AFTER · 영상</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: 32 }}>
            <a href="/insights/photo-to-video" style={{ color: '#FFE082', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none' }}>
              → 만드는 과정·프롬프트 전체 보기 (현장노트)
            </a>
          </p>
        </div>
      </section>

      {/* 이런 원장님께 추천 */}
      <section style={{ padding: '70px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            For You
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 32, wordBreak: 'keep-all' }}>
            이런 원장님께 추천드려요
          </h2>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 12 }}>
            {[
              '모델도 없고, 촬영 시간도 없는 1인샵 원장님',
              '핀터레스트 감성 이미지에 내 얼굴 넣고 싶은 원장님',
              '시술 사진 한 장만 있으면 콘텐츠가 나오게 만들고 싶은 원장님',
              '릴스 만드는 시간을 확 줄이고 싶은 원장님',
              'AI 활용은 처음이라 처음부터 순서대로 배우고 싶은 원장님',
            ].map((s, i) => (
              <li key={i} style={{ background: '#F0F5FF', border: '1px solid #C7DCFF', borderRadius: 12, padding: '16px 18px', fontSize: '0.95rem', color: '#333', lineHeight: 1.7, paddingLeft: 42, position: 'relative', wordBreak: 'keep-all' }}>
                <span style={{ position: 'absolute', left: 16, top: 16, color: '#2A5FFF', fontWeight: 900 }}>✓</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 릴스 + 힉스필드 세트 · 커버 + 할인가 */}
      <section style={{ padding: '70px 24px', background: '#0F1830' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#FFE082', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            Best Value · Set
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 12, color: '#fff', wordBreak: 'keep-all' }}>
            릴스 강의랑 묶으면 <span style={{ color: '#FFE082' }}>2만원 더 싸요</span>
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)', textAlign: 'center', lineHeight: 1.8, marginBottom: 32, wordBreak: 'keep-all' }}>
            콘텐츠 만드는 순서 전체를 · 이 영상 하나로 끝내세요.
          </p>

          <div style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', boxShadow: '0 18px 45px rgba(0,0,0,0.35)' }}>
            <img
              src="/thumbnails/higgsfield-reels-bundle.png"
              alt="릴스 + 메타 + 힉스필드 사용법 · 원장님 콘텐츠 올인원 세트"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />

            <div style={{ padding: '28px 26px 32px' }}>
              {/* 세트 구성 */}
              <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))', marginBottom: 26 }}>
                {[
                  { label: '릴스 강의 · 8강', price: '209,000원', desc: '기획 · 촬영 · 캡컷 편집 · 메타광고 세팅까지', color: '#2A5FFF' },
                  { label: '힉스필드 강의 · 4강', price: '64,900원', desc: '사진 한 장으로 AI 릴스 영상 만들기', color: '#6D28D9' },
                ].map((c) => (
                  <div key={c.label} style={{ border: '1px solid #EBEBEB', borderRadius: 14, padding: '18px 20px' }}>
                    <p style={{ fontSize: '0.68rem', fontWeight: 800, color: c.color, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: 8 }}>
                      Included
                    </p>
                    <p style={{ fontSize: '1rem', fontWeight: 900, color: '#1a1a1a', marginBottom: 6 }}>
                      {c.label} <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#999' }}>{c.price}</span>
                    </p>
                    <p style={{ fontSize: '0.85rem', color: '#666', lineHeight: 1.65, wordBreak: 'keep-all' }}>{c.desc}</p>
                  </div>
                ))}
              </div>

              {/* 가격 */}
              <div style={{ background: '#F0F5FF', border: '1px solid #C7DCFF', borderRadius: 16, padding: '22px 24px', textAlign: 'center' }}>
                <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: 6 }}>
                  따로 사면 <span style={{ textDecoration: 'line-through' }}>273,900원</span>
                </p>
                {bundleDeal.isLaunch ? (
                  <>
                    <p style={{ fontSize: '0.85rem', color: '#999', textDecoration: 'line-through', marginBottom: 2 }}>
                      세트가 {bundleDeal.originalPrice.toLocaleString()}원
                    </p>
                    <p style={{ fontSize: 'clamp(1.7rem, 5vw, 2.1rem)', fontWeight: 900, color: '#E23434', letterSpacing: '-0.02em' }}>
                      {bundleDeal.price.toLocaleString()}원
                    </p>
                    <p style={{ fontSize: '0.82rem', color: '#E23434', fontWeight: 800, marginTop: 6 }}>
                      🔴 라이브 특가 · 선착순 {bundleDeal.limit}명 · 딱 {bundleDeal.remaining}자리 남았어요
                    </p>
                  </>
                ) : (
                  <>
                    <p style={{ fontSize: 'clamp(1.7rem, 5vw, 2.1rem)', fontWeight: 900, color: '#1a1a1a', letterSpacing: '-0.02em' }}>
                      253,900원
                    </p>
                    <p style={{ fontSize: '0.82rem', color: '#2A5FFF', fontWeight: 800, marginTop: 6 }}>
                      💰 세트로 신청하면 20,000원 할인
                    </p>
                  </>
                )}
                <p style={{ fontSize: '0.78rem', color: '#888', marginTop: 8 }}>
                  부가세 포함 · 결제 즉시 12강 전체 시청 가능
                </p>

                <a
                  href="#buy"
                  style={{
                    display: 'inline-block', marginTop: 18,
                    background: '#2A5FFF', color: '#fff',
                    fontWeight: 900, fontSize: '0.95rem',
                    padding: '14px 34px', borderRadius: 100,
                    textDecoration: 'none',
                  }}
                >
                  세트로 신청하기 →
                </a>
              </div>

              <p style={{ fontSize: '0.8rem', color: '#999', textAlign: 'center', marginTop: 14, wordBreak: 'keep-all' }}>
                힉스필드 강의만 필요하시면 아래에서 단독 64,900원으로도 신청하실 수 있어요.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 결제 폼 */}
      <section id="buy" style={{ padding: '70px 24px', background: '#FAFAFA' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <p style={{ fontSize: '0.8rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            Get It Now
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 8, wordBreak: 'keep-all' }}>
            지금 신청하세요
          </h2>
          <p style={{ fontSize: '0.95rem', color: '#666', textAlign: 'center', lineHeight: 1.8, marginBottom: 32, wordBreak: 'keep-all' }}>
            결제 즉시 내 강의실에서 시청 가능해요.
          </p>

          <CheckoutClient bundleDeal={bundleDeal} />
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
