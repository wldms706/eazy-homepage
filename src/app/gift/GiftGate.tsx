"use client";

import { useEffect, useState } from "react";

const CORRECT_CODE = "EAZY0701";
const STORAGE_KEY = "eazy_gift_unlocked_v1";

const NOTION_BONUSES = [
  {
    url: "https://app.notion.com/p/Claude-X-Instagram-390f001395c38077b4e9cee90ca0b945?source=copy_link",
    tag: "📱 CLAUDE × INSTAGRAM",
    title: "클로드로 인스타 마케팅 자동화",
    desc: "AI로 매장 인스타 콘텐츠 만드는 실전 가이드",
    gradient: "linear-gradient(135deg, #F09433 0%, #E6683C 25%, #DC2743 50%, #CC2366 75%, #BC1888 100%)",
    tagColor: "#fff",
    titleColor: "#fff",
    descColor: "rgba(255,255,255,0.9)",
    btnBg: "#fff",
    btnColor: "#BC1888",
  },
  {
    url: "https://app.notion.com/p/Claude-387f001395c38083ae32fec931b75cd1?source=copy_link",
    tag: "📘 BONUS · 노션 가이드",
    title: "클로드 실전 활용 가이드",
    desc: "매장 운영에 바로 쓰는 프롬프트 모음",
    gradient: "linear-gradient(135deg, #FFF8E1 0%, #FFE0A3 100%)",
    tagColor: "#C0571A",
    titleColor: "#1a1a1a",
    descColor: "#666",
    btnBg: "#1a1a1a",
    btnColor: "#FFD700",
  },
];

export default function GiftGate() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      if (localStorage.getItem(STORAGE_KEY) === "1") {
        setUnlocked(true);
      }
    } catch {}
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = code.trim().toUpperCase();
    if (!clean) {
      setError("코드를 입력해주세요.");
      return;
    }
    if (clean === CORRECT_CODE) {
      setUnlocked(true);
      setError("");
      try {
        localStorage.setItem(STORAGE_KEY, "1");
      } catch {}
    } else {
      setError("코드가 일치하지 않아요. 라이브에서 안내드린 코드를 다시 확인해주세요!");
    }
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    setUnlocked(false);
    setCode("");
  };

  if (!mounted) {
    return (
      <div style={{ maxWidth: 480, margin: "0 auto", padding: "60px 20px", textAlign: "center", color: "#888" }}>
        로딩 중...
      </div>
    );
  }

  if (unlocked) {
    return (
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "40px 20px 80px" }}>
        {/* 성공 인사 */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{
            width: 72, height: 72, background: "#10B981", borderRadius: "50%",
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontSize: "2rem", marginBottom: 16,
          }}>✓</div>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 900, marginBottom: 8 }}>
            인증 성공! 🎉
          </h2>
          <p style={{ fontSize: "0.95rem", color: "#666", lineHeight: 1.7 }}>
            라이브 참여해주신 원장님만을 위한 자료예요.<br />
            바로 열어보세요!
          </p>
        </div>

        {/* 노션 카드들 */}
        <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#888", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 12, textAlign: "center" }}>
          🎁 라이브 참여 감사 자료
        </p>
        <div style={{ display: "grid", gap: 14, marginBottom: 32 }}>
          {NOTION_BONUSES.map((b) => (
            <a
              key={b.url}
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                background: b.gradient,
                border: "1px solid rgba(0,0,0,0.05)",
                borderRadius: 16,
                padding: "20px 22px",
                textDecoration: "none",
                boxShadow: "0 4px 14px rgba(0, 0, 0, 0.08)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: "0.72rem", fontWeight: 800, color: b.tagColor, letterSpacing: "1.5px", marginBottom: 6 }}>
                    {b.tag}
                  </p>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 900, marginBottom: 4, lineHeight: 1.4, color: b.titleColor }}>
                    {b.title}
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: b.descColor, lineHeight: 1.6 }}>
                    {b.desc}
                  </p>
                </div>
                <span style={{
                  background: b.btnBg, color: b.btnColor,
                  padding: "10px 16px", borderRadius: 100,
                  fontSize: "0.82rem", fontWeight: 800, whiteSpace: "nowrap",
                }}>
                  열어보기 →
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* 후기 요청 CTA */}
        <div style={{
          background: "#F0F4FF", border: "1px solid #C8D6FF",
          borderRadius: 14, padding: "18px 20px", marginBottom: 24, textAlign: "center",
        }}>
          <p style={{ fontSize: "0.9rem", color: "#1a1a1a", lineHeight: 1.7, marginBottom: 12, fontWeight: 700 }}>
            💬 자료가 도움이 되셨다면<br />
            <span style={{ color: "#2A5FFF" }}>솔직한 후기 한 줄</span>도 부탁드려요!
          </p>
          <a href="/live-reviews/write" style={{
            display: "inline-block",
            background: "#2A5FFF", color: "#fff",
            padding: "10px 20px", borderRadius: 100,
            fontSize: "0.88rem", fontWeight: 800, textDecoration: "none",
          }}>
            ✍️ 후기 남기러 가기 →
          </a>
        </div>

        <button
          type="button"
          onClick={handleReset}
          style={{
            display: "block", margin: "0 auto",
            background: "none", border: "none",
            color: "#999", fontSize: "0.78rem", fontWeight: 600,
            cursor: "pointer", fontFamily: "inherit",
            textDecoration: "underline",
          }}
        >
          다른 코드로 다시 입력하기
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 460, margin: "0 auto", padding: "40px 20px 80px" }}>
      <div style={{
        background: "#fff", border: "1px solid #EBEBEB",
        borderRadius: 20, padding: "36px 28px",
        boxShadow: "0 12px 40px rgba(0,0,0,0.06)",
      }}>
        <div style={{ textAlign: "center", marginBottom: 26 }}>
          <div style={{ fontSize: "2.8rem", lineHeight: 1, marginBottom: 12 }}>🔐</div>
          <p style={{ fontSize: "0.72rem", fontWeight: 800, color: "#2A5FFF", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 10 }}>
            Live Attendee Only
          </p>
          <h1 style={{ fontSize: "1.4rem", fontWeight: 900, lineHeight: 1.4, marginBottom: 10, wordBreak: "keep-all" }}>
            라이브 참여 코드를<br />입력해주세요
          </h1>
          <p style={{ fontSize: "0.88rem", color: "#666", lineHeight: 1.7 }}>
            라이브 강의에서 안내드린 코드를 입력하시면<br />
            <strong style={{ color: "#1a1a1a" }}>감사 자료</strong>를 바로 받으실 수 있어요.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={code}
            onChange={(e) => { setCode(e.target.value); setError(""); }}
            placeholder="예: EAZY0000"
            autoComplete="off"
            autoCapitalize="characters"
            style={{
              width: "100%",
              padding: "16px 18px",
              border: `1.5px solid ${error ? "#FF4444" : "#EBEBEB"}`,
              borderRadius: 12,
              fontSize: "1.05rem",
              fontWeight: 700,
              textAlign: "center",
              letterSpacing: "3px",
              textTransform: "uppercase",
              fontFamily: "inherit",
              outline: "none",
              marginBottom: 10,
            }}
          />
          {error && (
            <p style={{ fontSize: "0.82rem", color: "#FF4444", fontWeight: 700, marginBottom: 12, textAlign: "center" }}>
              ⚠️ {error}
            </p>
          )}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "16px",
              background: "#1a1a1a", color: "#fff",
              border: "none", borderRadius: 12,
              fontSize: "0.98rem", fontWeight: 900,
              cursor: "pointer", fontFamily: "inherit",
              marginTop: error ? 4 : 12,
            }}
          >
            🎁 자료 열어보기
          </button>
        </form>

        <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid #F0F0F0" }}>
          <p style={{ fontSize: "0.78rem", color: "#888", lineHeight: 1.7, textAlign: "center" }}>
            아직 라이브 강의에 참여하지 못하셨나요?<br />
            <a href="http://pf.kakao.com/_yCZQn" target="_blank" rel="noopener noreferrer" style={{ color: "#2A5FFF", fontWeight: 700, textDecoration: "underline" }}>
              카카오톡 채널
            </a>
            에서 다음 라이브 일정을 확인해보세요!
          </p>
        </div>
      </div>
    </div>
  );
}
