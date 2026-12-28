import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Room for a 3 MB CV (see lib/enquiry.ts) plus the rest of the form.
    serverActions: { bodySizeLimit: "4mb" },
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
