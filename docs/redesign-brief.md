# Brief de rediseño: portfolio.paulollanos.dev

Fecha: 2026-12-04. Estado: análisis y propuesta, sin cambios de código.

## Objetivo

Rediseño total del portfolio, migración de Next.js a Vite, dependencias al día y una
narrativa AI-first alineada con el CV en inglés. El sitio tiene que servir para
postular a roles GenAI/agentic y para mostrar criterio de ingeniería, no solo una
lista de proyectos.

## Qué hay hoy

- Next.js 16.2.4, React 19.2.5, Bun, Tailwind 4.2.2, next-themes, lucide-react.
- i18n por middleware (`Accept-Language`) y diccionarios JSON en `app/dictionaries/`.
- Una sola página por locale (`/en`, `/es`) con secciones: hero, about, projects,
  experience, contact, footer.
- 15 proyectos (3 profesionales, 12 personales), 6 con screenshot.
- Deploy por GitHub Actions en un runner self-hosted, servicio systemd en el puerto
  3000 y Cloudflare Tunnel.

## Deuda y errores concretos

1. **Las fuentes del diseño no se cargan.** `globals.css` pide `Geist Variable` y
   `DM Serif Display`, pero `layout.tsx` solo carga Inter y JetBrains Mono. El sitio
   renderiza Georgia y la sans del sistema. El "display" editorial nunca se vio.
2. **Dependencias muertas:** `three`, `@react-three/fiber`, `@react-three/drei`,
   `@tanstack/react-query`, `joi`, `react-hook-form`, `@emailjs/browser`, `date-fns`.
   No se importan en ningún componente. Son ~8 paquetes y peso de instalación.
3. **Deploy roto o desactualizado:** el workflow hace `cd /home/paulo/portfolio-web`,
   que no existe; el servicio corre desde `/home/paulo/personal/portfolio-web`. El
   `systemctl restart` reinicia el servicio correcto, pero el `git pull` y el build
   apuntan a otra ruta.
4. **Datos desalineados con el CV:** Rimac nov 2023 a mar 2025 (es feb 2024 a abr
   2025), CRD ago 2022 (es sep 2022), Belcorp "Software Developer" (el CV dice
   Software Engineer), QuipuMed "Next.js" (es React + Vite + Elysia).
5. **LinkedIn con typo:** `linkedin.com/in/paulloanos`, debería ser
   `paulollanoscolchado`.
6. **Navegación móvil inexistente:** el nav se oculta en `<sm` y no hay menú
   alternativo. Solo quedan tema e idioma.
7. **SEO incompleto:** no hay `robots.txt` ni `sitemap.xml`; canonical y OG están
   hardcodeados a un solo idioma/URL.
8. **Accesibilidad:** sin skip link, sin focus visible propio, animaciones sin
   `prefers-reduced-motion`.
9. **Arquitectura de contenido:** 15 proyectos en cards seguidas diluyen la señal.
   El hero vende "full stack, mobile & AI" en partes iguales; el aviso y el CV ahora
   apuntan a GenAI/agentic.

## Migración a Vite

Recomendación: **Vite 8 + React 19 + Tailwind 4, multipágina estática**.

- Dos entradas HTML, `/en/index.html` y `/es/index.html`, montando la misma app con
  el idioma en `data-lang`. Sin router, sin SSR, sin middleware.
- El cambio de idioma es un link a la otra entrada. El redirect de `/` a `/en` o
  `/es` lo hace un servidor Bun mínimo (20 líneas) que también sirve `dist/`.
- SEO estático real: cada entrada tiene su `<title>`, description, canonical, OG y
  `hreflang`. Se agregan `robots.txt` y `sitemap.xml`.
- Se conserva el deploy: build a `dist/`, systemd sirviendo `dist/` en el puerto
  3000, Cloudflare igual.
- Alternativa descartada: React Router en framework mode con SSR. Aporta un runtime
  y configuración que un portfolio de una página no necesita.

Dependencias objetivo:

- Mantener: `react`, `react-dom`, `lucide-react`, `clsx`, `tailwind-merge`.
- Agregar: `vite@8`, `@vitejs/plugin-react@6`, `tailwindcss@4.3`,
  `@tailwindcss/postcss`, TypeScript y tipos.
- Quitar: `next`, `three`, `@react-three/*`, `@tanstack/react-query`, `joi`,
  `react-hook-form`, `@emailjs/browser`, `date-fns`, `next-themes`.
- Tema: provider propio de ~30 líneas con `localStorage` y `prefers-color-scheme`,
  sin `next-themes`.
- Analítica: si se quiere conservar, script de Vercel Analytics para sitios
  estáticos; si no, se quita.
- Fuentes: self-hosted en woff2 (DM Serif Display, Inter, JetBrains Mono). Nada de
  Google Fonts en runtime.

## Contenido y arquitectura

1. **Hero:** "Software Engineer · GenAI & Agentic Systems", una línea de propuesta,
   bajada del CV en PDF (EN/ES), links a GitHub, LinkedIn y contacto. Un solo foco.
2. **Selected work:** 4 casos, no 15 cards. Cada uno con problema, rol, stack y
   resultado; screenshot o diagrama. Candidatos: tooling de IA en Belcorp, QuipuMed,
   sistema de votaciones, entorno de agentes self-hosted.
3. **AI systems:** el diagrama SVG que se dibuja al scrollear (server, MCP, docs,
   tickets, code graph, agentes). Es la sección que justifica el rediseño.
4. **Experience:** fechas y títulos corregidos, bloque compacto.
5. **About:** corto. Tres intereses como máximo, no ocho cards.
6. **Archive:** los proyectos restantes en una lista compacta, sin cards.
7. **Contact:** email, GitHub, LinkedIn corregido, CV.

Se elimina el formulario de contacto (nunca existió: eran links) y con él EmailJS.

## Animación SVG y scroll

La técnica correcta en 2026 es **CSS scroll-driven animations**, Baseline desde
octubre de 2026 (Chrome 115+, Safari 26+, Firefox 159+):

- `pathLength="1"`, `stroke-dasharray: 1`, `animation-timeline: view()` o un
  `view-timeline` nombrado en el contenedor, `animation-range: entry 15% cover 55%`.
- Estado final visible por defecto; la animación se agrega dentro de
  `@supports (animation-timeline: view())`.
- `prefers-reduced-motion` deja el dibujo completo, sin movimiento.
- GSAP 3.15 (gratis desde 2025) solo si hace falta pinning o una secuencia
  coreografiada; `DrawSVG` y `ScrollTrigger` resuelven eso. No mezclar ambos en el
  mismo componente.

Skills y repos encontrados:

- `greensock/gsap-skills`: skills oficiales de GSAP, con `gsap-scrolltrigger` y
  `gsap-plugins` (DrawSVG, MorphSVG, MotionPath).
- `supermemoryai/skills`, skill `svg-animations`: dibujo de paths, morphing, SMIL,
  CSS, accesibilidad.
- `agentskillexchange/skills`, skill `svg-animation-builder`: GSAP + flubber +
  ScrollTrigger.
- `awwwards-animations-skill`: patrones GSAP para React.
- Librerías chicas: `svg-scroll-draw` (11.9 KB, fast path CSS nativo, wrapper React)
  y `scroll-svg` (1.7 KB, solo dibujo de paths).

Recomendación: CSS nativo para el diagrama del hero y cualquier path draw. GSAP solo
si una sección necesita pin o timeline con scrub. Cero librería de animación en el
bundle inicial si el CSS alcanza.

## Dirección de diseño (a decidir)

- **A. Editorial de sistemas:** papel cálido, tinta, un acento óxido, DM Serif para
  el nombre y titulares, Inter para lectura, JetBrains Mono para etiquetas y datos.
  Grilla asimétrica de 12 columnas, hero a pantalla completa, diagrama SVG dibujándose,
  casos como capítulos. Dial: ENERGY 3 / RHYTHM 3 / MOTION 2.
- **B. Instrumento técnico:** casi blanco, densidad alta, datos y estado, menos
  narrativa. Dial: ENERGY 3 / RHYTHM 2 / MOTION 2.
- **C. Cinematic dark:** negro, tipografía enorme, secuencias de scroll. Dial:
  ENERGY 3 / RHYTHM 2 / MOTION 3.

Recomendación: A. Extiende el sistema del CV, se diferencia de las plantillas
editoriales chicas que hay hoy y le da lugar al diagrama sin caer en "dark = tech".

## Cambios, en orden

1. Scaffold Vite multipágina y migrar componentes sin cambiar diseño todavía.
2. Migrar i18n a contenido estático por entrada y tema a provider propio.
3. Cargar las fuentes reales y borrar dependencias muertas.
4. Rehacer la arquitectura de contenido (hero, 4 casos, AI systems, archive).
5. Aplicar la dirección visual y el diagrama SVG animado.
6. QA: mobile, dark/light, teclado, reduced motion, Lighthouse, links, build.
7. Arreglar el workflow de deploy y el servicio systemd para `dist/`.

## Pendiente de vos

- Elegir dirección (A, B o C).
- Confirmar si el portfolio lleva tu foto (`avatar.jpeg`) o solo tipografía y SVG.
- Confirmar si conservamos analítica de Vercel.
