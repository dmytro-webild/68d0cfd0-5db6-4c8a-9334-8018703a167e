import { useState, useRef, useEffect } from "react";
import { Play, Hammer, Clock, ShieldCheck, Captions } from "lucide-react";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import ImageUploadSlot from "./ImageUploadSlot";

export default function VslHeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isPlaying && videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.play().catch(() => {
        // Fallback if browser blocks unmuted autoplay
        if (videoRef.current) {
          videoRef.current.muted = true;
          videoRef.current.play();
        }
      });
    }
  }, [isPlaying]);

  return (
    <section id="vsl" data-section="vsl" className="relative pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="w-content-width mx-auto">
        <div className="flex flex-col">
          {/* Pre-headline (small caps) - order 1 */}
          <ScrollReveal variant="fade" className="order-1 mb-3 sm:mb-4">
            <span className="inline-block font-mono text-xs sm:text-sm font-semibold tracking-widest uppercase text-accent bg-accent/10 px-3.5 py-1.5 rounded-full border border-accent/25">
              FOR COCHRANE &amp; CALGARY HOMEOWNERS WITH AN UNFINISHED BASEMENT OR GARAGE
            </span>
          </ScrollReveal>

          {/* H1 - order 2 */}
          <ScrollReveal variant="slide-up" delay={0.1} className="order-2 mb-4 md:mb-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground tracking-tight leading-[1.1]">
              The cheapest room you&apos;ll ever add to your house is the one already under it.
            </h1>
          </ScrollReveal>

          {/* Subheadline - order 4 on mobile (<md), order 3 on desktop (>=md) */}
          <ScrollReveal variant="slide-up" delay={0.2} className="order-4 md:order-3 mb-8">
            <p className="text-lg md:text-xl text-foreground/90 max-w-4xl leading-relaxed font-sans">
              Family-run, carpenter-led renovations. We take one project at a time, so your job is the only job. And you&apos;ll know your exact price before we frame a single wall.
            </p>
          </ScrollReveal>

          {/* VIDEO - order 3 on mobile (<md), order 4 on desktop (>=md) */}
          <ScrollReveal variant="slide-up" delay={0.3} className="order-3 md:order-4 mb-10 w-full">
            <div className="-mx-4 sm:mx-0 w-[calc(100%+2rem)] sm:w-full card rounded-none sm:rounded-2xl border-x-0 sm:border border-accent/30 p-2 sm:p-4 shadow-2xl bg-card">
              <div className="relative aspect-video rounded-none sm:rounded-xl overflow-hidden bg-foreground/10 flex flex-col justify-center items-center">
                {!isPlaying ? (
                  <div className="relative w-full h-full group">
                    <ImageUploadSlot
                      label="[UPLOAD: 16:9 VSL video thumbnail – Peter Nehaj introduction]"
                      aspectRatio="aspect-video"
                      className="w-full h-full border-none rounded-none"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />

                    {/* Top Label Badge */}
                    <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2">
                      <span className="px-3 py-1 text-xs sm:text-sm font-bold uppercase tracking-wider bg-accent text-primary-cta-text rounded-full shadow-lg flex items-center gap-1.5">
                        <Play className="w-3.5 h-3.5 fill-current" /> Watch this first
                      </span>
                    </div>

                    {/* Big Center Play Button */}
                    <button
                      type="button"
                      onClick={() => setIsPlaying(true)}
                      className="absolute inset-0 m-auto size-20 sm:size-24 rounded-full bg-accent text-primary-cta-text flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer group-hover:bg-accent/90 focus:outline-none focus:ring-4 focus:ring-accent/50"
                      aria-label="Play VSL Video Sales Letter with sound"
                    >
                      <Play className="w-9 h-9 sm:w-11 sm:h-11 fill-current translate-x-1" />
                    </button>

                    {/* Bottom Info Bar */}
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white flex items-center justify-between gap-4">
                      <div className="text-left">
                        <p className="text-sm sm:text-base font-semibold drop-shadow">
                          Video Sales Letter with Peter Nehaj
                        </p>
                        <p className="text-xs text-white/80 hidden sm:block drop-shadow">
                          Click to play with sound • Captions enabled
                        </p>
                      </div>
                      <span className="text-xs bg-black/60 backdrop-blur-md px-2.5 py-1 rounded text-white/90 border border-white/20 font-mono">
                        16:9 VSL
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="relative w-full h-full bg-black flex flex-col items-center justify-center">
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover"
                      controls
                      autoPlay
                      playsInline
                    >
                      <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
                      <track
                        kind="captions"
                        srcLang="en"
                        label="English Captions"
                        default
                      />
                      Your browser does not support the video tag.
                    </video>
                    <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2.5 py-1 rounded-md backdrop-blur-md flex items-center gap-1.5">
                      <Captions className="w-3.5 h-3.5 text-accent" /> Captions On
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* Directly under the video - order 5 */}
          <ScrollReveal variant="slide-up" delay={0.4} className="order-5 flex flex-col items-center text-center max-w-2xl mx-auto w-full">
            {/* Primary CTA Button */}
            <div className="w-full sm:w-auto">
              <Button
                text="Book your free feasibility visit"
                href="#book"
                variant="primary"
                className="w-full sm:w-auto text-lg py-4 px-8 shadow-xl hover:shadow-2xl font-bold"
              />
            </div>

            {/* Microcopy */}
            <p className="text-sm text-foreground/80 font-sans font-medium mt-3 mb-6">
              30 minutes. No pitch. You keep the layout sketch — whoever you hire.
            </p>

            {/* Proof Chips */}
            <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-2.5 sm:gap-3 w-full">
              <div className="px-3.5 py-2 rounded-full bg-card border border-accent/30 text-xs sm:text-sm font-medium text-foreground/90 shadow-sm flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent shrink-0" />
                <span>20+ years as a carpenter</span>
              </div>
              <div className="px-3.5 py-2 rounded-full bg-card border border-accent/30 text-xs sm:text-sm font-medium text-foreground/90 shadow-sm flex items-center gap-2">
                <Hammer className="w-4 h-4 text-accent shrink-0" />
                <span>One project at a time</span>
              </div>
              <div className="px-3.5 py-2 rounded-full bg-card border border-accent/30 text-xs sm:text-sm font-medium text-foreground/90 shadow-sm flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                <span>Fixed price before framing</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
