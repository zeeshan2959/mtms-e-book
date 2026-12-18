import React from 'react';

interface Logo4DProps {
  className?: string;
  color?: string;
  size?: number;
}

/**
 * Geometric "4D" monogram faithful to the 4D Engineering monograph cover & spreads.
 */
export const Logo4D: React.FC<Logo4DProps> = ({
  className = '',
  color = 'currentColor',
  size = 48,
}) => {
  const height = Math.round(size * 0.56);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 120 66"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="4D Logo"
    >
      {/* Stylized "4" */}
      <path
        d="M36 6L8 44H36V58H48V44H56V33H48V6H36ZM36 22V33H24.5L36 22Z"
        fill={color}
      />
      {/* Stylized open-spine "D" */}
      <path
        d="M64 8H84C100.569 8 112 18.8 112 33C112 47.2 100.569 58 84 58H64V46H83.5C93.2 46 99.5 40.5 99.5 33C99.5 25.5 93.2 20 83.5 20H64V8Z"
        fill={color}
      />
      {/* Inner vertical accent bar on D */}
      <rect x="64" y="24" width="11" height="18" fill={color} opacity="0.92" />
    </svg>
  );
};
