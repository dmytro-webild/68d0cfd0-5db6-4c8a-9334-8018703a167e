import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import { Layers, ShieldCheck } from "lucide-react";

export default function WhatItCostsSection() {
  const budgetCategories = [
    {
      category: "Basements",
      items: [
        { name: "Basic basement finishing", price: "$35,000 – $55,000" },
        { name: "Standard basement development with bathroom", price: "$50,000 – $85,000" },
        { name: "Premium basement (custom bar, legal suite, theater, custom millwork)", price: "$85,000 – $135,000+" },
      ],
    },
    {
      category: "Garages",
      items: [
        { name: "Garage insulation & drywalling", price: "$8,000 – $16,000" },
        { name: "Full garage transformation (insulation, drywall, heating, storage, durable flooring)", price: "$15,000 – $35,000" },
      ],
    },
    {
      category: "Trim & Finish Carpentry",
      items: [
        { name: "Main floor baseboards, casings & door package", price: "$4,500 – $9,500" },
        { name: "Custom built-ins / mudroom bench / feature wall", price: "$3,500 – $12,000" },
      ],
    },
    {
      category: "Bathroom & Kitchen Refresh",
      items: [
        { name: "Bathroom refresh (vanity, tile, fixtures, trim)", price: "$12,000 – $28,000" },
        { name: "Kitchen refresh / cabinet & trim update", price: "$18,000 – $45,000" },
      ],
    },
    {
      category: "Whole House",
      items: [
        { name: "Whole house interior finish refresh", price: "$25,000 – $75,000+" },
      ],
    },
  ];

  return (
    <section id="costs" data-section="costs" className="py-20 border-t border-accent/15">
      <div className="w-content-width mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal variant="slide-up">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent/15 text-accent rounded-full inline-block mb-4">
              Transparent Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              What does it cost? Here are honest ranges, before anyone visits.
            </h2>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed font-sans">
              Every house is different, but you shouldn&apos;t walk into a visit with no idea. These are typical budgets for the projects we do:
            </p>
          </ScrollReveal>
        </div>

        {/* Budget Tables Grouped by Category */}
        <div className="max-w-4xl mx-auto space-y-8 mb-14">
          {budgetCategories.map((cat, idx) => (
            <ScrollReveal variant="slide-up" delay={idx * 0.08} key={cat.category}>
              <div className="card rounded-2xl border border-accent/20 bg-card overflow-hidden shadow-sm">
                <div className="bg-accent/10 px-6 py-3 border-b border-accent/15 flex items-center justify-between">
                  <h3 className="text-xl font-serif font-bold text-foreground">
                    {cat.category}
                  </h3>
                  <span className="text-xs font-mono font-semibold text-accent uppercase tracking-wider">
                    Cochrane &amp; Calgary
                  </span>
                </div>
                <div className="divide-y divide-accent/10">
                  {cat.items.map((item) => (
                    <div
                      key={item.name}
                      className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-accent/5 transition-colors"
                    >
                      <span className="text-sm md:text-base text-foreground font-sans font-medium">
                        {item.name}
                      </span>
                      <span className="text-base md:text-lg font-serif font-bold text-accent shrink-0 sm:text-right">
                        {item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Callout Cards: Candor Callout & Phase-Based Note */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {/* Candor Callout */}
          <ScrollReveal variant="slide-up" delay={0.3}>
            <div className="p-6 md:p-8 rounded-2xl bg-card border-2 border-accent/30 shadow-md h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="size-10 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-serif font-bold text-foreground">
                    The Candor Callout
                  </h4>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed font-sans">
                  Most contractors hide pricing until after a high-pressure sales pitch. We share our typical ranges upfront so you can decide with clarity before we step foot in your home.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-accent/15 text-xs font-semibold text-accent font-sans">
                ✓ Fixed price guaranteed before framing begins
              </div>
            </div>
          </ScrollReveal>

          {/* Phase-Based Renovation Note */}
          <ScrollReveal variant="slide-up" delay={0.4}>
            <div className="p-6 md:p-8 rounded-2xl bg-card border-2 border-accent/30 shadow-md h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="size-10 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-serif font-bold text-foreground">
                    Phase-Based Renovations
                  </h4>
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed font-sans">
                  Want to break your project into manageable steps? We can execute your renovation in planned phases—such as framing and subfloor now, bathroom and trim later—fitting your budget schedule.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-accent/15 text-xs font-semibold text-accent font-sans">
                ✓ Work on your timeline without compromising quality
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* CTA Button */}
        <ScrollReveal variant="slide-up" delay={0.5} className="text-center">
          <div className="inline-flex flex-col items-center gap-3">
            <Button
              text="Book your free feasibility visit"
              href="#book"
              variant="primary"
            />
            <span className="text-xs text-foreground/70 font-sans">
              30 minutes. No pitch. You keep the layout sketch — whoever you hire.
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
