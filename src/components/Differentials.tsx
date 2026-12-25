import {
  UserCheck,
  Search,
  ClipboardList,
  Building2,
  Clock,
  ShieldCheck,
  Star,
  Quote,
} from 'lucide-react';
import { CLINIC_INFO, DIFFERENTIALS, REVIEWS } from '../data/clinicData';
import { Reveal } from './Reveal';

const ICONS = [UserCheck, Search, ClipboardList, Building2, Clock, ShieldCheck];

export function Differentials() {
  return (
    <section
      id="diferenciais"
      className="py-14 sm:py-20 lg:py-28 bg-[#141414] text-[#F5F3EE] border-y border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-left sm:text-center max-w-2xl mx-auto mb-9 sm:mb-14 space-y-3.5 sm:space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#DDA45C]">
            Por que escolher a Freitas Odontologia
          </p>
          <h2 className="font-serif text-[1.95rem] sm:text-4xl lg:text-5xl font-medium leading-[1.14] sm:leading-tight text-balance">
            Mais que uma consulta, uma experiência.
          </h2>
          <p className="text-[#B5AFA4] text-[15px] sm:text-lg leading-relaxed text-pretty">
            Atendimento pensado nos mínimos detalhes para que você se sinta
            seguro, bem informado e acolhido em cada visita.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <Reveal key={item.title} delayMs={idx * 60}>
                <div className="h-full p-5 sm:p-7 rounded-2xl bg-[#1A1A1A] border border-white/8 hover:border-[#C88A3E]/45 transition-colors">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#C88A3E]/12 border border-[#C88A3E]/30 flex items-center justify-center text-[#DDA45C] mb-4 sm:mb-5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#F5F3EE]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-sm text-[#B5AFA4] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Verified Google Reviews Strip */}
        <Reveal className="mt-12 pt-10 sm:mt-16 sm:pt-14 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 text-[#DDA45C] text-xs sm:text-sm font-semibold">
                <div className="flex items-center gap-0.5 shrink-0" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#C88A3E] text-[#C88A3E]"
                    />
                  ))}
                </div>
                <span className="tabular-nums">
                  {CLINIC_INFO.googleRating} de 5,0 ({CLINIC_INFO.googleReviewsCount} avaliações no Google)
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-medium mt-2">
                O que dizem os pacientes
              </h3>
            </div>

            <a
              href={CLINIC_INFO.googleMapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center py-1 text-sm font-medium text-[#DDA45C] hover:underline"
            >
              Ver avaliações no Google Maps →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {REVIEWS.map((review) => (
              <blockquote
                key={review.author}
                className="p-5 rounded-xl bg-[#181818] border border-white/8 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <Quote className="w-5 h-5 text-[#C88A3E]/60" aria-hidden="true" />
                  <p className="text-sm text-[#D6D1C7] leading-relaxed">
                    “{review.text}”
                  </p>
                </div>
                <footer className="pt-3 border-t border-white/8 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#F5F3EE]">
                    {review.author}
                  </span>
                  <span className="text-[#9E988E]">{review.timeAgo}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
