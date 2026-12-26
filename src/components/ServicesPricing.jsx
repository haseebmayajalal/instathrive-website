import React from 'react';
import {
  Check,
  ArrowRight,
  HeartHandshake,
  Calendar,
  Calculator,
} from 'lucide-react';

const SERVICE_TIERS = [
  {
    num: '01',
    anchorId: 'personal-tax',
    estimatorPreset: 't1',
    name: 'Personal Tax (T1)',
    price: '$125',
    cadence: '/ return',
    note: 'Self-employed (T2125) & rental (T776) returns from $295',
    description:
      'Accurate personal returns for employees, families, self-employed professionals, investors, and rental property owners.',
    features: [
      'Passwordless 2-click digital document upload',
      'Authorized CRA EFILE & full federal/provincial credit check',
      'Self-employed, rental & capital gains schedules',
      'Year-round CRA notice guidance included',
    ],
    popular: false,
    ctaLabel: 'Estimate Personal Tax',
    ctaType: 'estimator',
  },
  {
    num: '02',
    anchorId: 'corporate-tax',
    estimatorPreset: 't2',
    name: 'Small Business Corporate Tax (T2)',
    price: '$1,100',
    cadence: '/ year',
    note: 'Assumes clean, reconciled books; cleanup quoted upfront',
    description:
      'Year-end financial statements, T2 corporate returns, CRA correspondence, and practical owner compensation planning.',
    features: [
      'Year-end financial statements & T2 corporate filing',
      'Federal & provincial schedules & SBD optimization',
      'Salary vs. dividend compensation planning',
      'Direct CRA correspondence & instalment guidance',
    ],
    popular: false,
    ctaLabel: 'Estimate Corporate Tax',
    ctaType: 'estimator',
  },
  {
    num: '03',
    anchorId: 'bookkeeping-payroll',
    estimatorPreset: 'bookkeeping',
    name: 'Monthly Bookkeeping & Payroll',
    price: '$225',
    cadence: '/ month',
    note: 'Up to 50–75 transactions/mo · Software billed separately or at partner rates',
    description:
      "We don't just bookkeep—we partner. Get reconciled books, GST/HST, and payroll paired with value-added monthly review and practical management feedback to help grow your business. We grow when you thrive. Let us show you how.",
    features: [
      'Monthly bank & credit card reconciliations (QBO / Xero)',
      'GST/HST tracking, preparation & CRA filing',
      'Canadian payroll runs, remittances, ROEs & T4s',
      'Value-added monthly review, margin insights & growth feedback',
    ],
    popular: true,
    ctaLabel: 'Book a Free Discovery Call',
    ctaType: 'booking',
  },
];

const GTA_NICHES = [
  'Incorporated IT & Consultants',
  'Trades & Contractors',
  'Rental & Real Estate Owners',
  'Healthcare Professionals',
  'Trucking & Logistics',
  'E-Commerce & Local Retail',
];

export default function ServicesPricing({
  onOpenCalendly,
  onSelectService,
  onLaunchTool,
  onNavigate,
}) {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-white py-20 sm:py-24"
    >
      {/* Secondary #pricing anchor so navbar Pricing links land cleanly */}
      <div id="pricing" className="scroll-mt-24" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Asymmetric Header */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-hairline pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              Services &amp; Transparent Pricing
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Clear scope and fixed starting prices, agreed before we begin.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              No surprise hourly bills. All engagements start with a clear
              fixed-fee quote (+ HST).
            </p>
            <button
              type="button"
              onClick={() => onNavigate?.('/services')}
              className="mt-3.5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-brand-red decoration-2 underline-offset-4 transition-colors hover:text-brand-red"
            >
              View full scope &amp; deliverables
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Unified 3-Column Services & Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {SERVICE_TIERS.map((tier) => (
            <article
              key={tier.name}
              className={`flex flex-col rounded-xl border p-7 transition-colors sm:p-8 ${
                tier.popular
                  ? 'border-ink/30 bg-white shadow-card ring-1 ring-ink/5'
                  : 'border-hairline bg-paper/50 hover:border-ink/25 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="font-display text-xl font-medium italic text-ink/45">
                  {tier.num}
                </span>
                {tier.popular && (
                  <span className="rounded-md bg-brand-red px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                )}
              </div>

              <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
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

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-hairline pt-6">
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

              <div className="mt-8 space-y-2.5 pt-2">
                {tier.ctaType === 'booking' ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCalendly(
                        'Book a free 15-minute call to set up your Monthly Bookkeeping & Payroll plan.'
                      )
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-redDark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    {tier.ctaLabel}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onLaunchTool?.('estimator', tier.estimatorPreset)
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-ink/20 bg-white px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                  >
                    <Calculator
                      className="h-4 w-4 text-brand-emerald"
                      aria-hidden="true"
                    />
                    {tier.ctaLabel}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    onNavigate?.('/services', `#${tier.anchorId}`)
                  }
                  className="inline-flex w-full items-center justify-center gap-1.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-brand-red"
                >
                  Full scope &amp; deliverables
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* GTA Small Business Niches Strip */}
        <div className="mt-10 border-y border-hairline py-5">
          <div className="flex flex-col items-start gap-3 lg:flex-row lg:items-center lg:justify-between">
            <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Who We Work Best With
            </p>
            <div className="flex flex-wrap gap-2">
              {GTA_NICHES.map((niche) => (
                <span
                  key={niche}
                  className="rounded-md border border-hairline bg-paper px-3 py-1 text-xs font-medium text-ink"
                >
                  {niche}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Fee Estimator Bridge Bar (Fixed Copy — Links to /tools) */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-hairline bg-paper px-6 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Calculator
              className="h-5 w-5 shrink-0 text-ink"
              aria-hidden="true"
            />
            <p className="text-sm text-slate-700">
              <strong className="font-semibold text-ink">
                Want a tailored ballpark quote (including ~15% All-in-One Bundle
                savings)?
              </strong>{' '}
              Try our interactive 30-second Fee Estimator.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onLaunchTool?.('estimator', 'bundle')}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink underline decoration-brand-red decoration-2 underline-offset-4 hover:text-brand-red"
          >
            Open Fee Estimator
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Single Dedicated Community Support Callout ($0 Profit / $35 At-Cost) */}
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
                  $0 Profit ($35 At-Cost) Community Tax Filing
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
                  We believe students and seniors on fixed incomes should keep
                  every dollar of their credits and refunds. We file personal T1
                  returns for a flat{' '}
                  <strong className="text-ink">$35 at-cost fee</strong> ($0 firm
                  profit, covering only software &amp; encrypted portal costs)
                  for:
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
