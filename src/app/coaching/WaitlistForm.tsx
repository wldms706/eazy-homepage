"use client";

import { useEffect } from "react";

// 2027년 1월 참여 의사를 받는 사전 신청서. 결제 후 기획폼과 별개입니다.
const EMBED_SRC =
  "https://tally.so/embed/7Xx0PZ?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";
const SCRIPT_SRC = "https://tally.so/widgets/embed.js";

export const WAITLIST_PAGE_URL = "https://tally.so/r/7Xx0PZ";

export default function WaitlistForm({ formId = "7Xx0PZ", title = "2027년 1월 이지셋업 사전 신청서" }: { formId?: string; title?: string }) {
  useEffect(() => {
    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <iframe
      src={formId === "7Xx0PZ" ? EMBED_SRC : `https://tally.so/embed/${formId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`}
      title={title}
      width="100%"
      height="1900"
      style={{
        border: 0,
        display: "block",
        width: "100%",
        // 자동 높이가 실패해도 작성은 가능하게 최소 높이 확보
        minHeight: 700,
        background: "transparent",
      }}
    />
  );
}
