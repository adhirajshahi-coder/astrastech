import { HeroSection } from "@/components/HeroSection";
import { WorkShowcase } from "@/components/WorkShowcase";
import { ServicesSection } from "@/components/ServicesSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WorkShowcase />
      <ServicesSection />
      <ContactSection />
    </>
  );
}
