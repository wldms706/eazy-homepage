'use client';

import { useEffect } from 'react';

/**
 * 사이트 전체 드래그·복사·우클릭 방지
 * - input/textarea/contenteditable 은 정상 사용 가능 (결제 · 폼 입력)
 * - 100% 방지는 아님 (개발자도구 사용자에게는 열림)
 * - 일반 사용자의 콘텐츠 복사·저장 방지 목적
 */
export default function NoCopyGuard() {
  useEffect(() => {
    // 폼 필드인지 판별
    const isFormField = (el: EventTarget | null): boolean => {
      if (!(el instanceof HTMLElement)) return false;
      const tag = el.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
      if (el.isContentEditable) return true;
      // input이 부모에 있는 경우 (예: date picker)
      if (el.closest('input, textarea, select, [contenteditable="true"]')) return true;
      return false;
    };

    // 우클릭 방지
    const handleContextMenu = (e: MouseEvent) => {
      if (isFormField(e.target)) return;
      e.preventDefault();
    };

    // 복사 · 잘라내기 · 전체선택 방지
    const handleKeydown = (e: KeyboardEvent) => {
      if (isFormField(e.target)) return;
      const key = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ['c', 'x', 'a', 's', 'p', 'u'].includes(key)) {
        e.preventDefault();
      }
      // F12 (개발자도구) · 초보자 방지 (파워유저는 어차피 뚫음)
      if (e.key === 'F12') e.preventDefault();
    };

    // copy · cut 이벤트 자체 방지
    const handleCopy = (e: ClipboardEvent) => {
      if (isFormField(e.target)) return;
      e.preventDefault();
    };
    const handleCut = (e: ClipboardEvent) => {
      if (isFormField(e.target)) return;
      e.preventDefault();
    };

    // 이미지 드래그·저장 방지 (드래그 자체)
    const handleDragStart = (e: DragEvent) => {
      if (isFormField(e.target)) return;
      e.preventDefault();
    };

    // selectstart · 텍스트 선택 방지
    const handleSelectStart = (e: Event) => {
      if (isFormField(e.target)) return;
      e.preventDefault();
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('copy', handleCopy);
    document.addEventListener('cut', handleCut);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('selectstart', handleSelectStart);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeydown);
      document.removeEventListener('copy', handleCopy);
      document.removeEventListener('cut', handleCut);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('selectstart', handleSelectStart);
    };
  }, []);

  return (
    <style jsx global>{`
      /* 사이트 전체 · 텍스트 선택·드래그 방지 */
      body {
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
        -webkit-touch-callout: none;
      }
      /* 이미지 드래그 방지 (모바일 저장 방지 포함) */
      img, video {
        -webkit-user-drag: none;
        user-drag: none;
        -webkit-touch-callout: none;
      }
      /* 폼 필드는 선택·복사 정상 사용 */
      input, textarea, select, [contenteditable="true"] {
        -webkit-user-select: text !important;
        -moz-user-select: text !important;
        -ms-user-select: text !important;
        user-select: text !important;
        -webkit-touch-callout: default !important;
      }
    `}</style>
  );
}
