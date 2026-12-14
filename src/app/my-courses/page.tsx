import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getProduct, PRODUCTS } from "@/lib/products";
import { isAdminUserId } from "@/lib/admin";
import { linkOrphanOrdersByEmail } from "@/lib/link-orders";

export const metadata = {
  title: "내 강의실 | EAZY",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type Order = {
  order_id: string;
  product_id: string;
  product_name: string | null;
  amount: number;
  created_at: string;
};

export default async function MyCoursesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/my-courses");
  }

  const isAdmin = isAdminUserId(user.id);

  const admin = createAdminClient();

  // 로그인 없이 결제한 주문을 이메일로 찾아 계정에 연결 (EAZY SETUP 등)
  await linkOrphanOrdersByEmail(admin, user.id, user.email);

  const { data } = await admin
    .from("orders")
    .select("order_id, product_id, product_name, amount, created_at")
    .eq("user_id", user.id)
    .eq("status", "paid")
    .order("created_at", { ascending: false });

  const orders = (data ?? []) as Order[];
  const { data: replayAccess } = await admin.from('preview_access').select('first_viewed_at').eq('user_id', user.id).eq('product_slug', 'vibe-coding-20261126-seven-days').maybeSingle();
  if (replayAccess && !orders.some(o => o.product_id === 'vibe-coding-20261126-private')) orders.push({ order_id: 'FREE_VIBE_REPLAY', product_id: 'vibe-coding-20261126-private', product_name: '바이브코딩으로 홈페이지 만들기 · 무료 라이브', amount: 0, created_at: replayAccess.first_viewed_at });

  // 중복 상품 제거
  const seen = new Set<string>();
  const courses = orders.filter((o) => {
    if (seen.has(o.product_id)) return false;
    seen.add(o.product_id);
    return true;
  });

  // 관리자 미리보기
  if (isAdmin) {
    const purchasedIds = new Set(courses.map((c) => c.product_id));
    const previewCourses: Order[] = Object.values(PRODUCTS)
      .filter((p) => !purchasedIds.has(p.id))
      .map((p) => ({
        order_id: `ADMIN_PREVIEW_${p.id}`,
        product_id: p.id,
        product_name: p.name,
        amount: p.price,
        created_at: new Date().toISOString(),
      }));
    courses.push(...previewCourses);
  }

  return (
    <div style={{ background: "#FAFAFA", minHeight: "100vh" }}>
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(17,17,17,0.95)", backdropFilter: "blur(20px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ fontSize: "1.2rem", fontWeight: 900, color: "#fff", border: "2px solid rgba(255,255,255,0.3)", padding: "4px 12px", borderRadius: 8, textDecoration: "none" }}>EAZY.</Link>
          <Link href="/" style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", textDecoration: "none" }}>← 돌아가기</Link>
        </div>
      </header>

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "110px 24px 80px" }}>
        <p style={{ fontSize: "0.8rem", fontWeight: 700, color: "#2A5FFF", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 10 }}>My Courses</p>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 900, marginBottom: 8 }}>내 강의실</h1>
        <p style={{ fontSize: "0.95rem", color: "#666", marginBottom: isAdmin ? 16 : 32 }}>
          {user.email} 님이 보유하신 강의·프로그램이에요. 카드를 눌러 강의실에 입장하세요.
        </p>

        {isAdmin && (
          <div style={{
            background: "#1a1a1a", color: "#FFD700",
            padding: "14px 18px", borderRadius: 12,
            marginBottom: 32, fontSize: "0.88rem", fontWeight: 700,
            display: "flex", alignItems: "center", gap: 10,
          }}>
            <span>👀</span>
            <span style={{ color: "#fff", fontWeight: 600 }}>
              <strong style={{ color: "#FFD700" }}>관리자 모드</strong> — 결제 안 한 상품도 모두 미리보기로 표시됩니다.
            </span>
          </div>
        )}

        {courses.some((course) => course.product_id === "silhang-making") && (
          <Link href="/branding-class" style={{ display: "block", marginBottom: 28, padding: "24px", borderRadius: 16, background: "#EAF0FF", border: "1px solid #CAD5FF", color: "#1a1a1a", textDecoration: "none" }}>
            <p style={{ color: "#274DFF", fontSize: 11, fontWeight: 800, letterSpacing: 1.5, marginBottom: 8 }}>EAZY SETUP · BRANDING WORKSHOP</p>
            <strong style={{ display: "block", fontSize: 20, lineHeight: 1.6 }}>우리 샵 선택 이유 만들기 ↗</strong>
            <p style={{ fontSize: 13, color: "#52617D", lineHeight: 1.9, marginTop: 7 }}>시작 진단 + 실전 수업 6개 · 고객 이야기와 관리 기준을 콘텐츠와 예약 경험으로 연결해요.</p>
          </Link>
        )}

        {courses.length === 0 ? (
          <div style={{ background: "#fff", borderRadius: 20, padding: "56px 24px", textAlign: "center", border: "1px dashed #ddd" }}>
            <div style={{ fontSize: "3rem", marginBottom: 16 }}>📭</div>
            <h2 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: 10 }}>아직 보유한 강의가 없어요</h2>
            <p style={{ fontSize: "0.95rem", color: "#666", lineHeight: 1.8, marginBottom: 24 }}>
              EAZY의 강의를 둘러보고<br />매출 구조를 만드는 첫 걸음을 시작해보세요.
            </p>
            <Link href="/courses" style={{ display: "inline-block", background: "#2A5FFF", color: "#fff", padding: "14px 28px", borderRadius: 100, fontWeight: 800, textDecoration: "none", fontSize: "0.95rem" }}>
              강의 보러 가기 →
            </Link>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 20,
          }}>
            {courses.map((o) => {
              const product = getProduct(o.product_id);
              const title = product?.name || o.product_name || o.product_id;
              const productType = product?.type ?? "video";
              const isPreview = o.order_id.startsWith("ADMIN_PREVIEW_");

              // 강의 콘텐츠 수 표시
              let contentInfo = "";
              if (productType === "video" && product) {
                const videoCount = 1 + (product.additionalVideos?.length ?? 0);
                const materialCount = product.materials?.length ?? 0;
                contentInfo = `📚 ${videoCount}강${materialCount > 0 ? ` · 📎 자료 ${materialCount}개` : ""}`;
              } else if (productType === "program") {
                contentInfo = "🎓 코칭 프로그램";
              } else if (productType === "document") {
                contentInfo = "📄 PDF 교재";
              }

              return (
                <Link
                  key={o.order_id}
                  href={`/my-courses/${o.product_id}`}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    background: "#fff",
                    border: isPreview ? "1px dashed #FFD700" : "1px solid #EBEBEB",
                    borderRadius: 20,
                    overflow: "hidden",
                    textDecoration: "none",
                    color: "inherit",
                    boxShadow: "0 4px 14px rgba(0,0,0,0.04)",
                    transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  }}
                  className="my-course-card"
                >
                  {/* 썸네일 */}
                  <div style={{
                    aspectRatio: "16/9",
                    background: "#1a1a1a",
                    position: "relative",
                    overflow: "hidden",
                  }}>
                    {product?.thumbnail && (
                      <img
                        src={product.thumbnail}
                        alt={title}
                        style={{
                          width: "100%", height: "100%",
                          objectFit: "cover", display: "block",
                        }}
                      />
                    )}
                    {/* 오버레이 배지 */}
                    <div style={{ position: "absolute", top: 12, right: 12 }}>
                      {isPreview ? (
                        <span style={{
                          background: "#1a1a1a", color: "#FFD700",
                          padding: "5px 10px", borderRadius: 100,
                          fontSize: "0.68rem", fontWeight: 800,
                          whiteSpace: "nowrap",
                        }}>
                          👀 미리보기
                        </span>
                      ) : (
                        <span style={{
                          background: "#2A5FFF", color: "#fff",
                          padding: "5px 10px", borderRadius: 100,
                          fontSize: "0.68rem", fontWeight: 800,
                          whiteSpace: "nowrap",
                        }}>
                          ✓ 구매 완료
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 카드 본문 */}
                  <div style={{ padding: "18px 20px", display: "flex", flexDirection: "column", flex: 1 }}>
                    <h2 style={{
                      fontSize: "1.05rem", fontWeight: 900,
                      lineHeight: 1.4, marginBottom: 8,
                      color: "#1a1a1a", wordBreak: "keep-all",
                    }}>
                      {title}
                    </h2>
                    {contentInfo && (
                      <p style={{
                        fontSize: "0.8rem", fontWeight: 700,
                        color: "#2A5FFF", marginBottom: 8,
                      }}>
                        {contentInfo}
                      </p>
                    )}
                    {product?.description && (
                      <p style={{
                        fontSize: "0.82rem", color: "#666",
                        lineHeight: 1.6, marginBottom: 14,
                        wordBreak: "keep-all",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}>
                        {product.description}
                      </p>
                    )}
                    <div style={{
                      marginTop: "auto",
                      background: "#F0F4FF",
                      color: "#2A5FFF",
                      padding: "10px 14px",
                      borderRadius: 10,
                      textAlign: "center",
                      fontSize: "0.88rem", fontWeight: 800,
                    }}>
                      강의실 입장 →
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>

      <style>{`
        .my-course-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.08);
        }
      `}</style>
    </div>
  );
}
