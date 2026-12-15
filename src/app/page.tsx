import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AquaticBackdrop } from "@/components/three/AquaticBackdrop";
import { HeroSection } from "@/components/sections/HeroSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { CollectionSection } from "@/components/sections/CollectionSection";
import { FarmSection } from "@/components/sections/FarmSection";
import { CommunitySection } from "@/components/sections/CommunitySection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#090D10] text-[#F3F5F3]">
      <AquaticBackdrop />
      <Navbar />
      <main>
        <HeroSection />
        <JourneySection />
        <CollectionSection />
        <FarmSection />
        <CommunitySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
