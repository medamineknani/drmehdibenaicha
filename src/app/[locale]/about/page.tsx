import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/config/site";
import { getDictionary, isLocale, type Locale } from "@/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dictionary = getDictionary(locale);
  return {
    title: `${dictionary.about.title} — ${siteConfig.doctor.fullName[locale]}`,
    description: dictionary.about.introBody[0],
    alternates: {
      canonical: `/${locale}/about`,
      languages: { fr: "/fr/about", ar: "/ar/about", en: "/en/about" },
    },
  };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);
  const about = dictionary.about;

  return (
    <>
      <section className="border-b border-ink-200/70 bg-white py-14 dark:border-ink-800/70 dark:bg-ink-950/40">
        <div className="container-page">
          <Breadcrumbs locale={locale} items={[{ label: about.eyebrow }]} />
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow">{about.eyebrow}</p>
              <h1 className="heading-display mt-4 text-4xl text-navy-900 sm:text-5xl dark:text-ink-50">
                {about.title}
              </h1>
              <p className="mt-5 font-serif text-xl text-teal-700 dark:text-teal-300">
                {about.introTitle}
              </p>
              <div className="mt-7 space-y-4 leading-relaxed text-ink-600 dark:text-ink-300">
                {about.introBody.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink-100 dark:bg-ink-800">
              <Image
                src="/images/doctor-practice.webp"
                alt={siteConfig.imageAlt.doctorPractice[locale]}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container-page space-y-20 py-20 lg:space-y-24 lg:py-24">
        <section>
          <SectionHeading title={about.educationTitle} body={about.educationBody} />
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="surface-card p-7">
              <h3 className="font-serif text-lg text-navy-900 dark:text-ink-50">
                {about.diplomasTitle}
              </h3>
              <ul className="mt-5 space-y-3">
                {about.diplomas.map((diploma) => (
                  <li
                    key={diploma}
                    className="flex gap-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-400"
                    />
                    {diploma}
                  </li>
                ))}
              </ul>
            </div>
            <div className="surface-card p-7">
              <h3 className="font-serif text-lg text-navy-900 dark:text-ink-50">
                {about.trainingTitle}
              </h3>
              <ul className="mt-5 space-y-5">
                {about.training.map((entry) => (
                  <li key={entry.title}>
                    <p className="text-sm font-semibold text-navy-900 dark:text-ink-50">
                      {entry.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                      {entry.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section>
          <SectionHeading title={about.experienceTitle} />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {about.experience.map((entry) => (
              <div key={entry.title} className="surface-card p-7">
                <h3 className="font-serif text-lg text-navy-900 dark:text-ink-50">
                  {entry.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {entry.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading title={about.publicationsTitle} body={about.publicationsBody} />
        </section>

        <section className="surface-card p-8 sm:p-10">
          <SectionHeading title={about.philosophyTitle} />
          <div className="mt-6 space-y-4 leading-relaxed text-ink-600 dark:text-ink-300">
            {about.philosophyBody.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] bg-navy-900 px-8 py-12 text-white sm:px-12">
          <h2 className="heading-display text-3xl">{about.ctaTitle}</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-100/85">
            {about.ctaBody}
          </p>
          <Link
            href={`/${locale}/contact`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal-400 px-6 py-3.5 text-sm font-semibold text-navy-950 transition hover:bg-teal-300"
          >
            {dictionary.common.requestAppointment}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </>
  );
}
