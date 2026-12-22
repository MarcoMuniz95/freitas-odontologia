import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Send,
  Accessibility,
  CreditCard,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { CLINIC_INFO, getWhatsAppUrl } from '../data/clinicData';
import { Reveal } from './Reveal';

interface FormErrors {
  name?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const SUBJECT_OPTIONS = [
  'Avaliação Odontológica',
  'Limpeza e Prevenção',
  'Clareamento Dental',
  'Restaurações / Estética',
  'Endodontia (Canal)',
  'Outro assunto',
];

function formatPhoneBR(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function LocationContact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Informe seu nome completo.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      next.phone = 'Informe um telefone/WhatsApp válido com DDD.';
    }
    if (!subject.trim()) {
      next.subject = 'Selecione um assunto.';
    }
    if (message.trim().length < 5) {
      next.message = 'Escreva uma breve mensagem (mínimo 5 caracteres).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);

    const whatsappText = [
      `Olá! Meu nome é *${name.trim()}*.`,
      `Telefone: ${phone.trim()}`,
      `Assunto: *${subject}*`,
      `Mensagem: ${message.trim()}`,
    ].join('\n');

    window.open(getWhatsAppUrl(whatsappText), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contato"
      className="py-14 sm:py-20 lg:py-28 bg-[#141414] text-[#F5F3EE] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-9 sm:mb-14 space-y-3.5 sm:space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#DDA45C]">
            Localização &amp; Contato
          </p>
          <h2 className="font-serif text-[1.95rem] sm:text-4xl lg:text-5xl font-medium leading-[1.14] sm:leading-tight">
            Visite nosso consultório em Uruguaiana.
          </h2>
          <p className="text-[#B5AFA4] text-[15px] sm:text-lg leading-relaxed">
            Estamos no Bairro Rio Branco, com fácil acesso e estrutura preparada
            para receber você.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10">
          {/* Left: Info + Map */}
          <Reveal className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="p-5 sm:p-7 rounded-2xl bg-[#1A1A1A] border border-white/10 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C88A3E] shrink-0 mt-1" />
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#DDA45C]">
                    Endereço
                  </h3>
                  <p className="text-base text-[#F5F3EE] mt-1">
                    {CLINIC_INFO.addressLine}
                  </p>
                  <p className="text-sm text-[#B5AFA4]">
                    {CLINIC_INFO.neighborhoodCity} · CEP {CLINIC_INFO.zipCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#C88A3E] shrink-0 mt-1" />
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#DDA45C]">
                    Telefone / WhatsApp
                  </h3>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-[#F5F3EE] hover:text-[#DDA45C] transition-colors mt-1 py-0.5 inline-block"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#C88A3E] shrink-0 mt-1" />
                <div>
                  <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#DDA45C]">
                    Horário de Atendimento
                  </h3>
                  <ul className="mt-1.5 space-y-2 sm:space-y-1 text-sm text-[#D6D1C7]">
                    {CLINIC_INFO.hours.map((h) => (
                      <li key={h.label} className="flex flex-col sm:block">
                        <span className="font-medium text-[#F5F3EE]">
                          {h.label}:
                        </span>{' '}
                        <span className="text-[#B5AFA4] sm:text-[#D6D1C7]">{h.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#B5AFA4]">
                <div className="flex items-start gap-2">
                  <Accessibility className="w-4 h-4 text-[#C88A3E] shrink-0 mt-0.5" />
                  <span>{CLINIC_INFO.accessibility}</span>
                </div>
                <div className="flex items-start gap-2">
                  <CreditCard className="w-4 h-4 text-[#C88A3E] shrink-0 mt-0.5" />
                  <span>{CLINIC_INFO.payments}</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={CLINIC_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#C88A3E]/60 hover:bg-[#C88A3E] text-[#DDA45C] hover:text-[#0F0F0F] font-semibold text-sm transition-all duration-300"
                >
                  <Navigation className="w-4 h-4 shrink-0" />
                  <span>Traçar rota no Google Maps</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#1A1A1A] h-56 sm:h-72 shadow-xl shadow-black/30">
              <iframe
                title="Localização Freitas Odontologia no Google Maps"
                src={CLINIC_INFO.googleMapsEmbedUrl}
                className="w-full h-full border-0 grayscale-[25%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          {/* Right: Validated Contact Form -> WhatsApp */}
          <Reveal delayMs={120} className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="h-full p-5 sm:p-8 rounded-2xl bg-[#1A1A1A] border border-white/10 flex flex-col justify-between space-y-5 sm:space-y-6"
            >
              <div className="space-y-1.5 sm:space-y-2">
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#F5F3EE]">
                  Envie uma mensagem
                </h3>
                <p className="text-sm text-[#B5AFA4] leading-relaxed">
                  Preencha os dados abaixo e encaminhe sua solicitação
                  diretamente para o WhatsApp do consultório.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#D6D1C7] mb-1.5"
                  >
                    Nome completo
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full min-h-12 px-4 py-3 rounded-xl bg-[#111111] border border-white/15 focus:border-[#C88A3E] focus:outline-none text-base sm:text-sm text-[#F5F3EE] placeholder:text-[#6E6A63]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-amber-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#D6D1C7] mb-1.5"
                  >
                    Telefone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
                    placeholder="(55) 99999-9999"
                    className="w-full min-h-12 px-4 py-3 rounded-xl bg-[#111111] border border-white/15 focus:border-[#C88A3E] focus:outline-none text-base sm:text-sm text-[#F5F3EE] placeholder:text-[#6E6A63]"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-amber-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#D6D1C7] mb-1.5"
                  >
                    Assunto
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full min-h-12 px-4 py-3 rounded-xl bg-[#111111] border border-white/15 focus:border-[#C88A3E] focus:outline-none text-base sm:text-sm text-[#F5F3EE]"
                  >
                    {SUBJECT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-amber-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#D6D1C7] mb-1.5"
                  >
                    Mensagem
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Conte brevemente como podemos ajudar..."
                    className="w-full px-4 py-3 rounded-xl bg-[#111111] border border-white/15 focus:border-[#C88A3E] focus:outline-none text-base sm:text-sm text-[#F5F3EE] placeholder:text-[#6E6A63] resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-amber-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {submitted && (
                <div className="p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-emerald-200 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>
                    Solicitação validada! Abrindo o WhatsApp para enviar sua
                    mensagem.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full min-h-12 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 sm:py-4 rounded-full bg-[#C88A3E] hover:bg-[#DDA45C] text-[#0F0F0F] font-semibold text-sm sm:text-base transition-all duration-300 shadow-lg shadow-[#C88A3E]/20 cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>Encaminhar para o WhatsApp</span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
