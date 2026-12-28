import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Addresses used on the previous website.
    return [
      { source: "/privacy.html", destination: "/privacy", permanent: true },
      { source: "/termsofuse.html", destination: "/terms", permanent: true },
    ];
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
