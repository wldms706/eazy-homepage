import Link from "next/link";
import { WEEK_MATERIALS } from "@/lib/week-materials";
import CourseVideoList from "./CourseVideoList";

export default function ProgramCard({
  thumbnail,
  title,
}: {
  thumbnail: string;
  title: string;
}) {
  // 주차별 영상 자료를 하나의 플랫 리스트로 변환
  const allVideos: { url: string; label: string; thumbnail?: string }[] = [];
  Object.entries(WEEK_MATERIALS)
    .sort(([a], [b]) => Number(a) - Number(b))
    .forEach(([weekStr, m]) => {
      const week = Number(weekStr);
      if (m.videoUrl) {
        allVideos.push({
          url: m.videoUrl,
          label: `${week}주차 · ${m.videoLabel || "강의 영상"}`,
        });
      }
      if (m.extraVideos) {
        for (const ev of m.extraVideos) {
          allVideos.push({
            url: ev.url,
            label: `${week}주차 · ${ev.label}`,
          });
        }
      }
    });

  return (
    <>
      <div style={{ aspectRatio: "16/9", background: "#1a1a1a", position: "relative", overflow: "hidden" }}>
        <img
          src={thumbnail}
          alt={title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: 0.85 }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.7) 100%)",
          display: "flex", alignItems: "flex-end", padding: 24,
        }}>
          <div>
            <p style={{
              fontSize: "0.72rem", fontWeight: 800, color: "#FFD700",
              letterSpacing: "2px", marginBottom: 8, textTransform: "uppercase",
            }}>
              Coaching Program
            </p>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 900, color: "#fff", lineHeight: 1.4 }}>
              {title}
            </h3>
          </div>
        </div>
      </div>

      {/* 주차별 강의 영상 — 아코디언 리스트 */}
      {allVideos.length > 0 && (
        <>
          <div style={{ padding: "14px 20px 8px", background: "#FAFAFA", borderBottom: "1px solid #EBEBEB" }}>
            <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#666", letterSpacing: "1.5px", textTransform: "uppercase" }}>
              📺 주차별 강의 · 총 {allVideos.length}개
            </p>
            <p style={{ fontSize: "0.78rem", color: "#888", marginTop: 4 }}>
              강의 제목을 눌러 재생하세요
            </p>
          </div>
          <CourseVideoList videos={allVideos} defaultThumbnail={thumbnail} />
          <div style={{ background: "#FFF8E1", border: "1px solid #FFE0A3", borderRadius: 10, padding: "10px 14px", fontSize: "0.82rem", color: "#7A5B00", lineHeight: 1.7, margin: "16px 20px 0" }}>
            💡 화면이 흐리면 영상 우측 하단 <strong>설정(⚙️)</strong>에서 화질을 <strong>1080p(우수)</strong>로 바꿔주세요.
          </div>
        </>
      )}

      <div style={{ padding: "20px 24px", display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link
          href="/community/write"
          style={{
            flex: 1, minWidth: 160,
            padding: "14px 18px",
            background: "#2A5FFF", color: "#fff",
            borderRadius: 12, textAlign: "center",
            fontWeight: 800, fontSize: "0.95rem", textDecoration: "none",
          }}
        >
          📝 과제 제출하러 가기
        </Link>
        <Link
          href="/community"
          style={{
            flex: 1, minWidth: 160,
            padding: "14px 18px",
            background: "#fff", color: "#1a1a1a",
            border: "1px solid #1a1a1a",
            borderRadius: 12, textAlign: "center",
            fontWeight: 800, fontSize: "0.95rem", textDecoration: "none",
          }}
        >
          📋 학습 게시판 보기
        </Link>
      </div>
    </>
  );
}
