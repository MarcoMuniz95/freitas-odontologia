import { ArrowRight, Star, ShieldCheck, MapPin } from 'lucide-react';
import { CLINIC_INFO, getWhatsAppUrl } from '../data/clinicData';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[auto] sm:min-h-[92vh] lg:min-h-screen flex items-center pt-22 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20 overflow-hidden bg-[#0F0F0F]"
    >
      {/* Subtle architectural background accents */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-[#C88A3E]/10 blur-[130px]" />
        <div className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-[#2D382C]/25 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(200,138,62,0.06),transparent_45%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-7">
            <div className="animate-fade-up inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-3.5 py-1.5 rounded-full border border-[#C88A3E]/35 bg-[#1A1712]/80 text-[#DDA45C] text-[11px] sm:text-xs font-medium tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C88A3E] shrink-0" />
              <span>{CLINIC_INFO.dentistName} · {CLINIC_INFO.cro}</span>
            </div>

            <h1 className="animate-fade-up-delay-1 font-serif text-[2.15rem] sm:text-5xl lg:text-[3.75rem] font-medium leading-[1.12] sm:leading-[1.08] tracking-tight text-[#F5F3EE] text-balance">
              Seu sorriso merece{' '}
              <span className="text-[#DDA45C] italic font-normal">cuidado</span> e{' '}
              atenção especializada.
            </h1>

            <p className="animate-fade-up-delay-2 text-[15px] sm:text-lg text-[#C9C3B8] max-w-xl leading-relaxed text-pretty">
              Odontologia com compromisso, cuidado e dedicação à saúde e à estética
              do seu sorriso. Atendimento humanizado e estrutura moderna em
              Uruguaiana.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-[#C88A3E] hover:bg-[#DDA45C] active:scale-[0.96] text-[#0F0F0F] font-semibold text-sm sm:text-base transition-[background-color,box-shadow,transform] duration-150 ease-out shadow-xl shadow-[#C88A3E]/20 hover:shadow-[#C88A3E]/35 motion-safe:hover:-translate-y-0.5"
              >
                <span>Agendar minha consulta</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#sobre"
                className="min-h-12 inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full border border-white/20 hover:border-[#C88A3E]/70 bg-white/[0.03] hover:bg-white/[0.06] active:scale-[0.96] text-[#F5F3EE] font-medium text-sm sm:text-base transition-[background-color,border-color,transform] duration-150 ease-out"
              >
                <span>Conheça o profissional</span>
              </a>
            </div>

            {/* Trust Strip */}
            <div className="animate-fade-up-delay-3 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 max-w-xl">
              <div className="flex items-center gap-3 sm:gap-2.5">
                <div className="p-2 rounded-lg bg-[#1A1A1A] border border-white/10 text-[#C88A3E] shrink-0">
                  <Star className="w-4 h-4 fill-[#C88A3E]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F5F3EE] tabular-nums">
                    {CLINIC_INFO.googleRating} no Google
                  </p>
                  <p className="text-xs text-[#9E988E] tabular-nums">
                    {CLINIC_INFO.googleReviewsCount} avaliações 5 estrelas
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-2.5">
                <div className="p-2 rounded-lg bg-[#1A1A1A] border border-white/10 text-[#C88A3E] shrink-0">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F5F3EE]">Endodontia</p>
                  <p className="text-xs text-[#9E988E]">Estética &amp; Prevenção</p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-2.5">
                <div className="p-2 rounded-lg bg-[#1A1A1A] border border-white/10 text-[#C88A3E] shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#F5F3EE]">Uruguaiana — RS</p>
                  <p className="text-xs text-[#9E988E]">Bairro Rio Branco</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Portrait */}
          <div className="lg:col-span-5 animate-fade-up-delay-2">
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none px-1.5 sm:px-0">
              {/* Geometric frame accent */}
              <div
                className="absolute inset-0 sm:-inset-3 rounded-2xl border border-[#C88A3E]/30 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative rounded-2xl overflow-hidden bg-[#171717] border border-white/10 shadow-2xl shadow-black/70 aspect-[4/4.6] sm:aspect-[4/5]">
                <img
                  src="/images/dr-andrei-hero.jpg"
                  alt="Dr. Andrei L. Freitas — Cirurgião-Dentista da Freitas Odontologia em Uruguaiana"
                  className="w-full h-full object-cover object-[center_20%] outline-1 -outline-offset-1 outline-white/10"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/75 to-transparent p-5 sm:p-6 pt-14 sm:pt-16">
                  <p className="font-serif text-xl sm:text-2xl font-medium text-[#F5F3EE]">
                    {CLINIC_INFO.dentistName}
                  </p>
                  <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#DDA45C] mt-1">
                    {CLINIC_INFO.cro} · {CLINIC_INFO.epao}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
