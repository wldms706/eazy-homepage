"use client";

import { useEffect, useState } from "react";
import WaitlistForm from "./WaitlistForm";

// Explicit KST offset keeps the opening time identical for every visitor.
const OPENS_AT = Date.parse("2027-01-10T10:00:00+09:00");

export default function FebruaryCountdown({ showForm = false }: { showForm?: boolean }) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setRemaining(Math.max(0, Math.ceil((OPENS_AT - Date.now()) / 1000)));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (remaining === 0) {
    return showForm ? (
      <div style={{ margin: "24px auto" }}>
        <p style={{ textAlign: "center", fontWeight: 800, marginBottom: 20 }}>2월 이지셋업 사전 신청이 시작되었습니다.</p>
        <div style={{ background: "#fff", borderRadius: 16, padding: "24px 16px", overflow: "hidden" }}>
          <WaitlistForm formId="GezXMO" title="2027년 2월 이지셋업 사전 신청서" />
        </div>
        <p style={{ textAlign: "center", marginTop: 20 }}>
          <a href="https://tally.so/r/GezXMO" target="_blank" rel="noopener noreferrer" style={{ color: "#2A5FFF", textDecoration: "underline" }}>신청폼이 보이지 않으면 새 창에서 작성하기</a>
        </p>
      </div>
    ) : <p style={{ margin: "24px auto", fontWeight: 800 }}>2월 사전 신청 오픈 · 아래에서 신청서를 작성해 주세요.</p>;
  }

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
