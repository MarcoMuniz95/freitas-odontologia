import { useEffect, useRef, useState } from 'react';
import { Instagram, MessageCircle, MapPin, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO, getWhatsAppUrl } from '../data/clinicData';

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const privacyTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (privacyOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = 'hidden';
    } else if (dialog.open) {
      dialog.close();
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [privacyOpen]);

  const handleClosePrivacy = () => {
    setPrivacyOpen(false);
    privacyTriggerRef.current?.focus();
  };

  return (
    <footer className="bg-[#0A0A0A] text-[#C9C3B8] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm text-[#9E988E] max-w-sm leading-relaxed text-pretty">
              {CLINIC_INFO.brandName} — {CLINIC_INFO.tagline}.{' '}
              {CLINIC_INFO.dentistName} ({CLINIC_INFO.cro} · {CLINIC_INFO.epao}).
            </p>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${CLINIC_INFO.instagramHandle} — Instagram oficial da Freitas Odontologia`}
                className="min-h-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] border border-white/10 hover:border-[#C88A3E]/60 text-xs font-medium text-[#F5F3EE] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#DDA45C] shrink-0" aria-hidden="true" />
                <span>{CLINIC_INFO.instagramHandle}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Freitas Odontologia"
                className="min-h-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] border border-white/10 hover:border-[#C88A3E]/60 text-xs font-medium text-[#F5F3EE] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#DDA45C] shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-2.5 sm:space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DDA45C]">
              Navegação
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-sm">
              <li>
                <a href="#inicio" className="inline-block py-1 sm:py-0 hover:text-[#F5F3EE] transition-colors rounded">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="inline-block py-1 sm:py-0 hover:text-[#F5F3EE] transition-colors rounded">
                  Sobre o profissional
                </a>
              </li>
              <li>
                <a href="#tratamentos" className="inline-block py-1 sm:py-0 hover:text-[#F5F3EE] transition-colors rounded">
                  Tratamentos
                </a>
              </li>
              <li>
                <a href="#estrutura" className="inline-block py-1 sm:py-0 hover:text-[#F5F3EE] transition-colors rounded">
                  Estrutura
                </a>
              </li>
              <li>
                <a href="#contato" className="inline-block py-1 sm:py-0 hover:text-[#F5F3EE] transition-colors rounded">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Address */}
          <div className="lg:col-span-4 space-y-2.5 sm:space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DDA45C]">
              Consultório
            </h3>
            <div className="flex items-start gap-2.5 text-sm">
              <MapPin className="w-4 h-4 text-[#C88A3E] shrink-0 mt-1" aria-hidden="true" />
              <p className="leading-relaxed tabular-nums">
                {CLINIC_INFO.addressLine}
                <br />
                {CLINIC_INFO.neighborhoodCity}
                <br />
                CEP {CLINIC_INFO.zipCode}
              </p>
            </div>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 text-sm text-[#F5F3EE] hover:text-[#DDA45C] transition-colors tabular-nums rounded"
            >
              {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 pb-[calc(4.5rem+env(safe-area-inset-bottom))] sm:pb-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-start gap-3 sm:gap-8 text-xs text-[#9E988E]">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {CLINIC_INFO.brandName}. Todos os
            direitos reservados.
          </p>
          <button
            ref={privacyTriggerRef}
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="py-1 hover:text-[#DDA45C] transition-colors underline underline-offset-4 cursor-pointer rounded"
          >
            Política de privacidade
          </button>
        </div>
      </div>

      {/* Native Privacy Policy Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          handleClosePrivacy();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            handleClosePrivacy();
          }
        }}
        aria-labelledby="privacy-dialog-title"
        className="m-auto w-[min(32rem,calc(100%-2rem))] max-h-[85dvh] p-0 bg-transparent border-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm overflow-visible"
      >
        {privacyOpen && (
          <div className="w-full max-h-[85dvh] overflow-y-auto overscroll-contain bg-[#171717] border border-white/15 rounded-2xl p-6 sm:p-7 space-y-4 text-sm text-[#D6D1C7] shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <h3 id="privacy-dialog-title" className="font-serif text-2xl text-[#F5F3EE]">
                Política de Privacidade
              </h3>
              <button
                type="button"
                onClick={handleClosePrivacy}
                className="min-w-10 min-h-10 inline-flex items-center justify-center rounded-full hover:bg-white/10 active:scale-[0.96] text-[#C9C3B8] hover:text-[#F5F3EE] transition-[background-color,color,transform] duration-150 ease-out cursor-pointer"
                aria-label="Fechar política de privacidade"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <p className="leading-relaxed text-pretty">
              Este site institucional da <strong>Freitas Odontologia</strong> não
              armazena dados pessoais em banco de dados próprio nem utiliza
              cookies de rastreamento invasivos.
            </p>
            <p className="leading-relaxed text-pretty">
              As informações preenchidas no formulário de contato (nome, telefone,
              assunto e mensagem) são utilizadas exclusivamente para compor a
              mensagem encaminhada diretamente ao WhatsApp oficial do consultório
              ({CLINIC_INFO.phoneDisplay}) mediante sua solicitação.
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleClosePrivacy}
                className="min-h-10 px-5 py-2 rounded-full bg-[#C88A3E] hover:bg-[#DDA45C] active:scale-[0.96] text-[#0F0F0F] font-semibold text-xs transition-[background-color,transform] duration-150 ease-out cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        )}
      </dialog>
    </footer>
  );
}
