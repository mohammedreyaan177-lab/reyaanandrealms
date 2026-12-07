import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 390, 640, 768, 1024, 1280, 1440, 1920, 2560, 3840],
    qualities: [75, 88, 90, 92, 95],
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
