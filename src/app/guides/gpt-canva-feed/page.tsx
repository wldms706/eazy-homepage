import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "GPT × Canva로 인스타 피드 만들기 | 무료 영상 | EAZY",
  description: "핀터레스트 레퍼런스 이미지를 찾아서 GPT와 Canva로 원하는 인스타그램 피드를 만드는 방법 · 무료 영상 강의",
  openGraph: {
    title: "핀터레스트 감성 인스타 피드, GPT × Canva로 만들기",
    description: "레퍼런스 찾기 → GPT → Canva로 원하는 인스타 피드 완성",
    images: ["https://www.jjeen-eazy.com/about-hero.png"],
    type: "website",
  },
};

export default async function GptCanvaFeedPage() {
  // 로그인한 사람만 시청 가능
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/guides/gpt-canva-feed");

  return (
    <>
      <style>{`
        .guide-page *, .guide-page *::before, .guide-page *::after { margin: 0; padding: 0; box-sizing: border-box; }
        .guide-page {
          font-family: var(--font-noto-sans-kr), 'Noto Sans KR', -apple-system, sans-serif;
          color: #1a1a1a; line-height: 1.7; -webkit-font-smoothing: antialiased;
          overflow-x: hidden; word-break: keep-all; background: #fff; min-height: 100vh;
        }
        .guide-page a { text-decoration: none; color: inherit; }
        .guide-page .header { position: fixed; top: 0; left: 0; right: 0; z-index: 100; background: rgba(17,17,17,0.97); }
        .guide-page .header-inner { max-width: 1100px; margin: 0 auto; padding: 0 24px; height: 60px; display: flex; align-items: center; justify-content: space-between; }
        .guide-page .logo { font-size: 1.2rem; font-weight: 900; color: #fff; border: 2px solid rgba(255,255,255,0.3); padding: 4px 12px; border-radius: 8px; }
        .guide-page .back-link { color: rgba(255,255,255,0.6); font-size: 0.9rem; }
        .guide-page .container { max-width: 820px; margin: 0 auto; padding: 110px 24px 80px; }
        .guide-page .kicker { font-size: 0.8rem; font-weight: 800; color: #2A5FFF; letter-spacing: 2px; text-transform: uppercase; text-align: center; margin-bottom: 12px; }
        .guide-page .title { font-size: clamp(1.5rem, 5vw, 2.1rem); font-weight: 900; text-align: center; line-height: 1.35; margin-bottom: 12px; }
        .guide-page .desc { font-size: 0.95rem; color: #888; text-align: center; margin-bottom: 32px; line-height: 1.7; }
        .guide-page .video-frame { width: 100%; aspect-ratio: 16/9; border: none; border-radius: 16px; box-shadow: 0 8px 40px rgba(0,0,0,0.12); background: #000; display: block; }
        .guide-page .video-note { font-size: 0.82rem; color: #888; text-align: center; margin-top: 16px; }
        @media (max-width: 640px) { .guide-page .container { padding: 90px 16px 60px; } }
      `}</style>

      <div className="guide-page">
        <header className="header">
          <div className="header-inner">
            <a href="/" className="logo">EAZY.</a>
            <a href="/resources" className="back-link">&larr; 무료자료 모음</a>
          </div>
        </header>

        <div className="container">
          <p className="kicker">Free Video · GPT × Canva</p>
          <h1 className="title">핀터레스트 감성 인스타 피드,<br />GPT × Canva로 뚝딱</h1>
          <p className="desc">레퍼런스 이미지 찾기 → GPT → Canva로 · 원하는 인스타그램 피드 만드는 전 과정</p>

          <iframe
            className="video-frame"
            src="https://iframe.mediadelivery.net/embed/678577/48f54703-81fc-4d75-b588-7af6e039046e"
            loading="lazy"
            allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
            allowFullScreen
          />
          <p className="video-note">※ 전체 화면으로 보시면 더 잘 보여요.</p>

          <div style={{ marginTop: 28, background: "#FFF8E1", border: "1px solid #FFE0A3", borderRadius: 12, padding: "16px 18px", fontSize: "0.85rem", color: "#7A5B00", lineHeight: 1.75, wordBreak: "keep-all" }}>
            ⚠️ <strong>저작권 안내</strong><br />
            레퍼런스로 찾은 이미지는 <strong>참고용</strong>이에요. 저작권 문제는 <strong>각자 판단</strong>하시고,
            디자인을 <strong>적절히 변형해서</strong> 사용하시길 권장드립니다.
          </div>
        </div>
      </div>
    </>
  );
}
