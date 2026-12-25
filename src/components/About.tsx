import { Award, CheckCircle2, MessageCircle } from 'lucide-react';
import { CLINIC_INFO, CREDENTIALS, getWhatsAppUrl } from '../data/clinicData';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section
      id="sobre"
      className="surface-light py-14 sm:py-20 lg:py-28 bg-[#F5F3EE] text-[#141414] relative overflow-hidden"
    >
      {/* Subtle top border */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Photo */}
          <Reveal className="lg:col-span-5">
            <div className="relative max-w-sm sm:max-w-none mx-auto">
              <div
                className="hidden sm:block absolute -bottom-4 -left-4 w-full h-full rounded-2xl border border-[#C88A3E]/40 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/15 bg-[#171717] aspect-[4/4.6] sm:aspect-[4/5]">
                <img
                  src="/images/dr-andrei-about.jpg"
                  alt="Dr. Andrei L. Freitas no consultório da Freitas Odontologia"
                  className="w-full h-full object-cover object-[center_18%] outline-1 -outline-offset-1 outline-black/10"
                  loading="lazy"
                />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 bg-[#141414]/90 backdrop-blur-md text-[#F5F3EE] rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 border border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#DDA45C] font-medium">
                      Atendimento Humanizado
                    </p>
                    <p className="text-xs sm:text-sm font-medium mt-0.5">
                      {CLINIC_INFO.dentistName} · {CLINIC_INFO.cro}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Content */}
          <Reveal delayMs={120} className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#87561A]">
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Sobre o Profissional</span>
            </div>

            <h2 className="font-serif text-[1.95rem] sm:text-4xl lg:text-5xl font-medium leading-[1.14] sm:leading-[1.12] text-[#141414] text-balance">
              Conheça o profissional por trás do seu sorriso.
            </h2>

            <div className="space-y-3.5 sm:space-y-4 text-[#3A3834] text-[15px] sm:text-lg leading-relaxed text-pretty">
              <p>
                À frente da <strong>Freitas Odontologia</strong>, o{' '}
                <strong>{CLINIC_INFO.dentistName}</strong> ({CLINIC_INFO.cro})
                dedica-se a oferecer uma odontologia pautada pela técnica,
                transparência e pelo acolhimento genuíno a cada paciente.
              </p>
              <p>
                Sua filosofia de atendimento parte de um princípio simples:
                ouvir sem pressa, explicar cada etapa com clareza e proporcionar
                uma experiência tranquila — inclusive para pessoas que já tiveram
                receio ou experiências difíceis em consultórios odontológicos.
              </p>
            </div>

            {/* Verified Credentials Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1 sm:pt-2">
              {CREDENTIALS.map((cred) => (
                <div
                  key={cred.title}
                  className="p-3.5 sm:p-4 rounded-xl bg-white border border-[#E2DDD3] shadow-sm flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#87561A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#141414]">
                      {cred.title}
                    </h3>
                    <p className="text-xs text-[#59554E] mt-0.5">
                      {cred.institution}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href={getWhatsAppUrl(
                  'Olá! Gostaria de agendar uma consulta com o Dr. Andrei L. Freitas.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#141414] hover:bg-[#C88A3E] active:scale-[0.96] text-[#F5F3EE] hover:text-[#0F0F0F] font-semibold text-sm transition-[background-color,color,transform] duration-150 ease-out shadow-lg shadow-black/10"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Conversar com o consultório</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
