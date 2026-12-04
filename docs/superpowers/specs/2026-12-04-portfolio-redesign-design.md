# Diseño: rediseño total del portfolio

Fecha: 2026-12-04. Estado: propuesto, pendiente de aprobación.

## Intención

Reemplazar el portfolio actual por un sitio estático en Vite que venda a Paulo como
ingeniero de software con foco en GenAI y sistemas agénticos, no como "full stack,
mobile & AI" en partes iguales. El sitio tiene que sostener una postulación a un
cliente de EE. UU., mostrar criterio de ingeniería y dar ganas de escribirle.

La referencia de tono es el CV en inglés: editorial, sobrio, específico. El portfolio
no es una landing de producto: es un dossier con evidencia.

## Goals

- Explicar en 10 segundos qué hace y por qué es distinto: construye el entorno para
  que agentes operen sobre sistemas reales.
- Mostrar 4 casos con problema, rol, stack y resultado, no 15 cards.
- Pasar a Vite 8 con build estático y deploy confiable.
- Cargar por fin la tipografía del diseño y sostenerla en light y dark.
- Un momento de scroll memorable: el diagrama del sistema que se dibuja solo.
- SEO real por idioma: HTML estático, canonical, hreflang, sitemap y OG.
- Accesible por teclado, con foco visible, menú móvil y reduced motion.

## Non-goals

- Blog, CMS o contenido dinámico.
- Formulario de contacto o backend propio.
- 3D, WebGL, partículas o video de fondo.
- Analítica.
- Animaciones con pinning o parallax.

## Anti-goals

- Que parezca una plantilla editorial más: números gigantes 01-04, cards iguales,
  fade-up en cada elemento.
- Paleta azul-violeta, glassmorphism en el navbar, grilla de blueprint, iconos de
  robot o sparkles.
- Métricas inventadas, testimonios falsos o logos de clientes sin permiso.
- Dark mode por moda: el tema oscuro existe porque el claro es el principal y el
  oscuro es una preferencia real, no una estética.

## Restricciones

- Vite 8, React 19, TypeScript, Tailwind 4.3. Sin Next, sin router, sin SSR en runtime. El HTML se prerenderiza en el build.
- Dos entradas estáticas: `/en/index.html` y `/es/index.html`.
- Deploy actual: build a `dist/`, servidor Bun en el puerto 3000, systemd,
  Cloudflare Tunnel.
- Presupuesto de JS: menos de 150 KB gzip en la carga inicial.
- Fuentes self-hosted en woff2, subset latino.
- Contraste AA en ambos temas. Texto normal 4.5:1, grande 3:1.
- El contenido en español y en inglés sale del mismo tipo, no de JSON duplicado a
  mano.

## Enfoques considerados

### Migración

|     | Enfoque                                                                       | Trade-off                                                               | Decisión    |
| --- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------- |
| A   | Vite multipágina estática (`/en`, `/es`), sin router y con prerender en build | Simple, SEO real, cero runtime; dos HTML y un paso de prerender         | **Elegido** |
| B   | React Router 8 en framework mode con SSR                                      | Potente, pero suma servidor y configuración para una sola página        | Descartado  |
| C   | Astro con islas de React                                                      | Mejor performance estática, pero cambia el framework y el modelo mental | Descartado  |

### Dirección visual

|     | Enfoque                                                                    | Trade-off                                                    | Decisión    |
| --- | -------------------------------------------------------------------------- | ------------------------------------------------------------ | ----------- |
| A   | Editorial de sistemas: papel, serif, mono, diagramas, casos como capítulos | Exige disciplina tipográfica y contenido real; se diferencia | **Elegido** |
| B   | Instrumento técnico: denso, datos y estado                                 | Se lee como dashboard, no como portfolio                     | Descartado  |
| C   | Cinematic dark: negro, tipo enorme, secuencias                             | "Dark = tech", motion pesado, menos legible                  | Descartado  |

## Sistema visual

Dial declarado: **ENERGY 3 / RHYTHM 3 / MOTION 2**.

- ENERGY 3: el nombre ocupa la pantalla y hay un gesto fuerte (el diagrama). El resto
  es silencio.
- RHYTHM 3: hero asimétrico, casos alternados, banda full-bleed, archivo compacto.
- MOTION 2: hero paisaje con scrub y pin, dibujo de paths del mapa de sistemas,
  hover states. Nada de animación por elemento.

### Color

| Token       | Light     | Dark      | Uso                          |
| ----------- | --------- | --------- | ---------------------------- |
| `--paper`   | `#F4F1EA` | `#14110E` | Fondo                        |
| `--surface` | `#FBF9F5` | `#1B1713` | Superficie de caso o imagen  |
| `--ink`     | `#17130F` | `#EDE7DD` | Texto principal              |
| `--muted`   | `#6B635A` | `#A79F93` | Metadatos y texto secundario |
| `--rule`    | `#D8D1C7` | `#35302A` | Líneas y bordes              |
| `--accent`  | `#B23A22` | `#E07A5F` | Links, foco, path activo     |

Contraste medido: ink/paper 16.4:1, muted/paper 5.2:1, accent/paper 5.3:1,
ink/dark 15.3:1, muted/dark 7.2:1, accent/dark 6.4:1. Todos AA.

Un solo acento. El acento no se usa como fondo de botones grandes: se usa en texto,
líneas y foco.

### Tipografía

- **DM Serif Display 400**: nombre y títulos de sección. Rasgo de identidad, viene del
  CV. Tamaños: hero `clamp(4.5rem, 13vw, 10rem)`, secciones `clamp(2.5rem, 5vw, 4.5rem)`.
- **Inter 400/500/600**: lectura. 17 px, línea 1.65 en desktop; 16 px en mobile.
- **JetBrains Mono 400/500**: etiquetas, años, stacks, datos. 12 px, tracking 0.08em,
  mayúsculas solo en etiquetas cortas.

Tres familias, ninguna decorativa. Las fuentes se sirven desde `public/fonts/` en
woff2, subset latino, con `font-display: swap` y preload de DM Serif.

### Grilla y espaciado

- 12 columnas, max 1280 px, gutter 24 px, margen 48 px desktop y 20 px mobile.
- Secciones separadas por 128 px desktop y 80 px mobile. No se alterna el fondo para
  variar: la composición varía.
- Etiquetas de sección en columnas 1-3; contenido en 4-12. El hero usa 1-9 para el
  nombre y 4-12 para la bajada, superpuestos a propósito.
- Radios: 0. El sistema es de líneas y papel, no de cards redondeadas.

## Arquitectura de la página

1. **Nav fijo**: "PL" a la izquierda; Work, Systems, Experience, About, Contact;
   a la derecha CV, tema y ES/EN. Fondo sólido y una línea inferior, sin blur.
   En mobile, botón de menú con panel full-screen, Escape y focus trap.
2. **Hero paisaje**: escena SVG de valle, sol y crestas en la paleta del sitio,
   fija durante dos pantallas. Al scrollear las capas se abren a distinta
   profundidad, el sol se pone y el texto se desvanece. Debajo, eyebrow, nombre, rol,
   bajada y acciones. En mobile el paisaje es una banda de 52svh y el texto va
   debajo, sin animación.
3. **System map**: banda full-bleed con el diagrama SVG que se dibuja al scrollear.
   Es la sección "Systems". Debajo, tres notas cortas: agent workspace, MCP layer,
   knowledge base.
4. **Selected work**: 4 casos, cada uno en un `<article>` a todo el ancho. Columna
   izquierda con índice, año, rol y stack; derecha con título, problema, enfoque y
   resultado. Imagen o diagrama a un lado, alternando. Sin cards.
5. **Experience**: 3 roles y una línea de roles tempranos. Fechas a la derecha,
   2-3 bullets por rol. Sin tags por rol. Al final, una entrada compacta de
   **Publication** con el título exacto, iJOE 20(3), 2024, Q2 y el DOI como link.
6. **About**: 2 párrafos y 3 notas fuera del teclado (Linux, ciclismo, música).
7. **Archive**: tabla compacta con los proyectos restantes: año, nombre, stack, link.
8. **Contact**: email grande, LinkedIn, GitHub, CV EN/ES. Sin formulario.
9. **Footer**: copyright, "Handmade", link al código del sitio.

## El diagrama SVG

Es el gesto de la página y tiene que significar algo, no decorar.

- Figura full-bleed, `viewBox="0 0 1200 640"`, alto ~60vh en desktop y ~70vh en
  mobile (rotado a vertical o simplificado).
- Capas: **Sources** (docs, tickets, repos, git) → **MCP layer** → **Agent
  workspace** (OpenCode/OpenChamber) → **Output** (PRs, docs, tickets), con un
  camino de vuelta punteado.
- Nodos como rectángulos finos con etiqueta en mono. Sin iconos genéricos.
- Paths con `pathLength="1"`, `stroke-dasharray: 1`, `stroke-dashoffset: 1` y
  `@keyframes draw { to { stroke-dashoffset: 0 } }`.
- `view-timeline: --map block` en la figura; cada path usa `animation-timeline:
  --map` y un `animation-range` escalonado (0-35%, 20-55%, 40-75%). Los nodos
  aparecen con opacidad en rangos cortos.
- Estado final visible por defecto. La animación vive dentro de
  `@supports (animation-timeline: view())` para que un navegador sin soporte vea el
  diagrama completo.
- `prefers-reduced-motion: reduce` fija todo dibujado y sin animación.
- Accesibilidad: `<figure>` con `<figcaption>`, `<title>` y `<desc>`, más una lista
  ordenada visually-hidden con las mismas capas para lectores de pantalla.

No se usa GSAP. Si más adelante una sección necesita pin o scrub coreografiado, se
evalúa entonces. Para este alcance, CSS nativo alcanza y no suma bundle.

## Contenido y datos

Los textos salen del CV en inglés y del brief. Correcciones obligatorias:

- Rol: Software Engineer · GenAI & Agentic Systems.
- Belcorp: Software Engineer, abr 2025 a presente.
- Rimac: feb 2024 a abr 2025.
- CRD: sep 2022 a nov 2023.
- Roles tempranos: 2021 a 2024.
- QuipuMed: React, Vite, Bun, Elysia, PostgreSQL, MinIO, Docker.
- LinkedIn: `linkedin.com/in/paulollanoscolchado`.
- Publicación: título exacto y DOI.

Casos:

1. **Agent tooling, Belcorp**: wiki de documentación multi-repo, extensión de agentes
   y análisis de impacto antes de tocar código. Stack: TypeScript, Bun, Vite, MCP,
   CodeGraph. Sin screenshots internos: diagrama.
2. **QuipuMed**: historia clínica electrónica para consultorios. Stack: React, Vite,
   Bun, Elysia, PostgreSQL, MinIO, Docker.
3. **MCA Makeup**: plataforma de reservas para una maquilladora profesional.
   Calendario en tiempo real, testimonios y panel de administración. Stack: Next.js,
   React, TypeScript, Prisma, Tailwind. Live en `mca-makeup.vercel.app`.
4. **AI development environment**: OpenCode y OpenChamber self-hosted, dos instancias,
   MCP, passkeys, acceso desde desktop y celular. Stack: Linux, Docker, Cloudflare,
   Bun.

El archivo tiene 10 filas. Los casos consumen Belcorp, QuipuMed y MCA Makeup.
Voting System se excluye por decisión del autor: alcance chico, poco peso para el
portfolio. Portafolio no se lista porque este sitio es el portfolio. Si una URL viva
no responde, el link va a GitHub; si no hay repo público, la fila va sin link.

## i18n y SEO

- `index.html` (en) y `es/index.html`, con `<html lang>` y `data-lang`.
- `src/content/en.ts` y `src/content/es.ts` implementan el mismo tipo `Content`.
- El switch de idioma es un `<a href="/es/">` o `/en/`.
- La página en español usa el mismo posicionamiento GenAI. `cv-es.pdf` se regenera
  con el mismo perfil y se copia al deploy junto con `cv-en.pdf`.
- El servidor Bun redirige `/` según `Accept-Language` con un 302.
- Cada entrada lleva title, description, canonical, `hreflang` en/es/x-default y OG
  propios. `public/robots.txt` y `public/sitemap.xml` con las dos URLs.

## Performance y accesibilidad

- JS inicial: React, React DOM y componentes. GSAP y ScrollTrigger entran en un
  chunk lazy solo para el hero; el mapa de sistemas sigue en CSS.
- Imágenes de casos en WebP con `width`, `height`, `loading="lazy"` y `srcset` donde
  haga falta. Las que no existan no se inventan.
- Fuentes subset, preload solo DM Serif y la Inter 400.
- Skip link, foco visible de 2 px con offset, targets de 44 px, menú móvil operable
  con teclado, contraste AA, `prefers-reduced-motion`.
- Lighthouse objetivo: 95+ en Performance, Accessibility, Best Practices y SEO en
  mobile, con contenido real.

## Build y deploy

- `vite.config.ts` con dos inputs: `index.html` y `es/index.html`.
- `bun run build` genera `dist/` en dos pasos: build cliente y build SSR de
  `src/entry-server.tsx`. `scripts/prerender.mjs` renderiza `/en` y `/es`, inyecta
  el HTML en el `<div id="root">` de cada entrada y escribe los archivos finales.
- El cliente usa `hydrateRoot`. Un script inline en el `<head>` aplica el tema antes
  del primer paint. Sin ese paso, `dist/en/index.html` sería un div vacío y el SEO
  prometido no existiría.
- `server.ts` con `Bun.serve`: sirve `dist/`, redirige `/`, cachea assets con hash y
  no cachea HTML.
- systemd: `WorkingDirectory=/home/paulo/personal/portfolio-web`,
  `ExecStart=bun server.ts`.
- Workflow: corregir la ruta a `/home/paulo/personal/portfolio-web`, `bun install`,
  `bun run build`, restart y smoke test a `/en` y `/es`.
- El CV en PDF se copia desde `~/personal/cv/cv-en.pdf` y `cv-es.pdf`.

## Acceptance

- `/en` y `/es` cargan estáticos con el H1, el copy y el SVG en el HTML, y con
  meta y canonical correctos. `curl` sin JS los muestra completos.
- No hay scroll horizontal en 360, 768 y 1440.
- Light y dark funcionan y cumplen contraste.
- El diagrama se dibuja al scrollear y se ve completo sin soporte o con reduced
  motion.
- Nav móvil abre, cierra con Escape y atrapa el foco.
- Todos los links resuelven; no hay controles muertos.
- Fechas, títulos y stack coinciden con el CV.
- `bun run build` pasa y el deploy reinicia el servicio.
- Lighthouse mobile 95+ en las cuatro categorías.

## Llamadas del builder

- Copys finales en inglés y español: se escriben desde el CV y el brief, sin inventar
  métricas.
- OG image: tarjeta tipográfica con nombre, rol y paleta. Si no se aprueba, se
  conserva la actual.
- Imágenes de casos: se usan las existentes; los casos sin screenshot llevan diagrama.
- Sin foto personal.
- Sin analytics.
- Resultados de casos: se usan los datos reales que aporte Paulo; si no hay, la
  plantilla usa "What shipped" y no inventa impacto.

## Hero paisaje

- Escena en un SVG `1440x900` con cielo en gradiente, sol radial, tres crestas y dos
  capas de primer plano. Los colores salen de variables CSS, así que el mismo dibujo
  funciona en light y dark.
- La sección mide `200vh`; el stage es `sticky` de `100vh`. ScrollTrigger con `scrub`
  mueve cada cresta a distinta profundidad, hunde el sol y desvanece el copy.
- Mobile: sin sticky y sin GSAP. El paisaje es una banda de `52svh` y el texto va
  debajo, sobre papel.
- `prefers-reduced-motion`: una pantalla, escena compuesta, sin transforms.
- El motivo es identidad y atmósfera, elegido por el dueño. La explicación técnica
  sigue en el mapa de sistemas, que no se reemplaza.

## Fuera de alcance

- Blog o notas.
- CMS.
- Formulario.
- i18n adicional.
- 3D o WebGL.
