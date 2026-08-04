import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "booth.pximg.net",
      },
      {
        protocol: "https",
        hostname: "img.ttrinity.jp",
      },
      {
        protocol: "https",
        hostname: "baseec-img-mng.akamaized.net",
      },
    ],
  },
};

export default nextConfig;
