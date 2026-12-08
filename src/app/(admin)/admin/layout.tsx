import type { Metadata } from "next";
import type { ReactNode } from "react";
import { cairo, inter, playfair } from "../../fonts";
import "../../globals.css";

/**
 * Root layout of the practitioner area.
 *
 * It is a separate root layout on purpose: the messages are private, they
 * must not inherit the public header, and they must never be indexed.
 */

export const metadata: Metadata = {
  title: "Espace praticien — Dr M. Ben Aicha",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      dir="ltr"
      className={`${inter.variable} ${playfair.variable} ${cairo.variable} h-full`}
    >
      <body className="min-h-full bg-ink-50 antialiased dark:bg-ink-950">
        {children}
      </body>
    </html>
  );
}
