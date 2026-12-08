import { describe, expect, it } from "vitest";
import {
  defaultLocale,
  getDictionary,
  getDirection,
  isLocale,
  isRtl,
  localePath,
  locales,
  rtlLocales,
  switchLocalePath,
} from "@/i18n";

describe("locale helpers", () => {
  it("recognises the supported locales only", () => {
    expect(isLocale("fr")).toBe(true);
    expect(isLocale("ar")).toBe(true);
    expect(isLocale("en")).toBe(true);
    expect(isLocale("de")).toBe(false);
    expect(isLocale("")).toBe(false);
  });

  it("marks Arabic as right-to-left", () => {
    expect(isRtl("ar")).toBe(true);
    expect(isRtl("fr")).toBe(false);
    expect(getDirection("ar")).toBe("rtl");
    expect(getDirection("fr")).toBe("ltr");
    expect(rtlLocales).toContain("ar");
  });

  it("uses French as the default locale", () => {
    expect(defaultLocale).toBe("fr");
    expect(locales[0]).toBe(defaultLocale);
  });
});

describe("localePath", () => {
  it("prefixes a path with the locale", () => {
    expect(localePath("/about", "fr")).toBe("/fr/about");
    expect(localePath("about", "ar")).toBe("/ar/about");
  });

  it("maps the root to the locale root", () => {
    expect(localePath("/", "fr")).toBe("/fr");
  });
});

describe("switchLocalePath", () => {
  it("replaces the locale of the current page", () => {
    expect(switchLocalePath("/fr/procedures", "ar")).toBe("/ar/procedures");
    expect(switchLocalePath("/ar/about", "en")).toBe("/en/about");
  });

  it("keeps the deep path", () => {
    expect(switchLocalePath("/fr/procedures/lifting-facial", "ar")).toBe(
      "/ar/procedures/lifting-facial",
    );
  });

  it("adds the locale when the path has none", () => {
    expect(switchLocalePath("/contact", "ar")).toBe("/ar/contact");
  });

  it("falls back to the locale root for the root path", () => {
    expect(switchLocalePath("/", "ar")).toBe("/ar");
    expect(switchLocalePath("", "en")).toBe("/en");
  });
});

describe("dictionaries", () => {
  it("provides a dictionary for every locale", () => {
    for (const locale of locales) {
      const dictionary = getDictionary(locale);
      expect(dictionary.locale).toBe(locale);
      expect(dictionary.htmlLang).toBe(locale);
      expect(dictionary.dir).toBe(locale === "ar" ? "rtl" : "ltr");
      expect(dictionary.languageName.length).toBeGreaterThan(1);
      expect(dictionary.languageShort.length).toBeGreaterThan(0);
    }
  });

  it("has no empty string anywhere", () => {
    for (const locale of locales) {
      const dictionary = getDictionary(locale) as unknown as Record<
        string,
        unknown
      >;

      const walk = (value: unknown, path: string) => {
        if (typeof value === "string") {
          expect(value.trim().length, `${locale} ${path}`).toBeGreaterThan(0);
          return;
        }
        if (Array.isArray(value)) {
          value.forEach((item, index) => walk(item, `${path}[${index}]`));
          return;
        }
        if (value && typeof value === "object") {
          for (const [key, item] of Object.entries(value)) {
            walk(item, `${path}.${key}`);
          }
        }
      };

      walk(dictionary, "dictionary");
    }
  });

  it("keeps the same structure in every locale", () => {
    const shape = (value: unknown): string => {
      if (Array.isArray(value)) {
        return `[${value.map(shape).join(",")}]`;
      }
      if (value && typeof value === "object") {
        const entries = Object.entries(value as Record<string, unknown>)
          .map(([key, item]) => `${key}:${shape(item)}`)
          .sort();
        return `{${entries.join(",")}}`;
      }
      return typeof value;
    };

    const reference = shape(getDictionary("fr"));
    for (const locale of locales) {
      expect(shape(getDictionary(locale)), locale).toBe(reference);
    }
  });
});
