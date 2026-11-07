import ScrollReveal from "@/components/ui/ScrollReveal";
import { Sparkles, Clock, ShieldAlert, PhoneCall } from "lucide-react";

export default function LivingThroughItSection() {
  const promises = [
    {
      title: "Dust Control & Zip-Wall Containment",
      description: "We seal off active work areas with plastic Zip-Wall barriers and lay floor runners through access pathways. Dust stays in the work zone, not in your living room.",
      icon: Sparkles,
    },
    {
      title: "Respect for Family Routines & Schedules",
      description: "We agree on daily working hours that match your family's routine. No unannounced early mornings, and zero loud work during your quiet evening hours.",
      icon: Clock,
    },
    {
      title: "Daily Site Cleanup Before Leaving",
      description: "Every day ends with a clean sweep, trash containment, and tool organization. Your hallways and entryways remain safe and accessible every single night.",
      icon: ShieldAlert,
    },
    {
      title: "Direct Daily Communication with Peter",
      description: "You deal directly with lead carpenter Peter Nehaj. No telephone tag with sub-contractors or project managers — you get clear daily updates on progress.",
      icon: PhoneCall,
    },
  ];

  return (
    <section id="living-through-it" data-section="living-through-it" className="py-20 border-t border-accent/15 bg-card/40">
      <div className="w-content-width mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal variant="slide-up">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent/15 text-accent rounded-full inline-block mb-4">
              Homeowner Comfort
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Living through a renovation without losing your mind.
            </h2>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed font-sans">
              Renovations shouldn&apos;t make your daily life chaotic. We treat your house as a living home, not just a construction site.
            </p>
          </ScrollReveal>
        </div>

        {/* Operational Promises Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {promises.map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollReveal variant="slide-up" delay={index * 0.1} key={item.title}>
                <div className="card p-6 md:p-8 rounded-2xl border border-accent/20 bg-card h-full flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="size-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-base text-foreground/80 leading-relaxed font-sans">
                      {item.description}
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
