import type { Metadata } from "next";
import Link from "next/link";
import WaitlistForm from "./WaitlistForm";
import CoachingTabs from "./CoachingTabs";
import LiveReplay from "./LiveReplay";
import SetupStory from "./SetupStory";
import CareProof from "./CareProof";
import FirstSetupReviews from "./FirstSetupReviews";
import { EAZY_SETUP_PUBLIC } from "@/lib/launch";

export const metadata: Metadata = {
  title: "EAZY SETUP - 뷰티샵 매출 구조 실행 패키지 | 손님 늘리기·릴스·광고",
  description:
    "네일샵·반영구·피부관리실 원장님을 위한 매출 구조 실행 패키지. 홈페이지·네이버 노출·메타광고·블로그까지 직접 세팅해드리는 EAZY SETUP.",
  keywords: [
    "뷰티샵 손님 늘리는 법",
    "네일샵 손님 늘리는 법",
    "반영구 손님 안와요",
    "반영구 손님 늘리기",
    "피부관리실 매출",
    "피부관리실 손님 늘리기",
    "1인샵 매출 올리기",
    "1인샵 마케팅 배우기",
    "뷰티샵 릴스 만들기",
    "네일샵 릴스",
    "뷰티샵 광고",
    "네일샵 인스타 광고",
    "1인샵 진단",
  ],
  alternates: {
    canonical: "https://www.jjeen-eazy.com/coaching",
  },
  // 공개 전에는 검색엔진 색인·미리보기 차단
  robots: EAZY_SETUP_PUBLIC ? undefined : { index: false, follow: false },
  openGraph: {
    title: "EAZY SETUP - 뷰티샵 매출 구조 실행 패키지",
    description:
      "원장님 손님 늘리는 법, 릴스, 광고까지. 매출의 판을 짜는 EAZY SETUP.",
    url: "https://www.jjeen-eazy.com/coaching",
    images: ["https://www.jjeen-eazy.com/about-hero.png"],
    type: "website",
  },
};

export default function CoachingPage() {
  return (
    <>
      <style>{`
        .coaching-page *, .coaching-page *::before, .coaching-page *::after { margin: 0; padding: 0; box-sizing: border-box; }
        .coaching-page {
          --accent: #2A5FFF;
          --bg-dark: #111111;
          --text: #1a1a1a;
          --text-sub: #888;
          --border: #EBEBEB;
          font-family: var(--font-noto-sans-kr), 'Noto Sans KR', -apple-system, sans-serif;
          color: var(--text); line-height: 1.7;
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden; word-break: keep-all; background: #fff;
        }
        .coaching-page a { text-decoration: none; color: inherit; }

        .coaching-page .header { position: fixed; top: 0; left: 0; right: 0; z-index: 100; background: rgba(17,17,17,0.9); backdrop-filter: blur(20px); }
        .coaching-page .header-inner { max-width: 1100px; margin: 0 auto; padding: 0 24px; height: 60px; display: flex; align-items: center; justify-content: space-between; }
        .coaching-page .logo { font-size: 1.2rem; font-weight: 900; color: #fff; border: 2px solid rgba(255,255,255,0.3); padding: 4px 12px; border-radius: 8px; }
        .coaching-page .back-link { color: rgba(255,255,255,0.6); font-size: 0.9rem; }

        .coaching-page .setup-january { padding: 130px 24px 70px; background: #101421; color: white; text-align: center; }
        .coaching-page .setup-kicker { color: #779cff; font-size: 12px; font-weight: 800; letter-spacing: 1.5px; margin-bottom: 18px; }
        .coaching-page .setup-january h1 { font-size: clamp(38px, 8vw, 64px); line-height: 1.2; letter-spacing: -.045em; font-weight: 900; }
        .coaching-page .setup-january h1 span { color: #91afff; }
        .coaching-page .setup-lead { font-size: clamp(16px, 3.8vw, 20px); color: #d6deef; margin: 26px 0; line-height: 1.8; }
        .coaching-page .setup-slots { display: flex; justify-content: center; flex-wrap: wrap; gap: 10px; }
        .coaching-page .setup-slots span { border: 1px solid #536287; border-radius: 10px; padding: 10px 16px; font-weight: 800; }
        .coaching-page .setup-summary-card { max-width: 560px; margin: 26px auto 24px; padding: 24px 22px; background: #182034; border: 1px solid #33406a; border-radius: 18px; text-align: left; box-shadow: 0 12px 32px rgba(4,8,20,0.35); }
        .coaching-page .setup-summary-pill { display: inline-block; padding: 7px 14px; border: 1px solid rgba(122,158,255,0.45); border-radius: 100px; background: rgba(42,95,255,0.18); color: #b9ccff; font-size: 12px; font-weight: 800; letter-spacing: .4px; }
        .coaching-page .setup-summary-price { margin: 14px 0 4px; color: #fff; font-size: clamp(30px, 7vw, 40px); font-weight: 900; line-height: 1.2; letter-spacing: -.03em; }
        .coaching-page .setup-summary-price span { margin-left: 5px; color: #91afff; font-size: .55em; font-weight: 800; }
        .coaching-page .setup-summary-sub { color: #aab7d1; font-size: 13px; line-height: 1.7; }
        .coaching-page .setup-summary-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; margin-top: 18px; padding-top: 18px; border-top: 1px solid #2c3652; }
        .coaching-page .setup-summary-grid span { display: flex; gap: 8px; color: #e3e9f5; font-size: 13.5px; font-weight: 700; line-height: 1.5; }
        .coaching-page .setup-summary-grid span::before { content: '\\2713'; flex-shrink: 0; color: #6e97ff; font-weight: 900; }
        .coaching-page .setup-apply { display: inline-block; background: #2a5fff; color: white; padding: 17px 24px; border-radius: 12px; font-weight: 800; }
        .coaching-page .setup-more { display: block; color: #c7d5ff; margin: 20px 0; text-decoration: underline; text-underline-offset: 5px; }
        .coaching-page .setup-january small { display: block; color: #a7b3ca; font-size: 12px; line-height: 1.8; max-width: 500px; margin: auto; }
        .coaching-page .setup-results { background: #f4f7ff; text-align: center; }
        .coaching-page .setup-results .title { font-size: clamp(26px, 5vw, 38px); }
        .coaching-page .setup-results-intro { color: #586174; margin-bottom: 28px; }
        .coaching-page .setup-result-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; text-align: left; }
        .coaching-page .setup-result-grid article { background: white; border: 1px solid #dfe5f1; border-radius: 16px; padding: 26px; }
        .coaching-page .setup-result-grid h3 { font-size: 24px; line-height: 1.5; margin: 14px 0; }
        .coaching-page .setup-result-grid strong { color: #2a5fff; }
        .coaching-page .setup-result-grid p { font-size: 14px; color: #4d5667; }
        .coaching-page .setup-result-grid small { display: block; font-size: 12px; color: #6c7585; margin-top: 16px; }
        .coaching-page .setup-result-note { font-size: 12px; color: #687184; line-height: 1.9; margin: 22px 0 30px; }
        @media (max-width: 640px) { .coaching-page .setup-result-grid { grid-template-columns: 1fr; } .coaching-page .setup-january { padding-top: 110px; } }
        @media (max-width: 520px) { .coaching-page .setup-summary-card { padding: 20px 16px; } .coaching-page .setup-summary-grid { grid-template-columns: 1fr; gap: 8px; } }
        .coaching-page .sec { padding: 80px 24px; }
        .coaching-page .inner { max-width: 680px; margin: 0 auto; }
        .coaching-page .title { font-size: 1.5rem; font-weight: 900; margin-bottom: 16px; line-height: 1.4; }
        .coaching-page .desc { font-size: 1.05rem; color: var(--text-sub); line-height: 2; margin-bottom: 24px; }

        .coaching-page .dark-box { background: var(--bg-dark); color: #fff; border-radius: 16px; padding: 28px; text-align: center; font-size: 1.15rem; font-weight: 800; line-height: 1.6; margin: 24px 0; }
        .coaching-page .dark-box em { font-style: normal; color: var(--accent); }
        .coaching-page .blue-box { background: var(--accent); color: #fff; border-radius: 16px; padding: 28px; text-align: center; font-size: 1.15rem; font-weight: 800; line-height: 1.6; margin: 24px 0; }

        .coaching-page .list { display: flex; flex-direction: column; gap: 10px; margin: 20px 0; }
        .coaching-page .list-item { background: #F8F8F8; border-radius: 10px; padding: 16px 20px; font-size: 0.95rem; font-weight: 500; display: flex; align-items: center; gap: 10px; }
        .coaching-page .dot::before { content: ''; width: 7px; height: 7px; background: #FF4444; border-radius: 50%; flex-shrink: 0; display: inline-block; }
        .coaching-page .chk::before { content: '\\2713'; width: 24px; height: 24px; background: var(--accent); color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 0.75rem; flex-shrink: 0; }

        .coaching-page .tab-btns { display: flex; max-width: 460px; margin: 0 auto 32px; }
        .coaching-page .tab-btn { flex: 1; padding: 16px; text-align: center; font-size: 0.95rem; font-weight: 700; cursor: pointer; border: none; background: #fff; color: var(--text-sub); border-bottom: 3px solid var(--border); transition: all 0.2s; font-family: inherit; }
        .coaching-page .tab-btn.active { color: var(--accent); border-bottom-color: var(--accent); }

        .coaching-page .price-card { background: var(--bg-dark); color: #fff; border-radius: 16px; padding: 28px; text-align: center; margin-bottom: 32px; }
        .coaching-page .price-num { font-size: 2rem; font-weight: 900; }
        .coaching-page .price-sub { font-size: 0.85rem; color: rgba(255,255,255,0.4); margin-top: 6px; }

        .coaching-page .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 32px; }
        .coaching-page .info-card { background: #F8F8F8; border-radius: 12px; padding: 20px; text-align: center; }
        .coaching-page .info-card .l { font-size: 0.8rem; color: var(--text-sub); }
        .coaching-page .info-card .v { font-size: 1.2rem; font-weight: 900; margin-top: 2px; }

        .coaching-page .badge { display: inline-block; font-size: 0.75rem; font-weight: 700; padding: 4px 12px; border-radius: 100px; margin-bottom: 14px; }

        .coaching-page .cta-sec { background: var(--bg-dark); text-align: center; padding: 80px 24px; }
        .coaching-page .cta-sec h2 { font-size: 1.4rem; font-weight: 900; color: #fff; margin-bottom: 12px; line-height: 1.5; }
        .coaching-page .cta-sec p { color: rgba(255,255,255,0.5); margin-bottom: 28px; }
        .coaching-page .cta-btn { display: inline-block; background: var(--accent); color: #fff; padding: 16px 40px; border-radius: 12px; font-size: 1rem; font-weight: 700; transition: all 0.2s; }
        .coaching-page .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(42,95,255,0.4); }

        @media (max-width: 640px) { .coaching-page .info-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div className="coaching-page">
        <header className="header">
          <div className="header-inner">
            <Link href="/" className="logo">EAZY.</Link>
            <Link href="/" className="back-link">&larr; 돌아가기</Link>
          </div>
        </header>

        <section className="setup-january">
          <div className="inner">
            <p className="setup-kicker">2027 JANUARY · EAZY SETUP</p>
            <h1>1월 이지셋업<br /><span>사전 신청 오픈</span></h1>
            <p className="setup-lead">우리 샵을 알리는 콘텐츠부터<br />검색·홈페이지·문의·예약까지 함께 준비하는 8주.</p>
            <div className="setup-slots"><span>1월 초 5명 예정</span><span>1월 중순 5명 예정</span></div>
            <div className="setup-summary-card">
              <span className="setup-summary-pill">8주 집중 세팅 · 6개 영역 올인원</span>
              <p className="setup-summary-price">300만<span>원</span></p>
              <p className="setup-summary-sub">부가세 30만 원 별도 · 총 330만 원 (광고비 별도)</p>
              <div className="setup-summary-grid">
                <span>전용 홈페이지 제작</span>
                <span>릴스 3편 기획·편집</span>
                <span>플레이스·블로그 기자단</span>
                <span>메타 픽셀·광고 세팅</span>
                <span>30일 맞춤 콘텐츠</span>
                <span>블로그라이터 PRO 6개월</span>
              </div>
            </div>
            <a className="setup-apply" href="#apply">1월 참여 사전 신청하기 →</a>
            <a className="setup-more" href="#setup-program">어떤 작업을 해주나요? ↓</a>
            <small>10명 우선 접수 예정. 신청만으로 확정되지 않으며, 최종 일정·인원은 진행 여력을 확인한 뒤 안내드립니다.</small>
          </div>
        </section>
        <FirstSetupReviews />
        <SetupStory />
        <CoachingTabs />

        <CareProof />

        {/* 무료 라이브 다시보기 */}
        <section className="sec" style={{ background: '#0F1320', color: '#fff' }}>
          <div className="inner" style={{ maxWidth: '680px' }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#5B82FF', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '14px', textAlign: 'center' }}>
              Free Live
            </p>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, lineHeight: 1.5, marginBottom: '12px', textAlign: 'center', wordBreak: 'keep-all' }}>
              EAZY SETUP이 뭔지<br />직접 듣고 판단하세요
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.85, marginBottom: '26px', textAlign: 'center', wordBreak: 'keep-all' }}>
              무료 라이브에서 설명드린 내용입니다.<br />
              <strong style={{ color: '#fff' }}>핵심만 보시려면 그대로 재생하세요.</strong>
            </p>

            <LiveReplay />
          </div>
        </section>

        <section id="apply" className="sec" style={{ background: '#F4F7FF', scrollMarginTop: 76 }}>
          <div className="inner">
            <span className="badge" style={{ background: '#2A5FFF', color: '#fff' }}>2027년 1월 · 10명 우선 접수</span>
            <h2 className="title" style={{ fontSize: 'clamp(1.7rem, 6vw, 2.3rem)' }}>1월 이지셋업<br />사전 신청 오픈</h2>
            <p style={{ color: '#555', marginBottom: 24 }}>참여 의사와 희망 시기를 먼저 알려주세요.<br />신청 내용을 검토한 뒤 개별 연락드립니다.</p>
            <div className="info-grid">
              <div className="info-card" style={{ background: '#fff' }}><div className="l">1월 초 시작 예정</div><div className="v">5명</div></div>
              <div className="info-card" style={{ background: '#fff' }}><div className="l">1월 중순 시작 예정</div><div className="v">5명</div></div>
            </div>
            <div style={{ background: '#111', color: '#fff', padding: '24px', borderRadius: 16, marginBottom: 24 }}>
              <p style={{ fontSize: '1.5rem', fontWeight: 900 }}>참여 비용 300만원</p>
              <p style={{ marginTop: 8 }}>부가세 30만원 별도 · 총 330만원</p>
              <p style={{ color: '#BCC8E5', marginTop: 8 }}>광고비는 별도입니다.</p>
            </div>
            <p style={{ fontWeight: 800, marginBottom: 12 }}>사전 신청 → 검토 및 개별 연락 → 결제 후 최종 확정</p>
            <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: 28 }}>사전 신청만으로 참여가 확정되지는 않습니다. 12월 참여 원장님들의 진행 상황과 제작·응대 여력을 확인한 뒤 최종 인원과 일정을 확정합니다.</p>
            <div style={{ background: '#fff', borderRadius: 16, padding: '24px 16px', overflow: 'hidden' }}>
              <WaitlistForm />
            </div>
            <p style={{ fontSize: '0.9rem', textAlign: 'center', marginTop: 20 }}><a href="https://tally.so/r/7Xx0PZ" target="_blank" rel="noopener noreferrer" style={{ color: '#2A5FFF', textDecoration: 'underline' }}>신청폼이 보이지 않으면 새 창에서 작성하기</a></p>
          </div>
        </section>
      </div>
    </>
  );
}
