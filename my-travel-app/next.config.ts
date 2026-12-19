import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Development-only: allows phones/tablets (and other devs) to load the app over
  // the LAN. Without the LAN origin here, Next.js blocks the `/_next/hmr`
  // WebSocket, the dev client retries and reloads the page every ~40s — which
  // resets UI state and makes menu/filter buttons appear unresponsive.
  // This has no effect on production security.
  allowedDevOrigins: [
    "192.168.43.254", // this machine's LAN IP (`hostname -I`)
    // Fallbacks for other developers / changing DHCP addresses:
    "192.168.*.*",
    "10.*.*.*",
    "172.*.*.*",
    "*.local",
  ],
  reactCompiler: true,
  // Server deployments (Vercel staging / Netlify production) run the image
  // optimizer, so Sanity images are resized, converted to modern formats and
  // cached instead of being fetched at full size.
  images: {
    qualities: [75, 90],
    // Sanity asset URLs are content-hashed, so an optimized variant for a
    // given URL never goes stale - cache it for a year.
    minimumCacheTTL: 60 * 60 * 24 * 365,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "www.google.com",
        pathname: "/images/branding/**",
      },
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
