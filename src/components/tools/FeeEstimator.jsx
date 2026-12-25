import React, { useState, useMemo, useEffect } from 'react';
import {
  Calculator,
  Calendar,
  Check,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react';
import AnimatedNumber from './AnimatedNumber';

const SERVICE_TYPES = [
  { id: 't1', label: 'Personal T1', subtitle: 'Annual return' },
  { id: 't2', label: 'Corporate T2', subtitle: 'Small business year-end' },
  { id: 'bookkeeping', label: 'Monthly Bookkeeping', subtitle: 'Ongoing cloud books' },
  { id: 'bundle', label: 'All-in-One Bundle', subtitle: 'Books + T2 + Personal T1' },
];

const TX_TIERS = [
  { id: 'under75', label: 'Under 75 / mo', bookkeepingPrice: 225, bundleBase: 295 },
  { id: '75to200', label: '75–200 / mo', bookkeepingPrice: 395, bundleBase: 465 },
  { id: 'over200', label: '200+ / mo', bookkeepingPrice: 595, bundleBase: 665 },
];

export default function FeeEstimator({ onOpenCalendly, presetService = null }) {
  const [serviceType, setServiceType] = useState('t1');

  useEffect(() => {
    if (
      presetService &&
      SERVICE_TYPES.some((item) => item.id === presetService)
    ) {
      setServiceType(presetService);
    }
  }, [presetService]);

  // Personal T1 toggles
  const [isCommunityQualifying, setIsCommunityQualifying] = useState(false);
  const [isSelfEmployed, setIsSelfEmployed] = useState(false);
  const [hasRentalProperty, setHasRentalProperty] = useState(false);
  const [includeSpouse, setIncludeSpouse] = useState(false);

  // Business / Bookkeeping / Bundle toggles
  const [txTier, setTxTier] = useState('under75');
  const [needsPayroll, setNeedsPayroll] = useState(false);
  const [needsGstHst, setNeedsGstHst] = useState(true);
  const [needsCleanup, setNeedsCleanup] = useState(false);
  const [hasDividendsT5, setHasDividendsT5] = useState(false);

  const estimate = useMemo(() => {
    const items = [];

    if (serviceType === 't1') {
      if (isCommunityQualifying && !isSelfEmployed && !hasRentalProperty) {
        items.push({
          label: 'Community Filing ($0 Profit — Student <$25K / Senior <$20K)',
          amount: 35,
          note: 'At-cost admin & CRA EFILE coverage',
        });
        if (includeSpouse) {
          items.push({ label: 'Qualifying Spouse / Partner Return', amount: 35 });
        }
        const total = items.reduce((sum, i) => sum + i.amount, 0);
        return {
          total,
          cadence: '/ return',
          badge: '$0 Profit Community Rate',
          items,
          isCommunity: true,
        };
      }

      if (isSelfEmployed) {
        items.push({
          label: 'Personal Tax (T1) — Self-Employed (T2125)',
          amount: 295,
        });
      } else {
        items.push({
          label: 'Personal Tax (T1) — Standard Individual',
          amount: 125,
        });
      }

      if (hasRentalProperty) {
        items.push({ label: 'Rental Property Schedule (T776)', amount: 125 });
      }
      if (includeSpouse) {
        items.push({ label: 'Spouse / Partner T1 Return', amount: 95 });
      }

      return {
        total: items.reduce((sum, i) => sum + i.amount, 0),
        cadence: '/ return',
        badge: 'One-Time Fixed Quote',
        items,
        isCommunity: false,
      };
    }

    if (serviceType === 't2') {
      items.push({
        label: 'Corporate Tax (T2) & Year-End Statements',
        amount: 1100,
      });
      if (needsGstHst) {
        items.push({ label: 'Annual GST/HST Return Filing', amount: 150 });
      }
      if (hasDividendsT5) {
        items.push({ label: 'Owner Compensation & T4/T5 Slips', amount: 150 });
      }
      if (needsCleanup) {
        items.push({ label: 'Year-End Bookkeeping Cleanup (est.)', amount: 450 });
      }

      return {
        total: items.reduce((sum, i) => sum + i.amount, 0),
        cadence: '/ year',
        badge: 'Annual Fixed Quote',
        items,
        isCommunity: false,
      };
    }

    const tier = TX_TIERS.find((t) => t.id === txTier) || TX_TIERS[0];

    if (serviceType === 'bookkeeping') {
      items.push({
        label: `Monthly Cloud Bookkeeping (${tier.label})`,
        amount: tier.bookkeepingPrice,
      });
      if (needsGstHst) {
        items.push({ label: 'GST/HST Return Preparation & Filing', amount: 45 });
      }
      if (needsPayroll) {
        items.push({ label: 'Monthly Payroll Processing & Remittances', amount: 75 });
      }

      return {
        total: items.reduce((sum, i) => sum + i.amount, 0),
        cadence: '/ month',
        badge: 'Predictable Monthly Plan',
        items,
        isCommunity: false,
      };
    }

    // All-in-One Bundle
    items.push({
      label: `All-in-One Bundle: Bookkeeping (${tier.label}) + T2 + 1 Personal T1`,
      amount: tier.bundleBase,
    });
    if (needsGstHst) {
      items.push({ label: 'GST/HST Filings Included (Bundle Discount)', amount: 30 });
    }
    if (needsPayroll) {
      items.push({ label: 'Payroll Processing & Annual T4s', amount: 65 });
    }
    if (includeSpouse) {
      items.push({ label: 'Spouse Personal T1 Included', amount: 10 });
    }

    return {
      total: items.reduce((sum, i) => sum + i.amount, 0),
      cadence: '/ month',
      badge: 'Save ~15% With Bundle',
      items,
      isCommunity: false,
    };
  }, [
    serviceType,
    isCommunityQualifying,
    isSelfEmployed,
    hasRentalProperty,
    includeSpouse,
    txTier,
    needsPayroll,
    needsGstHst,
    needsCleanup,
    hasDividendsT5,
  ]);

  const quoteSummary = `Estimated ${
    SERVICE_TYPES.find((s) => s.id === serviceType)?.label
  } quote: ~$${estimate.total.toLocaleString('en-CA')} ${estimate.cadence} (+ HST).`;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left: Interactive Controls */}
      <div className="space-y-6 lg:col-span-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
            1. Select Service Type
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {SERVICE_TYPES.map((item) => {
              const active = serviceType === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setServiceType(item.id)}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red ${
                    active
                      ? 'border-brand-red bg-brand-redLight/70 shadow-sm ring-1 ring-brand-red/20'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`font-display text-sm font-bold ${
                      active ? 'text-brand-redDark' : 'text-navy'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="mt-0.5 text-xs text-slate-500">
                    {item.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Options */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
            2. Customize Your Details
          </p>

          {serviceType === 't1' && (
            <div className="mt-3 space-y-2.5">
              <ToggleOption
                checked={isCommunityQualifying}
                onChange={(val) => {
                  setIsCommunityQualifying(val);
                  if (val) {
                    setIsSelfEmployed(false);
                    setHasRentalProperty(false);
                  }
                }}
                label="Student (<$25K income) or Senior (<$20K income)"
                hint="Qualifies for $0 profit community filing (at-cost coverage)"
                highlight
              />
              <ToggleOption
                checked={isSelfEmployed}
                onChange={(val) => {
                  setIsSelfEmployed(val);
                  if (val) setIsCommunityQualifying(false);
                }}
                label="Self-Employed / Freelancer / Sole Proprietor (T2125)"
                hint="Includes business income & expense statement (from $295)"
              />
              <ToggleOption
                checked={hasRentalProperty}
                onChange={(val) => {
                  setHasRentalProperty(val);
                  if (val) setIsCommunityQualifying(false);
                }}
                label="Rental Property Income (T776)"
                hint="+$125 per rental property schedule"
              />
              <ToggleOption
                checked={includeSpouse}
                onChange={setIncludeSpouse}
                label="Include Spouse / Common-Law Partner Return"
                hint="Optimized joint credit & tax splitting review"
              />
            </div>
          )}

          {serviceType === 't2' && (
            <div className="mt-3 space-y-2.5">
              <ToggleOption
                checked={needsGstHst}
                onChange={setNeedsGstHst}
                label="Include Annual GST/HST Return Filing"
                hint="+$150/year"
              />
              <ToggleOption
                checked={hasDividendsT5}
                onChange={setHasDividendsT5}
                label="Owner Compensation Review & T4/T5 Slip Filings"
                hint="+$150/year for salary/dividend slip preparation"
              />
              <ToggleOption
                checked={needsCleanup}
                onChange={setNeedsCleanup}
                label="My Books Need Year-End Cleanup / Catch-Up"
                hint="Estimated +$450 (confirmed transparently after review)"
              />
            </div>
          )}

          {(serviceType === 'bookkeeping' || serviceType === 'bundle') && (
            <div className="mt-3 space-y-4">
              <div>
                <p className="text-xs font-semibold text-navy">
                  Monthly Transaction Volume
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {TX_TIERS.map((tier) => {
                    const active = txTier === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setTxTier(tier.id)}
                        className={`rounded-lg border px-3 py-2.5 text-center text-xs font-semibold transition-all ${
                          active
                            ? 'border-navy bg-navy text-white shadow-sm'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {tier.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <ToggleOption
                  checked={needsGstHst}
                  onChange={setNeedsGstHst}
                  label="Include GST/HST Filings"
                  hint="Quarterly or monthly CRA remittances handled on time"
                />
                <ToggleOption
                  checked={needsPayroll}
                  onChange={setNeedsPayroll}
                  label="Payroll Processing Needed"
                  hint="Direct deposit runs, CRA source deductions, ROEs & T4s"
                />
                {serviceType === 'bundle' && (
                  <ToggleOption
                    checked={includeSpouse}
                    onChange={setIncludeSpouse}
                    label="Add Spouse Personal T1 Return"
                    hint="+$10/month bundled"
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: Live Quote Output Panel */}
      <div className="lg:col-span-5">
        <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-navy p-6 text-white shadow-card">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                <Calculator className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                Live Ballpark Quote
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  estimate.isCommunity
                    ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30'
                    : 'bg-white/10 text-emerald-300'
                }`}
              >
                {estimate.isCommunity ? (
                  <HeartHandshake className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                )}
                {estimate.badge}
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="font-display text-4xl font-extrabold tabular-nums tracking-tight text-white sm:text-5xl">
                $<AnimatedNumber value={estimate.total} />
              </span>
              <span className="text-sm font-medium text-slate-300">
                {estimate.cadence} <span className="text-slate-400">+ HST</span>
              </span>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
              {estimate.items.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-3 text-sm"
                >
                  <span className="flex items-start gap-2 text-slate-300">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums text-white">
                    ${item.amount.toLocaleString('en-CA')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={() => onOpenCalendly(quoteSummary)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-redDark focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Lock In This Quote — Book Free Call
            </button>
            <p className="mt-3 text-center text-[11px] text-slate-400">
              Ballpark estimate only. Exact fixed fee confirmed upfront before
              any work starts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToggleOption({ checked, onChange, label, hint, highlight = false }) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-all ${
        checked
          ? highlight
            ? 'border-brand-emerald bg-brand-emeraldLight/70'
            : 'border-navy/30 bg-slate-50'
          : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-emerald-600"
      />
      <div className="min-w-0">
        <span className="block text-sm font-semibold text-navy">{label}</span>
        {hint && (
          <span className="mt-0.5 block text-xs text-slate-500">{hint}</span>
        )}
      </div>
    </label>
  );
}
