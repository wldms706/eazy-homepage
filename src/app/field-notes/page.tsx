import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "현장노트 | EAZY",
  description: "원장님이 현장에서 직접 검증한 실전 기록 — 릴스 촬영·AI 활용법 등 바로 따라 하는 실전 가이드.",
  alternates: { canonical: "https://www.jjeen-eazy.com/field-notes" },
  openGraph: {
    title: "현장노트 | EAZY",
    description: "원장님이 현장에서 직접 검증한 실전 기록",
    images: ["https://www.jjeen-eazy.com/about-hero.png"],
    type: "website",
  },
};

// 사이트 내부 실전 콘텐츠 목록 (노션 칼럼과 별개)
// 새 글 추가 시 이 배열에만 항목 추가하면 목차에 자동 노출
const NOTES = [
  {
    href: "/insights/eazy-setup-week4",
    badge: "📓 RECORD",
    kicker: "Field Notes · No. 07",
    title: "광고도 시작 전인데 예약이 들어왔습니다.\n이지셋업 4주차입니다",
    desc: "네이버 예약 동선 정리, 릴스 15개, 랜딩페이지 5개. 광고 시작을 앞둔 다섯 샵의 실제 기록과 다음 단계.",
    gradient: "linear-gradient(135deg, #101725 0%, #2A5FFF 100%)",
    accent: "#A4BDFF",
    foot: "FIELD NOTES · BY 정지은",
  },
  {
    href: "/insights/eazy-setup-week2",
    badge: "📓 RECORD",
    kicker: "Field Notes · No. 06",
    title: "25명 중 5명만 뽑았던\n이지셋업, 지금 2주차입니다",
    desc: "뽑힌 분들은 열심히 안 하는 분들이 아니었습니다. 문제는 실행량이 아니라, 그 실행이 하나의 예약 구조로 연결되지 않은 것이었어요.",
    gradient: "linear-gradient(135deg, #0f1830 0%, #2A5FFF 100%)",
    accent: "#93B4FF",
    foot: "FIELD NOTES · BY 정지은",
  },
  {
    href: "/insights/build-reviews",
    badge: "⭐ REVIEWS",
    kicker: "Field Notes · No. 05",
    title: "가게 차리고 제일 먼저\n해야 하는 건 '후기 쌓기'입니다",
    desc: "오픈 초반 할인은 내 가치를 깎는 일이 아닙니다. 미래에 더 높은 가격을 받기 위한 데이터를 사는 기간이에요. 심지어 돈까지 받으면서요.",
    gradient: "linear-gradient(135deg, #0d2418 0%, #1F9D5B 100%)",
    accent: "#A7E8C6",
    foot: "FIELD NOTES · BY 정지은",
  },
  {
    href: "/insights/discount-pricing",
    badge: "💰 PRICING",
    kicker: "Field Notes · No. 04",
    title: "할인 한 번 하면\n제 가격 받기 어렵다는데..",
    desc: "가격은 내가 정하는 게 아니라 손님이 사줘야 내 가격입니다. 6만 원에서 50만 원까지 올린 실제 과정과, 단가를 올리는 진짜 이유.",
    gradient: "linear-gradient(135deg, #2b1508 0%, #E97047 100%)",
    accent: "#FFCBB0",
    foot: "FIELD NOTES · BY 정지은",
  },
  {
    href: "/insights/photo-to-video",
    badge: "🎬 AI",
    kicker: "Claude × Higgsfield",
    title: "사진 한 장으로\n움직이는 릴스 만들기",
    desc: "모델도 촬영도 없이 · 시술 사진을 자연스러운 영상으로. 원장님 매장에서 바로 쓰는 AI 활용법 3가지.",
    gradient: "linear-gradient(135deg, #1a0f30 0%, #6D28D9 100%)",
    accent: "#C4B5FD",
    foot: "FIELD NOTES · BY 정지은",
  },
  {
    href: "/insights/shooting-guide-preview",
    badge: "⏰ 3-DAY",
    kicker: "Shooting Guide · Preview",
    title: "예약이 들어오는\n광고용 릴스 촬영법",
    desc: "원장이 실제 매장에서 검증한 필수 5장면. 구도·앵글·소품, 그대로 따라 찍으면 됩니다.",
    gradient: "linear-gradient(135deg, #0f1830 0%, #2A5FFF 100%)",
    accent: "#93B4FF",
    foot: "5 PAGE PREVIEW · BY 정지은",
  },
];

export default function FieldNotesPage() {
  return (
    <>
      <style>{`
        .fn-page *, .fn-page *::before, .fn-page *::after { margin: 0; padding: 0; box-sizing: border-box; }
        .fn-page {
          --accent: #2A5FFF; --bg-dark: #111111;
          --text: #1a1a1a; --text-sub: #888888; --border: #EBEBEB;
          font-family: var(--font-noto-sans-kr), 'Noto Sans KR', -apple-system, sans-serif;
          color: var(--text); line-height: 1.7;
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden; word-break: keep-all; background: #fff; min-height: 100vh;
        }
        .fn-page a { text-decoration: none; color: inherit; }
        .fn-page .header {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          background: rgba(255,255,255,0.95); backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
        }
        .fn-page .header-inner {
          max-width: 1200px; margin: 0 auto; padding: 0 24px;
          height: 64px; display: flex; align-items: center; justify-content: space-between;
        }
        .fn-page .logo { font-size: 1.4rem; font-weight: 900; color: var(--text); }
        .fn-page .nav { display: flex; gap: 32px; }
        .fn-page .nav a { font-size: 0.9rem; font-weight: 500; color: var(--text-sub); transition: color 0.2s; }
        .fn-page .nav a:hover { color: var(--text); }
        .fn-page .header-cta {
          font-size: 0.85rem; font-weight: 700; color: #fff;
          background: var(--accent); padding: 8px 20px; border-radius: 8px;
        }
        .fn-page .page-hero { padding: 120px 24px 50px; text-align: center; }
        .fn-page .page-hero .tag {
          font-size: 0.8rem; font-weight: 700; color: var(--accent);
          letter-spacing: 2px; text-transform: uppercase; margin-bottom: 12px;
        }
        .fn-page .page-hero h1 {
          font-size: clamp(1.8rem, 4vw, 2.5rem); font-weight: 900;
          line-height: 1.3; margin-bottom: 12px;
        }
        .fn-page .page-hero p { font-size: 1rem; color: var(--text-sub); max-width: 520px; margin: 0 auto; }
        .fn-page .grid-wrap { max-width: 960px; margin: 0 auto; padding: 0 24px 80px; }
        .fn-page .grid {
          display: grid; gap: 16px;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        }
        .fn-page .note-card {
          display: block; border-radius: 16px; padding: 32px; color: #fff;
          position: relative; overflow: hidden; transition: transform 0.2s;
        }
        .fn-page .note-card:hover { transform: translateY(-4px); }
        .fn-page .footer {
          background: var(--bg-dark); color: rgba(255,255,255,0.4);
          padding: 40px 24px; text-align: center; font-size: 0.8rem;
        }
        @media (max-width: 768px) {
          .fn-page .nav { display: none; }
          .fn-page .header-cta { display: none; }
        }
      `}</style>

      <div className="fn-page">
        <SiteHeader />

        <div className="page-hero">
          <p className="tag">Field Notes</p>
          <h1>현장노트</h1>
          <p>원장님이 현장에서 직접 검증한 실전 기록 · 바로 따라 하는 실행 가이드</p>
        </div>

        <div className="grid-wrap">
          <div className="grid">
            {NOTES.map((n) => (
              <Link key={n.href} href={n.href} className="note-card" style={{ background: n.gradient }}>
                <div style={{
                  position: 'absolute', top: 16, right: 16,
                  fontSize: '0.68rem', fontWeight: 800, color: '#1a0f30',
                  background: '#FFE082', padding: '5px 12px', borderRadius: 100, letterSpacing: '1px',
                }}>{n.badge}</div>
                <span style={{
                  display: 'inline-block', fontSize: '0.7rem', fontWeight: 700,
                  color: n.accent, letterSpacing: '2px', textTransform: 'uppercase',
                  marginBottom: 16, marginTop: 20,
                }}>{n.kicker}</span>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, lineHeight: 1.4, marginBottom: 12, color: '#fff' }}>
                  {n.title.split('\n').map((line, i) => (
                    <span key={i}>{i > 0 && <br />}{i === 1 ? <span style={{ color: '#FFE082' }}>{line}</span> : line}</span>
                  ))}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, marginBottom: 20 }}>
                  {n.desc}
                </p>
                <span style={{ display: 'inline-block', fontSize: '0.82rem', fontWeight: 700, color: '#FFE082' }}>
                  지금 확인하기 →
                </span>
                <div style={{
                  marginTop: 16, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.15)',
                  fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.5px',
                }}>{n.foot}</div>
              </Link>
            ))}
          </div>
        </div>

        <footer className="footer">
          <p>&copy; 2026 EAZY. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}
