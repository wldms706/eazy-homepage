"use client";

import { useEffect, useState } from "react";

// Explicit KST offset keeps the opening time identical for every visitor.
const OPENS_AT = Date.parse("2027-01-10T10:00:00+09:00");

export default function FebruaryCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setRemaining(Math.max(0, Math.ceil((OPENS_AT - Date.now()) / 1000)));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = remaining === null ? [] : [
    [Math.floor(remaining / 86400), "일"],
    [Math.floor(remaining / 3600) % 24, "시간"],
    [Math.floor(remaining / 60) % 60, "분"],
    [remaining % 60, "초"],
  ];

  return (
    <div style={{ margin: "24px auto", padding: "24px 12px", borderRadius: 16, background: "#eef2ff", color: "#172554", maxWidth: 480, textAlign: "center" }}>
      <p style={{ fontWeight: 800, marginBottom: 14 }}>사전 신청 오픈까지</p>
      {remaining === null ? <p>남은 시간을 확인하고 있습니다.</p> : remaining === 0 ?
        <p style={{ fontWeight: 800 }}>사전 신청 오픈일입니다. 신청 안내를 확인해 주세요.</p> :
        <div role="timer" aria-label="사전 신청 오픈까지 남은 시간" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 8 }}>
          {units.map(([value, label]) => <div key={label}>
            <strong style={{ display: "block", fontSize: "clamp(24px, 6vw, 36px)", fontVariantNumeric: "tabular-nums" }}>{String(value).padStart(2, "0")}</strong>
            <span style={{ fontSize: 13 }}>{label}</span>
          </div>)}
        </div>}
      <p style={{ fontSize: 13, marginTop: 14 }}>2027년 1월 10일 오전 10시 · 한국 시간</p>
    </div>
  );
}
