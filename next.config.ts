import type { NextConfig } from "next";

// GitHub Pages serves the site from a folder. Cloudflare Pages, which runs the
// previews, serves it from the root and sets CF_PAGES.
const basePath = process.env.CF_PAGES ? "" : "/Cafe-Botanica";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
