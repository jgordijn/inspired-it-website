import { getBlogPosts, getRelatedPosts, hasLanguageTabs, hasMermaidDiagrams, BlogPost } from '@/utils/blog';
import { getEvents } from '@/utils/events';
import { getMoments } from '@/utils/moments';
import type { DesignData, Heading, PostPageData, PostSummary } from './types';

const EXCERPT_LENGTH = 420;

function toText(html: string): string {
  return html
    .replace(/<pre[\s\S]*?<\/pre>/g, ' ')
    .replace(/<h[1-6][\s\S]*?<\/h[1-6]>/g, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function toExcerpt(html: string): string {
  const text = toText(html);
  if (text.length <= EXCERPT_LENGTH) return text;
  const cut = text.slice(0, EXCERPT_LENGTH);
  const sentenceEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  return sentenceEnd > 120 ? cut.slice(0, sentenceEnd + 1) : `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

function toSummary(post: BlogPost): PostSummary {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description.trim(),
    excerpt: toExcerpt(post.html),
    date: post.date,
    tags: post.tags,
    cover: post.cover,
    readingTime: post.readingTime,
  };
}

function toHeadings(html: string): Heading[] {
  return Array.from(html.matchAll(/<h2 id="([^"]*)"[^>]*>([\s\S]*?)<a href="#/g)).map((match) => ({
    id: match[1],
    text: toText(match[2]),
  }));
}

/** Keep links between articles inside the variant that the reader looks at. */
function localiseLinks(html: string, base: string): string {
  return html
    .replace(/href="https:\/\/(?:www\.)?inspired-it\.nl\/blog\//g, `href="${base}/blog/`)
    .replace(/href="\/blog\//g, `href="${base}/blog/`);
}

function getPublishedPosts(): BlogPost[] {
  return getBlogPosts().filter((post) => post.publish_status !== 'draft');
}

export function getDesignSlugs(): string[] {
  return getPublishedPosts().map((post) => post.slug);
}

export function getDesignData(base: string): DesignData {
  const posts = getPublishedPosts();
  const tagCount = new Map<string, number>();
  posts.forEach((post) => post.tags.forEach((tag) => tagCount.set(tag, (tagCount.get(tag) || 0) + 1)));

  return {
    base,
    posts: posts.map(toSummary),
    tags: Array.from(tagCount.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag]) => tag),
    moments: getMoments()
      .filter((moment) => moment.publish_status !== 'draft')
      .map((moment) => ({ date: moment.date, html: moment.html })),
    events: getEvents()
      .filter((event) => event.publish_status !== 'draft')
      .map((event) => ({
        slug: event.slug,
        title: event.title,
        dates: event.dates,
        html: event.descriptionHtml,
        image: event.image,
        imageAlt: event.imageAlt,
        imageFit: event.imageFit,
      })),
  };
}

export function getDesignPost(base: string, slug: string): PostPageData | null {
  const posts = getPublishedPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return null;

  const post = posts[index];
  return {
    ...getDesignData(base),
    post: {
      ...toSummary(post),
      // Some articles repeat the title as a first h1. The page already shows it.
      html: localiseLinks(post.html, base).replace(/^\s*<h1[^>]*>[\s\S]*?<\/h1>/, ''),
      headings: toHeadings(post.html),
      hasMermaid: hasMermaidDiagrams(post.html),
      hasLangTabs: hasLanguageTabs(post.html),
    },
    related: getRelatedPosts(slug, 4)
      .filter((item) => item.publish_status !== 'draft')
      .slice(0, 3)
      .map(toSummary),
    newer: index > 0 ? toSummary(posts[index - 1]) : null,
    older: index < posts.length - 1 ? toSummary(posts[index + 1]) : null,
  };
}
