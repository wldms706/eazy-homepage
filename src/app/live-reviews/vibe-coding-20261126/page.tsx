import Link from "next/link";
import WriteForm from "../write/WriteForm";
import ReplayVideo from "./ReplayVideo";
import { isVibeReplayAvailable } from "@/lib/vibe-replay";

export const dynamic = "force-dynamic";

export const metadata = { title: "11월 26일 홈페이지 만들기 다시보기·후기 | EAZY" };
export default function Page() {
  return <div style={{ background: "#fff", minHeight: "100vh", color: "#171717" }}>
    <header style={{ padding: "20px 24px", borderBottom: "1px solid #eee" }}><Link href="/" style={{ fontSize: 24, fontWeight: 900, color: "inherit", textDecoration: "none" }}>EAZY.</Link></header>
    <main style={{ maxWidth: 800, margin: "0 auto", padding: "40px 24px 80px" }}>
      <p style={{ color: "#2A5FFF", fontWeight: 700, marginBottom: 12 }}>2026년 11월 26일 · ZOOM 수업</p>
      <h1 style={{ fontSize: "clamp(1.65rem, 6vw, 2.1rem)", fontWeight: 900, lineHeight: 1.4, marginBottom: 16, wordBreak: "keep-all" }}>바이브코딩으로<br />홈페이지 만들기 다시보기</h1>
      <p style={{ color: "#555", lineHeight: 1.8, marginBottom: 24 }}>줌 수업 다시보기를 보며 차근차근 따라해보세요.</p>
      <ReplayVideo initiallyAvailable={isVibeReplayAvailable()} />
      <p style={{ color: "#555", lineHeight: 1.8, marginBottom: 32 }}>영상 보시고 아래에 솔직한 후기를 남겨주세요.<br />가입 이메일로 <strong>홈페이지 제작 실습 가이드 PDF</strong>가 자동 발송됩니다.</p>
      <section id="write-review" style={{ maxWidth: 560, margin: "0 auto", scrollMarginTop: 24 }}>
        <h2 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: 20 }}>수업 후기 남기기</h2>
        <WriteForm session={{ title: "2026.11.26 바이브코딩으로 홈페이지 만들기", path: "/live-reviews/vibe-coding-20261126" }} />
      </section>
    </main>
  </div>;
}
