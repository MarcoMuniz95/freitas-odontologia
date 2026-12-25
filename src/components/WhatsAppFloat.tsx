import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/clinicData';

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar consulta pelo WhatsApp"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:bottom-5 sm:right-5 z-40 group flex items-center justify-center gap-2.5 w-14 h-14 sm:w-auto sm:h-auto sm:px-4 sm:py-3.5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] active:scale-[0.96] text-[#0A0A0A] font-semibold text-sm shadow-2xl shadow-black/60 transition-[background-color,transform] duration-150 ease-out motion-safe:sm:hover:-translate-y-0.5"
    >
      <MessageCircle className="w-6 h-6 sm:w-5 sm:h-5 fill-current shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Agendar pelo WhatsApp</span>
    </a>
  );
}
