import React from 'react';
import { ArrowLeft, Calendar, ShieldCheck } from 'lucide-react';
import ToolsHub from './ToolsHub';
import CraDeadlinesStrip from './CraDeadlinesStrip';

export default function ToolsPage({
  onNavigate,
  onOpenBooking,
  externalTab = null,
  estimatorPreset = null,
}) {
  return (
    <div className="bg-paper">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-hairline bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 text-xs sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-1.5 font-semibold text-ink transition-colors hover:text-brand-red focus:outline-none focus-visible:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Home
          </button>
          <nav aria-label="Breadcrumb" className="text-slate-500">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-ink"
            >
              Home
            </button>
            <span className="mx-1.5" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-ink">Free Tools</span>
          </nav>
        </div>
      </div>

      {/* Editorial Header */}
      <section className="border-b border-hairline bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
              Free Canadian Calculators &amp; Checklists
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Free Canadian tax and financial tools.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Estimate your fixed accounting fee, generate a tailored CRA
              document checklist, or model Canadian mortgage paydown and
              compound growth to retirement. No email signup required.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                100% Free &amp; Ungated
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                Built for Canadian Tax &amp; Semi-Annual Mortgage Rules
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4-Tab Hub */}
      <ToolsHub
        standalone
        onOpenCalendly={onOpenBooking}
        externalTab={externalTab}
        estimatorPreset={estimatorPreset}
      />

      {/* Key Canadian CRA Deadlines & First-Time / New Business Starter Paths */}
      <CraDeadlinesStrip
        onNavigate={onNavigate}
        onLaunchTool={(tabId) => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          onNavigate('/tools');
          if (tabId) {
            setTimeout(() => {
              document.getElementById(`tool-tab-${tabId}`)?.click();
            }, 60);
          }
        }}
        onOpenCalendly={onOpenBooking}
      />

      {/* Bottom Consultation Strip */}
      <section className="border-t border-hairline bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-ink px-6 py-8 text-white shadow-card sm:px-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-semibold text-white">
                Want to walk through your numbers with a Canadian accountant?
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Book a free 15-minute discovery call to lock in a fixed-fee
                quote or talk through corporate, personal, and RRSP/TFSA tax
                strategy.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-redDark"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book a Free Discovery Call
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
