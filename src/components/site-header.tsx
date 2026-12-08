"use client";

import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { getDictionary, locales, switchLocalePath, type Locale } from "@/i18n";
import { LocaleSwitcher } from "./locale-switcher";

type SiteHeaderProps = {
  locale: Locale;
};

const localeLabels: Record<Locale, { name: string; short: string }> = {
  fr: { name: "Français", short: "FR" },
  ar: { name: "العربية", short: "ع" },
  en: { name: "English", short: "EN" },
};

export function SiteHeader({ locale }: SiteHeaderProps) {
  const dictionary = getDictionary(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`no-print sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-ink-200/70 bg-white/90 backdrop-blur-md dark:border-ink-800/70 dark:bg-ink-950/85"
          : "border-transparent bg-white/60 backdrop-blur-sm dark:bg-ink-950/50"
      }`}
    >
      <div className="container-page flex h-[var(--header-height)] items-center justify-between gap-4">
        <Link
          href={`/${locale}`}
          className="group flex items-center gap-3"
          aria-label={siteConfig.doctor.fullName[locale]}
        >
          <Image
            src="/images/logo-mark.webp"
            alt=""
            aria-hidden="true"
            width={40}
            height={56}
            className="size-10 shrink-0 object-contain transition duration-300 group-hover:opacity-80"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-base font-medium text-navy-900 dark:text-ink-50">
              {siteConfig.doctor.shortName[locale]}
            </span>
            <span className="text-[0.7rem] uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
              {siteConfig.doctor.title[locale]}
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label={dictionary.nav.primaryLabel}
        >
          {siteConfig.navigation.map((item) => {
            const href = `/${locale}${item.href === "/" ? "" : item.href}`;
            const active =
              item.href === "/"
                ? pathname === `/${locale}` || pathname === `/${locale}/`
                : pathname.startsWith(href);
            return (
              <Link
                key={item.key}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-navy-800/8 text-navy-800 dark:bg-navy-100/10 dark:text-teal-200"
                    : "text-ink-600 hover:bg-ink-100/70 hover:text-navy-800 dark:text-ink-300 dark:hover:bg-ink-800/70"
                }`}
              >
                {dictionary.nav[item.key as keyof typeof dictionary.nav]}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher locale={locale} labels={localeLabels} />

          <a
            href={`tel:${siteConfig.contact.whatsapp}`}
            className="hidden items-center gap-2 rounded-full bg-navy-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-navy-700 sm:inline-flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            {dictionary.common.callNow}
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? dictionary.nav.closeMenu : dictionary.nav.openMenu}
            className="grid size-10 place-items-center rounded-full border border-ink-200/80 text-ink-700 transition hover:border-teal-300 hover:text-navy-800 lg:hidden dark:border-ink-800 dark:text-ink-200"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-navigation"
          className="border-t border-ink-200/70 bg-white lg:hidden dark:border-ink-800 dark:bg-ink-950"
        >
          <nav
            className="container-page flex flex-col py-4"
            aria-label={dictionary.nav.primaryLabel}
          >
            {siteConfig.navigation.map((item) => {
              const href = `/${locale}${item.href === "/" ? "" : item.href}`;
              return (
                <Link
                  key={item.key}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="border-b border-ink-100 py-3 text-base font-medium text-ink-700 last:border-0 dark:border-ink-800/70 dark:text-ink-200"
                >
                  {dictionary.nav[item.key as keyof typeof dictionary.nav]}
                </Link>
              );
            })}
            <a
              href={`/${locale}/contact`}
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-5 py-3 text-sm font-medium text-white"
            >
              {dictionary.common.appointment}
            </a>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="me-1 text-xs uppercase tracking-[0.16em] text-ink-500 dark:text-ink-400">
                {dictionary.nav.language}
              </span>
              {locales.map((code) => (
                <Link
                  key={code}
                  href={switchLocalePath(pathname, code)}
                  onClick={() => setOpen(false)}
                  aria-current={code === locale ? "true" : undefined}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    code === locale
                      ? "border-teal-300 bg-teal-50 text-navy-800 dark:border-teal-700 dark:bg-teal-900/30 dark:text-teal-200"
                      : "border-ink-200 text-ink-600 hover:border-teal-300 hover:text-navy-800 dark:border-ink-800 dark:text-ink-300"
                  }`}
                >
                  {localeLabels[code].name}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
