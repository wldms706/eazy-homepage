import { Suspense } from 'react';
import PayPalSuccess from './PayPalSuccess';

export const metadata = { title: 'PayPal 결제 확인 | EAZY', robots: { index: false, follow: false } };

export default function Page() {
  return <Suspense fallback={<p>결제 정보를 확인하고 있어요…</p>}><PayPalSuccess /></Suspense>;
}
