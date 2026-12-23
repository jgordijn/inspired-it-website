import React from 'react';
import MermaidDiagram from '@/components/MermaidDiagram';
import LanguageTabs from '@/components/LanguageTabs';
import type { PostFull } from '../types';
import { cx } from './format';

/** Structure only. Colour, type and heading sizes come from the variant. */
const STRUCTURE = [
  '[&_p]:mb-[1.15em] [&_ul]:mb-[1.15em] [&_ol]:mb-[1.15em] [&_li]:mb-[.4em]',
  '[&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-[1.3em] [&_ol]:pl-[1.4em]',
  '[&_img]:h-auto [&_img]:max-w-full [&_img]:my-[1.6em]',
  '[&_pre]:my-[1.6em] [&_pre]:text-[15px] [&_pre]:leading-[1.6]',
  '[&_iframe]:max-w-full [&_table]:block [&_table]:overflow-x-auto [&_table]:my-[1.6em]',
  '[&_td]:py-2 [&_td]:pr-6 [&_th]:py-2 [&_th]:pr-6 [&_th]:text-left [&_td]:align-top',
  '[&_:not(pre)>code]:[overflow-wrap:anywhere] [&_a]:[overflow-wrap:anywhere]',
  '[&_h2]:text-balance [&_h2]:scroll-mt-24 [&_h3]:scroll-mt-24',
  '[&_h2:hover_.heading-anchor]:opacity-100 [&_h3:hover_.heading-anchor]:opacity-100',
  '[&_disclaimer]:block [&_disclaimer]:my-6 [&_disclaimer]:text-[.9em]',
].join(' ');

interface ProseProps {
  post: PostFull;
  className: string;
}

export default function Prose({ post, className }: ProseProps) {
  return (
    <>
      <div className={cx(STRUCTURE, className)} dangerouslySetInnerHTML={{ __html: post.html }} />
      {post.hasMermaid && <MermaidDiagram />}
      {post.hasLangTabs && <LanguageTabs />}
    </>
  );
}
