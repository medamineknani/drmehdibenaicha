"use client";

import { Languages } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { locales, switchLocalePath, type Locale } from "@/i18n";
import { getDictionary } from "@/i18n";

type LocaleSwitcherProps = {
  locale: Locale;
  /** Label of the currently active locale, used as the trigger. */
  labels: Record<Locale, { name: string; short: string }>;
  className?: string;
};

/**
 * Language switcher.
 *
 * It keeps the visitor on the page they are reading: the current pathname is
 * rewritten with the new locale prefix. Navigation is done with the router so
 * the Next.js cache stays warm.
 *
 * The menu stays open until the visitor chooses a language, presses Escape or
 * clicks outside of it. It is deliberately *not* closed when the pointer
 * leaves the trigger: the drop-down sits below the button, so closing on
 * `mouseleave` would make it vanish before the pointer could reach the
 * languages it offers.
 */
export function LocaleSwitcher({ locale, labels, className }: LocaleSwitcherProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const dictionary = getDictionary(locale);

  // Close the menu when the visitor clicks outside of it.
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      const container = containerRef.current;
      if (container && !container.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={`relative ${className ?? ""}`}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={dictionary.nav.language}
        className="inline-flex items-center gap-2 rounded-full border border-ink-200/80 bg-white/80 px-3.5 py-2 text-sm font-medium text-ink-700 transition hover:border-teal-300 hover:text-navy-800 dark:border-ink-800 dark:bg-ink-900/70 dark:text-ink-200"
      >
        <Languages className="size-4" aria-hidden="true" />
        <span>{labels[locale].short}</span>
      </button>

      {open ? (
        <ul
          className="absolute end-0 z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-ink-200/80 bg-white p-1.5 shadow-[var(--shadow-lift)] dark:border-ink-800 dark:bg-ink-900"
          role="menu"
        >
          {locales.map((code) => (
            <li key={code}>
              <a
                href={switchLocalePath(pathname, code)}
                role="menuitem"
                aria-current={code === locale ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm transition ${
                  code === locale
                    ? "bg-teal-50 font-semibold text-navy-800 dark:bg-teal-900/30 dark:text-teal-200"
                    : "text-ink-700 hover:bg-ink-50 dark:text-ink-200 dark:hover:bg-ink-800"
                }`}
              >
                <span>{labels[code].name}</span>
                {code === locale ? (
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-teal-500" />
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
