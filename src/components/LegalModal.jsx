import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy Policy (Placeholder)',
    paragraphs: [
      `${SITE_CONFIG.firmName} respects your privacy and handles personal and business information in accordance with Canada's Personal Information Protection and Electronic Documents Act (PIPEDA).`,
      'Information submitted through our website contact form is used solely to respond to your inquiry and is never sold or shared with unauthorized third parties. Clients should only transmit confidential tax records or identification through our encrypted Client Login portal.',
      'Note: Replace this placeholder policy with your firm’s finalized legal Privacy Policy prior to public launch.',
    ],
  },
  terms: {
    title: 'Terms of Service (Placeholder)',
    paragraphs: [
      `Content provided on the ${SITE_CONFIG.firmName} website is for general informational purposes only and does not constitute formal tax, accounting, or legal advice. Formal client relationships begin only after a signed engagement letter is in place.`,
      'External links to our Client Login portal and appointment booking platform are provided for convenience and operate under their respective security and service terms.',
      'Note: Replace this placeholder document with your firm’s finalized Terms of Service prior to public launch.',
    ],
  },
};

export default function LegalModal({ type, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!type) return;
    const previousFocus = document.activeElement;
    closeRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus();
      }
    };
  }, [type, onClose]);

  if (!type || !LEGAL_COPY[type]) return null;
  const content = LEGAL_COPY[type];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-elevated sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <h2
            id="legal-modal-title"
            className="font-display text-lg font-bold text-navy"
          >
            {content.title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-light focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
