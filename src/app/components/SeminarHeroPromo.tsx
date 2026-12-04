"use client";

import { useEffect, useState } from "react";
import { isSeminarPromoActive, SEMINAR_PROMO_END } from "@/lib/seminar-promo";
import styles from "./SeminarHeroPromo.module.css";

export default function SeminarHeroPromo() {
  // 캐시된 홈페이지에서도 마감 이후에는 안내가 잠깐 나타나지 않게 한다.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      clearTimeout(timer);
      const now = Date.now();
      setVisible(isSeminarPromoActive(now));
      if (isSeminarPromoActive(now)) {
        timer = setTimeout(update, Math.min(SEMINAR_PROMO_END - now, 60_000));
      }
    };
    update();
    window.addEventListener("focus", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  if (!visible) return null;

  return (
    <a className={styles.card} href="/banfluencer">
      <div>
        <p className={styles.eyebrow}>12.10 THU · 서울 슈피겐홀</p>
        <h2 className={styles.title}>반플루언서 2차 세미나<br />신청 안내</h2>
        <p className={styles.detail}>낮 12시~오후 4시 (변동 가능) · 김하은 × 정지은 × 한승희</p>
      </div>
      <span className={styles.button}>2차 세미나 신청하기 <span aria-hidden="true">→</span></span>
    </a>
  );
}
