import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Procedure } from "@/content/procedures/types";
import { getDictionary, type Locale } from "@/i18n";

type ProcedureCardProps = {
  procedure: Procedure;
  locale: Locale;
  /** Renders the compact variant used in dense lists. */
  compact?: boolean;
};

export function ProcedureCard({ procedure, locale, compact = false }: ProcedureCardProps) {
  const dictionary = getDictionary(locale);
  const href = `/${locale}/procedures/${procedure.slug}`;

  if (compact) {
    return (
      <Link
        href={href}
        className="group flex items-start justify-between gap-4 rounded-2xl border border-ink-200/70 bg-white p-5 transition hover:border-teal-300 hover:shadow-[var(--shadow-soft)] dark:border-ink-800 dark:bg-ink-900/60"
      >
        <span>
          <span className="block font-serif text-lg text-navy-900 dark:text-ink-50">
            {procedure.title}
          </span>
          <span className="mt-1 block text-sm leading-relaxed text-ink-600 dark:text-ink-300">
            {procedure.excerpt}
          </span>
        </span>
        <ArrowUpRight
          className="mt-1 size-5 shrink-0 text-teal-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5"
          aria-hidden="true"
        />
      </Link>
    );
  }

  return (
    <article className="group surface-card overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <Link href={href} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-ink-100 dark:bg-ink-800">
          <Image
            src={procedure.image}
            alt={procedure.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        </div>
        <div className="p-6">
          <h3 className="font-serif text-xl leading-snug text-navy-900 dark:text-ink-50">
            {procedure.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
            {procedure.excerpt}
          </p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-teal-600 dark:text-teal-300">
            {dictionary.common.learnMore}
            <ArrowUpRight
              className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </article>
  );
}
