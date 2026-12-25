import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/clinicData';
import { Reveal } from './Reveal';

export function BookingCTA() {
  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-[#0F0F0F] relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[680px] bg-[#C88A3E]/12 blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <Reveal className="p-6 sm:p-12 lg:p-16 rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#1B1813] to-[#141414] border border-[#C88A3E]/35 shadow-2xl shadow-black/50 space-y-5 sm:space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DDA45C]">
            Agendamento Direto
          </p>
          <h2 className="font-serif text-[1.85rem] sm:text-4xl lg:text-5xl font-medium text-[#F5F3EE] leading-[1.16] sm:leading-tight text-balance">
            Cuide do seu sorriso com quem valoriza cada detalhe.
          </h2>
          <p className="text-[15px] sm:text-lg text-[#C9C3B8] max-w-xl mx-auto leading-relaxed text-pretty">
            Entre em contato e agende sua avaliação. Será um prazer receber você.
          </p>

          <div className="pt-1 sm:pt-2">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#C88A3E] hover:bg-[#DDA45C] active:scale-[0.96] text-[#0F0F0F] font-semibold text-sm sm:text-base transition-[background-color,box-shadow,transform] duration-150 ease-out shadow-xl shadow-[#C88A3E]/25 motion-safe:hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Agendar pelo WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
