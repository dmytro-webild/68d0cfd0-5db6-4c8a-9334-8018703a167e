import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import VslHeroSection from "@/components/sections/nehaj/VslHeroSection";
import SoundFamiliarSection from "@/components/sections/nehaj/SoundFamiliarSection";
import ReframeSection from "@/components/sections/nehaj/ReframeSection";
import WhySidewaysSection from "@/components/sections/nehaj/WhySidewaysSection";
import ProcessSection from "@/components/sections/nehaj/ProcessSection";
import OneProjectSection from "@/components/sections/nehaj/OneProjectSection";
import AboutSection from "@/components/sections/nehaj/AboutSection";
import WhatWeBuildSection from "@/components/sections/nehaj/WhatWeBuildSection";
import OurWorkSection from "@/components/sections/nehaj/OurWorkSection";
import WhatItCostsSection from "@/components/sections/nehaj/WhatItCostsSection";
import LivingThroughItSection from "@/components/sections/nehaj/LivingThroughItSection";
import HowYoureProtectedSection from "@/components/sections/nehaj/HowYoureProtectedSection";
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

      <SectionErrorBoundary name="reframe">
        <ReframeSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="why-sideways">
        <WhySidewaysSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="process">
        <ProcessSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="one-project">
        <OneProjectSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="about-peter">
        <AboutSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="what-we-build">
        <WhatWeBuildSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="our-work">
        <OurWorkSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="what-it-costs">
        <WhatItCostsSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="living-through-it">
        <LivingThroughItSection />
      </SectionErrorBoundary>

      <SectionErrorBoundary name="how-youre-protected">
        <HowYoureProtectedSection />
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
