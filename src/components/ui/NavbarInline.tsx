import { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "@/components/ui/Button";

interface NavbarInlineProps {
  logo: string;
  navItems: { name: string; href: string }[];
  ctaButton: { text: string; href: string };
}

const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, onClose?: () => void) => {
  if (href.startsWith("#")) {
    e.preventDefault();
    const element = document.getElementById(href.slice(1));
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  onClose?.();
};

const NavbarInline = ({ logo, navItems, ctaButton }: NavbarInlineProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
      data-section="navbar"
      className="sticky top-0 z-[1000] w-full h-[80px] bg-[#F7F7F5]/95 backdrop-blur-md border-b border-[#D6D5D0] transition-colors"
    >
      <div className="w-content-width mx-auto h-full flex items-center justify-between">
        {/* Logo */}
        <a
          href="/"
          className="text-xl md:text-2xl font-serif font-bold text-[#1C2023] tracking-tight hover:opacity-90 transition-opacity"
        >
          {logo}
        </a>

        {/* Desktop Single-Line Nav Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-sm font-medium text-[#1C2023]/80 hover:text-[#1C2023] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#243D36] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block">
          <Button
            text={ctaButton.text}
            href={ctaButton.href}
            variant="primary"
            animate={false}
            className="text-sm font-semibold py-2.5 px-5 bg-[#1C2023] text-[#F7F7F5] rounded-full hover:bg-[#243D36] transition-colors"
          />
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#1C2023] hover:text-[#243D36] focus:outline-none"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-[80px] left-0 w-full bg-[#F7F7F5] border-b border-[#D6D5D0] shadow-xl py-6 px-6 flex flex-col gap-5 z-50">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href, () => setMobileMenuOpen(false))}
              className="text-base font-medium text-[#1C2023] hover:text-[#243D36] transition-colors py-1 border-b border-[#D6D5D0]/40"
            >
              {item.name}
            </a>
          ))}
          <div className="pt-2">
            <Button
              text={ctaButton.text}
              href={ctaButton.href}
              variant="primary"
              animate={false}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 bg-[#1C2023] text-[#F7F7F5] rounded-full hover:bg-[#243D36] font-semibold"
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default NavbarInline;
