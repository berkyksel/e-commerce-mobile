import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@baharat/shared", "@baharat/api-client"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }]
  }
};

export default nextConfig;
