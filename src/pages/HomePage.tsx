import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import VslHeroSection from "@/components/sections/nehaj/VslHeroSection";
import SoundFamiliarSection from "@/components/sections/nehaj/SoundFamiliarSection";
import AboutSection from "@/components/sections/nehaj/AboutSection";
import ServicesSection from "@/components/sections/nehaj/ServicesSection";
import PromiseSection from "@/components/sections/nehaj/PromiseSection";
import FeasibilityBookingSection from "@/components/sections/nehaj/FeasibilityBookingSection";
import FaqSection from "@/components/sections/nehaj/FaqSection";

export default function HomePage() {
  return (
    <>
      <SectionErrorBoundary name="vsl-hero">
        <VslHeroSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="sound-familiar">
        <SoundFamiliarSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="about-peter">
        <AboutSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="core-services">
        <ServicesSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="our-promise">
        <PromiseSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="feasibility-booking">
        <FeasibilityBookingSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="faq">
        <FaqSection />
      </SectionErrorBoundary>
    </>
  );
}
