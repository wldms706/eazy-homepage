import { onboardSetupOrder } from '@/lib/setup-onboarding';
import { SECOND_SEMINAR_PRODUCT_ID } from '@/lib/seminar-survey';
import { acquireSeminarLock, getSeminarAvailability, SeminarCapacityError, SEMINAR_PRODUCT_ID } from '@/lib/seminar-capacity';
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { isAdminEmail } from '@/lib/admin';
import { getProduct } from '@/lib/products';
import { getPricingInfo } from '@/lib/pricing';
import { sendPurchaseEmail } from '@/lib/email';
import { formatOrderAmount } from '@/lib/paypal';

// 계좌이체 등 수동 결제 건을 주문으로 등록한다.
// 카드 결제(toss)와 같은 orders 행을 만들어서, 내 강의실·진행 단계가 똑같이 열리게 한다.

async function checkAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user && isAdminEmail(user.email) ? user : null;
}

export async function POST(request: NextRequest) {
  const adminUser = await checkAdmin();
  if (!adminUser) return NextResponse.json({ error: '권한 없음' }, { status: 403 });

  const {
    productId, addOnId, name, phone, email, shopName, memo, sendEmail,
  } = (await request.json()) as {
    productId?: string;
    addOnId?: string;
    name?: string;
    phone?: string;
    email?: string;
    shopName?: string;
    memo?: string;
    sendEmail?: boolean;
  };

  if (!productId || !name?.trim() || !email?.trim()) {
    return NextResponse.json({ error: '상품 · 성함 · 이메일은 필수입니다.' }, { status: 400 });
  }

  const product = getProduct(productId);
  if (!product) {
    return NextResponse.json({ error: '존재하지 않는 상품입니다.' }, { status: 400 });
  }

  // 금액은 서버가 계산한다 (화면에서 넘어온 값을 믿지 않음)
  const pricing = await getPricingInfo(productId);
  const addOn = addOnId && addOnId !== 'none'
    ? product.addOns?.find((a) => a.id === addOnId) ?? null
    : null;
  if (addOnId && addOnId !== 'none' && !addOn) {
    return NextResponse.json({ error: '존재하지 않는 옵션입니다.' }, { status: 400 });
  }
  const amount = pricing.price + (addOn?.price ?? 0);

  const admin = createAdminClient();
  const cleanEmail = email.trim().toLowerCase();
  const phoneClean = (phone || '').replace(/-/g, '');

  // 이미 같은 상품을 결제한 이력이 있으면 중복 등록을 막는다
  const { data: existing } = await admin
    .from('orders')
    .select('order_id, created_at, amount, toss_data')
    .eq('product_id', productId)
    .eq('buyer_email', cleanEmail)
    .eq('status', 'paid')
    .limit(1)
    .maybeSingle();

  if (existing) {
    return NextResponse.json({
      error: `이미 등록된 주문이 있습니다. (${existing.order_id} · ${formatOrderAmount(Number(existing.amount), existing.toss_data)} · ${new Date(existing.created_at).toLocaleDateString('ko-KR')})`,
    }, { status: 409 });
  }

  // 같은 이메일로 결제한 이력이 있으면 그 회원 계정에 붙인다.
  // 없으면 user_id를 비워두고, 나중에 로그인할 때 link-orders가 자동 연결한다.
  const { data: known } = await admin
    .from('orders')
    .select('user_id')
    .eq('buyer_email', cleanEmail)
    .not('user_id', 'is', null)
    .limit(1)
    .maybeSingle();

  const orderId = `ORDER_${productId}${productId === 'silhang-making' ? '_cohort4' : ''}_${Date.now()}`;
  const orderName = addOn && addOn.price > 0 ? `${product.name} + ${addOn.label}` : product.name;

  let releaseLock: (() => Promise<void>) | undefined;
  try {
    if (productId === SEMINAR_PRODUCT_ID || productId === SECOND_SEMINAR_PRODUCT_ID) {
      const second = productId === SECOND_SEMINAR_PRODUCT_ID;
      releaseLock = await acquireSeminarLock(orderId, admin, second);
      if ((await getSeminarAvailability(admin, second)).soldOut) throw new SeminarCapacityError('SEMINAR_SOLD_OUT', second);
    }
  const { error: insertError } = await admin.from('orders').insert({
    order_id: orderId,
    payment_key: `BANK_TRANSFER_${Date.now()}`,
    product_id: productId,
    product_name: orderName,
    amount,
    user_id: known?.user_id ?? null,
    buyer_name: name.trim(),
    buyer_phone: phoneClean || null,
    buyer_email: cleanEmail,
    status: 'paid',
    toss_data: {
      manual: true,
      method: 'bank_transfer',
      registered_by: adminUser.email,
      registered_at: new Date().toISOString(),
      add_on: addOn,
      shop_name: shopName || null,
      memo: memo || null,
    },
  });

  if (insertError) {
    console.error('수동 주문 등록 실패:', insertError);
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  // 구매 확인 메일 (카드 결제와 동일한 안내)
  let emailSent = false;
  let onboardingStatus: string | null = null;
  if (productId === 'silhang-making') {
    try {
      onboardingStatus = await onboardSetupOrder(orderId);
      emailSent = onboardingStatus === 'sent' || onboardingStatus === 'already_sent';
    } catch {
      onboardingStatus = 'needs_review';
      console.error('이지셋업 수동 등록 시작 안내 확인 필요:', orderId);
    }
  } else if (sendEmail) {
    try {
      const result = await sendPurchaseEmail({
        to: cleanEmail,
        buyerName: name.trim(),
        productName: orderName,
        amount,
        orderId,
        couponCode: null,
      });
      emailSent = result.ok;
    } catch (err) {
      console.error('구매 메일 발송 실패 (등록은 완료됨):', err);
    }
  }

  return NextResponse.json({
    success: true,
    orderId,
    amount,
    orderName,
    linkedToAccount: !!known?.user_id,
    emailSent,
    onboardingStatus,
  });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : '등록에 실패했습니다.' },
      { status: error instanceof SeminarCapacityError ? 409 : 503 });
  } finally {
    if (releaseLock) {
      try { await releaseLock(); } catch (error) { console.error('세미나 잠금 확인 필요:', error); }
    }
  }
}

// 최근 수동 등록 건 조회
export async function GET() {
  const adminUser = await checkAdmin();
  if (!adminUser) return NextResponse.json({ error: '권한 없음' }, { status: 403 });

  const admin = createAdminClient();
  const { data } = await admin
    .from('orders')
    .select('order_id, product_id, product_name, amount, buyer_name, buyer_email, user_id, created_at, toss_data')
    .like('payment_key', 'BANK_TRANSFER_%')
    .eq('status', 'paid')
    .order('created_at', { ascending: false })
    .limit(30);

  return NextResponse.json({ orders: data ?? [] });

}
