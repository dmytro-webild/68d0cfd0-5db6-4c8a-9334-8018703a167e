import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import { CheckCircle2, ShieldCheck, FileCheck, DollarSign, Hammer, RefreshCw } from "lucide-react";

export default function HowYoureProtectedSection() {
  const protections = [
    {
      title: "Fixed-Price Contract Before Framing",
      description: "You receive an exact, itemized contract before any framing starts. No vague estimates, no hidden fees, and no mid-project price spikes.",
      icon: DollarSign,
    },
    {
      title: "Milestone Payments Tied to Completed Work",
      description: "You never pay massive upfront sums. Payments are tied directly to agreed milestones—framing, drywall, finish trim—paid only as work is inspected and done.",
      icon: FileCheck,
    },
    {
      title: "One Project at a Time Accountability",
      description: "We work on your project exclusively. Your home is not a side job while we juggle four other construction sites across Calgary and Cochrane.",
      icon: Hammer,
    },
    {
      title: "Clear, Written Change-Order Policy",
      description: "If you decide to change or add something mid-project, you'll receive a written quote with exact pricing before any new work begins.",
      icon: RefreshCw,
    },
    {
      title: "Carpenter-Led Standard & Guarantee",
      description: "With over 20 years of hands-on carpenter experience, owner Peter Nehaj personally inspects and executes every joint, frame, and finish detail.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="protection" data-section="protection" className="py-20 border-t border-accent/15">
      <div className="w-content-width mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal variant="slide-up">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent/15 text-accent rounded-full inline-block mb-4">
              Total Security &amp; Peace of Mind
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              How you&apos;re protected.
            </h2>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed font-sans">
              Renovations require trust. We eliminate risk with strict operational safeguards and fixed written commitments.
            </p>
          </ScrollReveal>
        </div>

        {/* Protections List Grid */}
        <div className="max-w-4xl mx-auto space-y-6 mb-16">
          {protections.map((item, index) => {
            const Icon = item.icon;
            return (
              <ScrollReveal variant="slide-up" delay={index * 0.08} key={item.title}>
                <div className="card p-6 md:p-8 rounded-2xl border border-accent/20 bg-card hover:border-accent/40 transition-colors shadow-sm flex flex-col sm:flex-row items-start gap-5">
                  <div className="size-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-1">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                      <h3 className="text-xl md:text-2xl font-serif font-bold text-foreground">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm md:text-base text-foreground/80 leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom Banner Call to Action */}
        <ScrollReveal variant="slide-up" delay={0.4} className="text-center">
          <div className="p-8 md:p-10 rounded-3xl bg-card border-2 border-accent/40 max-w-3xl mx-auto shadow-lg text-center">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
              Ready to discuss your home renovation in Cochrane or Calgary?
            </h3>
            <p className="text-base text-foreground/80 mb-8 max-w-xl mx-auto font-sans">
              Book a free 30-minute feasibility visit with Peter. We&apos;ll walk your space, discuss layout options, and provide clear layout sketches.
            </p>
            <Button
              text="Book your free feasibility visit"
              href="#book"
              variant="primary"
              className="text-base py-3 px-8"
            />
            <p className="text-xs text-foreground/70 mt-4 font-sans">
              30 minutes. No pitch. You keep the layout sketch — whoever you hire.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
