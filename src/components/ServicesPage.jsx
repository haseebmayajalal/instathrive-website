import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Calendar,
  Calculator,
  Clock,
  HeartHandshake,
  ShieldCheck,
  BookOpen,
  UserCheck,
  Building2,
  BookOpenCheck,
  RefreshCw,
} from 'lucide-react';
import { SERVICE_PILLARS } from '../data/servicesData';
import { BLOG_POSTS } from '../data/blogPosts';

const PILLAR_ICONS = {
  'personal-tax': UserCheck,
  'corporate-tax': Building2,
  'bookkeeping-payroll': BookOpenCheck,
  'advisory-migration': RefreshCw,
};

const QUICK_MATCH = [
  {
    prompt: 'I just need my personal or family taxes filed accurately.',
    actionLabel: 'Jump to Personal Tax (T1)',
    targetId: 'personal-tax',
  },
  {
    prompt: "I'm incorporated (or incorporating) and want clean books + year-end clarity.",
    actionLabel: 'Jump to Corporate Tax (T2)',
    targetId: 'corporate-tax',
  },
  {
    prompt: 'I have messy spreadsheets, a CRA letter, or want to switch accountants.',
    actionLabel: 'Jump to Advisory & Switching',
    targetId: 'advisory-migration',
  },
];

export default function ServicesPage({
  onNavigate,
  onOpenBooking,
  onLaunchTool,
  onSelectContactService,
}) {
  const [activePillar, setActivePillar] = useState(SERVICE_PILLARS[0].id);
  const pillRefs = useRef({});
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, ready: false });

  const updatePill = useCallback(() => {
    const el = pillRefs.current[activePillar];
    if (!el) return;
    setPillStyle({
      left: el.offsetLeft,
      width: el.offsetWidth,
      ready: true,
    });
  }, [activePillar]);

  useEffect(() => {
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [updatePill]);

  useEffect(() => {
    const sections = SERVICE_PILLARS.map((p) => document.getElementById(p.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActivePillar(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpToPillar = (pillarId) => {
    setActivePillar(pillarId);
    const el = document.getElementById(pillarId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-slate-200/80 bg-slate-50/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 text-xs sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-1.5 font-semibold text-navy transition-colors hover:text-brand-red focus:outline-none focus-visible:underline"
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
            <span className="font-semibold text-navy">Services</span>
          </nav>
        </div>
      </div>

      {/* Compact Editorial Hero */}
      <section className="border-b border-hairline bg-paper py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
              Transparent Canadian Accounting · Serving Clients Across Canada
            </p>
            <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Everything we handle, clearly laid out before you commit.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Whether you are filing a straightforward family T1, running an
              incorporated Canadian business, or moving off spreadsheets into
              the cloud, here is what we do, what you receive, and what it
              costs.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                100% Fixed-Fee Proposals
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                Direct CRA EFILE &amp; Represent a Client
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                100% Canadian — Zero Outsourcing
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky 4-Pillar Jump Bar with Smooth Sliding Pill */}
      <div className="sticky top-20 z-30 border-b border-hairline bg-white/95 shadow-subtle backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="navigation"
            aria-label="Service Pillars"
            className="no-scrollbar relative flex items-center gap-2 overflow-x-auto py-3"
          >
            {pillStyle.ready && (
              <span
                aria-hidden="true"
                style={{
                  transform: `translateX(${pillStyle.left}px)`,
                  width: `${pillStyle.width}px`,
                }}
                className="pointer-events-none absolute left-0 top-3 bottom-3 rounded-full bg-ink shadow-sm transition-[transform,width] duration-300 ease-out"
              />
            )}
            {SERVICE_PILLARS.map((pillar) => {
              const active = activePillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  ref={(el) => {
                    pillRefs.current[pillar.id] = el;
                  }}
                  type="button"
                  onClick={() => jumpToPillar(pillar.id)}
                  className={`relative z-10 shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    active
                      ? 'text-white'
                      : 'text-slate-600 hover:text-ink'
                  }`}
                >
                  {pillar.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4 Deep-Dive Service Pillar Sections */}
      <div>
        {SERVICE_PILLARS.map((pillar, idx) => {
          const Icon = PILLAR_ICONS[pillar.id] || ShieldCheck;
          const relatedPost = BLOG_POSTS.find(
            (post) => post.slug === pillar.relatedPostSlug
          );
          const isAltBg = idx % 2 === 1;

          return (
            <section
              key={pillar.id}
              id={pillar.id}
              className={`scroll-mt-36 border-b border-hairline py-16 sm:py-20 ${
                isAltBg ? 'bg-paper' : 'bg-white'
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* Left Overview, Starting Price, Ideal For & CTAs */}
                  <div className="lg:col-span-5">
                    <div className="inline-flex items-center gap-2 rounded-full border border-red-200/80 bg-brand-redLight px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-redDark">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {pillar.badge}
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                      {pillar.title}
                    </h2>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {pillar.overview}
                    </p>

                    {/* Starting-At Price Box */}
                    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-subtle">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Transparent Fixed-Fee Pricing (+ HST)
                      </p>
                      <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-navy">
                        {pillar.startingPrice}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {pillar.priceSubtext}
                      </p>
                    </div>

                    {/* Ideal For Tags */}
                    <div className="mt-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Ideal For
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {pillar.idealFor.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                      {pillar.ctaAction === 'estimator' ? (
                        <button
                          type="button"
                          onClick={() =>
                            onLaunchTool('estimator', pillar.estimatorPreset)
                          }
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-redDark"
                        >
                          <Calculator className="h-4 w-4" aria-hidden="true" />
                          {pillar.ctaLabel}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenBooking(
                              `Book a free 15-minute call to discuss ${pillar.title}.`
                            )
                          }
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-redDark"
                        >
                          <Calendar className="h-4 w-4" aria-hidden="true" />
                          {pillar.ctaLabel}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          onSelectContactService(pillar.contactService)
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-slate-50"
                      >
                        Send a Quick Inquiry
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Right: What's Included Checklist + Timeline & Related Read */}
                  <div className="space-y-6 lg:col-span-7">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-7">
                      <h3 className="font-display text-lg font-bold text-navy">
                        What&apos;s Included
                      </h3>
                      <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        {pillar.included.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                          >
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-brand-emerald"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* How It Works / Deliverables Box */}
                    <div className="rounded-2xl border border-slate-800 bg-navy p-6 text-white shadow-subtle">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                        <span className="font-display text-sm font-bold text-white">
                          How It Works &amp; What You Receive
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {pillar.timeline}
                        </span>
                      </div>
                      <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
                        {pillar.deliverables}
                      </p>
                    </div>

                    {/* Cross-link to Relevant Starter Guide */}
                    {relatedPost && (
                      <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center">
                        <div className="flex items-start gap-3">
                          <BookOpen
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                              Related Canadian Guide
                            </p>
                            <p className="text-sm font-bold text-navy">
                              {relatedPost.title}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onNavigate(`/blog/${relatedPost.slug}`)}
                          className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-red hover:text-brand-redDark"
                        >
                          Read Article
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Community Access Callout + Quick Match + Final CTA */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {/* Community Access Banner */}
          <div className="rounded-2xl border-2 border-brand-emerald/40 bg-brand-emeraldLight p-6 shadow-subtle sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-emerald text-white shadow-sm">
                  <HeartHandshake className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-emeraldDark">
                    Canadian Community Initiative
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-navy sm:text-2xl">
                    $0 Profit ($35 At-Cost) Community Tax Filing
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">
                    Full-time students earning under <strong>$25,000</strong> and
                    seniors (65+) earning under <strong>$20,000</strong> receive
                    personal T1 preparation for a flat <strong>$35 at-cost fee</strong>{' '}
                    ($0 firm profit) so you keep every credit and benefit
                    you&apos;ve earned.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  onSelectContactService('Student / Senior Community Filing')
                }
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-emerald px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-emeraldDark"
              >
                Apply for Community Filing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Not Sure Where to Start? */}
          <div>
            <h2 className="text-center font-display text-2xl font-bold text-navy">
              Not Sure Where to Start?
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {QUICK_MATCH.map((item) => (
                <div
                  key={item.targetId}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-subtle"
                >
                  <p className="text-sm font-medium leading-relaxed text-slate-700">
                    &ldquo;{item.prompt}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => jumpToPillar(item.targetId)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-red hover:text-brand-redDark"
                  >
                    {item.actionLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Guarantee CTA */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-navy px-6 py-8 text-white shadow-card sm:px-10 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Ready for a clear, fixed-fee quote?
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Book a free 15-minute discovery call directly with your
                dedicated Canadian accountant—zero obligation and zero hourly
                surprises.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-redDark"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book a Free Discovery Call
              </button>
              <button
                type="button"
                onClick={() => onLaunchTool('estimator', 't1')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Calculator className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                Try Fee Estimator
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
