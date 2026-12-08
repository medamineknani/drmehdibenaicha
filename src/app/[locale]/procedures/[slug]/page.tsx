import { Clock, MapPin, Sparkles, Syringe } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProcedureCard } from "@/components/procedure-card";
import { SectionHeading } from "@/components/section-heading";
import {
  getProcedure,
  getProcedures,
  getRelatedProcedures,
} from "@/content/procedures/registry";
import { getSpecialty } from "@/content/specialties";
import { getDictionary, isLocale, locales, type Locale } from "@/i18n";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getProcedures(locale).map((procedure) => ({ locale, slug: procedure.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/procedures/[slug]">): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const procedure = getProcedure(locale, slug);
  if (!procedure) return {};

  return {
    title: procedure.seo.title,
    description: procedure.seo.description,
    alternates: {
      canonical: `/${locale}/procedures/${slug}`,
      languages: Object.fromEntries(
        locales.map((code) => [code, `/${code}/procedures/${slug}`]),
      ),
    },
    openGraph: {
      title: procedure.seo.title,
      description: procedure.seo.description,
      url: `/${locale}/procedures/${slug}`,
      images: [{ url: procedure.image }],
      type: "article",
    },
  };
}

export default async function ProcedurePage({
  params,
}: PageProps<"/[locale]/procedures/[slug]">) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);

  const procedure = getProcedure(locale, slug);
  if (!procedure) notFound();

  const specialty = getSpecialty(procedure.category);
  const related = getRelatedProcedures(locale, procedure.slug);

  return (
    <article>
      {/* ---------------------------------------------------------- Hero */}
      <section className="border-b border-ink-200/70 bg-white dark:border-ink-800/70 dark:bg-ink-950/40">
        <div className="container-page py-14">
          <Breadcrumbs
            locale={locale}
            items={[
              {
                label: dictionary.common.breadcrumbSpecialties,
                href: `/${locale}/specialties`,
              },
              ...(specialty
                ? [
                    {
                      label: specialty.name[locale],
                      href: `/${locale}/specialties/${specialty.slug}`,
                    },
                  ]
                : []),
              { label: procedure.title },
            ]}
          />

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <h1 className="heading-display text-4xl text-navy-900 sm:text-5xl dark:text-ink-50">
                {procedure.title}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600 dark:text-ink-300">
                {procedure.excerpt}
              </p>

              <dl className="mt-10 grid gap-6 sm:grid-cols-2">
                <PracticalItem
                  icon={Clock}
                  label={dictionary.procedure.duration}
                  value={procedure.practical.duration}
                />
                <PracticalItem
                  icon={Syringe}
                  label={dictionary.procedure.anesthesia}
                  value={procedure.practical.anesthesia}
                />
                <PracticalItem
                  icon={MapPin}
                  label={dictionary.procedure.setting}
                  value={procedure.practical.setting}
                />
                <PracticalItem
                  icon={Sparkles}
                  label={dictionary.procedure.results}
                  value={procedure.practical.results}
                />
              </dl>

              <Link
                href={`/${locale}/contact`}
                className="mt-10 inline-flex items-center gap-2 rounded-full bg-navy-800 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-700"
              >
                {dictionary.common.requestAppointment}
              </Link>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-ink-100 dark:bg-ink-800">
              <Image
                src={procedure.image}
                alt={procedure.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Content */}
      <div className="container-page grid gap-14 py-20 lg:grid-cols-[16rem_1fr] lg:py-24">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <nav aria-label={dictionary.procedure.onThisPage}>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
              {dictionary.procedure.onThisPage}
            </p>
            <ul className="mt-4 space-y-2.5 border-s-2 border-ink-200 ps-4 text-sm dark:border-ink-800">
              {procedure.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-ink-600 transition hover:text-teal-700 dark:text-ink-300 dark:hover:text-teal-300"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
              {procedure.faqs.length > 0 ? (
                <li>
                  <a
                    href="#faq"
                    className="text-ink-600 transition hover:text-teal-700 dark:text-ink-300 dark:hover:text-teal-300"
                  >
                    {dictionary.procedure.faq}
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 space-y-14">
          {procedure.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28">
              <h2 className="heading-display text-2xl text-navy-900 sm:text-3xl dark:text-ink-50">
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className="mt-5 leading-relaxed text-ink-600 dark:text-ink-300"
                >
                  {paragraph}
                </p>
              ))}
              {section.list ? (
                <ul className="mt-6 space-y-3">
                  {section.list.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 leading-relaxed text-ink-600 dark:text-ink-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-teal-400"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          {procedure.faqs.length > 0 ? (
            <section id="faq" className="scroll-mt-28">
              <h2 className="heading-display text-2xl text-navy-900 sm:text-3xl dark:text-ink-50">
                {dictionary.procedure.faq}
              </h2>
              <dl className="mt-7 space-y-4">
                {procedure.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="surface-card p-6"
                  >
                    <dt className="font-serif text-lg text-navy-900 dark:text-ink-50">
                      {faq.question}
                    </dt>
                    <dd className="mt-3 leading-relaxed text-ink-600 dark:text-ink-300">
                      {faq.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <aside className="rounded-[1.5rem] border border-teal-200 bg-teal-50 p-7 dark:border-teal-800/60 dark:bg-teal-900/20">
            <p className="text-sm leading-relaxed text-ink-700 dark:text-ink-200">
              {dictionary.procedure.disclaimer}
            </p>
            <Link
              href={`/${locale}/contact`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 dark:text-teal-300"
            >
              {dictionary.common.requestAppointment}
            </Link>
          </aside>
        </div>
      </div>

      {/* ------------------------------------------------------- Related */}
      {related.length > 0 ? (
        <section className="border-t border-ink-200/70 bg-white py-20 dark:border-ink-800/70 dark:bg-ink-950/40">
          <div className="container-page">
            <SectionHeading title={dictionary.common.relatedProcedures} />
            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProcedureCard key={item.slug} procedure={item} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}

type PracticalItemProps = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
};

function PracticalItem({ icon: Icon, label, value }: PracticalItemProps) {
  return (
    <div className="flex gap-3">
      <span
        className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-300"
      >
        <Icon className="size-4" />
      </span>
      <div>
        <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 dark:text-ink-400">
          {label}
        </dt>
        <dd className="mt-1 text-sm leading-relaxed text-ink-700 dark:text-ink-200">
          {value}
        </dd>
      </div>
    </div>
  );
}
