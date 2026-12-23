import React from 'react';
import { article, link } from './catalog';
import Icon from './Icon';
import { SectionTitle, StoryMeta } from './Stories';
import type { HomeProps } from './catalog';

const SERVICES = [
  { icon: 'layers', title: 'Software architecture', text: 'Design services around the work your business does. I stay with the team to build them.', section: 'about' },
  { icon: 'spark', title: 'AI adoption', text: 'Find the right tasks for coding agents and learn how to check the work they deliver.', section: 'blog' },
  { icon: 'code', title: 'Talks & workshops', text: 'Try a new workflow together, from writing the first specification to reviewing the result.', section: 'events' },
] as const;

export default function Prism({ posts }: HomeProps) {
  return (
    <>
      <section className="ada-wrap grid items-center md:grid-cols-[1.1fr_1fr] pt-12 pb-5 md:py-9 lg:py-12">
        <div className="relative z-[1] md:py-9">
          <div className="text-[var(--accent)] text-sm font-bold flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#ff7638]" /> Independent software consultant
          </div>
          <h1 className="text-[clamp(3rem,9.8vw,5rem)] md:text-[clamp(3.1rem,6.1vw,5.75rem)] font-[650] tracking-[-0.067em] mt-5 mb-6 leading-[1.02]">
            I help teams<br />build <span className="text-[var(--accent)]">better<br />software.</span>
          </h1>
          <p className="text-[var(--muted)] text-[17px] lg:text-[20px] leading-[1.55] max-w-[24em]">
            I’m Jeroen Gordijn. I work alongside developers to design systems and put AI to use in real projects.
          </p>
          <div className="flex flex-wrap gap-5 sm:gap-8 items-center mt-8">
            <a href={link('prism', 'contact')} className="ada-button">Let’s talk <Icon name="arrow" /></a>
            <a href={link('prism', 'about')} className="ada-more">My experience <Icon name="diagonal" className="w-4 h-4" /></a>
          </div>
        </div>
        <img src="/images/ada/prism.webp" width="1254" height="1254" alt="" fetchPriority="high"
          className="w-[85%] mx-auto mt-4 md:mt-0 md:w-full mix-blend-multiply" />
      </section>
      <section className="bg-[var(--panel)] py-12 md:py-16">
        <div className="ada-wrap grid gap-8 md:grid-cols-3">
          {SERVICES.map(({ section, title, icon, text }) => (
            <a key={title} className="group block" href={link('prism', section)}>
              <div className="flex justify-between items-center">
                <Icon name={icon} className="w-8 h-8 text-[var(--accent)]" />
                <Icon name="diagonal" className="w-5 h-5 text-[var(--muted)] group-hover:text-[var(--accent)]" />
              </div>
              <h2 className="mt-5 font-[650] text-[24px] lg:text-[28px] tracking-[-0.05em] leading-tight group-hover:text-[var(--accent)]">{title}</h2>
              <p className="mt-3 leading-relaxed text-[var(--muted)] max-w-sm">{text}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="ada-wrap py-16">
        <SectionTitle id="prism" title="From the blog" />
        <div className="grid gap-8 md:grid-cols-3">
          {posts.slice(0, 3).map(post => (
            <a className="py-5 border-t border-[var(--rule)] group" key={post.slug} href={article('prism', post)}>
              <StoryMeta post={post} />
              <h3 className="ada-heading text-[26px] mt-4 group-hover:text-[var(--accent)]">{post.title}</h3>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
