import { resolve, sep } from "node:path";

const root = resolve(import.meta.dir, "dist");
const port = Number(process.env.PORT ?? 3000);

function pickLang(header: string | null): "en" | "es" {
  if (!header) return "en";

  const tags = header
    .split(",")
    .map((part) => {
      const [rawTag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.find((param) => param.trim().startsWith("q="));
      const quality = q ? Number.parseFloat(q.split("=")[1]) : 1;
      return { tag: rawTag.trim(), q: Number.isFinite(quality) ? quality : 1 };
    })
    .filter((item) => item.tag.length > 0 && item.q > 0)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of tags) {
    if (tag === "es" || tag.startsWith("es-")) return "es";
    if (tag === "en" || tag.startsWith("en-")) return "en";
  }

  return "en";
}

const server = Bun.serve({
  port,
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/") {
      const lang = pickLang(request.headers.get("accept-language"));
      return new Response(null, {
        status: 302,
        headers: {
          location: `/${lang}/`,
          vary: "Accept-Language",
          "cache-control": "no-store",
        },
      });
    }

    if (url.pathname === "/index.html") {
      return new Response(null, { status: 301, headers: { location: "/" } });
    }

    if (/^\/(en|es)$/.test(url.pathname)) {
      return new Response(null, {
        status: 301,
        headers: { location: `${url.pathname}/` },
      });
    }

    let path: string;
    try {
      path = decodeURIComponent(url.pathname);
    } catch (error) {
      return new Response("Bad request", { status: 400 });
    }

    if (path.endsWith("/")) path += "index.html";
    if (!path.includes(".")) path += "/index.html";

    const filePath = resolve(root, `.${path}`);
    if (filePath !== root && !filePath.startsWith(root + sep)) {
      return new Response("Not found", { status: 404 });
    }

    const file = Bun.file(filePath);
    if (!(await file.exists())) {
      return new Response("Not found", { status: 404 });
    }

    const isHtml = filePath.endsWith(".html");
    const hashed = /^\/assets\/.+-[A-Za-z0-9_-]{8}\.[a-z0-9]+$/.test(
      url.pathname,
    );
    const cache =
      isHtml || !hashed ? "no-cache" : "public, max-age=31536000, immutable";

    return new Response(file, { headers: { "cache-control": cache } });
  },
});

console.log(`portfolio on ${server.url}`);
