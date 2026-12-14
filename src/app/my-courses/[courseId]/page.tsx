import { setupIntakeForOrder } from '@/lib/setup-intake';
import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getProduct } from "@/lib/products";
import { isAdminUserId } from "@/lib/admin";
import { linkOrphanOrdersByEmail } from "@/lib/link-orders";
import CourseVideoList from "../CourseVideoList";
import ProgramCard from "../ProgramCard";
import DocumentCard from "../DocumentCard";
import CouponBadge from "./CouponBadge";
import SetupNextSteps from "./SetupNextSteps";
import MaterialsList from "./MaterialsList";
import ServiceCard from "./ServiceCard";
import { getCouponForUser, issueCouponForProduct } from "@/lib/coupons";

export const metadata = {
  title: "강의실 | EAZY",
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

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  if (courseId === 'vibe-coding-20261126-private') redirect('/live-reviews/vibe-coding-20261126');
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=/my-courses/${courseId}`);
  }

  const product = getProduct(courseId);
  if (!product) {
    notFound();
  }

  const materials = product.materials?.map(m =>
    courseId === 'reels-class' && process.env.OPENAI_API_KEY && process.env.REELS_SCRIPT_INSTRUCTIONS && m.url.includes('g-699ae58f7f8081919bbaad42e513eb19')
      ? { ...m, title: '릴스 대본 만들기', url: '/my-courses/reels-class/script', description: '강의실에서 고객 고민부터 후킹 3개와 촬영용 대본까지 만들기' }
      : m
  );

  const isAdmin = isAdminUserId(user.id);

  // 구매 확인
  const admin = createAdminClient();

  // 로그인 없이 결제한 주문을 이메일로 찾아 계정에 연결 (EAZY SETUP 등)
  await linkOrphanOrdersByEmail(admin, user.id, user.email);

  const { data: orderRow } = await admin
    .from("orders")
    .select("order_id, product_id, product_name, amount, created_at")
    .eq("user_id", user.id)
    .eq("product_id", courseId)
    .eq("status", "paid")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const purchased = !!orderRow;

  // 관리자 또는 구매자만 접근 가능
  if (!purchased && !isAdmin) {
    // 다른 회차의 신청 링크를 열어도 구매하지 않은 회차의 판매 화면으로 보내지 않는다.
    if (["banfluencer-seminar", "banfluencer-seminar-2"].includes(courseId)) {
      const otherSeminarId = courseId === "banfluencer-seminar"
        ? "banfluencer-seminar-2"
        : "banfluencer-seminar";
      const { data: otherSeminarOrder } = await admin
        .from("orders")
        .select("product_id")
        .eq("user_id", user.id)
        .eq("product_id", otherSeminarId)
        .eq("status", "paid")
        .limit(1)
        .maybeSingle();
      redirect(otherSeminarOrder ? `/my-courses/${otherSeminarId}` : "/my-courses");
    }
    // 미구매자 → 상세 페이지로 유도
    if (product.detailUrl) {
      redirect(product.detailUrl);
    }
    redirect("/my-courses");
  }

  const order: Order = orderRow ?? {
    order_id: `ADMIN_PREVIEW_${product.id}`,
    product_id: product.id,
    product_name: product.name,
    amount: product.price,
    created_at: new Date().toISOString(),
  };
  const isPreview = order.order_id.startsWith("ADMIN_PREVIEW_");
  const title = product.name;
  const productType = product.type;

  // 쿠폰 조회 · 발급 (구매자 또는 관리자 미리보기)
  let couponCode: string | null = null;
  if ((purchased || isAdmin) && courseId === "reels-class") {
    const existing = await getCouponForUser(courseId, user.id);
    if (existing?.code) {
      couponCode = existing.code;
    } else {
      // 쿠폰이 없으면 여기서 발급 (기존 구매자·관리자 대응)
      couponCode = await issueCouponForProduct(courseId, user.id);
    }
  }

  // 릴스 강의 페이지 · 힉스필드 강의 접근 권한 조회
  const higgsfieldProduct = courseId === "reels-class" ? getProduct("higgsfield-class") : null;
  let higgsfieldAccess = false;
  if (courseId === "reels-class" && (purchased || isAdmin)) {
    if (isAdmin) {
      higgsfieldAccess = true;
    } else {
      const { data: higgsfieldOrder } = await admin
        .from("orders")
        .select("order_id")
        .eq("user_id", user.id)
        .eq("product_id", "higgsfield-class")
        .eq("status", "paid")
        .limit(1)
        .maybeSingle();
      higgsfieldAccess = !!higgsfieldOrder;
    }
  }

  return (
    <div style={{ background: "#FAFAFA", minHeight: "100vh" }}>
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(17,17,17,0.95)", backdropFilter: "blur(20px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ fontSize: "1.2rem", fontWeight: 900, color: "#fff", border: "2px solid rgba(255,255,255,0.3)", padding: "4px 12px", borderRadius: 8, textDecoration: "none" }}>EAZY.</Link>
          <Link href="/my-courses" style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", textDecoration: "none" }}>← 내 강의실</Link>
        </div>
      </header>

      <main style={{ maxWidth: 880, margin: "0 auto", padding: "110px 24px 80px" }}>
        {/* 뒤로 가기 */}
        <Link href="/my-courses" style={{
          display: "inline-block", marginBottom: 20,
          fontSize: "0.85rem", color: "#666", textDecoration: "none",
          fontWeight: 700,
        }}>
          ← 내 강의실 목록으로
        </Link>

        {/* 강의 카드 (기존 구조 유지) */}
        <div style={{
          background: "#fff",
          border: isPreview ? "1px dashed #FFD700" : "1px solid #EBEBEB",
          borderRadius: 20,
          overflow: "hidden",
        }}>
          <div style={{
            padding: "20px 24px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            gap: 12, flexWrap: "wrap",
            borderBottom: "1px solid #F0F0F0",
          }}>
            <div>
              <h1 style={{ fontSize: "1.25rem", fontWeight: 900, marginBottom: 4 }}>{title}</h1>
              {product.description && (
                <p style={{ fontSize: "0.85rem", color: "#888" }}>{product.description}</p>
              )}
            </div>
            {isPreview ? (
              <span style={{ background: "#1a1a1a", color: "#FFD700", padding: "6px 12px", borderRadius: 100, fontSize: "0.78rem", fontWeight: 800, whiteSpace: "nowrap" }}>
                👀 관리자 미리보기
              </span>
            ) : (
              <span style={{ background: "#E8F0FF", color: "#2A5FFF", padding: "6px 12px", borderRadius: 100, fontSize: "0.78rem", fontWeight: 800, whiteSpace: "nowrap" }}>
                구매 완료
              </span>
            )}
          </div>

          {couponCode && <CouponBadge code={couponCode} />}

          {productType === "video" && product.videoUrl ? (
            <>
              {(() => {
                const totalCount = 1 + (product.additionalVideos?.length ?? 0);
                return (
                  <>
                    <div style={{ padding: "14px 20px 8px", background: "#FAFAFA", borderBottom: "1px solid #EBEBEB" }}>
                      <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#666", letterSpacing: "1.5px", textTransform: "uppercase" }}>
                        📚 강의 목록{totalCount > 1 ? ` · 총 ${totalCount}강` : ""}
                      </p>
                      <p style={{ fontSize: "0.78rem", color: "#888", marginTop: 4 }}>
                        강의 제목을 눌러 재생하세요
                      </p>
                    </div>
                    <CourseVideoList
                      videos={[
                        { url: product.videoUrl!, label: product.videoLabel || title, thumbnail: product.thumbnail },
                        ...(product.additionalVideos || []),
                      ]}
                      defaultThumbnail={product.thumbnail}
                      courseId={courseId}
                    />
                  </>
                );
              })()}

              {/* 강의 교재·자료 */}
              {materials && materials.length > 0 && (
                <div style={{ borderTop: "1px solid #EBEBEB", background: "#FAFAFA" }}>
                  <div style={{ padding: "14px 20px 8px" }}>
                    <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#666", letterSpacing: "1.5px", textTransform: "uppercase" }}>
                      📎 강의 교재 · 자료 · 총 {materials.length}개
                    </p>
                    <p style={{ fontSize: "0.78rem", color: "#888", marginTop: 4 }}>
                      PDF 다운로드 또는 외부 링크로 이동
                    </p>
                  </div>
                  <div style={{ background: "#fff" }}>
                    {materials.map((m, i) => (
                      <a
                        key={i}
                        href={m.url}
                        {...(m.type === "pdf" ? { download: m.filename || "" } : { target: "_blank", rel: "noopener noreferrer" })}
                        style={{
                          display: "flex", alignItems: "center", gap: 12,
                          padding: "14px 20px",
                          borderTop: "1px solid #F0F0F0",
                          textDecoration: "none", color: "#1a1a1a",
                        }}
                      >
                        <div style={{
                          minWidth: 40, height: 40, borderRadius: 10,
                          background: m.type === "pdf" ? "#FEE7EC" : "#E8F0FF",
                          color: m.type === "pdf" ? "#C0237A" : "#2A5FFF",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: "1.1rem", flexShrink: 0,
                        }}>
                          {m.type === "pdf" ? "📄" : ("emoji" in m ? m.emoji || "🔗" : "🔗")}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p style={{ fontSize: "0.72rem", fontWeight: 800, color: m.type === "pdf" ? "#C0237A" : "#2A5FFF", marginBottom: 2 }}>
                            {m.type === "pdf" ? "PDF 교재" : "외부 링크"}
                          </p>
                          <p style={{ fontSize: "0.95rem", fontWeight: 700, color: "#1a1a1a", lineHeight: 1.4, wordBreak: "keep-all" }}>
                            {m.title}
                          </p>
                          {m.description && (
                            <p style={{ fontSize: "0.8rem", color: "#666", marginTop: 4, lineHeight: 1.5, wordBreak: "keep-all" }}>
                              {m.description}
                            </p>
                          )}
                          {"size" in m && m.size && (
                            <p style={{ fontSize: "0.72rem", color: "#999", marginTop: 4 }}>
                              {m.size}
                            </p>
                          )}
                        </div>
                        <span style={{ color: "#999", fontSize: "0.85rem", fontWeight: 900, flexShrink: 0 }}>
                          {m.type === "pdf" ? "📥" : "↗"}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ padding: "14px 24px" }}>
                <div style={{ background: "#FFF8E1", border: "1px solid #FFE0A3", borderRadius: 10, padding: "12px 14px", fontSize: "0.83rem", color: "#7A5B00", lineHeight: 1.7, marginBottom: 10 }}>
                  💡 화면이 흐리거나 글씨가 안 보이면, 영상 우측 하단 <strong>설정(⚙️)</strong>에서 화질을 <strong>1080p(우수)</strong>로 바꿔주세요.
                </div>
                <div style={{ background: "#FFF1F5", border: "1px solid #FFCCD9", borderRadius: 10, padding: "12px 14px", fontSize: "0.83rem", color: "#B91C5C", lineHeight: 1.7, marginBottom: 12 }}>
                  ⚡ 빨리 보고 싶으실 땐 <strong>1.25배속</strong>으로 시청하세요! (설정 ⚙️ → Speed → 1.25×)
                </div>
                <p style={{ fontSize: "0.8rem", color: "#888" }}>
                  주문번호 {order.order_id} · {new Date(order.created_at).toLocaleDateString("ko-KR")}
                </p>
              </div>
            </>
          ) : productType === "program" ? (
            <>
              <ProgramCard thumbnail={product.thumbnail} title={title} />
              {product.id === "silhang-making" && (
                <Link href="/branding-class" style={{ display: "block", margin: "20px 24px", padding: "24px", background: "#EAF0FF", border: "1px solid #CAD5FF", borderRadius: 14, color: "#1a1a1a", textDecoration: "none" }}>
                  <p style={{ fontSize: 11, fontWeight: 800, color: "#274DFF", letterSpacing: 1.5, marginBottom: 9 }}>EAZY SETUP · BRANDING WORKSHOP</p>
                  <strong style={{ display: "block", fontSize: 20, lineHeight: 1.6 }}>우리 샵 선택 이유 만들기 ↗</strong>
                  <p style={{ fontSize: 13, color: "#52617D", lineHeight: 1.9, marginTop: 8 }}>고객 이야기부터 관리 기준, 콘텐츠와 예약 경험까지. 시작 진단과 실전 수업 6개, 노션 워크북으로 정리해요.</p>
                </Link>
              )}
              {/* 결제 화면에서 폼·예약을 못 끝낸 원장님이 여기서 이어서 할 수 있게 */}
              <SetupNextSteps
                embedFormSrc={product.id === "silhang-making" ? (isAdmin && !purchased ? product.embedFormSrc : setupIntakeForOrder(order.order_id)) : product.embedFormSrc}
                calNamespace={product.bookingCal?.namespace}
                calLink={product.bookingCal?.link}
                calLayout={product.bookingCal?.layout}
              />
              <div style={{ padding: "18px 24px" }}>
                <p style={{ fontSize: "0.8rem", color: "#888" }}>
                  주문번호 {order.order_id} · {new Date(order.created_at).toLocaleDateString("ko-KR")}
                </p>
              </div>
            </>
          ) : productType === "document" && product.fileUrl && product.fileName ? (
            <>
              <DocumentCard
                fileUrl={product.fileUrl}
                fileName={product.fileName}
                fileSize={product.fileSize}
                thumbnail={product.thumbnail}
                title={title}
                videoUrl={product.videoUrl}
              />
              {/* 낱장 자료 — 문서 상품도 전체 페이지를 볼 수 있게 */}
              {materials && materials.length > 0 && (
                <MaterialsList
                  materials={materials}
                  label="📑 전체 페이지"
                  sub="눌러서 크게 보고 저장하실 수 있어요"
                />
              )}
              <div style={{ padding: "18px 24px" }}>
                <p style={{ fontSize: "0.8rem", color: "#888" }}>
                  주문번호 {order.order_id} · {new Date(order.created_at).toLocaleDateString("ko-KR")}
                </p>
              </div>
            </>
          ) : productType === "service" ? (
            <>
              {courseId === "homepage-reels-package" ? <div style={{padding:24}}>
                <section style={{padding:20,background:"#f0f5ff",borderRadius:14,marginBottom:24}}>
                  <h2 style={{fontSize:20,fontWeight:800,marginBottom:10}}>촬영·자료 전달 가이드 PDF</h2>
                  <p style={{color:"#555",marginBottom:14}}>촬영과 자료 제출 전에 두 안내서를 먼저 확인해주세요.</p>
                  <div style={{display:"flex",flexWrap:"wrap",gap:12}}>
                    <a href="/files/homepage-reels-package/reels-shooting-guide.pdf" download="EAZY_릴스_촬영가이드.pdf" style={{color:"#2a5fff",fontWeight:700}}>릴스 촬영 가이드 다운로드 ↓</a>
                    <a href="/files/homepage-reels-package/reels-delivery-guide.pdf" download="릴스_영상_전달_방법.pdf" style={{color:"#2a5fff",fontWeight:700}}>릴스 영상 전달 방법 다운로드 ↓</a>
                  </div>
                </section>
                <h2 style={{fontSize:24,fontWeight:800,marginBottom:12}}>제작 신청서 작성</h2>
                <p style={{color:"#666",marginBottom:20}}>샵 정보와 사진·영상 자료를 제출해주세요. 확인 후 카톡으로 안내드립니다.</p>
                <a href={product.nextStepUrl} target="_blank" rel="noopener noreferrer" style={{color:"#2a5fff",fontWeight:700}}>제작 신청서 새 창으로 열기 ↗</a>
                <iframe src={product.embedFormSrc} title="홈페이지와 릴스 3편 제작 신청서" style={{width:"100%",height:1100,border:0,marginTop:20}} />
                <Link href="/my-courses/meta-ad-class" style={{display:"inline-block",padding:"14px 22px",background:"#2a5fff",color:"#fff",borderRadius:12,marginTop:20}}>제공된 메타광고 강의 보기 →</Link>
              </div> : <ServiceCard product={product} />}
              <div style={{ padding: "0 24px 18px" }}>
                <p style={{ fontSize: "0.8rem", color: "#888" }}>
                  주문번호 {order.order_id} · {new Date(order.created_at).toLocaleDateString("ko-KR")}
                </p>
              </div>
            </>
          ) : (
            <div style={{ padding: "32px 24px", textAlign: "center", color: "#888", fontSize: "0.9rem" }}>
              준비 중인 강의입니다. 카카오톡 채널로 문의해주세요.
            </div>
          )}
        </div>

        {/* 힉스필드 강의 · 릴스 강의 페이지에서만 노출 */}
        {courseId === "reels-class" && higgsfieldProduct && (
          <div style={{ marginTop: 32 }}>
            {higgsfieldAccess ? (
              // 접근 권한 있음 · 힉스필드 영상 리스트
              <div style={{ background: "#fff", border: "1px solid #EBEBEB", borderRadius: 20, overflow: "hidden" }}>
                <div style={{
                  padding: "20px 24px",
                  background: "linear-gradient(135deg, #0F1830 0%, #2A5FFF 100%)",
                  color: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  gap: 12, flexWrap: "wrap",
                }}>
                  <div>
                    <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#FFE082", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 4 }}>
                      🎁 Bonus · Bundle Access
                    </p>
                    <h2 style={{ fontSize: "1.25rem", fontWeight: 900, marginBottom: 4 }}>{higgsfieldProduct.name}</h2>
                    <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.85)" }}>
                      {higgsfieldProduct.description}
                    </p>
                  </div>
                  <span style={{ background: "#FFE082", color: "#0F1830", padding: "6px 12px", borderRadius: 100, fontSize: "0.78rem", fontWeight: 800, whiteSpace: "nowrap" }}>
                    ✓ 접근 가능
                  </span>
                </div>

                <div style={{ padding: "14px 20px 8px", background: "#FAFAFA", borderBottom: "1px solid #EBEBEB" }}>
                  <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#666", letterSpacing: "1.5px", textTransform: "uppercase" }}>
                    📚 힉스필드 강의 목록 · 총 {1 + (higgsfieldProduct.additionalVideos?.length ?? 0)}강
                  </p>
                  <p style={{ fontSize: "0.78rem", color: "#888", marginTop: 4 }}>
                    강의 제목을 눌러 재생하세요
                  </p>
                </div>

                {higgsfieldProduct.videoUrl && (
                  <CourseVideoList
                    videos={[
                      { url: higgsfieldProduct.videoUrl, label: higgsfieldProduct.videoLabel || higgsfieldProduct.name, thumbnail: higgsfieldProduct.thumbnail },
                      ...(higgsfieldProduct.additionalVideos || []),
                    ]}
                    defaultThumbnail={higgsfieldProduct.thumbnail}
                    courseId="higgsfield-class"
                  />
                )}

                {/* 피드백 잘 받는 법 — 릴스 강의 특전(1:1 피드백) 안내 */}
                {courseId === "reels-class" && (
                  <div style={{ borderTop: "1px solid #EBEBEB", background: "#FFFBEA", padding: "22px 20px" }}>
                    <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#B45309", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 10 }}>
                      💬 피드백 잘 받는 법
                    </p>
                    <p style={{ fontSize: "1rem", fontWeight: 800, color: "#1a1a1a", lineHeight: 1.6, marginBottom: 10, wordBreak: "keep-all" }}>
                      완성된 릴스보다 <span style={{ color: "#B45309" }}>대본을 먼저</span> 보내주세요.
                    </p>
                    <p style={{ fontSize: "0.9rem", color: "#666", lineHeight: 1.85, wordBreak: "keep-all" }}>
                      편집까지 끝낸 영상은 방향이 틀어져 있어도 고치기 어렵습니다.
                      촬영도 편집도 처음부터 다시 해야 하니까요.
                      <br /><br />
                      <strong style={{ color: "#1a1a1a" }}>대본은 몇 분이면 고칩니다.</strong>{" "}
                      첫 문장만 바꿔도 결과가 달라지는 경우가 많아요.
                      강의에서 배운 대로 대본을 뽑아 보내주시면 어디를 어떻게 바꿔야 할지 짚어드릴게요.
                    </p>
                    <a
                      href="http://pf.kakao.com/_yCZQn"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-block", marginTop: 16,
                        background: "#FEE500", color: "#191919",
                        padding: "12px 22px", borderRadius: 100,
                        fontSize: "0.9rem", fontWeight: 800, textDecoration: "none",
                      }}
                    >
                      💬 대본 보내고 피드백 받기
                    </a>
                  </div>
                )}

                {/* 힉스필드 · 강의 교재·자료 (부록) */}
                {higgsfieldProduct.materials && higgsfieldProduct.materials.length > 0 && (
                  <div style={{ borderTop: "1px solid #EBEBEB", background: "#FAFAFA" }}>
                    <div style={{ padding: "14px 20px 8px" }}>
                      <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#666", letterSpacing: "1.5px", textTransform: "uppercase" }}>
                        📎 힉스필드 부록 · 총 {higgsfieldProduct.materials.length}개
                      </p>
                      <p style={{ fontSize: "0.78rem", color: "#888", marginTop: 4 }}>
                        PDF 다운로드
                      </p>
                    </div>
                    <div style={{ background: "#fff" }}>
                      {higgsfieldProduct.materials.map((m, i) => (
                        <a
                          key={i}
                          href={m.url}
                          {...(m.type === "pdf" ? { download: m.filename || "" } : { target: "_blank", rel: "noopener noreferrer" })}
                          style={{
                            display: "flex", alignItems: "center", gap: 12,
                            padding: "14px 20px",
                            borderTop: "1px solid #F0F0F0",
                            textDecoration: "none", color: "#1a1a1a",
                          }}
                        >
                          <div style={{
                            minWidth: 40, height: 40, borderRadius: 10,
                            background: m.type === "pdf" ? "#FEE7EC" : "#E8F0FF",
                            color: m.type === "pdf" ? "#C0237A" : "#2A5FFF",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: "1.1rem", flexShrink: 0,
                          }}>
                            {m.type === "pdf" ? "📄" : ("emoji" in m ? m.emoji || "🔗" : "🔗")}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <p style={{ fontSize: "0.72rem", fontWeight: 800, color: m.type === "pdf" ? "#C0237A" : "#2A5FFF", marginBottom: 2 }}>
                              {m.type === "pdf" ? "PDF 부록" : "외부 링크"}
                            </p>
                            <p style={{ fontSize: "0.95rem", fontWeight: 700, color: "#1a1a1a", lineHeight: 1.4, wordBreak: "keep-all" }}>
                              {m.title}
                            </p>
                            {m.description && (
                              <p style={{ fontSize: "0.8rem", color: "#666", marginTop: 4, lineHeight: 1.5, wordBreak: "keep-all" }}>
                                {m.description}
                              </p>
                            )}
                            {"size" in m && m.size && (
                              <p style={{ fontSize: "0.72rem", color: "#999", marginTop: 4 }}>
                                {m.size}
                              </p>
                            )}
                          </div>
                          <span style={{ color: "#999", fontSize: "0.85rem", fontWeight: 900, flexShrink: 0 }}>
                            {m.type === "pdf" ? "📥" : "↗"}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // 접근 권한 없음 · 결제 CTA
              <Link
                href="/products/higgsfield-class"
                style={{
                  display: "block",
                  background: "linear-gradient(135deg, #0F1830 0%, #2A5FFF 100%)",
                  color: "#fff",
                  borderRadius: 20,
                  padding: "26px 26px",
                  textDecoration: "none",
                  boxShadow: "0 12px 30px rgba(15,24,48,0.25)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
                  <span style={{
                    background: "#FFE082", color: "#0F1830",
                    padding: "5px 12px", borderRadius: 100,
                    fontSize: "0.7rem", fontWeight: 900, letterSpacing: "1.5px",
                  }}>
                    🎁 NEW · 힉스필드 강의
                  </span>
                  <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "#FFE082" }}>
                    64,900원 · 부가세 포함
                  </span>
                </div>
                <h2 style={{ fontSize: "clamp(1.15rem, 3.5vw, 1.4rem)", fontWeight: 900, lineHeight: 1.4, marginBottom: 8, wordBreak: "keep-all" }}>
                  사진 한 장으로 릴스 영상 만드는<br />
                  <span style={{ color: "#FFE082" }}>힉스필드 AI 활용법 · 4강</span>
                </h2>
                <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.85)", lineHeight: 1.75, marginBottom: 16, wordBreak: "keep-all" }}>
                  모델 없이, 촬영 없이 · 시술 사진 한 장이면 끝.<br />
                  릴스 강의 원장님만 특가로 추가로 소장하실 수 있어요.
                </p>
                <div style={{
                  display: "inline-block",
                  background: "#FFE082", color: "#0F1830",
                  padding: "10px 18px", borderRadius: 100,
                  fontSize: "0.85rem", fontWeight: 900,
                }}>
                  힉스필드 강의 자세히 보기 →
                </div>
              </Link>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
