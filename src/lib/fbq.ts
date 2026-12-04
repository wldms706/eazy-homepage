declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

type StandardEvent =
  | 'PageView'
  | 'ViewContent'
  | 'InitiateCheckout'
  | 'Purchase'
  | 'Lead'
  | 'CompleteRegistration'
  | 'AddToCart';

// 메타 픽셀 ID (layout.tsx의 init과 동일해야 함)
const PIXEL_ID = '1418494838780017';

// 고급 매칭용 사용자 정보 (매칭 품질 6.1 → 8+ 로 끌어올림)
export type UserData = {
  email?: string;
  phone?: string; // 01012345678 형식
  name?: string;  // 홍길동
};

// 메타가 자동 해싱하지만 소문자화·정규화 해줘야 매칭률이 최대치
function normalizeUserData(user: UserData): Record<string, string> {
  const out: Record<string, string> = {};

  if (user.email) {
    out.em = user.email.trim().toLowerCase();
  }

  if (user.phone) {
    const digits = user.phone.replace(/\D/g, '');
    if (digits.startsWith('010')) {
      // 국가코드 포함 형식으로 (01012345678 → 821012345678)
      out.ph = '82' + digits.slice(1);
    } else if (digits.startsWith('82')) {
      out.ph = digits;
    } else if (digits.length >= 10) {
      out.ph = digits;
    }
  }

  if (user.name) {
    const trimmed = user.name.trim();
    // 한국 이름: 첫 글자 = 성, 나머지 = 이름
    if (trimmed.length >= 2) {
      out.ln = trimmed[0].toLowerCase();
      out.fn = trimmed.slice(1).toLowerCase();
    } else if (trimmed.length === 1) {
      out.ln = trimmed.toLowerCase();
    }
  }

  return out;
}

// 사용자 정보로 픽셀 재초기화 (고급 매칭 ON)
// 결제 시도·결제 완료 시 호출해서 이후 이벤트에 매칭 정보 자동 부착
export function fbqInitWithUser(user: UserData) {
  if (typeof window === 'undefined') return;
  if (typeof window.fbq !== 'function') return;

  const data = normalizeUserData(user);
  if (Object.keys(data).length === 0) return;

  try {
    window.fbq('init', PIXEL_ID, data);
  } catch (e) {
    console.warn('[fbq] init with user failed', e);
  }
}

export function fbqTrack(event: StandardEvent, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  if (typeof window.fbq !== 'function') return;
  try {
    if (params) {
      window.fbq('track', event, params);
    } else {
      window.fbq('track', event);
    }
  } catch (e) {
    console.warn('[fbq] track failed', e);
  }
}
