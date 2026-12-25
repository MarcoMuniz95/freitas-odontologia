import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Treatments } from './components/Treatments';
import { Differentials } from './components/Differentials';
import { ClinicGallery } from './components/ClinicGallery';
import { BookingCTA } from './components/BookingCTA';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0F0F0F] text-[#F5F3EE] overflow-x-hidden">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#C88A3E] focus:text-[#0F0F0F] focus:font-semibold focus:text-sm focus:shadow-lg"
      >
        Pular para o conteúdo principal
      </a>
      <Header />
      <main id="conteudo-principal" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <About />
        <Treatments />
        <Differentials />
        <ClinicGallery />
        <BookingCTA />
        <LocationContact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
