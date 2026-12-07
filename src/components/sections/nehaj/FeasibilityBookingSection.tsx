import { useState } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Phone, Mail, MapPin, CheckCircle, FileText, Clock, User } from "lucide-react";
import { useSiteForm } from "@/components/kit/submitForm";

export default function FeasibilityBookingSection() {
  const form = useSiteForm();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "Cochrane",
    service: "Basement Development & Refresh",
    notes: "",
  });

  return (
    <section id="book" data-section="book" className="py-20 border-t border-accent/15">
      <div className="w-content-width mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <ScrollReveal variant="slide-up">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent/15 text-accent rounded-full inline-block mb-4">
              Free 30-Minute Visit
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              Ready to plan your renovation with no price surprises?
            </h2>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed font-sans">
              Book a free 30-minute feasibility visit with Peter Nehaj. We inspect your space and draw a custom layout sketch. You keep the layout sketch, whoever you hire.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Offer Details Box */}
          <ScrollReveal variant="slide-up" delay={0.1} className="lg:col-span-5">
            <div className="card p-8 rounded-2xl border border-accent/30 space-y-6">
              <div>
                <span className="text-xs font-bold text-accent uppercase tracking-wider">What Is Included</span>
                <h3 className="text-2xl font-serif font-bold text-foreground mt-1 mb-3">
                  The Feasibility Offer
                </h3>
                <p className="text-sm text-foreground/80 leading-relaxed font-sans">
                  We visit your home in Cochrane or Calgary, check your measurements, and discuss your renovation goals face-to-face.
                </p>
              </div>

              <div className="space-y-4 border-t border-b border-accent/15 py-6">
                <div className="flex items-start gap-3">
                  <div className="size-8 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">30-Minute In-Person Visit</h4>
                    <p className="text-xs text-foreground/70">No pressure, no sales tactics. Plain answers to your questions.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="size-8 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">Free Custom Layout Sketch</h4>
                    <p className="text-xs text-foreground/70">The homeowner keeps the layout sketch, whoever they hire.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="size-8 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">Direct Master Carpenter Review</h4>
                    <p className="text-xs text-foreground/70">Peter Nehaj evaluates structural framing, walls, and trim requirements on site.</p>
                  </div>
                </div>
              </div>

              {/* Direct Contact Info Card */}
              <div className="space-y-3 pt-2">
                <p className="text-xs font-semibold text-accent uppercase tracking-wider">Or Reach Us Directly</p>
                
                <a
                  href="tel:6476755509"
                  className="flex items-center gap-3 p-3 rounded-xl bg-background border border-accent/20 hover:border-accent/40 transition-colors"
                >
                  <Phone className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-xs text-foreground/70">Call or text Peter Nehaj</p>
                    <p className="text-sm font-semibold text-foreground">(647) 675-5509</p>
                  </div>
                </a>

                <a
                  href="mailto:info@nehajrenovations.com"
                  className="flex items-center gap-3 p-3 rounded-xl bg-background border border-accent/20 hover:border-accent/40 transition-colors"
                >
                  <Mail className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-xs text-foreground/70">Email directly</p>
                    <p className="text-sm font-semibold text-foreground">info@nehajrenovations.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-background border border-accent/20">
                  <MapPin className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-xs text-foreground/70">Service Area</p>
                    <p className="text-sm font-semibold text-foreground">Cochrane & Calgary, Alberta</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Interactive Form */}
          <ScrollReveal variant="slide-up" delay={0.2} className="lg:col-span-7">
            <div className="card p-8 rounded-2xl border border-accent/30 shadow-lg">
              {!form.sent ? (
                <form onSubmit={form.onSubmit} className="space-y-6">
                  {form.honeypot}
                  <input type="hidden" name="_subject" value="New Site Visit Request – Nehaj Renovations" />
                  <input type="hidden" name="subject" value="New Site Visit Request – Nehaj Renovations" />

                  {form.failed && (
                    <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm font-medium">
                      {form.error || "Your request could not be sent. Please try again."}
                    </div>
                  )}

                  <div>
                    <h3 className="text-2xl font-serif font-bold text-foreground mb-2">
                      Book Your Feasibility Visit
                    </h3>
                    <p className="text-sm text-foreground/80 font-sans">
                      Fill out this simple form to schedule your free 30-minute visit in Cochrane or Calgary.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-foreground uppercase tracking-wider mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="First and last name"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-accent/30 text-foreground text-sm focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-foreground uppercase tracking-wider mb-2">
                        Phone Number (Call / Text) *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(403) 000-0000"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-accent/30 text-foreground text-sm focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-foreground uppercase tracking-wider mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-background border border-accent/30 text-foreground text-sm focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label htmlFor="location" className="block text-xs font-semibold text-foreground uppercase tracking-wider mb-2">
                        Your Location *
                      </label>
                      <select
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-background border border-accent/30 text-foreground text-sm focus:outline-none focus:border-accent"
                      >
                        <option value="Cochrane">Cochrane, AB</option>
                        <option value="Calgary">Calgary, AB</option>
                        <option value="Nearby Area">Nearby Area</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-xs font-semibold text-foreground uppercase tracking-wider mb-2">
                      Project Type *
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-background border border-accent/30 text-foreground text-sm focus:outline-none focus:border-accent"
                    >
                      <option value="Basement Development & Refresh">Basement Development & Refresh</option>
                      <option value="Garage Transformation">Garage Transformation</option>
                      <option value="Trim & Finish Carpentry">Trim & Finish Carpentry</option>
                      <option value="Flooring & Interior Refresh">Flooring & Interior Refresh</option>
                      <option value="Bathroom & Kitchen Refresh">Bathroom & Kitchen Refresh</option>
                      <option value="Other Renovation Work">Other Renovation Work</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="notes" className="block text-xs font-semibold text-foreground uppercase tracking-wider mb-2">
                      Brief Description of Your Space
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Tell Peter a few details about your project..."
                      className="w-full px-4 py-3 rounded-xl bg-background border border-accent/30 text-foreground text-sm focus:outline-none focus:border-accent resize-none"
                    />
                  </div>

                  {/* Single CTA Button Submit */}
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="w-full py-4 px-6 rounded-xl primary-button text-primary-cta-text font-semibold text-base shadow-md hover:scale-[1.01] transition-transform cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {form.sending ? "Sending..." : "Book your free feasibility visit"}
                  </button>

                  <p className="text-xs text-center text-foreground/70">
                    No pressure. No obligations. You keep the layout sketch, whoever you hire.
                  </p>
                </form>
              ) : (
                <div className="py-12 text-center space-y-4">
                  <div className="size-16 rounded-full bg-accent/20 text-accent mx-auto flex items-center justify-center">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground">
                    Feasibility Visit Requested
                  </h3>
                  <p className="text-base text-foreground/90 max-w-md mx-auto">
                    Thank you{formData.name ? `, ${formData.name}` : ""}. Peter Nehaj will contact you shortly to confirm your 30-minute visit.
                  </p>
                  <p className="text-xs text-accent font-medium pt-2">
                    Direct phone: (647) 675-5509 • Email: info@nehajrenovations.com
                  </p>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
