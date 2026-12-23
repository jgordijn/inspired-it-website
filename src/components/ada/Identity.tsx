import React from 'react';
import { link } from './catalog';
import type { Concept } from './catalog';

export function Mark({ id }: { id: Concept }) {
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
  return (
    <a className={`inline-flex shrink-0 items-center gap-2.5 ${TYPE[id]}`} href={link(id)}>
      {id === 'arcade' ? <span className="text-[23px]"><Mark id={id} /></span> : <Mark id={id} />}
      Inspired IT
    </a>
  );
}
