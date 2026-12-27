import type { NextConfig } from "next";

// Set by the publish workflow, for example "/quantpip". Empty on a custom domain and on your own computer.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  // The globe loads its map itself, so it needs the folder too.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
};

export default nextConfig;
