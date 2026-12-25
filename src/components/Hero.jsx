import React from 'react';
import {
  ArrowRight,
  Calculator,
  ShieldCheck,
  UserCheck,
  KeyRound,
  BadgeDollarSign,
  Lock,
} from 'lucide-react';

const TRUST_STRIP = [
  {
    icon: ShieldCheck,
    title: '100% Canadian, Zero Outsourcing',
    subtitle: 'Your files are prepared in-house in Ontario.',
  },
  {
    icon: UserCheck,
    title: 'Direct Senior Access',
    subtitle: 'Speak directly with your accountant, not a call centre.',
  },
  {
    icon: KeyRound,
    title: 'Passwordless Client Portal',
    subtitle: 'Encrypted 2-click upload for slips and receipts.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Upfront Fixed Fees',
    subtitle: 'Clear quotes before work starts. No surprise hourly bills.',
  },
];

const LEDGER_ROWS = [
  {
    code: 'T1',
    preset: 't1',
    title: 'Personal & Family Tax Returns',
    detail: 'Employees, self-employed, rentals & $0 profit community filing',
    rate: 'From $125',
  },
  {
    code: 'T2',
    preset: 't2',
    title: 'Small Business Corporate Tax',
    detail: 'Year-end statements, T2 filing & salary vs. dividend planning',
    rate: 'From $1,100',
  },
  {
    code: 'BK',
    preset: 'bookkeeping',
    title: 'Monthly Cloud Bookkeeping',
    detail: 'Reconciliations, GST/HST, payroll & clear monthly financials',
    rate: 'From $225/mo',
  },
];

export default function Hero({ onOpenCalendly, onLaunchTool }) {
  return (
    <section
      id="top"
      className="border-b border-hairline bg-paper"
    >
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8 lg:pb-20 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Copy Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
              Brampton, Ontario · Serving the GTA &amp; Across Ontario
            </p>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Modern bookkeeping, small business tax, and personal tax,{' '}
              <span className="relative inline-block italic text-ink">
                all under one roof.
                {/* Custom sweeping crimson arc echoing the InstaThrive logo */}
                <svg
                  viewBox="0 0 280 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 10.5C74 2.5 186 1.5 277 8.5"
                    stroke="#D91119"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Work directly with your dedicated Canadian accountant. Honest
              fixed-fee quotes, zero offshore outsourcing, and simple paperless
              workflows built for individuals and small companies.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onOpenCalendly()}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-redDark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 sm:text-base"
              >
                Book a Free Discovery Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onLaunchTool?.('estimator', 't1')}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-ink/20 bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper-alt/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 sm:text-base"
              >
                <Calculator className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                Try Our Free Tools
              </button>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-slate-600">
              100% Canadian practice ·{' '}
              <span className="font-semibold text-brand-emeraldDark">
                $0 profit tax filing for qualifying students (&lt;$25K) and
                seniors (&lt;$20K)
              </span>
            </p>
          </div>

          {/* Right Paper-Inspired Canadian Fee & Clarity Ledger */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-hairline bg-white shadow-card lg:max-w-none">
              {/* Thin crimson stationery bar */}
              <div className="h-1 w-full bg-brand-red" aria-hidden="true" />

              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3 border-b border-hairline pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      InstaThrive Fee Schedule
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold text-ink">
                      Transparent from day one.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-brand-emeraldLight px-2.5 py-1 text-[11px] font-semibold text-brand-emeraldDark">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    CRA EFILE
                  </span>
                </div>

                {/* Clickable Ledger Rows */}
                <div className="divide-y divide-hairline">
                  {LEDGER_ROWS.map((row) => (
                    <button
                      key={row.code}
                      type="button"
                      onClick={() => onLaunchTool?.('estimator', row.preset)}
                      className="group flex w-full items-start justify-between gap-4 py-4 text-left transition-colors hover:bg-paper/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-hairline bg-paper font-sans text-[11px] font-bold text-ink transition-colors group-hover:border-brand-red/40 group-hover:text-brand-red">
                          {row.code}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink group-hover:text-brand-red">
                            {row.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                            {row.detail}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 font-sans text-sm font-bold tabular-nums text-ink">
                        {row.rate}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-2 flex items-center justify-between gap-3 border-t border-hairline pt-4">
                  <span className="text-xs text-slate-600">
                    Select any row to build an instant ballpark quote
                  </span>
                  <button
                    type="button"
                    onClick={() => onLaunchTool?.('estimator', 't1')}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-red underline decoration-brand-red/40 underline-offset-4 hover:text-brand-redDark"
                  >
                    Estimate Fee
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Hairline 4-Column Trust Strip */}
        <div
          aria-label="Key Firm Guarantees"
          className="mt-14 border-t border-hairline pt-8 sm:mt-16"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {TRUST_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <Icon
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-emerald"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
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
