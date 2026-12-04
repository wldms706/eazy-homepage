import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { getProduct } from '@/lib/products';
import { paypalCents, PAYPAL_COUNTRIES } from '@/lib/paypal';

export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== request.nextUrl.origin) return NextResponse.json({ error: '잘못된 요청입니다.' }, { status: 403 });
  try {
    const auth = await createClient();
    const { data: { user } } = await auth.auth.getUser();
    if (!user) return NextResponse.json({ error: '로그인 후 결제해주세요.' }, { status: 401 });
    const clientKey = process.env.TOSS_PAYPAL_CLIENT_KEY;
    if (!clientKey || !process.env.TOSS_PAYPAL_SECRET_KEY || !process.env.TOSS_PAYPAL_MID) {
      return NextResponse.json({ error: 'PayPal 결제를 준비 중입니다. 잠시 후 다시 시도해주세요.' }, { status: 503 });
    }
    const body = await request.json();
    const productId = typeof body.productId === 'string' ? body.productId : '';
    const cents = paypalCents(productId);
    const product = getProduct(productId);
    if (cents === null || !product) return NextResponse.json({ error: 'PayPal 결제를 지원하지 않는 상품입니다.' }, { status: 400 });
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.replace(/[\s()+-]/g, '') : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const shopName = typeof body.shopName === 'string' ? body.shopName.trim() : '';
    const country = body.country;
    if (name.length < 2 || name.length > 100 || !/^[0-9]{8,15}$/.test(phone)
      || email.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      || !shopName || shopName.length > 100 || !PAYPAL_COUNTRIES.includes(country) || body.agree !== true) {
      return NextResponse.json({ error: '성함·국가번호를 포함한 연락처·이메일·샵 이름·거주 국가와 진행 방식 동의를 확인해주세요.' }, { status: 400 });
    }
    const orderId = `PP_${productId}_${randomUUID().replaceAll('-', '')}`;
    const db = createAdminClient();
    const { error } = await db.from('orders').insert({
      order_id: orderId, payment_key: `PENDING_${orderId}`, product_id: productId,
      product_name: product.name, amount: cents, user_id: user.id, buyer_name: name,
      buyer_phone: phone, buyer_email: email, status: 'pending',
      toss_data: { currency: 'USD', amount_unit: 'minor', provider: 'PAYPAL',
        totalAmount: cents / 100, shopName, country, terms_version: 'homepage-2026-09-30',
        terms_accepted_at: new Date().toISOString() },
    });
    if (error) return NextResponse.json({ error: '주문을 저장하지 못했습니다. 결제는 시작되지 않았으니 다시 시도해주세요.' }, { status: 503 });
    return NextResponse.json({ clientKey, orderId, orderName: product.name,
      customerKey: user.id, amount: cents / 100, currency: 'USD', name, email, country },
      { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ error: '결제 준비 중 오류가 발생했습니다. 다시 시도해주세요.' }, { status: 400 });
  }
}
