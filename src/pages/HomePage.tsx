import HeroGlassCube from "@/components/sections/hero/HeroGlassCube";
import GalleryGlassRail from "@/components/sections/gallery/GalleryGlassRail";
import DotRepelText from "@/components/showcase/DotRepelText";
import MetricsGiantCount from "@/components/sections/metrics/MetricsGiantCount";
import ServicesGlassFacets from "@/components/sections/features/ServicesGlassFacets";
import TestimonialGlassQuotes from "@/components/sections/testimonial/TestimonialGlassQuotes";
import FaqCrossAccordion from "@/components/sections/faq/FaqCrossAccordion";
import ContactGlassForm from "@/components/sections/contact/ContactGlassForm";
import FacetGlowBackdrop from "@/components/kit/FacetGlowBackdrop";
import LoaderGlowRise from "@/components/loaders/LoaderGlowRise";

export default function HomePage() {
  return (
    <>
      <FacetGlowBackdrop

      />

      <LoaderGlowRise
        wordmark={[
          "AcousticWave",
          "Solutions"
        ]}
        introDelay={1.3}
      />

      <div id="home" data-webild-section="HeroGlassCube" data-webild-section-id="HeroGlassCube-1" data-section="home">
        <HeroGlassCube
          titleLines={[
            {
              text: "Acoustique de précision"
            },
            {
              text: "pour espaces modernes"
            }
          ]}
          primaryButton={{
            text: "Explorer les produits",
            href: "#shop"
          }}
          tag="Panneaux acoustiques"
          statement="Conçus pour une clarté acoustique pure."
          label="Solutions Acoustiques"
          description="Transformez votre espace avec des panneaux de précision conçus pour le contrôle du son."
          shape="acousticWave"
          introDelay={1.3}
        />
      </div>

      <div id="shop" data-webild-section="GalleryGlassRail" data-webild-section-id="GalleryGlassRail-1" data-section="shop">
        <GalleryGlassRail
          tag="Gamme Acoustique"
          title="Solutions acoustiques haut de gamme"
          description="Panneaux d'absorption acoustique haute performance alliant insonorisation de qualité studio et finitions architecturales élégantes."
          items={[
            {
              title: "Panneau à tasseaux classique",
              meta: "Tasseaux bois",
              imageSrc: "https://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-11723.jpg",
              imageAlt: "Photo de motif de texture métallique",
              href: "#contact"
            },
            {
              title: "Dalle acoustique textile",
              meta: "Tissu doux",
              imageSrc: "https://img.b2bpic.net/free-photo/black-background-with-rope_23-2149872559.jpg",
              imageAlt: "Fond noir avec corde",
              href: "#contact"
            },
            {
              title: "Grille studio hexagonale",
              meta: "Grille mousse",
              imageSrc: "https://img.b2bpic.net/free-photo/metallic-grid-texture_1048-5586.jpg",
              imageAlt: "Texture de grille métallique",
              href: "#contact"
            },
            {
              title: "Panneau à bords géométriques",
              meta: "Dalle modulaire",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-geometric-abstract-hexagonal-wallpaper-background_1048-11520.jpg",
              imageAlt: "Fond abstrait géométrique hexagonal 3D",
              href: "#contact"
            },
            {
              title: "Absorbeur Studio Pro",
              meta: "Haute densité",
              imageSrc: "https://img.b2bpic.net/free-photo/yelllow-medications-black_1150-13905.jpg",
              imageAlt: "Éléments jaunes sur fond noir",
              href: "#contact"
            },
            {
              title: "Surface architecturale",
              meta: "Finition texturée",
              imageSrc: "https://img.b2bpic.net/free-photo/black-wall-paint-textured-background_53876-132998.jpg",
              imageAlt: "Fond texturé de peinture murale noire",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="sound" data-webild-section="DotRepelText" data-webild-section-id="DotRepelText-1" data-section="sound">
        <DotRepelText
          lines={[
            "SON PUR",
            "ZÉRO ÉCHO"
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsGiantCount" data-webild-section-id="MetricsGiantCount-1" data-section="metrics">
        <MetricsGiantCount
          tag="Résultats prouvés"
          title="Pourquoi choisir AcousticWave"
          items={[
            {
              value: "95%",
              label: "Absorption acoustique maximale"
            },
            {
              value: "500+",
              label: "Projets réalisés"
            },
            {
              value: "20+",
              label: "Années d'expérience"
            },
            {
              value: "100%",
              label: "Précision sur mesure"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesGlassFacets" data-webild-section-id="ServicesGlassFacets-1" data-section="services">
        <ServicesGlassFacets
          tag="Notre expertise"
          title="Ingénierie acoustique de pointe"
          description="Solutions d'insonorisation sur mesure et panneaux acoustiques personnalisés pour studios résidentiels, bureaux et espaces commerciaux."
          items={[
            {
              title: "Panneaux muraux",
              description: "Panneaux d'absorption acoustique conçus pour éliminer les réverbérations et échos nuisibles.",
              imageSrc: "https://images.pexels.com/photos/1566308/pexels-photo-1566308.jpeg?auto=compress&w=900",
              imageAlt: "Pièce céramique sur un comptoir",
              href: "#contact"
            },
            {
              title: "Traitement de plafond",
              description: "Solutions d'isolation suspendues et îlots acoustiques apportant clarté et confort sonore.",
              imageSrc: "https://images.pexels.com/photos/9218551/pexels-photo-9218551.jpeg?auto=compress&w=900",
              imageAlt: "Bureau minimaliste près d'une grande fenêtre",
              href: "#contact"
            },
            {
              title: "Projets sur mesure",
              description: "Études acoustiques et créations personnalisées adaptées à l'architecture unique de votre espace.",
              imageSrc: "https://images.pexels.com/photos/4968683/pexels-photo-4968683.jpeg?auto=compress&w=900",
              imageAlt: "Échantillons de couleurs sur marbre",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassQuotes" data-webild-section-id="TestimonialGlassQuotes-1" data-section="testimonial">
        <TestimonialGlassQuotes
          tag="Témoignages"
          title="La confiance des professionnels"
          items={[
            {
              quote: "Les panneaux d'insonorisation ont réduit la réverbération dans notre studio d'enregistrement principal instantanément. La clarté sonore pour le mixage est incroyable.",
              name: "Chloe Okafor",
              role: "Propriétaire de studio",
              imageSrc: "https://img.b2bpic.net/free-photo/middle-aged-hispanic-business-person_23-2151099220.jpg",
              imageAlt: "Professionnel d'origine hispanique"
            },
            {
              quote: "Les panneaux AcousticWave ont apporté une absorption acoustique précise et une esthétique élégante à notre projet de bureaux commerciaux.",
              name: "Callum Patel",
              role: "Architecte commercial",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-businessman-working-office_23-2147848476.jpg",
              imageAlt: "Homme d'affaires travaillant dans un bureau"
            },
            {
              quote: "La précision d'écoute de notre studio s'est considérablement améliorée après l'installation de ces panneaux acoustiques. Une qualité vraiment exceptionnelle.",
              name: "Jessica Walsh",
              role: "Productrice de musique",
              imageSrc: "https://img.b2bpic.net/free-photo/business-woman-standing-with-crossed-arms_23-2148095674.jpg",
              imageAlt: "Femme d'affaires debout les bras croisés"
            },
            {
              quote: "Les finitions sur mesure s'intègrent parfaitement à notre concept de design tout en éliminant tous les échos flottants dans la salle.",
              name: "Liam Foster",
              role: "Designer d'intérieur",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-working-his-office-businessperson-professional-environment_482257-32761.jpg",
              imageAlt: "Homme d'affaires travaillant dans son bureau"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCrossAccordion" data-webild-section-id="FaqCrossAccordion-1" data-section="faq">
        <FaqCrossAccordion
          tag="Assistance"
          title="Foire aux questions"
          description="Trouvez des réponses rapides aux questions fréquentes sur l'installation, les matériaux et l'efficacité des panneaux."
          items={[
            {
              title: "Les panneaux acoustiques aident-ils réellement à l'insonorisation ?",
              description: "Nos panneaux absorbent les réflexions sonores, réduisant considérablement l'écho, la réverbération et le bruit ambiant dans les logements, studios et locaux commerciaux."
            },
            {
              title: "Comment installer les panneaux AcousticWave sur mon mur ?",
              description: "La plupart des panneaux sont livrés avec les fixations nécessaires ou un adhésif haute résistance pour une installation simple aux murs et plafonds."
            },
            {
              title: "Vos matériaux acoustiques sont-ils certifiés anti-feu pour les espaces commerciaux ?",
              description: "Tous nos panneaux acoustiques répondent aux normes de sécurité incendie en vigueur, ce qui les rend parfaitement sûrs pour les établissements publics et résidentiels."
            },
            {
              title: "Puis-je commander des dimensions et des finitions en tissu sur mesure ?",
              description: "Oui, nous concevons des solutions acoustiques personnalisées selon les dimensions exactes de votre pièce, vos préférences de formes et vos choix de couleurs de tissus."
            },
            {
              title: "Quel indice d'absorption acoustique vos panneaux atteignent-ils ?",
              description: "Conçus avec un cœur à haute densité, nos panneaux acoustiques absorbent jusqu'à 95 % des réflexions pour offrir une clarté sonore optimale dans tout espace."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactGlassForm" data-webild-section-id="ContactGlassForm-1" data-section="contact">
        <ContactGlassForm
          title="Demander une solution acoustique sur mesure"
          fields={[
            {
              name: "name",
              label: "Nom complet",
              type: "text",
              placeholder: "Entrez votre nom complet"
            },
            {
              name: "email",
              label: "Adresse e-mail",
              type: "email",
              placeholder: ""
            },
            {
              name: "message",
              label: "Détails de votre espace",
              type: "textarea",
              placeholder: "Décrivez votre pièce et vos besoins en contrôle acoustique"
            }
          ]}
          buttonText="Envoyer la demande"
          successText="Merci. Notre équipe acoustique vous répondra sous un jour ouvrable."
          imageSrc="https://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-13928.jpg"
          imageAlt="Photo de motif de texture métallique"
          sendingText="Envoi de la demande en cours..."
          errorText="Échec de l'envoi. Veuillez réessayer."
        />
      </div>
    </>
  );
}
