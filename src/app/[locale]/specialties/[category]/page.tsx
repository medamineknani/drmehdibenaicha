import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Icon } from "@/components/icon-registry";
import { ProcedureCard } from "@/components/procedure-card";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/config/site";
import { getProceduresByCategory } from "@/content/procedures/registry";
import { getSpecialty, specialties } from "@/content/specialties";
import { getDictionary, isLocale, type Locale } from "@/i18n";

export function generateStaticParams() {
  return specialties.flatMap((specialty) =>
    ["fr", "ar", "en"].map((locale) => ({ locale, category: specialty.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/specialties/[category]">) {
  const { locale: rawLocale, category } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const specialty = getSpecialty(category);
  if (!specialty) return {};
  return {
    title: `${specialty.name[locale]} — ${siteConfig.doctor.shortName[locale]}`,
    description: specialty.shortDescription[locale],
    alternates: {
      canonical: `/${locale}/specialties/${category}`,
      languages: {
        fr: `/fr/specialties/${category}`,
        ar: `/ar/specialties/${category}`,
        en: `/en/specialties/${category}`,
      },
    },
  };
}

export default async function SpecialtyPage({
  params,
}: PageProps<"/[locale]/specialties/[category]">) {
  const { locale: rawLocale, category } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);

  const specialty = getSpecialty(category);
  if (!specialty) notFound();

  const procedures = getProceduresByCategory(locale, specialty.slug);
  const others = specialties.filter((item) => item.slug !== specialty.slug);

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink-200/70 dark:border-ink-800/70">
        <div className="absolute inset-0">
          <Image
            src={specialty.image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-20"
          />
        </div>
        <div className="container-page relative py-16">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: dictionary.common.breadcrumbSpecialties, href: `/${locale}/specialties` },
              { label: specialty.name[locale] },
            ]}
          />
          <div className="mt-10 max-w-3xl">
            <span
              className="grid size-14 place-items-center rounded-2xl text-white"
              style={{ backgroundColor: specialty.accent }}
            >
              <Icon name={specialty.icon} className="size-7" />
            </span>
            <h1 className="heading-display mt-6 text-4xl text-navy-900 sm:text-5xl dark:text-ink-50">
              {specialty.name[locale]}
            </h1>
            <p className="mt-5 leading-relaxed text-ink-600 dark:text-ink-300">
              {specialty.description[locale]}
            </p>
          </div>
        </div>
      </section>

      <div className="container-page space-y-20 py-20 lg:py-24">
        <section>
          <SectionHeading
            eyebrow={dictionary.specialties.aboutCategory}
            title={specialty.shortDescription[locale]}
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {specialty.highlights.map((highlight) => (
              <li
                key={highlight[locale]}
                className="surface-card flex items-start gap-3 p-5 text-sm leading-relaxed text-ink-700 dark:text-ink-200"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-400"
                />
                {highlight[locale]}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeading
            eyebrow={dictionary.specialties.relatedProcedures}
            title={`${procedures.length} ${dictionary.specialties.proceduresCount}`}
          />
          {procedures.length === 0 ? (
            <p className="mt-8 text-ink-600 dark:text-ink-300">
              {dictionary.specialties.noProcedures}
            </p>
          ) : (
            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {procedures.map((procedure) => (
                <ProcedureCard
                  key={procedure.slug}
                  procedure={procedure}
                  locale={locale}
                />
              ))}
            </div>
          )}
        </section>

        <section>
          <SectionHeading title={dictionary.common.otherCategories} />
          <div className="mt-8 flex flex-wrap gap-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/${locale}/specialties/${item.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-ink-200 px-5 py-2.5 text-sm font-medium text-ink-700 transition hover:border-teal-300 hover:text-navy-800 dark:border-ink-800 dark:text-ink-200 dark:hover:border-teal-400"
              >
                {item.name[locale]}
                <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
