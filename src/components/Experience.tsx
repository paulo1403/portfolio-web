import type { Content } from "../content";

export function Experience({ content }: { content: Content }) {
  const { experience } = content;

  return (
    <section className="section experience" id="experience">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">{experience.label}</p>
          <h2 className="display">{experience.title}</h2>
        </div>

        <div className="jobs">
          {experience.jobs.map((job) => (
            <article className="job" key={job.company}>
              <div className="job-company">
                <h3 className="display">{job.company}</h3>
                <p className="job-position">{job.position}</p>
              </div>
              <p className="job-period">{job.period}</p>
              <ul className="job-bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="early">{experience.early}</p>

        <div className="publication">
          <p className="eyebrow">{experience.publication.label}</p>
          <a
            className="publication-title"
            href={experience.publication.href}
            target="_blank"
            rel="noreferrer"
          >
            {experience.publication.title}
          </a>
          <p className="publication-detail">
            {experience.publication.detail} ·{" "}
            <a
              href={experience.publication.href}
              target="_blank"
              rel="noreferrer"
            >
              {experience.publication.href.replace("https://doi.org/", "DOI ")}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
