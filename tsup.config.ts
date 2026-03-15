import { defineConfig } from "tsup";

export default defineConfig({
  entry: [
    "cmd/app/index.ts",
    "internal/**/*.ts",
    "pkg/**/*.ts",
    "services/**/*.ts",
    "delivery/**/*.ts",
    "prisma.config.ts",
    "bootstrap.ts"
  ],
  outDir: "dist",
  format: ["esm"],
  platform: "node",
  target: "es2024",
  splitting: false,
  sourcemap: true,
  clean: true,
  dts: false,
  bundle: false,
  minify: false,
  tsconfig: "tsconfig.json",
  shims: false,
  skipNodeModulesBundle: true,
  env: {
    NODE_ENV: "production",
  },
  outExtension() {
    return { js: ".js" };
  },
  loader: {
    '.yaml': 'copy',
    '.yml': 'copy',
    '.prisma': 'copy',
  }
});