import ScrollReveal from "@/components/ui/ScrollReveal";
import ImageUploadSlot from "./ImageUploadSlot";
import Button from "@/components/ui/Button";
import { Calendar } from "lucide-react";

export default function OneProjectSection() {
  const detailSlots = [
    {
      caption: "Mitred baseboard corners, not caulk-filled gaps.",
      uploadLabel: "[UPLOAD: close-up of mitred baseboard corner]",
    },
    {
      caption: "Built-ins scribed to walls that aren't perfectly straight.",
      uploadLabel: "[UPLOAD: close-up of custom scribed built-ins]",
    },
    {
      caption: "Solid-core doors on mechanical rooms to cut noise.",
      uploadLabel: "[UPLOAD: close-up of solid-core mechanical room door]",
    },
    {
      caption: "Sound insulation between floors, so guests sleep through the morning kitchen.",
      uploadLabel: "[UPLOAD: close-up of subfloor sound insulation installation]",
    },
  ];

  return (
    <section id="one-project" data-section="one-project" className="py-20 md:py-24 border-t border-accent/15 bg-card/20">
      <div className="w-content-width mx-auto">
        {/* Section Header */}
        <ScrollReveal variant="slide-up">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider bg-accent/15 text-accent rounded-full inline-block mb-3">
              Section 7 · Dedicated Focus
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground tracking-tight leading-tight">
              We take one project at a time. Yours.
            </h2>
          </div>
        </ScrollReveal>

        {/* Main Split Layout: Left Photo Slot, Right Text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          {/* Photo Slot on Left */}
          <div className="lg:col-span-5">
            <ScrollReveal variant="fade-blur">
              <div className="p-3 card rounded-2xl border border-accent/30 shadow-lg bg-card">
                <ImageUploadSlot
                  label="[UPLOAD: Peter on a job site, not posed]"
                  aspectRatio="aspect-[4/5]"
                />
                <div className="p-4 text-center">
                  <p className="text-base font-serif font-bold text-foreground">Peter Nehaj</p>
                  <p className="text-xs text-foreground/75 font-sans">Lead Carpenter & Founder (20+ Years Experience)</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Text Content on Right */}
          <div className="lg:col-span-7 space-y-6 font-sans">
            <ScrollReveal variant="slide-up" delay={0.1}>
              <div className="space-y-4 text-base md:text-lg text-foreground/90 leading-relaxed">
                <p>
                  I&apos;m Peter Nehaj. I&apos;ve been a carpenter for over 20 years, and Nehaj Renovations started as a family business. It still is.
                </p>
                <p>
                  We only take one project at a time. That means no crew disappearing to another site, no waiting while we &ldquo;get back to you next week,&rdquo; and no wondering who&apos;s going to show up. The person who quotes your job is the person building it, and the person you call when you have a question.
                </p>
                <p className="font-semibold text-foreground">
                  Because we only take one job at a time, our schedule fills up. If you&apos;re planning a project, it&apos;s worth getting on the calendar early.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Button
                  text="Book your free feasibility visit"
                  href="#book"
                  variant="primary"
                />
                <span className="text-xs font-semibold text-accent flex items-center gap-1.5 bg-accent/10 px-3 py-1.5 rounded-full">
                  <Calendar className="w-3.5 h-3.5" /> Limited calendar availability
                </span>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Sub-block: "The details tell you who built the room" */}
        <ScrollReveal variant="slide-up" delay={0.2}>
          <div className="p-8 md:p-10 rounded-3xl border border-accent/25 bg-card shadow-sm">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-accent/15 text-accent rounded-full inline-block mb-2">
                Craftsmanship Standards
              </span>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-foreground">
                The details tell you who built the room
              </h3>
            </div>

            {/* 4 Close-up photo slots and captions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {detailSlots.map((slot, index) => (
                <ScrollReveal key={slot.caption} variant="slide-up" delay={0.1 * index}>
                  <div className="card p-4 rounded-xl border border-accent/20 bg-card/80 hover:border-accent/40 transition-colors flex flex-col justify-between h-full">
                    <ImageUploadSlot
                      label={slot.uploadLabel}
                      aspectRatio="aspect-square"
                      className="mb-4"
                    />
                    <p className="text-sm font-medium text-foreground leading-snug font-sans text-center">
                      {slot.caption}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
