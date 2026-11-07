import ScrollReveal from "@/components/ui/ScrollReveal";
import ImageUploadSlot from "./ImageUploadSlot";
import { MessageSquare } from "lucide-react";

export default function OurWorkSection() {
  const galleryItems = [
    {
      id: "1",
      caption: "Basement Development · Cochrane",
      slotLabel: "[UPLOAD: real project photo – basement family room, Cochrane]",
    },
    {
      id: "2",
      caption: "Garage Transformation · Calgary",
      slotLabel: "[UPLOAD: real project photo – insulated garage & storage, Calgary]",
    },
    {
      id: "3",
      caption: "Trim & Finish Carpentry · Cochrane",
      slotLabel: "[UPLOAD: real project photo – custom built-in & trim, Cochrane]",
    },
    {
      id: "4",
      caption: "Bathroom Refresh · Calgary",
      slotLabel: "[UPLOAD: real project photo – bathroom refresh, Calgary]",
    },
    {
      id: "5",
      caption: "Kitchen & Cabinet Refresh · Cochrane",
      slotLabel: "[UPLOAD: real project photo – kitchen trim & cabinetry, Cochrane]",
    },
    {
      id: "6",
      caption: "Basement Bedroom & Bath · Calgary",
      slotLabel: "[UPLOAD: real project photo – basement suite/bedroom, Calgary]",
    },
  ];

  return (
    <section id="our-work" data-section="our-work" className="py-20 border-t border-accent/15 bg-card/30">
      <div className="w-content-width mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal variant="slide-up">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent/15 text-accent rounded-full inline-block mb-4">
              On-Site Craftsmanship
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Real projects, built by the same hands that will build yours.
            </h2>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed font-sans">
              No stock photography. Every frame, door, and trim line is completed by owner and lead carpenter Peter Nehaj.
            </p>
          </ScrollReveal>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {galleryItems.map((item, index) => (
            <ScrollReveal variant="slide-up" delay={index * 0.08} key={item.id}>
              <div className="card p-4 rounded-2xl border border-accent/20 bg-card hover:border-accent/40 transition-colors flex flex-col justify-between h-full shadow-sm">
                <ImageUploadSlot label={item.slotLabel} aspectRatio="aspect-[16/11]" />
                <div className="mt-4 pt-3 border-t border-accent/10 flex items-center justify-between">
                  <span className="text-xs font-serif font-semibold text-foreground">
                    {item.caption}
                  </span>
                  <span className="text-2xs font-mono font-medium text-accent bg-accent/10 px-2 py-0.5 rounded">
                    Peter Nehaj
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Reference Offer Banner */}
        <ScrollReveal variant="slide-up" delay={0.3} className="text-center">
          <div className="p-6 md:p-8 rounded-2xl bg-card border border-accent/30 max-w-2xl mx-auto shadow-sm flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
            <div className="size-12 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-serif font-bold text-foreground mb-1">
                Want to talk to someone we&apos;ve worked for?
              </h3>
              <p className="text-sm text-foreground/80 font-sans">
                Ask. We&apos;ll put you in touch with recent Cochrane and Calgary homeowners.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
