import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: isSsrBuild
    ? {
        outDir: ".ssr",
        emptyOutDir: true,
      }
    : {
        outDir: "dist",
        emptyOutDir: true,
        rollupOptions: {
          input: {
            root: fileURLToPath(new URL("./index.html", import.meta.url)),
            en: fileURLToPath(new URL("./en/index.html", import.meta.url)),
            es: fileURLToPath(new URL("./es/index.html", import.meta.url)),
          },
        },
      },
}));
