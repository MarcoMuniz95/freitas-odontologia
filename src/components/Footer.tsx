import { useState } from 'react';
import { Instagram, MessageCircle, MapPin, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO, getWhatsAppUrl } from '../data/clinicData';

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="bg-[#0A0A0A] text-[#C9C3B8] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm text-[#9E988E] max-w-sm leading-relaxed">
              {CLINIC_INFO.brandName} — {CLINIC_INFO.tagline}.{' '}
              {CLINIC_INFO.dentistName} ({CLINIC_INFO.cro} · {CLINIC_INFO.epao}).
            </p>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial Freitas Odontologia"
                className="min-h-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] border border-white/10 hover:border-[#C88A3E]/60 text-xs font-medium text-[#F5F3EE] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#DDA45C] shrink-0" />
                <span>{CLINIC_INFO.instagramHandle}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Freitas Odontologia"
                className="min-h-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] border border-white/10 hover:border-[#C88A3E]/60 text-xs font-medium text-[#F5F3EE] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#DDA45C] shrink-0" />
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
                <a href="#inicio" className="inline-block py-1 sm:py-0 hover:text-[#F5F3EE] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="inline-block py-1 sm:py-0 hover:text-[#F5F3EE] transition-colors">
                  Sobre o profissional
                </a>
              </li>
              <li>
                <a href="#tratamentos" className="inline-block py-1 sm:py-0 hover:text-[#F5F3EE] transition-colors">
                  Tratamentos
                </a>
              </li>
              <li>
                <a href="#estrutura" className="inline-block py-1 sm:py-0 hover:text-[#F5F3EE] transition-colors">
                  Estrutura
                </a>
              </li>
              <li>
                <a href="#contato" className="inline-block py-1 sm:py-0 hover:text-[#F5F3EE] transition-colors">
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
              <MapPin className="w-4 h-4 text-[#C88A3E] shrink-0 mt-1" />
              <p className="leading-relaxed">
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
              className="inline-block py-1 text-sm text-[#F5F3EE] hover:text-[#DDA45C] transition-colors"
            >
              {CLINIC_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 pb-[calc(4.5rem+env(safe-area-inset-bottom))] sm:pb-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-start gap-3 sm:gap-8 text-xs text-[#878279]">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.brandName}. Todos os
            direitos reservados.
          </p>
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="py-1 hover:text-[#DDA45C] transition-colors underline underline-offset-4 cursor-pointer"
          >
            Política de privacidade
          </button>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPrivacyOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Política de Privacidade"
        >
          <div
            className="max-w-lg w-full bg-[#171717] border border-white/15 rounded-2xl p-6 sm:p-7 space-y-4 text-sm text-[#D6D1C7]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl text-[#F5F3EE]">
                Política de Privacidade
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-[#C9C3B8]"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="leading-relaxed">
              Este site institucional da <strong>Freitas Odontologia</strong> não
              armazena dados pessoais em banco de dados próprio nem utiliza
              cookies de rastreamento invasivos.
            </p>
            <p className="leading-relaxed">
              As informações preenchidas no formulário de contato (nome, telefone,
              assunto e mensagem) são utilizadas exclusivamente para compor a
              mensagem encaminhada diretamente ao WhatsApp oficial do consultório
              ({CLINIC_INFO.phoneDisplay}) mediante sua solicitação.
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-5 py-2 rounded-full bg-[#C88A3E] text-[#0F0F0F] font-semibold text-xs"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
