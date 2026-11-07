import AboutTestimonial from '@/components/sections/about/AboutTestimonial';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesRevealCards from '@/components/sections/features/FeaturesRevealCards';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroOverlayMarquee from '@/components/sections/hero/HeroOverlayMarquee';
import TestimonialMarqueeOverlayCards from '@/components/sections/testimonial/TestimonialMarqueeOverlayCards';
import { LayoutDashboard, Leaf, Wrench } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroOverlayMarquee
      tag="Crafting Exceptional Spaces"
      title="Your Vision, Perfectly Renovated"
      description="We specialize in premium home renovations that blend artisanal craftsmanship with modern design principles."
      primaryButton={{
        text: "Start Your Project",
        href: "#contact",
      }}
      secondaryButton={{
        text: "View Projects",
        href: "#projects",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/woman-doing-daily-activities-minimal-decorated-room_23-2150407613.jpg"
      textAnimation="slide-up"
      items={[
        {
          text: "Artisanal Craftsmanship",
          icon: Wrench,
        },
        {
          text: "Modern Design",
          icon: LayoutDashboard,
        },
        {
          text: "Sustainable Materials",
          icon: Leaf,
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTestimonial
      tag="Our Commitment"
      quote="Renovating a home isn't just about changing physical spaces; it's about elevating your quality of life. We take pride in the meticulous details that turn houses into true homes."
      author="Mark Henderson"
      role="Founder & Master Craftsman"
      imageSrc="http://img.b2bpic.net/free-photo/cheerful-latin-architect-smiling-while-looking-online-information-laptop-working-construction-plans_662251-552.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="projects" data-section="projects">
    <SectionErrorBoundary name="projects">
          <FeaturesRevealCardsBento
      tag="Recent Renovations"
      title="Our Work Speaks Volumes"
      description="Explore our portfolio of high-end home remodels across various disciplines."
      items={[
        {
          title: "Modern Kitchens",
          description: "Seamless functionality meets high-end aesthetics.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/mid-century-interior-design_23-2151902096.jpg",
        },
        {
          title: "Spa Bathrooms",
          description: "Transforming routines into restorative escapes.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-minimalist-bathroom-with-bathtub-shower_23-2151995358.jpg",
        },
        {
          title: "Living Spaces",
          description: "Comfort and style for every occasion.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-interior-design-interior_23-2151929571.jpg",
        },
        {
          title: "Exterior Facades",
          description: "Curb appeal that defines your home.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-shot-fabulous-autumn-scene_181624-47738.jpg",
        },
        {
          title: "Home Offices",
          description: "Optimized workspaces for modern living.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/photorealistic-wooden-house-interior-with-timber-decor-furnishings_23-2151263504.jpg",
        },
        {
          title: "Master Bedrooms",
          description: "Retreats designed for ultimate comfort.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/bedroom-with-bed-chair-front-sliding-glass-door_1340-25294.jpg",
        },
        {
          title: "Dining Areas",
          description: "Entertaining, redefined and reimagined.",
          href: "#contact",
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-dining-room-interior-with-modern-furniture_23-2151978966.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="process" data-section="process">
    <SectionErrorBoundary name="process">
          <FeaturesRevealCards
      tag="Our Workflow"
      title="The Path to Your Dream Home"
      description="Our proven renovation methodology ensures quality, transparency, and timely delivery."
      items={[
        {
          title: "Consultation",
          description: "Detailed discussion to understand your needs and aspirations.",
          imageSrc: "http://img.b2bpic.net/free-photo/tall-copper-tap-modern-kitchen-elegant-plumbing-fixtures-minimalist-interior_169016-72605.jpg",
        },
        {
          title: "Design",
          description: "Comprehensive planning and 3D visualization.",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-bathroom-with-small-space-contemporary-decor_23-2150836589.jpg",
        },
        {
          title: "Execution",
          description: "Expert craftsmen bringing designs to life.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-couple-enjoying-each-other_23-2147805555.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeOverlayCards
      tag="Client Stories"
      title="Trusted by Homeowners"
      description="Real feedback from those who have trusted us with their living spaces."
      testimonials={[
        {
          name: "Sarah Miller",
          role: "Architect",
          company: "HomeOwner",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/image-modern-brunette-girl-sits-kitchen-floor-listens-music-wireless-headphones-holding_1258-201275.jpg",
        },
        {
          name: "David Thompson",
          role: "Finance",
          company: "HomeOwner",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-freelance-wrapped-up-work_1098-15109.jpg",
        },
        {
          name: "Emily Carter",
          role: "Creative",
          company: "HomeOwner",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/scenery-designers-work_23-2149741777.jpg",
        },
        {
          name: "James Wilson",
          role: "Engineer",
          company: "HomeOwner",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-lovely-woman-home_329181-4271.jpg",
        },
        {
          name: "Laura Jenkins",
          role: "Teacher",
          company: "HomeOwner",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-cute-asian-woman-barista-cafe-staff-standing-near-counter-with-coffee-machine-wearing-ap_1258-138270.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTwoColumn
      tag="Your Questions"
      title="Renovation Insights"
      description="Common questions answered to make your experience smoother."
      items={[
        {
          question: "What is the typical timeline?",
          answer: "Timelines vary depending on project complexity; we provide detailed schedules before beginning.",
        },
        {
          question: "Do you handle permits?",
          answer: "Yes, we manage all necessary permit applications and inspections.",
        },
        {
          question: "Can I stay in the home?",
          answer: "Depending on the scope, we can often phase work to minimize impact on your daily life.",
        },
        {
          question: "Are your estimates free?",
          answer: "Initial site visits and preliminary project estimates are complimentary.",
        },
        {
          question: "What is the payment process?",
          answer: "We utilize a transparent milestone-based payment schedule.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Ready to Start?"
      text="Let's turn your vision into reality. Reach out for a consultation."
      primaryButton={{
        text: "Contact Us",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Schedule Visit",
        href: "#contact",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
