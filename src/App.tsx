import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollBackdrop } from './components/ScrollBackdrop';
import { HeroSection } from './components/HeroSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProcessBrandSection } from './components/ProcessBrandSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTopButton } from './components/BackToTopButton';
import { AionPreloader } from './components/AionPreloader';
import { AionCursorLight } from './components/AionCursorLight';
import { DisciplineId, Locale, SITE_COPY } from './data/aionContent';

export default function App() {
  const [locale, setLocale] = useState<Locale>('pt');
  const [showPreloader, setShowPreloader] = useState(true);
  const [preselectedDiscipline, setPreselectedDiscipline] =
    useState<DisciplineId | null>(null);
  const [contactBurstSignal, setContactBurstSignal] = useState(0);

  const copy = SITE_COPY[locale];

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
    document.title =
      locale === 'pt'
        ? 'AION — Engenharia Criativa | Softwares do futuro, agora para você'
        : 'AION — Creative Engineering | Future software, ready for you now';
  }, [locale]);

  const toggleLocale = () => {
    setLocale((prev) => (prev === 'pt' ? 'en' : 'pt'));
  };

  const navigateToContact = (discipline?: DisciplineId) => {
    if (discipline) {
      setPreselectedDiscipline(discipline);
    }
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      const headerHeight = 64;
      const targetTop =
        contactEl.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      window.setTimeout(() => {
        setContactBurstSignal((n) => n + 1);
      }, 320);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#060706] text-[#F4F6F4] flex flex-col">
      <AionCursorLight />

      {showPreloader && (
        <AionPreloader
          locale={locale}
          onComplete={() => setShowPreloader(false)}
        />
      )}

      <ScrollBackdrop />

      <Navbar
        locale={locale}
        onToggleLocale={toggleLocale}
        copy={copy.nav}
        onStartProject={() => navigateToContact()}
      />

      <main className="relative z-10 flex-1">
        <HeroSection copy={copy.hero} onStartProject={navigateToContact} />
        <CapabilitiesSection
          copy={copy.capabilities}
          onSelectDisciplineForContact={navigateToContact}
        />
        <ProcessBrandSection
          copy={copy.process}
          onStartProject={() => navigateToContact()}
        />
        <ContactSection
          locale={locale}
          copy={copy.contact}
          disciplines={copy.capabilities.disciplines}
          preselectedDiscipline={preselectedDiscipline}
          burstSignal={contactBurstSignal}
        />
      </main>

      <Footer copy={copy.footer} navCopy={copy.nav} />
      <BackToTopButton label={copy.footer.backToTop} />
    </div>
  );
}
