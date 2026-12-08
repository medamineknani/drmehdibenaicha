import type { Locale } from "@/i18n";
import type { Procedure } from "./types";
import { procedureKey } from "./types";

import estheticFr from "./esthetic.fr";
import medecineFr from "./medecine.fr";
import dermatologieFr from "./dermatologie.fr";
import reconstructriceFr from "./reconstructrice.fr";
import orthognatiqueFr from "./orthognatique.fr";
import traumatologiqueFr from "./traumatologique.fr";

import estheticAr from "./esthetic.ar";
import medecineAr from "./medecine.ar";
import dermatologieAr from "./dermatologie.ar";
import reconstructriceAr from "./reconstructrice.ar";
import orthognatiqueAr from "./orthognatique.ar";
import traumatologiqueAr from "./traumatologique.ar";

import estheticEn from "./esthetic.en";
import medecineEn from "./medecine.en";
import dermatologieEn from "./dermatologie.en";
import reconstructriceEn from "./reconstructrice.en";
import orthognatiqueEn from "./orthognatique.en";
import traumatologiqueEn from "./traumatologique.en";

/**
 * Every procedure, per locale.
 *
 * The French set is the reference: it defines the slugs and the ordering.
 * The Arabic set mirrors it one-to-one, so a slug always resolves in every
 * locale and the language switcher keeps the visitor on the same page.
 */
const proceduresByLocale: Record<Locale, Procedure[]> = {
  fr: [
    ...estheticFr,
    ...medecineFr,
    ...dermatologieFr,
    ...reconstructriceFr,
    ...orthognatiqueFr,
    ...traumatologiqueFr,
  ],
  ar: [
    ...estheticAr,
    ...medecineAr,
    ...dermatologieAr,
    ...reconstructriceAr,
    ...orthognatiqueAr,
    ...traumatologiqueAr,
  ],
  // English mirrors the French set one-to-one, so every slug resolves and the
  // language switcher keeps the visitor on the same page.
  en: [
    ...estheticEn,
    ...medecineEn,
    ...dermatologieEn,
    ...reconstructriceEn,
    ...orthognatiqueEn,
    ...traumatologiqueEn,
  ],
};

/** All procedures of a locale, in editorial order. */
export function getProcedures(locale: Locale): Procedure[] {
  return proceduresByLocale[locale] ?? proceduresByLocale.fr;
}

/** All procedures of a locale belonging to one specialty. */
export function getProceduresByCategory(
  locale: Locale,
  category: string,
): Procedure[] {
  return getProcedures(locale).filter((procedure) => procedure.category === category);
}

/** Procedures highlighted on the homepage and on the category page. */
export function getFeaturedProcedures(locale: Locale): Procedure[] {
  return getProcedures(locale).filter((procedure) => procedure.featured);
}

/**
 * Look a procedure up by its slug, optionally restricted to a specialty.
 * The slug alone is unique across the site, so the category is only used to
 * disambiguate URLs of the form `/<locale>/<category>/<slug>`.
 */
export function getProcedure(
  locale: Locale,
  slug: string,
  category?: string,
): Procedure | undefined {
  const list = getProcedures(locale);
  return (
    list.find((procedure) => procedure.slug === slug && (!category || procedure.category === category)) ??
    list.find((procedure) => procedure.slug === slug)
  );
}

/** Stable key of a procedure, used for React keys and cross-locale lookups. */
export function getProcedureKey(locale: Locale, slug: string): string {
  const procedure = getProcedure(locale, slug);
  return procedureKey(procedure?.category ?? "chirurgie-esthetique", slug);
}

/** Neighbouring procedures of the same specialty, for the detail page. */
export function getRelatedProcedures(
  locale: Locale,
  slug: string,
  limit = 3,
): Procedure[] {
  const current = getProcedure(locale, slug);
  if (!current) return [];
  return getProceduresByCategory(locale, current.category)
    .filter((procedure) => procedure.slug !== slug)
    .slice(0, limit);
}

/** Every slug known to the registry, for static generation. */
export function getAllProcedureSlugs(locale: Locale): string[] {
  return getProcedures(locale).map((procedure) => procedure.slug);
}

/** Every category that actually holds procedures, for the navigation. */
export function getUsedCategories(locale: Locale): string[] {
  const seen: string[] = [];
  for (const procedure of getProcedures(locale)) {
    if (!seen.includes(procedure.category)) seen.push(procedure.category);
  }
  return seen;
}

export type { Procedure } from "./types";
export { procedureKey } from "./types";
