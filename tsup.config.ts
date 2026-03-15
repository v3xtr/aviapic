import { defineConfig } from "tsup";

export default defineConfig({
  entry: [
    "cmd/app/index.ts",
    "application/**/*.{ts,js}",
    "internal/**/*.{ts,js}",
    "delivery/**/*.{ts,js}",
    "pkg/**/*.{ts,js}",
    "services/**/*.{ts,js}",
    "prisma.config.ts"
  ],
  outDir: "dist",
  format: ["esm"],
  platform: "node",
  target: "es2024",
  splitting: false,
  sourcemap: true,
  clean: true,
  bundle: true,

  loader: {
    ".yml": "file"
  },

  skipNodeModulesBundle: true,
  outExtension() {
    return { js: ".mjs" };
  }
});