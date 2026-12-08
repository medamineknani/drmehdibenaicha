import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n";
import { getDictionary } from "@/i18n";

export type Crumb = {
  label: string;
  href?: string;
};

type BreadcrumbsProps = {
  locale: Locale;
  items: Crumb[];
};

export function Breadcrumbs({ locale, items }: BreadcrumbsProps) {
  const dictionary = getDictionary(locale);
  const separator = (
    <ChevronRight
      className="size-3.5 shrink-0 rotate-180 rtl:rotate-0"
      aria-hidden="true"
    />
  );

  return (
    <nav aria-label="Breadcrumb" className="no-print">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-500 dark:text-ink-400">
        <li className="flex items-center gap-1.5">
          <Link
            href={`/${locale}`}
            className="transition hover:text-navy-800 dark:hover:text-teal-200"
          >
            {dictionary.common.breadcrumbHome}
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {separator}
            {item.href ? (
              <Link
                href={item.href}
                className="transition hover:text-navy-800 dark:hover:text-teal-200"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink-700 dark:text-ink-200">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Chevron used by the "back" link on mobile. */
export function BackChevron() {
  return <ChevronLeft className="size-4 rtl:rotate-180" aria-hidden="true" />;
}
