import { describe, expect, it } from "vitest";
import { getAllProcedureSlugs } from "@/content/procedures/registry";
import { specialties } from "@/content/specialties";
import {
  isKnownProcedureSlug,
  isKnownSpecialtySlug,
  procedureSlugs,
  specialtySlugs,
} from "@/lib/routes";

/**
 * The middleware decides whether a requested URL points at a real page by
 * looking the slug up in the route manifest. If the manifest drifts away from
 * the content, a published page would be answered with a 404 — so the lists
 * are compared with the content on every run.
 */
describe("route manifest", () => {
  it("lists every published procedure slug", () => {
    const published = [...getAllProcedureSlugs("fr")].sort();
    expect([...procedureSlugs].sort()).toEqual(published);
  });

  it("lists every published specialty slug", () => {
    const published = specialties.map((specialty) => specialty.slug).sort();
    expect([...specialtySlugs].sort()).toEqual(published);
  });

  it("resolves known slugs", () => {
    for (const slug of procedureSlugs) {
      expect(isKnownProcedureSlug(slug)).toBe(true);
    }
    for (const slug of specialtySlugs) {
      expect(isKnownSpecialtySlug(slug)).toBe(true);
    }
  });

  it("rejects unknown slugs", () => {
    expect(isKnownProcedureSlug("invalid-slug")).toBe(false);
    expect(isKnownSpecialtySlug("invalid-category")).toBe(false);
  });
});
