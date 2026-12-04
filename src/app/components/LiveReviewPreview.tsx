import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { getIndustryLabel } from "@/lib/industry";

type Review = {
  id: number;
  user_name: string | null;
  shop_name: string | null;
  rating: number;
  content: string;
  review_type?: 'online' | 'offline';
  industry?: string | null;
};

function maskName(name: string | null): string {
  if (!name) return '익명';
  if (name.length <= 1) return name;
  return name[0] + '*'.repeat(name.length - 1);
}

export const revalidate = 120;

export default async function LiveReviewPreview() {
  const admin = createAdminClient();

  const { data, count } = await admin
    .from('live_reviews')
    .select('id, user_name, shop_name, rating, content, review_type, industry', { count: 'exact' })
    .eq('status', 'approved')
    // 실전 클래스 후기(consulting)는 제외 — 상품 페이지 전용
    .in('review_type', ['online', 'offline'])
    .order('created_at', { ascending: false })
    .limit(3);

  const reviews = (data || []) as Review[];

  return (
    <section style={{ padding: '80px 0', background: 'linear-gradient(180deg, #fff 0%, #F0F4FF 100%)', borderTop: '1px solid #EBEBEB' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 32, gap: 12, flexWrap: 'wrap' }}>
          <div>
            <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#2A5FFF', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 8 }}>Live Reviews</p>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 0, fontSize: '1.6rem' }}>라이브 강의 후기</h2>
          </div>
          <Link href="/live-reviews" style={{ fontSize: '0.9rem', fontWeight: 700, color: '#2A5FFF', textDecoration: 'none', whiteSpace: 'nowrap' }}>
            전체 보기 →
          </Link>
        </div>

        {reviews.length === 0 ? (
          <div style={{ background: '#fff', border: '1px solid #EBEBEB', borderRadius: 16, padding: '48px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>✍️</div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: 6 }}>첫 번째 후기의 주인공이 되어보세요</h3>
            <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: 20 }}>
              라이브 강의 후기 남기시면 무료 자료 드려요.
            </p>
            <Link href="/live-reviews" style={{
              display: 'inline-block',
              background: '#2A5FFF',
              color: '#fff',
              padding: '12px 28px',
              borderRadius: '100px',
              fontWeight: 700,
              textDecoration: 'none',
              fontSize: '0.9rem',
            }}>후기 작성하러 가기 →</Link>
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginBottom: 24 }}>
              {reviews.map((r) => (
                <div key={r.id} style={{
                  background: '#fff',
                  border: '1px solid #EBEBEB',
                  borderRadius: 16,
                  padding: 22,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
                    <div style={{ fontSize: '1rem', display: 'flex', gap: 2 }}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span key={n} style={{ color: n <= r.rating ? '#FFD700' : '#E0E0E0' }}>★</span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                      {(() => {
                        const ind = getIndustryLabel(r.industry);
                        if (!ind) return null;
                        return (
                          <span style={{
                            fontSize: '0.68rem', fontWeight: 800, padding: '3px 8px', borderRadius: 100,
                            background: ind.bg, color: ind.color, whiteSpace: 'nowrap',
                          }}>
                            {ind.emoji} {ind.label}
                          </span>
                        );
                      })()}
                      <span
                        style={{
                          fontSize: '0.68rem', fontWeight: 800, padding: '3px 8px', borderRadius: 100,
                          background: r.review_type === 'offline' ? '#FFF1E5' : '#E8F0FF',
                          color: r.review_type === 'offline' ? '#C0571A' : '#2A5FFF',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {r.review_type === 'offline' ? '🎁 7/1 무료강의' : '🖥️ 온라인'}
                      </span>
                    </div>
                  </div>
                  <p style={{
                    fontSize: '0.92rem',
                    lineHeight: 1.7,
                    color: '#1a1a1a',
                    display: '-webkit-box',
                    WebkitLineClamp: 4,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    wordBreak: 'keep-all',
                  }}>{r.content}</p>
                  <div style={{ paddingTop: 10, borderTop: '1px solid #F0F0F0', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 30, height: 30, borderRadius: '50%',
                      background: 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)',
                      color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 900, fontSize: '0.85rem', flexShrink: 0,
                    }}>
                      {(r.user_name?.[0]) || '?'}
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <p style={{ fontSize: '0.9rem', fontWeight: 800, color: '#1a1a1a', lineHeight: 1.3 }}>
                        {maskName(r.user_name)} <span style={{ color: '#999', fontWeight: 600, fontSize: '0.78rem' }}>원장님</span>
                      </p>
                      {r.shop_name && (
                        <p style={{ fontSize: '0.72rem', color: '#666' }}>
                          <span style={{ filter: 'blur(4px)', userSelect: 'none', display: 'inline-block', verticalAlign: 'middle' }}>{r.shop_name}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#666' }}>
              총 <strong style={{ color: '#2A5FFF' }}>{count || 0}개</strong>의 후기 ·{' '}
              <Link href="/live-reviews" style={{ color: '#2A5FFF', fontWeight: 700, textDecoration: 'underline' }}>전체 보기</Link>
            </p>
          </>
        )}
      </div>
    </section>
  );
}
