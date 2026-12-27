import React, { useState } from 'react';
import LanguageTabs from '@/components/LanguageTabs';
import MermaidDiagram from '@/components/MermaidDiagram';
import { isEdition, link, LADDER_SLUG, LADDER_UPDATE, PROFILE, PROOF_SLUG } from './catalog';
import { PORTRAIT } from './Editorial';
import Icon from './Icon';
import { Shelf } from './Library';
import { Vignette } from './Polder';
import { PRINTS } from './PrintHomes';
import Stories, { StoryMeta } from './Stories';
import type { Concept, Story } from './catalog';

export interface FullStory extends Story {
  html: string;
  cover: string | null;
  author: string;
}

export interface SearchStory extends Story {
  words: string;
}

interface ArchiveProps {
  id: Concept;
  posts: SearchStory[];
}

export function Archive({ id, posts }: ArchiveProps) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const tags = Array.from(new Set(posts.flatMap(post => post.tags))).sort();
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = posts.filter(post => {
    if (topic && !post.tags.includes(topic)) return false;
    const text = [post.title, post.description, ...post.tags, post.words].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <label className="flex items-center flex-1 border border-[var(--rule)] px-4 bg-[var(--panel)] focus-within:ring-2 focus-within:ring-current">
          <Icon name="search" className="w-5 h-5 mr-3 shrink-0" />
          <input type="search" aria-label="Search articles" placeholder="Search articles" value={query} onChange={event => setQuery(event.target.value)}
            className="min-w-0 w-full py-4 bg-transparent placeholder:text-[var(--muted)] focus-visible:!outline-none" />
        </label>
        <select className="bg-[var(--panel)] border border-[var(--rule)] py-4 px-4 max-w-full sm:max-w-[42%]" value={topic}
          onChange={event => setTopic(event.target.value)} aria-label="Filter by topic">
          <option value="">All topics</option>
          {tags.map(tag => <option value={tag} key={tag}>{tag}</option>)}
        </select>
      </div>
      <div className="flex justify-between gap-5 items-center mb-5 text-sm">
        <span aria-live="polite">{matches.length} {matches.length === 1 ? 'article' : 'articles'}</span>
        {(topic || query) && <button className="underline underline-offset-4" onClick={() => { setQuery(''); setTopic(''); }}>Clear filters</button>}
      </div>
      {!matches.length ? <p className="py-8">Try a different search or topic.</p>
        : id === 'library' ? <Shelf posts={matches} collection={posts} />
        : <Stories id={id} posts={matches} summaries />}
    </>
  );
}

interface ArticleProps {
  id: Concept;
  post: FullStory;
  next: Story[];
}

// These links point into the original article. Level 7 is a later publication.
const LADDER_LEVELS = [
  ['the-purist-no-ai', 'I write every line myself.'],
  ['the-copy-paster', 'I ask a chatbot for an example.'],
  ['the-autocompleter', 'I let AI complete a line of code.'],
  ['the-inline-editor', 'I ask AI to edit a selection.'],
  ['the-prompt-coder', 'I ask AI to change files across a project.'],
  ['the-agentic-coder', 'I let an agent run tests and fix mistakes.'],
  ['the-architect', 'I write the specification and delegate the build.'],
];

function LadderContents({ id }: { id: Concept }) {
  const update = link(id, 'blog/' + LADDER_UPDATE);
  return (
    <aside className="mt-6">
      <p className="text-[var(--muted)]">
        I’ve since added another step to the ladder. <a className="underline underline-offset-4 text-[var(--accent)]" href={update}>Read Level 7: The Product Owner</a>.
      </p>
      <details className="group mt-5 border-y border-[var(--rule)]">
        <summary className="flex items-center justify-between gap-6 py-4 font-semibold cursor-pointer list-none hover:text-[var(--accent)] [&::-webkit-details-marker]:hidden">
          What do you delegate to AI? <Icon name="down" className="w-5 h-5 shrink-0 group-open:rotate-180" />
        </summary>
        <ol start={0} className="pb-3">
          {LADDER_LEVELS.map(([anchor, label], index) => (
            <li key={anchor}>
              <a className="flex items-baseline gap-5 py-3 border-t border-[var(--rule)] hover:underline underline-offset-4" href={`#level-${index}-${anchor}`}>
                <span className="text-[var(--accent)] shrink-0 font-semibold text-sm">Level {index}</span>{label}
              </a>
            </li>
          ))}
          <li>
            <a className="flex items-baseline gap-5 py-3 border-t border-[var(--rule)] hover:underline underline-offset-4" href={update}>
              <span className="text-[var(--accent)] shrink-0 font-semibold text-sm">Level 7</span>I describe the outcome and ask for proof.
            </a>
          </li>
        </ol>
      </details>
    </aside>
  );
}

export function Article({ id, post, next }: ArticleProps) {
  const newspaper = id === 'gazette';
  const editorial = isEdition(id);
  const print = (id === 'ladder' || id === 'route') && (post.slug === LADDER_SLUG || post.slug === PROOF_SLUG)
    ? PRINTS[post.slug] : null;
  const illustration = ['misalignment-at-openai', 'the-year-pull-requests-died', 'level-7-the-team-captain'].indexOf(post.slug);
  return (
    <article className="ada-wrap max-w-[920px] py-10 md:py-16">
      <a className="ada-more" href={link(id, 'blog')}><Icon name="arrow" className="w-5 h-5 rotate-180" /> All articles</a>
      <header className={`mt-10 pb-8 border-b border-[var(--rule)] ${newspaper ? 'text-center' : ''}`}>
        {!editorial && <p className="ada-micro text-[var(--accent)]">{post.tags.join(' / ')}</p>}
        <h1 className="text-[clamp(2.4rem,5.4vw,4.7rem)] leading-[1.05] mt-5 mb-6 [overflow-wrap:anywhere]"><span className="ada-heading">{post.title}</span></h1>
        <p className="text-[19px] md:text-[23px] leading-[1.5] text-[var(--muted)]">{post.description}</p>
        <div className={`flex items-center mt-7 flex-wrap gap-3 ${newspaper ? 'justify-center' : ''}`}>
          <img src={isEdition(id) ? PORTRAIT : PROFILE} className="h-9 w-9 rounded-full object-cover" alt="" />
          <span className="text-sm font-bold">{post.author}</span>
          <StoryMeta post={post} />
        </div>
      </header>
      {editorial && post.slug === LADDER_SLUG && <LadderContents id={id} />}
      {print ? (
        <img {...print} className="w-full mt-8 aspect-[2.4] object-cover object-[50%_43%]" />
      ) : id === 'polder' && illustration >= 0 ? (
        <div className="mt-8 mx-auto max-w-[690px]"><Vignette index={illustration} /></div>
      ) : newspaper && post.slug === 'misalignment-at-openai' ? (
        <img src="/images/ada/gazette.webp" className="w-full max-w-[620px] mx-auto mt-8 mix-blend-multiply" alt="Two robots writing poetry" />
      ) : !editorial && post.cover && <img src={post.cover} alt="" className="w-full mt-8" />}
      <div className="ada-prose ada-article max-w-[690px] mx-auto py-10" dangerouslySetInnerHTML={{ __html: post.html }} />
      {post.html.includes('class="mermaid-diagram"') && <MermaidDiagram />}
      {post.html.includes('<lang-tabs>') && <LanguageTabs />}
      {next.length > 0 && (
        <section>
          <h2 className="ada-micro text-[var(--accent)] mb-5">Keep reading</h2>
          <Stories id={id} posts={next} />
        </section>
      )}
    </article>
  );
}
