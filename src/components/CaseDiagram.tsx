export function CaseDiagram({ labels }: { labels: [string, string, string] }) {
  return (
    <svg
      className="case-diagram"
      viewBox="0 0 520 300"
      role="img"
      aria-label={labels.join(" to ")}
    >
      <title>{labels.join(" → ")}</title>
      {labels.map((label, index) => (
        <g key={label} transform={`translate(${24 + index * 168}, 110)`}>
          <rect className="case-node" width="144" height="80" />
          <text className="case-node-text" x="72" y="47" textAnchor="middle">
            {label}
          </text>
        </g>
      ))}
      <path className="case-link" d="M168 150 H192 M336 150 H360" />
      <circle className="case-dot" cx="168" cy="150" r="3" />
      <circle className="case-dot" cx="192" cy="150" r="3" />
      <circle className="case-dot" cx="336" cy="150" r="3" />
      <circle className="case-dot" cx="360" cy="150" r="3" />
    </svg>
  );
}
