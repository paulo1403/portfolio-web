import type { Content } from "../content";

export function Footer({ content }: { content: Content }) {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <p>{content.footer.note}</p>
        <p>{content.footer.handmade}</p>
        <a href={content.footer.sourceHref} target="_blank" rel="noreferrer">
          {content.footer.source}
        </a>
      </div>
    </footer>
  );
}
