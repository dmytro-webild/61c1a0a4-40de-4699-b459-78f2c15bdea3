import { Outlet } from "react-router-dom";
import NavbarCrossMark from "@/components/navbars/NavbarCrossMark";
import FooterGlowWordmark from "@/components/sections/footer/FooterGlowWordmark";
import { useLanguage } from "@/i18n/useLanguage";

export default function Layout() {
  const { t } = useLanguage();

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarCrossMark
          brand="AcousticWave Solutions"
          navItems={[
            {
              name: t.nav.home,
              href: "#home",
            },
            {
              name: t.nav.products,
              href: "#shop",
            },
            {
              name: t.nav.sound,
              href: "#sound",
            },
            {
              name: t.nav.engineering,
              href: "#services",
            },
            {
              name: t.nav.faq,
              href: "#faq",
            },
            {
              name: t.nav.contact,
              href: "#contact",
            },
          ]}
          primaryButton={{
            text: t.nav.getQuote,
            href: "#contact",
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterGlowWordmark
          brand="AcousticWave Solutions"
          note={t.footer.note}
          columns={[
            {
              title: t.footer.productsTitle,
              links: [
                {
                  text: t.footer.panels,
                  href: "#shop",
                },
                {
                  text: t.footer.servicesLink,
                  href: "#services",
                },
                {
                  text: t.footer.metricsLink,
                  href: "#metrics",
                },
              ],
            },
            {
              title: t.footer.companyTitle,
              links: [
                {
                  text: t.footer.featuredSolutions,
                  href: "#shop",
                },
                {
                  text: t.footer.testimonialsLink,
                  href: "#testimonial",
                },
                {
                  text: t.footer.quoteLink,
                  href: "#contact",
                },
              ],
            },
            {
              title: t.footer.supportTitle,
              links: [
                {
                  text: t.footer.faqLink,
                  href: "#faq",
                },
                {
                  text: t.footer.contactLink,
                  href: "#contact",
                },
              ],
            },
          ]}
          copyright={t.footer.copyright}
          wordmark={["ACOUSTIC", "WAVE"]}
        />
      </footer>
    </div>
  );
}
