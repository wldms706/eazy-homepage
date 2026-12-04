import type { Metadata } from "next";
import Link from "next/link";
import { getForSaleProducts, Product } from "@/lib/products";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "유료 전자강의 | EAZY",
  description: "뷰티샵 원장님을 위한 실전 마케팅 전자강의 — 언제 어디서나 다시 보기",
  alternates: { canonical: "https://www.jjeen-eazy.com/courses" },
  openGraph: {
    title: "EAZY 유료 전자강의",
    description: "뷰티샵 원장님을 위한 실전 마케팅 영상 강의",
    images: ["https://www.jjeen-eazy.com/about-hero.png"],
    type: "website",
  },
};

type Category = {
  key: string;
  emoji: string;
  label: string;
  sub: string;
  color: string;
  filter: (p: Product) => boolean;
};

const CATEGORIES: Category[] = [
  {
    key: 'pre-consult-kr',
    emoji: '📄',
    label: '뷰티샵 사전상담지',
    sub: '컴플레인 줄이고 단가 올리는 상담 시스템',
    color: '#E97047',
    filter: (p) => p.id === 'pre-consult-guide',
  },
  {
    key: 'video',
    emoji: '📺',
    label: '영상 강의',
    sub: '한 번 결제로 언제든 다시 보는 영상',
    color: '#2A5FFF',
    filter: (p) => p.type === 'video',
  },
  {
    key: 'pre-consult-global',
    emoji: '🌍',
    label: 'Pre-Consultation Guide (Global)',
    sub: '해외 뷰티샵을 위한 고객 신뢰를 만드는 상담 프로세스 (EN · JP · DE)',
    color: '#1F8A4D',
    filter: (p) => p.id.startsWith('pre-consult-guide-'),
  },
  {
    key: 'program',
    emoji: '🎓',
    label: '코칭 프로그램',
    sub: '12주 매출 구조 완성 패키지',
    color: '#7A5BFF',
    filter: (p) => p.type === 'program',
  },
];

export default function CoursesPage() {
  const products = getForSaleProducts();
  // 카테고리별로 분배 (각 상품은 가장 먼저 매칭되는 카테고리에만)
  const categorized: { category: Category; items: Product[] }[] = [];
  const assigned = new Set<string>();
  for (const cat of CATEGORIES) {
    const items = products.filter((p) => !assigned.has(p.id) && cat.filter(p));
    items.forEach((p) => assigned.add(p.id));
    if (items.length > 0) categorized.push({ category: cat, items });
  }

  return (
    <div style={{ background: "#fff", minHeight: "100vh" }}>
      <SiteHeader />

      {/* Hero */}
      <section style={{ background: "#111", color: "#fff", padding: "140px 24px 80px", textAlign: "center" }}>
        <p style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.4)", marginBottom: 16, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600 }}>
          Paid Resources
        </p>
        <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 900, marginBottom: 16, wordBreak: "keep-all" }}>
          유료 강의 · 자료
        </h1>
        <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.8, wordBreak: "keep-all", maxWidth: 600, margin: "0 auto" }}>
          뷰티샵 원장님을 위한 실전 마케팅 자료.<br />
          한 번 결제로 평생 소장하세요.
        </p>

        {/* 카테고리 빠른 이동 칩 */}
        {categorized.length > 1 && (
          <div style={{ marginTop: 32, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
            {categorized.map(({ category, items }) => (
              <a
                key={category.key}
                href={`#cat-${category.key}`}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff',
                  padding: '8px 16px', borderRadius: 100,
                  fontSize: '0.85rem', fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                {category.emoji} {category.label}
                <span style={{ opacity: 0.6, fontSize: '0.75rem' }}>{items.length}</span>
              </a>
            ))}
          </div>
        )}
      </section>

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 24px 100px" }}>
        {categorized.length === 0 ? (
          <div style={{ background: "#FAFAFA", borderRadius: 20, padding: "56px 24px", textAlign: "center" }}>
            <p style={{ fontSize: "1rem", color: "#888" }}>준비 중인 강의가 곧 공개됩니다.</p>
          </div>
        ) : (
          categorized.map(({ category, items }) => (
            <section
              key={category.key}
              id={`cat-${category.key}`}
              style={{ marginBottom: 64, scrollMarginTop: 80 }}
            >
              {/* 카테고리 헤더 */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                gap: 16, marginBottom: 24, paddingBottom: 16,
                borderBottom: `2px solid ${category.color}`,
              }}>
                <div>
                  <p style={{
                    fontSize: '0.72rem', fontWeight: 800,
                    color: category.color, letterSpacing: '2px',
                    marginBottom: 4, textTransform: 'uppercase',
                  }}>
                    {category.emoji} CATEGORY
                  </p>
                  <h2 style={{
                    fontSize: 'clamp(1.3rem, 3vw, 1.6rem)',
                    fontWeight: 900, color: '#1a1a1a',
                    lineHeight: 1.3,
                  }}>
                    {category.label}
                  </h2>
                  <p style={{ fontSize: '0.88rem', color: '#666', marginTop: 4 }}>{category.sub}</p>
                </div>
                <span style={{
                  background: category.color, color: '#fff',
                  padding: '6px 14px', borderRadius: 100,
                  fontSize: '0.8rem', fontWeight: 800, whiteSpace: 'nowrap',
                }}>
                  {items.length}개
                </span>
              </div>

              {/* 상품 그리드 */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: 20,
              }}>
                {items.map((p) => {
                  const isProgram = p.type === "program";
                  const isDocument = p.type === "document";
                  const effectivePrice = p.launchPrice && p.launchLimit ? p.launchPrice : p.price;
                  const hasLaunch = !!(p.launchPrice && p.launchLimit);
                  return (
                    <Link
                      key={p.id}
                      href={p.detailUrl || "#"}
                      style={{
                        display: "flex", flexDirection: "column",
                        background: "#fff", border: "1px solid #EBEBEB",
                        borderRadius: 16, overflow: "hidden",
                        textDecoration: "none", color: "inherit",
                        transition: "transform 0.2s, box-shadow 0.2s",
                      }}
                    >
                      <div style={{ aspectRatio: "16/10", background: "#000", position: "relative", overflow: "hidden" }}>
                        <img
                          src={p.thumbnail}
                          alt={p.name}
                          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.92 }}
                        />
                        {p.badge && (
                          <span style={{
                            position: "absolute", top: 12, left: 12,
                            background: "#1a1a1a", color: "#fff",
                            padding: "5px 12px", borderRadius: 100,
                            fontSize: "0.7rem", fontWeight: 800, letterSpacing: 1,
                          }}>
                            {p.badge}
                          </span>
                        )}
                      </div>

                      <div style={{ padding: "20px 22px", display: "flex", flexDirection: "column", flex: 1, gap: 10 }}>
                        <div>
                          <p style={{
                            fontSize: "0.68rem", fontWeight: 800,
                            color: isProgram ? "#1F8A4D" : isDocument ? "#E97047" : "#2A5FFF",
                            letterSpacing: 1.5, textTransform: "uppercase",
                            marginBottom: 6,
                          }}>
                            {isProgram ? "🎓 Coaching" : isDocument ? "📄 Document" : "📺 Video"}
                          </p>
                          <h3 style={{ fontSize: "1.05rem", fontWeight: 900, lineHeight: 1.5, marginBottom: 6, color: "#1a1a1a", wordBreak: 'keep-all' }}>
                            {p.name}
                          </h3>
                          {p.description && (
                            <p style={{ fontSize: "0.85rem", color: "#666", lineHeight: 1.65, wordBreak: "keep-all", display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                              {p.description}
                            </p>
                          )}
                        </div>

                        <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px solid #F0F0F0", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                          <div>
                            {hasLaunch && (
                              <p style={{ fontSize: '0.7rem', color: '#999', textDecoration: 'line-through', marginBottom: 2 }}>
                                {p.price.toLocaleString()}원
                              </p>
                            )}
                            <span style={{ fontSize: "1.05rem", fontWeight: 900, color: "#1a1a1a" }}>
                              {effectivePrice.toLocaleString()}원
                              {hasLaunch && <span style={{ fontSize: '0.7rem', color: '#FF4444', marginLeft: 4, fontWeight: 800 }}>🔥</span>}
                            </span>
                          </div>
                          <span style={{
                            fontSize: "0.8rem", fontWeight: 800,
                            color: "#2A5FFF",
                          }}>
                            자세히 →
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))
        )}

        {/* 무료 자료 안내 */}
        <div style={{ marginTop: 40, textAlign: "center", padding: "32px 24px", background: "#FAFAFA", borderRadius: 16 }}>
          <p style={{ fontSize: "0.95rem", color: "#666", marginBottom: 12 }}>
            무료 자료(GPT, 시술동의서, 진단도구)는 별도 페이지에서 확인하실 수 있어요.
          </p>
          <Link href="/resources" style={{
            display: "inline-block", padding: "12px 24px",
            background: "#fff", border: "1px solid #1a1a1a", color: "#1a1a1a",
            borderRadius: 100, fontWeight: 700, textDecoration: "none",
            fontSize: "0.9rem",
          }}>
            🎁 무료 자료 보러 가기 →
          </Link>
        </div>
      </main>
    </div>
  );
}
