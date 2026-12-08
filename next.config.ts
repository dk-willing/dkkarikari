import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false, // don't advertise the framework in response headers
  images: {
    formats: ["image/avif", "image/webp"], // smaller screenshots for browsers that support them
  },
};

export default nextConfig;
