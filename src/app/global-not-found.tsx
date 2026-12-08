import type { Metadata } from "next";
import { headers } from "next/headers";
import { NotFoundPage } from "@/components/not-found-page";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/config/site";
import { getDictionary, isLocale, type Locale } from "@/i18n";
import { cairo, inter, playfair } from "./fonts";
import "./globals.css";

/**
 * Global 404 page.
 *
 * It is rendered for every URL that matches no route, and it is enabled by
 * `experimental.globalNotFound` in `next.config.ts`. Unlike `not-found.tsx`,
 * it bypasses the layouts: it therefore has to provide the whole document —
 * the language, the reading direction, the fonts and the stylesheet — and to
 * reuse the site header and footer on its own.
 *
 * The locale of the request is forwarded by the proxy through a header,
 * because the page is served for URLs that carry no route parameter.
 */
export const instant = false;

async function resolveLocale(): Promise<Locale> {
  const requestHeaders = await headers();
  const value = requestHeaders.get("x-clinic-locale") ?? "";
  return isLocale(value) ? value : "fr";
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await resolveLocale();
  const dictionary = getDictionary(locale);

  return {
    title: `${dictionary.common.notFoundTitle} | ${siteConfig.doctor.shortName[locale]}`,
    description: dictionary.common.notFoundText,
    robots: { index: false, follow: false },
  };
}

export default async function GlobalNotFound() {
  const locale = await resolveLocale();
  const dictionary = getDictionary(locale);

  return (
    <html
      lang={dictionary.htmlLang}
      dir={dictionary.dir}
      className={`${inter.variable} ${playfair.variable} ${cairo.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full antialiased">
        <div className="flex min-h-full flex-col">
          <SiteHeader locale={locale} />
          <main id="main" className="flex-1">
            <NotFoundPage locale={locale} />
          </main>
          <SiteFooter locale={locale} />
        </div>
      </body>
    </html>
  );
}
