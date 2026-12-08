import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { cairo, inter, playfair } from "../fonts";
import "../globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/config/site";
import { getDictionary, isLocale, locales, type Locale } from "@/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#252b70" },
    { media: "(prefers-color-scheme: dark)", color: "#12141a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale: Locale = isLocale(locale) ? locale : "fr";

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.drbenaicha.com",
    ),
    title: {
      default: siteConfig.seo.defaultTitle[safeLocale],
      template: `%s | ${siteConfig.doctor.shortName[safeLocale]}`,
    },
    description: siteConfig.seo.description[safeLocale],
    applicationName: siteConfig.doctor.shortName[safeLocale],
    authors: [{ name: siteConfig.doctor.fullName[safeLocale] }],
    creator: siteConfig.doctor.fullName[safeLocale],
    formatDetection: { telephone: true, address: true, email: true },
    alternates: {
      canonical: `/${safeLocale}`,
      languages: Object.fromEntries(
        locales.map((code) => [code, `/${code}`]),
      ),
    },
    openGraph: {
      type: "website",
      locale: safeLocale === "ar" ? "ar_TN" : safeLocale === "en" ? "en_TN" : "fr_TN",
      alternateLocale: ["fr_TN", "ar_TN", "en_TN"],
      siteName: siteConfig.doctor.shortName[safeLocale],
      title: siteConfig.seo.defaultTitle[safeLocale],
      description: siteConfig.seo.description[safeLocale],
      url: `/${safeLocale}`,
      images: [
        { url: "/images/hero-clinic.webp", width: 1200, height: 630 },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.seo.defaultTitle[safeLocale],
      description: siteConfig.seo.description[safeLocale],
      images: ["/images/hero-clinic.webp"],
    },
    keywords: [...siteConfig.seo.keywords[safeLocale]],
    other: {
      "content-language": safeLocale,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);

  return (
    <html
      lang={dictionary.htmlLang}
      dir={dictionary.dir}
      className={`${inter.variable} ${playfair.variable} ${cairo.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full antialiased">
        <div className="flex min-h-full flex-col">
          <a href="#main" className="skip-link">
            {dictionary.common.onThisPage}
          </a>
          <SiteHeader locale={locale} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter locale={locale} />
        </div>
      </body>
    </html>
  );
}
