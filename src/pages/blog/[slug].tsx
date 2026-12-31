import React from 'react';
import Link from 'next/link';
import Layout from '@/components/Layout';
import MermaidDiagram from '@/components/MermaidDiagram';
import LanguageTabs from '@/components/LanguageTabs';
import {
  getBlogPost,
  getAllBlogSlugs,
  getRelatedPosts,
  hasMermaidDiagrams,
  hasLanguageTabs,
  BlogPostPageData,
  BlogPostSummary,
} from '@/utils/blog';

export async function getStaticPaths() {
  const slugs = getAllBlogSlugs();
  return {
    paths: slugs.map((slug) => ({
      params: { slug },
    })),
    fallback: false,
  };
}

export async function getStaticProps({ params }: { params: { slug: string } }) {
  const fullPost = getBlogPost(params.slug);
  const relatedPosts = getRelatedPosts(params.slug);

  if (!fullPost) {
    return {
      notFound: true,
    };
  }

  const { content: _content, ...post } = fullPost;
  const hasMermaid = hasMermaidDiagrams(post.html);
  const hasLangTabs = hasLanguageTabs(post.html);

  return {
    props: {
      post,
      relatedPosts,
      hasMermaid,
      hasLangTabs,
    },
  };
}

export default function BlogPost({
  post,
  relatedPosts,
  hasMermaid,
  hasLangTabs,
}: {
  post: BlogPostPageData;
  relatedPosts: BlogPostSummary[];
  hasMermaid: boolean;
  hasLangTabs: boolean;
}) {
  return (
    <Layout
      title={post.title}
      description={post.description}
      slug={`blog/${post.slug}`}
      ogImage={post.cover ? `https://inspired-it.nl${post.cover}` : undefined}
    >
      <article className="max-w-3xl mx-auto">
        {/* Cover Image */}
        {post.cover && (
          <div className="mb-8 -mx-4 sm:mx-0">
            <img
              src={post.cover}
              alt={post.title}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        )}

        {/* Article Header */}
        <div className="mb-8">
          <div className="flex gap-2 mb-4 flex-wrap">
            {post.tags.map((tag: string) => (
              <span
                key={tag}
                className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-gray-600 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 pb-4">
            <span>📅 {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}</span>
            <span>⏱️ {post.readingTime} min read</span>
            <span>✍️ {post.author}</span>
          </div>
        </div>

        {/* Article Content */}
        <div
          className="blog-content prose prose-lg max-w-none mb-12"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />

        {/* Load Mermaid only if post contains diagrams */}
        {hasMermaid && <MermaidDiagram />}

        {/* Load LanguageTabs only if post contains language tabs */}
        {hasLangTabs && <LanguageTabs />}

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.slug}
                  href={`/blog/${relatedPost.slug}`}
                  className="block bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-lg dark:hover:shadow-gray-900/50 transition-shadow"
                >
                  <h3 className="font-bold text-slate-900 dark:text-gray-100 mb-2 line-clamp-2">
                    {relatedPost.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
                    {relatedPost.description}
                  </p>
                  <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
                    <span>{relatedPost.date}</span>
                    <span>{relatedPost.readingTime} min</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Navigation */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
          <Link href="/blog" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
            ← Back to all articles
          </Link>
        </div>
      </article>
    </Layout>
  );
}
