import React from 'react';
import { dateLabel, GITHUB, LINKEDIN, PROFILE, isEdition, link } from './catalog';
import Icon from './Icon';
import { Projects } from './Poster';
import type { Concept } from './catalog';
import type { EventItem } from '@/utils/events';
import type { Moment } from '@/utils/moments';

export type EventSummary = Pick<EventItem, 'slug' | 'dates' | 'descriptionHtml' | 'title' | 'image' | 'imageAlt' | 'imageFit' | 'imageCredit'>;
export type MomentSummary = Pick<Moment, 'date' | 'html'>;

export function Moments({ moments }: { moments: MomentSummary[] }) {
  return (
    <>
      <label className="flex items-center gap-3 mb-8 text-sm font-medium">
        Jump to
        <select className="bg-[var(--panel)] border border-[var(--rule)] p-3" defaultValue=""
          onChange={event => { if (event.target.value) window.location.hash = event.target.value; }}>
          <option value="">Select a date</option>
          {moments.map(moment => <option key={moment.date} value={moment.date}>{dateLabel(moment.date, true)}</option>)}
        </select>
      </label>
      {moments.map(({ date, html }) => (
        <article className="border-t border-[var(--rule)] py-8 grid md:grid-cols-[10rem_minmax(0,1fr)] gap-4 scroll-mt-4" id={date} key={date}>
          <h2 className="ada-micro text-[var(--accent)] md:mt-1.5"><a href={'#' + date}>{dateLabel(date, true)}</a></h2>
          <div className="ada-prose min-w-0" dangerouslySetInnerHTML={{ __html: html }} />
        </article>
      ))}
    </>
  );
}

export function Events({ id, events }: { id: Concept; events: EventSummary[] }) {
  return (
    <>
      {isEdition(id) && (
        <div className="mb-12">
          <p className="intro max-w-[53ch]">What happens when AI writes the code? In my talks and workshops, developers learn to describe the feature they want, give an agent the work and check the result.</p>
          <a className="ada-button mt-6" href={link(id, 'contact')}>Invite me to your team <Icon name="arrow" /></a>
        </div>
      )}
      {events.map(event => (
        <article className="border-t border-[var(--rule)] py-9 grid sm:grid-cols-[1fr_2fr] gap-7 scroll-mt-4" key={event.slug} id={event.slug}>
          <figure>
            {event.image && (
              <>
                <img src={event.image} alt={event.imageAlt} loading="lazy"
                  className={`w-full aspect-[1.55] ${event.imageFit === 'contain' ? 'object-contain bg-white' : 'object-cover'}`} />
                {event.imageCredit && <figcaption className="text-[11px] mt-1 text-[var(--muted)]">{event.imageCredit}</figcaption>}
              </>
            )}
          </figure>
          <div className="min-w-0">
            <p className="ada-micro text-[var(--accent)]">{event.dates.map(date => dateLabel(date, true)).join(' & ')}</p>
            <h2 className="text-3xl mt-2 mb-4"><span className="ada-heading">{event.title}</span></h2>
            <div className="ada-prose" dangerouslySetInnerHTML={{ __html: event.descriptionHtml }} />
          </div>
        </article>
      ))}
    </>
  );
}

export function About({ id }: { id: Concept }) {
  return (
    <>
      <section className="grid gap-8 sm:grid-cols-[2fr_1fr] items-start mb-14">
        <div className="space-y-5 leading-relaxed text-lg">
          <p>I’m Jeroen Gordijn, a software architect and developer based in Hilversum, the Netherlands. I’ve worked as a consultant since 2005.</p>
          <p>I design systems with the teams that build them. I also help developers put AI to work, from their first coding assistant to a team of agents.</p>
          <p>I studied Software Technology at Utrecht University. I work mainly with Kotlin and Java, and give talks and workshops about software development.</p>
          <a className="ada-more" href={link(id, 'events')}>Talks & workshops <Icon name="arrow" /></a>
        </div>
        <img className="w-full max-w-[270px] max-sm:row-start-1" src={PROFILE} width="600" height="600" alt="Jeroen Gordijn" />
      </section>
      <h2 className="text-4xl mb-5"><span className="ada-heading">Selected work</span></h2>
      <Projects />
      <a className="ada-button mt-9" href={LINKEDIN}>Full profile on LinkedIn <Icon name="diagonal" /></a>
    </>
  );
}

export function Contact({ id }: { id: Concept }) {
  return (
    <section className="max-w-[640px] pb-10">
      <p className="text-xl md:text-2xl leading-relaxed">
        {isEdition(id)
          ? 'Want to put AI to work on your next software project? Tell me what your team is building. We can discuss a workshop, a talk or working together on your code.'
          : 'Need a software architect, a workshop for your team or a speaker for an event? Send me a message on LinkedIn.'}
      </p>
      <a className="ada-button mt-8 mb-12" href={LINKEDIN}>Connect on LinkedIn <Icon name="diagonal" /></a>
      <div className="border-t border-[var(--rule)] pt-7 space-y-4">
        <a className="flex items-center gap-4 hover:underline" href="mailto:jeroen@inspired-it.nl"><Icon name="envelope" />jeroen@inspired-it.nl</a>
        <a className="flex items-center gap-4 hover:underline" href={GITHUB}><Icon name="code" />GitHub</a>
        <p className="flex items-center gap-4"><Icon name="pin" />Hilversum, Netherlands</p>
      </div>
    </section>
  );
}
