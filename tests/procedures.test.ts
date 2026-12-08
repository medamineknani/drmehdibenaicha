import { describe, expect, it } from "vitest";
import {
  getAllProcedureSlugs,
  getFeaturedProcedures,
  getProcedure,
  getProcedures,
  getProceduresByCategory,
  getRelatedProcedures,
  getUsedCategories,
} from "@/content/procedures/registry";
import { specialties } from "@/content/specialties";
import { locales } from "@/i18n";

/**
 * The procedure registry is the backbone of the site: every card, every
 * detail page and every sitemap entry is derived from it. These tests guard
 * the invariants the UI relies on.
 */
describe("procedure registry", () => {
  it("exposes the same number of procedures in every locale", () => {
    const counts = locales.map((locale) => getProcedures(locale).length);
    expect(new Set(counts).size).toBe(1);
    expect(counts[0]).toBeGreaterThan(0);
  });

  it("publishes every authored procedure", () => {
    expect(getProcedures("fr")).toHaveLength(27);
    expect(getProcedures("ar")).toHaveLength(27);
  });

  it("uses unique slugs", () => {
    for (const locale of locales) {
      const slugs = getAllProcedureSlugs(locale);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it("resolves every slug in every locale", () => {
    const reference = getAllProcedureSlugs("fr");
    for (const locale of locales) {
      expect(getAllProcedureSlugs(locale).sort()).toEqual([...reference].sort());
      for (const slug of reference) {
        expect(getProcedure(locale, slug)).toBeDefined();
      }
    }
  });

  it("keeps the same category for a slug in every locale", () => {
    for (const slug of getAllProcedureSlugs("fr")) {
      const fr = getProcedure("fr", slug);
      const ar = getProcedure("ar", slug);
      expect(ar?.category).toBe(fr?.category);
    }
  });

  it("only uses known specialties as categories", () => {
    const known = new Set(specialties.map((specialty) => specialty.slug));
    for (const locale of locales) {
      for (const procedure of getProcedures(locale)) {
        expect(known.has(procedure.category)).toBe(true);
      }
    }
  });

  it("assigns every specialty at least one procedure", () => {
    for (const specialty of specialties) {
      expect(getProceduresByCategory("fr", specialty.slug).length).toBeGreaterThan(0);
      expect(getProceduresByCategory("ar", specialty.slug).length).toBeGreaterThan(0);
    }
  });

  it("returns the same categories in every locale", () => {
    expect(getUsedCategories("ar").sort()).toEqual(getUsedCategories("fr").sort());
  });

  it("has a complete record for every procedure", () => {
    for (const locale of locales) {
      for (const procedure of getProcedures(locale)) {
        const where = `${locale}/${procedure.slug}`;

        expect(procedure.title.length, where).toBeGreaterThan(2);
        expect(procedure.excerpt.length, where).toBeGreaterThan(20);
        expect(procedure.imageAlt.length, where).toBeGreaterThan(5);
        expect(procedure.image.startsWith("/images/"), where).toBe(true);
        expect(procedure.sections.length, where).toBeGreaterThan(0);
        expect(procedure.faqs.length, where).toBeGreaterThan(0);

        for (const section of procedure.sections) {
          expect(section.id.length, where).toBeGreaterThan(0);
          expect(section.title.length, where).toBeGreaterThan(0);
          expect(
            (section.paragraphs?.length ?? 0) + (section.list?.length ?? 0),
            where,
          ).toBeGreaterThan(0);
        }

        for (const faq of procedure.faqs) {
          expect(faq.question.length, where).toBeGreaterThan(5);
          expect(faq.answer.length, where).toBeGreaterThan(20);
        }

        expect(procedure.practical.duration.length, where).toBeGreaterThan(0);
        expect(procedure.practical.anesthesia.length, where).toBeGreaterThan(0);
        expect(procedure.practical.setting.length, where).toBeGreaterThan(0);
        expect(procedure.practical.results.length, where).toBeGreaterThan(0);

        expect(procedure.seo.title.length, where).toBeGreaterThan(5);
        expect(procedure.seo.description.length, where).toBeGreaterThan(20);
      }
    }
  });

  it("gives every section a unique anchor inside its procedure", () => {
    for (const locale of locales) {
      for (const procedure of getProcedures(locale)) {
        const ids = procedure.sections.map((section) => section.id);
        expect(new Set(ids).size, `${locale}/${procedure.slug}`).toBe(ids.length);
      }
    }
  });

  it("returns related procedures from the same specialty", () => {
    for (const locale of locales) {
      for (const procedure of getProcedures(locale)) {
        for (const related of getRelatedProcedures(locale, procedure.slug)) {
          expect(related.category).toBe(procedure.category);
          expect(related.slug).not.toBe(procedure.slug);
        }
      }
    }
  });

  it("returns no related procedure for an unknown slug", () => {
    expect(getRelatedProcedures("fr", "does-not-exist")).toEqual([]);
    expect(getProcedure("fr", "does-not-exist")).toBeUndefined();
  });

  it("flags featured procedures in both locales", () => {
    const fr = getFeaturedProcedures("fr").map((procedure) => procedure.slug);
    const ar = getFeaturedProcedures("ar").map((procedure) => procedure.slug);
    expect(fr.sort()).toEqual(ar.sort());
  });

  it("never leaks a Latin-only sentence into the Arabic locale", () => {
    for (const procedure of getProcedures("ar")) {
      const texts = [
        procedure.title,
        procedure.excerpt,
        procedure.imageAlt,
        ...procedure.sections.flatMap((section) => [
          section.title,
          ...(section.paragraphs ?? []),
          ...(section.list ?? []),
        ]),
        ...procedure.faqs.flatMap((faq) => [faq.question, faq.answer]),
      ];

      for (const text of texts) {
        // A French sentence would carry accented Latin characters and no
        // Arabic letter at all.
        const hasArabic = /[؀-ۿ]/.test(text);
        const latinWords = text.match(/[A-Za-zÀ-ÿ]{4,}/g) ?? [];
        const suspicious = latinWords.filter(
          (word) => !/^(Lifting|Rhinoplastie|Lipofilling|Brachioplastie|Otoplastie|Blépharoplastie|Abdominoplastie|Liposuccion|Gynécomastie|Botox|Fort|Le|PRP|Fillers|Peelings|Mésothérapie)$/.test(word),
        );
        expect(hasArabic || suspicious.length === 0, text.slice(0, 60)).toBe(true);
      }
    }
  });
});
