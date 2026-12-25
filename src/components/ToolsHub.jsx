import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import {
  Calculator,
  ClipboardCheck,
  Home,
  LineChart,
  Loader2,
} from 'lucide-react';
import FeeEstimator from './tools/FeeEstimator';
import TaxChecklist from './tools/TaxChecklist';

const loadMortgage = () => import('./tools/MortgageCalculator');
const loadRetirement = () => import('./tools/RetirementCalculator');

const MortgageCalculator = lazy(loadMortgage);
const RetirementCalculator = lazy(loadRetirement);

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
    prefetch: loadMortgage,
  },
  {
    id: 'retirement',
    label: 'Compound Growth to 65',
    shortLabel: 'Compound Growth',
    icon: LineChart,
    prefetch: loadRetirement,
  },
];

export default function ToolsHub({
  onOpenCalendly,
  externalTab = null,
  estimatorPreset = null,
  standalone = false,
}) {
  const [activeTab, setActiveTab] = useState('estimator');
  const tabRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    if (externalTab && TABS.some((t) => t.id === externalTab)) {
      setActiveTab(externalTab);
    }
  }, [externalTab]);

  const updateIndicator = useCallback(() => {
    const activeEl = tabRefs.current[activeTab];
    if (!activeEl) return;
    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeTab]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = TABS[(idx + 1) % TABS.length];
      setActiveTab(next.id);
      document.getElementById(`tool-tab-${next.id}`)?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = TABS[(idx - 1 + TABS.length) % TABS.length];
      setActiveTab(prev.id);
      document.getElementById(`tool-tab-${prev.id}`)?.focus();
    }
  };

  return (
    <section
      id="free-tools"
      className={
        standalone
          ? 'bg-paper py-10 sm:py-12'
          : 'scroll-mt-20 border-y border-hairline bg-paper py-20 sm:py-24'
      }
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!standalone && (
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
              Free Interactive Calculators &amp; Checklists
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Free Canadian tax and financial tools.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Estimate your fixed fee, build a tailored CRA document checklist,
              or model Canadian mortgage paydown and long-term compounding with
              no email signup required.
            </p>
          </div>
        )}

        {/* Tabbed Card Container */}
        <div
          className={`${
            standalone ? '' : 'mt-10'
          } overflow-hidden rounded-xl border border-hairline bg-white shadow-card`}
        >
          {/* Tab Selector Bar with Smooth Desktop Sliding Indicator */}
          <div
            role="tablist"
            aria-label="Free Canadian Financial Tools"
            className="relative grid grid-cols-2 border-b border-hairline bg-paper-alt/65 lg:grid-cols-4"
          >
            {indicator.ready && (
              <span
                aria-hidden="true"
                style={{
                  transform: `translateX(${indicator.left}px)`,
                  width: `${indicator.width}px`,
                }}
                className="pointer-events-none absolute bottom-0 left-0 top-0 hidden border-b-2 border-brand-red bg-white shadow-sm transition-[transform,width] duration-300 ease-out lg:block"
              />
            )}
            {TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  id={`tool-tab-${tab.id}`}
                  role="tab"
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  aria-selected={isActive}
                  aria-controls={`tool-panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  onMouseEnter={() => tab.prefetch?.()}
                  onFocus={() => tab.prefetch?.()}
                  className={`relative z-10 flex items-center justify-center gap-2 border-b-2 px-3 py-4 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-red sm:px-4 sm:text-sm lg:border-b-0 ${
                    isActive
                      ? 'border-brand-red bg-white text-ink lg:bg-transparent'
                      : 'border-transparent text-slate-600 hover:bg-white/50 hover:text-ink lg:hover:bg-transparent'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-brand-red' : 'text-slate-500'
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
              <FeeEstimator
                onOpenCalendly={onOpenCalendly}
                presetService={estimatorPreset}
              />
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
                <MortgageCalculator onOpenCalendly={onOpenCalendly} />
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
                <RetirementCalculator onOpenCalendly={onOpenCalendly} />
              </Suspense>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
