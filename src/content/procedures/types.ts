import type { SpecialtySlug } from "@/content/specialties";

export type ProcedureSection = {
  /** Anchor id used by the in-page table of contents. */
  id: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
};

export type ProcedureFaq = {
  question: string;
  answer: string;
};

export type ProcedurePractical = {
  duration: string;
  anesthesia: string;
  setting: string;
  results: string;
};

export type Procedure = {
  slug: string;
  category: SpecialtySlug;
  title: string;
  /** Short summary used on cards and in listings. */
  excerpt: string;
  image: string;
  imageAlt: string;
  /** Highlighted on the homepage and on the category page. */
  featured?: boolean;
  practical: ProcedurePractical;
  sections: ProcedureSection[];
  faqs: ProcedureFaq[];
  seo: { title: string; description: string };
};

/** Stable key of a procedure inside the content registry. */
export function procedureKey(category: string, slug: string): string {
  return `${category}/${slug}`;
}
