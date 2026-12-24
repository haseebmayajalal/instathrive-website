import React from 'react';
import {
  ArrowRight,
  Calculator,
  ShieldCheck,
  UserCheck,
  KeyRound,
  BadgeDollarSign,
  TrendingUp,
  CheckCircle2,
  Lock,
  Sparkles,
} from 'lucide-react';

const TRUST_STRIP = [
  {
    icon: ShieldCheck,
    title: '100% Canadian — Zero Outsourcing',
    subtitle: 'Your files and data stay in Canada',
  },
  {
    icon: UserCheck,
    title: 'Direct Senior-Level Access',
    subtitle: 'Talk directly to your accountant',
  },
  {
    icon: KeyRound,
    title: 'Passwordless Secure Portal',
    subtitle: 'Encrypted 2-click magic-link upload',
  },
  {
    icon: BadgeDollarSign,
    title: 'Fair, Fixed-Fee Pricing',
    subtitle: 'Upfront quotes, zero hourly surprises',
  },
];

const CLOUD_HIGHLIGHTS = [
  {
    title: 'Personal Tax (T1) & Family Returns',
    meta: 'From $125 · $0 Profit for Qualifying Students & Seniors',
    badge: 'EFILE Ready',
  },
  {
    title: 'Small Business Corporate Tax (T2)',
    meta: 'From $1,100 · Salary vs. Dividend Optimization',
    badge: 'CRA Compliant',
  },
  {
    title: 'Monthly Cloud Bookkeeping & GST/HST',
    meta: 'From $225/mo · QBO, Xero & Dext Automation',
    badge: 'Fixed Fee',
  },
];

export default function Hero({ onOpenCalendly }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-white"
    >
      {/* Subtle architectural dot pattern */}
      <div
        className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,white,transparent_85%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pb-18 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-200/80 bg-brand-redLight px-3.5 py-1.5 text-xs font-semibold text-navy shadow-sm">
              <span
                className="h-2 w-2 rounded-full bg-brand-red"
                aria-hidden="true"
              />
              <span>100% Canadian • Built for Individuals &amp; Small Businesses</span>
            </div>

            <h1 className="mt-6 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-4xl lg:text-[3.1rem]">
              Modern Bookkeeping, Small Business Tax &amp; Personal Tax—
              <span className="text-brand-red">All Under One Roof.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Work directly with your dedicated Canadian accountant. Fair
              fixed-fee pricing, zero outsourcing, and effortless paperless
              workflows.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onOpenCalendly()}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-brand-redDark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
              >
                Book a Free Discovery Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#free-tools"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-navy transition-all hover:border-navy hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
              >
                <Calculator className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                Try Our Free Tools
              </a>
            </div>

            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
              <span>Brampton, ON · GTA &amp; Remote Across Ontario</span>
              <span aria-hidden="true">•</span>
              <span className="font-medium text-brand-emerald">
                $0 Profit Community Filing for Qualifying Students &amp; Seniors
              </span>
            </p>
          </div>

          {/* Right Fintech / SaaS Executive Overview Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-brand-red/10 via-navy/5 to-emerald-500/10 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-navy p-6 text-white shadow-elevated sm:p-7">
                {/* Brand top accent strip matching InstaThrive red arc */}
                <div
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-red via-red-500 to-brand-emerald"
                  aria-hidden="true"
                />

                {/* Card Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-red/20 text-red-400">
                      <TrendingUp className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-white">
                        File it, and grow.
                      </p>
                      <p className="text-xs text-slate-400">
                        InstaThrive Cloud Workspace
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 ring-1 ring-inset ring-emerald-400/25">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    100% Canadian Data
                  </span>
                </div>

                {/* Live Service Snapshot */}
                <div className="mt-5 space-y-3">
                  {CLOUD_HIGHLIGHTS.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 transition-colors hover:bg-white/[0.07]"
                    >
                      <div className="flex min-w-0 items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-400">
                            {item.meta}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                        {item.badge}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Interactive Quick-Link Strip */}
                <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs text-emerald-100">
                    <Sparkles className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>Estimate your fixed fee or mortgage savings live</span>
                  </div>
                  <a
                    href="#free-tools"
                    className="shrink-0 text-xs font-bold text-white underline decoration-emerald-400 underline-offset-4 hover:text-emerald-300"
                  >
                    Open Tools
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Item Trust Strip Directly Below Hero */}
        <div
          aria-label="Key Firm Guarantees"
          className="mt-14 rounded-2xl border border-slate-200 bg-slate-50/90 p-5 shadow-subtle sm:mt-16 sm:p-6"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {TRUST_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5 lg:px-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-emerald shadow-sm ring-1 ring-slate-200/80">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-navy">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
