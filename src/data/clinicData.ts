export interface Treatment {
  id: string;
  name: string;
  tag: string;
  description: string;
  image: string;
  whatsappMessage: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
}

export interface Review {
  author: string;
  text: string;
  timeAgo: string;
}

export const CLINIC_INFO = {
  brandName: 'Freitas Odontologia',
  dentistName: 'Dr. Andrei L. Freitas',
  cro: 'CRO 29.293',
  epao: 'EPAO 3973',
  tagline: 'Odontologia estética e especializada',
  motto: 'Mais que uma consulta, uma experiência.',
  phoneDisplay: '(55) 99607-1019',
  whatsappNumber: '5555996071019',
  instagramHandle: '@freitas_odonto',
  instagramUrl: 'https://www.instagram.com/freitas_odonto/',
  addressLine: 'R. Pinheiro Machado, 2330',
  neighborhoodCity: 'Rio Branco, Uruguaiana - RS',
  zipCode: '97504-074',
  fullAddress: 'R. Pinheiro Machado, 2330 - Rio Branco, Uruguaiana - RS, 97504-074',
  googleMapsShareUrl: 'https://share.google/OZnrLYP0IBN7u2tn8',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=R.+Pinheiro+Machado,+2330+-+Rio+Branco,+Uruguaiana+-+RS,+97504-074',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=R.+Pinheiro+Machado,+2330,+Uruguaiana+-+RS,+97504-074&output=embed',
  googleRating: '5,0',
  googleReviewsCount: 14,
  hours: [
    { label: 'Segunda a Sexta', value: '09:00–13:00 | 15:00–22:00' },
    { label: 'Sábado e Domingo', value: 'Atendimento 24 horas' },
  ],
  accessibility: 'Entrada e estacionamento com acessibilidade para cadeirantes',
  payments: 'Cartão de crédito, débito e pagamentos por aproximação (NFC)',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Olá! Gostaria de agendar uma avaliação na Freitas Odontologia.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${text}`;
}

export const CREDENTIALS = [
  {
    title: 'Cirurgião-Dentista',
    institution: 'Formação em Odontologia — IMED',
  },
  {
    title: 'Especialista em Endodontia',
    institution: 'IOA Passo Fundo',
  },
  {
    title: 'Atualização em Endodontia',
    institution: 'IMED',
  },
  {
    title: 'Registro Profissional',
    institution: 'CRO-RS 29.293 · EPAO 3973',
  },
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'avaliacao',
    name: 'Avaliação Odontológica',
    tag: 'Diagnóstico',
    description:
      'Exame clínico detalhado e planejamento individualizado para compreender suas necessidades e definir o melhor caminho para a saúde do seu sorriso.',
    image: '/images/dr-andrei-office.jpg',
    whatsappMessage:
      'Olá! Gostaria de agendar uma Avaliação Odontológica na Freitas Odontologia.',
  },
  {
    id: 'limpeza',
    name: 'Limpeza e Prevenção',
    tag: 'Prevenção',
    description:
      'Profilaxia completa e cuidados preventivos para manter gengivas saudáveis, prevenir cáries e preservar o equilíbrio da saúde bucal.',
    image: '/images/atendimento-paciente.jpg',
    whatsappMessage:
      'Olá! Gostaria de informações sobre Limpeza e Prevenção na Freitas Odontologia.',
  },
  {
    id: 'clareamento',
    name: 'Clareamento Dental',
    tag: 'Estética',
    description:
      'Técnicas seguras e supervisionadas para devolver luminosidade e naturalidade ao sorriso, respeitando a estrutura dental e o conforto do paciente.',
    image: '/images/clareamento.jpg',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre Clareamento Dental na Freitas Odontologia.',
  },
  {
    id: 'restauracoes',
    name: 'Restaurações',
    tag: 'Reabilitação',
    description:
      'Restaurações estéticas e funcionais com resinas de alta qualidade para recuperar dentes comprometidos por cáries ou fraturas com aspecto natural.',
    image: '/images/operatory-chair.jpg',
    whatsappMessage:
      'Olá! Gostaria de informações sobre Restaurações na Freitas Odontologia.',
  },
  {
    id: 'lentes',
    name: 'Lentes de Contato Dental',
    tag: 'Estética Avançada',
    description:
      'Planejamento estético personalizado para harmonizar formato, proporção e cor dos dentes com naturalidade e sofisticação.',
    image: '/images/dr-andrei-olive.jpg',
    whatsappMessage:
      'Olá! Gostaria de informações sobre Lentes de Contato Dental na Freitas Odontologia.',
  },
  {
    id: 'endodontia',
    name: 'Endodontia',
    tag: 'Especialidade',
    description:
      'Tratamento de canal conduzido com precisão, cuidado e foco no alívio da dor e na preservação do dente natural.',
    image: '/images/consultorio-interior.jpg',
    whatsappMessage:
      'Olá! Gostaria de agendar uma avaliação de Endodontia com o Dr. Andrei Freitas.',
  },
];

export const DIFFERENTIALS = [
  {
    title: 'Atendimento Individualizado',
    description:
      'Cada consulta é conduzida com tempo, escuta ativa e respeito à sua história — especialmente para quem sente receio ou ansiedade ao ir ao dentista.',
  },
  {
    title: 'Atenção aos Detalhes',
    description:
      'Do acolhimento na recepção à execução clínica, cada etapa é pensada para oferecer tranquilidade, biossegurança e excelência técnica.',
  },
  {
    title: 'Planejamento Personalizado',
    description:
      'Explicações claras e transparentes sobre cada procedimento, construindo soluções sob medida para a saúde e estética do seu sorriso.',
  },
  {
    title: 'Ambiente Preparado',
    description:
      'Consultório moderno em Uruguaiana, com espaço de espera acolhedor, estacionamento e acesso adaptado para cadeirantes.',
  },
  {
    title: 'Horários Estendidos',
    description:
      'Atendimento durante a semana até as 22h e disponibilidade aos finais de semana para facilitar sua rotina e atender urgências.',
  },
  {
    title: 'Compromisso e Confiança',
    description:
      'Avaliação 5,0 estrelas no Google baseada na satisfação real de pacientes que recomendam o cuidado e a dedicação do Dr. Andrei.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'fachada',
    title: 'Fachada Freitas Odontologia',
    category: 'Exterior',
    image: '/images/facade-maps.jpg',
    caption: 'Identidade marcante e fácil localização na Rua Pinheiro Machado, 2330 — Bairro Rio Branco.',
  },
  {
    id: 'consultorio-escritorio',
    title: 'Sala de Avaliação e Planejamento',
    category: 'Consultório',
    image: '/images/dr-andrei-office.jpg',
    caption: 'Espaço reservado para conversar com calma, esclarecer dúvidas e planejar cada etapa do tratamento.',
  },
  {
    id: 'lounge',
    title: 'Recepção e Espaço Café',
    category: 'Recepção',
    image: '/images/waiting-lounge.jpg',
    caption: 'Ambiente aconchegante com iluminação natural e espaço café para tornar sua espera mais leve.',
  },
  {
    id: 'atendimento',
    title: 'Sala Clínica de Atendimento',
    category: 'Estrutura',
    image: '/images/operatory-chair.jpg',
    caption: 'Ambiente clínico equipado e organizado para oferecer conforto, higiene rigorosa e segurança.',
  },
  {
    id: 'detalhes',
    title: 'Biossegurança e Rigor Técnico',
    category: 'Detalhes',
    image: '/images/consultorio-interior.jpg',
    caption: 'Cuidado em cada detalhe e materiais selecionados para um atendimento de alto padrão.',
  },
  {
    id: 'iluminacao-noturna',
    title: 'Atendimento em Horário Estendido',
    category: 'Fachada',
    image: '/images/facade-insta.jpg',
    caption: 'Consultório preparado para receber você também no período noturno, até as 22h.',
  },
];

export const REVIEWS: Review[] = [
  {
    author: 'Giovani Moreira',
    text: 'O cara que me fez perder o medo de dentista. Atendimento impecável, cuidadoso, humano, responsável, higiênico e acima de tudo compreensível. Super indico!',
    timeAgo: 'Google Maps',
  },
  {
    author: 'Carla Fernandes',
    text: 'Ambiente impecável, atendimento incrível e profissionais de outro nível! Recomendo muito!',
    timeAgo: 'Google Maps',
  },
  {
    author: 'Rafael Cardoso',
    text: 'Melhor atendimento da região! Simplesmente o profissional mais bem capacitado de toda a fronteira!',
    timeAgo: 'Google Maps',
  },
  {
    author: 'Erick Guimarães',
    text: 'Atendimento excelente, muito profissional e atencioso!',
    timeAgo: 'Google Maps',
  },
];
