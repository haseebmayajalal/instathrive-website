import React from 'react';
import { User, MapPin, HeartHandshake, ShieldCheck, Shield } from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';

const FIRM_VALUES = [
  {
    icon: ShieldCheck,
    title: 'Direct Accountability',
    detail: 'Work directly with your senior Canadian accountant—never a call centre.',
  },
  {
    icon: MapPin,
    title: 'Brampton & GTA Focus',
    detail: 'Serving Brampton, Mississauga, Toronto, the GTA, and all of Ontario.',
  },
  {
    icon: HeartHandshake,
    title: 'Community First',
    detail: '$0 profit tax filing for qualifying students (<$25K) and seniors (<$20K).',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Clean Placeholder Headshot Frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 h-full w-full rounded-2xl border border-brand-red/20 bg-white"
                aria-hidden="true"
              />

              <div
                role="img"
                aria-label={`Founder headshot placeholder frame for ${SITE_CONFIG.firmName}`}
                className="relative flex aspect-[4/5] flex-col items-center justify-between overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-100 via-white to-slate-50 p-7 shadow-card"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy shadow-sm ring-1 ring-slate-200">
                    <Shield className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
                    {SITE_CONFIG.firmName}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {SITE_CONFIG.location}
                  </span>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-dashed border-slate-300 bg-white text-slate-400 shadow-sm">
                    <User className="h-12 w-12 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-display text-sm font-bold text-navy">
                    Founder Headshot Placeholder
                  </p>
                  <p className="mt-1 max-w-[220px] text-xs leading-relaxed text-slate-500">
                    Drop in your founder portrait here (recommended 4:5 ratio,
                    high-resolution).
                  </p>
                </div>

                <div className="w-full rounded-xl border border-slate-200/80 bg-white/95 px-4 py-3 text-left shadow-sm backdrop-blur-sm">
                  <p className="font-display text-sm font-bold text-navy">
                    Founder &amp; Principal Accountant
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {SITE_CONFIG.firmName} · &ldquo;{SITE_CONFIG.slogan}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Founder Bio */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
              About {SITE_CONFIG.firmName}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Direct accountability, small-business expertise, and real
              community values.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Based in Brampton, Ontario,{' '}
                <strong className="font-semibold text-navy">
                  {SITE_CONFIG.firmName}
                </strong>{' '}
                was built to challenge the old-school accounting experience. Too
                many individuals and small business owners get passed to junior
                staff, billed by the minute for simple questions, or left
                wondering where their sensitive tax data is actually processed.
              </p>
              <p>
                We do things differently: 100% Canadian delivery with zero
                outsourcing, direct senior-level access, fair fixed-fee pricing,
                and modern paperless tools that make tax season and monthly
                bookkeeping effortless.
              </p>
              <p>
                We also believe an accounting firm should give back to the
                community it serves—which is why we offer{' '}
                <strong className="font-semibold text-brand-emeraldDark">
                  $0 profit at-cost personal tax filing
                </strong>{' '}
                for qualifying students and seniors on fixed incomes.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-3">
              {FIRM_VALUES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-subtle"
                  >
                    <Icon
                      className="h-5 w-5 text-brand-emerald"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 font-display text-sm font-bold text-navy">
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
