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
import { TrendingDown, CalendarClock, PiggyBank, Calendar } from 'lucide-react';
import AnimatedNumber from './AnimatedNumber';

const formatCurrency = (val) =>
  new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
    maximumFractionDigits: 0,
  }).format(val);

function simulateMortgage({
  principal,
  annualRatePct,
  amortYears,
  frequency, // 'monthly' | 'accel-biweekly'
  extraMonthly,
  doubleUp,
  annualLumpSum,
}) {
  const r = Math.max(0, annualRatePct) / 100;
  // Standard Canadian fixed-rate semi-annual compounding
  const monthlyRate = r === 0 ? 0 : Math.pow(1 + r / 2, 2 / 12) - 1;
  const totalMonths = amortYears * 12;

  const baseMonthlyPayment =
    monthlyRate === 0
      ? principal / totalMonths
      : (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

  const periodsPerYear = frequency === 'accel-biweekly' ? 26 : 12;
  const periodRate =
    r === 0 ? 0 : Math.pow(1 + r / 2, 2 / periodsPerYear) - 1;

  // Accelerated Bi-Weekly = half the monthly payment paid 26 times per year
  const scheduledPayment =
    frequency === 'accel-biweekly'
      ? baseMonthlyPayment / 2
      : baseMonthlyPayment;

  const extraPerPeriod =
    (extraMonthly * 12) / periodsPerYear + (doubleUp ? scheduledPayment : 0);

  let balance = principal;
  let totalInterest = 0;
  let periods = 0;
  const maxPeriods = periodsPerYear * 60;
  const yearlyBalances = [{ year: 0, balance: Math.round(principal) }];

  while (balance > 0.01 && periods < maxPeriods) {
    periods += 1;
    const interest = balance * periodRate;
    let payment = scheduledPayment + extraPerPeriod;

    // Apply optional annual lump-sum prepayment once per year
    if (annualLumpSum > 0 && periods % periodsPerYear === 0) {
      payment += annualLumpSum;
    }

    if (payment >= balance + interest) {
      totalInterest += interest;
      balance = 0;
    } else {
      totalInterest += interest;
      balance = balance + interest - payment;
    }

    if (periods % periodsPerYear === 0 || balance === 0) {
      const yr = Math.ceil(periods / periodsPerYear);
      const existing = yearlyBalances.find((entry) => entry.year === yr);
      if (existing) {
        existing.balance = Math.round(balance);
      } else {
        yearlyBalances.push({ year: yr, balance: Math.round(balance) });
      }
    }
  }

  const yearsTaken = periods / periodsPerYear;
  return {
    scheduledPayment,
    totalInterest,
    yearsTaken,
    totalMonthsEquivalent: Math.round(yearsTaken * 12),
    yearlyBalances,
  };
}

export default function MortgageCalculator({ onOpenCalendly }) {
  const [balance, setBalance] = useState(500000);
  const [rate, setRate] = useState(4.5);
  const [amortization, setAmortization] = useState(25);
  const [frequency, setFrequency] = useState('accel-biweekly');
  const [extraMonthly, setExtraMonthly] = useState(0);
  const [doubleUp, setDoubleUp] = useState(false);
  const [annualLumpSum, setAnnualLumpSum] = useState(5000);

  const deferredBalance = useDeferredValue(balance);
  const deferredRate = useDeferredValue(rate);
  const deferredAmort = useDeferredValue(amortization);
  const deferredExtra = useDeferredValue(extraMonthly);
  const deferredLump = useDeferredValue(annualLumpSum);

  const results = useMemo(() => {
    const safeBalance = Math.max(50000, Number(deferredBalance) || 50000);
    const safeRate = Math.max(0.1, Math.min(15, Number(deferredRate) || 0.1));
    const safeAmort = Math.max(5, Math.min(30, Number(deferredAmort) || 25));

    const standard = simulateMortgage({
      principal: safeBalance,
      annualRatePct: safeRate,
      amortYears: safeAmort,
      frequency: 'monthly',
      extraMonthly: 0,
      doubleUp: false,
      annualLumpSum: 0,
    });

    const accelerated = simulateMortgage({
      principal: safeBalance,
      annualRatePct: safeRate,
      amortYears: safeAmort,
      frequency,
      extraMonthly: Math.max(0, Number(deferredExtra) || 0),
      doubleUp,
      annualLumpSum: Math.max(0, Number(deferredLump) || 0),
    });

    const interestSaved = Math.max(
      0,
      standard.totalInterest - accelerated.totalInterest
    );
    const monthsSaved = Math.max(
      0,
      standard.totalMonthsEquivalent - accelerated.totalMonthsEquivalent
    );
    const yearsSaved = Math.floor(monthsSaved / 12);
    const remMonthsSaved = monthsSaved % 12;

    const payoffDate = new Date();
    payoffDate.setMonth(payoffDate.getMonth() + accelerated.totalMonthsEquivalent);
    const payoffLabel = payoffDate.toLocaleDateString('en-CA', {
      month: 'short',
      year: 'numeric',
    });

    const maxYear = Math.max(
      standard.yearlyBalances[standard.yearlyBalances.length - 1]?.year || safeAmort,
      accelerated.yearlyBalances[accelerated.yearlyBalances.length - 1]?.year || 1
    );

    const chartData = [];
    for (let yr = 0; yr <= maxYear; yr += 1) {
      const stdPt = standard.yearlyBalances.find((d) => d.year === yr);
      const accPt = accelerated.yearlyBalances.find((d) => d.year === yr);
      chartData.push({
        year: `Yr ${yr}`,
        Standard: stdPt ? stdPt.balance : 0,
        Accelerated: accPt ? accPt.balance : 0,
      });
    }

    return {
      standard,
      accelerated,
      interestSaved,
      yearsSaved,
      remMonthsSaved,
      payoffLabel,
      chartData,
    };
  }, [
    deferredBalance,
    deferredRate,
    deferredAmort,
    frequency,
    deferredExtra,
    doubleUp,
    deferredLump,
  ]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Inputs */}
        <div className="space-y-5 lg:col-span-5">
          <SliderField
            id="mortgage-balance"
            label="Mortgage Balance"
            value={balance}
            min={100000}
            max={1500000}
            step={10000}
            prefix="$"
            onChange={setBalance}
          />

          <SliderField
            id="mortgage-rate"
            label="Interest Rate (Semi-Annual)"
            value={rate}
            min={1}
            max={10}
            step={0.1}
            suffix="%"
            onChange={setRate}
          />

          <SliderField
            id="mortgage-amort"
            label="Amortization Period"
            value={amortization}
            min={5}
            max={30}
            step={1}
            suffix=" yrs"
            onChange={setAmortization}
          />

          {/* Payment Frequency */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-600">
              Payment Frequency
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                { id: 'monthly', label: 'Monthly' },
                { id: 'accel-biweekly', label: 'Accelerated Bi-Weekly' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFrequency(opt.id)}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-all ${
                    frequency === opt.id
                      ? 'border-navy bg-navy text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Double-Up Payment Toggle */}
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-brand-emeraldLight/60 px-4 py-3">
            <div>
              <span className="block text-sm font-bold text-navy">
                Double-Up Payment Toggle
              </span>
              <span className="block text-xs text-slate-600">
                Add an extra scheduled payment straight to principal
              </span>
            </div>
            <input
              type="checkbox"
              checked={doubleUp}
              onChange={(e) => setDoubleUp(e.target.checked)}
              aria-label="Enable Double-Up Payment"
              className="h-5 w-5 rounded border-slate-300 accent-emerald-600"
            />
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="extra-monthly"
                className="block text-xs font-semibold text-navy"
              >
                Extra Monthly ($)
              </label>
              <input
                id="extra-monthly"
                type="number"
                min={0}
                max={5000}
                step={50}
                value={extraMonthly}
                onChange={(e) => setExtraMonthly(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-navy focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
              />
            </div>

            <div>
              <label
                htmlFor="annual-lump"
                className="block text-xs font-semibold text-navy"
              >
                Annual Lump Sum ($)
              </label>
              <input
                id="annual-lump"
                type="number"
                min={0}
                max={100000}
                step={500}
                value={annualLumpSum}
                onChange={(e) => setAnnualLumpSum(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-navy focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
              />
            </div>
          </div>
        </div>

        {/* Right Highlight Cards + Chart */}
        <div className="flex flex-col justify-between space-y-5 lg:col-span-7">
          {/* 3 Metric Output Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            <div className="rounded-xl border border-emerald-200 bg-brand-emeraldLight p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-emeraldDark">
                <PiggyBank className="h-4 w-4" aria-hidden="true" />
                Total Interest Saved
              </div>
              <p className="mt-1.5 font-display text-2xl font-extrabold tabular-nums text-brand-emeraldDark">
                <AnimatedNumber
                  value={results.interestSaved}
                  format={formatCurrency}
                />
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <TrendingDown className="h-4 w-4 text-brand-red" aria-hidden="true" />
                Time Shaved Off
              </div>
              <p className="mt-1.5 font-display text-2xl font-extrabold tabular-nums text-navy">
                {results.yearsSaved}y {results.remMonthsSaved}m
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <CalendarClock className="h-4 w-4 text-navy" aria-hidden="true" />
                New Payoff Date
              </div>
              <p className="mt-1.5 font-display text-2xl font-extrabold tabular-nums text-navy">
                {results.payoffLabel}
              </p>
            </div>
          </div>

          {/* Chart Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-subtle sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-sm font-bold text-navy">
                Standard vs. Accelerated Payoff Curve
              </p>
              <span className="text-xs text-slate-500">
                Base{' '}
                {frequency === 'accel-biweekly' ? 'Bi-Weekly' : 'Monthly'}:{' '}
                <strong className="text-navy">
                  {formatCurrency(results.accelerated.scheduledPayment)}
                </strong>
              </span>
            </div>

            <div className="h-[270px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={results.chartData}
                  margin={{ top: 8, right: 12, left: 4, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="stdGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#64748B" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#64748B" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#059669" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#059669" stopOpacity={0.03} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                    tick={{ fontSize: 11, fill: '#64748B' }}
                    width={54}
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
                    dataKey="Standard"
                    name="Standard Monthly"
                    stroke="#64748B"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fill="url(#stdGrad)"
                    isAnimationActive={false}
                  />
                  <Area
                    type="monotone"
                    dataKey="Accelerated"
                    name="Your Accelerated Plan"
                    stroke="#059669"
                    strokeWidth={2.5}
                    fill="url(#accGrad)"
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
                  Debating mortgage prepayments vs. RRSP/TFSA or rental tax deductions?
                </strong>{' '}
                We can help you model the tax-smart option.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenCalendly(
                    `Discuss tax-smart mortgage vs. RRSP/TFSA strategy (modeled ${formatCurrency(
                      results.interestSaved
                    )} interest savings).`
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
            Uses standard Canadian semi-annual compounding for fixed-rate
            mortgages. For illustrative and educational purposes only; not
            personalized financial advice.
          </p>
        </div>
      </div>
    </div>
  );
}

function SliderField({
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
