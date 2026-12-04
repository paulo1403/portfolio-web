import type { Content } from "../content";

export function Contact({ content }: { content: Content }) {
  return (
    <section className="contact" id="contact">
      <div className="shell">
        <h2 className="eyebrow contact-title">{content.contact.title}</h2>
        <p className="contact-lead">{content.contact.lead}</p>

        <a
          className="contact-email display"
          href={`mailto:${content.contact.email}`}
        >
          {content.contact.email}
        </a>

        <div className="contact-links">
          {content.contact.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ))}
          {content.contact.cv.map((link) => (
            <a key={link.href} href={link.href} download>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
