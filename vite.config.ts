import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// `vite build --mode page` makes one self-contained HTML file, handy for sharing a preview.
export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: [react(), ...(mode === "page" ? [viteSingleFile()] : [])],
  build: { outDir: mode === "page" ? "dist-page" : "dist" },
}));
