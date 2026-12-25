import React from 'react';
import { Lock, Calendar, Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS, SITE_CONFIG } from '../constants/site';

export default function Footer({ onOpenLegal, onOpenCalendly, onNavigate }) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, link) => {
    e.preventDefault();
    if (link.type === 'route') {
      onNavigate?.(link.to);
    } else {
      onNavigate?.('/', link.href);
    }
  };

  return (
    <footer className="border-t border-slate-800 bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/');
              }}
              aria-label={`${SITE_CONFIG.firmName} Home`}
            >
              <Logo variant="light" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              100% Canadian cloud accounting, bookkeeping, and tax advisory
              built for individuals and small businesses across the GTA and
              Ontario.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.type === 'route' ? link.to : `/${link.href}`}
                    onClick={(e) => handleNavClick(e, link)}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/', '#contact');
                  }}
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Client Access */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Client Access
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.links.clientPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-emerald-400"
                >
                  <Lock className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Client Login Portal
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCalendly()}
                  className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-red-400"
                >
                  <Calendar className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                  Book a Free Discovery Call
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Dedicated GTA & Ontario Local SEO Service-Area Line */}
        <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4">
          <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
            {SITE_CONFIG.serviceAreaText}
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.firmName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-white focus:outline-none focus-visible:underline"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-white focus:outline-none focus-visible:underline"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
