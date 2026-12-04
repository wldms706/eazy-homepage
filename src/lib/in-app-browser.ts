// 인스타·카카오·페이스북 등 인앱 브라우저 감지
// 이런 브라우저는 OAuth(카카오/구글 로그인) 쿠키 처리가 안 되어 무료 자료 다운로드가 막힘
export function isInAppBrowser(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = (navigator.userAgent || '').toLowerCase();
  return (
    ua.includes('instagram') ||
    ua.includes('fban') || ua.includes('fbav') || // Facebook
    ua.includes('kakaotalk') ||
    ua.includes('naver') ||
    ua.includes('line/') ||
    ua.includes('snapchat') ||
    ua.includes('twitter') ||
    ua.includes('threads') ||
    ua.includes('tiktok')
  );
}

// 디바이스 종류 (안내 문구용)
export function detectMobileOS(): 'ios' | 'android' | 'other' {
  if (typeof window === 'undefined') return 'other';
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'other';
}
