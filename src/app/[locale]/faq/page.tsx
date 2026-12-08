import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { siteConfig } from "@/config/site";
import { getFaqCategories, getFaqsByCategory } from "@/content/faq";
import { getDictionary, isLocale, type Locale } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/faq">) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dictionary = getDictionary(locale);
  return {
    title: `${dictionary.faq.title} — ${siteConfig.doctor.shortName[locale]}`,
    description: dictionary.faq.body,
    alternates: {
      canonical: `/${locale}/faq`,
      languages: { fr: "/fr/faq", ar: "/ar/faq", en: "/en/faq" },
    },
  };
}

export default async function FaqPage({ params }: PageProps<"/[locale]/faq">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);

  return (
    <>
      <section className="border-b border-ink-200/70 bg-white py-14 dark:border-ink-800/70 dark:bg-ink-950/40">
        <div className="container-page">
          <Breadcrumbs locale={locale} items={[{ label: dictionary.faq.title }]} />
          <div className="mt-10 max-w-3xl">
            <p className="eyebrow">{dictionary.faq.eyebrow}</p>
            <h1 className="heading-display mt-4 text-4xl text-navy-900 sm:text-5xl dark:text-ink-50">
              {dictionary.faq.title}
            </h1>
            <p className="mt-5 leading-relaxed text-ink-600 dark:text-ink-300">
              {dictionary.faq.body}
            </p>
          </div>
        </div>
      </section>

      <div className="container-page py-20 lg:py-24">
        {getFaqCategories(locale).map((category) => {
          const entries = getFaqsByCategory(locale, category.key);
          if (entries.length === 0) return null;

          return (
            <section key={category.key} className="mb-16 last:mb-0">
              <h2 className="heading-display text-2xl text-navy-900 sm:text-3xl dark:text-ink-50">
                {category.label}
              </h2>
              <dl className="mt-7 space-y-4">
                {entries.map((entry) => (
                  <div key={entry.question} className="surface-card p-6">
                    <dt className="font-serif text-lg text-navy-900 dark:text-ink-50">
                      {entry.question}
                    </dt>
                    <dd className="mt-3 leading-relaxed text-ink-600 dark:text-ink-300">
                      {entry.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          );
        })}

        <section className="rounded-[2rem] bg-navy-900 px-8 py-12 text-white sm:px-12">
          <h2 className="heading-display text-3xl">{dictionary.faq.stillQuestions}</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-100/85">
            {dictionary.faq.stillQuestionsBody}
          </p>
          <Link
            href={`/${locale}/contact`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal-400 px-6 py-3.5 text-sm font-semibold text-navy-950 transition hover:bg-teal-300"
          >
            {dictionary.faq.contactCta}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </>
  );
}
