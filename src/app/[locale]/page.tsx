import { ArrowRight, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProcedureCard } from "@/components/procedure-card";
import { SectionHeading } from "@/components/section-heading";
import { Icon } from "@/components/icon-registry";
import { siteConfig } from "@/config/site";
import { getFeaturedProcedures, getProcedures } from "@/content/procedures/registry";
import { specialties } from "@/content/specialties";
import { getDictionary, isLocale, type Locale } from "@/i18n";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);

  const featured = getFeaturedProcedures(locale).slice(0, 6);
  const allProcedures = getProcedures(locale);

  return (
    <>
      {/* ---------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-clinic.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-950/85 to-navy-900/70" />
        </div>

        <div className="container-page relative py-24 sm:py-32 lg:py-40">
          <p className="eyebrow !text-teal-300">{dictionary.hero.eyebrow}</p>
          <h1 className="heading-display mt-5 max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
            {dictionary.hero.title}{" "}
            <span className="text-teal-300">{dictionary.hero.highlight}</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink-100/90 sm:text-lg">
            {dictionary.hero.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 rounded-full bg-teal-400 px-6 py-3.5 text-sm font-semibold text-navy-950 transition hover:bg-teal-300"
            >
              {dictionary.hero.primaryCta}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <Link
              href={`/${locale}/specialties`}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10"
            >
              {dictionary.hero.secondaryCta}
            </Link>
          </div>

          <dl className="mt-16 grid gap-6 border-t border-white/15 pt-10 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-teal-200">
                {dictionary.home.statSpecialties}
              </dt>
              <dd className="mt-2 font-serif text-3xl">{specialties.length}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-teal-200">
                {dictionary.home.statParis}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-100/85">
                {siteConfig.doctor.credentials[locale]}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-teal-200">
                {dictionary.common.allProcedures}
              </dt>
              <dd className="mt-2 font-serif text-3xl">{allProcedures.length}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------------- Surgeon */}
      <section className="container-page grid gap-14 py-24 lg:grid-cols-2 lg:items-center lg:py-32">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink-100 dark:bg-ink-800">
            <Image
              src="/images/doctor-portrait.webp"
              alt={siteConfig.imageAlt.doctorPortrait[locale]}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 end-6 hidden rounded-2xl bg-white p-5 shadow-[var(--shadow-lift)] sm:block dark:bg-ink-900">
            <Quote className="size-5 text-teal-500" aria-hidden="true" />
            <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-ink-700 dark:text-ink-200">
              {dictionary.home.approachBody}
            </p>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow={dictionary.home.introEyebrow}
            title={dictionary.home.introTitle}
            body={dictionary.home.introBody}
          />
          <Link
            href={`/${locale}/about`}
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 dark:text-teal-300"
          >
            {dictionary.home.introLink}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* --------------------------------------------------- Specialties */}
      <section className="border-y border-ink-200/70 bg-white py-24 dark:border-ink-800/70 dark:bg-ink-950/40">
        <div className="container-page">
          <SectionHeading
            eyebrow={dictionary.home.specialtiesEyebrow}
            title={dictionary.home.specialtiesTitle}
            body={dictionary.home.specialtiesBody}
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {specialties.map((specialty) => {
              const count = allProcedures.filter(
                (procedure) => procedure.category === specialty.slug,
              ).length;
              return (
                <Link
                  key={specialty.slug}
                  href={`/${locale}/specialties/${specialty.slug}`}
                  className="group surface-card flex flex-col p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
                >
                  <span
                    className="grid size-12 place-items-center rounded-2xl text-white"
                    style={{ backgroundColor: specialty.accent }}
                  >
                    <Icon name={specialty.icon} className="size-6" />
                  </span>
                  <h3 className="mt-6 font-serif text-xl text-navy-900 dark:text-ink-50">
                    {specialty.name[locale]}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                    {specialty.shortDescription[locale]}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-teal-600 dark:text-teal-300">
                    {count} {dictionary.specialties.proceduresCount}
                    <ArrowRight
                      className="size-3.5 transition group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ Featured acts */}
      <section className="container-page py-24 lg:py-32">
        <SectionHeading
          eyebrow={dictionary.home.featuredEyebrow}
          title={dictionary.home.featuredTitle}
          body={dictionary.home.featuredBody}
        />

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((procedure) => (
            <ProcedureCard
              key={procedure.slug}
              procedure={procedure}
              locale={locale}
            />
          ))}
        </div>

        <div className="mt-12">
          <Link
            href={`/${locale}/procedures`}
            className="inline-flex items-center gap-2 rounded-full border border-ink-200 px-6 py-3 text-sm font-semibold text-ink-800 transition hover:border-teal-300 hover:text-navy-800 dark:border-ink-800 dark:text-ink-100 dark:hover:border-teal-400"
          >
            {dictionary.common.allProcedures}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* -------------------------------------------------------- Approach */}
      <section className="border-y border-ink-200/70 bg-white py-24 dark:border-ink-800/70 dark:bg-ink-950/40">
        <div className="container-page">
          <SectionHeading
            eyebrow={dictionary.home.approachEyebrow}
            title={dictionary.home.approachTitle}
            body={dictionary.home.approachBody}
          />
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {dictionary.approach.map((item, index) => (
              <div key={item.title} className="border-t border-ink-200 pt-6 dark:border-ink-800">
                <span className="font-serif text-sm text-teal-600 dark:text-teal-300">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-serif text-lg text-navy-900 dark:text-ink-50">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Clinic */}
      <section className="container-page grid gap-14 py-24 lg:grid-cols-2 lg:items-center lg:py-32">
        <div className="order-2 lg:order-1">
          <SectionHeading
            eyebrow={dictionary.home.clinicEyebrow}
            title={dictionary.home.clinicTitle}
            body={dictionary.home.clinicBody}
          />
          <ul className="mt-8 space-y-3 text-sm text-ink-600 dark:text-ink-300">
            <li>
              {siteConfig.address.line1[locale]}
              <br />
              {siteConfig.address.line2[locale]}
              <br />
              {siteConfig.address.line3[locale]}
              <br />
              {siteConfig.address.postalCode} {siteConfig.address.city[locale]}
            </li>
            <li className="tabular-nums">
              {siteConfig.openingHours
                .map((slot) => `${slot.days[locale]} — ${slot.time}`)
                .join(" · ")}
            </li>
          </ul>
        </div>
        <div className="order-1 lg:order-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-ink-100 dark:bg-ink-800">
            <Image
              src="/images/clinic-reception.webp"
              alt={siteConfig.imageAlt.clinicReception[locale]}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Contact */}
      <section className="bg-navy-900 py-24 text-white">
        <div className="container-page flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow !text-teal-300">{dictionary.home.contactEyebrow}</p>
            <h2 className="heading-display mt-4 max-w-2xl text-3xl sm:text-4xl">
              {dictionary.home.contactTitle}
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-ink-100/85">
              {dictionary.home.contactBody}
            </p>
          </div>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-teal-400 px-7 py-4 text-sm font-semibold text-navy-950 transition hover:bg-teal-300"
          >
            {dictionary.common.requestAppointment}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
