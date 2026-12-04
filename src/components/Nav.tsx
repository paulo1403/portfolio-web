import { Menu } from "lucide-react";
import { useRef, useState } from "react";
import type { Content } from "../content";
import type { Lang } from "../lang";
import { LanguageLink } from "./LanguageLink";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Nav({ content, lang }: { content: Content; lang: Lang }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const items = [
    { label: content.nav.work, href: "#work" },
    { label: content.nav.systems, href: "#systems" },
    { label: content.nav.experience, href: "#experience" },
    { label: content.nav.about, href: "#about" },
    { label: content.nav.contact, href: "#contact" },
  ];

  return (
    <>
      <header className="nav">
        <div className="shell nav-inner">
          <a
            href="#top"
            className="brand"
            aria-label={`PL, ${content.hero.name}`}
          >
            PL
          </a>

          <nav
            className="nav-links"
            aria-label={lang === "es" ? "Principal" : "Primary"}
          >
            {items.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="nav-cv" href={`/cv-${lang}-2026.pdf`} download>
              {content.nav.cv}
            </a>
            <ThemeToggle label={content.nav.theme} />
            <LanguageLink lang={lang} label={content.nav.language} />
            <button
              ref={buttonRef}
              type="button"
              className="nav-menu icon-button"
              aria-expanded={open}
              aria-controls={open ? "mobile-menu" : undefined}
              onClick={() => setOpen(true)}
            >
              <Menu size={18} aria-hidden="true" />
              <span className="sr-only">{content.nav.menu}</span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        content={content}
        lang={lang}
        buttonRef={buttonRef}
      />
    </>
  );
}
