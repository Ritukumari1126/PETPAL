import { Navbar } from "@/components/Navbar";
import { BottomNav } from "@/components/BottomNav";
import { HeroSection } from "@/components/HeroSection";
import { PetGallery } from "@/components/PetGallery";
import { ServicesSection } from "@/components/ServicesSection";
import { DietSection } from "@/components/DietSection";
import { ConsultantSection } from "@/components/ConsultantSection";
import { GPSTracker } from "@/components/GPSTracker";
import { ChatSection } from "@/components/ChatSection";
import { AIChatbot } from "@/components/AIChatbot";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PetGallery />
      <ServicesSection />
      <DietSection />
      <GPSTracker />
      <ConsultantSection />
      <ChatSection />
      <Footer />
      <AIChatbot />
      <BottomNav />
    </div>
  );
};

export default Index;
