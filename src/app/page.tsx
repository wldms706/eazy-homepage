import MobileMenu from "./components/MobileMenu";
import SeminarHeroPromo from "./components/SeminarHeroPromo";
import WelcomeGate from "./components/WelcomeGate";
import HeaderScroll from "./components/HeaderScroll";
import ResourceSlider from "./components/ResourceSlider";
import ReviewSlider from "./components/ReviewSlider";
import AuthButton from "@/components/AuthButton";
import LiveReviewPreview from "./components/LiveReviewPreview";
import { UPCOMING_LIVE, isUpcomingLiveActive } from "@/lib/livePromo";
import { EAZY_SETUP_PUBLIC, isConsultingOpen } from "@/lib/launch";

// 날짜에 따라 바뀌는 표시가 있어 1시간마다 다시 만든다
export const revalidate = 3600;

export default function Home() {
  const liveOn = isUpcomingLiveActive();
  return (
    <>
      <WelcomeGate />
      <HeaderScroll />

      {/* 다가오는 라이브 · 상단 슬림 배너 */}
      {liveOn && (
        <a
          href={UPCOMING_LIVE.ctaHref}
          style={{
            display: 'block',
            background: 'linear-gradient(135deg, #0F1830 0%, #2A5FFF 100%)',
            color: '#fff',
            padding: '10px 16px',
            textAlign: 'center',
            textDecoration: 'none',
            fontSize: '0.85rem',
            fontWeight: 700,
            letterSpacing: '0.2px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <span style={{
            background: '#FFE082', color: '#0F1830',
            padding: '3px 10px', borderRadius: 100,
            fontSize: '0.72rem', fontWeight: 900,
            marginRight: 10, letterSpacing: '0.5px',
          }}>
            🎬 FREE LIVE · {UPCOMING_LIVE.shortLabel}
          </span>
          <span style={{ opacity: 0.95 }}>
            {UPCOMING_LIVE.title} · <strong style={{ color: '#FFE082' }}>후기 남기면 노션 자료 3종 →</strong>
          </span>
        </a>
      )}

      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <a href="#" className="logo">
            EAZY.
          </a>
          <nav className="nav">
            <a href="/courses">강의</a>
            <a href="/banfluencer">반플루언서</a>
            <a href="/products/consulting">1:1 실전 클래스</a>
            <a href="/field-notes">현장노트</a>
            <a href="/resources">무료자료</a>
            <a href="/live-reviews">후기</a>
            <a href="/about">소개</a>
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AuthButton />
            <a
              href="http://pf.kakao.com/_yCZQn"
              target="_blank"
              rel="noopener noreferrer"
              className="header-cta"
              style={{ background: '#FEE500', color: '#191919' }}
            >
              💬 카톡 상담
            </a>
          </div>
          <MobileMenu />
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <SeminarHeroPromo />
        <div className="hero-inner">
          <div className="hero-text">
            <p className="hero-tag">혼자서도 살아남는 매출 구조</p>
            <h1 className="hero-headline">
              Make it
              <br />
              <span className="hero-accent">EAZY</span>
            </h1>
            <p className="hero-sub">
              열심히 하는데 손님이 안 늘죠?
              <br />
              <strong style={{ color: "var(--accent)", fontWeight: 800 }}>문제는 노력이 아니라 구조</strong>입니다.
            </p>
            <div className="hero-stats">
              <div className="stat">
                <strong>2,000만</strong>
                <span>월 평균 실매출</span>
              </div>
              <div className="stat">
                <strong>7년+</strong>
                <span>뷰티샵 경력</span>
              </div>
              <div className="stat">
                <strong>100+</strong>
                <span>원장님 도움</span>
              </div>
            </div>
            <div className="hero-buttons">
              <a href="/welcome" className="btn-primary">
                🎯 30초 진단 · 내게 맞는 것 찾기 →
              </a>
            </div>
            <p style={{ marginTop: 14, fontSize: "0.85rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.8, wordBreak: "keep-all" }}>
              뭐부터 해야 할지 모르시겠다면 여기부터.
              <br />
              <a href="#services" style={{ color: "rgba(255,255,255,0.75)", textDecoration: "underline", textUnderlineOffset: 3 }}>서비스 먼저 보기</a>
            </p>
          </div>
          <div className="hero-image">
            <img src="/images/logo-bg.png" alt="" className="hero-logo-bg" />
            <img src="/images/hero.png" alt="EAZY 대표" />
          </div>
        </div>
      </section>

      {/* 처음 온 사람 · 여기서 시작 네비게이터 */}
      <section className="quick-links">
        <div className="container">
          <h2 className="section-title">어떤 방식이 편하세요?</h2>
          <p className="section-sub" style={{ textAlign: 'center', marginBottom: 32 }}>부담 없는 것부터 골라보세요</p>
          <div className="quick-grid">
            <a href="/resources" className="quick-card">
              <div className="quick-icon">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                </svg>
              </div>
              <span>무료로 배우기</span>
              <p style={{ fontSize: '0.78rem', color: '#888', marginTop: 6, fontWeight: 500 }}>무료 자료·현장노트로 먼저 맛보기</p>
            </a>
            <a href="/courses" className="quick-card">
              <div className="quick-icon">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a23.838 23.838 0 0 0-1.012 5.434c3.218.81 6.51 1.26 9.873 1.26 3.363 0 6.654-.45 9.873-1.26a23.838 23.838 0 0 0-1.012-5.434m-15.482 0A47.125 47.125 0 0 1 12 5.69a47.125 47.125 0 0 1 7.74 4.457m-15.482 0L12 2.25l7.741 7.897" />
                </svg>
              </div>
              <span>강의로 배우기</span>
              <p style={{ fontSize: '0.78rem', color: '#888', marginTop: 6, fontWeight: 500 }}>릴스·힉스필드 실전 강의</p>
            </a>
            <a href="/products/consulting" className="quick-card">
              <div className="quick-icon">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
                </svg>
              </div>
              <span>1:1 실전 클래스</span>
              <p style={{ fontSize: '0.78rem', color: '#888', marginTop: 6, fontWeight: 500 }}>내 매장 매출 구조 진단</p>
            </a>
          </div>
        </div>
      </section>


      {/* 무료 자료 모음 (Resource Slider) */}
      <ResourceSlider />

      {/* Products Section */}
      <section className="products" id="services">
        <div className="container">
          <h2 className="section-title">매출 구조를 만드는 4가지 엔진</h2>
          <p className="section-sub">원장님 샵에 필요한 엔진을 선택하세요</p>

          <div className="product-grid">
            {/* 1:1 실전 클래스 카드 · 2026-07-23 다시 노출 */}
            <div className="product-card" id="product-consulting">
              <div className="product-badge" style={{ background: '#2A5FFF', color: '#fff' }}>NEW</div>
              <div className="product-thumb" style={{
                background: 'linear-gradient(135deg, #0f1830 0%, #2A5FFF 100%)',
                display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center',
                color: '#fff', padding: 24, minHeight: 180,
              }}>
                <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'rgba(255,255,255,0.7)', letterSpacing: 2.5, marginBottom: 10, textTransform: 'uppercase' }}>1:1 CONSULTING</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 900, letterSpacing: '-0.03em', textAlign: 'center', lineHeight: 1.25, wordBreak: 'keep-all' }}>
                  60분에<br /><span style={{ color: '#FFE082' }}>매출 답</span>을 드립니다
                </div>
                <div style={{ marginTop: 12, fontSize: '0.75rem', color: 'rgba(255,255,255,0.75)', letterSpacing: 1 }}>ONLINE · ZOOM</div>
              </div>
              <div className="product-info">
                <h3>1:1 뷰티샵 매출 구조 실전 클래스</h3>
                <p className="product-desc">
                  지금 뭐부터 해야 할지 모르시겠다면.
                  원장님 매장을 사전 분석 후 60분 안에 처방해드립니다.
                </p>
                <div className="product-meta">
                  <span className="product-tag">진단</span>
                  <span className="product-tag">우선순위</span>
                </div>
                <div className="product-price">
                  <span className="price-amount" style={{ color: '#2A5FFF' }}>150,000원 <span style={{ fontSize: '0.7em', color: '#888', fontWeight: 600 }}>(부가세 별도)</span></span>
                  {!isConsultingOpen() && (
                    <span style={{ display: 'inline-block', marginLeft: 8, fontSize: '0.72rem', fontWeight: 800, background: '#1a1a1a', color: '#fff', padding: '3px 10px', borderRadius: 100, verticalAlign: 'middle' }}>
                      10월 예약 마감
                    </span>
                  )}
                </div>
                <a href="/products/consulting" className="product-btn">자세히 보기</a>
              </div>
            </div>

            {/* 블로그라이터 */}
            <div className="product-card" id="product-tools">
              <div className="product-badge">인기</div>
              <div className="product-thumb blue">
                <img
                  src="/images/blogwriter.png"
                  alt="블로그라이터"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "inherit",
                  }}
                />
              </div>
              <div className="product-info">
                <h3>블로그라이터</h3>
                <p className="product-desc">
                  고객이 들어오는 루트를 자동으로 만드는 엔진. 키워드만
                  입력하면 상위노출 블로그 글이 완성됩니다.
                </p>
                <div className="product-meta">
                  <span className="product-tag">엔진</span>
                  <span className="product-tag">루트 자동화</span>
                </div>
                <div className="product-price">
                  <span
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-light)",
                      textDecoration: "line-through",
                    }}
                  >
                    월 19,900원
                  </span>
                  <span
                    className="price-amount"
                    style={{ color: "#FF4444" }}
                  >
                    {" "}
                    SALE 월 9,900원
                  </span>
                </div>
                <a href="/blogwriter" className="product-btn">
                  자세히 보기
                </a>
              </div>
            </div>

            {/* EAZY SETUP — 공개 전에는 숨김 */}
            {EAZY_SETUP_PUBLIC && (
            <div className="product-card" id="product-learn">
              <div className="product-badge hot">BEST</div>
              <div className="product-thumb purple">
                <img
                  src="/images/coaching.png"
                  alt="EAZY SETUP"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "inherit",
                  }}
                />
              </div>
              <div className="product-info">
                <h3>EAZY SETUP</h3>
                <p className="product-desc">
                  원장님 샵의 판 설계를 직접 세팅합니다. 홈페이지, 네이버 노출,
                  메타광고, 블로그까지 한 번에.
                </p>
                <div className="product-meta">
                  <span className="product-tag">판 설계</span>
                  <span className="product-tag">EAZY SETUP</span>
                </div>
                <div className="product-price">
                  <span
                    className="price-amount"
                    style={{
                      fontSize: "0.95rem",
                      color: "var(--accent)",
                    }}
                  >
                    2027년 1월 사전 신청 · 10명 우선 접수
                  </span>
                </div>
                <p style={{ fontSize: "0.78rem", color: "#666", lineHeight: 1.7, marginBottom: 16, wordBreak: "keep-all" }}>
                  추가요금이 발생될 수 있습니다.<br />
                  홈페이지·릴스 언어 추가 등은 별도 견적입니다.
                </p>
                <a href="/coaching" className="product-btn">
                  자세히 보기
                </a>
              </div>
            </div>
            )}

            {/* 홈페이지 제작 */}
            <div className="product-card" id="product-done">
              <div className="product-thumb green">
                <img
                  src="/images/homepage-thumb.png"
                  alt="홈페이지 제작"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "inherit",
                  }}
                />
              </div>
              <div className="product-info">
                <h3>검색되는 홈페이지 구축</h3>
                <p className="product-desc">
                  검색하고, 확인하고, 예약하는 루트를 설계합니다. 고객이
                  신뢰하고 찾아오는 구조를 만듭니다.
                </p>
                <div className="product-meta">
                  <span className="product-tag">루트 설계</span>
                  <span className="product-tag">검색 구조</span>
                </div>
                <div className="product-price">
                  <span className="price-amount" style={{ color: '#2A5FFF' }}>50 ~ 200만원</span>
                </div>
                <a href="/homepage-service" className="product-btn">
                  자세히 보기
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <ReviewSlider />

      {/* 라이브 후기 미리보기 */}
      <LiveReviewPreview />

      {/* 인사이트 칼럼 */}
      <section style={{ padding: "80px 0", background: "#FAFAFA" }}>
        <div className="container">
          <p
            style={{
              fontSize: "0.8rem",
              fontWeight: 700,
              color: "var(--accent)",
              letterSpacing: "2px",
              textTransform: "uppercase" as const,
              marginBottom: "8px",
            }}
          >
            Insight Column
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "32px",
            }}
          >
            <h2
              className="section-title"
              style={{ textAlign: "left", marginBottom: 0 }}
            >
              인사이트 칼럼
            </h2>
            <a
              href="/columns"
              style={{
                fontSize: "0.85rem",
                fontWeight: 700,
                color: "var(--accent)",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              전체 보기 &rarr;
            </a>
          </div>
          <p
            style={{
              fontSize: "0.95rem",
              color: "var(--text-sub)",
              marginBottom: "40px",
            }}
          >
            매출의 판을 짜는 사람의 현장 기록
          </p>
          <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {/* Vol. 03 · 릴스 촬영 가이드북 · 3일 한정 미리보기 */}
            <a
              href="/insights/shooting-guide-preview"
              style={{
                display: 'block',
                background: 'linear-gradient(135deg, #0f1830 0%, #2A5FFF 100%)',
                borderRadius: '16px',
                padding: '32px',
                textDecoration: 'none',
                color: '#fff',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.2s',
              }}
            >
              <div style={{
                position: 'absolute',
                top: 16, right: 16,
                fontSize: '0.68rem', fontWeight: 800,
                color: '#fff',
                background: '#E23434',
                padding: '5px 12px', borderRadius: 100,
                letterSpacing: '1.5px',
                display: 'inline-flex', alignItems: 'center', gap: 6,
              }}>
                <span aria-hidden="true">⏰</span>
                3-DAY LIMITED
              </div>
              <span style={{
                display: 'inline-block',
                fontSize: '0.7rem', fontWeight: 700,
                color: '#FFE082', letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: 16, marginTop: 20,
              }}>
                Shooting Guide · Preview
              </span>
              <h3 style={{
                fontSize: '1.2rem', fontWeight: 800,
                lineHeight: 1.4, marginBottom: 12,
                color: '#fff', wordBreak: 'keep-all',
              }}>
                예약이 들어오는<br />
                <span style={{ color: '#FFE082' }}>광고용 릴스 촬영법</span>
              </h3>
              <p style={{
                fontSize: '0.88rem', color: 'rgba(255,255,255,0.75)',
                lineHeight: 1.7, marginBottom: 20, wordBreak: 'keep-all',
              }}>
                원장이 실제 매장에서 검증한 필수 5장면.
                구도·앵글·소품, 그대로 따라 찍으면 됩니다.
              </p>
              <span style={{
                display: 'inline-block',
                fontSize: '0.82rem', fontWeight: 700,
                color: '#FFE082',
              }}>
                지금 확인하기 →
              </span>
              <div style={{
                marginTop: 16, paddingTop: 16,
                borderTop: '1px solid rgba(255,255,255,0.15)',
                fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)',
                letterSpacing: '0.5px',
              }}>
                5 PAGE PREVIEW · BY 정지은
              </div>
            </a>

            {/* 힉스필드 · 사진→영상 칼럼 */}
            <a
              href="/insights/photo-to-video"
              style={{
                display: 'block',
                background: 'linear-gradient(135deg, #1a0f30 0%, #6D28D9 100%)',
                borderRadius: '16px',
                padding: '32px',
                textDecoration: 'none',
                color: '#fff',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.2s',
              }}
            >
              <div style={{
                position: 'absolute',
                top: 16, right: 16,
                fontSize: '0.68rem', fontWeight: 800,
                color: '#1a0f30',
                background: '#FFE082',
                padding: '5px 12px', borderRadius: 100,
                letterSpacing: '1.5px',
              }}>
                🎬 AI
              </div>
              <span style={{
                display: 'inline-block',
                fontSize: '0.7rem', fontWeight: 700,
                color: '#C4B5FD', letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: 16, marginTop: 20,
              }}>
                Claude × Higgsfield
              </span>
              <h3 style={{
                fontSize: '1.2rem', fontWeight: 800,
                lineHeight: 1.4, marginBottom: 12,
                color: '#fff', wordBreak: 'keep-all',
              }}>
                사진 한 장으로<br />
                <span style={{ color: '#FFE082' }}>움직이는 릴스</span> 만들기
              </h3>
              <p style={{
                fontSize: '0.88rem', color: 'rgba(255,255,255,0.75)',
                lineHeight: 1.7, marginBottom: 20, wordBreak: 'keep-all',
              }}>
                모델도 촬영도 없이 · 시술 사진을 자연스러운 영상으로.
                원장님 매장에서 바로 쓰는 AI 활용법 3가지.
              </p>
              <span style={{
                display: 'inline-block',
                fontSize: '0.82rem', fontWeight: 700,
                color: '#FFE082',
              }}>
                지금 확인하기 →
              </span>
              <div style={{
                marginTop: 16, paddingTop: 16,
                borderTop: '1px solid rgba(255,255,255,0.15)',
                fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)',
                letterSpacing: '0.5px',
              }}>
                FIELD NOTES · BY 정지은
              </div>
            </a>

            {/* 전체 노션 콘텐츠 링크 */}
            <a
              href="/columns"
              style={{
                display: 'block',
                background: '#fff',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                padding: '32px',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
            >
              <span style={{
                fontSize: '0.75rem', fontWeight: 700,
                color: 'var(--accent)',
                background: '#e8eeff',
                padding: '4px 10px', borderRadius: 6,
              }}>
                모든 칼럼 아카이브
              </span>
              <h3 style={{
                fontSize: '1.2rem', fontWeight: 800,
                marginTop: 16, marginBottom: 8,
              }}>
                인사이트 칼럼 전체 보기
              </h3>
              <p style={{
                fontSize: '0.9rem', color: 'var(--text-sub)',
                lineHeight: 1.8,
              }}>
                기술만으로는 오래 살아남기 어렵습니다.
                구조를 만들면, 혼자서도 살아남을 수 있습니다.
              </p>
              <span style={{
                display: 'inline-block',
                marginTop: 16, fontSize: '0.85rem',
                fontWeight: 700, color: 'var(--accent)',
              }}>
                전체 보기 →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="about-inner">
            <div className="about-text">
              <h2 className="section-title left">
                Make it <span className="hero-accent">EAZY</span>
              </h2>
              <p className="about-desc">
                좋은 제품과 매출을 만드는 구조는 다릅니다.{" "}
                저희는 원장님의 시간과 에너지를 아끼면서{" "}
                매출이 자동으로 올라가는 시스템을 만들어드립니다.
              </p>
              <div className="about-buttons">
                <a
                  href="http://pf.kakao.com/_yCZQn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  무료 상담 신청
                </a>
                <a href="#" className="btn-outline">
                  다른 사례도 보기
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="footer-logo">EAZY.</span>
              <p className="footer-desc">
                원장님의 가게 운영을 쉽게 만듭니다.
              </p>
            </div>
            <div className="footer-links">
              <div className="footer-col">
                <h4>서비스</h4>
                <a href="/blogwriter">블로그라이터</a>
                {EAZY_SETUP_PUBLIC && <a href="/coaching">EAZY SETUP</a>}
                <a href="/homepage-service">홈페이지 제작</a>
              </div>
              <div className="footer-col">
                <h4>콘텐츠</h4>
                <a href="/courses">유료 강의</a>
                <a href="/resources">무료 자료</a>
                <a href="/live-reviews">라이브 후기</a>
                <a href="/columns">인사이트 칼럼</a>
              </div>
              <div className="footer-col">
                <h4>고객센터</h4>
                <a href="/about">EAZY 소개</a>
                <a href="http://pf.kakao.com/_yCZQn" target="_blank" rel="noopener noreferrer">카카오톡 문의</a>
                <a href="/refund-policy">환불 정책</a>
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: "32px",
              paddingTop: "24px",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              fontSize: "0.75rem",
              color: "rgba(255,255,255,0.3)",
              lineHeight: 1.8,
            }}
          >
            <p>
              상호명: 찐이지 뷰티샵 비지니스 컨설팅 | 대표자명: 정지은
            </p>
            <p>
              사업자등록번호: 542-02-03878 | 통신판매업: 제
              2025-서울종로-1362 호
            </p>
            <p>
              주소: 충청남도 천안시 동남구 풍세면 풍세산단로 290, 104동
              504호
            </p>
            <p>
              전화번호: 010-3757-3918 | 이메일: wldms706@gmail.com
            </p>
          </div>
          <div className="footer-bottom">
            <p style={{ marginBottom: 8 }}>
              <a href="/refund-policy" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'underline', fontSize: '0.85rem' }}>환불 규정</a>
            </p>
            <p>&copy; 2026 EAZY. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
