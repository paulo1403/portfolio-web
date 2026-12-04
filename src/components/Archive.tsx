import type { Content } from "../content";

export function Archive({ content }: { content: Content }) {
  return (
    <section className="section archive" id="archive">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">{content.archive.label}</p>
          <h2 className="display">{content.archive.title}</h2>
          <p className="section-lead">{content.archive.lead}</p>
        </div>

        <ul className="archive-list">
          {content.archive.items.map((item) => (
            <li key={item.title}>
              <span className="archive-year">{item.year}</span>
              <span className="archive-title">{item.title}</span>
              <span className="archive-stack">{item.stack}</span>
              {item.href ? (
                <a
                  className="archive-link"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.title}
                >
                  ↗
                </a>
              ) : (
                <span className="archive-link" aria-hidden="true" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
