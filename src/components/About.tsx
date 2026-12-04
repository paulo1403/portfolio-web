import type { Content } from "../content";

export function About({ content }: { content: Content }) {
  return (
    <section className="section about" id="about">
      <div className="shell">
        <div className="about-grid">
          <div className="about-title">
            <p className="eyebrow">{content.about.label}</p>
            <h2 className="display">{content.about.title}</h2>
          </div>

          <div className="about-body">
            {content.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="about-notes">
          {content.about.notes.map((note) => (
            <div className="about-note" key={note.label}>
              <p className="eyebrow">{note.label}</p>
              <p>{note.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
