import { useState } from 'react';
import { Expand, X, Building } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/clinicData';
import { Reveal } from './Reveal';

export function ClinicGallery() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section
      id="estrutura"
      className="py-14 sm:py-20 lg:py-28 bg-[#F5F3EE] text-[#141414]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-8 sm:mb-12 space-y-3.5 sm:space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#A66E2B]">
            <Building className="w-4 h-4" />
            <span>Estrutura do Consultório</span>
          </div>
          <h2 className="font-serif text-[1.95rem] sm:text-4xl lg:text-5xl font-medium leading-[1.14] sm:leading-tight">
            Um ambiente planejado para sua tranquilidade.
          </h2>
          <p className="text-[#4E4B45] text-[15px] sm:text-lg leading-relaxed">
            Conheça nossos espaços reais em Uruguaiana: fachada moderna,
            recepção acolhedora, sala de planejamento e ambiente clínico.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group relative w-full text-left rounded-2xl overflow-hidden bg-[#171717] aspect-[4/3] shadow-lg shadow-black/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A3E]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/90 via-[#0F0F0F]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                <div className="absolute top-3 right-3 sm:top-3.5 sm:right-3.5 p-2 rounded-full bg-[#0F0F0F]/75 text-[#F5F3EE] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity border border-white/15">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 text-[#F5F3EE]">
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#DDA45C] font-semibold">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl font-medium mt-0.5 leading-snug">
                    {item.title}
                  </h3>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90dvh] flex flex-col bg-[#141414] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 min-w-10 min-h-10 inline-flex items-center justify-center rounded-full bg-[#0F0F0F]/85 text-[#F5F3EE] hover:text-[#DDA45C] border border-white/15 transition-colors"
              aria-label="Fechar ampliação"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[60dvh] sm:max-h-[72vh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-full max-h-[60dvh] sm:max-h-[72vh] object-contain"
              />
            </div>

            <div className="p-4 sm:p-6 border-t border-white/10 overflow-y-auto">
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#DDA45C] font-semibold">
                {selected.category}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#F5F3EE] mt-1">
                {selected.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#B5AFA4] mt-1.5 leading-relaxed">
                {selected.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
