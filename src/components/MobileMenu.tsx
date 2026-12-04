import { X } from "lucide-react";
import { type RefObject, useEffect, useRef } from "react";
import type { Content } from "../content";
import type { Lang } from "../lang";
import { LanguageLink } from "./LanguageLink";
import { ThemeToggle } from "./ThemeToggle";

type Props = {
  open: boolean;
  onClose: () => void;
  content: Content;
  lang: Lang;
  buttonRef: RefObject<HTMLButtonElement | null>;
};

export function MobileMenu({ open, onClose, content, lang, buttonRef }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    if (!panel) return;

    const focusable = Array.from(
      panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    first?.focus();

    const background = [
      document.querySelector<HTMLElement>("header.nav"),
      document.querySelector<HTMLElement>("main"),
      document.querySelector<HTMLElement>("footer"),
    ].filter((element): element is HTMLElement => element !== null);

    for (const element of background) element.setAttribute("inert", "");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || focusable.length === 0) return;

      const index = focusable.indexOf(document.activeElement as HTMLElement);

      if (event.shiftKey && index <= 0) {
        event.preventDefault();
        last?.focus();
      } else if (
        !event.shiftKey &&
        (index === -1 || index === focusable.length - 1)
      ) {
        event.preventDefault();
        first?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      for (const element of background) element.removeAttribute("inert");
      buttonRef.current?.focus();
    };
  }, [open, onClose, buttonRef]);

  if (!open) return null;

  const items = [
    { label: content.nav.work, href: "#work" },
    { label: content.nav.systems, href: "#systems" },
    { label: content.nav.experience, href: "#experience" },
    { label: content.nav.about, href: "#about" },
    { label: content.nav.contact, href: "#contact" },
  ];

  return (
    <div
      className="menu"
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={content.nav.menu}
      ref={panelRef}
    >
      <div className="menu-inner shell">
        <div className="menu-top">
          <span className="brand">PL</span>
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label={content.nav.close}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav
          className="menu-links"
          aria-label={lang === "es" ? "Principal" : "Primary"}
        >
          {items.map((item) => (
            <a key={item.href} href={item.href} onClick={onClose}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="menu-actions">
          <ThemeToggle label={content.nav.theme} />
          <LanguageLink lang={lang} label={content.nav.language} />
        </div>

        <div className="menu-foot">
          <a href={`/cv-${lang}-2026.pdf`} download>
            {content.nav.cv} PDF
          </a>
          <a
            href="https://github.com/paulo1403"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/paulollanoscolchado/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
