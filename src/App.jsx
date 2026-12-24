import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CredentialsStrip from './components/CredentialsStrip';
import Services from './components/Services';
import Comparison from './components/Comparison';
import Pricing from './components/Pricing';
import ToolsHub from './components/ToolsHub';
import Switching from './components/Switching';
import About from './components/About';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';
import CalendlyModal from './components/CalendlyModal';

export default function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [legalModalType, setLegalModalType] = useState(null);
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [calendlyNote, setCalendlyNote] = useState('');

  const handleOpenCalendly = useCallback((note = '') => {
    setCalendlyNote(typeof note === 'string' ? note : '');
    setCalendlyOpen(true);
  }, []);

  const handleCloseCalendly = useCallback(() => {
    setCalendlyOpen(false);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Navbar onOpenCalendly={handleOpenCalendly} />
      <main id="main-content" className="flex-1">
        <Hero onOpenCalendly={handleOpenCalendly} />
        <CredentialsStrip />
        <Services
          onSelectService={setSelectedService}
          onOpenCalendly={handleOpenCalendly}
        />
        <Comparison />
        <Pricing
          onOpenCalendly={handleOpenCalendly}
          onSelectService={setSelectedService}
        />
        <ToolsHub onOpenCalendly={handleOpenCalendly} />
        <Switching onOpenCalendly={handleOpenCalendly} />
        <About />
        <FAQ />
        <Contact
          selectedService={selectedService}
          onOpenCalendly={handleOpenCalendly}
        />
      </main>
      <Footer
        onOpenLegal={setLegalModalType}
        onOpenCalendly={handleOpenCalendly}
      />
      <CalendlyModal
        isOpen={calendlyOpen}
        onClose={handleCloseCalendly}
        contextNote={calendlyNote}
      />
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}
