import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ImageUploadSlot from "./ImageUploadSlot";
import { Hammer, UserCheck, Clock, MapPin } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" data-section="about" className="py-20 border-t border-accent/15">
      <div className="w-content-width mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="slide-up">
              <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent/15 text-accent rounded-full inline-block mb-4">
                Owner & Lead Carpenter
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
                Who will actually be building your project?
              </h2>
            </ScrollReveal>

            <ScrollReveal variant="slide-up" delay={0.1}>
              <div className="space-y-4 text-base md:text-lg text-foreground/90 leading-relaxed font-sans">
                <p>
                  My name is Peter Nehaj. I have been working as a carpenter for over 20 years.
                </p>
                <p>
                  Nehaj Renovations is a small, family-run company serving homeowners in Cochrane and Calgary, Alberta.
                </p>
                <p>
                  When you hire us, I am on site doing the actual carpentry work. My hands build your framing, trim, flooring, and finishing.
                </p>
                <p>
                  We choose to run our company differently than most contractors. We take one project at a time. That means your job is the only job we are working on until it is finished.
                </p>
              </div>
            </ScrollReveal>

            {/* Quick Stats Grid */}
            <ScrollReveal variant="slide-up" delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
                <div className="p-4 rounded-xl bg-card border border-accent/20 flex flex-col">
                  <div className="flex items-center gap-2 text-accent font-semibold text-sm mb-1">
                    <Clock className="w-4 h-4" /> 20+ Years
                  </div>
                  <span className="text-xs text-foreground/80">Master Carpenter Experience</span>
                </div>
                <div className="p-4 rounded-xl bg-card border border-accent/20 flex flex-col">
                  <div className="flex items-center gap-2 text-accent font-semibold text-sm mb-1">
                    <UserCheck className="w-4 h-4" /> Lead Carpenter
                  </div>
                  <span className="text-xs text-foreground/80">Peter Nehaj on every site</span>
                </div>
                <div className="p-4 rounded-xl bg-card border border-accent/20 flex flex-col">
                  <div className="flex items-center gap-2 text-accent font-semibold text-sm mb-1">
                    <Hammer className="w-4 h-4" /> One Job Focus
                  </div>
                  <span className="text-xs text-foreground/80">Your project is the only project</span>
                </div>
              </div>
            </ScrollReveal>

            {/* CTA */}
            <ScrollReveal variant="slide-up" delay={0.3}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
                <Button
                  text="Book your free feasibility visit"
                  href="#book"
                  variant="primary"
                />
                <span className="text-xs text-foreground/70 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-accent" /> Serving Cochrane and Calgary
                </span>
              </div>
            </ScrollReveal>
          </div>

          {/* Photo Slot */}
          <div className="lg:col-span-5">
            <ScrollReveal variant="fade-blur" delay={0.2}>
              <div className="p-3 card rounded-2xl border border-accent/30 shadow-lg">
                <ImageUploadSlot
                  label="[UPLOAD: real project photo – Peter Nehaj on site]"
                  aspectRatio="aspect-[4/5]"
                />
                <div className="p-4 text-center">
                  <p className="text-sm font-semibold text-foreground">Peter Nehaj</p>
                  <p className="text-xs text-foreground/70">Owner & Lead Carpenter (20+ Years Experience)</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
