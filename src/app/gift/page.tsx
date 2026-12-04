import type { Metadata } from "next";
import Link from "next/link";
import GiftGate from "./GiftGate";

export const metadata: Metadata = {
  title: "라이브 참여 감사 자료 | EAZY",
  description: "라이브 강의 참여 원장님을 위한 감사 자료",
  // 라이브 참여자 전용 페이지 — 검색엔진 노출 X (일반 방문자에게 코드 없이 접근 안 되게)
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function GiftPage() {
  return (
    <div style={{ background: "#FAFAFA", minHeight: "100vh" }}>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "rgba(17,17,17,0.95)", backdropFilter: "blur(20px)",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ fontSize: "1.2rem", fontWeight: 900, color: "#fff", border: "2px solid rgba(255,255,255,0.3)", padding: "4px 12px", borderRadius: 8, textDecoration: "none" }}>EAZY.</Link>
          <Link href="/" style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", textDecoration: "none" }}>← 돌아가기</Link>
        </div>
      </header>

      <main style={{ paddingTop: 60 }}>
        <GiftGate />
      </main>
    </div>
  );
}
