import path from "node:path";
import type { NextConfig } from "next";

const siteHost = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://dehradunairportselfdrive.com").host;
const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // www and non-www resolve to one address. HTTP to HTTPS is handled by the host.
    return [{ source: "/:path*", has: [{ type: "host", value: `www.${siteHost}` }], destination: `https://${siteHost}/:path*`, permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ...(allowIndexing ? [] : [{ key: "X-Robots-Tag", value: "noindex" }]),
        ],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    qualities: [75],
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    // A package-lock.json in the home folder would otherwise be picked as the workspace root.
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
