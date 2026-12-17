/**
 * Lightweight animated brand graphic (inline SVG + CSS keyframes).
 * Chosen over video/Lottie so it costs ~2 KB, never blocks LCP and
 * respects prefers-reduced-motion.
 */
export function HeroGraphic() {
  const facets = [
    "M200 60 L260 120 L200 120Z",
    "M200 60 L140 120 L200 120Z",
    "M260 120 L320 120 L280 80Z",
    "M140 120 L80 120 L120 80Z",
    "M200 120 L260 120 L200 330Z",
    "M200 120 L140 120 L200 330Z",
    "M260 120 L320 120 L200 330Z",
    "M140 120 L80 120 L200 330Z",
  ];
  return (
    <svg className="hero-graphic" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hg-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a348d" />
          <stop offset="1" stopColor="#e9038a" />
        </linearGradient>
        <pattern id="hg-mesh" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="2.2" fill="#2a348d" opacity=".12" />
        </pattern>
      </defs>
      {/* sieve mesh disc */}
      <circle cx="200" cy="200" r="190" fill="url(#hg-mesh)" />
      <g className="hg-ring">
        <circle cx="200" cy="200" r="182" fill="none" stroke="url(#hg-grad)" strokeWidth="1.5" strokeDasharray="2 10" />
      </g>
      <g className="hg-ring hg-ring--rev">
        <circle cx="200" cy="200" r="160" fill="none" stroke="#e9038a" strokeOpacity=".35" strokeWidth="1" strokeDasharray="40 14" />
      </g>
      {/* faceted diamond, top-right accent */}
      <g transform="translate(250 -18) scale(.42)">
        <path d="M120 80 L280 80 L320 120 L200 330 L80 120Z" fill="none" stroke="url(#hg-grad)" strokeWidth="5" />
        {facets.map((d) => (
          <path key={d} className="hg-facet" d={d} fill="url(#hg-grad)" />
        ))}
      </g>
      <g fill="#e9038a">
        <path className="hg-sparkle" d="M60 70 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4Z" />
        <path className="hg-sparkle" d="M355 300 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3Z" />
        <path className="hg-sparkle" d="M40 330 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z" fill="#2a348d" />
      </g>
    </svg>
  );
}
