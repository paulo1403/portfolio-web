import type { Lang } from "./lang";

export default function App({ lang }: { lang: Lang }) {
  return (
    <main className="shell" style={{ padding: "96px 0" }}>
      <h1 className="display">Paulo Llanos</h1>
      <p>{lang === "es" ? "Portfolio en construcción." : "Portfolio under construction."}</p>
    </main>
  );
}
