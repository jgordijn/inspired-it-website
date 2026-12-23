import React from 'react';
import { article, link } from './catalog';
import Icon from './Icon';
import { SectionTitle, StoryMeta } from './Stories';
import type { HomeProps } from './catalog';

export function Vignette({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 360 150" className="w-full rounded-[10px]" fill="currentColor">
      {index === 0 && (
        <>
          <rect width="360" height="150" fill="#efb671" />
          <circle cx="185" cy="72" r="60" fill="#fcde9b" />
          <g transform="translate(134 31) rotate(-8 44 44)">
            <path d="M43 0h4v23h-4z" /><circle cx="45" cy="2" r="7" />
            <rect x="-7" y="46" width="104" height="23" rx="8" />
            <rect y="18" width="90" height="78" rx="19" />
            <rect x="10" y="28" width="70" height="49" rx="12" fill="#fff1c8" />
            <path d="M26 50q6-15 13 0m14 0q6-15 13 0M38 61q8 8 16-1" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M-10 126q0-30 52-30t60 30Z" />
          </g>
          <path d="M242 39c-23-18-13-33 0-23 13-10 23 5 0 23Z" fill="#bc3815" />
        </>
      )}
      {index === 1 && (
        <>
          <rect width="360" height="150" fill="#aac6be" />
          <circle cx="135" cy="56" r="31" fill="#fff0c6" />
          <path d="M0 125q120-48 233-34t127-14v73H0" fill="#608d78" />
          <path d="M0 145q148-64 360-24v29H0" />
          <path d="M178 108V50q0-49 57-23v73Z" />
          <path d="M160 112V49q4-49 59-28v83Z" fill="#fff1c8" stroke="currentColor" strokeWidth="5" />
          <path d="M178 43v35m25-35v8q0 10-12 10t-13 12" stroke="currentColor" strokeWidth="4" fill="none" />
          <circle cx="178" cy="43" r="6" /><circle cx="178" cy="78" r="6" /><circle cx="203" cy="43" r="6" />
          <path d="M219 91l7-21 7 11 7-14-2 23 17-11-8 22-24 13Z" fill="#d95225" />
        </>
      )}
      {index === 2 && (
        <>
          <rect width="360" height="150" fill="#ded998" />
          <circle cx="220" cy="56" r="35" fill="#ea632d" />
          <path d="m0 114 60-27 53 13 92-44 155 43v51H0" fill="#81a184" />
          <path d="m0 135 67-22 35 4 71-52 49 35 45-18 93 47v21H0" fill="#3c6856" />
          <path d="m0 150 56-15 88-40 29-30 26 16 84 47 77 13v9Z" />
          <path d="M173 69V20" stroke="currentColor" strokeWidth="3" />
          <path d="m174 20 34 8-34 10Z" fill="#c74320" />
          <path d="M65 46q10-2 17 6 6-10 17-13M110 32q7 1 11 5 5-7 11-7" fill="none" stroke="currentColor" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

export default function Polder({ posts }: HomeProps) {
  return (
    <>
      <section className="relative isolate bg-[#ffecc6] overflow-hidden mx-auto max-w-[1920px] md:min-h-[38vw] 2xl:min-h-[min(38vw,730px)]">
        <img src="/images/ada/polder.webp" alt="" fetchPriority="high"
          className="w-full absolute inset-x-0 bottom-0 -z-10 h-full object-cover object-[96%_bottom] md:max-lg:h-[44vw] md:max-lg:[mask-image:linear-gradient(transparent,black_14%)] hidden md:block" />
        <div className="ada-wrap pt-12 pb-6 md:pt-[5.5vw] md:pb-[12vw] lg:pb-[10vw] xl:pt-[5.8vw] 2xl:pt-28 2xl:pb-44">
          <div className="flex gap-3 items-center ada-micro text-[var(--accent)]"><span className="w-7 h-px bg-current" />Jeroen Gordijn</div>
          <h1 className="ada-heading mt-5 mb-5 text-[clamp(2.35rem,10vw,4.2rem)] md:text-[clamp(2.8rem,5.55vw,5.15rem)] font-medium tracking-[-0.049em]">
            I build software.<br /><em>I write about it.</em>
          </h1>
          <p className="max-w-[27em] md:w-[51%] leading-[1.55] text-base lg:text-[19px]">
            I’m a software architect in Hilversum. I help teams work with AI and share what we learn along the way.
          </p>
          <div className="mt-7 flex items-center gap-4 sm:gap-8">
            <a className="ada-button max-[350px]:px-4" href={link('polder', 'blog')}>Read the blog <Icon name="arrow" /></a>
            <a className="ada-more" href={link('polder', 'about')}>About me <Icon name="diagonal" className="h-4 w-4" /></a>
          </div>
        </div>
        <div className="md:hidden h-[60vw] bg-[url('/images/ada/polder.webp')] bg-[right_bottom] bg-cover [mask-image:linear-gradient(transparent,black_16%)]" />
      </section>
      <section className="ada-wrap py-12 md:py-16">
        <SectionTitle id="polder" />
        <div className="grid gap-10 md:grid-cols-3 md:gap-7">
          {posts.slice(0, 3).map((post, index) => (
            <a key={post.slug} href={article('polder', post)} className="group">
              <Vignette index={index} />
              <div className="mt-5"><StoryMeta post={post} /></div>
              <h3 className="ada-heading text-[26px] tracking-[-0.03em] mt-2 leading-[1.2] group-hover:underline underline-offset-4">{post.title}</h3>
              <p className="mt-3 text-[var(--muted)] leading-relaxed">{post.description}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
