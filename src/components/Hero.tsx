import type { Content } from "../content";
import type { Lang } from "../lang";

export function Hero({ content, lang }: { content: Content; lang: Lang }) {
  return (
    <section className="hero" id="top">
      <div className="shell">
        <p className="eyebrow">{content.hero.eyebrow}</p>
        <h1 className="hero-name display">{content.hero.name}</h1>
        <p className="hero-role">{content.hero.role}</p>

        <div className="hero-grid">
          <p className="hero-lead">{content.hero.lead}</p>

          <div className="hero-actions">
            <a className="cta" href="#work">
              {content.hero.workCta}
            </a>
            <a className="cta-ghost" href={`/cv-${lang}-2026.pdf`} download>
              {content.hero.cvCta}
            </a>
            <div className="hero-links">
              <a
                href="https://github.com/paulo1403"
                target="_blank"
                rel="noreferrer"
              >
                {content.hero.github}
              </a>
              <a
                href="https://www.linkedin.com/in/paulollanoscolchado/"
                target="_blank"
                rel="noreferrer"
              >
                {content.hero.linkedin}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
