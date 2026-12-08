import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getPrivacyPolicy } from "@/content/legal";
import { getDictionary, isLocale, type Locale } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const document = getPrivacyPolicy(locale);
  return {
    title: document.title,
    description: document.intro,
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: { fr: "/fr/privacy", ar: "/ar/privacy", en: "/en/privacy" },
    },
  };
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);
  const document = getPrivacyPolicy(locale);

  return (
    <>
      <section className="border-b border-ink-200/70 bg-white py-14 dark:border-ink-800/70 dark:bg-ink-950/40">
        <div className="container-page">
          <Breadcrumbs locale={locale} items={[{ label: document.title }]} />
          <div className="mt-10 max-w-3xl">
            <h1 className="heading-display text-4xl text-navy-900 sm:text-5xl dark:text-ink-50">
              {document.title}
            </h1>
            <p className="mt-4 text-sm text-ink-500 dark:text-ink-400">
              {document.updated}
            </p>
            <p className="mt-5 leading-relaxed text-ink-600 dark:text-ink-300">
              {document.intro}
            </p>
          </div>
        </div>
      </section>

      <div className="container-page py-20 lg:py-24">
        <div className="container-prose space-y-12">
          {document.sections.map((section) => (
            <section key={section.title}>
              <h2 className="heading-display text-2xl text-navy-900 dark:text-ink-50">
                {section.title}
              </h2>
              <p className="mt-4 leading-relaxed text-ink-600 dark:text-ink-300">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <p className="mt-16 rounded-2xl border border-ink-200/70 bg-white p-6 text-sm leading-relaxed text-ink-600 dark:border-ink-800/70 dark:bg-ink-900/60 dark:text-ink-300">
          {dictionary.common.educationalNotice}
        </p>
      </div>
    </>
  );
}
