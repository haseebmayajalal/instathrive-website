import React, { useState, useEffect } from 'react';
import { X, Calendar, Loader2, ExternalLink, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';

export default function CalendlyModal({ isOpen, onClose, contextNote = '' }) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIframeLoaded(false);
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    // Fallback timeout so loading overlay never stays stuck if third-party iframe blocks onload
    const fallbackTimer = setTimeout(() => {
      setIframeLoaded(true);
    }, 3500);

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(fallbackTimer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="calendly-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red/10 text-brand-red">
              <Calendar className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="calendly-modal-title"
                className="font-display text-lg font-bold text-navy"
              >
                Book Your Free 15-Minute Discovery Call
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                {contextNote ||
                  `Speak directly with a dedicated Canadian accountant at ${SITE_CONFIG.firmName}—zero obligation.`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close scheduling modal"
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Embedded Microsoft Bookings Container */}
        <div className="relative h-[600px] max-h-[72vh] w-full bg-white">
          {!iframeLoaded && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/95 px-6 text-center">
              <Loader2
                className="h-8 w-8 animate-spin text-brand-red"
                aria-hidden="true"
              />
              <p className="mt-3 font-display text-sm font-semibold text-navy">
                Loading available consultation times...
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Connecting to our Microsoft Bookings scheduler
              </p>
            </div>
          )}

          <iframe
            title={`Schedule a discovery call with ${SITE_CONFIG.firmName}`}
            src={SITE_CONFIG.links.booking}
            onLoad={() => setIframeLoaded(true)}
            className="h-full w-full border-0"
            scrolling="yes"
            loading="eager"
          />
        </div>

        {/* Modal Footer */}
        <div className="flex flex-col items-start justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs text-slate-600 sm:flex-row sm:items-center sm:px-6">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
            100% Canadian team · Fixed-fee quote provided after your call
          </span>
          <a
            href={SITE_CONFIG.links.booking}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-navy transition-colors hover:text-brand-red"
          >
            Open scheduler in new tab
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
