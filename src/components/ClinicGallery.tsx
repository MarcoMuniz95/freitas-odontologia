import { useEffect, useRef, useState } from 'react';
import { Expand, X, Building } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/clinicData';
import { Reveal } from './Reveal';

const BENTO_SPANS = [
  'col-span-2 row-span-2 lg:col-span-3 lg:row-span-2',
  'col-span-1 row-span-1 lg:col-span-3 lg:row-span-1',
  'col-span-1 row-span-1 lg:col-span-3 lg:row-span-1',
  'col-span-2 row-span-1 lg:col-span-2 lg:row-span-1',
  'col-span-1 row-span-1 lg:col-span-2 lg:row-span-1',
  'col-span-1 row-span-1 lg:col-span-2 lg:row-span-1',
];

const IMAGE_FRAMING: Record<string, string> = {
  fachada: 'object-[28%_42%] scale-[1.22] motion-safe:group-hover:scale-[1.28]',
  'consultorio-escritorio':
    'object-[center_30%] scale-[1.24] motion-safe:group-hover:scale-[1.30]',
  lounge: 'object-[center_34%] scale-[1.25] motion-safe:group-hover:scale-[1.31]',
  atendimento:
    'object-[38%_24%] scale-[1.22] motion-safe:group-hover:scale-[1.28]',
  detalhes: 'object-[55%_55%] scale-[1.28] motion-safe:group-hover:scale-[1.34]',
  'iluminacao-noturna':
    'object-[32%_36%] scale-[1.24] motion-safe:group-hover:scale-[1.30]',
};

export function ClinicGallery() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected) {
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
  }, [selected]);

  const handleClose = () => {
    setSelected(null);
    triggerRef.current?.focus();
  };

  return (
    <section
      id="estrutura"
      className="relative py-14 sm:py-20 lg:py-28 bg-[#161412] text-[#F5F3EE] border-y border-[#8A5A32]/25 overflow-hidden"
    >
      {/* Subtle warm walnut ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(138,90,50,0.16),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-8 sm:mb-12 space-y-3.5 sm:space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#DDA45C]">
            <Building className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Estrutura do Consultório</span>
          </div>
          <h2 className="font-serif text-[1.95rem] sm:text-4xl lg:text-5xl font-medium leading-[1.14] sm:leading-tight text-balance text-[#F5F3EE]">
            Um ambiente planejado para sua tranquilidade.
          </h2>
          <p className="text-[#C2B8AC] text-[15px] sm:text-lg leading-relaxed text-pretty">
            Conheça nossos espaços reais em Uruguaiana: fachada moderna,
            recepção acolhedora, sala de planejamento e ambiente clínico.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-6 auto-rows-[190px] sm:auto-rows-[230px] lg:auto-rows-[255px] gap-3 sm:gap-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={idx * 60}
              className={`h-full ${BENTO_SPANS[idx] ?? 'col-span-1 row-span-1'}`}
            >
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setSelected(item);
                }}
                aria-label={`Ampliar foto: ${item.title}`}
                className="group relative w-full h-full rounded-2xl overflow-hidden bg-[#1D1813] border border-[#8A5A32]/35 hover:border-[#C88A3E]/70 shadow-2xl shadow-black/50 cursor-pointer active:scale-[0.99] transition-[transform,border-color] duration-200 ease-out"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-full object-cover brightness-[0.88] contrast-[1.14] saturate-[0.96] ${
                    IMAGE_FRAMING[item.id] ??
                    'object-center scale-[1.06] motion-safe:group-hover:scale-[1.11]'
                  } transition-transform duration-500 ease-out outline-1 -outline-offset-1 outline-white/10`}
                  loading="lazy"
                />
                {/* Dark charcoal & warm walnut wood lighting overlay */}
                <div
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(166,108,58,0.16)_0%,rgba(22,20,18,0.18)_52%,rgba(12,10,9,0.52)_100%)] transition-opacity duration-300 group-hover:opacity-80"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(12,10,9,0.60)_100%)]"
                  aria-hidden="true"
                />

                <div
                  className="absolute top-3 right-3 sm:top-3.5 sm:right-3.5 p-2 rounded-full bg-[#161412]/80 text-[#F5F3EE] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity border border-[#8A5A32]/40"
                  aria-hidden="true"
                >
                  <Expand className="w-4 h-4" />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Native Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          handleClose();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            handleClose();
          }
        }}
        aria-label={selected?.title ?? 'Ampliação de imagem'}
        className="m-auto w-[min(56rem,calc(100%-1.5rem))] max-h-[90dvh] p-0 bg-transparent border-0 backdrop:bg-black/90 backdrop:backdrop-blur-sm overflow-visible"
      >
        {selected && (
          <div className="relative w-full max-h-[90dvh] flex flex-col bg-[#141414] rounded-2xl overflow-hidden border border-white/15 shadow-2xl text-[#F5F3EE]">
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 min-w-10 min-h-10 inline-flex items-center justify-center rounded-full bg-[#0F0F0F]/85 text-[#F5F3EE] hover:text-[#DDA45C] active:scale-[0.96] border border-white/15 transition-[color,transform] duration-150 ease-out cursor-pointer"
              aria-label="Fechar ampliação"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="max-h-[60dvh] sm:max-h-[72dvh] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-full max-h-[60dvh] sm:max-h-[72dvh] object-contain"
              />
            </div>

            <div className="p-4 sm:p-6 border-t border-white/10 overflow-y-auto overscroll-contain">
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#DDA45C] font-semibold">
                {selected.category}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#F5F3EE] mt-1">
                {selected.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#B5AFA4] mt-1.5 leading-relaxed text-pretty">
                {selected.caption}
              </p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
