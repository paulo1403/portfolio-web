import { useEffect, useRef, useState } from "react";
import type { Content } from "../content";
import type { Lang } from "../lang";

export function LandscapeHero({ content, lang }: { content: Content; lang: Lang }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [viewBox, setViewBox] = useState("0 0 1440 900");

  useEffect(() => {
    const query = window.matchMedia("(max-width: 720px)");
    const update = () => setViewBox(query.matches ? "760 0 800 900" : "0 0 1440 900");
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mobile = window.matchMedia("(max-width: 720px)").matches;

    let cancelled = false;
    let context: { revert: () => void } | undefined;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      context = gsap.context(() => {
        if (mobile) {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });

          timeline
            .to(".ridge-far", { x: -30, y: 10, ease: "none" }, 0)
            .to(".ridge-mid", { x: 40, y: 18, ease: "none" }, 0)
            .to(".ridge-near", { x: -50, y: 26, ease: "none" }, 0)
            .to(".ridge-front", { x: 40, y: 16, ease: "none" }, 0)
            .to(".ridge-front-2", { x: 60, y: 24, ease: "none" }, 0)
            .to(".sun", { attr: { cy: 320, r: 140 }, ease: "none" }, 0);
          return;
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          },
        });

        timeline
          .to(".ridge-far", { x: -140, y: 20, ease: "none" }, 0)
          .to(".ridge-mid", { x: 180, y: 50, ease: "none" }, 0)
          .to(".ridge-near", { x: -240, y: 80, ease: "none" }, 0)
          .to(".ridge-front", { x: 240, y: 40, ease: "none" }, 0)
          .to(".ridge-front-2", { x: 320, y: 60, ease: "none" }, 0)
          .to(".sun", { attr: { cy: 520, r: 150 }, ease: "none" }, 0)
          .to(".hero-copy", { y: -70, opacity: 0, duration: 0.35, ease: "none" }, 0);
      }, section);
    })();

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, []);

  return (
    <section className="hero-landscape" id="top" ref={sectionRef} aria-label={content.hero.name}>
      <div className="hero-stage">
        <svg
          className="landscape"
          viewBox={viewBox}
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--sky-top)" />
              <stop offset="0.55" stopColor="var(--sky-mid)" />
              <stop offset="1" stopColor="var(--sky-low)" />
            </linearGradient>
            <radialGradient id="hero-sun" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="var(--sun-core)" />
              <stop offset="0.3" stopColor="var(--sun-core)" />
              <stop offset="0.68" stopColor="var(--sun-edge)" />
              <stop offset="1" stopColor="var(--sun-edge)" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x="-500" width="2440" height="900" fill="url(#hero-sky)" />
          <circle className="sun" cx="1160" cy="220" r="130" fill="url(#hero-sun)" />

          <g
            fill="none"
            stroke="var(--ink)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.45"
          >
            <path d="M760 205 q10 -10 20 0 q10 -10 20 0" />
            <path d="M812 188 q8 -8 16 0 q8 -8 16 0" />
            <path d="M850 224 q7 -7 14 0 q7 -7 14 0" />
          </g>

          <path
            className="ridge-far"
            fill="var(--ridge-far)"
            d="M-500 600 L0 610 L110 575 L230 600 L360 540 L500 590 L640 525 L790 580 L930 535 L1080 590 L1220 555 L1360 595 L1440 575 L1940 600 L1940 900 L-500 900 Z"
          />
          <path
            className="ridge-mid"
            fill="var(--ridge-mid)"
            d="M-500 670 L0 675 L140 640 L280 665 L430 605 L590 660 L750 615 L910 670 L1070 625 L1240 675 L1440 640 L1940 670 L1940 900 L-500 900 Z"
          />
          <path
            className="ridge-near"
            fill="var(--ridge-near)"
            d="M-500 735 L0 740 L170 705 L330 730 L500 680 L680 730 L860 690 L1040 735 L1220 700 L1440 745 L1940 735 L1940 900 L-500 900 Z"
          />
          <path
            className="ridge-front"
            fill="var(--ridge-front)"
            d="M-500 820 C-200 795 50 800 300 810 S800 795 1050 805 S1500 790 1940 805 L1940 900 L-500 900 Z"
          />
          <path
            className="ridge-front-2"
            fill="var(--ridge-front)"
            d="M-500 855 C-200 835 100 845 350 852 S800 840 1050 850 S1500 835 1940 850 L1940 900 L-500 900 Z"
            opacity="0.85"
          />
        </svg>

        <div className="hero-copy shell">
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
                <a href="https://github.com/paulo1403" target="_blank" rel="noreferrer">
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
      </div>
    </section>
  );
}
