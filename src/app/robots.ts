import type { MetadataRoute } from 'next';

const SITE = 'https://www.jjeen-eazy.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/auth/',
          '/admin/',
          '/login',
          '/my-courses',
          '/community',
          '/payment/',
          '/live-reviews/write',
          '/live-reviews/thank-you',
        ],
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
