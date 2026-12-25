import React from 'react';
import { Check, ArrowRight, Calculator, Calendar } from 'lucide-react';

const SERVICES = [
  {
    num: '01',
    id: 'Personal Tax (T1)',
    anchorId: 'personal-tax',
    estimatorPreset: 't1',
    title: 'Personal Tax (T1)',
    description:
      'Personal returns for employees, families, self-employed professionals, investors, and rental property owners, handled through a simple 2-click upload.',
    outcomes: [
      'Employees, families & self-employed (T2125)',
      'Investments, capital gains & rental schedules',
      'Encrypted passwordless portal document upload',
      'Direct CRA EFILE & senior accountant review',
    ],
    ctaLabel: 'Estimate Personal Tax',
    ctaType: 'estimator',
    featured: false,
  },
  {
    num: '02',
    id: 'Corporate Tax (T2)',
    anchorId: 'corporate-tax',
    estimatorPreset: 't2',
    title: 'Small Business Corporate Tax (T2)',
    description:
      'Year-end financial statements, T2 corporate filings, CRA correspondence, and practical owner compensation planning across salary and dividends.',
    outcomes: [
      'Clean year-end compilation & financial statements',
      'Corporate T2 tax return & Schedule 100/125 filing',
      'Practical salary vs. dividend planning',
      'Direct CRA correspondence & review support',
    ],
    ctaLabel: 'Book Corporate Tax Call',
    ctaType: 'booking',
    featured: true,
  },
  {
    num: '03',
    id: 'Monthly Bookkeeping & Payroll',
    anchorId: 'bookkeeping-payroll',
    estimatorPreset: 'bookkeeping',
    title: 'Ongoing Bookkeeping & Payroll',
    description:
      'Monthly reconciliations, GST/HST filings, Canadian payroll runs, and clear monthly financial statements tailored for small companies.',
    outcomes: [
      'Monthly bank & credit card reconciliations',
      'Timely GST/HST calculations & CRA filings',
      'Canadian payroll, remittances, ROEs & T4s',
      'Monthly P&L & balance sheet reporting',
    ],
    ctaLabel: 'Estimate Monthly Bookkeeping',
    ctaType: 'estimator',
    featured: false,
  },
];

export default function Services({
  onOpenCalendly,
  onLaunchTool,
  onNavigate,
}) {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-hairline pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
              Our Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Practical accounting for families and growing small businesses.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Whether you need a smooth personal return, a corporate year-end,
              or dependable monthly books, everything stays under one roof.
            </p>
            <button
              type="button"
              onClick={() => onNavigate?.('/services')}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-brand-red decoration-2 underline-offset-4 transition-colors hover:text-brand-red"
            >
              View full scope &amp; deliverables
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3 Editorial Numbered Service Columns */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className={`flex flex-col rounded-xl border bg-paper/50 p-7 transition-colors hover:border-ink/30 hover:bg-white sm:p-8 ${
                service.featured
                  ? 'border-ink/25 bg-white shadow-card'
                  : 'border-hairline'
              }`}
            >
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="font-display text-2xl font-medium italic text-brand-red">
                  {service.num}
                </span>
                {service.featured && (
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                    Small Business Core
                  </span>
                )}
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold text-ink">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-hairline pt-6">
                {service.outcomes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-2.5 pt-2">
                {service.ctaType === 'booking' ? (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenCalendly(
                        'Discuss your Small Business Corporate Tax (T2) and year-end planning.'
                      )
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    {service.ctaLabel}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onLaunchTool?.('estimator', service.estimatorPreset)
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-ink/20 bg-white px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper-alt/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                  >
                    <Calculator
                      className="h-4 w-4 text-brand-emerald"
                      aria-hidden="true"
                    />
                    {service.ctaLabel}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    onNavigate?.('/services', `#${service.anchorId}`)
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
      </div>
    </section>
  );
}
