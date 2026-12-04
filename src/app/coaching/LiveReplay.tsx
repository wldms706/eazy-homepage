"use client";

import { useState } from "react";

const VIDEO_ID = "xMHLQgRvKLg";

// 라이브 타임라인 — 누르면 그 지점부터 바로 재생된다
const CHAPTERS = [
  { t: "00:00", sec: 0, title: "방송 시작 및 인삿말" },
  { t: "18:00", sec: 1080, title: "월 매출 구조 개편 사례 및 라이브 대상", key: true },
  { t: "19:25", sec: 1165, title: "매출을 만드는 진짜 '열심히'의 기준과 브랜딩 방향성" },
  { t: "24:38", sec: 1478, title: "고객 전환 구조 (광고 → 검색 → 신뢰 → 문의·예약)" },
  { t: "31:30", sec: 1890, title: "EAZY SETUP 세부 안내", key: true },
  { t: "43:46", sec: 2626, title: "역할 분담 및 필수 조건" },
  { t: "53:15", sec: 3195, title: "Q&A 및 신청 FAQ" },
];

export default function LiveReplay() {
  // 기본 시작 지점 = 18분 (핵심 시작)
  const [startSec, setStartSec] = useState(1080);
  const [autoplay, setAutoplay] = useState(false);

  const play = (sec: number) => {
    setStartSec(sec);
    setAutoplay(true);
  };

  const src =
    `https://www.youtube.com/embed/${VIDEO_ID}` +
    `?start=${startSec}&rel=0${autoplay ? "&autoplay=1" : ""}`;

  return (
    <>
      <div style={{
        position: "relative", width: "100%", paddingTop: "56.25%",
        borderRadius: "16px", overflow: "hidden", background: "#000",
      }}>
        <iframe
          key={`${startSec}-${autoplay}`}
          src={src}
          title="EAZY SETUP 무료 라이브 다시보기"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
        />
      </div>

      {/* 타임라인 */}
      <div style={{ marginTop: "20px" }}>
        <p style={{
          fontSize: "0.75rem", fontWeight: 800, color: "rgba(255,255,255,0.4)",
          letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "12px",
        }}>
          Timeline · 눌러서 바로 보기
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {CHAPTERS.map((c) => {
            const active = c.sec === startSec;
            return (
              <button
                key={c.sec}
                type="button"
                onClick={() => play(c.sec)}
                style={{
                  display: "flex", alignItems: "flex-start", gap: "14px",
                  width: "100%", textAlign: "left",
                  background: active ? "rgba(91,130,255,0.16)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${active ? "rgba(91,130,255,0.5)" : "rgba(255,255,255,0.07)"}`,
                  borderRadius: "12px",
                  padding: "14px 16px",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  transition: "background 0.15s, border-color 0.15s",
                }}
              >
                <span style={{
                  fontSize: "0.85rem", fontWeight: 900,
                  color: active ? "#8FAEFF" : "rgba(255,255,255,0.5)",
                  minWidth: "44px", flexShrink: 0,
                  fontVariantNumeric: "tabular-nums",
                }}>
                  {c.t}
                </span>
                <span style={{
                  flex: 1, minWidth: 0,
                  fontSize: "0.92rem", lineHeight: 1.6,
                  fontWeight: active ? 800 : 600,
                  color: active ? "#fff" : "rgba(255,255,255,0.75)",
                  wordBreak: "keep-all",
                }}>
                  {c.title}
                  {c.key && (
                    <span style={{
                      display: "inline-block", marginLeft: "8px",
                      fontSize: "0.68rem", fontWeight: 800,
                      background: "rgba(255,224,130,0.16)", color: "#FFE082",
                      padding: "2px 8px", borderRadius: "100px",
                      verticalAlign: "middle",
                    }}>
                      핵심
                    </span>
                  )}
                </span>
                <span style={{
                  color: active ? "#8FAEFF" : "rgba(255,255,255,0.25)",
                  fontSize: "0.8rem", flexShrink: 0, marginTop: "2px",
                }}>
                  ▶
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
