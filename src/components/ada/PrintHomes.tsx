import React from 'react';
import { link, LADDER_SLUG, PROOF_SLUG } from './catalog';
import { Experience, Writing } from './Editorial';
import Icon from './Icon';
import type { HomeProps } from './catalog';

export const PRINTS = {
  [LADDER_SLUG]: {
    src: '/images/ada/ladder.webp', alt: 'A figure climbing a red ladder over the Dutch coast',
    width: 2059, height: 764,
  },
  [PROOF_SLUG]: {
    src: '/images/ada/proof.webp', alt: 'A magnifying glass framing the sun over the sea',
    width: 1254, height: 1254,
  },
};

export function Ladder({ posts }: HomeProps) {
  return (
    <>
      <section className="ada-wrap">
        <div className="grid gap-6 md:grid-cols-[1.14fr_1fr] md:gap-9 pt-9 pb-8 md:pt-12 md:pb-11 items-center">
          <h1 className="text-[clamp(2.3rem,11.5vw,4.6rem)] md:text-[min(6.1vw,5.1rem)] font-[565] leading-[1.03] tracking-[-0.059em]">
            How much code<br />should AI write<span className="text-[var(--sun)]">?</span>
          </h1>
          <div>
            <p className="intro max-w-[25em]">I’m <strong className="font-semibold text-[var(--ink)]">Jeroen Gordijn</strong>, software consultant since 2005 and AI development advocate at Ahold Delhaize. I created <em>The AI Coding Ladder</em> to help teams decide what to delegate.</p>
            <a className="ada-button mt-5" href={link('ladder', 'events')}>Talks & workshops <Icon name="arrow" /></a>
          </div>
        </div>
        <a className="block group" href={link('ladder', 'blog/' + LADDER_SLUG)}>
          <div className="relative">
            <img className="w-full aspect-[1.8] sm:aspect-[2.95] object-cover object-[72%_46%]" {...PRINTS[LADDER_SLUG]} />
            <h2 className="hidden sm:block absolute left-[5%] top-[12%] font-[520] text-[clamp(2rem,4.2vw,3.8rem)] leading-[0.98] tracking-[-0.045em] [font-family:'Newsreader_Variable',Georgia,serif]">
              The AI<br /><em>Coding Ladder</em>
            </h2>
          </div>
          <div className="flex items-center justify-between gap-5 py-5 group-hover:text-[var(--accent)]">
            <p className="text-[15px] md:text-base"><strong className="block mb-1 sm:hidden">The AI Coding Ladder</strong>From a single line of code to a whole feature. What would you delegate?</p>
            <span className="ada-more shrink-0"><span className="hidden lg:inline">Read the article</span> <Icon name="arrow" /></span>
          </div>
        </a>
      </section>
      <Experience id="ladder" />
      <Writing id="ladder" posts={posts} />
    </>
  );
}

function SelectedReading() {
  return (
    <section>
      <h2 className="sr-only">Where to start</h2>
      <a className="block group" href={link('route', 'blog/' + PROOF_SLUG)}>
        <img className="w-full object-cover aspect-[1.68] md:aspect-[1.37] object-[50%_30%] md:object-[50%_43%]" {...PRINTS[PROOF_SLUG]} />
        <h3 className="mt-4 flex items-center justify-between gap-3 text-2xl font-[610] tracking-[-0.04em] group-hover:text-[var(--accent)]">
          Closing the Loop <Icon name="arrow" />
        </h3>
        <p className="mt-1 text-[var(--muted)] text-base">How I get an AI agent to test its work and show me the result.</p>
      </a>
      <a className="mt-5 py-4 border-t border-[var(--rule)] flex items-center justify-between font-semibold tracking-tight hover:text-[var(--accent)]" href={link('route', 'blog/' + LADDER_SLUG)}>
        The AI Coding Ladder <Icon name="arrow" />
      </a>
    </section>
  );
}

export function Route({ posts }: HomeProps) {
  return (
    <>
      <div className="ada-wrap grid items-center gap-8 md:grid-cols-[1fr_0.93fr] lg:gap-24 pt-7 md:pt-16 pb-10 md:pb-16">
        <section>
          <p className="font-semibold text-[15px] tracking-[-0.02em] mb-4 text-[var(--accent)]">Jeroen Gordijn <span className="text-[var(--muted)] font-normal whitespace-nowrap">· Consultant since 2005</span></p>
          <h1 className="text-[clamp(2.25rem,5.5vw,5rem)] leading-[1.045] tracking-[-0.058em] font-[585] text-balance">
            When AI writes the code, what’s your job<span className="text-[var(--sun)]">?</span>
          </h1>
          <p className="intro mt-6 max-w-[24em]">Decide what to build and ask for proof that it works. That’s what I teach software teams as an AI development advocate at Ahold Delhaize.</p>
          <a className="ada-button mt-7" href={link('route', 'events')}>My talks & workshops <Icon name="arrow" /></a>
        </section>
        <SelectedReading />
      </div>
      <Experience id="route" />
      <Writing id="route" posts={posts} />
    </>
  );
}
