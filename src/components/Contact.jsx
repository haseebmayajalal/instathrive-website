import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Lock,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  Send,
  AlertCircle,
  ChevronDown,
  Calendar,
  Loader2,
} from 'lucide-react';
import { SITE_CONFIG } from '../constants/site';

const SERVICE_OPTIONS = [
  'Personal Tax (T1)',
  'Corporate Tax (T2)',
  'Monthly Bookkeeping & Payroll',
  'Student / Senior Community Filing',
  'Switching Accountants',
  'Other',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  service: 'Personal Tax (T1)',
  message: '',
  'bot-field': '',
};

function encodeFormData(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
    .join('&');
}

export default function Contact({ selectedService, onOpenCalendly }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');

  useEffect(() => {
    if (selectedService && SERVICE_OPTIONS.includes(selectedService)) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
      setSubmitted(false);
    }
  }, [selectedService]);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (values.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!SERVICE_OPTIONS.includes(values.service)) {
      nextErrors.service = 'Please select a service interest.';
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Please share a brief overview of how we can help.';
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Please enter at least 10 characters in your message.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const trimmedName = formData.name.trim();
    const isLocalDev =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1');

    try {
      if (!isLocalDev) {
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encodeFormData({
            'form-name': 'contact',
            name: trimmedName,
            email: formData.email.trim(),
            service: formData.service,
            message: formData.message.trim(),
            'bot-field': formData['bot-field'],
          }),
        });

        if (!response.ok) {
          throw new Error(`Submission failed (${response.status})`);
        }
      }

      setSubmittedName(trimmedName);
      setSubmitted(true);
      setErrors({});
      setFormData(INITIAL_FORM);
    } catch {
      setSubmitError(
        `We couldn't send your message right now. Please try again or email us directly at ${SITE_CONFIG.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Contact Info & Exact Required Security Notice */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-red">
              Contact Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Let&apos;s get your books &amp; taxes handled.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Send a quick message for a custom quote, community filing inquiry,
              or general question—or book a free 15-minute discovery call right
              away.
            </p>

            {/* Required Document Security Notice */}
            <div className="mt-7 rounded-2xl border border-amber-200/90 bg-amber-50/85 p-5">
              <div className="flex items-start gap-3">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-sm font-bold text-navy">
                    Document Security Notice
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    Please do not submit SINs, tax slips, or financial documents
                    through this form. Existing clients can upload files
                    securely via the Client Login button.
                  </p>
                  <a
                    href={SITE_CONFIG.links.clientPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline decoration-brand-emerald decoration-2 underline-offset-4 transition-colors hover:text-brand-emerald"
                  >
                    <Lock
                      className="h-3.5 w-3.5 text-brand-emerald"
                      aria-hidden="true"
                    />
                    Open Client Login Portal
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Contact Details */}
            <dl className="mt-8 space-y-4 border-t border-slate-200 pt-7 text-sm">
              <div className="flex items-center gap-3.5">
                <dt className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-navy shadow-sm ring-1 ring-slate-200">
                  <Mail className="h-4 w-4 text-brand-red" aria-hidden="true" />
                  <span className="sr-only">Email</span>
                </dt>
                <dd>
                  <p className="text-xs font-medium text-slate-500">Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-semibold text-navy hover:text-brand-red"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </dd>
              </div>

              <div className="flex items-center gap-3.5">
                <dt className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-navy shadow-sm ring-1 ring-slate-200">
                  <Phone className="h-4 w-4 text-brand-red" aria-hidden="true" />
                  <span className="sr-only">Phone</span>
                </dt>
                <dd>
                  <p className="text-xs font-medium text-slate-500">Phone</p>
                  <a
                    href="tel:+19055550194"
                    className="font-semibold text-navy hover:text-brand-red"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </dd>
              </div>

              <div className="flex items-center gap-3.5">
                <dt className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-navy shadow-sm ring-1 ring-slate-200">
                  <MapPin className="h-4 w-4 text-brand-red" aria-hidden="true" />
                  <span className="sr-only">Location</span>
                </dt>
                <dd>
                  <p className="text-xs font-medium text-slate-500">Location</p>
                  <p className="font-semibold text-navy">
                    {SITE_CONFIG.location} · GTA &amp; Remote Across Ontario
                  </p>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-center py-10 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-brand-emerald">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-navy">
                    Message received, {submittedName}!
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                    Thank you for contacting {SITE_CONFIG.firmName}. Your
                    dedicated Canadian accountant will reply within one business
                    day.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-slate-50"
                    >
                      Send Another Message
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenCalendly()}
                      className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-redDark"
                    >
                      <Calendar className="h-4 w-4" aria-hidden="true" />
                      Book a Free Discovery Call
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <p className="hidden" aria-hidden="true">
                    <label>
                      Don&apos;t fill this out if you&apos;re human:{' '}
                      <input
                        name="bot-field"
                        value={formData['bot-field']}
                        onChange={handleChange}
                      />
                    </label>
                  </p>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-navy"
                      >
                        Name <span className="text-brand-red">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        placeholder="Jane Patel"
                        className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-red/20 ${
                          errors.name
                            ? 'border-rose-500 focus:border-rose-500'
                            : 'border-slate-300 focus:border-brand-red'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600"
                        >
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-navy"
                      >
                        Email <span className="text-brand-red">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        placeholder="jane@company.ca"
                        className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-red/20 ${
                          errors.email
                            ? 'border-rose-500 focus:border-rose-500'
                            : 'border-slate-300 focus:border-brand-red'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600"
                        >
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Service Interest */}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-semibold text-navy"
                    >
                      Service Interest <span className="text-brand-red">*</span>
                    </label>
                    <div className="relative mt-1.5">
                      <select
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={
                          errors.service ? 'contact-service-error' : undefined
                        }
                        className="custom-select w-full appearance-none rounded-lg border border-slate-300 bg-white py-2.5 pl-3.5 pr-10 text-sm text-navy transition-colors focus:border-brand-red focus:outline-none focus:ring-2 focus:ring-brand-red/20"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                        aria-hidden="true"
                      />
                    </div>
                    {errors.service && (
                      <p
                        id="contact-service-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        {errors.service}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-navy"
                    >
                      Message <span className="text-brand-red">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder="Tell us a little about your business or tax needs (please do not include SINs, tax slips, or account numbers)."
                      className={`mt-1.5 block w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-red/20 ${
                        errors.message
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-slate-300 focus:border-brand-red'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-redDark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          Send Message
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenCalendly()}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-slate-50 sm:w-auto"
                    >
                      <Calendar className="h-4 w-4 text-brand-emerald" aria-hidden="true" />
                      Or Book a Free Call
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
