import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getFaqCategories, getFaqs, getFaqsByCategory } from "@/content/faq";
import { getLegalNotice, getPrivacyPolicy } from "@/content/legal";
import { buildGallery, environmentGallery } from "@/content/gallery";
import { ICON_KEYS } from "@/components/icon-registry";
import { getProcedures } from "@/content/procedures/registry";
import { specialties } from "@/content/specialties";
import { locales } from "@/i18n";

const IMAGES_DIR = path.join(import.meta.dirname, "..", "public", "images");

describe("faq content", () => {
  it("publishes the same questions in every locale", () => {
    // The questions are translated, so only their number and their category
    // ordering can be compared across locales.
    const reference = getFaqs("fr").map((entry) => entry.category);
    for (const locale of locales) {
      expect(getFaqs(locale)).toHaveLength(getFaqs("fr").length);
      expect(getFaqs(locale).map((entry) => entry.category)).toEqual(reference);
    }
  });

  it("publishes the same categories in every locale", () => {
    const reference = getFaqCategories("fr").map((category) => category.key);
    for (const locale of locales) {
      expect(getFaqCategories(locale).map((category) => category.key)).toEqual(
        reference,
      );
    }
  });

  it("gives every question a complete answer", () => {
    for (const locale of locales) {
      for (const entry of getFaqs(locale)) {
        expect(entry.question.length, locale).toBeGreaterThan(10);
        expect(entry.answer.length, locale).toBeGreaterThan(40);
      }
    }
  });

  it("places every question in a known category", () => {
    const keys = new Set(getFaqCategories("fr").map((category) => category.key));
    for (const locale of locales) {
      for (const entry of getFaqs(locale)) {
        expect(keys.has(entry.category), `${locale}/${entry.category}`).toBe(true);
        expect(getFaqsByCategory(locale, entry.category).length).toBeGreaterThan(0);
      }
    }
  });

  it("writes the Arabic questions in Arabic", () => {
    for (const entry of getFaqs("ar")) {
      expect(/[؀-ۿ]/.test(entry.question), entry.question).toBe(true);
      expect(/[؀-ۿ]/.test(entry.answer)).toBe(true);
    }
  });
});

describe("legal content", () => {
  it("publishes a legal notice and a privacy policy in every locale", () => {
    for (const locale of locales) {
      const notice = getLegalNotice(locale);
      const policy = getPrivacyPolicy(locale);

      expect(notice.title.length).toBeGreaterThan(5);
      expect(notice.intro.length).toBeGreaterThan(30);
      expect(notice.sections.length).toBeGreaterThan(3);
      expect(policy.title.length).toBeGreaterThan(5);
      expect(policy.sections.length).toBeGreaterThan(3);

      for (const section of [...notice.sections, ...policy.sections]) {
        expect(section.title.length).toBeGreaterThan(3);
        expect(section.body.length).toBeGreaterThan(40);
      }
    }
  });

  it("writes the Arabic legal documents in Arabic", () => {
    for (const document of [getLegalNotice("ar"), getPrivacyPolicy("ar")]) {
      expect(/[؀-ۿ]/.test(document.intro)).toBe(true);
      for (const section of document.sections) {
        expect(/[؀-ۿ]/.test(section.title), section.title).toBe(true);
        expect(/[؀-ۿ]/.test(section.body)).toBe(true);
      }
    }
  });
});

describe("locale parity", () => {
  it("publishes the same procedures in every locale", () => {
    const reference = getProcedures("fr").map((procedure) => procedure.slug);
    expect(reference.length).toBeGreaterThan(0);
    for (const locale of locales) {
      expect(getProcedures(locale).map((procedure) => procedure.slug)).toEqual(
        reference,
      );
    }
  });

  it("keeps the same image for a procedure in every locale", () => {
    // The picture illustrates the title: switching language must never swap
    // the image of a procedure.
    for (const slug of getProcedures("fr").map((procedure) => procedure.slug)) {
      const images = locales.map(
        (locale) => getProcedures(locale).find((p) => p.slug === slug)?.image,
      );
      expect(new Set(images).size, slug).toBe(1);
    }
  });

  it("keeps the same section structure for a procedure in every locale", () => {
    for (const reference of getProcedures("fr")) {
      for (const locale of locales) {
        const procedure = getProcedures(locale).find(
          (p) => p.slug === reference.slug,
        );
        expect(procedure, `${locale}/${reference.slug}`).toBeDefined();
        if (!procedure) continue;

        expect(procedure.sections.map((section) => section.id), locale).toEqual(
          reference.sections.map((section) => section.id),
        );
        expect(procedure.faqs.length, locale).toBe(reference.faqs.length);
        expect(procedure.category, locale).toBe(reference.category);
        expect(procedure.featured ?? false, locale).toBe(
          reference.featured ?? false,
        );

        // Every paragraph and every list item must be translated, never empty
        // and never copied from another locale.
        for (const [index, section] of procedure.sections.entries()) {
          const referenceSection = reference.sections[index];
          expect(section.paragraphs?.length ?? 0, locale).toBe(
            referenceSection.paragraphs?.length ?? 0,
          );
          expect(section.list?.length ?? 0, locale).toBe(
            referenceSection.list?.length ?? 0,
          );
          for (const paragraph of section.paragraphs ?? []) {
            expect(paragraph.trim().length, locale).toBeGreaterThan(20);
          }
          for (const item of section.list ?? []) {
            expect(item.trim().length, locale).toBeGreaterThan(3);
          }
        }
      }
    }
  });

  it("writes the Arabic and English procedures in their own language", () => {
    for (const procedure of getProcedures("ar")) {
      expect(/[؀-ۿ]/.test(procedure.title), procedure.slug).toBe(true);
      expect(/[؀-ۿ]/.test(procedure.excerpt), procedure.slug).toBe(true);
      expect(/[؀-ۿ]/.test(procedure.imageAlt), procedure.slug).toBe(true);
      for (const section of procedure.sections) {
        expect(/[؀-ۿ]/.test(section.title), procedure.slug).toBe(true);
      }
    }

    for (const procedure of getProcedures("en")) {
      // English text must not contain Arabic, and must not be a copy of the
      // French: the English copy is authored, not a fallback.
      expect(/[؀-ۿ]/.test(procedure.title), procedure.slug).toBe(false);
      const french = getProcedures("fr").find((p) => p.slug === procedure.slug);
      expect(procedure.excerpt, procedure.slug).not.toBe(french?.excerpt);
      expect(procedure.imageAlt, procedure.slug).not.toBe(french?.imageAlt);
      expect(procedure.seo.description, procedure.slug).not.toBe(
        french?.seo.description,
      );
    }
  });

  it("gives every procedure a distinct image", () => {
    const images = getProcedures("fr").map((procedure) => procedure.image);
    expect(new Set(images).size).toBe(images.length);
  });

  it("names every section the same way across the procedures of a locale", () => {
    // The table of contents of the procedure pages must read like one
    // series: the same section always carries the same heading, whichever
    // procedure it belongs to.
    const ids = getProcedures("fr")[0].sections.map((section) => section.id);
    expect(ids.length).toBeGreaterThan(4);

    for (const locale of locales) {
      for (const id of ids) {
        const headings = new Set(
          getProcedures(locale).map(
            (procedure) =>
              procedure.sections.find((section) => section.id === id)?.title,
          ),
        );
        expect(headings.size, `${locale}/${id}`).toBe(1);
        for (const heading of headings) {
          expect(heading, `${locale}/${id}`).toBeTruthy();
        }
      }
    }
  });
});

describe("gallery", () => {
  it("shows every procedure of the registry", () => {
    // The gallery is derived from the registry: a procedure that exists
    // cannot be missing from it.
    for (const locale of locales) {
      const gallery = buildGallery(locale);
      const procedureImages = gallery
        .filter((item) => item.category === "procedures")
        .map((item) => item.src);

      expect(procedureImages).toHaveLength(getProcedures(locale).length);
      for (const procedure of getProcedures(locale)) {
        expect(procedureImages, `${locale}/${procedure.slug}`).toContain(
          procedure.image,
        );
      }
    }
  });

  it("shows the environment of the practice", () => {
    const gallery = buildGallery("fr");
    const environment = gallery.filter(
      (item) => item.category === "environment" || item.category === "clinic",
    );

    expect(environment).toHaveLength(environmentGallery.length);
    for (const item of environmentGallery) {
      expect(environment.map((entry) => entry.src)).toContain(item.src);
    }
  });

  it("never repeats the same picture", () => {
    for (const locale of locales) {
      const sources = buildGallery(locale).map((item) => item.src);
      expect(new Set(sources).size, locale).toBe(sources.length);
    }
  });

  it("describes every picture in the language of the page", () => {
    for (const locale of locales) {
      for (const item of buildGallery(locale)) {
        expect(item.alt.length, `${locale}/${item.src}`).toBeGreaterThan(3);
      }
    }

    const french = buildGallery("fr").map((item) => item.alt);
    const arabic = buildGallery("ar").map((item) => item.alt);
    const english = buildGallery("en").map((item) => item.alt);

    for (const alt of arabic) {
      expect(/[؀-ۿ]/.test(alt), alt).toBe(true);
    }
    for (const alt of english) {
      expect(/[؀-ۿ]/.test(alt), alt).toBe(false);
    }
    expect(arabic).not.toEqual(french);
    expect(english).not.toEqual(french);
  });

  it("ships every picture of the gallery", async () => {
    const files = await readdir(IMAGES_DIR);
    const available = new Set(files.map((file) => `/images/${file}`));

    for (const item of buildGallery("fr")) {
      expect(available.has(item.src), item.src).toBe(true);
    }
  });
});

describe("assets", () => {
  it("ships every image referenced by the content", async () => {
    const files = await readdir(IMAGES_DIR);
    const available = new Set(files.map((file) => `/images/${file}`));

    const referenced = new Set<string>();
    for (const locale of locales) {
      for (const procedure of getProcedures(locale)) {
        referenced.add(procedure.image);
      }
    }
    for (const specialty of specialties) {
      referenced.add(specialty.image);
    }

    for (const image of referenced) {
      expect(available.has(image), image).toBe(true);
    }
  });

  it("gives every procedure an image named after it", async () => {
    // A picture must illustrate the title it sits under: the image of a breast
    // surgery cannot open a page about liposuction. Each procedure therefore
    // owns a file named after its slug.
    for (const locale of locales) {
      for (const procedure of getProcedures(locale)) {
        expect(procedure.image, procedure.slug).toBe(
          `/images/${procedure.slug}.webp`,
        );
      }
    }
  });

  it("gives every specialty an icon that exists in the registry", () => {
    for (const specialty of specialties) {
      expect(ICON_KEYS, specialty.slug).toContain(specialty.icon);
    }
  });

  it("gives every specialty its own icon", () => {
    // Two expertise areas sharing the same pictogram make the reader guess
    // which one is which.
    const icons = specialties.map((specialty) => specialty.icon);
    expect(new Set(icons).size).toBe(icons.length);
  });

  it("gives every specialty an image named after it", async () => {
    for (const specialty of specialties) {
      expect(specialty.image, specialty.slug).toBe(
        `/images/specialite-${specialty.slug}.webp`,
      );
    }
  });

  it("ships a small variant for every large image", async () => {
    const files = await readdir(IMAGES_DIR);
    const large = files.filter((file) => file.endsWith(".webp") && !file.endsWith("-sm.webp"));

    expect(large.length).toBeGreaterThan(0);
    for (const file of large) {
      const small = file.replace(/\.webp$/, "-sm.webp");
      expect(files, small).toContain(small);
    }
  });
});

describe("local fonts", () => {
  it("ships every font file used by the layout", async () => {
    const fonts = await readFile(
      path.join(import.meta.dirname, "..", "src", "app", "fonts.ts"),
      "utf8",
    );
    const referenced = [...fonts.matchAll(/"([^"]+\.woff2)"/g)].map((match) => match[1]);
    expect(referenced.length).toBeGreaterThan(3);

    for (const file of referenced) {
      // The paths in `fonts.ts` are relative to `src/app`.
      const absolute = path.resolve(
        path.join(import.meta.dirname, "..", "src", "app"),
        file,
      );
      await expect(readFile(absolute)).resolves.toBeTruthy();
    }
  });
});
