import { useMemo, useState } from 'react';
import type { PostSummary } from '../types';

export interface PostFilter {
  term: string;
  setTerm: (term: string) => void;
  tag: string | null;
  setTag: (tag: string | null) => void;
  results: PostSummary[];
}

export function matchesTerm(post: PostSummary, term: string): boolean {
  const words = term.toLowerCase().split(/\s+/).filter(Boolean);
  const haystack = `${post.title} ${post.description} ${post.excerpt} ${post.tags.join(' ')}`.toLowerCase();
  return words.every((word) => haystack.includes(word));
}

export function usePostFilter(posts: PostSummary[]): PostFilter {
  const [term, setTerm] = useState('');
  const [tag, setTag] = useState<string | null>(null);
  const results = useMemo(
    () => posts.filter((post) => (!tag || post.tags.includes(tag)) && matchesTerm(post, term)),
    [posts, tag, term]
  );
  return { term, setTerm, tag, setTag, results };
}
