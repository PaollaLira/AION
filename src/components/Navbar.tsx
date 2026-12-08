import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { AionWordmark } from './AionBrandMark';
import { KineticText } from './KineticText';
import { Locale, SiteCopy } from '../data/aionContent';

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
  copy: SiteCopy['nav'];
  onStartProject: () => void;
}

export function Navbar({
  locale,
  onToggleLocale,
  copy,
  onStartProject,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#inicio', label: copy.home },
    { href: '#solucoes', label: copy.solutions },
    { href: '#processo', label: copy.process },
    { href: '#contato', label: copy.contact },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-[#060706]/90 backdrop-blur-md border-b border-[#1F241F]">
      <div className="max-w-[1280px] mx-auto px-6 h-full flex items-center justify-between gap-8">
        {/* Zone 1: Dynamic vector AION wordmark matching the entrance screen */}
        <a
          href="#inicio"
          className="group flex items-center py-1 whitespace-nowrap shrink-0 focus-visible:rounded-sm"
          aria-label="AION — Início"
        >
          <AionWordmark className="h-7 sm:h-8 w-auto" />
        </a>

        {/* Zone 2: 4 concise single-line navigation links with kinetic roll */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#9EA89E]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:bg-[#C2F53B] after:transition-all after:duration-200"
            >
              <KineticText text={link.label} accentClassName="text-[#C2F53B]" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Compact language switch + Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLocale}
            aria-label={locale === 'pt' ? 'Switch to English' : 'Mudar para Português'}
            className="group inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-mono font-medium text-[#B9C2B9] rounded-lg border border-[#1F241F] hover:border-[#323C32] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-[#C2F53B]" />
            <KineticText
              text={locale === 'pt' ? 'EN' : 'PT'}
              accentClassName="text-[#C2F53B]"
            />
          </button>

          <button
            type="button"
            onClick={onStartProject}
            className="group px-4 py-2 text-sm font-semibold text-[#060706] bg-[#C2F53B] hover:bg-[#D2FA62] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <KineticText text={copy.cta} accentClassName="text-[#060706]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#1F241F] text-[#F4F6F4] hover:border-[#C2F53B]/50 transition-colors"
            aria-label={mobileMenuOpen ? copy.menuClose : copy.menuOpen}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0C0A] border-b border-[#1F241F] px-6 py-4">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="group py-2 text-base font-medium text-[#D5DDD5] transition-colors border-b border-[#1F241F]/60 last:border-b-0"
              >
                <KineticText text={link.label} accentClassName="text-[#C2F53B]" />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
