import React, { useState } from 'react';
import { ChevronDown, Lock } from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';

const FAQ_ITEMS = [
  {
    question: 'How does the $0 profit filing work for students and seniors?',
    answer:
      'We believe students and seniors on fixed incomes shouldn’t face steep accounting fees just to claim their credits and refunds. If you are a post-secondary student with annual income under $25,000, or a senior (65+) with annual income under $20,000, we prepare and CRA EFILE your personal T1 return at cost ($0 profit)—covering only basic software and secure portal administration.',
  },
  {
    question: 'Is my financial data kept in Canada?',
    answer:
      'Yes—100%. All tax preparation, bookkeeping, and advisory work is completed in-house in Canada with zero offshore outsourcing. Your sensitive records are stored and exchanged through our bank-level encrypted Canadian client portal.',
  },
  {
    question: 'How do I securely send my T4s, receipts, and corporate documents?',
    answer:
      'We use an encrypted, passwordless magic-link Client Login portal so you never have to email sensitive PDFs, SINs, or tax slips. Just click your secure link, drag and drop PDFs or snap photos from your phone in two clicks, and you are done.',
  },
  {
    question: 'How hard is it to switch from my current accountant?',
    answer:
      'Switching takes about 15 minutes of your time. After a quick discovery call and your written authorization, we handle the professional courtesy request directly with your previous accountant to transfer prior-year returns, Notices of Assessment, and trial balances—with zero disruption.',
  },
  {
    question: 'Do you work with clients remotely across Ontario and Canada?',
    answer:
      'Yes! While InstaThrive is based in Brampton and serves clients across Mississauga, Toronto, Vaughan, Oakville, Burlington, Markham, and the wider GTA, our paperless cloud workflows and video meetings allow us to serve individuals and small businesses seamlessly across Ontario and Canada.',
  },
  {
    question: 'What accounting software do you support?',
    answer:
      'We specialize in modern cloud accounting tools including QuickBooks Online (QBO), Xero, and Dext for automated receipt capture—plus Canadian payroll platforms. If you are currently using spreadsheets or legacy desktop software, we can cleanly migrate your books to the cloud.',
  },
  {
    question: 'How does your fixed-fee pricing work?',
    answer:
      'Every engagement starts with a clear, upfront fixed-fee quote (+ HST) agreed upon before any work begins. You will never receive a surprise hourly bill for sending a quick email or asking a tax question during the year.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
            Frequently Asked Questions
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Straightforward answers, zero accounting jargon
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Everything you want to know about $0 profit community filing,
            Canadian data security, switching firms, and fixed-fee pricing.
          </p>
        </div>

        <div className="mt-12 space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border bg-white transition-all ${
                  isOpen
                    ? 'border-slate-300 shadow-subtle'
                    : 'border-slate-200/90 hover:border-slate-300'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-red"
                  >
                    <span className="font-display text-base font-bold text-navy sm:text-[17px]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-brand-red' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-slate-100 bg-slate-50/40 px-6 pb-5 pt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]"
                >
                  <p>{item.answer}</p>
                  {idx === 2 && (
                    <a
                      href={SITE_CONFIG.links.clientPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-emerald hover:text-brand-emeraldDark"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      Open the Client Login Portal
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
