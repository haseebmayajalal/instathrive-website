import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  BookOpen,
  Calendar,
  Calculator,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';

const CATEGORIES = [
  'All',
  ...Array.from(new Set(BLOG_POSTS.map((post) => post.category))),
];

export default function BlogPage({
  activeSlug = null,
  onNavigate,
  onOpenBooking,
  onLaunchTool,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [readProgress, setReadProgress] = useState(0);

  const activePost = useMemo(
    () => (activeSlug ? BLOG_POSTS.find((p) => p.slug === activeSlug) : null),
    [activeSlug]
  );

  useEffect(() => {
    if (!activePost) {
      setReadProgress(0);
      return;
    }
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(
        Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100))
      );
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePost]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All') return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  // Single Article Reader View
  if (activePost) {
    const otherPosts = BLOG_POSTS.filter((p) => p.slug !== activePost.slug).slice(
      0,
      2
    );

    return (
      <div className="bg-white">
        {/* Reading Progress Bar */}
        <div
          aria-hidden="true"
          className="fixed left-0 top-20 z-40 h-0.5 w-full bg-hairline"
        >
          <div
            className="h-full bg-brand-red transition-[width] duration-100 ease-out"
            style={{ width: `${readProgress}%` }}
          />
        </div>

        {/* Top Breadcrumb */}
        <div className="border-b border-slate-200/80 bg-slate-50/90">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 text-xs sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onNavigate('/blog')}
              className="inline-flex items-center gap-1.5 font-semibold text-navy transition-colors hover:text-brand-red"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All Insights
            </button>
            <nav aria-label="Breadcrumb" className="truncate text-slate-500">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="hover:text-navy"
              >
                Home
              </button>
              <span className="mx-1.5" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => onNavigate('/blog')}
                className="hover:text-navy"
              >
                Insights
              </button>
              <span className="mx-1.5" aria-hidden="true">
                /
              </span>
              <span className="font-semibold text-navy">
                {activePost.category}
              </span>
            </nav>
          </div>
        </div>

        {/* Article Body */}
        <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <header className="border-b border-slate-200 pb-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-brand-redLight px-3 py-1 text-xs font-bold text-brand-redDark ring-1 ring-inset ring-red-200">
                {activePost.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {activePost.readTime}
              </span>
              <span className="text-xs font-medium text-slate-500">
                · InstaThrive Insights (Brampton, ON)
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl">
              {activePost.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {activePost.excerpt}
            </p>
          </header>

          <div className="mt-10 space-y-9">
            {activePost.sections.map((section) => {
              const isDisclaimer = section.heading
                .toLowerCase()
                .includes('disclaimer');

              if (isDisclaimer) {
                return (
                  <div
                    key={section.heading}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-xs leading-relaxed text-slate-600"
                  >
                    <div className="flex items-start gap-2.5">
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-bold text-navy">{section.heading}</p>
                        {section.paragraphs.map((p) => (
                          <p key={p} className="mt-1">
                            {p}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <section key={section.heading}>
                  <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">
                    {section.heading}
                  </h2>
                  <div className="mt-3.5 space-y-4 text-base leading-relaxed text-slate-700">
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>

          {/* Article Conversion Box */}
          <div className="mt-12 rounded-2xl border border-slate-800 bg-navy p-6 text-white shadow-card sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-400">
              File It, and Grow
            </p>
            <p className="mt-2 font-display text-lg font-bold text-white sm:text-xl">
              {activePost.ctaText}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking(`Following up on "${activePost.title}"`)
                }
                className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-redDark"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book a Free 15-Min Discovery Call
              </button>
              <button
                type="button"
                onClick={() => onLaunchTool('estimator', 't1')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Calculator className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                Explore Free Canadian Tools
              </button>
            </div>
          </div>

          {/* Next Recommended Reads */}
          <div className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="font-display text-lg font-bold text-navy">
              More From InstaThrive Insights
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {otherPosts.map((post) => (
                <button
                  key={post.slug}
                  type="button"
                  onClick={() => onNavigate(`/blog/${post.slug}`)}
                  className="flex flex-col items-start justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-left transition-all hover:border-slate-300 hover:bg-white hover:shadow-subtle"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-brand-red">
                      {post.category} · {post.readTime}
                    </span>
                    <h3 className="mt-2 font-display text-base font-bold text-navy">
                      {post.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-navy">
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </article>
      </div>
    );
  }

  // Blog Index / Hub View
  return (
    <div className="bg-white">
      {/* Top Breadcrumb */}
      <div className="border-b border-slate-200/80 bg-slate-50/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 text-xs sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-1.5 font-semibold text-navy transition-colors hover:text-brand-red"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Home
          </button>
          <nav aria-label="Breadcrumb" className="text-slate-500">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-navy"
            >
              Home
            </button>
            <span className="mx-1.5" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-navy">Insights</span>
          </nav>
        </div>
      </div>

      {/* Header */}
      <section className="border-b border-hairline bg-paper py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
              InstaThrive Insights &amp; Guides
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Plain-English Canadian tax, bookkeeping, and wealth guides.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Practical articles for individuals, families, and small business
              owners across Brampton, the GTA, and Ontario.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    active
                      ? 'bg-navy text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-navy'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-xl border border-hairline bg-white p-7 transition-colors hover:border-ink/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-brand-redLight px-3 py-1 text-xs font-bold text-brand-redDark ring-1 ring-inset ring-red-200">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-xl font-bold text-navy transition-colors group-hover:text-brand-red sm:text-2xl">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/blog/${post.slug}`)}
                      className="text-left focus:outline-none focus-visible:underline"
                    >
                      {post.title}
                    </button>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-7 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/blog/${post.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-navy transition-colors hover:text-brand-red"
                  >
                    Read Full Guide
                    <ArrowRight className="h-4 w-4 text-brand-red" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
