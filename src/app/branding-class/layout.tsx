import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import styles from "./Branding.module.css";
export const metadata: Metadata = {
 title: "우리 샵 선택 이유 만들기",
 description: "이지셋업 원장님을 위한 브랜딩 실전 수업. 고객 이야기부터 관리 기준, 콘텐츠와 예약 경험까지 연결합니다.",
 robots: { index: false, follow: false },
 alternates: { canonical: "https://www.jjeen-eazy.com/branding-class" },
};
export default function BrandingLayout({ children }: { children: React.ReactNode }) {
 return <div className={styles.shell}><SiteHeader />{children}<footer className={styles.footer}><strong>EAZY.</strong><span>원장님의 이야기가, 선택받을 이유가 되도록.</span><span>© {new Date().getFullYear()} 찐이지</span></footer></div>;
}
