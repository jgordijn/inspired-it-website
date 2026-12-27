import React from 'react';
import { isEdition, link } from './catalog';
import type { Concept, Original } from './catalog';

export function Mark({ id }: { id: Original }) {
  const stroke = { stroke: 'currentColor', strokeWidth: 3, fill: 'none' };
  const art = {
    polder: (
      <>
        <circle cx="24" cy="19" r="13" fill="#ec622c" />
        <path d="M1 30q8-11 20-9t25-3v20H1" fill="var(--paper)" />
        <path d="M2 32Q12 18 28 25T46 26M5 38q9-11 21-6t16 3M25 25q8-6 19-6" {...stroke} />
      </>
    ),
    signal: <path d="m3 32 9-16m-3 23L26 9M21 39 38 9M35 32l10-17" stroke="var(--accent)" strokeWidth="5" />,
    gazette: <path d="M21 3h6v42h-6zM3 21h42v6H3zM7 11l4-4 30 30-4 4zM7 37 37 7l4 4-30 30z" />,
    poster: <path d="M2 4h11v10H2zM2 17h11v27H2zM16 4h30v10H36v30H25V14h-9z" />,
    arcade: (
      <g shapeRendering="crispEdges">
        <path d="M7 4h34v4h4v28H31v4h7v4H10v-4h7v-4H3V8h4Z" fill="#ffb28a" />
        <path d="M8 9h32v22H8z" fill="#261141" />
        <path d="M16 14h4v5h-4zm12 0h4v5h-4zM16 22h4v3h8v-3h4v4h-4v2h-8v-2h-4z" fill="#89f0d7" />
      </g>
    ),
    library: <path d="M3 6h7v36H3zM13 11h7v31h-7zM23 7l7-2 12 35-7 2z" />,
    prism: (
      <>
        <path d="m2 32 22 12 22-12-22-12Z" fill="#171cb5" />
        <path d="m2 24 22 12 22-12-22-12Z" fill="#5b60ee" />
        <path d="m2 16 22 12 22-12L24 4Z" fill="#9495ff" />
        <circle cx="24" cy="16" r="5" fill="#ff732f" />
      </>
    ),
  };
  return <svg className="h-[1.4em] w-[1.4em] shrink-0" fill="currentColor" aria-hidden="true" viewBox="0 0 48 48">{art[id]}</svg>;
}

// The same two pen strokes sign the wordmark and the headline.
export function Signature() {
  return (
    <span className="relative inline-block w-[0.86em] leading-none align-baseline">
      <span className="sr-only">it</span>
      <svg aria-hidden="true" viewBox="0 0 100 104" className="absolute bottom-[-0.09em] left-0 w-full overflow-visible fill-current">
        <path d="M25 25c-6-4 3-17 10-17s5 10 0 15q-6 6-10 2ZM20 36c5-3 13-1 11 4C24 56 8 88 16 88c7 0 26-21 36-39l5 4c-9 16-31 45-46 45C-6 98 0 77 7 61c4-10 9-21 13-25Z" />
        <path d="M72 2c5-4 14-1 11 5C70 32 40 95 56 91c9-2 23-19 31-31q3-4 5 0c-6 16-24 40-40 41C17 103 58 22 72 2Z" />
        <path d="M40 31q2-4 8-4c17-1 40-4 51-3q5 1 1 4c-20 1-41 8-58 9q-8 0-2-6Z" />
      </svg>
    </span>
  );
}

const TYPE = {
  polder: 'ada-heading text-[27px] md:text-[31px]',
  signal: 'ada-heading text-[24px] md:text-[27px]',
  gazette: 'ada-heading text-3xl',
  arcade: "font-['Press_Start_2P'] text-sm md:text-base tracking-tight",
  poster: 'text-[25px] tracking-[-0.06em] font-black uppercase',
  library: 'text-[24px] tracking-[-0.06em] font-bold',
  prism: 'text-[26px] tracking-[-0.055em] font-extrabold',
};

export default function Identity({ id }: { id: Concept }) {
  if (isEdition(id)) {
    const print = id === 'ladder' || id === 'route';
    const ink = id === 'portrait' || id === 'column';
    return (
      <a aria-label="Inspired IT" href={link(id)}
        className={`inline-flex items-baseline shrink-0 text-[22px] min-[360px]:text-[26px] sm:text-[30px] leading-none tracking-[-0.064em] ${ink ? '[font-family:var(--display)] font-semibold pt-1' : 'font-[730]'}`}>
        {print && (
          <svg aria-hidden="true" viewBox="0 0 36 34" className="fill-current mr-[0.3em] self-center w-[1.13em]">
            <circle cx="6" cy="6" r="5.6" fill="var(--sun)" />
            <path d="M1 14h10v19H1zM14 1h22l-5 9h-5v23l-9-5V10h-3z" />
          </svg>
        )}
        Inspired{print ? ' IT' : <span className="ml-[0.18em] text-[var(--signature)]"><Signature /></span>}
      </a>
    );
  }
  return (
    <a className={`inline-flex shrink-0 items-center gap-2.5 ${TYPE[id]}`} href={link(id)}>
      {id === 'arcade' ? <span className="text-[23px]"><Mark id={id} /></span> : <Mark id={id} />}
      Inspired IT
    </a>
  );
}
