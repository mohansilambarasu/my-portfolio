// Small decorative pieces for the landing scene: gear, pixel heart, star, cube, asterisk.

export function Gear({ className = "" }) {
  // Blue gear that stands in for the "O" in PORTFOLIO.
  const teeth = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg className={`gear ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <g className="gear-spin">
        {teeth.map((a) => (
          <rect key={a} x="40" y="2" width="20" height="26" rx="4" fill="currentColor" transform={`rotate(${a} 50 50)`} />
        ))}
        <circle cx="50" cy="50" r="34" fill="currentColor" />
        <circle cx="50" cy="50" r="13" fill="var(--card)" />
      </g>
    </svg>
  );
}

export function PixelHeart({ className = "" }) {
  const px = "M2 0h2v1H2zM5 0h2v1H5zM1 1h3v1H1zM4 1h1v1H4zM5 1h3v1H5zM0 2h9v3H0zM1 5h7v1H1zM2 6h5v1H2zM3 7h3v1H3zM4 8h1v1H4z";
  return (
    <svg className={className} viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden="true">
      <path d={px} fill="#111" transform="translate(.35 .35)" opacity=".18" />
      <path d={px} fill="#F0322E" />
      <path d="M1 1h2v1H1zM1 2h1v1H1z" fill="#fff" opacity=".85" />
    </svg>
  );
}

export function PixelStar({ className = "", color = "#F5B800" }) {
  return (
    <svg className={className} viewBox="0 0 7 7" shapeRendering="crispEdges" aria-hidden="true">
      <path d="M3 0h1v2H3zM0 3h2v1H0zM5 3h2v1H5zM3 5h1v2H3zM2 2h3v3H2z" fill={color} />
    </svg>
  );
}

export function Cube({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3 4 9v14l12 6 12-6V9z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M4 9l12 6 12-6M16 15v14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M9 18h2v2H9zM21 20h2v2h-2zM14 8h2v2h-2z" fill="currentColor" />
    </svg>
  );
}
