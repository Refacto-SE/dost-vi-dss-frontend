import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output bundles only the files needed to run the server.
  // This significantly reduces the production Docker image size (~500MB → ~350MB)
  // by eliminating the need to copy all of node_modules into the final image.
  // See: https://nextjs.org/docs/app/api-reference/config/next-config-js/output
  output: "standalone",
};

export default nextConfig;
