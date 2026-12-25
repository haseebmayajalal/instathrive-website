import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';

const COMPARISON_ROWS = [
  {
    category: 'Billing',
    traditional: 'Surprise hourly bills for quick emails',
    instathrive: 'Transparent fixed-fee quotes agreed upfront',
  },
  {
    category: 'Access',
    traditional: 'Handed off to junior staff or call centres',
    instathrive: 'Direct access to your senior accountant',
  },
  {
    category: 'Document Sharing',
    traditional: 'Emailing sensitive PDFs or dropping off paper',
    instathrive: 'Encrypted, passwordless magic-link portal',
  },
  {
    category: 'Data Location',
    traditional: 'Often outsourced offshore',
    instathrive: '100% Canadian, zero outsourcing',
  },
  {
    category: 'Community Impact',
    traditional: 'Standard fees for everyone',
    instathrive: '$0 profit filing for qualifying students & seniors',
  },
];

export default function Comparison() {
  return (
    <section
      aria-labelledby="comparison-heading"
      className="border-y border-hairline bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
            Why Clients Switch
          </p>
          <h2
            id="comparison-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            How {SITE_CONFIG.firmName} compares to a traditional firm.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Accounting should feel clear and dependable, not slow or
            unpredictable.
          </p>
        </div>

        {/* Clean Hairline Comparison Table */}
        <div className="mt-12 overflow-hidden rounded-xl border border-hairline bg-white shadow-subtle">
          <div className="hidden grid-cols-12 border-b border-hairline bg-paper-alt/70 md:grid">
            <div className="col-span-3 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
              Area
            </div>
            <div className="col-span-4 border-l border-hairline px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
              Traditional Accounting Firms
            </div>
            <div className="col-span-5 border-l border-emerald-200/80 bg-brand-emeraldLight/70 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-emeraldDark">
              {SITE_CONFIG.firmName}
            </div>
          </div>

          <div className="divide-y divide-hairline">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.category}
                className="grid grid-cols-1 md:grid-cols-12"
              >
                <div className="bg-paper/60 px-5 py-3.5 md:col-span-3 md:flex md:items-center md:bg-white md:px-6 md:py-5">
                  <span className="text-sm font-semibold text-ink">
                    {row.category}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 border-t border-hairline px-5 py-3.5 md:col-span-4 md:items-center md:border-l md:border-t-0 md:px-6 md:py-5">
                  <XCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-rose-400 md:mt-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500 md:hidden">
                      Traditional Firms
                    </span>
                    <span className="text-sm text-slate-600">
                      {row.traditional}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 border-t border-emerald-100 bg-brand-emeraldLight/40 px-5 py-4 md:col-span-5 md:items-center md:border-l md:border-t-0 md:border-emerald-200/70 md:px-6 md:py-5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald md:mt-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-brand-emeraldDark md:hidden">
                      {SITE_CONFIG.firmName}
                    </span>
                    <span className="text-sm font-semibold text-ink">
                      {row.instathrive}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
