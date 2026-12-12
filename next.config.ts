import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` outputs plain HTML in `out/`,
  // which deploys free on Netlify / Cloudflare Pages.
  output: "export",
  images: {
    // Required for static export (no image optimization server).
    unoptimized: true,
  },
};

export default nextConfig;
