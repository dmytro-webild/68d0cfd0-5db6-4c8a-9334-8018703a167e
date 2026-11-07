import ScrollReveal from "@/components/ui/ScrollReveal";
import { DollarSign, FileWarning, Clock, Users, ShieldCheck } from "lucide-react";

export default function WhySidewaysSection() {
  const cards = [
    {
      title: '"Allowance" and "estimated separately."',
      description: "Vague lines that turn into surprise bills halfway through.",
      icon: DollarSign,
      step: "01",
    },
    {
      title: "No rule for changes.",
      description: "So the price moves every time something comes up.",
      icon: FileWarning,
      step: "02",
    },
    {
      title: "The winning timeline, not the real one.",
      description: "People joke that every contractor quotes three months no matter the job.",
      icon: Clock,
      step: "03",
    },
    {
      title: "Too many jobs at once.",
      description: "The crew disappears to another site and your house sits half-finished.",
      icon: Users,
      step: "04",
    },
  ];

  return (
    <section id="why-sideways" data-section="why-sideways" className="py-20 md:py-24 border-t border-accent/15 bg-card/40">
      <div className="w-content-width mx-auto">
        <ScrollReveal variant="slide-up">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider bg-accent/15 text-accent rounded-full inline-block mb-3">
              Section 5 · Transparency
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground tracking-tight leading-tight mb-4">
              You&apos;ve heard the horror stories. Here&apos;s why they happen.
            </h2>
            <p className="text-base md:text-lg text-foreground/85 font-sans leading-relaxed">
              It&apos;s common to get two quotes for the same basement that are $30,000 apart. The difference usually isn&apos;t price. It&apos;s what each quote quietly leaves out, and how many other jobs that contractor is juggling.
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Cards Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <ScrollReveal key={card.title} variant="slide-up" delay={0.1 * index}>
                <div className="card p-6 md:p-8 rounded-2xl border border-accent/20 bg-card hover:border-accent/40 transition-colors h-full flex flex-col justify-between shadow-sm">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-xl bg-accent/10 text-accent shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-accent/10 text-accent">
                        Reason {card.step}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-3 leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-base text-foreground/80 font-sans leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Closing line banner */}
        <ScrollReveal variant="slide-up" delay={0.4}>
          <div className="max-w-3xl mx-auto text-center p-6 sm:p-8 rounded-2xl bg-accent/10 border border-accent/30 shadow-md">
            <div className="flex items-center justify-center gap-2 text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              <ShieldCheck className="w-5 h-5" />
              <span>Our Built-In Solution</span>
            </div>
            <p className="text-xl sm:text-2xl font-serif font-bold text-foreground">
              So we built our whole company to remove all four.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
