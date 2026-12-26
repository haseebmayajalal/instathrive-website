import React from 'react';
import { CheckCircle2, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';

const CREDENTIAL_STATS = [
  {
    figure: '10+ Years',
    label: 'Big 4 Accounting Firm Experience',
  },
  {
    figure: '10+ Years',
    label: 'Fortune 500 CFO Leadership',
  },
];

const COMMITMENTS = [
  'Proven technical depth, management insight, and executive financial judgment',
  '100% Canadian preparation across Canada, with zero offshore outsourcing',
  'Passwordless, bank-level encrypted portal and direct senior-level guidance',
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-hairline bg-paper py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Executive Leadership Credentials Card (No Personal Name Listed) */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md overflow-hidden rounded-xl border border-hairline bg-white p-7 shadow-subtle lg:max-w-none sm:p-8">
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Executive Leadership
                </span>
                <span className="text-xs font-medium text-slate-600">
                  100% Canadian
                </span>
              </div>

              {/* 2-Column Executive Experience Callout */}
              <div className="mt-6 grid grid-cols-2 gap-4 border-b border-hairline pb-6">
                {CREDENTIAL_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-hairline bg-paper p-4"
                  >
                    <p className="font-display text-2xl font-semibold tabular-nums text-ink sm:text-3xl">
                      {stat.figure}
                    </p>
                    <p className="mt-1 text-xs font-medium leading-snug text-slate-600">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <blockquote className="mt-6 font-display text-xl font-medium italic leading-snug text-ink sm:text-2xl">
                &ldquo;We don&apos;t just file returns or reconcile books. We
                bring real executive insight so you can make confident
                decisions—because we grow when you thrive.&rdquo;
              </blockquote>

              <ul className="mt-6 space-y-3 border-t border-hairline pt-6">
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

              <div className="mt-6 border-t border-hairline pt-5">
                <p className="font-display text-lg font-semibold text-ink">
                  The {SITE_CONFIG.firmName} Advisory Team
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  Serving Clients Across Canada · &ldquo;{SITE_CONFIG.slogan}&rdquo;
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Proven Experience & Approachable Invite */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
              About {SITE_CONFIG.firmName}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Big 4 rigour and Fortune 500 CFO insight, built for Canadian
              individuals and small businesses.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                <strong className="font-semibold text-ink">
                  {SITE_CONFIG.firmName}
                </strong>{' '}
                is a 100% Canadian cloud practice led by seasoned financial
                leadership with{' '}
                <strong className="font-semibold text-ink">
                  10+ years at a Big 4 accounting firm
                </strong>{' '}
                and{' '}
                <strong className="font-semibold text-ink">
                  10+ years serving as a Chief Financial Officer (CFO) at a
                  Fortune 500 company
                </strong>
                .
              </p>
              <p>
                We built this practice to bring that same proven experience,
                technical expertise, and practical management insight directly
                to everyday Canadians and growing businesses nationwide—without
                the enterprise price tag, junior handoffs, or surprise hourly
                bills.
              </p>
              <p>
                Whether you are filing your very first personal return, running
                a growing corporation, or looking for clearer financial
                direction, our approach is straightforward and human.{' '}
                <strong className="font-semibold text-ink">
                  If you are unsure where to start, give us a call. We will
                  guide you as best we can.
                </strong>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-hairline pt-6">
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-lg border border-ink/20 bg-white px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper-alt/60"
              >
                <Phone className="h-4 w-4 text-brand-red" aria-hidden="true" />
                Call Us: {SITE_CONFIG.phone}
              </a>
              <span className="text-xs text-slate-600">
                Direct Canadian guidance · Zero obligation
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
