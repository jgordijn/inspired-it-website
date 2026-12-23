import React from 'react';
import { useTheme } from './useTheme';

interface ThemeButtonProps {
  className?: string;
}

export default function ThemeButton({ className }: ThemeButtonProps) {
  const { isDark, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Use the light theme' : 'Use the dark theme'}
      className={className}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
      </svg>
    </button>
  );
}
