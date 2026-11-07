import { useState } from "react";
import { Play, CheckCircle2, ShieldCheck, MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ImageUploadSlot from "./ImageUploadSlot";

export default function VslHeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="vsl" data-section="vsl" className="relative pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="w-content-width mx-auto">
        {/* Top Tag & Location */}
        <ScrollReveal variant="fade">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent/15 text-accent rounded-full flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Cochrane & Calgary, Alberta
            </span>
            <span className="px-3 py-1 text-xs font-medium text-foreground/80 bg-card rounded-full border border-accent/20">
              Family-Run • Carpenter-Led • One Project at a Time
            </span>
          </div>
        </ScrollReveal>

        {/* Reader Question Headline */}
        <ScrollReveal variant="slide-up" delay={0.1}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground tracking-tight leading-[1.1] mb-6">
            Looking for a renovation carpenter in Cochrane or Calgary who takes one job at a time?
          </h1>
        </ScrollReveal>

        {/* Subtitle Positioning & Promise */}
        <ScrollReveal variant="slide-up" delay={0.2}>
          <p className="text-lg md:text-xl text-foreground/90 max-w-3xl leading-relaxed mb-8">
            My name is Peter Nehaj. I am a lead carpenter with over 20 years of experience.
            <strong className="block text-accent font-semibold mt-2">
              We take one project at a time, so your job is the only job. And you&apos;ll know your exact price before we frame a single wall.
            </strong>
          </p>
        </ScrollReveal>

        {/* Video Sales Letter (VSL) Box & Key Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start my-8">
          {/* VSL Video Container */}
          <ScrollReveal variant="slide-up" delay={0.3} className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden card border border-accent/30 p-3 shadow-xl">
              <div className="relative aspect-video rounded-xl overflow-hidden bg-foreground/5 flex flex-col justify-center items-center">
                {!isPlaying ? (
                  <>
                    <ImageUploadSlot
                      label="[UPLOAD: real project photo – Peter Nehaj introductory video]"
                      aspectRatio="aspect-video"
                      className="w-full h-full border-none rounded-none"
                    />
                    {/* Play Button Overlay */}
                    <button
                      type="button"
                      onClick={() => setIsPlaying(true)}
                      className="absolute inset-0 m-auto size-20 rounded-full bg-accent text-primary-cta-text flex items-center justify-center shadow-2xl hover:scale-105 transition-transform cursor-pointer group"
                      aria-label="Play Video Sales Letter"
                    >
                      <Play className="w-8 h-8 fill-current translate-x-0.5 group-hover:scale-110 transition-transform" />
                    </button>
                    {/* VSL Label Badge */}
                    <div className="absolute bottom-4 left-4 right-4 bg-foreground/80 backdrop-blur-md p-3 rounded-lg border border-accent/30 text-background flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold text-accent uppercase tracking-wider">Video Sales Letter (3 Min)</p>
                        <p className="text-sm font-medium">How we renovate your home with zero price surprises</p>
                      </div>
                      <span className="text-xs bg-accent text-primary-cta-text px-2 py-1 rounded">Watch Video</span>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-foreground text-background rounded-xl">
                    <p className="text-lg font-serif font-semibold mb-2">Video Sales Letter Playing</p>
                    <p className="text-sm text-background/80 max-w-md mb-6">
                      Peter Nehaj explains how we focus exclusively on your renovation in Cochrane or Calgary.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsPlaying(false)}
                      className="text-xs underline text-accent"
                    >
                      Close video preview
                    </button>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* VSL Summary & CTA */}
          <ScrollReveal variant="slide-up" delay={0.4} className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
            <div className="card p-6 md:p-8 rounded-2xl border border-accent/20 bg-card">
              <h3 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-4">
                What you will learn in this video:
              </h3>
              <ul className="space-y-4 mb-6">
                <li className="flex items-start gap-3 text-base text-foreground/90">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span>Why we work on only <strong>one project at a time</strong> so your job gets full attention.</span>
                </li>
                <li className="flex items-start gap-3 text-base text-foreground/90">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span>How we give you an <strong>exact price</strong> before we frame a single wall.</span>
                </li>
                <li className="flex items-start gap-3 text-base text-foreground/90">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span>What happens during your <strong>free 30-minute feasibility visit</strong>.</span>
                </li>
              </ul>

              {/* Offer Banner inside Card */}
              <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 mb-6">
                <div className="flex items-center gap-2 text-accent font-semibold text-sm mb-1">
                  <ShieldCheck className="w-4 h-4" /> Free Feasibility Offer
                </div>
                <p className="text-sm text-foreground/80">
                  A free 30-minute feasibility visit. The homeowner keeps the layout sketch, whoever they hire.
                </p>
              </div>

              {/* Single Call To Action */}
              <div className="pt-2">
                <Button
                  text="Book your free feasibility visit"
                  href="#book"
                  variant="primary"
                  className="w-full text-base py-3"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
