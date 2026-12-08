import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { getProcedures } from "@/content/procedures/registry";
import { specialties } from "@/content/specialties";
import { locales } from "@/i18n";

/**
 * Sitemap for the whole site.
 *
 * Every locale exposes the same routes; the alternates declared in each page
 * point to the equivalent page in the other locales.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "yearly" },
    { path: "/specialties", priority: 0.9, changeFrequency: "monthly" },
    { path: "/procedures", priority: 0.9, changeFrequency: "monthly" },
    { path: "/gallery", priority: 0.6, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.9, changeFrequency: "yearly" },
    { path: "/legal", priority: 0.3, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const item of staticPaths) {
      entries.push({
        url: absoluteUrl(`/${locale}${item.path}`),
        lastModified: new Date(),
        changeFrequency: item.changeFrequency,
        priority: item.priority,
      });
    }

    for (const specialty of specialties) {
      entries.push({
        url: absoluteUrl(`/${locale}/specialties/${specialty.slug}`),
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }

    for (const procedure of getProcedures(locale)) {
      entries.push({
        url: absoluteUrl(`/${locale}/procedures/${procedure.slug}`),
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
