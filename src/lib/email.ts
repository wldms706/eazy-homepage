import { formatUSD } from './paypal';
import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const FROM = 'EAZY 정지은 <hello@jjeen-eazy.com>';
const REPLY_TO = 'wldms706@gmail.com';

type PurchaseEmailParams = {
  to: string;
  buyerName?: string;
  productName: string;
  amount: number;
  orderId: string;
  couponCode?: string | null;
};

export async function sendHomepagePayPalReceipt(p: {
  to: string; buyerName: string; productName: string; amount: number;
  orderId: string; nextStepUrl: string;
}) {
  if (!resend) return { ok: false };
  const { error } = await resend.emails.send({
    from: FROM, to: p.to, replyTo: REPLY_TO,
    subject: `[EAZY] ${p.productName} · PayPal 결제 완료`,
    html: `<div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:28px;line-height:1.8">
      <h2>홈페이지 제작 결제가 완료됐어요</h2>
      <p>${escapeHtml(p.buyerName)} 원장님, 감사합니다.</p>
      <p>${escapeHtml(p.productName)}<br><strong>${formatUSD(p.amount)}</strong></p>
      <p>매장 정보·시술 소개·사진을 제작 요청서로 보내주세요.</p>
      <p><a href="${escapeHtml(p.nextStepUrl)}">제작 요청서 작성하러 가기 →</a></p>
      <p style="font-size:12px;color:#777">주문번호: ${escapeHtml(p.orderId)}</p>
    </div>`,
  });
  return { ok: !error };
}

export async function sendPurchaseEmail(params: PurchaseEmailParams): Promise<{ ok: boolean; id?: string; error?: string }> {
  if (!resend) {
    console.warn('[email] RESEND_API_KEY 없음 - 이메일 발송 건너뜀');
    return { ok: false, error: 'no_api_key' };
  }

  if (!params.to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(params.to)) {
    console.warn('[email] 잘못된 이메일 주소:', params.to);
    return { ok: false, error: 'invalid_email' };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: FROM,
      to: params.to,
      replyTo: REPLY_TO,
      subject: `[EAZY] ${params.productName} 결제 감사드려요 🎬`,
      html: renderPurchaseEmail(params),
    });

    if (error) {
      console.error('[email] Resend 응답 에러:', error);
      return { ok: false, error: String(error.message || error) };
    }

    console.log('[email] 발송 성공:', data?.id);
    return { ok: true, id: data?.id };
  } catch (e) {
    console.error('[email] 발송 예외:', e);
    return { ok: false, error: e instanceof Error ? e.message : 'unknown' };
  }
}

// 판매 발생 시 원장님(관리자)에게 알림 메일
const ADMIN_EMAIL = 'wldms706@gmail.com';

type AdminSaleParams = {
  currency?: 'KRW' | 'USD';
  productId: string;
  productName: string;
  amount: number;
  orderId: string;
  buyerName?: string | null;
  buyerPhone?: string | null;
  buyerEmail?: string | null;
};

export async function sendAdminSaleNotification(p: AdminSaleParams): Promise<{ ok: boolean; error?: string }> {
  if (!resend) {
    console.warn('[email] RESEND_API_KEY 없음 - 관리자 알림 건너뜀');
    return { ok: false, error: 'no_api_key' };
  }
  try {
    const seminarSession = p.productId === 'banfluencer-seminar'
      ? '1차 · 2026년 10월 26일'
      : p.productId === 'banfluencer-seminar-2'
        ? '2차 · 2026년 12월 10일'
        : null;
    const notificationProductName = seminarSession
      ? `반플루언서 ${seminarSession}`
      : p.productName;
    const kst = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' });
    const { error } = await resend.emails.send({
      from: FROM,
      to: ADMIN_EMAIL,
      subject: `💰 [판매알림] ${notificationProductName} · ${p.currency === 'USD' ? formatUSD(p.amount) : `${p.amount.toLocaleString()}원`}`,
      html: `
        <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px;">
          <h2 style="margin:0 0 4px;">💰 새 결제가 들어왔어요!</h2>
          <p style="color:#888;font-size:13px;margin:0 0 20px;">${kst}</p>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr><td style="padding:8px 0;color:#888;">상품</td><td style="padding:8px 0;font-weight:700;text-align:right;">${escapeHtml(notificationProductName)}</td></tr>
            <tr><td style="padding:8px 0;color:#888;">금액</td><td style="padding:8px 0;font-weight:900;text-align:right;color:#2A5FFF;">${p.currency === 'USD' ? formatUSD(p.amount) : `${p.amount.toLocaleString()}원`}</td></tr>
            <tr><td style="padding:8px 0;color:#888;">구매자</td><td style="padding:8px 0;text-align:right;">${escapeHtml(p.buyerName || '-')}</td></tr>
            <tr><td style="padding:8px 0;color:#888;">연락처</td><td style="padding:8px 0;text-align:right;">${escapeHtml(p.buyerPhone || '-')}</td></tr>
            <tr><td style="padding:8px 0;color:#888;">이메일</td><td style="padding:8px 0;text-align:right;">${escapeHtml(p.buyerEmail || '-')}</td></tr>
            <tr><td style="padding:8px 0;color:#888;">주문번호</td><td style="padding:8px 0;text-align:right;font-size:12px;color:#aaa;">${escapeHtml(p.orderId)}</td></tr>
          </table>
        </div>`,
    });
    if (error) {
      console.error('[email] 관리자 알림 에러:', error);
      return { ok: false, error: String(error.message || error) };
    }
    return { ok: true };
  } catch (e) {
    console.error('[email] 관리자 알림 예외:', e);
    return { ok: false, error: e instanceof Error ? e.message : 'unknown' };
  }
}

function renderPurchaseEmail(p: PurchaseEmailParams): string {
  const nameGreeting = p.buyerName ? `${escapeHtml(p.buyerName)} 원장님` : '원장님';
  const isReelsClass = p.productName.includes('릴스');

  const couponBlock = p.couponCode
    ? `
      <tr>
        <td style="padding: 24px 0 0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #FFF8E1 0%, #FFE0A3 100%); border-radius: 14px; border: 1px solid #FFD27A;">
            <tr>
              <td style="padding: 22px 24px; text-align: center;">
                <p style="margin: 0 0 8px; font-size: 12px; font-weight: 800; color: #7A5B00; letter-spacing: 1.5px;">🎁 SPECIAL GIFT · 블로그라이터 PRO</p>
                <p style="margin: 0 0 14px; font-size: 15px; font-weight: 700; color: #5C3D00; line-height: 1.6;">
                  30일 무료 이용권이 함께 발급됐어요!
                </p>
                <div style="display: inline-block; background: #1a1a1a; color: #FFD700; padding: 14px 26px; border-radius: 10px; font-size: 20px; font-weight: 900; letter-spacing: 3px; font-family: 'Courier New', monospace; margin-bottom: 14px;">
                  ${escapeHtml(p.couponCode)}
                </div>
                <p style="margin: 0 0 12px; font-size: 13px; color: #7A5B00; line-height: 1.7;">
                  아래 버튼 눌러서 쿠폰 등록하시면<br>블로그라이터 PRO 30일 무료로 쓰실 수 있어요.
                </p>
                <a href="https://blogwriter.co.kr/redeem" style="display: inline-block; background: #DC2743; color: #ffffff; padding: 12px 26px; border-radius: 100px; text-decoration: none; font-weight: 800; font-size: 14px;">
                  쿠폰 등록하러 가기 →
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>`
    : '';

  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>결제 감사드려요</title>
</head>
<body style="margin:0; padding:0; background:#f5f5f7; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Malgun Gothic', '맑은 고딕', sans-serif; color: #1a1a1a; -webkit-text-size-adjust: 100%;">
<div style="display:none; max-height:0; overflow:hidden;">${nameGreeting}, 결제해주셔서 감사합니다. 지금 바로 강의 시청하세요.</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #f5f5f7; padding: 40px 16px;">
  <tr>
    <td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%; background: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.06);">

        <!-- 헤더 -->
        <tr>
          <td style="background: linear-gradient(135deg, #DC2743 0%, #BC1888 100%); padding: 34px 32px; text-align: center;">
            <p style="margin: 0 0 6px; font-size: 12px; color: rgba(255,255,255,0.8); letter-spacing: 3px; font-weight: 800;">EAZY · 2기 오픈</p>
            <h1 style="margin: 0; font-size: 22px; color: #ffffff; font-weight: 900; line-height: 1.4;">결제해주셔서 감사드려요 🎬</h1>
          </td>
        </tr>

        <!-- 본문 -->
        <tr>
          <td style="padding: 32px;">
            <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.75; color: #1a1a1a;">
              <strong>${nameGreeting}</strong>, 안녕하세요.<br>
              EAZY 정지은입니다 :)
            </p>
            <p style="margin: 0 0 24px; font-size: 15px; line-height: 1.85; color: #444;">
              <strong>${escapeHtml(p.productName)}</strong> 결제해주셔서 진심으로 감사드려요.<br>
              지금 바로 강의를 시청하실 수 있어요.
            </p>

            <!-- 시청 안내 카드 -->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background: #FAFAFA; border-radius: 14px; margin-bottom: 8px;">
              <tr>
                <td style="padding: 22px 24px;">
                  <p style="margin: 0 0 12px; font-size: 12px; font-weight: 800; color: #DC2743; letter-spacing: 2px;">📺 강의 시청 방법</p>
                  <p style="margin: 0 0 6px; font-size: 14px; line-height: 1.85; color: #1a1a1a;">1. <strong>jjeen-eazy.com</strong> 접속</p>
                  <p style="margin: 0 0 6px; font-size: 14px; line-height: 1.85; color: #1a1a1a;">2. 결제하신 <strong>${escapeHtml(p.to)}</strong> 로 로그인</p>
                  <p style="margin: 0 0 18px; font-size: 14px; line-height: 1.85; color: #1a1a1a;">3. <strong>[내 강의실]</strong> → 강의 시청 시작</p>
                  <a href="https://www.jjeen-eazy.com/my-courses" style="display: inline-block; background: #1a1a1a; color: #ffffff; padding: 14px 28px; border-radius: 100px; text-decoration: none; font-weight: 800; font-size: 14px;">
                    내 강의실 바로가기 →
                  </a>
                </td>
              </tr>
            </table>

            ${couponBlock}

            ${isReelsClass ? `
            <!-- 학습 팁 (릴스 강의만) -->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top: 24px; background: #F0F7FF; border-radius: 14px; border-left: 4px solid #2A5FFF;">
              <tr>
                <td style="padding: 20px 22px;">
                  <p style="margin: 0 0 10px; font-size: 13px; font-weight: 800; color: #2A5FFF;">💡 원장님만의 학습 팁</p>
                  <p style="margin: 0; font-size: 13.5px; line-height: 1.85; color: #333;">
                    1강부터 순서대로 보시는 걸 추천드려요.<br>
                    <strong>3강 · 릴스 기획</strong>은 꼭 노트해두시고,<br>
                    <strong>6강 · 캡컷 편집</strong>은 실습하시면서 보세요!
                  </p>
                </td>
              </tr>
            </table>
            ` : ''}

            <!-- 카톡 채널 CTA -->
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top: 24px;">
              <tr>
                <td style="background: #FEE500; border-radius: 14px; padding: 20px 22px; text-align: center;">
                  <p style="margin: 0 0 8px; font-size: 14px; font-weight: 800; color: #1a1a1a;">💬 궁금한 거 있으시면</p>
                  <p style="margin: 0 0 14px; font-size: 13px; color: #333; line-height: 1.6;">
                    카카오톡 채널로 언제든 편하게 물어봐 주세요!
                  </p>
                  <a href="https://pf.kakao.com/_yCZQn" style="display: inline-block; background: #1a1a1a; color: #FEE500; padding: 12px 24px; border-radius: 100px; text-decoration: none; font-weight: 800; font-size: 13px;">
                    카톡 채널 문의하기 →
                  </a>
                </td>
              </tr>
            </table>

            <!-- 마무리 -->
            <p style="margin: 32px 0 0; font-size: 14px; line-height: 1.85; color: #555; text-align: center;">
              강의로 원장님 매장 매출이<br>
              한 단계 더 성장하시길 응원할게요 🔥<br><br>
              <strong style="color: #1a1a1a;">— 정지은 드림</strong>
            </p>
          </td>
        </tr>

        <!-- 주문 정보 -->
        <tr>
          <td style="padding: 0 32px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top: 1px solid #eee; margin-top: 8px;">
              <tr>
                <td style="padding: 20px 0 0;">
                  <p style="margin: 0 0 4px; font-size: 11px; color: #999;">주문번호: <span style="font-family: 'Courier New', monospace; color: #666;">${escapeHtml(p.orderId)}</span></p>
                  <p style="margin: 0; font-size: 11px; color: #999;">결제금액: <strong style="color: #1a1a1a;">${p.amount.toLocaleString()}원</strong></p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- 푸터 -->
        <tr>
          <td style="background: #f8f8f8; padding: 22px 32px; text-align: center; font-size: 11px; color: #999; line-height: 1.7;">
            <p style="margin: 0 0 6px;"><strong style="color: #666;">EAZY</strong> · 대표 정지은</p>
            <p style="margin: 0 0 6px;">wldms706@gmail.com · <a href="https://www.jjeen-eazy.com" style="color: #999; text-decoration: none;">www.jjeen-eazy.com</a></p>
            <p style="margin: 0;">본 메일은 결제 확인용 안내 메일입니다.</p>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

function escapeHtml(s: string): string {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c] as string));
}
