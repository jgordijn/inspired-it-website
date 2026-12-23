import React from 'react';
import { article, link } from './catalog';
import Icon from './Icon';
import Stories from './Stories';
import type { HomeProps } from './catalog';

export default function Arcade({ posts }: HomeProps) {
  function randomStory(): void {
    const post = posts[Math.floor(Math.random() * posts.length)];
    window.location.assign(article('arcade', post));
  }

  return (
    <>
      <section className="relative isolate max-w-[1740px] mx-auto border-b-4 border-[#54316a] overflow-hidden">
        <img src="/images/ada/arcade.webp" alt="" fetchPriority="high"
          className="absolute right-0 bottom-0 -z-10 w-full h-full object-cover object-[76%_center] hidden md:block [mask-image:linear-gradient(to_right,transparent_27%,black_61%)]" />
        <div className="ada-wrap pt-12 pb-6 md:py-[clamp(3.2rem,7.5vw,9rem)]">
          <div className="flex items-center gap-3 font-mono text-[#91f1da] text-sm font-bold uppercase tracking-[0.15em]">
            <svg viewBox="0 0 11 9" className="w-[18px] fill-current" aria-hidden="true">
              <path d="M1 0h3v1h1v1h1V1h1V0h3v1h1v3h-1v1H9v1H8v1H7v1H6v1H5V8H4V7H3V6H2V5H1V4H0V1h1z" />
            </svg>
            Player one
          </div>
          <h1 className="my-5 lg:my-7 [font-family:var(--display)] text-[clamp(2.2rem,9.5vw,3.8rem)] leading-[1.3] tracking-[-0.06em] md:text-[clamp(2.25rem,4.3vw,4.8rem)] [text-shadow:0_5px_#753b68]">
            Jeroen<br /><span className="text-[var(--accent)]">Gordijn</span>
          </h1>
          <p className="text-base lg:text-lg max-w-sm md:w-[37%] leading-relaxed">
            I build software, experiment with AI and sometimes make games with my son.
          </p>
          <div className="flex gap-5 lg:gap-8 items-center mt-8 flex-wrap md:max-lg:items-start md:max-lg:flex-col">
            <a href={link('arcade', 'blog')} className="ada-button">
              <svg aria-hidden="true" viewBox="0 0 9 11" fill="currentColor" className="h-3"><path d="M0 0h3v2h3v2h3v3H6v2H3v2H0z" /></svg>
              Start reading
            </a>
            <button type="button" className="ada-more" onClick={randomStory}><Icon name="shuffle" />Surprise me</button>
          </div>
        </div>
        <div className="md:hidden h-[77vw] bg-[url('/images/ada/arcade.webp')] bg-right-bottom bg-cover [mask-image:linear-gradient(transparent,black_16%)]" />
      </section>
      <section className="ada-wrap py-12 md:py-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="[font-family:var(--display)] text-sm sm:text-lg text-[#91f1da]">New posts</h2>
          <a className="ada-more font-mono" href={link('arcade', 'blog')}>View all <Icon name="arrow" /></a>
        </div>
        <Stories posts={posts.slice(0, 5)} id="arcade" />
      </section>
    </>
  );
}
