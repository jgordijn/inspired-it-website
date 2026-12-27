import React from 'react';
import { article, dateLabel, link, LADDER_SLUG, LADDER_UPDATE, LINKEDIN } from './catalog';
import Icon from './Icon';
import type { Edition, Story } from './catalog';

export const PORTRAIT = '/images/ada/jeroen.webp';

const PROJECTS = {
  ahold: {
    name: 'Ahold Delhaize',
    story: 'I build the Gambit advertising platform and help other developers use AI in their day-to-day work.',
  },
  dhl: {
    name: 'DHL Parcel',
    story: 'I helped design and build the Track & Trace system that tells people in the Netherlands where their parcel is.',
  },
  bol: {
    name: 'bol.com',
    story: 'I worked with the teams that keep product offers up to date. We designed and built a system that processes thousands of changes per second.',
  },
  port: {
    name: 'Port of Rotterdam',
    story: 'I helped build a platform that gives the organisations moving freight by rail a shared view of transport to the port.',
  },
};

// Link to the actual session in the local archive, without implying an endorsement.
const WORKSHOPS = [
  ['2026-06-02-ahold-delhaize-devai-day', 'Ahold Delhaize & Microsoft'],
  ['2026-06-10-qualogy', 'Qualogy'],
  ['2026-05-12-ilionx', 'ilionx'],
  ['2026-03-13-flock', 'Flock'],
];

export function Invitation({ id }: { id: Edition }) {
  return (
    <div className="flex items-center flex-wrap gap-x-7 gap-y-3 mt-7 sm:mt-8">
      <a className="ada-button" href={link(id, 'contact')}>Discuss a workshop <Icon name="arrow" className="w-[18px] h-[18px]" /></a>
      <a className="ada-more py-2" href={link(id, 'blog/' + LADDER_SLUG)}>The AI Coding Ladder</a>
    </div>
  );
}

export function Experience({ id }: { id: Edition }) {
  return (
    <section className="ada-wrap grid lg:grid-cols-[1fr_auto] items-center gap-y-4 gap-x-8 py-6 md:py-8 border-y border-[var(--rule)]">
      <div>
        <p className="text-sm mb-1.5 text-[var(--muted)]">My talk & workshop</p>
        <h2 className="ada-heading text-[clamp(1.37rem,2.1vw,1.8rem)]">
          <a className="hover:text-[var(--accent)]" href={link(id, 'events') + '#' + WORKSHOPS[0][0]}>Writing code is no longer your job</a>
        </h2>
      </div>
      <div>
        <p className="text-sm mb-1.5 text-[var(--muted)]">Presented at</p>
        <div className="grid grid-cols-[auto_1fr] sm:flex sm:flex-wrap gap-x-5 lg:gap-x-6 xl:gap-x-9">
          {WORKSHOPS.map(([slug, name]) => (
            <a key={slug} href={link(id, 'events') + '#' + slug}
              className="py-1 text-[15px] sm:text-base xl:text-lg font-semibold tracking-[-0.025em] hover:underline underline-offset-4 hover:text-[var(--accent)]">{name}</a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Writing({ id, posts, count = 3 }: { id: Edition; posts: Story[]; count?: number }) {
  return (
    <section className="ada-wrap py-12 md:py-20">
      <div className="flex items-baseline justify-between gap-4 mb-5 md:mb-8">
        <h2 className="ada-heading text-[clamp(1.7rem,3vw,2.7rem)]">Latest writing</h2>
        <a className="ada-more" href={link(id, 'blog')}>All articles <Icon name="arrow" className="w-4 h-4" /></a>
      </div>
      {posts.slice(0, count).map(post => (
        <a className="group grid sm:grid-cols-[8rem_1fr_auto] gap-y-2 gap-x-3 items-center py-6 md:py-7 border-t border-[var(--rule)]" key={post.slug} href={article(id, post)}>
          <time className="text-sm text-[var(--muted)]" dateTime={post.date}>{dateLabel(post.date)}</time>
          <h3 className="ada-heading text-[clamp(1.35rem,2vw,1.82rem)] group-hover:text-[var(--accent)]">{post.title}</h3>
          <Icon name="arrow" className="hidden sm:block h-5 w-5 transition-transform motion-safe:group-hover:translate-x-1" />
        </a>
      ))}
    </section>
  );
}

export function Profile({ id }: { id: Edition }) {
  return (
    <>
      <section className="grid gap-x-12 gap-y-6 sm:grid-cols-[1fr_30%] items-start mb-14">
        <div className="space-y-5 text-lg leading-relaxed">
          <p>I’m Jeroen Gordijn, a software architect and AI development advocate based in Hilversum. At Ahold Delhaize, I build software and help developers use AI in their daily work.</p>
          <p>I wrote <a className="underline underline-offset-4" href={link(id, 'blog/' + LADDER_SLUG)}>The AI Coding Ladder</a> to explain how much of a task a developer can give to AI. I’ve since <a className="underline underline-offset-4" href={link(id, 'blog/' + LADDER_UPDATE)}>revised the last step</a> after trying to manage a team of agents myself.</p>
          <p>I’ve worked as a software consultant since 2005. I studied Software Technology at Utrecht University and trained developers as a certified Lightbend trainer.</p>
          <a className="ada-more" href={link(id, 'events')}>Talks & workshops <Icon name="arrow" /></a>
        </div>
        <img className="w-full max-w-[250px] max-sm:w-[110px] max-sm:row-start-1 mix-blend-multiply" src={PORTRAIT}
          width="1254" height="1254" alt="An ink portrait of Jeroen Gordijn" />
      </section>
      <h2 className="ada-heading text-4xl mb-5" id="work">Selected work</h2>
      {(id === 'ladder' || id === 'route') && (
        <img className="w-full aspect-[3] object-cover mb-6" src="/images/ada/harbour.webp" width="1942" height="809"
          alt="A freight train arriving at a container terminal in Rotterdam" loading="lazy" />
      )}
      {Object.entries(PROJECTS).map(([key, project]) => (
        <section key={key} id={key} className="scroll-mt-12 grid sm:grid-cols-[32%_1fr] gap-3 py-7 border-t border-[var(--rule)]">
          <h3 className="ada-heading text-[26px]">{project.name}</h3>
          <div className="flex gap-5">
            <p className="text-lg leading-relaxed max-w-[60ch]">{project.story}</p>
            {key === 'dhl' && id === 'route' && (
              <img src="/images/ada/parcel.webp" className="hidden sm:block self-start w-28" alt="A cargo bike crossing a bridge" width="1254" height="1254" loading="lazy" />
            )}
          </div>
        </section>
      ))}
      <a className="ada-button mt-6" href={LINKEDIN}>Full profile on LinkedIn <Icon name="diagonal" /></a>
    </>
  );
}
