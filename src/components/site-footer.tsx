import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getDictionary, type Locale } from "@/i18n";
import { getCurrentYear } from "@/lib/date";

type SiteFooterProps = {
  locale: Locale;
};

export async function SiteFooter({ locale }: SiteFooterProps) {
  const dictionary = getDictionary(locale);
  const year = await getCurrentYear();

  return (
    <footer className="no-print mt-24 border-t border-ink-200/70 bg-white dark:border-ink-800/70 dark:bg-ink-950">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Image
            src="/images/logo.webp"
            alt={siteConfig.doctor.fullName[locale]}
            width={140}
            height={169}
            className="h-24 w-auto object-contain"
          />
          <p className="mt-4 font-serif text-xl text-navy-900 dark:text-ink-50">
            {siteConfig.doctor.fullName[locale]}
          </p>
          <p className="mt-1 text-sm text-ink-500 dark:text-ink-400">
            {siteConfig.doctor.title[locale]} — {siteConfig.address.city[locale]}
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-600 dark:text-ink-300">
            {siteConfig.doctor.credentials[locale]}
          </p>
          <nav
            className="mt-8 flex flex-wrap gap-x-6 gap-y-3"
            aria-label={dictionary.nav.primaryLabel}
          >
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.key}
                href={`/${locale}${item.href === "/" ? "" : item.href}`}
                className="text-sm text-ink-600 transition hover:text-navy-800 dark:text-ink-300 dark:hover:text-teal-200"
              >
                {dictionary.nav[item.key as keyof typeof dictionary.nav]}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink-900 dark:text-ink-100">
            {dictionary.common.address}
          </h2>
          <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-ink-600 dark:text-ink-300">
            <p className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-teal-500" aria-hidden="true" />
              <span>
                {siteConfig.address.line1[locale]}
                <br />
                {siteConfig.address.line2[locale]}
                <br />
                {siteConfig.address.line3[locale]}
                <br />
                {siteConfig.address.postalCode} {siteConfig.address.city[locale]},{" "}
                {siteConfig.address.country[locale]}
              </span>
            </p>
          </address>
          <a
            href={siteConfig.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-medium text-teal-600 underline-offset-4 hover:underline dark:text-teal-300"
          >
            {dictionary.contact.directions}
          </a>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink-900 dark:text-ink-100">
            {dictionary.contact.detailsTitle}
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-ink-600 dark:text-ink-300">
            <li>
              <a
                href={`tel:${siteConfig.contact.whatsapp}`}
                className="inline-flex items-center gap-2 transition hover:text-navy-800 dark:hover:text-teal-200"
              >
                <Phone className="size-4 shrink-0 text-teal-500" aria-hidden="true" />
                {siteConfig.contact.whatsappDisplay}
              </a>
            </li>
            {siteConfig.contact.phonePendingConfirmation ? null : (
              <li>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="inline-flex items-center gap-2 transition hover:text-navy-800 dark:hover:text-teal-200"
                >
                  <Phone className="size-4 shrink-0 text-teal-500" aria-hidden="true" />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
            )}
            <li>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-2 transition hover:text-navy-800 dark:hover:text-teal-200"
              >
                <Mail className="size-4 shrink-0 text-teal-500" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>

          <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-ink-900 dark:text-ink-100">
            {dictionary.common.hours}
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-ink-600 dark:text-ink-300">
            {siteConfig.openingHours.map((slot) => (
              <li key={slot.time} className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2">
                  <Clock className="size-4 shrink-0 text-teal-500" aria-hidden="true" />
                  {slot.days[locale]}
                </span>
                <span className="tabular-nums">{slot.time}</span>
              </li>
            ))}
            <li className="text-ink-500 dark:text-ink-400">
              {siteConfig.closedDays[locale]}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-200/70 dark:border-ink-800/70">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs text-ink-500 sm:flex-row dark:text-ink-400">
          <p>
            {dictionary.common.copyright} {year} {siteConfig.legal.siteName}.{" "}
            {dictionary.common.allRights}
          </p>
          <div className="flex gap-5">
            <Link
              href={`/${locale}/legal`}
              className="transition hover:text-navy-800 dark:hover:text-teal-200"
            >
              {dictionary.common.legalNotice}
            </Link>
            <Link
              href={`/${locale}/privacy`}
              className="transition hover:text-navy-800 dark:hover:text-teal-200"
            >
              {dictionary.common.privacyPolicy}
            </Link>
            <Link
              href="/sitemap.xml"
              className="transition hover:text-navy-800 dark:hover:text-teal-200"
            >
              {dictionary.common.sitemap}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
