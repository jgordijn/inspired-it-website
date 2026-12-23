import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import type { DesignData, PostPageData } from '../types';
import { AI_TEAM, EMAIL, FOCUS, GITHUB, JD, JOBS, LINKEDIN, MISSION, OFFER, SERVICES } from '../site';
import { FONTS } from '../shared/fonts';
import { cx, eventDates, longDate } from '../shared/format';
import { postHref } from '../shared/nav';
import { matchesTerm } from '../shared/usePostFilter';
import { useTheme } from '../shared/useTheme';
import Prose from '../shared/Prose';

const TOKENS = [
  '[--v-bg:#f4f7f8] [--v-panel:#e2eaee] [--v-ink:#12293b] [--v-mute:#52697a] [--v-line:#8fa6b5] [--v-acc:#143a59] [--v-accink:#ffffff] [--t-rose:#b3264f] [--t-leaf:#23703f] [--t-sky:#1a62a8]',
  'dark:[--v-bg:#0f2130] dark:[--v-panel:#1a3244] dark:[--v-ink:#dce9f1] dark:[--v-mute:#93adbf] dark:[--v-line:#456279] dark:[--v-acc:#f7a8b8] dark:[--v-accink:#0f2130] dark:[--t-rose:#f7a8b8] dark:[--t-leaf:#a3d9a5] dark:[--t-sky:#8cc8f2]',
].join(' ');

const ROSE = 'text-[color:var(--t-rose)]';
const LEAF = 'text-[color:var(--t-leaf)]';
const SKY = 'text-[color:var(--t-sky)]';
const RING = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-v-acc';
const LINK = `${SKY} underline underline-offset-4 hover:no-underline ${RING}`;

const LOGO = [
  '█████   ███████████████▛',
  '█████   ██████████████▛',
  '           ██████',
  '█████      ██████',
  '█████      ██████',
  '█████      ██████',
  '█████      ██████',
  '█████      ██████',
  '           ▜█████',
  '▟█████      ▜████',
  '▟██████      ▜███',
].join('\n');

type TabId = 'articles' | 'moments' | 'events' | 'about';

const TABS: Array<{ id: TabId; label: string }> = [
  { id: 'articles', label: 'articles' },
  { id: 'moments', label: 'moments' },
  { id: 'events', label: 'events' },
  { id: 'about', label: 'about' },
];

interface Item {
  key: string;
  title: string;
  meta: string;
  href?: string;
  preview: React.ReactNode;
  search: string;
}

function isTyping(event: KeyboardEvent): boolean {
  const target = event.target as HTMLElement;
  return ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || event.metaKey || event.ctrlKey || event.altKey;
}

/** A box with its title in the border, as in a TUI. */
function Pane({ title, children, className, bodyRef }: { title: string; children: React.ReactNode; className?: string; bodyRef?: React.Ref<HTMLDivElement> }) {
  return (
    <section className={cx('relative min-h-0 min-w-0 border border-v-line pt-3', className)}>
      <h2 className="absolute -top-[13px] left-3 bg-v-bg px-2 text-[16px] font-bold">{title}</h2>
      <div ref={bodyRef} tabIndex={-1} className="h-full overflow-y-auto px-3 pb-4 pt-1 outline-none sm:px-4">{children}</div>
    </section>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return <kbd className="bg-v-accink px-1.5 font-jetbrains font-bold text-v-acc">{children}</kbd>;
}

function StatusBar({ path, info, keys }: { path: string; info: string; keys: Array<[string, string]> }) {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 bg-v-acc px-3 py-1.5 text-[15px] text-v-accink sm:px-4">
      <span><strong>{path}</strong> {info}</span>
      <span className="hidden gap-x-5 lg:flex">
        {keys.map(([key, label]) => <span key={key}><Key>{key}</Key> {label}</span>)}
      </span>
    </footer>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className={cx(FONTS.terminal, TOKENS, 'flex min-h-screen flex-col bg-v-bg font-jetbrains text-[16px] leading-[1.55] text-v-ink lg:h-screen')}>
      {children}
    </div>
  );
}

function useItems(data: DesignData): Record<TabId, Item[]> {
  const { base, posts, moments, events } = data;
  return useMemo(() => {
    const html = 'mt-4 [overflow-wrap:anywhere] [&_a]:text-[color:var(--t-sky)] [&_a]:underline [&_a]:underline-offset-4 [&_hr]:my-4 [&_hr]:border-v-line [&_img]:my-4 [&_img]:max-h-[360px] [&_li]:list-disc [&_p]:mb-4 [&_pre]:overflow-x-auto [&_ul]:mb-4 [&_ul]:pl-6';

    return {
      articles: posts.map((post) => ({
        key: post.slug,
        title: post.title,
        meta: post.date,
        href: postHref(base, post.slug),
        search: '',
        preview: (
          <>
            <h3 className={cx('text-balance text-[24px] font-bold leading-[1.25] sm:text-[28px]', ROSE)}>{post.title}</h3>
            <p className="mt-2 text-v-mute">{longDate(post.date)}, {post.readingTime} min</p>
            <p className={cx('mt-1', LEAF)}>{post.tags.map((tag) => `#${tag.toLowerCase().replace(/\s+/g, '-')}`).join(' ')}</p>
            {post.cover && <img src={post.cover} alt="" className="mt-5 max-h-[300px] w-full border border-v-line object-cover" />}
            <p className="mt-5 max-w-[72ch] font-bold">{post.description}</p>
            <p className="mt-4 max-w-[72ch]">{post.excerpt}</p>
            <p className="mt-5"><Link href={postHref(base, post.slug)} className={LINK}>Open the article</Link></p>
          </>
        ),
      })),
      moments: moments.map((moment) => ({
        key: moment.date,
        title: moment.html.replace(/<[^>]+>/g, ' ').replace(/&\w+;/g, ' ').replace(/\s+/g, ' ').trim() || 'Picture',
        meta: moment.date,
        search: moment.html.replace(/<[^>]+>/g, ' ').toLowerCase(),
        preview: (
          <>
            <h3 className={cx('text-[24px] font-bold', ROSE)}>{longDate(moment.date)}</h3>
            <div className={cx(html, 'max-w-[72ch] text-[18px]')} dangerouslySetInnerHTML={{ __html: moment.html }} />
          </>
        ),
      })),
      events: events.map((event) => ({
        key: event.slug,
        title: event.title,
        meta: event.dates[0],
        search: `${event.title} ${event.html}`.toLowerCase(),
        preview: (
          <>
            <h3 className={cx('text-[24px] font-bold', ROSE)}>{event.title}</h3>
            <p className="mt-1 text-v-mute">{eventDates(event.dates)}</p>
            <div className={cx(html, 'max-w-[72ch]')} dangerouslySetInnerHTML={{ __html: event.html }} />
            {event.image?.startsWith('/') && <img src={event.image} alt={event.imageAlt} className="max-h-[320px] max-w-full border border-v-line bg-white object-contain" />}
            <p className="mt-6 max-w-[72ch]">With <a className={LINK} href={JD}>JD</a>, as <a className={LINK} href={AI_TEAM}>The AI-Team</a>.</p>
          </>
        ),
      })),
      about: [
        {
          key: 'me',
          title: 'who I am',
          meta: 'README',
          search: 'who',
          preview: (
            <div className="max-w-[72ch] space-y-4">
              <h3 className={cx('text-[24px] font-bold', ROSE)}>Jeroen Gordijn</h3>
              <img src="/images/profile_pic_front.png" alt="Jeroen Gordijn" className="aspect-square w-[180px] border border-v-line object-cover" />
              <p>{MISSION}</p>
              <p>{FOCUS}</p>
            </div>
          ),
        },
        {
          key: 'services',
          title: 'what I do for teams',
          meta: 'SERVICES',
          search: 'services',
          preview: (
            <div className="max-w-[72ch]">
              <h3 className={cx('text-[24px] font-bold', ROSE)}>What I do for teams</h3>
              <dl className="mt-4 space-y-4">{SERVICES.map((service) => <div key={service.title}><dt className={cx('font-bold', LEAF)}>{service.title}</dt><dd>{service.text}</dd></div>)}</dl>
            </div>
          ),
        },
        {
          key: 'work',
          title: 'where I worked',
          meta: 'HISTORY',
          search: 'work',
          preview: (
            <div className="max-w-[72ch]">
              <h3 className={cx('text-[24px] font-bold', ROSE)}>Where I worked</h3>
              <ul className="mt-4 space-y-5">{JOBS.map((job) => <li key={job.client}><span className={cx('font-bold', LEAF)}>{job.client}</span> {job.period}<br />{job.role}<br /><span className="text-v-mute">{job.text}</span></li>)}</ul>
            </div>
          ),
        },
        {
          key: 'contact',
          title: 'how to reach me',
          meta: 'CONTACT',
          search: 'contact',
          preview: (
            <div className="max-w-[72ch] space-y-4">
              <h3 className={cx('text-[24px] font-bold', ROSE)}>How to reach me</h3>
              <p>{OFFER}</p>
              <ul className="space-y-1">
                <li><a className={LINK} href={LINKEDIN}>LinkedIn</a></li>
                <li><a className={LINK} href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                <li><a className={LINK} href={GITHUB}>GitHub</a></li>
                <li><a className={LINK} href="/rss.xml">RSS feed</a></li>
              </ul>
            </div>
          ),
        },
      ],
    };
  }, [base, posts, moments, events]);
}

function Browser({ data, withReadme }: { data: DesignData; withReadme: boolean }) {
  const router = useRouter();
  const { toggle } = useTheme();
  const items = useItems(data);
  const [tab, setTab] = useState<TabId>('articles');
  const [selected, setSelected] = useState(0);
  const [term, setTerm] = useState('');
  const [help, setHelp] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  const visible = useMemo(() => {
    if (tab === 'articles') return data.posts.flatMap((post, index) => (matchesTerm(post, term) ? [items.articles[index]] : []));
    return items[tab].filter((item) => item.search.includes(term.toLowerCase()));
  }, [data.posts, items, tab, term]);
  const current = visible[Math.min(selected, visible.length - 1)];

  const openTab = (id: TabId) => {
    setTab(id);
    setSelected(0);
    setTerm('');
  };

  const move = (index: number) => {
    const next = Math.max(0, Math.min(visible.length - 1, index));
    setSelected(next);
    list.current?.children[next]?.scrollIntoView({ block: 'nearest' });
    preview.current?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.slice(1);
      const match = TABS.find((item) => item.id === hash);
      if (match) openTab(match.id);
    };
    onHash();
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setHelp(false);
        search.current?.blur();
        return;
      }
      if (isTyping(event)) return;
      const actions: Record<string, () => void> = {
        j: () => move(selected + 1),
        ArrowDown: () => move(selected + 1),
        k: () => move(selected - 1),
        ArrowUp: () => move(selected - 1),
        g: () => move(0),
        G: () => move(visible.length - 1),
        '/': () => search.current?.focus(),
        t: toggle,
        '?': () => setHelp((open) => !open),
        '1': () => openTab('articles'),
        '2': () => openTab('moments'),
        '3': () => openTab('events'),
        '4': () => openTab('about'),
      };
      // A focused link or button keeps its own Enter key.
      const isControl = (event.target as HTMLElement).closest('a, button');
      if (event.key === 'Enter' && !isControl && current?.href) {
        event.preventDefault();
        router.push(current.href);
      } else if (actions[event.key]) {
        event.preventDefault();
        actions[event.key]();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <Shell>
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-3 pb-5 pt-4 sm:px-4">
        <nav aria-label="Views" className="flex flex-wrap gap-1">
          {TABS.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={tab === item.id} onClick={() => openTab(item.id)} className={cx('min-h-[40px] px-2.5 sm:px-3', RING, tab === item.id ? 'bg-v-acc font-bold text-v-accink' : 'hover:bg-v-panel')}>
              <span className="max-sm:hidden">{index + 1} </span>{item.label}
            </button>
          ))}
        </nav>
        <label className="flex h-10 w-full items-center gap-2 border border-v-line px-3 focus-within:border-v-ink sm:w-[340px]">
          <span className={ROSE} aria-hidden="true">/</span>
          <input
            ref={search}
            type="text"
            aria-label={`Search ${tab}`}
            placeholder={`search ${tab}`}
            value={term}
            onChange={(event) => { setTerm(event.target.value); setSelected(0); }}
            onKeyDown={(event) => { if (event.key === 'Enter') event.currentTarget.blur(); }}
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-v-mute"
          />
        </label>
      </header>

      <main className="grid min-h-0 flex-1 gap-x-4 gap-y-7 px-3 pb-4 sm:px-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className={cx('grid min-h-0 gap-y-7', withReadme ? 'lg:grid-rows-[auto_minmax(0,1fr)]' : 'lg:grid-rows-1')}>
          {withReadme && (
            <Pane title="inspired-it">
              <div className="flex items-center gap-7 py-2">
                <pre aria-hidden="true" className={cx('shrink-0 text-[7px] leading-[1] sm:text-[9px]', ROSE)}>{LOGO}</pre>
                <div>
                  <h1 className="text-[20px] font-bold leading-snug sm:text-[24px]">Jeroen Gordijn</h1>
                  <p className="mt-1">Software architect and AI development advocate. I help teams work with AI.</p>
                </div>
              </div>
            </Pane>
          )}
          <Pane title={`${tab} (${visible.length})`}>
            {visible.length === 0 && <p className="py-2">Nothing matches “{term}”.</p>}
            <ul ref={list}>
              {visible.map((item, index) => {
                const active = item === current;
                const row = cx('flex w-full items-baseline justify-between gap-4 px-2 py-1 text-left max-lg:py-2', active ? 'bg-v-acc text-v-accink' : 'hover:bg-v-panel');
                const content = (
                  <>
                    <span className="min-w-0 lg:truncate max-lg:line-clamp-2">{item.title}</span>
                    <span className={cx('shrink-0 text-[14px]', !active && 'text-v-mute')}>{item.meta}</span>
                  </>
                );
                return (
                  <li key={item.key} onMouseEnter={() => setSelected(index)}>
                    {item.href
                      ? <Link href={item.href} onFocus={() => setSelected(index)} className={row}>{content}</Link>
                      : <button type="button" onFocus={() => setSelected(index)} onClick={() => { setSelected(index); preview.current?.scrollIntoView({ block: 'nearest' }); }} className={row}>{content}</button>}
                  </li>
                );
              })}
            </ul>
          </Pane>
        </div>
        <Pane title={help ? 'help' : 'preview'} bodyRef={preview}>
          {help ? (
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 py-2">
              {[['j k', 'move down, up'], ['g G', 'first, last'], ['enter', 'open the article'], ['1 2 3 4', 'change the view'], ['/', 'search'], ['t', 'light or dark theme'], ['esc', 'leave search or help']].map(([key, text]) => (
                <React.Fragment key={key}><dt className={cx('font-bold', ROSE)}>{key}</dt><dd>{text}</dd></React.Fragment>
              ))}
            </dl>
          ) : (
            <div className="py-2">{current?.preview}</div>
          )}
        </Pane>
      </main>
      <StatusBar path={`~/${tab}`} info={current ? `${visible.indexOf(current) + 1}/${visible.length}` : '0/0'} keys={[['j/k', 'move'], ['enter', 'open'], ['/', 'search'], ['1-4', 'view'], ['t', 'theme'], ['?', 'help']]} />
    </Shell>
  );
}

function Home(data: DesignData) {
  return <Browser data={data} withReadme />;
}

function Blog(data: DesignData) {
  return <Browser data={data} withReadme={false} />;
}

const PROSE = [
  'max-w-[74ch] text-[17px] leading-[1.75]',
  "[&_h2]:mt-[2em] [&_h2]:mb-[.7em] [&_h2]:text-[21px] [&_h2]:font-bold [&_h2]:leading-[1.35] [&_h2]:text-[color:var(--t-rose)] [&_h2]:before:content-['##_'] [&_h2]:before:opacity-60",
  "[&_h3]:mt-[1.6em] [&_h3]:mb-[.5em] [&_h3]:text-[18px] [&_h3]:font-bold [&_h3]:text-[color:var(--t-leaf)] [&_h3]:before:content-['###_'] [&_h3]:before:opacity-60",
  '[&_a:not(.heading-anchor)]:underline [&_a]:text-[color:var(--t-sky)] [&_a]:underline-offset-4',
  '[&_:not(pre)>code]:bg-v-panel [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:text-[color:var(--t-leaf)]',
  '[&_blockquote]:my-7 [&_blockquote]:border [&_blockquote]:border-v-line [&_blockquote]:px-5 [&_blockquote]:py-4 [&_blockquote>p]:mb-0',
  "[&_ul>li]:list-['-_'] [&_ul>li]:marker:text-[color:var(--t-rose)] [&_pre]:!rounded-none [&_img]:border [&_img]:border-v-line [&_disclaimer]:text-v-mute",
].join(' ');

function Post({ base, post, related, newer, older }: PostPageData) {
  const router = useRouter();
  const { toggle } = useTheme();
  const article = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (isTyping(event)) return;
      const scroll = (top: number) => (window.matchMedia('(min-width: 1024px)').matches ? article.current : window)?.scrollBy({ top });
      const actions: Record<string, () => void> = {
        j: () => scroll(120),
        k: () => scroll(-120),
        ' ': () => scroll(600),
        q: () => router.push(`${base}/blog/`),
        Escape: () => router.push(`${base}/blog/`),
        n: () => { if (older) router.push(postHref(base, older.slug)); },
        p: () => { if (newer) router.push(postHref(base, newer.slug)); },
        t: toggle,
      };
      const isControl = (event.target as HTMLElement).closest('a, button');
      if (event.key === ' ' && isControl) return;
      if (actions[event.key]) {
        event.preventDefault();
        actions[event.key]();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <Shell>
      <header className="px-3 pb-6 pt-4 sm:px-4">
        <p className="truncate"><Link href={`${base}/`} className={LINK}>~</Link>/<Link href={`${base}/blog/`} className={LINK}>articles</Link>/{post.slug}.md</p>
      </header>
      <main className="grid min-h-0 flex-1 gap-x-4 gap-y-7 px-3 pb-4 sm:px-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)]">
        <Pane title={`${post.readingTime} min`} bodyRef={article}>
          <article className="mx-auto max-w-[74ch] py-4">
            <h1 className={cx('text-balance text-[28px] font-bold leading-[1.2] sm:text-[38px]', ROSE)}>{post.title}</h1>
            <p className="mt-4 text-[18px] font-bold">{post.description}</p>
            <p className="mt-3 text-v-mute">{longDate(post.date)}</p>
            <p className={LEAF}>{post.tags.map((tag) => `#${tag.toLowerCase().replace(/\s+/g, '-')}`).join(' ')}</p>
            {post.cover && <img src={post.cover} alt="" className="mt-6 w-full border border-v-line" />}
            <Prose post={post} className={cx(PROSE, 'mt-8')} />
          </article>
        </Pane>
        <div className="grid min-h-0 content-start gap-y-7">
          {post.headings.length > 1 && (
            <Pane title="outline" className="max-lg:hidden">
              <ul>{post.headings.map((heading) => <li key={heading.id}><a href={`#${heading.id}`} className={cx('block py-1 hover:bg-v-panel', RING)}>{heading.text}</a></li>)}</ul>
            </Pane>
          )}
          <Pane title="next">
            <ul className="space-y-3 py-1">
              {[older, newer, ...related].filter((item, index, all) => item && all.findIndex((other) => other?.slug === item.slug) === index).slice(0, 4).map((item) => item && (
                <li key={item.slug}><Link href={postHref(base, item.slug)} className={LINK}>{item.title}</Link><span className="block text-[14px] text-v-mute">{item.date}</span></li>
              ))}
            </ul>
          </Pane>
        </div>
      </main>
      <StatusBar path={`${post.slug}.md`} info="" keys={[['j/k', 'scroll'], ['n/p', 'next, previous'], ['t', 'theme'], ['q', 'back']]} />
    </Shell>
  );
}

const Terminal = { Home, Blog, Post };
export default Terminal;
