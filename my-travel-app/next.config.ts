import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Static export for Cloudflare Pages (staging): every page is prerendered
  // at build time and served as static files, so no Worker runs per request
  // (avoids the free Workers 10ms CPU/request limit entirely).
  output: "export",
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
  // The optimizer would need a server at request time, which a static
  // export doesn't have. Sanity images are instead sized at the CDN via
  // URL parameters (see the GROQ queries / @sanity/image-url builder).
  images: {
    unoptimized: true,
  },
};

export default nextConfig;