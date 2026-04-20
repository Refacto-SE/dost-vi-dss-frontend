import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

// Resolve the absolute path of this config file's directory.
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Standalone output bundles only the files needed to run the server.
  // This significantly reduces the production Docker image size (~500MB → ~350MB)
  // by eliminating the need to copy all of node_modules into the final image.
  // See: https://nextjs.org/docs/app/api-reference/config/next-config-js/output
  output: "standalone",
  turbopack: {
    // Pin Turbopack to this repo so it does not infer the parent folder as root.
    root: projectRoot,
  },
};

export default nextConfig;
