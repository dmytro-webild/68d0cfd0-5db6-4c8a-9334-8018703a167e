import { Phone } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-accent text-primary-cta-text py-2 px-4 text-center font-medium text-xs sm:text-sm z-[1001] relative border-b border-accent/20">
      <div className="w-content-width mx-auto flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap text-center">
        <span>Serving Cochrane &amp; Calgary</span>
        <span className="opacity-60 hidden sm:inline">•</span>
        <span className="inline-flex items-center gap-1">
          <Phone className="w-3.5 h-3.5 inline shrink-0" />
          Call or text{" "}
          <a
            href="tel:6476755509"
            className="underline font-bold hover:opacity-90 transition-opacity ml-0.5"
          >
            (647) 675-5509
          </a>
        </span>
        <span className="opacity-60">—</span>
        <span>you&apos;ll get Peter, not a call centre.</span>
      </div>
    </div>
  );
}
