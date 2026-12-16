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
              name: "Accueil",
              href: "#home"
            },
            {
              name: "Produits",
              href: "#shop"
            },
            {
              name: "Son",
              href: "#sound"
            },
            {
              name: "Ingénierie",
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
          note="Panneaux acoustiques professionnels et insonorisation conçus pour les studios à domicile, les bureaux ouverts et les espaces commerciaux."
          columns={[
            {
              title: "Produits",
              links: [
                {
                  text: "Panneaux acoustiques",
                  href: "#shop"
                },
                {
                  text: "Services d'ingénierie",
                  href: "#services"
                },
                {
                  text: "Performances & métriques",
                  href: "#metrics"
                }
              ]
            },
            {
              title: "Entreprise",
              links: [
                {
                  text: "Solutions vedettes",
                  href: "#shop"
                },
                {
                  text: "Témoignages clients",
                  href: "#testimonial"
                },
                {
                  text: "Demande de devis",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Assistance",
              links: [
                {
                  text: "Foire aux questions",
                  href: "#faq"
                },
                {
                  text: "Nous contacter",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 AcousticWave Solutions. Tous droits réservés."
          wordmark={[
            "ACOUSTIC",
            "WAVE"
          ]}
        />
      </footer>
    </div>
  );
}
