"use client";

import { useEffect, useRef, useState } from "react";

import { getIndustryLabel } from "@/lib/industry";

type Review = {
  id: number;
  user_name: string | null;
  shop_name: string | null;
  rating: number;
  content: string;
  photo_url: string | null;
  review_type?: 'online' | 'offline';
  industry?: string | null;
  created_at: string;
};

function maskName(name: string | null): string {
  if (!name) return '익명';
  if (name.length <= 1) return name;
  return name[0] + '*'.repeat(name.length - 1);
}

function Stars({ rating }: { rating: number }) {
  return (
    <div style={{ display: 'flex', gap: 2, fontSize: '1rem' }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} style={{ color: n <= rating ? '#FFD700' : '#E0E0E0' }}>★</span>
      ))}
    </div>
  );
}

function Card({ r, onOpen }: { r: Review; onOpen: (review: Review) => void }) {
  const isLong = (r.content?.length ?? 0) > 180;
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${maskName(r.user_name)} 원장님 후기 전체 보기`}
      onClick={() => onOpen(r)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(r);
        }
      }}
      style={{
        cursor: "pointer",
        flexShrink: 0,
        width: isLong ? '360px' : '320px',
        height: 'fit-content',
        background: '#fff',
        border: '1px solid #EBEBEB',
        borderRadius: '20px',
        padding: '18px 18px 14px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
        <Stars rating={r.rating} />
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          {(() => {
            const ind = getIndustryLabel(r.industry);
            if (!ind) return null;
            return (
              <span
                style={{
                  fontSize: '0.7rem', fontWeight: 800, padding: '3px 9px', borderRadius: 100,
                  background: ind.bg, color: ind.color, whiteSpace: 'nowrap',
                }}
              >
                {ind.emoji} {ind.label}
              </span>
            );
          })()}
          <span
            style={{
              fontSize: '0.7rem', fontWeight: 800, padding: '3px 9px', borderRadius: 100,
              background: r.review_type === 'offline' ? '#FFF1E5' : '#E8F0FF',
              color: r.review_type === 'offline' ? '#C0571A' : '#2A5FFF',
              whiteSpace: 'nowrap',
            }}
          >
            {r.review_type === 'offline' ? '🎁 7/1 무료강의' : '🖥️ 온라인'}
          </span>
        </div>
      </div>
      {r.photo_url && (
        <div style={{ width: '100%', aspectRatio: '4/3', borderRadius: '12px', overflow: 'hidden', background: '#F5F5F5' }}>
          <img src={r.photo_url} alt="후기 사진" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      )}
      {isLong ? (
        <div
          className="lr-text-viewport"
          style={{
            flex: '0 0 240px',
            height: 240,
            minHeight: 0,
            overflow: 'hidden',
            position: 'relative',
            maskImage: 'linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
          }}
        >
          <div
            className="lr-text-scroll"
            style={{
              animation: 'lrTextScroll 26s ease-in-out infinite',
              padding: '10px 0',
            }}
          >
            <p style={{
              fontSize: '0.95rem', lineHeight: 1.7, color: '#1a1a1a',
              wordBreak: 'keep-all', whiteSpace: 'pre-wrap',
            }}>
              {r.content}
            </p>
          </div>
        </div>
      ) : (
        <p style={{
          fontSize: '0.9rem', lineHeight: 1.55, color: '#1a1a1a',
          wordBreak: 'keep-all', whiteSpace: 'pre-wrap',
          display: '-webkit-box', WebkitLineClamp: 5, WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {r.content}
        </p>
      )}
      <div style={{ paddingTop: '10px', borderTop: '1px solid #F0F0F0', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{
          width: 30, height: 30, borderRadius: '50%',
          background: 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)',
          color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 900, fontSize: '0.85rem', flexShrink: 0,
        }}>
          {(r.user_name?.[0]) || '?'}
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <p style={{ fontSize: '0.9rem', fontWeight: 800, color: '#1a1a1a', lineHeight: 1.25 }}>
            {maskName(r.user_name)} <span style={{ color: '#999', fontWeight: 600, fontSize: '0.78rem' }}>원장님</span>
            {r.shop_name && (
              <>
                <span style={{ color: '#ccc', margin: '0 5px' }}>·</span>
                <span style={{ fontSize: '0.78rem', color: '#666', fontWeight: 600, filter: 'blur(4px)', userSelect: 'none', display: 'inline-block', verticalAlign: 'middle' }}>{r.shop_name}</span>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

function Row({ items, direction, onOpen }: { items: Review[]; direction: 'left' | 'right'; onOpen: (review: Review) => void }) {
  // 무한 슬라이드용 2배 복제
  const loop = items.length >= 3 ? [...items, ...items] : items;
  const duration = Math.max(360, items.reduce((width, r) => width + ((r.content?.length ?? 0) > 180 ? 380 : 340), 0) / 18);
  const animName = direction === 'left' ? 'lrScrollLeft' : 'lrScrollRight';

  return (
    <div
      className="lr-track"
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '20px',
        width: items.length >= 3 ? 'max-content' : '100%',
        justifyContent: items.length < 3 ? 'center' : 'flex-start',
        padding: '0 24px',
        flexWrap: items.length < 3 ? 'wrap' : 'nowrap',
        animation: items.length >= 3 ? `${animName} ${duration}s linear infinite` : 'none',
      }}
    >
      {loop.map((r, i) => (
        <Card key={`${r.id}-${i}`} r={r} onOpen={onOpen} />
      ))}
    </div>
  );
}

export default function ReviewSlider({ reviews }: { reviews: Review[] }) {
  const [selected, setSelected] = useState<Review | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!selected) return;
    const dialog = dialogRef.current;
    dialog?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  // 두 줄로 분할 (홀수/짝수 인덱스 기준)
  const rowA = reviews.filter((_, i) => i % 2 === 0);
  const rowB = reviews.filter((_, i) => i % 2 === 1);

  // 후기가 1~2개일 때는 한 줄로만 표시
  const singleRow = reviews.length < 3;

  return (
    <div style={{ position: 'relative', overflow: 'hidden', padding: '20px 0' }}>
      <style>{`
        @keyframes lrScrollLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes lrScrollRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        @keyframes lrTextScroll {
          0%, 12% { transform: translateY(0); }
          50%, 62% { transform: translateY(calc(-100% + 240px)); }
          100% { transform: translateY(0); }
        }
        .lr-track:hover, .lr-track:focus-within { animation-play-state: paused; }
        .lr-review-dialog::backdrop { background: rgba(0,0,0,0.55); }
        @media (prefers-reduced-motion: reduce) {
          .lr-track, .lr-text-scroll { animation: none !important; }
        }
        .lr-track:hover .lr-text-scroll { animation-play-state: paused; }
      `}</style>

      <dialog
        ref={dialogRef}
        className="lr-review-dialog"
        aria-labelledby="lr-review-title"
        onClose={() => setSelected(null)}
        onClick={(event) => { if (event.target === event.currentTarget) setSelected(null); }}
        style={{ margin: 'auto', width: 'min(600px, calc(100vw - 32px))', maxHeight: '85dvh', padding: 0, border: 0, borderRadius: 20, color: '#1a1a1a', background: '#fff' }}
      >
        {selected && <div style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 20 }}>
            <h2 id="lr-review-title" style={{ fontSize: '1.1rem', fontWeight: 800 }}>{maskName(selected.user_name)} 원장님 후기</h2>
            <button autoFocus type="button" onClick={() => setSelected(null)} style={{ padding: '10px 16px', border: '1px solid #ddd', borderRadius: 10, background: '#fff', cursor: 'pointer', flexShrink: 0 }}>닫기</button>
          </div>
          <Stars rating={selected.rating} />
          {selected.photo_url && <img src={selected.photo_url} alt="후기 사진" style={{ width: '100%', maxHeight: 400, objectFit: 'contain', borderRadius: 12, marginTop: 16 }} />}
          <p style={{ marginTop: 16, fontSize: '1rem', lineHeight: 1.85, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{selected.content}</p>
        </div>}
      </dialog>

      {singleRow ? (
        <Row items={reviews} direction="left" onOpen={setSelected} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Row items={rowA} direction="left" onOpen={setSelected} />
          <Row items={rowB.length > 0 ? rowB : rowA} direction="right" onOpen={setSelected} />
        </div>
      )}

      {reviews.length >= 3 && (
        <>
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '60px', background: 'linear-gradient(to right, #fff, transparent)', pointerEvents: 'none', zIndex: 1 }} />
          <div style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '60px', background: 'linear-gradient(to left, #fff, transparent)', pointerEvents: 'none', zIndex: 1 }} />
        </>
      )}
    </div>
  );
}
