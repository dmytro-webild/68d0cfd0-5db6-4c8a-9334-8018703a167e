import ScrollReveal from "@/components/ui/ScrollReveal";
import { Ruler, FileText, Lock, Hammer, CheckCircle, ShieldAlert, Camera, UserCheck, ClipboardCheck } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      stepNumber: "Step 1",
      title: "Measure and listen (free, 30 minutes)",
      description: "We walk the space and ask what your family actually needs the room to do. We flag anything that changes the price. You keep the layout sketch.",
      icon: Ruler,
    },
    {
      stepNumber: "Step 2",
      title: "The scope",
      description: "An itemized written scope: every line, every allowance, the permit, the dust plan, and a realistic schedule.",
      icon: FileText,
    },
    {
      stepNumber: "Step 3",
      title: "The price",
      description: "Locked to the scope and signed by both of us.",
      icon: Lock,
    },
  ];

  const buildMilestones = [
    {
      title: "Payments tied to finished milestones",
      description: "Your money never runs ahead of the work.",
      icon: CheckCircle,
    },
    {
      title: "Weekly photo updates",
      description: "Even when you're at work.",
      icon: Camera,
    },
    {
      title: "The same carpenter on site",
      description: "From first wall to final walkthrough.",
      icon: UserCheck,
    },
    {
      title: "Permits & inspections",
      description: "Fully handled by us.",
      icon: ShieldAlert,
    },
    {
      title: "Final walkthrough",
      description: "With you before we call it done.",
      icon: ClipboardCheck,
    },
  ];

  return (
    <section id="process" data-section="process" className="py-20 md:py-24 border-t border-accent/15">
      <div className="w-content-width mx-auto">
        {/* Section Header */}
        <ScrollReveal variant="slide-up">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider bg-accent/15 text-accent rounded-full inline-block mb-3">
              Section 6 · The Process
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground tracking-tight leading-tight">
              How we price a job: three visits, one number that doesn&apos;t move.
            </h2>
          </div>
        </ScrollReveal>

        {/* 3 Steps - Horizontal on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <ScrollReveal key={step.stepNumber} variant="slide-up" delay={0.1 * index}>
                <div className="card p-6 md:p-8 rounded-2xl border border-accent/25 bg-card hover:border-accent/40 transition-colors h-full flex flex-col justify-between relative shadow-sm">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-accent/15 text-accent">
                        {step.stepNumber}
                      </span>
                      <div className="p-2.5 rounded-lg bg-accent/10 text-accent">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-3 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-sm md:text-base text-foreground/80 font-sans leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Highlighted Callout Box */}
        <ScrollReveal variant="slide-up" delay={0.3} className="mb-16">
          <div className="max-w-4xl mx-auto p-6 md:p-8 rounded-2xl bg-accent/15 border-2 border-accent/40 shadow-md text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
              Guaranteed Rule
            </span>
            <p className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-foreground leading-snug">
              &ldquo;Our change-order rule: nothing changes your price without a change order you&apos;ve signed first.&rdquo;
            </p>
          </div>
        </ScrollReveal>

        {/* "Then We Build" Row */}
        <ScrollReveal variant="slide-up" delay={0.4}>
          <div className="p-8 md:p-10 rounded-3xl border border-accent/20 bg-card/60 shadow-sm">
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-accent/15">
              <div className="p-2.5 rounded-lg bg-accent/15 text-accent">
                <Hammer className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-foreground">
                  Then we build
                </h3>
                <p className="text-xs sm:text-sm text-foreground/75 font-sans">
                  What you can expect once construction starts on your home
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {buildMilestones.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="p-4 rounded-xl bg-card border border-accent/15 flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-accent/10 text-accent shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-base font-serif font-bold text-foreground leading-tight mb-1">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-foreground/80 font-sans leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
