'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function AuthButton() {
  const [user, setUser] = useState<{ email?: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.refresh();
  };

  if (loading) return null;

  const baseStyle = {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#fff',
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: '8px',
    padding: '8px 16px',
    cursor: 'pointer',
    textDecoration: 'none',
    fontFamily: 'inherit',
    transition: 'background 0.2s',
    whiteSpace: 'nowrap' as const,
  };

  if (user) {
    return (
      <div className="auth-button-row" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Link href="/my-courses" style={baseStyle}>
          내 강의실
        </Link>
        <Link href="/community" style={baseStyle}>
          학습 게시판
        </Link>
        <button onClick={handleLogout} style={baseStyle}>
          로그아웃
        </button>
      </div>
    );
  }

  return (
    <Link
      href="/login"
      className="auth-button-row"
      style={{
        fontSize: '0.85rem',
        fontWeight: 800,
        color: '#fff',
        background: '#2A5FFF',
        border: 'none',
        borderRadius: '8px',
        padding: '9px 18px',
        cursor: 'pointer',
        textDecoration: 'none',
        fontFamily: 'inherit',
        whiteSpace: 'nowrap' as const,
        boxShadow: '0 4px 12px rgba(42,95,255,0.35)',
      }}
    >
      로그인 / 가입
    </Link>
  );
}
