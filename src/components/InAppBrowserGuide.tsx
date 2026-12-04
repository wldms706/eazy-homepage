"use client";

import { useState } from "react";
import { detectMobileOS } from "@/lib/in-app-browser";

export default function InAppBrowserGuide({ onClose }: { onClose?: () => void }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "https://www.jjeen-eazy.com/resources";
  const os = typeof window !== "undefined" ? detectMobileOS() : "other";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 폴백: 임시 input 만들어 선택
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 42, marginBottom: 10 }}>🌐</div>
      <h3 style={{ fontSize: "1.15rem", fontWeight: 900, marginBottom: 8, lineHeight: 1.4 }}>
        잠깐만요!<br />
        외부 브라우저에서 열어주세요
      </h3>
      <p style={{ fontSize: "0.88rem", color: "#666", lineHeight: 1.7, marginBottom: 18 }}>
        지금 <strong style={{ color: "#1a1a1a" }}>인스타그램·카카오톡 등 앱 안 브라우저</strong>로
        접속하셨어요.<br />
        보안상 로그인이 막혀서 자료를 못 받아요. <strong style={{ color: "#FF4444" }}>아래 안내</strong>대로
        외부 브라우저(사파리/크롬)에서 열어주세요!
      </p>

      <div style={{
        background: "#F0F4FF", border: "1px solid #C8D6FF",
        borderRadius: 12, padding: "16px 18px",
        textAlign: "left", marginBottom: 16, fontSize: "0.88rem", lineHeight: 1.8,
      }}>
        {os === "ios" ? (
          <>
            <p style={{ fontWeight: 800, marginBottom: 6, color: "#2A5FFF" }}>📱 아이폰 (Safari)</p>
            <p>화면 <strong>우측 상단의 ⋯ (점 3개)</strong> 또는 <strong>공유 아이콘</strong>을 눌러서</p>
            <p>👉 <strong>"Safari에서 열기"</strong> 또는 <strong>"외부 브라우저로 열기"</strong></p>
          </>
        ) : os === "android" ? (
          <>
            <p style={{ fontWeight: 800, marginBottom: 6, color: "#2A5FFF" }}>📱 안드로이드 (Chrome)</p>
            <p>화면 <strong>우측 상단의 ⋮ (점 3개)</strong>를 눌러서</p>
            <p>👉 <strong>"Chrome으로 열기"</strong> 또는 <strong>"다른 브라우저로 열기"</strong></p>
          </>
        ) : (
          <>
            <p style={{ fontWeight: 800, marginBottom: 6, color: "#2A5FFF" }}>📱 사용 방법</p>
            <p>화면 <strong>우측 상단 메뉴(⋯)</strong>를 눌러서</p>
            <p>👉 <strong>"외부 브라우저로 열기"</strong>를 선택해주세요</p>
          </>
        )}
      </div>

      <button
        type="button"
        onClick={handleCopy}
        style={{
          width: "100%",
          padding: "13px", background: "#1a1a1a", color: "#fff",
          border: "none", borderRadius: 12,
          fontSize: "0.92rem", fontWeight: 800,
          cursor: "pointer", fontFamily: "inherit",
          marginBottom: 8,
        }}
      >
        {copied ? "✅ 복사됨! 사파리/크롬에 붙여넣기" : "📋 페이지 주소 복사하기"}
      </button>

      <p style={{ fontSize: "0.78rem", color: "#888", lineHeight: 1.6, marginTop: 10 }}>
        💡 주소 복사 → 사파리/크롬 앱 열기 → 주소창에 붙여넣기 → 다시 다운로드
      </p>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          style={{
            marginTop: 14,
            background: "none", color: "#666",
            border: "none", padding: "6px",
            fontSize: "0.82rem", fontWeight: 600,
            cursor: "pointer", fontFamily: "inherit",
            textDecoration: "underline",
          }}
        >
          닫기
        </button>
      )}
    </div>
  );
}
