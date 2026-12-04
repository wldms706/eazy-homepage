import type { Product } from "@/lib/products";

// 상품에 딸린 자료 목록 (PDF 교재 · 외부 링크 · 상담지 낱장 등)
//
// 원래 이 목록은 영상 강의 화면에만 있었다. 그래서 입술 사전상담지처럼
// type='document' 인 상품은 대표 이미지 한 장만 보이고 나머지 페이지가 묻혔다.
// 문서 상품에서도 쓸 수 있게 분리해둔 컴포넌트.
export default function MaterialsList({
  materials,
  label = "📎 강의 교재 · 자료",
  sub = "PDF 다운로드 또는 외부 링크로 이동",
}: {
  materials: NonNullable<Product["materials"]>;
  label?: string;
  sub?: string;
}) {
  if (!materials || materials.length === 0) return null;

  return (
    <div style={{ borderTop: "1px solid #EBEBEB", background: "#FAFAFA" }}>
      <div style={{ padding: "14px 20px 8px" }}>
        <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#666", letterSpacing: "1.5px", textTransform: "uppercase" }}>
          {label} · 총 {materials.length}개
        </p>
        <p style={{ fontSize: "0.78rem", color: "#888", marginTop: 4 }}>{sub}</p>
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
              <p style={{ fontSize: "0.95rem", fontWeight: 700, color: "#1a1a1a", lineHeight: 1.4, wordBreak: "keep-all" }}>
                {m.title}
              </p>
              {m.description && (
                <p style={{ fontSize: "0.8rem", color: "#666", marginTop: 4, lineHeight: 1.5, wordBreak: "keep-all" }}>
                  {m.description}
                </p>
              )}
              {"size" in m && m.size && (
                <p style={{ fontSize: "0.72rem", color: "#999", marginTop: 4 }}>{m.size}</p>
              )}
            </div>
            <span style={{ color: "#999", fontSize: "0.85rem", fontWeight: 900, flexShrink: 0 }}>
              {m.type === "pdf" ? "📥" : "↗"}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
