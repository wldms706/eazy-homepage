"use client";

import { useState } from "react";

export default function DocumentCard({
  fileUrl,
  fileName,
  fileSize,
  thumbnail,
  title,
  videoUrl,
}: {
  fileUrl: string;
  fileName: string;
  fileSize?: string;
  thumbnail: string;
  title: string;
  videoUrl?: string;
}) {
  const [showHelp, setShowHelp] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  return (
    <>
      {/* 영상 (있으면) */}
      {videoUrl && (
        <div style={{ aspectRatio: '16/9', background: '#000' }}>
          <iframe
            src={videoUrl}
            style={{ width: '100%', height: '100%', border: 'none' }}
            allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
            allowFullScreen
          />
        </div>
      )}

      {/* PDF 미리보기 영역 */}
      {!videoUrl && (
        <div style={{ background: '#FAFAFA', padding: '24px 24px 8px', borderBottom: '1px solid #F0F0F0' }}>
          {showPreview ? (
            <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', border: '1px solid #EBEBEB' }}>
              <iframe
                src={fileUrl}
                style={{ width: '100%', height: '70vh', border: 'none', display: 'block' }}
                title={title}
              />
              <div style={{ padding: '10px 14px', background: '#FAFAFA', textAlign: 'right' }}>
                <button
                  onClick={() => setShowPreview(false)}
                  style={{
                    background: 'transparent', border: 'none', color: '#666',
                    fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
                  }}
                >
                  ✕ 미리보기 닫기
                </button>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <img
                src={thumbnail}
                alt={title}
                style={{ width: '100%', maxWidth: 360, borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.08)', cursor: 'pointer' }}
                onClick={() => setShowPreview(true)}
              />
              <button
                onClick={() => setShowPreview(true)}
                style={{
                  display: 'inline-block', marginTop: 14,
                  background: '#fff', color: '#2A5FFF',
                  border: '1px solid #2A5FFF',
                  padding: '10px 22px', borderRadius: 100,
                  fontSize: '0.88rem', fontWeight: 800,
                  cursor: 'pointer', fontFamily: 'inherit',
                }}
              >
                👀 바로 보기 (다운로드 없이)
              </button>
            </div>
          )}
        </div>
      )}

      <div style={{ padding: '20px 24px' }}>
        {videoUrl && (
          <p style={{ fontSize: '0.85rem', fontWeight: 800, color: '#666', marginBottom: 12, textAlign: 'center' }}>
            📥 함께 받는 PDF 자료
          </p>
        )}
        <a
          href={fileUrl}
          download={fileName}
          style={{
            display: 'block', textAlign: 'center',
            background: '#2A5FFF', color: '#fff',
            padding: '16px 24px', borderRadius: 12,
            fontSize: '1rem', fontWeight: 900,
            textDecoration: 'none', marginBottom: 10,
          }}
        >
          📥 {fileName} 다운로드
        </a>
        {fileSize && (
          <p style={{ fontSize: '0.82rem', color: '#888', textAlign: 'center', marginBottom: 12 }}>
            {fileSize}
          </p>
        )}

        {/* 다운로드 위치 안내 (토글) */}
        <button
          onClick={() => setShowHelp((v) => !v)}
          style={{
            display: 'block', width: '100%', textAlign: 'center',
            background: 'transparent', border: 'none',
            color: '#666', fontSize: '0.85rem', fontWeight: 700,
            cursor: 'pointer', padding: '8px 0', fontFamily: 'inherit',
            textDecoration: 'underline',
          }}
        >
          📂 다운로드 받은 파일은 어디에 있나요? {showHelp ? '▲' : '▼'}
        </button>
        {showHelp && (
          <div style={{
            background: '#F0F4FF', border: '1px solid #D9E3FF',
            borderRadius: 10, padding: '14px 16px',
            fontSize: '0.85rem', color: '#1a1a1a', lineHeight: 1.8,
            marginTop: 8,
          }}>
            <p style={{ fontWeight: 800, marginBottom: 8, color: '#2A5FFF' }}>📱 휴대폰 (모바일)</p>
            <p style={{ marginBottom: 4 }}>
              <strong>아이폰</strong>: PDF가 새 창에서 열리면 우측 상단 <strong>공유 버튼</strong> → <strong>"파일에 저장"</strong>을 누르세요. 그 뒤에는 <strong>"파일" 앱</strong>에서 볼 수 있어요.
            </p>
            <p style={{ marginBottom: 12 }}>
              <strong>안드로이드</strong>: 자동으로 <strong>"내 파일" → "다운로드"</strong> 폴더에 저장돼요.
            </p>

            <p style={{ fontWeight: 800, marginBottom: 8, color: '#2A5FFF' }}>💻 컴퓨터 (PC)</p>
            <p style={{ marginBottom: 12 }}>
              화면 우측 상단 또는 하단의 <strong>"다운로드" 폴더</strong>에 자동 저장돼요. (보통: 내 PC → 다운로드)
            </p>

            <p style={{
              background: '#fff', border: '1px solid #D9E3FF',
              borderRadius: 8, padding: '10px 12px',
              fontSize: '0.82rem', color: '#444', marginTop: 6,
            }}>
              💡 <strong>다운로드 없이 보고 싶으세요?</strong><br />
              위쪽 <strong>"👀 바로 보기"</strong> 버튼을 누르시면 다운로드 없이 페이지에서 바로 볼 수 있어요!
            </p>
          </div>
        )}
      </div>
    </>
  );
}
