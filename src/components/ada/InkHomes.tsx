import React from 'react';
import { article, link, LADDER_SLUG, LADDER_UPDATE, PROOF_SLUG } from './catalog';
import { Experience, Invitation, PORTRAIT, Writing } from './Editorial';
import Icon from './Icon';
import type { HomeProps } from './catalog';

export function Portrait({ posts }: HomeProps) {
  return (
    <>
      <section className="ada-wrap grid items-center gap-y-6 gap-x-8 md:grid-cols-[1.43fr_1fr] py-7 pb-12 md:py-16 lg:py-20">
        <div>
          <h1 className="[font-family:var(--display)] text-[clamp(2.4rem,5.95vw,5.1rem)] font-[445] leading-[1.025] tracking-[-0.049em]">
            I build software<br />with AI.<br />
            <em className="text-[var(--accent)]">I teach teams how.</em>
          </h1>
          <p className="intro mt-5 sm:mt-7 max-w-[25em]">
            I’m <strong className="font-semibold text-[var(--ink)]">Jeroen Gordijn</strong>, software consultant since 2005, author of <em>The AI Coding Ladder</em> and AI development advocate at Ahold Delhaize.
          </p>
          <Invitation id="portrait" />
        </div>
        <img className="max-md:row-start-1 w-[45%] sm:max-md:max-w-[180px] md:w-full max-w-[442px] mix-blend-multiply md:justify-self-end"
          src={PORTRAIT} alt="An ink portrait of Jeroen Gordijn" width="1254" height="1254" />
      </section>
      <Experience id="portrait" />
      <Writing id="portrait" posts={posts} />
    </>
  );
}

export function Column({ posts }: HomeProps) {
  const reading = [
    { slug: LADDER_SLUG, summary: 'How much should you hand over to AI? I use a ladder to explain the choices, from a single suggestion to an entire feature.' },
    { slug: LADDER_UPDATE, summary: 'I tried managing a team of agents. I ended up running the HR department. Here’s why I changed the top step of my ladder.' },
    { slug: PROOF_SLUG, summary: 'I ask my agent to show me a working feature. Here’s how I use tests, screenshots and a second agent to check the result.' },
    { slug: 'agentdeps', summary: 'I built a tool so everyone on a team can work with the same agent skills.' },
  ];
  return (
    <>
      <section className="ada-wrap flex flex-col-reverse sm:flex-row gap-6 sm:gap-10 items-start sm:items-center py-8 md:py-12">
        <div>
          <h1 className="ada-heading text-[clamp(2.25rem,4.35vw,3.8rem)]">Building software <em className="whitespace-nowrap">with AI.</em></h1>
          <p className="intro mt-3 max-w-[31em]">
            I’m <strong className="font-semibold text-[var(--ink)]">Jeroen Gordijn</strong>, software consultant since 2005 and author of <em>The AI Coding Ladder</em>. I write about what I learn from putting AI agents to work.
          </p>
          <div className="flex items-center gap-6 mt-5 text-[var(--accent)]">
            <a className="ada-button" href={link('column', 'contact')}>Invite me to speak <Icon name="arrow" className="w-4 h-4" /></a>
          </div>
        </div>
        <img src={PORTRAIT} width="1254" height="1254" className="mix-blend-multiply w-[92px] sm:w-[22%] sm:ml-auto" alt="An ink portrait of Jeroen Gordijn" />
      </section>
      <Experience id="column" />
      <section className="ada-wrap pb-16 mt-10">
        <div className="flex justify-between gap-5 items-center mt-5 mb-4 sm:mb-8">
          <h2 className="font-semibold">Selected essays</h2>
          <a className="ada-more text-[var(--accent)]" href={link('column', 'blog')}>All articles <Icon name="arrow" className="w-4 h-4" /></a>
        </div>
        {reading.map(({ slug, summary }) => {
          const post = posts.find(item => item.slug === slug);
          return post && (
            <a key={post.slug} href={article('column', post)}
              className="group grid gap-2 py-6 sm:py-8 border-b border-[var(--rule)]">
              <h3 className="ada-heading text-[clamp(1.7rem,3.1vw,2.4rem)] group-hover:text-[var(--accent)]">{post.title}</h3>
              <p className="text-[17px] leading-relaxed max-w-[62ch] text-[var(--muted)]">{summary}</p>
            </a>
          );
        })}
      </section>
    </>
  );
}
