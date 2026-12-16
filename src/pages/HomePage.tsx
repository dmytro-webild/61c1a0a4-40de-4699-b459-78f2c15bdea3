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
              text: "Precision sound"
            },
            {
              text: "for modern spaces"
            }
          ]}
          primaryButton={{
            text: "Explore products",
            href: "#shop"
          }}
          tag="Acoustic panels"
          statement="Engineered for pure acoustic clarity."
          label="Acoustic Solutions"
          description="Transform your space with precision panels engineered for sound control."
          shape="acousticDiscPanel"
          introDelay={1.3}
        />
      </div>

      <div id="shop" data-webild-section="GalleryGlassRail" data-webild-section-id="GalleryGlassRail-1" data-section="shop">
        <GalleryGlassRail
          tag="Acoustic Line"
          title="Premium Acoustic Solutions"
          description="Engineered sound absorption panels combining studio-grade noise control with elegant architectural finishes."
          items={[
            {
              title: "Velvet Circular Panel",
              meta: "3D Acoustic Disc",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NW0ADWcCBXT1gWsgetmq9SQT4q/uploaded-1797425925705-knabreqo.jpg",
              imageAlt: "Circular purple velvet acoustic panel mounted on wall",
              href: "#contact"
            },
            {
              title: "Classic Slat Panel",
              meta: "Wood Slat",
              imageSrc: "https://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-11723.jpg",
              imageAlt: "Photo of metal texture pattern",
              href: "#contact"
            },
            {
              title: "Fabric Acoustic Tile",
              meta: "Soft Fabric",
              imageSrc: "https://img.b2bpic.net/free-photo/black-background-with-rope_23-2149872559.jpg",
              imageAlt: "Black background with rope",
              href: "#contact"
            },
            {
              title: "Hexagon Studio Grid",
              meta: "Foam Grid",
              imageSrc: "https://img.b2bpic.net/free-photo/metallic-grid-texture_1048-5586.jpg",
              imageAlt: "Metallic grid texture",
              href: "#contact"
            },
            {
              title: "Geometric Edge Panel",
              meta: "Modular Tile",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-geometric-abstract-hexagonal-wallpaper-background_1048-11520.jpg",
              imageAlt: "3D Geometric Abstract Hexagonal Wallpaper Background",
              href: "#contact"
            },
            {
              title: "Studio Pro Absorber",
              meta: "High Density",
              imageSrc: "https://img.b2bpic.net/free-photo/yelllow-medications-black_1150-13905.jpg",
              imageAlt: " yelllow medications in black",
              href: "#contact"
            },
            {
              title: "Architectural Surface",
              meta: "Textured Finish",
              imageSrc: "https://img.b2bpic.net/free-photo/black-wall-paint-textured-background_53876-132998.jpg",
              imageAlt: "Black wall paint textured background",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="sound" data-webild-section="DotRepelText" data-webild-section-id="DotRepelText-1" data-section="sound">
        <DotRepelText
          lines={[
            "PURE SOUND",
            "ZERO ECHO"
          ]}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsGiantCount" data-webild-section-id="MetricsGiantCount-1" data-section="metrics">
        <MetricsGiantCount
          tag="Proven Results"
          title="Why Choose AcousticWave"
          items={[
            {
              value: "95%",
              label: "Peak sound absorption"
            },
            {
              value: "500+",
              label: "Projects completed"
            },
            {
              value: "20+",
              label: "Years of experience"
            },
            {
              value: "100%",
              label: "Custom design precision"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesGlassFacets" data-webild-section-id="ServicesGlassFacets-1" data-section="services">
        <ServicesGlassFacets
          tag="Why Us"
          title="Unrivaled Acoustic Engineering"
          description="Engineered soundproofing solutions and custom acoustic panels for home studios, offices, and commercial spaces."
          items={[
            {
              title: "Objects",
              description: "Vases, bowls and weights in small runs of fifty.",
              imageSrc: "https://images.pexels.com/photos/1566308/pexels-photo-1566308.jpeg?auto=compress&w=900",
              imageAlt: "A ceramic piece on a counter",
              href: "#"
            },
            {
              title: "Lighting",
              description: "Cast glass shades that colour a room from inside.",
              imageSrc: "https://images.pexels.com/photos/9218551/pexels-photo-9218551.jpeg?auto=compress&w=900",
              imageAlt: "A minimal desk by a big window",
              href: "#"
            },
            {
              title: "Commissions",
              description: "One piece, made for one space, from the first sketch.",
              imageSrc: "https://images.pexels.com/photos/4968683/pexels-photo-4968683.jpeg?auto=compress&w=900",
              imageAlt: "Colour swatches on marble",
              href: "#"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassQuotes" data-webild-section-id="TestimonialGlassQuotes-1" data-section="testimonial">
        <TestimonialGlassQuotes
          tag="Client Voices"
          title="Trusted by Professionals"
          items={[
            {
              quote: "The soundproofing panels reduced reverberation in our main recording room instantly. Audio clarity for mixing is now phenomenal.",
              name: "Chloe Okafor",
              role: "Studio Owner",
              imageSrc: "https://img.b2bpic.net/free-photo/middle-aged-hispanic-business-person_23-2151099220.jpg",
              imageAlt: "Middle aged hispanic business person"
            },
            {
              quote: "AcousticWave panels delivered both precise acoustic absorption and sleek aesthetics for our flagship commercial office project.",
              name: "Callum Patel",
              role: "Commercial Architect",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-businessman-working-office_23-2147848476.jpg",
              imageAlt: "Close-up of a businessman working in office"
            },
            {
              quote: "Our studio monitoring accuracy improved dramatically after installing these engineered acoustic panels. Truly world-class quality.",
              name: "Jessica Walsh",
              role: "Music Producer",
              imageSrc: "https://img.b2bpic.net/free-photo/business-woman-standing-with-crossed-arms_23-2148095674.jpg",
              imageAlt: "Business woman standing with crossed arms"
            },
            {
              quote: "The custom panel finishes integrated seamlessly into our design scheme while eliminating all harsh flutter echoes in the hall.",
              name: "Liam Foster",
              role: "Interior Designer",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-working-his-office-businessperson-professional-environment_482257-32761.jpg",
              imageAlt: "Businessman working at his office. Businessperson in professional environment"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCrossAccordion" data-webild-section-id="FaqCrossAccordion-1" data-section="faq">
        <FaqCrossAccordion
          tag="Support"
          title="Frequently Asked Questions"
          description="Find quick answers to common questions about installation, material, and panel performance."
          items={[
            {
              title: "Do acoustic panels actually help with soundproofing?",
              description: "Our panels absorb sound reflections, significantly reducing echo, reverberation, and room noise in homes, studios, and commercial spaces."
            },
            {
              title: "How do I install AcousticWave panels on my wall?",
              description: "Most panels come complete with mounting hardware or heavy-duty adhesive backing for straightforward wall and ceiling installation."
            },
            {
              title: "Are your acoustic materials fire rated for commercial spaces?",
              description: "All our acoustic panels meet standard fire safety certification requirements, making them safe for both public and residential environments."
            },
            {
              title: "Can I order custom panel dimensions and fabric finishes?",
              description: "Yes, we craft custom acoustic solutions tailored to your specific room dimensions, shape preferences, and architectural fabric colors."
            },
            {
              title: "What sound absorption rating do your panels achieve?",
              description: "Engineered with high-density cores, our acoustic panels absorb 95% of reflection to deliver optimal sound clarity across any space."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactGlassForm" data-webild-section-id="ContactGlassForm-1" data-section="contact">
        <ContactGlassForm
          title="Request Custom Acoustic Solution"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              placeholder: "Enter your full name"
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              placeholder: "you@example.com"
            },
            {
              name: "message",
              label: "Space Details",
              type: "textarea",
              placeholder: "Describe room and noise control needs"
            }
          ]}
          buttonText="Send Inquiry"
          successText="Thank you. Our acoustic team will reply within one business day."
          imageSrc="https://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-13928.jpg"
          imageAlt="Photo of metal texture pattern"
          sendingText="Sending inquiry..."
          errorText="Submission failed. Please try again."
        />
      </div>
    </>
  );
}
