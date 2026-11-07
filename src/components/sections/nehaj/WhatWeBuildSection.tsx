import ScrollReveal from "@/components/ui/ScrollReveal";
import ImageUploadSlot from "./ImageUploadSlot";
import Button from "@/components/ui/Button";

export default function WhatWeBuildSection() {
  const cards = [
    {
      id: "basement",
      title: "1. Basement Development",
      outcome: "“The room the kids actually choose.”",
      details: "Family rooms, bedrooms, bathrooms, offices, gyms, guest rooms.",
      beforeSlot: "[UPLOAD: real project photo – basement BEFORE, Cochrane]",
      afterSlot: "[UPLOAD: real project photo – basement AFTER, Cochrane]",
    },
    {
      id: "garage",
      title: "2. Garage Transformation",
      outcome: "“The car inside. Every winter morning.”",
      details: "Insulation, drywall, durable flooring, lighting, storage built around your actual stuff, workbenches.",
      beforeSlot: "[UPLOAD: real project photo – garage BEFORE, Calgary]",
      afterSlot: "[UPLOAD: real project photo – garage AFTER, Calgary]",
    },
    {
      id: "trim",
      title: "3. Trim and Finish Carpentry",
      outcome: "“The details guests notice without being told.”",
      details: "Baseboards, casing, doors, stairs and railings, built-ins, mudrooms, closets.",
      beforeSlot: "[UPLOAD: real project photo – finish carpentry BEFORE, Cochrane]",
      afterSlot: "[UPLOAD: real project photo – finish carpentry AFTER, Cochrane]",
    },
    {
      id: "bath-kitchen",
      title: "4. Bathroom and Kitchen Refresh",
      outcome: "“Built around the way your family actually lives.”",
      details: "Clear scope, clear allowances, a schedule that respects a house with one shower.",
      beforeSlot: "[UPLOAD: real project photo – bath & kitchen BEFORE, Calgary]",
      afterSlot: "[UPLOAD: real project photo – bath & kitchen AFTER, Calgary]",
    },
  ];

  return (
    <section id="what-we-build" data-section="what-we-build" className="py-20 border-t border-accent/15">
      <div className="w-content-width mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal variant="slide-up">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent/15 text-accent rounded-full inline-block mb-4">
              Core Renovation Services
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              What we build
            </h2>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed font-sans">
              Carpenter-led renovations for homeowners in Cochrane and Calgary. Dedicated single-project focus with fixed pricing before framing.
            </p>
          </ScrollReveal>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cards.map((card, index) => (
            <ScrollReveal variant="slide-up" delay={index * 0.1} key={card.id}>
              <div className="card h-full p-6 md:p-8 rounded-2xl border border-accent/20 bg-card flex flex-col justify-between hover:border-accent/40 transition-colors shadow-sm">
                <div>
                  {/* Category Title */}
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
                    {card.title}
                  </h3>

                  {/* One-line outcome quote */}
                  <div className="mb-4">
                    <span className="text-base md:text-lg font-serif italic text-accent font-semibold block">
                      {card.outcome}
                    </span>
                  </div>

                  {/* Sub-details */}
                  <p className="text-sm md:text-base text-foreground/80 leading-relaxed mb-6 font-sans">
                    {card.details}
                  </p>

                  {/* Before / After Photo Slots */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div>
                      <span className="text-2xs font-bold uppercase tracking-wider text-accent/80 block mb-1">
                        Before
                      </span>
                      <ImageUploadSlot label={card.beforeSlot} aspectRatio="aspect-[4/3]" />
                    </div>
                    <div>
                      <span className="text-2xs font-bold uppercase tracking-wider text-accent block mb-1">
                        After
                      </span>
                      <ImageUploadSlot label={card.afterSlot} aspectRatio="aspect-[4/3]" />
                    </div>
                  </div>
                </div>

                {/* Call-to-action link */}
                <div className="pt-4 border-t border-accent/15 flex items-center justify-between">
                  <span className="text-xs text-foreground/70 font-medium font-sans">
                    Feasibility &amp; layout sketch included
                  </span>
                  <Button
                    text="Book your free feasibility visit"
                    href="#book"
                    variant="secondary"
                    className="text-xs py-2 px-4"
                  />
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
