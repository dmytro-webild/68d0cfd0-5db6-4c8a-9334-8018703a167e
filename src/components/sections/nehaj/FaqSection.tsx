import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What communities do you serve?",
      answer: "We serve homeowners in Cochrane and Calgary, Alberta.",
    },
    {
      question: "What is your main promise to homeowners?",
      answer: "We take one project at a time, so your job is the only job. And you'll know your exact price before we frame a single wall.",
    },
    {
      question: "What happens during the free 30-minute feasibility visit?",
      answer: "Lead carpenter Peter Nehaj visits your home to inspect your space, discuss your renovation plans, and draw a layout sketch. You keep the layout sketch, whoever you hire.",
    },
    {
      question: "Who performs the carpentry work on site?",
      answer: "Peter Nehaj, owner and lead carpenter with over 20 years of carpentry experience, manages and performs the work on site.",
    },
    {
      question: "What core renovation services do you offer?",
      answer: "Our core services include basement development and refresh, garage transformation, trim and finish carpentry, flooring and interior refresh, and bathroom and kitchen refresh.",
    },
    {
      question: "How do I contact Peter directly?",
      answer: "You can call or text Peter Nehaj directly at (647) 675-5509 or email info@nehajrenovations.com.",
    },
  ];

  return (
    <section id="faq" data-section="faq" className="py-20 border-t border-accent/15">
      <div className="w-content-width mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal variant="slide-up">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent/15 text-accent rounded-full inline-block mb-4">
              Clear Answers
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Have questions before booking your visit?
            </h2>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed font-sans">
              Here are plain answers about how we work on home renovations in Cochrane and Calgary.
            </p>
          </ScrollReveal>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal variant="slide-up" delay={index * 0.05} key={faq.question}>
                <div className="card rounded-2xl border border-accent/20 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif font-bold text-lg text-foreground hover:text-accent transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-accent shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 text-sm md:text-base text-foreground/80 leading-relaxed border-t border-accent/10 font-sans">
                      {faq.answer}
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal variant="slide-up" delay={0.4} className="mt-12 text-center">
          <Button
            text="Book your free feasibility visit"
            href="#book"
            variant="primary"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
