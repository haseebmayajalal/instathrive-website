import React from 'react';
import {
  UserCheck,
  Building2,
  BookOpenCheck,
  Check,
  ArrowRight,
} from 'lucide-react';

const SERVICES = [
  {
    id: 'Personal Tax (T1)',
    icon: UserCheck,
    title: 'Personal Tax (T1)',
    description:
      'Stress-free personal returns for employees, families, self-employed professionals, investors, and rental property owners—with simple 2-click digital upload.',
    outcomes: [
      'Employees, families & self-employed (T2125)',
      'Investments, capital gains & rental schedules',
      '2-click passwordless portal document upload',
      'Fast CRA EFILE & direct accountant review',
    ],
    ctaLabel: 'Estimate Personal Tax',
    featured: false,
  },
  {
    id: 'Corporate Tax (T2)',
    icon: Building2,
    title: 'Small Business Corporate Tax (T2)',
    description:
      'Year-end financial statements, T2 corporate returns, CRA correspondence, and smart owner compensation planning (salary vs. dividends).',
    outcomes: [
      'Clean year-end compilation & financial statements',
      'Corporate T2 tax return & Schedule 100/125 filing',
      'Tax-smart salary vs. dividend planning',
      'Direct CRA correspondence & review support',
    ],
    ctaLabel: 'Book Corporate Tax Call',
    featured: true,
  },
  {
    id: 'Monthly Bookkeeping & Payroll',
    icon: BookOpenCheck,
    title: 'Ongoing Bookkeeping & Payroll',
    description:
      'Monthly reconciliations, GST/HST filings, payroll processing, and clear monthly financial statements tailored for small companies.',
    outcomes: [
      'Monthly bank & credit card reconciliations',
      'Timely GST/HST calculations & CRA filings',
      'Canadian payroll, remittances, ROEs & T4s',
      'Clear monthly P&L & balance sheet reporting',
    ],
    ctaLabel: 'Inquire About Bookkeeping',
    featured: false,
  },
];

export default function Services({ onSelectService, onOpenCalendly }) {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
            Our Services
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Outcome-driven accounting built for real life and growing businesses
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Whether you need a smooth personal return, year-end T2 advisory, or
            dependable monthly books, everything runs under one roof with clear
            communication.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className={`relative flex flex-col rounded-2xl border bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card sm:p-8 ${
                  service.featured
                    ? 'border-navy/25 shadow-card ring-1 ring-navy/5'
                    : 'border-slate-200 shadow-subtle'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white shadow-sm">
                    <Icon className="h-6 w-6 text-red-400" aria-hidden="true" />
                  </div>
                  {service.featured && (
                    <span className="rounded-full bg-brand-redLight px-3 py-1 text-xs font-semibold text-brand-red ring-1 ring-inset ring-red-200">
                      Small Business Core
                    </span>
                  )}
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-navy">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <ul className="mt-6 flex-1 space-y-3 border-t border-slate-100 pt-6">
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

                <div className="mt-8 pt-2">
                  {service.featured ? (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenCalendly(
                          'Discuss your Small Business Corporate Tax (T2) & year-end planning.'
                        )
                      }
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-light focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                    >
                      {service.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href="#contact"
                      onClick={() => onSelectService?.(service.id)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
                    >
                      {service.ctaLabel}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
