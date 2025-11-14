import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com", // <-- THIS is the required hostname
        port: "",
        pathname: "/**", // Allows loading images from any path on that domain
      },
    ],
  },
};

export default nextConfig;
