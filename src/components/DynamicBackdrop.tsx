import React, { useEffect, useState } from 'react';
import { PatternKind, SpreadTheme } from '../types/book';

interface DynamicBackdropProps {
  theme: SpreadTheme;
  patternEnabled: boolean;
}

const PATTERN_TYPES: PatternKind[] = [
  'isometric-lattice',
  'editorial-dots',
  'parametric-waves',
  'triangular-truss',
  'blueprint-grid',
  'radial-compass',
];

export const DynamicBackdrop: React.FC<DynamicBackdropProps> = ({
  theme,
  patternEnabled,
}) => {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setPointer({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div
      className="backdrop-root"
      style={{ backgroundColor: theme.bgBase }}
      aria-hidden="true"
    >
      {/* Animated ambient gradient wash */}
      <div
        className="backdrop-gradient"
        style={{ backgroundImage: theme.bgGradient }}
      />

      {/* Subtle architectural vignette and studio desk grain */}
      <div className="backdrop-vignette" />

      {/* Morphing geometric pattern layers — cross-faded with scale & rotation */}
      {patternEnabled && (
        <div
          className="backdrop-patterns"
          style={{
            transform: `translate3d(${pointer.x * -14}px, ${pointer.y * -10}px, 0)`,
          }}
        >
          {PATTERN_TYPES.map((kind) => {
            const isActive = theme.pattern === kind;
            return (
              <div
                key={kind}
                className={`pattern-layer ${isActive ? 'is-active' : ''}`}
              >
                <PatternCanvas
                  kind={kind}
                  primary={theme.patternColor}
                  secondary={theme.patternSecondary}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* Ambient glow halo anchored behind the book */}
      <div
        className="backdrop-halo"
        style={{
          background: `radial-gradient(circle, ${theme.glowColor} 0%, transparent 68%)`,
        }}
      />
    </div>
  );
};

interface PatternCanvasProps {
  kind: PatternKind;
  primary: string;
  secondary: string;
}

const PatternCanvas: React.FC<PatternCanvasProps> = ({
  kind,
  primary,
  secondary,
}) => {
  const uid = `pat-${kind}`;

  if (kind === 'isometric-lattice') {
    return (
      <svg className="pattern-svg pattern-drift-slow" width="100%" height="100%">
        <defs>
          <pattern id={uid} width="80" height="69.28" patternUnits="userSpaceOnUse">
            <path
              d="M0 34.64 L40 0 L80 34.64 L40 69.28 Z"
              fill="none"
              stroke={primary}
              strokeWidth="0.9"
            />
            <path
              d="M40 0 L40 69.28 M0 34.64 L80 34.64"
              fill="none"
              stroke={secondary}
              strokeWidth="0.6"
            />
            <circle cx="40" cy="34.64" r="1.6" fill={primary} />
          </pattern>
        </defs>
        <rect width="120%" height="120%" x="-10%" y="-10%" fill={`url(#${uid})`} />
      </svg>
    );
  }

  if (kind === 'editorial-dots') {
    return (
      <svg className="pattern-svg pattern-drift-medium" width="100%" height="100%">
        <defs>
          <pattern id={uid} width="44" height="44" patternUnits="userSpaceOnUse">
            <circle cx="22" cy="22" r="1.5" fill={primary} />
            <circle cx="0" cy="0" r="0.9" fill={secondary} />
            <circle cx="44" cy="0" r="0.9" fill={secondary} />
            <circle cx="0" cy="44" r="0.9" fill={secondary} />
            <circle cx="44" cy="44" r="0.9" fill={secondary} />
            <path
              d="M22 14 V30 M14 22 H30"
              stroke={secondary}
              strokeWidth="0.55"
            />
          </pattern>
        </defs>
        <rect width="120%" height="120%" x="-10%" y="-10%" fill={`url(#${uid})`} />
      </svg>
    );
  }

  if (kind === 'parametric-waves') {
    return (
      <svg className="pattern-svg pattern-drift-wave" width="100%" height="100%">
        <defs>
          <pattern id={uid} width="120" height="60" patternUnits="userSpaceOnUse">
            <path
              d="M0 30 Q30 4 60 30 T120 30"
              fill="none"
              stroke={primary}
              strokeWidth="1.05"
            />
            <path
              d="M0 45 Q30 19 60 45 T120 45"
              fill="none"
              stroke={secondary}
              strokeWidth="0.75"
            />
            <path
              d="M0 15 Q30 -11 60 15 T120 15"
              fill="none"
              stroke={secondary}
              strokeWidth="0.6"
            />
            <circle cx="60" cy="30" r="1.6" fill={primary} />
          </pattern>
        </defs>
        <rect width="120%" height="120%" x="-10%" y="-10%" fill={`url(#${uid})`} />
      </svg>
    );
  }

  if (kind === 'triangular-truss') {
    return (
      <svg className="pattern-svg pattern-drift-slow" width="100%" height="100%">
        <defs>
          <pattern id={uid} width="72" height="62.35" patternUnits="userSpaceOnUse">
            <polygon
              points="36,0 72,62.35 0,62.35"
              fill="none"
              stroke={primary}
              strokeWidth="0.85"
            />
            <line
              x1="0"
              y1="0"
              x2="72"
              y2="0"
              stroke={secondary}
              strokeWidth="0.6"
            />
            <line
              x1="18"
              y1="31.17"
              x2="54"
              y2="31.17"
              stroke={secondary}
              strokeWidth="0.7"
            />
            <circle cx="36" cy="0" r="1.4" fill={primary} />
          </pattern>
        </defs>
        <rect width="120%" height="120%" x="-10%" y="-10%" fill={`url(#${uid})`} />
      </svg>
    );
  }

  if (kind === 'blueprint-grid') {
    return (
      <svg className="pattern-svg pattern-drift-medium" width="100%" height="100%">
        <defs>
          <pattern id={uid} width="96" height="96" patternUnits="userSpaceOnUse">
            <path
              d="M24 0 V96 M48 0 V96 M72 0 V96 M0 24 H96 M0 48 H96 M0 72 H96"
              stroke={secondary}
              strokeWidth="0.55"
            />
            <path
              d="M96 0 H0 V96"
              fill="none"
              stroke={primary}
              strokeWidth="1.05"
            />
            <circle cx="48" cy="48" r="10" fill="none" stroke={primary} strokeWidth="0.7" strokeDasharray="3 3" />
          </pattern>
        </defs>
        <rect width="120%" height="120%" x="-10%" y="-10%" fill={`url(#${uid})`} />
      </svg>
    );
  }

  return (
    <svg className="pattern-svg pattern-drift-slow" width="100%" height="100%">
      <defs>
        <pattern id={uid} width="120" height="120" patternUnits="userSpaceOnUse">
          <circle cx="60" cy="60" r="46" fill="none" stroke={secondary} strokeWidth="0.75" />
          <circle cx="60" cy="60" r="24" fill="none" stroke={primary} strokeWidth="0.85" strokeDasharray="4 4" />
          <line x1="60" y1="6" x2="60" y2="114" stroke={secondary} strokeWidth="0.55" />
          <line x1="6" y1="60" x2="114" y2="60" stroke={secondary} strokeWidth="0.55" />
          <circle cx="60" cy="60" r="2" fill={primary} />
        </pattern>
      </defs>
      <rect width="120%" height="120%" x="-10%" y="-10%" fill={`url(#${uid})`} />
    </svg>
  );
};
