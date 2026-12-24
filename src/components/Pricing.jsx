import React from 'react';
import {
  Check,
  ArrowRight,
  HeartHandshake,
  Sparkles,
  Calendar,
} from 'lucide-react';

const PRICING_TIERS = [
  {
    name: 'Personal Tax (T1)',
    price: '$125',
    cadence: '/ return',
    note: 'Self-employed returns from $295',
    description:
      'Complete, accurate personal tax preparation for individuals, families, investors, and rental owners.',
    features: [
      'Passwordless 2-click digital document upload',
      'Authorized CRA EFILE submission',
      'Direct senior-level review & credit check',
      'Year-round CRA notice guidance',
    ],
    popular: false,
    ctaLabel: 'Get a Custom Quote',
    modalNote: 'Get a tailored fixed-fee quote for your Personal Tax (T1) return.',
  },
  {
    name: 'Small Business Corporate Tax (T2)',
    price: '$1,100',
    cadence: '/ year',
    note: 'Assumes clean, reconciled books; cleanup quoted separately',
    description:
      'End-to-end corporate year-end compliance and proactive tax planning for Canadian-controlled private corporations.',
    features: [
      'Year-end compilation & financial statements',
      'T2 corporate tax return & CRA EFILE',
      'Owner compensation review (salary vs. dividends)',
      'CRA correspondence & instalment guidance',
    ],
    popular: false,
    ctaLabel: 'Get a Custom Quote',
    modalNote: 'Get a fixed-fee quote for your Small Business Corporate Tax (T2) filing.',
  },
  {
    name: 'Monthly Bookkeeping',
    price: '$225',
    cadence: '/ month',
    note: 'Up to 50–75 monthly transactions',
    description:
      'Hands-off cloud bookkeeping, GST/HST filings, and clear monthly financials so you always know your numbers.',
    features: [
      'Monthly bank & credit card reconciliations',
      'GST/HST return preparation & filing',
      'Cloud software setup (QBO / Xero + Dext)',
      'Dedicated year-round accounting support',
    ],
    popular: true,
    ctaLabel: 'Book a Free Discovery Call',
    modalNote: 'Book a free 15-minute call to set up your Monthly Bookkeeping plan.',
  },
];

export default function Pricing({ onOpenCalendly, onSelectService }) {
  return (
    <section id="pricing" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
            Transparent Pricing
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Fair, &ldquo;Starting At&rdquo; Fixed-Fee Pricing
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            No surprise hourly bills. Every engagement starts with a clear,
            fixed-fee quote (all prices + HST).
          </p>
        </div>

        {/* 3-Column Pricing Cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-2xl border bg-white p-7 sm:p-8 ${
                tier.popular
                  ? 'border-brand-red/40 shadow-card ring-2 ring-brand-red/15'
                  : 'border-slate-200 shadow-subtle'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-7 inline-flex items-center gap-1.5 rounded-full bg-brand-red px-3.5 py-1 text-xs font-bold text-white shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Most Popular
                </div>
              )}

              <h3 className="font-display text-xl font-bold text-navy">
                {tier.name}
              </h3>

              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Starting at
                </span>
              </div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold tracking-tight text-navy">
                  {tier.price}
                </span>
                <span className="text-sm font-medium text-slate-500">
                  {tier.cadence}
                </span>
              </div>

              <p className="mt-2 text-xs font-medium italic text-slate-500">
                {tier.note}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {tier.description}
              </p>

              <ul className="mt-6 flex-1 space-y-3 border-t border-slate-100 pt-6">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenCalendly(tier.modalNote)}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 ${
                    tier.popular
                      ? 'bg-brand-red text-white shadow-sm hover:bg-brand-redDark'
                      : 'border border-slate-300 bg-white text-navy hover:border-navy hover:bg-slate-50'
                  }`}
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {tier.ctaLabel}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated Community Support Full-Width Banner */}
        <div className="mt-10 rounded-2xl border-2 border-brand-emerald/40 bg-brand-emeraldLight p-6 shadow-subtle sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-emerald text-white shadow-sm">
                <HeartHandshake className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-emeraldDark ring-1 ring-emerald-200">
                  Community Commitment
                </div>
                <h3 className="mt-2 font-display text-xl font-bold text-navy sm:text-2xl">
                  $0 Profit Community Tax Filing — Students &amp; Seniors
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
                  We believe in making students&apos; lives easier—not harder—and
                  supporting seniors on fixed incomes. We offer at-cost ($0
                  profit) personal tax filing for:
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-navy shadow-sm ring-1 ring-emerald-200">
                    <Check className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                    Students with annual income under{' '}
                    <strong className="text-brand-emeraldDark">$25,000</strong>
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-navy shadow-sm ring-1 ring-emerald-200">
                    <Check className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                    Seniors with annual income under{' '}
                    <strong className="text-brand-emeraldDark">$20,000</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href="#contact"
                onClick={() =>
                  onSelectService?.('Student / Senior Community Filing')
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-emerald px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-emeraldDark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald focus-visible:ring-offset-2 lg:w-auto"
              >
                Apply for Community Filing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
