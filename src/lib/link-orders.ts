import { after } from 'next/server';
import { onboardSetupOrder, SETUP_ONBOARDING_START } from './setup-onboarding';
import type { SupabaseClient } from '@supabase/supabase-js';

// 로그인 없이 결제한 주문을 회원 계정에 연결한다.
//
// EAZY SETUP 결제 페이지는 마찰을 줄이려고 로그인을 요구하지 않는다.
// 그래서 결제 시점에는 orders.user_id가 비어 있고, 나중에 회원이
// 로그인해도 내 강의실에서 자기 구매가 안 보이는 문제가 생긴다.
//
// 로그인은 구글·카카오 OAuth만 지원하므로 세션 이메일은 공급자가 검증한 값이다.
// 따라서 "결제 시 입력한 이메일 == 로그인 이메일"이면 같은 사람으로 보고 연결한다.
//
// 한 번 연결되면 user_id가 채워지므로 이후 조회는 기존 로직 그대로 동작한다.
export async function linkOrphanOrdersByEmail(
  admin: SupabaseClient,
  userId: string,
  email: string | undefined,
): Promise<void> {
  if (!email) return;

  try {
    await admin
      .from('orders')
      .update({ user_id: userId })
      .is('user_id', null)
      .eq('buyer_email', email)
      .eq('status', 'paid');
    const { data: setupOrders } = await admin.from('orders').select('order_id')
      .eq('user_id', userId).eq('product_id', 'silhang-making').eq('status', 'paid')
      .gte('created_at', SETUP_ONBOARDING_START);
    for (const order of setupOrders ?? []) {
      after(async () => {
        try { await onboardSetupOrder(order.order_id); }
        catch { console.error('이지셋업 가입 후 시작 안내 확인 필요:', order.order_id); }
      });
    }
  } catch (err) {
    // 연결 실패해도 강의실 자체는 열려야 한다
    console.error('[link-orders] 주문 연결 실패:', err);
  }
}
