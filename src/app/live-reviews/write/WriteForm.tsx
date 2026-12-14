"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MaterialLinks from "../vibe-coding-20261126/MaterialLinks";
import { createClient } from "@/lib/supabase/client";

export default function WriteForm({ session }: { session?: { title: string; path: string } }) {
  const router = useRouter();
  const [supabase] = useState(() => createClient());
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [emailStatus, setEmailStatus] = useState<"sent" | "pending">("pending");
  const [consent, setConsent] = useState(false);

  const [checking, setChecking] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [shop, setShop] = useState("");
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState("");
  const [reviewType, setReviewType] = useState<'online' | 'offline'>('online');
  const [industry, setIndustry] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        if (session) { setChecking(false); return; }
        router.replace(`/login?next=${encodeURIComponent('/live-reviews/write')}`);
        return;
      }
      setUserId(user.id);
      setEmail(user.email || "");

      const { data: profile } = await supabase
        .from('profiles')
        .select('name, business_name')
        .eq('id', user.id)
        .single();

      if (profile) {
        if (profile.name) setName(profile.name);
        if (profile.business_name) setShop(profile.business_name);
      }
      setChecking(false);
    };
    init();
  }, [router, supabase, session?.path]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;
    if (session && (!email || !consent)) { setError("자료 발송 이메일과 개인정보 이용 동의를 확인해주세요."); return; }

    if (name.trim().length < 2) { setError('성함을 정확히 입력해주세요.'); return; }
    if (content.trim().length < 10) { setError('후기는 최소 10자 이상 작성해주세요.'); return; }

    setSubmitting(true);
    setError('');

    try {
      if (session) {
        const response = await fetch('/api/live-reviews/vibe-coding', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, shop, rating, content, industry, consent }),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || '저장에 실패했어요.');
        setEmailStatus(result.emailStatus === 'sent' ? 'sent' : 'pending');
        setSubmitted(true);
        setSubmitting(false);
        return;
      }
      const { error: insertError } = await supabase
        .from('live_reviews')
        .insert({
          user_id: userId,
          user_name: name.trim(),
          shop_name: shop.trim() || null,
          rating,
          content: content.trim(),
          review_type: reviewType,
          industry: industry || null,
          status: 'pending',
        });

      if (insertError) throw insertError;

      router.push('/live-reviews/thank-you');
    } catch (err) {
      console.error('Live review save error:', err);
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
    return <p style={{ textAlign: 'center', padding: '40px 0', color: '#888' }}>확인 중...</p>;
  }

  if (session && !userId) return <div style={{ padding: 24, background: "#F0F4FF", borderRadius: 12, lineHeight: 1.8 }}>
    <p style={{ marginBottom: 16 }}>후기를 남기고 PDF 자료를 받으시려면 로그인해주세요.</p>
    <Link href={`/login?next=${encodeURIComponent(session.path + '#write-review')}`} style={{ display: "inline-block", padding: "12px 20px", background: "#2A5FFF", color: "#fff", borderRadius: 8, fontWeight: 700, textDecoration: "none" }}>로그인하고 후기 작성하기</Link>
  </div>;

  if (submitted) return <div role="status" style={{ padding: 24, background: "#F0F4FF", borderRadius: 12, lineHeight: 1.8 }}><h2 style={{ fontSize: "1.4rem", fontWeight: 800 }}>후기가 제출되었습니다. 감사합니다!</h2><p>{emailStatus === "sent" ? <>PDF 자료를 <strong>{email}</strong>로 발송했습니다.</> : <>후기는 저장되었지만 PDF 이메일 발송 확인이 필요합니다. 잠시 후 아래 버튼으로 다시 시도해주세요.</>}</p><p>받은편지함과 스팸함을 함께 확인해주세요.</p><MaterialLinks />{emailStatus === "pending" && <button type="button" onClick={() => setSubmitted(false)} style={{ padding: 12, cursor: "pointer" }}>이메일 발송 다시 시도</button>}</div>;

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {session && <div style={{ padding: 16, border: "1px solid #D6E0FF", borderRadius: 10, lineHeight: 1.8 }}>
        <strong>PDF 자료를 받으실 이메일</strong><p style={{ overflowWrap: "anywhere" }}>{email || "가입 계정에 이메일이 없습니다."}</p>
        <p style={{ fontSize: "0.85rem", color: "#666" }}>로그인한 계정의 이메일로 자료를 보내드립니다. 다른 계정이라면 작성 전에 로그아웃 후 다시 로그인해주세요.</p>
      </div>}
      {/* 프라이버시 안내 */}
      <div style={{
        display: 'flex', alignItems: 'flex-start', gap: 10,
        padding: '14px 16px', background: '#F0F4FF',
        border: '1px solid #D6E0FF', borderRadius: 10,
        fontSize: '0.88rem', color: '#1a2c66', lineHeight: 1.7,
      }}>
        <span style={{ fontSize: '1.1rem', lineHeight: 1.4 }}>🔒</span>
        <div>
          <strong style={{ color: '#2A5FFF' }}>이름과 상호명은 블러처리되니 걱정마세요!</strong><br />
          예) 정지은 → <strong>정**</strong> · 상호명은 흐릿하게 표시돼 알아볼 수 없어요.
        </div>
      </div>

      {/* 강의 형태 */}
      <div>
        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: 10 }}>어떤 강의 후기인가요? *</label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {([
            { value: 'online', label: '🖥️ 온라인 라이브 강의' },
          ] as const).map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setReviewType(t.value)}
              style={{
                padding: '10px 16px',
                background: reviewType === t.value ? '#1a1a1a' : '#fff',
                color: reviewType === t.value ? '#fff' : '#1a1a1a',
                border: `1px solid ${reviewType === t.value ? '#1a1a1a' : '#EBEBEB'}`,
                borderRadius: 100,
                fontSize: '0.88rem',
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 업종 선택 */}
      <div>
        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: 10 }}>
          원장님 업종을 선택해주세요
          <span style={{ fontWeight: 400, color: '#888', fontSize: '0.78rem', marginLeft: 6 }}>(선택)</span>
        </label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {([
            { value: 'esthetic', label: '✨ 에스테틱' },
            { value: 'hair', label: '💇‍♀️ 헤어' },
            { value: 'nail', label: '💅 네일' },
            { value: 'waxing', label: '🪒 왁싱' },
            { value: 'pmu', label: '🖋️ 반영구' },
            { value: 'eyelash', label: '👁️ 속눈썹' },
          ] as const).map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setIndustry(industry === t.value ? '' : t.value)}
              style={{
                padding: '8px 14px',
                background: industry === t.value ? '#2A5FFF' : '#fff',
                color: industry === t.value ? '#fff' : '#1a1a1a',
                border: `1px solid ${industry === t.value ? '#2A5FFF' : '#EBEBEB'}`,
                borderRadius: 100,
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 별점 */}
      <div>
        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: 10 }}>별점 *</label>
        <div style={{ display: 'flex', gap: 6 }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              style={{
                fontSize: '2.4rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                color: n <= rating ? '#FFD700' : '#E0E0E0',
                transition: 'transform 0.1s',
              }}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      {/* 이름 */}
      <div>
        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: 6 }}>성함 *</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="홍길동"
          required
          minLength={2}
          style={{ width: '100%', padding: '14px 16px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '1rem', fontFamily: 'inherit' }}
        />
      </div>

      {/* 샵 이름 */}
      <div>
        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: 6 }}>샵 상호명</label>
        <input
          type="text"
          value={shop}
          onChange={(e) => setShop(e.target.value)}
          placeholder="OO뷰티샵 (선택)"
          style={{ width: '100%', padding: '14px 16px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '1rem', fontFamily: 'inherit' }}
        />
      </div>

      {/* 후기 내용 */}
      <div>
        <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 700, marginBottom: 6 }}>후기 내용 *</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={session ? "홈페이지 만들기가 어떻게 느껴지셨나요? 도움이 된 내용, 직접 해보고 싶은 것, 아쉬웠던 점까지 솔직하게 남겨주세요. (최소 10자)" : "라이브 수업 후기를 솔직하게 남겨주세요. (최소 10자)"}
          required
          minLength={10}
          rows={6}
          style={{ width: '100%', padding: '14px 16px', border: '1px solid #EBEBEB', borderRadius: 10, fontSize: '1rem', fontFamily: 'inherit', resize: 'vertical', lineHeight: 1.7 }}
        />
        <p style={{ fontSize: '0.8rem', color: '#888', textAlign: 'right', marginTop: 4 }}>{content.length}자</p>
      </div>

      {session && <label style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: "0.85rem", lineHeight: 1.7 }}>
        <input type="checkbox" required checked={consent} onChange={e => setConsent(e.target.checked)} style={{ marginTop: 5 }} />
        <span>PDF 자료 이메일 발송을 위해 가입 계정의 성함과 이메일을 이용하는 데 동의합니다. 이메일은 공개되지 않으며 광고 발송에 사용하지 않습니다.</span>
      </label>}
      {error && (
        <div style={{ padding: '12px 16px', background: '#FFF5F5', border: '1px solid #FFE0E0', borderRadius: 8, fontSize: '0.9rem', color: '#FF4444' }}>
          {error}
        </div>
      )}

      <div style={{ background: '#F0F4FF', borderRadius: 10, padding: '14px 16px', fontSize: '0.85rem', color: '#444', lineHeight: 1.7 }}>
        {session ? '후기는 관리자 승인 후 공개됩니다. 후기 제출 후 가입 이메일로 사전 질문지와 실습 가이드 PDF 2종이 자동 발송됩니다.' : <>후기는 <strong>관리자 승인 후</strong> 공개되며, 작성 직후 무료 자료를 받으실 수 있어요!</>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        style={{
          padding: '18px',
          background: submitting ? '#ccc' : '#2A5FFF',
          color: '#fff',
          border: 'none',
          borderRadius: 12,
          fontSize: '1.05rem',
          fontWeight: 900,
          cursor: submitting ? 'wait' : 'pointer',
          fontFamily: 'inherit',
        }}
      >
        {submitting ? '저장 중...' : '후기 작성 완료 →'}
      </button>
    </form>
  );
}
