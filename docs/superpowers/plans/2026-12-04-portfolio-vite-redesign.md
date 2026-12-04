# Portfolio Vite + rediseño: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrar `portfolio.paulollanos.dev` de Next.js a Vite 8 con dos entradas estáticas prerenderizadas y aplicar el rediseño editorial de sistemas aprobado.

**Architecture:** Vite multipágina (`/en`, `/es`) sin router. El build cliente genera `dist/`; un build SSR de `entry-server.tsx` alimenta `scripts/prerender.mjs`, que inyecta el HTML en cada entrada. El cliente hidrata con `hydrateRoot`. Un servidor Bun sirve `dist/` y redirige `/` por `Accept-Language`.

**Tech Stack:** Vite 8.4, React 19.3, TypeScript, Tailwind 4.3, `@fontsource`, `playwright-core` para QA, Bun.

**Spec:** `docs/superpowers/specs/2026-12-04-portfolio-redesign-design.md`

## Global Constraints

- Vite 8, React 19, TypeScript, Tailwind 4.3. Sin Next, sin router, sin SSR en runtime.
- Dos entradas: `index.html` (en) y `es/index.html` (es). El HTML final contiene H1, copy y SVG.
- Tokens y tipografía del spec: `#F4F1EA`, `#17130F`, `#6B635A`, `#B23A22`, DM Serif Display, Inter, JetBrains Mono.
- Contraste AA en light y dark; foco visible; `prefers-reduced-motion`.
- Sin métricas inventadas. Fechas y títulos iguales al CV.
- Sin foto personal, sin analytics, sin formulario.
- JS inicial bajo 150 KB gzip.
- Trabajar en la rama `redesign/vite`. No reiniciar `portfolio-web` hasta la tarea 9.

## Review Focus

- Hidratación: tema, menú móvil y año del footer deben renderizar igual en servidor y cliente.
- Prerender: `dist/index.html` y `dist/es/index.html` con contenido real, sin `<div id="root">` vacío y sin scripts duplicados.
- Diagrama SVG: se dibuja al scrollear, se ve completo sin soporte de `view-timeline` y con reduced motion.
- Menú móvil: abre, cierra con Escape, atrapa el foco y devuelve el foco al botón.
- Paridad de contenido EN/ES y contra el CV: fechas, cargos, stack de QuipuMed, LinkedIn.
- Deploy: ruta correcta en systemd y en el workflow; `/` redirige; `/en` y `/es` responden.

---

### Task 1: Fundación Vite, dos entradas y prerender

**Files:**

- Modify: `package.json`
- Create: `vite.config.ts`, `src/main.tsx`, `src/App.tsx`, `src/entry-server.tsx`, `src/styles.css`, `scripts/prerender.mjs`, `index.html`, `es/index.html`
- Modify: `.gitignore`, `tsconfig.json`
- Delete: `pnpm-lock.yaml`

**Interfaces:**

- Produces: `type Lang = "en" | "es"`; `App({ lang }: { lang: Lang })`; `render(lang: Lang): string`.

- [ ] **Step 1: Reescribir `package.json`.** Quitar `next`, `three`, `@react-three/*`, `@tanstack/react-query`, `joi`, `react-hook-form`, `@emailjs/browser`, `date-fns`, `next-themes`, `@vercel/analytics`. Agregar `vite@8`, `@vitejs/plugin-react@6`, `tailwindcss@4.3`, `@tailwindcss/postcss`, `@fontsource/dm-serif-display`, `@fontsource/inter`, `@fontsource/jetbrains-mono`, `playwright-core`, tipos. Scripts: `dev`, `build:client`, `build:ssr`, `prerender`, `build`, `serve`, `qa`.
- [ ] **Step 2: `vite.config.ts`.** Plugin React; `build.rollupOptions.input = { en: "index.html", es: "es/index.html" }`; `ssr.noExternal` según haga falta.
- [ ] **Step 3: Entradas HTML.** Cada una con `<html lang>`, `data-lang`, script inline de tema, `<div id="root"></div>`, meta placeholder y `/src/main.tsx`.
- [ ] **Step 4: `main.tsx`.** Lee `document.documentElement.dataset.lang`, usa `hydrateRoot` si `#root` tiene hijos y `createRoot` si no.
- [ ] **Step 5: `entry-server.tsx`.** `render(lang)` con `renderToString(<App lang={lang} />)`.
- [ ] **Step 6: `scripts/prerender.mjs`.** Importa `.ssr/entry-server.js`, lee `dist/index.html` y `dist/es/index.html`, reemplaza `<div id="root"></div>` por el HTML renderizado.
- [ ] **Step 7: `styles.css`.** `@import "tailwindcss";`, imports de fuentes latinas, tokens light/dark, base tipográfica.
- [ ] **Step 8: Placeholder `App`.** H1 por idioma para probar el pipeline.

Verificación:

```bash
bun install
bun run build
grep -q "Paulo Llanos" dist/index.html
grep -q "Paulo Llanos" dist/es/index.html
```

Expected: build sin errores y ambas entradas con HTML dentro de `#root`.

- [ ] **Step 9: Commit** `build: scaffold Vite multipage with prerender`.

### Task 2: Modelo de contenido y copy EN/ES

**Files:**

- Create: `src/content/types.ts`, `src/content/en.ts`, `src/content/es.ts`, `src/content/index.ts`

**Interfaces:**

- `Content` con `meta`, `nav`, `hero`, `system`, `work`, `experience`, `about`, `archive`, `contact`, `footer`.
- `CaseStudy`, `Job`, `ArchiveItem`.

- [ ] **Step 1: Definir `types.ts`** con los campos del spec (problema, enfoque, shipped, why, stack, links).
- [ ] **Step 2: Escribir `en.ts`** desde el CV EN y el brief. Cuatro casos: Belcorp agent tooling, QuipuMed, MCA Makeup, AI development environment. Archivo: 10 filas, sin Voting ni Portfolio.
- [ ] **Step 3: Escribir `es.ts`** con el mismo posicionamiento GenAI, no una traducción literal.
- [ ] **Step 4: `index.ts`** exporta `getContent(lang)`.

Verificación:

```bash
bunx tsc --noEmit
bun -e "import('./src/content/en.ts').then(m=>console.log(m.content.work.cases.length, m.content.archive.items.length))"
```

Expected: `4 10`, sin errores de tipos.

- [ ] **Step 5: Commit** `feat: add typed bilingual content`.

### Task 3: Tema, navegación y menú móvil

**Files:**

- Create: `src/lib/theme.ts`, `src/components/Nav.tsx`, `src/components/MobileMenu.tsx`, `src/components/ThemeToggle.tsx`, `src/components/SkipLink.tsx`
- Modify: `src/App.tsx`, `src/styles.css`

**Interfaces:**

- Consumes: `Content["nav"]`.
- Produces: `Nav({ content, lang })`; `ThemeToggle()`.

- [ ] **Step 1: `theme.ts`.** `getTheme`, `setTheme`, `toggleTheme` sobre `documentElement.classList` y `localStorage`.
- [ ] **Step 2: `ThemeToggle`.** Botón con `aria-label` y `aria-pressed`; sol/luna por CSS según `.dark`. Sin estado de React que rompa la hidratación.
- [ ] **Step 3: `Nav`.** Desktop con anchors a `#work`, `#systems`, `#experience`, `#about`, `#contact`, link al CV, tema e idioma.
- [ ] **Step 4: `MobileMenu`.** Botón `aria-expanded`, panel, Escape, focus trap, bloqueo de scroll, foco de vuelta.
- [ ] **Step 5: `SkipLink` y foco visible.** `:focus-visible` con 2 px de acento y offset.

Verificación: build y revisión manual en 360 px; abrir/cerrar con teclado y confirmar que el foco vuelve al botón.

- [ ] **Step 6: Commit** `feat: add theme, nav and mobile menu`.

### Task 4: Hero y diagrama del sistema

**Files:**

- Create: `src/components/Hero.tsx`, `src/components/SystemMap.tsx`
- Modify: `src/styles.css`

**Interfaces:**

- Consumes: `Content["hero"]`, `Content["system"]`.

- [ ] **Step 1: `Hero`.** Eyebrow, nombre, rol, bajada, CTA a `#work` y descarga de CV, links GitHub/LinkedIn.
- [ ] **Step 2: `SystemMap`.** SVG `viewBox="0 0 1200 640"` con Sources, MCP layer, Agent workspace, Output y el retorno punteado. `<title>`, `<desc>`, `<figcaption>` y lista visually-hidden con las capas.
- [ ] **Step 3: Animación.** `pathLength="1"`, `stroke-dasharray: 1`, `view-timeline: --map block`, `animation-range` escalonado por path. Todo dentro de `@supports (animation-timeline: view())`. Estado final visible por defecto.
- [ ] **Step 4: Reduced motion.** `@media (prefers-reduced-motion: reduce)` fija `stroke-dashoffset: 0` y `animation: none`.

Verificación: build, render a 1440 y 390, scroll hasta la banda y confirmar el dibujo; emular reduced motion y confirmar el diagrama completo.

- [ ] **Step 5: Commit** `feat: add hero and scroll-drawn system map`.

### Task 5: Casos y archivo

**Files:**

- Create: `src/components/Work.tsx`, `src/components/CaseStudy.tsx`, `src/components/CaseFigure.tsx`, `src/components/Archive.tsx`
- Modify: `src/styles.css`

**Interfaces:**

- Consumes: `Content["work"]`, `Content["archive"]`.

- [ ] **Step 1: `CaseStudy`.** Problem / Approach / What shipped / Why it matters; meta con año, rol y stack; links.
- [ ] **Step 2: `CaseFigure`.** Para Belcorp y AI environment, diagrama SVG de tres nodos con el mismo lenguaje del SystemMap. Para QuipuMed y MCA, screenshot existente con `width`, `height` y `loading="lazy"`.
- [ ] **Step 3: `Work`.** Cuatro artículos alternando el lado de la figura, sin cards.
- [ ] **Step 4: `Archive`.** Tabla de 10 filas con año, proyecto, stack y link. Links caídos a GitHub; sin link si no hay repo.

Verificación: build, revisar links con `curl`, y confirmar que imágenes y diagramas no desbordan en 360 px.

- [ ] **Step 5: Commit** `feat: add selected work and archive`.

### Task 6: Experiencia, publicación, about, contacto y footer

**Files:**

- Create: `src/components/Experience.tsx`, `src/components/About.tsx`, `src/components/Contact.tsx`, `src/components/Footer.tsx`
- Modify: `src/App.tsx`

**Interfaces:**

- Consumes: `Content["experience"]`, `Content["about"]`, `Content["contact"]`, `Content["footer"]`.

- [ ] **Step 1: `Experience`.** 3 roles con fechas corregidas (Belcorp abr 2025, Rimac feb 2024, CRD sep 2022), línea de roles tempranos 2021-2024 y publicación con DOI.
- [ ] **Step 2: `About`.** 2 párrafos y 3 notas.
- [ ] **Step 3: `Contact`.** Email, GitHub, LinkedIn correcto, CV EN/ES.
- [ ] **Step 4: `Footer`.** Copyright, "Handmade", link al código.

Verificación: `bunx tsc --noEmit`; comparar fechas y títulos contra `~/personal/cv/cv-en.html`.

- [ ] **Step 5: Commit** `feat: add experience, about and contact`.

### Task 7: SEO, prerender final y assets

**Files:**

- Modify: `index.html`, `es/index.html`
- Create: `public/robots.txt`, `public/sitemap.xml`
- Modify: `src/App.tsx`

- [ ] **Step 1: Meta por entrada.** Title, description, canonical, `hreflang` en/es/x-default, OG y Twitter con `og-image.jpg`.
- [ ] **Step 2: `robots.txt` y `sitemap.xml`** con las dos URLs y el dominio `https://portfolio.paulollanos.dev`.
- [ ] **Step 3: Prerender completo.** `bun run build` y verificar que el HTML contiene H1, cuatro casos, experiencia y el SVG.
- [ ] **Step 4: Borrar el código viejo.** Eliminar `app/`, `components/` viejos, `middleware.ts`, `next.config.ts` cuando la paridad esté confirmada.

Verificación:

```bash
bun run build
grep -q "Software Engineer" dist/index.html
grep -q "Ingeniero de Software" dist/es/index.html
grep -c "case-study" dist/index.html
```

Expected: build OK, H1 por idioma, 4 casos.

- [ ] **Step 5: Commit** `feat: add SEO and final prerender`.

### Task 8: QA automatizado y correcciones

**Files:**

- Create: `scripts/qa.mjs`
- Modify: lo que falle.

- [ ] **Step 1: `qa.mjs`** con `playwright-core` y `executablePath: /usr/bin/chromium`. Levanta `bun server.ts` en un puerto de prueba.
- [ ] **Step 2: Checks.** 200 en `/en` y `/es`; H1 correcto; sin overflow horizontal en 360, 768 y 1440; toggle de tema persiste; menú móvil abre y cierra con Escape; anchors resuelven; reduced motion deja el SVG completo; sin errores de consola.
- [ ] **Step 3: Evidencia.** Guardar screenshots en `/tmp/opencode/portfolio-qa-*.png` y revisarlos.
- [ ] **Step 4: Corregir hallazgos** y volver a correr hasta verde.
- [ ] **Step 5: Lighthouse mobile.** `CHROME_PATH=/usr/bin/chromium bunx lighthouse http://localhost:3000/en --only-categories=performance,accessibility,best-practices,seo --chrome-flags="--headless=new --no-sandbox" --output=json --output-path=/tmp/opencode/lh-en.json`. Objetivo 95+ en las cuatro.

Verificación: `bun run qa` con exit 0 y las cuatro categorías de Lighthouse en 95+.

- [ ] **Step 6: Commit** `test: add portfolio QA script`.

### Task 9: CV ES, deploy y smoke test

**Files:**

- Modify: `~/personal/cv/cv-es.html`, `~/personal/cv/build.sh`, `~/personal/cv/DESIGN.md`
- Create: `server.ts`, `public/cv-en.pdf`, `public/cv-es.pdf`
- Modify: `.github/workflows/deploy.yml`, `package.json`

**Interfaces:**

- Produces: `server.ts` con `Bun.serve` en `PORT` (default 3000).

- [ ] **Step 1: CV ES GenAI.** Actualizar rol, perfil, bullets de Belcorp, proyectos y metadatos para espejar el CV EN. Build y verificar 2 páginas.
- [ ] **Step 2: Copiar PDFs** a `public/cv-en.pdf` y `public/cv-es.pdf`.
- [ ] **Step 3: `server.ts`.** Sirve `dist/`, redirige `/` por `Accept-Language`, cachea assets con hash y no cachea HTML.
- [ ] **Step 4: systemd.** `ExecStart=bun server.ts`, mismo `WorkingDirectory`.
- [ ] **Step 5: Workflow.** Ruta `/home/paulo/personal/portfolio-web`, `bun install --frozen-lockfile`, `bun run build`, restart y smoke a `/en` y `/es`.
- [ ] **Step 6: Deploy.** Pedir confirmación antes de reiniciar el servicio vivo. Build, restart y `curl` a las dos URLs.
- [ ] **Step 7: Commit** en ambos repos.

Verificación final:

```bash
curl -s https://portfolio.paulollanos.dev/en | grep -q "Software Engineer"
curl -s https://portfolio.paulollanos.dev/es | grep -q "Ingeniero de Software"
curl -sI https://portfolio.paulollanos.dev/ | grep -q "302"
```

Expected: las tres pasan.
