import type { Content } from "./types";

export const en: Content = {
  lang: "en",
  meta: {
    title: "Paulo Llanos · Software Engineer, GenAI & Agentic Systems",
    description:
      "Software engineer with 5+ years building production systems. I build the tooling that lets AI agents work on real codebases: MCP integrations, multi-repo knowledge bases and impact analysis.",
  },
  nav: {
    work: "Work",
    systems: "Systems",
    experience: "Experience",
    about: "About",
    contact: "Contact",
    cv: "CV",
    menu: "Menu",
    close: "Close",
    theme: "Toggle theme",
    language: "Switch language",
    skip: "Skip to content",
  },
  hero: {
    eyebrow: "Lima, Peru · Remote (UTC-5)",
    name: "Paulo Llanos",
    role: "Software Engineer · GenAI & Agentic Systems",
    lead: "I build the tooling that lets AI agents work on real codebases: MCP integrations, a multi-repo knowledge base, and impact analysis before any change. 5+ years shipping production software in TypeScript, Python and Kotlin.",
    workCta: "Selected work",
    cvCta: "Download CV",
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  system: {
    label: "Systems",
    title: "How I work",
    lead: "Agents are only as good as the environment around them. Mine has four layers: sources, a protocol layer, a workspace, and an output someone can review.",
    figure: {
      title: "Agent system map",
      desc: "Sources connect through an MCP layer to the agent workspace, which produces pull requests, documentation and tickets.",
      layers: [
        "Sources: docs, tickets, repo history",
        "MCP layer: Confluence, Monday, CodeGraph",
        "Agent workspace: OpenCode, OpenChamber",
        "Output: pull requests, docs, tickets",
      ],
      links: ["context", "tools", "review"],
      nodes: {
        sources: {
          title: "SOURCES",
          items: ["Documentation", "Tickets", "Repositories", "Git history"],
        },
        mcp: {
          title: "MCP LAYER",
          items: ["Confluence · Monday", "CodeGraph"],
        },
        workspace: {
          title: "AGENT WORKSPACE",
          items: ["OpenCode", "OpenChamber", "Desktop + phone"],
        },
        output: {
          title: "OUTPUT",
          items: ["Pull requests", "Docs", "Tickets"],
        },
      },
    },
    notes: [
      {
        title: "Sources",
        body: "Documentation, tickets and a code graph, not a folder of pasted text.",
      },
      {
        title: "Protocol",
        body: "MCP servers expose those sources as tools the model can call, with the same interface in every session.",
      },
      {
        title: "Workspace",
        body: "OpenCode and OpenChamber run on a personal Linux server, with two separate instances and access from desktop and phone.",
      },
    ],
  },
  work: {
    label: "Work",
    title: "Selected work",
    lead: "Four systems where the interesting part was the constraint, not the stack.",
    labels: {
      problem: "Problem",
      approach: "Approach",
      shipped: "What shipped",
      why: "Why it matters",
    },
    cases: [
      {
        slug: "agent-tooling",
        title: "Agent tooling for a 12-country platform",
        year: "2025 – Present",
        role: "Software Engineer · Belcorp",
        stack: ["TypeScript", "Bun", "Vite", "MCP", "CodeGraph", "React"],
        problem:
          "A platform split across a dozen repositories. Every change began with manual context gathering: which service owns this, what calls it, and which document explains it.",
        approach:
          "Built a documentation wiki with cross-repo contracts and code-graph data, then an agent extension that packages domain instructions and skills so the assistant follows the team's flow.",
        shipped:
          "A wiki agents can query, an extension that ships instructions and skills, and impact-analysis workflows that run before a change.",
        why: "The assistant stops guessing and starts from the same map the team uses.",
        diagram: ["12 repos", "Wiki + graph", "Agents"],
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
          "Clinics in Peru still run on paper and disconnected desktop software. A patient's history does not travel with the patient.",
        approach:
          "Built an electronic health record end to end: SOAP notes, prescriptions, certificates, lab results, digital signatures and scheduling, with S3-compatible storage for documents.",
        shipped:
          "A working EHR with role-based access, document storage and a production deployment path.",
        why: "It is the kind of software that has to be correct, not just demo well.",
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
          "A professional makeup artist was running bookings through direct messages: double bookings, no calendar and no record of past clients.",
        approach:
          "Built a booking platform with a real-time calendar, service and testimonial management, and an admin panel the artist can run without help.",
        shipped: "A live booking product with authentication, notifications and an admin surface.",
        why: "A small business got a system it uses every day, not a portfolio demo.",
        image: "/projects/mca-makeup.jpg",
        links: [
          { label: "Live", href: "https://mca-makeup.vercel.app" },
          { label: "GitHub", href: "https://github.com/paulo1403/mca-makeup" },
        ],
      },
      {
        slug: "ai-workspace",
        title: "A self-hosted AI workspace",
        year: "2024 – Present",
        role: "Infrastructure and tooling",
        stack: ["Linux", "Docker", "Cloudflare Tunnel", "Bun", "MCP", "OpenCode"],
        problem:
          "Agent workflows break when they depend on a laptop, a browser tab and a vendor session.",
        approach:
          "Run OpenCode and OpenChamber on a personal Linux server, with two separate instances, passkey auth and Cloudflare Tunnel access. Wire MCP servers for docs, tickets and a code graph.",
        shipped:
          "A workspace used daily from desktop and phone, with the same agent setup in every session.",
        why: "The environment is part of the engineering, not a settings file.",
        diagram: ["Linux", "OpenCode", "MCP tools"],
        links: [],
      },
    ],
  },
  experience: {
    label: "Career",
    title: "Experience",
    jobs: [
      {
        company: "Belcorp",
        position: "Software Engineer",
        period: "Apr 2025 – Present",
        bullets: [
          "Built a documentation wiki for a multi-repo platform (Vite, React, Markdown, Mermaid, cross-repo contracts) that AI agents use as retrieval context before changing code.",
          "Built an agent extension (TypeScript, Bun) that packages domain instructions and skills, so the assistant follows the team's flow instead of guessing.",
          "Implemented LLM and agent workflows for case analysis, technical documentation and incident triage.",
          "Led the migration of legacy .NET services to Node.js, GraphQL and Kotlin for a platform operating in 12 countries.",
        ],
      },
      {
        company: "Rimac",
        position: "Frontend Specialist",
        period: "Feb 2024 – Apr 2025",
        bullets: [
          "Rebuilt the frontend architecture of a real-time insurance monitoring platform (React, TypeScript, Zustand), reducing bundle size and initial load time.",
          "Built geospatial views with React-Leaflet and GeoServer for claims tracking and coverage.",
        ],
      },
      {
        company: "CRD",
        position: "Software Developer",
        period: "Sep 2022 – Nov 2023",
        bullets: [
          "Designed a serverless API on AWS Lambda with Amplify authentication and MongoDB for HolaLink.",
          "Adapted the UI to mobile with reusable components and Jest test coverage.",
        ],
      },
    ],
    early:
      "Earlier experience, 2021 – 2024: frontend and Python roles at Aceroyalty, FRACTAL, Neómadas, Transforma Digital and Netdreams.",
    publication: {
      label: "Publication",
      title: "Electronic Health Record Interoperability System in Peru Using Blockchain",
      detail: "iJOE 20(3), 2024 · Q2",
      href: "https://doi.org/10.3991/ijoe.v20i03.44507",
    },
  },
  about: {
    label: "Profile",
    title: "About",
    paragraphs: [
      "I care about the part of software that survives contact with production: migrations, data models, and the third country that breaks an assumption.",
      "Most of my work now is building the environment around AI: context, tools and guardrails so agents can operate on real systems without inventing.",
    ],
    notes: [
      {
        label: "Linux",
        body: "Arch and Hyprland on the desktop. The server runs the same way.",
      },
      {
        label: "Cycling",
        body: "Road and mountain. The best debugging happens away from the keyboard.",
      },
      {
        label: "Music",
        body: "Hip-hop, jazz rap, metal. Deep work has a soundtrack.",
      },
    ],
  },
  archive: {
    label: "More",
    title: "Archive",
    lead: "Other things I built, without the case study.",
    items: [
      {
        year: "2025",
        title: "Rimac Monitoring Center",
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
    title: "Contact",
    lead: "If you are building agent tooling, developer platforms, or a product that has to survive production, write me.",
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
    handmade: "Handmade",
    source: "Source",
    sourceHref: "https://github.com/paulo1403/portfolio-web",
  },
};
