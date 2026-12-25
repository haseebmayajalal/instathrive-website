import React, { useState, useEffect } from 'react';
import { Lock, Menu, X, Calendar } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS, SITE_CONFIG } from '../constants/site';

export default function Navbar({ currentPath = '/', onNavigate, onOpenCalendly }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-spy for home anchors
  useEffect(() => {
    if (currentPath !== '/') {
      setActiveAnchor('');
      return;
    }
    const anchorIds = NAV_LINKS.filter((l) => l.type === 'anchor').map((l) =>
      l.href.replace('#', '')
    );
    const elements = anchorIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveAnchor(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentPath]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    setMobileOpen(false);
    if (link.type === 'route') {
      onNavigate(link.to);
    } else {
      onNavigate('/', link.href);
    }
  };

  const isLinkActive = (link) => {
    if (link.type === 'route') {
      if (link.to === '/blog') return currentPath.startsWith('/blog');
      return currentPath === link.to;
    }
    return currentPath === '/' && activeAnchor === link.href;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-hairline bg-white/95 shadow-subtle backdrop-blur-md'
          : 'border-b border-hairline bg-white'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-brand-red"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: InstaThrive Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onNavigate('/');
          }}
          aria-label={`${SITE_CONFIG.firmName} Home`}
          className="shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2"
        >
          <Logo variant="dark" />
        </a>

        {/* Center: Single Responsive Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex lg:items-center lg:gap-0.5 xl:gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link);
            const href = link.type === 'route' ? link.to : `/${link.href}`;
            return (
              <a
                key={link.label}
                href={href}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link)}
                className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red xl:px-3 xl:text-sm ${
                  active
                    ? 'bg-brand-redLight text-brand-redDark'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-navy'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Dual Desktop CTAs */}
        <div className="hidden lg:flex lg:items-center lg:gap-2.5">
          <a
            href={SITE_CONFIG.links.clientPortal}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-navy transition-all hover:border-navy hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 xl:text-sm"
          >
            <Lock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            Client Login
          </a>
          <button
            type="button"
            onClick={() => onOpenCalendly()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-brand-redDark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 xl:px-4 xl:text-sm"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xl:inline">Book a Free Discovery Call</span>
            <span className="xl:hidden">Book Free Call</span>
          </button>
        </div>

        {/* Mobile Quick Book CTA + Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => onOpenCalendly()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red px-3 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-redDark"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Book Call
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-navy transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link);
              const href = link.type === 'route' ? link.to : `/${link.href}`;
              return (
                <a
                  key={link.label}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? 'bg-brand-redLight font-semibold text-brand-redDark'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-navy'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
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
