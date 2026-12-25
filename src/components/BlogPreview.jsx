import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';

const FEATURED_SLUGS = [
  'why-we-created-instathrive',
  'first-time-tax-filers-guide-ontario',
  'new-ontario-business-bookkeeping-hst-guide',
];

export default function BlogPreview({ onNavigate }) {
  const featuredPosts = FEATURED_SLUGS.map((slug) =>
    BLOG_POSTS.find((post) => post.slug === slug)
  ).filter(Boolean);

  return (
    <section
      id="insights"
      className="scroll-mt-20 border-t border-hairline bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Insights &amp; Guides
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Plain-English Canadian tax and business guides.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink underline decoration-brand-red decoration-2 underline-offset-4 transition-colors hover:text-brand-red"
          >
            Read all {BLOG_POSTS.length} guides
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between rounded-xl border border-hairline bg-white p-6 transition-colors hover:border-ink/35"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider">
                  <span className="text-ink-muted">{post.category}</span>
                  <span className="inline-flex items-center gap-1 font-medium normal-case tracking-normal text-slate-500">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-brand-red">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/blog/${post.slug}`)}
                    className="text-left focus:outline-none focus-visible:underline"
                  >
                    {post.title}
                  </button>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 border-t border-hairline pt-4">
                <button
                  type="button"
                  onClick={() => onNavigate(`/blog/${post.slug}`)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-brand-red"
                >
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
