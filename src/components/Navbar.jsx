import React, { useState, useEffect } from 'react';
import { Lock, Menu, X, Calendar } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS, SITE_CONFIG } from '../constants/site';

export default function Navbar({ onOpenCalendly }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 ${
        scrolled
          ? 'border-b border-slate-200 shadow-subtle'
          : 'border-b border-slate-200/75'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-brand-red"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: InstaThrive Brand Logo */}
        <a
          href="#top"
          aria-label={`${SITE_CONFIG.firmName} Home`}
          className="shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
        >
          <Logo variant="dark" />
        </a>

        {/* Center: 6 Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex xl:items-center xl:gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100/80 hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Compact nav for lg (1024-1279px) */}
        <nav
          aria-label="Primary Navigation Compact"
          className="hidden lg:flex lg:items-center lg:gap-0.5 xl:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-2.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100/80 hover:text-navy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Dual CTAs */}
        <div className="hidden lg:flex lg:items-center lg:gap-2.5">
          <a
            href={SITE_CONFIG.links.clientPortal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-navy transition-all hover:border-navy hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
          >
            <Lock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            Client Login
          </a>
          <button
            type="button"
            onClick={() => onOpenCalendly()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-redDark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book a Free Discovery Call
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-navy transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-navy"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-2.5 border-t border-slate-100 pt-5">
            <a
              href={SITE_CONFIG.links.clientPortal}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-slate-50"
            >
              <Lock className="h-4 w-4 text-slate-500" aria-hidden="true" />
              Client Login
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCalendly();
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-redDark"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book a Free Discovery Call
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
