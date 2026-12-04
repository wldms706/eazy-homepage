import { SECOND_SEMINAR_PRODUCT_ID, SECOND_SEMINAR_PRICE, SECOND_SEMINAR_FORM_URL } from './seminar-survey';
import { createAdminClient } from './supabase/admin';

export type SeminarSmsOrder = {
  productId: string; baseAmount: number; amount: number; orderId: string;
  buyerName?: string; buyerPhone?: string;
};

export function seminarSmsPayload(order: SeminarSmsOrder) {
  const phone = order.buyerPhone?.replace(/\D/g, '') ?? '';
  if (order.productId !== SECOND_SEMINAR_PRODUCT_ID || order.baseAmount !== SECOND_SEMINAR_PRICE || order.amount !== SECOND_SEMINAR_PRICE || !/^01\d{8,9}$/.test(phone)) return null;
  const name = order.buyerName?.trim().replace(/[\r\n]/g, ' ') || '원장';
  return {
    orderId: order.orderId, productId: order.productId, amount: order.amount, phone,
    text: `[찐이지 반플루언서 2차 결제 완료]\n${name}님, ${order.amount.toLocaleString('ko-KR')}원 결제가 완료되었습니다.\n\n일정: 2026년 12월 10일(목) · 서울\n상세 장소와 시간은 추후 안내드립니다.\n\n참석 준비를 위해 2차 신청서를 꼭 제출해주세요.\n${SECOND_SEMINAR_FORM_URL}\n이미 제출하셨다면 다시 작성하지 않으셔도 됩니다.\n\n문의: https://pf.kakao.com/_yCZQn/chat`,
  };
}

// Unique internal order records claim each notification before the external side effect.
// Ambiguous timeouts stay recorded for review, so retries cannot send duplicate messages.
export async function sendSeminarPaymentSms(
  order: SeminarSmsOrder,
  db = createAdminClient(),
  send = fetch,
  webhook = process.env.SECOND_SEMINAR_SMS_WEBHOOK_URL,
) {
  const payload = seminarSmsPayload(order);
  if (!payload) return 'skipped';
  if (!webhook) throw new Error('Seminar SMS webhook is not configured');
  const notificationId = `_SMS_SEMINAR2_${order.orderId}`;
  const { error } = await db.from('orders').insert({
    order_id: notificationId, payment_key: notificationId,
    product_id: '_internal_seminar2_payment_sms', product_name: '반플루언서 2차 결제 문자',
    amount: 0, status: 'sms_processing',
    toss_data: { parent_order_id: order.orderId, started_at: new Date().toISOString() },
  });
  if (error?.code === '23505') return 'duplicate';
  if (error) throw new Error('Seminar SMS notification claim failed');
  try {
    const response = await send(webhook, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(20000),
    });
    const receipt = await response.json();
    if (!response.ok || receipt.accepted !== true) throw new Error('Seminar SMS was not acknowledged');
    const { error: saveError } = await db.from('orders').update({
      status: 'sms_accepted', toss_data: { parent_order_id: order.orderId, accepted_at: new Date().toISOString() },
    }).eq('order_id', notificationId);
    if (saveError) throw new Error('Seminar SMS receipt save failed');
    return 'accepted';
  } catch (error) {
    await db.from('orders').update({
      status: 'sms_needs_review', toss_data: { parent_order_id: order.orderId, checked_at: new Date().toISOString() },
    }).eq('order_id', notificationId);
    throw error;
  }
}
