import { locale } from "next/root-params";
import { NotFoundPage } from "@/components/not-found-page";
import { isLocale, type Locale } from "@/i18n";

/**
 * Localized 404 boundary of the locale segment.
 *
 * It is the fallback of every page of the segment that calls `notFound()`.
 * The proxy usually routes those URLs to `app/global-not-found.tsx`,
 * which renders the same page with the site header and footer; this boundary
 * keeps the site correct if a `notFound()` ever reaches it.
 */
export default async function LocaleNotFound() {
  const code = await locale();
  const activeLocale: Locale = isLocale(code ?? "") ? (code as Locale) : "fr";

  return <NotFoundPage locale={activeLocale} />;
}
