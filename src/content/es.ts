import type { Content } from "./types";

export const es: Content = {
  lang: "es",
  meta: {
    title: "Paulo Llanos · Ingeniero de Software, GenAI y Sistemas Agénticos",
    description:
      "Ingeniero de software con más de 5 años construyendo sistemas en producción. Construyo el tooling que permite a agentes de IA trabajar sobre codebases reales: integraciones MCP, bases de conocimiento multi-repo y análisis de impacto.",
  },
  nav: {
    work: "Trabajo",
    systems: "Sistemas",
    experience: "Experiencia",
    about: "Sobre mí",
    contact: "Contacto",
    cv: "CV",
    menu: "Menú",
    close: "Cerrar",
    theme: "Cambiar tema",
    language: "Cambiar idioma",
    skip: "Saltar al contenido",
  },
  hero: {
    eyebrow: "Lima, Perú · Remoto (UTC-5)",
    name: "Paulo Llanos",
    role: "Ingeniero de Software · GenAI y Sistemas Agénticos",
    lead: "Construyo el tooling que permite a agentes de IA trabajar sobre codebases reales: integraciones MCP, una base de conocimiento multi-repo y análisis de impacto antes de cada cambio. Más de 5 años entregando software en producción con TypeScript, Python y Kotlin.",
    workCta: "Trabajo seleccionado",
    cvCta: "Descargar CV",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  system: {
    label: "Sistemas",
    title: "Cómo trabajo",
    lead: "Los agentes valen lo que vale el entorno que los rodea. El mío tiene cuatro capas: fuentes, una capa de protocolo, un workspace y una salida que alguien puede revisar.",
    figure: {
      title: "Mapa del sistema de agentes",
      desc: "Las fuentes se conectan mediante una capa MCP con el workspace de agentes, que produce pull requests, documentación y tickets.",
      layers: [
        "Fuentes: docs, tickets, historial de repos",
        "Capa MCP: Confluence, Monday, CodeGraph",
        "Workspace de agentes: OpenCode, OpenChamber",
        "Salida: pull requests, docs, tickets",
      ],
      links: ["contexto", "herramientas", "revisión"],
      nodes: {
        sources: {
          title: "FUENTES",
          items: ["Documentación", "Tickets", "Repositorios", "Historial de git"],
        },
        mcp: {
          title: "CAPA MCP",
          items: ["Confluence · Monday", "CodeGraph"],
        },
        workspace: {
          title: "WORKSPACE DE AGENTES",
          items: ["OpenCode", "OpenChamber", "Desktop + celular"],
        },
        output: {
          title: "SALIDA",
          items: ["Pull requests", "Documentación", "Tickets"],
        },
      },
    },
    notes: [
      {
        title: "Fuentes",
        body: "Documentación, tickets y un grafo de código, no una carpeta de texto pegado.",
      },
      {
        title: "Protocolo",
        body: "Los servidores MCP exponen esas fuentes como herramientas que el modelo puede llamar, con la misma interfaz en cada sesión.",
      },
      {
        title: "Workspace",
        body: "OpenCode y OpenChamber corren en un servidor Linux propio, con dos instancias separadas y acceso desde desktop y celular.",
      },
    ],
  },
  work: {
    label: "Trabajo",
    title: "Trabajo seleccionado",
    lead: "Cuatro sistemas donde lo interesante fue la restricción, no el stack.",
    labels: {
      problem: "Problema",
      approach: "Enfoque",
      shipped: "Qué se entregó",
      why: "Por qué importa",
    },
    cases: [
      {
        slug: "agent-tooling",
        title: "Tooling de agentes para una plataforma en 12 países",
        year: "2025 – Presente",
        role: "Ingeniero de Software · Belcorp",
        stack: ["TypeScript", "Bun", "Vite", "MCP", "CodeGraph", "React"],
        problem:
          "Una plataforma repartida en una docena de repositorios. Cada cambio empezaba con recolección manual de contexto: qué servicio es dueño de esto, quién lo llama y qué documento lo explica.",
        approach:
          "Construí una wiki de documentación con contratos cross-repo y datos del grafo de código, y una extensión de agentes que empaqueta instrucciones de dominio y skills para que el asistente siga el flujo del equipo.",
        shipped:
          "Una wiki que los agentes pueden consultar, una extensión que entrega instrucciones y skills, y flujos de análisis de impacto antes de cada cambio.",
        why: "El asistente deja de adivinar y arranca desde el mismo mapa que usa el equipo.",
        diagram: ["12 repos", "Wiki + grafo", "Agentes"],
        links: [],
      },
      {
        slug: "quipumed",
        title: "QuipuMed",
        year: "2025 – 2026",
        role: "Full stack",
        stack: [
          "React",
          "Vite",
          "TypeScript",
          "Bun",
          "Elysia",
          "PostgreSQL",
          "MinIO",
          "Docker",
        ],
        problem:
          "Los consultorios en Perú todavía trabajan en papel y con software de escritorio desconectado. La historia de un paciente no viaja con el paciente.",
        approach:
          "Construí una historia clínica electrónica de punta a punta: notas SOAP, recetas, certificados, laboratorio, firma digital y agenda, con almacenamiento compatible con S3 para documentos.",
        shipped:
          "Una historia clínica funcional con acceso por roles, almacenamiento de documentos y un camino de despliegue a producción.",
        why: "Es el tipo de software que tiene que ser correcto, no solo verse bien en una demo.",
        image: "/projects/quipumed.jpg",
        links: [{ label: "GitHub", href: "https://github.com/paulo1403/quipumed" }],
      },
      {
        slug: "mca-makeup",
        title: "MCA Makeup",
        year: "2026",
        role: "Full stack",
        stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Tailwind"],
        problem:
          "Una maquilladora profesional manejaba las reservas por mensajes directos: dobles reservas, sin calendario y sin registro de clientas.",
        approach:
          "Construí una plataforma de reservas con calendario en tiempo real, gestión de servicios y testimonios, y un panel de administración que la maquilladora puede manejar sin ayuda.",
        shipped:
          "Un producto de reservas en vivo, con autenticación, notificaciones y panel de administración.",
        why: "Un negocio chico obtuvo un sistema que usa todos los días, no una demo de portfolio.",
        image: "/projects/mca-makeup.jpg",
        links: [
          { label: "Sitio", href: "https://mca-makeup.vercel.app" },
          { label: "GitHub", href: "https://github.com/paulo1403/mca-makeup" },
        ],
      },
      {
        slug: "ai-workspace",
        title: "Un workspace de IA self-hosted",
        year: "2024 – Presente",
        role: "Infraestructura y tooling",
        stack: ["Linux", "Docker", "Cloudflare Tunnel", "Bun", "MCP", "OpenCode"],
        problem:
          "Los flujos con agentes se rompen cuando dependen de una laptop, una pestaña del navegador y una sesión de un proveedor.",
        approach:
          "Corro OpenCode y OpenChamber en un servidor Linux propio, con dos instancias separadas, autenticación por passkeys y acceso por Cloudflare Tunnel. Conecté servidores MCP para docs, tickets y un grafo de código.",
        shipped:
          "Un workspace que uso a diario desde desktop y celular, con el mismo setup de agentes en cada sesión.",
        why: "El entorno es parte de la ingeniería, no un archivo de configuración.",
        diagram: ["Linux", "OpenCode", "Tools MCP"],
        links: [],
      },
    ],
  },
  experience: {
    label: "Trayectoria",
    title: "Experiencia",
    jobs: [
      {
        company: "Belcorp",
        position: "Ingeniero de Software",
        period: "Abr 2025 – Presente",
        bullets: [
          "Construí una wiki de documentación para una plataforma multi-repo (Vite, React, Markdown, Mermaid, contratos cross-repo) que los agentes de IA usan como contexto antes de cambiar código.",
          "Construí una extensión de agentes (TypeScript, Bun) que empaqueta instrucciones de dominio y skills, para que el asistente siga el flujo del equipo en vez de adivinar.",
          "Implementé flujos con LLM y agentes para análisis de casos, documentación técnica y triage de incidentes.",
          "Lideré la migración de servicios legacy .NET a Node.js, GraphQL y Kotlin para una plataforma con operación en 12 países.",
        ],
      },
      {
        company: "Rimac",
        position: "Especialista Frontend",
        period: "Feb 2024 – Abr 2025",
        bullets: [
          "Reconstruí la arquitectura frontend de una plataforma de monitoreo de seguros en tiempo real (React, TypeScript, Zustand), reduciendo el bundle y el tiempo de carga inicial.",
          "Construí vistas geoespaciales con React-Leaflet y GeoServer para seguimiento de siniestros y cobertura.",
        ],
      },
      {
        company: "CRD",
        position: "Desarrollador de Software",
        period: "Sep 2022 – Nov 2023",
        bullets: [
          "Diseñé una API serverless en AWS Lambda con autenticación Amplify y MongoDB para HolaLink.",
          "Adapté la interfaz a móviles con componentes reutilizables y cobertura de tests con Jest.",
        ],
      },
    ],
    early:
      "Experiencia temprana, 2021 – 2024: roles de frontend y Python en Aceroyalty, FRACTAL, Neómadas, Transforma Digital y Netdreams.",
    publication: {
      label: "Publicación",
      title: "Electronic Health Record Interoperability System in Peru Using Blockchain",
      detail: "iJOE 20(3), 2024 · Q2",
      href: "https://doi.org/10.3991/ijoe.v20i03.44507",
    },
  },
  about: {
    label: "Perfil",
    title: "Sobre mí",
    paragraphs: [
      "Me importa la parte del software que sobrevive al contacto con producción: migraciones, modelos de datos y el tercer país que rompe una suposición.",
      "Hoy la mayor parte de mi trabajo es construir el entorno alrededor de la IA: contexto, herramientas y guardrails para que los agentes operen sobre sistemas reales sin inventar.",
    ],
    notes: [
      {
        label: "Linux",
        body: "Arch y Hyprland en el desktop. El servidor corre igual.",
      },
      {
        label: "Ciclismo",
        body: "Ruta y montaña. El mejor debugging pasa lejos del teclado.",
      },
      {
        label: "Música",
        body: "Hip-hop, jazz rap, metal. El trabajo profundo tiene banda sonora.",
      },
    ],
  },
  archive: {
    label: "Más",
    title: "Archivo",
    lead: "Otras cosas que construí, sin el caso de estudio.",
    items: [
      {
        year: "2025",
        title: "Centro de Monitoreo Rimac",
        stack: "React · TypeScript · Leaflet",
        href: "https://centrodemonitoreo.rimac.com/",
      },
      { year: "2023", title: "HolaLink", stack: "React · AWS Lambda · MongoDB" },
      {
        year: "2026",
        title: "Notes",
        stack: "Bun · Elysia · PostgreSQL",
        href: "https://github.com/paulo1403/notes",
      },
      {
        year: "2026",
        title: "Chicama Map",
        stack: "React · Bun · Leaflet",
        href: "https://chicama.paulollanos.dev",
      },
      {
        year: "2026",
        title: "BioChain",
        stack: "FHIR R4 · TypeScript",
        href: "https://github.com/paulo1403/biochain",
      },
      {
        year: "2025",
        title: "Personal Finances",
        stack: "React · Bun · SQLite",
        href: "https://github.com/paulo1403/personal-finances",
      },
      {
        year: "2025",
        title: "Peru in Map",
        stack: "Astro · Hono · PWA",
        href: "https://github.com/paulo1403/peru-in-map",
      },
      {
        year: "2025",
        title: "GitHub Profile Fetcher",
        stack: "Bun · Elysia",
        href: "https://github.com/paulo1403/github-profile-fetcher",
      },
      {
        year: "2026",
        title: "Carioca Game",
        stack: "TypeScript · Canvas",
        href: "https://github.com/paulo1403/carioca-game-web",
      },
      {
        year: "2025",
        title: "YT-DLP GUI",
        stack: "Electron · TypeScript",
        href: "https://github.com/paulo1403/yt-dlp-gui-electron",
      },
    ],
  },
  contact: {
    title: "Contacto",
    lead: "Si estás construyendo tooling de agentes, plataformas para developers o un producto que tiene que sobrevivir en producción, escribime.",
    email: "paulollanosc@gmail.com",
    links: [
      { label: "GitHub", href: "https://github.com/paulo1403" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/paulollanoscolchado/",
      },
    ],
    cv: [
      { label: "CV · English", href: "/cv-en.pdf" },
      { label: "CV · Español", href: "/cv-es.pdf" },
    ],
  },
  footer: {
    note: "© 2026 Paulo Llanos",
    handmade: "Hecho a mano",
    source: "Código",
    sourceHref: "https://github.com/paulo1403/portfolio-web",
  },
};
