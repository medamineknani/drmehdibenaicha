import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Icon } from "@/components/icon-registry";
import { siteConfig } from "@/config/site";
import { getProcedures } from "@/content/procedures/registry";
import { specialties } from "@/content/specialties";
import { getDictionary, isLocale, type Locale } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/specialties">) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dictionary = getDictionary(locale);
  return {
    title: `${dictionary.specialties.title} — ${siteConfig.doctor.shortName[locale]}`,
    description: dictionary.specialties.body,
    alternates: {
      canonical: `/${locale}/specialties`,
      languages: { fr: "/fr/specialties", ar: "/ar/specialties", en: "/en/specialties" },
    },
  };
}

export default async function SpecialtiesPage({
  params,
}: PageProps<"/[locale]/specialties">) {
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
            items={[{ label: dictionary.common.breadcrumbSpecialties }]}
          />
          <div className="mt-10 max-w-3xl">
            <p className="eyebrow">{dictionary.specialties.eyebrow}</p>
            <h1 className="heading-display mt-4 text-4xl text-navy-900 sm:text-5xl dark:text-ink-50">
              {dictionary.specialties.title}
            </h1>
            <p className="mt-5 leading-relaxed text-ink-600 dark:text-ink-300">
              {dictionary.specialties.body}
            </p>
          </div>
        </div>
      </section>

      <div className="container-page space-y-16 py-20 lg:py-24">
        {specialties.map((specialty, index) => {
          const count = procedures.filter(
            (procedure) => procedure.category === specialty.slug,
          ).length;

          return (
            <section
              key={specialty.slug}
              className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center"
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-ink-100 dark:bg-ink-800">
                  <Image
                    src={specialty.image}
                    alt={specialty.imageAlt[locale]}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <span
                  className="grid size-12 place-items-center rounded-2xl text-white"
                  style={{ backgroundColor: specialty.accent }}
                >
                  <Icon name={specialty.icon} className="size-6" />
                </span>
                <h2 className="heading-display mt-6 text-3xl text-navy-900 dark:text-ink-50">
                  {specialty.name[locale]}
                </h2>
                <p className="mt-4 leading-relaxed text-ink-600 dark:text-ink-300">
                  {specialty.description[locale]}
                </p>

                <ul className="mt-7 space-y-2.5">
                  {specialty.highlights.map((highlight) => (
                    <li
                      key={highlight[locale]}
                      className="flex gap-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-400"
                      />
                      {highlight[locale]}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/${locale}/specialties/${specialty.slug}`}
                  className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink-200 px-5 py-2.5 text-sm font-semibold text-ink-800 transition hover:border-teal-300 hover:text-navy-800 dark:border-ink-800 dark:text-ink-100 dark:hover:border-teal-400"
                >
                  {dictionary.specialties.exploreCategory}
                  <span className="text-ink-500 dark:text-ink-400">({count})</span>
                  <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
