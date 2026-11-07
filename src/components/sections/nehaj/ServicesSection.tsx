import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ImageUploadSlot from "./ImageUploadSlot";
import { Wrench, Home, Layout, Sparkles, Layers } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      id: "basements",
      title: "Basement Development & Refresh",
      description: "Complete basement developments and refreshes. Framing, insulation, drywalling, subflooring, trim, and doors built from the ground up.",
      uploadSlot: "[UPLOAD: real project photo – basement development, Cochrane]",
      icon: Home,
    },
    {
      id: "garages",
      title: "Garage Transformation",
      description: "Turn your garage into a clean, functional workspace or garage storage area. Insulated walls, framing, sturdy shelving, and trim.",
      uploadSlot: "[UPLOAD: real project photo – garage transformation, Calgary]",
      icon: Layout,
    },
    {
      id: "trim",
      title: "Trim & Finish Carpentry",
      description: "Custom trim installation, baseboards, door casings, window framing, wainscoting, interior doors, and clean carpenter finishing.",
      uploadSlot: "[UPLOAD: real project photo – trim and finish carpentry]",
      icon: Wrench,
    },
    {
      id: "flooring",
      title: "Flooring & Interior Refresh",
      description: "Hardwood, luxury vinyl plank, laminate installation, subfloor prep, and clean interior room updates.",
      uploadSlot: "[UPLOAD: real project photo – flooring and interior refresh]",
      icon: Layers,
    },
    {
      id: "kitchen-bath",
      title: "Bathroom & Kitchen Refresh",
      description: "Cabinetry installation, vanity placement, trim work, backsplash framing, and clean fixture updates.",
      uploadSlot: "[UPLOAD: real project photo – bathroom and kitchen refresh]",
      icon: Sparkles,
    },
  ];

  return (
    <section id="services" data-section="services" className="py-20 border-t border-accent/15">
      <div className="w-content-width mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal variant="slide-up">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent/15 text-accent rounded-full inline-block mb-4">
              Core Renovation Services
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              What renovation work do you need done in your home?
            </h2>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed">
              We specialize in five core renovation areas for homeowners in Cochrane and Calgary.
              Every service is completed by lead carpenter Peter Nehaj with fixed upfront pricing.
            </p>
          </ScrollReveal>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <ScrollReveal variant="slide-up" delay={index * 0.1} key={service.id}>
                <div className="card h-full p-6 rounded-2xl border border-accent/20 flex flex-col justify-between hover:border-accent/40 transition-colors">
                  <div>
                    {/* Upload Slot Frame */}
                    <div className="mb-6">
                      <ImageUploadSlot label={service.uploadSlot} aspectRatio="aspect-[16/10]" />
                    </div>

                    {/* Title & Icon */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="size-9 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-xl font-serif font-bold text-foreground">
                        {service.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-foreground/80 leading-relaxed mb-6 font-sans">
                      {service.description}
                    </p>
                  </div>

                  {/* Card Footer CTA */}
                  <div className="pt-4 border-t border-accent/10 flex items-center justify-between">
                    <span className="text-xs text-accent font-semibold">Single Project Focus</span>
                    <a
                      href="#book"
                      className="text-xs font-semibold text-foreground underline hover:text-accent transition-colors"
                    >
                      Book feasibility visit &rarr;
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom Banner CTA */}
        <ScrollReveal variant="slide-up" delay={0.4} className="mt-16 text-center">
          <div className="p-8 rounded-2xl bg-card border border-accent/30 max-w-2xl mx-auto shadow-sm">
            <h3 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-3">
              Need a custom carpentry or renovation project in Cochrane or Calgary?
            </h3>
            <p className="text-sm text-foreground/80 mb-6">
              We take one project at a time so your home gets 100% of our focus. Tell us about your space during your free 30-minute visit.
            </p>
            <Button
              text="Book your free feasibility visit"
              href="#book"
              variant="primary"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
