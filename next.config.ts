import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/blogwriter.html",
        destination: "/blogwriter",
        permanent: true,
      },
      {
        source: "/coaching.html",
        destination: "/coaching",
        permanent: true,
      },
      {
        source: "/homepage.html",
        destination: "/homepage-service",
        permanent: true,
      },
      {
        source: "/about.html",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/resources.html",
        destination: "/resources",
        permanent: true,
      },
      {
        source: "/columns.html",
        destination: "/columns",
        permanent: true,
      },
      {
        source: "/meta-ad-guide.html",
        destination: "/guides/meta-ad",
        permanent: true,
      },
      {
        source: "/blog-guide.html",
        destination: "/guides/blog",
        permanent: true,
      },
      // EAZY SETUP 결제 경로 일원화 — 구 페이지(옵션 없음) → 신 페이지(촬영 출장비 옵션 포함)
      // permanent: false(307). 되돌릴 일이 있을 수 있어 브라우저에 영구 캐시되지 않게 둔다.
      {
        source: "/products/silhang-making",
        destination: "/products/eazy-setup",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
