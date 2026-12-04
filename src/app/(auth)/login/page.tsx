'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
  return (
    <Suspense fallback={<div style={{ color: '#fff', padding: 40, textAlign: 'center' }}>로딩 중...</div>}>
      <LoginContent />
    </Suspense>
  );
}

function LoginContent() {
  const [error, setError] = useState('');
  const [socialLoading, setSocialLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();
  const nextPath = searchParams.get('next') || '/';

  // 이미 로그인돼 있으면 next로
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.replace(nextPath);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          router.replace(nextPath);
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [router, supabase.auth, nextPath]);

  const handleGoogleLogin = async () => {
    setSocialLoading(true);
    setError('');

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
      },
    });

    if (error) {
      setError('Google 로그인에 실패했습니다.');
      setSocialLoading(false);
    }
  };

  const handleKakaoLogin = async () => {
    setSocialLoading(true);
    setError('');

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'kakao',
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
      },
    });

    if (error) {
      setError('카카오 로그인에 실패했습니다.');
      setSocialLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white/10 backdrop-blur p-8 border border-white/10">
        <h2 className="mb-2 text-xl font-black text-white">3초 만에 시작하기</h2>
        <p className="mb-6 text-sm text-white/70 leading-relaxed">
          아래 버튼만 누르면 <strong className="text-white">바로 가입 + 로그인</strong>돼요.<br />
          따로 비밀번호 만들 필요 없어요! 👇
        </p>
        <div className="space-y-3">
          <button
            type="button"
            onClick={handleKakaoLogin}
            disabled={socialLoading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FEE500] py-3 text-sm font-bold text-[#000000]/85 hover:bg-[#FDD835] disabled:opacity-50 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path fillRule="evenodd" clipRule="evenodd" d="M9 0.5C4.029 0.5 0 3.591 0 7.415c0 2.487 1.679 4.665 4.196 5.876-.136.479-.876 3.078-.907 3.291 0 0-.018.152.08.21.098.058.214.013.214.013.282-.04 3.269-2.14 3.783-2.5.538.076 1.093.116 1.634.116 4.971 0 9-3.091 9-6.915S13.971 0.5 9 0.5" fill="#000000"/>
            </svg>
            {socialLoading ? '시작하는 중...' : '카카오로 3초 시작하기'}
          </button>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={socialLoading}
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/20 bg-white py-3 text-sm font-bold text-black hover:bg-white/90 disabled:opacity-50 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
              <path d="M9.003 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.96v2.332C2.44 15.983 5.485 18 9.003 18z" fill="#34A853"/>
              <path d="M3.964 10.712c-.18-.54-.282-1.117-.282-1.71 0-.593.102-1.17.282-1.71V4.96H.957C.347 6.175 0 7.55 0 9.002c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9.003 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.464.891 11.428 0 9.002 0 5.485 0 2.44 2.017.96 4.958L3.967 7.29c.708-2.127 2.692-3.71 5.036-3.71z" fill="#EA4335"/>
            </svg>
            {socialLoading ? '시작하는 중...' : 'Google로 3초 시작하기'}
          </button>
        </div>

        {error && (
          <p className="mt-3 rounded-full bg-red-500/20 px-4 py-2 text-xs text-red-300">{error}</p>
        )}

        <div className="mt-5 rounded-xl bg-white/5 border border-white/10 p-4 text-xs text-white/60 leading-relaxed">
          💡 <strong className="text-white/80">이미 강의를 결제하셨나요?</strong><br />
          결제하신 그 계정(카카오 또는 구글)으로 로그인하시면<br />
          <strong className="text-white/80">내 강의실</strong>에 강의가 바로 떠요.
        </div>
      </div>

      <p className="text-center text-xs text-white/50">
        <Link href="/" className="hover:underline">← 메인으로 돌아가기</Link>
      </p>
    </div>
  );
}
