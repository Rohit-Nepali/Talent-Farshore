import type { NextConfig } from "next";
import { API_ORIGIN } from "./src/lib/api-origin";

const nextConfig: NextConfig = {
  // Same origin for the browser, so the API needs no CORS and its cookies just work.
  rewrites: async () => [{ source: "/api/:path*", destination: `${API_ORIGIN}/api/:path*` }],
  images: {
    remotePatterns: [
      // Case study photos (src/content/cases.ts).
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
