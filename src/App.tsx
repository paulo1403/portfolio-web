import { About } from "./components/About";
import { Archive } from "./components/Archive";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { LandscapeHero } from "./components/LandscapeHero";
import { Nav } from "./components/Nav";
import { SkipLink } from "./components/SkipLink";
import { SystemMap } from "./components/SystemMap";
import { Work } from "./components/Work";
import { getContent } from "./content";
import type { Lang } from "./lang";

export default function App({ lang }: { lang: Lang }) {
  const content = getContent(lang);

  return (
    <>
      <SkipLink label={content.nav.skip} />
      <Nav content={content} lang={lang} />
      <main id="main">
        <LandscapeHero content={content} lang={lang} />
        <Work content={content} />
        <SystemMap content={content} />
        <Experience content={content} />
        <About content={content} />
        <Archive content={content} />
        <Contact content={content} />
      </main>
      <Footer content={content} />
    </>
  );
}
