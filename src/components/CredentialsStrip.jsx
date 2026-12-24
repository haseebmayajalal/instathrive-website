import React from 'react';
import { Award, Cloud, Layers, FileScan, ShieldCheck } from 'lucide-react';

const CREDENTIALS = [
  { name: 'CPA Ontario', subtitle: 'Designation Slot', icon: Award },
  { name: 'QuickBooks Online', subtitle: 'Cloud Accounting', icon: Cloud },
  { name: 'Xero', subtitle: 'Cloud Accounting', icon: Layers },
  { name: 'Dext', subtitle: 'Receipt Automation', icon: FileScan },
  { name: 'CRA EFILE', subtitle: 'Authorized Filing', icon: ShieldCheck },
];

export default function CredentialsStrip() {
  return (
    <section
      aria-label="Credentials and Accounting Tech Stack"
      className="border-b border-slate-200/80 bg-white py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Trusted Credentials &amp; Modern Canadian Tech Stack
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CREDENTIALS.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.name}
                className="flex items-center justify-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-4 py-3 text-slate-600 grayscale transition-all hover:border-slate-300 hover:text-navy hover:grayscale-0"
              >
                <Icon className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                <div className="min-w-0 text-left">
                  <p className="truncate font-display text-xs font-bold text-slate-700 sm:text-sm">
                    {badge.name}
                  </p>
                  <p className="truncate text-[10px] font-medium text-slate-400">
                    {badge.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
