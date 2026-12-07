/** Abstract placeholder for the hero: an agent talking to tools and memory, sitting on the OS network stack.
 *  Pure SVG, coloured from the active GUI theme so it follows theme changes. Swap for a portrait any time. */
export default function HeroArt({ className = "" }: { className?: string }) {
  const ink = "var(--n-ink)";
  const stroke = { stroke: ink, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const label = { fill: ink, fontFamily: "var(--font-jetbrains), ui-monospace, monospace", fontWeight: 700, textAnchor: "middle" as const };

  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label="Abstract diagram: an agent connected to tools and memory, running on the OS network stack"
      className={className}
      style={{ display: "block", width: "100%", height: "auto" }}
    >
      <defs>
        <pattern id="hero-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill={ink} opacity="0.22" />
        </pattern>
      </defs>
      <rect width="400" height="400" fill="var(--n-card)" />
      <rect width="400" height="400" fill="url(#hero-dots)" />

      {/* edges */}
      <g {...stroke} fill="none">
        <path d="M200 178 L98 92" />
        <path d="M200 178 L302 92" />
        <path d="M98 92 L302 92" strokeDasharray="2 12" />
        <path d="M200 222 L200 300" />
        <path d="M120 200 L60 270 L130 300" strokeDasharray="2 12" />
        <path d="M280 200 L340 270 L270 300" strokeDasharray="2 12" />
      </g>

      {/* tools: circle */}
      <circle cx="104" cy="98" r="40" fill={ink} />
      <circle cx="98" cy="92" r="40" fill="var(--n-3)" {...stroke} />
      <text x="98" y="97" fontSize="15" {...label}>
        tools
      </text>

      {/* memory: square */}
      <rect x="268" y="58" width="76" height="76" fill={ink} />
      <rect x="262" y="52" width="76" height="76" fill="var(--n-4)" {...stroke} />
      <text x="300" y="95" fontSize="15" {...label}>
        memory
      </text>

      {/* agent: centre */}
      <rect x="140" y="168" width="136" height="64" fill={ink} />
      <rect x="132" y="160" width="136" height="64" fill="var(--n-1)" {...stroke} />
      <text x="200" y="199" fontSize="22" {...label}>
        agent
      </text>

      {/* os network stack */}
      <rect x="80" y="306" width="256" height="58" fill={ink} />
      <rect x="72" y="298" width="256" height="58" fill="var(--n-2)" {...stroke} />
      <text x="200" y="333" fontSize="17" {...label}>
        OS network stack
      </text>
    </svg>
  );
}
