import Link from "next/link";
import SeminarSurveyEmbed from "@/components/SeminarSurveyEmbed";
import type { Product } from "@/lib/products";

// 서비스 상품(1:1 클래스 · 홈페이지 제작 등)의 강의실 화면
//
// 원래는 영상·문서가 없는 상품이라 "준비 중인 강의입니다"만 떴다.
// 결제한 원장님이 여기서 진행 단계(폼 · 예약)를 다시 찾고,
// 1:1 클래스는 수업 후 후기까지 남길 수 있게 한다.
const REVIEW_URL: Record<string, string> = {
  "consulting-1on1": "/products/consulting/write-review",
};

export default function ServiceCard({ product }: { product: Product }) {
  const reviewUrl = REVIEW_URL[product.id];
  const bookingUrl = product.bookingCal
    ? `https://cal.com/${product.bookingCal.link}`
    : product.bookingUrl;

  const row = {
    display: "flex", alignItems: "center", gap: 14,
    padding: "18px 20px", borderTop: "1px solid #F0F0F0",
    textDecoration: "none", color: "#1a1a1a",
  } as const;
  const icon = {
    minWidth: 40, height: 40, borderRadius: 10,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: "1.1rem", flexShrink: 0,
  } as const;

  return (
    <div style={{ background: "#fff" }}>
      <div style={{ padding: "18px 20px 10px", background: "#FAFAFA", borderBottom: "1px solid #EBEBEB" }}>
        <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#666", letterSpacing: "1.5px", textTransform: "uppercase" }}>
          ⚡ 진행 안내
        </p>
        <p style={{ fontSize: "0.82rem", color: "#888", marginTop: 4, lineHeight: 1.6 }}>
          아직 안 하신 단계가 있다면 여기서 이어서 하실 수 있어요.
        </p>
      </div>

      {["banfluencer-seminar", "banfluencer-seminar-2"].includes(product.id) && (
        <div style={{ padding: "20px 12px" }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, padding: "0 8px" }}>{product.nextStepLabel || "세미나 사전 설문"}</h2>
          <SeminarSurveyEmbed src={product.embedFormSrc} url={product.nextStepUrl} title={product.nextStepLabel} />
        </div>
      )}

      {product.nextStepUrl && !["banfluencer-seminar", "banfluencer-seminar-2"].includes(product.id) && (
        <a href={product.nextStepUrl} target="_blank" rel="noopener noreferrer" style={row}>
          <span style={{ ...icon, background: "#E8F0FF" }}>📝</span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: "block", fontSize: "0.95rem", fontWeight: 700 }}>
              {product.nextStepLabel?.replace(/ ?하러 가기$/, "") || "사전 질문지 작성"}
            </span>
            {product.nextStepDesc && (
              <span style={{ display: "block", fontSize: "0.8rem", color: "#888", marginTop: 3, lineHeight: 1.5, wordBreak: "keep-all" }}>
                {product.nextStepDesc}
              </span>
            )}
          </span>
          <span style={{ color: "#999", fontWeight: 900, flexShrink: 0 }}>↗</span>
        </a>
      )}

      {bookingUrl && (
        <a href={bookingUrl} target="_blank" rel="noopener noreferrer" style={row}>
          <span style={{ ...icon, background: "#E8F0FF" }}>📅</span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: "block", fontSize: "0.95rem", fontWeight: 700 }}>
              {product.bookingLabel?.replace(/ ?하러 가기$/, "") || "일정 예약"}
            </span>
            <span style={{ display: "block", fontSize: "0.8rem", color: "#888", marginTop: 3 }}>
              편하신 날짜·시간을 선택하시면 이메일로 Zoom 링크가 발송돼요.
            </span>
          </span>
          <span style={{ color: "#999", fontWeight: 900, flexShrink: 0 }}>↗</span>
        </a>
      )}

      {reviewUrl && (
        <Link href={reviewUrl} style={{ ...row, background: "#FFFBEA" }}>
          <span style={{ ...icon, background: "#FFF1C2" }}>✍️</span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: "block", fontSize: "0.95rem", fontWeight: 800 }}>수업 후기 남기기</span>
            <span style={{ display: "block", fontSize: "0.8rem", color: "#888", marginTop: 3, lineHeight: 1.5, wordBreak: "keep-all" }}>
              수업이 도움이 되셨다면 다음 원장님을 위해 한 줄 남겨주세요. 이름은 첫 글자만 보여요.
            </span>
          </span>
          <span style={{ color: "#999", fontWeight: 900, flexShrink: 0 }}>→</span>
        </Link>
      )}

      <div style={{ padding: "16px 20px", borderTop: "1px solid #F0F0F0" }}>
        <a href="http://pf.kakao.com/_yCZQn" target="_blank" rel="noopener noreferrer"
          style={{ fontSize: "0.82rem", color: "#888", textDecoration: "underline" }}>
          궁금한 점은 카카오톡 채널로 문의해주세요
        </a>
      </div>
    </div>
  );
}
