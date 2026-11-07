import { useState, useRef, useEffect } from "react";
import { Play, Hammer, MapPin, Award } from "lucide-react";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function VslHeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isPlaying && videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.play().catch(() => {
        if (videoRef.current) {
          videoRef.current.muted = true;
          videoRef.current.play();
        }
      });
    }
  }, [isPlaying]);

  return (
    <section id="vsl" data-section="vsl" className="relative py-16 md:py-24 lg:py-28 bg-[#F7F7F5] overflow-hidden">
      <div className="w-content-width mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Editorial Copy, CTAs, Credibility Points */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Architectural Badge */}
            <ScrollReveal variant="fade" className="mb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest uppercase text-[#243D36] bg-[#243D36]/10 px-3.5 py-1.5 rounded-full border border-[#243D36]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#243D36]" />
                Calgary &amp; Cochrane • Architectural Renovations
              </span>
            </ScrollReveal>

            {/* Main Editorial Headline */}
            <ScrollReveal variant="slide-up" delay={0.1} className="mb-6">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-[#1C2023] tracking-tight leading-[1.08]">
                Your basement deserves more than an ordinary renovation.
              </h1>
            </ScrollReveal>

            {/* Supporting Text */}
            <ScrollReveal variant="slide-up" delay={0.2} className="mb-8">
              <p className="text-base sm:text-lg md:text-xl text-[#1C2023]/80 font-sans leading-relaxed">
                Family-run and carpenter-led, we create thoughtfully planned basements and garages in Calgary and Cochrane. Experienced craftsmanship, personal attention, and a clear plan from day one.
              </p>
            </ScrollReveal>

            {/* Action Buttons */}
            <ScrollReveal variant="slide-up" delay={0.3} className="mb-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button
                text="Book Your Free Consultation"
                href="#book"
                variant="primary"
                animate={false}
                className="py-4 px-7 text-center text-sm sm:text-base font-semibold bg-[#1C2023] text-[#F7F7F5] rounded-full hover:bg-[#243D36] transition-colors shadow-sm"
              />
              <Button
                text="Explore Our Work"
                href="#our-work"
                variant="secondary"
                animate={false}
                className="py-4 px-7 text-center text-sm sm:text-base font-semibold bg-[#F7F7F5] text-[#1C2023] border border-[#D6D5D0] rounded-full hover:bg-white hover:border-[#1C2023] transition-colors"
              />
            </ScrollReveal>

            {/* Trust Indicators / Credibility Points */}
            <ScrollReveal variant="slide-up" delay={0.4} className="pt-6 border-t border-[#D6D5D0]">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-md bg-[#243D36]/10 text-[#243D36] shrink-0 mt-0.5">
                    <Hammer className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm font-semibold text-[#1C2023]">
                      Family-Owned &amp; Carpenter-Led
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-md bg-[#243D36]/10 text-[#243D36] shrink-0 mt-0.5">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm font-semibold text-[#1C2023]">
                      25+ Years of Carpentry Experience
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-md bg-[#243D36]/10 text-[#243D36] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs sm:text-sm font-semibold text-[#1C2023]">
                      Serving Calgary &amp; Cochrane
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Luxury Basement Photography / Video Display */}
          <div className="lg:col-span-6">
            <ScrollReveal variant="slide-up" delay={0.2} className="relative">
              <div className="relative rounded-2xl md:rounded-3xl overflow-hidden border border-[#D6D5D0] shadow-xl bg-white p-3 sm:p-4">
                <div className="relative aspect-[4/3] rounded-xl md:rounded-2xl overflow-hidden bg-[#1C2023]/5 group">
                  
                  {!isPlaying ? (
                    <div className="relative w-full h-full flex flex-col items-center justify-center">
                      
                      {/* Luxury Finished Basement Image Showcase */}
                      <img
                        src="https://storage.googleapis.com/webild/default/templates/marbella/properties/villa-1.webp"
                        alt="Luxury Finished Basement Renovation"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />

                      {/* Subtle Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C2023]/80 via-[#1C2023]/20 to-transparent" />

                      {/* Top Label Badge */}
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-[#1C2023] text-[#F7F7F5] rounded-full border border-[#D6D5D0]/30 shadow-md">
                          Architectural Showcase
                        </span>
                      </div>

                      {/* Video Sales Letter Play Button */}
                      <button
                        type="button"
                        onClick={() => setIsPlaying(true)}
                        className="absolute inset-0 m-auto size-16 sm:size-20 rounded-full bg-[#1C2023]/90 text-[#F7F7F5] border border-white/20 flex items-center justify-center shadow-2xl hover:bg-[#243D36] hover:scale-110 active:scale-95 transition-all cursor-pointer group-hover:shadow-2xl"
                        aria-label="Play Peter Nehaj introduction video"
                      >
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current translate-x-0.5" />
                      </button>

                      {/* Bottom Placeholder / Caption Tag */}
                      <div className="absolute bottom-4 left-4 right-4 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold tracking-wide text-white drop-shadow">
                            Luxury Finished Basement Project
                          </p>
                          <p className="text-xs text-[#D6D5D0] drop-shadow">
                            Click center to play Peter&apos;s introduction video
                          </p>
                        </div>
                        <span className="text-[10px] sm:text-xs font-mono bg-[#1C2023]/90 text-[#D6D5D0] px-2.5 py-1 rounded border border-[#D6D5D0]/30 backdrop-blur-sm">
                          [Placeholder: Real Project Media]
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full h-full bg-[#1C2023] flex flex-col items-center justify-center">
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
                      <button
                        type="button"
                        onClick={() => setIsPlaying(false)}
                        className="absolute top-3 right-3 bg-[#1C2023]/80 text-[#F7F7F5] text-xs px-3 py-1 rounded-full border border-white/20 hover:bg-[#243D36] transition-colors"
                      >
                        Close Video
                      </button>
                    </div>
                  )}
                </div>

                {/* Sub-caption below image slot */}
                <div className="mt-3 px-1 flex items-center justify-between text-xs text-[#1C2023]/70 font-sans">
                  <span>Custom Woodworking &amp; Finished Space</span>
                  <span className="font-semibold text-[#243D36]">Calgary &amp; Cochrane</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
}
