import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProcedureCard } from "@/components/procedure-card";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/config/site";
import { getProcedures } from "@/content/procedures/registry";
import { specialties } from "@/content/specialties";
import { getDictionary, isLocale, type Locale } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/procedures">) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dictionary = getDictionary(locale);
  return {
    title: `${dictionary.common.allProcedures} — ${siteConfig.doctor.shortName[locale]}`,
    description: dictionary.home.featuredBody,
    alternates: {
      canonical: `/${locale}/procedures`,
      languages: { fr: "/fr/procedures", ar: "/ar/procedures", en: "/en/procedures" },
    },
  };
}

export default async function ProceduresPage({
  params,
}: PageProps<"/[locale]/procedures">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);
  const procedures = getProcedures(locale);

  return (
    <>
      <section className="border-b border-ink-200/70 bg-white py-14 dark:border-ink-800/70 dark:bg-ink-950/40">
        <div className="container-page">
          <Breadcrumbs
            locale={locale}
            items={[{ label: dictionary.common.allProcedures }]}
          />
          <div className="mt-10 max-w-3xl">
            <p className="eyebrow">{dictionary.procedure.categoriesEyebrow}</p>
            <h1 className="heading-display mt-4 text-4xl text-navy-900 sm:text-5xl dark:text-ink-50">
              {dictionary.common.allProcedures}
            </h1>
            <p className="mt-5 leading-relaxed text-ink-600 dark:text-ink-300">
              {dictionary.procedure.categoriesBody}
            </p>
          </div>
        </div>
      </section>

      <div className="container-page py-20 lg:py-24">
        {specialties.map((specialty) => {
          const list = procedures.filter(
            (procedure) => procedure.category === specialty.slug,
          );
          if (list.length === 0) return null;

          return (
            <section key={specialty.slug} className="mb-16 last:mb-0">
              <SectionHeading
                eyebrow={`${list.length} ${dictionary.specialties.proceduresCount}`}
                title={specialty.name[locale]}
                body={specialty.shortDescription[locale]}
              />
              <div className="mt-9 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((procedure) => (
                  <ProcedureCard
                    key={procedure.slug}
                    procedure={procedure}
                    locale={locale}
                  />
                ))}
              </div>
            </section>
          );
        })}

        <p className="mt-16 rounded-2xl border border-ink-200/70 bg-white p-6 text-sm leading-relaxed text-ink-600 dark:border-ink-800/70 dark:bg-ink-900/60 dark:text-ink-300">
          {dictionary.procedure.disclaimer}
        </p>
      </div>
    </>
  );
}
