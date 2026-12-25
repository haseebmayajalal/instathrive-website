import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';

const COMMITMENTS = [
  '100% Canadian preparation in Brampton & Ontario, with zero offshore outsourcing',
  'Direct replies within 1 business day from your dedicated senior advisor',
  'Passwordless, bank-level encrypted Canadian client portal',
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-hairline bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Clean Editorial Firm Philosophy Card (No Personal Name Listed) */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md overflow-hidden rounded-xl border border-hairline bg-white p-7 shadow-subtle lg:max-w-none sm:p-8">
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Canadian Cloud Practice
                </span>
                <span className="text-xs font-medium text-slate-600">
                  {SITE_CONFIG.location}
                </span>
              </div>

              <blockquote className="mt-6 font-display text-2xl font-medium italic leading-snug text-ink">
                &ldquo;Accounting should give business owners and families calm,
                honest clarity, not surprise hourly bills or weeks of
                silence.&rdquo;
              </blockquote>

              <ul className="mt-7 space-y-3 border-t border-hairline pt-6">
                {COMMITMENTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 border-t border-hairline pt-5">
                <p className="font-display text-lg font-semibold text-ink">
                  The {SITE_CONFIG.firmName} Advisory Team
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {SITE_CONFIG.location} · &ldquo;{SITE_CONFIG.slogan}&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Firm Story */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              About {SITE_CONFIG.firmName}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Direct accountability, small-business expertise, and community
              values.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Based in Brampton, Ontario,{' '}
                <strong className="font-semibold text-ink">
                  {SITE_CONFIG.firmName}
                </strong>{' '}
                was built to offer a more responsive, transparent alternative to
                traditional accounting firms. Too many individuals and small
                business owners get passed down to junior staff, billed by the
                minute for routine questions, or left wondering where their
                sensitive tax records are being processed.
              </p>
              <p>
                We keep things straightforward: 100% Canadian preparation with
                zero outsourcing, direct senior-level access, upfront fixed-fee
                pricing, and paperless tools that keep tax season and monthly
                bookkeeping calm.
              </p>
              <p>
                From incorporated professionals across Brampton, Mississauga,
                Toronto, and Vaughan to families filing personal T1 returns
                remotely across Ontario, our goal is simple: clear numbers,
                proactive guidance, and lasting partnerships.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
