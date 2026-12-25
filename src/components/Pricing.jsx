import React from 'react';
import {
  Check,
  ArrowRight,
  HeartHandshake,
  Calendar,
  Calculator,
} from 'lucide-react';

const PRICING_TIERS = [
  {
    name: 'Personal Tax (T1)',
    price: '$125',
    cadence: '/ return',
    note: 'Self-employed returns from $295',
    description:
      'Accurate personal tax preparation for individuals, families, investors, and rental property owners.',
    features: [
      'Passwordless 2-click digital document upload',
      'Authorized CRA EFILE submission',
      'Direct senior-level review & credit check',
      'Year-round CRA notice guidance',
    ],
    popular: false,
    ctaLabel: 'Get a Custom Quote',
    modalNote:
      'Get a tailored fixed-fee quote for your Personal Tax (T1) return.',
  },
  {
    name: 'Small Business Corporate Tax (T2)',
    price: '$1,100',
    cadence: '/ year',
    note: 'Assumes clean, reconciled books; cleanup quoted separately',
    description:
      'Corporate year-end financial statements, T2 compliance, and proactive owner compensation planning.',
    features: [
      'Year-end compilation & financial statements',
      'T2 corporate tax return & CRA EFILE',
      'Owner compensation review (salary vs. dividends)',
      'CRA correspondence & instalment guidance',
    ],
    popular: false,
    ctaLabel: 'Get a Custom Quote',
    modalNote:
      'Get a fixed-fee quote for your Small Business Corporate Tax (T2) filing.',
  },
  {
    name: 'Monthly Bookkeeping',
    price: '$225',
    cadence: '/ month',
    note: 'Up to 50–75 monthly transactions',
    description:
      'Hands-off cloud bookkeeping, GST/HST filings, and monthly financials so you always know where you stand.',
    features: [
      'Monthly bank & credit card reconciliations',
      'GST/HST return preparation & filing',
      'Cloud software setup (QBO / Xero + Dext)',
      'Dedicated year-round accounting support',
    ],
    popular: true,
    ctaLabel: 'Book a Free Discovery Call',
    modalNote:
      'Book a free 15-minute call to set up your Monthly Bookkeeping plan.',
  },
];

export default function Pricing({
  onOpenCalendly,
  onSelectService,
  onLaunchTool,
}) {
  return (
    <section id="pricing" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Left-Aligned Header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
            Transparent Pricing
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Clear starting prices, agreed in writing before we begin.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            No surprise hourly invoices. Every engagement starts with a clear,
            fixed-fee quote (all prices + HST).
          </p>
        </div>

        {/* 3-Column Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col rounded-xl border bg-white p-7 transition-colors sm:p-8 ${
                tier.popular
                  ? 'border-brand-red/50 shadow-card ring-1 ring-brand-red/15'
                  : 'border-hairline hover:border-ink/30'
              }`}
            >
              {tier.popular && (
                <div className="mb-4 inline-flex w-fit items-center rounded-md bg-brand-red px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  Most Popular
                </div>
              )}

              <h3 className="font-display text-2xl font-semibold text-ink">
                {tier.name}
              </h3>

              <div className="mt-4">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Starting at
                </span>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-semibold tabular-nums tracking-tight text-ink">
                    {tier.price}
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    {tier.cadence}
                  </span>
                </div>
              </div>

              <p className="mt-2 text-xs italic text-slate-600">{tier.note}</p>

              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {tier.description}
              </p>

              <ul className="mt-6 flex-1 space-y-3 border-t border-hairline pt-6">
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
                      : 'border border-ink/20 bg-white text-ink hover:border-ink hover:bg-paper'
                  }`}
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {tier.ctaLabel}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing-to-Estimator Bridge Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-hairline bg-paper px-6 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Calculator
              className="h-5 w-5 shrink-0 text-brand-red"
              aria-hidden="true"
            />
            <p className="text-sm text-slate-700">
              <strong className="font-semibold text-ink">
                Want a tailored estimate (including ~15% All-in-One Bundle
                savings)?
              </strong>{' '}
              Try our interactive 30-second Fee Estimator below.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onLaunchTool?.('estimator', 'bundle')}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-red underline decoration-brand-red/40 underline-offset-4 hover:text-brand-redDark"
          >
            Open Fee Estimator
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Dedicated Community Support Full-Width Banner */}
        <div className="mt-8 rounded-xl border border-emerald-300/80 bg-brand-emeraldLight p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-emerald text-white">
                <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-emeraldDark">
                  Community Commitment
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                  $0 Profit Community Tax Filing for Students &amp; Seniors
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
                  We believe in making students&apos; lives easier and
                  supporting seniors on fixed incomes. We offer at-cost ($0
                  profit) personal tax filing for:
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3.5 py-2 text-sm font-semibold text-ink">
                    <Check
                      className="h-4 w-4 text-brand-emerald"
                      aria-hidden="true"
                    />
                    Students earning under{' '}
                    <strong className="text-brand-emeraldDark">$25,000</strong>
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3.5 py-2 text-sm font-semibold text-ink">
                    <Check
                      className="h-4 w-4 text-brand-emerald"
                      aria-hidden="true"
                    />
                    Seniors earning under{' '}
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
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-emerald px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-emeraldDark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald focus-visible:ring-offset-2 lg:w-auto"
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
