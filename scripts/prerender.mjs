import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const { render } = await import(resolve(".ssr/entry-server.js"));

const entries = [
  ["dist/en/index.html", "en"],
  ["dist/es/index.html", "es"],
];

for (const [file, lang] of entries) {
  const html = await readFile(file, "utf8");
  const app = render(lang);
  const marker = '<div id="root"></div>';

  if (!html.includes(marker)) {
    throw new Error(`${file}: root marker not found`);
  }

  await writeFile(file, html.replace(marker, `<div id="root">${app}</div>`));
  console.log(`${file}: ${app.length} chars`);
}
