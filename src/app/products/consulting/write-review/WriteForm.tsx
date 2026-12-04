"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function WriteForm() {
  const router = useRouter();
  const supabase = createClient();

  const [checking, setChecking] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [region, setRegion] = useState("");
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.replace('/login?next=/products/consulting/write-review');
        return;
      }
      setUserId(user.id);

      const { data: profile } = await supabase
        .from('profiles')
        .select('name')
        .eq('id', user.id)
        .single();

      if (profile?.name) setName(profile.name);
      setChecking(false);
    };
    init();
  }, [router, supabase]);

  // 이름 마스킹 미리보기 (정지은 → 정**)
  const maskedName = name.trim().length >= 2
    ? name.trim()[0] + '*'.repeat(name.trim().length - 1)
    : name.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;

    if (name.trim().length < 2) { setError('성함을 정확히 입력해주세요.'); return; }
    if (content.trim().length < 10) { setError('후기는 최소 10자 이상 작성해주세요.'); return; }

    setSubmitting(true);
    setError('');

    try {
      const { error: insertError } = await supabase
        .from('live_reviews')
        .insert({
          user_id: userId,
          user_name: name.trim(),
          shop_name: region.trim() || null,   // 실전 클래스 후기에서는 이 칸을 '지역'으로 쓴다
          rating,
          content: content.trim(),
          review_type: 'consulting',
          industry: null,
          status: 'pending',
        });

      if (insertError) throw insertError;

      setSuccess(true);
      setTimeout(() => {
        router.push('/products/consulting');
      }, 3000);
    } catch (err) {
      console.error('Consulting review save error:', err);
      let msg = '저장에 실패했어요.';
      if (err && typeof err === 'object') {
        const e = err as { message?: string; details?: string; hint?: string; code?: string };
        if (e.message) msg = `${e.message}${e.code ? ` (${e.code})` : ''}`;
        if (e.details) msg += ` · ${e.details}`;
      }
      setError(msg);
      setSubmitting(false);
    }
  };

  if (checking) {
    return <p style={{ color: 'rgba(255,255,255,0.5)', textAlign: 'center', padding: '40px 0' }}>확인 중...</p>;
  }

  if (success) {
    return (
      <div style={{
        background: 'rgba(42,95,255,0.1)',
        border: '1px solid rgba(42,95,255,0.3)',
        borderRadius: 20,
        padding: '48px 32px',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '3rem', marginBottom: 20 }}>🙏</div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 900, marginBottom: 12, color: '#fff' }}>
          후기 작성해주셔서 감사합니다!
        </h2>
        <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
          원장님이 직접 확인 후 공개돼요.<br />
          3초 후 실전 클래스 페이지로 돌아갑니다.
        </p>
      </div>
    );
  }

  const fieldBase = {
    width: '100%',
    padding: '14px 16px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.14)',
    borderRadius: 12,
    fontSize: '0.95rem',
    color: '#fff',
    fontFamily: 'inherit',
    outline: 'none',
  } as const;
  const labelBase = {
    display: 'block',
    fontSize: '0.78rem',
    fontWeight: 700,
    marginBottom: 8,
    letterSpacing: '1.5px',
    color: 'rgba(255,255,255,0.65)',
    textTransform: 'uppercase' as const,
  };

  return (
    <form onSubmit={handleSubmit} style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 20,
      padding: '32px 28px',
      color: '#fff',
    }}>
      <div style={{ marginBottom: 20 }}>
        <label style={labelBase}>성함</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="홍길동" style={fieldBase} required />
        <div style={{
          marginTop: 10,
          padding: '10px 14px',
          background: 'rgba(42,95,255,0.08)',
          border: '1px solid rgba(42,95,255,0.2)',
          borderRadius: 10,
          fontSize: '0.8rem',
          color: 'rgba(255,255,255,0.75)',
          lineHeight: 1.6,
        }}>
          🔒 실제 노출은 <strong style={{ color: '#FFE082' }}>{maskedName || '홍**'}</strong> 처럼 첫 글자만 표시돼요 (개인정보 보호)
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={labelBase}>지역</label>
        <input
          type="text"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          placeholder="예: 수원 영통"
          style={fieldBase}
        />
        <p style={{ marginTop: 8, fontSize: '0.78rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>
          시·구 정도만 적어주세요. 상세 주소는 쓰지 않으셔도 됩니다.
        </p>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={labelBase}>별점</label>
        <div style={{ display: 'flex', gap: 8 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '2rem',
                color: n <= rating ? '#FFD700' : 'rgba(255,255,255,0.2)',
                cursor: 'pointer',
                padding: 0,
                lineHeight: 1,
                transition: 'transform 0.15s',
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
              onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 24 }}>
        <label style={labelBase}>후기 내용 (최소 10자)</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="클래스를 받고 나서 매장·매출에 어떤 변화가 있었는지, 어떤 부분이 도움됐는지 솔직하게 남겨주세요."
          rows={6}
          style={{ ...fieldBase, resize: 'vertical', minHeight: 140, lineHeight: 1.7 }}
          required
        />
        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: 6, lineHeight: 1.6 }}>
          {content.length}자 · 최소 10자 이상 작성해주세요.
        </p>
      </div>

      {error && (
        <div style={{ padding: 12, background: 'rgba(255,68,68,0.08)', border: '1px solid rgba(255,68,68,0.3)', borderRadius: 8, fontSize: '0.85rem', color: '#FF8888', marginBottom: 14 }}>
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        style={{
          width: '100%',
          padding: '18px',
          background: submitting ? '#333' : 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)',
          color: '#fff',
          border: 'none',
          borderRadius: 12,
          fontSize: '1.02rem',
          fontWeight: 800,
          letterSpacing: '-0.01em',
          cursor: submitting ? 'not-allowed' : 'pointer',
        }}
      >
        {submitting ? '저장 중...' : '후기 작성 완료 →'}
      </button>

      <p style={{ marginTop: 12, fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', textAlign: 'center', lineHeight: 1.6, letterSpacing: '0.5px' }}>
        ※ 작성해주신 후기는 원장님 확인 후 공개됩니다
      </p>
    </form>
  );
}
