import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import type { DesignData, Heading, PostPageData, PostSummary } from '../types';
import { AI_TEAM, EMAIL, FOCUS, GITHUB, JD, JOBS, LINKEDIN, MISSION, SERVICES } from '../site';
import { FONTS } from '../shared/fonts';
import { cx, eventDates, longDate, shortDate } from '../shared/format';
import { navItems, postHref } from '../shared/nav';
import { usePostFilter } from '../shared/usePostFilter';
import LogoMark from '../shared/LogoMark';
import Prose from '../shared/Prose';
import ThemeButton from '../shared/ThemeButton';
import { LEVELS } from './ladderLevels';

const TOKENS = [
  '[--v-bg:#ffffff] [--v-panel:#eaf5fc] [--v-ink:#1a1440] [--v-mute:#575380] [--v-line:#d5dcee] [--v-acc:#2f6fe0] [--v-accink:#ffffff]',
  'dark:[--v-bg:#0e0d2b] dark:[--v-panel:#191845] dark:[--v-ink:#f0f1ff] dark:[--v-mute:#b0b1da] dark:[--v-line:#333269] dark:[--v-acc:#8bc4f5] dark:[--v-accink:#0e0d2b]',
].join(' ');

const SKY = 'bg-[linear-gradient(#c6e6fb,#fff3d9)] dark:bg-[linear-gradient(#0e0d2b,#3b2456)]';
const WRAP = 'mx-auto w-full max-w-[1240px] px-5 sm:px-8';
const H2 = 'font-gabarito text-[32px] font-bold leading-[1.05] tracking-[-.01em] text-balance sm:text-[44px]';
const RING = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-v-acc';
const LINK = `font-medium text-v-acc underline underline-offset-4 hover:no-underline ${RING}`;
const PILL = `inline-flex min-h-[48px] items-center rounded-full px-6 font-gabarito text-[18px] font-semibold ${RING}`;

/** The "i" of the logo is the climber: a head and a body. */
function Climber({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 40 100" className={className} style={style} aria-hidden="true" fill="currentColor">
      <rect x="6" width="28" height="28" rx="3" />
      <path d="M6 36h28v64H6z" />
    </svg>
  );
}

function Header({ base }: { base: string }) {
  return (
    <header className={cx(WRAP, 'relative z-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5')}>
      <Link href={`${base}/`} className={cx('flex items-center gap-2.5 font-gabarito text-[22px] font-bold', RING)}>
        <LogoMark className="h-8 w-auto" />
        Inspired IT
      </Link>
      <nav className="flex items-center gap-4 text-[15px] font-semibold sm:gap-7 sm:text-base">
        {navItems(base).map((item) => (
          <Link key={item.label} href={item.href} className={cx('py-2 underline-offset-8 hover:underline', RING)}>{item.label}</Link>
        ))}
        <ThemeButton className={cx('-mr-2 p-2', RING)} />
      </nav>
    </header>
  );
}

function Shell({ base, children }: { base: string; children: React.ReactNode }) {
  return (
    <div className={cx(FONTS.ladder, TOKENS, 'min-h-screen bg-v-bg font-figtree text-[17px] leading-[1.6] text-v-ink')}>
      {children}
      <footer id="contact" className="relative overflow-hidden bg-[#1d1f6e] text-white">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[46%] flex-col justify-end md:flex">
          <Climber className="absolute bottom-[216px] left-[76%] h-24 text-white" />
          {[3, 2, 1, 0].map((step) => (
            <span key={step} className={cx('block h-[54px]', ['bg-[#f58f5b]', 'bg-[#fddc86]', 'bg-[#6db9ee]', 'bg-[#2f6fe0]'][step])} style={{ marginLeft: `${step * 24}%` }} />
          ))}
        </div>
        <div className={cx(WRAP, 'relative py-20')}>
          <h2 className={cx(H2, 'max-w-[16ch]')}>Shall we climb one rung together?</h2>
          <p className="mt-4 max-w-[44ch] text-[#d5daff]">I can help your team learn to work effectively with AI development tools. Tell me where you are now.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={LINKEDIN} className={cx(PILL, 'bg-[#fddc86] text-[#1a1440] hover:bg-white')}>Connect on LinkedIn</a>
            <a href={`mailto:${EMAIL}`} className={cx(PILL, 'bg-[#2b43b8] text-white hover:bg-[#2f6fe0]')}>{EMAIL}</a>
          </div>
          <p className="mt-16 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-[#c3c8f5]">
            <span>Inspired IT, Hilversum</span>
            <a className="underline underline-offset-4" href={GITHUB}>GitHub</a>
            <a className="underline underline-offset-4" href="/rss.xml">RSS feed</a>
            <a className="underline underline-offset-4" href="/moments-rss.xml">Moments RSS</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

function PostTile({ base, post }: { base: string; post: PostSummary }) {
  return (
    <article>
      <Link href={postHref(base, post.slug)} className={cx('group block', RING)}>
        {post.cover ? (
          <img src={post.cover} alt="" loading="lazy" className="aspect-[16/9] w-full rounded-2xl object-cover" />
        ) : (
          <span className="flex aspect-[16/9] items-end overflow-hidden rounded-2xl bg-v-panel text-v-acc">
            {[1, 2, 3, 4, 5].map((step) => <span key={step} className="w-1/5 bg-current" style={{ height: `${step * 15}%`, opacity: 0.25 + step * 0.15 }} />)}
          </span>
        )}
        <h3 className="mt-4 font-gabarito text-[23px] font-bold leading-[1.15] group-hover:text-v-acc">{post.title}</h3>
        <p className="mt-1.5 line-clamp-3 text-v-mute">{post.description}</p>
        <p className="mt-2 text-[15px] text-v-mute">{shortDate(post.date)}, {post.readingTime} min</p>
      </Link>
    </article>
  );
}

function Stairs({ base, posts }: { base: string; posts: PostSummary[] }) {
  const [selected, setSelected] = useState(4);
  const level = LEVELS[selected];
  const next = LEVELS[selected + 1];
  const article = posts.find((post) => post.slug === level.read);

  return (
    <>
      <div className="relative pt-6 lg:pt-10">
        <div className={cx(WRAP, 'relative z-10 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-6')}>
          <h1 className="max-w-[12ch] font-gabarito text-[46px] font-extrabold leading-[.98] tracking-[-.02em] sm:text-[60px]">Which rung is your team on?</h1>
          <p className="mt-5 max-w-[48ch] text-[18px] leading-[1.5] lg:max-w-[33ch]">
            I am Jeroen Gordijn. I help software teams climb the AI coding ladder. Choose the step that looks most like your day.
          </p>
        </div>
        {/* The steps start at the page margin and continue to the right edge of the screen. */}
        <div className="relative mt-20 pl-5 sm:pl-8 lg:mt-14 min-[1240px]:pl-[calc((100%-1240px)/2+32px)]">
          {/* --step is the horizontal offset of each step. */}
          <div className="relative [--step:6%] sm:[--step:7.6%]" role="group" aria-label="Levels of the AI coding ladder">
            <Climber
              className="pointer-events-none absolute z-10 h-[46px] w-auto text-v-ink transition-all duration-500 ease-[cubic-bezier(.3,1.3,.5,1)] motion-reduce:transition-none sm:h-[70px]"
              // Rows are 1/8 of the group height; the figure stands on the visible part of its step.
              style={{ bottom: `${((selected + 1) / 8) * 100}%`, left: `calc(${selected} * var(--step) + 1.2%)` }}
            />
            {LEVELS.map((item, index) => ({ item, index })).reverse().map(({ item, index }) => (
              <button
                key={item.name}
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                style={{ marginLeft: `calc(${index} * var(--step))`, width: `calc(100% - ${index} * var(--step))` }}
                className={cx('group flex h-[52px] items-center gap-3 whitespace-nowrap px-3 text-left sm:gap-4 sm:h-[58px] sm:px-6', item.colour, item.ink, 'focus-visible:relative focus-visible:z-20 focus-visible:outline focus-visible:outline-[3px] focus-visible:-outline-offset-4 focus-visible:outline-current')}
              >
                <span className="font-gabarito text-[26px] font-extrabold tabular-nums sm:text-[30px]">{index}</span>
                <span className="font-gabarito text-[18px] font-bold underline-offset-4 group-hover:underline sm:text-[22px]">{item.name}</span>
                {index === selected && <span className="ml-auto hidden text-[15px] font-semibold sm:block">Your team</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section aria-live="polite" className={cx(level.colour, level.ink, 'transition-colors duration-300')}>
        <div className={cx(WRAP, 'grid gap-x-12 gap-y-8 py-10 lg:min-h-[330px] lg:grid-cols-12')}>
          <div className="lg:col-span-5">
            <h2 className={H2}>Level {selected}: {level.name}</h2>
            <p className="mt-3 max-w-[40ch] text-[19px] leading-[1.45]">{level.summary}</p>
          </div>
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-3 lg:col-span-7">
            {[['It knows', level.context], ['The good part', level.good], ['The bad part', level.bad]].map(([term, text]) => (
              <div key={term}>
                <dt className="font-gabarito text-[19px] font-bold">{term}</dt>
                <dd className="mt-1">{text}</dd>
              </div>
            ))}
            {article && (
              <p className="self-end sm:col-span-3">
                {next ? `To reach level ${selected + 1}, ${next.name}, read ` : 'What comes after this? Read '}
                <Link href={postHref(base, article.slug)} className="font-semibold underline decoration-2 underline-offset-4 hover:no-underline">{article.title}</Link>.
              </p>
            )}
          </dl>
        </div>
      </section>
    </>
  );
}

function Home({ base, posts, moments, events }: DesignData) {
  return (
    <Shell base={base}>
      <div className={cx(SKY, 'overflow-hidden')}>
        <Header base={base} />
        <Stairs base={base} posts={posts} />
      </div>
      <main>
        <section className={cx(WRAP, 'grid gap-x-12 gap-y-10 py-20 lg:grid-cols-12')}>
          <div className="lg:col-span-4">
            <h2 className={H2}>How I help you climb</h2>
            <p className="mt-4 text-v-mute">Higher is not always better. It depends on the task. I help your team to choose, and to get there.</p>
          </div>
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-8">
            {SERVICES.map((service) => (
              <div key={service.title}>
                <dt className="font-gabarito text-[23px] font-bold leading-tight">{service.title}</dt>
                <dd className="mt-2 text-v-mute">{service.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="events" className="scroll-mt-4 bg-v-panel">
          <div className={cx(WRAP, 'grid items-center gap-x-12 gap-y-10 py-20 lg:grid-cols-2')}>
            <div>
              <h2 className={H2}>Workshops and talks so far</h2>
              <p className="mt-4 max-w-[52ch] text-v-mute">
                Workshops, hackathons and talks, together with <a className={LINK} href={JD}>JD</a>, as <a className={LINK} href={AI_TEAM}>The AI-Team</a>.
              </p>
              <img src="/images/events/ahold-delhaize-devai-day.jpg" alt="Group photo at Ahold Delhaize DevAI Day with Microsoft" className="mt-7 w-full rounded-2xl" />
            </div>
            <ul className="columns-1 gap-x-10 sm:columns-2 lg:columns-1">
              {events.map((event) => (
                <li key={event.slug} className="flex break-inside-avoid items-baseline justify-between gap-4 border-b border-v-line py-2.5">
                  <span className="font-gabarito text-[20px] font-semibold">{event.title}</span>
                  <span className="shrink-0 text-[15px] text-v-mute">{eventDates(event.dates)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={cx(WRAP, 'py-20')}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className={H2}>Notes from the climb</h2>
            <Link href={`${base}/blog/`} className={LINK}>All {posts.length} articles</Link>
          </div>
          <div className="mt-10 grid gap-x-9 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 6).map((post) => <PostTile key={post.slug} base={base} post={post} />)}
          </div>
        </section>

        <section id="moments" className="scroll-mt-4 bg-[#fddc86] text-[#1a1440]">
          <div className={cx(WRAP, 'py-20')}>
            <h2 className={H2}>Moments</h2>
            <div className="mt-8 grid gap-x-12 gap-y-9 md:grid-cols-2 lg:grid-cols-4">
              {moments.slice(0, 4).map((moment) => (
                <article key={moment.date}>
                  <h3 className="font-gabarito text-[19px] font-bold">{longDate(moment.date)}</h3>
                  <div className="mt-1.5 [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4 [&_p]:mb-3" dangerouslySetInnerHTML={{ __html: moment.html }} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className={cx(WRAP, 'grid scroll-mt-4 gap-x-12 gap-y-10 py-20 lg:grid-cols-12')}>
          <img src="/images/profile_pic_front.png" alt="Jeroen Gordijn" className="aspect-square w-full max-w-[360px] rounded-2xl object-cover lg:col-span-4" />
          <div className="lg:col-span-8">
            <h2 className={H2}>Your guide</h2>
            <p className="mt-4 max-w-[64ch]">{MISSION}</p>
            <p className="mt-4 max-w-[64ch]">{FOCUS}</p>
            <ul className="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              {JOBS.map((job) => (
                <li key={job.client}>
                  <h3 className="font-gabarito text-[21px] font-bold">{job.client}</h3>
                  <p className="text-[15px] text-v-mute">{job.role}, {job.period}</p>
                  <p className="mt-1">{job.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </Shell>
  );
}

function Blog({ base, posts, tags }: DesignData) {
  const filter = usePostFilter(posts);

  return (
    <Shell base={base}>
      <div className={SKY}>
        <Header base={base} />
        <div className={cx(WRAP, 'pb-12 pt-8')}>
          <h1 className="font-gabarito text-[46px] font-extrabold leading-none tracking-[-.02em] sm:text-[60px]">Notes from the climb</h1>
          <label htmlFor="ladder-search" className="mt-8 block font-semibold">Search {posts.length} articles</label>
          <input
            id="ladder-search"
            type="search"
            value={filter.term}
            onChange={(event) => filter.setTerm(event.target.value)}
            className={cx('mt-2 h-12 w-full max-w-[420px] rounded-full border-2 border-v-ink bg-v-bg px-5 text-[17px]', RING)}
          />
          <div className="mt-5 flex flex-wrap gap-2">
            {[null, ...tags].map((tag) => (
              <button
                key={tag || 'all'}
                type="button"
                aria-pressed={filter.tag === tag}
                onClick={() => filter.setTag(tag)}
                className={cx('min-h-[38px] rounded-full px-4 text-[15px] font-semibold', RING, filter.tag === tag ? 'bg-v-ink text-v-bg' : 'bg-v-bg hover:bg-v-line')}
              >
                {tag || 'All'}
              </button>
            ))}
          </div>
        </div>
      </div>
      <main className={cx(WRAP, 'py-14')}>
        {filter.results.length === 0 && <p>No article matches. Try another word or topic.</p>}
        <div className="grid gap-x-9 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filter.results.map((post) => <PostTile key={post.slug} base={base} post={post} />)}
        </div>
      </main>
    </Shell>
  );
}

/** Table of contents as a ladder: the climber stands on the section that the reader is in. */
function ReadingLadder({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const onScroll = () => {
      const passed = headings.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160);
      setActive(passed.length - 1);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [headings]);

  const rows = headings.map((heading, index) => ({ heading, index })).reverse();

  return (
    <nav aria-label="In this article" className="relative pl-12">
      <Climber
        className="absolute left-0 h-11 text-v-ink transition-all duration-500 motion-reduce:transition-none"
        style={{ bottom: `${((active + 1) / headings.length) * 100}%` }}
      />
      <ul className="border-l-[5px] border-v-acc">
        {rows.map(({ heading, index }) => (
          <li key={heading.id} className="flex h-[58px] items-end border-b-[5px] border-v-acc">
            <a href={`#${heading.id}`} aria-current={index === active ? 'location' : undefined} className={cx('line-clamp-2 pb-1.5 pl-3 text-[15px] leading-tight hover:text-v-acc', RING, index === active && 'font-bold')}>
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const PROSE = [
  'text-[18px] leading-[1.7]',
  '[&_h2]:mt-[1.8em] [&_h2]:mb-[.5em] [&_h2]:font-gabarito [&_h2]:text-[31px] [&_h2]:font-bold [&_h2]:leading-[1.1]',
  '[&_h3]:mt-[1.5em] [&_h3]:mb-[.4em] [&_h3]:font-gabarito [&_h3]:text-[23px] [&_h3]:font-bold',
  '[&_a:not(.heading-anchor)]:font-medium [&_a]:text-v-acc [&_a]:underline [&_a]:underline-offset-4',
  '[&_:not(pre)>code]:rounded-md [&_:not(pre)>code]:bg-v-panel [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:text-[.88em]',
  '[&_blockquote]:my-8 [&_blockquote]:rounded-2xl [&_blockquote]:bg-v-panel [&_blockquote]:px-7 [&_blockquote]:py-5 [&_blockquote>p]:mb-0',
  '[&_li]:marker:font-bold [&_li]:marker:text-v-acc [&_pre]:!rounded-2xl [&_img]:rounded-2xl [&_disclaimer]:text-v-mute',
].join(' ');

function Post({ base, post, related }: PostPageData) {
  return (
    <Shell base={base}>
      <div className={SKY}>
        <Header base={base} />
        <div className={cx(WRAP, 'grid items-center gap-x-12 gap-y-8 pb-14 pt-8 lg:grid-cols-2')}>
          <div className={post.cover ? '' : 'lg:col-span-2'}>
            <h1 className="text-balance font-gabarito text-[40px] font-extrabold leading-[1] tracking-[-.02em] sm:text-[58px]">{post.title}</h1>
            <p className="mt-5 max-w-[56ch] text-[19px] leading-[1.5]">{post.description}</p>
            <p className="mt-4 text-[15px] font-medium">{longDate(post.date)}, {post.readingTime} min, {post.tags.join(', ')}</p>
          </div>
          {post.cover && <img src={post.cover} alt="" className="w-full rounded-2xl" />}
        </div>
      </div>
      <div className={cx(WRAP, 'grid gap-x-16 py-14 lg:grid-cols-[minmax(0,700px)_minmax(0,1fr)]')}>
        <main className="min-w-0"><Prose post={post} className={PROSE} /></main>
        {post.headings.length > 1 && (
          <aside className="hidden lg:block"><div className="sticky top-24 max-w-[330px] pt-14"><ReadingLadder headings={post.headings} /></div></aside>
        )}
      </div>
      <section className="bg-v-panel">
        <div className={cx(WRAP, 'py-16')}>
          <h2 className={H2}>Climb on</h2>
          <div className="mt-8 grid gap-x-9 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => <PostTile key={item.slug} base={base} post={item} />)}
          </div>
        </div>
      </section>
    </Shell>
  );
}

const Ladder = { Home, Blog, Post };
export default Ladder;
