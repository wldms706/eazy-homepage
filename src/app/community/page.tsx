import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { canAccessCommunity } from "@/lib/community-access";
import { isAdminUserId } from "@/lib/admin";
import { WEEK_MATERIALS, getWeekMaterial } from "@/lib/week-materials";

export const metadata = {
  title: "학습 게시판 | EAZY",
  description: "EAZY 수강생들의 학습 게시판 — 강의 후기, 과제 제출, 자유 글",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const TOTAL_WEEKS = 12;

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

export default async function CommunityPage({
  searchParams,
}: {
  searchParams: Promise<{ week?: string }>;
}) {
  const sp = await searchParams;
  const weekRaw = sp.week;
  // week=free 는 자유 글(주차 미지정) 보드
  const weekFilter = weekRaw === 'free' ? 'free' : weekRaw ? Number(weekRaw) : null;
  const isWeekNum = typeof weekFilter === 'number' && Number.isFinite(weekFilter);

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/community");
  }

  const canAccess = await canAccessCommunity(user.id, user.email);

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(17,17,17,0.95)", backdropFilter: "blur(20px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ fontSize: "1.2rem", fontWeight: 900, color: "#fff", border: "2px solid rgba(255,255,255,0.3)", padding: "4px 12px", borderRadius: 8, textDecoration: "none" }}>EAZY.</Link>
          <Link href="/" style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", textDecoration: "none" }}>← 돌아가기</Link>
        </div>
      </header>

      <main style={{ maxWidth: 920, margin: "0 auto", padding: "110px 24px 80px" }}>
        <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "#2A5FFF", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 10 }}>Study Board</p>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 900, marginBottom: 8 }}>
          {weekFilter === 'free' ? '자유 게시판' : isWeekNum ? `${weekFilter}주차 게시판` : '학습 게시판'}
        </h1>
        <p style={{ fontSize: "0.95rem", color: "#666", marginBottom: 32, lineHeight: 1.7 }}>
          {weekFilter === null ? (
            <>수강생 원장님들이 강의 후기·과제 제출·자유 글을 나누는 공간이에요.<br />주차별 게시판에서 해당 주차 강의 후기 작성하시면 자료 받으실 수 있어요!</>
          ) : weekFilter === 'free' ? (
            <>주차에 묶이지 않은 자유 글·잡담 보드입니다.</>
          ) : (
            <>{weekFilter}주차 강의 후기·과제 제출 게시판입니다. 강의 후기 작성하시면 강의 자료를 받으실 수 있어요!</>
          )}
        </p>

        {!canAccess ? (
          <NoAccessBox />
        ) : (
          <CommunityList currentUserId={user.id} weekFilter={weekFilter} />
        )}
      </main>
    </div>
  );
}

function NoAccessBox() {
  return (
    <div style={{ background: "#FAFAFA", borderRadius: 20, padding: "56px 24px", textAlign: "center", border: "1px dashed #ddd" }}>
      <div style={{ fontSize: "3rem", marginBottom: 16 }}>🔒</div>
      <h2 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: 10 }}>수강생 전용 공간이에요</h2>
      <p style={{ fontSize: "0.95rem", color: "#666", lineHeight: 1.8, marginBottom: 24 }}>
        EAZY 강의를 1개 이상 구매하시면<br />
        다른 수강생들의 후기를 읽고 본인 후기도 남길 수 있어요.
      </p>
      <Link href="/products/meta-ad-class" style={{ display: "inline-block", background: "#2A5FFF", color: "#fff", padding: "14px 28px", borderRadius: 100, fontWeight: 800, textDecoration: "none", fontSize: "0.95rem" }}>
        강의 보러 가기 →
      </Link>
    </div>
  );
}

async function CommunityList({
  currentUserId,
  weekFilter,
}: {
  currentUserId: string;
  weekFilter: number | 'free' | null;
}) {
  const admin = createAdminClient();

  // 전체 게시글 — 주차별 카운트용 + 필터링용
  const { data: allData } = await admin
    .from("community_posts")
    .select("id, user_id, title, content, status, post_type, week_no, attachment_urls, created_at")
    .neq("status", "hidden")
    .order("created_at", { ascending: false })
    .limit(200);

  const allPosts = (allData ?? []) as Post[];

  // 주차별 글 개수
  const weekCounts: Record<string, number> = { free: 0 };
  for (const p of allPosts) {
    if (p.week_no == null) weekCounts.free++;
    else weekCounts[String(p.week_no)] = (weekCounts[String(p.week_no)] ?? 0) + 1;
  }

  // 현재 보드의 글만 필터
  const posts = (() => {
    if (weekFilter === null) return allPosts.slice(0, 50); // 전체 최신 50개
    if (weekFilter === 'free') return allPosts.filter((p) => p.week_no == null);
    return allPosts.filter((p) => p.week_no === weekFilter);
  })();

  // 작성자 이름 일괄 조회
  const userIds = Array.from(new Set(posts.map((p) => p.user_id).filter(Boolean) as string[]));
  let profileMap: Record<string, { name: string | null }> = {};
  if (userIds.length > 0) {
    const { data: profiles } = await admin
      .from("profiles")
      .select("id, name")
      .in("id", userIds);
    profileMap = Object.fromEntries((profiles ?? []).map((p: { id: string; name: string | null }) => [p.id, p]));
  }

  // 댓글 수 일괄 조회
  const postIds = posts.map((p) => p.id);
  const commentCountMap: Record<number, number> = {};
  if (postIds.length > 0) {
    const { data: commentRows } = await admin
      .from("community_comments")
      .select("post_id")
      .in("post_id", postIds);
    for (const row of (commentRows ?? []) as { post_id: number }[]) {
      commentCountMap[row.post_id] = (commentCountMap[row.post_id] ?? 0) + 1;
    }
  }

  // 주차 필터일 때 자료 다운로드 가능 여부 (본인이 그 주차 강의 후기 작성했는지)
  let canDownloadMaterial = false;
  const currentWeekMaterial = typeof weekFilter === 'number' ? getWeekMaterial(weekFilter) : null;
  if (currentWeekMaterial && typeof weekFilter === 'number') {
    const myReview = allPosts.find(
      (p) => p.user_id === currentUserId && p.week_no === weekFilter && p.post_type === 'review'
    );
    canDownloadMaterial = !!myReview;
  }

  // 글쓰기 링크에 주차 정보 자동 전달
  const writeHref = (() => {
    if (typeof weekFilter === 'number') return `/community/write?week=${weekFilter}&type=review`;
    if (weekFilter === 'free') return `/community/write?type=free`;
    return `/community/write`;
  })();

  return (
    <>
      {/* 주차별 게시판 카드 — 전체 보기일 때만 표시 */}
      {weekFilter === null && (
        <section style={{ marginBottom: 36 }}>
          <h2 style={{ fontSize: "1.05rem", fontWeight: 900, marginBottom: 14 }}>
            📚 주차별 게시판
          </h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
            gap: 10,
          }}>
            {Array.from({ length: TOTAL_WEEKS }, (_, i) => i + 1).map((w) => {
              const hasMaterial = !!WEEK_MATERIALS[w];
              const count = weekCounts[String(w)] ?? 0;
              return (
                <Link
                  key={w}
                  href={`/community?week=${w}`}
                  style={{
                    display: "block", textDecoration: "none", color: "inherit",
                    border: hasMaterial ? "2px solid #2A5FFF" : "1px solid #EBEBEB",
                    borderRadius: 12, padding: "14px 14px 12px",
                    background: hasMaterial ? "#F0F4FF" : "#fff",
                    position: "relative",
                  }}
                >
                  {hasMaterial && (
                    <span style={{
                      position: "absolute", top: 8, right: 8,
                      background: "#2A5FFF", color: "#fff",
                      fontSize: "0.62rem", fontWeight: 800,
                      padding: "2px 7px", borderRadius: 100,
                    }}>🎁 자료</span>
                  )}
                  <p style={{ fontSize: "1.15rem", fontWeight: 900, color: "#1a1a1a", marginBottom: 4 }}>
                    {w}주차
                  </p>
                  <p style={{ fontSize: "0.78rem", color: "#666" }}>
                    글 {count}개
                  </p>
                </Link>
              );
            })}
            {/* 자유 게시판 카드 */}
            <Link
              href="/community?week=free"
              style={{
                display: "block", textDecoration: "none", color: "inherit",
                border: "1px solid #EBEBEB",
                borderRadius: 12, padding: "14px 14px 12px",
                background: "#fff",
              }}
            >
              <p style={{ fontSize: "1.05rem", fontWeight: 900, color: "#1a1a1a", marginBottom: 4 }}>
                💬 자유
              </p>
              <p style={{ fontSize: "0.78rem", color: "#666" }}>
                글 {weekCounts.free}개
              </p>
            </Link>
          </div>
        </section>
      )}

      {/* 필터 보드일 때: 전체로 돌아가기 */}
      {weekFilter !== null && (
        <Link
          href="/community"
          style={{
            display: "inline-block", marginBottom: 16,
            fontSize: "0.85rem", color: "#666", textDecoration: "none",
            fontWeight: 700,
          }}
        >
          ← 모든 게시판으로
        </Link>
      )}

      {/* 주차 자료 영역 — 영상은 항상, PDF/링크는 후기 작성 시 잠금 해제 */}
      {currentWeekMaterial && typeof weekFilter === 'number' && (() => {
        const hasVideo = !!currentWeekMaterial.videoUrl || (currentWeekMaterial.extraVideos?.length ?? 0) > 0;
        const hasDownload = !!(currentWeekMaterial.path && currentWeekMaterial.filename);
        const hasLinks = (currentWeekMaterial.links?.length ?? 0) > 0;
        const hasBonus = hasDownload || hasLinks;
        const useUnlockedStyle = hasVideo || canDownloadMaterial;

        return (
          <div style={{
            background: useUnlockedStyle
              ? "linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)"
              : "#FAFAFA",
            color: useUnlockedStyle ? "#fff" : "#1a1a1a",
            border: useUnlockedStyle ? "none" : "1px dashed #C8D6FF",
            borderRadius: 16, padding: "22px 22px",
            marginBottom: 24,
            boxShadow: useUnlockedStyle ? "0 12px 30px rgba(42,95,255,0.25)" : "none",
          }}>
            <p style={{
              fontSize: "0.72rem", fontWeight: 800,
              color: useUnlockedStyle ? "rgba(255,255,255,0.85)" : "#2A5FFF",
              letterSpacing: "2px", textTransform: "uppercase", marginBottom: 8,
            }}>
              🎁 {weekFilter}회차 강의
            </p>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 900, marginBottom: 14 }}>
              {weekFilter}회차 강의 영상 · 자료
            </h3>

            {hasVideo && (
              <div style={{ marginBottom: 16 }}>
                {(() => {
                  const videos: { url: string; label: string }[] = [];
                  if (currentWeekMaterial.videoUrl) {
                    videos.push({ url: currentWeekMaterial.videoUrl, label: currentWeekMaterial.videoLabel || '강의 영상' });
                  }
                  if (currentWeekMaterial.extraVideos) {
                    videos.push(...currentWeekMaterial.extraVideos);
                  }
                  return videos.map((v, i) => (
                    <div key={i} style={{ marginBottom: i < videos.length - 1 ? 16 : 0 }}>
                      {videos.length > 1 && (
                        <p style={{ fontSize: "0.85rem", fontWeight: 800, color: useUnlockedStyle ? "#fff" : "#1a1a1a", marginBottom: 8 }}>
                          📺 {v.label}
                        </p>
                      )}
                      <div style={{
                        background: "#000", borderRadius: 12, overflow: "hidden",
                        aspectRatio: "16/9",
                        boxShadow: "0 8px 20px rgba(0,0,0,0.18)",
                      }}>
                        <iframe
                          src={v.url}
                          style={{ width: "100%", height: "100%", border: "none", display: "block" }}
                          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                          allowFullScreen
                          title={v.label}
                        />
                      </div>
                    </div>
                  ));
                })()}
              </div>
            )}

            {hasBonus && canDownloadMaterial && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
                {hasDownload && (
                  <a
                    href={currentWeekMaterial.path}
                    download={currentWeekMaterial.filename}
                    style={{
                      display: "inline-flex", alignItems: "center", gap: 8,
                      background: "#fff", color: "#2A5FFF",
                      padding: "12px 22px", borderRadius: 100,
                      fontWeight: 900, fontSize: "0.92rem",
                      textDecoration: "none",
                    }}
                  >
                    📥 {currentWeekMaterial.filename}
                    {currentWeekMaterial.size && (
                      <span style={{ opacity: 0.7, fontWeight: 600, fontSize: "0.78rem" }}>· {currentWeekMaterial.size}</span>
                    )}
                  </a>
                )}
                {currentWeekMaterial.links?.map((link, i) => (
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
            )}

            {hasBonus && !canDownloadMaterial && (
              <div style={{
                background: useUnlockedStyle ? "rgba(0,0,0,0.18)" : "#fff",
                borderRadius: 12, padding: "14px 16px", marginTop: hasVideo ? 4 : 0,
                border: useUnlockedStyle ? "1px solid rgba(255,255,255,0.2)" : "1px solid #EBEBEB",
              }}>
                <p style={{
                  fontSize: "0.85rem", fontWeight: 800, marginBottom: 10,
                  color: useUnlockedStyle ? "#fff" : "#1a1a1a",
                }}>
                  🔒 후기 작성 시 받을 수 있는 보너스 자료
                </p>
                <ul style={{
                  paddingLeft: 18, marginBottom: 12,
                  color: useUnlockedStyle ? "rgba(255,255,255,0.85)" : "#555",
                  lineHeight: 1.8, fontSize: "0.85rem",
                }}>
                  {hasDownload && (<li>📥 강의 자료 PPT 다운로드</li>)}
                  {currentWeekMaterial.links?.map((link, i) => (
                    <li key={i}>{link.emoji} {link.label}{link.description ? ` (${link.description})` : ''}</li>
                  ))}
                </ul>
                <Link
                  href={writeHref}
                  style={{
                    display: "inline-block",
                    background: useUnlockedStyle ? "#fff" : "#2A5FFF",
                    color: useUnlockedStyle ? "#2A5FFF" : "#fff",
                    padding: "10px 18px", borderRadius: 100,
                    fontWeight: 800, fontSize: "0.85rem",
                    textDecoration: "none",
                  }}
                >
                  ✍️ 강의 후기 작성하러 가기 →
                </Link>
              </div>
            )}
          </div>
        );
      })()}

      {/* 글 개수 + 글쓰기 버튼 */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 12 }}>
        <p style={{ fontSize: "0.9rem", color: "#666" }}>
          {weekFilter === null ? '전체 ' : ''}
          총 <strong style={{ color: "#1a1a1a" }}>{posts.length}</strong>개의 글
        </p>
        <Link href={writeHref} style={{ background: "#2A5FFF", color: "#fff", padding: "10px 20px", borderRadius: 100, fontWeight: 800, textDecoration: "none", fontSize: "0.88rem" }}>
          ✍️ 글 쓰기
        </Link>
      </div>

      {posts.length === 0 ? (
        <div style={{ background: "#FAFAFA", borderRadius: 20, padding: "48px 24px", textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>✍️</div>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 800, marginBottom: 8 }}>
            {weekFilter === null ? '첫 번째 글의 주인공이 되어보세요' : '아직 작성된 글이 없어요'}
          </h2>
          <p style={{ fontSize: "0.9rem", color: "#666", lineHeight: 1.7 }}>
            강의 후기, 과제 제출, 시도해본 결과를 자유롭게 적어주세요.<br />
            다른 원장님들께도 큰 도움이 됩니다.
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {posts.map((post) => {
            const isAdmin = isAdminUserId(post.user_id);
            const authorName = isAdmin ? "원장님" : maskName(profileMap[post.user_id ?? ""]?.name);
            const cmtCount = commentCountMap[post.id] ?? 0;
            const isMine = post.user_id === currentUserId;
            return (
              <Link
                key={post.id}
                href={`/community/${post.id}`}
                style={{
                  display: "block", textDecoration: "none", color: "inherit",
                  border: "1px solid #EBEBEB", borderRadius: 16, padding: "18px 20px",
                  background: "#fff",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
                  {(() => {
                    const t = TYPE_LABELS[post.post_type] ?? TYPE_LABELS.review;
                    return (
                      <span style={{ background: t.bg, color: t.color, padding: "3px 10px", borderRadius: 100, fontSize: "0.72rem", fontWeight: 800 }}>
                        {t.emoji} {t.label}
                      </span>
                    );
                  })()}
                  {post.week_no != null && (
                    <span style={{ background: "#FFF8E1", color: "#7A5B00", padding: "3px 10px", borderRadius: 100, fontSize: "0.72rem", fontWeight: 700 }}>
                      {post.week_no}주차
                    </span>
                  )}
                  {post.attachment_urls?.length > 0 && (
                    <span style={{ background: "#F0F0F0", color: "#555", padding: "3px 10px", borderRadius: 100, fontSize: "0.72rem", fontWeight: 700 }}>
                      📎 {post.attachment_urls.length}
                    </span>
                  )}
                  {isMine && (
                    <span style={{ background: "#FFF3C4", color: "#7A5B00", padding: "3px 10px", borderRadius: 100, fontSize: "0.72rem", fontWeight: 700 }}>
                      내 글
                    </span>
                  )}
                  {isAdmin && (
                    <span style={{ background: "#1a1a1a", color: "#fff", padding: "3px 10px", borderRadius: 100, fontSize: "0.72rem", fontWeight: 800 }}>
                      원장님 ✓
                    </span>
                  )}
                </div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "#1a1a1a", marginBottom: 6, lineHeight: 1.5 }}>
                  {post.title}
                </h3>
                <p style={{ fontSize: "0.88rem", color: "#666", lineHeight: 1.7, marginBottom: 10, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", wordBreak: "keep-all" }}>
                  {post.content}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: "0.78rem", color: "#999" }}>
                  <span><strong style={{ color: "#666" }}>{authorName}</strong></span>
                  <span>·</span>
                  <span>{timeAgo(post.created_at)}</span>
                  <span>·</span>
                  <span>💬 {cmtCount}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
