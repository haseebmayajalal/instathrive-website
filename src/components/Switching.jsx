import React from 'react';
import { Calendar } from 'lucide-react';

const SWITCH_STEPS = [
  {
    number: '01',
    title: 'Free 15-Minute Discovery Call',
    description:
      'Walk us through your current setup, ask any questions directly, and get a clear fixed-fee quote with zero obligation.',
  },
  {
    number: '02',
    title: 'We Request Your Records',
    description:
      'With your written authorization, we contact your previous accountant directly to transfer prior returns, Notices of Assessment, and working files.',
  },
  {
    number: '03',
    title: '2-Click Digital Onboarding',
    description:
      'Upload documents through our encrypted, passwordless magic-link portal. No passwords to remember and no paper folders to drop off.',
  },
];

export default function Switching({ onOpenCalendly }) {
  return (
    <section id="switching" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Highlight Banner */}
        <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-ink px-6 py-10 text-white shadow-card sm:px-10 sm:py-12">
          <div className="absolute inset-x-0 top-0 h-1 bg-brand-red" aria-hidden="true" />
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-400">
                Switching Accountants Is Easy
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Unhappy with your current accountant? Switching takes 15
                minutes.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                You do not have to chase down old files or have awkward
                conversations. We handle the professional handover smoothly.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenCalendly(
                  'Book a 15-minute call to plan a smooth switch to InstaThrive.'
                )
              }
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-redDark focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book a Free Discovery Call
            </button>
          </div>
        </div>

        {/* Clean Editorial 3-Step Hairline Row */}
        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {SWITCH_STEPS.map((step) => (
            <li
              key={step.number}
              className="border-t-2 border-ink/15 pt-6 transition-colors hover:border-brand-red"
            >
              <span className="font-display text-3xl font-medium italic text-brand-red">
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
