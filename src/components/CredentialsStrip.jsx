import React from 'react';
import { Award, Cloud, Layers, FileScan, ShieldCheck } from 'lucide-react';

const CREDENTIALS = [
  { name: 'CPA Ontario', subtitle: 'Professional Standards', icon: Award },
  { name: 'QuickBooks Online', subtitle: 'Cloud Accounting', icon: Cloud },
  { name: 'Xero', subtitle: 'Cloud Accounting', icon: Layers },
  { name: 'Dext', subtitle: 'Receipt Capture', icon: FileScan },
  { name: 'CRA EFILE', subtitle: 'Authorized Filing', icon: ShieldCheck },
];

export default function CredentialsStrip() {
  return (
    <section
      aria-label="Credentials and Accounting Tech Stack"
      className="border-b border-hairline bg-white py-5"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            Tools &amp; Standards We Work With
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {CREDENTIALS.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.name}
                  className="inline-flex items-center gap-2 text-slate-700"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold text-ink sm:text-sm">
                    {badge.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
