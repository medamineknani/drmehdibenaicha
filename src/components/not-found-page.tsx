import Link from "next/link";
import { getDictionary, locales, type Locale } from "@/i18n";

type NotFoundPageProps = {
  locale: Locale;
};

/**
 * Body of the localized 404 page.
 *
 * It is shared by the `[locale]` not-found boundary and by the global
 * not-found page, so a visitor always gets the same wording whatever route
 * sent them there.
 */
export function NotFoundPage({ locale }: NotFoundPageProps) {
  const dictionary = getDictionary(locale);

  return (
    <div className="container-page flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-serif text-6xl text-navy-900 dark:text-ink-50">404</p>
      <h1 className="heading-display mt-6 text-3xl text-navy-900 dark:text-ink-50">
        {dictionary.common.notFoundTitle}
      </h1>
      <p className="mt-4 max-w-md leading-relaxed text-ink-600 dark:text-ink-300">
        {dictionary.common.notFoundText}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href={`/${locale}`}
          className="inline-flex items-center rounded-full bg-navy-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-700"
        >
          {dictionary.common.goHome}
        </Link>
        <Link
          href={`/${locale}/contact`}
          className="inline-flex items-center rounded-full border border-navy-800 px-6 py-3 text-sm font-semibold text-navy-800 transition hover:bg-navy-800 hover:text-white dark:border-ink-100 dark:border-ink-50 dark:hover:bg-ink-50 dark:hover:text-navy-900"
        >
          {dictionary.nav.contact}
        </Link>
      </div>

      <ul className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-ink-600 dark:text-ink-300">
        {locales.map((code) => (
          <li key={code}>
            <Link
              href={`/${code}`}
              className="underline underline-offset-4 hover:text-navy-800 dark:hover:text-ink-50"
            >
              {getDictionary(code).languageName}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
