import type { Locale } from "@/i18n";
import type { FaqCategory, FaqCategoryKey, FaqEntry } from "./types";
import { faqCategories as frCategories, faqs as frFaqs } from "./fr";
import { faqCategories as arCategories, faqs as arFaqs } from "./ar";
import { faqCategories as enCategories, faqs as enFaqs } from "./en";

export type { FaqCategory, FaqEntry, FaqCategoryKey } from "./types";

const byLocale: Record<Locale, { categories: FaqCategory[]; entries: FaqEntry[] }> = {
  fr: { categories: frCategories, entries: frFaqs },
  ar: { categories: arCategories, entries: arFaqs },
  en: { categories: enCategories, entries: enFaqs },
};

export function getFaqCategories(locale: Locale): FaqCategory[] {
  return byLocale[locale]?.categories ?? byLocale.fr.categories;
}

export function getFaqs(locale: Locale): FaqEntry[] {
  return byLocale[locale]?.entries ?? byLocale.fr.entries;
}

export function getFaqsByCategory(locale: Locale, category: FaqCategoryKey): FaqEntry[] {
  return getFaqs(locale).filter((entry) => entry.category === category);
}
