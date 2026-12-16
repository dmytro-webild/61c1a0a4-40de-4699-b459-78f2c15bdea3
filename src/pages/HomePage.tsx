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
import { useLanguage } from "@/i18n/useLanguage";

export default function HomePage() {
  const { t } = useLanguage();

  const galleryImageSrcs = [
    "https://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-11723.jpg",
    "https://img.b2bpic.net/free-photo/black-background-with-rope_23-2149872559.jpg",
    "https://img.b2bpic.net/free-photo/metallic-grid-texture_1048-5586.jpg",
    "https://img.b2bpic.net/free-photo/3d-geometric-abstract-hexagonal-wallpaper-background_1048-11520.jpg",
    "https://img.b2bpic.net/free-photo/yelllow-medications-black_1150-13905.jpg",
    "https://img.b2bpic.net/free-photo/black-wall-paint-textured-background_53876-132998.jpg",
  ];

  const serviceImageSrcs = [
    "https://images.pexels.com/photos/1566308/pexels-photo-1566308.jpeg?auto=compress&w=900",
    "https://images.pexels.com/photos/9218551/pexels-photo-9218551.jpeg?auto=compress&w=900",
    "https://images.pexels.com/photos/4968683/pexels-photo-4968683.jpeg?auto=compress&w=900",
  ];

  const testimonialImageSrcs = [
    "https://img.b2bpic.net/free-photo/middle-aged-hispanic-business-person_23-2151099220.jpg",
    "https://img.b2bpic.net/free-photo/close-up-businessman-working-office_23-2147848476.jpg",
    "https://img.b2bpic.net/free-photo/business-woman-standing-with-crossed-arms_23-2148095674.jpg",
    "https://img.b2bpic.net/free-photo/businessman-working-his-office-businessperson-professional-environment_482257-32761.jpg",
  ];

  return (
    <>
      <FacetGlowBackdrop />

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
              text: t.hero.titleLine1
            },
            {
              text: t.hero.titleLine2
            }
          ]}
          primaryButton={{
            text: t.hero.primaryButton,
            href: "#shop"
          }}
          tag={t.hero.tag}
          statement={t.hero.statement}
          label={t.hero.label}
          description={t.hero.description}
          shape="acousticWave"
          introDelay={1.3}
        />
      </div>

      <div id="shop" data-webild-section="GalleryGlassRail" data-webild-section-id="GalleryGlassRail-1" data-section="shop">
        <GalleryGlassRail
          tag={t.shop.tag}
          title={t.shop.title}
          description={t.shop.description}
          items={t.shop.items.map((item, index) => ({
            title: item.title,
            meta: item.meta,
            imageSrc: galleryImageSrcs[index % galleryImageSrcs.length],
            imageAlt: item.imageAlt,
            href: "#contact",
          }))}
        />
      </div>

      <div id="sound" data-webild-section="DotRepelText" data-webild-section-id="DotRepelText-1" data-section="sound">
        <DotRepelText
          lines={t.sound.lines}
        />
      </div>

      <div id="metrics" data-webild-section="MetricsGiantCount" data-webild-section-id="MetricsGiantCount-1" data-section="metrics">
        <MetricsGiantCount
          tag={t.metrics.tag}
          title={t.metrics.title}
          items={t.metrics.items}
        />
      </div>

      <div id="services" data-webild-section="ServicesGlassFacets" data-webild-section-id="ServicesGlassFacets-1" data-section="services">
        <ServicesGlassFacets
          tag={t.services.tag}
          title={t.services.title}
          description={t.services.description}
          items={t.services.items.map((item, index) => ({
            title: item.title,
            description: item.description,
            imageSrc: serviceImageSrcs[index % serviceImageSrcs.length],
            imageAlt: item.imageAlt,
            href: "#contact",
          }))}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassQuotes" data-webild-section-id="TestimonialGlassQuotes-1" data-section="testimonial">
        <TestimonialGlassQuotes
          tag={t.testimonial.tag}
          title={t.testimonial.title}
          items={t.testimonial.items.map((item, index) => ({
            quote: item.quote,
            name: item.name,
            role: item.role,
            imageSrc: testimonialImageSrcs[index % testimonialImageSrcs.length],
            imageAlt: item.imageAlt,
          }))}
        />
      </div>

      <div id="faq" data-webild-section="FaqCrossAccordion" data-webild-section-id="FaqCrossAccordion-1" data-section="faq">
        <FaqCrossAccordion
          tag={t.faq.tag}
          title={t.faq.title}
          description={t.faq.description}
          items={t.faq.items}
        />
      </div>

      <div id="contact" data-webild-section="ContactGlassForm" data-webild-section-id="ContactGlassForm-1" data-section="contact">
        <ContactGlassForm
          title={t.contact.title}
          fields={[
            {
              name: "name",
              label: t.contact.nameLabel,
              type: "text",
              placeholder: t.contact.namePlaceholder,
            },
            {
              name: "email",
              label: t.contact.emailLabel,
              type: "email",
              placeholder: t.contact.emailPlaceholder,
            },
            {
              name: "message",
              label: t.contact.messageLabel,
              type: "textarea",
              placeholder: t.contact.messagePlaceholder,
            }
          ]}
          buttonText={t.contact.buttonText}
          successText={t.contact.successText}
          imageSrc="https://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-13928.jpg"
          imageAlt={t.contact.imageAlt}
          sendingText={t.contact.sendingText}
          errorText={t.contact.errorText}
        />
      </div>
    </>
  );
}
