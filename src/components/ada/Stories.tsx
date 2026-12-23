import React from 'react';
import { article, dateLabel, link, numberLabel } from './catalog';
import Icon from './Icon';
import type { Concept, Story } from './catalog';

export function StoryMeta({ post }: { post: Story }) {
  return (
    <div className="flex items-center flex-wrap gap-2 text-[13px] text-[var(--muted)]">
      <time dateTime={post.date}>{dateLabel(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{post.readingTime} min read</span>
    </div>
  );
}

export function SectionTitle({ id, title = 'Latest writing' }: { id: Concept; title?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 mb-6 md:mb-8">
      <h2 className="text-[clamp(1.7rem,3vw,2.7rem)]">
        <span className="ada-heading">{title}</span>
      </h2>
      <a href={link(id, 'blog')} className="ada-more shrink-0">All articles <Icon name="arrow" /></a>
    </div>
  );
}

interface StoryListProps {
  id: Concept;
  posts: Story[];
  summaries?: boolean;
}

export default function Stories({ id, posts, summaries }: StoryListProps) {
  return (
    <div className={`border-t border-[var(--rule)] ${summaries && id === 'gazette' ? 'md:grid md:grid-cols-2 md:gap-x-10' : ''}`}>
      {posts.map((post, index) => (
        <a href={article(id, post)} key={post.slug} className="group flex items-center justify-between gap-3 sm:gap-6 py-6 border-b border-[var(--rule)]">
          {id === 'arcade' || id === 'poster' ? (
            <span className="font-mono text-lg text-[var(--accent)]">{numberLabel(index)}</span>
          ) : (
            <time className={`hidden self-start mt-1 text-[13px] font-medium text-[var(--muted)] min-w-[100px] ${summaries && id === 'gazette' ? '' : 'sm:block'}`} dateTime={post.date}>{dateLabel(post.date)}</time>
          )}
          <div className="flex-1 min-w-0 [overflow-wrap:anywhere]">
            <h3 className="text-xl md:text-[26px]">
              <span className="ada-heading group-hover:text-[var(--accent)]">{post.title}</span>
            </h3>
            {summaries && <p className="mt-2 text-[var(--muted)] max-w-2xl">{post.description}</p>}
            <div className={`mt-2 ${summaries && id === 'gazette' ? '' : 'sm:hidden'}`}><StoryMeta post={post} /></div>
          </div>
          {!(summaries && id === 'gazette') && <span className="hidden sm:block text-[13px] text-[var(--muted)]">{post.readingTime} min</span>}
          <Icon name="diagonal" className="h-5 w-5 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
        </a>
      ))}
    </div>
  );
}
