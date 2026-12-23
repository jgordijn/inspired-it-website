import React, { useEffect, useState } from 'react';
import Icon from './Icon';
import Viewport from './Viewport';

export interface Option {
  code: string;
  author: 'Ada' | 'Claude';
  name: string;
  href: string;
}

export interface GalleryProps {
  ada: Option[];
  claude: Option[];
  article: string | null;
}

type Filter = 'all' | 'ada' | 'claude' | 'saved';
type Page = 'home' | 'blog' | 'article';
type Pair = [Option, Option];

const SAVED_KEY = 'inspired-it:designs';

export default function Gallery({ ada, claude, article }: GalleryProps) {
  const options = [...ada, ...claude];
  const rows = Array.from({ length: Math.max(ada.length, claude.length) }, (_, index) =>
    [ada[index], claude[index]].filter(Boolean)).flat();
  const [filter, setFilter] = useState<Filter>('all');
  const [page, setPage] = useState<Page>('home');
  const [mobile, setMobile] = useState(false);
  const [pair, setPair] = useState<Pair | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const group = params.get('set');
    const view = params.get('page');
    if (group === 'ada' || group === 'claude' || group === 'saved') setFilter(group);
    if (view === 'blog' || (view === 'article' && article)) setPage(view);
    setMobile(params.get('size') === 'mobile');
    const [left, right] = (params.get('pair') || '').split('.').map(code =>
      [...ada, ...claude].find(option => option.code === code));
    if (left && right && left !== right) setPair([left, right]);
    try {
      const codes: unknown = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
      if (Array.isArray(codes)) setSaved([...ada, ...claude].map(o => o.code).filter(code => codes.includes(code)));
    } catch { /* Bookmarks can also be kept for just this visit. */ }
    setReady(true);
  }, [ada, claude, article]);

  useEffect(() => {
    if (!ready) return;
    const url = new URL(location.href);
    url.search = '';
    if (filter !== 'all') url.searchParams.set('set', filter);
    if (page !== 'home') url.searchParams.set('page', page);
    if (mobile) url.searchParams.set('size', 'mobile');
    if (pair) url.searchParams.set('pair', pair.map(o => o.code).join('.'));
    window.history.replaceState(window.history.state, '', url);
  }, [ready, filter, page, mobile, pair]);

  useEffect(() => {
    if (!ready || !location.hash) return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [ready]);

  const favorites = rows.filter(o => saved.includes(o.code));
  const groups = [
    { key: 'all', label: 'Alle', items: rows },
    { key: 'ada', label: 'Ada', items: ada },
    { key: 'claude', label: 'Claude', items: claude },
    { key: 'saved', label: 'Favorieten', items: favorites },
  ] as const;
  const active = pair || groups.find(group => group.key === filter)!.items;
  const suffix = page === 'home' ? '' : page === 'article' ? `blog/${article}/` : 'blog/';

  function save(code: string): void {
    const next = saved.includes(code) ? saved.filter(key => key !== code) : [...saved, code];
    setSaved(next);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch { /* Keep in memory. */ }
  }

  function compare(choice?: Option): void {
    if (pair) {
      setPair(null);
    } else if (choice) {
      const index = (choice.author === 'Ada' ? ada : claude).indexOf(choice);
      setPair([ada[index] || ada[0], claude[index] || claude[0]]);
    } else {
      const [first, second] = favorites.length >= 2 ? favorites : active.length >= 2 ? active : rows;
      setPair([first, second]);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function select(index: number, code: string): void {
    const choice = options.find(o => o.code === code);
    if (!pair || !choice) return;
    const next: Pair = [...pair];
    if (next[1 - index] === choice) next[1 - index] = next[index];
    next[index] = choice;
    setPair(next);
  }

  return (
    <div lang="nl" className="ada-ui min-h-screen bg-[#f7f7f5] text-[#222321]">
      <header className="bg-white border-b border-[#e5e5e1]">
        <div className="mx-auto max-w-[1660px] px-[4%] py-5 flex items-center justify-between gap-4">
          <h1 className="flex items-center gap-2 sm:gap-3 text-xl font-bold tracking-[-0.045em]">
            <span className="grid place-items-center w-8 h-8 bg-[#222321] text-white rounded-lg"><Icon name="compare" /></span>
            <span className="hidden sm:inline">Inspired IT<span aria-hidden="true" className="font-normal mx-2 text-[#767770]">/</span></span>
            Ontwerpen
          </h1>
          <a href="/" className="ada-more" target="_blank" rel="noopener">Huidige site <Icon name="diagonal" className="w-4 h-4" /></a>
        </div>
      </header>
      <div className="sticky top-0 z-10 bg-[#f7f7f5]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1660px] px-[4%] py-4 sm:py-6 flex items-center justify-between gap-3 flex-wrap">
          {pair ? (
            <button type="button" className="ada-more py-2" onClick={() => compare()}>
              <Icon name="left" className="w-4 h-4" /> Terug naar overzicht
            </button>
          ) : (
            <div className="flex items-center gap-1 flex-wrap">
              {groups.map(({ key, label, items }) => (
                <button key={key} type="button" aria-pressed={key === filter} onClick={() => {
                  setFilter(key);
                  window.scrollTo({ top: 0, behavior: 'instant' });
                }}
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-4 py-2 text-[13px] sm:text-sm font-semibold rounded-full text-[#575854] hover:bg-[#e6e6e3] aria-pressed:bg-[#222321] aria-pressed:text-white">
                  {label}<span className="text-xs font-medium">{items.length}</span>
                </button>
              ))}
            </div>
          )}
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <select aria-label="Pagina" className="bg-white h-10 pl-2 pr-1 sm:px-3 text-[13px] sm:text-sm font-medium border border-[#dedfdb] rounded-lg"
              value={page} onChange={event => setPage(event.target.value as Page)}>
              <option value="home">Startpagina</option>
              <option value="blog">Blog</option>
              {article && <option value="article">Artikel</option>}
            </select>
            <div className="inline-flex bg-white border border-[#dedfdb] rounded-lg p-0.5">
              {(['desktop', 'phone'] as const).map(icon => (
                <button key={icon} type="button" aria-label={icon === 'desktop' ? 'Desktop' : 'Mobiel'}
                  title={icon === 'desktop' ? 'Desktop' : 'Mobiel'} aria-pressed={mobile === (icon === 'phone')}
                  className="p-2 text-[#63655e] hover:text-black aria-pressed:bg-[#eeeeeb] aria-pressed:text-black rounded-md" onClick={() => setMobile(icon === 'phone')}>
                  <Icon name={icon} className="w-[18px] h-[18px]" />
                </button>
              ))}
            </div>
            {!pair && <button type="button" onClick={() => compare()} className="inline-flex items-center gap-2 px-3 sm:px-4 h-10 rounded-lg text-[13px] sm:text-sm font-semibold bg-[#222321] hover:bg-[#43453f] text-white">
              <Icon name="compare" className="hidden sm:block w-4 h-4" /> Vergelijk
            </button>}
          </div>
        </div>
      </div>
      <main className={`mx-auto px-[4%] pb-20 ${mobile ? 'max-w-[970px]' : 'max-w-[1660px]'}`}>
        {!active.length ? (
          <section className="text-center py-24">
            <Icon name="heart" className="w-8 h-8 mx-auto" />
            <h2 className="mt-4 font-bold text-xl">Hier komen je favorieten</h2>
            <p className="mt-2 text-[#53544e]">Klik op het hartje bij een ontwerp om het hier te bewaren.</p>
            <button className="mt-5 text-sm font-bold underline" onClick={() => setFilter('all')}>Alle ontwerpen</button>
          </section>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {active.map((option, index) => {
              const { code, name, author } = option;
              const url = option.href + suffix;
              const label = `${code} · ${name} (${author})`;
              const marked = saved.includes(code);
              return (
                <section key={code} id={code} className="scroll-mt-40 min-w-0 overflow-hidden rounded-xl border border-[#dedfdb] bg-white shadow-[0_2px_4px_#24271806]">
                  <div className="flex gap-2 justify-between items-center py-3 px-3 sm:px-4 border-b border-[#e5e5e1]">
                    {pair ? (
                      <select value={code} aria-label={index ? 'Rechter ontwerp' : 'Linker ontwerp'}
                        onChange={event => select(index, event.target.value)} className="min-w-0 w-full max-w-[280px] px-1 py-1.5 text-sm font-bold rounded-md bg-white">
                        {options.map(o => <option value={o.code} key={o.code}>{o.code} · {o.name} ({o.author})</option>)}
                      </select>
                    ) : (
                      <h2 className="flex gap-2.5 items-center min-w-0">
                        <span className="rounded-md font-mono font-semibold text-xs p-2 leading-none bg-[#efefec]">{code}</span>
                        <span className="truncate text-[15px] sm:text-[17px] font-bold tracking-tight">{name}</span>
                        <span className="text-[13px] text-[#676960]">{author}</span>
                      </h2>
                    )}
                    <div className="flex items-center gap-1">
                      <button type="button" className="p-2 rounded-md hover:bg-[#efefec] aria-pressed:text-[#ba3b42]"
                        aria-label={`Favoriet ${code}`} title={marked ? 'Uit favorieten halen' : 'Als favoriet opslaan'} aria-pressed={marked} onClick={() => save(code)}>
                        <Icon name="heart" className={`h-[18px] w-[18px] ${marked ? 'fill-current' : ''}`} />
                      </button>
                      {!pair && <button type="button" aria-label={`Vergelijk ${code}`} title="Dit paar vergelijken" onClick={() => compare(option)}
                        className="p-2 rounded-md hover:bg-[#efefec]"><Icon name="compare" className="h-[18px] w-[18px]" /></button>}
                      <a href={url} target="_blank" rel="noopener" title="Open in een nieuw tabblad" aria-label={`Open ${label}`}
                        className="p-2 rounded-md hover:bg-[#efefec]"><Icon name="diagonal" className="h-[18px] w-[18px]" /></a>
                    </div>
                  </div>
                  <div className={`relative ${mobile ? 'bg-[#eeefec] px-3 py-5' : ''}`}>
                    {ready ? <Viewport title={label} interactive={!!pair} url={url} mobile={mobile} />
                      : <div className="aspect-[3/2] bg-[#ebece9]" />}
                    {!pair && <a className="absolute inset-0" tabIndex={-1} aria-hidden="true" href={url} target="_blank" rel="noopener" />}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
