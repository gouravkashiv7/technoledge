import type { NextConfig } from "next";
import { oldPages } from "./lib/redirects";

const nextConfig: NextConfig = {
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
