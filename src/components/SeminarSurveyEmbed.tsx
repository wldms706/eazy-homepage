"use client";

import Script from "next/script";
import { SEMINAR_SURVEY_EMBED, SEMINAR_SURVEY_URL } from "@/lib/seminar-survey";

export default function SeminarSurveyEmbed({ src = SEMINAR_SURVEY_EMBED, url = SEMINAR_SURVEY_URL, title = "반영구 대전환 세미나 사전 설문" }: { src?: string; url?: string; title?: string }) {
  return (
    <div style={{ background: "#fff", color: "#222", borderRadius: 16, padding: "20px 0" }}>
      <iframe
        src={src}
        title={title}
        width="100%"
        height="1100"
        style={{ border: 0, display: "block", width: "100%" }}
      />
      <Script src="https://tally.so/widgets/embed.js" strategy="afterInteractive"
        onReady={() => {
          (window as Window & { Tally?: { loadEmbeds: () => void } }).Tally?.loadEmbeds();
        }}
      />
      <p style={{ fontSize: 13, textAlign: "center", marginTop: 16, color: "#666" }}>
        폼이 잘 보이지 않으면 <a href={url} target="_blank" rel="noopener noreferrer" style={{ color: "#765b0e", textDecoration: "underline" }}>새 창에서 작성하기</a>
      </p>
    </div>
  );
}
