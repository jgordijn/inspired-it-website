import React from 'react';
import Link from 'next/link';
import type { DesignData, PostPageData, PostSummary } from '../types';
import { AI_TEAM, EMAIL, FOCUS, GITHUB, JD, JOBS, LINKEDIN, MISSION, SERVICES } from '../site';
import { FONTS } from '../shared/fonts';
import { cx, eventDates, longDate, shortDate } from '../shared/format';
import { navItems, postHref } from '../shared/nav';
import { usePostFilter } from '../shared/usePostFilter';
import LogoMark from '../shared/LogoMark';
import Prose from '../shared/Prose';
import ThemeButton from '../shared/ThemeButton';
import PosterArt from './posterArt';

const TOKENS = [
  '[--v-bg:#ffffff] [--v-panel:#f0f0f0] [--v-ink:#140c0a] [--v-mute:#5c5553] [--v-line:#140c0a] [--v-acc:#2340ff] [--v-accink:#ffffff]',
  'dark:[--v-bg:#140c0a] dark:[--v-panel:#2a201d] dark:[--v-ink:#ffffff] dark:[--v-mute:#b9afac] dark:[--v-line:#ffffff] dark:[--v-acc:#ffc933] dark:[--v-accink:#140c0a]',
].join(' ');

const RED = '#ff4b33';
const BLUE = '#2340ff';
const YELLOW = '#ffc933';
const PINK = '#ffb3d4';
const BLACK = '#140c0a';
const WHITE = '#ffffff';

/** Paper, text and two art colours. The order prevents equal neighbours in rows of two and four. */
const PAPERS = [
  { bg: YELLOW, text: BLACK, a: RED, b: BLACK },
  { bg: BLUE, text: WHITE, a: YELLOW, b: PINK },
  { bg: PINK, text: BLACK, a: BLUE, b: RED },
  { bg: BLACK, text: WHITE, a: WHITE, b: RED },
  { bg: RED, text: BLACK, a: WHITE, b: BLACK },
  { bg: WHITE, text: BLACK, a: BLACK, b: BLUE },
];

const WRAP = 'mx-auto w-full max-w-[1240px] px-5 sm:px-8';
const H2 = 'font-anton text-[44px] uppercase leading-[1] sm:text-[72px]';
const RING = 'focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-current';
const LINK = 'font-semibold underline decoration-2 underline-offset-4 hover:no-underline';

/** Type size in `cqw`, so that the longest word fills the poster and long titles stay short. */
function titleSize(title: string): string {
  const longest = Math.max(...title.split(/[\s-]+/).map((word) => word.length));
  return `${Math.min(178 / longest, 90 / Math.sqrt(title.length), 22).toFixed(1)}cqw`;
}

function paperFor(posts: PostSummary[], slug: string) {
  const index = posts.findIndex((post) => post.slug === slug);
  return PAPERS[(index < 0 ? 0 : index) % PAPERS.length];
}

function PostPoster({ base, posts, post, className, heading: Heading = 'h2' }: { base: string; posts: PostSummary[]; post: PostSummary; className?: string; heading?: 'h2' | 'h3' }) {
  const paper = paperFor(posts, post.slug);
  return (
    <Link
      href={postHref(base, post.slug)}
      style={{ backgroundColor: paper.bg, color: paper.text }}
      className={cx('group relative flex flex-col justify-between overflow-hidden [container-type:inline-size]', RING, className)}
    >
      <PosterArt slug={post.slug} {...paper} className="mx-auto mt-[7cqw] w-[56cqw] transition-transform duration-300 ease-out group-hover:scale-[1.07] motion-reduce:transition-none" />
      <span className="block p-[6cqw] pt-[4cqw]">
        <Heading className="font-anton uppercase leading-[1.02] [overflow-wrap:anywhere]" style={{ fontSize: titleSize(post.title) }}>{post.title}</Heading>
        <span className="mt-[3cqw] block text-[clamp(13px,3.9cqw,17px)] font-semibold">{shortDate(post.date)}, {post.readingTime} min</span>
      </span>
    </Link>
  );
}

function Header({ base, className }: { base: string; className?: string }) {
  return (
    <header className={cx('flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-4 sm:px-8', className)}>
      <Link href={`${base}/`} aria-label="Inspired IT, home" className={RING}><LogoMark className="h-10 w-auto" /></Link>
      <nav className="flex items-center gap-4 text-[16px] font-bold sm:gap-6 sm:text-[17px]">
        {navItems(base).map((item) => <Link key={item.label} href={item.href} className="py-2 decoration-[3px] underline-offset-[6px] hover:underline">{item.label}</Link>)}
        <ThemeButton className="-mr-2 p-2" />
      </nav>
    </header>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className={cx(FONTS.poster, TOKENS, 'min-h-screen bg-v-bg font-barlow text-[18px] leading-[1.55] text-v-ink')}>
      {children}
      <footer id="contact" className="overflow-hidden bg-[#2340ff] text-white [container-type:inline-size]">
        <div className="px-5 pt-14 sm:px-8">
          <p className="max-w-[40ch] text-[22px] font-medium leading-[1.35]">Do you want your team to work effectively with AI? Send me a message and we will talk.</p>
          <p className="mt-6 flex flex-wrap gap-3 text-[18px] font-bold">
            <a href={LINKEDIN} className={cx('bg-[#ffc933] px-6 py-3.5 text-[#140c0a] hover:bg-white', RING)}>Connect on LinkedIn</a>
            <a href={`mailto:${EMAIL}`} className={cx('bg-white px-6 py-3.5 text-[#140c0a] hover:bg-[#ffc933]', RING)}>{EMAIL}</a>
          </p>
          <p className="mt-10 flex flex-wrap gap-x-6 gap-y-1 text-[16px]">
            <span>Inspired IT, Hilversum</span>
            <a className="underline" href={GITHUB}>GitHub</a>
            <a className="underline" href="/rss.xml">RSS feed</a>
            <a className="underline" href="/moments-rss.xml">Moments RSS</a>
          </p>
        </div>
        <p aria-hidden="true" className="mt-6 select-none whitespace-nowrap text-center font-anton text-[20.6cqw] uppercase leading-[1] text-[#ffb3d4] [margin-bottom:-2.6cqw]">Inspired IT</p>
      </footer>
    </div>
  );
}

function Home({ base, posts, moments, events }: DesignData) {
  const [lead, ...wall] = posts;
  const cell = 'aspect-[3/4]';

  return (
    <Shell>
      <div className="grid lg:min-h-[min(100vh,900px)] lg:grid-cols-2">
        <div className="flex flex-col bg-[#ff4b33] text-[#140c0a] [container-type:inline-size]">
          <Header base={base} />
          <div className="flex flex-1 flex-col justify-end px-5 pb-7 pt-12 sm:px-8">
            <p className="max-w-[34ch] text-[clamp(20px,3.4cqw,26px)] font-semibold leading-[1.3]">Software architect and AI development advocate. I help teams work with AI, and I write down what I learn.</p>
            <h1 className="mt-6 font-anton text-[27.5cqw] uppercase leading-[.98] lg:-ml-[.4cqw]">Jeroen<br />Gordijn</h1>
          </div>
        </div>
        <PostPoster base={base} posts={posts} post={lead} className="max-lg:aspect-[3/4] [&>svg]:lg:w-[min(62cqw,50vh)]" />
      </div>

      <main>
        <div className="grid grid-flow-dense grid-cols-2 lg:grid-cols-4">
          {wall.slice(0, 5).map((post) => <PostPoster key={post.slug} base={base} posts={posts} post={post} className={cell} />)}
          <div className="col-span-2 flex flex-col justify-between bg-[#140c0a] p-6 text-white sm:p-9 lg:aspect-[3/2]">
            <h2 className="font-anton text-[clamp(40px,5.2vw,76px)] uppercase leading-[1]">Need this in your team?</h2>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li key={service.title} className="text-[17px] leading-[1.35]"><strong className="block text-[#ffc933]">{service.title}</strong>{service.text}</li>
              ))}
            </ul>
          </div>
          {wall.slice(5, 6).map((post) => <PostPoster key={post.slug} base={base} posts={posts} post={post} className={cell} />)}
        </div>
        <Link href={`${base}/blog/`} className={cx('block bg-[#ffc933] px-5 py-8 text-center font-anton text-[clamp(32px,5vw,72px)] uppercase leading-none text-[#140c0a] hover:bg-[#ffb3d4]', RING)}>
          See all {posts.length} posters
        </Link>

        <section id="events" className="scroll-mt-4">
          <div className={cx(WRAP, 'py-20')}>
            <h2 className={H2}>On tour</h2>
            <p className="mt-4 max-w-[56ch] text-v-mute">
              Workshops, hackathons and talks. Together with <a className={cx(LINK, 'text-v-ink')} href={JD}>JD</a>, as <a className={cx(LINK, 'text-v-ink')} href={AI_TEAM}>The AI-Team</a>.
            </p>
            <ul className="mt-10 border-t-4 border-v-line">
              {events.map((event) => (
                <li key={event.slug} className="flex flex-wrap items-baseline justify-between gap-x-8 border-b-4 border-v-line py-3">
                  <span className="font-anton text-[clamp(26px,3.6vw,46px)] uppercase leading-[1.1]">{event.title}</span>
                  <span className="text-[18px] font-semibold">{eventDates(event.dates)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="moments" className="scroll-mt-4 bg-[#ffb3d4] text-[#140c0a]">
          <div className={cx(WRAP, 'py-20')}>
            <h2 className={H2}>Moments</h2>
            <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
              {moments.slice(0, 6).map((moment) => (
                <article key={moment.date}>
                  <h3 className="text-[18px] font-bold">{longDate(moment.date)}</h3>
                  <div className="mt-1 [overflow-wrap:anywhere] [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4 [&_p]:mb-3" dangerouslySetInnerHTML={{ __html: moment.html }} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="grid scroll-mt-4 lg:grid-cols-2">
          {/* The portrait becomes a two-colour print. */}
          <div className="relative min-h-[420px] bg-[#ffc933]">
            <img src="/images/profile_pic_front.png" alt="Jeroen Gordijn" className="absolute inset-0 h-full w-full object-cover contrast-[1.35] grayscale mix-blend-multiply" />
          </div>
          <div className="px-5 py-16 sm:px-12">
            <h2 className={H2}>Since 2005</h2>
            <p className="mt-5 max-w-[60ch]">{MISSION}</p>
            <p className="mt-4 max-w-[60ch]">{FOCUS}</p>
            <ul className="mt-8 space-y-5">
              {JOBS.map((job) => (
                <li key={job.client}>
                  <h3 className="font-anton text-[26px] uppercase leading-[1.1]">{job.client}</h3>
                  <p>{job.role}, {job.period}</p>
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
    <Shell>
      <Header base={base} />
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 px-5 pb-8 pt-6 sm:px-8">
        <h1 className="font-anton text-[clamp(64px,13vw,190px)] uppercase leading-[.9]">Blog</h1>
        <div className="w-full max-w-[640px]">
          <input
            type="search"
            aria-label="Search articles"
            placeholder={`Search ${posts.length} articles`}
            value={filter.term}
            onChange={(event) => filter.setTerm(event.target.value)}
            className="h-14 w-full border-4 border-v-ink bg-v-bg px-4 text-[20px] font-semibold placeholder:text-v-mute focus:outline-none focus-visible:border-v-acc"
          />
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {[null, ...tags].map((tag) => (
              <button
                key={tag || 'all'}
                type="button"
                aria-pressed={filter.tag === tag}
                onClick={() => filter.setTag(tag)}
                className={cx('min-h-[36px] text-[17px] font-semibold decoration-[3px] underline-offset-[6px] hover:underline', filter.tag === tag && 'text-v-acc underline')}
              >
                {tag || 'All'}
              </button>
            ))}
          </div>
        </div>
      </div>
      <main className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
        {filter.results.length === 0 && <p className="col-span-full px-8 py-16">No article matches. Try another word or topic.</p>}
        {filter.results.map((post) => <PostPoster key={post.slug} base={base} posts={posts} post={post} className="aspect-[3/4]" />)}
      </main>
    </Shell>
  );
}

const PROSE = [
  'text-[20px] leading-[1.6]',
  '[&_h2]:mt-[1.5em] [&_h2]:mb-[.45em] [&_h2]:font-anton [&_h2]:text-[36px] [&_h2]:font-normal [&_h2]:uppercase [&_h2]:leading-[1.08]',
  '[&_h3]:mt-[1.4em] [&_h3]:mb-[.4em] [&_h3]:text-[25px] [&_h3]:font-bold [&_h3]:leading-[1.2]',
  '[&_a:not(.heading-anchor)]:font-semibold [&_a:not(.heading-anchor)]:underline [&_a]:text-v-acc [&_a]:decoration-2 [&_a]:underline-offset-4',
  '[&_:not(pre)>code]:bg-v-panel [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:text-[.85em]',
  '[&_blockquote]:my-9 [&_blockquote]:text-[27px] [&_blockquote]:font-semibold [&_blockquote]:leading-[1.3] [&_blockquote]:text-v-acc',
  '[&_li]:marker:font-bold [&_pre]:!rounded-none [&_disclaimer]:text-v-mute',
].join(' ');

function Post({ base, posts, post, related, newer, older }: PostPageData) {
  const paper = paperFor(posts, post.slug);
  const next = [newer, older, ...related].filter(
    (item, index, all): item is PostSummary => !!item && all.findIndex((other) => other?.slug === item.slug) === index
  );

  return (
    <Shell>
      <div style={{ backgroundColor: paper.bg, color: paper.text }}>
        <Header base={base} />
        <div className="grid items-end gap-x-10 gap-y-6 px-5 pb-10 pt-4 sm:px-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="lg:order-first">
            <h1 className="text-balance font-anton text-[clamp(48px,8.4vw,132px)] uppercase leading-[.98]">{post.title}</h1>
            <p className="mt-6 max-w-[48ch] text-[22px] font-medium leading-[1.35]">{post.description}</p>
            <p className="mt-4 font-semibold">{longDate(post.date)}, {post.readingTime} min</p>
          </div>
          <PosterArt slug={post.slug} {...paper} className="w-full max-w-[440px] max-lg:order-first max-lg:max-w-[240px] lg:justify-self-end" />
        </div>
      </div>
      <main className="mx-auto max-w-[740px] px-5 py-16"><Prose post={post} className={PROSE} /></main>
      <section className="grid grid-cols-2 lg:grid-cols-4">
        {next.slice(0, 4).map((item) => <PostPoster key={item.slug} base={base} posts={posts} post={item} className="aspect-[3/4]" />)}
      </section>
    </Shell>
  );
}

const Poster = { Home, Blog, Post };
export default Poster;
