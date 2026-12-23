import React from 'react';
import Link from 'next/link';
import type { DesignData, PostPageData, PostSummary } from '../types';
import { FOCUS, GITHUB, JD, AI_TEAM, EMAIL, JOBS, LINKEDIN, MISSION, OFFER, SERVICES } from '../site';
import { FONTS } from '../shared/fonts';
import { cx, eventDates, longDate, shortDate, yearOf } from '../shared/format';
import { navItems, postHref } from '../shared/nav';
import { usePostFilter } from '../shared/usePostFilter';
import LogoMark from '../shared/LogoMark';
import Prose from '../shared/Prose';
import ThemeButton from '../shared/ThemeButton';

const TOKENS = [
  '[--v-bg:#ffffff] [--v-panel:#e8f0f6] [--v-ink:#0e2a41] [--v-mute:#4a6478] [--v-line:#c5d5e2] [--v-acc:#ff6b3d] [--v-accink:#0b1d2c]',
  'dark:[--v-bg:#0b1d2c] dark:[--v-panel:#122e45] dark:[--v-ink:#eaf3fa] dark:[--v-mute:#9fb8cb] dark:[--v-line:#28475f]',
].join(' ');

// The 45 degree cut of the logo is the one shape of this variant.
const CUT_S = '[clip-path:polygon(0_0,100%_0,100%_calc(100%-14px),calc(100%-14px)_100%,0_100%)]';
const CUT_L = '[clip-path:polygon(0_0,100%_0,100%_calc(100%-72px),calc(100%-72px)_100%,0_100%)]';
const CUT_L_REV = '[clip-path:polygon(72px_0,100%_0,100%_100%,0_100%,0_72px)]';
const WRAP = 'mx-auto w-full max-w-[1240px] px-5 sm:px-8';
const H2 = 'text-[30px] sm:text-[40px] font-bold leading-[1.08] [font-stretch:112%] tracking-[-.015em] text-balance';
const FOCUS_RING = 'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-v-acc';
const LINK = `underline decoration-v-acc decoration-2 underline-offset-4 hover:decoration-4 ${FOCUS_RING}`;

function Button({ href, children, quiet }: { href: string; children: React.ReactNode; quiet?: boolean }) {
  return (
    <a
      href={href}
      className={cx(
        'inline-block px-6 py-3.5 font-semibold transition-colors',
        CUT_S,
        quiet ? 'bg-[#2a5a80] text-white hover:bg-[#356a94]' : 'bg-v-acc text-[#0b1d2c] hover:bg-[#ff855f]'
      )}
    >
      {children}
    </a>
  );
}

function Header({ base }: { base: string }) {
  return (
    <header className={cx(WRAP, 'relative z-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 text-white')}>
      <Link href={`${base}/`} className={cx('flex items-center gap-3 text-[21px] font-bold [font-stretch:112%]', FOCUS_RING)}>
        <LogoMark className="h-9 w-auto" dotClassName="fill-v-acc" />
        Inspired IT
      </Link>
      <nav className="flex items-center gap-4 text-[15px] font-medium sm:gap-7 sm:text-base">
        {navItems(base).map((item) => (
          <Link key={item.label} href={item.href} className={cx('py-2 underline-offset-8 decoration-v-acc decoration-2 hover:underline', FOCUS_RING)}>
            {item.label}
          </Link>
        ))}
        <ThemeButton className={cx('-mr-2 p-2', FOCUS_RING)} />
      </nav>
    </header>
  );
}

function Shell({ base, hero, children }: { base: string; hero: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={cx(FONTS.cut, TOKENS, 'min-h-screen bg-v-bg font-archivo text-[17px] leading-[1.6] text-v-ink')}>
      <div className="relative overflow-hidden bg-[#143a59]">
        <Header base={base} />
        {hero}
      </div>
      <main>{children}</main>
      <footer id="contact" className="relative overflow-hidden bg-[#143a59] text-white">
        <LogoMark className="absolute -bottom-24 right-[4%] h-[440px] w-auto text-[#1d4b70]" dotClassName="fill-[#1d4b70]" />
        <div className={cx(WRAP, 'relative py-20')}>
          <h2 className={cx(H2, 'max-w-[18ch]')}>Ready to develop faster with AI?</h2>
          <p className="mt-5 max-w-[54ch] text-[#d5e4f0]">{OFFER}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={LINKEDIN}>Connect on LinkedIn</Button>
            <Button href={`mailto:${EMAIL}`} quiet>{EMAIL}</Button>
          </div>
          <p className="mt-16 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-[#b9cfdf]">
            <span>Inspired IT, Hilversum</span>
            <a className={LINK} href={GITHUB}>GitHub</a>
            <a className={LINK} href="/rss.xml">RSS feed</a>
            <a className={LINK} href="/moments-rss.xml">Moments RSS</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

function Meta({ post }: { post: PostSummary }) {
  return (
    <p className="text-[15px] text-v-mute">
      {shortDate(post.date)} · {post.readingTime} min · {post.tags.slice(0, 3).join(', ')}
    </p>
  );
}

function Home({ base, posts, moments, events }: DesignData) {
  const lead = posts.find((post) => post.cover) || posts[0];
  const rest = posts.filter((post) => post !== lead).slice(0, 6);

  return (
    <Shell
      base={base}
      hero={
        <>
          <LogoMark
            className="absolute left-[56%] top-28 h-[115%] w-auto text-[#1d4b70] max-md:left-[80%] max-md:top-[300px] max-md:h-[70%]"
            dotClassName="fill-v-acc"
          />
          <div className={cx(WRAP, 'relative pb-40 pt-16 text-white sm:pt-24 md:pb-56')}>
            <h1 className="max-w-[12ch] text-balance text-[44px] font-extrabold leading-[1.02] tracking-[-.02em] [font-stretch:114%] sm:text-[68px]">
              I help software teams work with AI
            </h1>
            <p className="mt-7 max-w-[46ch] text-[18px] text-[#d5e4f0] sm:text-[20px]">
              I am Jeroen Gordijn, AI development advocate and software architect. Since 2005 I combine architecture with hands-on delivery.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={LINKEDIN}>Connect on LinkedIn</Button>
              <Button href={`${base}/blog/`} quiet>Read the blog</Button>
            </div>
          </div>
        </>
      }
    >
      <section className={cx(WRAP, 'relative -mt-24 md:-mt-40')}>
        <Link href={postHref(base, lead.slug)} className={cx('group grid items-end gap-x-10 gap-y-6 md:grid-cols-12', FOCUS_RING)}>
          <div className={cx('md:col-span-8', CUT_L)}>
            <img src={lead.cover || ''} alt="" className="aspect-[1024/572] w-full object-cover" />
          </div>
          <div className="md:col-span-4 md:pb-2">
            <Meta post={lead} />
            <h2 className="mt-2 text-[28px] font-bold leading-[1.1] tracking-[-.01em] [font-stretch:108%] decoration-v-acc decoration-4 underline-offset-[6px] group-hover:underline sm:text-[34px]">
              {lead.title}
            </h2>
            <p className="mt-3 text-v-mute">{lead.description}</p>
          </div>
        </Link>
      </section>

      <section className={cx(WRAP, 'py-20')}>
        <div className="grid gap-x-14 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <article key={post.slug}>
              <Meta post={post} />
              <h3 className="mt-1.5 text-[21px] font-bold leading-[1.2]">
                <Link href={postHref(base, post.slug)} className={cx('decoration-v-acc decoration-2 underline-offset-4 hover:underline', FOCUS_RING)}>
                  {post.title}
                </Link>
              </h3>
              <p className="mt-2 text-v-mute">{post.description}</p>
            </article>
          ))}
        </div>
        <p className="mt-12 text-[18px] font-semibold">
          <Link href={`${base}/blog/`} className={LINK}>All {posts.length} articles</Link>
        </p>
      </section>

      <section className="bg-v-panel">
        <div className={cx(WRAP, 'grid gap-x-14 gap-y-10 py-20 lg:grid-cols-12')}>
          <h2 className={cx(H2, 'lg:col-span-4')}>What I do for your team</h2>
          <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:col-span-8">
            {SERVICES.map((service) => (
              <div key={service.title} className="relative pl-8">
                <span className="absolute left-0 top-[7px] h-3.5 w-3.5 bg-v-acc" aria-hidden="true" />
                <dt className="text-[20px] font-bold leading-tight">{service.title}</dt>
                <dd className="mt-2 text-v-mute">{service.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="events" className={cx(WRAP, 'grid scroll-mt-6 gap-x-14 gap-y-10 py-20 lg:grid-cols-12')}>
        <div className="lg:col-span-6">
          <h2 className={H2}>Workshops, hackathons and talks</h2>
          <p className="mt-5 max-w-[52ch] text-v-mute">
            Together with <a className={cx(LINK, 'text-v-ink')} href={JD}>JD</a>, as <a className={cx(LINK, 'text-v-ink')} href={AI_TEAM}>The AI-Team</a>, I run events that bring AI-driven development into an organisation.
          </p>
          <img
            src="/images/events/ahold-delhaize-devai-day.jpg"
            alt="Group photo at Ahold Delhaize DevAI Day with Microsoft"
            className={cx('mt-9 aspect-[1206/577] w-full object-cover', CUT_L_REV)}
          />
        </div>
        <ul className="self-end lg:col-span-6">
          {events.map((event) => (
            <li key={event.slug} className="flex items-baseline justify-between gap-6 border-b border-v-line py-3 first:border-t">
              <span className="text-[19px] font-semibold">{event.title}</span>
              <span className="shrink-0 text-[15px] text-v-mute">{eventDates(event.dates)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="moments" className="scroll-mt-6 border-t border-v-line">
        <div className={cx(WRAP, 'py-20')}>
          <h2 className={H2}>Moments</h2>
          <p className="mt-3 text-v-mute">Quick thoughts, observations and links.</p>
          <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-3">
            {moments.slice(0, 6).map((moment) => (
              <article key={moment.date}>
                <h3 className="text-[15px] font-bold">{longDate(moment.date)}</h3>
                <div
                  className="mt-2 [overflow-wrap:anywhere] [&_a]:underline [&_a]:decoration-v-acc [&_a]:decoration-2 [&_a]:underline-offset-4 [&_img]:my-3 [&_p]:mb-3"
                  dangerouslySetInnerHTML={{ __html: moment.html }}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-6 bg-v-panel">
        <div className={cx(WRAP, 'grid gap-x-14 gap-y-10 py-20 lg:grid-cols-12')}>
          <div className="lg:col-span-4">
            <img src="/images/profile_pic_front.png" alt="Jeroen Gordijn" className={cx('aspect-square w-full max-w-[380px] object-cover', CUT_L)} />
          </div>
          <div className="lg:col-span-8">
            <h2 className={H2}>Architect who still builds</h2>
            <p className="mt-5 max-w-[64ch]">{MISSION}</p>
            <p className="mt-4 max-w-[64ch]">{FOCUS}</p>
            <ul className="mt-10 grid gap-x-12 gap-y-7 sm:grid-cols-2">
              {JOBS.map((job) => (
                <li key={job.client}>
                  <h3 className="text-[19px] font-bold">{job.client}</h3>
                  <p className="text-[15px] text-v-mute">{job.role}, {job.period}</p>
                  <p className="mt-1.5">{job.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </Shell>
  );
}

function PageHero({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <>
      <LogoMark className="absolute left-[74%] top-24 h-[110%] w-auto text-[#1d4b70] max-md:hidden" dotClassName="fill-v-acc" />
      <div className={cx(WRAP, 'relative pb-14 pt-12 text-white sm:pt-16')}>
        <h1 className="max-w-[20ch] text-[38px] font-extrabold leading-[1.05] tracking-[-.02em] [font-stretch:112%] text-balance sm:text-[56px]">{title}</h1>
        {children}
      </div>
    </>
  );
}

function Blog({ base, posts, tags }: DesignData) {
  const filter = usePostFilter(posts);
  const years = Array.from(new Set(filter.results.map((post) => yearOf(post.date))));

  return (
    <Shell
      base={base}
      hero={
        <PageHero title="Blog">
          <p className="mt-4 max-w-[52ch] text-[#d5e4f0]">About AI-assisted development, software architecture and the Kotlin ecosystem.</p>
        </PageHero>
      }
    >
      <div className={cx(WRAP, 'grid gap-x-14 gap-y-10 py-14 lg:grid-cols-12')}>
        <aside className="lg:sticky lg:top-8 lg:col-span-3 lg:self-start">
          <label htmlFor="cut-search" className="font-bold">Search</label>
          <input
            id="cut-search"
            type="search"
            value={filter.term}
            onChange={(event) => filter.setTerm(event.target.value)}
            className={cx('mt-2 w-full border-2 border-v-ink bg-v-bg px-3 py-2.5', FOCUS_RING)}
          />
          <h2 className="mt-7 font-bold">Topics</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {[null, ...tags].map((tag) => (
              <button
                key={tag || 'all'}
                type="button"
                aria-pressed={filter.tag === tag}
                onClick={() => filter.setTag(tag)}
                className={cx(
                  'px-3 py-1.5 text-[15px] transition-colors',
                  FOCUS_RING,
                  filter.tag === tag ? 'bg-[#143a59] text-white dark:bg-v-acc dark:text-[#0b1d2c]' : 'bg-v-panel hover:bg-v-line'
                )}
              >
                {tag || 'All'}
              </button>
            ))}
          </div>
        </aside>
        <div className="lg:col-span-9">
          {filter.results.length === 0 && <p>No article matches this search. Try another word or topic.</p>}
          {years.map((year) => (
            <section key={year} className="mb-14">
              <h2 className={cx(H2, 'mb-2')}>{year}</h2>
              {filter.results.filter((post) => yearOf(post.date) === year).map((post) => (
                <article key={post.slug} className="border-b border-v-line">
                  <Link href={postHref(base, post.slug)} className={cx('group flex items-start gap-8 py-7', FOCUS_RING)}>
                    <div className="min-w-0 flex-1">
                      <Meta post={post} />
                      <h3 className="mt-1 text-[24px] font-bold leading-[1.15] [font-stretch:106%] decoration-v-acc decoration-[3px] underline-offset-4 group-hover:underline">{post.title}</h3>
                      <p className="mt-2 max-w-[60ch] text-v-mute">{post.description}</p>
                    </div>
                    {post.cover && (
                      <img src={post.cover} alt="" loading="lazy" className="hidden aspect-[16/9] w-[220px] shrink-0 object-cover [clip-path:polygon(0_0,100%_0,100%_calc(100%-32px),calc(100%-32px)_100%,0_100%)] sm:block" />
                    )}
                  </Link>
                </article>
              ))}
            </section>
          ))}
        </div>
      </div>
    </Shell>
  );
}

const PROSE = [
  'text-[18px] leading-[1.7]',
  '[&_h2]:mt-[1.8em] [&_h2]:mb-[.6em] [&_h2]:text-[28px] [&_h2]:font-bold [&_h2]:leading-[1.15] [&_h2]:[font-stretch:110%]',
  '[&_h3]:mt-[1.6em] [&_h3]:mb-[.5em] [&_h3]:text-[21px] [&_h3]:font-bold',
  '[&_a:not(.heading-anchor)]:underline [&_a]:decoration-v-acc [&_a]:decoration-2 [&_a]:underline-offset-4',
  '[&_:not(pre)>code]:bg-v-panel [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:text-[.88em]',
  '[&_blockquote]:my-8 [&_blockquote]:bg-v-panel [&_blockquote]:px-7 [&_blockquote]:py-5 [&_blockquote>p]:mb-0',
  '[&_li]:marker:text-v-acc [&_pre]:!rounded-none [&_disclaimer]:text-v-mute [&_hr]:my-10 [&_hr]:border-v-line',
].join(' ');

function Post({ base, post, related, newer, older }: PostPageData) {
  return (
    <Shell
      base={base}
      hero={
        <PageHero title={post.title}>
          <p className="mt-5 max-w-[52ch] text-[19px] text-[#d5e4f0]">{post.description}</p>
          <p className={cx('mt-5 text-[15px] text-[#b9cfdf]', post.cover && 'sm:mb-24')}>
            {longDate(post.date)} · {post.readingTime} min · {post.tags.join(', ')}
          </p>
        </PageHero>
      }
    >
      <div className={cx(WRAP, 'grid gap-x-14 pb-20 lg:grid-cols-12', post.cover ? '' : 'pt-14')}>
        {post.cover && (
          <img src={post.cover} alt="" className={cx('-mt-6 mb-12 w-full object-cover sm:-mt-28 lg:col-span-10', CUT_L)} />
        )}
        <article className="min-w-0 max-w-[700px] lg:col-span-8 lg:row-start-2">
          <Prose post={post} className={PROSE} />
          <nav className="mt-14 grid gap-6 border-t-2 border-v-ink pt-6 sm:grid-cols-2">
            {older && <p><span className="block text-[15px] text-v-mute">Previous</span><Link className={cx(LINK, 'font-semibold')} href={postHref(base, older.slug)}>{older.title}</Link></p>}
            {newer && <p className="sm:col-start-2 sm:text-right"><span className="block text-[15px] text-v-mute">Next</span><Link className={cx(LINK, 'font-semibold')} href={postHref(base, newer.slug)}>{newer.title}</Link></p>}
          </nav>
        </article>
        <aside className="mt-14 lg:sticky lg:top-8 lg:col-span-4 lg:row-start-2 lg:mt-2 lg:self-start">
          {post.headings.length > 1 && (
            <nav className="mb-10 hidden lg:block">
              <h2 className="font-bold">In this article</h2>
              <ul className="mt-2 border-l-2 border-v-line text-[15px]">
                {post.headings.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`} className={cx('-ml-0.5 block border-l-2 border-transparent py-1 pl-4 hover:border-v-acc', FOCUS_RING)}>{heading.text}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <h2 className="font-bold">Related</h2>
          <ul className="mt-2 space-y-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={postHref(base, item.slug)} className={LINK}>{item.title}</Link>
                <span className="block text-[15px] text-v-mute">{shortDate(item.date)}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Shell>
  );
}

const Cut = { Home, Blog, Post };
export default Cut;
