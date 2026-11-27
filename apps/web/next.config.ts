import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Optional: serve the API from the same origin (set API_PROXY_TARGET=http://localhost:8000
  // and NEXT_PUBLIC_API_BASE_URL=/), so only the web port needs to be reachable.
  async rewrites() {
    const target = process.env.API_PROXY_TARGET?.replace(/\/$/, "");
    return target ? [{ source: "/api/v1/:path*", destination: `${target}/api/v1/:path*` }] : [];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
