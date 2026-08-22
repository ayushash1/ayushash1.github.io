import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Required for GitHub Pages static export
  images: {
    unoptimized: true, // Next.js Image Optimization is not available in static exports
  },
};

export default nextConfig;
