import NavbarInline from '@/components/ui/NavbarInline';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import StickyMobileBar from "@/components/sections/nehaj/StickyMobileBar";
import TopBar from "@/components/sections/nehaj/TopBar";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
    { name: "The Reframe", href: "#reframe" },
    { name: "Why Sideways", href: "#why-sideways" },
    { name: "Process", href: "#process" },
    { name: "One Project", href: "#one-project" },
    { name: "Services", href: "#services" },
    { name: "FAQ", href: "#faq" },
    { name: "Book Visit", href: "#book" },
  ];

  return (
    <StyleProvider buttonVariant="bubble" siteBackground="gridDots">
      <SiteBackgroundSlot />
      <TopBar />
      <SectionErrorBoundary name="navbar">
        <NavbarInline
          logo="Nehaj Renovations"
          navItems={navItems}
          ctaButton={{
            text: "Book your free feasibility visit",
            href: "#book",
          }}
        />
      </SectionErrorBoundary>
      <main className="flex-grow pb-16 md:pb-0">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterSimple
          brand="Nehaj Renovations"
          columns={[
            {
              title: "Contact Direct",
              items: [
                { label: "Call / Text: (647) 675-5509", href: "tel:6476755509" },
                { label: "Email: peter.nehaj@gmail.com", href: "mailto:peter.nehaj@gmail.com" },
                { label: "Owner: Peter Nehaj (Lead Carpenter)", href: "#about" },
              ],
            },
            {
              title: "Service Area",
              items: [
                { label: "Cochrane, Alberta", href: "#vsl" },
                { label: "Calgary, Alberta", href: "#vsl" },
                { label: "One project at a time", href: "#promise" },
              ],
            },
            {
              title: "Renovations",
              items: [
                { label: "Basement Development", href: "#services" },
                { label: "Garage Transformation", href: "#services" },
                { label: "Trim & Finish Carpentry", href: "#services" },
                { label: "Flooring & Interior Refresh", href: "#services" },
                { label: "Bathroom & Kitchen Refresh", href: "#services" },
              ],
            },
          ]}
          copyright="© 2026 Nehaj Renovations. All rights reserved."
          links={[
            { label: "Book Free Feasibility Visit", href: "#book" },
          ]}
        />
      </SectionErrorBoundary>
      <StickyMobileBar />
    </StyleProvider>
  );
}
