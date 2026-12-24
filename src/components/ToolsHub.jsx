import React, { useState, lazy, Suspense } from 'react';
import {
  Calculator,
  ClipboardCheck,
  Home,
  LineChart,
  Loader2,
} from 'lucide-react';
import FeeEstimator from './tools/FeeEstimator';
import TaxChecklist from './tools/TaxChecklist';

const MortgageCalculator = lazy(() => import('./tools/MortgageCalculator'));
const RetirementCalculator = lazy(() => import('./tools/RetirementCalculator'));

const TABS = [
  {
    id: 'estimator',
    label: 'Instant Fee Estimator',
    shortLabel: 'Fee Estimator',
    icon: Calculator,
  },
  {
    id: 'checklist',
    label: 'Tax Document Checklist',
    shortLabel: 'Tax Checklist',
    icon: ClipboardCheck,
  },
  {
    id: 'mortgage',
    label: 'Canadian Mortgage Paydown',
    shortLabel: 'Mortgage Paydown',
    icon: Home,
  },
  {
    id: 'retirement',
    label: 'Compound Growth to 65',
    shortLabel: 'Compound Growth',
    icon: LineChart,
  },
];

export default function ToolsHub({ onOpenCalendly }) {
  const [activeTab, setActiveTab] = useState('estimator');

  return (
    <section
      id="free-tools"
      className="scroll-mt-20 border-y border-slate-200/80 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
            Free Interactive Calculators &amp; Checklists
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Free Canadian Tax &amp; Financial Tools
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Get an instant ballpark quote, generate your exact CRA document
            checklist, or run Canadian mortgage and compound-growth scenarios—no
            email gate required.
          </p>
        </div>

        {/* Tabbed Card Container */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
          {/* Tab Selector Bar */}
          <div
            role="tablist"
            aria-label="Free Canadian Financial Tools"
            className="grid grid-cols-2 border-b border-slate-200 bg-slate-50/90 lg:grid-cols-4"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tool-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`tool-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center justify-center gap-2 border-b-2 px-3 py-4 text-xs font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-red sm:px-4 sm:text-sm ${
                    isActive
                      ? 'border-brand-red bg-white text-navy'
                      : 'border-transparent text-slate-500 hover:bg-white/60 hover:text-navy'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-brand-red' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel */}
          <div
            id={`tool-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`tool-tab-${activeTab}`}
            className="p-5 sm:p-8"
          >
            {activeTab === 'estimator' && (
              <FeeEstimator onOpenCalendly={onOpenCalendly} />
            )}
            {activeTab === 'checklist' && <TaxChecklist />}
            {activeTab === 'mortgage' && (
              <Suspense
                fallback={
                  <div className="flex h-64 items-center justify-center gap-2 text-sm text-slate-500">
                    <Loader2 className="h-5 w-5 animate-spin text-brand-red" />
                    Loading mortgage calculator...
                  </div>
                }
              >
                <MortgageCalculator />
              </Suspense>
            )}
            {activeTab === 'retirement' && (
              <Suspense
                fallback={
                  <div className="flex h-64 items-center justify-center gap-2 text-sm text-slate-500">
                    <Loader2 className="h-5 w-5 animate-spin text-brand-red" />
                    Loading compound growth calculator...
                  </div>
                }
              >
                <RetirementCalculator />
              </Suspense>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
