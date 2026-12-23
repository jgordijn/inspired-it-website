import React, { useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import type { DesignData, EventSummary, MomentSummary, PostPageData, PostSummary } from '../types';
import { AI_TEAM, EMAIL, FOCUS, GITHUB, JD, JOBS, LINKEDIN, MISSION, OFFER, SERVICES } from '../site';
import { FONTS } from '../shared/fonts';
import { cx, eventDates, longDate, monthYear, shortDate, yearOf } from '../shared/format';
import { postHref } from '../shared/nav';
import { usePostFilter } from '../shared/usePostFilter';
import LogoMark from '../shared/LogoMark';
import Prose from '../shared/Prose';
import ThemeButton from '../shared/ThemeButton';

// One ink on one paper. In the dark theme the paper becomes the ink.
const TOKENS = [
  '[--v-bg:#ffffff] [--v-panel:#eceefc] [--v-ink:#2430c4] [--v-mute:#2430c4] [--v-line:#b9bff0] [--v-acc:#2430c4] [--v-accink:#ffffff]',
  'dark:[--v-bg:#0d1147] dark:[--v-panel:#191f66] dark:[--v-ink:#e4e7ff] dark:[--v-mute:#b9c0f5] dark:[--v-line:#3a43a0] dark:[--v-acc:#2f3de0] dark:[--v-accink:#ffffff]',
].join(' ');

const RING = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current';
const LINK = `underline underline-offset-4 decoration-1 hover:decoration-[3px] ${RING}`;

type Kind = 'post' | 'moment' | 'event';

type Entry =
  | { kind: 'post'; date: string; post: PostSummary }
  | { kind: 'moment'; date: string; moment: MomentSummary }
  | { kind: 'event'; date: string; event: EventSummary };

const RECENT_ENTRIES = 12;

const KINDS: Array<{ kind: Kind; label: string }> = [
  { kind: 'post', label: 'Articles' },
  { kind: 'moment', label: 'Moments' },
  { kind: 'event', label: 'Events' },
];

/** Prints a full-colour cover in the single ink of the page. */
function InkImage({ src, className }: { src: string; className?: string }) {
  return (
    <span className={cx('block overflow-hidden bg-v-acc', className)}>
      <img src={src} alt="" loading="lazy" className="h-full w-full object-cover brightness-110 contrast-125 grayscale mix-blend-screen" />
    </span>
  );
}

function Cover({ base, children }: { base: string; children?: React.ReactNode }) {
  return (
    <aside className="bg-v-acc text-v-accink lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
      <div className="flex min-h-full flex-col justify-between gap-10 p-6 sm:p-9">
        <div>
          <div className="flex items-center justify-between">
            <Link href={`${base}/`} aria-label="Inspired IT, home" className={RING}><LogoMark className="h-11 w-auto" /></Link>
            <ThemeButton className={cx('-mr-2 p-2', RING)} />
          </div>
          <p className="mt-8 font-besley text-[46px] font-semibold leading-[1] tracking-[-.02em] sm:text-[56px]">
            <Link href={`${base}/`} className={RING}>Jeroen Gordijn</Link>
          </p>
          <p className="mt-5 max-w-[32ch] text-[19px] leading-[1.5]">Software architect and AI development advocate. This is my logbook.</p>
          <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[17px]">
            {[
              ['Logbook', `${base}/`],
              ['Articles', `${base}/blog/`],
              ['Events', `${base}/#events`],
              ['About', `${base}/#about`],
              ['Contact', `${base}/#contact`],
            ].map(([label, href]) => <Link key={label} href={href} className={cx(LINK, 'py-1')}>{label}</Link>)}
          </nav>
        </div>
        {children}
      </div>
    </aside>
  );
}

function Shell({ base, side, children }: { base: string; side?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={cx(FONTS.ink, TOKENS, 'min-h-screen bg-v-bg font-literata text-[18px] leading-[1.65] text-v-ink lg:grid lg:grid-cols-[380px_minmax(0,1fr)]')}>
      <Cover base={base}>{side}</Cover>
      <div className="min-w-0">
        {children}
        <footer id="contact" className="scroll-mt-4 bg-v-panel px-6 py-16 sm:px-12 lg:px-16">
          <h2 className="max-w-[20ch] font-besley text-[34px] font-semibold leading-[1.1] sm:text-[44px]">Write to me</h2>
          <p className="mt-4 max-w-[58ch]">{OFFER}</p>
          <p className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-[20px]">
            <a className={LINK} href={LINKEDIN}>LinkedIn</a>
            <a className={LINK} href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a className={LINK} href={GITHUB}>GitHub</a>
            <a className={LINK} href="/rss.xml">RSS</a>
          </p>
        </footer>
      </div>
    </div>
  );
}

function EntryRow({ base, entry, isLead }: { base: string; entry: Entry; isLead: boolean }) {
  const day = Number(entry.date.slice(8));

  return (
    <li className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-3 sm:grid-cols-[72px_minmax(0,1fr)]">
      <span className={cx('tabular-nums', entry.kind === 'post' ? 'pt-1 font-besley text-[24px] font-semibold leading-tight sm:text-[30px]' : 'text-v-mute')}>{day}</span>
      {entry.kind === 'post' && (
        <article>
          <Link href={postHref(base, entry.post.slug)} className={cx('group block', RING)}>
            <h3 className={cx('text-balance font-besley font-semibold leading-[1.08] tracking-[-.015em] decoration-[3px] underline-offset-[6px] group-hover:underline', isLead ? 'text-[38px] sm:text-[58px]' : 'text-[30px] sm:text-[38px]')}>
              {entry.post.title}
            </h3>
            <p className="mt-3 max-w-[60ch] text-[20px] leading-[1.5]">{entry.post.description}</p>
            {entry.post.cover && <InkImage src={entry.post.cover} className={cx('mt-6', isLead ? 'aspect-[1024/572]' : 'aspect-[21/9]')} />}
          </Link>
        </article>
      )}
      {entry.kind === 'moment' && (
        <div
          className="max-w-[62ch] [overflow-wrap:anywhere] [&_a]:underline [&_a]:underline-offset-4 [&_hr]:my-4 [&_hr]:w-10 [&_hr]:border-v-ink [&_img]:my-4 [&_img]:max-h-[420px] [&_img]:border [&_img]:border-v-line [&_li]:list-disc [&_p]:mb-3 [&_pre]:overflow-x-auto [&_pre]:text-[14px] [&_ul]:mb-3 [&_ul]:pl-5"
          dangerouslySetInnerHTML={{ __html: entry.moment.html }}
        />
      )}
      {entry.kind === 'event' && (
        <div className="max-w-[62ch] border-l-[6px] border-v-ink pl-5">
          <h3 className="font-besley text-[22px] font-semibold leading-snug">{entry.event.title}</h3>
          <div className="[&_a]:underline [&_a]:underline-offset-4" dangerouslySetInnerHTML={{ __html: entry.event.html }} />
          {entry.event.dates.length > 1 && <p>{eventDates(entry.event.dates)}</p>}
        </div>
      )}
    </li>
  );
}

function Home({ base, posts, moments, events }: DesignData) {
  const [kinds, setKinds] = useState<Kind[]>(['post', 'moment', 'event']);
  const counts: Record<Kind, number> = { post: posts.length, moment: moments.length, event: events.length };

  const months = useMemo(() => {
    const entries: Entry[] = [
      ...posts.map((post): Entry => ({ kind: 'post', date: post.date, post })),
      ...moments.map((moment): Entry => ({ kind: 'moment', date: moment.date, moment })),
      ...events.map((event): Entry => ({ kind: 'event', date: event.dates[event.dates.length - 1], event })),
    ];
    const byMonth = new Map<string, Entry[]>();
    entries
      .filter((entry) => kinds.includes(entry.kind))
      .sort((a, b) => b.date.localeCompare(a.date))
      .forEach((entry) => {
        const key = entry.date.slice(0, 7);
        byMonth.set(key, [...(byMonth.get(key) || []), entry]);
      });
    return Array.from(byMonth.entries());
  }, [posts, moments, events, kinds]);

  // The first view is short. The month list and the button at the end open the older months.
  const [showAll, setShowAll] = useState(false);
  let count = 0;
  const recent = months.filter(([, entries]) => {
    const isRecent = count < RECENT_ENTRIES;
    count += entries.length;
    return isRecent;
  });
  const shown = showAll ? months : recent;
  const hidden = months.slice(recent.length).reduce((total, [, entries]) => total + entries.length, 0);

  const busiest = Math.max(1, ...months.map(([, entries]) => entries.length));

  const toggle = (kind: Kind) =>
    setKinds((current) => {
      const next = current.includes(kind) ? current.filter((item) => item !== kind) : [...current, kind];
      return next.length === 0 ? [kind] : next;
    });

  return (
    <Shell
      base={base}
      side={
        <nav aria-label="Months" className="hidden lg:block">
          <h2 className="mb-2 text-[16px]">Entries for each month</h2>
          <ul>
            {months.map(([month, entries]) => (
              <li key={month}>
                <a href={`#m-${month}`} onClick={() => flushSync(() => setShowAll(true))} className={cx('group grid grid-cols-[116px_1fr_24px] items-center gap-2 text-[14px] leading-[1.5]', RING)}>
                  <span className="group-hover:underline">{monthYear(`${month}-01`)}</span>
                  <span className="h-[9px]"><span className="block h-full bg-current" style={{ width: `${(entries.length / busiest) * 100}%` }} /></span>
                  <span className="text-right tabular-nums">{entries.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      }
    >
      <main className="px-6 pb-20 pt-8 sm:px-12 lg:px-16 lg:pt-10">
        <h1 className="sr-only">Logbook of Jeroen Gordijn</h1>
        <div role="group" aria-label="Show in the logbook" className="flex flex-wrap gap-2">
          {KINDS.map(({ kind, label }) => (
            <button
              key={kind}
              type="button"
              aria-pressed={kinds.includes(kind)}
              onClick={() => toggle(kind)}
              className={cx('min-h-[42px] border-2 border-v-ink px-4 text-[17px]', RING, kinds.includes(kind) ? 'bg-v-ink text-v-bg' : 'text-v-ink')}
            >
              {label} {counts[kind]}
            </button>
          ))}
        </div>
        {shown.map(([month, entries], monthIndex) => (
          <section key={month} id={`m-${month}`} className="scroll-mt-4">
            <h2 className={cx('mb-7 border-b-2 border-v-ink pb-1 text-[18px]', monthIndex === 0 ? 'mt-8' : 'mt-20')}>{monthYear(`${month}-01`)}</h2>
            <ul className="space-y-10">
              {entries.map((entry, index) => <EntryRow key={`${entry.kind}-${entry.date}-${index}`} base={base} entry={entry} isLead={monthIndex === 0 && index === 0} />)}
            </ul>
          </section>
        ))}
        {!showAll && hidden > 0 && (
          <button type="button" onClick={() => setShowAll(true)} className={cx('mt-14 min-h-[52px] w-full border-2 border-v-ink px-6 text-[19px] hover:bg-v-ink hover:text-v-bg', RING)}>
            Show {hidden} older entries
          </button>
        )}
      </main>

      <section id="events" className="scroll-mt-4 bg-v-acc px-6 py-16 text-v-accink sm:px-12 lg:px-16">
        <h2 className="font-besley text-[34px] font-semibold leading-[1.1] sm:text-[44px]">Events</h2>
        <p className="mt-4 max-w-[60ch]">
          Workshops, hackathons and talks. Together with <a className={LINK} href={JD}>JD</a>, as <a className={LINK} href={AI_TEAM}>The AI-Team</a>.
        </p>
        <ul className="mt-8 columns-1 gap-x-14 xl:columns-2">
          {events.map((event) => (
            <li key={event.slug} className="flex break-inside-avoid items-baseline justify-between gap-5 border-b border-current py-2.5">
              <span className="font-besley text-[21px] font-semibold">{event.title}</span>
              <span className="shrink-0 text-[16px]">{eventDates(event.dates)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="grid scroll-mt-4 gap-x-12 gap-y-8 px-6 py-16 sm:px-12 lg:px-16 xl:grid-cols-[260px_minmax(0,1fr)]">
        <InkImage src="/images/profile_pic_front.png" className="aspect-square max-w-[260px]" />
        <div>
          <h2 className="font-besley text-[34px] font-semibold leading-[1.1] sm:text-[44px]">About me</h2>
          <p className="mt-4 max-w-[62ch]">{MISSION}</p>
          <p className="mt-4 max-w-[62ch]">{FOCUS}</p>
          <div className="mt-9 grid gap-x-12 gap-y-9 md:grid-cols-2">
            <div>
              <h3 className="font-besley text-[23px] font-semibold">Work</h3>
              <ul className="mt-2 space-y-4">
                {JOBS.map((job) => <li key={job.client}><strong>{job.client}</strong>, {job.period}<br />{job.role}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-besley text-[23px] font-semibold">Services</h3>
              <ul className="mt-2 space-y-4">
                {SERVICES.map((service) => <li key={service.title}><strong>{service.title}</strong><br />{service.text}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}

function Blog({ base, posts, tags }: DesignData) {
  const filter = usePostFilter(posts);
  const years = Array.from(new Set(filter.results.map((post) => yearOf(post.date))));

  return (
    <Shell
      base={base}
      side={
        <div>
          <label htmlFor="ink-search" className="text-[17px]">Search articles</label>
          <input
            id="ink-search"
            type="search"
            value={filter.term}
            onChange={(event) => filter.setTerm(event.target.value)}
            className={cx('mt-1 h-12 w-full border-2 border-current bg-transparent px-3 text-[18px]', RING)}
          />
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[17px]">
            {[null, ...tags].map((tag) => (
              <button key={tag || 'all'} type="button" aria-pressed={filter.tag === tag} onClick={() => filter.setTag(tag)} className={cx('py-0.5', RING, filter.tag === tag ? 'bg-white px-2 text-[#2430c4]' : 'hover:underline')}>
                {tag || 'All'}
              </button>
            ))}
          </div>
        </div>
      }
    >
      <main className="px-6 pb-20 pt-8 sm:px-12 lg:px-16 lg:pt-10">
        <h1 className="font-besley text-[44px] font-semibold leading-none tracking-[-.02em] sm:text-[64px]">Articles</h1>
        {filter.results.length === 0 && <p className="mt-8">No article matches. Try another word or topic.</p>}
        {years.map((year) => (
          <section key={year} className="mt-10">
            <h2 className="border-b-2 border-v-ink pb-1 text-[18px]">{year}</h2>
            <ul>
              {filter.results.filter((post) => yearOf(post.date) === year).map((post) => (
                <li key={post.slug} className="border-b border-v-line">
                  <Link href={postHref(base, post.slug)} className={cx('group flex items-start gap-7 py-5', RING)}>
                    <span className="min-w-0 flex-1">
                      <span className="block font-besley text-[26px] font-semibold leading-[1.15] decoration-2 underline-offset-4 group-hover:underline">{post.title}</span>
                      <span className="mt-1.5 block">{post.description}</span>
                      <span className="mt-1 block text-[16px] text-v-mute">{shortDate(post.date)}, {post.readingTime} min</span>
                    </span>
                    {post.cover && <InkImage src={post.cover} className="hidden aspect-[4/3] w-[168px] shrink-0 md:block" />}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </Shell>
  );
}

const PROSE = [
  'text-[19px] leading-[1.72]',
  '[&_h2]:mt-[1.8em] [&_h2]:mb-[.5em] [&_h2]:font-besley [&_h2]:text-[29px] [&_h2]:font-semibold [&_h2]:leading-[1.15]',
  '[&_h3]:mt-[1.5em] [&_h3]:mb-[.4em] [&_h3]:font-besley [&_h3]:text-[22px] [&_h3]:font-semibold',
  '[&_a:not(.heading-anchor)]:underline [&_a]:underline-offset-4',
  '[&_:not(pre)>code]:bg-v-panel [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:text-[.85em]',
  '[&_blockquote]:my-9 [&_blockquote]:font-besley [&_blockquote]:text-[25px] [&_blockquote]:italic [&_blockquote]:leading-[1.4]',
  // Code is printed in the same ink: no syntax colours, only weight.
  '[&_pre.hljs]:!rounded-none [&_pre.hljs]:!bg-v-panel [&_pre_span]:!text-inherit [&_.hljs]:!text-v-ink [&_.hljs-keyword]:font-bold [&_.hljs-comment]:italic',
  '[&_.admonition]:!border-v-ink [&_.admonition]:!bg-v-panel [&_.admonition-title]:!text-v-ink [&_.admonition]:!rounded-none',
].join(' ');

function Post({ base, post, related, newer, older }: PostPageData) {
  return (
    <Shell
      base={base}
      side={
        post.headings.length > 1 && (
          <nav className="hidden lg:block">
            <h2 className="text-[17px] font-semibold">In this article</h2>
            <ul className="mt-2 text-[17px] leading-snug">
              {post.headings.map((heading) => <li key={heading.id} className="py-1"><a href={`#${heading.id}`} className={LINK}>{heading.text}</a></li>)}
            </ul>
          </nav>
        )
      }
    >
      <main className="px-6 pb-20 pt-8 sm:px-12 lg:px-16 lg:pt-12">
        <article className="max-w-[720px]">
          <p>{longDate(post.date)}, {post.readingTime} min</p>
          <h1 className="mt-3 text-balance font-besley text-[42px] font-semibold leading-[1.03] tracking-[-.02em] sm:text-[62px]">{post.title}</h1>
          <p className="mt-5 text-[22px] italic leading-[1.5]">{post.description}</p>
          {post.cover && <InkImage src={post.cover} className="mt-8 aspect-[1024/572]" />}
          <Prose post={post} className={cx(PROSE, 'mt-9')} />
        </article>
        <nav className="mt-14 max-w-[720px] border-t-2 border-v-ink pt-6">
          <ul className="space-y-3">
            {older && <li>Before this: <Link className={LINK} href={postHref(base, older.slug)}>{older.title}</Link></li>}
            {newer && <li>After this: <Link className={LINK} href={postHref(base, newer.slug)}>{newer.title}</Link></li>}
            {related.filter((item) => item.slug !== older?.slug && item.slug !== newer?.slug).map((item) => (
              <li key={item.slug}>Related: <Link className={LINK} href={postHref(base, item.slug)}>{item.title}</Link></li>
            ))}
          </ul>
        </nav>
      </main>
    </Shell>
  );
}

const Ink = { Home, Blog, Post };
export default Ink;
