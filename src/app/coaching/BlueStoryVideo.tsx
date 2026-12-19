"use client";

import { useRef, useState } from "react";
import styles from "./BlueCoaching.module.css";

// 황장순 원장님 인터뷰 영상 — 기존 SetupStory 의 재생·소리 켜기 동작 그대로
const DRIVE = "https://drive.google.com/file/d/1qq0T4oiJ86s8B2wkcazAYtHGBjkR7Q3B/view";

export default function BlueStoryVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  function toggleSound() {
    if (!video.current) return;
    video.current.muted = !video.current.muted;
    setMuted(video.current.muted);
    if (video.current.paused) void video.current.play().catch(() => {});
  }

  return (
    <div className={styles.vidWrap}>
      <video
        ref={video}
        className={styles.vid}
        src="/videos/jangsoon-interview.mp4"
        poster="/videos/jangsoon-interview-poster.jpg"
        autoPlay
        muted
        playsInline
        controls
        preload="metadata"
        width={720}
        height={1280}
        aria-label="황장순 원장님 성과 인터뷰"
        onVolumeChange={() => setMuted(video.current?.muted ?? true)}
        onError={() => setFailed(true)}
      >
        <a href={DRIVE}>인터뷰 영상 보기</a>
      </video>
      {failed ? (
        <a className={`${styles.btn} ${styles.btnWhite} ${styles.sound}`} href={DRIVE} target="_blank" rel="noopener noreferrer">인터뷰 영상 새 창에서 보기 ↗</a>
      ) : (
        <button className={`${styles.btn} ${styles.btnWhite} ${styles.sound}`} type="button" onClick={toggleSound} aria-pressed={!muted}>
          {muted ? "소리 켜고 인터뷰 듣기" : "소리 끄기"}
        </button>
      )}
    </div>
  );
}
