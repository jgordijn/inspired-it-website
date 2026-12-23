import React from 'react';

interface LogoMarkProps {
  className?: string;
  /** Class for the square dot of the "i", so a variant can give it its accent colour. */
  dotClassName?: string;
  title?: string;
}

/**
 * The Inspired IT mark, redrawn on clean coordinates.
 * `public/logo.svg` is an automatic trace: its edges are not straight, and that shows at a large size.
 */
export default function LogoMark({ className, dotClassName, title }: LogoMarkProps) {
  return (
    <svg
      viewBox="329 299 383 426"
      className={className}
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path className={dotClassName} d="M398.6 299h71v71h-71z" />
      <path d="M493.2 299H712l-71.2 71H589v355l-71-71V370h-24.8z" />
      <path d="M398.6 394h71v236h-71z" />
      <path d="M398.6 654h71v71H329z" />
    </svg>
  );
}
