import type { Lang } from "../lang";

export function LanguageLink({ lang, label }: { lang: Lang; label: string }) {
  const next: Lang = lang === "es" ? "en" : "es";
  const visible = next.toUpperCase();

  return (
    <a
      className="nav-lang"
      href={`/${next}/`}
      hrefLang={next}
      aria-label={`${visible}, ${label}`}
    >
      {visible}
    </a>
  );
}
