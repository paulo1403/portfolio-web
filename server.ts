import { resolve } from "node:path";

const root = resolve(import.meta.dir, "dist");
const port = Number(process.env.PORT ?? 3000);

const server = Bun.serve({
  port,
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      const accept = request.headers.get("accept-language")?.toLowerCase() ?? "";
      const lang = /(^|,)\s*es\b/.test(accept) ? "es" : "en";
      return Response.redirect(new URL(`/${lang}/`, url), 302);
    }

    let path = decodeURIComponent(url.pathname);
    if (path.endsWith("/")) path += "index.html";
    if (!path.includes(".")) path += "/index.html";

    const filePath = resolve(root, `.${path}`);
    if (!filePath.startsWith(root)) {
      return new Response("Not found", { status: 404 });
    }

    const file = Bun.file(filePath);
    if (!(await file.exists())) {
      return new Response("Not found", { status: 404 });
    }

    const isHtml = filePath.endsWith(".html");
    return new Response(file, {
      headers: isHtml
        ? { "cache-control": "no-cache" }
        : { "cache-control": "public, max-age=31536000, immutable" },
    });
  },
});

console.log(`portfolio on ${server.url}`);
