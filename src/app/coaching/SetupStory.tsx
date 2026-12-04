"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import styles from "./SetupStory.module.css";

export default function SetupStory() {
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
    <>
      <section className={styles.hero}>
        <div className={styles.heroGrid}>
          <div>
            <p className={styles.eyebrow}>EAZY SETUP · 원장님의 실제 이야기</p>
            <h2>가장 크게 달라진 건?<br /><span>매출과 예약 수.</span></h2>
            <p className={styles.lead}>황장순 원장님이 직접 들려주는 변화.<br />그 이야기를 먼저 확인하세요.</p>
            <div className={styles.results}>
              <div><p>6월 매출</p><strong>100만 원 미만</strong></div>
              <div><p>7월 반영구 매출</p><strong className={styles.highlightResult}>700만 원대 후반</strong></div>
              <div><p>8월 매출</p><strong className={styles.highlightResult}>800만 원대 후반</strong></div>
              
              <div className={styles.totalCustomers}><p>7~9월 누적 고객</p><strong>총 <span>167명</span></strong><small>2026년 9월 22일 기준</small></div>
              <figure className={styles.kakaoProof}>
                <Image src="/images/jangsoon-kakao-167.jpg" alt="황장순 원장님 카카오톡 후기: 신규 고객이 세 달 합쳐서 167명이라고 전한 메시지" width={1179} height={495} sizes="(max-width: 700px) 100vw, 560px" unoptimized />
                <figcaption>원장님이 직접 보내주신 카톡 후기</figcaption>
              </figure>
            </div>
            <p className={styles.note}>실행메이킹 참여 사례 · 원장님이 공유해주신 성과입니다.<br />개별 사례이며 매장 상황과 실행에 따라 결과는 달라질 수 있습니다.</p>
            <a className={styles.link} href="#setup-connection">우리 샵에는 무엇이 필요할까요? ↓</a>
          </div>
          <div className={styles.videoColumn}>
            <div className={styles.videoFrame}>
              <video ref={video} src="/videos/jangsoon-interview.mp4" poster="/videos/jangsoon-interview-poster.jpg" autoPlay muted playsInline controls preload="metadata" width={720} height={1280} aria-label="황장순 원장님 성과 인터뷰" onVolumeChange={() => setMuted(video.current?.muted ?? true)} onError={() => setFailed(true)}>
                <a href="https://drive.google.com/file/d/1qq0T4oiJ86s8B2wkcazAYtHGBjkR7Q3B/view">인터뷰 영상 보기</a>
              </video>
            </div>
            {failed ? <a className={styles.sound} href="https://drive.google.com/file/d/1qq0T4oiJ86s8B2wkcazAYtHGBjkR7Q3B/view" target="_blank" rel="noopener noreferrer">인터뷰 영상 새 창에서 보기 ↗</a> : <button className={styles.sound} type="button" onClick={toggleSound} aria-pressed={!muted}>{muted ? "소리 켜고 인터뷰 듣기" : "소리 끄기"}</button>}
          </div>
        </div>
      </section>

      <section id="setup-connection" className={styles.connection}>
        <div className={styles.inner}>
          <p className={styles.eyebrow}>우리 샵의 다음 변화</p>
          <h2>네이버 vs 인스타그램<br />뭐가 더 중요할까요?</h2>
          <div className={styles.versus}><span>네이버</span><b>VS</b><span>인스타그램</span></div>
          <p className={styles.answer}>중요한 건,<br /><strong>둘 다 동시에 준비하는 것.</strong></p>
          <p className={styles.body}>인스타그램에서 관심을 가져도,<br />검색했을 때 정보가 없고 예약할 곳이 없다면?<br />고객의 관심이 예약까지 이어지기 어렵습니다.</p>
          <div className={styles.journey}>
            <div><small>01 · 발견</small><h3>콘텐츠와 릴스</h3><p>우리 샵에 관심을 갖고</p></div>
            <div><small>02 · 확인</small><h3>플레이스와 리뷰</h3><p>믿고 방문할 곳인지 살피고</p></div>
            <div><small>03 · 예약</small><h3>홈페이지와 예약</h3><p>문의와 예약으로 이어지도록</p></div>
          </div>
          <div className={styles.statement}>
            <h2>하나만 하고 기다릴<br />선택지는 없습니다.</h2>
            <p>검색도, 콘텐츠도, 예약할 곳도 필요하니까.<br /><strong>그래서 이 모든 것을 세팅해드립니다.</strong></p>
          </div>
        </div>
      </section>
    </>
  );
}
