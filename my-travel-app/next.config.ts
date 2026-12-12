import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
