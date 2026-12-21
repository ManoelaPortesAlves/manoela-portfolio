import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.GITHUB_PAGES === "true" ? {
    output: "export" as const,
    basePath: "/manoela-portfolio",
    trailingSlash: true,
    images: { unoptimized: true },
  } : {}),
  reactCompiler: true,
};

export default nextConfig;
