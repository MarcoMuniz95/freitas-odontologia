import { useEffect, useState } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { getWhatsAppUrl } from '../data/clinicData';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre o profissional', href: '#sobre' },
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Estrutura', href: '#estrutura' },
  { label: 'Contato', href: '#contato' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#0F0F0F]/95 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl shadow-black/40'
            : 'bg-gradient-to-b from-[#0F0F0F]/90 via-[#0F0F0F]/60 to-transparent py-3.5 sm:py-4 lg:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-4">
          <a
            href="#inicio"
            onClick={handleNavClick}
            aria-label="Freitas Odontologia - Início"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A3E] rounded"
          >
            <BrandLogo variant="light" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#D6D1C7] hover:text-[#DDA45C] transition-colors tracking-wide"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C88A3E] hover:bg-[#DDA45C] text-[#0F0F0F] font-semibold text-sm transition-all duration-300 shadow-lg shadow-[#C88A3E]/20 hover:shadow-[#C88A3E]/35 hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Agendar consulta</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden min-w-11 min-h-11 inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#171717]/90 text-[#F5F3EE] hover:border-[#C88A3E]/60 active:scale-95 transition-all"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#141414] border-b border-white/10 px-4 pt-3 pb-6 shadow-2xl shadow-black/80 max-h-[calc(100dvh-4rem)] overflow-y-auto animate-fade-up">
            <nav className="flex flex-col space-y-1" aria-label="Menu mobile">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="px-3.5 py-3.5 rounded-xl text-base font-medium text-[#E9E5DD] hover:text-[#DDA45C] hover:bg-white/5 active:bg-white/10 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-white/10">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleNavClick}
                  className="w-full min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#C88A3E] active:bg-[#DDA45C] text-[#0F0F0F] font-semibold text-sm shadow-lg shadow-[#C88A3E]/20"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Agendar consulta pelo WhatsApp</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
