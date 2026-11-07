import { Phone, Calendar } from "lucide-react";

export default function StickyMobileBar() {
  const handleBookClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("book");
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-3 bg-card/95 backdrop-blur-md border-t border-accent/30 shadow-2xl flex items-center gap-3">
      <a
        href="#book"
        onClick={handleBookClick}
        className="flex-1 py-3 px-4 rounded-xl primary-button text-primary-cta-text font-semibold text-sm flex items-center justify-center gap-2 text-center"
      >
        <Calendar className="w-4 h-4" />
        <span>Book free visit</span>
      </a>

      <a
        href="tel:6476755509"
        className="flex-1 py-3 px-4 rounded-xl secondary-button text-secondary-cta-text font-semibold text-sm flex items-center justify-center gap-2 text-center border border-accent/30"
      >
        <Phone className="w-4 h-4 text-accent" />
        <span>Call / Text</span>
      </a>
    </div>
  );
}
