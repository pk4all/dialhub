import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      new URL("https://images.unsplash.com/photo-1775519520461-6b6e068d9250?auto=format&fit=crop&w=1500&q=85"),
      new URL("https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?auto=format&fit=crop&w=1200&q=85"),
      new URL("https://images.unsplash.com/photo-1758876020967-e5a80e49463a?auto=format&fit=crop&w=1400&q=85"),
      new URL("https://images.unsplash.com/photo-1750711731797-25c3f2551ff8?auto=format&fit=crop&w=1400&q=85"),
    ],
  },
};

export default nextConfig;
