import { configDefaults, defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "node",
    globals: true,
    exclude: [
      ...configDefaults.exclude,
      "src/e2e/**",
      "playwright-report/**",
      "test-results/**",
    ],
    coverage: {
      reporter: ["text", "json", "html"],
    },
    setupFiles: ["./vitest.setup.ts"],
  },
});
