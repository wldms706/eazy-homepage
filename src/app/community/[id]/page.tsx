import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { canAccessCommunity } from "@/lib/community-access";
import { isAdminUserId } from "@/lib/admin";
import { getWeekMaterial } from "@/lib/week-materials";
import CommentForm from "./CommentForm";
import CommentItem from "./CommentItem";
import PostActions from "./PostActions";

export const dynamic = "force-dynamic";

type Post = {
  id: number;
  user_id: string | null;
  title: string;
  content: string;
  status: string;
  post_type: 'review' | 'homework' | 'free';
  week_no: number | null;
  attachment_urls: string[];
  created_at: string;
};

const TYPE_LABELS: Record<Post['post_type'], { label: string; emoji: string; bg: string; color: string }> = {
  review: { label: '강의 후기', emoji: '📝', bg: '#E8F0FF', color: '#2A5FFF' },
  homework: { label: '과제 제출', emoji: '✅', bg: '#E6F7EC', color: '#1F8A4D' },
  free: { label: '자유', emoji: '💬', bg: '#F0F0F0', color: '#555' },
};

function isImageUrl(url: string): boolean {
  return /\.(png|jpe?g|webp|gif)(\?|$)/i.test(url);
}

function filenameFromUrl(url: string): string {
  try {
    const p = new URL(url).pathname;
    const name = decodeURIComponent(p.split('/').pop() || '파일');
    return name.replace(/^\d+-\d+-/, '');
  } catch {
    return '파일';
  }
}

type Comment = {
  id: number;
  user_id: string | null;
  content: string;
  created_at: string;
};

function maskName(name: string | null | undefined): string {
  if (!name) return "익명";
  if (name.length <= 1) return name;
  return name[0] + "*".repeat(name.length - 1);
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "방금 전";
  if (m < 60) return `${m}분 전`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}시간 전`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}일 전`;
  return new Date(iso).toLocaleDateString("ko-KR");
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const admin = createAdminClient();
  const { data } = await admin
    .from("community_posts")
    .select("title")
    .eq("id", Number(id))
    .single();
  return {
    title: data?.title ? `${data.title} | EAZY 학습 게시판` : "학습 게시판 | EAZY",
    robots: { index: false, follow: false },
  };
}

export default async function PostDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const postId = Number(id);
  if (!Number.isFinite(postId)) notFound();

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=/community/${id}`);
  }

  const canAccess = await canAccessCommunity(user.id, user.email);
  if (!canAccess) {
    redirect("/community");
  }

  const admin = createAdminClient();

  const { data: post } = await admin
    .from("community_posts")
    .select("id, user_id, title, content, status, post_type, week_no, attachment_urls, created_at")
    .eq("id", postId)
    .single();

  if (!post) notFound();

  const { data: commentsData } = await admin
    .from("community_comments")
    .select("id, user_id, content, created_at")
    .eq("post_id", postId)
    .order("created_at", { ascending: true });

  const comments = (commentsData ?? []) as Comment[];

  // 작성자 이름 일괄 조회
  const userIds = Array.from(new Set([
    post.user_id,
    ...comments.map((c) => c.user_id),
  ].filter(Boolean) as string[]));
  let profileMap: Record<string, { name: string | null }> = {};
  if (userIds.length > 0) {
    const { data: profiles } = await admin
      .from("profiles")
      .select("id, name")
      .in("id", userIds);
    profileMap = Object.fromEntries((profiles ?? []).map((p: { id: string; name: string | null }) => [p.id, p]));
  }

  const postAuthor = (p: Post): string =>
    isAdminUserId(p.user_id) ? "원장님" : maskName(profileMap[p.user_id ?? ""]?.name);

  const isOwner = post.user_id === user.id;
  const isAdmin = isAdminUserId(user.id);

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(17,17,17,0.95)", backdropFilter: "blur(20px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ fontSize: "1.2rem", fontWeight: 900, color: "#fff", border: "2px solid rgba(255,255,255,0.3)", padding: "4px 12px", borderRadius: 8, textDecoration: "none" }}>EAZY.</Link>
          <Link href="/community" style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", textDecoration: "none" }}>← 목록</Link>
        </div>
      </header>

      <main style={{ maxWidth: 760, margin: "0 auto", padding: "110px 24px 80px" }}>
        {/* 질문 본문 */}
        <article>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14, flexWrap: "wrap" }}>
            {(() => {
              const t = TYPE_LABELS[(post.post_type as Post['post_type']) ?? 'review'] ?? TYPE_LABELS.review;
              return (
                <span style={{ background: t.bg, color: t.color, padding: "4px 12px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 800 }}>
                  {t.emoji} {t.label}
                </span>
              );
            })()}
            {post.week_no != null && (
              <span style={{ background: "#FFF8E1", color: "#7A5B00", padding: "4px 12px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 700 }}>
                {post.week_no}주차
              </span>
            )}
            {isAdminUserId(post.user_id) && (
              <span style={{ background: "#1a1a1a", color: "#fff", padding: "4px 12px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 800 }}>
                원장님 ✓
              </span>
            )}
          </div>

          <h1 style={{ fontSize: "1.6rem", fontWeight: 900, lineHeight: 1.4, marginBottom: 16, wordBreak: "keep-all" }}>
            {post.title}
          </h1>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, fontSize: "0.85rem", color: "#888", marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid #EBEBEB", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <strong style={{ color: "#1a1a1a" }}>{postAuthor(post as Post)}</strong>
              <span>·</span>
              <span>{timeAgo(post.created_at)}</span>
            </div>
            {(isOwner || isAdmin) && <PostActions postId={post.id} />}
          </div>

          <div style={{ fontSize: "1rem", color: "#1a1a1a", lineHeight: 1.9, whiteSpace: "pre-wrap", wordBreak: "keep-all", marginBottom: 24 }}>
            {post.content}
          </div>

          {/* 강의후기 + 주차 자료 다운로드 (PDF·링크가 있을 때만 표시 / 영상은 내 강의실에서 제공) */}
          {(() => {
            const material = post.post_type === 'review' ? getWeekMaterial(post.week_no) : null;
            const hasDownload = !!(material?.path && material?.filename);
            const hasLinks = (material?.links?.length ?? 0) > 0;
            if (!material || (!hasDownload && !hasLinks)) return null;
            return (
              <div style={{
                background: "linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)",
                color: "#fff",
                borderRadius: 16,
                padding: "24px 22px",
                marginBottom: 32,
                boxShadow: "0 12px 30px rgba(42,95,255,0.25)",
              }}>
                <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "rgba(255,255,255,0.85)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 8 }}>
                  🎁 Reward
                </p>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 900, marginBottom: 6 }}>
                  {post.week_no}회차 강의 자료
                </h3>
                <p style={{ fontSize: "0.88rem", color: "rgba(255,255,255,0.9)", lineHeight: 1.7, marginBottom: 16 }}>
                  강의 후기 작성해주신 원장님께 드리는 자료입니다.<br />
                  복습 + 매장 실행에 활용하세요!
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
                  {material.path && material.filename && (
                    <a
                      href={material.path}
                      download={material.filename}
                      style={{
                        display: "inline-flex", alignItems: "center", gap: 8,
                        background: "#fff", color: "#2A5FFF",
                        padding: "12px 22px", borderRadius: 100,
                        fontWeight: 900, fontSize: "0.92rem",
                        textDecoration: "none",
                      }}
                    >
                      📥 {material.filename} {material.size && <span style={{ opacity: 0.7, fontWeight: 600, fontSize: "0.78rem" }}>· {material.size}</span>}
                    </a>
                  )}
                  {material.links?.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex", alignItems: "center", gap: 8,
                        background: "rgba(0,0,0,0.18)", color: "#fff",
                        padding: "12px 22px", borderRadius: 100,
                        fontWeight: 800, fontSize: "0.92rem",
                        textDecoration: "none",
                        border: "1px solid rgba(255,255,255,0.3)",
                      }}
                    >
                      {link.emoji} {link.label}
                      {link.description && (
                        <span style={{ opacity: 0.7, fontWeight: 500, fontSize: "0.78rem" }}>· {link.description}</span>
                      )}
                      <span style={{ opacity: 0.6, fontSize: "0.78rem" }}>↗</span>
                    </a>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* 첨부 파일 */}
          {post.attachment_urls?.length > 0 && (
            <div style={{ marginBottom: 48 }}>
              <h3 style={{ fontSize: "0.85rem", fontWeight: 800, color: "#666", marginBottom: 12, letterSpacing: "1px", textTransform: "uppercase" }}>
                📎 첨부 파일 ({post.attachment_urls.length})
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {post.attachment_urls.map((url: string, i: number) => (
                  isImageUrl(url) ? (
                    <a key={i} href={url} target="_blank" rel="noopener noreferrer" style={{ display: "block" }}>
                      <img
                        src={url}
                        alt={`첨부 ${i + 1}`}
                        style={{ width: "100%", maxWidth: 720, borderRadius: 12, border: "1px solid #EBEBEB", display: "block" }}
                      />
                    </a>
                  ) : (
                    <a
                      key={i}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex", alignItems: "center", gap: 10,
                        padding: "14px 18px",
                        border: "1px solid #EBEBEB", borderRadius: 12,
                        textDecoration: "none", color: "#1a1a1a", fontSize: "0.92rem", fontWeight: 700,
                        background: "#FAFAFA",
                      }}
                    >
                      <span style={{ fontSize: "1.2rem" }}>📄</span>
                      <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{filenameFromUrl(url)}</span>
                      <span style={{ fontSize: "0.78rem", color: "#888" }}>열기 →</span>
                    </a>
                  )
                ))}
              </div>
            </div>
          )}
        </article>

        {/* 답변 영역 */}
        <section>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 900, marginBottom: 16 }}>
            댓글 {comments.length > 0 && <span style={{ color: "#2A5FFF" }}>{comments.length}</span>}
          </h2>

          {comments.length === 0 ? (
            <div style={{ background: "#FAFAFA", borderRadius: 12, padding: "32px 20px", textAlign: "center", color: "#888", fontSize: "0.92rem", lineHeight: 1.7, marginBottom: 32 }}>
              아직 댓글이 없어요.<br />
              {isOwner ? "원장님과 다른 수강생들의 응원을 기다려보세요." : "응원의 댓글을 남겨보세요."}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
              {comments.map((c) => {
                const cIsAdmin = isAdminUserId(c.user_id);
                const cAuthor = cIsAdmin ? "원장님" : maskName(profileMap[c.user_id ?? ""]?.name);
                const canEditThis = c.user_id === user.id || isAdmin;
                return (
                  <CommentItem
                    key={c.id}
                    commentId={c.id}
                    initialContent={c.content}
                    author={cAuthor}
                    authorIsAdmin={cIsAdmin}
                    timeText={timeAgo(c.created_at)}
                    canEdit={canEditThis}
                  />
                );
              })}
            </div>
          )}

          {/* 답변 작성 폼 */}
          <CommentForm postId={postId} isAdmin={isAdmin} postOwnerUserId={post.user_id} />
        </section>
      </main>
    </div>
  );
}
