import React, { useState } from 'react';
import { article, link, numberLabel } from './catalog';
import Icon from './Icon';
import Stories, { StoryMeta } from './Stories';
import type { HomeProps, Story } from './catalog';

const COVERS = [
  'bg-[#f6af47] text-[#281d17]',
  'bg-[#183e34] text-[#f4ebc5]',
  'bg-[#91b3da] text-[#182b48]',
  'bg-[#b03b24] text-[#ffedc1]',
  'bg-[#4b394e] text-[#f6d4cc]',
  'bg-[#e2d9bf] text-[#25251c]',
];

function JacketArt({ index }: { index: number }) {
  const motifs = [
    <g key="offset">
      <circle cx="84" cy="79" r="67" fill="#ec4d25" />
      {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={110 + i * 5} cy="79" rx={80 - i * 4.5} ry="67" />)}
    </g>,
    <g key="stairs">
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} transform={`translate(${i * 20},${-i * 12})`} d="M25 92h50v44H25z" fill="currentColor" />
      ))}
      <circle cx="51" cy="42" r="24" fill="#f37048" stroke="none" />
    </g>,
    <g key="team">
      {[0, 1, 2].map(i => (
        <g transform={`translate(${i * 67} ${i === 1 ? 0 : 25})`} key={i}>
          <circle cx="43" cy="40" r="21" fill={i === 1 ? '#fff1c8' : 'currentColor'} stroke="none" />
          <path d="M13 120V100a30 30 0 0 1 60 0v20Z" fill="currentColor" />
        </g>
      ))}
    </g>,
    <g key="loop">
      {Array.from({ length: 16 }, (_, i) => <ellipse key={i} rx="91" ry="33" cx="110" cy="76" transform={`rotate(${11.25 * i} 110 76)`} />)}
    </g>,
    <g key="building">
      {Array.from({ length: 5 }, (_, i) => <path key={i} transform={`translate(${i * 36} 0)`} d="M19 140V42l30-25v99Z" fill="currentColor" />)}
    </g>,
    <g key="steps">
      {Array.from({ length: 11 }, (_, i) => <path key={i} transform={`translate(0 ${i * 8})`} d="m8 55 54-45 95 45 55-45" />)}
    </g>,
  ];
  return (
    <svg aria-hidden="true" viewBox="0 0 220 156" preserveAspectRatio="xMidYMid meet" stroke="currentColor" strokeWidth="2.5" fill="none" className="w-full">
      {motifs[index % motifs.length]}
    </svg>
  );
}

function Book({ post, index }: { post: Story; index: number }) {
  return (
    <a href={article('library', post)} className="group min-w-0">
      <div className={`relative flex flex-col justify-between overflow-hidden aspect-[0.73] rounded-[3px_7px_7px_3px] [container-type:inline-size]
        shadow-[1px_1px_1px_#0004,3px_5px_0_-2px_#fff,4px_6px_0_-2px_#c8bda8,6px_10px_9px_-5px_#4123004d,8px_17px_22px_-9px_#41230047]
        motion-safe:transition-transform motion-safe:group-hover:-translate-y-2 ${COVERS[index % COVERS.length]}`}>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0002,transparent_1%,#fff3_2%,#0002_4%,#0001_5%,#fff3_6%,transparent_8%,#fff1_95%,#0001_100%)]" />
        <div className="relative m-[9cqw] mb-0 ml-[11cqw]">
          <div className="flex items-center justify-between border-b border-current pb-[2.4cqw] text-[4.3cqw] font-semibold tracking-wider uppercase">
            <span>Inspired IT</span><span>Nº {numberLabel(index)}</span>
          </div>
          <h3 className="ada-heading mt-[6.5cqw] leading-[1.02] text-[11.8cqw] line-clamp-4 [overflow-wrap:anywhere]">{post.title}</h3>
        </div>
        <div className="min-h-0 flex justify-center w-[83cqw] mx-auto pl-[3cqw] mt-auto mb-[4cqw]"><JacketArt index={index} /></div>
        <span className="shrink-0 block ml-[11cqw] pb-[7cqw] text-[4.3cqw] font-semibold uppercase tracking-[0.1em]">Jeroen Gordijn</span>
      </div>
      <div className="mt-5 md:mt-6"><StoryMeta post={post} /></div>
    </a>
  );
}

export function Shelf({ posts, collection }: { posts: Story[]; collection: Story[] }) {
  return (
    <div className="grid gap-x-[4.5%] gap-y-10 grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {posts.map(post => <Book key={post.slug} post={post} index={collection.indexOf(post)} />)}
    </div>
  );
}

export default function Library({ posts }: HomeProps) {
  const [list, setList] = useState(false);
  return (
    <div className="mx-auto max-w-[1270px] px-[6%] py-9 lg:py-12">
      <div className="flex items-center justify-between">
        <p className="ada-micro text-[var(--muted)]">Writing by Jeroen Gordijn</p>
        <a href={link('library', 'blog')} className="ada-more"><Icon name="search" className="h-[18px] w-[18px]" /> Search</a>
      </div>
      <h1 className="ada-heading text-[clamp(3.3rem,6.6vw,6.5rem)] mt-12 mb-3 md:mt-16 tracking-[-0.04em] font-medium">
        The <em>bookshelf.</em>
      </h1>
      <p className="text-[var(--muted)] text-[17px] lg:text-[19px] max-w-[32em] leading-relaxed">
        I’m a software architect. I write about building systems, working with AI and the occasional side project.
      </p>
      <div className="mt-10 flex items-center justify-between border-b border-[var(--rule)] pb-3 mb-8">
        <h2 className="text-base font-semibold">Latest essays</h2>
        <div className="flex gap-1">
          {(['grid', 'list'] as const).map(mode => (
            <button type="button" className="p-2.5 rounded-md aria-pressed:bg-[#e8e4da] hover:bg-[var(--panel)]" key={mode}
              aria-pressed={list === (mode === 'list')} onClick={() => setList(mode === 'list')}
              aria-label={mode === 'grid' ? 'Bookshelf' : 'List'}>
              <Icon name={mode} className="w-[18px] h-[18px]" />
            </button>
          ))}
        </div>
      </div>
      {list ? <Stories id="library" posts={posts.slice(0, 8)} /> : (
        <Shelf posts={posts.slice(0, 8)} collection={posts} />
      )}
      <a href={link('library', 'blog')} className="ada-more mt-12">Browse all articles <Icon name="arrow" /></a>
    </div>
  );
}
