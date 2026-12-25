import React, { useState, useMemo, useDeferredValue } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { TrendingUp, Wallet, Percent, Info, Calendar } from 'lucide-react';
import AnimatedNumber from './AnimatedNumber';

const formatCurrency = (val) =>
  new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0,
  }).format(val);

export default function RetirementCalculator({ onOpenCalendly }) {
  const [currentAge, setCurrentAge] = useState(35);
  const [retirementAge, setRetirementAge] = useState(65);
  const [startingInvestment, setStartingInvestment] = useState(25000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [annualReturn, setAnnualReturn] = useState(7);

  const deferredStart = useDeferredValue(startingInvestment);
  const deferredMonthly = useDeferredValue(monthlyContribution);
  const deferredReturn = useDeferredValue(annualReturn);

  const safeCurrentAge = Math.max(18, Math.min(70, Number(currentAge) || 35));
  const safeRetirementAge = Math.max(
    safeCurrentAge + 1,
    Math.min(80, Number(retirementAge) || 65)
  );

  const projection = useMemo(() => {
    const start = Math.max(0, Number(deferredStart) || 0);
    const monthly = Math.max(0, Number(deferredMonthly) || 0);
    const rate = Math.max(0, Math.min(15, Number(deferredReturn) || 0)) / 100;
    const monthlyRate = rate / 12;
    const totalYears = safeRetirementAge - safeCurrentAge;

    let balance = start;
    let contributions = start;
    const data = [
      {
        age: `Age ${safeCurrentAge}`,
        Contributions: Math.round(contributions),
        Growth: 0,
        Total: Math.round(balance),
      },
    ];

    for (let yr = 1; yr <= totalYears; yr += 1) {
      for (let m = 0; m < 12; m += 1) {
        balance = balance * (1 + monthlyRate) + monthly;
        contributions += monthly;
      }
      const growth = Math.max(0, balance - contributions);
      data.push({
        age: `Age ${safeCurrentAge + yr}`,
        Contributions: Math.round(contributions),
        Growth: Math.round(growth),
        Total: Math.round(balance),
      });
    }

    const finalTotal = Math.round(balance);
    const finalContributions = Math.round(contributions);
    const finalGrowth = Math.max(0, finalTotal - finalContributions);
    const growthPct =
      finalTotal > 0 ? Math.round((finalGrowth / finalTotal) * 100) : 0;

    return {
      data,
      finalTotal,
      finalContributions,
      finalGrowth,
      growthPct,
      totalYears,
    };
  }, [
    safeCurrentAge,
    safeRetirementAge,
    deferredStart,
    deferredMonthly,
    deferredReturn,
  ]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Inputs */}
        <div className="space-y-5 lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="ret-current-age"
                className="block text-xs font-bold text-navy"
              >
                Current Age
              </label>
              <input
                id="ret-current-age"
                type="number"
                min={18}
                max={70}
                value={currentAge}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setCurrentAge(val);
                  if (val >= retirementAge) setRetirementAge(Math.min(80, val + 1));
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-navy focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
              />
            </div>

            <div>
              <label
                htmlFor="ret-target-age"
                className="block text-xs font-bold text-navy"
              >
                Target Age
              </label>
              <input
                id="ret-target-age"
                type="number"
                min={safeCurrentAge + 1}
                max={80}
                value={retirementAge}
                onChange={(e) => setRetirementAge(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-navy focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
              />
            </div>
          </div>

          <RangeInput
            id="ret-starting"
            label="Starting Investment"
            value={startingInvestment}
            min={0}
            max={500000}
            step={2500}
            prefix="$"
            onChange={setStartingInvestment}
          />

          <RangeInput
            id="ret-monthly"
            label="Monthly Contribution"
            value={monthlyContribution}
            min={0}
            max={5000}
            step={50}
            prefix="$"
            onChange={setMonthlyContribution}
          />

          <RangeInput
            id="ret-return"
            label="Expected Annual Return"
            value={annualReturn}
            min={1}
            max={12}
            step={0.5}
            suffix="%"
            onChange={setAnnualReturn}
          />

          {/* Canadian Registered Accounts Tip */}
          <div className="rounded-xl border border-emerald-200 bg-brand-emeraldLight/70 p-4 text-xs leading-relaxed text-slate-700">
            <div className="flex items-start gap-2.5">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                aria-hidden="true"
              />
              <p>
                <strong className="font-semibold text-navy">
                  Maximize Canadian Tax-Advantaged Accounts:
                </strong>{' '}
                Growing your investments inside a{' '}
                <strong className="text-navy">TFSA, RRSP, or FHSA</strong>{' '}
                protects compounding (&ldquo;income on income&rdquo;) from
                annual tax drag.
              </p>
            </div>
          </div>
        </div>

        {/* Right Outputs & Stacked Area Chart */}
        <div className="flex flex-col justify-between space-y-5 lg:col-span-7">
          {/* 3 Summary Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-navy p-4 text-white">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                <TrendingUp className="h-4 w-4 text-red-400" aria-hidden="true" />
                Portfolio at Age {safeRetirementAge}
              </div>
              <p className="mt-1.5 font-display text-2xl font-extrabold tabular-nums text-white">
                <AnimatedNumber
                  value={projection.finalTotal}
                  format={formatCurrency}
                />
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <Wallet className="h-4 w-4 text-navy" aria-hidden="true" />
                Total Contributions
              </div>
              <p className="mt-1.5 font-display text-2xl font-extrabold tabular-nums text-navy">
                <AnimatedNumber
                  value={projection.finalContributions}
                  format={formatCurrency}
                />
              </p>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-brand-emeraldLight p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-emeraldDark">
                <Percent className="h-4 w-4" aria-hidden="true" />
                Income on Income
              </div>
              <p className="mt-1.5 font-display text-2xl font-extrabold tabular-nums text-brand-emeraldDark">
                <AnimatedNumber
                  value={projection.finalGrowth}
                  format={formatCurrency}
                />
              </p>
              <p className="mt-0.5 text-[11px] font-semibold text-brand-emerald">
                {projection.growthPct}% from compounding
              </p>
            </div>
          </div>

          {/* Stacked Area Chart */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-subtle sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-sm font-bold text-navy">
                Contributions vs. Compounding Growth ({projection.totalYears}{' '}
                Years)
              </p>
              <span className="text-xs text-slate-500">
                Monthly compounding @ {annualReturn}%/yr
              </span>
            </div>

            <div className="h-[270px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={projection.data}
                  margin={{ top: 8, right: 12, left: 4, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="contribGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0F172A" stopOpacity={0.75} />
                      <stop offset="95%" stopColor="#0F172A" stopOpacity={0.35} />
                    </linearGradient>
                    <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.78} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0.3} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    dataKey="age"
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    tickFormatter={(v) =>
                      v >= 1000000
                        ? `$${(v / 1000000).toFixed(1)}M`
                        : `$${Math.round(v / 1000)}k`
                    }
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    width={56}
                  />
                  <Tooltip
                    formatter={(val) => formatCurrency(val)}
                    contentStyle={{
                      borderRadius: '12px',
                      borderColor: '#E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area
                    type="monotone"
                    dataKey="Contributions"
                    name="Your Contributions"
                    stackId="1"
                    stroke="#0F172A"
                    strokeWidth={2}
                    fill="url(#contribGrad)"
                    isAnimationActive={false}
                  />
                  <Area
                    type="monotone"
                    dataKey="Growth"
                    name='Investment Growth ("Income on Income")'
                    stackId="1"
                    stroke="#059669"
                    strokeWidth={2.5}
                    fill="url(#growthGrad)"
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {onOpenCalendly && (
            <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-slate-700">
                <strong className="font-semibold text-navy">
                  Want to optimize RRSP vs. TFSA, FHSA, or corporate dividends?
                </strong>{' '}
                Book a quick planning call with our Canadian tax team.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenCalendly(
                    `Discuss Canadian RRSP/TFSA/FHSA & corporate tax-sheltered wealth strategy.`
                  )
                }
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-navy px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-light"
              >
                <Calendar className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                Book a Free 15-Min Call
              </button>
            </div>
          )}

          <p className="text-xs italic text-slate-500">
            For illustrative and educational purposes only; not personalized
            financial advice.
          </p>
        </div>
      </div>
    </div>
  );
}

function RangeInput({
  id,
  label,
  value,
  min,
  max,
  step,
  prefix = '',
  suffix = '',
  onChange,
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-bold text-navy">
          {label}
        </label>
        <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-navy">
          {prefix}
          <input
            id={id}
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-20 bg-transparent text-right font-bold text-navy focus:outline-none"
          />
          {suffix}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(max, Math.max(min, Number(value) || min))}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${label} slider`}
        className="brand-slider mt-2 w-full"
      />
    </div>
  );
}
