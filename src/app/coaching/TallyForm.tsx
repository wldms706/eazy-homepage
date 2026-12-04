"use client";

import { useEffect } from "react";

// 탈리 스탠다드 임베드
// src를 직접 넣는다 — data-tally-src 방식은 embed.js가 화면에 들어올 때까지 폼을 안 띄우는 경우가 있어
// 페이지 아래쪽에 있는 이 폼이 빈 칸으로 보일 수 있음. embed.js는 높이 자동조절(dynamicHeight)용으로만 로드.
const EMBED_SRC =
  "https://tally.so/embed/0Qq5D6?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";
const SCRIPT_SRC = "https://tally.so/widgets/embed.js";

// 탈리 풀페이지 주소 (임베드가 안 뜨는 브라우저용 대체 링크)
export const TALLY_PAGE_URL = "https://tally.so/r/0Qq5D6";

export default function TallyForm() {
  useEffect(() => {
    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <iframe
      src={EMBED_SRC}
      title="EAZY SETUP 신청서"
      width="100%"
      height="900"
      style={{
        border: 0,
        display: "block",
        width: "100%",
        // 자동 높이가 실패해도 폼을 쓸 수 있게 최소 높이 확보
        minHeight: 700,
        background: "transparent",
      }}
    />
  );
}
