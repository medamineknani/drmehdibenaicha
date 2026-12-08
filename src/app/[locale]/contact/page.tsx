import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/config/site";
import { getDictionary, isLocale, type Locale } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dictionary = getDictionary(locale);
  return {
    title: `${dictionary.contact.title} — ${siteConfig.doctor.shortName[locale]}`,
    description: dictionary.contact.body,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: { fr: "/fr/contact", ar: "/ar/contact", en: "/en/contact" },
    },
  };
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);
  const contact = dictionary.contact;

  const whatsappNumber = siteConfig.contact.whatsapp.replace(/\D/g, "");

  return (
    <>
      <section className="border-b border-ink-200/70 bg-white py-14 dark:border-ink-800/70 dark:bg-ink-950/40">
        <div className="container-page">
          <Breadcrumbs locale={locale} items={[{ label: contact.title }]} />
          <div className="mt-10 max-w-3xl">
            <p className="eyebrow">{contact.eyebrow}</p>
            <h1 className="heading-display mt-4 text-4xl text-navy-900 sm:text-5xl dark:text-ink-50">
              {contact.title}
            </h1>
            <p className="mt-5 leading-relaxed text-ink-600 dark:text-ink-300">
              {contact.body}
            </p>
          </div>
        </div>
      </section>

      <div className="container-page grid gap-14 py-20 lg:grid-cols-[1fr_1.15fr] lg:py-24">
        <div className="space-y-10">
          <section>
            <h2 className="font-serif text-xl text-navy-900 dark:text-ink-50">
              {contact.detailsTitle}
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-ink-600 dark:text-ink-300">
              <li>
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition hover:text-navy-800 dark:hover:text-teal-200"
                >
                  <MessageCircle className="size-4 shrink-0 text-teal-500" aria-hidden="true" />
                  {dictionary.common.whatsapp} —{" "}
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.whatsapp}`}
                  className="inline-flex items-center gap-3 transition hover:text-navy-800 dark:hover:text-teal-200"
                >
                  <MapPin className="size-4 shrink-0 text-teal-500" aria-hidden="true" />
                  {dictionary.common.callNow} — {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-3 transition hover:text-navy-800 dark:hover:text-teal-200"
                >
                  <Mail className="size-4 shrink-0 text-teal-500" aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-xl text-navy-900 dark:text-ink-50">
              {contact.addressTitle}
            </h2>
            <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-ink-600 dark:text-ink-300">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-teal-500" aria-hidden="true" />
                <span>
                  {siteConfig.address.line1[locale]}
                  <br />
                  {siteConfig.address.line2[locale]}
                  <br />
                  {siteConfig.address.line3[locale]}
                  <br />
                  {siteConfig.address.postalCode} {siteConfig.address.city[locale]},{" "}
                  {siteConfig.address.country[locale]}
                </span>
              </p>
            </address>
            <p className="mt-4 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
              {contact.addressBody}
            </p>
            <a
              href={siteConfig.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-teal-700 dark:text-teal-300"
            >
              {contact.directions}
            </a>
          </section>

          <section>
            <h2 className="font-serif text-xl text-navy-900 dark:text-ink-50">
              {contact.hoursTitle}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-600 dark:text-ink-300">
              {siteConfig.openingHours.map((slot) => (
                <li key={slot.time} className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-3">
                    <Clock className="size-4 shrink-0 text-teal-500" aria-hidden="true" />
                    {slot.days[locale]}
                  </span>
                  <span className="tabular-nums">{slot.time}</span>
                </li>
              ))}
              <li className="text-ink-500 dark:text-ink-400">
                {siteConfig.closedDays[locale]}
              </li>
            </ul>
          </section>

          <section className="overflow-hidden rounded-[1.5rem] border border-ink-200/70 dark:border-ink-800/70">
            <h2 className="sr-only">{contact.mapTitle}</h2>
            <iframe
              title={contact.mapTitle}
              src={siteConfig.address.mapEmbedUrl}
              className="h-72 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </section>
        </div>

        <div className="surface-card h-fit p-7 sm:p-9">
          <SectionHeading title={contact.formTitle} body={contact.formBody} />
          <div className="mt-8">
            <ContactForm locale={locale} />
          </div>
        </div>
      </div>
    </>
  );
}
