import React from 'react';
import { PhoneCall, FileSymlink, KeyRound, Calendar } from 'lucide-react';

const SWITCH_STEPS = [
  {
    number: '01',
    icon: PhoneCall,
    title: 'Free 15-Min Discovery Call',
    description:
      'Review your current setup, ask any questions directly, and get a transparent fixed-fee proposal with zero obligation.',
  },
  {
    number: '02',
    icon: FileSymlink,
    title: 'We Request Your Records',
    description:
      'With your authorization, we contact your previous accountant directly to transfer prior returns, Notices of Assessment, and working files.',
  },
  {
    number: '03',
    icon: KeyRound,
    title: '2-Click Digital Onboarding',
    description:
      'Upload documents effortlessly via our encrypted, passwordless magic-link portal—no passwords to remember and no paper folders.',
  },
];

export default function Switching({ onOpenCalendly }) {
  return (
    <section id="switching" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Highlight Banner Header */}
        <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-10 text-white shadow-card sm:px-10 sm:py-12">
          <div
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-red via-red-500 to-brand-emerald"
            aria-hidden="true"
          />
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-red-400">
                Switching Accountants Is Easy
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                Unhappy with your current accountant? Switching takes 15
                minutes.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                You don&apos;t have to chase down old files or worry about
                awkward conversations. We handle the entire handover smoothly
                and professionally.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenCalendly(
                  'Book a 15-minute call to plan a seamless switch to InstaThrive.'
                )
              }
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-redDark focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book a Free Discovery Call
            </button>
          </div>
        </div>

        {/* 3-Step Horizontal Flow */}
        <div className="relative mt-12">
          <div
            className="pointer-events-none absolute left-[16.67%] right-[16.67%] top-8 hidden h-px bg-gradient-to-r from-slate-200 via-red-300 to-emerald-300 md:block"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {SWITCH_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.number}
                  className="relative flex flex-col items-start rounded-2xl border border-slate-200 bg-slate-50/60 p-7 shadow-subtle md:items-center md:text-center"
                >
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-white shadow-md ring-4 ring-white">
                    <Icon className="h-7 w-7 text-emerald-400" aria-hidden="true" />
                    <span className="absolute -right-2 -top-2 flex h-6 min-w-[1.75rem] items-center justify-center rounded-full bg-brand-red px-1.5 font-display text-xs font-bold text-white shadow-sm">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
