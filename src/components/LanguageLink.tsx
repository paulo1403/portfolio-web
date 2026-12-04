import type { Lang } from "../lang";

export function LanguageLink({ lang, label }: { lang: Lang; label: string }) {
  const next: Lang = lang === "es" ? "en" : "es";

  return (
    <a className="nav-lang" href={`/${next}/`} hrefLang={next} aria-label={label}>
      {next.toUpperCase()}
    </a>
  );
}
