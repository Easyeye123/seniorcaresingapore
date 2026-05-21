import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

// Vite only bundles the small React mobile-nav module. The static HTML for
// each route is produced by scripts/generate.js (run as `prebuild`).
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: resolve(__dirname, "dist/assets"),
    emptyOutDir: false,
    lib: false,
    rollupOptions: {
      input: { nav: resolve(__dirname, "src/main.jsx") },
      output: {
        entryFileNames: "[name].js",
        assetFileNames: "[name][extname]",
        format: "iife",
        name: "ScsNav",
      },
    },
    target: "es2018",
  },
});
