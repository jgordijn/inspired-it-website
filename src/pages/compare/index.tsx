import React from 'react';
import Head from 'next/head';
import { CONCEPTS, conceptCode, isEdition, link } from '@/components/ada/catalog';
import Gallery from '@/components/ada/Gallery';
import { getBlogPosts, shouldShowDrafts } from '@/utils/blog';
import type { GetStaticProps } from 'next';
import type { GalleryProps, Option } from '@/components/ada/Gallery';

export const getStaticProps: GetStaticProps<GalleryProps> = async () => {
  if (!shouldShowDrafts()) return { notFound: true };

  // Only the route contract is shared. Each series owns all of its own markup.
  const { getStaticPaths } = await import('@/pages/design/[[...path]]');
  const { paths } = await getStaticPaths({});
  const routes = paths.flatMap(route => {
    const path = typeof route === 'string' ? route.split('/').filter(Boolean).slice(1) : route.params.path;
    return Array.isArray(path) ? [path] : [];
  });
  const claude: Option[] = routes.filter(path => path.length === 1).map(([slug], index) => ({
    code: `C${index + 1}`,
    author: 'Claude',
    name: slug.replace(/[-_]/g, ' ').replace(/^./, c => c.toUpperCase()),
    href: `/design/${encodeURIComponent(slug)}/`,
  }));
  const ada: Option[] = CONCEPTS.map(({ id, name, description }) => ({
    code: conceptCode(id), author: 'Ada', name, href: link(id),
    ...(isEdition(id) ? { description } : {}),
  }));
  const commonPost = getBlogPosts().find(post => post.publish_status !== 'draft' &&
    claude.every(option => routes.some(([id, section, slug]) =>
      option.href === `/design/${encodeURIComponent(id)}/` && section === 'blog' && slug === post.slug)));
  return { props: { ada, claude, article: commonPost?.slug ?? null } };
};

export default function Compare(props: GalleryProps) {
  return (
    <>
      <Head>
        <title>Ontwerpen vergelijken | Inspired IT</title>
      </Head>
      <Gallery {...props} />
    </>
  );
}
