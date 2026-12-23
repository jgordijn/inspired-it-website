import React from 'react';
import { link, numberLabel } from './catalog';
import Icon from './Icon';
import Stories, { SectionTitle } from './Stories';
import type { HomeProps } from './catalog';

const PROJECTS = [
  { title: 'Ahold Delhaize', focus: 'AI in development', work: 'I build the Gambit ad platform and help developers apply AI tools in their daily work.' },
  { title: 'DHL Parcel', focus: 'Track & Trace', work: 'I designed and developed the Dutch Track & Trace system and co-led the backend guild.' },
  { title: 'bol.com', focus: 'Event-driven architecture', work: 'I helped teams process thousands of offer changes per second with an event-driven architecture.' },
  { title: 'Port of Rotterdam', focus: 'Rail logistics', work: 'I worked on a platform that brings railway transport partners together in one view.' },
];

function Print() {
  return (
    <svg viewBox="0 0 480 480" fill="none" stroke="currentColor" aria-hidden="true" className="w-full h-auto">
      {Array.from({ length: 28 }, (_, i) => (
        <rect key={i} x={55 + i * 4.65} y={55 + i * 4.65} width={370 - i * 9.3} height={370 - i * 9.3}
          rx={8 + i / 2} strokeWidth={5.2} transform={`rotate(${i * 3.55 - 8} 240 240)`} />
      ))}
      <path d="M206 274l67-67m-65 0h65v65" strokeWidth="15" />
    </svg>
  );
}

export function Projects() {
  return (
    <div className="border-t-2 border-current">
      {PROJECTS.map(({ title, focus, work }, index) => (
        <details key={title} className="group border-b border-[var(--rule)]">
          <summary className="list-none flex items-center cursor-pointer gap-4 md:gap-9 py-6 [&::-webkit-details-marker]:hidden hover:text-[var(--accent)]">
            <span className="font-mono text-sm">{numberLabel(index)}</span>
            <span className="flex-1 text-[23px] md:text-[34px] font-bold tracking-[-0.045em] leading-none">{title}</span>
            <span className="hidden sm:block text-[var(--muted)] text-base">{focus}</span>
            <span aria-hidden="true" className="text-[32px] leading-none group-open:rotate-45 motion-safe:transition-transform">+</span>
          </summary>
          <p className="pb-7 pl-8 md:pl-[53px] text-lg max-w-2xl">{work}</p>
        </details>
      ))}
    </div>
  );
}

export default function Poster({ posts }: HomeProps) {
  return (
    <>
      <section className="bg-[var(--red)]">
        <div className="ada-wrap pt-9 pb-8 md:pt-12 md:pb-10">
          <div className="flex items-center justify-between relative max-md:max-w-[480px] max-md:mx-auto">
            <h1 className="ada-heading text-[clamp(3.5rem,17vw,4.7rem)] md:text-[clamp(5rem,15.4vw,14.4rem)] leading-[0.96] tracking-[-0.055em]">Jeroen<br />Gordijn</h1>
            <div className="w-[36%] sm:w-[31%] md:w-[40%] -mr-[2%]"><Print /></div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-4 items-end justify-between mt-8 md:mt-12 pt-5 border-t-2 border-current">
            <p className="text-[clamp(1.3rem,2.1vw,2rem)] leading-[1.1] font-bold tracking-[-0.04em]">
              Software architect.<br />AI development advocate.
            </p>
            <p className="text-sm md:text-base font-medium max-w-[25em]">I’ve worked on software teams since 2005. I design systems, build them and teach others what I learn.</p>
            <a href="#work" className="flex gap-4 items-center font-bold uppercase text-sm hover:underline underline-offset-4">Selected work <Icon name="down" /></a>
          </div>
        </div>
      </section>
      <section className="ada-wrap py-12 md:py-16" id="work">
        <h2 className="ada-micro mb-5">01 / Selected work</h2>
        <Projects />
        <a href={link('poster', 'about')} className="ada-more mt-6">About me <Icon name="diagonal" /></a>
      </section>
      <section className="ada-wrap pb-16">
        <SectionTitle id="poster" title="02 / Writing" />
        <Stories id="poster" posts={posts.slice(0, 3)} />
      </section>
    </>
  );
}
