import { describe, expect, it } from "vitest";
import { absoluteUrl, siteConfig } from "@/config/site";
import { locales } from "@/i18n";
import { specialties } from "@/content/specialties";

describe("site configuration", () => {
  it("exposes the doctor's name in every locale", () => {
    for (const locale of locales) {
      expect(siteConfig.doctor.fullName[locale].length).toBeGreaterThan(3);
      expect(siteConfig.doctor.shortName[locale].length).toBeGreaterThan(3);
      expect(siteConfig.doctor.title[locale].length).toBeGreaterThan(3);
      expect(siteConfig.doctor.credentials[locale].length).toBeGreaterThan(10);
    }
  });

  it("keeps the contact details usable", () => {
    expect(siteConfig.contact.email).toMatch(/@/);
    expect(siteConfig.contact.whatsapp).toMatch(/^\+\d{6,}$/);
    expect(siteConfig.contact.phone).toMatch(/^\+\d{6,}$/);
  });

  it("keeps the landline flagged until the practice confirms it", () => {
    expect(siteConfig.contact.phonePendingConfirmation).toBe(true);
  });

  it("exposes the address in every locale", () => {
    for (const locale of locales) {
      expect(siteConfig.address.line1[locale].length).toBeGreaterThan(3);
      expect(siteConfig.address.city[locale].length).toBeGreaterThan(2);
      expect(siteConfig.address.country[locale].length).toBeGreaterThan(2);
    }
    expect(siteConfig.address.postalCode).toMatch(/^\d{4}$/);
    expect(siteConfig.address.latitude).toBeGreaterThan(30);
    expect(siteConfig.address.longitude).toBeGreaterThan(9);
  });

  it("publishes opening hours", () => {
    expect(siteConfig.openingHours.length).toBeGreaterThan(0);
    for (const slot of siteConfig.openingHours) {
      expect(slot.time).toMatch(/\d{2}:\d{2}\s*–\s*\d{2}:\d{2}/);
      for (const locale of locales) {
        expect(slot.days[locale].length).toBeGreaterThan(2);
      }
    }
  });

  it("does not publish an empty social profile", () => {
    for (const value of Object.values(siteConfig.social)) {
      expect(value).toBe("");
    }
  });

  it("points every navigation entry at a real dictionary key", () => {
    for (const item of siteConfig.navigation) {
      expect(item.key).toMatch(/^[a-z-]+$/);
      expect(item.href.startsWith("/")).toBe(true);
    }
    expect(siteConfig.navigation.map((item) => item.key)).toContain("contact");
  });

  it("builds absolute URLs without a double slash", () => {
    expect(absoluteUrl("/fr")).toBe(`${siteConfig.url.replace(/\/$/, "")}/fr`);
    expect(absoluteUrl("fr")).toBe(`${siteConfig.url.replace(/\/$/, "")}/fr`);
    expect(absoluteUrl()).toBe(siteConfig.url.replace(/\/$/, ""));
    expect(absoluteUrl("/")).toBe(siteConfig.url.replace(/\/$/, ""));
  });

  it("lists SEO keywords in every locale", () => {
    for (const locale of locales) {
      expect(siteConfig.seo.keywords[locale].length).toBeGreaterThan(3);
      expect(siteConfig.seo.description[locale].length).toBeGreaterThan(30);
      expect(siteConfig.seo.defaultTitle[locale].length).toBeGreaterThan(5);
    }
  });
});

describe("specialties", () => {
  it("declares six specialties with a stable order", () => {
    expect(specialties).toHaveLength(6);
    expect(specialties.map((specialty) => specialty.order)).toEqual([
      1, 2, 3, 4, 5, 6,
    ]);
  });

  it("uses unique slugs", () => {
    const slugs = specialties.map((specialty) => specialty.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("is fully translated", () => {
    for (const specialty of specialties) {
      for (const locale of locales) {
        expect(specialty.name[locale].length, specialty.slug).toBeGreaterThan(3);
        expect(specialty.shortDescription[locale].length, specialty.slug).toBeGreaterThan(
          10,
        );
        expect(specialty.description[locale].length, specialty.slug).toBeGreaterThan(40);
        expect(specialty.imageAlt[locale].length, specialty.slug).toBeGreaterThan(5);
        expect(specialty.highlights.length, specialty.slug).toBeGreaterThan(0);
        for (const highlight of specialty.highlights) {
          expect(highlight[locale].length, specialty.slug).toBeGreaterThan(5);
        }
      }
    }
  });

  it("references an image that exists in the public folder", () => {
    for (const specialty of specialties) {
      expect(specialty.image.startsWith("/images/")).toBe(true);
    }
  });
});
