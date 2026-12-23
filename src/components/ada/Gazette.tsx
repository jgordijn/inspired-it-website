import React from 'react';
import { article, link, numberLabel } from './catalog';
import Icon from './Icon';
import Stories, { StoryMeta } from './Stories';
import type { HomeProps } from './catalog';

export default function Gazette({ posts }: HomeProps) {
  const [lead, ...others] = posts;
  const illustration = lead.slug === 'misalignment-at-openai' ? '/images/ada/gazette.webp' : null;
  return (
    <div className="ada-wrap">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)] py-8 lg:py-11">
        <article className="border-[var(--rule)] lg:border-r lg:pr-8">
          <a className="group block" href={article('gazette', lead)}>
            <div className="ada-micro text-[var(--accent)] flex gap-2 items-center mb-5">
              <span className="h-2 w-2 rounded-full bg-current" /> Lead story &nbsp; / &nbsp; {lead.tags.join(' & ')}
            </div>
            <h1 className="ada-heading text-[clamp(2.8rem,5.25vw,5.15rem)] tracking-[-0.036em] leading-[0.98] group-hover:text-[var(--accent)]">{lead.title}</h1>
            <div className={`mt-4 md:mt-6 grid items-center gap-6 ${illustration ? 'md:grid-cols-[1fr_1.7fr]' : ''}`}>
              <div className="flex flex-col gap-5">
                <p className="text-[22px] xl:text-[26px] leading-[1.28] tracking-[-0.015em] [font-family:var(--display)]">{lead.description}</p>
                <StoryMeta post={lead} />
                <span className="ada-more text-[var(--accent)] group-hover:underline">Read the story <Icon name="arrow" /></span>
              </div>
              {illustration && <img src={illustration} width="1536" height="1024" fetchPriority="high" alt="Two robots writing poetry together" className="w-full mix-blend-multiply md:aspect-[1.26] object-cover max-md:row-start-1" />}
            </div>
          </a>
        </article>
        <aside>
          <h2 className="ada-micro pb-3 border-b-2 border-current">Also in this edition</h2>
          {others.slice(0, 4).map((post, index) => (
            <a key={post.slug} href={article('gazette', post)} className="flex gap-4 py-5 last:pb-0 border-b last:border-b-0 border-[var(--rule)] group">
              <span className="text-2xl italic [font-family:var(--display)] text-[var(--accent)]">{numberLabel(index)}</span>
              <div>
                <h3 className="ada-heading text-[24px] lg:text-[27px] leading-[1.08] mb-2 group-hover:underline underline-offset-4">{post.title}</h3>
                <StoryMeta post={post} />
              </div>
            </a>
          ))}
        </aside>
      </div>
      <section className="border-y border-current py-6 flex items-center justify-between flex-wrap gap-5">
        <h2 className="ada-micro text-[var(--accent)]">From the author</h2>
        <p className="flex-1 min-w-[min(100%,360px)] [font-family:var(--display)] italic text-[21px] leading-snug">I’m Jeroen Gordijn, a software architect writing about AI, teams and the tools we use to build software.</p>
        <a className="ada-more" href={link('gazette', 'about')}>More about me <Icon name="arrow" /></a>
      </section>
      <section className="pt-12 pb-16">
        <div className="flex items-center justify-between mb-5">
          <h2 className="ada-heading text-4xl">The archive</h2>
          <a className="ada-more" href={link('gazette', 'blog')}>All articles <Icon name="arrow" /></a>
        </div>
        <Stories id="gazette" posts={others.slice(4, 8)} />
      </section>
    </div>
  );
}
