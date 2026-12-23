import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { DESIGNS } from './registry';

interface SwitcherProps {
  activeId: string;
  /** Path below the variant root, so that the reader stays on the same page after a switch. */
  subPath: string;
}

/** Review control. It is not a part of any design. */
export default function Switcher({ activeId, subPath }: SwitcherProps) {
  // The gallery shows each home page in a frame. The control is not useful there.
  const [isFramed, setIsFramed] = useState(false);
  useEffect(() => setIsFramed(window.self !== window.top), []);

  const index = DESIGNS.findIndex((design) => design.id === activeId);
  const previous = DESIGNS[(index + DESIGNS.length - 1) % DESIGNS.length];
  const next = DESIGNS[(index + 1) % DESIGNS.length];
  const button = 'flex h-11 items-center rounded-full px-4 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white';

  if (isFramed) return null;

  return (
    <nav
      data-switcher
      aria-label="Varianten"
      className="fixed bottom-4 left-1/2 z-[100] flex -translate-x-1/2 items-center whitespace-nowrap rounded-full bg-black/85 px-1 font-sans text-sm text-white shadow-lg"
    >
      <Link className={button} href={`/design/${previous.id}/${subPath}`} aria-label={`Vorige variant: ${previous.name}`}>←</Link>
      <Link className={button} href="/design/">{index + 1}/{DESIGNS.length} {DESIGNS[index].name}</Link>
      <Link className={button} href={`/design/${next.id}/${subPath}`} aria-label={`Volgende variant: ${next.name}`}>→</Link>
    </nav>
  );
}
