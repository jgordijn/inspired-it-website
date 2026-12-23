import React from 'react';
import Head from 'next/head';
import type { GetStaticPaths, GetStaticProps } from 'next';
import { shouldShowDrafts } from '@/utils/blog';
import { getDesignData, getDesignPost, getDesignSlugs } from '@/components/designs/data';
import { DESIGNS } from '@/components/designs/registry';
import Gallery from '@/components/designs/Gallery';
import Switcher from '@/components/designs/Switcher';
import type { DesignData, PostPageData } from '@/components/designs/types';

type DesignPageProps =
  | { view: 'gallery' }
  | { view: 'home'; id: string; data: DesignData }
  | { view: 'blog'; id: string; data: DesignData }
  | { view: 'post'; id: string; data: PostPageData };

// Design proposals are for review only. A production build makes none of these pages.
export const getStaticPaths: GetStaticPaths = async () => {
  if (!shouldShowDrafts()) return { paths: [], fallback: false };

  const slugs = getDesignSlugs();
  const paths = DESIGNS.flatMap(({ id }) => [
    [id],
    [id, 'blog'],
    ...slugs.map((slug) => [id, 'blog', slug]),
  ]);
  return { paths: [{ params: { path: [] } }, ...paths.map((path) => ({ params: { path } }))], fallback: false };
};

export const getStaticProps: GetStaticProps<DesignPageProps> = async ({ params }) => {
  const [id, section, slug] = (params?.path as string[] | undefined) || [];
  if (!id) return { props: { view: 'gallery' } };

  const base = `/design/${id}`;
  if (!section) return { props: { view: 'home', id, data: getDesignData(base) } };
  if (!slug) return { props: { view: 'blog', id, data: getDesignData(base) } };

  const data = getDesignPost(base, slug);
  return data ? { props: { view: 'post', id, data } } : { notFound: true };
};

function getSubPath(props: DesignPageProps): string {
  if (props.view === 'post') return `blog/${props.data.post.slug}/`;
  return props.view === 'blog' ? 'blog/' : '';
}

export default function DesignPage(props: DesignPageProps) {
  if (props.view === 'gallery') return <Gallery />;

  const design = DESIGNS.find((item) => item.id === props.id);
  if (!design) return null;

  const { Home, Blog, Post } = design;
  const subPath = getSubPath(props);

  return (
    <>
      <Head>
        <title>{`${props.view === 'post' ? props.data.post.title : 'Jeroen Gordijn'} | ${design.name}`}</title>
        <meta name="robots" content="noindex" key="robots" />
      </Head>
      {props.view === 'home' && <Home {...props.data} />}
      {props.view === 'blog' && <Blog {...props.data} />}
      {props.view === 'post' && <Post {...props.data} key={props.data.post.slug} />}
      <Switcher activeId={design.id} subPath={subPath} />
    </>
  );
}
