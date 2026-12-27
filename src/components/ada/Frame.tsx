import React, { useEffect, useState } from 'react';
import { EDITIONS, GALLERY, GITHUB, LINKEDIN, ORIGINALS, conceptCode, isEdition, link } from './catalog';
import Icon from './Icon';
import Identity from './Identity';
import Navigation from './Navigation';
import type { Concept, Section } from './catalog';

interface FrameProps {
  id: Concept;
  section?: Section;
  slug?: string;
  latest: string;
  children: React.ReactNode;
}

function Switcher({ id, section, slug }: Pick<FrameProps, 'id' | 'section' | 'slug'>) {
  const [embedded, setEmbedded] = useState(false);
  useEffect(() => { setEmbedded(window.self !== window.top); }, []);
  if (embedded) return null;
  const series = isEdition(id) ? EDITIONS : ORIGINALS;
  const index = series.findIndex(item => item.id === id);
  const code = conceptCode(id);
  const target = slug ? 'blog/' + slug : section;
  const previous = series[(index + series.length - 1) % series.length];
  const next = series[(index + 1) % series.length];
  const editorial = isEdition(id);
  return (
    <nav aria-label="Ontwerpen" lang="nl" className={`ada-ui z-20 flex items-center backdrop-blur-md print:hidden ${editorial
      ? 'sticky bottom-0 justify-center gap-2 bg-white/95 text-[#343633] border-t border-[#dedfdb] p-1 pb-[max(4px,env(safe-area-inset-bottom))] lg:fixed lg:flex-col lg:bottom-6 lg:right-[1%] lg:rounded-full lg:gap-0 lg:p-0.5 lg:border lg:shadow-sm [&_a:hover]:bg-black/5'
      : 'fixed bottom-3 right-3 sm:bottom-5 sm:right-5 bg-[#1a1b20]/95 text-white border border-white/30 rounded-full p-0.5 shadow-lg'}`}>
      <a href={link(previous.id, target)} className="grid place-items-center h-9 w-9 rounded-full hover:bg-white/20" aria-label={'Vorig ontwerp, ' + previous.name}><Icon name="left" className="h-4 w-4" /></a>
      <a href={GALLERY + (editorial ? '?set=new' : '') + '#' + code} className="flex items-center gap-2 h-9 px-2.5 text-xs font-bold rounded-full hover:bg-white/20" title="Alle ontwerpen" aria-label={`${code} · Alle ontwerpen`}>
        <Icon name="grid" className={`w-4 h-4 ${editorial ? 'lg:hidden' : ''}`} /> {code}
        {editorial && <span className="font-medium lg:hidden">{series[index].name}</span>}
      </a>
      <a href={link(next.id, target)} className="grid place-items-center h-9 w-9 rounded-full hover:bg-white/20" aria-label={'Volgend ontwerp, ' + next.name}><Icon name="right" className="h-4 w-4" /></a>
    </nav>
  );
}

export default function Frame({ id, section, latest, slug, children }: FrameProps) {
  return (
    <div data-ada={id} data-edition={EDITIONS.find(item => item.id === id)?.style}
      className={id === 'library' ? 'min-h-screen md:grid md:grid-cols-[230px_minmax(0,1fr)] lg:grid-cols-[265px_minmax(0,1fr)]' : 'min-h-screen'}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute z-30 p-3 bg-[var(--paper)]">Skip to content</a>
      <Navigation id={id} current={section} latest={latest} />
      <div className="flex flex-col min-w-0">
        <main id="main" className="flex-1">{children}</main>
        <footer className="border-t border-[var(--rule)] pt-9 pb-20">
          <div className="ada-wrap flex flex-wrap gap-y-7 gap-x-8 items-center justify-between">
            <Identity id={id} />
            <div className="flex flex-wrap gap-5 text-sm font-medium [&_a:hover]:underline underline-offset-4">
              <a href={link(id, 'contact')}>Contact</a>
              <a href={LINKEDIN}>LinkedIn</a>
              <a href={GITHUB}>GitHub</a>
              <a href="/rss.xml">RSS</a>
              <a href="/moments-rss.xml">Moments RSS</a>
            </div>
          </div>
        </footer>
      </div>
      <Switcher id={id} section={section} slug={slug} />
    </div>
  );
}
