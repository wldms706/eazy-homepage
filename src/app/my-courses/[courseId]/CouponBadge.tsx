"use client";

import { useState } from "react";

export default function CouponBadge({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement("input");
      input.value = code;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #F0F4FF 0%, #E0EAFF 100%)',
      border: '1px solid #C8D6FF',
      borderRadius: 14,
      padding: '18px 20px',
      margin: '16px 20px 4px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
        <span style={{
          background: '#2A5FFF', color: '#fff',
          padding: '4px 10px', borderRadius: 100,
          fontSize: '0.68rem', fontWeight: 900, letterSpacing: '1px',
        }}>
          🎁 BONUS
        </span>
        <p style={{ fontSize: '0.9rem', fontWeight: 800, color: '#1a1a1a', margin: 0 }}>
          블로그라이터 PRO 한 달 이용권
        </p>
      </div>

      <p style={{ fontSize: '0.82rem', color: '#444', lineHeight: 1.7, marginBottom: 12, wordBreak: 'keep-all' }}>
        아래 쿠폰 코드를 <strong style={{ color: '#2A5FFF' }}>블로그라이터 웹사이트 → 쿠폰 등록</strong>에 입력하시면
        한 달 무료 이용권이 활성화돼요.
      </p>

      <div style={{
        display: 'flex', alignItems: 'stretch', gap: 8,
        background: '#fff', border: '1.5px dashed #2A5FFF',
        borderRadius: 10, padding: 6,
        flexWrap: 'wrap',
      }}>
        <div style={{
          flex: 1, minWidth: 180,
          fontSize: '1.05rem', fontWeight: 900,
          letterSpacing: '2px', color: '#2A5FFF',
          textAlign: 'center',
          padding: '10px 14px',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        }}>
          {code}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            background: copied ? '#10B981' : '#2A5FFF',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            padding: '10px 18px',
            fontSize: '0.85rem',
            fontWeight: 800,
            cursor: 'pointer',
            fontFamily: 'inherit',
            whiteSpace: 'nowrap',
            transition: 'background 0.2s',
          }}
        >
          {copied ? '✅ 복사됨' : '📋 복사'}
        </button>
      </div>

      <p style={{ fontSize: '0.72rem', color: '#999', marginTop: 8, marginBottom: 14, lineHeight: 1.6, wordBreak: 'keep-all' }}>
        ⚠️ 이 코드는 원장님 계정 전용이에요. 다른 사람이 입력해도 사용되지 않아요.
      </p>

      {/* 블로그라이터 쿠폰 등록 페이지로 이동 */}
      <a
        href="https://www.blogwriter.co.kr/redeem"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 8,
          background: 'linear-gradient(135deg, #2A5FFF 0%, #5B82FF 100%)',
          color: '#fff',
          padding: '14px 20px',
          borderRadius: 12,
          textDecoration: 'none',
          fontSize: '0.95rem',
          fontWeight: 900,
          boxShadow: '0 6px 18px rgba(42,95,255,0.3)',
          transition: 'transform 0.15s ease',
        }}
      >
        📝 블로그라이터에서 쿠폰 등록하러 가기 <span style={{ marginLeft: 2 }}>↗</span>
      </a>

      <p style={{ fontSize: '0.72rem', color: '#666', marginTop: 10, lineHeight: 1.6, textAlign: 'center', wordBreak: 'keep-all' }}>
        💡 위 코드 <strong style={{ color: '#2A5FFF' }}>복사 → 새 탭에서 붙여넣기 → 활성화</strong> 순서로 진행하세요.
      </p>
    </div>
  );
}
