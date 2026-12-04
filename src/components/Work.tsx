import type { Content } from "../content";
import { CaseStudy } from "./CaseStudy";

export function Work({ content }: { content: Content }) {
  return (
    <section className="section work" id="work">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">{content.work.label}</p>
          <h2 className="display">{content.work.title}</h2>
          <p className="section-lead">{content.work.lead}</p>
        </div>

        <div className="cases">
          {content.work.cases.map((study, index) => (
            <CaseStudy
              key={study.slug}
              study={study}
              index={index}
              labels={content.work.labels}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
