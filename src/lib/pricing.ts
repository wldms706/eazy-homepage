import { createAdminClient } from './supabase/admin';
import { getProduct } from './products';

export type PricingInfo = {
  price: number;          // 적용 가격
  originalPrice: number;  // 정상가
  isLaunch: boolean;      // 런칭가 적용 여부
  sold: number;           // 결제 완료 건수
  limit: number;          // 런칭 한정 명수 (없으면 0)
  remaining: number;      // 남은 자리
};

// 상품의 현재 적용 가격 계산
// — launchPrice + launchLimit가 설정된 상품이면 결제 건수 보고 자동 전환
export async function getPricingInfo(productId: string): Promise<PricingInfo> {
  const product = getProduct(productId);
  if (!product) {
    throw new Error(`Product not found: ${productId}`);
  }

  const base: PricingInfo = {
    price: product.price,
    originalPrice: product.regularPrice ?? product.price,
    isLaunch: false,
    sold: 0,
    limit: 0,
    remaining: 0,
  };

  // 런칭가 설정 없으면 정상가만 반환
  if (!product.launchPrice || !product.launchLimit) {
    return base;
  }

  // 결제 완료(paid) 건수 카운트
  const admin = createAdminClient();

  let sold: number;
  if (productId === 'higgsfield-plus-reels') {
    // 라이브 특가 선착순 = 세트 결제 + 릴스 유료결제(힉스필드 자동포함) 합산
    // (릴스 단품으로 사도 힉스필드가 포함되므로 딜 받은 사람 전부 카운트)
    // amount>0 조건으로 세트의 0원 번들 하위주문·무료지급은 중복 제외
    const [setRes, reelsRes] = await Promise.all([
      admin.from('orders').select('id', { count: 'exact', head: true })
        .eq('product_id', 'higgsfield-plus-reels').eq('status', 'paid'),
      admin.from('orders').select('id', { count: 'exact', head: true })
        .eq('product_id', 'reels-class').eq('status', 'paid').gt('amount', 0),
    ]);
    sold = (setRes.count ?? 0) + (reelsRes.count ?? 0);
  } else {
    const { count } = await admin
      .from('orders')
      .select('id', { count: 'exact', head: true })
      .eq('product_id', productId)
      .eq('status', 'paid');
    sold = count ?? 0;
  }

  if (sold < product.launchLimit) {
    return {
      price: product.launchPrice,
      originalPrice: product.price,
      isLaunch: true,
      sold,
      limit: product.launchLimit,
      remaining: product.launchLimit - sold,
    };
  }

  return {
    ...base,
    sold,
    limit: product.launchLimit,
  };
}
