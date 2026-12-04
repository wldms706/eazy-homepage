import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { canAccessCommunity } from "@/lib/community-access";
import WriteForm from "./WriteForm";

export const metadata = {
  title: "글 작성 | EAZY 학습 게시판",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function WritePostPage({
  searchParams,
}: {
  searchParams: Promise<{ week?: string; type?: string }>;
}) {
  const sp = await searchParams;
  const initialWeek = sp.week && /^\d+$/.test(sp.week) ? Number(sp.week) : null;
  const initialType = sp.type === 'homework' || sp.type === 'free' || sp.type === 'review' ? sp.type : 'review';

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    const next = `/community/write${sp.week ? `?week=${sp.week}` : ''}${sp.type ? `&type=${sp.type}` : ''}`;
    redirect(`/login?next=${encodeURIComponent(next)}`);
  }

  const canAccess = await canAccessCommunity(user.id, user.email);
  if (!canAccess) {
    redirect("/community");
  }

  const backHref = initialWeek != null ? `/community?week=${initialWeek}` : '/community';

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(17,17,17,0.95)", backdropFilter: "blur(20px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ fontSize: "1.2rem", fontWeight: 900, color: "#fff", border: "2px solid rgba(255,255,255,0.3)", padding: "4px 12px", borderRadius: 8, textDecoration: "none" }}>EAZY.</Link>
          <Link href={backHref} style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", textDecoration: "none" }}>← 목록</Link>
        </div>
      </header>

      <main style={{ maxWidth: 720, margin: "0 auto", padding: "110px 24px 80px" }}>
        <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "#2A5FFF", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 10 }}>New Post</p>
        <h1 style={{ fontSize: "1.7rem", fontWeight: 900, marginBottom: 8 }}>
          {initialWeek != null ? `${initialWeek}주차 글 쓰기` : '글 쓰기'}
        </h1>
        <p style={{ fontSize: "0.95rem", color: "#666", lineHeight: 1.7, marginBottom: 28 }}>
          {initialWeek != null ? (
            <>이 글은 <strong>{initialWeek}주차 게시판</strong>에 등록됩니다.<br />
              강의 후기로 작성하시면 {initialWeek}회차 강의 자료를 받으실 수 있어요!</>
          ) : (
            <>강의 후기·과제 제출·자유 글 중에 선택해서 자유롭게 적어주세요.<br />파일도 함께 첨부할 수 있어요.</>
          )}
        </p>

        <WriteForm initialWeek={initialWeek} initialType={initialType as 'review' | 'homework' | 'free'} />
      </main>
    </div>
  );
}
