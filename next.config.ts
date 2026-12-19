import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Docker image (Dockerfile runner stage) chỉ chạy output standalone.
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  // The source photos are small, so avoid extra compression softness: serve every optimized image at quality 90 (default is 75).
  images: { qualities: [90] },
  // Browsers and crawlers still request /favicon.ico from the root; the file lives with the other assets.
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/images/favicon.ico" }];
  },
  // App có 2 version để so sánh (app/[v]: /v1, /v2). "/" và link cũ không có version → mở V1 (lib/version.ts DEFAULT_VERSION).
  async redirects() {
    const to = "/v1";
    return [
      { source: "/", destination: to, permanent: false },
      ...["/viec-lam/:path*", "/ve-shb", "/tin-tuc/:path*", "/thong-tin-ung-vien"].map((source) => ({
        source,
        destination: `${to}${source}`,
        permanent: false,
      })),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
