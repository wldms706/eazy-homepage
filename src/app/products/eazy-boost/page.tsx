import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutClient from '../eazy-setup-special/CheckoutClient';
import { getProduct } from '@/lib/products';

export const metadata: Metadata = {
  title: 'EAZY BOOST · 220만원 상품 결제 | EAZY',
  description: '샵 소개 페이지, 광고용 릴스 3편, 인스타그램 콘텐츠 기획과 메타 광고 세팅·운영을 함께 준비합니다.',
  robots: { index: false, follow: false },
};

const items = [
  ['먼저 샵에 맞는 계획을 세워요', '1:1 온라인 미팅으로 샵의 장점과 광고 방향을 정해요.'],
  ['광고를 누르면 들어오는 소개 페이지를 만들어요', '서비스와 장점, 문의·예약 방법을 한눈에 볼 수 있게 만들어요.'],
  ['광고용 짧은 영상 3개를 만들어요', '원장님이 보내주신 촬영 자료로 인스타 릴스를 제작해요.'],
  ['인스타에 올릴 내용을 기획해요', '샵에 맞는 콘텐츠 방향을 정해요. 계정의 모든 게시물을 대신 올리는 서비스는 아니에요.'],
  ['인스타·페이스북 광고를 준비하고 운영해요', '메타 광고를 세팅하고 운영해요. 광고 반응을 확인할 수 있도록 메타 픽셀도 기본 세팅해요.'],
];

export default function EazyBoostPage() {
  const product = getProduct('eazy-boost')!;
  return <main style={{ background: '#0a0a0a', color: '#fff', minHeight: '100vh', padding: '40px 20px 80px', wordBreak: 'keep-all', lineHeight: 1.8 }}>
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      <Link href="/" style={{ color: '#fff', fontWeight: 800 }}>EAZY.</Link>
      <header style={{ margin: '48px 0 32px' }}>
        <p style={{ color: '#83a0ff', fontWeight: 700 }}>EAZY BOOST</p>
        <h1 style={{ fontSize: 'clamp(28px, 7vw, 40px)', lineHeight: 1.35 }}>광고를 보고 들어온 손님이<br />문의와 예약까지 할 수 있게.</h1>
        <p style={{ color: '#bbb', marginTop: 20 }}>네이버 플레이스와 블로그는 있지만, 광고에서 연결할 소개 페이지가 필요한 샵을 위한 상품이에요.</p>
        <p style={{ fontSize: 32, fontWeight: 800, marginTop: 24 }}>220만원 <span style={{ fontSize: 15, fontWeight: 400 }}>부가세 별도</span></p>
        <p>실제 결제 금액 {product.price.toLocaleString()}원 · 촬영 선택 시 추가 비용</p>
        <a href="#checkout" style={{ display: 'inline-block', background: '#2a5fff', color: '#fff', padding: '12px 24px', borderRadius: 12, marginTop: 16 }}>결제하기 ↓</a>
      </header>
      <section aria-label="포함 내용">
        {items.map(([title, description], index) => <article key={title} style={{ padding: '20px 0', borderTop: '1px solid #333' }}>
          <h2 style={{ fontSize: 19 }}>{index + 1}. {title}</h2><p style={{ color: '#bbb', marginTop: 8 }}>{description}</p>
        </article>)}
      </section>
      <aside style={{ background: '#181818', padding: 20, borderRadius: 12, margin: '24px 0 32px', color: '#ccc' }}>
        <p>인스타·페이스북에 내는 광고비와 촬영 비용은 별도예요.</p>
        <p>진행 기간, 전체 게시물 수, 인스타 계정 관리 범위와 종료 후 관리 비용은 상담에서 확인한 내용으로 진행해요.</p>
      </aside>
      <section id="checkout" style={{ scrollMarginTop: 24 }}>
        <CheckoutClient product={{ id: product.id, name: product.name, supply: Math.round(product.price / 1.1), path: '/products/eazy-boost' }} />
      </section>
      <p style={{ marginTop: 24, color: '#aaa', fontSize: 13 }}><Link href="/refund-policy">환불 정책 확인하기</Link></p>
    </div>
  </main>;
}
