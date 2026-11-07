import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ShieldAlert, DollarSign, Hammer } from "lucide-react";

export default function PromiseSection() {
  const pillars = [
    {
      title: "Your Job Is the Only Job",
      subtitle: "One Project at a Time",
      description: "Many general contractors spread themselves across five or six jobs at once, leaving your project sitting empty for days. We work on your home exclusively until the job is completed.",
      icon: Hammer,
    },
    {
      title: "Exact Price Before Framing",
      subtitle: "No Upcharge Surprises",
      description: "You receive an exact itemized price for your project upfront. You will know the exact cost of materials and labor before we frame a single wall.",
      icon: DollarSign,
    },
    {
      title: "Carpenter-Led Standard",
      subtitle: "20+ Years On-Site Skill",
      description: "Lead carpenter Peter Nehaj manages and performs the build. Every joint, frame, and piece of trim is crafted with master carpenter standards.",
      icon: ShieldAlert,
    },
  ];

  return (
    <section id="promise" data-section="promise" className="py-20 border-t border-accent/15 bg-card/40">
      <div className="w-content-width mx-auto">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal variant="slide-up">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent/15 text-accent rounded-full inline-block mb-4">
              Our Core Guarantee
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Why do we take only one project at a time?
            </h2>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed font-sans">
              Because your home deserves dedicated attention, clean work site management, and total price certainty.
            </p>
          </ScrollReveal>
        </div>

        {/* Big Promise Feature Card */}
        <ScrollReveal variant="slide-up" delay={0.1} className="mb-12">
          <div className="p-8 md:p-12 rounded-3xl bg-card border-2 border-accent/40 shadow-xl text-center relative overflow-hidden">
            <div className="max-w-3xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
                The One Promise
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground mb-6 leading-snug">
                &ldquo;We take one project at a time, so your job is the only job. And you&apos;ll know your exact price before we frame a single wall.&rdquo;
              </h3>
              <p className="text-sm md:text-base text-foreground/80 mb-8 font-sans">
                Peter Nehaj • Owner & Lead Carpenter (Nehaj Renovations, Cochrane & Calgary)
              </p>
              <Button
                text="Book your free feasibility visit"
                href="#book"
                variant="primary"
                className="text-base py-3 px-8"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal variant="slide-up" delay={0.2 + index * 0.1} key={pillar.title}>
                <div className="p-6 rounded-2xl bg-card border border-accent/20 h-full flex flex-col justify-between">
                  <div>
                    <div className="size-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-2xs font-semibold text-accent uppercase tracking-wider block mb-1">
                      {pillar.subtitle}
                    </span>
                    <h3 className="text-xl font-serif font-bold text-foreground mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-foreground/80 leading-relaxed font-sans">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
