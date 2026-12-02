const connections = [
  "M52 151 L137 109 L206 165 L284 86 L362 132",
  "M52 151 L120 245 L238 254 L338 230 L362 132",
  "M137 109 L120 245 L206 165 L238 254",
  "M206 165 L338 230",
  "M85 60 L137 109",
  "M52 151 L85 60",
  "M284 86 L376 63",
];

const nodes = [
  { x: 52, y: 151 },
  { x: 85, y: 60 },
  { x: 120, y: 245 },
  { x: 137, y: 109, accent: true },
  { x: 206, y: 165, accent: true },
  { x: 238, y: 254 },
  { x: 284, y: 86 },
  { x: 338, y: 230, accent: true },
  { x: 362, y: 132 },
  { x: 376, y: 63 },
];

export default function HeroNetwork() {
  return (
    <svg className="hero-network" viewBox="0 0 420 320" aria-hidden="true" focusable="false">
      <g className="hero-network-lines">
        {connections.map((connection) => <path d={connection} key={connection} />)}
        <path className="hero-network-line-pulse" d="M137 109 L284 86 L338 230" />
      </g>
      <g className="hero-network-signals">
        <path className="hero-network-signal signal-one" d="M52 151 L137 109 L206 165 L284 86" pathLength="100" />
        <path className="hero-network-signal signal-two" d="M120 245 L238 254 L338 230 L362 132" pathLength="100" />
        <path className="hero-network-signal signal-three" d="M85 60 L137 109 L120 245" pathLength="100" />
      </g>
      <g className="hero-network-nodes">
        {nodes.map(({ x, y, accent }) => (
          <circle className={accent ? "hero-network-node is-accent" : "hero-network-node"} cx={x} cy={y} r={accent ? 3.5 : 2.5} key={`${x}-${y}`} />
        ))}
        <circle className="hero-network-ring" cx="206" cy="165" r="9" />
      </g>
    </svg>
  );
}
