import React from 'react';
import Head from 'next/head';
import Arcade from '@/components/ada/Arcade';
import { Profile } from '@/components/ada/Editorial';
import Frame from '@/components/ada/Frame';
import Gazette from '@/components/ada/Gazette';
import { Column, Portrait } from '@/components/ada/InkHomes';
import Library from '@/components/ada/Library';
import Polder from '@/components/ada/Polder';
import Poster from '@/components/ada/Poster';
import { Ladder, Route } from '@/components/ada/PrintHomes';
import Prism from '@/components/ada/Prism';
import { Archive, Article } from '@/components/ada/Reading';
import { About, Contact, Events, Moments } from '@/components/ada/Sections';
import Signal from '@/components/ada/Signal';
import { Practice, Statement } from '@/components/ada/TypeHomes';
import { CONCEPTS, SECTIONS, isEdition, link, sectionLabel } from '@/components/ada/catalog';
import { getBlogPosts, shouldShowDrafts } from '@/utils/blog';
import { getEvents } from '@/utils/events';
import { getMoments } from '@/utils/moments';
import type { GetStaticPaths, GetStaticProps } from 'next';
import type { Concept, Story } from '@/components/ada/catalog';
import type { FullStory, SearchStory } from '@/components/ada/Reading';
import type { EventSummary, MomentSummary } from '@/components/ada/Sections';
import type { BlogPost } from '@/utils/blog';

const HOMES = {
  polder: Polder, signal: Signal, gazette: Gazette, poster: Poster, arcade: Arcade, library: Library, prism: Prism,
  signature: Statement, practice: Practice, ladder: Ladder, route: Route, portrait: Portrait, column: Column,
};

type Content =
  | { view: 'home'; posts: Story[] }
  | { view: 'blog'; posts: SearchStory[] }
  | { view: 'article'; post: FullStory; next: Story[] }
  | { view: 'events'; events: EventSummary[] }
  | { view: 'moments'; moments: MomentSummary[] }
  | { view: 'about' | 'contact' };

interface PreviewProps {
  id: Concept;
  latest: string;
  content: Content;
}

function PageContent({ id, content }: Pick<PreviewProps, 'id' | 'content'>) {
  const Home = HOMES[id];
  if (content.view === 'home') return <Home posts={content.posts} />;
  if (content.view === 'article') return <Article id={id} post={content.post} next={content.next} />;
  return (
    <div className="ada-wrap max-w-[980px] pt-10 md:pt-16 pb-20">
      <h1 className="text-[clamp(2.9rem,6.4vw,5.6rem)] mb-8 leading-none">
        <span className="ada-heading">{sectionLabel(id, content.view)}</span>
      </h1>
      {content.view === 'blog' && <Archive id={id} posts={content.posts} />}
      {content.view === 'moments' && <Moments moments={content.moments} />}
      {content.view === 'events' && <Events id={id} events={content.events} />}
      {content.view === 'about' && (isEdition(id) ? <Profile id={id} /> : <About id={id} />)}
      {content.view === 'contact' && <Contact id={id} />}
    </div>
  );
}

export default function Preview({ id, content, latest }: PreviewProps) {
  const section = content.view === 'home' ? undefined : content.view === 'article' ? 'blog' : content.view;
  const post = content.view === 'article' ? content.post : undefined;
  const title = post?.title || (section ? sectionLabel(id, section) : 'Jeroen Gordijn');
  const label = CONCEPTS.find(item => item.id === id)?.name;
  return (
    <>
      <Head>
        <title>{`${title} | Inspired IT · ${label}`}</title>
      </Head>
      <Frame id={id} section={section} latest={latest} slug={post?.slug}>
        <PageContent id={id} content={content} />
      </Frame>
    </>
  );
}

// Parse Markdown once per export worker. During development, always pick up changes.
let published: BlogPost[] | undefined;
function articles(): BlogPost[] {
  if (process.env.NODE_ENV !== 'production' || !published) {
    published = getBlogPosts().filter(post => post.publish_status !== 'draft');
  }
  return published;
}

export const getStaticPaths: GetStaticPaths = () => {
  if (!shouldShowDrafts()) return { paths: [], fallback: false };
  const pages = [[], ...Object.keys(SECTIONS).map(section => [section]), ...articles().map(post => ['blog', post.slug])];
  return { paths: CONCEPTS.flatMap(({ id }) => pages.map(path => ({ params: { id, path } }))), fallback: false };
};

function summary({ title, slug, description, tags, date, readingTime }: BlogPost): Story {
  return { title, slug, description, tags, date, readingTime };
}

function localLinks(id: Concept, html: string): string {
  return html
    .replace(/href="\/(blog|events|moments|about|contact)(?=[/"])/g, `href="${link(id)}$1`)
    .replace(/<pre(?=[ >])/g, '<pre tabindex="0"');
}

export const getStaticProps: GetStaticProps<PreviewProps> = ({ params }) => {
  if (!shouldShowDrafts()) return { notFound: true };
  const id = CONCEPTS.find(item => item.id === params?.id)?.id;
  const [section, slug] = Array.isArray(params?.path) ? params.path : [];
  const posts = articles();
  if (!id || !posts.length) return { notFound: true };

  let content: Content;
  if (!section) {
    content = { view: 'home', posts: posts.map(summary) };
  } else if (section === 'blog' && slug) {
    const index = posts.findIndex(post => post.slug === slug);
    const post = posts[index];
    if (!post) return { notFound: true };
    // Older posts may repeat the page title or use h1 for sections.
    const normalize = (text: string) => text.replace(/[^\p{L}\d]/gu, '');
    const body = post.html
      .replace(/^<h1>(.*?)<\/h1>\s*/, (match, heading: string) =>
        normalize(heading) === normalize(post.title) ? '' : match)
      .replace(/<(\/?)h1>/g, '<$1h2>');
    const html = localLinks(id, body);
    content = {
      view: 'article',
      post: { ...summary(post), html, author: post.author, cover: post.cover },
      next: [...posts.slice(index + 1), ...posts.slice(0, index)].slice(0, 2).map(summary),
    };
  } else if (section === 'blog') {
    // The search needs each word only once. Keep the full articles on their own pages.
    content = {
      view: 'blog',
      posts: posts.map(post => ({
        ...summary(post),
        words: [...new Set(post.content.toLowerCase().split(/\s+/))].join(' '),
      })),
    };
  } else if (section === 'events') {
    content = {
      view: 'events',
      events: getEvents().filter(event => event.publish_status !== 'draft')
        .map(({ slug, dates, title, image, imageAlt, imageCredit, imageFit, descriptionHtml }) =>
          ({ slug, dates, title, image, imageAlt, imageCredit, imageFit, descriptionHtml: localLinks(id, descriptionHtml) })),
    };
  } else if (section === 'moments') {
    content = {
      view: 'moments',
      moments: getMoments().filter(moment => moment.publish_status !== 'draft')
        .map(({ date, html }) => ({ date, html: localLinks(id, html) })),
    };
  } else if (section === 'about' || section === 'contact') {
    content = { view: section };
  } else {
    return { notFound: true };
  }

  return { props: { id, latest: posts[0].date, content } };
};
