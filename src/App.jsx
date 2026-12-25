import React, { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import { Loader2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CredentialsStrip from './components/CredentialsStrip';
import ServicesPricing from './components/ServicesPricing';
import About from './components/About';
import Comparison from './components/Comparison';
import ToolsPreview from './components/ToolsPreview';
import Switching from './components/Switching';
import BlogPreview from './components/BlogPreview';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Reveal from './components/Reveal';
import { BLOG_POSTS } from './data/blogPosts';

const ServicesPage = lazy(() => import('./components/ServicesPage'));
const ToolsPage = lazy(() => import('./components/ToolsPage'));
const BlogPage = lazy(() => import('./components/BlogPage'));
const CalendlyModal = lazy(() => import('./components/CalendlyModal'));
const LegalModal = lazy(() => import('./components/LegalModal'));

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [selectedService, setSelectedService] = useState(null);
  const [legalModalType, setLegalModalType] = useState(null);
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [calendlyNote, setCalendlyNote] = useState('');
  const [activeToolTab, setActiveToolTab] = useState(null);
  const [estimatorPreset, setEstimatorPreset] = useState(null);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Keep document title & meta description synchronized across SPA routes
  useEffect(() => {
    let title =
      'InstaThrive | File It, and Grow — Canadian Cloud Accounting in Brampton, ON';
    let description =
      'InstaThrive is a 100% Canadian cloud accounting firm in Brampton, Ontario offering fixed-fee bookkeeping, small business corporate tax (T2), personal tax (T1), and free Canadian financial tools.';

    if (currentPath === '/services') {
      title = 'Services & Deliverables | InstaThrive Accounting & Tax (Brampton, ON)';
      description =
        'Full scope, fixed starting fees, and deliverables for Personal Tax (T1), Corporate Tax (T2), Monthly Cloud Bookkeeping, Payroll, and Switching Accountants in Ontario.';
    } else if (currentPath === '/tools') {
      title = 'Free Canadian Tax & Financial Tools | InstaThrive';
      description =
        'Free ungated Canadian tools: Instant Fixed-Fee Estimator, CRA Tax Document Checklist, Semi-Annual Mortgage Paydown Calculator, Compound Growth to 65, and CRA Deadlines.';
    } else if (currentPath === '/blog') {
      title = 'Insights & Canadian Tax Guides | InstaThrive';
      description =
        'Plain-English Canadian tax, bookkeeping, HST, and small business guides for individuals and entrepreneurs across Brampton, the GTA, and Ontario.';
    } else if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.slice('/blog/'.length);
      const post = BLOG_POSTS.find((p) => p.slug === slug);
      if (post) {
        title = `${post.title} | InstaThrive`;
        description = post.metaDescription || post.excerpt;
      }
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
  }, [currentPath]);

  const scrollToHash = useCallback((hash) => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const id = hash.replace(/^#/, '');
    let attempts = 0;
    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (attempts < 12) {
        attempts += 1;
        setTimeout(tryScroll, 60);
      }
    };
    setTimeout(tryScroll, 40);
  }, []);

  const handleNavigate = useCallback(
    (path, hash = '') => {
      const nextPath = normalizePath(path);
      const nextUrl = `${nextPath}${hash || ''}`;
      if (
        typeof window !== 'undefined' &&
        window.location.pathname + window.location.hash !== nextUrl
      ) {
        window.history.pushState({}, '', nextUrl);
      }
      setCurrentPath(nextPath);
      scrollToHash(hash);
    },
    [scrollToHash]
  );

  const handleOpenCalendly = useCallback((note = '') => {
    setCalendlyNote(typeof note === 'string' ? note : '');
    setCalendlyOpen(true);
  }, []);

  const handleCloseCalendly = useCallback(() => {
    setCalendlyOpen(false);
  }, []);

  const handleLaunchTool = useCallback(
    (tabId, preset = null) => {
      setActiveToolTab(tabId);
      if (preset) setEstimatorPreset(preset);
      handleNavigate('/tools');
    },
    [handleNavigate]
  );

  const handleSelectContactService = useCallback(
    (serviceLabel) => {
      setSelectedService(serviceLabel);
      handleNavigate('/', '#contact');
    },
    [handleNavigate]
  );

  const isServicesRoute = currentPath === '/services';
  const isToolsRoute = currentPath === '/tools';
  const isBlogRoute = currentPath === '/blog' || currentPath.startsWith('/blog/');
  const blogSlug = currentPath.startsWith('/blog/')
    ? currentPath.slice('/blog/'.length)
    : null;

  return (
    <div className="flex min-h-screen flex-col bg-paper text-slate-800">
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenCalendly={handleOpenCalendly}
      />

      <main id="main-content" className="flex-1">
        {isServicesRoute ? (
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center gap-2 text-sm text-slate-500">
                <Loader2 className="h-5 w-5 animate-spin text-brand-red" />
                Loading services details...
              </div>
            }
          >
            <ServicesPage
              onNavigate={handleNavigate}
              onOpenBooking={handleOpenCalendly}
              onLaunchTool={handleLaunchTool}
              onSelectContactService={handleSelectContactService}
            />
          </Suspense>
        ) : isToolsRoute ? (
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center gap-2 text-sm text-slate-500">
                <Loader2 className="h-5 w-5 animate-spin text-brand-red" />
                Loading Free Canadian Tools...
              </div>
            }
          >
            <ToolsPage
              onNavigate={handleNavigate}
              onOpenBooking={handleOpenCalendly}
              externalTab={activeToolTab}
              estimatorPreset={estimatorPreset}
            />
          </Suspense>
        ) : isBlogRoute ? (
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center gap-2 text-sm text-slate-500">
                <Loader2 className="h-5 w-5 animate-spin text-brand-red" />
                Loading InstaThrive Insights...
              </div>
            }
          >
            <BlogPage
              activeSlug={blogSlug}
              onNavigate={handleNavigate}
              onOpenBooking={handleOpenCalendly}
              onLaunchTool={handleLaunchTool}
            />
          </Suspense>
        ) : (
          <>
            <Hero
              onOpenCalendly={handleOpenCalendly}
              onLaunchTool={handleLaunchTool}
            />
            <CredentialsStrip />
            <Reveal>
              <ServicesPricing
                onOpenCalendly={handleOpenCalendly}
                onSelectService={setSelectedService}
                onLaunchTool={handleLaunchTool}
                onNavigate={handleNavigate}
              />
            </Reveal>
            <Reveal>
              <About />
            </Reveal>
            <Reveal>
              <Comparison />
            </Reveal>
            <Reveal>
              <ToolsPreview
                onLaunchTool={handleLaunchTool}
                onNavigate={handleNavigate}
              />
            </Reveal>
            <Reveal>
              <Switching onOpenCalendly={handleOpenCalendly} />
            </Reveal>
            <Reveal>
              <BlogPreview onNavigate={handleNavigate} />
            </Reveal>
            <Reveal>
              <FAQ />
            </Reveal>
            <Reveal>
              <Contact
                selectedService={selectedService}
                onOpenCalendly={handleOpenCalendly}
              />
            </Reveal>
          </>
        )}
      </main>

      <Footer
        onOpenLegal={setLegalModalType}
        onOpenCalendly={handleOpenCalendly}
        onNavigate={handleNavigate}
      />

      <ChatWidget onOpenBooking={handleOpenCalendly} />

      {calendlyOpen && (
        <Suspense fallback={null}>
          <CalendlyModal
            isOpen={calendlyOpen}
            onClose={handleCloseCalendly}
            contextNote={calendlyNote}
          />
        </Suspense>
      )}

      {legalModalType && (
        <Suspense fallback={null}>
          <LegalModal
            type={legalModalType}
            onClose={() => setLegalModalType(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
