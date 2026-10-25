import { defineConfig } from "vite";
import path from "path";

// Main thread plugin sandbox build
export default defineConfig({
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: false,
    lib: {
      entry: path.resolve(import.meta.dirname, "src/plugin/main.ts"),
      name: "PixTypoPlugin",
      formats: ["iife"],
      fileName: () => "main.js",
    },
    rollupOptions: {
      output: {
        extend: true,
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
});
