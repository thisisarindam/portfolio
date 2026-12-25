import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  ...(isGitHubPages ? { basePath: "/portfolio" } : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
