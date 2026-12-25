import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  X,
  Send,
  ShieldAlert,
  CheckCircle2,
  Calendar,
  Loader2,
} from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';

const QUICK_PROMPTS = [
  'How much is a Personal (T1) or Corporate (T2) return?',
  'Do I qualify for $0 profit Student / Senior filing?',
  'How do I switch from my current accountant?',
  'I need monthly cloud bookkeeping for my business.',
];

function encodeForm(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export default function ChatWidget({ onOpenBooking }) {
  const crispId = SITE_CONFIG.crispWebsiteId?.trim() || '';
  const crispEnabled = Boolean(crispId);

  const [isOpen, setIsOpen] = useState(false);
  const [crispOpen, setCrispOpen] = useState(false);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [question, setQuestion] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  // Load Crisp silently in Hybrid mode when a Crisp Website ID is configured
  useEffect(() => {
    if (!crispEnabled || typeof window === 'undefined') return;

    window.$crisp = window.$crisp || [];
    window.CRISP_WEBSITE_ID = crispId;

    // Keep Crisp's default bubble hidden so only InstaThrive's custom launcher appears
    window.$crisp.push(['safe', true]);
    window.$crisp.push(['do', 'chat:hide']);
    window.$crisp.push([
      'on',
      'chat:closed',
      () => {
        setCrispOpen(false);
        window.$crisp.push(['do', 'chat:hide']);
      },
    ]);
    window.$crisp.push([
      'on',
      'chat:opened',
      () => {
        setCrispOpen(true);
      },
    ]);

    if (!document.getElementById('crisp-chat-script')) {
      const script = document.createElement('script');
      script.id = 'crisp-chat-script';
      script.src = 'https://client.crisp.chat/l.js';
      script.async = true;
      document.head.appendChild(script);
    }
  }, [crispEnabled, crispId]);

  const launchCrispWithMessage = (messageText) => {
    if (typeof window === 'undefined' || !window.$crisp) return;
    if (name.trim()) {
      window.$crisp.push(['set', 'user:nickname', [name.trim()]]);
    }
    if (contact.trim() && contact.includes('@')) {
      window.$crisp.push(['set', 'user:email', [contact.trim()]]);
    } else if (contact.trim()) {
      window.$crisp.push(['set', 'user:phone', [contact.trim()]]);
    }

    window.$crisp.push(['do', 'chat:show']);
    window.$crisp.push(['do', 'chat:open']);
    if (messageText.trim()) {
      window.$crisp.push(['do', 'message:send', ['text', messageText.trim()]]);
    }
    setIsOpen(false);
    setCrispOpen(true);
    setQuestion('');
  };

  const handleQuickPromptClick = (prompt) => {
    if (crispEnabled) {
      launchCrispWithMessage(prompt);
    } else {
      setQuestion(prompt);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (crispEnabled) {
      if (!question.trim()) {
        setError('Please enter your question to start live chat.');
        return;
      }
      launchCrispWithMessage(question);
      return;
    }

    if (!contact.trim() || !question.trim()) {
      setError('Please enter your email or phone and your question.');
      return;
    }

    setSending(true);
    const isLocalDev =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1');

    try {
      if (!isLocalDev) {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encodeForm({
            'form-name': 'quick-chat',
            name: name.trim() || 'Website Visitor',
            contact: contact.trim(),
            question: question.trim(),
          }),
        });
        if (!res.ok) throw new Error('Failed to send');
      }

      setSent(true);
      setQuestion('');
    } catch {
      setError(
        `Could not send right now—please email ${SITE_CONFIG.email} directly.`
      );
    } finally {
      setSending(false);
    }
  };

  // While Crisp's live thread is open, let Crisp own the corner cleanly
  if (crispOpen) return null;

  return (
    <div className="no-print fixed bottom-[68px] right-4 z-[65] sm:bottom-[72px] sm:right-6">
      {/* Expanded Custom InstaThrive Prompt Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Ask InstaThrive a question"
          className="mb-3 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-xl border border-hairline bg-white shadow-elevated"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 bg-ink px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              {crispEnabled && (
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
              )}
              <div>
                <p className="font-display text-base font-semibold text-white">
                  Ask {SITE_CONFIG.firmName}
                </p>
                <p className="text-[11px] text-slate-300">
                  {crispEnabled
                    ? 'Live Canadian accounting team · Instant chat'
                    : 'Direct Canadian team · Replies within 1 business day'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat panel"
              className="rounded-lg p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="max-h-[70vh] overflow-y-auto p-4">
            {sent ? (
              <div className="py-5 text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-brand-emerald">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-3 font-display text-lg font-semibold text-ink">
                  Question sent!
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Our Canadian team received your message and will reply shortly
                  to <strong className="text-ink">{contact}</strong>.
                </p>
                <div className="mt-5 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenBooking?.();
                    }}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand-red px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-redDark"
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Or Book a Free 15-Min Call Now
                  </button>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="text-xs font-semibold text-slate-600 hover:text-ink"
                  >
                    Ask another question
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Welcome Bubble */}
                <div className="rounded-lg bg-paper px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 ring-1 ring-hairline">
                  Hi there! Have a quick question about personal taxes,
                  corporate filings, or bookkeeping? Pick a topic or type below.
                </div>

                {/* Quick Prompt Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleQuickPromptClick(prompt)}
                      className="rounded-full border border-hairline bg-paper px-2.5 py-1 text-left text-[11px] font-medium text-slate-700 transition-colors hover:border-brand-red/40 hover:bg-brand-redLight/60 hover:text-ink"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name (optional)"
                    aria-label="Your name"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-ink placeholder:text-slate-400 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                  />
                  <input
                    type="text"
                    name="contact"
                    required={!crispEnabled}
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder={
                      crispEnabled
                        ? 'Your email or phone (optional)'
                        : 'Your email or phone for our reply *'
                    }
                    aria-label="Your email or phone"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-ink placeholder:text-slate-400 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                  />
                  <textarea
                    name="question"
                    rows={3}
                    required
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Type your question here... *"
                    aria-label="Your question"
                    className="w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-xs text-ink placeholder:text-slate-400 focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                  />
                </div>

                {error && (
                  <p className="text-[11px] font-medium text-rose-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand-red px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-redDark disabled:opacity-70"
                >
                  {sending ? (
                    <>
                      <Loader2
                        className="h-3.5 w-3.5 animate-spin"
                        aria-hidden="true"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      {crispEnabled ? 'Start Live Chat' : 'Send Quick Question'}
                    </>
                  )}
                </button>

                <p className="flex items-start gap-1.5 text-[10px] leading-relaxed text-slate-500">
                  <ShieldAlert
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                  <span>
                    Please do not share SINs, tax slips, or sensitive numbers in
                    chat.
                  </span>
                </p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Floating Toggle Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={
          isOpen ? 'Close Ask a Question chat' : 'Open Ask a Question chat'
        }
        className="ml-auto flex items-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white shadow-elevated ring-2 ring-white transition-colors hover:bg-brand-red focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <MessageCircle
            className="h-4 w-4 text-emerald-400"
            aria-hidden="true"
          />
        )}
        <span className="hidden sm:inline">Ask a Question</span>
      </button>
    </div>
  );
}
