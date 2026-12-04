"use client";

import { useState } from "react";

export default function CourseVideoCard({
  videoUrl,
  thumbnail,
  title,
}: {
  videoUrl: string;
  thumbnail: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <div style={{ aspectRatio: "16/9", background: "#000", position: "relative" }}>
        <iframe
          src={videoUrl}
          style={{ width: "100%", height: "100%", border: "none" }}
          allow="autoplay"
          allowFullScreen
        />
        {/* 드라이브 '새 탭/다운로드' 버튼 가림막 */}
        <div style={{ position: "absolute", top: 0, right: 0, width: 90, height: 56 }} />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      style={{
        display: "block", width: "100%", padding: 0, border: "none",
        background: "#000", cursor: "pointer", position: "relative",
        aspectRatio: "16/9", overflow: "hidden",
      }}
      aria-label={`${title} 시청하기`}
    >
      <img
        src={thumbnail}
        alt={title}
        style={{
          width: "100%", height: "100%", objectFit: "cover",
          display: "block", opacity: 0.85,
        }}
        onError={(e) => {
          // 썸네일 로드 실패 시 검정 배경 유지
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
      {/* 어두운 오버레이 + 시청 버튼 */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.5) 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexDirection: "column", gap: 14,
      }}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%",
          background: "rgba(255,255,255,0.95)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#2A5FFF", fontSize: "1.8rem",
          boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
          paddingLeft: 6,
        }}>
          ▶
        </div>
        <span style={{
          color: "#fff", fontSize: "0.95rem", fontWeight: 800,
          letterSpacing: "1px",
          background: "rgba(0,0,0,0.5)", padding: "8px 20px", borderRadius: 100,
        }}>
          시청하기
        </span>
      </div>
    </button>
  );
}
