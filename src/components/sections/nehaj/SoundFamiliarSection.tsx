import ScrollReveal from "@/components/ui/ScrollReveal";
import { BookOpen, Bed, Footprints, Snowflake, Calendar, HeartHandshake } from "lucide-react";

export default function SoundFamiliarSection() {
  const items = [
    {
      icon: BookOpen,
      text: "The kids do homework on the kitchen table.",
    },
    {
      icon: Bed,
      text: "Guests sleep on an air mattress that lives in the closet.",
    },
    {
      icon: Footprints,
      text: 'The basement tour ends at the stairs: "We don\'t really go down there."',
    },
    {
      icon: Snowflake,
      text: "The car sits outside at −30 while the garage holds totes.",
    },
    {
      icon: Calendar,
      text: 'You\'ve been saying "next year" for five years.',
    },
  ];

  return (
    <section id="sound-familiar" data-section="sound-familiar" className="py-20 md:py-24 border-t border-accent/15 bg-card/40">
      <div className="w-content-width mx-auto">
        <ScrollReveal variant="slide-up">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider bg-accent/15 text-accent rounded-full inline-block mb-3">
              Common Challenges
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground tracking-tight">
              Sound familiar?
            </h2>
          </div>
        </ScrollReveal>

        {/* Checklist Grid */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {items.map((item, index) => {
            const Icon = item.icon;
            const isFullWidthOnMobile = index === items.length - 1 && items.length % 2 !== 0;

            return (
              <ScrollReveal key={item.text} variant="slide-up" delay={0.1 * index}>
                <div
                  className={`card p-5 rounded-xl border border-accent/20 flex items-start gap-4 hover:border-accent/40 transition-colors h-full ${
                    isFullWidthOnMobile ? "md:col-span-2 md:max-w-xl md:mx-auto" : ""
                  }`}
                >
                  <div className="p-2.5 rounded-lg bg-accent/10 text-accent shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-base sm:text-lg font-medium text-foreground/90 leading-snug font-sans">
                    {item.text}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Reassuring Closing Line */}
        <ScrollReveal variant="slide-up" delay={0.5}>
          <div className="max-w-2xl mx-auto text-center p-6 rounded-2xl bg-accent/10 border border-accent/30 shadow-sm">
            <div className="flex items-center justify-center gap-2 text-accent font-semibold text-sm uppercase tracking-wider mb-2">
              <HeartHandshake className="w-5 h-5" />
              <span>You&apos;re not behind</span>
            </div>
            <p className="text-lg sm:text-xl font-serif font-semibold text-foreground">
              Almost every family we talk to started with &quot;someday.&quot;
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
