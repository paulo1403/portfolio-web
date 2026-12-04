import type { CaseStudy as CaseStudyType, Content } from "../content";
import { CaseDiagram } from "./CaseDiagram";

type Props = {
  study: CaseStudyType;
  index: number;
  labels: Content["work"]["labels"];
};

export function CaseStudy({ study, index, labels }: Props) {
  const diagram = study.diagram;

  return (
    <article
      className={`case ${index % 2 === 1 ? "case-flip" : ""}`}
      id={study.slug}
    >
      <div className="case-meta">
        <p className="eyebrow">{study.year}</p>
        <p className="case-role">{study.role}</p>
        <ul className="case-stack">
          {study.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        {study.links.length > 0 && (
          <div className="case-links">
            {study.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="case-body">
        <h3 className="display">{study.title}</h3>
        <dl className="case-blocks">
          <div>
            <dt>{labels.problem}</dt>
            <dd>{study.problem}</dd>
          </div>
          <div>
            <dt>{labels.approach}</dt>
            <dd>{study.approach}</dd>
          </div>
          <div>
            <dt>{labels.shipped}</dt>
            <dd>{study.shipped}</dd>
          </div>
          <div>
            <dt>{labels.why}</dt>
            <dd>{study.why}</dd>
          </div>
        </dl>
      </div>

      <div className="case-figure">
        {study.image ? (
          <img
            src={study.image}
            alt=""
            width={1280}
            height={800}
            loading="lazy"
            decoding="async"
          />
        ) : diagram ? (
          <CaseDiagram labels={diagram} />
        ) : null}
      </div>
    </article>
  );
}
