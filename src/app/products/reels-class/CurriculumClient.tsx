'use client';

import { useEffect, useState } from 'react';

type Lesson = {
  no: string | number;
  title: string;
  free?: boolean;
  videoUrl?: string;
};
type Part = {
  part: string;
  title: string;
  sub: string;
  lessons: Lesson[];
};

export default function CurriculumClient({ curriculum }: { curriculum: Part[] }) {
  const [openVideo, setOpenVideo] = useState<{ title: string; url: string } | null>(null);

  useEffect(() => {
    if (openVideo) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [openVideo]);

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {curriculum.map((p, i) => (
          <div key={i} style={{
            background: '#fff', borderRadius: 16, overflow: 'hidden',
            boxShadow: '0 4px 14px rgba(0,0,0,0.05)',
          }}>
            <div style={{
              background: 'linear-gradient(135deg, #DC2743 0%, #BC1888 100%)',
              color: '#fff', padding: '18px 22px',
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between', gap: 12, flexWrap: 'wrap',
            }}>
              <div>
                <p style={{ fontSize: '0.72rem', fontWeight: 800, opacity: 0.85, letterSpacing: '2px', marginBottom: 4 }}>
                  {p.part}
                </p>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 900, lineHeight: 1.4, wordBreak: 'keep-all' }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: '0.85rem', opacity: 0.9, marginTop: 4, lineHeight: 1.5, wordBreak: 'keep-all' }}>
                  {p.sub}
                </p>
              </div>
              <span style={{
                background: 'rgba(0,0,0,0.25)',
                padding: '6px 14px', borderRadius: 100,
                fontSize: '0.78rem', fontWeight: 800, whiteSpace: 'nowrap',
              }}>
                {p.lessons.length}강
              </span>
            </div>
            <div style={{ padding: '8px 0' }}>
              {p.lessons.map((lesson) => (
                <div key={lesson.no} style={{
                  display: 'flex', alignItems: 'center',
                  gap: 14, padding: '14px 22px',
                  borderBottom: '1px solid #F5F5F5',
                }}>
                  {/* 아이콘 · 무료면 재생, 유료면 자물쇠 */}
                  <div style={{
                    minWidth: 32, height: 32, borderRadius: 8,
                    background: lesson.free ? '#E6EEFF' : '#F5F5F5',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: lesson.free ? '#2A5FFF' : '#999',
                    flexShrink: 0,
                  }}>
                    {lesson.free ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    ) : (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2"/>
                        <path d="M7 11V7a5 5 0 0110 0v4"/>
                      </svg>
                    )}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{
                      fontSize: '0.78rem', fontWeight: 800,
                      color: lesson.free ? '#2A5FFF' : '#DC2743',
                      marginBottom: 2,
                      display: 'flex', alignItems: 'center', gap: 8,
                    }}>
                      <span>{lesson.no}강</span>
                      {lesson.free && (
                        <span style={{
                          background: '#2A5FFF', color: '#fff',
                          padding: '2px 8px', borderRadius: 100,
                          fontSize: '0.68rem', letterSpacing: 0.5,
                          fontWeight: 800,
                        }}>
                          🔓 FREE
                        </span>
                      )}
                    </p>
                    <p style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1a1a1a', lineHeight: 1.4, wordBreak: 'keep-all' }}>
                      {lesson.title}
                    </p>
                  </div>

                  {/* 오른쪽 액션 */}
                  {lesson.free && lesson.videoUrl ? (
                    <button
                      type="button"
                      onClick={() => setOpenVideo({ title: `${lesson.no}강 · ${lesson.title}`, url: lesson.videoUrl! })}
                      style={{
                        background: '#2A5FFF', color: '#fff',
                        padding: '8px 14px', borderRadius: 8,
                        fontSize: '0.78rem', fontWeight: 800,
                        border: 'none', cursor: 'pointer',
                        whiteSpace: 'nowrap', letterSpacing: 0.2,
                        fontFamily: 'inherit',
                        transition: 'background 0.15s',
                      }}
                      onMouseOver={(e) => (e.currentTarget.style.background = '#1E4FE0')}
                      onMouseOut={(e) => (e.currentTarget.style.background = '#2A5FFF')}
                    >
                      무료 미리보기 →
                    </button>
                  ) : (
                    <span style={{
                      fontSize: '0.72rem', color: '#999',
                      whiteSpace: 'nowrap', letterSpacing: 0.5,
                      fontWeight: 700,
                    }}>
                      결제 후 열람
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 영상 재생 모달 */}
      {openVideo && (
        <div
          onClick={() => setOpenVideo(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'rgba(0,0,0,0.85)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 20, backdropFilter: 'blur(4px)',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%', maxWidth: 960,
              background: '#0a0a0a', borderRadius: 12,
              overflow: 'hidden',
              boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
            }}
          >
            {/* 헤더 */}
            <div style={{
              padding: '14px 20px', display: 'flex',
              alignItems: 'center', justifyContent: 'space-between',
              gap: 12, background: '#141414', color: '#fff',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <span style={{
                  background: '#2A5FFF', color: '#fff',
                  padding: '3px 10px', borderRadius: 100,
                  fontSize: '0.68rem', fontWeight: 800, letterSpacing: 0.5,
                  whiteSpace: 'nowrap',
                }}>
                  🔓 FREE
                </span>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {openVideo.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpenVideo(null)}
                aria-label="닫기"
                style={{
                  background: 'none', border: 'none',
                  color: '#fff', fontSize: '1.4rem',
                  cursor: 'pointer', padding: 4, lineHeight: 1,
                }}
              >
                ✕
              </button>
            </div>

            {/* iframe */}
            <div style={{ aspectRatio: '16/9', background: '#000' }}>
              <iframe
                src={openVideo.url}
                title={openVideo.title}
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
                allowFullScreen
                style={{ width: '100%', height: '100%', border: 'none' }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
