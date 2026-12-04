import type { Lang } from "../lang";
import { en } from "./en";
import { es } from "./es";
import type { Content } from "./types";

export function getContent(lang: Lang): Content {
  return lang === "es" ? es : en;
}

export type { ArchiveItem, CaseStudy, Content, Job, Link } from "./types";
