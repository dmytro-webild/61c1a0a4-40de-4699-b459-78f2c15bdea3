import { Outlet } from "react-router-dom";
import NavbarCrossMark from "@/components/navbars/NavbarCrossMark";
import FooterGlowWordmark from "@/components/sections/footer/FooterGlowWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarCrossMark
          brand="AcousticWave Solutions"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Products",
              href: "#shop"
            },
            {
              name: "Sound",
              href: "#sound"
            },
            {
              name: "Engineering",
              href: "#services"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterGlowWordmark
          brand="AcousticWave Solutions"
          note="Professional acoustic panels and soundproofing engineered for home studios, open offices, and commercial venues."
          columns={[
            {
              title: "Products",
              links: [
                {
                  text: "Acoustic Panels",
                  href: "#shop"
                },
                {
                  text: "Engineering Services",
                  href: "#services"
                },
                {
                  text: "Performance Metrics",
                  href: "#metrics"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "Featured Solutions",
                  href: "#shop"
                },
                {
                  text: "Client Testimonials",
                  href: "#testimonial"
                },
                {
                  text: "Send Inquiry",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Frequently Asked Questions",
                  href: "#faq"
                },
                {
                  text: "Get in Touch",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 AcousticWave Solutions. All rights reserved."
          wordmark={[
            "ACOUSTIC",
            "WAVE"
          ]}
        />
      </footer>
    </div>
  );
}
