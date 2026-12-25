import type { NextConfig } from "next";

// Set only by .github/workflows/deploy-pages.yml; other targets keep the standalone server.
const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: isGitHubPages ? "export" : "standalone",
  ...(isGitHubPages && {
    basePath: "/rita-ai-workbench-cli-edition",
    // A static export cannot serve src/app/api/route.ts, so build only the .tsx pages.
    pageExtensions: ["tsx"],
  }),
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
