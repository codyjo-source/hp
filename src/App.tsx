import { useState } from 'react';
import { CenterGuideSection } from './components/CenterGuideSection';
import { Footer } from './components/Footer';
import { GreetingSection } from './components/GreetingSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InquiryModal } from './components/InquiryModal';
import { LocationSection } from './components/LocationSection';
import { ProgramsSection } from './components/ProgramsSection';

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Header onOpenInquiry={() => setInquiryOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenInquiry={() => setInquiryOpen(true)} />
        <CenterGuideSection />
        <GreetingSection />
        <ProgramsSection />
        <LocationSection />
      </main>

      <Footer />

      <InquiryModal isOpen={inquiryOpen} onClose={() => setInquiryOpen(false)} />
    </div>
  );
}
