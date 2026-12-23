import type { ComponentType } from 'react';

export interface PostSummary {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  date: string;
  tags: string[];
  cover: string | null;
  readingTime: number;
}

export interface Heading {
  id: string;
  text: string;
}

export interface PostFull extends PostSummary {
  html: string;
  headings: Heading[];
  hasMermaid: boolean;
  hasLangTabs: boolean;
}

export interface MomentSummary {
  date: string;
  html: string;
}

export interface EventSummary {
  slug: string;
  title: string;
  dates: string[];
  html: string;
  image: string | null;
  imageAlt: string;
  imageFit: 'cover' | 'contain';
}

export interface DesignData {
  /** Root of this variant, for example `/design/cut`. */
  base: string;
  posts: PostSummary[];
  tags: string[];
  moments: MomentSummary[];
  events: EventSummary[];
}

export interface PostPageData extends DesignData {
  post: PostFull;
  related: PostSummary[];
  newer: PostSummary | null;
  older: PostSummary | null;
}

export interface Design {
  id: string;
  name: string;
  /** Explanation for the gallery (Dutch: the gallery is only for Jeroen). */
  idea: string;
  bestFor: string;
  watchOut: string;
  swatches: string[];
  fonts: string;
  Home: ComponentType<DesignData>;
  Blog: ComponentType<DesignData>;
  Post: ComponentType<PostPageData>;
}
