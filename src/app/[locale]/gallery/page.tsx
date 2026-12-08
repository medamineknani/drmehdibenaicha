import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { siteConfig } from "@/config/site";
import { buildGallery } from "@/content/gallery";
import { getDictionary, isLocale, type Locale } from "@/i18n";

export async function generateMetadata({ params }: PageProps<"/[locale]/gallery">) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fr";
  const dictionary = getDictionary(locale);
  return {
    title: `${dictionary.gallery.title} — ${siteConfig.doctor.shortName[locale]}`,
    description: dictionary.gallery.body,
    alternates: {
      canonical: `/${locale}/gallery`,
      languages: { fr: "/fr/gallery", ar: "/ar/gallery", en: "/en/gallery" },
    },
  };
}

export default async function GalleryPage({ params }: PageProps<"/[locale]/gallery">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = getDictionary(locale);
  const gallery = buildGallery(locale);

  return (
    <>
      <section className="border-b border-ink-200/70 bg-white py-14 dark:border-ink-800/70 dark:bg-ink-950/40">
        <div className="container-page">
          <Breadcrumbs locale={locale} items={[{ label: dictionary.gallery.title }]} />
          <div className="mt-10 max-w-3xl">
            <p className="eyebrow">{dictionary.gallery.eyebrow}</p>
            <h1 className="heading-display mt-4 text-4xl text-navy-900 sm:text-5xl dark:text-ink-50">
              {dictionary.gallery.title}
            </h1>
            <p className="mt-5 leading-relaxed text-ink-600 dark:text-ink-300">
              {dictionary.gallery.body}
            </p>
          </div>
        </div>
      </section>

      <div className="container-page py-20 lg:py-24">
        {dictionary.gallery.categories.map((category) => {
          const items = gallery.filter((item) => item.category === category.key);
          if (items.length === 0) return null;

          return (
            <section key={category.key} className="mb-16 last:mb-0">
              <h2 className="heading-display text-2xl text-navy-900 sm:text-3xl dark:text-ink-50">
                {category.label}
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <figure
                    key={item.src}
                    className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-100 dark:bg-ink-800"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                  </figure>
                ))}
              </div>
            </section>
          );
        })}

        <aside className="surface-card mt-12 p-7">
          <h2 className="font-serif text-xl text-navy-900 dark:text-ink-50">
            {dictionary.gallery.noticeTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
            {dictionary.gallery.noticeBody}
          </p>
        </aside>
      </div>
    </>
  );
}
