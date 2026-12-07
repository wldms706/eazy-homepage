import Link from "next/link";
import AuthButton from "@/components/AuthButton";
import MobileMenu from "@/app/components/MobileMenu";

// 사이트 전 페이지 공통 메뉴 (한 곳에서만 관리)
export const SITE_NAV = [
  { href: "/courses", label: "강의" },
  { href: "/products/consulting", label: "1:1 실전 클래스" },
  { href: "/field-notes", label: "현장노트" },
  { href: "/resources", label: "무료자료" },
  { href: "/live-reviews", label: "후기" },
  { href: "/about", label: "소개" },
];

export default function SiteHeader() {
  return (
    <>
      <style>{`
        .sh-header{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(17,17,17,0.97);border-bottom:1px solid rgba(255,255,255,0.08);}
        .sh-inner{max-width:1280px;margin:0 auto;padding:0 24px;height:60px;display:flex;align-items:center;justify-content:space-between;gap:16px;}
        .sh-logo{flex-shrink:0;font-size:1.2rem;font-weight:900;color:#fff;border:2px solid rgba(255,255,255,0.3);padding:4px 12px;border-radius:8px;text-decoration:none;white-space:nowrap;}
        .sh-nav{display:flex;flex-shrink:0;gap:20px;}
        .sh-nav a{font-size:0.9rem;font-weight:600;color:rgba(255,255,255,0.72);text-decoration:none;transition:color .15s;white-space:nowrap;}
        .sh-nav a:hover{color:#fff;}
        .sh-right{flex-shrink:0;display:flex;align-items:center;gap:10px;}
        .sh-cta{font-size:0.85rem;font-weight:700;color:#191919;background:#FEE500;padding:8px 16px;border-radius:8px;text-decoration:none;white-space:nowrap;}
        @media(max-width:1199px){ .sh-nav{display:none;} .sh-right{display:none;} }
      `}</style>
      <header className="sh-header">
        <div className="sh-inner">
          <Link href="/" className="sh-logo">EAZY.</Link>
          <nav className="sh-nav">
            {SITE_NAV.map((n) => (
              <Link key={n.href} href={n.href}>{n.label}</Link>
            ))}
          </nav>
          <div className="sh-right">
            <AuthButton />
            <a href="http://pf.kakao.com/_yCZQn" target="_blank" rel="noopener noreferrer" className="sh-cta">💬 카톡 상담</a>
          </div>
          <MobileMenu />
        </div>
      </header>
    </>
  );
}
