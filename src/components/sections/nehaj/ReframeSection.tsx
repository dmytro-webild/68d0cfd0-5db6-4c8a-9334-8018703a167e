import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import { Home, Sparkles, CheckCircle2 } from "lucide-react";

export default function ReframeSection() {
  return (
    <section id="reframe" data-section="reframe" className="py-20 md:py-24 border-t border-accent/15 bg-card/20">
      <div className="w-content-width mx-auto">
        <ScrollReveal variant="slide-up">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider bg-accent/15 text-accent rounded-full inline-block mb-3">
              Section 4 · The Reframe
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground tracking-tight leading-tight">
              Your house isn&apos;t too small. It&apos;s unfinished.
            </h2>
          </div>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto">
          <ScrollReveal variant="slide-up" delay={0.1}>
            <div className="card p-8 md:p-12 rounded-3xl border border-accent/25 bg-card shadow-md space-y-6">
              <div className="flex items-center gap-3 text-accent font-semibold text-sm uppercase tracking-wider">
                <Home className="w-5 h-5" />
                <span>Rethink Your Existing Space</span>
              </div>

              <div className="space-y-4 text-base md:text-xl text-foreground/90 leading-relaxed font-sans">
                <p>
                  That basement is already paid for. It&apos;s already heated, already wired, already under your roof. Many newer homes around here were sold with the basement unfinished. That was the builder&apos;s budget cut, not yours.
                </p>
                <p className="font-medium text-foreground">
                  Finishing it is usually the most affordable way to get the space you need without a moving truck, realtor fees, or a bigger mortgage.
                </p>
              </div>

              <div className="pt-4 border-t border-accent/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm font-medium text-foreground/80">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span>No moving truck needed</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span>No 5% realtor fees</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span>No bigger mortgage</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-foreground/70">
                  <Sparkles className="w-4 h-4 text-accent shrink-0" />
                  <span>Unlock your house&apos;s full potential without moving</span>
                </div>
                <Button
                  text="Book your free feasibility visit"
                  href="#book"
                  variant="primary"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
