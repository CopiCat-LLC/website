// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,      // ← this forces Next to emit folders with index.html
};

export default nextConfig;
