import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import IndentTitle from "@/components/kit/IndentTitle";
import { useKitMotion } from "@/components/kit/kitMotion";
import SpatialCardSlider, { type SpatialCardItem } from "@/components/showcase/SpatialCardSlider";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Work = {
  title: string;
  meta?: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
  href?: string;
};

type GalleryGlassRailProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: Work[];
  ariaLabel?: string;
  className?: string;
};

const GalleryGlassRail = ({
  tag = "Acoustic Line",
  title = "Premium Acoustic Solutions",
  description = "Engineered sound absorption panels combining studio-grade noise control with elegant architectural finishes.",
  items = [
    { title: "Classic Slat Panel", meta: "Wood Slat", imageSrc: "https://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-11723.jpg", imageAlt: "Classic Slat Panel", href: "#contact" },
    { title: "Fabric Acoustic Tile", meta: "Soft Fabric", imageSrc: "https://img.b2bpic.net/free-photo/black-background-with-rope_23-2149872559.jpg", imageAlt: "Fabric Acoustic Tile", href: "#contact" },
    { title: "Hexagon Studio Grid", meta: "Foam Grid", imageSrc: "https://img.b2bpic.net/free-photo/metallic-grid-texture_1048-5586.jpg", imageAlt: "Hexagon Studio Grid", href: "#contact" },
    { title: "Geometric Edge Panel", meta: "Modular Tile", imageSrc: "https://img.b2bpic.net/free-photo/3d-geometric-abstract-hexagonal-wallpaper-background_1048-11520.jpg", imageAlt: "Geometric Edge Panel", href: "#contact" },
    { title: "Studio Pro Absorber", meta: "High Density", imageSrc: "https://img.b2bpic.net/free-photo/yelllow-medications-black_1150-13905.jpg", imageAlt: "Studio Pro Absorber", href: "#contact" },
    { title: "Architectural Surface", meta: "Textured Finish", imageSrc: "https://img.b2bpic.net/free-photo/black-wall-paint-textured-background_53876-132998.jpg", imageAlt: "Architectural Surface", href: "#contact" },
  ],
  ariaLabel,
  className,
}: GalleryGlassRailProps) => {
  const kit = useKitMotion();
  const reduce = useReducedMotion();

  const sliderItems: SpatialCardItem[] = items.map((item) => ({
    title: item.title,
    meta: item.meta,
    description: item.description,
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt,
    href: item.href,
  }));

  return (
    <section data-scene aria-label={ariaLabel ?? title} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)] mb-8">
        <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-12 lg:gap-x-[var(--gap)]">
          {tag && <p className="text-[length:var(--text-label)] text-muted-foreground lg:col-span-3 lg:pt-[0.55em]">{tag}</p>}
          <IndentTitle text={title} className="text-[length:var(--text-h1)] lg:col-span-5 lg:col-start-4" />
          {description && (
            <p className="max-w-[24rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground lg:col-span-3 lg:col-start-10 lg:self-end">
              {description}
            </p>
          )}
        </div>
        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "0px 0px -6% 0px" }}
          transition={{ duration: kit.slow, ease: kit.ease }}
          className="mt-[clamp(1.5rem,3vw,3rem)] h-px origin-left bg-border"
        />
      </div>

      <SpatialCardSlider
        items={sliderItems}
        autoplay={4}
        ariaLabel={ariaLabel ?? title}
      />
    </section>
  );
};

export default GalleryGlassRail;
