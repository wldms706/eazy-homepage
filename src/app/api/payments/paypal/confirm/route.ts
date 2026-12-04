import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { getProduct } from '@/lib/products';
import { paypalCents, usdCents, validPayPalPayment } from '@/lib/paypal';
import { sendHomepagePayPalReceipt, sendAdminSaleNotification } from '@/lib/email';

export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== request.nextUrl.origin) return NextResponse.json({ error: '잘못된 요청입니다.' }, { status: 403 });
  try {
    const auth = await createClient();
    const { data: { user } } = await auth.auth.getUser();
    if (!user) return NextResponse.json({ error: '결제한 계정으로 로그인한 뒤 이 페이지를 다시 열어주세요.' }, { status: 401 });
    const { orderId, paymentKey, amount } = await request.json();
    if (typeof orderId !== 'string' || !/^PP_[a-z-]+_[a-f0-9]{32}$/.test(orderId)
      || typeof paymentKey !== 'string' || paymentKey.length < 1 || paymentKey.length > 200 || usdCents(amount) === null) {
      return NextResponse.json({ error: '결제 정보가 올바르지 않습니다.' }, { status: 400 });
    }
    const secret = process.env.TOSS_PAYPAL_SECRET_KEY;
    const mid = process.env.TOSS_PAYPAL_MID;
    if (!secret || !mid) return NextResponse.json({ error: '결제 설정을 확인 중입니다. 중복 결제하지 말고 관리자에게 문의해주세요.' }, { status: 503 });
    const db = createAdminClient();
    const { data: order, error } = await db.from('orders').select('*')
      .eq('order_id', orderId).eq('user_id', user.id).maybeSingle();
    if (error) return NextResponse.json({ error: '주문 확인이 지연되고 있습니다. 잠시 후 다시 확인해주세요.' }, { status: 503 });
    if (!order || paypalCents(order.product_id) === null || order.toss_data?.currency !== 'USD'
      || order.toss_data?.amount_unit !== 'minor' || order.amount !== usdCents(amount)) {
      return NextResponse.json({ error: '주문 또는 결제 금액이 일치하지 않습니다.' }, { status: 400 });
    }
    const product = getProduct(order.product_id)!;
    const response = { success: true, orderId, productName: order.product_name,
      amount: order.amount / 100, currency: 'USD', nextStepUrl: product.nextStepUrl,
      nextStepLabel: product.nextStepLabel, nextStepDesc: product.nextStepDesc };
    if (order.status === 'paid') {
      if (order.payment_key !== paymentKey) return NextResponse.json({ error: '결제 정보가 일치하지 않습니다.' }, { status: 400 });
      return NextResponse.json(response);
    }
    if (order.status !== 'pending') return NextResponse.json({ error: '이미 처리된 주문입니다. 관리자에게 문의해주세요.' }, { status: 409 });

    // Same order always uses the same idempotency key. A timeout must never
    // turn into a new payment request; retry this confirmation instead.
    const result = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
      method: 'POST', headers: { Authorization: `Basic ${Buffer.from(secret + ':').toString('base64')}`,
        'Content-Type': 'application/json', 'Idempotency-Key': orderId },
      body: JSON.stringify({ orderId, paymentKey, amount: order.amount / 100 }),
      signal: AbortSignal.timeout(20000),
    });
    const payment = await result.json();
    if (!result.ok) return NextResponse.json({ error: 'PayPal 승인 확인이 완료되지 않았습니다. 중복 결제하지 말고 잠시 후 다시 확인하거나 관리자에게 문의해주세요.' }, { status: 502 });
    if (!validPayPalPayment(payment, { orderId, paymentKey, cents: order.amount, mid })) {
      return NextResponse.json({ error: '결제 결과를 확인 중입니다. 다시 결제하지 말고 관리자에게 문의해주세요.' }, { status: 502 });
    }
    const { data: saved, error: saveError } = await db.from('orders').update({
      status: 'paid', payment_key: paymentKey,
      toss_data: { ...order.toss_data, ...payment, amount_unit: 'minor' },
    }).eq('id', order.id).eq('user_id', user.id).eq('status', 'pending').select('id');
    if (saveError) return NextResponse.json({ error: '결제 승인 후 주문 저장을 확인 중입니다. 중복 결제하지 말고 다시 확인해주세요.' }, { status: 503 });
    if (!saved?.length) {
      const { data: concurrent, error: concurrentError } = await db.from('orders')
        .select('status, payment_key').eq('id', order.id).eq('user_id', user.id).maybeSingle();
      if (concurrentError || concurrent?.status !== 'paid' || concurrent.payment_key !== paymentKey) {
        return NextResponse.json({ error: '주문 상태를 확인 중입니다. 중복 결제하지 말고 관리자에게 문의해주세요.' }, { status: 503 });
      }
    }
    if (saved?.length) {
      // Only the request that changes pending -> paid sends notifications.
      await Promise.allSettled([
        sendHomepagePayPalReceipt({ to: order.buyer_email, buyerName: order.buyer_name,
          productName: order.product_name, amount: order.amount / 100, orderId,
          nextStepUrl: product.nextStepUrl! }),
        sendAdminSaleNotification({ productId: order.product_id, productName: order.product_name,
          amount: order.amount / 100, currency: 'USD', orderId, buyerName: order.buyer_name,
          buyerPhone: order.buyer_phone, buyerEmail: order.buyer_email }),
      ]);
    }
    return NextResponse.json(response);
  } catch {
    return NextResponse.json({ error: '승인 확인이 지연되고 있습니다. 중복 결제하지 말고 잠시 후 다시 확인해주세요.' }, { status: 503 });
  }
}
