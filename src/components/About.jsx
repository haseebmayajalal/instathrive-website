import React from 'react';
import { MapPin, HeartHandshake, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';

const FIRM_VALUES = [
  {
    icon: ShieldCheck,
    title: 'Direct Accountability',
    detail:
      'Work directly with your senior Canadian accountant, never a call centre.',
  },
  {
    icon: MapPin,
    title: 'Brampton & GTA Focus',
    detail:
      'Serving Brampton, Mississauga, Toronto, the GTA, and all of Ontario.',
  },
  {
    icon: HeartHandshake,
    title: 'Community First',
    detail:
      '$0 profit tax filing for qualifying students (<$25K) and seniors (<$20K).',
  },
];

const COMMITMENTS = [
  '100% Canadian preparation with zero offshore outsourcing',
  'Direct replies within 1 business day from your dedicated advisor',
  'Passwordless, encrypted Canadian client portal',
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-hairline bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Warm Architectural Firm Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md overflow-hidden rounded-xl border border-hairline bg-paper p-7 shadow-subtle lg:max-w-none sm:p-8">
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-red">
                  Founder-Led Practice
                </span>
                <span className="text-xs font-medium text-slate-600">
                  {SITE_CONFIG.location}
                </span>
              </div>

              <blockquote className="mt-6 font-display text-2xl font-medium italic leading-snug text-ink">
                &ldquo;Accounting should give business owners and families calm,
                honest clarity, not surprise hourly bills or weeks of silence.&rdquo;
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
                  Haseeb Jalal &amp; Partners
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  {SITE_CONFIG.firmName} Accounting &amp; Tax · Brampton, ON
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Founder Bio */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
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
                was built to offer a more personal, transparent alternative to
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
                We also believe a local firm should look out for its neighbours.
                That is why we offer{' '}
                <strong className="font-semibold text-brand-emeraldDark">
                  $0 profit at-cost personal tax filing
                </strong>{' '}
                for qualifying students and seniors on fixed incomes.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-hairline pt-8 sm:grid-cols-3">
              {FIRM_VALUES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title}>
                    <Icon
                      className="h-5 w-5 text-brand-emerald"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 font-sans text-sm font-bold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
