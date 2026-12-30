import type { NextConfig } from "next";
import { oldPages } from "./lib/redirects";

const securityHeaders = [
  // Stops other sites from showing these pages inside their own.
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Set at build time, so the browser and the server always agree on it.
  env: { BOT_CHECK: process.env.VERCEL ? "on" : "" },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      {
        source: "/:path*",
        has: [{ type: "host", value: ".+\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  experimental: {
    // Room for a 3 MB CV (see lib/enquiry.ts) plus the rest of the form.
    serverActions: { bodySizeLimit: "4mb" },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75, 80],
  },
  async redirects() {
    return Object.entries(oldPages).map(([page, destination]) => ({
      source: `/${encodeURIComponent(page)}`,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
