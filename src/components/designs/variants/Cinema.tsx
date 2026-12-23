import React, { useState } from 'react';
import Link from 'next/link';
import type { DesignData, PostPageData, PostSummary } from '../types';
import { AI_TEAM, EMAIL, FOCUS, GITHUB, JD, JOBS, LINKEDIN, MISSION, OFFER } from '../site';
import { FONTS } from '../shared/fonts';
import { cx, eventDates, longDate, shortDate } from '../shared/format';
import { navItems, postHref } from '../shared/nav';
import { usePostFilter } from '../shared/usePostFilter';
import LogoMark from '../shared/LogoMark';
import Prose from '../shared/Prose';

// A cinema has the lights off: this variant has one palette, also for visitors with a light system theme.
const TOKENS =
  '[--v-bg:#0a0f1c] [--v-panel:#151c2e] [--v-ink:#eef2fa] [--v-mute:#a4afc6] [--v-line:#2a3450] [--v-acc:#cfe3ff] [--v-accink:#0a0f1c]';

const RING = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white';
const LINK = `underline decoration-1 underline-offset-4 hover:decoration-[3px] ${RING}`;
const BUTTON = `inline-flex min-h-[48px] items-center rounded-full px-7 text-[17px] font-semibold ${RING}`;
const GUTTER = 'px-5 sm:px-10 lg:px-14';
const H2 = 'font-michroma text-[20px] leading-[1.35] sm:text-[24px]';

/** Title cards for articles without a cover, as in a silent film. */
const CARD_COLOURS = ['bg-[#5b1e2f]', 'bg-[#154049]', 'bg-[#2b2a6b]', 'bg-[#6a3a14]', 'bg-[#23443a]'];

const NEW_COUNT = 5;

/** The other rows do not repeat the articles of the first row. */
const ROWS: Array<{ title: string; tags: string[] }> = [
  { title: 'Agents at work', tags: ['Agents', 'Agentic Loops', 'Workflow', 'Automation'] },
  { title: 'The Kotlin files', tags: ['Kotlin', 'Java', 'Reactive'] },
];

function Still({ post, posts, className }: { post: PostSummary; posts: PostSummary[]; className?: string }) {
  if (post.cover) return <img src={post.cover} alt="" loading="lazy" className={cx('aspect-video w-full object-cover', className)} />;

  const colour = CARD_COLOURS[posts.findIndex((item) => item.slug === post.slug) % CARD_COLOURS.length];
  return (
    <span className={cx('grid aspect-video w-full place-items-center p-6 text-center [container-type:inline-size]', colour, className)}>
      <span className="text-balance font-michroma text-[5.6cqw] leading-[1.5]">{post.title}</span>
    </span>
  );
}

function Card({ base, post, posts, className }: { base: string; post: PostSummary; posts: PostSummary[]; className?: string }) {
  return (
    <Link href={postHref(base, post.slug)} className={cx('group block', RING, className)}>
      <span className="block overflow-hidden rounded-md">
        <Still post={post} posts={posts} className="transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transition-none" />
      </span>
      <span className="mt-3 block text-[18px] font-semibold leading-snug group-hover:underline group-hover:underline-offset-4">{post.title}</span>
      <span className="mt-0.5 block text-[15px] text-v-mute">{shortDate(post.date)}, {post.readingTime} min</span>
    </Link>
  );
}

function Header({ base }: { base: string }) {
  return (
    <header className={cx(GUTTER, 'relative z-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6')}>
      <Link href={`${base}/`} className={cx('flex items-center gap-3 font-michroma text-[17px]', RING)}>
        <LogoMark className="h-8 w-auto" />
        Inspired IT
      </Link>
      <nav className="flex gap-4 text-[15px] font-medium sm:gap-8 sm:text-[17px]">
        {navItems(base).map((item) => <Link key={item.label} href={item.href} className={cx('py-2 underline-offset-8 hover:underline', RING)}>{item.label}</Link>)}
      </nav>
    </header>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div className={cx(FONTS.cinema, TOKENS, 'min-h-screen bg-v-bg font-instrument text-[18px] leading-[1.6] text-v-ink [color-scheme:dark]')}>{children}</div>;
}

/** The end of the page is the end of a film: jobs and events as credits. */
function Credits({ events }: { events?: DesignData['events'] }) {
  const roll = 'grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-5 sm:gap-x-8';

  return (
    <footer className="border-t border-v-line">
      <div className={cx(GUTTER, 'mx-auto max-w-[1100px] py-24')}>
        {events && (
          <>
            <section id="about" className="scroll-mt-10 text-center">
              <img src="/images/profile_pic_front.png" alt="Jeroen Gordijn" className="mx-auto aspect-square w-[220px] rounded-md object-cover" />
              <h2 className="mt-8 font-michroma text-[26px] leading-[1.35] sm:text-[36px]">Jeroen Gordijn</h2>
              <p className="mx-auto mt-5 max-w-[60ch]">{MISSION}</p>
              <p className="mx-auto mt-4 max-w-[60ch]">{FOCUS}</p>
              <ul className="mt-14 space-y-5">
                {JOBS.map((job) => (
                  <li key={job.client} className={roll}>
                    <span className="text-right text-v-mute">{job.role}</span>
                    <span className="text-left font-semibold">{job.client}<span className="block text-[16px] font-normal text-v-mute">{job.period}</span></span>
                  </li>
                ))}
              </ul>
            </section>
            <section id="events" className="mt-24 scroll-mt-10">
              <h2 className={cx(H2, 'text-center')}>Shown on location</h2>
              <p className="mx-auto mt-3 max-w-[52ch] text-center text-v-mute">
                Workshops, hackathons and talks, together with <a className={cx(LINK, 'text-v-ink')} href={JD}>JD</a>, as <a className={cx(LINK, 'text-v-ink')} href={AI_TEAM}>The AI-Team</a>.
              </p>
              <ul className="mt-10 space-y-2.5">
                {events.map((event) => (
                  <li key={event.slug} className={roll}>
                    <span className="text-right text-v-mute">{eventDates(event.dates)}</span>
                    <span className="text-left font-semibold">{event.title}</span>
                  </li>
                ))}
              </ul>
            </section>
          </>
        )}
        <section id="contact" className={cx('scroll-mt-10 text-center', events && 'mt-24')}>
          <h2 className="text-balance font-michroma text-[24px] leading-[1.4] sm:text-[34px]">Your team in the next one?</h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-v-mute">{OFFER}</p>
          <p className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={LINKEDIN} className={cx(BUTTON, 'bg-white text-[#0a0f1c] hover:bg-v-acc')}>Connect on LinkedIn</a>
            <a href={`mailto:${EMAIL}`} className={cx(BUTTON, 'bg-v-panel hover:bg-v-line')}>{EMAIL}</a>
          </p>
          <p className="mt-16 flex flex-wrap justify-center gap-x-6 gap-y-1 text-[16px] text-v-mute">
            <span>Inspired IT, Hilversum</span>
            <a className={LINK} href={GITHUB}>GitHub</a>
            <a className={LINK} href="/rss.xml">RSS feed</a>
            <a className={LINK} href="/moments-rss.xml">Moments RSS</a>
          </p>
        </section>
      </div>
    </footer>
  );
}

function Row({ base, title, items, posts }: { base: string; title: string; items: PostSummary[]; posts: PostSummary[] }) {
  return (
    <section className="py-8">
      <h2 className={cx(GUTTER, H2)}>{title}</h2>
      <ul className={cx(GUTTER, 'mt-5 flex snap-x scroll-px-5 gap-5 overflow-x-auto pb-4 sm:scroll-px-10 lg:scroll-px-14')}>
        {items.map((post) => (
          <li key={post.slug} className="w-[min(78vw,360px)] shrink-0 snap-start py-1"><Card base={base} post={post} posts={posts} /></li>
        ))}
      </ul>
    </section>
  );
}

function Home({ base, posts, moments, events }: DesignData) {
  const features = posts.filter((post) => post.cover).slice(0, 5);
  const [active, setActive] = useState(0);
  const feature = features[active];

  return (
    <Shell>
      <section className="relative overflow-hidden lg:min-h-[min(100vh,940px)]">
        {/* The still sits right at about its own resolution and fades into the dark room. */}
        <div className="absolute inset-y-0 right-0 w-full overflow-hidden lg:w-[82%] [mask-image:linear-gradient(to_top,transparent_4%,black_46%)] max-lg:bottom-auto max-lg:h-[440px] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_top,transparent_3%,black_40%),linear-gradient(to_right,transparent_12%,rgb(0_0_0/.45)_38%,black_66%)]">
          {features.map((post, index) => (
            <img
              key={post.slug}
              src={post.cover || ''}
              alt=""
              className={cx('absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none', index === active ? 'opacity-100' : 'opacity-0')}
            />
          ))}
        </div>
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0a0f1c]/80 to-transparent" />
        <div className="relative flex min-h-[inherit] flex-col">
          <Header base={base} />
          <div className={cx(GUTTER, 'flex flex-1 flex-col justify-end pb-8 pt-[250px] lg:pt-24')}>
            <p className="mb-6 max-w-[34ch] text-[18px] lg:text-[20px]">Jeroen Gordijn, software architect, on what happens when AI writes the code.</p>
            <h1 className="max-w-[17ch] text-balance font-michroma text-[30px] leading-[1.22] sm:text-[44px] lg:text-[52px]">{feature.title}</h1>
            <p className="mt-4 max-w-[52ch] text-[19px] leading-[1.5]">{feature.description}</p>
            <p className="mt-7 flex flex-wrap items-center gap-5">
              <Link href={postHref(base, feature.slug)} className={cx(BUTTON, 'bg-white text-[#0a0f1c] hover:bg-v-acc')}>Read, {feature.readingTime} min</Link>
              <span className="text-v-mute">{longDate(feature.date)}</span>
            </p>
            <div role="group" aria-label="Choose the feature" className="mt-10 grid grid-cols-5 gap-2 sm:gap-4">
              {features.map((post, index) => (
                <button key={post.slug} type="button" aria-pressed={index === active} aria-label={post.title} onClick={() => setActive(index)} className={cx('text-left', RING)}>
                  <img src={post.cover || ''} alt="" className={cx('aspect-video w-full rounded-md object-cover transition-opacity', index === active ? 'ring-[3px] ring-white' : 'opacity-60 hover:opacity-100')} />
                  <span className={cx('mt-2 hidden truncate text-[15px] sm:block', index !== active && 'text-v-mute')}>{post.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main>
        <Row base={base} title="New" items={posts.slice(0, NEW_COUNT)} posts={posts} />
        {ROWS.map((row) => (
          <Row key={row.title} base={base} title={row.title} items={posts.slice(NEW_COUNT).filter((post) => post.tags.some((tag) => row.tags.includes(tag)))} posts={posts} />
        ))}
        <p className={cx(GUTTER, 'pb-14 pt-2 text-[19px]')}><Link href={`${base}/blog/`} className={LINK}>All {posts.length} articles</Link></p>

        <section className="bg-v-panel">
          <div className={cx(GUTTER, 'grid items-center gap-x-14 gap-y-8 py-16 lg:grid-cols-[minmax(0,300px)_1fr]')}>
            <img src="/images/events/beyond-coding.jpg" alt="Beyond Coding Podcast with Patrick Akil" className="aspect-square w-full max-w-[300px] rounded-md object-cover" />
            <div>
              <h2 className="max-w-[24ch] font-michroma text-[24px] leading-[1.35] sm:text-[34px]">Now with sound: the Beyond Coding Podcast</h2>
              <p className="mt-4 max-w-[54ch] text-v-mute">An episode with Patrick Akil, together with <a className={cx(LINK, 'text-v-ink')} href={JD}>Jeroen Dee</a>. Released on 17 June 2026.</p>
              <p className="mt-6"><a href="https://www.youtube.com/watch?v=Q7l8YGiMgUw" className={cx(BUTTON, 'bg-white text-[#0a0f1c] hover:bg-v-acc')}>Watch on YouTube</a></p>
            </div>
          </div>
        </section>

        <section id="moments" className={cx(GUTTER, 'scroll-mt-10 py-20')}>
          <h2 className={H2}>Short takes</h2>
          <div className="mt-8 grid gap-x-14 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
            {moments.slice(0, 6).map((moment) => (
              <article key={moment.date}>
                <h3 className="text-[16px] text-v-mute">{longDate(moment.date)}</h3>
                <div className="mt-1 text-[20px] leading-[1.5] [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4 [&_p]:mb-3" dangerouslySetInnerHTML={{ __html: moment.html }} />
              </article>
            ))}
          </div>
        </section>
      </main>
      <Credits events={events} />
    </Shell>
  );
}

function Blog({ base, posts, tags }: DesignData) {
  const filter = usePostFilter(posts);

  return (
    <Shell>
      <Header base={base} />
      <main className={cx(GUTTER, 'pb-24 pt-10')}>
        <h1 className="font-michroma text-[34px] leading-tight sm:text-[52px]">The archive</h1>
        <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-start">
          <input
            type="search"
            aria-label="Search articles"
            placeholder={`Search ${posts.length} articles`}
            value={filter.term}
            onChange={(event) => filter.setTerm(event.target.value)}
            className={cx('h-12 w-full shrink-0 rounded-full border border-v-mute bg-transparent px-5 placeholder:text-v-mute lg:w-[300px]', RING)}
          />
          <div className="flex flex-wrap gap-2">
            {[null, ...tags].map((tag) => (
              <button
                key={tag || 'all'}
                type="button"
                aria-pressed={filter.tag === tag}
                onClick={() => filter.setTag(tag)}
                className={cx('min-h-[44px] rounded-full px-4 text-[16px] font-medium', RING, filter.tag === tag ? 'bg-white text-[#0a0f1c]' : 'bg-v-panel hover:bg-v-line')}
              >
                {tag || 'All'}
              </button>
            ))}
          </div>
        </div>
        {filter.results.length === 0 && <p className="mt-10">No article matches. Try another word or topic.</p>}
        <div className="mt-12 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filter.results.map((post) => <Card key={post.slug} base={base} post={post} posts={posts} />)}
        </div>
      </main>
      <Credits />
    </Shell>
  );
}

const PROSE = [
  'text-[19px] leading-[1.75] text-[#dbe2f0]',
  '[&_h2]:mt-[2em] [&_h2]:mb-[.7em] [&_h2]:font-michroma [&_h2]:text-[23px] [&_h2]:leading-[1.4] [&_h2]:text-white',
  '[&_h3]:mt-[1.6em] [&_h3]:mb-[.4em] [&_h3]:text-[22px] [&_h3]:font-semibold [&_h3]:text-white',
  '[&_a:not(.heading-anchor)]:underline [&_a]:text-white [&_a]:underline-offset-4 [&_strong]:text-white',
  '[&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-v-panel [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:text-[.86em]',
  '[&_blockquote]:my-10 [&_blockquote]:text-center [&_blockquote]:text-[23px] [&_blockquote]:leading-[1.5] [&_blockquote]:text-white',
  '[&_pre.hljs]:!bg-v-panel [&_img]:rounded-md [&_disclaimer]:text-v-mute',
].join(' ');

function Post({ base, posts, post, related, newer, older }: PostPageData) {
  const next = [newer, older, ...related].filter(
    (item, index, all): item is PostSummary => !!item && all.findIndex((other) => other?.slug === item.slug) === index
  );

  return (
    <Shell>
      <Header base={base} />
      <main>
        <article>
          {post.cover ? (
            <div className="relative lg:-mt-[104px]">
              <img src={post.cover} alt="" className="aspect-[1024/572] w-full object-cover lg:aspect-auto lg:h-[min(76vh,680px)] [mask-image:linear-gradient(to_top,transparent,black_55%)]" />
              <div className="absolute inset-x-0 top-0 hidden h-32 bg-gradient-to-b from-[#0a0f1c]/80 to-transparent lg:block" />
            </div>
          ) : null}
          <header className={cx(GUTTER, 'relative mx-auto max-w-[1040px] text-center', post.cover ? '-mt-10 sm:-mt-28' : 'pt-24')}>
            <h1 className="text-balance font-michroma text-[29px] leading-[1.25] sm:text-[46px]">{post.title}</h1>
            <p className="mx-auto mt-5 max-w-[54ch] text-[20px] leading-[1.5]">{post.description}</p>
            <p className="mt-4 text-v-mute">{longDate(post.date)}, {post.readingTime} min</p>
          </header>
          <div className="mx-auto max-w-[740px] px-5 pb-20 pt-14"><Prose post={post} className={PROSE} /></div>
        </article>
        <Row base={base} title="Read next" items={next} posts={posts} />
      </main>
      <Credits />
    </Shell>
  );
}

const Cinema = { Home, Blog, Post };
export default Cinema;
