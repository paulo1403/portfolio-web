# Portfolio

Personal site for Paulo Llanos. Vite 8, React 19, TypeScript and Tailwind 4.

Two static entries (`/en/` and `/es/`) are prerendered at build time: the client
build generates the HTML shells, an SSR build renders the React tree, and
`scripts/prerender.mjs` injects the result into each entry.

## Develop

```bash
bun install
bun run dev
```

## Build

```bash
bun run build
```

Outputs `dist/`. The build fails if the prerender step cannot find the root
element in either entry.

## Serve

```bash
bun run serve
```

`server.ts` serves `dist/`, redirects `/` by `Accept-Language` and caches hashed
assets.

## QA

```bash
bun run qa
```

Uses `playwright-core` with the system Chromium. Checks both locales, three
viewport widths, theme persistence, the mobile menu, anchors, console errors and
the scroll-driven system map.

## Structure

```text
en/index.html        English entry
es/index.html        Spanish entry
index.html           language redirect
src/content/         typed bilingual content
src/components/      sections and UI
src/styles.css       tokens, layout and motion
scripts/prerender.mjs
scripts/qa.mjs
server.ts
```

Design decisions: `docs/superpowers/specs/2026-12-04-portfolio-redesign-design.md`.
