import { Resend } from 'resend';
import { createAdminClient } from './supabase/admin';
import { issueCouponForProduct } from './coupons';
import { getProduct } from './products';
import { SETUP_FOURTH_FORM_URL } from './setup-intake';
import { SETUP_CAL_LINK } from './cal-booking';

// Only new registrations enter the automation; past customers are never bulk messaged.
export const SETUP_ONBOARDING_START = '2026-12-02T06:21:40.000Z';
export const SETUP_GIFTS = ['pre-consult-guide', 'lip-pre-consult-guide', 'reels-class', 'higgsfield-class'];
export type SetupWelcome = { name: string; email: string; coupon: string; formUrl: string };
export function setupWelcomeText(p: SetupWelcome) {
  return `${p.name || '원장'}님, 이지셋업 시작 안내드립니다 :)\n\n가입 이메일: ${p.email}\n\n1. 나의 강의실\nhttps://www.jjeen-eazy.com/my-courses\n위 이메일로 로그인해 주세요. 릴스 강의와 사전상담 강의를 꼭 시청하시고, 사전상담 PDF도 다운로드하셔서 실제 상담하듯 연습해 주세요.\n\n2. 블로그라이터 PRO 6개월\n쿠폰번호: ${p.coupon}\n쿠폰 등록: https://www.blogwriter.co.kr/redeem\n같은 이메일로 로그인하신 뒤 쿠폰을 등록해 주세요. 이미 등록하셨다면 다시 등록하지 않으셔도 됩니다.\n\n3. 제작 기획폼 작성\n${p.formUrl}\n이미 작성하셨다면 다시 제출하지 않으셔도 됩니다.\n\n4. 1:1 줌미팅 예약\nhttps://cal.com/${SETUP_CAL_LINK}\n기획폼 작성 후 예약 가능한 시간을 선택해 주세요. 이미 예약하셨다면 기존 일정을 유지해 주세요.\n\n문의: https://pf.kakao.com/_yCZQn/chat\n감사합니다. EAZY 정지은 드림`;
}

export async function sendSetupWelcome(p: SetupWelcome, orderId: string, db = createAdminClient(), send = async (text: string, to: string, key: string) => {
  if (!process.env.RESEND_API_KEY) throw new Error('email_not_configured');
  const { data, error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: 'EAZY 정지은 <hello@jjeen-eazy.com>', to, replyTo: 'wldms706@gmail.com',
    subject: '[EAZY SETUP] 강의실·6개월 쿠폰·기획폼·미팅 예약 안내', text,
  }, { idempotencyKey: key });
  if (error || !data?.id) throw new Error('welcome_email_not_accepted');
  return data.id;
}) {
  const notificationId = `_SETUP_WELCOME_${p.email.trim().toLowerCase()}`;
  const snapshot = { ...p, text: setupWelcomeText(p), parent_order_id: orderId, started_at: new Date().toISOString() };
  const { error } = await db.from('orders').insert({
    order_id: notificationId, payment_key: notificationId, product_id: '_internal_setup_welcome',
    product_name: '이지셋업 시작 안내', amount: 0, status: 'welcome_processing', toss_data: snapshot,
  });
  let message = snapshot;
  if (error) {
    if (error.code !== '23505') throw new Error('welcome_claim_failed');
    const { data: existing, error: readError } = await db.from('orders').select('status,toss_data').eq('order_id', notificationId).single();
    if (readError || !existing) throw new Error('welcome_ledger_unavailable');
    if (existing.status === 'welcome_sent') return 'already_sent';
    message = existing.toss_data as typeof snapshot;
    // Use the original payload/key for provider deduplication. Never retry beyond its window.
    if (!message.started_at || Date.now() - Date.parse(message.started_at) > 23 * 3600 * 1000) return 'needs_review';
  }
  try {
    const id = await send(message.text, message.email, notificationId);
    const { error: saveError } = await db.from('orders').update({ status: 'welcome_sent', toss_data: { ...message, email_id: id, accepted_at: new Date().toISOString() } }).eq('order_id', notificationId);
    if (saveError) throw new Error('welcome_receipt_save_failed');
    return 'sent';
  } catch (error) {
    await db.from('orders').update({ status: 'welcome_needs_review' }).eq('order_id', notificationId);
    throw error;
  }
}

export async function onboardSetupOrder(orderId: string, db = createAdminClient()) {
  const { data: order, error } = await db.from('orders').select('order_id,product_id,status,user_id,buyer_email,buyer_name,buyer_phone,created_at').eq('order_id', orderId).maybeSingle();
  if (error) throw new Error('setup_order_lookup_failed');
  if (!order || order.product_id !== 'silhang-making' || order.status !== 'paid') return 'skipped';
  if (order.created_at < SETUP_ONBOARDING_START) return 'legacy_skipped';
  const email = order.buyer_email?.trim().toLowerCase();
  if (!email) return 'awaiting_email';
  const { data: sent } = await db.from('orders').select('status').eq('order_id', `_SETUP_WELCOME_${email}`).eq('status', 'welcome_sent').maybeSingle();
  if (sent) return 'already_sent';
  let userId = order.user_id;
  if (!userId) {
    // Admin-only lookup also finds registered customers with no earlier purchase.
    for (let page = 1; ; page++) {
      const { data, error: authError } = await db.auth.admin.listUsers({ page, perPage: 1000 });
      if (authError) throw new Error('setup_account_lookup_failed');
      userId = data.users.find((u) => u.email?.toLowerCase() === email)?.id;
      if (userId || data.users.length < 1000) break;
    }
    if (!userId) return 'awaiting_signup';
    const { error: linkError } = await db.from('orders').update({ user_id: userId }).eq('order_id', orderId).is('user_id', null);
    if (linkError) throw new Error('setup_order_link_failed');
  }
  const { data: account, error: accountError } = await db.auth.admin.getUserById(userId);
  if (accountError || account.user?.email?.toLowerCase() !== email) throw new Error('setup_account_mismatch');
  for (const productId of SETUP_GIFTS) {
    const { data: owned, error: ownError } = await db.from('orders').select('order_id').eq('user_id', userId).eq('product_id', productId).eq('status', 'paid').limit(1).maybeSingle();
    if (ownError) throw new Error('setup_access_lookup_failed');
    if (owned) continue;
    const grantId = `GRANT_${productId}_${orderId}`;
    const { error: grantError } = await db.from('orders').insert({ order_id: grantId, payment_key: grantId, product_id: productId, product_name: getProduct(productId)!.name, amount: 0, status: 'paid', user_id: userId, buyer_email: email, buyer_name: order.buyer_name, buyer_phone: order.buyer_phone, toss_data: { granted: true, parent_order_id: orderId, reason: 'EAZY SETUP 구매자 특전' } });
    if (grantError && grantError.code !== '23505') throw new Error('setup_access_grant_failed');
  }
  const coupon = await issueCouponForProduct('silhang-making', userId);
  if (!coupon) throw new Error('setup_coupon_not_ready');
  return sendSetupWelcome({ name: order.buyer_name || '원장', email, coupon, formUrl: SETUP_FOURTH_FORM_URL }, orderId, db);
}
