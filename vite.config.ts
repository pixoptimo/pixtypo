import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";
import path from "path";

// UI Build configuration: creates a self-contained dist/ui.html
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  root: path.resolve(import.meta.dirname, "src/ui"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: false,
    rollupOptions: {
      input: path.resolve(import.meta.dirname, "src/ui/index.html"),
      output: {
        entryFileNames: "ui.js",
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
});
