import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const from = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      // Same aliases as tsconfig.json; the more specific one first.
      { find: /^@\/public\//, replacement: from("./public/") },
      { find: /^@\//, replacement: from("./src/") },
      // Data modules guard against client bundles with `server-only`; tests run them in plain Node.
      { find: /^server-only$/, replacement: from("./tests/stubs/empty.ts") },
    ],
  },
  test: {
    include: ["tests/unit/**/*.test.ts"],
    environment: "node",
  },
});
