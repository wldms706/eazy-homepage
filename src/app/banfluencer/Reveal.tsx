'use client';

import { useEffect } from 'react';

// 스크롤 리빌 — 화면에 들어온 요소만 서서히 나타나게 한다.
//
// 페이지는 서버 컴포넌트로 두고, 이 스크립트 하나가 [data-reveal] 요소를 전부 관찰한다.
// 숨기는 CSS는 html.js-reveal 안에서만 걸리므로, 자바스크립트가 안 돌면 그냥 다 보인다.
export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (targets.length === 0) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;

    root.classList.add('js-reveal');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const delay = Number(el.dataset.revealDelay || 0);
          window.setTimeout(() => el.classList.add('is-shown'), delay);
          io.unobserve(el);   // 한 번 나타나면 끝
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    );

    targets.forEach((t) => io.observe(t));

    // 새로고침 위치가 이미 아래쪽이면 그 자리 것들은 바로 보여준다
    const w = window.innerHeight;
    targets.forEach((t) => {
      if (t.getBoundingClientRect().top < w * 0.88) t.classList.add('is-shown');
    });

    return () => io.disconnect();
  }, []);

  return null;
}
