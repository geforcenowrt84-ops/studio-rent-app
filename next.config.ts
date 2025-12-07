import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Tanda bintang ganda mengizinkan SEMUA domain (untuk development)
      },
    ],
  },
};

export default nextConfig;
