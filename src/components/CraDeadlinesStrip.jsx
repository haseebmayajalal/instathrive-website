import React from 'react';
import {
  CalendarClock,
  ArrowRight,
  GraduationCap,
  Briefcase,
  ClipboardCheck,
  Calendar,
} from 'lucide-react';

const CRA_DEADLINES = [
  {
    date: 'April 30',
    title: 'Personal Tax (T1) Filing & Payment',
    detail:
      'Standard filing and payment deadline for salaried employees, families, students, and seniors—and payment due date for self-employed balances.',
  },
  {
    date: 'June 15',
    title: 'Self-Employed (T1 / T2125) Filing',
    detail:
      'Extended filing deadline for sole proprietors and spouses. Note: any tax balance owing is still due April 30 to avoid CRA interest.',
  },
  {
    date: '6 Months Post Year-End',
    title: 'Corporate Tax (T2) Filing',
    detail:
      'Corporate T2 returns are due 6 months after your fiscal year-end. Corporate tax payments are generally due 2 to 3 months after year-end.',
  },
  {
    date: 'Monthly / Quarterly',
    title: 'GST/HST & Payroll Remittances',
    detail:
      'Filing schedules depend on your CRA registration. Keeping books reconciled monthly prevents late penalties and protects Input Tax Credits.',
  },
];

export default function CraDeadlinesStrip({
  onNavigate,
  onLaunchTool,
  onOpenCalendly,
}) {
  return (
    <section
      id="cra-deadlines"
      aria-labelledby="cra-deadlines-heading"
      className="border-b border-hairline bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
              <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
              Key Canadian CRA Dates
            </p>
            <h2
              id="cra-deadlines-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              Stay ahead of CRA deadlines all year.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Bookmark these core Canadian filing dates. When a deadline falls on
            a weekend or public holiday, the CRA accepts filings on the next
            business day.
          </p>
        </div>

        {/* 4 Scannable CRA Deadline Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CRA_DEADLINES.map((item) => (
            <div
              key={item.title}
              className="flex flex-col rounded-xl border border-hairline bg-paper/70 p-6 transition-colors hover:border-ink/30 hover:bg-white"
            >
              <span className="font-display text-2xl font-semibold tabular-nums text-brand-red">
                {item.date}
              </span>
              <h3 className="mt-3 font-sans text-sm font-bold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Two-Path Starter Launchpad: First-Time Filers & New Business Owners */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Path A: First-Time Canadian Tax Filer */}
          <div className="flex flex-col justify-between rounded-xl border border-emerald-200/90 bg-brand-emeraldLight/65 p-6 sm:p-7">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-emeraldDark">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                First-Time Tax Filer?
              </div>
              <h3 className="mt-2.5 font-display text-2xl font-semibold text-ink">
                Filing in Canada for the first time does not have to feel
                overwhelming.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                Even with low or $0 income, filing unlocks the GST/HST credit,
                Ontario Trillium Benefit, and tuition carryforwards (T2202).
                Students earning under $25,000 qualify for our $0 profit ($35
                at-cost) community filing.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  onNavigate?.('/blog/first-time-tax-filers-guide-ontario')
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-emerald px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-emeraldDark sm:text-sm"
              >
                Read First-Time Filer Guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onLaunchTool?.('checklist')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink sm:text-sm"
              >
                <ClipboardCheck
                  className="h-4 w-4 text-brand-emerald"
                  aria-hidden="true"
                />
                Build Tax Checklist
              </button>
            </div>
          </div>

          {/* Path B: Starting a New Ontario Business */}
          <div className="flex flex-col justify-between rounded-xl border border-hairline bg-paper p-6 sm:p-7">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-red">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                Starting a New Business?
              </div>
              <h3 className="mt-2.5 font-display text-2xl font-semibold text-ink">
                Get your bookkeeping and HST right in your first 90 days.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Unsure about Sole Proprietorship vs. Incorporation, the $30,000
                GST/HST registration rule, or what expenses you can write off
                from Day 1? Start with our plain-English Canadian startup guide.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  onNavigate?.(
                    '/blog/new-ontario-business-bookkeeping-hst-guide'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-navy-light sm:text-sm"
              >
                Read New Business Guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenCalendly?.(
                    'New Ontario business setup: bookkeeping, HST registration & structure.'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-ink/20 bg-white px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink sm:text-sm"
              >
                <Calendar className="h-4 w-4 text-brand-red" aria-hidden="true" />
                Book a Free 15-Min Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
