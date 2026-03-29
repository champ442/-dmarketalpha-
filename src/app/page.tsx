import HeroSection from "@/components/HeroSection";
import TickerBar from "@/components/TickerBar";
import TestimonialsSection from "@/components/TestimonialsSection";
import FooterSection from "@/components/FooterSection";
import TelegramWidget from "@/components/TelegramWidget";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <TickerBar />
      <TestimonialsSection />
      <FooterSection />
      <TelegramWidget />
    </div>
  );
}
