"use client";

import { useEffect, useRef } from "react";

// 버니(Bunny Stream) 플레이어는 player.js 프로토콜을 지원.
// 재생 위치(timeupdate)를 받아서 15초마다 + 닫힐 때 진도를 서버에 저장.
export default function TrackedVideo({
  url,
  label,
  courseId,
}: {
  url: string;
  label?: string;
  courseId?: string;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const lastSent = useRef(0);
  const latest = useRef<{ seconds: number; duration: number }>({ seconds: 0, duration: 0 });

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const send = (method: string, value?: string) => {
      iframe.contentWindow?.postMessage(
        JSON.stringify({ context: "player.js", version: "0.0.11", method, value }),
        "*"
      );
    };
    const subscribe = () => {
      send("addEventListener", "timeupdate");
      send("addEventListener", "ended");
    };

    const post = () => {
      const { seconds, duration } = latest.current;
      if (!duration || seconds <= 0) return;
      try {
        fetch("/api/video-progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ videoUrl: url, seconds, duration, courseId, label }),
          keepalive: true,
        });
      } catch { /* 무시 */ }
    };

    const onMessage = (e: MessageEvent) => {
      if (e.source !== iframe.contentWindow) return;
      let data: unknown = e.data;
      if (typeof data === "string") {
        try { data = JSON.parse(data); } catch { return; }
      }
      const d = data as { context?: string; event?: string; value?: { seconds?: number; duration?: number } };
      if (!d || d.context !== "player.js") return;
      if (d.event === "ready") { subscribe(); return; }
      if (d.event === "timeupdate" && d.value) {
        latest.current = { seconds: d.value.seconds || 0, duration: d.value.duration || 0 };
        const now = Date.now();
        if (now - lastSent.current > 15000) { lastSent.current = now; post(); }
      }
      if (d.event === "ended") { post(); }
    };

    window.addEventListener("message", onMessage);
    // ready 이벤트를 못 받는 경우 대비해 로드 후 한 번 더 구독 시도
    const t = setTimeout(subscribe, 1500);

    return () => {
      window.removeEventListener("message", onMessage);
      clearTimeout(t);
      post(); // 닫히거나 다른 영상으로 넘어갈 때 마지막 진도 저장
    };
  }, [url, courseId, label]);

  return (
    <iframe
      ref={iframeRef}
      src={url}
      style={{ width: "100%", height: "100%", border: "none" }}
      allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
      allowFullScreen
      title={label || "video"}
    />
  );
}
