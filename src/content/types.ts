import type { Lang } from "../lang";

export type Link = {
  label: string;
  href: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  year: string;
  role: string;
  stack: string[];
  problem: string;
  approach: string;
  shipped: string;
  why: string;
  image?: string;
  diagram?: [string, string, string];
  links: Link[];
};

export type Job = {
  company: string;
  position: string;
  period: string;
  bullets: string[];
};

export type ArchiveItem = {
  year: string;
  title: string;
  stack: string;
  href?: string;
};

export type Content = {
  lang: Lang;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    work: string;
    systems: string;
    experience: string;
    about: string;
    contact: string;
    cv: string;
    menu: string;
    close: string;
    theme: string;
    language: string;
    skip: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    role: string;
    lead: string;
    workCta: string;
    cvCta: string;
    github: string;
    linkedin: string;
  };
  system: {
    label: string;
    title: string;
    lead: string;
    figure: {
      title: string;
      desc: string;
      layers: string[];
      links: [string, string, string];
      nodes: {
        sources: { title: string; items: string[] };
        mcp: { title: string; items: string[] };
        workspace: { title: string; items: string[] };
        output: { title: string; items: string[] };
      };
    };
    notes: Array<{ title: string; body: string }>;
  };
  work: {
    label: string;
    title: string;
    lead: string;
    labels: {
      problem: string;
      approach: string;
      shipped: string;
      why: string;
    };
    cases: CaseStudy[];
  };
  experience: {
    label: string;
    title: string;
    jobs: Job[];
    early: string;
    publication: {
      label: string;
      title: string;
      detail: string;
      href: string;
    };
  };
  about: {
    label: string;
    title: string;
    paragraphs: string[];
    notes: Array<{ label: string; body: string }>;
  };
  archive: {
    label: string;
    title: string;
    lead: string;
    items: ArchiveItem[];
  };
  contact: {
    title: string;
    lead: string;
    email: string;
    links: Link[];
    cv: Link[];
  };
  footer: {
    note: string;
    handmade: string;
    source: string;
    sourceHref: string;
  };
};
