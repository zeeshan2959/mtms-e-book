import React from 'react';

/**
 * Diagonal fading wireframe/lattice mesh overlay for the front cover (Screenshot 1).
 */
export const CoverMeshArtwork: React.FC = () => {
  const rows = 14;
  const cols = 12;
  const lines: React.ReactNode[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = 18 + c * 24 + (r % 2 === 0 ? 0 : 12);
      const y = 16 + r * 22;
      const distFactor = Math.max(0.06, 1 - (c / cols) * 0.65 - Math.abs(r - 6) * 0.05);
      lines.push(
        <g key={`n-${r}-${c}`} opacity={distFactor * 0.42}>
          <path
            d={`M ${x} ${y} L ${x + 12} ${y + 22} L ${x - 12} ${y + 22} Z`}
            fill="none"
            stroke="#dbe7ff"
            strokeWidth="0.7"
          />
          <circle cx={x} cy={y} r="0.9" fill="#ffffff" />
        </g>
      );
    }
  }

  return (
    <svg
      viewBox="0 0 340 340"
      className="cover-mesh-svg"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="meshFade" cx="35%" cy="45%" r="65%">
          <stop offset="0%" stopColor="white" stopOpacity="0.95" />
          <stop offset="65%" stopColor="white" stopOpacity="0.45" />
          <stop offset="100%" stopColor="white" stopOpacity="0.05" />
        </radialGradient>
        <mask id="meshMask">
          <rect width="340" height="340" fill="url(#meshFade)" />
        </mask>
      </defs>
      <g mask="url(#meshMask)">{lines}</g>
    </svg>
  );
};

/**
 * Full-bleed dark parametric 3D rib sculpture inspired by Screenshot 3.
 */
export const ParametricRibArtwork: React.FC = () => {
  const ribs = Array.from({ length: 18 }, (_, i) => {
    const t = i / 17;
    const x1 = 42 + Math.sin(t * Math.PI * 1.1) * 58;
    const y1 = 55 + t * 235;
    const cx1 = 175 + Math.cos(t * Math.PI * 1.5) * 95;
    const cy1 = 40 + t * 185;
    const cx2 = 240 - Math.sin(t * Math.PI * 1.2) * 80;
    const cy2 = 160 + t * 140;
    const x2 = 292 - Math.cos(t * Math.PI) * 52;
    const y2 = 95 + t * 190;
    const opacity = 0.28 + Math.sin(t * Math.PI) * 0.68;

    return (
      <g key={i} opacity={opacity}>
        <path
          d={`M ${x1} ${y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x2} ${y2}`}
          fill="none"
          stroke="url(#ribBlue)"
          strokeWidth={1.6 + Math.sin(t * Math.PI) * 2.2}
          strokeLinecap="round"
        />
        <path
          d={`M ${x1 + 10} ${y1 - 8} C ${cx1 - 24} ${cy1 + 26}, ${cx2 + 16} ${cy2 - 22}, ${x2 - 14} ${y2 + 10}`}
          fill="none"
          stroke="#60a5fa"
          strokeWidth="0.65"
          strokeDasharray="3 5"
          opacity="0.55"
        />
      </g>
    );
  });

  return (
    <svg
      viewBox="0 0 360 360"
      className="w-full h-full rib-artwork-svg"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="obsidianGlow" cx="46%" cy="50%" r="58%">
          <stop offset="0%" stopColor="#1e40af" stopOpacity="0.45" />
          <stop offset="52%" stopColor="#0f172a" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#06080d" stopOpacity="1" />
        </radialGradient>
        <linearGradient id="ribBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="48%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="360" height="360" fill="#070a11" />
      <rect width="360" height="360" fill="url(#obsidianGlow)" />
      {/* Subtle coordinate rings */}
      <ellipse
        cx="180"
        cy="180"
        rx="132"
        ry="76"
        transform="rotate(-24 180 180)"
        fill="none"
        stroke="rgba(96, 165, 250, 0.16)"
        strokeWidth="0.9"
      />
      <ellipse
        cx="180"
        cy="180"
        rx="110"
        ry="54"
        transform="rotate(18 180 180)"
        fill="none"
        stroke="rgba(147, 197, 253, 0.14)"
        strokeWidth="0.7"
      />
      <g filter="url(#softGlow)" className="rib-breathe">
        {ribs}
      </g>
      {/* Technical caption metadata */}
      <text
        x="24"
        y="336"
        fill="rgba(148, 163, 184, 0.65)"
        fontSize="8"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.4"
      >
        FIG 02.A // PARAMETRIC LATTICE TOPOLOGY · MESH DENSITY 18.4K
      </text>
    </svg>
  );
};

/**
 * Aerospace / Turbine CAD technical render inspired by Screenshot 4 left page.
 */
export const AerospacePrototypeArtwork: React.FC = () => {
  return (
    <svg
      viewBox="0 0 360 360"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wingMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d8dee9" />
          <stop offset="55%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="cobaltAccent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b66d4" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <radialGradient id="studioShadow" cx="50%" cy="62%" r="42%">
          <stop offset="0%" stopColor="rgba(15, 23, 42, 0.22)" />
          <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
        </radialGradient>
      </defs>

      {/* Studio backdrop */}
      <rect width="360" height="360" fill="#efede6" />
      {/* Isometric grid lines */}
      <g stroke="rgba(45, 72, 145, 0.08)" strokeWidth="0.7">
        <line x1="0" y1="90" x2="360" y2="90" />
        <line x1="0" y1="180" x2="360" y2="180" />
        <line x1="0" y1="270" x2="360" y2="270" />
        <line x1="90" y1="0" x2="90" y2="360" />
        <line x1="180" y1="0" x2="180" y2="360" />
        <line x1="270" y1="0" x2="270" y2="360" />
      </g>

      {/* Soft floor shadow */}
      <ellipse cx="180" cy="240" rx="125" ry="48" fill="url(#studioShadow)" />

      {/* Swept aerodynamic CAD airframe */}
      <g transform="translate(180, 165) rotate(-14)">
        {/* Main wing span */}
        <path
          d="M -118 22 L -18 -34 L 18 -34 L 118 22 L 96 34 L 16 4 L -16 4 L -96 34 Z"
          fill="url(#wingMetal)"
          stroke="#334155"
          strokeWidth="0.9"
        />
        {/* Cobalt composite structural spars */}
        <path
          d="M -86 18 L -14 -22 L 14 -22 L 86 18"
          fill="none"
          stroke="#27469B"
          strokeWidth="2.2"
          strokeDasharray="6 3"
        />
        {/* Central fuselage shell */}
        <path
          d="M 0 -76 C 14 -45 20 -10 16 44 L 0 64 L -16 44 C -20 -10 -14 -45 0 -76 Z"
          fill="#f8fafc"
          stroke="#475569"
          strokeWidth="1.1"
        />
        <path
          d="M 0 -76 C 6 -45 8 -10 6 44 L 0 64"
          fill="none"
          stroke="#27469B"
          strokeWidth="1.2"
          opacity="0.7"
        />
        {/* Turbine / rotor intake ring */}
        <ellipse
          cx="0"
          cy="-22"
          rx="28"
          ry="10"
          fill="none"
          stroke="url(#cobaltAccent)"
          strokeWidth="2.5"
        />
        {/* Tail fins */}
        <path
          d="M -12 36 L -44 58 L -34 65 L -8 50 Z"
          fill="url(#cobaltAccent)"
          opacity="0.9"
        />
        <path
          d="M 12 36 L 44 58 L 34 65 L 8 50 Z"
          fill="url(#cobaltAccent)"
          opacity="0.9"
        />
      </g>

      {/* Dark inset detail frame (like Screenshot 4 middle inset) */}
      <g transform="translate(198, 224)">
        <rect
          width="116"
          height="84"
          rx="2"
          fill="#11151f"
          stroke="rgba(39, 70, 155, 0.35)"
          strokeWidth="1"
        />
        <path
          d="M 14 66 C 32 32, 68 20, 102 36"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="1.8"
        />
        <path
          d="M 18 72 C 42 46, 72 34, 104 52"
          fill="none"
          stroke="#93c5fd"
          strokeWidth="0.9"
          opacity="0.7"
        />
        <circle cx="62" cy="34" r="14" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="0.8" />
        <text
          x="10"
          y="16"
          fill="rgba(226, 232, 240, 0.78)"
          fontSize="6.5"
          fontFamily="JetBrains Mono, monospace"
        >
          CAD // SECTION A-04
        </text>
      </g>

      {/* Dimension callout lines */}
      <g stroke="#64748b" strokeWidth="0.6" opacity="0.75">
        <line x1="42" y1="68" x2="112" y2="68" />
        <line x1="42" y1="64" x2="42" y2="72" />
        <line x1="112" y1="64" x2="112" y2="72" />
      </g>
      <text
        x="42"
        y="60"
        fill="#475569"
        fontSize="7"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1"
      >
        SPAN 1,420 MM · TOL ±0.02
      </text>
    </svg>
  );
};

/**
 * Corner fading triangular lattice pattern for white editorial pages (Screenshot 4).
 */
export const CornerLatticeMesh: React.FC<{ variant?: 'top-left' | 'top-right' }> = ({
  variant = 'top-left',
}) => {
  const triangles: React.ReactNode[] = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const x = c * 22 + (r % 2 === 0 ? 0 : 11);
      const y = r * 19;
      const dist = Math.hypot(c, r);
      const op = Math.max(0, 0.34 - dist * 0.042);
      if (op <= 0.01) continue;
      triangles.push(
        <path
          key={`${r}-${c}`}
          d={`M ${x} ${y} L ${x + 11} ${y + 19} L ${x - 11} ${y + 19} Z`}
          fill="none"
          stroke="#7b879e"
          strokeWidth="0.65"
          opacity={op}
        />
      );
    }
  }

  return (
    <svg
      viewBox="0 0 180 160"
      className={`corner-lattice ${variant === 'top-right' ? 'is-right' : 'is-left'}`}
      aria-hidden="true"
    >
      {triangles}
    </svg>
  );
};

/**
 * Structural FEA Blueprint Visual for Spread 4 left page.
 */
export const StructuralBlueprintArtwork: React.FC = () => {
  return (
    <svg
      viewBox="0 0 360 360"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id="bpSmall" width="18" height="18" patternUnits="userSpaceOnUse">
          <path
            d="M 18 0 L 0 0 0 18"
            fill="none"
            stroke="rgba(45, 212, 191, 0.1)"
            strokeWidth="0.6"
          />
        </pattern>
        <pattern id="bpLarge" width="72" height="72" patternUnits="userSpaceOnUse">
          <rect width="72" height="72" fill="url(#bpSmall)" />
          <path
            d="M 72 0 L 0 0 0 72"
            fill="none"
            stroke="rgba(45, 212, 191, 0.22)"
            strokeWidth="0.9"
          />
        </pattern>
      </defs>

      <rect width="360" height="360" fill="#091622" />
      <rect width="360" height="360" fill="url(#bpLarge)" />

      {/* Concentric engineering target & structural ring */}
      <g transform="translate(180, 174)">
        <circle r="112" fill="none" stroke="rgba(96, 165, 250, 0.28)" strokeWidth="1" strokeDasharray="4 4" />
        <circle r="86" fill="none" stroke="#2dd4bf" strokeWidth="1.4" opacity="0.7" />
        <circle r="54" fill="rgba(45, 212, 191, 0.08)" stroke="#38bdf8" strokeWidth="1.2" />
        <circle r="22" fill="none" stroke="#e2e8f0" strokeWidth="1" />

        {/* Cross-section truss geometry */}
        <polygon
          points="0,-86 74,-43 74,43 0,86 -74,43 -74,-43"
          fill="none"
          stroke="rgba(147, 197, 253, 0.5)"
          strokeWidth="1"
        />
        <line x1="-128" y1="0" x2="128" y2="0" stroke="rgba(226, 232, 240, 0.35)" strokeWidth="0.7" />
        <line x1="0" y1="-128" x2="0" y2="128" stroke="rgba(226, 232, 240, 0.35)" strokeWidth="0.7" />

        {/* Nodes */}
        {[0, 60, 120, 180, 240, 300].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x = Math.sin(rad) * 86;
          const y = -Math.cos(rad) * 86;
          return <circle key={deg} cx={x} cy={y} r="3.2" fill="#2dd4bf" />;
        })}
      </g>

      {/* Callout tags */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#99f6e4">
        <text x="26" y="34" letterSpacing="1.2">FEA // HARMONIC ANALYSIS</text>
        <text x="26" y="328" fill="rgba(148, 163, 184, 0.8)" letterSpacing="1">
          LOAD FACTOR 4.8x · DEFLECTION 0.002 MM
        </text>
      </g>
    </svg>
  );
};
