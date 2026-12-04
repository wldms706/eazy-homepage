"use client";

import { useState } from "react";

const NOTION_URL = "https://resisted-avatar-6bf.notion.site/ebd/85bd7e34f7a147c9842ba87b69fc7418";

export default function ColumnsIframe() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div style={{ position: "relative", width: "100%", minHeight: "calc(100vh - 200px)" }}>
      {/* 로딩 스켈레톤 */}
      {!loaded && (
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          gap: 24, padding: "60px 24px",
          background: "#FAFAFA",
        }}>
          {/* 스피너 */}
          <div style={{
            width: 48, height: 48,
            border: "4px solid #E8F0FF",
            borderTopColor: "#2A5FFF",
            borderRadius: "50%",
            animation: "columnsSpinnerRotate 0.9s linear infinite",
          }} />
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "1rem", fontWeight: 800, color: "#1a1a1a", marginBottom: 6 }}>
              칼럼을 불러오고 있어요
            </p>
            <p style={{ fontSize: "0.85rem", color: "#888", lineHeight: 1.7 }}>
              노션에서 최신 글을 가져오는 중입니다.<br />
              잠시만 기다려주세요!
            </p>
          </div>

          {/* 스켈레톤 카드들 */}
          <div style={{ width: "100%", maxWidth: 720, display: "flex", flexDirection: "column", gap: 14, marginTop: 12 }}>
            {[1, 2, 3].map((i) => (
              <div key={i} style={{
                background: "#fff", border: "1px solid #EBEBEB",
                borderRadius: 14, padding: 20,
              }}>
                <div style={{
                  height: 16, width: "40%",
                  background: "linear-gradient(90deg, #EFEFEF, #F8F8F8, #EFEFEF)",
                  backgroundSize: "200% 100%",
                  borderRadius: 4,
                  animation: "columnsSkeletonShimmer 1.4s ease-in-out infinite",
                  marginBottom: 12,
                }} />
                <div style={{
                  height: 12, width: "85%",
                  background: "linear-gradient(90deg, #EFEFEF, #F8F8F8, #EFEFEF)",
                  backgroundSize: "200% 100%",
                  borderRadius: 4,
                  animation: "columnsSkeletonShimmer 1.4s ease-in-out infinite",
                  animationDelay: "0.15s",
                  marginBottom: 8,
                }} />
                <div style={{
                  height: 12, width: "65%",
                  background: "linear-gradient(90deg, #EFEFEF, #F8F8F8, #EFEFEF)",
                  backgroundSize: "200% 100%",
                  borderRadius: 4,
                  animation: "columnsSkeletonShimmer 1.4s ease-in-out infinite",
                  animationDelay: "0.3s",
                }} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 실제 iframe (로드 완료 시 서서히 나타남) */}
      <iframe
        src={NOTION_URL}
        allowFullScreen
        loading="eager"
        onLoad={() => setLoaded(true)}
        style={{
          width: "100%",
          height: "calc(100vh - 200px)",
          border: "none",
          display: "block",
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.4s ease-in",
          overflow: "hidden",
        }}
        title="EAZY 인사이트 칼럼"
      />

      <style>{`
        @keyframes columnsSpinnerRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes columnsSkeletonShimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
}
