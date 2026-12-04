import type { MetadataRoute } from 'next';
import { EAZY_SETUP_PUBLIC } from '@/lib/launch';

const SITE = 'https://www.jjeen-eazy.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // 공개 색인 대상 페이지만 — 로그인/관리자/결제 콜백 등은 제외
  const pages: Array<{ path: string; changeFrequency: 'daily' | 'weekly' | 'monthly'; priority: number }> = [
    { path: '/', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/homepage-service', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/blogwriter', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/courses', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/banfluencer', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/products/meta-ad-class', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/products/reels-class', changeFrequency: 'weekly', priority: 0.95 },
    { path: '/products/pre-consult-guide', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/products/pre-consult-guide-en', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/products/pre-consult-guide-de', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/products/pre-consult-guide-ja', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/live-reviews', changeFrequency: 'daily', priority: 0.8 },
    { path: '/resources', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/insights/eazy-setup-week4', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/columns', changeFrequency: 'weekly', priority: 0.7 },
    { path: '/guides/blog', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/refund-policy', changeFrequency: 'monthly', priority: 0.3 },
  ];

  // EAZY SETUP은 공개 후에만 색인 대상에 넣는다
  if (EAZY_SETUP_PUBLIC) {
    pages.push(
      { path: '/coaching', changeFrequency: 'weekly', priority: 0.9 },
      { path: '/products/silhang-making', changeFrequency: 'monthly', priority: 0.8 },
    );
  }

  return pages.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
