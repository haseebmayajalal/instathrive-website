import React from 'react';
import { XCircle, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';

const COMPARISON_ROWS = [
  {
    category: 'Billing',
    traditional: 'Surprise hourly bills for quick emails',
    instathrive: 'Transparent fixed-fee quotes',
  },
  {
    category: 'Access',
    traditional: 'Handed off to junior staff or call centres',
    instathrive: 'Direct senior-level access',
  },
  {
    category: 'Document Sharing',
    traditional: 'Emailing sensitive PDFs or dropping off paper',
    instathrive: 'Encrypted, passwordless magic-link portal',
  },
  {
    category: 'Data Location',
    traditional: 'Often outsourced offshore',
    instathrive: '100% Canadian — zero outsourcing',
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
      className="border-y border-slate-200/80 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
            Why Switch
          </p>
          <h2
            id="comparison-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl"
          >
            Traditional Accounting Firms vs. {SITE_CONFIG.firmName}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Accounting shouldn&apos;t feel opaque, slow, or intimidating. See
            how a modern Canadian cloud practice compares side by side.
          </p>
        </div>

        {/* Side-by-Side Comparison Card */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
          {/* Desktop Column Headers */}
          <div className="hidden grid-cols-12 border-b border-slate-200 bg-slate-50/90 md:grid">
            <div className="col-span-3 px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
              Category
            </div>
            <div className="col-span-4 border-l border-slate-200 px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
              Traditional Accounting Firms
            </div>
            <div className="col-span-5 border-l border-emerald-200/80 bg-brand-emeraldLight/70 px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-brand-emeraldDark">
              {SITE_CONFIG.firmName} (Modern Cloud Partner)
            </div>
          </div>

          <div className="divide-y divide-slate-200/90">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.category}
                className="grid grid-cols-1 md:grid-cols-12"
              >
                {/* Category Label */}
                <div className="bg-slate-50/60 px-5 py-3.5 md:col-span-3 md:flex md:items-center md:bg-white md:px-6 md:py-5">
                  <span className="font-display text-sm font-bold text-navy">
                    {row.category}
                  </span>
                </div>

                {/* Traditional Firm Column */}
                <div className="flex items-start gap-2.5 border-t border-slate-100 px-5 py-3.5 md:col-span-4 md:items-center md:border-l md:border-t-0 md:border-slate-200 md:px-6 md:py-5">
                  <XCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-rose-400 md:mt-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 md:hidden">
                      Traditional Firms
                    </span>
                    <span className="text-sm text-slate-500">
                      {row.traditional}
                    </span>
                  </div>
                </div>

                {/* InstaThrive Column */}
                <div className="flex items-start gap-2.5 border-t border-emerald-100 bg-brand-emeraldLight/45 px-5 py-4 md:col-span-5 md:items-center md:border-l md:border-t-0 md:border-emerald-200/70 md:px-6 md:py-5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-emerald md:mt-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-emerald md:hidden">
                      {SITE_CONFIG.firmName}
                    </span>
                    <span className="text-sm font-semibold text-navy">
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
