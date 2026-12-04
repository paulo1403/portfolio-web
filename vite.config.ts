import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

function preloadFonts(): Plugin {
  return {
    name: "preload-fonts",
    transformIndexHtml(html, context) {
      if (!context.bundle) return html;

      const tags = Object.keys(context.bundle)
        .filter((file) =>
          /assets\/(dm-serif-display-latin-400|inter-latin-400).*\.woff2$/.test(
            file,
          ),
        )
        .map((file) => ({
          tag: "link",
          attrs: {
            rel: "preload",
            as: "font",
            type: "font/woff2",
            href: `/${file}`,
            crossorigin: "",
          },
          injectTo: "head" as const,
        }));

      return { html, tags };
    },
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), preloadFonts()],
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
