import { onboardSetupOrder } from '@/lib/setup-onboarding';
import { setupIntakeForOrder } from '@/lib/setup-intake';
import { SECOND_SEMINAR_PRODUCT_ID, SECOND_SEMINAR_REFUND_VERSION, SECOND_SEMINAR_SALES_END } from '@/lib/seminar-survey';
import { createClient as createServerClient } from '@/lib/supabase/server';
import { acquireSeminarLock, getSeminarAvailability, SeminarCapacityError, SEMINAR_PRODUCT_ID, SEMINAR_WAITLIST_PATH } from '@/lib/seminar-capacity';
import { NextRequest, NextResponse, after } from 'next/server';
import { sendSeminarPaymentSms } from '@/lib/seminar-sms';
import { createAdminClient } from '@/lib/supabase/admin';
import { getProduct, findAddOnByAmount } from '@/lib/products';
import { isConsultingOpen } from '@/lib/launch';
import { getPricingInfo } from '@/lib/pricing';
import { issueCouponForProduct } from '@/lib/coupons';
import { sendPurchaseEmail, sendAdminSaleNotification } from '@/lib/email';

const TOSS_SECRET_KEY = process.env.TOSS_SECRET_KEY || '';

interface BuyerInfo {
  name?: string;
  phone?: string;
  email?: string;
  userId?: string;
  productId?: string;
  productName?: string;
  amount?: number;
  refundTermsVersion?: string;
  agreed?: boolean;
}

export async function POST(request: NextRequest) {
  let releaseLock: (() => Promise<void>) | undefined;
  let ambiguousPayment = false;
  try {
    const { paymentKey, orderId, amount, buyer } = (await request.json()) as {
      paymentKey?: string;
      orderId?: string;
      amount?: number;
      buyer?: BuyerInfo;
    };

    if (!paymentKey || !orderId || !amount) {
      return NextResponse.json({ error: '필수 정보가 누락되었습니다.' }, { status: 400 });
    }

    if (!TOSS_SECRET_KEY) {
      return NextResponse.json({ error: '결제 시스템 설정이 완료되지 않았습니다.' }, { status: 500 });
    }

    // 상품 ID 추출 (orderId 형식: ORDER_meta-ad-class_타임스탬프)
    const productId = orderId.split('_')[1];
    const product = getProduct(productId);

    if (!product) {
      return NextResponse.json({ error: '존재하지 않는 상품입니다.' }, { status: 400 });
    }

    if (productId === 'homepage-reels-package') {
      const auth = await createServerClient();
      const { data: { user } } = await auth.auth.getUser();
      if (!user || buyer?.userId !== user.id) return NextResponse.json({ error: '결제한 계정으로 로그인해주세요.' }, { status: 401 });
      if (!buyer?.agreed || buyer.refundTermsVersion !== 'homepage-reels-20261028') return NextResponse.json({ error: '제작 범위와 진행 방식을 확인해주세요.' }, { status: 400 });
      const db = createAdminClient();
      const { data: existing, error } = await db.from('orders').select('payment_key,amount,user_id,status').eq('order_id',orderId).maybeSingle();
      if (error) throw new Error('결제 내역 확인이 지연되고 있습니다.');
      if (existing) {
        if (existing.status !== 'paid' || existing.payment_key !== paymentKey || existing.amount !== amount || existing.user_id !== user.id) return NextResponse.json({ error: '주문 정보가 일치하지 않습니다.' }, { status: 400 });
        await grantPackageMetaCourse(orderId, paymentKey, user.id, buyer);
        return NextResponse.json({success:true,productType:product.type,productName:product.name,embedFormSrc:product.embedFormSrc,nextStepUrl:product.nextStepUrl,nextStepLabel:product.nextStepLabel,nextStepDesc:product.nextStepDesc,orderId,amount});
      }
    }

    // 기존 탭이나 직접 승인 요청도 토스 승인·주문 저장 전에 차단한다.
    if (productId === 'consulting-1on1' && !isConsultingOpen()) {
      return NextResponse.json({ code: 'CONSULTING_CLOSED', error: '1:1 컨설팅 신규 신청과 결제가 일시 중단되었습니다.' }, { status: 409 });
    }

    // 이전 가격으로 결제 완료된 주문의 재확인은 저장된 주문 정보로 검증한다.
    if (productId === SEMINAR_PRODUCT_ID || productId === SECOND_SEMINAR_PRODUCT_ID) {
      const auth = await createServerClient();
      const { data: { user } } = await auth.auth.getUser();
      if (!user || buyer?.userId !== user.id) {
        return NextResponse.json({ error: '로그인 정보를 확인해주세요. 다시 로그인 후 진행해주세요.' }, { status: 401 });
      }
      const db = createAdminClient();
      const { data: existing, error: lookupError } = await db.from('orders')
        .select('order_id, payment_key, amount, user_id').eq('order_id', orderId).eq('status', 'paid').maybeSingle();
      if (lookupError) throw new Error('결제 내역 확인이 지연되고 있습니다.');
      if (existing) {
        if (existing.payment_key !== paymentKey || existing.amount !== amount || existing.user_id !== user.id) {
          return NextResponse.json({ error: '주문 정보가 일치하지 않습니다.' }, { status: 400 });
        }
        return NextResponse.json({ success: true, productType: product.type, productName: product.name,
          embedFormSrc: product.embedFormSrc ?? null, nextStepUrl: product.nextStepUrl ?? null,
          nextStepDesc: product.nextStepDesc ?? null, nextStepLabel: product.nextStepLabel ?? null,
          orderId, amount, couponCode: null });
      }
    }

    // 금액 변조 방지 — 현재 적용가(런칭가 또는 정상가)와 일치해야 함
    // 선택 옵션(촬영 출장비 등)이 있는 상품은 "기본가 + 서버가 가진 옵션 금액"만 허용
    const pricing = await getPricingInfo(productId);

    // 현재가 + 과거 신청자용 가격(legacyPrices)을 모두 기준가로 본다
    const basePrices = [pricing.price, ...(product.legacyPrices ?? [])];
    let addOn: { id: string; label: string; price: number } | null = null;
    let matchedBase = basePrices.find((b) => b === amount) ?? null;
    if (matchedBase === null) {
      for (const b of basePrices) {
        const found = findAddOnByAmount(productId, amount, b);
        if (found) { addOn = found; matchedBase = b; break; }
      }
    }

    if (matchedBase === null) {
      return NextResponse.json({
        error: pricing.isLaunch
          ? `런칭가 적용 시점이 변경됐어요. 현재 가격: ${pricing.price.toLocaleString()}원. 새로고침 후 다시 시도해주세요.`
          : `결제 금액이 일치하지 않습니다. 현재 가격: ${pricing.price.toLocaleString()}원`,
      }, { status: 400 });
    }

    // 주문·메일에 표시할 이름 (옵션 선택 시 옵션명 병기)
    const orderName = addOn && addOn.price > 0 ? `${product.name} + ${addOn.label}` : product.name;

    if (productId === SEMINAR_PRODUCT_ID || productId === SECOND_SEMINAR_PRODUCT_ID) {
      if (productId === SECOND_SEMINAR_PRODUCT_ID) {
        if (Date.now() >= new Date(SECOND_SEMINAR_SALES_END).getTime()) {
          return NextResponse.json({ error: '2차 세미나 온라인 결제가 마감되었습니다.' }, { status: 409 });
        }
        if (!buyer?.agreed || buyer.refundTermsVersion !== SECOND_SEMINAR_REFUND_VERSION) {
          return NextResponse.json({ error: '2차 일정과 환불 기준을 확인하고 다시 결제해주세요.' }, { status: 400 });
        }
      }
      const db = createAdminClient();
      const second = productId === SECOND_SEMINAR_PRODUCT_ID;
      releaseLock = await acquireSeminarLock(orderId, db, second);
      if ((await getSeminarAvailability(db, second)).soldOut) throw new SeminarCapacityError('SEMINAR_SOLD_OUT', second);
      ambiguousPayment = true;
    }

    // 토스에 결제 승인 요청
    const tossResponse = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(TOSS_SECRET_KEY + ':').toString('base64')}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': orderId,
      },
      body: JSON.stringify({ paymentKey, orderId, amount }),
    });

    const tossData = await tossResponse.json();

    if (!tossResponse.ok) {
      // A server-side timeout may still have approved payment; keep the lock for reconciliation.
      if (tossResponse.status < 500) ambiguousPayment = false;
      console.error('토스 승인 실패:', tossData);
      return NextResponse.json({ error: tossData.message || '결제 승인에 실패했습니다.' }, { status: 400 });
    }

    // Seminar orders must be saved before another seat can be sold.
    try {
      const supabase = createAdminClient();
      const { error: orderSaveError } = await supabase.from('orders').insert({
        order_id: orderId,
        payment_key: paymentKey,
        product_id: productId,
        product_name: orderName,
        amount,
        user_id: buyer?.userId || null,
        buyer_name: buyer?.name || null,
        buyer_phone: buyer?.phone || null,
        buyer_email: buyer?.email || null,
        status: 'paid',
        toss_data: productId === SECOND_SEMINAR_PRODUCT_ID
          ? { ...tossData, seminar_session: 2, seminar_date: '2026-12-10', refund_terms_version: SECOND_SEMINAR_REFUND_VERSION, terms_accepted_at: new Date().toISOString() }
          : addOn ? { ...tossData, add_on: addOn } : tossData,
      });

      if (productId === SEMINAR_PRODUCT_ID || productId === SECOND_SEMINAR_PRODUCT_ID) {
        if (orderSaveError) throw new Error('결제 내역 저장을 확인 중입니다. 중복 결제하지 마시고 관리자에게 문의해주세요.');
        ambiguousPayment = false;
        await releaseLock?.();
        releaseLock = undefined;
      }

      if (productId === 'homepage-reels-package') {
        if (orderSaveError) throw new Error('결제 승인 후 주문 저장을 확인 중입니다. 중복 결제하지 말고 다시 확인해주세요.');
        await grantPackageMetaCourse(orderId, paymentKey, buyer!.userId!, buyer!);
      }

      // Only a newly persisted, approved full-price order schedules a purchase SMS.
      if (!orderSaveError && productId === SECOND_SEMINAR_PRODUCT_ID && matchedBase === product.price) {
        after(async () => {
          try {
            await sendSeminarPaymentSms({ productId, baseAmount: matchedBase!, amount, orderId, buyerName: buyer?.name, buyerPhone: buyer?.phone });
          } catch {
            console.error('반플루언서 2차 결제 문자 처리 확인 필요:', orderId);
          }
        });
      }

      // 세트 상품 결제 시 · 포함된 개별 강의 권한 자동 부여
      // higgsfield-plus-reels = 힉스필드 + 릴스 세트
      if (productId === 'higgsfield-plus-reels' && buyer?.userId) {
        const bundleIds = ['higgsfield-class', 'reels-class'];
        for (const bundleProductId of bundleIds) {
          const bundleProduct = getProduct(bundleProductId);
          if (!bundleProduct) continue;
          await supabase.from('orders').insert({
            order_id: `BUNDLE_${bundleProductId}_${orderId}`,
            payment_key: `BUNDLE_${paymentKey}`,
            product_id: bundleProductId,
            product_name: bundleProduct.name,
            amount: 0, // 세트 안 개별 강의는 0원 (실제 결제는 세트 상품에)
            user_id: buyer.userId,
            buyer_name: buyer?.name || null,
            buyer_phone: buyer?.phone || null,
            buyer_email: buyer?.email || null,
            status: 'paid',
            toss_data: { bundle_parent_order_id: orderId, bundle_amount: amount },
          });
        }
      }

      // EAZY SETUP 구매자 특전 — 사전상담지 2종 + 릴스·힉스필드 강의 자동 지급
      // (블로그라이터 6개월 쿠폰은 아래 issueCouponForProduct 에서 별도 발급)
      if (productId === 'silhang-making' && buyer?.userId) {
        const giftIds = ['pre-consult-guide', 'lip-pre-consult-guide', 'reels-class', 'higgsfield-class'];
        for (const giftId of giftIds) {
          const gift = getProduct(giftId);
          if (!gift) continue;
          const { data: owned } = await supabase
            .from('orders')
            .select('order_id')
            .eq('user_id', buyer.userId)
            .eq('product_id', giftId)
            .eq('status', 'paid')
            .maybeSingle();
          if (owned) continue;
          await supabase.from('orders').insert({
            order_id: `GRANT_${giftId}_${orderId}`,
            payment_key: `GRANT_${paymentKey}_${giftId}`,
            product_id: giftId,
            product_name: gift.name,
            amount: 0,
            user_id: buyer.userId,
            buyer_name: buyer?.name || null,
            buyer_phone: buyer?.phone || null,
            buyer_email: buyer?.email || null,
            status: 'paid',
            toss_data: { granted: true, reason: 'EAZY SETUP 구매자 특전', parent_order_id: orderId },
          });
        }
      }

      // 릴스 강의 = 힉스필드 강의 영구 묶음 (릴스 사면 힉스필드 항상 자동 포함)
      if (productId === 'reels-class' && buyer?.userId) {
        const { data: hasHiggs } = await supabase
          .from('orders')
          .select('order_id')
          .eq('user_id', buyer.userId)
          .eq('product_id', 'higgsfield-class')
          .eq('status', 'paid')
          .maybeSingle();
        if (!hasHiggs) {
          const higgs = getProduct('higgsfield-class');
          await supabase.from('orders').insert({
            order_id: `BUNDLE_higgsfield-class_${orderId}`,
            payment_key: `BUNDLE_${paymentKey}`,
            product_id: 'higgsfield-class',
            product_name: higgs?.name || '힉스필드로 이미지→영상 만들기',
            amount: 0, // 릴스 강의에 묶음 포함 (실제 결제는 릴스 가격에)
            user_id: buyer.userId,
            buyer_name: buyer?.name || null,
            buyer_phone: buyer?.phone || null,
            buyer_email: buyer?.email || null,
            status: 'paid',
            toss_data: { bundle: true, parent_order_id: orderId, reason: '릴스 강의 = 힉스필드 영구 묶음' },
          });
        }
      }
    } catch (dbErr) {
      if (productId === SEMINAR_PRODUCT_ID || productId === SECOND_SEMINAR_PRODUCT_ID || productId === 'homepage-reels-package') throw dbErr;
      console.error('DB 저장 실패 (결제는 완료됨):', dbErr);
    }

    // 쿠폰 자동 발급 (릴스 강의 → 블로그라이터 PRO 30일 등)
    let issuedCoupon: string | null = null;
    try {
      issuedCoupon = await issueCouponForProduct(productId, buyer?.userId);
    } catch (couponErr) {
      console.error('쿠폰 발급 실패 (결제는 완료됨):', couponErr);
    }

    if (productId === 'silhang-making') {
      after(async () => {
        try { await onboardSetupOrder(orderId); }
        catch { console.error('이지셋업 자동 시작 안내 확인 필요:', orderId); }
      });
    }

    // 결제 완료 이메일 자동 발송 (실패해도 결제는 성공 처리)
    if (buyer?.email && productId !== 'silhang-making') {
      try {
        await sendPurchaseEmail({
          to: buyer.email,
          buyerName: buyer.name,
          productName: orderName,
          amount,
          orderId,
          couponCode: issuedCoupon,
        });
      } catch (emailErr) {
        console.error('이메일 발송 실패 (결제는 완료됨):', emailErr);
      }
    }

    // 원장님(관리자) 판매 알림 메일 (실패해도 결제는 성공 처리)
    try {
      await sendAdminSaleNotification({
        productId: product.id,
        productName: orderName,
        amount,
        orderId,
        buyerName: buyer?.name || null,
        buyerPhone: buyer?.phone || null,
        buyerEmail: buyer?.email || null,
      });
    } catch (adminErr) {
      console.error('관리자 알림 실패 (결제는 완료됨):', adminErr);
    }

    return NextResponse.json({
      success: true,
      productType: product.type,
      productName: orderName,
      embedFormSrc: productId === 'silhang-making' ? setupIntakeForOrder(orderId) : product.embedFormSrc ?? null,
      videoUrl: product.videoUrl ?? null,
      fileUrl: product.fileUrl ?? null,
      fileName: product.fileName ?? null,
      fileSize: product.fileSize ?? null,
      nextStepUrl: product.nextStepUrl ?? null,
      nextStepDesc: product.nextStepDesc ?? null,
      nextStepLabel: product.nextStepLabel ?? null,
      bookingUrl: product.bookingUrl ?? null,
      bookingLabel: product.bookingLabel ?? null,
      bookingCal: product.bookingCal ?? null,
      orderId,
      amount,
      couponCode: issuedCoupon,
    });
  } catch (err) {
    if (err instanceof SeminarCapacityError) {
      return NextResponse.json({ error: err.message, code: err.code,
        redirectUrl: err.code === 'SEMINAR_SOLD_OUT' ? SEMINAR_WAITLIST_PATH : undefined }, { status: 409 });
    }
    console.error('결제 승인 처리 오류:', err);
    return NextResponse.json({ error: err instanceof Error ? err.message : '서버 오류가 발생했습니다.' }, { status: 500 });
  } finally {
    if (releaseLock && !ambiguousPayment) {
      try { await releaseLock(); } catch (error) { console.error('세미나 잠금 확인 필요:', error); }
    }
  }
}

async function grantPackageMetaCourse(orderId: string, paymentKey: string, userId: string, buyer: BuyerInfo) {
  const db = createAdminClient();
  const grantId = `GRANT_meta-ad-class_${orderId}`;
  const { data: owned, error: lookupError } = await db.from('orders').select('order_id').eq('order_id', grantId).maybeSingle();
  if (lookupError) throw new Error('강의 권한 확인이 지연되고 있습니다.');
  if (owned) return;
  const course = getProduct('meta-ad-class')!;
  const { error } = await db.from('orders').insert({order_id:grantId,payment_key:`GRANT_${paymentKey}_meta-ad-class`,product_id:course.id,product_name:course.name,amount:0,user_id:userId,buyer_name:buyer.name || null,buyer_phone:buyer.phone || null,buyer_email:buyer.email || null,status:'paid',toss_data:{granted:true,parent_order_id:orderId,reason:'홈페이지 + 릴스 3편 제작 패키지 포함 강의'}});
  if (error && error.code !== '23505') throw new Error('결제는 완료되었으며 강의 권한 지급을 확인 중입니다. 다시 결제하지 말고 결제 완료 화면을 새로고침해주세요.');
}
