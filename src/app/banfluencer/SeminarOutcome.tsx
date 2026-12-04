'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './SeminarOutcome.module.css';

const steps = [
  { no: '01', title: '바꿀 점 찾기', text: '문의·예약이 막히는 원인과 우선순위를 찾습니다.' },
  { no: '02', title: '30일 콘텐츠 계획', text: '내 샵에 맞는 주제와 게시 순서를 완성합니다.' },
  { no: '03', title: '실행하고 개선하기', text: '콘텐츠를 올리고, 문의로 이어지는지 확인합니다.' },
];

export default function SeminarOutcome() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      if (preference.matches) videoRef.current?.pause();
      else void videoRef.current?.play().catch(() => {});
    };
    apply();
    preference.addEventListener('change', apply);
    return () => preference.removeEventListener('change', apply);
  }, []);

  return (
    <section id="takeaways" className={styles.section} aria-labelledby="seminar-outcome-title">
      <video ref={videoRef} className={styles.video} muted loop playsInline preload="metadata"
        poster="/videos/seminar/venue-poster.jpg" aria-hidden="true"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src="/videos/seminar/venue.mp4" type="video/mp4" />
      </video>
      <div className={styles.shade} />
      <div className={styles.content}>
        <p className={styles.eyebrow}>4시간 뒤, 원장님에게 남는 것</p>
        <h2 id="seminar-outcome-title">바꿀 곳을 찾고,<br /><span>매출을 높이는 실행으로.</span></h2>
        <p className={styles.intro}>내 샵에서 바로 실행할 다음 30일을 준비합니다.</p>
        <ol className={styles.steps}>
          {steps.map(step => <li key={step.no}>
            <span className={styles.number}>{step.no}</span>
            <div><h3>{step.title}</h3><p>{step.text}</p></div>
          </li>)}
        </ol>
        <div className={styles.bottom}>
          <a href="#second-checkout">내 샵의 다음 30일 준비하기 →</a>
          <button type="button" onClick={() => {
            if (playing) videoRef.current?.pause();
            else void videoRef.current?.play().catch(() => {});
          }}>{playing ? '배경 영상 일시정지' : '배경 영상 재생'}</button>
        </div>
      </div>
    </section>
  );
}
