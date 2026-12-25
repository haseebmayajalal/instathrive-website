import React from 'react';
import {
  Calculator,
  ClipboardCheck,
  Home,
  LineChart,
  ArrowRight,
} from 'lucide-react';

const TOOL_CARDS = [
  {
    id: 'estimator',
    icon: Calculator,
    label: 'Instant Fee Estimator',
    description:
      'Build an upfront ballpark fixed-fee quote (+ HST) for T1, T2, monthly bookkeeping, or our all-in-one bundle.',
    cta: 'Estimate your fee',
  },
  {
    id: 'checklist',
    icon: ClipboardCheck,
    label: 'Tax Document Checklist',
    description:
      'Check off your tax situation to generate a tailored, printable list of exact CRA slips and records to gather.',
    cta: 'Build your checklist',
  },
  {
    id: 'mortgage',
    icon: Home,
    label: 'Canadian Mortgage Paydown',
    description:
      'Model accelerated bi-weekly, double-up, and annual lump-sum prepayments using Canadian semi-annual compounding.',
    cta: 'Calculate interest saved',
  },
  {
    id: 'retirement',
    icon: LineChart,
    label: 'Compound Growth to Age 65',
    description:
      'Visualize your contributions vs. "income on income" compounding inside Canadian TFSA, RRSP, and FHSA accounts.',
    cta: 'Project your growth',
  },
];

export default function ToolsPreview({ onLaunchTool, onNavigate }) {
  return (
    <section
      id="free-tools"
      className="scroll-mt-20 border-y border-hairline bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
              Free Interactive Tools
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Canadian calculators and checklists, free with no signup.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate?.('/tools')}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink underline decoration-brand-red decoration-2 underline-offset-4 transition-colors hover:text-brand-red"
          >
            Open Free Tools Hub
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TOOL_CARDS.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => onLaunchTool?.(tool.id)}
                className="group flex flex-col items-start justify-between rounded-xl border border-hairline bg-white p-6 text-left transition-colors hover:border-ink/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
              >
                <div>
                  <Icon
                    className="h-5 w-5 text-brand-red"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink transition-colors group-hover:text-brand-red">
                    {tool.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {tool.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-ink group-hover:text-brand-red">
                  {tool.cta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
