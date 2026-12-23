import React from 'react';

const PATHS = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  diagonal: 'M5 19 19 5M6 5h13v13',
  down: 'M12 3v18m-7-7 7 7 7-7',
  right: 'm9 6 6 6-6 6',
  left: 'm15 6-6 6 6 6',
  menu: 'M3 8h18M3 16h18',
  close: 'M5 5l14 14m0-14L5 19',
  shuffle: 'M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1.5 4-3m6-7.5C16 6.5 17 6 18 6h3m-3-3 3 3-3 3',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  search: 'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  list: 'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
  home: 'm3 10 9-7 9 7v11h-7v-7h-4v7H3Z',
  book: 'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
  calendar: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
  moment: 'M21 11a9 8 0 1 0-16 5l-1 5 5-2.5a9 8 0 0 0 12-7.5Z',
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 7 0 0 1 16 0',
  envelope: 'M2 5h20v14H2zM2 5l10 8L22 5',
  rss: 'M4 4c9 0 16 7 16 16M4 10c6 0 10 4 10 10M6 19a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
  code: 'm7 6-5 6 5 6m10-12 5 6-5 6m-3-15-4 18',
  layers: 'm2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  spark: 'M10 3c0 5-3 9-8 9 5 0 8 4 8 9 0-5 3-9 8-9-5 0-8-4-8-9ZM19 2v6m-3-3h6',
  phone: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2Zm4 17h2',
  desktop: 'M2 4h20v13H2ZM12 17v4M8 21h8',
  heart: 'M12 21 3.2 12.3C-2 6.4 6.6-1.1 12 6c5.4-7.1 14 .4 8.8 6.3Z',
  compare: 'M3 4h18v16H3zM12 4v16',
  check: 'm4 12 5 5L20 6',
  pause: 'M8 5v14m8-14v14',
  play: 'm6 4 13 8-13 8Z',
};

interface IconProps {
  name: keyof typeof PATHS;
  className?: string;
}

export default function Icon({ name, className = 'w-5 h-5' }: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={PATHS[name]} />
    </svg>
  );
}
