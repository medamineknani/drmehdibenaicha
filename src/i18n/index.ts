import type { Dictionary } from "./types";
import type { Locale } from "./locales";
import { isLocale } from "./locales";
import fr from "./dictionaries/fr";
import ar from "./dictionaries/ar";
import en from "./dictionaries/en";

export {
  locales,
  defaultLocale,
  rtlLocales,
  isLocale,
  isRtl,
  getDirection,
} from "./locales";
export type { Locale } from "./locales";

/** Every dictionary, keyed by locale. */
const dictionaries: Record<Locale, Dictionary> = { fr, ar, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Localised value stored as `{ fr, ar, en }` in the content files. */
export type Localized = { fr: string; ar: string; en: string };

export function localize(value: Localized, locale: Locale): string {
  return value[locale] ?? value.fr;
}

/** Prefix a locale-less path with the active locale. */
export function localePath(path: string, locale: Locale): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/**
 * Build the equivalent path in another locale.
 * Used by the language switcher so the visitor keeps reading the same page.
 */
export function switchLocalePath(pathname: string, nextLocale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return `/${nextLocale}`;
  if (isLocale(segments[0])) {
    segments[0] = nextLocale;
    return `/${segments.join("/")}`;
  }
  return `/${nextLocale}/${segments.join("/")}`;
}

export type { Dictionary };
