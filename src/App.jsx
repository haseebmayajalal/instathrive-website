import React, { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import { Loader2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CredentialsStrip from './components/CredentialsStrip';
import Services from './components/Services';
import Comparison from './components/Comparison';
import Pricing from './components/Pricing';
import ToolsPreview from './components/ToolsPreview';
import CraDeadlinesStrip from './components/CraDeadlinesStrip';
import Switching from './components/Switching';
import BlogPreview from './components/BlogPreview';
import About from './components/About';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import Reveal from './components/Reveal';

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
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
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
              <Services
                onSelectService={setSelectedService}
                onOpenCalendly={handleOpenCalendly}
                onLaunchTool={handleLaunchTool}
                onNavigate={handleNavigate}
              />
            </Reveal>
            <Reveal>
              <Comparison />
            </Reveal>
            <Reveal>
              <Pricing
                onOpenCalendly={handleOpenCalendly}
                onSelectService={setSelectedService}
                onLaunchTool={handleLaunchTool}
              />
            </Reveal>
            <Reveal>
              <ToolsPreview
                onLaunchTool={handleLaunchTool}
                onNavigate={handleNavigate}
              />
            </Reveal>
            <Reveal>
              <CraDeadlinesStrip
                onNavigate={handleNavigate}
                onLaunchTool={handleLaunchTool}
                onOpenCalendly={handleOpenCalendly}
              />
            </Reveal>
            <Reveal>
              <Switching onOpenCalendly={handleOpenCalendly} />
            </Reveal>
            <Reveal>
              <BlogPreview onNavigate={handleNavigate} />
            </Reveal>
            <Reveal>
              <About />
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
