import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable standalone output for Docker
  //   output: "standalone",
  //   // Turbopack configuration
  //   turbopack: {
  //     rules: {
  //       "*.svg": {
  //         loaders: ["@svgr/webpack"],
  //         as: "*.js",
  //       },
  //     },
  //   },
  //   // Images configuration
  //   images: {
  //     // Allow images from any domain
  //     remotePatterns: [
  //       {
  //         protocol: "https",
  //         hostname: "**",
  //       },
  //     ],
  //   },
};

export default nextConfig;
