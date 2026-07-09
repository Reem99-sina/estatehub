import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "estatehub-api-production.up.railway.app",
      },
       {
        protocol: "https",
        hostname: "estatehub-api.vercel.app",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
       {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      
    ],
  },
};

export default nextConfig;
