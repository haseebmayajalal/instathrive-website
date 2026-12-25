import React from 'react';
import { Minus, Check } from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';

const COMPARISON_ROWS = [
  {
    category: 'Billing',
    traditional: 'Surprise hourly bills for quick emails',
    instathrive: 'Upfront fixed-fee quotes before work starts',
  },
  {
    category: 'Access',
    traditional: 'Handed off to junior staff or call centres',
    instathrive: 'Direct access to your senior Canadian advisor',
  },
  {
    category: 'Document Sharing',
    traditional: 'Emailing sensitive PDFs or paper drop-offs',
    instathrive: 'Encrypted, passwordless magic-link portal',
  },
  {
    category: 'Data Location',
    traditional: 'Often outsourced offshore',
    instathrive: '100% Canadian, zero offshore outsourcing',
  },
];

export default function Comparison() {
  return (
    <section
      aria-labelledby="comparison-heading"
      className="border-t border-hairline bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
            Why Clients Switch
          </p>
          <h2
            id="comparison-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            How {SITE_CONFIG.firmName} compares to a traditional firm.
          </h2>
        </div>

        {/* Calm Editorial Hairline Table */}
        <div className="mt-10 overflow-hidden rounded-xl border border-hairline bg-white">
          <div className="hidden grid-cols-12 border-b border-hairline bg-paper md:grid">
            <div className="col-span-3 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
              Area
            </div>
            <div className="col-span-4 border-l border-hairline px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
              Traditional Firms
            </div>
            <div className="col-span-5 border-l border-hairline bg-brand-emeraldLight/55 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-emeraldDark">
              {SITE_CONFIG.firmName}
            </div>
          </div>

          <div className="divide-y divide-hairline">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.category}
                className="grid grid-cols-1 md:grid-cols-12"
              >
                <div className="bg-paper/50 px-5 py-3.5 md:col-span-3 md:flex md:items-center md:bg-white md:px-6 md:py-4">
                  <span className="text-sm font-semibold text-ink">
                    {row.category}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 border-t border-hairline px-5 py-3.5 md:col-span-4 md:items-center md:border-l md:border-t-0 md:px-6 md:py-4">
                  <Minus
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 md:mt-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-slate-600">
                    {row.traditional}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 border-t border-emerald-100 bg-brand-emeraldLight/30 px-5 py-3.5 md:col-span-5 md:items-center md:border-l md:border-t-0 md:border-hairline md:px-6 md:py-4">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald md:mt-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-ink">
                    {row.instathrive}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
