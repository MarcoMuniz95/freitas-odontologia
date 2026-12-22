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
      <Header />
      <main className="flex-1">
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
