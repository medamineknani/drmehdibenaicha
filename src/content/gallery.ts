import { siteConfig } from "@/config/site";
import { getProcedures } from "@/content/procedures/registry";
import type { Locale } from "@/i18n";

export type GalleryCategory = "clinic" | "environment" | "procedures";

export type GalleryItem = {
  src: string;
  alt: string;
  category: GalleryCategory;
};

/**
 * Photographs of the practice and of the professional environment.
 * Their alternative text is localised, so it follows the language of the
 * page like every other piece of content.
 */
export const environmentGallery: {
  src: string;
  category: GalleryCategory;
  alt: (typeof siteConfig.imageAlt)[keyof typeof siteConfig.imageAlt];
}[] = [
  {
    src: "/images/doctor-portrait.webp",
    category: "environment",
    alt: siteConfig.imageAlt.doctorPortrait,
  },
  {
    src: "/images/doctor-practice.webp",
    category: "environment",
    alt: siteConfig.imageAlt.doctorPractice,
  },
  {
    src: "/images/clinic-reception.webp",
    category: "clinic",
    alt: siteConfig.imageAlt.clinicReception,
  },
  {
    src: "/images/consultation.webp",
    category: "clinic",
    alt: siteConfig.imageAlt.consultationRoom,
  },
  {
    src: "/images/hero-clinic.webp",
    category: "clinic",
    alt: siteConfig.imageAlt.operatingTheatre,
  },
];

/**
 * Build the gallery for the active locale.
 *
 * The procedure illustrations are taken straight from the content registry:
 * each one illustrates the exact procedure it is filed under, and the
 * alternative text is the localised name of that procedure, so the three
 * languages always stay in step with the procedure pages. Deriving the list
 * from the registry also means that a new procedure appears in the gallery
 * without anyone having to remember to add it here.
 */
export function buildGallery(locale: Locale): GalleryItem[] {
  const items: GalleryItem[] = environmentGallery.map((item) => ({
    src: item.src,
    alt: item.alt[locale],
    category: item.category,
  }));

  for (const procedure of getProcedures(locale)) {
    items.push({
      src: procedure.image,
      alt: procedure.title,
      category: "procedures",
    });
  }

  return items;
}
