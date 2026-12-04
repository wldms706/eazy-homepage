"use client";

import { useEffect } from "react";
import Cal from "@calcom/embed-react";

// 강의실 안에서 다시 볼 수 있는 진행 단계 (폼 작성 · 미팅 예약)
//
// 결제 완료 화면에서 폼을 안 쓰고 창을 닫아버린 원장님이,
// 나중에 강의실에 들어와서 이어서 할 수 있도록 같은 두 단계를 넣어둔다.
export default function SetupNextSteps({
  embedFormSrc,
  calNamespace,
  calLink,
  calLayout = "month_view",
}: {
  embedFormSrc?: string;
  calNamespace?: string;
  calLink?: string;
  calLayout?: "month_view" | "week_view";
}) {
  useEffect(() => {
    if (!embedFormSrc) return;
    const SRC = "https://tally.so/widgets/embed.js";
    if (document.querySelector(`script[src="${SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = SRC;
    script.async = true;
    document.body.appendChild(script);
  }, [embedFormSrc]);

  if (!embedFormSrc && !calLink) return null;

  const stepCount = [embedFormSrc, calLink].filter(Boolean).length;

  return (
    <div style={{ borderTop: "1px solid #EBEBEB", background: "#FAFAFA", padding: "24px 20px 28px" }}>
      <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#2A5FFF", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: 6 }}>
        ⚡ 진행 준비 · {stepCount}단계
      </p>
      <p style={{ fontSize: "0.88rem", color: "#666", lineHeight: 1.7, marginBottom: 20, wordBreak: "keep-all" }}>
        아직 작성하지 않으셨다면 여기서 이어서 하실 수 있어요. 두 가지가 모두 끝나야 세팅이 시작됩니다.
      </p>

      {embedFormSrc && (
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <span style={{
              background: "#2A5FFF", color: "#fff",
              width: 24, height: 24, borderRadius: "50%",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: "0.78rem", flexShrink: 0,
            }}>1</span>
            <p style={{ fontSize: "0.95rem", fontWeight: 800, color: "#1a1a1a" }}>진행 정보 작성</p>
          </div>
          <div style={{ background: "#fff", border: "1px solid #EBEBEB", borderRadius: 12, padding: "8px 10px", overflow: "hidden" }}>
            <iframe
              src={embedFormSrc}
              title="진행 정보 작성"
              width="100%"
              height="900"
              style={{ border: 0, display: "block", width: "100%", minHeight: 700, background: "transparent" }}
            />
          </div>
        </div>
      )}

      {calLink && (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <span style={{
              background: "#2A5FFF", color: "#fff",
              width: 24, height: 24, borderRadius: "50%",
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: "0.78rem", flexShrink: 0,
            }}>{embedFormSrc ? 2 : 1}</span>
            <p style={{ fontSize: "0.95rem", fontWeight: 800, color: "#1a1a1a" }}>기획 1:1 미팅 예약</p>
          </div>
          <p style={{ fontSize: "0.83rem", color: "#888", lineHeight: 1.7, marginBottom: 10 }}>
            편하신 날짜·시간을 선택하시면 이메일로 Zoom 링크가 발송돼요.
          </p>
          <a href={`https://cal.com/${calLink}`} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-block", color: "#2A5FFF", fontWeight: 700, fontSize: "0.83rem", marginBottom: 14 }}>
            예약 페이지 새 창으로 열기 ↗
          </a>
          <div style={{ background: "#fff", border: "1px solid #EBEBEB", borderRadius: 12, padding: "8px 10px", overflow: "hidden" }}>
            <Cal
              calOrigin="https://app.cal.com"
              embedJsUrl="https://app.cal.com/embed/embed.js"
              namespace={calNamespace}
              calLink={calLink}
              config={{ layout: calLayout, useSlotsViewOnSmallScreen: "true" }}
              style={{ width: "100%", height: "100%", overflow: "scroll", minHeight: 560 }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
