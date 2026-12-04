import Link from 'next/link';
import { paypalCents } from '@/lib/paypal';

export const metadata = { title: 'PayPal 결제 안내 | EAZY', robots: { index: false, follow: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ productId?: string }> }) {
  const { productId } = await searchParams;
  const href = productId && paypalCents(productId) !== null ? `/products/${productId}` : '/homepage-service';
  return <main style={{ maxWidth: 600, margin: '100px auto', padding: 28 }}>
    <h1 style={{ fontSize: 28, marginBottom: 20 }}>PayPal 결제가 완료되지 않았어요</h1>
    <p style={{ lineHeight: 1.8 }}>결제창을 닫았거나 PayPal에서 결제를 진행하지 못했어요. 결제 내역을 확인한 뒤 다시 시도해주세요.</p>
    <Link href={href} style={{ display: 'inline-block', marginTop: 24, padding: 16, background: '#003087', color: '#fff', borderRadius: 10 }}>홈페이지 제작 신청으로 돌아가기</Link>
  </main>;
}
