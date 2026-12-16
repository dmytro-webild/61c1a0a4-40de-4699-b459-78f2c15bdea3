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
    { title: "Classic Slat Panel", meta: "Wood Slat", imageSrc: "https://img.b2bpic.net/free-photo/old-wood-background_1232-2560.jpg", imageAlt: "Old wood background", href: "#contact" },
    { title: "Fabric Acoustic Tile", meta: "Soft Fabric", imageSrc: "https://img.b2bpic.net/free-photo/wooden-flooring-textured-background-design_53876-90161.jpg", imageAlt: "Wooden flooring textured background design", href: "#contact" },
    { title: "Hexagon Studio Grid", meta: "Foam Grid", imageSrc: "https://img.b2bpic.net/free-photo/abstract-metal-texture-background_1048-7482.jpg", imageAlt: "Abstract metal texture background", href: "#contact" },
    { title: "Geometric Edge Panel", meta: "Modular Tile", imageSrc: "https://img.b2bpic.net/free-photo/3d-elegant-geometrical-textures-backgrounds_23-2149073295.jpg", imageAlt: "3d elegant geometrical textures backgrounds", href: "#contact" },
    { title: "Studio Pro Absorber", meta: "High Density", imageSrc: "https://img.b2bpic.net/free-photo/background-with-grid-glass-texture_53876-125892.jpg", imageAlt: "Background with grid glass texture", href: "#contact" },
    { title: "Architectural Surface", meta: "Textured Finish", imageSrc: "https://img.b2bpic.net/free-photo/background-with-metallic-grid-line-texture_52683-110686.jpg", imageAlt: "Background with metallic grid line texture", href: "#contact" },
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
