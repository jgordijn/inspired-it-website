import React, { useState } from 'react';
import { dateLabel, isEdition, link, numberLabel, sectionLabel, SECTIONS } from './catalog';
import Icon from './Icon';
import Identity from './Identity';
import type { Concept, Section } from './catalog';

interface NavigationProps {
  id: Concept;
  current?: Section;
  latest: string;
}

const NAV_STYLE = {
  polder: 'text-[15px] font-semibold',
  signal: 'font-mono text-[13px]',
  gazette: 'font-semibold uppercase tracking-[0.12em] text-xs',
  poster: 'uppercase text-[14px] font-bold tracking-tight',
  arcade: 'font-mono text-sm font-bold tracking-wider uppercase',
  library: 'flex-col text-[16px] font-medium',
  prism: 'font-medium text-[15px]',
};

const CONTACT_STYLE = {
  polder: 'rounded-full border border-current px-5 py-2.5',
  signal: 'text-[var(--accent)]',
  gazette: '',
  poster: 'border-b-2 border-current',
  arcade: 'text-[var(--accent)]',
  library: '',
  prism: 'rounded-full bg-[var(--ink)] px-6 py-3 text-white',
};

const SECTION_ICONS = {
  home: 'home', blog: 'book', moments: 'moment', events: 'calendar', about: 'person', contact: 'envelope',
} as const;

function NavLinks({ id, current }: Pick<NavigationProps, 'id' | 'current'>) {
  if (isEdition(id)) {
    return (
      <>
        {(['blog', 'events', 'moments', 'about'] as const).map(key => (
          <a key={key} href={link(id, key)} aria-current={current === key ? 'page' : undefined}
            className="py-2 hover:text-[var(--accent)] aria-[current]:underline underline-offset-[6px]">
            {key === 'about' ? 'About' : sectionLabel(id, key)}
          </a>
        ))}
      </>
    );
  }
  const sections = Object.entries(SECTIONS);
  if (id === 'library' || id === 'gazette') sections.unshift(['', 'Home']);
  return (
    <>
      {sections.map(([key, label], index) => {
        const active = key === (current || '');
        const contact = key === 'contact';
        return (
          <a key={key} href={link(id, key)} aria-current={active ? 'page' : undefined}
            className={`flex items-center gap-2 hover:underline underline-offset-[5px] ${contact ? CONTACT_STYLE[id] : ''}
              ${id === 'library' ? 'gap-3 px-3 py-2.5 rounded-lg ' + (active ? 'bg-[var(--panel)]' : 'hover:bg-[var(--panel)]') : active ? 'underline' : ''}`}>
            {id === 'library' && <Icon name={SECTION_ICONS[(key || 'home') as keyof typeof SECTION_ICONS]} className="h-[18px] w-[18px]" />}
            {id === 'signal' && !contact && <span className="text-[10px] text-[var(--accent)]">{numberLabel(index)}</span>}
            {label}
            {contact && id !== 'gazette' && id !== 'library' && <Icon name="diagonal" className="h-4 w-4" />}
          </a>
        );
      })}
    </>
  );
}

function Menu({ id, current }: Pick<NavigationProps, 'id' | 'current'>) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden" onKeyDown={(event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        event.currentTarget.querySelector('button')?.focus();
      }
    }}>
      <button type="button" aria-label="Menu" aria-expanded={open} aria-controls={open ? "concept-menu" : undefined}
        className="flex items-center justify-center w-11 h-11 -mr-2" onClick={event => {
          event.currentTarget.focus();
          setOpen(!open);
        }}>
        <Icon name={open ? 'close' : 'menu'} className="w-7 h-7" />
      </button>
      {open && (
        <nav id="concept-menu" aria-label="Main" className={`absolute inset-x-0 top-full flex flex-col items-start border-y border-[var(--rule)] bg-[var(--paper)] px-[5.5%] py-6 shadow-xl ${isEdition(id) ? 'gap-2 text-lg font-medium' : 'gap-5 ' + NAV_STYLE[id]}`}>
          <NavLinks id={id} current={current} />
        </nav>
      )}
    </div>
  );
}

function Masthead({ current, latest }: Omit<NavigationProps, 'id'>) {
  return (
    <header className="ada-wrap relative z-10 pt-5 md:pt-8">
      <div className="flex items-center justify-between gap-2 py-2 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4 md:pb-5">
        <div className="hidden md:block text-sm">
          <span className="ada-micro text-[var(--accent)]">Hilversum, NL</span>
          <div className="italic mt-1 [font-family:var(--display)] text-lg">By Jeroen Gordijn</div>
        </div>
        <a href={link('gazette')} className="ada-heading text-[clamp(2.4rem,8vw,7.8rem)] leading-[0.95] font-extrabold tracking-[-0.042em] pt-[0.1em]">
          Inspired IT<span className="text-[var(--accent)]">.</span>
        </a>
        <div className="hidden md:block text-right text-sm">
          <div className="ada-micro">Latest edition</div>
          <time className="block italic mt-1 [font-family:var(--display)] text-lg" dateTime={latest}>{dateLabel(latest, true)}</time>
        </div>
        <Menu id="gazette" current={current} />
      </div>
      <div className="flex items-center justify-between border-t-[3px] border-double border-b border-current py-3">
        <span className="md:hidden text-[13px] italic">By Jeroen Gordijn</span>
        <a href={link('gazette', 'blog')} aria-label="Search stories"><Icon name="search" /></a>
        <nav aria-label="Main" className={`hidden md:flex gap-7 lg:gap-12 ${NAV_STYLE.gazette}`}>
          <NavLinks id="gazette" current={current} />
        </nav>
        <a href="/rss.xml" className="ada-more text-xs"><Icon name="rss" className="h-4 w-4" /> RSS</a>
      </div>
    </header>
  );
}

export default function Navigation({ id, current, latest }: NavigationProps) {
  if (isEdition(id)) {
    return (
      <header className="relative z-10">
        <div className={`ada-wrap flex items-center justify-between gap-4 py-4 md:py-7 text-[15px] font-medium ${id === 'column' || id === 'practice' ? 'border-b border-[var(--rule)]' : ''}`}>
          <Identity id={id} />
          <nav aria-label="Main" className={`hidden md:flex gap-7 lg:gap-10 ${id === 'signature' || id === 'portrait' || id === 'route' ? 'ml-auto mr-6' : ''}`}>
            <NavLinks id={id} current={current} />
          </nav>
          <div className="flex items-center gap-1 min-[360px]:gap-3">
            <a href={link(id, 'contact')} aria-current={current === 'contact' ? 'page' : undefined}
              className="inline-flex items-center gap-1.5 py-2 font-semibold text-[var(--accent)] hover:underline underline-offset-4">
              Contact <Icon name="diagonal" className="w-[17px] h-[17px]" />
            </a>
            <Menu id={id} current={current} />
          </div>
        </div>
      </header>
    );
  }
  if (id === 'gazette') return <Masthead current={current} latest={latest} />;
  if (id === 'library') {
    return (
      <header className="relative z-10 border-[var(--rule)] border-b md:border-b-0 md:border-r">
        <div className="flex justify-between items-center py-4 px-[5.5%] md:sticky md:top-0 md:block md:px-6 md:py-10 lg:px-9">
          <Identity id={id} />
          <Menu id={id} current={current} />
          <nav aria-label="Main" className={`mt-14 hidden md:flex gap-2 ${NAV_STYLE[id]}`}>
            <NavLinks id={id} current={current} />
          </nav>
          <a href="/rss.xml" className="mt-12 hidden items-center gap-3 px-3 text-sm text-[var(--muted)] md:flex hover:underline">
            <Icon name="rss" className="w-4 h-4" /> RSS feed
          </a>
        </div>
      </header>
    );
  }
  return (
    <header className={`relative z-10 border-[var(--rule)] ${id === 'poster' ? 'bg-[var(--red)]' : 'border-b'}`}>
      <div className={`ada-wrap flex items-center justify-between py-3.5 md:py-5 ${id === 'poster' ? 'border-b-2 border-current' : ''}`}>
        <Identity id={id} />
        <nav aria-label="Main" className={`hidden md:flex items-center gap-6 lg:gap-10 ${NAV_STYLE[id]}`}>
          <NavLinks id={id} current={current} />
        </nav>
        <Menu id={id} current={current} />
      </div>
    </header>
  );
}
