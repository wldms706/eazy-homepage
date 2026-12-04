"use client";

import { useState } from "react";
import TrackedVideo from "./TrackedVideo";

type Video = { url: string; label: string; thumbnail?: string };

export default function CourseVideoList({
  videos,
  defaultThumbnail,
  courseId,
}: {
  videos: Video[];
  defaultThumbnail: string;
  courseId?: string;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div>
      {videos.map((v, i) => {
        const isOpen = openIdx === i;
        // "1강 · 우리가 알던 릴스..." 에서 "1강 · " 부분과 제목 분리
        const match = v.label.match(/^(\d+강)\s*·\s*(.+)$/);
        const numLabel = match?.[1] || `${i + 1}강`;
        const titleText = match?.[2] || v.label;

        return (
          <div key={i} style={{ borderTop: i > 0 ? "1px solid #F0F0F0" : "none" }}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : i)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 20px",
                background: isOpen ? "#F0F4FF" : "#fff",
                border: "none",
                cursor: "pointer",
                fontFamily: "inherit",
                textAlign: "left",
                transition: "background 0.15s",
              }}
            >
              {/* 미니 썸네일 */}
              <div style={{
                width: 76,
                height: 44,
                background: "#000",
                borderRadius: 6,
                overflow: "hidden",
                position: "relative",
                flexShrink: 0,
              }}>
                <img
                  src={v.thumbnail || defaultThumbnail}
                  alt=""
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    opacity: 0.9,
                  }}
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
                <div style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <span style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.95)",
                    color: "#2A5FFF",
                    fontSize: "0.65rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    paddingLeft: 2,
                    fontWeight: 900,
                  }}>▶</span>
                </div>
              </div>

              {/* 제목 */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontSize: "0.72rem",
                  fontWeight: 800,
                  color: "#2A5FFF",
                  marginBottom: 2,
                }}>
                  {numLabel}
                </p>
                <p style={{
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: "#1a1a1a",
                  lineHeight: 1.4,
                  wordBreak: "keep-all",
                }}>
                  {titleText}
                </p>
              </div>

              {/* 화살표 */}
              <span style={{
                color: "#666",
                fontSize: "0.9rem",
                fontWeight: 900,
                transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                transition: "transform 0.2s",
                flexShrink: 0,
              }}>
                ▶
              </span>
            </button>

            {/* 확장된 영상 */}
            {isOpen && (
              <div style={{
                aspectRatio: "16/9",
                background: "#000",
                position: "relative",
              }}>
                <TrackedVideo url={v.url} label={v.label} courseId={courseId} />
                {/* 드라이브 새탭/다운로드 버튼 가림막 */}
                <div style={{ position: "absolute", top: 0, right: 0, width: 90, height: 56 }} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
