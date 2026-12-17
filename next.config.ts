import type { NextConfig } from "next";
import { fileURLToPath } from "node:url";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["*.p6.mlaiworld.com", "127.0.0.1", "*.vercel.run"],
  cacheComponents: true,
  experimental: {
    globalNotFound: true,
  },
  devIndicators: false,
  partialPrefetching: true,
  env: {
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  async redirects() {
    return [
      { source: "/en/diagnostic", destination: "/en/audit", permanent: true },
      { source: "/ar/diagnostic", destination: "/ar/audit", permanent: true },
    ];
  },
  turbopack: {
    root: fileURLToPath(new URL(".", import.meta.url)),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
