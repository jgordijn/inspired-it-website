import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import type { DesignData, MomentSummary, PostPageData, PostSummary } from '../types';
import { AI_TEAM, EMAIL, FOCUS, GITHUB, JD, JOBS, LINKEDIN, MISSION, OFFER, SERVICES } from '../site';
import { FONTS } from '../shared/fonts';
import { cx, dayMonth, eventDates, longDate, shortDate, yearOf } from '../shared/format';
import { postHref } from '../shared/nav';
import { matchesTerm, usePostFilter } from '../shared/usePostFilter';
import LogoMark from '../shared/LogoMark';
import Prose from '../shared/Prose';
import ThemeButton from '../shared/ThemeButton';

// Yellow is the human voice: questions, the active thread and links. All other parts are neutral.
const TOKENS = [
  '[--v-bg:#ffffff] [--v-panel:#f2f2f0] [--v-ink:#1b1b19] [--v-mute:#66665f] [--v-line:#deded9] [--v-acc:#ffe070] [--v-accink:#1b1b19]',
  'dark:[--v-bg:#191918] dark:[--v-panel:#232321] dark:[--v-ink:#ecece8] dark:[--v-mute:#a3a39b] dark:[--v-line:#383835] dark:[--v-acc:#f0cd52] dark:[--v-accink:#1b1b19]',
].join(' ');

const RING = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-v-ink';
const LINK = `underline decoration-v-acc decoration-[3px] underline-offset-4 hover:bg-v-acc hover:text-v-accink ${RING}`;
const BUTTON = `inline-flex min-h-[44px] items-center rounded-lg bg-v-ink px-4 font-medium text-v-bg hover:opacity-85 ${RING}`;

type TopicId = 'who' | 'latest' | 'help' | 'events' | 'moments' | 'work';

const TOPICS: Array<{ id: TopicId; question: string }> = [
  { id: 'who', question: 'Who are you, and what do you do?' },
  { id: 'latest', question: 'What did you write last?' },
  { id: 'help', question: 'Can you help my team?' },
  { id: 'events', question: 'Which workshops did you give?' },
  { id: 'moments', question: 'What is on your mind these days?' },
  { id: 'work', question: 'Where did you work before?' },
];

const HASH_TOPICS: Record<string, TopicId> = { events: 'events', moments: 'moments', about: 'work', contact: 'help' };

interface Turn {
  key: number;
  topic?: TopicId;
  question: string;
}

function Ask({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-end">
      <p className="max-w-[85%] rounded-2xl rounded-br-[4px] bg-v-acc px-5 py-3 font-medium text-v-accink">{children}</p>
    </div>
  );
}

function ToolRow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 font-geist-mono text-[14px] text-v-mute">
      <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-[#1f8a4c] dark:text-[#5cc487]" aria-hidden="true">
        <path d="M3 8.5l3.2 3.2L13 5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      </svg>
      {children}
    </p>
  );
}

function PostCard({ base, post }: { base: string; post: PostSummary }) {
  return (
    <Link href={postHref(base, post.slug)} className={cx('group flex items-center gap-5 rounded-xl border border-v-line p-3 pr-5 hover:border-v-ink', RING)}>
      {post.cover ? (
        <img src={post.cover} alt="" className="hidden aspect-[16/10] w-[148px] shrink-0 rounded-md object-cover sm:block" />
      ) : (
        <span className="hidden aspect-[16/10] w-[148px] shrink-0 place-items-center rounded-md bg-v-panel text-v-mute sm:grid">
          <LogoMark className="h-9 w-auto" />
        </span>
      )}
      <span className="min-w-0 max-sm:pl-2">
        <span className="block text-[17px] font-semibold leading-snug">{post.title}</span>
        <span className="mt-0.5 line-clamp-2 block text-[15px] leading-snug text-v-mute">{post.description}</span>
        <span className="mt-1.5 block text-[14px] text-v-mute">{shortDate(post.date)}, {post.readingTime} min</span>
      </span>
    </Link>
  );
}

function MomentList({ moments }: { moments: MomentSummary[] }) {
  return (
    <ul className="space-y-5">
      {moments.map((moment) => (
        <li key={moment.date} className="grid gap-x-5 sm:grid-cols-[90px_1fr]">
          <span className="text-[15px] text-v-mute sm:pt-px">{dayMonth(moment.date)}</span>
          <div
            className="[overflow-wrap:anywhere] [&_a]:underline [&_a]:decoration-v-acc [&_a]:decoration-[3px] [&_a]:underline-offset-4 [&_img]:my-3 [&_img]:rounded-lg [&_p]:mb-2"
            dangerouslySetInnerHTML={{ __html: moment.html }}
          />
        </li>
      ))}
    </ul>
  );
}

function Answer({ turn, data }: { turn: Turn; data: DesignData }) {
  const { base, posts, moments, events } = data;

  switch (turn.topic) {
    case 'who':
      return (
        <div className="grid items-start gap-6 sm:grid-cols-[1fr_190px]">
          <div className="space-y-4">
            <p className="text-[22px] font-semibold leading-snug tracking-[-.01em]">I am Jeroen Gordijn. I help software teams work with AI, and I design and build software with them.</p>
            <p>{MISSION}</p>
            <p>{FOCUS}</p>
          </div>
          <img src="/images/profile_pic_front.png" alt="Jeroen Gordijn" className="aspect-square w-[190px] rounded-2xl object-cover max-sm:order-first max-sm:w-[120px]" />
        </div>
      );
    case 'latest':
      return (
        <div className="space-y-4">
          <ToolRow>Read {posts.length} articles, newest first</ToolRow>
          <div className="space-y-3">
            {posts.slice(0, 3).map((post) => <PostCard key={post.slug} base={base} post={post} />)}
          </div>
          <p><Link href={`${base}/blog/`} className={LINK}>See all {posts.length} articles</Link></p>
        </div>
      );
    case 'help':
      return (
        <div className="space-y-5">
          <p>Yes. {OFFER}</p>
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <div key={service.title}>
                <dt className="font-semibold">{service.title}</dt>
                <dd className="text-v-mute">{service.text}</dd>
              </div>
            ))}
          </dl>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={LINKEDIN} className={BUTTON}>Connect on LinkedIn</a>
            <a href={`mailto:${EMAIL}`} className={LINK}>{EMAIL}</a>
          </p>
        </div>
      );
    case 'events':
      return (
        <div className="space-y-5">
          <p>
            I organise them together with <a className={LINK} href={JD}>JD</a>, as <a className={LINK} href={AI_TEAM}>The AI-Team</a>. We help organisations to embed AI-driven development.
          </p>
          <img src="/images/events/ahold-delhaize-devai-day.jpg" alt="Group photo at Ahold Delhaize DevAI Day with Microsoft" className="w-full rounded-xl" />
          <ul>
            {events.map((event) => (
              <li key={event.slug} className="flex justify-between gap-5 border-b border-v-line py-2.5">
                <span className="font-medium">{event.title}</span>
                <span className="shrink-0 text-v-mute">{eventDates(event.dates)}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case 'moments':
      return (
        <div className="space-y-5">
          <ToolRow>Opened the last 5 of {moments.length} moments</ToolRow>
          <MomentList moments={moments.slice(0, 5)} />
        </div>
      );
    case 'work':
      return (
        <ul className="space-y-5">
          {JOBS.map((job) => (
            <li key={job.client}>
              <p className="font-semibold">{job.client} <span className="font-normal text-v-mute">{job.period}</span></p>
              <p className="text-v-mute">{job.role}</p>
              <p>{job.text}</p>
            </li>
          ))}
        </ul>
      );
    default: {
      const found = posts.filter((post) => matchesTerm(post, turn.question));
      return (
        <div className="space-y-4">
          <ToolRow>Searched {posts.length} articles for “{turn.question}”</ToolRow>
          {found.length === 0 ? (
            <p>I found no article with these words. This box is a search field, not a model: one or two keywords work best.</p>
          ) : (
            <>
              <p>{found.length === 1 ? 'One article matches.' : `${found.length} articles match.`}</p>
              <div className="space-y-3">{found.slice(0, 5).map((post) => <PostCard key={post.slug} base={base} post={post} />)}</div>
            </>
          )}
        </div>
      );
    }
  }
}

function Sidebar({ base, posts, activeSlug, onClose }: { base: string; posts: PostSummary[]; activeSlug?: string; onClose: () => void }) {
  const { term, setTerm, results } = usePostFilter(posts);
  const years = Array.from(new Set(results.map((post) => yearOf(post.date))));

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-4 pb-3 pt-4">
        <Link href={`${base}/`} className={cx('flex items-center gap-2.5 text-[17px] font-semibold', RING)}>
          <LogoMark className="h-7 w-auto" />
          Inspired IT
        </Link>
        <ThemeButton className={cx('grid h-11 w-11 place-items-center rounded-lg hover:bg-v-line', RING)} />
      </div>
      <div className="px-3">
        <input
          type="search"
          aria-label="Search threads"
          placeholder="Search threads"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          className={cx('h-11 w-full rounded-lg border border-v-line bg-v-bg px-3 text-[16px] placeholder:text-v-mute', RING)}
        />
      </div>
      <nav aria-label="Articles" className="mt-3 flex-1 overflow-y-auto px-3 pb-4">
        {results.length === 0 && <p className="px-2 py-3 text-[15px] text-v-mute">No thread has this word.</p>}
        {years.map((year) => (
          <section key={year} className="mb-4">
            <h2 className="px-2 pb-1 text-[14px] text-v-mute">{year}</h2>
            <ul>
              {results.filter((post) => yearOf(post.date) === year).map((post) => (
                <li key={post.slug}>
                  <Link
                    href={postHref(base, post.slug)}
                    onClick={onClose}
                    aria-current={post.slug === activeSlug ? 'page' : undefined}
                    className={cx(
                      'flex justify-between gap-3 rounded-lg px-2 py-[7px] text-[15px] leading-snug',
                      RING,
                      post.slug === activeSlug ? 'bg-v-acc font-medium text-v-accink' : 'hover:bg-v-line'
                    )}
                  >
                    <span className="truncate">{post.title}</span>
                    <span className={cx('shrink-0', post.slug === activeSlug ? '' : 'text-v-mute')}>{dayMonth(post.date)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
      <nav aria-label="Site" className="grid grid-cols-2 gap-x-2 border-t border-v-line p-3 text-[15px] font-medium">
        {[
          ['All articles', `${base}/blog/`],
          ['Events', `${base}/#events`],
          ['Moments', `${base}/#moments`],
          ['About', `${base}/#about`],
          ['Contact', `${base}/#contact`],
          ['GitHub', GITHUB],
        ].map(([label, href]) => (
          <Link key={label} href={href} onClick={onClose} className={cx('rounded-lg px-2 py-2 hover:bg-v-line', RING)}>{label}</Link>
        ))}
      </nav>
    </div>
  );
}

function Shell({ base, posts, title, activeSlug, children }: { base: string; posts: PostSummary[]; title: string; activeSlug?: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cx(FONTS.thread, TOKENS, 'min-h-screen bg-v-bg font-geist text-[17px] leading-[1.6] text-v-ink lg:pl-[320px]')}>
      <aside className={cx('fixed inset-y-0 left-0 z-40 w-[min(320px,86vw)] border-r border-v-line bg-v-panel lg:block', open ? 'block' : 'hidden')}>
        <Sidebar base={base} posts={posts} activeSlug={activeSlug} onClose={() => setOpen(false)} />
      </aside>
      {open && <button type="button" aria-label="Close threads" onClick={() => setOpen(false)} className="fixed inset-0 z-30 bg-black/50 lg:hidden" />}
      <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-v-line bg-v-bg px-4 sm:px-6">
        <button type="button" onClick={() => setOpen(true)} className={cx('flex h-11 items-center gap-2 rounded-lg pr-2 font-medium lg:hidden', RING)}>
          <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true"><path d="M2 5h16M2 10h16M2 15h10" stroke="currentColor" strokeWidth="2" /></svg>
          Threads
        </button>
        <span className="truncate text-[15px] font-medium max-lg:text-v-mute">{title}</span>
      </header>
      {children}
    </div>
  );
}

function Home(data: DesignData) {
  const { base, posts } = data;
  const { events } = useRouter();
  const [turns, setTurns] = useState<Turn[]>([
    { key: 0, topic: 'who', question: TOPICS[0].question },
    { key: 1, topic: 'latest', question: TOPICS[1].question },
  ]);
  const [text, setText] = useState('');
  const lastTurn = useRef<HTMLElement>(null);
  const shouldScroll = useRef(false);

  const ask = (question: string, topic?: TopicId) => {
    shouldScroll.current = true;
    setTurns((current) => [...current.filter((turn) => !topic || turn.topic !== topic), { key: Date.now(), topic, question }]);
  };

  useEffect(() => {
    if (!shouldScroll.current) return;
    shouldScroll.current = false;
    lastTurn.current?.scrollIntoView({ block: 'start' });
  }, [turns]);

  // Links such as #events open the matching question, also when the visitor is already on this page.
  // next/link does not cause a native `hashchange`; the router has its own event for that.
  useEffect(() => {
    const openHash = () => {
      const topic = TOPICS.find((item) => item.id === HASH_TOPICS[window.location.hash.slice(1)]);
      if (topic) ask(topic.question, topic.id);
    };
    openHash();
    window.addEventListener('hashchange', openHash);
    events.on('hashChangeComplete', openHash);
    return () => {
      window.removeEventListener('hashchange', openHash);
      events.off('hashChangeComplete', openHash);
    };
  }, [events]);

  const open = TOPICS.filter((topic) => !turns.some((turn) => turn.topic === topic.id));

  return (
    <Shell base={base} posts={posts} title="Meet Jeroen Gordijn">
      <main className="mx-auto flex min-h-[calc(100vh-56px)] max-w-[800px] flex-col px-4 sm:px-6">
        <div className="flex-1 space-y-14 py-10">
          {turns.map((turn, index) => (
            <section key={turn.key} ref={index === turns.length - 1 ? lastTurn : undefined} className={cx('scroll-mt-20 space-y-7', index > 1 && 'motion-safe:animate-v-rise')}>
              <Ask>{turn.question}</Ask>
              <Answer turn={turn} data={data} />
            </section>
          ))}
        </div>
        <div className="sticky bottom-0 bg-v-bg pb-20 pt-3 sm:pb-6">
          {open.length > 0 && (
            <div className="mb-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
              {open.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => ask(topic.question, topic.id)}
                  className={cx('min-h-[40px] shrink-0 rounded-full border border-v-line px-4 text-[15px] hover:border-v-acc hover:bg-v-acc hover:text-v-accink', RING)}
                >
                  {topic.question}
                </button>
              ))}
            </div>
          )}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (!text.trim()) return;
              ask(text.trim());
              setText('');
            }}
            className="flex items-center gap-2 rounded-2xl border border-v-mute bg-v-bg p-1.5 pl-5 focus-within:border-v-ink"
          >
            <input
              value={text}
              onChange={(event) => setText(event.target.value)}
              aria-label="Search the articles"
              placeholder="Search the articles, for example: kotlin"
              className="min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-v-mute"
            />
            <button type="submit" className={cx(BUTTON, 'rounded-xl')}>Search</button>
          </form>
        </div>
      </main>
    </Shell>
  );
}

function Blog({ base, posts, tags }: DesignData) {
  const filter = usePostFilter(posts);

  return (
    <Shell base={base} posts={posts} title="All articles">
      <main className="mx-auto max-w-[960px] px-4 py-10 pb-24 sm:px-6">
        <h1 className="text-[34px] font-semibold leading-tight tracking-[-.02em]">All articles</h1>
        <div className="mt-6 flex flex-wrap gap-2">
          {[null, ...tags].map((tag) => (
            <button
              key={tag || 'all'}
              type="button"
              aria-pressed={filter.tag === tag}
              onClick={() => filter.setTag(tag)}
              className={cx('min-h-[36px] rounded-full border px-3.5 text-[15px]', RING, filter.tag === tag ? 'border-v-acc bg-v-acc font-medium text-v-accink' : 'border-v-line hover:border-v-ink')}
            >
              {tag || 'All'}
            </button>
          ))}
        </div>
        <ul className="mt-8 border-t border-v-line">
          {filter.results.map((post) => (
            <li key={post.slug} className="border-b border-v-line">
              <Link href={postHref(base, post.slug)} className={cx('grid gap-x-8 gap-y-1 px-2 py-4 hover:bg-v-panel sm:grid-cols-[1fr_auto]', RING)}>
                <span className="text-[18px] font-semibold leading-snug">{post.title}</span>
                <span className="text-[15px] text-v-mute sm:text-right">{shortDate(post.date)}</span>
                <span className="text-v-mute">{post.description}</span>
                <span className="text-[15px] text-v-mute sm:text-right">{post.readingTime} min</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </Shell>
  );
}

const PROSE = [
  'text-[18px] leading-[1.7]',
  '[&_h2]:mt-[2em] [&_h2]:mb-[.6em] [&_h2]:text-[24px] [&_h2]:font-semibold [&_h2]:leading-snug [&_h2]:tracking-[-.01em]',
  '[&_h3]:mt-[1.6em] [&_h3]:mb-[.4em] [&_h3]:text-[19px] [&_h3]:font-semibold',
  '[&_a:not(.heading-anchor)]:underline [&_a]:decoration-v-acc [&_a]:decoration-[3px] [&_a]:underline-offset-4',
  '[&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-v-panel [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-geist-mono [&_:not(pre)>code]:text-[.86em]',
  '[&_pre]:!rounded-xl [&_pre_code]:font-geist-mono [&_img]:rounded-xl',
  '[&_blockquote]:my-7 [&_blockquote]:rounded-2xl [&_blockquote]:bg-v-panel [&_blockquote]:px-6 [&_blockquote]:py-4 [&_blockquote>p]:mb-0 [&_disclaimer]:text-v-mute',
].join(' ');

function Post({ base, posts, post, related, newer, older }: PostPageData) {
  const followUps = [newer, older, ...related].filter(
    (item, index, all): item is PostSummary => !!item && all.findIndex((other) => other?.slug === item.slug) === index
  );

  return (
    <Shell base={base} posts={posts} title={post.title} activeSlug={post.slug}>
      <div className="mx-auto grid max-w-[1120px] gap-x-14 px-4 pb-24 pt-10 sm:px-6 xl:grid-cols-[minmax(0,720px)_minmax(0,1fr)]">
        <main className="min-w-0 max-w-[720px] space-y-7">
          <Ask>{post.description || `Tell me about “${post.title}”.`}</Ask>
          <ToolRow>{longDate(post.date)}, {post.readingTime} minutes to read</ToolRow>
          <article>
            <h1 className="text-balance text-[36px] font-semibold leading-[1.1] tracking-[-.025em] sm:text-[46px]">{post.title}</h1>
            {post.cover && <img src={post.cover} alt="" className="mt-7 w-full rounded-2xl" />}
            <Prose post={post} className={cx(PROSE, 'mt-8')} />
          </article>
          <section className="border-t border-v-line pt-7">
            <h2 className="font-semibold">Continue with</h2>
            <div className="mt-4 space-y-3">
              {followUps.slice(0, 3).map((item) => <PostCard key={item.slug} base={base} post={item} />)}
            </div>
          </section>
        </main>
        <aside className="hidden xl:block">
          <div className="sticky top-24 space-y-8 text-[15px]">
            {post.headings.length > 1 && (
              <nav>
                <h2 className="font-semibold">In this thread</h2>
                <ul className="mt-2 space-y-0.5">
                  {post.headings.map((heading) => (
                    <li key={heading.id}><a href={`#${heading.id}`} className={cx('-mx-2 block rounded-md px-2 py-1 text-v-mute hover:bg-v-acc hover:text-v-accink', RING)}>{heading.text}</a></li>
                  ))}
                </ul>
              </nav>
            )}
            <div>
              <h2 className="font-semibold">Topics</h2>
              <p className="mt-1 text-v-mute">{post.tags.join(', ')}</p>
            </div>
          </div>
        </aside>
      </div>
    </Shell>
  );
}

const Thread = { Home, Blog, Post };
export default Thread;
