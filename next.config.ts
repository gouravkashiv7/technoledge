import type { NextConfig } from "next";
import { oldPages } from "./lib/redirects";

const nextConfig: NextConfig = {
  experimental: {
    // Room for a 3 MB CV (see lib/enquiry.ts) plus the rest of the form.
    serverActions: { bodySizeLimit: "4mb" },
  },
  async redirects() {
    return Object.entries(oldPages).map(([page, destination]) => ({
      source: `/${encodeURIComponent(page)}`,
      destination,
      permanent: true,
    }));
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "www.transparenttextures.com",
      },
    ],
  },
};

export default nextConfig;
