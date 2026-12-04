"use client";

import { useState, useCallback, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<{ email?: string } | null>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const toggleMenu = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        document.body.classList.add("menu-open");
      } else {
        document.body.classList.remove("menu-open");
      }
      return next;
    });
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsOpen(false);
    document.body.classList.remove("menu-open");
    router.refresh();
  };

  return (
    <>
      <button
        className="mobile-menu-btn"
        onClick={toggleMenu}
        style={{
          display: "none",
          alignItems: "center",
          gap: "6px",
          color: "#fff",
          fontSize: "0.8rem",
          fontWeight: 700,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        메뉴
      </button>

      <div className={`mobile-menu${isOpen ? " open" : ""}`} onClick={toggleMenu}>
        <div className="mobile-menu-inner" onClick={(e) => e.stopPropagation()}>
          {/* 로그인 상태 표시 */}
          {user && (
            <div style={{
              padding: '12px 14px',
              background: '#F0F4FF',
              borderRadius: 10,
              marginBottom: 4,
              fontSize: '0.82rem',
              color: '#2A5FFF',
              fontWeight: 700,
              wordBreak: 'break-all',
            }}>
              👋 {user.email}
            </div>
          )}

          <a href="/courses" onClick={toggleMenu}>
            강의
          </a>
          <a href="/banfluencer" onClick={toggleMenu}>반플루언서 2차 신청</a>
          <a href="/products/consulting" onClick={toggleMenu}>
            1:1 실전 클래스
          </a>
          <a href="/field-notes" onClick={toggleMenu}>
            현장노트
          </a>
          <a href="/resources" onClick={toggleMenu}>
            무료자료
          </a>
          <a href="/live-reviews" onClick={toggleMenu}>
            후기
          </a>
          <a href="/about" onClick={toggleMenu}>
            소개
          </a>

          {/* 로그인한 사용자 전용 메뉴 */}
          {user && (
            <>
              <div style={{
                margin: '8px 0',
                paddingTop: 12,
                borderTop: '1px solid #EBEBEB',
              }} />
              <a href="/my-courses" onClick={toggleMenu} style={{ color: '#2A5FFF', fontWeight: 700 }}>
                📚 내 강의실
              </a>
              <a href="/community" onClick={toggleMenu} style={{ color: '#2A5FFF', fontWeight: 700 }}>
                📋 학습 게시판
              </a>
              <button
                onClick={handleLogout}
                style={{
                  textAlign: 'left',
                  background: 'transparent',
                  border: 'none',
                  padding: '8px 0',
                  borderBottom: '1px solid #f0f0f0',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  color: '#888',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  width: '100%',
                }}
              >
                로그아웃
              </button>
            </>
          )}

          {/* 비로그인 사용자: 로그인 버튼 */}
          {!user && (
            <a
              href="/login"
              onClick={toggleMenu}
              style={{ color: '#2A5FFF', fontWeight: 700 }}
            >
              🔑 로그인
            </a>
          )}

          <a
            href="http://pf.kakao.com/_yCZQn"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-menu-cta"
            onClick={toggleMenu}
          >
            무료 상담
          </a>
        </div>
      </div>
    </>
  );
}
