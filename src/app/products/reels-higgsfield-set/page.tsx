import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from '../higgsfield-class/CheckoutClient';
import { getPricingInfo } from '@/lib/pricing';

// 결제 건수(선착순)를 실시간 반영하기 위해 매 요청마다 새로 계산
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: '릴스 + 힉스필드 올인원 세트 · 12강 | EAZY',
  description:
    '릴스 강의 8강(기획·촬영·편집·메타광고) + 힉스필드 강의 4강(AI 영상)을 세트로. 따로 사면 273,900원 → 세트 253,900원. 부가세 포함, 결제 즉시 시청.',
  alternates: { canonical: 'https://www.jjeen-eazy.com/products/reels-higgsfield-set' },
  openGraph: {
    title: '릴스 + 힉스필드 올인원 세트 · 12강 | EAZY',
    description: '원장님 콘텐츠 올인원 — 이 영상 하나로 끝',
    images: ['https://www.jjeen-eazy.com/thumbnails/higgsfield-reels-bundle.png'],
    type: 'website',
  },
};

// 반응형 · 인라인 스타일은 미디어쿼리가 안 먹어서 레이아웃은 전부 클래스로 처리
const CSS = `
.setp-sec { padding: 70px 24px; }
.setp-hero { background: #1a1a1a; padding: 90px 20px 60px; }
.setp-w { max-width: 900px; margin: 0 auto; }
.setp-w-md { max-width: 720px; margin: 0 auto; }
.setp-w-sm { max-width: 560px; margin: 0 auto; }

.setp-cover {
  width: 100%; height: auto; display: block;
  border-radius: 18px; box-shadow: 0 20px 50px rgba(0,0,0,0.45);
}

.setp-badges {
  display: flex; gap: 10px; flex-wrap: wrap;
  justify-content: center; margin-bottom: 22px;
}
.setp-badge {
  border-radius: 100px; padding: 10px 22px;
  font-size: 0.9rem; font-weight: 900;
  word-break: keep-all;
}

.setp-cta {
  display: inline-block;
  background: #2A5FFF; color: #fff;
  font-weight: 900; font-size: 1rem;
  padding: 15px 40px; border-radius: 100px;
  text-decoration: none;
  box-shadow: 0 10px 26px rgba(42,95,255,0.4);
}

/* min()으로 감싸야 좁은 화면에서 컬럼이 넘쳐 가로 스크롤이 안 생김 */
.setp-grid2 {
  display: grid; gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
}
.setp-matgrid {
  display: grid; gap: 8px; margin: 0; padding: 0; list-style: none;
  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
}

.setp-card { border: 1px solid #EBEBEB; border-radius: 18px; overflow: hidden; }
.setp-card-hd { color: #fff; padding: 22px 24px; }
.setp-les { margin: 0; padding: 12px 22px 18px; list-style: none; }
.setp-les li {
  display: flex; gap: 10px; align-items: baseline;
  font-size: 0.88rem; color: #333; line-height: 1.7;
  padding: 9px 0; word-break: keep-all;
}
.setp-les li + li { border-top: 1px solid #F5F5F5; }
.setp-les .no { flex: 0 0 auto; font-weight: 900; font-size: 0.78rem; }

.setp-row {
  display: flex; justify-content: space-between; align-items: baseline;
  gap: 12px; font-size: 0.92rem; padding: 8px 0;
}
.setp-row span:last-child { white-space: nowrap; }

.setp-forme { margin: 0; padding: 0; list-style: none; display: grid; gap: 12px; }
.setp-forme li {
  background: #F0F5FF; border: 1px solid #C7DCFF; border-radius: 12px;
  padding: 16px 18px 16px 42px; position: relative;
  font-size: 0.95rem; color: #333; line-height: 1.7; word-break: keep-all;
}
.setp-forme li::before {
  content: '✓'; position: absolute; left: 16px; top: 16px;
  color: #2A5FFF; font-weight: 900;
}

/* 태블릿 */
@media (max-width: 720px) {
  .setp-sec { padding: 56px 20px; }
  .setp-hero { padding: 84px 16px 50px; }
}

/* 모바일 */
@media (max-width: 480px) {
  .setp-sec { padding: 48px 16px; }
  .setp-hero { padding: 78px 14px 44px; }
  .setp-cover { border-radius: 12px; }
  .setp-grid2 { gap: 14px; }
  .setp-card-hd { padding: 18px 18px; }
  .setp-les { padding: 10px 18px 16px; }
  .setp-les li { font-size: 0.85rem; }
  .setp-badge { padding: 9px 16px; font-size: 0.82rem; }
  .setp-badges { gap: 8px; }
  /* 좁은 화면에선 버튼을 꽉 채워서 누르기 쉽게 */
  .setp-cta { display: block; width: 100%; padding: 16px 18px; font-size: 0.95rem; }
  .setp-forme li { padding: 14px 16px 14px 38px; font-size: 0.9rem; }
  .setp-forme li::before { left: 14px; top: 14px; }
}
`;

// 세트 구성 · 릴스 8강
const REELS_LESSONS = [
  '우리가 알던 릴스는 릴스가 아니다',
  '이제 춤 안춰도 되는 릴스를 만들자',
  '릴스 기획이 왜 필요한가',
  '돈되는 릴스? 나도 만들 수 있다',
  '돈이 되는 릴스에 필수로 들어가야 하는 장면',
  '30분 뚝딱 캡컷 편집',
  '메타광고 소재 셋팅하기',
  '페이스북 계정 연결하기, 광고 페이지 만들기',
];

// 세트 구성 · 힉스필드 4강
const HIGGSFIELD_LESSONS = [
  '힉스필드 활용 예시',
  '힉스필드 가입 & 이미지→영상 변환',
  '내 모습도 이미지에서 영상으로',
  '눈썹은 그대로, 얼굴만 바꾸기',
];

// 릴스 강의에 딸려오는 자료 (세트로 사면 그대로 포함)
const MATERIALS = [
  '릴스 메인 교재 (52페이지)',
  '릴스 촬영 가이드 (20페이지)',
  '뷰티샵 메타광고 가이드',
  '릴스 대사로 블로그 랜딩페이지 만드는 법',
  '릴스 기획서 GPTs · 릴스 대사 뽑기 GPTs',
  '힉스필드 이미지·영상 모델 가이드 2종',
];

const FOR_YOU = [
  '릴스는 만들어야 하는데 뭐부터 손대야 할지 모르겠는 원장님',
  '모델도 없고 촬영할 시간도 없는 1인샵 원장님',
  '릴스는 올리는데 예약으로 이어지지가 않는 원장님',
  '메타광고까지 직접 돌려보고 싶은 원장님',
  '콘텐츠 만드는 시간을 확 줄이고 싶은 원장님',
];

export default async function ReelsHiggsfieldSetPage() {
  // 세트 선착순 특가 현황 (결제 건수 실시간 반영)
  const pricing = await getPricingInfo('higgsfield-plus-reels');
  const bundleDeal = {
    price: pricing.price,
    originalPrice: pricing.originalPrice,
    isLaunch: pricing.isLaunch,
    remaining: pricing.remaining,
    limit: pricing.limit,
  };
  // 따로 살 때 가격 = 릴스 209,000 + 힉스필드 64,900
  const SEPARATE_TOTAL = 273900;
  const SET_PRICE = bundleDeal.isLaunch ? bundleDeal.price : bundleDeal.originalPrice;
  const SAVED = SEPARATE_TOTAL - SET_PRICE;

  return (
    <div style={{ background: '#fff', minHeight: '100vh' }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(17,17,17,0.95)', backdropFilter: 'blur(20px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <Link href="/" style={{ fontSize: '1.15rem', fontWeight: 900, color: '#fff', border: '2px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: 8, textDecoration: 'none', whiteSpace: 'nowrap' }}>EAZY.</Link>
          <Link href="/courses" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.88rem', textDecoration: 'none', whiteSpace: 'nowrap' }}>← 강의 목록</Link>
        </div>
      </header>

      {/* Hero · 세트 커버 */}
      <section className="setp-hero">
        <div className="setp-w">
          <img
            src="/thumbnails/higgsfield-reels-bundle.png"
            alt="릴스 + 메타 + 힉스필드 사용법 · 원장님 콘텐츠 올인원 세트"
            className="setp-cover"
          />

          <div style={{ textAlign: 'center', marginTop: 34, color: '#fff' }}>
            <p style={{ fontSize: '0.75rem', color: '#4C8DFF', letterSpacing: '2.5px', textTransform: 'uppercase', fontWeight: 800, marginBottom: 16 }}>
              All-in-One Set · 12 Lessons
            </p>
            <h1 style={{ fontSize: 'clamp(1.5rem, 5.6vw, 2.6rem)', fontWeight: 900, lineHeight: 1.35, marginBottom: 16, wordBreak: 'keep-all' }}>
              릴스 · 메타광고 · AI 영상까지<br />
              <span style={{ color: '#4C8DFF' }}>이 세트 하나로</span> 끝내세요
            </h1>
            <p style={{ fontSize: 'clamp(0.9rem, 3.4vw, 1.1rem)', color: 'rgba(255,255,255,0.75)', lineHeight: 1.85, marginBottom: 26, wordBreak: 'keep-all', fontWeight: 500 }}>
              릴스 강의 8강 + 힉스필드 강의 4강<br />
              <strong style={{ color: '#fff' }}>따로 사면 {SEPARATE_TOTAL.toLocaleString()}원 · 세트로 {SET_PRICE.toLocaleString()}원</strong>
            </p>

            <div className="setp-badges">
              {bundleDeal.isLaunch ? (
                <div className="setp-badge" style={{ background: '#FF3B30', color: '#fff' }}>
                  🔴 라이브 특가 · 선착순 {bundleDeal.limit}명 · {bundleDeal.remaining}자리 남음
                </div>
              ) : (
                <div className="setp-badge" style={{ background: '#2A5FFF', color: '#fff' }}>
                  💰 세트 할인 {SAVED.toLocaleString()}원
                </div>
              )}
              <div className="setp-badge" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff' }}>
                🎬 총 12강 · 평생 시청
              </div>
            </div>

            <div>
              <a href="#buy" className="setp-cta">세트로 신청하기 →</a>
              <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginTop: 14, wordBreak: 'keep-all' }}>
                부가세 포함 · 결제 즉시 12강 전체 시청 가능
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 세트 구성 */}
      <section className="setp-sec" style={{ background: '#fff' }}>
        <div className="setp-w">
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            What&apos;s Included
          </p>
          <h2 style={{ fontSize: 'clamp(1.3rem, 4.6vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 34, wordBreak: 'keep-all' }}>
            세트에 이게 다 들어있어요
          </h2>

          <div className="setp-grid2">
            {/* 릴스 강의 */}
            <div className="setp-card">
              <div className="setp-card-hd" style={{ background: 'linear-gradient(135deg, #0F1830 0%, #2A5FFF 100%)' }}>
                <p style={{ fontSize: '0.66rem', fontWeight: 800, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: 8 }}>
                  Part 1 · Reels
                </p>
                <p style={{ fontSize: 'clamp(1rem, 3.6vw, 1.15rem)', fontWeight: 900, lineHeight: 1.45, wordBreak: 'keep-all' }}>
                  따라만 하면 매출로 연결되는 릴스 만들기 · 8강
                </p>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginTop: 8 }}>단독 구매가 209,000원</p>
              </div>
              <ul className="setp-les">
                {REELS_LESSONS.map((t, i) => (
                  <li key={i}>
                    <span className="no" style={{ color: '#2A5FFF' }}>{i + 1}강</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 힉스필드 강의 */}
            <div className="setp-card">
              <div className="setp-card-hd" style={{ background: 'linear-gradient(135deg, #1a0f30 0%, #6D28D9 100%)' }}>
                <p style={{ fontSize: '0.66rem', fontWeight: 800, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: 8 }}>
                  Part 2 · Higgsfield AI
                </p>
                <p style={{ fontSize: 'clamp(1rem, 3.6vw, 1.15rem)', fontWeight: 900, lineHeight: 1.45, wordBreak: 'keep-all' }}>
                  힉스필드로 이미지→영상 만들기 · 4강
                </p>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginTop: 8 }}>단독 구매가 64,900원</p>
              </div>
              <ul className="setp-les">
                {HIGGSFIELD_LESSONS.map((t, i) => (
                  <li key={i}>
                    <span className="no" style={{ color: '#6D28D9' }}>{i + 1}강</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 자료 */}
          <div style={{ marginTop: 20, background: '#F0F5FF', border: '1px solid #C7DCFF', borderRadius: 18, padding: '22px 20px' }}>
            <p style={{ fontSize: '0.95rem', fontWeight: 900, color: '#1a1a1a', marginBottom: 14 }}>
              📚 교재·자료도 그대로 포함
            </p>
            <ul className="setp-matgrid">
              {MATERIALS.map((m, i) => (
                <li key={i} style={{ fontSize: '0.86rem', color: '#333', lineHeight: 1.6, paddingLeft: 20, position: 'relative', wordBreak: 'keep-all' }}>
                  <span style={{ position: 'absolute', left: 0, color: '#2A5FFF', fontWeight: 900 }}>✓</span>
                  {m}
                </li>
              ))}
            </ul>
          </div>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: '0.85rem', color: '#888', lineHeight: 1.8, wordBreak: 'keep-all' }}>
            강의별 상세가 궁금하시면 →{' '}
            <Link href="/products/reels-class" style={{ color: '#2A5FFF', fontWeight: 700, textDecoration: 'none' }}>릴스 강의</Link>
            {' · '}
            <Link href="/products/higgsfield-class" style={{ color: '#6D28D9', fontWeight: 700, textDecoration: 'none' }}>힉스필드 강의</Link>
          </p>
        </div>
      </section>

      {/* 가격 비교 */}
      <section className="setp-sec" style={{ background: '#0F1830' }}>
        <div className="setp-w-sm" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FFE082', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 12 }}>
            Price
          </p>
          <h2 style={{ fontSize: 'clamp(1.3rem, 4.6vw, 1.9rem)', fontWeight: 900, lineHeight: 1.4, marginBottom: 26, color: '#fff', wordBreak: 'keep-all' }}>
            묶으면 <span style={{ color: '#FFE082' }}>{SAVED.toLocaleString()}원</span> 아껴요
          </h2>

          <div style={{ background: '#fff', borderRadius: 18, padding: '24px 20px', textAlign: 'left' }}>
            <div className="setp-row" style={{ color: '#555' }}>
              <span>릴스 강의 8강</span><span>209,000원</span>
            </div>
            <div className="setp-row" style={{ color: '#555', borderBottom: '1px solid #EBEBEB', paddingBottom: 12 }}>
              <span>힉스필드 강의 4강</span><span>64,900원</span>
            </div>
            <div className="setp-row" style={{ color: '#999', paddingTop: 12 }}>
              <span>따로 사면</span>
              <span style={{ textDecoration: 'line-through' }}>{SEPARATE_TOTAL.toLocaleString()}원</span>
            </div>
            <div className="setp-row" style={{ paddingTop: 6 }}>
              <span style={{ fontSize: '1rem', fontWeight: 900, color: '#1a1a1a' }}>세트가</span>
              <span style={{ fontSize: 'clamp(1.4rem, 6vw, 2rem)', fontWeight: 900, color: bundleDeal.isLaunch ? '#E23434' : '#2A5FFF', letterSpacing: '-0.02em' }}>
                {SET_PRICE.toLocaleString()}원
              </span>
            </div>
            {bundleDeal.isLaunch && (
              <p style={{ fontSize: '0.82rem', color: '#E23434', fontWeight: 800, marginTop: 10, wordBreak: 'keep-all' }}>
                🔴 라이브 특가 · 선착순 {bundleDeal.limit}명 · 딱 {bundleDeal.remaining}자리 남았어요
              </p>
            )}
            <p style={{ fontSize: '0.78rem', color: '#888', marginTop: 12, wordBreak: 'keep-all' }}>
              부가세 포함 · 결제 즉시 내 강의실에서 12강 전체 시청
            </p>
            <div style={{ marginTop: 18 }}>
              <a href="#buy" className="setp-cta" style={{ boxShadow: 'none' }}>세트로 신청하기 →</a>
            </div>
          </div>
        </div>
      </section>

      {/* 이런 원장님께 추천 */}
      <section className="setp-sec" style={{ background: '#fff' }}>
        <div className="setp-w-md">
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            For You
          </p>
          <h2 style={{ fontSize: 'clamp(1.3rem, 4.6vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 28, wordBreak: 'keep-all' }}>
            이런 원장님께 추천드려요
          </h2>
          <ul className="setp-forme">
            {FOR_YOU.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 결제 폼 */}
      <section id="buy" className="setp-sec" style={{ background: '#FAFAFA' }}>
        <div className="setp-w-sm">
          <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', textAlign: 'center', marginBottom: 12 }}>
            Get It Now
          </p>
          <h2 style={{ fontSize: 'clamp(1.3rem, 4.6vw, 1.9rem)', fontWeight: 900, textAlign: 'center', lineHeight: 1.4, marginBottom: 8, wordBreak: 'keep-all' }}>
            세트로 신청하기
          </h2>
          <p style={{ fontSize: '0.92rem', color: '#666', textAlign: 'center', lineHeight: 1.8, marginBottom: 28, wordBreak: 'keep-all' }}>
            결제 즉시 릴스 8강 + 힉스필드 4강 모두 열립니다.
          </p>

          <CheckoutClient
            bundleDeal={bundleDeal}
            lockPlan="bundle"
            nextPath="/products/reels-higgsfield-set"
          />

          <p style={{ fontSize: '0.83rem', color: '#999', textAlign: 'center', marginTop: 18, lineHeight: 1.8, wordBreak: 'keep-all' }}>
            한 강의만 필요하시면{' '}
            <Link href="/products/reels-class" style={{ color: '#2A5FFF', fontWeight: 700 }}>릴스 강의 209,000원</Link>
            {' · '}
            <Link href="/products/higgsfield-class?plan=solo" style={{ color: '#6D28D9', fontWeight: 700 }}>힉스필드 강의 64,900원</Link>
            {' '}으로도 신청하실 수 있어요.
          </p>
        </div>
      </section>

      {/* 푸터 */}
      <footer style={{ background: '#0f0f0f', color: 'rgba(255,255,255,0.5)', padding: '30px 20px', textAlign: 'center', fontSize: '0.78rem', lineHeight: 1.8, wordBreak: 'keep-all' }}>
        <p>EAZY · 대표 정지은 · 사업자등록번호: 542-02-03878</p>
        <p>전화: 010-3757-3918 · 이메일: wldms706@gmail.com</p>
        <p style={{ marginTop: 6 }}>
          <Link href="/refund-policy" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'underline' }}>환불 규정</Link>
        </p>
      </footer>
    </div>
  );
}
