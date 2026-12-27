import React from 'react';
import { link, PROOF_SLUG } from './catalog';
import { Experience, Invitation, Writing } from './Editorial';
import Icon from './Icon';
import { Signature } from './Identity';
import type { HomeProps } from './catalog';

export function Statement({ posts }: HomeProps) {
  return (
    <>
      <section className="ada-wrap sm:text-center pt-12 pb-12 md:pt-16 md:pb-20 xl:pt-20 xl:pb-24">
        <h1 className="text-[clamp(1.7rem,9.75vw,6.6rem)] leading-[1.03] tracking-[-0.066em] font-[610]">
          AI wrote the code.<br />
          Now prove <span className="text-[var(--signature)]"><Signature /></span> works.
        </h1>
        <p className="intro mt-7 md:mt-10 max-w-[31em] sm:mx-auto sm:[text-wrap:balance]">
          I’m <strong className="font-semibold text-[var(--ink)]">Jeroen Gordijn</strong>, a software consultant since 2005 and AI development advocate at Ahold Delhaize. I teach teams how to verify the software AI builds.
        </p>
        <div className="flex sm:justify-center">
          <Invitation id="signature" />
        </div>
      </section>
      <Experience id="signature" />
      <Writing id="signature" posts={posts} />
    </>
  );
}

const SERVICES = [
  {
    name: 'AI workshops',
    detail: 'Describe a feature with OpenSpec, then get an AI agent to build it and show it works.',
    action: 'Workshop at Ahold Delhaize & Microsoft', href: link('practice', 'events') + '#2026-06-02-ahold-delhaize-devai-day',
  },
  {
    name: 'Working with your team',
    detail: 'We set up tests and reviews so an AI agent can catch its own mistakes.',
    action: 'Read how I check the result', href: link('practice', 'blog/' + PROOF_SLUG),
  },
  {
    name: 'Speaking',
    detail: 'My talk “Writing code is no longer your job” explores what developers do when AI writes the code.',
    action: 'See past talks', href: link('practice', 'events'),
  },
];

export function Practice({ posts }: HomeProps) {
  return (
    <>
      <section className="ada-wrap grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 xl:gap-24 items-start py-10 md:py-16 xl:py-20">
        <div>
          <p className="mb-5 text-[16px] tracking-tight font-semibold">Jeroen Gordijn</p>
          <h1 className="text-[clamp(2rem,10vw,4.35rem)] lg:text-[min(5.2vw,4.4rem)] tracking-[-0.058em] font-[580] leading-[1.05]">
            I teach teams<br />to build software<br /><span className="relative whitespace-nowrap">with AI
              <svg aria-hidden="true" className="absolute -bottom-[0.09em] left-0 w-full fill-[var(--signature)]" viewBox="0 0 220 16">
                <path d="M1 12C35 2 157-5 216 5q9 2 0 3C129 4 52 11 6 16q-8 0-5-4Z" />
              </svg>
            </span>.
          </h1>
          <p className="intro mt-8 max-w-[25em]">I’ve worked as a software consultant since 2005. I wrote The AI Coding Ladder and help developers at Ahold Delhaize put AI to work.</p>
          <Invitation id="practice" />
        </div>
        <div>
          <h2 className="sr-only">How we can work together</h2>
          {SERVICES.map(({ name, detail, action, href }) => (
            <section key={name} className="border-t first-of-type:border-t-0 py-6 first-of-type:pt-0 last:pb-0 border-[var(--rule)]">
              <h3 className="ada-heading text-[clamp(1.55rem,2.25vw,1.96rem)]">{name}</h3>
              <p className="text-[17px] mt-2 leading-normal max-w-[43ch] text-[var(--muted)]">{detail}</p>
              <a className="ada-more text-[var(--accent)] mt-3" href={href}>{action} <Icon name="arrow" className="w-4 h-4 shrink-0" /></a>
            </section>
          ))}
        </div>
      </section>
      <div className="bg-[var(--panel)]"><Writing id="practice" posts={posts} /></div>
    </>
  );
}
