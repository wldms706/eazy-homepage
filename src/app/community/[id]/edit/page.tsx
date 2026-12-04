import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { canAccessCommunity } from "@/lib/community-access";
import { isAdminUserId } from "@/lib/admin";
import EditForm from "./EditForm";

export const metadata = {
  title: "글 수정 | EAZY 학습 게시판",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const postId = Number(id);
  if (!Number.isFinite(postId)) notFound();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect(`/login?next=/community/${id}/edit`);
  }

  const canAccess = await canAccessCommunity(user.id, user.email);
  if (!canAccess) {
    redirect("/community");
  }

  const admin = createAdminClient();
  const { data: post } = await admin
    .from("community_posts")
    .select("id, user_id, title, content, post_type, week_no")
    .eq("id", postId)
    .single();

  if (!post) notFound();

  const isOwner = post.user_id === user.id;
  const isAdmin = isAdminUserId(user.id);
  if (!isOwner && !isAdmin) {
    redirect(`/community/${id}`);
  }

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(17,17,17,0.95)", backdropFilter: "blur(20px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ fontSize: "1.2rem", fontWeight: 900, color: "#fff", border: "2px solid rgba(255,255,255,0.3)", padding: "4px 12px", borderRadius: 8, textDecoration: "none" }}>EAZY.</Link>
          <Link href={`/community/${id}`} style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", textDecoration: "none" }}>← 글로 돌아가기</Link>
        </div>
      </header>

      <main style={{ maxWidth: 720, margin: "0 auto", padding: "110px 24px 80px" }}>
        <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "#2A5FFF", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 10 }}>Edit Post</p>
        <h1 style={{ fontSize: "1.7rem", fontWeight: 900, marginBottom: 8 }}>글 수정</h1>
        <p style={{ fontSize: "0.95rem", color: "#666", lineHeight: 1.7, marginBottom: 28 }}>
          제목·내용·종류·주차를 수정할 수 있어요. (첨부 파일은 그대로 유지됩니다)
        </p>

        <EditForm
          postId={postId}
          initialTitle={post.title}
          initialContent={post.content}
          initialType={post.post_type}
          initialWeek={post.week_no}
        />
      </main>
    </div>
  );
}
