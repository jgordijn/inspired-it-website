import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import type { Design } from './types';
import { DESIGNS } from './registry';

const PREVIEW_WIDTH = 1440;
const PREVIEW_HEIGHT = 900;
const SAMPLE_POST = 'blog/the-year-pull-requests-died/';

/** The real home page in a scaled frame, so that the overview is never out of date. */
function LivePreview({ design }: { design: Design }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / PREVIEW_WIDTH));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="relative aspect-[1440/900] overflow-hidden rounded-lg border border-neutral-300 bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800">
      <iframe
        src={`/design/${design.id}/`}
        title={`Voorbeeld van ${design.name}`}
        loading="lazy"
        tabIndex={-1}
        width={PREVIEW_WIDTH}
        height={PREVIEW_HEIGHT}
        className="pointer-events-none absolute left-0 top-0 max-w-none origin-top-left"
        style={{ transform: `scale(${scale})` }}
      />
      <Link href={`/design/${design.id}/`} aria-label={`Open ${design.name}`} className="absolute inset-0 rounded-lg focus-visible:outline focus-visible:outline-4 focus-visible:outline-blue-600" />
    </div>
  );
}

export default function Gallery() {
  return (
    <>
      <Head>
        <title>Ontwerpvarianten | Inspired IT</title>
        <meta name="robots" content="noindex" key="robots" />
      </Head>
      <div className="min-h-screen bg-white px-5 py-12 font-sans text-[17px] leading-relaxed text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 sm:px-10">
        <div className="mx-auto max-w-[1400px]">
          <h1 className="text-4xl font-bold tracking-tight">{DESIGNS.length} ontwerpen voor inspired-it.nl</h1>
          <p className="mt-3 max-w-[70ch] text-neutral-600 dark:text-neutral-400">
            Elke variant heeft een home, een bloglijst en alle artikelen, met je echte inhoud. Met de balk onderaan wissel je van variant en blijf je op dezelfde pagina.
          </p>
          <ol className="mt-12 grid gap-x-12 gap-y-16 lg:grid-cols-2">
            {DESIGNS.map((design, index) => (
              <li key={design.id}>
                <LivePreview design={design} />
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-bold">{index + 1}. {design.name}</h2>
                  <span className="flex" aria-hidden="true">
                    {design.swatches.map((colour) => <span key={colour} className="h-7 w-7 border border-black/10 dark:border-white/20" style={{ backgroundColor: colour }} />)}
                  </span>
                </div>
                <p className="mt-2">{design.idea}</p>
                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[16px]">
                  <dt className="font-semibold">Goed voor</dt><dd>{design.bestFor}</dd>
                  <dt className="font-semibold">Let op</dt><dd>{design.watchOut}</dd>
                  <dt className="font-semibold">Letters</dt><dd>{design.fonts}</dd>
                </dl>
                <p className="mt-4 flex gap-6 font-semibold text-blue-700 dark:text-blue-400">
                  <Link className="underline underline-offset-4" href={`/design/${design.id}/`}>Home</Link>
                  <Link className="underline underline-offset-4" href={`/design/${design.id}/blog/`}>Bloglijst</Link>
                  <Link className="underline underline-offset-4" href={`/design/${design.id}/${SAMPLE_POST}`}>Artikel</Link>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
