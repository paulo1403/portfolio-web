import type { Content } from "../content";

export function SystemMap({ content }: { content: Content }) {
  const { system } = content;
  const { nodes } = system.figure;

  return (
    <section className="section systems" id="systems">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">{system.label}</p>
          <h2 className="display">{system.title}</h2>
          <p className="section-lead">{system.lead}</p>
        </div>
      </div>

      <figure className="system-figure">
        <div className="shell">
          <svg
            className="system-svg"
            viewBox="0 100 1200 380"
            role="img"
            aria-labelledby="map-title map-desc"
          >
            <title id="map-title">{system.figure.title}</title>
            <desc id="map-desc">{system.figure.desc}</desc>

            <g>
              <rect
                className="map-box"
                x="40"
                y="150"
                width="240"
                height="220"
              />
              <text className="map-node-title" x="60" y="184">
                {nodes.sources.title}
              </text>
              {nodes.sources.items.map((item, index) => (
                <text
                  className="map-text"
                  x="60"
                  y={226 + index * 34}
                  key={item}
                >
                  {item}
                </text>
              ))}
            </g>

            <g>
              <rect
                className="map-box"
                x="360"
                y="200"
                width="180"
                height="120"
              />
              <text className="map-node-title" x="380" y="234">
                {nodes.mcp.title}
              </text>
              {nodes.mcp.items.map((item, index) => (
                <text
                  className="map-text"
                  x="380"
                  y={268 + index * 28}
                  key={item}
                >
                  {item}
                </text>
              ))}
            </g>

            <g>
              <rect
                className="map-box"
                x="620"
                y="170"
                width="240"
                height="180"
              />
              <text className="map-node-title" x="640" y="204">
                {nodes.workspace.title}
              </text>
              {nodes.workspace.items.map((item, index) => (
                <text
                  className="map-text"
                  x="640"
                  y={248 + index * 34}
                  key={item}
                >
                  {item}
                </text>
              ))}
            </g>

            <g>
              <rect
                className="map-box"
                x="940"
                y="190"
                width="200"
                height="140"
              />
              <text className="map-node-title" x="960" y="224">
                {nodes.output.title}
              </text>
              {nodes.output.items.map((item, index) => (
                <text
                  className="map-text"
                  x="960"
                  y={258 + index * 28}
                  key={item}
                >
                  {item}
                </text>
              ))}
            </g>

            <g className="map-links">
              <path
                className="map-path map-path-1"
                pathLength={1}
                d="M280 260 C320 260 320 260 360 260"
              />
              <path
                className="map-path map-path-2"
                pathLength={1}
                d="M540 260 C580 260 580 260 620 260"
              />
              <path
                className="map-path map-path-3"
                pathLength={1}
                d="M860 260 C900 260 900 260 940 260"
              />
              <path
                className="map-feedback"
                d="M1040 310 C1040 430 860 450 600 450 C340 450 160 430 160 370"
              />

              <text className="map-link-label" x="288" y="246">
                {system.figure.links[0]}
              </text>
              <text className="map-link-label" x="548" y="246">
                {system.figure.links[1]}
              </text>
              <text className="map-link-label" x="878" y="246">
                {system.figure.links[2]}
              </text>
            </g>

            <g className="map-dots">
              <circle cx="280" cy="260" r="4" />
              <circle cx="360" cy="260" r="4" />
              <circle cx="540" cy="260" r="4" />
              <circle cx="620" cy="260" r="4" />
              <circle cx="860" cy="260" r="4" />
              <circle cx="940" cy="260" r="4" />
            </g>
          </svg>
        </div>
        <figcaption className="sr-only">{system.figure.desc}</figcaption>
      </figure>

      <div className="shell">
        <ol className="system-list">
          {system.figure.layers.map((layer) => (
            <li key={layer}>{layer}</li>
          ))}
        </ol>

        <div className="system-notes">
          {system.notes.map((note) => (
            <div className="system-note" key={note.title}>
              <h3>{note.title}</h3>
              <p>{note.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
