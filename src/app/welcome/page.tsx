"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

type Rec = {
  key: string;
  emoji: string;
  label: string;
  read: { badge: string; title: string; desc: string; href: string };
  product: { badge: string; title: string; desc: string; href: string; price?: string };
};

const CONCERNS: Rec[] = [
  {
    key: "inflow",
    emoji: "😢",
    label: "신규 손님이 안 와요 (유입·매출)",
    read: { badge: "먼저 읽기 · 무료", title: "네이버 플레이스 & 인스타 피드, 기본부터", desc: "예약이 들어오게 하는 콘텐츠 방향 · 무료 라이브 다시보기", href: "/guides/live-0723" },
    product: { badge: "그다음 강의", title: "따라만 하면 예약 되는 릴스 강의", desc: "기획→촬영→편집→메타광고까지 8강", href: "/products/reels-class", price: "209,000원" },
  },
  {
    key: "content",
    emoji: "📷",
    label: "콘텐츠·영상 만들 시간·소재가 없어요",
    read: { badge: "먼저 읽기 · 무료", title: "사진 한 장으로 움직이는 릴스 만들기", desc: "모델·촬영 없이 시술 사진을 영상으로 (현장노트)", href: "/insights/photo-to-video" },
    product: { badge: "그다음 강의", title: "힉스필드로 이미지→영상 만들기", desc: "사진 한 장으로 릴스 영상 · 4강", href: "/products/higgsfield-class", price: "64,900원" },
  },
  {
    key: "ads",
    emoji: "📣",
    label: "메타(인스타·페북) 광고를 하고 싶어요",
    read: { badge: "먼저 읽기 · 무료", title: "인사이트 칼럼", desc: "매출의 판을 짜는 사람의 현장 기록", href: "/columns" },
    product: { badge: "그다음 강의", title: "뷰티샵 메타광고 가이드", desc: "계정 세팅부터 첫 광고까지 · 2강", href: "/products/meta-ad-class", price: "33,000원" },
  },
  {
    key: "homepage",
    emoji: "🏠",
    label: "온라인에 내 샵 홈페이지가 필요해요",
    read: { badge: "먼저 보기 · 무료", title: "실제 제작 사례 둘러보기", desc: "국내·해외 원장님 홈페이지 포트폴리오", href: "/homepage-service" },
    product: { badge: "그다음 서비스", title: "뷰티샵 홈페이지 만들기", desc: "검색되는 반응형 홈페이지 제작", href: "/products/homepage-basic", price: "550,000원~" },
  },
  {
    key: "consult",
    emoji: "🧭",
    label: "뭐부터 할지 모르겠어요 / 매출 구조를 봐줬으면",
    read: { badge: "먼저 읽기 · 무료", title: "인사이트 칼럼", desc: "매출 구조를 어떻게 짜는지 관점부터", href: "/columns" },
    product: { badge: "그다음 클래스", title: "EAZY 1:1 뷰티샵 매출 구조 실전 클래스", desc: "60분 온라인 1:1 · 매출 구조 실전 수업", href: "/products/consulting", price: "150,000원~" },
  },
  {
    key: "complaint",
    emoji: "💬",
    label: "고객 상담·컴플레인이 힘들어요",
    read: { badge: "먼저 읽기 · 무료", title: "인사이트 칼럼", desc: "상담·신뢰를 만드는 현장 이야기", href: "/columns" },
    product: { badge: "그다음 자료", title: "컴플레인 줄이는 사전상담지", desc: "단가 올리고 소개율 높이는 상담 시스템", href: "/products/pre-consult-guide", price: "55,000원" },
  },
];

const BLUE = "#2A5FFF";
const INK = "#0B0F19";

export default function WelcomePage() {
  const [picked, setPicked] = useState<string | null>(null);

  useEffect(() => {
    try { localStorage.setItem("eazy_welcomed", "1"); } catch { /* noop */ }
  }, []);

  const rec = CONCERNS.find((c) => c.key === picked) || null;

  return (
    <div style={{ minHeight: "100vh", background: "#fff", color: INK, fontFamily: "var(--font-noto-sans-kr), sans-serif" }}>
      {/* 상단 얇은 블루 바 */}
      <div style={{ height: 4, background: BLUE }} />

      <div style={{ maxWidth: 640, margin: "0 auto", padding: "56px 22px 90px" }}>
        {/* 인트로 */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <p style={{ fontSize: "0.72rem", fontWeight: 800, color: BLUE, letterSpacing: "3px", textTransform: "uppercase", marginBottom: 18 }}>Welcome</p>
          <h1 style={{ fontSize: "clamp(1.7rem, 5.5vw, 2.4rem)", fontWeight: 900, lineHeight: 1.35, marginBottom: 14, wordBreak: "keep-all", letterSpacing: "-0.02em" }}>
            원장님, 환영합니다 <span style={{ color: BLUE }}>👋</span>
          </h1>
          <p style={{ fontSize: "1rem", color: "#5A6473", lineHeight: 1.8, wordBreak: "keep-all" }}>
            지금 <strong style={{ color: INK }}>가장 큰 고민</strong>이 뭐예요?<br />
            딱 맞는 걸 콕 집어드릴게요.
          </p>
        </div>

        {/* 고민 선택 */}
        <div style={{ display: "grid", gap: 10 }}>
          {CONCERNS.map((c, i) => {
            const active = picked === c.key;
            return (
              <button
                key={c.key}
                type="button"
                onClick={() => setPicked(c.key)}
                style={{
                  display: "flex", alignItems: "center", gap: 14,
                  width: "100%", textAlign: "left",
                  padding: "17px 18px", borderRadius: 14,
                  background: active ? INK : "#fff",
                  border: `1.5px solid ${active ? INK : "#E7EAF0"}`,
                  color: active ? "#fff" : INK,
                  cursor: "pointer", fontFamily: "inherit",
                  boxShadow: active ? "0 10px 24px rgba(11,15,25,0.18)" : "0 1px 2px rgba(0,0,0,0.03)",
                  transition: "all 0.15s",
                }}
              >
                <span style={{
                  width: 34, height: 34, borderRadius: 10, flexShrink: 0,
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  background: active ? "rgba(255,255,255,0.14)" : "#F2F5FB", fontSize: "1.15rem",
                }}>{c.emoji}</span>
                <span style={{ fontSize: "0.98rem", fontWeight: 700, lineHeight: 1.5, wordBreak: "keep-all" }}>{c.label}</span>
                <span style={{ marginLeft: "auto", color: active ? "#fff" : "#C2C9D6", fontWeight: 900, flexShrink: 0 }}>
                  {active ? "✓" : "→"}
                </span>
              </button>
            );
          })}
        </div>

        {/* 추천 결과 */}
        {rec && (
          <div style={{ marginTop: 30, border: `1.5px solid #E7EAF0`, borderRadius: 20, overflow: "hidden", boxShadow: "0 16px 40px rgba(11,15,25,0.10)" }}>
            {/* 결과 헤더 (블루) */}
            <div style={{ background: BLUE, color: "#fff", padding: "18px 22px", textAlign: "center" }}>
              <p style={{ fontSize: "0.75rem", fontWeight: 800, letterSpacing: "0.5px", opacity: 0.9, marginBottom: 4 }}>원장님께는 이게 딱이에요</p>
              <p style={{ fontSize: "1.02rem", fontWeight: 900, wordBreak: "keep-all" }}>{rec.emoji} {rec.label}</p>
            </div>

            <div style={{ padding: 18, background: "#fff" }}>
              {/* STEP 1 · 읽기 (화이트+블루) */}
              <Link href={rec.read.href} style={{ display: "block", textDecoration: "none", color: "inherit" }}>
                <div style={{ border: `1.5px solid #DCE6FF`, background: "#F6F9FF", borderRadius: 14, padding: "18px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span style={{ fontSize: "0.68rem", fontWeight: 900, color: "#fff", background: BLUE, padding: "3px 9px", borderRadius: 100, letterSpacing: "0.3px" }}>STEP 1</span>
                    <span style={{ fontSize: "0.74rem", fontWeight: 700, color: BLUE }}>📖 {rec.read.badge}</span>
                  </div>
                  <p style={{ fontSize: "1.02rem", fontWeight: 900, marginBottom: 4, wordBreak: "keep-all", color: INK }}>{rec.read.title}</p>
                  <p style={{ fontSize: "0.85rem", color: "#5A6473", lineHeight: 1.6, wordBreak: "keep-all" }}>{rec.read.desc}</p>
                  <p style={{ fontSize: "0.86rem", fontWeight: 800, color: BLUE, marginTop: 12 }}>먼저 읽어보기 →</p>
                </div>
              </Link>

              <div style={{ textAlign: "center", color: "#C2C9D6", fontSize: "0.8rem", fontWeight: 700, margin: "10px 0" }}>▼ 그다음</div>

              {/* STEP 2 · 상품 (블랙) */}
              <Link href={rec.product.href} style={{ display: "block", textDecoration: "none", color: "#fff" }}>
                <div style={{ borderRadius: 14, padding: "18px 20px", background: INK }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <span style={{ fontSize: "0.68rem", fontWeight: 900, color: INK, background: "#fff", padding: "3px 9px", borderRadius: 100 }}>STEP 2</span>
                    <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "#8FB0FF" }}>🎯 {rec.product.badge}</span>
                  </div>
                  <p style={{ fontSize: "1.05rem", fontWeight: 900, marginBottom: 4, wordBreak: "keep-all" }}>{rec.product.title}</p>
                  <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.72)", lineHeight: 1.6, wordBreak: "keep-all" }}>{rec.product.desc}</p>
                  <p style={{ fontSize: "0.9rem", fontWeight: 900, color: "#fff", marginTop: 12 }}>
                    {rec.product.price ? <span style={{ color: "#8FB0FF" }}>{rec.product.price} · </span> : null}자세히 보기 →
                  </p>
                </div>
              </Link>
            </div>
          </div>
        )}

        {/* 하단 */}
        <div style={{ textAlign: "center", marginTop: 34 }}>
          <Link href="/resources" style={{ display: "inline-block", color: BLUE, fontWeight: 800, fontSize: "0.9rem", textDecoration: "none", borderBottom: `1.5px solid ${BLUE}`, paddingBottom: 2 }}>
            무료 자료 모음 먼저 둘러보기 →
          </Link>
          <div style={{ marginTop: 18 }}>
            <Link href="/" style={{ color: "#9AA3B2", fontSize: "0.85rem", textDecoration: "none" }}>
              나중에 볼게요 · 홈으로
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
