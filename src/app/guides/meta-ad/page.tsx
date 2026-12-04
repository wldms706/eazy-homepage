import { redirect } from 'next/navigation';

// 메타광고 가이드는 유료 강의로 전환됨 → 옛 URL은 결제 페이지로 리디렉션
export default function MetaAdGuidePage() {
  redirect('/products/meta-ad-class');
}
