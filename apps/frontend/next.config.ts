import { config as loadEnv } from "dotenv";
import type { NextConfig } from "next";
import { resolve } from "path";

const workspaceRoot = resolve(__dirname, "../..");

// Monorepo: load root .env so Google / auth secrets aren't duplicated.
loadEnv({ path: resolve(workspaceRoot, ".env") });
loadEnv({ path: resolve(__dirname, ".env") });

const nextConfig: NextConfig = {
  // A parent directory has another lockfile; don't let Next scan/cache sibling repos.
  outputFileTracingRoot: workspaceRoot,
  turbopack: {
    root: workspaceRoot,
  },
};

export default nextConfig;
