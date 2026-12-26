import type { NextConfig } from "next";

const API_ORIGIN = process.env.API_ORIGIN ?? "http://localhost:8000";

const nextConfig: NextConfig = {
  // Same origin for the browser, so the API needs no CORS and its cookies just work.
  rewrites: async () => [{ source: "/api/:path*", destination: `${API_ORIGIN}/api/:path*` }],
  images: {
    remotePatterns: [
      // Case study photos (src/content/cases.ts).
      { protocol: "https", hostname: "images.pexels.com" },
      // Portraits in the archived sections (src/components/legacy).
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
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
