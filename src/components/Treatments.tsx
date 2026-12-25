import { Sparkles, ArrowUpRight } from 'lucide-react';
import { TREATMENTS, getWhatsAppUrl } from '../data/clinicData';
import { Reveal } from './Reveal';

export function Treatments() {
  return (
    <section
      id="tratamentos"
      className="py-14 sm:py-20 lg:py-28 bg-[#0F0F0F] text-[#F5F3EE] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-9 sm:mb-14 space-y-3.5 sm:space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#DDA45C]">
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Tratamentos Odontológicos</span>
          </div>
          <h2 className="font-serif text-[1.95rem] sm:text-4xl lg:text-5xl font-medium leading-[1.14] sm:leading-tight text-balance">
            Cuidado completo da prevenção à estética do sorriso.
          </h2>
          <p className="text-[#B5AFA4] text-[15px] sm:text-lg leading-relaxed text-pretty">
            Cada procedimento é planejado de forma individualizada, respeitando a
            saúde bucal, a naturalidade e o conforto do paciente.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {TREATMENTS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <article className="group h-full flex flex-col rounded-2xl bg-[#171717] border border-white/10 hover:border-[#C88A3E]/50 overflow-hidden transition-[border-color,transform] duration-200 ease-out motion-safe:hover:-translate-y-1 shadow-xl shadow-black/30">
                <div className="relative h-48 sm:h-52 overflow-hidden bg-[#111]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center motion-safe:group-hover:scale-105 transition-transform duration-500 ease-out outline-1 -outline-offset-1 outline-white/10"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-black/20" />
                  <span className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 px-3 py-1 rounded-full bg-[#0F0F0F]/85 backdrop-blur-md border border-[#C88A3E]/40 text-[#DDA45C] text-[11px] font-semibold uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 sm:space-y-5">
                  <div>
                    <h3 className="font-serif text-[1.4rem] sm:text-2xl font-medium text-[#F5F3EE] group-hover:text-[#DDA45C] transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-2 sm:mt-2.5 text-sm text-[#B5AFA4] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3.5 sm:pt-4 border-t border-white/10">
                    <a
                      href={getWhatsAppUrl(item.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Solicitar informações pelo WhatsApp sobre ${item.name}`}
                      className="inline-flex items-center justify-between w-full py-1.5 sm:py-0 text-sm font-semibold text-[#DDA45C] hover:text-[#F5F3EE] transition-colors rounded"
                    >
                      <span>Solicitar informações pelo WhatsApp</span>
                      <ArrowUpRight
                        className="w-4 h-4 shrink-0 ml-2 transition-transform duration-150 ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
