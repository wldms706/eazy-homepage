import 'server-only';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { isAdminUserId } from '@/lib/admin';
import { linkOrphanOrdersByEmail } from '@/lib/link-orders';
import { SETUP_BRANDING_PRODUCT_IDS } from './policy';

export async function getBrandingAccess() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { kind: 'anonymous' as const };
  if (isAdminUserId(user.id)) return { kind: 'allowed' as const, isAdmin: true };
  const admin = createAdminClient();
  await linkOrphanOrdersByEmail(admin, user.id, user.email);
  const { data, error } = await admin.from('orders').select('order_id')
    .eq('user_id', user.id).eq('status', 'paid')
    .in('product_id', [...SETUP_BRANDING_PRODUCT_IDS]).limit(1);
  if (error) return { kind: 'unavailable' as const };
  return data && data.length ? { kind: 'allowed' as const, isAdmin: false } : { kind: 'denied' as const };
}

export async function requireBrandingAccess(next: string) {
  const access = await getBrandingAccess();
  if (access.kind === 'anonymous') redirect('/login?next=' + encodeURIComponent(next));
  return access;
}
